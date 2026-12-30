import XCTest
@testable import PrepEdApp

final class StudyAttemptMergerTests: XCTestCase {
    private func attempt(
        sessionID: String?,
        questionID: String = "FNP-001",
        attemptedAt: String,
        option: String?,
        correct: Bool
    ) -> StudyAttempt {
        StudyAttempt(
            questionId: questionID,
            certificationId: "aanpcb-fnp-c",
            examId: "aanpcb-fnp-c",
            selectedOptionId: option,
            unanswered: option == nil,
            correct: correct,
            subjectId: "assessment",
            domain: "assess",
            attemptedAt: attemptedAt,
            sessionID: sessionID,
            mode: "Mock Exam"
        )
    }

    func testSameSessionQuestionIsIdempotentAcrossChangedTimestampAndAnswer() {
        let old = attempt(
            sessionID: "session-a",
            attemptedAt: "2026-12-29T10:00:00.000Z",
            option: "A",
            correct: false
        )
        let recoveredWrite = attempt(
            sessionID: "session-a",
            attemptedAt: "2026-12-29T10:00:01.000Z",
            option: "B",
            correct: true
        )

        let merged = StudyAttemptMerger.merge(local: [old], remote: [recoveredWrite])

        XCTAssertEqual(merged.count, 1)
        XCTAssertEqual(merged.first?.selectedOptionId, "B")
        XCTAssertEqual(merged.first?.correct, true)
        XCTAssertEqual(merged.first?.attemptedAt, recoveredWrite.attemptedAt)
    }

    func testDistinctSessionsRetainSeparateAttemptsForTheSameQuestion() {
        let first = attempt(
            sessionID: "session-a",
            attemptedAt: "2026-12-29T10:00:00.000Z",
            option: "A",
            correct: false
        )
        let second = attempt(
            sessionID: "session-b",
            attemptedAt: "2026-12-29T10:00:00.000Z",
            option: "B",
            correct: true
        )

        let merged = StudyAttemptMerger.merge(local: [first], remote: [second])

        XCTAssertEqual(merged.count, 2)
        XCTAssertEqual(merged.first { $0.sessionID == "session-a" }?.correct, false)
        XCTAssertEqual(merged.first { $0.sessionID == "session-b" }?.correct, true)
    }

    func testOlderRemoteCopyCannotRegressLocalAttempt() {
        let local = attempt(
            sessionID: "session-a",
            attemptedAt: "2026-12-29T10:00:02.000Z",
            option: "C",
            correct: true
        )
        let staleRemote = attempt(
            sessionID: "session-a",
            attemptedAt: "2026-12-29T10:00:01.000Z",
            option: "A",
            correct: false
        )

        let merged = StudyAttemptMerger.merge(local: [local], remote: [staleRemote])

        XCTAssertEqual(merged.count, 1)
        XCTAssertEqual(merged.first?.selectedOptionId, "C")
        XCTAssertEqual(merged.first?.correct, true)
    }

    func testLegacyAttemptsWithoutSessionIDKeepTheirCompositeIdentity() {
        let first = attempt(
            sessionID: nil,
            attemptedAt: "2026-12-29T10:00:00.000Z",
            option: "A",
            correct: false
        )
        let second = attempt(
            sessionID: nil,
            attemptedAt: "2026-12-29T10:00:01.000Z",
            option: "B",
            correct: true
        )

        let merged = StudyAttemptMerger.merge(local: [first], remote: [second])

        XCTAssertEqual(merged.count, 2)
    }
}
