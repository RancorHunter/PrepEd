import XCTest
@testable import PrepEdCore

final class MockExamScorerTests: XCTestCase {
    func testSimulatedPretestResponsesAreExcludedFromScore() throws {
        let questions = try (1...4).map { try question(id: "Q-\($0)", answer: "A") }
        let scoredIDs: Set<String> = ["Q-1", "Q-2"]
        let responses = ["Q-1": "A", "Q-2": "B", "Q-3": "B", "Q-4": "D"]

        let score = MockExamScorer.score(
            questions: questions,
            scoredQuestionIDs: scoredIDs,
            responses: responses
        )
        XCTAssertEqual(score.total, 2)
        XCTAssertEqual(score.answered, 2)
        XCTAssertEqual(score.correct, 1)
        XCTAssertEqual(score.incorrect, 1)
        XCTAssertEqual(score.unanswered, 0)
        XCTAssertEqual(score.percent, 50.0, accuracy: 0.001)
    }

    func testUnansweredScoredItemsCountAsUnansweredNotCorrect() throws {
        let questions = try (1...3).map { try question(id: "Q-\($0)", answer: "C") }
        let score = MockExamScorer.score(
            questions: questions,
            scoredQuestionIDs: ["Q-1", "Q-2", "Q-3"],
            responses: ["Q-1": "C", "Q-2": "A"]
        )
        XCTAssertEqual(score.total, 3)
        XCTAssertEqual(score.answered, 2)
        XCTAssertEqual(score.correct, 1)
        XCTAssertEqual(score.incorrect, 1)
        XCTAssertEqual(score.unanswered, 1)
        XCTAssertEqual(score.percent, 33.3, accuracy: 0.001)
    }

    private func question(id: String, answer: String) throws -> PrepQuestion {
        let json = """
        {
          "questionId":"\(id)",
          "title":"Fixture",
          "stem":"Fixture stem",
          "options":{"A":"One","B":"Two","C":"Three","D":"Four"},
          "correctOptionId":"\(answer)",
          "rationale":"Because"
        }
        """
        return try JSONDecoder().decode(PrepQuestion.self, from: Data(json.utf8))
    }
}
