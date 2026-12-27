import XCTest
@testable import PrepEdCore

final class ExamBlueprintTests: XCTestCase {
    func testPublishedExamStructuresAreRepresentedExactly() {
        let fnpC = ExamBlueprint.forCertification(.fnpC)
        XCTAssertEqual(fnpC?.totalItems, 150)
        XCTAssertEqual(fnpC?.scoredItems, 135)
        XCTAssertEqual(fnpC?.pretestItems, 15)
        XCTAssertEqual(fnpC?.durationMinutes, 180)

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
}
