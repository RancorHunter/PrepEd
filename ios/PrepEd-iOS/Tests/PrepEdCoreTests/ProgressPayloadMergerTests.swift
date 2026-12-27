import XCTest
@testable import PrepEdCore

final class ProgressPayloadMergerTests: XCTestCase {
    func testMergesAttemptsDeduplicatesAndPreservesOtherCertificationKeys() throws {
        let existing: [String: Any] = [
            "preped:fnp:v1:progress:aanpcb-fnp-c": [
                "attempts": [
                    ["questionId": "Q1", "attemptedAt": "2026-12-01T10:00:00Z", "selectedOptionId": "A", "correct": true]
                ],
                "otherField": "preserve"
            ],
            "preped:fnp:v1:progress:cmc": ["attempts": []]
        ]
        let incoming: [String: Any] = [
            "preped:fnp:v1:progress:aanpcb-fnp-c": [
                "attempts": [
                    ["questionId": "Q1", "attemptedAt": "2026-12-01T10:00:00Z", "selectedOptionId": "A", "correct": false],
                    ["questionId": "Q2", "attemptedAt": "2026-12-02T10:00:00Z", "selectedOptionId": "B", "correct": true]
                ]
            ]
        ]
        let mergedData = try ProgressPayloadMerger.merge(
            existing: JSONSerialization.data(withJSONObject: existing),
            incoming: JSONSerialization.data(withJSONObject: incoming)
        )
        let merged = try XCTUnwrap(JSONSerialization.jsonObject(with: mergedData) as? [String: Any])
        let fnp = try XCTUnwrap(merged["preped:fnp:v1:progress:aanpcb-fnp-c"] as? [String: Any])
        let attempts = try XCTUnwrap(fnp["attempts"] as? [[String: Any]])
        XCTAssertEqual(attempts.count, 2)
        XCTAssertEqual(attempts[0]["questionId"] as? String, "Q1")
        XCTAssertEqual(attempts[0]["correct"] as? Bool, false)
        XCTAssertEqual(attempts[1]["questionId"] as? String, "Q2")
        XCTAssertEqual(fnp["otherField"] as? String, "preserve")
        XCTAssertNotNil(merged["preped:fnp:v1:progress:cmc"])
    }

    func testIncomingSubsetPreservesExistingDistinctAttemptsAndWinsConflicts() throws {
        let existing: [String: Any] = [
            "preped:fnp:v1:progress:aanpcb-fnp-c": [
                "attempts": [
                    ["questionId": "Q1", "attemptedAt": "2026-12-01T10:00:00Z", "selectedOptionId": "A", "correct": true],
                    ["questionId": "Q2", "attemptedAt": "2026-12-02T10:00:00Z", "selectedOptionId": "B", "correct": true]
                ]
            ]
        ]
        let incoming: [String: Any] = [
            "preped:fnp:v1:progress:aanpcb-fnp-c": [
                "attempts": [
                    ["questionId": "Q2", "attemptedAt": "2026-12-02T10:00:00Z", "selectedOptionId": "B", "correct": false]
                ]
            ]
        ]
        let mergedData = try ProgressPayloadMerger.merge(
            existing: JSONSerialization.data(withJSONObject: existing),
            incoming: JSONSerialization.data(withJSONObject: incoming)
        )
        let merged = try XCTUnwrap(JSONSerialization.jsonObject(with: mergedData) as? [String: Any])
        let record = try XCTUnwrap(merged["preped:fnp:v1:progress:aanpcb-fnp-c"] as? [String: Any])
        let attempts = try XCTUnwrap(record["attempts"] as? [[String: Any]])
        XCTAssertEqual(attempts.count, 2)
        XCTAssertEqual(attempts.first { $0["questionId"] as? String == "Q1" }?["correct"] as? Bool, true)
        XCTAssertEqual(attempts.first { $0["questionId"] as? String == "Q2" }?["correct"] as? Bool, false)
    }

    func testIncomingNewCertificationKeyDoesNotReplaceExistingKeys() throws {
        let existing = ["existing": ["attempts": []]] as [String: Any]
        let incoming = ["new": ["attempts": []]] as [String: Any]
        let data = try ProgressPayloadMerger.merge(
            existing: JSONSerialization.data(withJSONObject: existing),
            incoming: JSONSerialization.data(withJSONObject: incoming)
        )
        let result = try XCTUnwrap(JSONSerialization.jsonObject(with: data) as? [String: Any])
        XCTAssertNotNil(result["existing"])
        XCTAssertNotNil(result["new"])
    }

    func testRejectsInvalidPayloadShapes() throws {
        let array = try JSONSerialization.data(withJSONObject: [1, 2, 3])
        let object = try JSONSerialization.data(withJSONObject: ["key": "value"])
        XCTAssertThrowsError(try ProgressPayloadMerger.merge(existing: array, incoming: object))
    }
}
