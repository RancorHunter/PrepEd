import Foundation
import PrepEdCore
import Security
import Combine

public struct PrepEdAccount: Codable, Sendable {
    public let id: String
    public let username: String
}

private struct AuthResponse: Decodable {
    struct Metadata: Decodable {
        let username: String?
    }
    struct User: Decodable {
        let id: String
        let app_metadata: Metadata?
        let user_metadata: Metadata?
    }
    let access_token: String
    let refresh_token: String
    let expires_in: Int
    let user: User
}

private struct RecoveryCodeResponse: Decodable {
    let recoveryCode: String
}

private struct RegistrationResponse: Decodable {
    let recoveryCode: String
}

@MainActor
public final class AccountService: ObservableObject {
    public static let shared = AccountService()

    @Published public private(set) var account: PrepEdAccount?
    @Published public private(set) var isBusy = false
    @Published public private(set) var lastError: String?
    @Published public private(set) var recoveryCode: String?

    private let projectURL: URL
    // Publishable client key only. Never embed a Supabase secret/service-role key in iOS.
    private let publishableKey: String
    private let sessionStore: any AccountSessionStore
    private let session: URLSession
    // Test-only observer captures the prepared request before URLSession may
    // convert its body into a one-shot stream for URLProtocol.
    private let requestObserver: ((URLRequest) -> Void)?
    private var storedAuth: StoredAuth?
    private var progressSyncTail: Task<Void, Never>?
    // Coalesce simultaneous refreshes so rotating refresh tokens are never
    // redeemed concurrently by overlapping API requests.
    private var refreshInFlight: Task<StoredAuth, Error>?
    private var refreshInFlightID: UUID?
    private var authGeneration = 0
    private var authRequestGeneration = 0

    // Internal dependency injection keeps production defaults unchanged while
    // allowing deterministic URLProtocol failure-injection tests on Apple platforms.
    init(
        // Native development builds default to the isolated Free-tier staging
        // project. Production remains untouched until a separately authorized release.
        projectURL: URL = URL(string: ProcessInfo.processInfo.environment["PREPED_SUPABASE_URL"] ?? "https://zqkkfekpjgktdcnroqje.supabase.co")!,
        publishableKey: String = ProcessInfo.processInfo.environment["PREPED_SUPABASE_PUBLISHABLE_KEY"] ?? "sb_publishable_xlr0xrVlh29AIO3taKim9Q_g_HDgsai",
        session: URLSession = .shared,
        keychainService: String = "com.preped.ios.account",
        sessionStore: (any AccountSessionStore)? = nil,
        requestObserver: ((URLRequest) -> Void)? = nil
    ) {
        self.projectURL = projectURL
        self.publishableKey = publishableKey
        self.session = session
        self.requestObserver = requestObserver
        self.sessionStore = sessionStore ?? KeychainAccountSessionStore(service: keychainService)
        storedAuth = self.sessionStore.read()
        account = storedAuth?.account
    }

    public func signIn(username: String, password: String) async throws {
        // A recovery code is a one-time credential. Do not leave a previously
        // issued code visible when the user starts a new sign-in/account switch.
        recoveryCode = nil
        let normalized = try Self.normalize(username)
        try await authenticate(email: normalized + "@users.preped.invalid", password: password)
    }

    private func authenticate(email: String, password: String) async throws {
        authRequestGeneration += 1
        let requestGeneration = authRequestGeneration
        isBusy = true
        lastError = nil
        defer { isBusy = false }

        var request = URLRequest(
            url: projectURL.appending(path: "auth/v1/token").appending(queryItems: [
                URLQueryItem(name: "grant_type", value: "password")
            ])
        )
        request.httpMethod = "POST"
        request.setValue(publishableKey, forHTTPHeaderField: "apikey")
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        request.httpBody = try JSONSerialization.data(withJSONObject: [
            "email": email,
            "password": password
        ])

        do {
            let (data, response) = try await session.data(for: request)
            guard let http = response as? HTTPURLResponse, (200..<300).contains(http.statusCode) else {
                throw Self.serverError(data, fallback: "Sign-in failed. Check your username and password.")
            }
            guard requestGeneration == authRequestGeneration else {
                throw AccountError.accountChanged
            }
            let decoded = try JSONDecoder().decode(AuthResponse.self, from: data)
            let username = decoded.user.app_metadata?.username
                ?? decoded.user.user_metadata?.username
                ?? email.components(separatedBy: "@").first
                ?? "Learner"
            let newAccount = PrepEdAccount(id: decoded.user.id, username: username)
            let newAuth = StoredAuth(
                accessToken: decoded.access_token,
                refreshToken: decoded.refresh_token,
                expiresAt: Date().addingTimeInterval(TimeInterval(max(0, decoded.expires_in - 60))),
                account: newAccount
            )
            try sessionStore.write(newAuth)
            authGeneration += 1
            refreshInFlight = nil
            refreshInFlightID = nil
            storedAuth = newAuth
            account = newAccount
            lastError = nil
        } catch {
            if requestGeneration == authRequestGeneration {
                lastError = error.localizedDescription
            }
            throw error
        }
    }

    public func register(username: String, password: String) async throws {
        recoveryCode = nil
        let normalized = try Self.normalize(username)
        guard AccountPasswordPolicy.isValid(password) else {
            throw AccountError.invalidCredentials("Use at least 10 characters and no more than 72 UTF-8 bytes.")
        }
        authRequestGeneration += 1
        let requestGeneration = authRequestGeneration
        isBusy = true
        defer { isBusy = false }
        var request = URLRequest(url: projectURL.appending(path: "functions/v1/username-register"))
        request.httpMethod = "POST"
        request.setValue(publishableKey, forHTTPHeaderField: "apikey")
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        request.httpBody = try JSONSerialization.data(withJSONObject: ["username": normalized, "password": password])
        let (data, response) = try await session.data(for: request)
        guard let http = response as? HTTPURLResponse, (200..<300).contains(http.statusCode) else {
            throw Self.serverError(data, fallback: "Account registration failed.")
        }
        guard requestGeneration == authRequestGeneration else {
            throw AccountError.accountChanged
        }
        let registration = try JSONDecoder().decode(RegistrationResponse.self, from: data)
        // Preserve the one-time credential as soon as registration succeeds.
        // Automatic sign-in is a separate network operation and must not hide
        // or discard the recovery code if that request fails.
        recoveryCode = registration.recoveryCode
        try await authenticate(email: normalized + "@users.preped.invalid", password: password)
    }

    public func issueRecoveryCode(currentPassword: String) async throws {
        let auth = try await validAuth()
        let requestGeneration = authRequestGeneration
        let generation = authGeneration
        isBusy = true
        defer { isBusy = false }
        var request = URLRequest(url: projectURL.appending(path: "functions/v1/issue-recovery-code"))
        request.httpMethod = "POST"
        request.setValue(publishableKey, forHTTPHeaderField: "apikey")
        request.setValue("Bearer " + auth.accessToken, forHTTPHeaderField: "Authorization")
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        request.httpBody = try JSONSerialization.data(withJSONObject: ["password": currentPassword])
        requestObserver?(request)
        let (data, response) = try await session.data(for: request)
        guard let http = response as? HTTPURLResponse else {
            throw AccountError.server("The authentication server returned an invalid response.")
        }
        guard (200..<300).contains(http.statusCode) else {
            invalidateSessionIfUnauthorized(
                response, auth: auth,
                requestGeneration: requestGeneration, generation: generation
            )
            throw Self.serverError(data, fallback: "Could not create a recovery code.")
        }
        let issuedCode = try JSONDecoder().decode(RecoveryCodeResponse.self, from: data).recoveryCode
        guard requestGeneration == authRequestGeneration,
              generation == authGeneration,
              storedAuth?.refreshToken == auth.refreshToken else {
            throw AccountError.accountChanged
        }
        recoveryCode = issuedCode
    }

    public func clearRecoveryCode() {
        recoveryCode = nil
    }

    public func recoverAccount(username: String, recoveryCode: String, newPassword: String) async throws {
        let normalized = try Self.normalize(username)
        guard AccountPasswordPolicy.isValid(newPassword) else {
            throw AccountError.invalidCredentials("Use at least 10 characters and no more than 72 UTF-8 bytes.")
        }
        isBusy = true
        defer { isBusy = false }
        var request = URLRequest(url: projectURL.appending(path: "functions/v1/recover-account"))
        request.httpMethod = "POST"
        request.setValue(publishableKey, forHTTPHeaderField: "apikey")
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        request.httpBody = try JSONSerialization.data(withJSONObject: [
            "username": normalized, "recoveryCode": recoveryCode, "newPassword": newPassword
        ])
        requestObserver?(request)
        let (data, response) = try await session.data(for: request)
        guard let http = response as? HTTPURLResponse, (200..<300).contains(http.statusCode) else {
            throw Self.serverError(data, fallback: "Account recovery failed.")
        }
    }

    public func deleteAccount(currentPassword: String) async throws {
        let auth = try await validAuth()
        let requestGeneration = authRequestGeneration
        let generation = authGeneration
        isBusy = true
        defer { isBusy = false }
        var request = URLRequest(url: projectURL.appending(path: "functions/v1/delete-account"))
        request.httpMethod = "POST"
        request.setValue(publishableKey, forHTTPHeaderField: "apikey")
        request.setValue("Bearer " + auth.accessToken, forHTTPHeaderField: "Authorization")
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        request.httpBody = try JSONSerialization.data(withJSONObject: ["password": currentPassword])
        let (data, response) = try await session.data(for: request)
        guard let http = response as? HTTPURLResponse else {
            throw AccountError.server("The authentication server returned an invalid response.")
        }
        guard (200..<300).contains(http.statusCode) else {
            invalidateSessionIfUnauthorized(
                response, auth: auth,
                requestGeneration: requestGeneration, generation: generation
            )
            throw Self.serverError(data, fallback: "Account deletion failed.")
        }
        ProgressStorageKey.clearLocalData(accountID: auth.account.id)
        guard requestGeneration == authRequestGeneration,
              generation == authGeneration,
              storedAuth?.refreshToken == auth.refreshToken else {
            throw AccountError.accountChanged
        }
        authRequestGeneration += 1
        authGeneration += 1
        refreshInFlight = nil
        refreshInFlightID = nil
        storedAuth = nil
        account = nil
        recoveryCode = nil
        sessionStore.delete()
    }

    public func signOut() {
        authRequestGeneration += 1
        authGeneration += 1
        refreshInFlight = nil
        refreshInFlightID = nil
        if let token = storedAuth?.accessToken {
            Task { [projectURL, publishableKey, session] in
                var request = URLRequest(url: projectURL.appending(path: "auth/v1/logout").appending(queryItems: [URLQueryItem(name: "scope", value: "local")]))
                request.httpMethod = "POST"
                request.setValue(publishableKey, forHTTPHeaderField: "apikey")
                request.setValue("Bearer \(token)", forHTTPHeaderField: "Authorization")
                _ = try? await session.data(for: request)
            }
        }
        storedAuth = nil
        account = nil
        recoveryCode = nil
        lastError = nil
        sessionStore.delete()
    }

    /// Fetches only the signed-in user's certification slice from the shared
    /// progress row. Row-level security enforces ownership on the server.
    public func fetchProgressState() async throws -> [String: Any] {
        let auth = try await validAuth()
        let requestGeneration = authRequestGeneration
        let generation = authGeneration
        var components = URLComponents(url: projectURL.appending(path: "rest/v1/user_progress"), resolvingAgainstBaseURL: false)!
        components.queryItems = [
            URLQueryItem(name: "select", value: "payload"),
            URLQueryItem(name: "user_id", value: "eq.\(auth.account.id)")
        ]
        var request = URLRequest(url: components.url!)
        request.httpMethod = "GET"
        request.setValue(publishableKey, forHTTPHeaderField: "apikey")
        request.setValue("Bearer \(auth.accessToken)", forHTTPHeaderField: "Authorization")
        let (data, response) = try await session.data(for: request)
        guard let http = response as? HTTPURLResponse else {
            throw AccountError.server("The progress server returned an invalid response.")
        }
        guard (200..<300).contains(http.statusCode) else {
            invalidateSessionIfUnauthorized(
                response, auth: auth,
                requestGeneration: requestGeneration, generation: generation
            )
            throw Self.serverError(data, fallback: "Could not load cloud progress.")
        }
        let rows = (try? JSONSerialization.jsonObject(with: data)) as? [[String: Any]]
        let payload = rows?.first?["payload"] as? [String: Any]
        return payload ?? [:]
    }

    /// Syncs one certification slice while preserving other certifications in the
    /// same user_progress payload. RLS remains the server-side ownership boundary.
    public func syncProgressState(
        _ incomingProgress: Data,
        expectedAccountID: String? = nil
    ) async throws {
        guard let expectedID = expectedAccountID ?? account?.id else {
            throw AccountError.notSignedIn
        }
        let encodedProgress = incomingProgress
        let previous = progressSyncTail
        let operation = Task { @MainActor in
            await previous?.value
            try await self.performProgressSync(encodedProgress, expectedAccountID: expectedID)
        }
        progressSyncTail = Task { @MainActor in
            _ = try? await operation.value
        }
        try await operation.value
    }

    private func performProgressSync(
        _ incomingProgress: Data,
        expectedAccountID: String
    ) async throws {
        let auth = try await validAuth()
        guard auth.account.id == expectedAccountID else {
            throw AccountError.notSignedIn
        }
        let requestGeneration = authRequestGeneration
        let generation = authGeneration
        let payload = try JSONSerialization.jsonObject(with: incomingProgress) as? [String: Any]
        guard let payload else { throw ProgressPayloadMergerError.invalidPayload }
        var request = URLRequest(url: projectURL.appending(path: "rest/v1/rpc/merge_user_progress"))
        request.httpMethod = "POST"
        request.setValue(publishableKey, forHTTPHeaderField: "apikey")
        request.setValue("Bearer \(auth.accessToken)", forHTTPHeaderField: "Authorization")
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        request.httpBody = try JSONSerialization.data(withJSONObject: ["p_incoming": payload])
        requestObserver?(request)
        let (responseData, response) = try await session.data(for: request)
        guard let http = response as? HTTPURLResponse else {
            throw AccountError.server("The progress server returned an invalid response.")
        }
        guard (200..<300).contains(http.statusCode) else {
            invalidateSessionIfUnauthorized(
                response, auth: auth,
                requestGeneration: requestGeneration, generation: generation
            )
            throw Self.serverError(responseData, fallback: "Could not atomically merge cloud progress.")
        }
    }

    /// A revoked/expired JWT can be rejected before its local expiry timestamp.
    /// Clear only the same session that made the request; never sign out an account
    /// that replaced it while the request was in flight.
    private func invalidateSessionIfUnauthorized(
        _ response: URLResponse,
        auth: StoredAuth,
        requestGeneration: Int,
        generation: Int
    ) {
        guard let http = response as? HTTPURLResponse,
              http.statusCode == 401,
              requestGeneration == authRequestGeneration,
              generation == authGeneration,
              storedAuth?.refreshToken == auth.refreshToken else {
            return
        }
        signOut()
    }

    private func validAuth() async throws -> StoredAuth {
        guard let auth = storedAuth else { throw AccountError.notSignedIn }
        if auth.expiresAt > Date() { return auth }

        if let refreshInFlight, let refreshInFlightID {
            return try await awaitRefresh(refreshInFlight, requestID: refreshInFlightID)
        }

        let requestID = UUID()
        let generation = authGeneration
        let task = Task { @MainActor in
            try await self.refreshAuth(auth, generation: generation)
        }
        refreshInFlight = task
        refreshInFlightID = requestID
        return try await awaitRefresh(task, requestID: requestID)
    }

    private func awaitRefresh(
        _ task: Task<StoredAuth, Error>,
        requestID: UUID
    ) async throws -> StoredAuth {
        do {
            let refreshed = try await task.value
            if refreshInFlightID == requestID {
                refreshInFlight = nil
                refreshInFlightID = nil
            }
            return refreshed
        } catch {
            if refreshInFlightID == requestID {
                refreshInFlight = nil
                refreshInFlightID = nil
            }
            throw error
        }
    }

    private func refreshAuth(_ auth: StoredAuth, generation: Int) async throws -> StoredAuth {
        var request = URLRequest(
            url: projectURL.appending(path: "auth/v1/token").appending(queryItems: [
                URLQueryItem(name: "grant_type", value: "refresh_token")
            ])
        )
        request.httpMethod = "POST"
        request.setValue(publishableKey, forHTTPHeaderField: "apikey")
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        request.httpBody = try JSONSerialization.data(withJSONObject: ["refresh_token": auth.refreshToken])

        let (data, response) = try await session.data(for: request)
        guard generation == authGeneration,
              storedAuth?.refreshToken == auth.refreshToken else {
            throw AccountError.notSignedIn
        }
        guard let http = response as? HTTPURLResponse else {
            throw AccountError.server("The authentication server returned an invalid response.")
        }
        guard (200..<300).contains(http.statusCode) else {
            // Supabase rejects an invalid or revoked refresh token with a
            // definitive 400/401. Preserve the stored session for transient
            // server, rate-limit, and gateway failures so the next request can retry.
            if http.statusCode == 400 || http.statusCode == 401 {
                signOut()
            }
            throw Self.serverError(data, fallback: "Your session could not be refreshed. Please try again.")
        }

        let decoded = try JSONDecoder().decode(AuthResponse.self, from: data)
        let refreshed = StoredAuth(
            accessToken: decoded.access_token,
            refreshToken: decoded.refresh_token,
            expiresAt: Date().addingTimeInterval(TimeInterval(max(0, decoded.expires_in - 60))),
            account: auth.account
        )
        guard generation == authGeneration,
              storedAuth?.refreshToken == auth.refreshToken else {
            throw AccountError.notSignedIn
        }
        try sessionStore.write(refreshed)
        storedAuth = refreshed
        return refreshed
    }

    private static func normalize(_ value: String) throws -> String {
        let username = value.trimmingCharacters(in: .whitespacesAndNewlines).lowercased()
        guard username.range(of: "^[a-z0-9][a-z0-9_]{2,23}$", options: .regularExpression) != nil else {
            throw AccountError.invalidCredentials("Choose a username with 3–24 letters, numbers, or underscores.")
        }
        return username
    }

    private static func serverError(_ data: Data, fallback: String) -> AccountError {
        let body = (try? JSONSerialization.jsonObject(with: data)) as? [String: Any]
        let message = body?["error"] as? String ?? body?["message"] as? String ?? fallback
        return .server(message)
    }


}

public enum AccountError: Error, LocalizedError {
    case notSignedIn
    case accountChanged
    case invalidCredentials(String)
    case server(String)
    case keychain(OSStatus)

    public var errorDescription: String? {
        switch self {
        case .notSignedIn: "Sign in to sync progress."
        case .accountChanged: "The active account changed while this request was in progress. The current account session was preserved; retry the action if needed."
        case .invalidCredentials(let message), .server(let message): message
        case .keychain(let status): "Secure account storage failed (\(status))."
        }
    }
}
