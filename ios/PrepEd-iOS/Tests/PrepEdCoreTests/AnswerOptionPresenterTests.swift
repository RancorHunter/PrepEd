import XCTest
@testable import PrepEdCore

final class AnswerOptionPresenterTests: XCTestCase {
    func testShuffledDisplayLabelsMapBackToOriginalOptionIDs() throws {
        let question = try fixture()
        let order = ["C", "A", "D", "B"]
        let presented = AnswerOptionPresenter.present(question: question, optionOrder: order)

        XCTAssertEqual(presented.map(\.label), ["A", "B", "C", "D"])
        XCTAssertEqual(presented.map(\.optionID), order)
        XCTAssertEqual(presented.map(\.text), ["Third", "First", "Fourth", "Second"])
        XCTAssertEqual(AnswerOptionPresenter.displayLabel(for: "B", optionOrder: order), "D")
    }

    func testEmptyOrderFallsBackToOriginalOptionOrder() throws {
        let question = try fixture()
        let presented = AnswerOptionPresenter.present(question: question, optionOrder: [])
        XCTAssertEqual(presented.map(\.optionID), ["A", "B", "C", "D"])
        XCTAssertEqual(presented.map(\.label), ["A", "B", "C", "D"])
    }

    private func fixture() throws -> PrepQuestion {
        let json = """
        {
          "questionId":"OPTIONS-1",
          "title":"Option order fixture",
          "stem":"Choose one.",
          "options":{"A":"First","B":"Second","C":"Third","D":"Fourth"},
          "correctOptionId":"B",
          "rationale":"Because"
        }
        """
        return try JSONDecoder().decode(PrepQuestion.self, from: Data(json.utf8))
    }
}
