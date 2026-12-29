import XCTest
@testable import PrepEdCore

final class StudyModeSelectionTests: XCTestCase {
    private let date = ISO8601DateFormatter().date(from: "2026-12-27T12:00:00Z")!

    func testQuestionOfDayIsStableForTheSameDateAndCertification() throws {
        let questions = try fixtures(12)
        let first = try StudyModeSelector.select(
            mode: .questionOfDay, questions: questions, certification: .fnpC, date: date
        )
        let second = try StudyModeSelector.select(
            mode: .questionOfDay, questions: questions, certification: .fnpC, date: date
        )
        XCTAssertEqual(first.questions.map(\.id), second.questions.map(\.id))
        XCTAssertEqual(first.questions.count, 1)
    }

    func testLearnerModeGridContainsNineModesAndKeepsBookmarksSeparate() {
        XCTAssertEqual(StudyMode.learnerModes.count, 9)
        XCTAssertFalse(StudyMode.learnerModes.contains(.bookmarkedQuestions))
    }

    func testMockExamUsesOneHundredQuestionsAndOneHundredMinutes() {
        XCTAssertEqual(StudyMode.mockExam.itemLimit, 100)
        XCTAssertEqual(StudyMode.mockExam.durationMinutes, 100)
    }

    func testQuickTenAndTimedQuizRespectTheirLimits() throws {
        let questions = try fixtures(25)
        let quick = try StudyModeSelector.select(mode: .quick10, questions: questions, certification: .fnpC)
        XCTAssertEqual(quick.questions.count, 10)

        let timed = try StudyModeSelector.select(mode: .timedQuiz, questions: questions, certification: .fnpC)
        XCTAssertEqual(timed.questions.count, 20)
        XCTAssertEqual(timed.durationMinutes, 20)
    }

    func testQuickTenUsesAvailableCountWhenBankIsSmaller() throws {
        let questions = try fixtures(4)
        let result = try StudyModeSelector.select(mode: .quick10, questions: questions, certification: .fnpC)
        XCTAssertEqual(result.questions.count, 4)
    }

    func testMissedQuestionsUsesOnlyIncorrectIDs() throws {
        let questions = try fixtures(12)
        let missedIDs: Set<String> = ["Q-0002", "Q-0007", "Q-0011"]
        let result = try StudyModeSelector.select(
            mode: .missedQuestions, questions: questions, certification: .fnpC,
            incorrectQuestionIDs: missedIDs
        )
        XCTAssertEqual(Set(result.questions.map(\.id)), missedIDs)
    }

    func testBookmarkedModeReturnsOnlySavedQuestions() throws {
        let questions = try fixtures(20)
        let bookmarked: Set<String> = ["Q-0002", "Q-0007", "Q-0014"]
        let result = try StudyModeSelector.select(
            mode: .bookmarkedQuestions,
            questions: questions,
            certification: .fnpC,
            bookmarkedQuestionIDs: bookmarked
        )
        XCTAssertEqual(Set(result.questions.map(\.id)), bookmarked)
    }

    func testWeakestSubjectSelectsLowestAccuracySubject() throws {
        let questions = try fixtures(20)
        let result = try StudyModeSelector.select(
            mode: .weakestSubject, questions: questions, certification: .fnpC,
            subjectPerformance: [
                "cardiovascular": .init(attempts: 10, incorrect: 1),
                "respiratory": .init(attempts: 10, incorrect: 7)
            ]
        )
        XCTAssertFalse(result.questions.isEmpty)
        XCTAssertTrue(result.questions.allSatisfy { $0.subjectID == "respiratory" })
    }

    func testWeakestSubjectReturnsEmptyWhenThereIsNoPerformanceHistory() throws {
        let questions = try fixtures(20)
        let result = try StudyModeSelector.select(
            mode: .weakestSubject,
            questions: questions,
            certification: .fnpC,
            subjectPerformance: [:]
        )
        XCTAssertTrue(result.questions.isEmpty)
    }

    func testWeakestSubjectDoesNotBroadenWhenWeakestSubjectIsAbsentFromBank() throws {
        let questions = try fixtures(20)
        let result = try StudyModeSelector.select(
            mode: .weakestSubject,
            questions: questions,
            certification: .fnpC,
            subjectPerformance: [
                "endocrine": .init(attempts: 10, incorrect: 9),
                "cardiovascular": .init(attempts: 10, incorrect: 1)
            ]
        )
        XCTAssertTrue(result.questions.isEmpty)
    }

    func testBuildYourOwnAppliesSubjectAndConceptTogether() throws {
        let questions = try fixtures(40)
        let result = try StudyModeSelector.select(
            mode: .buildYourOwn, questions: questions, certification: .fnpC,
            selectedSubject: "cardiovascular", selectedConcept: "hypertension",
            customQuestionCount: 5
        )
        XCTAssertEqual(result.questions.count, 5)
        XCTAssertTrue(result.questions.allSatisfy {
            $0.subjectID == "cardiovascular" && $0.subtopic == "hypertension"
        })
    }

    func testConceptQuizFiltersTheRequestedConcept() throws {
        let questions = try fixtures(30)
        let result = try StudyModeSelector.select(
            mode: .conceptQuiz, questions: questions, certification: .fnpC,
            selectedConcept: "asthma"
        )
        XCTAssertFalse(result.questions.isEmpty)
        XCTAssertTrue(result.questions.count <= 20)
        XCTAssertTrue(result.questions.allSatisfy { $0.subtopic == "asthma" })
    }

    func testConceptQuizDoesNotSilentlyBroadenAnUnknownConceptToTheWholeBank() throws {
        let questions = try fixtures(30)
        let result = try StudyModeSelector.select(
            mode: .conceptQuiz, questions: questions, certification: .fnpC,
            selectedConcept: "not-in-this-bank"
        )
        XCTAssertTrue(result.questions.isEmpty)
    }

    func testLevelUpUsesRealAvailableDifficultyLevels() throws {
        let questions = try fixtures(20, difficulties: ["moderate", "hard"])
        let result = try StudyModeSelector.select(
            mode: .levelUp, questions: questions, certification: .ccrnAdult,
            subjectPerformance: ["cardiovascular": .init(attempts: 10, incorrect: 0)]
        )
        XCTAssertFalse(result.questions.isEmpty)
        XCTAssertTrue(result.questions.allSatisfy { $0.difficulty == "hard" })
    }

    func testLevelUpFallsBackToModerateWhenEasyIsAbsent() throws {
        let questions = try fixtures(20, difficulties: ["moderate", "hard"])
        let result = try StudyModeSelector.select(
            mode: .levelUp, questions: questions, certification: .ccrnAdult,
            subjectPerformance: ["cardiovascular": .init(attempts: 10, incorrect: 9)]
        )
        XCTAssertFalse(result.questions.isEmpty)
        XCTAssertTrue(result.questions.allSatisfy { $0.difficulty == "moderate" })
    }

    func testEmptyQuestionBankFailsExplicitly() {
        XCTAssertThrowsError(
            try StudyModeSelector.select(mode: .quick10, questions: [], certification: .fnpC)
        ) {
            XCTAssertEqual($0 as? StudyModeSelectionError, .noSourceQuestions)
        }
    }

    private func fixtures(_ count: Int, difficulties: [String] = ["easy", "moderate", "hard"]) throws -> [PrepQuestion] {
        try (0..<count).map { index in
            let subject = index.isMultiple(of: 2) ? "cardiovascular" : "respiratory"
            let concept = index.isMultiple(of: 3) ? "hypertension" : "asthma"
            let difficulty = difficulties[index % difficulties.count]
            let json = """
            {
              "questionId":"Q-\(String(format: "%04d", index + 1))",
              "title":"Fixture \(index)",
              "stem":"Fixture stem",
              "options":{"A":"One","B":"Two","C":"Three","D":"Four"},
              "correctOptionId":"A",
              "rationale":"Because",
              "taxonomy":{"subjectId":"\(subject)","subtopic":"\(concept)","difficulty":"\(difficulty)"},
              "reviewStatus":"clinically_reviewed"
            }
            """
            return try JSONDecoder().decode(PrepQuestion.self, from: Data(json.utf8))
        }
    }
}
