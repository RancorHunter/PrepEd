import Foundation

public enum ProgressStorageKey {
    private static let namespace = "preped:fnp:v1:"

    public static func localProgress(accountID: String?, certification: Certification) -> String {
        "preped.progress.\(accountID ?? "guest").\(certification.rawValue)"
    }

    public static func localBookmarks(accountID: String?, certification: Certification) -> String {
        "preped.bookmarks.\(accountID ?? "guest").\(certification.rawValue)"
    }

    public static var legacyCloudProgress: String {
        namespace + "progress"
    }

    public static func cloudProgress(certification: Certification) -> String {
        namespace + "progress:" + certification.rawValue
    }

    public static func cloudBookmarks(certification: Certification) -> String {
        namespace + "bookmarks:" + certification.rawValue
    }

    public static func cloudBookmarkChanges(certification: Certification) -> String {
        namespace + "bookmarkChanges:" + certification.rawValue
    }

    public static func localBookmarkChanges(accountID: String?, certification: Certification) -> String {
        "preped.bookmarkChanges.\(accountID ?? "guest").\(certification.rawValue)"
    }

    public static func localActiveSession(accountID: String?, certification: Certification) -> String {
        "preped.activeSession.\(accountID ?? "guest").\(certification.rawValue)"
    }

    public static func localSessionHistory(accountID: String?, certification: Certification) -> String {
        "preped.sessionHistory.\(accountID ?? "guest").\(certification.rawValue)"
    }

    public static func clearLocalData(accountID: String) {
        let prefixes = [
            "preped.progress.\(accountID).",
            "preped.bookmarks.\(accountID).",
            "preped.bookmarkChanges.\(accountID).",
            "preped.activeSession.\(accountID).",
            "preped.sessionHistory.\(accountID)."
        ]
        let defaults = UserDefaults.standard
        let keys = defaults.dictionaryRepresentation().keys.filter { key in
            prefixes.contains { key.hasPrefix($0) }
        }
        for key in keys {
            defaults.removeObject(forKey: key)
        }
    }

    public static func cloudSessionHistory(certification: Certification) -> String {
        namespace + "examHistory:" + certification.rawValue
    }
}
