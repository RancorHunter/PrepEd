import XCTest
@testable import PrepEdCore

final class QuestionDecodingTests: XCTestCase {
    func testFNPQuestionArrayShapePreservesMappingsAndRationale() throws {
        let json = """
        [{
          "questionId":"FNP-CV-0001",
          "stem":"Which treatment is preferred?",
          "options":[
            {"id":"A","text":"Option A"},
            {"id":"B","text":"Option B"},
            {"id":"C","text":"Option C"},
            {"id":"D","text":"Option D"}
          ],
          "correctOptionId":"B",
          "rationale":{
            "correctAnswer":"B is correct.",
            "distractors":[
              {"optionId":"A","whyIncorrect":"A is not preferred."},
              {"optionId":"C","whyIncorrect":"C is not preferred."},
              {"optionId":"D","whyIncorrect":"D is not preferred."}
            ]
          },
          "clinicalPearl":"Remember the key point.",
          "references":[{"title":"Guideline","organization":"AHA","url":"https://example.org/guideline","year":2025}],
          "taxonomy":{"subjectId":"cardiovascular","subtopic":"treatment","difficulty":"moderate"},
          "examMappings":{
            "aanpcbFnpC":{"eligible":true,"practiceDomain":"plan"},
            "anccFnpBc":{"eligible":true,"contentDomain":"planning"}
          },
          "reviewStatus":"clinically_reviewed"
        }]
        """
        let questions = try JSONDecoder().decode([PrepQuestion].self, from: Data(json.utf8))
        let question = try XCTUnwrap(questions.first)
        XCTAssertEqual(question.id, "FNP-CV-0001")
        XCTAssertEqual(question.options.count, 4)
        XCTAssertEqual(question.correctOptionID, "B")
        XCTAssertEqual(question.subjectID, "cardiovascular")
        XCTAssertEqual(question.rationale.distractors.count, 3)
        XCTAssertTrue(question.isEligible(for: .fnpC))
        XCTAssertTrue(question.isEligible(for: .fnpBC))
        XCTAssertFalse(question.isEligible(for: .ccrnAdult))
    }

    func testCMCBatchShapeWithDictionaryOptionsAndStringRationales() throws {
        let json = """
        {
          "batch":1,
          "questions":[{
            "id":"CMC-0001",
            "domain":"I. Cardiovascular Conditions",
            "subcategory":"Acute coronary syndrome",
            "stem":"Which finding is most likely?",
            "options":{"A":"Alpha","B":"Beta","C":"Gamma","D":"Delta"},
            "correctAnswer":"B",
            "rationale":"Beta is correct because it fits the clinical presentation.",
            "distractorRationales":"A: Alpha is incorrect. B: Beta is correct. C: Gamma is incorrect. D: Delta is incorrect.",
            "clinicalPearl":"Assess the full presentation.",
            "references":[{"title":"Guideline","url":"https://example.org/cmc","year":2025}],
            "clinicalReviewStatus":"evidence_based_verified"
          }]
        }
        """
        let batch = try JSONDecoder().decode(QuestionBatchFixture.self, from: Data(json.utf8))
        let question = try XCTUnwrap(batch.questions.first)
        XCTAssertEqual(question.options.count, 4)
        XCTAssertEqual(question.correctOptionID, "B")
        XCTAssertEqual(question.subjectID, "cardiovascular-conditions")
        XCTAssertEqual(question.rationale.distractors.count, 3)
        XCTAssertEqual(Set(question.rationale.distractors.map(\.optionID)), Set(["A", "C", "D"]))
        XCTAssertTrue(question.isEligible(for: .cmc))
    }

    func testGroupedCMCDistractorLabelsAreExpandedForEveryOption() throws {
        let json = """
        {
          "id":"CMC-0033",
          "domain":"III. Therapeutic Interventions",
          "stem":"Which medication action requires careful review?",
          "options":{"A":"Initiate beta-blocker","B":"Continue after stabilization","C":"Monitor heart rate","D":"Assess perfusion"},
          "correctAnswer":"A",
          "rationale":"Do not initiate during active shock.",
          "distractorRationales":"B: Stable patients may benefit after stabilization. C and D: These are appropriate monitoring actions.",
          "clinicalReviewStatus":"evidence_based_verified"
        }
        """
        let question = try JSONDecoder().decode(PrepQuestion.self, from: Data(json.utf8))
        XCTAssertEqual(
            Set(question.rationale.distractors.map(\.optionID)),
            Set(["B", "C", "D"])
        )
        XCTAssertEqual(
            question.rationale.distractors.first(where: { $0.optionID == "C" })?.explanation,
            "These are appropriate monitoring actions."
        )
    }

    func testBarkleyBatchShapeAndRegistryDraftStatus() throws {
        let json = """
        [{
          "questionId":"BARKLEY-0001",
          "number":1,
          "topic":"Screening",
          "stem":"Which recommendation is correct?",
          "options":[
            {"id":"A","text":"A"},{"id":"B","text":"B"},
            {"id":"C","text":"C"},{"id":"D","text":"D"}
          ],
          "correctOptionId":"A",
          "rationale":{"correctAnswer":"A is correct.","distractors":[
            {"optionId":"B","whyIncorrect":"B is wrong."},
            {"optionId":"C","whyIncorrect":"C is wrong."},
            {"optionId":"D","whyIncorrect":"D is wrong."}
          ]},
          "clinicalPearl":"Use the current screening recommendation.",
          "references":["USPSTF https://www.uspreventiveservicestaskforce.org/"],
          "taxonomy":{"subjectId":"preventive-health","subtopic":"screening","difficulty":"moderate"},
          "examMappings":{"barkleyPrep":{"eligible":true,"contentDomain":"preventive-health"}},
          "reviewStatus":"draft"
        }]
        """
        let questions = try JSONDecoder().decode([PrepQuestion].self, from: Data(json.utf8))
        let question = try XCTUnwrap(questions.first)
        XCTAssertTrue(question.isEligible(for: .barkley))
        XCTAssertEqual(question.references.count, 1)
        XCTAssertNotNil(question.references.first?.url)
        XCTAssertFalse(question.isEligible(for: .fnpC))
    }
}

private struct QuestionBatchFixture: Decodable {
    let questions: [PrepQuestion]
}
