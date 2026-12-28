import Foundation

/// A compact, account- and certification-scoped description of an in-progress
/// session. Questions are restored from the authoritative content source by ID.
public struct StudySessionSnapshot: Codable, Equatable, Sendable {
    public let version: Int
    public let accountID: String?
    public let certificationID: String
    public let mode: String
    public let sessionID: String
    public let questionIDs: [String]
    public let optionOrderByQuestion: [String: [String]]
    public let currentIndex: Int
    public let selectedAnswer: String?
    public let submitted: Bool
    public let mockReviewMode: Bool
    public let activeDurationMinutes: Int?
    public let scoredQuestionIDs: [String]
    public let mockAttemptsRecorded: Bool
    public let answers: [String: String]
    public let sessionIncorrectCount: Int
    public let startedAt: Date
    public let savedAt: Date

    public init(
        version: Int = 1,
        accountID: String?,
        certificationID: String,
        mode: String,
        sessionID: String,
        questionIDs: [String],
        optionOrderByQuestion: [String: [String]],
        currentIndex: Int,
        selectedAnswer: String?,
        submitted: Bool,
        mockReviewMode: Bool,
        activeDurationMinutes: Int?,
        scoredQuestionIDs: [String],
        mockAttemptsRecorded: Bool,
        answers: [String: String],
        sessionIncorrectCount: Int,
        startedAt: Date,
        savedAt: Date
    ) {
        self.version = version
        self.accountID = accountID
        self.certificationID = certificationID
        self.mode = mode
        self.sessionID = sessionID
        self.questionIDs = questionIDs
        self.optionOrderByQuestion = optionOrderByQuestion
        self.currentIndex = currentIndex
        self.selectedAnswer = selectedAnswer
        self.submitted = submitted
        self.mockReviewMode = mockReviewMode
        self.activeDurationMinutes = activeDurationMinutes
        self.scoredQuestionIDs = scoredQuestionIDs
        self.mockAttemptsRecorded = mockAttemptsRecorded
        self.answers = answers
        self.sessionIncorrectCount = sessionIncorrectCount
        self.startedAt = startedAt
        self.savedAt = savedAt
    }

    public func isValid(
        certificationID expectedCertificationID: String,
        accountID expectedAccountID: String?,
        availableQuestionIDs: Set<String>
    ) -> Bool {
        let questionSet = Set(questionIDs)
        guard version == 1,
              certificationID == expectedCertificationID,
              accountID == expectedAccountID,
              !sessionID.isEmpty,
              !questionIDs.isEmpty,
              questionSet.count == questionIDs.count,
              questionSet.isSubset(of: availableQuestionIDs),
              (0...questionIDs.count).contains(currentIndex),
              Set(scoredQuestionIDs).isSubset(of: questionSet),
              Set(answers.keys).isSubset(of: questionSet),
              Set(optionOrderByQuestion.keys) == questionSet,
              optionOrderByQuestion.values.allSatisfy({ !$0.isEmpty && Set($0).count == $0.count }),
              sessionIncorrectCount >= 0 else {
            return false
        }
        return true
    }

    /// Validates the decoded snapshot against the currently loaded source bank.
    /// This is the same gate used after app termination before restoring UI state.
    public func isRestorable(
        certificationID expectedCertificationID: String,
        accountID expectedAccountID: String?,
        availableQuestions: [PrepQuestion]
    ) -> Bool {
        let availableIDs = Set(availableQuestions.map(\\.id))
        guard availableIDs.count == availableQuestions.count,
              isValid(
                certificationID: expectedCertificationID,
                accountID: expectedAccountID,
                availableQuestionIDs: availableIDs
              ) else {
            return false
        }

        let byID = Dictionary(uniqueKeysWithValues: availableQuestions.map { ($0.id, $0) })
        let optionOrdersMatchSource = questionIDs.allSatisfy { questionID in
            guard let question = byID[questionID],
                  let order = optionOrderByQuestion[questionID] else { return false }
            return order.count == question.options.count &&
                Set(order) == Set(question.options.map(\\.id))
        }
        let savedAnswersMatchSource = answers.allSatisfy { questionID, optionID in
            byID[questionID]?.options.contains(where: { $0.id == optionID }) == true
        }
        let selectedAnswerMatchesCurrentQuestion: Bool
        if let selectedAnswer,
           questionIDs.indices.contains(currentIndex),
           let question = byID[questionIDs[currentIndex]] {
            selectedAnswerMatchesCurrentQuestion = question.options.contains {
                $0.id == selectedAnswer
            }
        } else {
            selectedAnswerMatchesCurrentQuestion = selectedAnswer == nil
        }

        return optionOrdersMatchSource &&
            savedAnswersMatchSource &&
            selectedAnswerMatchesCurrentQuestion
    }
}
