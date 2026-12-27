import Foundation
import XCTest
@testable import PrepEdCore

final class ContentDiskCacheTests: XCTestCase {
    func testCachedSourceAssetCanBeRestoredOffline() async throws {
        let directory = FileManager.default.temporaryDirectory
            .appendingPathComponent("PrepEdContentCacheTests-\(UUID().uuidString)", isDirectory: true)
        defer { try? FileManager.default.removeItem(at: directory) }

        let cache = ContentDiskCache(directory: directory)
        let url = URL(string: "https://preped.onrender.com/data/fnp/questions.json")!
        let source = Data(#"[{"questionId":"FNP-CACHE-001","stem":"Cached question"}]"#.utf8)

        XCTAssertNil(await cache.load(for: url))
        await cache.store(source, for: url)
        let restored = await cache.load(for: url)

        XCTAssertEqual(restored, source)
    }

    func testDifferentSourceURLsDoNotShareCachedAssets() async throws {
        let directory = FileManager.default.temporaryDirectory
            .appendingPathComponent("PrepEdContentCacheTests-\(UUID().uuidString)", isDirectory: true)
        defer { try? FileManager.default.removeItem(at: directory) }

        let cache = ContentDiskCache(directory: directory)
        let firstURL = URL(string: "https://preped.onrender.com/data/fnp/questions.json")!
        let secondURL = URL(string: "https://preped.onrender.com/data/ccrn/questions.json")!
        await cache.store(Data("fnp".utf8), for: firstURL)

        XCTAssertEqual(await cache.load(for: firstURL), Data("fnp".utf8))
        XCTAssertNil(await cache.load(for: secondURL))
    }
}
