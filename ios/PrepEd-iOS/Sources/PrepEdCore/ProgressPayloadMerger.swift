import Foundation

public enum ProgressPayloadMergerError: Error, Equatable {
    case invalidPayload
}

public enum ProgressPayloadMerger {
    /// Reads the certification-scoped attempts and migrates matching records from
    /// the browser's legacy unscoped progress key without mixing certifications.
    public static func attempts(for certification: Certification, in payload: [String: Any]) -> [[String: Any]] {
        let scoped = (payload[ProgressStorageKey.cloudProgress(certification: certification)] as? [String: Any])?["attempts"] as? [[String: Any]] ?? []
        let legacy = (payload[ProgressStorageKey.legacyCloudProgress] as? [String: Any])?["attempts"] as? [[String: Any]] ?? []
        var byIdentity: [String: [String: Any]] = [:]
        for attempt in legacy where attempt["examId"] as? String == certification.rawValue {
            byIdentity[identity(of: attempt)] = attempt
        }
        for attempt in scoped {
            byIdentity[identity(of: attempt)] = attempt
        }
        return byIdentity.values.sorted(by: attemptOrder)
    }

    private static func identity(of attempt: [String: Any]) -> String {
        [
            attempt["sessionID"] as? String ?? "",
            attempt["questionId"] as? String ?? "",
            attempt["attemptedAt"] as? String ?? "",
            attempt["selectedOptionId"] as? String ?? ""
        ].joined(separator: "|")
    }

    private static func attemptOrder(_ lhs: [String: Any], _ rhs: [String: Any]) -> Bool {
        let leftDate = lhs["attemptedAt"] as? String ?? ""
        let rightDate = rhs["attemptedAt"] as? String ?? ""
        if leftDate != rightDate { return leftDate < rightDate }
        let leftID = lhs["questionId"] as? String ?? ""
        let rightID = rhs["questionId"] as? String ?? ""
        if leftID != rightID { return leftID < rightID }
        let leftOption = lhs["selectedOptionId"] as? String ?? ""
        let rightOption = rhs["selectedOptionId"] as? String ?? ""
        if leftOption != rightOption { return leftOption < rightOption }
        return (lhs["sessionID"] as? String ?? "") < (rhs["sessionID"] as? String ?? "")
    }

    /// Merges browser-compatible per-certification progress keys without discarding
    /// attempts already present in the remote payload.
    public static func merge(existing: Data, incoming: Data) throws -> Data {
        guard
            let existingPayload = try JSONSerialization.jsonObject(with: existing) as? [String: Any],
            let incomingPayload = try JSONSerialization.jsonObject(with: incoming) as? [String: Any]
        else {
            throw ProgressPayloadMergerError.invalidPayload
        }

        var result = existingPayload
        for (key, value) in incomingPayload {
            if key.contains(":examHistory:"), let incomingHistory = value as? [[String: Any]] {
                let existingHistory = result[key] as? [[String: Any]] ?? []
                var byIdentity: [String: [String: Any]] = [:]
                for record in existingHistory + incomingHistory {
                    let legacyIdentity = [
                        record["completedAt"] as? String ?? "",
                        record["mode"] as? String ?? "",
                        String((record["total"] as? NSNumber)?.intValue ?? 0)
                    ].joined(separator: "|")
                    let identity = (record["id"] as? String).flatMap { $0.isEmpty ? nil : $0 }
                        ?? legacyIdentity
                    byIdentity[identity] = record
                }
                result[key] = byIdentity.values.sorted {
                    ($0["completedAt"] as? String ?? "") > ($1["completedAt"] as? String ?? "")
                }
            } else if key.contains(":bookmarks:"), let incomingIDs = value as? [String] {
                let existingIDs = result[key] as? [String] ?? []
                result[key] = Array(Set(existingIDs + incomingIDs)).sorted()
            } else if key.contains(":bookmarkChanges:"), let incomingChanges = value as? [String: Any] {
                var mergedChanges = result[key] as? [String: Any] ?? [:]
                for (questionID, rawChange) in incomingChanges {
                    guard let change = rawChange as? [String: Any] else { continue }
                    if let previous = mergedChanges[questionID] as? [String: Any] {
                        if updatedAt(change) >= updatedAt(previous) {
                            mergedChanges[questionID] = change
                        }
                    } else {
                        mergedChanges[questionID] = change
                    }
                }
                result[key] = mergedChanges
            } else if let incomingRecord = value as? [String: Any],
               let existingRecord = result[key] as? [String: Any] {
                var mergedIncoming = incomingRecord
                if let oldAttempts = existingRecord["attempts"] as? [[String: Any]],
                   let newAttempts = incomingRecord["attempts"] as? [[String: Any]] {
                    var byIdentity: [String: [String: Any]] = [:]
                    for attempt in oldAttempts + newAttempts {
                        byIdentity[identity(of: attempt)] = attempt
                    }
                    mergedIncoming["attempts"] = byIdentity.values.sorted(by: attemptOrder)
                }
                result[key] = existingRecord.merging(mergedIncoming) { _, new in new }
            } else {
                result[key] = value
            }
        }
        let bookmarkChangeKeys = result.keys.filter { $0.contains(":bookmarkChanges:") }
        for key in bookmarkChangeKeys {
            let bookmarksKey = key.replacingOccurrences(of: ":bookmarkChanges:", with: ":bookmarks:")
            var bookmarks = Set(result[bookmarksKey] as? [String] ?? [])
            let changes = result[key] as? [String: Any] ?? [:]
            for (questionID, rawChange) in changes {
                guard let change = rawChange as? [String: Any],
                      let bookmarked = change["bookmarked"] as? Bool else { continue }
                if bookmarked {
                    bookmarks.insert(questionID)
                } else {
                    bookmarks.remove(questionID)
                }
            }
            result[bookmarksKey] = bookmarks.sorted()
        }
        guard JSONSerialization.isValidJSONObject(result) else {
            throw ProgressPayloadMergerError.invalidPayload
        }
        return try JSONSerialization.data(withJSONObject: result)
    }

    private static func updatedAt(_ change: [String: Any]) -> Double {
        (change["updatedAt"] as? NSNumber)?.doubleValue ?? (change["updatedAt"] as? Double ?? 0)
    }
}
