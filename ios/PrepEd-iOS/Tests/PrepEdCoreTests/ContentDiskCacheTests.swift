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

        let initiallyCached = await cache.load(for: url)
        XCTAssertNil(initiallyCached)
        await cache.store(source, for: url)

        // A new cache actor models a fresh app process reading the durable file.
        let relaunchedCache = ContentDiskCache(directory: directory)
        let restored = await relaunchedCache.load(for: url)

        XCTAssertEqual(restored, source)
    }

    func testUnavailableCacheStorageFailsClosedWithoutReturningPartialData() async {
        // /dev/null is a file, not a directory. It deterministically simulates
        // an unavailable/full cache volume on Linux and Apple simulator hosts.
        let directory = URL(
            fileURLWithPath: "/dev/null/preped-cache-\(UUID().uuidString)",
            isDirectory: true
        )
        let cache = ContentDiskCache(directory: directory)
        let source = URL(string: "https://content.example.test/questions.json")!

        await cache.store(Data("downloaded payload".utf8), for: source)

        let cached = await cache.load(for: source)
        XCTAssertNil(cached)
    }

    func testDifferentSourceURLsDoNotShareCachedAssets() async throws {
        let directory = FileManager.default.temporaryDirectory
            .appendingPathComponent("PrepEdContentCacheTests-\(UUID().uuidString)", isDirectory: true)
        defer { try? FileManager.default.removeItem(at: directory) }

        let cache = ContentDiskCache(directory: directory)
        let firstURL = URL(string: "https://preped.onrender.com/data/fnp/questions.json")!
        let secondURL = URL(string: "https://preped.onrender.com/data/ccrn/questions.json")!
        await cache.store(Data("fnp".utf8), for: firstURL)

        let firstCached = await cache.load(for: firstURL)
        let secondCached = await cache.load(for: secondURL)
        XCTAssertEqual(firstCached, Data("fnp".utf8))
        XCTAssertNil(secondCached)
    }
}
