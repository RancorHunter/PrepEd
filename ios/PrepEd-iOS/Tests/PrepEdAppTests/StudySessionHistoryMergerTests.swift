import XCTest
@testable import PrepEdApp
import PrepEdCore

final class StudySessionHistoryMergerTests: XCTestCase {
    private func record(id: String, correct: Int, completedAt: String = "2026-12-27T11:00:00.000Z") -> StudySessionRecord {
        StudySessionRecord(
            id: id,
            certificationID: Certification.fnpC.rawValue,
            mode: StudyMode.mockExam.rawValue,
            startedAt: "2026-12-27T10:00:00.000Z",
            completedAt: completedAt,
            total: 100,
            answered: 100,
            correct: correct,
            incorrect: 100 - correct,
            unanswered: 0,
            scorePercent: correct,
            durationSeconds: 3600
        )
    }

    func testMergePreservesDistinctNativeSessionsWithIdenticalTimestamps() {
        let merged = StudySessionHistoryMerger.merge(
            local: [
                record(id: "session-a", correct: 80),
                record(id: "session-b", correct: 79)
            ],
            remote: [record(id: "session-a", correct: 81)]
        )

        XCTAssertEqual(merged.count, 2)
        XCTAssertEqual(merged.first { $0.id == "session-a" }?.correct, 80)
        XCTAssertEqual(merged.first { $0.id == "session-b" }?.correct, 79)
    }

    func testMergeRetainsLegacyBrowserCompositeIdentity() throws {
        let data = Data(#"[{"completedAt":"2026-12-27T10:00:00.000Z","mode":"Quick 10","total":10}]"#.utf8)
        let legacy = try XCTUnwrap(JSONDecoder().decode([StudySessionRecord].self, from: data).first)

        let merged = StudySessionHistoryMerger.merge(local: [legacy], remote: [legacy])

        XCTAssertEqual(merged.count, 1)
        XCTAssertEqual(merged.first?.id, "2026-12-27T10:00:00.000Z|Quick 10|10")
    }

    func testMergeKeepsLocalVersionWhenSameSessionTimestampsAndCompletenessTie() {
        let older = record(id: "older", correct: 70, completedAt: "2026-12-26T11:00:00.000Z")
        let newer = record(id: "newer", correct: 90, completedAt: "2026-12-28T11:00:00.000Z")

        let merged = StudySessionHistoryMerger.merge(
            local: [older, record(id: "newer", correct: 88, completedAt: "2026-12-28T11:00:00.000Z")],
            remote: [newer]
        )

        XCTAssertEqual(merged.map(\.id), ["newer", "older"])
        XCTAssertEqual(merged.first?.correct, 88)
    }
}
