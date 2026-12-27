import Foundation

public struct MockExamScore: Equatable, Sendable {
    public let total: Int
    public let answered: Int
    public let correct: Int
    public let incorrect: Int
    public let unanswered: Int
    public let percent: Int
}

public enum MockExamScorer {
    public static func score(
        questions: [PrepQuestion],
        scoredQuestionIDs: Set<String>,
        responses: [String: String]
    ) -> MockExamScore {
        let scored = questions.filter { scoredQuestionIDs.contains($0.id) }
        let answered = scored.filter { responses[$0.id] != nil }
        let correct = answered.filter { responses[$0.id] == $0.correctOptionID }.count
        let incorrect = answered.count - correct
        let unanswered = scored.count - answered.count
        let percent = scored.isEmpty ? 0 : Int((Double(correct) / Double(scored.count) * 100).rounded())
        return MockExamScore(
            total: scored.count,
            answered: answered.count,
            correct: correct,
            incorrect: incorrect,
            unanswered: unanswered,
            percent: percent
        )
    }
}
