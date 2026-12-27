import Foundation

public enum ProgressPayloadMergerError: Error, Equatable {
    case invalidPayload
}

public enum ProgressPayloadMerger {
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
                        let identity = [
                            attempt["questionId"] as? String ?? "",
                            attempt["attemptedAt"] as? String ?? "",
                            attempt["selectedOptionId"] as? String ?? ""
                        ].joined(separator: "|")
                        byIdentity[identity] = attempt
                    }
                    mergedIncoming["attempts"] = byIdentity.values.sorted {
                        let leftDate = $0["attemptedAt"] as? String ?? ""
                        let rightDate = $1["attemptedAt"] as? String ?? ""
                        if leftDate != rightDate { return leftDate < rightDate }
                        let leftID = $0["questionId"] as? String ?? ""
                        let rightID = $1["questionId"] as? String ?? ""
                        if leftID != rightID { return leftID < rightID }
                        return ($0["selectedOptionId"] as? String ?? "") < ($1["selectedOptionId"] as? String ?? "")
                    }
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
