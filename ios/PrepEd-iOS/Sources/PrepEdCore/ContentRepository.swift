import Foundation
#if canImport(FoundationNetworking)
import FoundationNetworking
#endif

public enum ContentRepositoryError: Error, LocalizedError, Sendable {
    case certificationNotPublished(String)
    case invalidResponse(String)
    case questionCountMismatch(certification: String, expected: Int, actual: Int)
    case duplicateQuestionID(String)

    public var errorDescription: String? {
        switch self {
        case .certificationNotPublished(let name):
            return "\(name) content is not published by the current production content host."
        case .invalidResponse(let path):
            return "PrepEd returned an invalid content response for \(path)."
        case .questionCountMismatch(let certification, let expected, let actual):
            return "\(certification) expected \(expected) questions but loaded \(actual)."
        case .duplicateQuestionID(let id):
            return "PrepEd content contains a duplicate question ID: \(id)."
        }
    }
}

/// Read-only transport for the existing PrepEd static content. No question data is
/// copied into the iOS target or maintained as a second bank.
public struct ContentRepository: Sendable {
    public let baseURL: URL

    public init(baseURL: URL = URL(string: "https://preped.onrender.com")!) {
        self.baseURL = baseURL
    }

    public func loadQuestions(
        for certification: Certification,
        allowInternalPreview: Bool = false
    ) async throws -> [PrepQuestion] {
        let questions: [PrepQuestion]
        switch certification {
        case .fnpC, .fnpBC:
            questions = try await fetchArray(path: "data/fnp/questions.json")
        case .cmc:
            questions = try await fetchBatches(
                paths: (1...23).map { String(format: "content/cmc/batches/batch-%03d.json", $0) },
                wrapped: true
            )
        case .barkley:
            questions = try await fetchBatches(
                paths: (1...13).map { String(format: "data/barkley/batches/batch-%02d.json", $0) },
                wrapped: false
            )
        case .ccrnAdult:
            guard allowInternalPreview else {
                throw ContentRepositoryError.certificationNotPublished(certification.shortName)
            }
            // Production deliberately omits the CCRN draft asset. Do not silently
            // fall back to an unapproved branch, bundled copy, or GitHub raw URL.
            throw ContentRepositoryError.certificationNotPublished(certification.shortName)
        }

        let eligible = questions.filter { $0.isEligible(for: certification) }
        let expected: Int
        switch certification {
        case .fnpC, .fnpBC: expected = 1_093
        case .cmc: expected = 1_030
        case .barkley: expected = 553
        case .ccrnAdult: expected = 600
        }
        guard eligible.count == expected else {
            throw ContentRepositoryError.questionCountMismatch(
                certification: certification.shortName,
                expected: expected,
                actual: eligible.count
            )
        }
        try Self.validateUniqueIDs(eligible)
        return eligible.sorted { $0.id.localizedStandardCompare($1.id) == .orderedAscending }
    }

    private func fetchArray(path: String) async throws -> [PrepQuestion] {
        let data = try await fetchData(path: path)
        do {
            return try JSONDecoder().decode([PrepQuestion].self, from: data)
        } catch {
            throw ContentRepositoryError.invalidResponse(path)
        }
    }

    private func fetchBatches(paths: [String], wrapped: Bool) async throws -> [PrepQuestion] {
        try await withThrowingTaskGroup(of: [PrepQuestion].self) { group in
            for path in paths {
                group.addTask {
                    let data = try await self.fetchData(path: path)
                    do {
                        if wrapped {
                            return try JSONDecoder().decode(QuestionBatch.self, from: data).questions
                        }
                        return try JSONDecoder().decode([PrepQuestion].self, from: data)
                    } catch {
                        throw ContentRepositoryError.invalidResponse(path)
                    }
                }
            }
            var combined: [PrepQuestion] = []
            for try await batch in group { combined.append(contentsOf: batch) }
            return combined
        }
    }

    private func fetchData(path: String) async throws -> Data {
        let url = baseURL.appending(path: path)
        let (data, response) = try await URLSession.shared.data(from: url)
        guard let http = response as? HTTPURLResponse, (200..<300).contains(http.statusCode) else {
            throw ContentRepositoryError.invalidResponse(path)
        }
        return data
    }

    private static func validateUniqueIDs(_ questions: [PrepQuestion]) throws {
        var seen = Set<String>()
        for question in questions where !seen.insert(question.id).inserted {
            throw ContentRepositoryError.duplicateQuestionID(question.id)
        }
    }
}

private struct QuestionBatch: Decodable {
    let questions: [PrepQuestion]
}
