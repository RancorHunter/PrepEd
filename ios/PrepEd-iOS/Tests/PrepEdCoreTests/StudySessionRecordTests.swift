import XCTest
@testable import PrepEdCore

final class StudySessionRecordTests: XCTestCase {
    func testNativeSessionRecordRoundTrips() throws {
        let record = StudySessionRecord(
            id: "session-1",
            certificationID: Certification.fnpC.rawValue,
            mode: StudyMode.mockExam.rawValue,
            startedAt: "2026-12-27T10:00:00.000Z",
            completedAt: "2026-12-27T11:00:00.000Z",
            total: 135,
            answered: 130,
            correct: 110,
            incorrect: 15,
            unanswered: 5,
            scorePercent: 85,
            durationSeconds: 3600
        )
        let data = try JSONEncoder().encode(record)
        XCTAssertEqual(try JSONDecoder().decode(StudySessionRecord.self, from: data), record)
    }

    func testBrowserLegacyHistoryRecordRemainsReadable() throws {
        let data = Data(#"[{"completedAt":"2026-12-27T10:00:00.000Z","mode":"Quick 10","total":10}]"#.utf8)
        let records = try JSONDecoder().decode([StudySessionRecord].self, from: data)
        XCTAssertEqual(records.count, 1)
        XCTAssertEqual(records[0].mode, "Quick 10")
        XCTAssertEqual(records[0].total, 10)
        XCTAssertEqual(records[0].answered, 0)
        XCTAssertEqual(records[0].id, "2026-12-27T10:00:00.000Z|Quick 10|10")
    }
}
