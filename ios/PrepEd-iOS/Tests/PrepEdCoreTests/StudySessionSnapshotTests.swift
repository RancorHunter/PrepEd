import XCTest
@testable import PrepEdCore

final class StudySessionSnapshotTests: XCTestCase {
    private let startedAt = ISO8601DateFormatter().date(from: "2026-12-27T12:00:00Z")!

    private func snapshot(
        accountID: String? = "user-1",
        certificationID: String = Certification.fnpC.rawValue,
        questionIDs: [String] = ["Q1", "Q2"],
        currentIndex: Int = 1
    ) -> StudySessionSnapshot {
        StudySessionSnapshot(
            accountID: accountID,
            certificationID: certificationID,
            mode: StudyMode.timedQuiz.rawValue,
            sessionID: "session-1",
            questionIDs: questionIDs,
            optionOrderByQuestion: ["Q1": ["B", "A"], "Q2": ["A", "B"]],
            currentIndex: currentIndex,
            selectedAnswer: "B",
            submitted: false,
            mockReviewMode: false,
            activeDurationMinutes: 20,
            scoredQuestionIDs: [],
            mockAttemptsRecorded: false,
            answers: ["Q1": "A"],
            sessionIncorrectCount: 0,
            startedAt: startedAt,
            savedAt: startedAt.addingTimeInterval(30)
        )
    }

    func testSnapshotRoundTripsAndAcceptsMatchingAccountCertificationAndSourceQuestions() throws {
        let original = snapshot()
        let data = try JSONEncoder().encode(original)
        let decoded = try JSONDecoder().decode(StudySessionSnapshot.self, from: data)
        XCTAssertEqual(decoded, original)
        XCTAssertTrue(decoded.isValid(
            certificationID: Certification.fnpC.rawValue,
            accountID: "user-1",
            availableQuestionIDs: ["Q1", "Q2", "Q3"]
        ))
    }

    func testSnapshotCannotCrossAccountOrCertificationBoundaries() {
        let value = snapshot()
        XCTAssertFalse(value.isValid(
            certificationID: Certification.fnpC.rawValue,
            accountID: "user-2",
            availableQuestionIDs: ["Q1", "Q2"]
        ))
        XCTAssertFalse(value.isValid(
            certificationID: Certification.fnpBC.rawValue,
            accountID: "user-1",
            availableQuestionIDs: ["Q1", "Q2"]
        ))
    }

    func testSnapshotIsRejectedWhenQuestionIDsAreUnavailableOrDuplicated() {
        XCTAssertFalse(snapshot().isValid(
            certificationID: Certification.fnpC.rawValue,
            accountID: "user-1",
            availableQuestionIDs: ["Q1"]
        ))
        XCTAssertFalse(snapshot(questionIDs: ["Q1", "Q1"]).isValid(
            certificationID: Certification.fnpC.rawValue,
            accountID: "user-1",
            availableQuestionIDs: ["Q1", "Q2"]
        ))
    }

    func testSnapshotRejectsIncompleteOrDuplicateOptionOrders() {
        let incomplete = StudySessionSnapshot(
            accountID: "user-1",
            certificationID: Certification.fnpC.rawValue,
            mode: StudyMode.timedQuiz.rawValue,
            sessionID: "session-2",
            questionIDs: ["Q1", "Q2"],
            optionOrderByQuestion: ["Q1": ["A", "B"]],
            currentIndex: 1,
            selectedAnswer: nil,
            submitted: false,
            mockReviewMode: false,
            activeDurationMinutes: 20,
            scoredQuestionIDs: [],
            mockAttemptsRecorded: false,
            answers: [:],
            sessionIncorrectCount: 0,
            startedAt: startedAt,
            savedAt: startedAt.addingTimeInterval(30)
        )
        XCTAssertFalse(incomplete.isValid(
            certificationID: Certification.fnpC.rawValue,
            accountID: "user-1",
            availableQuestionIDs: ["Q1", "Q2"]
        ))
    }

    func testSnapshotRejectsOutOfRangeIndex() {
        XCTAssertFalse(snapshot(currentIndex: 3).isValid(
            certificationID: Certification.fnpC.rawValue,
            accountID: "user-1",
            availableQuestionIDs: ["Q1", "Q2"]
        ))
    }
}
