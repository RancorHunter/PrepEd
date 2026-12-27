import SwiftUI
import PrepEdCore

private enum StudyMode: String, CaseIterable, Identifiable {
    case questionOfDay = "Question of the Day"
    case quick10 = "Quick 10"
    case timedQuiz = "Timed Quiz"
    case missedQuestions = "Missed Questions"
    case weakestSubject = "Weakest Subject"
    case buildYourOwn = "Build Your Own"
    case levelUp = "Level Up"
    case mockExam = "Mock Exam"
    case conceptQuiz = "Concept Quiz"

    var id: String { rawValue }

    var itemLimit: Int {
        switch self {
        case .questionOfDay: 1
        case .quick10: 10
        case .timedQuiz, .buildYourOwn, .conceptQuiz: 20
        case .missedQuestions, .weakestSubject, .levelUp: 10
        case .mockExam: 100
        }
    }

    var durationMinutes: Int? {
        switch self {
        case .timedQuiz: 20
        case .mockExam: 100
        default: nil
        }
    }

    var description: String {
        switch self {
        case .questionOfDay: "A focused daily question."
        case .quick10: "Ten questions for a short study session."
        case .timedQuiz: "A timed set with a running clock."
        case .missedQuestions: "Review questions previously answered incorrectly."
        case .weakestSubject: "Focus on your lowest-performing subject."
        case .buildYourOwn: "A configurable practice set."
        case .levelUp: "Build momentum with a short adaptive set."
        case .mockExam: "A longer exam-style practice session."
        case .conceptQuiz: "Reinforce a focused clinical concept."
        }
    }
}

struct StudySessionView: View {
    let certification: Certification

    @ObservedObject private var account = AccountService.shared
    @State private var selectedMode: StudyMode?
    @State private var questions: [PrepQuestion] = []
    @State private var currentIndex = 0
    @State private var selectedAnswer: String?
    @State private var submitted = false
    @State private var loading = false
    @State private var errorMessage: String?
    @State private var startedAt: Date?
    @State private var answers: [String: String] = [:]
    @State private var incorrectIDs: Set<String> = []
    @State private var completedIDs: Set<String> = []
    @State private var subjectPerformance: [String: SubjectPerformance] = [:]

    private var progressKey: String { "preped.progress.\(account.account?.id ?? "guest").\(certification.rawValue)" }
    private var currentQuestion: PrepQuestion? {
        questions.indices.contains(currentIndex) ? questions[currentIndex] : nil
    }

    var body: some View {
        Group {
            if let selectedMode {
                sessionView(mode: selectedMode)
            } else {
                modePicker
            }
        }
        .background(Color(red: 0.055, green: 0.075, blue: 0.095).ignoresSafeArea())
        .navigationTitle(certification.shortName)
        .navigationBarTitleDisplayMode(.inline)
        .toolbarColorScheme(.dark, for: .navigationBar)
        .task(id: account.account?.id) { await restoreProgress() }
        .task(id: startedAt) {
            guard let startedAt, let mode = selectedMode,
                  let minutes = mode.durationMinutes else { return }
            let deadline = startedAt.addingTimeInterval(TimeInterval(minutes * 60))
            let delay = max(0, deadline.timeIntervalSinceNow)
            do {
                try await Task.sleep(for: .seconds(delay))
            } catch {
                return
            }
            guard !Task.isCancelled, selectedMode == mode, currentIndex < questions.count else { return }
            // End the timed session automatically when its clock expires.
            currentIndex = questions.count
            saveProgress()
        }
        
    }

    private var modePicker: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 16) {
                Text("Choose a study mode")
                    .font(.title2.bold())
                    .foregroundStyle(.white)
                Text("Your activity is stored separately for \(certification.shortName) on this device.")
                    .font(.subheadline)
                    .foregroundStyle(.secondary)

                ForEach(StudyMode.allCases) { mode in
                    Button {
                        Task { await begin(mode) }
                    } label: {
                        HStack(spacing: 14) {
                            VStack(alignment: .leading, spacing: 5) {
                                Text(mode.rawValue).font(.headline)
                                Text(mode.description).font(.caption).foregroundStyle(.secondary)
                            }
                            Spacer()
                            Image(systemName: "chevron.right")
                        }
                        .foregroundStyle(.white)
                        .padding(16)
                        .background(Color.white.opacity(0.07), in: RoundedRectangle(cornerRadius: 15))
                    }
                    .buttonStyle(.plain)
                    .disabled(loading)
                }
                if loading { ProgressView("Loading PrepEd content…").tint(.cyan).foregroundStyle(.white) }
                if let errorMessage {
                    Text(errorMessage).font(.footnote).foregroundStyle(.red)
                }
            }
            .padding(20)
        }
    }

    private func sessionView(mode: StudyMode) -> some View {
        Group {
            if questions.isEmpty {
                VStack(spacing: 14) {
                    Text("No questions available for this session.")
                        .foregroundStyle(.white)
                    Button("Choose another mode") { resetSession() }
                }
            } else if currentIndex >= questions.count {
                completionView
            } else if let question = currentQuestion {
                questionView(question, mode: mode)
            }
        }
    }

    private func questionView(_ question: PrepQuestion, mode: StudyMode) -> some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 18) {
                HStack {
                    Text(mode.rawValue.uppercased())
                        .font(.caption.bold()).tracking(1.2).foregroundStyle(.cyan)
                    Spacer()
                    Text("\(currentIndex + 1) of \(questions.count)")
                        .font(.caption.monospacedDigit()).foregroundStyle(.secondary)
                }
                ProgressView(value: Double(currentIndex + 1), total: Double(questions.count))
                    .tint(.cyan)
                if let duration = mode.durationMinutes, let startedAt {
                    TimelineView(.periodic(from: .now, by: 1)) { context in
                        let elapsed = max(0, Int(context.date.timeIntervalSince(startedAt)))
                        let remaining = max(0, duration * 60 - elapsed)
                        Text(String(format: "Time remaining %02d:%02d", remaining / 60, remaining % 60))
                            .font(.headline.monospacedDigit())
                            .foregroundStyle(remaining < 60 ? .red : .cyan)
                    }
                }
                Text(question.title)
                    .font(.headline).foregroundStyle(.cyan)
                Text(question.stem)
                    .font(.title3.weight(.medium)).foregroundStyle(.white)
                    .fixedSize(horizontal: false, vertical: true)

                ForEach(question.options) { option in
                    Button {
                        guard !submitted else { return }
                        selectedAnswer = option.id
                    } label: {
                        HStack(alignment: .top, spacing: 12) {
                            Text(option.id)
                                .font(.headline)
                                .frame(width: 28, height: 28)
                                .background(optionFill(option.id, question: question), in: Circle())
                            Text(option.text)
                                .multilineTextAlignment(.leading)
                            Spacer(minLength: 0)
                            if selectedAnswer == option.id {
                                Image(systemName: "checkmark.circle.fill")
                            }
                        }
                        .font(.body)
                        .foregroundStyle(.white)
                        .padding(13)
                        .frame(maxWidth: .infinity, alignment: .leading)
                        .background(Color.white.opacity(selectedAnswer == option.id ? 0.14 : 0.06), in: RoundedRectangle(cornerRadius: 12))
                        .overlay(RoundedRectangle(cornerRadius: 12).stroke(selectedAnswer == option.id ? Color.cyan : Color.clear, lineWidth: 1))
                    }
                    .buttonStyle(.plain)
                    .disabled(submitted)
                }

                if submitted {
                    rationaleView(question)
                } else {
                    Button("Submit answer") { submit(question) }
                        .buttonStyle(.borderedProminent)
                        .tint(.cyan)
                        .disabled(selectedAnswer == nil)
                }

                if submitted {
                    Button(currentIndex + 1 == questions.count ? "Finish session" : "Next question") {
                        advance()
                    }
                    .buttonStyle(.borderedProminent)
                    .tint(.cyan)
                }
            }
            .padding(20)
        }
    }

    private func optionFill(_ optionID: String, question: PrepQuestion) -> Color {
        guard submitted else { return selectedAnswer == optionID ? .cyan : .gray.opacity(0.35) }
        if optionID == question.correctOptionID { return .green }
        if optionID == selectedAnswer { return .red }
        return .gray.opacity(0.35)
    }

    private func rationaleView(_ question: PrepQuestion) -> some View {
        VStack(alignment: .leading, spacing: 12) {
            Label(selectedAnswer == question.correctOptionID ? "Correct" : "Incorrect",
                  systemImage: selectedAnswer == question.correctOptionID ? "checkmark.circle.fill" : "xmark.circle.fill")
                .font(.headline)
                .foregroundStyle(selectedAnswer == question.correctOptionID ? .green : .red)
            Text(question.rationale.correctAnswer)
                .foregroundStyle(.white)
            ForEach(question.rationale.distractors, id: \.optionID) { item in
                VStack(alignment: .leading, spacing: 3) {
                    Text("Option \(item.optionID)").font(.caption.bold()).foregroundStyle(.cyan)
                    Text(item.explanation).font(.subheadline).foregroundStyle(.secondary)
                }
            }
            if !question.clinicalPearl.isEmpty {
                VStack(alignment: .leading, spacing: 4) {
                    Text("CLINICAL PEARL").font(.caption.bold()).tracking(1).foregroundStyle(.cyan)
                    Text(question.clinicalPearl).foregroundStyle(.white)
                }
            }
            if !question.references.isEmpty {
                VStack(alignment: .leading, spacing: 6) {
                    Text("REFERENCES").font(.caption.bold()).tracking(1).foregroundStyle(.cyan)
                    ForEach(Array(question.references.enumerated()), id: \.offset) { _, reference in
                        if let url = reference.url {
                            Link(reference.title, destination: url).font(.footnote)
                        } else {
                            Text(reference.title).font(.footnote).foregroundStyle(.secondary)
                        }
                    }
                }
            }
        }
        .padding(15)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(Color.white.opacity(0.06), in: RoundedRectangle(cornerRadius: 14))
    }

    private var completionView: some View {
        VStack(spacing: 14) {
            Image(systemName: "checkmark.seal.fill").font(.system(size: 46)).foregroundStyle(.green)
            Text("Session complete").font(.title.bold()).foregroundStyle(.white)
            Text("\(answers.count) answered · \(incorrectIDs.count) incorrect")
                .foregroundStyle(.secondary)
            Button("Return to study modes") { resetSession() }
                .buttonStyle(.borderedProminent).tint(.cyan)
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity)
        .padding(24)
    }

    @MainActor
    private func begin(_ mode: StudyMode) async {
        loading = true
        errorMessage = nil
        do {
            let allQuestions = try await ContentRepository().loadQuestions(for: certification)
            let available: [PrepQuestion]
            switch mode {
            case .missedQuestions:
                available = allQuestions.filter { incorrectIDs.contains($0.id) }
            case .questionOfDay:
                let day = Calendar.current.ordinality(of: .day, in: .year, for: Date()) ?? 1
                available = [allQuestions[(day - 1) % allQuestions.count]]
            case .weakestSubject:
                let weakestSubject = subjectPerformance
                    .filter { $0.value.attempts > 0 }
                    .min {
                        Double($0.value.attempts - $0.value.incorrect) / Double($0.value.attempts)
                        < Double($1.value.attempts - $1.value.incorrect) / Double($1.value.attempts)
                    }?.key
                let focused = weakestSubject.map { subject in
                    allQuestions.filter { ($0.subjectID ?? "uncategorized") == subject }
                } ?? []
                available = Array((focused.isEmpty ? allQuestions : focused).shuffled().prefix(mode.itemLimit))
            case .levelUp, .conceptQuiz, .buildYourOwn, .quick10, .timedQuiz, .mockExam:
                available = Array(allQuestions.shuffled().prefix(mode.itemLimit))
            }
            guard !available.isEmpty else {
                throw ContentRepositoryError.invalidResponse("No eligible questions for \(mode.rawValue)")
            }
            questions = available
            selectedMode = mode
            currentIndex = 0
            selectedAnswer = nil
            submitted = false
            answers = [:]
            startedAt = Date()
        } catch {
            errorMessage = error.localizedDescription
        }
        loading = false
    }

    private func submit(_ question: PrepQuestion) {
        guard let selectedAnswer else { return }
        submitted = true
        answers[question.id] = selectedAnswer
        completedIDs.insert(question.id)
        if selectedAnswer != question.correctOptionID {
            incorrectIDs.insert(question.id)
        } else {
            incorrectIDs.remove(question.id)
        }
        let subject = question.subjectID ?? "uncategorized"
        var performance = subjectPerformance[subject] ?? SubjectPerformance(attempts: 0, incorrect: 0)
        performance.attempts += 1
        if selectedAnswer != question.correctOptionID { performance.incorrect += 1 }
        subjectPerformance[subject] = performance
        saveProgress()
    }

    private func advance() {
        currentIndex += 1
        selectedAnswer = nil
        submitted = false
        saveProgress()
    }

    private func resetSession() {
        selectedMode = nil
        questions = []
        currentIndex = 0
        selectedAnswer = nil
        submitted = false
        startedAt = nil
    }

    @MainActor
    private func restoreProgress() async {
        // Never carry a previous account's in-memory progress into another account
        // (including signing out to the guest profile).
        incorrectIDs = []
        completedIDs = []
        subjectPerformance = [:]
        if let data = UserDefaults.standard.data(forKey: progressKey),
           let saved = try? JSONDecoder().decode(LocalProgress.self, from: data) {
            incorrectIDs = Set(saved.incorrectQuestionIDs)
            completedIDs = Set(saved.completedQuestionIDs)
            subjectPerformance = saved.subjectPerformance
        }

        guard account.account != nil else { return }
        do {
            guard let cloud = try await account.fetchCertificationProgress(certificationID: certification.rawValue) else { return }
            incorrectIDs.formUnion(cloud["incorrectQuestionIDs"] as? [String] ?? [])
            completedIDs.formUnion(cloud["completedQuestionIDs"] as? [String] ?? [])
            let cloudStats = cloud["subjectPerformance"] as? [String: [String: Int]] ?? [:]
            for (subject, values) in cloudStats {
                guard let attempts = values["attempts"], let incorrect = values["incorrect"] else { continue }
                let remote = SubjectPerformance(attempts: attempts, incorrect: incorrect)
                if let local = subjectPerformance[subject] {
                    if remote.attempts > local.attempts { subjectPerformance[subject] = remote }
                } else {
                    subjectPerformance[subject] = remote
                }
            }
            persistLocalProgress()
        } catch {
            errorMessage = "Cloud progress could not be refreshed; your on-device history is available. \\(error.localizedDescription)"
        }
    }

    private func persistLocalProgress() {
        let saved = LocalProgress(
            incorrectQuestionIDs: incorrectIDs.sorted(),
            completedQuestionIDs: completedIDs.sorted(),
            subjectPerformance: subjectPerformance
        )
        guard let data = try? JSONEncoder().encode(saved) else { return }
        UserDefaults.standard.set(data, forKey: progressKey)
    }

    private func saveProgress() {
        persistLocalProgress()
        guard account.account != nil else { return }
        let snapshot: [String: Any] = [
            "completedQuestionIDs": completedIDs.sorted(),
            "incorrectQuestionIDs": incorrectIDs.sorted(),
            "subjectPerformance": subjectPerformance.mapValues {
                ["attempts": $0.attempts, "incorrect": $0.incorrect]
            },
            "updatedAt": ISO8601DateFormatter().string(from: Date())
        ]
        Task {
            do {
                try await account.syncCertificationProgress(snapshot, certificationID: certification.rawValue)
            } catch {
                errorMessage = "Progress saved on this device; cloud sync pending: \(error.localizedDescription)"
            }
        }
    }
}

private struct LocalProgress: Codable {
    let incorrectQuestionIDs: [String]
    let completedQuestionIDs: [String]
    let subjectPerformance: [String: SubjectPerformance]

    private enum CodingKeys: String, CodingKey {
        case incorrectQuestionIDs, completedQuestionIDs, subjectPerformance
    }

    init(
        incorrectQuestionIDs: [String],
        completedQuestionIDs: [String],
        subjectPerformance: [String: SubjectPerformance]
    ) {
        self.incorrectQuestionIDs = incorrectQuestionIDs
        self.completedQuestionIDs = completedQuestionIDs
        self.subjectPerformance = subjectPerformance
    }

    init(from decoder: Decoder) throws {
        let container = try decoder.container(keyedBy: CodingKeys.self)
        incorrectQuestionIDs = try container.decodeIfPresent([String].self, forKey: .incorrectQuestionIDs) ?? []
        completedQuestionIDs = try container.decodeIfPresent([String].self, forKey: .completedQuestionIDs) ?? []
        subjectPerformance = try container.decodeIfPresent([String: SubjectPerformance].self, forKey: .subjectPerformance) ?? [:]
    }
}

private struct SubjectPerformance: Codable {
    var attempts: Int
    var incorrect: Int
}
