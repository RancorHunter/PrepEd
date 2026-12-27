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
        return (lhs["selectedOptionId"] as? String ?? "") < (rhs["selectedOptionId"] as? String ?? "")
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
            if let incomingRecord = value as? [String: Any],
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
        guard JSONSerialization.isValidJSONObject(result) else {
            throw ProgressPayloadMergerError.invalidPayload
        }
        return try JSONSerialization.data(withJSONObject: result)
    }
}
