import Foundation

public enum StudyMode: String, CaseIterable, Identifiable, Sendable {
    case questionOfDay = "Question of the Day"
    case quick10 = "Quick 10"
    case timedQuiz = "Timed Quiz"
    case missedQuestions = "Missed Questions"
    case bookmarkedQuestions = "Bookmarked Questions"
    case weakestSubject = "Weakest Subject"
    case buildYourOwn = "Build Your Own"
    case levelUp = "Level Up"
    case mockExam = "Mock Exam"
    case conceptQuiz = "Concept Quiz"

    public static var learnerModes: [StudyMode] {
        allCases.filter { $0 != .bookmarkedQuestions }
    }

    public var id: String { rawValue }

    public var itemLimit: Int {
        switch self {
        case .questionOfDay: 1
        case .quick10: 10
        case .timedQuiz, .buildYourOwn, .conceptQuiz, .bookmarkedQuestions: 20
        case .missedQuestions, .weakestSubject, .levelUp: 10
        case .mockExam: 100
        }
    }

    public var durationMinutes: Int? {
        switch self {
        case .timedQuiz: 20
        case .mockExam: 100
        default: nil
        }
    }

    public var description: String {
        switch self {
        case .questionOfDay: "A focused daily question."
        case .quick10: "Ten questions for a short study session."
        case .timedQuiz: "A timed set with a running clock."
        case .missedQuestions: "Review questions previously answered incorrectly."
        case .bookmarkedQuestions: "Practice questions you have saved for later."
        case .weakestSubject: "Focus on your lowest-performing subject."
        case .buildYourOwn: "A configurable practice set."
        case .levelUp: "A short set shaped by your accuracy and the difficulty tags available in this bank."
        case .mockExam: "A longer exam-style practice session."
        case .conceptQuiz: "Reinforce a focused clinical concept."
        }
    }
}

public struct StudySubjectPerformance: Equatable, Sendable {
    public let attempts: Int
    public let incorrect: Int

    public init(attempts: Int, incorrect: Int) {
        self.attempts = attempts
        self.incorrect = incorrect
    }

    public var accuracy: Double {
        guard attempts > 0 else { return 0 }
        return Double(attempts - incorrect) / Double(attempts)
    }
}

public struct StudyModeSelectionResult: Sendable {
    public let questions: [PrepQuestion]
    public let scoredQuestionIDs: Set<String>
    public let durationMinutes: Int?
}

public enum StudyModeSelectionError: Error, Equatable, LocalizedError {
    case noSourceQuestions

    public var errorDescription: String? {
        "No questions are available for this certification."
    }
}

public enum StudyModeSelector {
    public static func select(
        mode: StudyMode,
        questions: [PrepQuestion],
        certification: Certification,
        incorrectQuestionIDs: Set<String> = [],
        bookmarkedQuestionIDs: Set<String> = [],
        subjectPerformance: [String: StudySubjectPerformance] = [:],
        selectedSubject: String? = nil,
        selectedConcept: String? = nil,
        customQuestionCount: Int = 20,
        date: Date = Date(),
        calendar: Calendar = .current
    ) throws -> StudyModeSelectionResult {
        guard !questions.isEmpty else { throw StudyModeSelectionError.noSourceQuestions }

        var selected: [PrepQuestion] = []
        var scoredIDs = Set<String>()
        var duration = mode.durationMinutes

        switch mode {
        case .questionOfDay:
            let ordinal = calendar.ordinality(of: .day, in: .year, for: date) ?? 1
            let certificationOffset = certification.rawValue.unicodeScalars.reduce(0) {
                ($0 &* 31 &+ Int($1.value)) % questions.count
            }
            selected = [questions[(ordinal - 1 + certificationOffset) % questions.count]]

        case .quick10:
            selected = Array(questions.shuffled().prefix(10))

        case .timedQuiz:
            selected = Array(questions.shuffled().prefix(20))
            duration = 20

        case .missedQuestions:
            selected = Array(questions.filter { incorrectQuestionIDs.contains($0.id) }
                .shuffled().prefix(10))

        case .bookmarkedQuestions:
            selected = Array(questions.filter { bookmarkedQuestionIDs.contains($0.id) }
                .shuffled().prefix(20))

        case .weakestSubject:
            let weakest = subjectPerformance
                .filter { $0.value.attempts > 0 }
                .sorted {
                    $0.value.accuracy == $1.value.accuracy
                        ? $0.key < $1.key
                        : $0.value.accuracy < $1.value.accuracy
                }
                .first?.key
            // Never broaden a weakest-subject session to the full bank. If there
            // is no recorded weakest subject, or its subject has no eligible items
            // in this certification bank, return an empty session instead.
            let pool = weakest.map { subject in
                questions.filter { ($0.subjectID ?? "uncategorized") == subject }
            } ?? []
            selected = Array(pool.shuffled().prefix(10))

        case .buildYourOwn:
            var pool = questions
            if let selectedSubject, !selectedSubject.isEmpty {
                pool = pool.filter { $0.subjectID == selectedSubject }
            }
            if let selectedConcept, !selectedConcept.isEmpty {
                pool = pool.filter { ($0.subtopic ?? $0.title) == selectedConcept }
            }
            selected = Array(pool.shuffled().prefix(min(max(customQuestionCount, 1), 100)))

        case .levelUp:
            let attempts = subjectPerformance.values.reduce(0) { $0 + $1.attempts }
            let incorrect = subjectPerformance.values.reduce(0) { $0 + $1.incorrect }
            let accuracy = attempts == 0 ? 0 : Double(attempts - incorrect) / Double(attempts)
            let levels = Set(questions.compactMap { $0.difficulty?.lowercased() })
            let target = DifficultyProgression.availableDifficulty(
                accuracy: accuracy, availableLevels: levels
            )
            let pool = target.map { level in
                questions.filter { ($0.difficulty ?? "").lowercased() == level }
            } ?? []
            selected = Array((pool.isEmpty ? questions : pool).shuffled().prefix(10))

        case .mockExam:
            let result: MockExamSelection
            if certification == .barkley {
                result = try MockExamBuilder.buildBarkleyProportional(questions: questions)
            } else if let blueprint = ExamBlueprint.forCertification(certification) {
                result = try MockExamBuilder.build(questions: questions, blueprint: blueprint)
            } else {
                selected = Array(questions.shuffled().prefix(100))
                duration = 100
                break
            }
            selected = result.orderedQuestions
            scoredIDs = result.scoredQuestionIDs
            duration = result.durationMinutes

        case .conceptQuiz:
            let pool: [PrepQuestion]
            if let selectedConcept, !selectedConcept.isEmpty {
                pool = questions.filter { ($0.subtopic ?? $0.title) == selectedConcept }
            } else {
                pool = questions
            }
            selected = Array(pool.shuffled().prefix(20))
        }

        return StudyModeSelectionResult(
            questions: selected,
            scoredQuestionIDs: scoredIDs,
            durationMinutes: duration
        )
    }
}
