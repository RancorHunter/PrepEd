import Foundation
#if canImport(FoundationNetworking)
import FoundationNetworking
#endif
import XCTest
@testable import PrepEdCore

final class ContentRepositoryTests: XCTestCase {
    override func tearDown() {
        StubURLProtocol.handler = nil
        super.tearDown()
    }

    func testFNPContentFallsBackToDiskCacheWhenNetworkIsOffline() async throws {
        let baseURL = URL(string: "https://fnp-\(UUID().uuidString).test")!
        let data = Data("[\(fnpQuestion(id: "FNP-TEST-001"))]".utf8)
        StubURLProtocol.handler = { request in
            XCTAssertEqual(request.url?.path, "/data/fnp/questions.json")
            return (self.response(for: request), data)
        }
        let firstRepository = ContentRepository(
            baseURL: baseURL, internalPreviewBaseURL: nil, session: Self.session()
        )
        let first = try await firstRepository.loadQuestions(for: .fnpC)
        XCTAssertEqual(first.map(\.id), ["FNP-TEST-001"])

        StubURLProtocol.handler = { _ in throw URLError(.notConnectedToInternet) }
        let offlineRepository = ContentRepository(
            baseURL: baseURL, internalPreviewBaseURL: nil, session: Self.session()
        )
        let restored = try await offlineRepository.loadQuestions(for: .fnpC)
        XCTAssertEqual(restored.map(\.id), ["FNP-TEST-001"])
    }

    func testCMCLoaderAcceptsMixedArrayAndWrappedBatchFiles() async throws {
        let baseURL = URL(string: "https://cmc-\(UUID().uuidString).test")!
        StubURLProtocol.handler = { request in
            let batch = Int((request.url?.lastPathComponent ?? "batch-000.json")
                .replacingOccurrences(of: "batch-", with: "")
                .replacingOccurrences(of: ".json", with: "")) ?? 0
            let id = String(format: "CMC-%04d", batch)
            let question = self.cmcQuestion(id: id)
            let body = batch.isMultiple(of: 2)
                ? "[\(question)]"
                : #"{"questions":[\#(question)]}"#
            return (self.response(for: request), Data(body.utf8))
        }
        let repository = ContentRepository(
            baseURL: baseURL, internalPreviewBaseURL: nil, session: Self.session()
        )
        let questions = try await repository.loadQuestions(for: .cmc)
        XCTAssertEqual(questions.count, 23)
        XCTAssertEqual(Set(questions.map(\.id)).count, 23)
    }

    func testCCRNLoadsOnlyFromTheConfiguredInternalPreviewHost() async throws {
        let productionURL = URL(string: "https://production-\(UUID().uuidString).test")!
        let previewURL = URL(string: "https://preview-\(UUID().uuidString).test")!
        let wrapped = """
        {"bankVersion":"test","questions":[\(ccrnQuestion(id: "CCRN-TEST-001"))]}
        """
        let data = Data(wrapped.utf8)
        StubURLProtocol.handler = { request in
            XCTAssertEqual(request.url?.host, previewURL.host)
            XCTAssertEqual(request.url?.path, "/data/ccrn/questions.json")
            return (self.response(for: request), data)
        }
        let repository = ContentRepository(
            baseURL: productionURL, internalPreviewBaseURL: previewURL, session: Self.session()
        )
        let questions = try await repository.loadQuestions(for: .ccrnAdult)
        XCTAssertEqual(questions.map(\.id), ["CCRN-TEST-001"])
    }

    func testDefaultRepositoryPinsFNPAndCMCToImmutableDevelopmentContent() {
        XCTAssertEqual(
            ContentRepository().baseURL.absoluteString,
            "https://raw.githubusercontent.com/RancorHunter/PrepEd/119ec75e27e6d1ed87f36572f558a58bdd1cfc33"
        )
    }

    func testDefaultRepositoryPinsDedicatedCCRNPreviewRevision() {
        XCTAssertEqual(
            ContentRepository().internalPreviewBaseURL?.absoluteString,
            "https://raw.githubusercontent.com/RancorHunter/PrepEd/9d3c1d3bf394eef73fd5fd526025c0c87c17af72"
        )
    }

    func testDefaultRepositoryPinsDedicatedBarkleyPracticeRevision() {
        XCTAssertEqual(
            ContentRepository().practiceContentBaseURL?.absoluteString,
            "https://raw.githubusercontent.com/RancorHunter/PrepEd/788c7dafbe4983881b2e00b95d44c0e789d5d4bd"
        )
    }

    func testBarkleyLoadsOnlyFromConfiguredPracticeBranch() async throws {
        let productionURL = URL(string: "https://production-\(UUID().uuidString).test")!
        let practiceURL = URL(string: "https://raw.githubusercontent.com/RancorHunter/PrepEd/feat/preped-ios-native-foundation")!
        StubURLProtocol.handler = { request in
            XCTAssertEqual(request.url?.host, practiceURL.host)
            XCTAssertTrue(request.url?.path.hasPrefix("/RancorHunter/PrepEd/feat/preped-ios-native-foundation/data/barkley/batches/") == true)
            return (HTTPURLResponse(url: request.url!, statusCode: 200, httpVersion: "HTTP/1.1", headerFields: ["Content-Type": "application/json"])!, Data("[]".utf8))
        }
        let repository = ContentRepository(
            baseURL: productionURL,
            internalPreviewBaseURL: nil,
            practiceContentBaseURL: practiceURL,
            session: Self.session()
        )
        do {
            _ = try await repository.loadQuestions(for: .barkley)
            XCTFail("An empty Barkley source should be rejected after proving the practice host was used.")
        } catch {
            XCTAssertTrue(error is ContentRepositoryError)
        }
    }

    func testCCRNRemainsUnavailableWhenInternalPreviewIsDisabled() async {
        let repository = ContentRepository(
            baseURL: URL(string: "https://production-\(UUID().uuidString).test")!,
            internalPreviewBaseURL: nil,
            session: Self.session()
        )
        do {
            _ = try await repository.loadQuestions(for: .ccrnAdult)
            XCTFail("CCRN should not load from the production content host when preview is disabled.")
        } catch let error as ContentRepositoryError {
            XCTAssertEqual(error.errorDescription, "CCRN Adult content is not published by the current production content host.")
        } catch {
            XCTFail("Unexpected error: \(error)")
        }
    }

    func testFNPQuestionsAwaitingIndependentReviewAreExcludedFromBothCertifications() async throws {
        let baseURL = URL(string: "https://fnp-review-gate-\(UUID().uuidString).test")!
        let approved = fnpQuestion(id: "FNP-ELIGIBLE-001")
        let pending = fnpQuestion(
            id: "FNP-PENDING-001",
            reviewStatus: "draft_needs_evidence_based_verification",
            aanpcbEligible: false,
            anccEligible: false
        )
        StubURLProtocol.handler = { request in
            XCTAssertEqual(request.url?.path, "/data/fnp/questions.json")
            return (self.response(for: request), Data("[\(approved),\(pending)]".utf8))
        }

        let repository = ContentRepository(
            baseURL: baseURL,
            internalPreviewBaseURL: nil,
            session: Self.session()
        )

        let fnpC = try await repository.loadQuestions(for: .fnpC)
        let fnpBC = try await repository.loadQuestions(for: .fnpBC)

        XCTAssertEqual(fnpC.map(\.id), ["FNP-ELIGIBLE-001"])
        XCTAssertEqual(fnpBC.map(\.id), ["FNP-ELIGIBLE-001"])
    }

    func testDuplicateQuestionIDsAreRejected() async {
        let baseURL = URL(string: "https://duplicate-\(UUID().uuidString).test")!
        let question = fnpQuestion(id: "FNP-DUPLICATE")
        StubURLProtocol.handler = { request in
            (self.response(for: request), Data("[\(question),\(question)]".utf8))
        }
        let repository = ContentRepository(
            baseURL: baseURL, internalPreviewBaseURL: nil, session: Self.session()
        )
        do {
            _ = try await repository.loadQuestions(for: .fnpC)
            XCTFail("Duplicate question IDs must be rejected.")
        } catch let error as ContentRepositoryError {
            XCTAssertEqual(error.errorDescription, "PrepEd content contains a duplicate question ID: FNP-DUPLICATE.")
        } catch {
            XCTFail("Unexpected error: \(error)")
        }
    }

    private static func session() -> URLSession {
        let configuration = URLSessionConfiguration.ephemeral
        configuration.protocolClasses = [StubURLProtocol.self]
        return URLSession(configuration: configuration)
    }

    private func response(for request: URLRequest) -> HTTPURLResponse {
        HTTPURLResponse(
            url: request.url!, statusCode: 200, httpVersion: "HTTP/1.1",
            headerFields: ["Content-Type": "application/json", "Cache-Control": "no-store"]
        )!
    }

    private func fnpQuestion(
        id: String,
        reviewStatus: String = "clinically_reviewed",
        aanpcbEligible: Bool = true,
        anccEligible: Bool = true
    ) -> String {
        """
        {
          "questionId":"\(id)",
          "title":"FNP fixture",
          "stem":"Fixture stem",
          "options":{"A":"One","B":"Two","C":"Three","D":"Four"},
          "correctOptionId":"A",
          "rationale":"Because",
          "examMappings":{
            "aanpcbFnpC":{"eligible":\(aanpcbEligible),"practiceDomain":"assess"},
            "anccFnpBc":{"eligible":\(anccEligible),"contentDomain":"assessment"}
          },
          "reviewStatus":"\(reviewStatus)"
        }
        """
    }

    private func cmcQuestion(id: String) -> String {
        let domains = [
            "I. Cardiovascular Conditions",
            "II. Non-Cardiovascular Conditions",
            "III. Therapeutic Interventions",
            "IV. Monitoring and Diagnostics"
        ]
        let domain = domains[(Int(id.suffix(4)) ?? 1) % domains.count]
        return """
        {
          "id":"\(id)",
          "domain":"\(domain)",
          "stem":"CMC fixture stem",
          "options":{"A":"One","B":"Two","C":"Three","D":"Four"},
          "correctAnswer":"A",
          "rationale":"Because",
          "distractorRationales":"B: Incorrect. C: Incorrect. D: Incorrect.",
          "clinicalReviewStatus":"evidence_based_verified",
          "references":[{"title":"Guideline"}]
        }
        """
    }

    private func ccrnQuestion(id: String) -> String {
        """
        {
          "questionId":"\(id)",
          "title":"CCRN fixture",
          "stem":"Fixture stem",
          "options":{"A":"One","B":"Two","C":"Three","D":"Four"},
          "correctOptionId":"A",
          "rationale":"Because",
          "domain":"cardiovascular",
          "examMappings":{"ccrnAdultDirectCare":{"eligible":true,"domain":"cardiovascular"}},
          "reviewStatus":"draft_needs_evidence_based_verification"
        }
        """
    }
}

private final class StubURLProtocol: URLProtocol {
    nonisolated(unsafe) static var handler: ((URLRequest) throws -> (HTTPURLResponse, Data))?

    override class func canInit(with request: URLRequest) -> Bool { true }
    override class func canonicalRequest(for request: URLRequest) -> URLRequest { request }

    override func startLoading() {
        guard let handler = Self.handler else {
            client?.urlProtocol(self, didFailWithError: URLError(.badServerResponse))
            return
        }
        do {
            let (response, data) = try handler(request)
            client?.urlProtocol(self, didReceive: response, cacheStoragePolicy: .notAllowed)
            client?.urlProtocol(self, didLoad: data)
            client?.urlProtocolDidFinishLoading(self)
        } catch {
            client?.urlProtocol(self, didFailWithError: error)
        }
    }

    override func stopLoading() {}
}
