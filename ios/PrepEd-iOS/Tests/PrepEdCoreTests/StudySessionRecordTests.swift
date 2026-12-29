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
            durationSeconds: 3600,
            durationMinutes: 60
        )
        let data = try JSONEncoder().encode(record)
        XCTAssertEqual(try JSONDecoder().decode(StudySessionRecord.self, from: data), record)
        let json = try XCTUnwrap(JSONSerialization.jsonObject(with: data) as? [String: Any])
        XCTAssertEqual(json["certificationId"] as? String, Certification.fnpC.rawValue)
        XCTAssertEqual(json["percent"] as? Int, 85)
        XCTAssertEqual(json["durationMinutes"] as? Int, 60)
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

    func testTimedSessionExpiryFlagIsPreservedInHistory() throws {
        let record = StudySessionRecord(
            id: "expired-session",
            certificationID: Certification.fnpC.rawValue,
            mode: StudyMode.timedQuiz.rawValue,
            startedAt: "2026-12-29T10:00:00.000Z",
            completedAt: "2026-12-29T10:20:00.000Z",
            total: 20,
            answered: 12,
            correct: 9,
            incorrect: 3,
            unanswered: 8,
            scorePercent: 45,
            durationSeconds: 1200,
            durationMinutes: 20,
            timeExpired: true
        )
        let data = try JSONEncoder().encode(record)
        let restored = try JSONDecoder().decode(StudySessionRecord.self, from: data)
        XCTAssertEqual(restored.timeExpired, true)
    }

    func testBrowserExamHistoryFieldsMapToNativeHistorySummary() throws {
        let data = Data(#"[{"certificationId":"aanpcb-fnp-c","mode":"Mock Exam","total":135,"correct":110,"incorrect":20,"percent":85,"isMockExam":true,"examTotalItems":150,"scoredItems":135,"simulatedPretestItems":15,"durationMinutes":180,"timeExpired":false,"startedAt":"2026-12-27T08:00:00.000Z","completedAt":"2026-12-27T11:00:00.000Z"}]"#.utf8)
        let record = try XCTUnwrap(JSONDecoder().decode([StudySessionRecord].self, from: data).first)
        XCTAssertEqual(record.certificationID, Certification.fnpC.rawValue)
        XCTAssertEqual(record.scorePercent, 85)
        XCTAssertEqual(record.answered, 130)
        XCTAssertEqual(record.unanswered, 5)
        XCTAssertEqual(record.durationSeconds, 10_800)
        XCTAssertEqual(record.examTotalItems, 150)
        XCTAssertEqual(record.scoredItems, 135)
        XCTAssertEqual(record.simulatedPretestItems, 15)
        XCTAssertEqual(record.isMockExam, true)
        XCTAssertEqual(record.timeExpired, false)
    }
}
