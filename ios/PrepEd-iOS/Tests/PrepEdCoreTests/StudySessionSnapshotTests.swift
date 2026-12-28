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


    func testPersistedSnapshotSurvivesStoreRecreationLikeAnAppRestart() throws {
        let suiteName = "com.preped.tests.session-restart.\\(UUID().uuidString)"
        let defaults = try XCTUnwrap(UserDefaults(suiteName: suiteName))
        defer { defaults.removePersistentDomain(forName: suiteName) }

        let original = snapshot()
        let firstProcessStore = StudySessionSnapshotStore(defaults: defaults)
        XCTAssertTrue(firstProcessStore.save(original, forKey: "active-session"))

        // A new store instance represents a fresh app process reading persisted defaults.
        let relaunchedProcessStore = StudySessionSnapshotStore(defaults: defaults)
        let restored = try XCTUnwrap(relaunchedProcessStore.load(forKey: "active-session"))
        XCTAssertEqual(restored, original)
        XCTAssertTrue(restored.isRestorable(
            certificationID: Certification.fnpC.rawValue,
            accountID: "user-1",
            availableQuestions: try fixtureQuestions()
        ))

        relaunchedProcessStore.clear(forKey: "active-session")
        XCTAssertNil(firstProcessStore.load(forKey: "active-session"))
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

    func testSnapshotRoundTripsAndRestoresAgainstTheCurrentQuestionSource() throws {
        let original = snapshot()
        let data = try JSONEncoder().encode(original)
        let decoded = try JSONDecoder().decode(StudySessionSnapshot.self, from: data)

        XCTAssertTrue(decoded.isRestorable(
            certificationID: Certification.fnpC.rawValue,
            accountID: "user-1",
            availableQuestions: try fixtureQuestions()
        ))
    }

    func testRestorationRejectsAccountCertificationAndQuestionMismatches() throws {
        let value = snapshot()
        let questions = try fixtureQuestions()

        XCTAssertFalse(value.isRestorable(
            certificationID: Certification.fnpC.rawValue,
            accountID: "user-2",
            availableQuestions: questions
        ))
        XCTAssertFalse(value.isRestorable(
            certificationID: Certification.fnpBC.rawValue,
            accountID: "user-1",
            availableQuestions: questions
        ))
        XCTAssertFalse(value.isRestorable(
            certificationID: Certification.fnpC.rawValue,
            accountID: "user-1",
            availableQuestions: [questions[0]]
        ))
    }

    func testRestorationRejectsRemovedAnswerOptionsAndChangedOptionOrders() throws {
        let questions = try fixtureQuestions()
        let invalidAnswer = StudySessionSnapshot(
            accountID: "user-1",
            certificationID: Certification.fnpC.rawValue,
            mode: StudyMode.timedQuiz.rawValue,
            sessionID: "session-invalid-answer",
            questionIDs: ["Q1", "Q2"],
            optionOrderByQuestion: ["Q1": ["A", "B"], "Q2": ["A", "B"]],
            currentIndex: 1,
            selectedAnswer: "Z",
            submitted: false,
            mockReviewMode: false,
            activeDurationMinutes: 20,
            scoredQuestionIDs: [],
            mockAttemptsRecorded: false,
            answers: ["Q1": "Z"],
            sessionIncorrectCount: 0,
            startedAt: startedAt,
            savedAt: startedAt
        )
        XCTAssertFalse(invalidAnswer.isRestorable(
            certificationID: Certification.fnpC.rawValue,
            accountID: "user-1",
            availableQuestions: questions
        ))

        let changedOrder = StudySessionSnapshot(
            accountID: "user-1",
            certificationID: Certification.fnpC.rawValue,
            mode: StudyMode.timedQuiz.rawValue,
            sessionID: "session-changed-order",
            questionIDs: ["Q1", "Q2"],
            optionOrderByQuestion: ["Q1": ["A", "B", "C"], "Q2": ["A", "B"]],
            currentIndex: 1,
            selectedAnswer: "B",
            submitted: false,
            mockReviewMode: false,
            activeDurationMinutes: 20,
            scoredQuestionIDs: [],
            mockAttemptsRecorded: false,
            answers: ["Q1": "A"],
            sessionIncorrectCount: 0,
            startedAt: startedAt,
            savedAt: startedAt
        )
        XCTAssertFalse(changedOrder.isRestorable(
            certificationID: Certification.fnpC.rawValue,
            accountID: "user-1",
            availableQuestions: questions
        ))
    }

    private func fixtureQuestions() throws -> [PrepQuestion] {
        try ["Q1", "Q2"].map { id in
            let json = """
            {
              "questionId":"\\(id)",
              "title":"Fixture",
              "stem":"Fixture stem",
              "options":{"A":"One","B":"Two"},
              "correctOptionId":"A",
              "rationale":"Because"
            }
            """
            return try JSONDecoder().decode(PrepQuestion.self, from: Data(json.utf8))
        }
    }

}
