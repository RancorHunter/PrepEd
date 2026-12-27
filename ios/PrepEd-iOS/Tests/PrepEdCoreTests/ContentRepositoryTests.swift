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

    private func fnpQuestion(id: String) -> String {
        """
        {
          "questionId":"\(id)",
          "title":"FNP fixture",
          "stem":"Fixture stem",
          "options":{"A":"One","B":"Two","C":"Three","D":"Four"},
          "correctOptionId":"A",
          "rationale":"Because",
          "examMappings":{"aanpcbFnpC":{"eligible":true,"practiceDomain":"assess"}},
          "reviewStatus":"clinically_reviewed"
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
