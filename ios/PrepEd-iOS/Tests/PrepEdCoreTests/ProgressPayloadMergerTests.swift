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

    func testAttemptMergePreservesSameQuestionAndTimestampAcrossDistinctSessions() throws {
        let key = ProgressStorageKey.cloudProgress(certification: .fnpC)
        let existing: [String: Any] = [
            key: [
                "attempts": [
                    ["questionId": "Q1", "attemptedAt": "2026-12-01T10:00:00Z", "selectedOptionId": "A", "sessionID": "session-a", "correct": true]
                ]
            ]
        ]
        let incoming: [String: Any] = [
            key: [
                "attempts": [
                    ["questionId": "Q1", "attemptedAt": "2026-12-01T10:00:00Z", "selectedOptionId": "A", "sessionID": "session-a", "correct": false],
                    ["questionId": "Q1", "attemptedAt": "2026-12-01T10:00:00Z", "selectedOptionId": "A", "sessionID": "session-b", "correct": true]
                ]
            ]
        ]
        let data = try ProgressPayloadMerger.merge(
            existing: JSONSerialization.data(withJSONObject: existing),
            incoming: JSONSerialization.data(withJSONObject: incoming)
        )
        let result = try XCTUnwrap(JSONSerialization.jsonObject(with: data) as? [String: Any])
        let progress = try XCTUnwrap(result[key] as? [String: Any])
        let attempts = try XCTUnwrap(progress["attempts"] as? [[String: Any]])
        XCTAssertEqual(attempts.count, 2)
        XCTAssertEqual(attempts.first { $0["sessionID"] as? String == "session-a" }?["correct"] as? Bool, false)
        XCTAssertEqual(attempts.first { $0["sessionID"] as? String == "session-b" }?["correct"] as? Bool, true)
    }

    func testAttemptLookupPreservesRepeatedQuestionAcrossSessionIDs() {
        let payload: [String: Any] = [
            ProgressStorageKey.cloudProgress(certification: .fnpC): [
                "attempts": [
                    ["questionId": "Q1", "examId": Certification.fnpC.rawValue, "attemptedAt": "2026-12-01T10:00:00Z", "selectedOptionId": "A", "sessionID": "session-a"],
                    ["questionId": "Q1", "examId": Certification.fnpC.rawValue, "attemptedAt": "2026-12-01T10:00:00Z", "selectedOptionId": "A", "sessionID": "session-b"]
                ]
            ]
        ]
        XCTAssertEqual(ProgressPayloadMerger.attempts(for: .fnpC, in: payload).count, 2)
    }

    func testExamHistoryMergePreservesDistinctSessionsAndDeduplicatesMatchingBrowserRecords() throws {
        let key = ProgressStorageKey.cloudSessionHistory(certification: .fnpC)
        let existing: [String: Any] = [
            key: [
                ["completedAt": "2026-12-27T10:00:00.000Z", "mode": "Quick 10", "total": 10, "correct": 8],
                ["id": "session-a", "completedAt": "2026-12-27T11:00:00.000Z", "mode": "Mock Exam", "total": 150, "correct": 120],
                ["id": "session-b", "completedAt": "2026-12-27T11:00:00.000Z", "mode": "Mock Exam", "total": 150, "correct": 119]
            ]
        ]
        let incoming: [String: Any] = [
            key: [
                ["completedAt": "2026-12-27T10:00:00.000Z", "mode": "Quick 10", "total": 10, "correct": 8],
                ["id": "session-a", "completedAt": "2026-12-27T11:00:00.000Z", "mode": "Mock Exam", "total": 150, "correct": 121],
                ["completedAt": "2026-12-27T12:00:00.000Z", "mode": "Timed Quiz", "total": 20, "correct": 17]
            ]
        ]
        let data = try ProgressPayloadMerger.merge(
            existing: JSONSerialization.data(withJSONObject: existing),
            incoming: JSONSerialization.data(withJSONObject: incoming)
        )
        let result = try XCTUnwrap(JSONSerialization.jsonObject(with: data) as? [String: Any])
        let history = try XCTUnwrap(result[key] as? [[String: Any]])
        XCTAssertEqual(history.count, 4)
        XCTAssertEqual(history.first?["mode"] as? String, "Timed Quiz")
        XCTAssertEqual(history.first { $0["id"] as? String == "session-a" }?["correct"] as? Int, 121)
        XCTAssertEqual(history.first { $0["id"] as? String == "session-b" }?["correct"] as? Int, 119)
    }

    func testBookmarkMergeUsesLatestChangesAndPreservesUnchangedBookmarks() throws {
        let bookmarksKey = ProgressStorageKey.cloudBookmarks(certification: .fnpC)
        let changesKey = ProgressStorageKey.cloudBookmarkChanges(certification: .fnpC)
        let existing: [String: Any] = [
            bookmarksKey: ["A", "B"],
            changesKey: [
                "A": ["bookmarked": true, "updatedAt": 100],
                "B": ["bookmarked": true, "updatedAt": 100]
            ]
        ]
        let incoming: [String: Any] = [
            bookmarksKey: ["B", "C"],
            changesKey: [
                "B": ["bookmarked": false, "updatedAt": 200],
                "C": ["bookmarked": true, "updatedAt": 200]
            ]
        ]
        let data = try ProgressPayloadMerger.merge(
            existing: JSONSerialization.data(withJSONObject: existing),
            incoming: JSONSerialization.data(withJSONObject: incoming)
        )
        let result = try XCTUnwrap(JSONSerialization.jsonObject(with: data) as? [String: Any])
        XCTAssertEqual(Set(result[bookmarksKey] as? [String] ?? []), Set(["A", "C"]))
        let changes = try XCTUnwrap(result[changesKey] as? [String: Any])
        XCTAssertEqual((changes["B"] as? [String: Any])?["bookmarked"] as? Bool, false)
    }

    func testLegacyCloudAttemptsAreScopedByCertificationAndScopedRecordsWin() throws {
        let payload: [String: Any] = [
            ProgressStorageKey.legacyCloudProgress: [
                "attempts": [
                    ["questionId": "FNP-1", "examId": Certification.fnpC.rawValue, "attemptedAt": "2026-12-01T10:00:00Z", "selectedOptionId": "A", "correct": true],
                    ["questionId": "CMC-1", "examId": Certification.cmc.rawValue, "attemptedAt": "2026-12-01T11:00:00Z", "selectedOptionId": "B", "correct": true]
                ]
            ],
            ProgressStorageKey.cloudProgress(certification: .fnpC): [
                "attempts": [
                    ["questionId": "FNP-1", "examId": Certification.fnpC.rawValue, "attemptedAt": "2026-12-01T10:00:00Z", "selectedOptionId": "A", "correct": false]
                ]
            ]
        ]
        let fnp = ProgressPayloadMerger.attempts(for: .fnpC, in: payload)
        XCTAssertEqual(fnp.count, 1)
        XCTAssertEqual(fnp.first?["correct"] as? Bool, false)
        let cmc = ProgressPayloadMerger.attempts(for: .cmc, in: payload)
        XCTAssertEqual(cmc.count, 1)
        XCTAssertEqual(cmc.first?["questionId"] as? String, "CMC-1")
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
