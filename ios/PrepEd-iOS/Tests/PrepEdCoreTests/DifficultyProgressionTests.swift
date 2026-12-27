import XCTest
@testable import PrepEdCore

final class DifficultyProgressionTests: XCTestCase {
    func testUsesActualAvailableLevelsWhenPreferredLevelIsMissing() {
        XCTAssertEqual(
            DifficultyProgression.availableDifficulty(accuracy: 0.40, availableLevels: ["moderate", "hard"]),
            "moderate"
        )
        XCTAssertEqual(
            DifficultyProgression.availableDifficulty(accuracy: 0.95, availableLevels: ["easy", "moderate"]),
            "moderate"
        )
    }

    func testSelectsPreferredLevelWhenItExists() {
        XCTAssertEqual(
            DifficultyProgression.availableDifficulty(accuracy: 0.70, availableLevels: ["easy", "moderate", "hard"]),
            "moderate"
        )
        XCTAssertEqual(
            DifficultyProgression.availableDifficulty(accuracy: 0.90, availableLevels: ["moderate", "hard"]),
            "hard"
        )
    }

    func testReturnsNilWhenBankHasNoRecognizedDifficultyValues() {
        XCTAssertNil(DifficultyProgression.availableDifficulty(accuracy: 0.5, availableLevels: ["advanced"]))
    }
}
