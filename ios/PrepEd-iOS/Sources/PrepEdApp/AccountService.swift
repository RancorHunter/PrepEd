import Foundation
import Security
import Combine

public struct PrepEdAccount: Codable, Sendable {
    public let id: String
    public let username: String
}

private struct AuthResponse: Decodable {
    struct Metadata: Decodable {
        let username: String?
    }
    struct User: Decodable {
        let id: String
        let app_metadata: Metadata?
        let user_metadata: Metadata?
    }
    let access_token: String
    let refresh_token: String
    let expires_in: Int
    let user: User
}

private struct StoredAuth: Codable {
    let accessToken: String
    let refreshToken: String
    let expiresAt: Date
    let account: PrepEdAccount
}

@MainActor
public final class AccountService: ObservableObject {
    public static let shared = AccountService()

    @Published public private(set) var account: PrepEdAccount?
    @Published public private(set) var isBusy = false
    @Published public private(set) var lastError: String?

    private let projectURL = URL(string: "https://ljawmtymhkdqgbkudzmi.supabase.co")!
    // Publishable client key only. Never embed a Supabase secret/service-role key in iOS.
    private let publishableKey = "sb_publishable_j3MOq-JBIIYbl0z3ma_2Lw__bVXG6bh"
    private let keychainService = "com.preped.ios.account"
    private var storedAuth: StoredAuth?

    private init() {
        storedAuth = Self.readKeychain(service: keychainService)
        account = storedAuth?.account
    }

    public func signIn(username: String, password: String) async throws {
        let normalized = try Self.normalize(username)
        try await authenticate(email: normalized + "@users.preped.invalid", password: password)
    }

    public func register(username: String, password: String) async throws {
        let normalized = try Self.normalize(username)
        guard password.count >= 10, password.utf8.count <= 72 else {
            throw AccountError.invalidCredentials("Use a password between 10 and 72 bytes.")
        }
        isBusy = true
        defer { isBusy = false }
        var request = URLRequest(url: projectURL.appending(path: "functions/v1/username-register"))
        request.httpMethod = "POST"
        request.setValue(publishableKey, forHTTPHeaderField: "apikey")
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        request.httpBody = try JSONSerialization.data(withJSONObject: ["username": normalized, "password": password])
        let (data, response) = try await URLSession.shared.data(for: request)
        guard let http = response as? HTTPURLResponse, (200..<300).contains(http.statusCode) else {
            throw Self.serverError(data, fallback: "Account registration failed.")
        }
        try await authenticate(email: normalized + "@users.preped.invalid", password: password)
    }

    public func signOut() {
        if let token = storedAuth?.accessToken {
            Task { [projectURL, publishableKey] in
                var request = URLRequest(url: projectURL.appending(path: "auth/v1/logout"))
                request.httpMethod = "POST"
                request.setValue(publishableKey, forHTTPHeaderField: "apikey")
                request.setValue("Bearer \(token)", forHTTPHeaderField: "Authorization")
                _ = try? await URLSession.shared.data(for: request)
            }
        }
        storedAuth = nil
        account = nil
        Self.deleteKeychain(service: keychainService)
    }

    /// Fetches only the signed-in user's certification slice from the shared
    /// progress row. Row-level security enforces ownership on the server.
    public func fetchProgressState() async throws -> [String: Any] {
        let auth = try await validAuth()
        var components = URLComponents(url: projectURL.appending(path: "rest/v1/user_progress"), resolvingAgainstBaseURL: false)!
        components.queryItems = [
            URLQueryItem(name: "select", value: "payload"),
            URLQueryItem(name: "user_id", value: "eq.\(auth.account.id)")
        ]
        var request = URLRequest(url: components.url!)
        request.httpMethod = "GET"
        request.setValue(publishableKey, forHTTPHeaderField: "apikey")
        request.setValue("Bearer \(auth.accessToken)", forHTTPHeaderField: "Authorization")
        let (data, response) = try await URLSession.shared.data(for: request)
        guard let http = response as? HTTPURLResponse, (200..<300).contains(http.statusCode) else {
            throw Self.serverError(data, fallback: "Could not load cloud progress.")
        }
        let rows = (try? JSONSerialization.jsonObject(with: data)) as? [[String: Any]]
        let payload = rows?.first?["payload"] as? [String: Any]
        return payload ?? [:]
    }

    /// Syncs one certification slice while preserving other certifications in the
    /// same user_progress payload. RLS remains the server-side ownership boundary.
    public func syncProgressState(_ progress: [String: Any]) async throws {
        let auth = try await validAuth()
        let userID = auth.account.id
        var read = URLComponents(url: projectURL.appending(path: "rest/v1/user_progress"), resolvingAgainstBaseURL: false)!
        read.queryItems = [
            URLQueryItem(name: "select", value: "payload"),
            URLQueryItem(name: "user_id", value: "eq.\(userID)")
        ]
        var get = URLRequest(url: read.url!)
        get.httpMethod = "GET"
        get.setValue(publishableKey, forHTTPHeaderField: "apikey")
        get.setValue("Bearer \(auth.accessToken)", forHTTPHeaderField: "Authorization")
        let (existingData, existingResponse) = try await URLSession.shared.data(for: get)
        guard let existingHTTP = existingResponse as? HTTPURLResponse,
              (200..<300).contains(existingHTTP.statusCode) else {
            throw Self.serverError(existingData, fallback: "Could not load cloud progress.")
        }
        let rows = (try? JSONSerialization.jsonObject(with: existingData)) as? [[String: Any]]
        var payload = rows?.first?["payload"] as? [String: Any] ?? [:]
        for (key, value) in progress {
            if key.contains(":progress:"),
               let incoming = value as? [String: Any],
               let incomingAttempts = incoming["attempts"] as? [[String: Any]],
               let existing = payload[key] as? [String: Any],
               let existingAttempts = existing["attempts"] as? [[String: Any]] {
                var merged = [String: [String: Any]]()
                for attempt in existingAttempts + incomingAttempts {
                    let identity = [
                        attempt["questionId"] as? String ?? "",
                        attempt["attemptedAt"] as? String ?? "",
                        attempt["selectedOptionId"] as? String ?? ""
                    ].joined(separator: "|")
                    merged[identity] = attempt
                }
                let ordered = merged.values.sorted {
                    ($0["attemptedAt"] as? String ?? "") < ($1["attemptedAt"] as? String ?? "")
                }
                payload[key] = ["attempts": ordered]
            } else {
                payload[key] = value
            }
        }

        var write = URLRequest(url: projectURL.appending(path: "rest/v1/user_progress?on_conflict=user_id"))
        write.httpMethod = "POST"
        write.setValue(publishableKey, forHTTPHeaderField: "apikey")
        write.setValue("Bearer \(auth.accessToken)", forHTTPHeaderField: "Authorization")
        write.setValue("application/json", forHTTPHeaderField: "Content-Type")
        write.setValue("resolution=merge-duplicates,return=minimal", forHTTPHeaderField: "Prefer")
        write.httpBody = try JSONSerialization.data(withJSONObject: ["user_id": userID, "payload": payload])
        let (writeData, writeResponse) = try await URLSession.shared.data(for: write)
        guard let writeHTTP = writeResponse as? HTTPURLResponse,
              (200..<300).contains(writeHTTP.statusCode) else {
            throw Self.serverError(writeData, fallback: "Could not save cloud progress.")
        }
    }

    private func authenticate(email: String, password: String) async throws {
        isBusy = true
        defer { isBusy = false }
        var request = URLRequest(url: projectURL.appending(path: "auth/v1/token").appending(queryItems: [URLQueryItem(name: "grant_type", value: "password")]))
        request.httpMethod = "POST"
        request.setValue(publishableKey, forHTTPHeaderField: "apikey")
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        request.httpBody = try JSONSerialization.data(withJSONObject: ["email": email, "password": password])
        let (data, response) = try await URLSession.shared.data(for: request)
        guard let http = response as? HTTPURLResponse, (200..<300).contains(http.statusCode) else {
            throw Self.serverError(data, fallback: "Sign-in failed. Check your username and password.")
        }
        let decoded = try JSONDecoder().decode(AuthResponse.self, from: data)
        let username = decoded.user.app_metadata?.username ?? decoded.user.user_metadata?.username ?? String(email.split(separator: "@").first ?? "Learner")
        let account = PrepEdAccount(id: decoded.user.id, username: username)
        let auth = StoredAuth(
            accessToken: decoded.access_token,
            refreshToken: decoded.refresh_token,
            expiresAt: Date().addingTimeInterval(TimeInterval(decoded.expires_in - 60)),
            account: account
        )
        storedAuth = auth
        self.account = account
        try Self.writeKeychain(auth, service: keychainService)
    }

    private func validAuth() async throws -> StoredAuth {
        guard let auth = storedAuth else { throw AccountError.notSignedIn }
        if auth.expiresAt > Date() { return auth }
        var request = URLRequest(url: projectURL.appending(path: "auth/v1/token").appending(queryItems: [URLQueryItem(name: "grant_type", value: "refresh_token")]))
        request.httpMethod = "POST"
        request.setValue(publishableKey, forHTTPHeaderField: "apikey")
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        request.httpBody = try JSONSerialization.data(withJSONObject: ["refresh_token": auth.refreshToken])
        let (data, response) = try await URLSession.shared.data(for: request)
        guard let http = response as? HTTPURLResponse, (200..<300).contains(http.statusCode) else {
            signOut()
            throw Self.serverError(data, fallback: "Your session expired. Please sign in again.")
        }
        let decoded = try JSONDecoder().decode(AuthResponse.self, from: data)
        let refreshed = StoredAuth(
            accessToken: decoded.access_token,
            refreshToken: decoded.refresh_token,
            expiresAt: Date().addingTimeInterval(TimeInterval(decoded.expires_in - 60)),
            account: auth.account
        )
        storedAuth = refreshed
        try Self.writeKeychain(refreshed, service: keychainService)
        return refreshed
    }

    private static func normalize(_ value: String) throws -> String {
        let username = value.trimmingCharacters(in: .whitespacesAndNewlines).lowercased()
        guard username.range(of: "^[a-z0-9][a-z0-9_]{2,23}$", options: .regularExpression) != nil else {
            throw AccountError.invalidCredentials("Choose a username with 3–24 letters, numbers, or underscores.")
        }
        return username
    }

    private static func serverError(_ data: Data, fallback: String) -> AccountError {
        let body = (try? JSONSerialization.jsonObject(with: data)) as? [String: Any]
        let message = body?["error"] as? String ?? body?["message"] as? String ?? fallback
        return .server(message)
    }

    private static func readKeychain(service: String) -> StoredAuth? {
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

    private static func writeKeychain(_ value: StoredAuth, service: String) throws {
        let data = try JSONEncoder().encode(value)
        let query: [String: Any] = [kSecClass as String: kSecClassGenericPassword, kSecAttrService as String: service]
        let attributes: [String: Any] = [kSecValueData as String: data, kSecAttrAccessible as String: kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly]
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

    private static func deleteKeychain(service: String) {
        SecItemDelete([kSecClass as String: kSecClassGenericPassword, kSecAttrService as String: service] as CFDictionary)
    }
}

public enum AccountError: Error, LocalizedError {
    case notSignedIn
    case invalidCredentials(String)
    case server(String)
    case keychain(OSStatus)

    public var errorDescription: String? {
        switch self {
        case .notSignedIn: "Sign in to sync progress."
        case .invalidCredentials(let message), .server(let message): message
        case .keychain(let status): "Secure account storage failed (\(status))."
        }
    }
}
