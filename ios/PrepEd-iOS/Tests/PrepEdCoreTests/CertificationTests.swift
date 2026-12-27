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

    func testOnlyCCRNRequiresHostGatedPreview() {
        XCTAssertEqual(Certification.ccrnAdult.contentStage, .internalPreview)
        XCTAssertEqual(Certification.barkley.contentStage, .standardSession)
    }


}
