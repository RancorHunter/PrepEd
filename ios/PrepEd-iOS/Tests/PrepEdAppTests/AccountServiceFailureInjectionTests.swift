import Foundation
import XCTest
@testable import PrepEdApp
@testable import PrepEdCore

final class AccountServiceFailureInjectionTests: XCTestCase {
    override func tearDown() {
        AccountStubURLProtocol.handler = nil
        super.tearDown()
    }

    @MainActor
    func testConcurrentExpiredSessionRequestsShareOneRefreshTokenRotation() async throws {
        let counters = RequestCounters()
        AccountStubURLProtocol.handler = { request in
            let path = request.url?.path ?? ""
            if path == "/auth/v1/token" {
                let grant = URLComponents(url: request.url!, resolvingAgainstBaseURL: false)?
                    .queryItems?.first(where: { $0.name == "grant_type" })?.value
                if grant == "password" {
                    return (200, Self.authBody(userID: "user-a", username: "learner_a", refreshToken: "refresh-a", expiresIn: 0))
                }
                if grant == "refresh_token" {
                    counters.increment("refresh")
                    Thread.sleep(forTimeInterval: 0.15)
                    return (200, Self.authBody(userID: "user-a", username: "learner_a", refreshToken: "refresh-a-rotated", expiresIn: 3600))
                }
            }
            if path == "/rest/v1/user_progress" {
                counters.increment("progress-read")
                return (200, Data("[]".utf8))
            }
            return (404, Data(#"{"message":"unexpected request"}"#.utf8))
        }

        let service = makeService()
        try await service.signIn(username: "learner_a", password: "test-password")
        // Keep each result on MainActor and return only Void across task
        // boundaries; the two tasks still overlap while refresh is suspended.
        let first = Task { @MainActor in
            _ = try await service.fetchProgressState()
        }
        let second = Task { @MainActor in
            _ = try await service.fetchProgressState()
        }
        try await first.value
        try await second.value
        XCTAssertEqual(counters.value("refresh"), 1)
        XCTAssertEqual(counters.value("progress-read"), 2)
        service.signOut()
    }



    @MainActor
    func testLatestSignInWinsWhenEarlierAuthenticationResponseArrivesLast() async throws {
        let counters = RequestCounters()
        AccountStubURLProtocol.handler = { request in
            guard request.url?.path == "/auth/v1/token" else {
                return (404, Data(#"{"message":"unexpected request"}"#.utf8))
            }
            let grant = URLComponents(url: request.url!, resolvingAgainstBaseURL: false)?
                .queryItems?.first(where: { $0.name == "grant_type" })?.value
            guard grant == "password" else {
                return (404, Data(#"{"message":"unexpected grant"}"#.utf8))
            }
            let attempt = counters.increment("password-sign-in")
            if attempt == 1 {
                counters.increment("sign-in-a-started")
                Thread.sleep(forTimeInterval: 0.3)
                return (200, Self.authBody(userID: "user-a", username: "learner_a", refreshToken: "refresh-a", expiresIn: 3600))
            }
            return (200, Self.authBody(userID: "user-b", username: "learner_b", refreshToken: "refresh-b", expiresIn: 3600))
        }

        let service = makeService()
        let firstSignIn = Task { @MainActor in
            do {
                try await service.signIn(username: "learner_a", password: "test-password")
                _ = counters.increment("sign-in-a-succeeded")
            } catch {
                _ = counters.increment("sign-in-a-rejected")
            }
        }
        for _ in 0..<50 where counters.value("sign-in-a-started") == 0 {
            try await Task.sleep(for: .milliseconds(10))
        }
        XCTAssertEqual(counters.value("sign-in-a-started"), 1)

        try await service.signIn(username: "learner_b", password: "test-password")
        await firstSignIn.value

        XCTAssertEqual(counters.value("sign-in-a-succeeded"), 0)
        XCTAssertEqual(counters.value("sign-in-a-rejected"), 1)
        XCTAssertEqual(service.account?.id, "user-b")
        service.signOut()
    }

    @MainActor
    func testSuccessfulAccountSwitchReplacesTheActiveIdentityAndSession() async throws {
        let counters = RequestCounters()
        AccountStubURLProtocol.handler = { request in
            guard request.url?.path == "/auth/v1/token" else {
                return (404, Data(#"{"message":"unexpected request"}"#.utf8))
            }
            let attempt = counters.increment("password-sign-in")
            if attempt == 1 {
                return (200, Self.authBody(userID: "user-a", username: "learner_a", refreshToken: "refresh-a", expiresIn: 3600))
            }
            if attempt == 2 {
                counters.increment("account-b-sign-in")
                return (200, Self.authBody(userID: "user-b", username: "learner_b", refreshToken: "refresh-b", expiresIn: 3600))
            }
            return (400, Data(#"{"message":"unexpected sign-in attempt"}"#.utf8))
        }

        let service = makeService()
        try await service.signIn(username: "learner_a", password: "test-password")
        XCTAssertEqual(service.account?.id, "user-a")

        try await service.signIn(username: "learner_b", password: "test-password")
        XCTAssertEqual(counters.value("account-b-sign-in"), 1)
        XCTAssertEqual(service.account?.id, "user-b")
        XCTAssertEqual(service.account?.username, "learner_b")
        service.signOut()
        XCTAssertNil(service.account)
    }

    @MainActor
    func testFailedAccountSwitchAttemptPreservesExistingSignedInAccount() async throws {
        let counters = RequestCounters()
        AccountStubURLProtocol.handler = { request in
            guard request.url?.path == "/auth/v1/token" else {
                return (404, Data(#"{"message":"unexpected request"}"#.utf8))
            }
            let grant = URLComponents(url: request.url!, resolvingAgainstBaseURL: false)?
                .queryItems?.first(where: { $0.name == "grant_type" })?.value
            guard grant == "password" else {
                return (404, Data(#"{"message":"unexpected grant"}"#.utf8))
            }
            let attempt = counters.increment("password-sign-in")
            if attempt == 1 {
                return (200, Self.authBody(userID: "user-a", username: "learner_a", refreshToken: "refresh-a", expiresIn: 3600))
            }
            if attempt == 2 {
                counters.increment("rejected-sign-in")
                return (400, Data(#"{"message":"invalid login credentials"}"#.utf8))
            }
            return (400, Data(#"{"message":"unexpected sign-in attempt"}"#.utf8))
        }

        let service = makeService()
        try await service.signIn(username: "learner_a", password: "test-password")
        do {
            try await service.signIn(username: "learner_b", password: "wrong-password")
            XCTFail("Invalid credentials must not complete an account switch.")
        } catch {
            XCTAssertEqual(service.account?.id, "user-a")
        }
        XCTAssertEqual(counters.value("rejected-sign-in"), 1)
        XCTAssertEqual(service.account?.id, "user-a")
        service.signOut()
    }

    @MainActor
    func testLateRefreshCannotReplaceAnAccountThatSignedInWhileItWasPending() async throws {
        let counters = RequestCounters()
        AccountStubURLProtocol.handler = { request in
            let path = request.url?.path ?? ""
            if path == "/auth/v1/token" {
                let grant = URLComponents(url: request.url!, resolvingAgainstBaseURL: false)?
                    .queryItems?.first(where: { $0.name == "grant_type" })?.value
                if grant == "password" {
                    let attempt = counters.increment("password-sign-in")
                    if attempt == 1 {
                        return (200, Self.authBody(userID: "user-a", username: "learner_a", refreshToken: "refresh-a", expiresIn: 0))
                    }
                    return (200, Self.authBody(userID: "user-b", username: "learner_b", refreshToken: "refresh-b", expiresIn: 3600))
                }
                if grant == "refresh_token" {
                    counters.increment("refresh")
                    Thread.sleep(forTimeInterval: 0.35)
                    return (200, Self.authBody(userID: "user-a", username: "learner_a", refreshToken: "refresh-a-rotated", expiresIn: 3600))
                }
            }
            if path == "/rest/v1/user_progress" {
                return (200, Data("[]".utf8))
            }
            return (404, Data(#"{"message":"unexpected request"}"#.utf8))
        }

        let service = makeService()
        try await service.signIn(username: "learner_a", password: "test-password")
        let staleRequest = Task { @MainActor in
            do {
                _ = try await service.fetchProgressState()
                _ = counters.increment("stale-success")
            } catch {
                _ = counters.increment("stale-failure")
            }
        }

        for _ in 0..<50 where counters.value("refresh") == 0 {
            try await Task.sleep(for: .milliseconds(10))
        }
        XCTAssertEqual(counters.value("refresh"), 1)

        try await service.signIn(username: "learner_b", password: "test-password")
        await staleRequest.value
        XCTAssertEqual(counters.value("stale-success"), 0)
        XCTAssertEqual(counters.value("stale-failure"), 1)
        XCTAssertEqual(service.account?.id, "user-b")
        service.signOut()
    }


    @MainActor
    func testSignOutDuringRefreshCannotRestoreTheClearedSession() async throws {
        let counters = RequestCounters()
        AccountStubURLProtocol.handler = { request in
            let path = request.url?.path ?? ""
            if path == "/auth/v1/token" {
                let grant = URLComponents(url: request.url!, resolvingAgainstBaseURL: false)?
                    .queryItems?.first(where: { $0.name == "grant_type" })?.value
                if grant == "password" {
                    return (200, Self.authBody(userID: "user-a", username: "learner_a", refreshToken: "refresh-a", expiresIn: 0))
                }
                if grant == "refresh_token" {
                    counters.increment("refresh")
                    Thread.sleep(forTimeInterval: 0.25)
                    return (200, Self.authBody(userID: "user-a", username: "learner_a", refreshToken: "refresh-a-rotated", expiresIn: 3600))
                }
            }
            return (404, Data(#"{"message":"unexpected request"}"#.utf8))
        }

        let service = makeService()
        try await service.signIn(username: "learner_a", password: "test-password")
        let staleRequest = Task { @MainActor in
            do {
                _ = try await service.fetchProgressState()
                _ = counters.increment("stale-success")
            } catch {
                _ = counters.increment("stale-failure")
            }
        }
        for _ in 0..<50 where counters.value("refresh") == 0 {
            try await Task.sleep(for: .milliseconds(10))
        }
        XCTAssertEqual(counters.value("refresh"), 1)

        service.signOut()
        await staleRequest.value
        XCTAssertEqual(counters.value("stale-success"), 0)
        XCTAssertEqual(counters.value("stale-failure"), 1)
        XCTAssertNil(service.account)
    }

    @MainActor
    func testProgressSyncSurvivesInterruptedRequestAndServerOutageAcrossServiceRecreation() async throws {
        let counters = RequestCounters()
        AccountStubURLProtocol.handler = { request in
            let path = request.url?.path ?? ""
            if path == "/auth/v1/token" {
                return (200, Self.authBody(userID: "user-a", username: "learner_a", refreshToken: "refresh-a", expiresIn: 3600))
            }
            if path == "/rest/v1/rpc/merge_user_progress" {
                let attempt = counters.increment("progress-sync")
                if attempt == 1 {
                    throw URLError(.networkConnectionLost)
                }
                if attempt == 2 {
                    return (503, Data(#"{"message":"simulated database unavailable"}"#.utf8))
                }
                return (200, Data("null".utf8))
            }
            return (404, Data(#"{"message":"unexpected request"}"#.utf8))
        }

        let keychainService = "com.preped.tests.sync-relaunch.\(UUID().uuidString)"
        let sessionStore = TestAccountSessionStore()
        func makeSession() -> URLSession {
            let configuration = URLSessionConfiguration.ephemeral
            configuration.protocolClasses = [AccountStubURLProtocol.self]
            return URLSession(configuration: configuration)
        }
        let projectURL = URL(string: "https://preped-account-tests.invalid")!
        let requestObserver: (URLRequest) -> Void = { request in
            guard request.url?.path == "/rest/v1/rpc/merge_user_progress" else { return }
            counters.recordBody(request.httpBody ?? Data())
        }
        let service = AccountService(
            projectURL: projectURL,
            publishableKey: "test-publishable-key",
            session: makeSession(),
            keychainService: keychainService,
            sessionStore: sessionStore,
            requestObserver: requestObserver
        )
        try await service.signIn(username: "learner_a", password: "test-password")
        let payload = Data(#"{"preped:fnp:v1:progress:aanpcb-fnp-c":{"attempts":[{"questionId":"FNP-TEST-001","selectedOptionId":"A","attemptedAt":"2026-12-28T00:00:00Z"}]}}"#.utf8)

        do {
            try await service.syncProgressState(payload, expectedAccountID: "user-a")
            XCTFail("The simulated transport interruption must surface as a failed sync.")
        } catch {
            XCTAssertEqual(service.account?.id, "user-a")
        }

        // A new service instance models the app process being terminated and relaunched.
        let relaunched = AccountService(
            projectURL: projectURL,
            publishableKey: "test-publishable-key",
            session: makeSession(),
            keychainService: keychainService,
            sessionStore: sessionStore,
            requestObserver: requestObserver
        )
        XCTAssertEqual(relaunched.account?.id, "user-a", "The session must survive relaunch after an interrupted sync.")

        do {
            try await relaunched.syncProgressState(payload, expectedAccountID: "user-a")
            XCTFail("A simulated database outage must surface as a failed sync.")
        } catch {
            XCTAssertEqual(relaunched.account?.id, "user-a", "A temporary server failure must not erase the local session.")
        }

        try await relaunched.syncProgressState(payload, expectedAccountID: "user-a")
        XCTAssertEqual(counters.value("progress-sync"), 3)
        let requestBodies = counters.recordedBodies()
        XCTAssertEqual(requestBodies.count, 3)
        XCTAssertFalse(requestBodies[0].isEmpty, "The test must capture the actual outgoing progress body.")
        let envelope = try XCTUnwrap(JSONSerialization.jsonObject(with: requestBodies[0]) as? [String: Any])
        XCTAssertNotNil(envelope["p_incoming"])
        XCTAssertTrue(requestBodies.allSatisfy { $0 == requestBodies[0] }, "Every retry must submit the exact same progress payload.")
        XCTAssertEqual(relaunched.account?.id, "user-a")
        relaunched.signOut()
    }

    @MainActor
    func testDefinitiveRefreshRejectionClearsExpiredAccountSession() async throws {
        let counters = RequestCounters()
        AccountStubURLProtocol.handler = { request in
            let path = request.url?.path ?? ""
            if path == "/auth/v1/token" {
                let grant = URLComponents(url: request.url!, resolvingAgainstBaseURL: false)?
                    .queryItems?.first(where: { $0.name == "grant_type" })?.value
                if grant == "password" {
                    return (200, Self.authBody(userID: "user-a", username: "learner_a", refreshToken: "refresh-a", expiresIn: 0))
                }
                if grant == "refresh_token" {
                    counters.increment("refresh")
                    return (401, Data(#"{"message":"invalid refresh token"}"#.utf8))
                }
            }
            if path == "/rest/v1/user_progress" {
                counters.increment("progress-read")
                return (200, Data("[]".utf8))
            }
            return (404, Data(#"{"message":"unexpected request"}"#.utf8))
        }

        let service = makeService()
        try await service.signIn(username: "learner_a", password: "test-password")
        do {
            _ = try await service.fetchProgressState()
            XCTFail("A definitive refresh-token rejection must fail the protected request.")
        } catch {
            XCTAssertNil(service.account)
        }

        do {
            _ = try await service.fetchProgressState()
            XCTFail("A cleared session must not retry cloud requests.")
        } catch {
            XCTAssertNil(service.account)
        }
        XCTAssertEqual(counters.value("refresh"), 1)
        XCTAssertEqual(counters.value("progress-read"), 0)
    }

    @MainActor
    func testTemporaryNetworkAndServerFailuresPreserveSessionForNextRequest() async throws {
        let counters = RequestCounters()
        AccountStubURLProtocol.handler = { request in
            let path = request.url?.path ?? ""
            if path == "/auth/v1/token" {
                let grant = URLComponents(url: request.url!, resolvingAgainstBaseURL: false)?
                    .queryItems?.first(where: { $0.name == "grant_type" })?.value
                if grant == "password" {
                    return (200, Self.authBody(userID: "user-a", username: "learner_a", refreshToken: "refresh-a", expiresIn: 0))
                }
                if grant == "refresh_token" {
                    let attempt = counters.increment("refresh")
                    if attempt == 1 {
                        return (503, Data(#"{"message":"temporary auth service outage"}"#.utf8))
                    }
                    if attempt == 2 { throw URLError(.notConnectedToInternet) }
                    return (200, Self.authBody(userID: "user-a", username: "learner_a", refreshToken: "refresh-a-rotated", expiresIn: 3600))
                }
            }
            if path == "/rest/v1/user_progress" {
                return (200, Data("[]".utf8))
            }
            return (404, Data(#"{"message":"unexpected request"}"#.utf8))
        }

        let service = makeService()
        try await service.signIn(username: "learner_a", password: "test-password")
        do {
            _ = try await service.fetchProgressState()
            XCTFail("A temporary HTTP 503 must fail the current request.")
        } catch {
            XCTAssertEqual(service.account?.id, "user-a", "A transient server failure must not erase the signed-in account.")
        }

        do {
            _ = try await service.fetchProgressState()
            XCTFail("A network interruption must fail the current request.")
        } catch {
            XCTAssertEqual(service.account?.id, "user-a", "An offline refresh must preserve the stored session.")
        }

        let state = try await service.fetchProgressState()
        XCTAssertEqual(state.count, 0)
        XCTAssertEqual(counters.value("refresh"), 3)
        service.signOut()
    }

    @MainActor
    func testUnauthorizedCloudProgressReadClearsOnlyTheMatchingLocalSession() async throws {
        let counters = RequestCounters()
        AccountStubURLProtocol.handler = { request in
            switch request.url?.path {
            case "/auth/v1/token":
                return (200, Self.authBody(
                    userID: "user-a", username: "learner_a",
                    refreshToken: "refresh-a", expiresIn: 3600
                ))
            case "/rest/v1/user_progress":
                counters.increment("progress-read")
                return (401, Data(#"{"message":"JWT session revoked"}"#.utf8))
            case "/auth/v1/logout":
                counters.increment("logout")
                return (204, Data())
            default:
                return (404, Data(#"{"message":"unexpected request"}"#.utf8))
            }
        }

        let service = makeService()
        try await service.signIn(username: "learner_a", password: "test-password")
        do {
            _ = try await service.fetchProgressState()
            XCTFail("A revoked access token must not leave the app appearing signed in.")
        } catch {
            XCTAssertNil(service.account)
        }
        XCTAssertEqual(counters.value("progress-read"), 1)
        XCTAssertNil(service.account)
    }

    @MainActor
    func testUnauthorizedProgressMergeClearsOnlyTheMatchingLocalSession() async throws {
        let counters = RequestCounters()
        AccountStubURLProtocol.handler = { request in
            switch request.url?.path {
            case "/auth/v1/token":
                return (200, Self.authBody(
                    userID: "user-a", username: "learner_a",
                    refreshToken: "refresh-a", expiresIn: 3600
                ))
            case "/rest/v1/rpc/merge_user_progress":
                counters.increment("progress-merge")
                return (401, Data(#"{"message":"JWT session revoked"}"#.utf8))
            case "/auth/v1/logout":
                counters.increment("logout")
                return (204, Data())
            default:
                return (404, Data(#"{"message":"unexpected request"}"#.utf8))
            }
        }

        let service = makeService()
        try await service.signIn(username: "learner_a", password: "test-password")
        do {
            try await service.syncProgressState(Data("{}".utf8), expectedAccountID: "user-a")
            XCTFail("A revoked access token must reject the cloud progress merge.")
        } catch {
            XCTAssertNil(service.account)
        }
        XCTAssertEqual(counters.value("progress-merge"), 1)
        XCTAssertNil(service.account)
    }

    @MainActor
    func testSessionStoreRestoresAfterServiceRecreationAndRefreshesExpiredAccessToken() async throws {
        let counters = RequestCounters()
        let keychainService = "com.preped.tests.restore.\(UUID().uuidString)"
        let sessionStore = TestAccountSessionStore()
        AccountStubURLProtocol.handler = { request in
            let path = request.url?.path ?? ""
            if path == "/auth/v1/token" {
                let grant = URLComponents(url: request.url!, resolvingAgainstBaseURL: false)?
                    .queryItems?.first(where: { $0.name == "grant_type" })?.value
                if grant == "password" {
                    return (200, Self.authBody(userID: "user-a", username: "learner_a", refreshToken: "refresh-a", expiresIn: 0))
                }
                if grant == "refresh_token" {
                    counters.increment("refresh")
                    return (200, Self.authBody(userID: "user-a", username: "learner_a", refreshToken: "refresh-a-restored", expiresIn: 3600))
                }
            }
            if path == "/rest/v1/user_progress" {
                counters.increment("progress-read")
                return (200, Data("[]".utf8))
            }
            if path == "/auth/v1/logout" {
                let scope = URLComponents(url: request.url!, resolvingAgainstBaseURL: false)?
                    .queryItems?.first(where: { $0.name == "scope" })?.value
                if scope == "local" { counters.increment("local-logout") }
                counters.increment("logout")
                return (204, Data())
            }
            return (404, Data(#"{"message":"unexpected request"}"#.utf8))
        }

        let configuration = URLSessionConfiguration.ephemeral
        configuration.protocolClasses = [AccountStubURLProtocol.self]
        let session = URLSession(configuration: configuration)
        let projectURL = URL(string: "https://preped-account-tests.invalid")!

        let original = AccountService(
            projectURL: projectURL,
            publishableKey: "test-publishable-key",
            session: session,
            keychainService: keychainService,
            sessionStore: sessionStore
        )
        try await original.signIn(username: "learner_a", password: "test-password")
        XCTAssertEqual(original.account?.id, "user-a")

        // A newly constructed service instance models a fresh app process:
        // its only source of the existing session is the persistent Keychain item.
        let restored = AccountService(
            projectURL: projectURL,
            publishableKey: "test-publishable-key",
            session: session,
            keychainService: keychainService,
            sessionStore: sessionStore
        )
        XCTAssertEqual(restored.account?.id, "user-a")

        _ = try await restored.fetchProgressState()
        XCTAssertEqual(counters.value("refresh"), 1)
        XCTAssertEqual(counters.value("progress-read"), 1)

        let afterRotation = AccountService(
            projectURL: projectURL,
            publishableKey: "test-publishable-key",
            session: session,
            keychainService: keychainService,
            sessionStore: sessionStore
        )
        XCTAssertEqual(afterRotation.account?.id, "user-a")
        _ = try await afterRotation.fetchProgressState()
        XCTAssertEqual(counters.value("refresh"), 1, "The rotated refresh token was not persisted to Keychain.")
        XCTAssertEqual(counters.value("progress-read"), 2)

        afterRotation.signOut()
        XCTAssertNil(afterRotation.account)
        let signedOut = AccountService(
            projectURL: projectURL,
            publishableKey: "test-publishable-key",
            session: session,
            keychainService: keychainService,
            sessionStore: sessionStore
        )
        XCTAssertNil(signedOut.account)
        for _ in 0..<200 where counters.value("logout") == 0 {
            try await Task.sleep(for: .milliseconds(10))
        }
        XCTAssertEqual(counters.value("logout"), 1)
        XCTAssertEqual(counters.value("local-logout"), 1)
    }

    @MainActor
    func testRecoveryCodeIssuanceUsesCurrentSessionAndKeepsAccountSignedIn() async throws {
        let counters = RequestCounters()
        AccountStubURLProtocol.handler = { request in
            switch request.url?.path {
            case "/auth/v1/token":
                return (200, Self.authBody(
                    userID: "user-a", username: "learner_a",
                    refreshToken: "refresh-a", expiresIn: 3600
                ))
            case "/functions/v1/issue-recovery-code":
                XCTAssertEqual(request.value(forHTTPHeaderField: "Authorization"), "Bearer access-user-a")
                return (200, Data(#"{"recoveryCode":"ABCDEFGHIJKLMNOPQRSTUVWXYZ123456"}"#.utf8))
            default:
                return (404, Data(#"{"message":"unexpected request"}"#.utf8))
            }
        }

        let service = makeService(requestObserver: { request in
            guard request.url?.path == "/functions/v1/issue-recovery-code" else { return }
            XCTAssertEqual(request.value(forHTTPHeaderField: "Authorization"), "Bearer access-user-a")
            counters.recordBody(request.httpBody ?? Data())
        })
        try await service.signIn(username: "learner_a", password: "test-password")
        try await service.issueRecoveryCode(currentPassword: "test-password")

        XCTAssertEqual(service.account?.id, "user-a")
        XCTAssertEqual(service.recoveryCode, "ABCDEFGHIJKLMNOPQRSTUVWXYZ123456")
        let body = try XCTUnwrap(counters.recordedBodies().first)
        let payload = try XCTUnwrap(JSONSerialization.jsonObject(with: body) as? [String: String])
        XCTAssertEqual(payload["password"], "test-password")
        service.signOut()
    }

    @MainActor
    func testRegistrationPublishesOneTimeRecoveryCodeAfterSuccessfulAuthentication() async throws {
        let code = String(repeating: "R", count: 32)
        AccountStubURLProtocol.handler = { request in
            switch request.url?.path {
            case "/functions/v1/username-register":
                return (201, try JSONSerialization.data(withJSONObject: ["created": true, "recoveryCode": code]))
            case "/auth/v1/token":
                return (200, Self.authBody(userID: "registered-user", username: "new_learner", refreshToken: "registered-refresh", expiresIn: 3600))
            default:
                return (404, Data(#"{"message":"unexpected request"}"#.utf8))
            }
        }
        let service = makeService()
        try await service.register(username: "New_Learner", password: "NewPassword!2026")
        XCTAssertEqual(service.account?.id, "registered-user")
        XCTAssertEqual(service.recoveryCode, code)
    }

    @MainActor
    func testRegistrationKeepsRecoveryCodeWhenAutomaticSignInFails() async throws {
        let code = String(repeating: "S", count: 32)
        AccountStubURLProtocol.handler = { request in
            switch request.url?.path {
            case "/functions/v1/username-register":
                return (201, try JSONSerialization.data(withJSONObject: ["created": true, "recoveryCode": code]))
            case "/auth/v1/token":
                return (400, Data(#"{"message":"temporary sign-in failure"}"#.utf8))
            default:
                return (404, Data(#"{"message":"unexpected request"}"#.utf8))
            }
        }
        let service = makeService()
        do {
            try await service.register(username: "new_learner", password: "NewPassword!2026")
            XCTFail("The simulated automatic sign-in failure must be surfaced.")
        } catch {
            XCTAssertNil(service.account)
        }
        XCTAssertEqual(service.recoveryCode, code)
    }

    @MainActor
    func testAccountRecoverySubmitsNormalizedUsernameAndOneTimeCodeWithoutSigningIn() async throws {
        let counters = RequestCounters()
        AccountStubURLProtocol.handler = { request in
            guard request.url?.path == "/functions/v1/recover-account" else {
                return (404, Data(#"{"message":"unexpected request"}"#.utf8))
            }
            XCTAssertNil(request.value(forHTTPHeaderField: "Authorization"))
            return (200, Data(#"{"success":true}"#.utf8))
        }

        let service = makeService(requestObserver: { request in
            guard request.url?.path == "/functions/v1/recover-account" else { return }
            XCTAssertNil(request.value(forHTTPHeaderField: "Authorization"))
            counters.recordBody(request.httpBody ?? Data())
        })
        let recoveryCode = String(repeating: "A", count: 32)
        try await service.recoverAccount(
            username: " Learner_A ",
            recoveryCode: recoveryCode,
            newPassword: "NewPassword!2026"
        )

        XCTAssertNil(service.account, "Password recovery must not silently create an authenticated app session.")
        let body = try XCTUnwrap(counters.recordedBodies().first)
        let payload = try XCTUnwrap(JSONSerialization.jsonObject(with: body) as? [String: String])
        XCTAssertEqual(payload["username"], "learner_a")
        XCTAssertEqual(payload["recoveryCode"], recoveryCode)
        XCTAssertEqual(payload["newPassword"], "NewPassword!2026")
    }

    @MainActor
    private func makeService(requestObserver: ((URLRequest) -> Void)? = nil) -> AccountService {
        let configuration = URLSessionConfiguration.ephemeral
        configuration.protocolClasses = [AccountStubURLProtocol.self]
        let session = URLSession(configuration: configuration)
        return AccountService(
            projectURL: URL(string: "https://preped-account-tests.invalid")!,
            publishableKey: "test-publishable-key",
            session: session,
            keychainService: "com.preped.tests.\(UUID().uuidString)",
            sessionStore: TestAccountSessionStore(),
            requestObserver: requestObserver
        )
    }

    nonisolated private static func authBody(
        userID: String,
        username: String,
        refreshToken: String,
        expiresIn: Int
    ) -> Data {
        let body: [String: Any] = [
            "access_token": "access-\(userID)",
            "refresh_token": refreshToken,
            "expires_in": expiresIn,
            "user": [
                "id": userID,
                "user_metadata": ["username": username]
            ]
        ]
        return (try? JSONSerialization.data(withJSONObject: body)) ?? Data()
    }
}

private final class TestAccountSessionStore: AccountSessionStore, @unchecked Sendable {
    private let lock = NSLock()
    private var value: StoredAuth?

    func read() -> StoredAuth? {
        lock.lock()
        defer { lock.unlock() }
        return value
    }

    func write(_ value: StoredAuth) throws {
        lock.lock()
        defer { lock.unlock() }
        self.value = value
    }

    func delete() {
        lock.lock()
        defer { lock.unlock() }
        value = nil
    }
}

private final class RequestCounters: @unchecked Sendable {
    private let lock = NSLock()
    private var counts: [String: Int] = [:]
    private var bodies: [Data] = []

    func recordBody(_ body: Data) {
        lock.lock()
        defer { lock.unlock() }
        bodies.append(body)
    }

    func recordedBodies() -> [Data] {
        lock.lock()
        defer { lock.unlock() }
        return bodies
    }

    @discardableResult
    func increment(_ key: String) -> Int {
        lock.lock()
        defer { lock.unlock() }
        counts[key, default: 0] += 1
        return counts[key, default: 0]
    }

    func value(_ key: String) -> Int {
        lock.lock()
        defer { lock.unlock() }
        return counts[key, default: 0]
    }
}

private final class AccountStubURLProtocol: URLProtocol {
    nonisolated(unsafe) static var handler: (@Sendable (URLRequest) throws -> (Int, Data))?

    override class func canInit(with request: URLRequest) -> Bool { true }
    override class func canonicalRequest(for request: URLRequest) -> URLRequest { request }

    override func startLoading() {
        guard let handler = Self.handler else {
            client?.urlProtocol(self, didFailWithError: URLError(.badServerResponse))
            return
        }
        let request = self.request
        // Run injected latency off URLSession's delegate queue so another
        // authentication request can complete while a refresh is suspended.
        let reference = WeakProtocolReference(self)
        DispatchQueue.global().async {
            do {
                let (statusCode, data) = try handler(request)
                guard let response = HTTPURLResponse(
                    url: request.url!,
                    statusCode: statusCode,
                    httpVersion: "HTTP/1.1",
                    headerFields: ["Content-Type": "application/json"]
                ), let target = reference.value else { return }
                target.client?.urlProtocol(target, didReceive: response, cacheStoragePolicy: .notAllowed)
                target.client?.urlProtocol(target, didLoad: data)
                target.client?.urlProtocolDidFinishLoading(target)
            } catch {
                guard let target = reference.value else { return }
                target.client?.urlProtocol(target, didFailWithError: error)
            }
        }
    }

    override func stopLoading() {}

}

private final class WeakProtocolReference: @unchecked Sendable {
    weak var value: AccountStubURLProtocol?
    init(_ value: AccountStubURLProtocol) { self.value = value }
}
