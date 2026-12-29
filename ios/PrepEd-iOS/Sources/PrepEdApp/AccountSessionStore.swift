import Foundation
import Security

struct StoredAuth: Codable, Sendable {
    let accessToken: String
    let refreshToken: String
    let expiresAt: Date
    let account: PrepEdAccount
}

protocol AccountSessionStore: Sendable {
    func read() -> StoredAuth?
    func write(_ value: StoredAuth) throws
    func delete()
}

struct KeychainAccountSessionStore: AccountSessionStore {
    let service: String

    func read() -> StoredAuth? {
        let query: [String: Any] = [
            kSecClass as String: kSecClassGenericPassword,
            kSecAttrService as String: service,
            kSecReturnData as String: true,
            kSecMatchLimit as String: kSecMatchLimitOne
        ]
        var result: CFTypeRef?
        guard SecItemCopyMatching(query as CFDictionary, &result) == errSecSuccess,
              let data = result as? Data else { return nil }
        return try? JSONDecoder().decode(StoredAuth.self, from: data)
    }

    func write(_ value: StoredAuth) throws {
        let data = try JSONEncoder().encode(value)
        let query: [String: Any] = [
            kSecClass as String: kSecClassGenericPassword,
            kSecAttrService as String: service
        ]
        let attributes: [String: Any] = [
            kSecValueData as String: data,
            kSecAttrAccessible as String: kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly
        ]
        let status = SecItemUpdate(query as CFDictionary, attributes as CFDictionary)
        if status == errSecItemNotFound {
            var insert = query
            attributes.forEach { insert[$0.key] = $0.value }
            let addStatus = SecItemAdd(insert as CFDictionary, nil)
            guard addStatus == errSecSuccess else { throw AccountError.keychain(addStatus) }
        } else if status != errSecSuccess {
            throw AccountError.keychain(status)
        }
    }

    func delete() {
        SecItemDelete([
            kSecClass as String: kSecClassGenericPassword,
            kSecAttrService as String: service
        ] as CFDictionary)
    }
}
