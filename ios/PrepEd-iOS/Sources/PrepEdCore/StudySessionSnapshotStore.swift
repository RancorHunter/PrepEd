import Foundation

/// Persists active-session snapshots so a new app process can recover them.
/// The caller supplies the account- and certification-scoped storage key.
public struct StudySessionSnapshotStore {
    private let defaults: UserDefaults

    public init(defaults: UserDefaults = .standard) {
        self.defaults = defaults
    }

    @discardableResult
    public func save(_ snapshot: StudySessionSnapshot, forKey key: String) -> Bool {
        guard let data = try? JSONEncoder().encode(snapshot) else { return false }
        defaults.set(data, forKey: key)
        return true
    }

    public func load(forKey key: String) -> StudySessionSnapshot? {
        guard let data = defaults.data(forKey: key) else { return nil }
        return try? JSONDecoder().decode(StudySessionSnapshot.self, from: data)
    }

    public func clear(forKey key: String) {
        defaults.removeObject(forKey: key)
    }
}
