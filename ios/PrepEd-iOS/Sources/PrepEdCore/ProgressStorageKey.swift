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
}
