import XCTest
@testable import PrepEdCore

final class ProgressStorageKeyTests: XCTestCase {
    func testCloudProgressKeyMatchesBrowserStorageNamespace() {
        XCTAssertEqual(
            ProgressStorageKey.cloudProgress(certification: .fnpC),
            "preped:fnp:v1:progress:aanpcb-fnp-c"
        )
        XCTAssertEqual(
            ProgressStorageKey.cloudProgress(certification: .cmc),
            "preped:fnp:v1:progress:cmc"
        )
    }

    func testCloudBookmarkKeysMatchBrowserStorageNamespace() {
        XCTAssertEqual(ProgressStorageKey.cloudBookmarks(certification: .fnpC),
                       "preped:fnp:v1:bookmarks:aanpcb-fnp-c")
        XCTAssertEqual(ProgressStorageKey.cloudBookmarkChanges(certification: .cmc),
                       "preped:fnp:v1:bookmarkChanges:cmc")
    }

    func testSessionHistoryKeysMatchBrowserNamespaceAndRemainAccountScopedLocally() {
        XCTAssertEqual(ProgressStorageKey.cloudSessionHistory(certification: .fnpC),
                       "preped:fnp:v1:examHistory:aanpcb-fnp-c")
        XCTAssertNotEqual(
            ProgressStorageKey.localSessionHistory(accountID: "user-a", certification: .fnpC),
            ProgressStorageKey.localSessionHistory(accountID: "user-b", certification: .fnpC)
        )
        XCTAssertNotEqual(
            ProgressStorageKey.localSessionHistory(accountID: "user-a", certification: .fnpC),
            ProgressStorageKey.localSessionHistory(accountID: "user-a", certification: .fnpBC)
        )
    }

    func testActiveSessionStorageIsIsolatedByAccountAndCertification() {
        let accountA = ProgressStorageKey.localActiveSession(accountID: "user-a", certification: .fnpC)
        let accountB = ProgressStorageKey.localActiveSession(accountID: "user-b", certification: .fnpC)
        let fnpBC = ProgressStorageKey.localActiveSession(accountID: "user-a", certification: .fnpBC)
        let guest = ProgressStorageKey.localActiveSession(accountID: nil, certification: .fnpC)
        XCTAssertNotEqual(accountA, accountB)
        XCTAssertNotEqual(accountA, fnpBC)
        XCTAssertNotEqual(accountA, guest)
    }

    func testLocalProgressAndBookmarksAreIsolatedByAccountAndCertification() {
        let accountA = ProgressStorageKey.localProgress(accountID: "user-a", certification: .fnpC)
        let accountB = ProgressStorageKey.localProgress(accountID: "user-b", certification: .fnpC)
        let ccrn = ProgressStorageKey.localProgress(accountID: "user-a", certification: .ccrnAdult)
        let bookmarks = ProgressStorageKey.localBookmarks(accountID: "user-a", certification: .fnpC)
        let bookmarkChanges = ProgressStorageKey.localBookmarkChanges(accountID: "user-a", certification: .fnpC)

        XCTAssertNotEqual(accountA, accountB)
        XCTAssertNotEqual(accountA, ccrn)
        XCTAssertNotEqual(accountA, bookmarks)
        XCTAssertNotEqual(bookmarks, bookmarkChanges)
        XCTAssertNotEqual(bookmarkChanges, ProgressStorageKey.localBookmarkChanges(accountID: "user-b", certification: .fnpC))
    }
}
