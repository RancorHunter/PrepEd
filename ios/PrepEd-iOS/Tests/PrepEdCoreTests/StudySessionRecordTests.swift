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
    func testHistoryMergePreservesDistinctSessionsAndPrefersRicherSameTimeRecord() {
        func record(
            id: String,
            completedAt: String = "2026-12-27T11:00:00.000Z",
            answered: Int,
            correct: Int
        ) -> StudySessionRecord {
            StudySessionRecord(
                id: id,
                certificationID: Certification.fnpC.rawValue,
                mode: StudyMode.mockExam.rawValue,
                startedAt: "2026-12-27T10:00:00.000Z",
                completedAt: completedAt,
                total: 10,
                answered: answered,
                correct: correct,
                incorrect: max(0, answered - correct),
                unanswered: 10 - answered,
                scorePercent: answered == 0 ? 0 : Int((Double(correct) / Double(answered) * 100).rounded()),
                durationSeconds: 3600,
                isMockExam: true,
                examTotalItems: 10,
                scoredItems: 10,
                durationMinutes: 60,
                timeExpired: false
            )
        }

        let local = [
            record(id: "session-a", answered: 10, correct: 8),
            record(id: "session-b", answered: 9, correct: 7),
            record(id: "session-c", answered: 2, correct: 1)
        ]
        let remote = [
            record(id: "session-a", answered: 0, correct: 0),
            record(id: "session-c", answered: 10, correct: 9)
        ]

        let merged = StudySessionRecord.merging(local: local, remote: remote)

        XCTAssertEqual(merged.count, 3)
        XCTAssertEqual(merged.first { $0.id == "session-a" }?.answered, 10)
        XCTAssertEqual(merged.first { $0.id == "session-a" }?.correct, 8)
        XCTAssertEqual(merged.first { $0.id == "session-c" }?.answered, 10)
        XCTAssertEqual(merged.first { $0.id == "session-c" }?.correct, 9)
    }

    func testHistoryMergePrefersLaterCompletionForTheSameSessionID() {
        let local = StudySessionRecord(
            id: "session-a",
            certificationID: Certification.fnpC.rawValue,
            mode: StudyMode.quick10.rawValue,
            startedAt: "2026-12-27T10:00:00.000Z",
            completedAt: "2026-12-27T10:05:00.000Z",
            total: 10,
            answered: 8,
            correct: 6,
            incorrect: 2,
            unanswered: 2,
            scorePercent: 75,
            durationSeconds: 300
        )
        let remote = StudySessionRecord(
            id: "session-a",
            certificationID: Certification.fnpC.rawValue,
            mode: StudyMode.quick10.rawValue,
            startedAt: "2026-12-27T10:00:00.000Z",
            completedAt: "2026-12-27T10:06:00.000Z",
            total: 10,
            answered: 10,
            correct: 8,
            incorrect: 2,
            unanswered: 0,
            scorePercent: 80,
            durationSeconds: 360
        )

        let merged = StudySessionRecord.merging(local: [local], remote: [remote])

        XCTAssertEqual(merged.count, 1)
        XCTAssertEqual(merged.first?.completedAt, remote.completedAt)
        XCTAssertEqual(merged.first?.correct, 8)
    }

}
