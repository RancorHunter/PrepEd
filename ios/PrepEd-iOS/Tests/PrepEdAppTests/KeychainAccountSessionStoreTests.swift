#if os(iOS)
import Foundation
import Security
import XCTest
@testable import PrepEdApp

final class KeychainAccountSessionStoreTests: XCTestCase {
    func testSessionPersistsAcrossStoreRecreationAndUsesDeviceOnlyAccessibility() throws {
        let service = "com.preped.tests.keychain.\(UUID().uuidString)"
        let store = KeychainAccountSessionStore(service: service)
        defer { store.delete() }

        let account = PrepEdAccount(id: UUID().uuidString, username: "keychain_test")
        let initial = StoredAuth(
            accessToken: "access-token-one",
            refreshToken: "refresh-token-one",
            expiresAt: Date().addingTimeInterval(3_600),
            account: account
        )
        try store.write(initial)

        let restored = KeychainAccountSessionStore(service: service).read()
        XCTAssertEqual(restored?.accessToken, initial.accessToken)
        XCTAssertEqual(restored?.refreshToken, initial.refreshToken)
        XCTAssertEqual(restored?.account.id, account.id)
        XCTAssertEqual(restored?.account.username, account.username)

        let updated = StoredAuth(
            accessToken: "access-token-two",
            refreshToken: "refresh-token-two",
            expiresAt: Date().addingTimeInterval(7_200),
            account: account
        )
        try store.write(updated)
        let afterUpdate = KeychainAccountSessionStore(service: service).read()
        XCTAssertEqual(afterUpdate?.refreshToken, updated.refreshToken)

        let query: [String: Any] = [
            kSecClass as String: kSecClassGenericPassword,
            kSecAttrService as String: service,
            kSecReturnAttributes as String: true,
            kSecMatchLimit as String: kSecMatchLimitOne
        ]
        var result: CFTypeRef?
        let status = SecItemCopyMatching(query as CFDictionary, &result)
        XCTAssertEqual(status, errSecSuccess)
        let attributes = result as? [String: Any]
        let storedAccessibility = attributes?[kSecAttrAccessible as String] as? String
        XCTAssertEqual(
            storedAccessibility,
            kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly as String
        )

        store.delete()
        XCTAssertNil(KeychainAccountSessionStore(service: service).read())
    }

    func testDifferentKeychainServicesRemainIsolated() throws {
        let firstService = "com.preped.tests.keychain.first.\(UUID().uuidString)"
        let secondService = firstService + ".other"
        let first = KeychainAccountSessionStore(service: firstService)
        let second = KeychainAccountSessionStore(service: secondService)
        defer {
            first.delete()
            second.delete()
        }

        let value = StoredAuth(
            accessToken: "first-access",
            refreshToken: "first-refresh",
            expiresAt: Date().addingTimeInterval(3_600),
            account: PrepEdAccount(id: UUID().uuidString, username: "first_user")
        )
        try first.write(value)

        XCTAssertNotNil(first.read())
        XCTAssertNil(second.read())
    }
}
#endif
