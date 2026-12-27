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
        XCTAssertNil(ExamBlueprint.forCertification(.barkley))
    }

    func testDomainQuotasSumToScoredExamItems() {
        for certification in [Certification.fnpC, .fnpBC, .ccrnAdult, .cmc] {
            let blueprint = try! XCTUnwrap(ExamBlueprint.forCertification(certification))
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
        XCTAssertTrue(result.scoredQuestionIDs.contains("ANCC-A"))
        XCTAssertTrue(result.scoredQuestionIDs.contains("ANCC-P"))
    }

    private func question(id: String, domain: String, age: String?, mapping: String = "aanpcbFnpC") throws -> PrepQuestion {
        let ageJSON = age.map { #""ageGroups":["\#($0)"]"# } ?? #""ageGroups":[] "#
        let domainKey = mapping == "aanpcbFnpC" ? "practiceDomain" : "contentDomain"
        let json = """
        {
          "questionId":"\(id)",
          "title":"Fixture",
          "stem":"Fixture stem",
          "options":{"A":"One","B":"Two","C":"Three","D":"Four"},
          "correctOptionId":"A",
          "rationale":"Because",
          "taxonomy":{"subjectId":"fixture","subtopic":"fixture","difficulty":"moderate",\(ageJSON)},
          "examMappings":{"\(mapping)":{"eligible":true,"\(domainKey)":"\(domain)"}},
          "reviewStatus":"clinically_reviewed"
        }
        """
        return try JSONDecoder().decode(PrepQuestion.self, from: Data(json.utf8))
    }
}
