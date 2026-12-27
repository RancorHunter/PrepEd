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
        XCTAssertEqual(Certification.fnpC.sourceQuestionCount, Certification.fnpBC.sourceQuestionCount)
    }

    func testDraftProductsAreNotMarkedAsProductionSources() {
        XCTAssertEqual(Certification.ccrnAdult.contentStage, .internalPreview)
        XCTAssertEqual(Certification.barkley.contentStage, .internalPreview)
    }

    func testSourceBankInventoryCounts() {
        XCTAssertEqual(Certification.fnpC.sourceQuestionCount, 1_093)
        XCTAssertEqual(Certification.ccrnAdult.sourceQuestionCount, 600)
        XCTAssertEqual(Certification.barkley.sourceQuestionCount, 553)
        XCTAssertEqual(Certification.cmc.sourceQuestionCount, 1_030)
    }
}
