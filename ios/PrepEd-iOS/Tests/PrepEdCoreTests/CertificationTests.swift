import XCTest
@testable import PrepEdCore

final class CertificationTests: XCTestCase {
    func testAllPrepEdCertificationProductsAreRepresented() {
        XCTAssertEqual(
            Set(Certification.allCases.map(\.rawValue)),
            Set([
                "aanpcb-fnp-c",
                "ancc-fnp-bc",
                "ccrn-adult-direct-care",
                "barkley-prep",
                "cmc"
            ])
        )
    }

    func testFNPViewsRemainDistinctButShareTheirProductGroup() {
        XCTAssertNotEqual(Certification.fnpC.id, Certification.fnpBC.id)
        XCTAssertEqual(Certification.fnpC.productGroup, Certification.fnpBC.productGroup)
        XCTAssertEqual(Certification.allCases.count, 5)
    }

    func testCCRNAdministrationNoticeIsExplicitAndDated() {
        XCTAssertTrue(Certification.ccrnAdult.administrationStatusNotice?.contains("December 10, 2026") == true)
        XCTAssertTrue(Certification.ccrnAdult.administrationStatusNotice?.contains("not currently schedulable") == true)
        XCTAssertTrue(Certification.cmc.administrationStatusNotice?.contains("not currently schedulable") == true)
        XCTAssertNotNil(Certification.ccrnAdult.administrationStatusURL)
        XCTAssertTrue(Certification.cmc.administrationStatusNotice?.contains("Q2 2027") == true)
        XCTAssertNotNil(Certification.cmc.administrationStatusURL)
        XCTAssertNil(Certification.fnpC.administrationStatusNotice)
    }

    func testContentStagesMatchEachBankReviewState() {
        XCTAssertEqual(Certification.fnpC.contentStage, .standardSession)
        XCTAssertEqual(Certification.fnpBC.contentStage, .standardSession)
        XCTAssertEqual(Certification.cmc.contentStage, .standardSession)
        XCTAssertEqual(Certification.barkley.contentStage, .draftPractice)
        XCTAssertEqual(Certification.ccrnAdult.contentStage, .internalPreview)
    }


}
