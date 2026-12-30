import Foundation

/// Completed study or mock-exam session summary stored per account and certification.
/// The decoder also accepts compact browser history records from earlier versions.
public struct StudySessionRecord: Codable, Equatable, Identifiable, Sendable {
    public let id: String
    public let certificationID: String?
    public let mode: String
    public let startedAt: String
    public let completedAt: String
    public let total: Int
    public let answered: Int
    public let correct: Int
    public let incorrect: Int
    public let unanswered: Int
    public let scorePercent: Int
    public let durationSeconds: Int
    public let isMockExam: Bool?
    public let examTotalItems: Int?
    public let scoredItems: Int?
    public let simulatedPretestItems: Int?
    public let durationMinutes: Int?
    public let timeExpired: Bool?

    private enum CodingKeys: String, CodingKey {
        case id, certificationID, certificationId, mode, startedAt, completedAt, total
        case answered, correct, incorrect, unanswered, scorePercent, percent, durationSeconds
        case isMockExam, examTotalItems, scoredItems, simulatedPretestItems, durationMinutes, timeExpired
    }

    public init(
        id: String,
        certificationID: String?,
        mode: String,
        startedAt: String,
        completedAt: String,
        total: Int,
        answered: Int,
        correct: Int,
        incorrect: Int,
        unanswered: Int,
        scorePercent: Int,
        durationSeconds: Int,
        isMockExam: Bool? = nil,
        examTotalItems: Int? = nil,
        scoredItems: Int? = nil,
        simulatedPretestItems: Int? = nil,
        durationMinutes: Int? = nil,
        timeExpired: Bool? = nil
    ) {
        self.id = id
        self.certificationID = certificationID
        self.mode = mode
        self.startedAt = startedAt
        self.completedAt = completedAt
        self.total = total
        self.answered = answered
        self.correct = correct
        self.incorrect = incorrect
        self.unanswered = unanswered
        self.scorePercent = scorePercent
        self.durationSeconds = durationSeconds
        self.isMockExam = isMockExam
        self.examTotalItems = examTotalItems
        self.scoredItems = scoredItems
        self.simulatedPretestItems = simulatedPretestItems
        self.durationMinutes = durationMinutes
        self.timeExpired = timeExpired
    }

    /// Merges session summaries by stable identity without allowing stale or
    /// incomplete cloud copies to overwrite richer local history.
    public static func merging(
        local: [StudySessionRecord],
        remote: [StudySessionRecord]
    ) -> [StudySessionRecord] {
        var merged: [String: StudySessionRecord] = [:]
        for record in local + remote {
            if let existing = merged[record.id] {
                merged[record.id] = preferred(existing, record)
            } else {
                merged[record.id] = record
            }
        }
        return merged.values.sorted {
            if $0.completedAt == $1.completedAt {
                return $0.id < $1.id
            }
            return $0.completedAt > $1.completedAt
        }
    }

    private static func preferred(
        _ existing: StudySessionRecord,
        _ candidate: StudySessionRecord
    ) -> StudySessionRecord {
        if existing.completedAt != candidate.completedAt {
            return candidate.completedAt > existing.completedAt ? candidate : existing
        }

        // answered + unanswered is normally the fixed exam total, so it
        // cannot distinguish a richer record from a stale partial copy.
        if existing.answered != candidate.answered {
            return candidate.answered > existing.answered ? candidate : existing
        }

        let existingMetadata = [
            existing.certificationID,
            existing.isMockExam.map(String.init),
            existing.examTotalItems.map(String.init),
            existing.scoredItems.map(String.init),
            existing.simulatedPretestItems.map(String.init),
            existing.durationMinutes.map(String.init),
            existing.timeExpired.map(String.init)
        ].compactMap { $0 }.count
        let candidateMetadata = [
            candidate.certificationID,
            candidate.isMockExam.map(String.init),
            candidate.examTotalItems.map(String.init),
            candidate.scoredItems.map(String.init),
            candidate.simulatedPretestItems.map(String.init),
            candidate.durationMinutes.map(String.init),
            candidate.timeExpired.map(String.init)
        ].compactMap { $0 }.count
        return candidateMetadata > existingMetadata ? candidate : existing
    }

    public func encode(to encoder: Encoder) throws {
        var container = encoder.container(keyedBy: CodingKeys.self)
        try container.encode(id, forKey: .id)
        try container.encodeIfPresent(certificationID, forKey: .certificationId)
        try container.encode(mode, forKey: .mode)
        try container.encode(startedAt, forKey: .startedAt)
        try container.encode(completedAt, forKey: .completedAt)
        try container.encode(total, forKey: .total)
        try container.encode(answered, forKey: .answered)
        try container.encode(correct, forKey: .correct)
        try container.encode(incorrect, forKey: .incorrect)
        try container.encode(unanswered, forKey: .unanswered)
        try container.encode(scorePercent, forKey: .percent)
        try container.encode(scorePercent, forKey: .scorePercent)
        try container.encode(durationSeconds, forKey: .durationSeconds)
        try container.encodeIfPresent(durationMinutes, forKey: .durationMinutes)
        try container.encodeIfPresent(isMockExam, forKey: .isMockExam)
        try container.encodeIfPresent(examTotalItems, forKey: .examTotalItems)
        try container.encodeIfPresent(scoredItems, forKey: .scoredItems)
        try container.encodeIfPresent(simulatedPretestItems, forKey: .simulatedPretestItems)
        try container.encodeIfPresent(timeExpired, forKey: .timeExpired)
    }

    public init(from decoder: Decoder) throws {
        let container = try decoder.container(keyedBy: CodingKeys.self)
        mode = try container.decodeIfPresent(String.self, forKey: .mode) ?? "Study session"
        completedAt = try container.decodeIfPresent(String.self, forKey: .completedAt) ?? ""
        total = try container.decodeIfPresent(Int.self, forKey: .total) ?? 0
        id = try container.decodeIfPresent(String.self, forKey: .id)
            ?? [completedAt, mode, String(total)].joined(separator: "|")
        certificationID = try container.decodeIfPresent(String.self, forKey: .certificationID)
            ?? container.decodeIfPresent(String.self, forKey: .certificationId)
        startedAt = try container.decodeIfPresent(String.self, forKey: .startedAt) ?? completedAt
        correct = try container.decodeIfPresent(Int.self, forKey: .correct) ?? 0
        incorrect = try container.decodeIfPresent(Int.self, forKey: .incorrect) ?? 0
        answered = try container.decodeIfPresent(Int.self, forKey: .answered) ?? (correct + incorrect)
        unanswered = try container.decodeIfPresent(Int.self, forKey: .unanswered) ?? max(0, total - answered)
        scorePercent = try container.decodeIfPresent(Int.self, forKey: .scorePercent)
            ?? container.decodeIfPresent(Int.self, forKey: .percent)
            ?? (answered == 0 ? 0 : Int((Double(correct) / Double(answered) * 100).rounded()))
        durationMinutes = try container.decodeIfPresent(Int.self, forKey: .durationMinutes)
        durationSeconds = try container.decodeIfPresent(Int.self, forKey: .durationSeconds)
            ?? ((durationMinutes ?? 0) * 60)
        isMockExam = try container.decodeIfPresent(Bool.self, forKey: .isMockExam)
        examTotalItems = try container.decodeIfPresent(Int.self, forKey: .examTotalItems)
        scoredItems = try container.decodeIfPresent(Int.self, forKey: .scoredItems)
        simulatedPretestItems = try container.decodeIfPresent(Int.self, forKey: .simulatedPretestItems)
        timeExpired = try container.decodeIfPresent(Bool.self, forKey: .timeExpired)
    }
}
