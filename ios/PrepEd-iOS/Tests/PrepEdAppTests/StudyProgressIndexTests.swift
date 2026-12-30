import XCTest
@testable import PrepEdApp

final class StudyProgressIndexTests: XCTestCase {
    private func attempt(
        questionID: String,
        attemptedAt: String,
        correct: Bool,
        unanswered: Bool = false,
        sessionID: String = "session-a",
        subjectID: String = "cardiovascular"
    ) -> StudyAttempt {
        StudyAttempt(
            questionId: questionID,
            certificationId: "aanpcb-fnp-c",
            examId: "aanpcb-fnp-c",
            selectedOptionId: unanswered ? nil : (correct ? "A" : "B"),
            unanswered: unanswered,
            correct: correct,
            subjectId: subjectID,
            domain: subjectID,
            attemptedAt: attemptedAt,
            sessionID: sessionID,
            mode: "Quick 10"
        )
    }

    func testRepeatedQuestionCountsOnceAndUsesLatestAnsweredResult() {
        let attempts = [
            attempt(questionID: "Q-1", attemptedAt: "2026-12-27T10:00:00Z", correct: false),
            attempt(questionID: "Q-1", attemptedAt: "2026-12-27T10:05:00Z", correct: true, sessionID: "session-b"),
            attempt(questionID: "Q-2", attemptedAt: "2026-12-27T10:06:00Z", correct: false)
        ]

        let latest = StudyProgressIndex.latestAnsweredAttempts(attempts)

        XCTAssertEqual(Set(latest.keys), ["Q-1", "Q-2"])
        XCTAssertEqual(latest["Q-1"]?.correct, true)
        XCTAssertEqual(latest["Q-2"]?.correct, false)
        XCTAssertEqual(latest.count, 2)
    }

    func testUnansweredAttemptDoesNotCountAsCompletedOrEraseAnsweredResult() {
        let attempts = [
            attempt(questionID: "Q-1", attemptedAt: "2026-12-27T10:00:00Z", correct: true),
            attempt(questionID: "Q-1", attemptedAt: "2026-12-27T10:05:00Z", correct: false, unanswered: true, sessionID: "session-b"),
            attempt(questionID: "Q-2", attemptedAt: "2026-12-27T10:06:00Z", correct: false, unanswered: true)
        ]

        let latest = StudyProgressIndex.latestAnsweredAttempts(attempts)

        XCTAssertEqual(Set(latest.keys), ["Q-1"])
        XCTAssertEqual(latest["Q-1"]?.correct, true)
    }

    func testSameTimestampUsesStableSessionIdentityForDeterministicResult() {
        let attempts = [
            attempt(questionID: "Q-1", attemptedAt: "2026-12-27T10:00:00Z", correct: false, sessionID: "session-a"),
            attempt(questionID: "Q-1", attemptedAt: "2026-12-27T10:00:00Z", correct: true, sessionID: "session-b")
        ]

        let first = StudyProgressIndex.latestAnsweredAttempts(attempts)
        let second = StudyProgressIndex.latestAnsweredAttempts(Array(attempts.reversed()))

        XCTAssertEqual(first["Q-1"]?.sessionID, "session-b")
        XCTAssertEqual(second["Q-1"]?.sessionID, "session-b")
    }
    func testFractionalTimestampOrderingOverridesLegacyLexicalOrdering() {
        let legacy = attempt(
            questionID: "Q-1",
            attemptedAt: "2026-12-27T10:00:00Z",
            correct: true,
            sessionID: "session-a"
        )
        let fractional = attempt(
            questionID: "Q-1",
            attemptedAt: "2026-12-27T10:00:00.900Z",
            correct: false,
            sessionID: "session-a"
        )

        let latest = StudyProgressIndex.latestAnsweredAttempts([legacy, fractional])

        XCTAssertEqual(latest["Q-1"]?.attemptedAt, "2026-12-27T10:00:00.900Z")
        XCTAssertEqual(latest["Q-1"]?.correct, false)
    }

    func testNewAttemptTimestampsIncludeFractionalSeconds() {
        let timestamp = StudyAttemptTimestamp.string(
            from: Date(timeIntervalSince1970: 1_798_376_400.123)
        )

        XCTAssertTrue(timestamp.contains("."))
        let parser = ISO8601DateFormatter()
        parser.formatOptions = [.withInternetDateTime, .withFractionalSeconds]
        XCTAssertNotNil(parser.date(from: timestamp))
    }

}
