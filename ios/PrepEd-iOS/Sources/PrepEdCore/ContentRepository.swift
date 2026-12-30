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
    public let internalPreviewBaseURL: URL?
    public let practiceContentBaseURL: URL?
    private let session: URLSession
    private let cache: ContentDiskCache

    public init(
        // FNP and CMC content is pinned to the immutable native-development source.
        // This keeps the iOS build independent of browser production deployments.
        baseURL: URL = URL(string: "https://raw.githubusercontent.com/RancorHunter/PrepEd/119ec75e27e6d1ed87f36572f558a58bdd1cfc33")!,
        internalPreviewBaseURL: URL? = URL(string: "https://raw.githubusercontent.com/RancorHunter/PrepEd/9d3c1d3bf394eef73fd5fd526025c0c87c17af72"),
        practiceContentBaseURL: URL? = URL(string: "https://raw.githubusercontent.com/RancorHunter/PrepEd/788c7dafbe4983881b2e00b95d44c0e789d5d4bd"),
        session: URLSession = .shared
    ) {
        self.baseURL = baseURL
        self.internalPreviewBaseURL = internalPreviewBaseURL
        self.practiceContentBaseURL = practiceContentBaseURL
        self.session = session
        self.cache = .shared
    }

    public func loadQuestions(for certification: Certification) async throws -> [PrepQuestion] {
        let questions: [PrepQuestion]
        let isPreview: Bool
        switch certification {
        case .fnpC, .fnpBC:
            isPreview = false
            questions = try await fetchArray(path: "data/fnp/questions.json")
        case .cmc:
            isPreview = false
            questions = try await fetchBatches(
                paths: (1...23).map { String(format: "content/cmc/batches/batch-%03d.json", $0) }
            )
        case .barkley:
            isPreview = false
            guard let practiceContentBaseURL else {
                throw ContentRepositoryError.certificationNotPublished(certification.shortName)
            }
            questions = try await fetchBatches(
                paths: (1...13).map { String(format: "data/barkley/batches/batch-%02d.json", $0) },
                from: practiceContentBaseURL
            )
        case .ccrnAdult:
            guard let internalPreviewBaseURL else {
                throw ContentRepositoryError.certificationNotPublished(certification.shortName)
            }
            // Production deliberately omits the CCRN draft asset. Preview must be
            // explicitly configured to point at a local/internal preview host.
            isPreview = true
            questions = try await ContentRepository(
                baseURL: internalPreviewBaseURL, session: session
            ).fetchArray(path: "data/ccrn/questions.json")
        }

        let eligible = questions.filter { $0.isEligible(for: certification, preview: isPreview) }
        guard !eligible.isEmpty else {
            throw ContentRepositoryError.invalidResponse("No eligible questions found for \(certification.shortName)")
        }
        try Self.validateUniqueIDs(eligible)
        return eligible.sorted { $0.id.localizedStandardCompare($1.id) == .orderedAscending }
    }

    private func fetchArray(path: String) async throws -> [PrepQuestion] {
        let data = try await fetchData(path: path)
        do {
            let decoder = JSONDecoder()
            if let questions = try? decoder.decode([PrepQuestion].self, from: data) {
                return questions
            }
            return try decoder.decode(QuestionBank.self, from: data).questions
        } catch {
            throw ContentRepositoryError.invalidResponse(path)
        }
    }

    private func fetchBatches(paths: [String], from sourceBaseURL: URL? = nil) async throws -> [PrepQuestion] {
        try await withThrowingTaskGroup(of: [PrepQuestion].self) { group in
            for path in paths {
                group.addTask {
                    let data = try await self.fetchData(path: path, from: sourceBaseURL)
                    do {
                        if let questions = try? JSONDecoder().decode([PrepQuestion].self, from: data) {
                            guard !questions.isEmpty else {
                                throw ContentRepositoryError.invalidResponse(path)
                            }
                            return questions
                        }
                        let questions = try JSONDecoder().decode(QuestionBatch.self, from: data).questions
                        guard !questions.isEmpty else {
                            throw ContentRepositoryError.invalidResponse(path)
                        }
                        return questions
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

    private func fetchData(path: String, from sourceBaseURL: URL? = nil) async throws -> Data {
        let url = (sourceBaseURL ?? baseURL).appending(path: path)
        var request = URLRequest(url: url)
        // Reuse previously downloaded immutable JSON when offline. URLCache stores
        // each source file independently so a partial batch download can recover.
        request.cachePolicy = .useProtocolCachePolicy
        request.timeoutInterval = 25
        do {
            let (data, response) = try await session.data(for: request)
            guard let http = response as? HTTPURLResponse, (200..<300).contains(http.statusCode) else {
                throw ContentRepositoryError.invalidResponse(path)
            }
            await cache.store(data, for: url)
            return data
        } catch {
            if let cached = await cache.load(for: url) {
                return cached
            }
            throw error
        }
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

struct QuestionBank: Decodable {
    let questions: [PrepQuestion]
}


/// Persistent per-asset cache. It keeps each immutable source JSON file separately,
/// allowing a partial multi-batch download to recover while offline.
actor ContentDiskCache {
    static let shared = ContentDiskCache()

    private let directory: URL
    private let legacyDirectory: URL?

    init(directory: URL? = nil) {
        let fileManager = FileManager.default
        if let directory {
            self.directory = directory
            self.legacyDirectory = nil
        } else {
            self.directory = fileManager.urls(
                for: .applicationSupportDirectory,
                in: .userDomainMask
            ).first!.appendingPathComponent("PrepEdContentCache", isDirectory: true)
            self.legacyDirectory = fileManager.urls(
                for: .cachesDirectory,
                in: .userDomainMask
            ).first?.appendingPathComponent("PrepEdContentCache", isDirectory: true)
        }
        try? fileManager.createDirectory(
            at: self.directory,
            withIntermediateDirectories: true
        )
        // The content is reproducible from PrepEd's published source; keep it
        // persistent for offline use but exclude it from Apple-device backups.
        #if os(iOS) || os(macOS)
        var values = URLResourceValues()
        values.isExcludedFromBackup = true
        var cacheDirectory = self.directory
        try? cacheDirectory.setResourceValues(values)
        #endif
    }

    func load(for url: URL) -> Data? {
        if let current = try? Data(contentsOf: fileURL(for: url, in: directory)) {
            return current
        }
        // Preserve offline content downloaded by earlier versions, which used
        // the purgeable Caches directory, and migrate it lazily on first read.
        guard let legacyDirectory,
              let legacy = try? Data(contentsOf: fileURL(for: url, in: legacyDirectory)) else {
            return nil
        }
        store(legacy, for: url)
        return legacy
    }

    func store(_ data: Data, for url: URL) {
        try? data.write(to: fileURL(for: url, in: directory), options: .atomic)
    }

    private func fileURL(for url: URL, in directory: URL) -> URL {
        let key = Data(url.absoluteString.utf8).base64EncodedString()
            .replacingOccurrences(of: "/", with: "_")
            .replacingOccurrences(of: "+", with: "-")
            .replacingOccurrences(of: "=", with: "")
        return directory.appendingPathComponent(key).appendingPathExtension("json")
    }
}
