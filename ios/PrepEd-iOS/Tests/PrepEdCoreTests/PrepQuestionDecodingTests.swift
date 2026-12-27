import XCTest
@testable import PrepEdCore

final class PrepQuestionDecodingTests: XCTestCase {
    func testDecodesStructuredQuestionAndCertificationMappings() throws {
        let json = """
        {
          "questionId": "FNP-CV-0001",
          "title": "Chest pain evaluation",
          "stem": "Which finding is most concerning?",
          "options": [
            {"id": "A", "text": "Mild fatigue"},
            {"id": "B", "text": "New crushing chest pain"},
            {"id": "C", "text": "Occasional hiccups"},
            {"id": "D", "text": "Seasonal sneezing"}
          ],
          "correctOptionId": "B",
          "rationale": {
            "correctAnswer": "New crushing chest pain requires urgent evaluation.",
            "distractors": [
              {"optionId": "A", "whyIncorrect": "Nonspecific and less urgent."},
              {"optionId": "C", "whyIncorrect": "Not the priority finding."},
              {"optionId": "D", "whyIncorrect": "Not consistent with the presentation."}
            ]
          },
          "clinicalPearl": "Prioritize potentially life-threatening symptoms.",
          "references": ["https://example.org/guideline-2026"],
          "reviewStatus": "clinically_reviewed",
          "examMappings": {
            "aanpcbFnpC": {"eligible": true, "practiceDomain": "Assessment"},
            "anccFnpBc": {"eligible": false, "practiceDomain": "Assessment"}
          }
        }
        """
        let question = try JSONDecoder().decode(PrepQuestion.self, from: Data(json.utf8))

        XCTAssertEqual(question.id, "FNP-CV-0001")
        XCTAssertEqual(question.correctOption?.id, "B")
        XCTAssertEqual(question.rationale.distractors.count, 3)
        XCTAssertEqual(question.references.count, 1)
        XCTAssertTrue(question.isEligible(for: .fnpC))
        XCTAssertFalse(question.isEligible(for: .fnpBC))
    }

    func testDraftCCRNRequiresExplicitPreviewFlag() throws {
        let json = """
        {
          "questionId": "CCRN-0001",
          "stem": "Which action is appropriate?",
          "options": {"A":"One", "B":"Two", "C":"Three", "D":"Four"},
          "correctAnswer": "A",
          "rationale": "The first action is appropriate.",
          "examMappings": {"ccrnAdultDirectCare": {"eligible": true, "domain": "cardiovascular"}},
          "reviewStatus": "draft_needs_evidence_based_verification"
        }
        """
        let question = try JSONDecoder().decode(PrepQuestion.self, from: Data(json.utf8))

        XCTAssertFalse(question.isEligible(for: .ccrnAdult))
        XCTAssertTrue(question.isEligible(for: .ccrnAdult, preview: true))
    }


    func testCorrectOptionIsNotRepeatedInDistractorExplanations() throws {
        let json = """
        {
          "questionId": "FNP-TEST-0002",
          "stem": "Which option is correct?",
          "options": {"A":"Correct", "B":"Incorrect", "C":"Incorrect", "D":"Incorrect"},
          "correctAnswer": "A",
          "rationale": {
            "correctAnswer": "A is correct.",
            "distractors": [
              {"optionId": "A", "whyIncorrect": "Must not appear."},
              {"optionId": "B", "whyIncorrect": "B is incorrect."}
            ]
          },
          "reviewStatus": "clinically_reviewed",
          "examMappings": {"aanpcbFnpC": {"eligible": true}}
        }
        """
        let question = try JSONDecoder().decode(PrepQuestion.self, from: Data(json.utf8))
        XCTAssertEqual(question.rationale.distractors.map(\.optionID), ["B"])
    }

    func testDecodesWrappedCCRNBank() throws {
        let json = """
        {
          "certificationId": "ccrn-adult-direct-care",
          "questions": [{
            "questionId": "CCRN-ADULT-0001",
            "stem": "Which action is appropriate?",
            "options": {"A":"One", "B":"Two", "C":"Three", "D":"Four"},
            "correctOptionId": "A",
            "rationale": "The first action is appropriate.",
            "examMappings": {"ccrnAdultDirectCare": {"eligible": true, "domain": "cardiovascular"}},
            "reviewStatus": "draft_needs_evidence_based_verification"
          }]
        }
        """
        let bank = try JSONDecoder().decode(QuestionBank.self, from: Data(json.utf8))
        XCTAssertEqual(bank.questions.count, 1)
        XCTAssertEqual(bank.questions.first?.id, "CCRN-ADULT-0001")
        XCTAssertTrue(bank.questions[0].isEligible(for: .ccrnAdult, preview: true))
        XCTAssertFalse(bank.questions[0].isEligible(for: .ccrnAdult))
    }

    func testBarkleyDraftStatusIsPreservedAsDraftPractice() throws {
        let json = """
        {
          "questionId": "BARKLEY-0001",
          "stem": "Which answer is best?",
          "options": {"A":"One", "B":"Two", "C":"Three", "D":"Four"},
          "correctAnswer": "A",
          "rationale": "This is the best answer.",
          "reviewStatus": "draft",
          "examMappings": {"barkleyPrep": {"eligible": true}}
        }
        """
        let question = try JSONDecoder().decode(PrepQuestion.self, from: Data(json.utf8))

        XCTAssertTrue(question.isEligible(for: .barkley))
    }
}
