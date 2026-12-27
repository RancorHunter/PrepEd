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

    private enum CodingKeys: String, CodingKey {
        case id, certificationID, mode, startedAt, completedAt, total
        case answered, correct, incorrect, unanswered, scorePercent, durationSeconds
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
        durationSeconds: Int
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
    }

    public init(from decoder: Decoder) throws {
        let container = try decoder.container(keyedBy: CodingKeys.self)
        mode = try container.decodeIfPresent(String.self, forKey: .mode) ?? "Study session"
        completedAt = try container.decodeIfPresent(String.self, forKey: .completedAt) ?? ""
        total = try container.decodeIfPresent(Int.self, forKey: .total) ?? 0
        id = try container.decodeIfPresent(String.self, forKey: .id)
            ?? [completedAt, mode, String(total)].joined(separator: "|")
        certificationID = try container.decodeIfPresent(String.self, forKey: .certificationID)
        startedAt = try container.decodeIfPresent(String.self, forKey: .startedAt) ?? completedAt
        answered = try container.decodeIfPresent(Int.self, forKey: .answered) ?? 0
        correct = try container.decodeIfPresent(Int.self, forKey: .correct) ?? 0
        incorrect = try container.decodeIfPresent(Int.self, forKey: .incorrect) ?? 0
        unanswered = try container.decodeIfPresent(Int.self, forKey: .unanswered) ?? 0
        scorePercent = try container.decodeIfPresent(Int.self, forKey: .scorePercent) ?? 0
        durationSeconds = try container.decodeIfPresent(Int.self, forKey: .durationSeconds) ?? 0
    }
}
