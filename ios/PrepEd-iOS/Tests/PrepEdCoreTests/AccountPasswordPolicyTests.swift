import XCTest
@testable import PrepEdCore

final class AccountPasswordPolicyTests: XCTestCase {
    func testMatchesBrowserUTF16MinimumAndUTF8Maximum() {
        XCTAssertTrue(AccountPasswordPolicy.isValid("1234567890"))
        XCTAssertFalse(AccountPasswordPolicy.isValid("123456789"))
        XCTAssertTrue(AccountPasswordPolicy.isValid(String(repeating: "a", count: 72)))
        XCTAssertFalse(AccountPasswordPolicy.isValid(String(repeating: "a", count: 73)))
    }

    func testUnicodeUsesJavaScriptCompatibleUTF16Length() {
        // Five emoji occupy ten UTF-16 code units, matching JavaScript's .length.
        XCTAssertTrue(AccountPasswordPolicy.isValid(String(repeating: "😀", count: 5)))
        // One family emoji is one Swift grapheme but multiple UTF-16 code units.
        XCTAssertTrue(AccountPasswordPolicy.isValid("👨‍👩‍👧‍👦"))
    }

    func testRejectsPasswordsWhoseUTF8EncodingExceedsServerLimit() {
        XCTAssertFalse(AccountPasswordPolicy.isValid(String(repeating: "😀", count: 19)))
    }
}
