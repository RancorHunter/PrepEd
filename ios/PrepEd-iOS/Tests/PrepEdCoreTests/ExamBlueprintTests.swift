import XCTest
@testable import PrepEdCore

final class ExamBlueprintTests: XCTestCase {
    func testPublishedExamStructuresAreRepresentedExactly() {
        let fnpC = ExamBlueprint.forCertification(.fnpC)
        XCTAssertEqual(fnpC?.totalItems, 150)
        XCTAssertEqual(fnpC?.scoredItems, 135)
        XCTAssertEqual(fnpC?.pretestItems, 15)
        XCTAssertEqual(fnpC?.durationMinutes, 180)
        XCTAssertEqual(fnpC?.ageGroups.reduce(0) { $0 + $1.scoredItems }, 135)

        let fnpBC = ExamBlueprint.forCertification(.fnpBC)
        XCTAssertEqual(fnpBC?.totalItems, 175)
        XCTAssertEqual(fnpBC?.scoredItems, 150)
        XCTAssertEqual(fnpBC?.pretestItems, 25)
        XCTAssertEqual(fnpBC?.durationMinutes, 210)

        XCTAssertEqual(ExamBlueprint.forCertification(.ccrnAdult)?.totalItems, 150)
        XCTAssertEqual(ExamBlueprint.forCertification(.ccrnAdult)?.scoredItems, 125)
        XCTAssertEqual(ExamBlueprint.forCertification(.cmc)?.totalItems, 90)
        XCTAssertEqual(ExamBlueprint.forCertification(.cmc)?.scoredItems, 75)
        XCTAssertEqual(ExamBlueprint.forCertification(.cmc)?.domains.map(\.scoredItems), [16, 16, 33, 10])
        XCTAssertNil(ExamBlueprint.forCertification(.barkley))
    }

    func testMockExamBuilderRejectsDuplicateQuestionIDs() throws {
        let blueprint = ExamBlueprint(
            certification: .fnpBC, totalItems: 2, scoredItems: 1, pretestItems: 1,
            durationMinutes: 2, domains: [.init(id: "assessment", scoredItems: 1)]
        )
        let duplicate = try question(id: "DUPLICATE", domain: "assessment", age: nil, mapping: "anccFnpBc")
        XCTAssertThrowsError(try MockExamBuilder.build(questions: [duplicate, duplicate], blueprint: blueprint)) {
            XCTAssertEqual($0 as? MockExamSelectionError, .duplicateQuestionID("DUPLICATE"))
        }
    }

    func testMockExamBuilderExcludesIneligibleMappedQuestions() throws {
        let blueprint = ExamBlueprint(
            certification: .fnpBC, totalItems: 2, scoredItems: 1, pretestItems: 1,
            durationMinutes: 2, domains: [.init(id: "assessment", scoredItems: 1)]
        )
        let eligible = try question(id: "ELIGIBLE", domain: "assessment", age: nil, mapping: "anccFnpBc")
        let ineligibleJSON = """
        {
          "questionId":"INELIGIBLE","title":"Fixture","stem":"Fixture stem",
          "options":{"A":"One","B":"Two","C":"Three","D":"Four"},
          "correctOptionId":"A","rationale":"Because",
          "examMappings":{"anccFnpBc":{"eligible":false,"contentDomain":"assessment"}},
          "reviewStatus":"clinically_reviewed"
        }
        """
        let ineligible = try JSONDecoder().decode(PrepQuestion.self, from: Data(ineligibleJSON.utf8))
        XCTAssertThrowsError(try MockExamBuilder.build(questions: [eligible, ineligible], blueprint: blueprint)) {
            XCTAssertEqual($0 as? MockExamSelectionError,
                           .domainShortage(domain: "simulated pretest pool", needed: 1, available: 0))
        }
    }

    func testDomainQuotasSumToScoredExamItems() throws {
        for certification in [Certification.fnpC, .fnpBC, .ccrnAdult, .cmc] {
            let blueprint = try XCTUnwrap(ExamBlueprint.forCertification(certification))
            XCTAssertEqual(blueprint.domains.reduce(0) { $0 + $1.scoredItems }, blueprint.scoredItems)
            XCTAssertEqual(blueprint.scoredItems + blueprint.pretestItems, blueprint.totalItems)
        }
    }

    func testCertificationBlueprintsRemainDistinct() {
        XCTAssertNotEqual(ExamBlueprint.forCertification(.fnpC), ExamBlueprint.forCertification(.fnpBC))
        XCTAssertNotEqual(ExamBlueprint.forCertification(.ccrnAdult), ExamBlueprint.forCertification(.cmc))
    }

    func testAANPCBSelectionSatisfiesDomainAndAgeMarginalsAndSeparatesPretest() throws {
        let blueprint = ExamBlueprint(
            certification: .fnpC, totalItems: 3, scoredItems: 2, pretestItems: 1,
            durationMinutes: 3,
            domains: [.init(id: "assess", scoredItems: 1), .init(id: "diagnose", scoredItems: 1)],
            ageGroups: [.init(id: "newborn", scoredItems: 1), .init(id: "infant", scoredItems: 1)]
        )
        let questions = [
            try question(id: "A-N", domain: "assess", age: "newborn"),
            try question(id: "A-I", domain: "assess", age: "infant"),
            try question(id: "D-I", domain: "diagnose", age: "infant"),
            try question(id: "A-I-2", domain: "assess", age: "infant")
        ]
        let result = try MockExamBuilder.build(questions: questions, blueprint: blueprint)
        XCTAssertEqual(result.totalItems, 3)
        XCTAssertEqual(result.scoredQuestionIDs.count, 2)
        XCTAssertEqual(result.durationMinutes, 3)
        let scored = questions.filter { result.scoredQuestionIDs.contains($0.id) }
        XCTAssertEqual(scored.filter { $0.examMappings["aanpcbFnpC"]?.practiceDomain == "assess" }.count, 1)
        XCTAssertEqual(scored.filter { $0.examMappings["aanpcbFnpC"]?.practiceDomain == "diagnose" }.count, 1)
        XCTAssertEqual(scored.filter { $0.ageGroups.contains("newborn") }.count, 1)
        XCTAssertEqual(scored.filter { $0.ageGroups.contains("infant") }.count, 1)
    }

    func testAANPCBSelectionFailsWhenAgeAndDomainMarginalsCannotBothBeMet() throws {
        let blueprint = ExamBlueprint(
            certification: .fnpC, totalItems: 3, scoredItems: 2, pretestItems: 1,
            durationMinutes: 3,
            domains: [.init(id: "assess", scoredItems: 1), .init(id: "diagnose", scoredItems: 1)],
            ageGroups: [.init(id: "newborn", scoredItems: 1), .init(id: "infant", scoredItems: 1)]
        )
        let questions = [
            try question(id: "A-N", domain: "assess", age: "newborn"),
            try question(id: "D-N", domain: "diagnose", age: "newborn"),
            try question(id: "A-N-2", domain: "assess", age: "newborn")
        ]
        XCTAssertThrowsError(try MockExamBuilder.build(questions: questions, blueprint: blueprint)) {
            XCTAssertEqual($0 as? MockExamSelectionError, .ageDistributionInfeasible)
        }
    }

    func testCCRNSelectionUsesDomainMappingField() throws {
        let blueprint = ExamBlueprint(
            certification: .ccrnAdult, totalItems: 3, scoredItems: 2, pretestItems: 1,
            durationMinutes: 3,
            domains: [.init(id: "cardiovascular", scoredItems: 1), .init(id: "respiratory", scoredItems: 1)]
        )
        let questions = [
            try question(id: "CCRN-CV", domain: "cardiovascular", age: nil, mapping: "ccrnAdultDirectCare"),
            try question(id: "CCRN-RESP", domain: "respiratory", age: nil, mapping: "ccrnAdultDirectCare"),
            try question(id: "CCRN-OTHER", domain: "respiratory", age: nil, mapping: "ccrnAdultDirectCare")
        ]
        let result = try MockExamBuilder.build(questions: questions, blueprint: blueprint)
        XCTAssertTrue(result.scoredQuestionIDs.contains("CCRN-CV"))
        XCTAssertEqual(["CCRN-RESP", "CCRN-OTHER"].filter { result.scoredQuestionIDs.contains($0) }.count, 1)
        XCTAssertEqual(result.scoredQuestionIDs.count, 2)
    }

    func testCMCSelectionNormalizesPublisherSubjectLabels() throws {
        let blueprint = ExamBlueprint(
            certification: .cmc, totalItems: 3, scoredItems: 2, pretestItems: 1,
            durationMinutes: 3,
            domains: [.init(id: "cardiovascular-conditions", scoredItems: 1),
                      .init(id: "therapeutic-interventions", scoredItems: 1)]
        )
        let questions = [
            try question(id: "CMC-CV", domain: "I. Cardiovascular Conditions", age: nil, mapping: "cmc"),
            try question(id: "CMC-TX", domain: "III. Therapeutic Interventions", age: nil, mapping: "cmc"),
            try question(id: "CMC-OTHER", domain: "III. Therapeutic Interventions", age: nil, mapping: "cmc")
        ]
        let result = try MockExamBuilder.build(questions: questions, blueprint: blueprint)
        XCTAssertTrue(result.scoredQuestionIDs.contains("CMC-CV"))
        XCTAssertEqual(["CMC-TX", "CMC-OTHER"].filter { result.scoredQuestionIDs.contains($0) }.count, 1)
        XCTAssertEqual(result.scoredQuestionIDs.count, 2)
    }

    func testBarkleyUsesBankProportionalSubjectAllocation() throws {
        let subjects = [
            "cardiovascular", "dermatology", "endocrine-metabolic", "eyes-ears-nose-throat",
            "gastrointestinal-hepatobiliary", "general-primary-care", "hematology-immunology",
            "musculoskeletal-rheumatology", "neurology-psychiatry", "pediatrics-development",
            "preventive-health", "professional-role-evidence", "renal-genitourinary",
            "respiratory-infectious", "womens-health-pregnancy"
        ]
        // Deliberately uneven bank sizes make an equal-per-subject allocation fail.
        let questions = try subjects.enumerated().flatMap { index, subject in
            try (0..<(index + 4)).map { questionIndex in
                try question(
                    id: "BARKLEY-\\(index)-\\(questionIndex)",
                    domain: subject,
                    age: nil,
                    mapping: "barkleyPrep",
                    subjectID: subject
                )
            }
        }
        let result = try MockExamBuilder.buildBarkleyProportional(
            questions: questions, totalItems: 100, durationMinutes: 100
        )
        let selectedBySubject = Dictionary(grouping: result.orderedQuestions, by: { $0.subjectID ?? "" })
        let actualAllocations = subjects.map { selectedBySubject[$0]?.count ?? 0 }
        XCTAssertEqual(actualAllocations, [2, 3, 4, 4, 5, 5, 6, 7, 7, 8, 9, 9, 10, 10, 11])
        XCTAssertEqual(result.totalItems, 100)
        XCTAssertEqual(result.scoredQuestionIDs.count, 100)
        XCTAssertEqual(result.durationMinutes, 100)
    }

    func testANCCSelectionUsesCertificationSpecificContentDomain() throws {
        let blueprint = ExamBlueprint(
            certification: .fnpBC, totalItems: 3, scoredItems: 2, pretestItems: 1,
            durationMinutes: 3,
            domains: [.init(id: "assessment", scoredItems: 1), .init(id: "planning", scoredItems: 1)]
        )
        let questions = [
            try question(id: "ANCC-A", domain: "assessment", age: nil, mapping: "anccFnpBc"),
            try question(id: "ANCC-P", domain: "planning", age: nil, mapping: "anccFnpBc"),
            try question(id: "ANCC-X", domain: "planning", age: nil, mapping: "anccFnpBc")
        ]
        let result = try MockExamBuilder.build(questions: questions, blueprint: blueprint)
        XCTAssertEqual(result.scoredQuestionIDs.count, 2)
        let scored = questions.filter { result.scoredQuestionIDs.contains($0.id) }
        XCTAssertEqual(scored.filter { $0.examMappings["anccFnpBc"]?.contentDomain == "assessment" }.count, 1)
        XCTAssertEqual(scored.filter { $0.examMappings["anccFnpBc"]?.contentDomain == "planning" }.count, 1)
    }

    func testCMCBuilderDoesNotUseExplicitlyIneligibleQuestionsForPretest() throws {
        let blueprint = ExamBlueprint(
            certification: .cmc, totalItems: 2, scoredItems: 1, pretestItems: 1,
            durationMinutes: 2, domains: [.init(id: "cardiovascular-conditions", scoredItems: 1)]
        )
        let first = try question(id: "CMC-ELIGIBLE-1", domain: "cardiovascular-conditions", age: nil,
                                 mapping: "cmc", subjectID: "cardiovascular-conditions")
        let second = try question(id: "CMC-ELIGIBLE-2", domain: "cardiovascular-conditions", age: nil,
                                  mapping: "cmc", subjectID: "cardiovascular-conditions")
        let ineligibleJSON = """
        {
          "questionId":"CMC-INELIGIBLE","title":"Fixture","stem":"Fixture stem",
          "options":{"A":"One","B":"Two","C":"Three","D":"Four"},
          "correctOptionId":"A","rationale":"Because",
          "domain":"I. Cardiovascular Conditions",
          "examMappings":{"cmc":{"eligible":false,"contentDomain":"cardiovascular-conditions"}},
          "reviewStatus":"evidence_based_verified"
        }
        """
        let ineligible = try JSONDecoder().decode(PrepQuestion.self, from: Data(ineligibleJSON.utf8))
        let result = try MockExamBuilder.build(questions: [first, second, ineligible], blueprint: blueprint)
        XCTAssertEqual(result.totalItems, 2)
        XCTAssertFalse(result.orderedQuestions.contains { $0.id == "CMC-INELIGIBLE" })
    }

    private func question(
        id: String,
        domain: String,
        age: String?,
        mapping: String = "aanpcbFnpC",
        subjectID: String = "fixture"
    ) throws -> PrepQuestion {
        let ageJSON = age.map { #""ageGroups":["\#($0)"]"# } ?? #""ageGroups":[] "#
        let domainKey: String
        switch mapping {
        case "aanpcbFnpC": domainKey = "practiceDomain"
        case "ccrnAdultDirectCare": domainKey = "domain"
        default: domainKey = "contentDomain"
        }
        let reviewStatus: String
        switch mapping {
        case "ccrnAdultDirectCare": reviewStatus = "draft_needs_evidence_based_verification"
        case "cmc": reviewStatus = "evidence_based_verified"
        case "barkleyPrep": reviewStatus = "draft"
        default: reviewStatus = "clinically_reviewed"
        }
        let json = """
        {
          "questionId":"\(id)",
          "title":"Fixture",
          "stem":"Fixture stem",
          "options":{"A":"One","B":"Two","C":"Three","D":"Four"},
          "correctOptionId":"A",
          "rationale":"Because",
          "taxonomy":{"subjectId":"\(subjectID)","subtopic":"fixture","difficulty":"moderate",\(ageJSON)},
          "examMappings":{"\(mapping)":{"eligible":true,"\(domainKey)":"\(domain)"}},
          "reviewStatus":"\(reviewStatus)"
        }
        """
        return try JSONDecoder().decode(PrepQuestion.self, from: Data(json.utf8))
    }
}
