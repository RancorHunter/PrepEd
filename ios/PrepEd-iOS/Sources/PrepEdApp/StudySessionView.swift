import SwiftUI
import PrepEdCore

/// Idempotent attempt merging for app-session recovery. A question appears at
/// most once in a selected session; a repeated write for the same session/question
/// replaces the older copy, while separate sessions remain separate attempts.
/// Legacy browser records without a session ID keep their timestamp/answer identity.
enum StudyAttemptMerger {
    static func merge(local: [StudyAttempt], remote: [StudyAttempt]) -> [StudyAttempt] {
        var merged: [String: (attempt: StudyAttempt, priority: Int)] = [:]
        for (priority, attempt) in local.map({ (0, $0) }) + remote.map({ (1, $0) }) {
            let key: String
            if let sessionID = attempt.sessionID, !sessionID.isEmpty {
                key = "session|\\(sessionID)|\\(attempt.questionId)"
            } else {
                key = "legacy|\\(attempt.questionId)|\\(attempt.attemptedAt)|\\(attempt.selectedOptionId ?? "")"
            }
            if let existing = merged[key] {
                if attempt.attemptedAt > existing.attempt.attemptedAt
                    || (attempt.attemptedAt == existing.attempt.attemptedAt && priority > existing.priority) {
                    merged[key] = (attempt, priority)
                }
            } else {
                merged[key] = (attempt, priority)
            }
        }
        return merged.values.map(\\.attempt).sorted {
            if $0.attemptedAt == $1.attemptedAt {
                return ($0.sessionID ?? "") < ($1.sessionID ?? "")
            }
            return $0.attemptedAt < $1.attemptedAt
        }
    }
}

/// Merges local and cloud session history by stable session identity.
/// Legacy browser records retain their decoded composite ID, while native
/// records use UUIDs so same-time sessions are never collapsed.
enum StudySessionHistoryMerger {
    static func merge(
        local: [StudySessionRecord],
        remote: [StudySessionRecord]
    ) -> [StudySessionRecord] {
        StudySessionRecord.merging(local: local, remote: remote)
    }
}

struct StudySessionView: View {
    @Environment(\.scenePhase) private var scenePhase
    let certification: Certification

    @ObservedObject private var account = AccountService.shared
    @State private var selectedMode: StudyMode?
    @State private var questions: [PrepQuestion] = []
    @State private var optionOrderByQuestion: [String: [String]] = [:]
    @State private var bookmarkedQuestionIDs: Set<String> = []
    @State private var bookmarkChanges: [String: BookmarkChange] = [:]
    @State private var currentIndex = 0
    @State private var selectedAnswer: String?
    @State private var submitted = false
    @State private var mockReviewMode = false
    @State private var activeDurationMinutes: Int?
    @State private var scoredQuestionIDs: Set<String> = []
    @State private var mockAttemptsRecorded = false
    @State private var loading = false
    @State private var errorMessage: String?
    @State private var startedAt: Date?
    @State private var sessionID: String?
    @State private var sessionHistory: [StudySessionRecord] = []
    @State private var answers: [String: String] = [:]
    @State private var sessionIncorrectCount = 0
    @State private var incorrectIDs: Set<String> = []
    @State private var completedIDs: Set<String> = []
    @State private var subjectPerformance: [String: SubjectPerformance] = [:]
    @State private var attempts: [StudyAttempt] = []
    @State private var sourceQuestions: [PrepQuestion] = []
    @State private var selectedBuildSubject = "All subjects"
    @State private var selectedConcept = "All concepts"
    @State private var customQuestionCount = 20

    private var progressKey: String {
        ProgressStorageKey.localProgress(accountID: account.account?.id, certification: certification)
    }
    private var bookmarkKey: String {
        ProgressStorageKey.localBookmarks(accountID: account.account?.id, certification: certification)
    }
    private var cloudProgressKey: String {
        ProgressStorageKey.cloudProgress(certification: certification)
    }
    private var cloudBookmarksKey: String {
        ProgressStorageKey.cloudBookmarks(certification: certification)
    }
    private var cloudBookmarkChangesKey: String {
        ProgressStorageKey.cloudBookmarkChanges(certification: certification)
    }
    private var bookmarkChangesKey: String {
        ProgressStorageKey.localBookmarkChanges(accountID: account.account?.id, certification: certification)
    }
    private var activeSessionKey: String {
        ProgressStorageKey.localActiveSession(accountID: account.account?.id, certification: certification)
    }
    private var sessionHistoryKey: String {
        ProgressStorageKey.localSessionHistory(accountID: account.account?.id, certification: certification)
    }
    private var cloudSessionHistoryKey: String {
        ProgressStorageKey.cloudSessionHistory(certification: certification)
    }
    private var hasSimulatedPretest: Bool {
        selectedMode == .mockExam && scoredQuestionIDs.count < questions.count
    }
    private var mockExamScore: MockExamScore {
        MockExamScorer.score(
            questions: questions,
            scoredQuestionIDs: scoredQuestionIDs,
            responses: answers
        )
    }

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
        .background(PrepEdPalette.background.ignoresSafeArea())
        .navigationTitle(certification.shortName)
        #if os(iOS)
        .navigationBarTitleDisplayMode(.inline)
        
        #endif
        .task(id: account.account?.id) {
            if selectedMode != nil { resetSession() }
            await restoreProgress()
            await preloadQuestions()
            restoreActiveSession()
        }
        .onChange(of: scenePhase) { _, phase in
            if phase == .active {
                saveProgress()
                saveBookmarks()
                saveSessionHistory()
            }
            persistActiveSession()
        }
        .task(id: startedAt) {
            guard let startedAt, let mode = selectedMode,
                  let minutes = activeDurationMinutes ?? mode.durationMinutes else { return }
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
            if mode == .mockExam {
                recordMockExamAttempts()
            } else {
                recordUnansweredQuestions()
            }
            recordSessionCompletion(timeExpired: true)
            persistActiveSession()
        }
        
    }

    private var availableSubjects: [String] {
        Array(Set(sourceQuestions.compactMap(\.subjectID))).sorted()
    }

    private var availableConcepts: [String] {
        Array(Set(sourceQuestions.map { $0.subtopic ?? $0.title })).sorted()
    }

    private func subjectLabel(_ subject: String) -> String {
        subject.replacingOccurrences(of: "-", with: " ").capitalized
    }

    @MainActor
    private func preloadQuestions() async {
        guard sourceQuestions.isEmpty else { return }
        do {
            sourceQuestions = try await ContentRepository().loadQuestions(for: certification)
            bookmarkedQuestionIDs.formIntersection(Set(sourceQuestions.map(\.id)))
            persistBookmarks()
        } catch {
            // Session launch retries the source fetch and presents a user-visible error.
        }
    }

    private var modePicker: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 16) {
                Text("Choose a study mode")
                    .font(.title2.bold())
                    .foregroundStyle(PrepEdPalette.primary)
                Text("Progress and bookmarks are isolated by certification and account. Signed-in attempts and bookmarks sync through PrepEd; local copies remain available offline.")
                    .font(.subheadline)
                    .foregroundStyle(.secondary)
                if let notice = certification.administrationStatusNotice {
                    VStack(alignment: .leading, spacing: 5) {
                        Text(notice)
                            .font(.footnote).foregroundStyle(PrepEdPalette.warning)
                        if let url = certification.administrationStatusURL {
                            Link("AACN administration update", destination: url)
                                .font(.footnote)
                        }
                    }
                    .padding(12)
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .background(PrepEdPalette.warning.opacity(0.08), in: RoundedRectangle(cornerRadius: 10))
                }

                if !attempts.isEmpty || !bookmarkedQuestionIDs.isEmpty {
                    progressSummaryCard
                }

                VStack(alignment: .leading, spacing: 10) {
                    Text("CUSTOM SESSION SETTINGS").font(.caption.bold()).tracking(1).foregroundStyle(PrepEdPalette.ice)
                    Picker("Subject", selection: $selectedBuildSubject) {
                        Text("All subjects").tag("All subjects")
                        ForEach(availableSubjects, id: \.self) { subject in
                            Text(subjectLabel(subject)).tag(subject)
                        }
                    }
                    Picker("Concept", selection: $selectedConcept) {
                        Text("All concepts").tag("All concepts")
                        ForEach(availableConcepts, id: \.self) { concept in
                            Text(concept).tag(concept)
                        }
                    }
                    Stepper("Question count: \(customQuestionCount)", value: $customQuestionCount, in: 5...100, step: 5)
                        .foregroundStyle(PrepEdPalette.primary)
                }
                .padding(14)
                .background(PrepEdPalette.surface, in: RoundedRectangle(cornerRadius: 12))

                Button {
                    Task { await begin(.bookmarkedQuestions) }
                } label: {
                    HStack(spacing: 14) {
                        VStack(alignment: .leading, spacing: 5) {
                            Text("Review bookmarks").font(.headline)
                            Text("\(bookmarkedQuestionIDs.count) saved questions")
                                .font(.caption).foregroundStyle(.secondary)
                        }
                        Spacer()
                        Image(systemName: "chevron.right")
                    }
                    .foregroundStyle(PrepEdPalette.primary)
                    .padding(16)
                    .background(PrepEdPalette.surface, in: RoundedRectangle(cornerRadius: 15))
                }
                .buttonStyle(.plain)
                .accessibilityHint("Opens only questions bookmarked for this certification.")
                .disabled(loading || bookmarkedQuestionIDs.isEmpty)

                ForEach(StudyMode.learnerModes) { mode in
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
                        .foregroundStyle(PrepEdPalette.primary)
                        .padding(16)
                        .background(PrepEdPalette.surface, in: RoundedRectangle(cornerRadius: 15))
                    }
                    .buttonStyle(.plain)
                    .disabled(loading || (mode == .missedQuestions && incorrectIDs.isEmpty))
                }
                if loading { ProgressView("Loading PrepEd content…").tint(PrepEdPalette.ice).foregroundStyle(PrepEdPalette.primary) }
                if let errorMessage {
                    Text(errorMessage).font(.footnote).foregroundStyle(PrepEdPalette.urgent)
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
                        .foregroundStyle(PrepEdPalette.primary)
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
                        .font(.caption.bold()).tracking(1.2).foregroundStyle(PrepEdPalette.ice)
                    Spacer()
                    Button {
                        toggleBookmark(question)
                    } label: {
                        Label(
                            bookmarkedQuestionIDs.contains(question.id) ? "Saved" : "Save",
                            systemImage: bookmarkedQuestionIDs.contains(question.id) ? "bookmark.fill" : "bookmark"
                        )
                        .font(.caption.weight(.semibold))
                    }
                    .frame(minWidth: 44, minHeight: 44)
                    .accessibilityLabel(bookmarkedQuestionIDs.contains(question.id) ? "Remove bookmark" : "Bookmark question")
                    .accessibilityHint("Saves or removes this question from your bookmarked questions.")
                    Text("\(currentIndex + 1) of \(questions.count)")
                        .font(.caption.monospacedDigit()).foregroundStyle(.secondary)
                }
                ProgressView(value: Double(currentIndex + 1), total: Double(questions.count))
                    .tint(PrepEdPalette.ice)
                    .accessibilityLabel("Question progress")
                    .accessibilityValue("\(currentIndex + 1) of \(questions.count)")
                if let duration = activeDurationMinutes ?? mode.durationMinutes, let startedAt {
                    TimelineView(.periodic(from: .now, by: 1)) { context in
                        let elapsed = max(0, Int(context.date.timeIntervalSince(startedAt)))
                        let remaining = max(0, duration * 60 - elapsed)
                        Text(String(format: "Time remaining %02d:%02d", remaining / 60, remaining % 60))
                            .accessibilityLabel("Time remaining \(remaining / 60) minutes and \(remaining % 60) seconds")
                            .accessibilityAddTraits(.updatesFrequently)
                            .font(.headline.monospacedDigit())
                            .foregroundStyle(remaining < 60 ? PrepEdPalette.urgent : PrepEdPalette.ice)
                    }
                }
                Text(question.title)
                    .font(.headline).foregroundStyle(PrepEdPalette.ice)
                    .accessibilityAddTraits(.isHeader)
                Text(question.stem)
                    .font(.title3.weight(.medium)).foregroundStyle(PrepEdPalette.primary)
                    .fixedSize(horizontal: false, vertical: true)
                if let errorMessage {
                    Text(errorMessage).font(.footnote).foregroundStyle(PrepEdPalette.warning)
                }

                ForEach(displayedOptions(for: question)) { option in
                    Button {
                        guard !submitted else { return }
                        selectedAnswer = option.optionID
                        persistActiveSession()
                    } label: {
                        HStack(alignment: .top, spacing: 12) {
                            Text(option.label)
                                .font(.headline)
                                .frame(width: 28, height: 28)
                                .background(optionFill(option.optionID, question: question, mode: mode), in: Circle())
                            Text(option.text)
                                .multilineTextAlignment(.leading)
                            Spacer(minLength: 0)
                            if selectedAnswer == option.optionID {
                                Image(systemName: "checkmark.circle.fill")
                            }
                        }
                        .font(.body)
                        .foregroundStyle(PrepEdPalette.primary)
                        .padding(13)
                        .frame(maxWidth: .infinity, alignment: .leading)
                        .background(PrepEdPalette.surface.opacity(selectedAnswer == option.optionID ? 1 : 0.72), in: RoundedRectangle(cornerRadius: 12))
                        .overlay(RoundedRectangle(cornerRadius: 12).stroke(selectedAnswer == option.optionID ? PrepEdPalette.ice : Color.clear, lineWidth: 1))
                    }
                    .accessibilityLabel("Option \(option.label): \(option.text)")
                    .accessibilityHint(submitted ? "Answer selection is closed." : "Select this answer option.")
                    .accessibilityAddTraits(selectedAnswer == option.optionID ? .isSelected : [])
                    .buttonStyle(.plain)
                    .disabled(submitted)
                }
                if submitted && mode != .mockExam {
                    rationaleView(question)
                } else if submitted && mode == .mockExam {
                    Text("Answer recorded. Correct answers and rationales will be available after the exam.")
                        .font(.footnote).foregroundStyle(.secondary)
                } else {
                    Button("Submit answer") { submit(question) }
                        .accessibilityHint("Submits your selected answer and shows its explanation.")
                        .buttonStyle(.borderedProminent)
                        .tint(PrepEdPalette.ice)
                        .disabled(selectedAnswer == nil)
                }

                if submitted {
                    Button(currentIndex + 1 == questions.count ? "Finish session" : "Next question") {
                        advance()
                    }
                    .buttonStyle(.borderedProminent)
                    .tint(PrepEdPalette.ice)
                }
                if mode == .mockExam && currentIndex > 0 {
                    Button("Previous question") { previousMockQuestion() }
                        .buttonStyle(.bordered)
                        .tint(PrepEdPalette.ice)
                }
                if mode == .mockExam, answers[question.id] != nil {
                    Button("Clear response") {
                        answers[question.id] = nil
                        selectedAnswer = nil
                        submitted = false
                        persistActiveSession()
                    }
                    .buttonStyle(.bordered)
                    .tint(.secondary)
                }
                if mode == .mockExam && !submitted {
                    Button("Skip question") { advance() }
                        .accessibilityHint("Moves to the next mock-exam question without selecting an answer.")
                        .buttonStyle(.bordered)
                        .tint(PrepEdPalette.ice)
                    Text("You can leave an item unanswered and continue. Unanswered scored items receive no credit and are reported separately; simulated pretest items are excluded from scoring.")
                        .font(.caption).foregroundStyle(.secondary)
                }
            }
            .padding(20)
        }
    }

    private var progressSummaryCard: some View {
        let completedCount = completedIDs.count
        let correct = completedCount - incorrectIDs.count
        let accuracy = completedCount == 0
            ? 0
            : Int((Double(correct) / Double(completedCount) * 100).rounded())
        let weakest = subjectPerformance
            .filter { $0.value.attempts > 0 }
            .min { $0.value.accuracy < $1.value.accuracy }
        return VStack(alignment: .leading, spacing: 12) {
            Text("YOUR PROGRESS").font(.caption.bold()).tracking(1).foregroundStyle(PrepEdPalette.ice)
            HStack(spacing: 0) {
                progressMetric("Completed", value: "\(completedIDs.count)/\(sourceQuestions.count)")
                Spacer()
                progressMetric("Accuracy", value: "\(accuracy)%")
                Spacer()
                progressMetric("Missed", value: "\(incorrectIDs.count)")
                Spacer()
                progressMetric("Saved", value: "\(bookmarkedQuestionIDs.count)")
            }
            if let weakest {
                Text("Lowest subject accuracy: \(subjectLabel(weakest.key)) · \(Int((weakest.value.accuracy * 100).rounded()))%")
                    .font(.footnote).foregroundStyle(.secondary)
            }
            if !sessionHistory.isEmpty {
                DisclosureGroup("Study and exam history (\(sessionHistory.count))") {
                    VStack(alignment: .leading, spacing: 10) {
                        ForEach(sessionHistory) { record in
                            DisclosureGroup {
                                let sessionAttempts = attempts.filter { $0.sessionID == record.id }
                                if sessionAttempts.isEmpty {
                                    Text("Detailed question attempts are not available for this legacy history record.")
                                        .font(.caption).foregroundStyle(.secondary)
                                } else {
                                    ForEach(Array(sessionAttempts.enumerated()), id: \.offset) { _, attempt in
                                        HStack(alignment: .top) {
                                            VStack(alignment: .leading, spacing: 2) {
                                                Text(sourceQuestions.first(where: { $0.id == attempt.questionId })?.title ?? attempt.questionId)
                                                    .font(.caption.weight(.medium)).foregroundStyle(PrepEdPalette.primary)
                                                Text(attempt.questionId).font(.caption2).foregroundStyle(.secondary)
                                            }
                                            Spacer()
                                            Text(attempt.unanswered ? "Unanswered" : (attempt.correct ? "Correct" : "Incorrect"))
                                                .font(.caption).foregroundStyle(attempt.unanswered ? PrepEdPalette.muted : (attempt.correct ? PrepEdPalette.success : PrepEdPalette.warning))
                                        }
                                    }
                                }
                            } label: {
                                VStack(alignment: .leading, spacing: 3) {
                                    HStack {
                                        Text(record.mode).font(.subheadline.weight(.semibold)).foregroundStyle(PrepEdPalette.primary)
                                        Spacer()
                                        Text(String(record.completedAt.prefix(10))).font(.caption).foregroundStyle(.secondary)
                                    }
                                    if record.answered == 0 && record.correct == 0 && record.incorrect == 0 && record.unanswered == 0 {
                                        Text("\(record.total) questions · legacy summary · detailed scoring unavailable")
                                            .font(.caption).foregroundStyle(.secondary)
                                    } else {
                                        Text("\(record.correct)/\(record.total) correct · \(record.scorePercent)% · \(record.durationSeconds / 60) min")
                                            .font(.caption).foregroundStyle(.secondary)
                                        Text("\(record.answered) answered · \(record.incorrect) incorrect · \(record.unanswered) unanswered")
                                            .font(.caption2).foregroundStyle(.secondary)
                                    }
                                }
                            }
                            .padding(.vertical, 4)
                        }
                    }
                    .padding(.top, 8)
                }
                .tint(PrepEdPalette.ice)
            }
            HStack {
                if !incorrectIDs.isEmpty {
                    Button("Review missed") { Task { await begin(.missedQuestions) } }
                        .font(.footnote.weight(.semibold))
                }
                if !bookmarkedQuestionIDs.isEmpty {
                    Button("Study saved") { Task { await begin(.bookmarkedQuestions) } }
                        .font(.footnote.weight(.semibold))
                }
            }
        }
        .padding(14)
        .background(PrepEdPalette.surface, in: RoundedRectangle(cornerRadius: 12))
    }

    private func progressMetric(_ title: String, value: String) -> some View {
        VStack(alignment: .leading, spacing: 3) {
            Text(value).font(.headline.monospacedDigit()).foregroundStyle(PrepEdPalette.primary)
            Text(title).font(.caption2).foregroundStyle(.secondary)
        }
        .accessibilityElement(children: .combine)
        .accessibilityLabel("\(title): \(value)")
    }

    private func toggleBookmark(_ question: PrepQuestion) {
        if bookmarkedQuestionIDs.contains(question.id) {
            bookmarkedQuestionIDs.remove(question.id)
        } else {
            bookmarkedQuestionIDs.insert(question.id)
        }
        bookmarkChanges[question.id] = BookmarkChange(
            bookmarked: bookmarkedQuestionIDs.contains(question.id),
            updatedAt: Date().timeIntervalSince1970 * 1000
        )
        saveBookmarks()
    }

    private func persistBookmarks() {
        UserDefaults.standard.set(bookmarkedQuestionIDs.sorted(), forKey: bookmarkKey)
        if let data = try? JSONEncoder().encode(bookmarkChanges) {
            UserDefaults.standard.set(data, forKey: bookmarkChangesKey)
        }
    }

    private func saveBookmarks() {
        persistBookmarks()
        guard let expectedAccountID = account.account?.id else { return }
        let changes = bookmarkChanges.mapValues { change in
            ["bookmarked": change.bookmarked, "updatedAt": change.updatedAt] as [String: Any]
        }
        let snapshot: [String: Any] = [
            cloudBookmarksKey: bookmarkedQuestionIDs.sorted(),
            cloudBookmarkChangesKey: changes
        ]
        guard let data = try? JSONSerialization.data(withJSONObject: snapshot) else { return }
        Task {
            do {
                try await account.syncProgressState(data, expectedAccountID: expectedAccountID)
            } catch {
                guard account.account?.id == expectedAccountID else { return }
                errorMessage = "Bookmarks saved on this device; cloud sync pending: \(error.localizedDescription)"
            }
        }
    }

    private func displayedOptions(for question: PrepQuestion) -> [DisplayedAnswerOption] {
        let order = optionOrderByQuestion[question.id] ?? question.options.map(\.id)
        return AnswerOptionPresenter.present(question: question, optionOrder: order)
    }

    private func displayLabel(for optionID: String, question: PrepQuestion) -> String {
        let order = optionOrderByQuestion[question.id] ?? question.options.map(\.id)
        return AnswerOptionPresenter.displayLabel(for: optionID, optionOrder: order)
    }

    private func optionFill(_ optionID: String, question: PrepQuestion, mode: StudyMode) -> Color {
        if mode == .mockExam { return selectedAnswer == optionID ? PrepEdPalette.ice : .gray.opacity(0.35) }
        guard submitted else { return selectedAnswer == optionID ? PrepEdPalette.ice : .gray.opacity(0.35) }
        if optionID == question.correctOptionID { return PrepEdPalette.success }
        if optionID == selectedAnswer { return PrepEdPalette.warning }
        return .gray.opacity(0.35)
    }

    private func rationaleView(_ question: PrepQuestion) -> some View {
        VStack(alignment: .leading, spacing: 12) {
            Label(selectedAnswer == question.correctOptionID ? "Correct" : "Incorrect",
                  systemImage: selectedAnswer == question.correctOptionID ? "checkmark.circle.fill" : "xmark.circle.fill")
                .font(.headline)
                .foregroundStyle(selectedAnswer == question.correctOptionID ? PrepEdPalette.success : PrepEdPalette.warning)
            Text(question.rationale.correctAnswer)
                .foregroundStyle(PrepEdPalette.primary)
            ForEach(question.rationale.distractors, id: \.optionID) { item in
                VStack(alignment: .leading, spacing: 3) {
                    Text("Option \(displayLabel(for: item.optionID, question: question))").font(.caption.bold()).foregroundStyle(PrepEdPalette.ice)
                    Text(item.explanation).font(.subheadline).foregroundStyle(.secondary)
                }
            }
            if !question.clinicalPearl.isEmpty {
                VStack(alignment: .leading, spacing: 4) {
                    Text("CLINICAL PEARL").font(.caption.bold()).tracking(1).foregroundStyle(PrepEdPalette.ice)
                    Text(question.clinicalPearl).foregroundStyle(PrepEdPalette.primary)
                }
            }
            if !question.references.isEmpty {
                VStack(alignment: .leading, spacing: 6) {
                    Text("REFERENCES").font(.caption.bold()).tracking(1).foregroundStyle(PrepEdPalette.ice)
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
        .background(PrepEdPalette.surface, in: RoundedRectangle(cornerRadius: 14))
    }

    private var completionView: some View {
        Group {
            if selectedMode == .mockExam && mockReviewMode {
                ScrollView {
                    VStack(alignment: .leading, spacing: 16) {
                        Text("Mock exam review").font(.title.bold()).foregroundStyle(PrepEdPalette.primary)
                        if hasSimulatedPretest {
                            Text("Simulated practice items are not actual board pretest items.")
                                .font(.footnote).foregroundStyle(.secondary)
                        }
                        ForEach(Array(questions.enumerated()), id: \.element.id) { index, question in
                            VStack(alignment: .leading, spacing: 9) {
                                Text("Question \(index + 1): \(question.title)")
                                    .font(.headline).foregroundStyle(PrepEdPalette.ice)
                                Text(question.stem).foregroundStyle(PrepEdPalette.primary)
                                Text("\(scoredQuestionIDs.contains(question.id) ? "Scored item" : "Simulated pretest item")")
                                    .font(.caption.bold()).foregroundStyle(PrepEdPalette.ice)
                                Text("Your answer: \(answers[question.id].map { displayLabel(for: $0, question: question) } ?? "Unanswered")")
                                    .font(.subheadline).foregroundStyle(.secondary)
                                Text("Correct answer: \(displayLabel(for: question.correctOptionID, question: question))")
                                    .font(.subheadline.bold()).foregroundStyle(PrepEdPalette.success)
                                Text(question.rationale.correctAnswer).foregroundStyle(PrepEdPalette.primary)
                                ForEach(question.rationale.distractors, id: \.optionID) { item in
                                    Text("Option \(displayLabel(for: item.optionID, question: question)): \(item.explanation)")
                                        .font(.footnote).foregroundStyle(.secondary)
                                }
                                if !question.clinicalPearl.isEmpty {
                                    Text("Clinical pearl: \(question.clinicalPearl)")
                                        .font(.footnote).foregroundStyle(PrepEdPalette.primary)
                                }
                                ForEach(Array(question.references.enumerated()), id: \.offset) { _, reference in
                                    if let url = reference.url {
                                        Link(reference.title, destination: url).font(.footnote)
                                    } else {
                                        Text(reference.title).font(.footnote).foregroundStyle(.secondary)
                                    }
                                }
                            }
                            .padding(14)
                            .frame(maxWidth: .infinity, alignment: .leading)
                            .background(PrepEdPalette.surface, in: RoundedRectangle(cornerRadius: 12))
                        }
                        Button("Return to study modes") { resetSession() }
                            .buttonStyle(.borderedProminent).tint(PrepEdPalette.ice)
                    }
                    .padding(20)
                }
            } else {
                VStack(spacing: 14) {
                    Image(systemName: "checkmark.seal.fill").font(.system(size: 46)).foregroundStyle(PrepEdPalette.success).accessibilityHidden(true)
                    Text("Session complete").font(.title.bold()).foregroundStyle(PrepEdPalette.primary)
                    if selectedMode == .mockExam {
                        Text("\(mockExamScore.correct) correct · \(mockExamScore.incorrect) incorrect · \(mockExamScore.unanswered) unanswered · \(mockExamScore.percent)%")
                            .foregroundStyle(.secondary)
                        Text("\(answers.count) / \(questions.count) total items answered")
                            .font(.footnote).foregroundStyle(.secondary)
                        if hasSimulatedPretest {
                            Text("Simulated pretest items are excluded from the score.")
                                .font(.footnote).foregroundStyle(.secondary)
                        }
                    } else {
                        Text("\(answers.count) answered · \(sessionIncorrectCount) incorrect · \(max(0, questions.count - answers.count)) unanswered")
                            .foregroundStyle(.secondary)
                    }
                    if selectedMode == .mockExam {
                        Button("Review answers and rationales") {
                            mockReviewMode = true
                            persistActiveSession()
                        }
                            .buttonStyle(.borderedProminent).tint(PrepEdPalette.ice)
                    }
                    Button("Return to study modes") { resetSession() }
                        .buttonStyle(.bordered).tint(PrepEdPalette.ice)
                }
                .frame(maxWidth: .infinity, maxHeight: .infinity)
                .padding(24)
            }
        }
    }

    @MainActor
    private func begin(_ mode: StudyMode) async {
        loading = true
        errorMessage = nil
        do {
            let allQuestions = sourceQuestions.isEmpty
                ? try await ContentRepository().loadQuestions(for: certification)
                : sourceQuestions
            sourceQuestions = allQuestions
            bookmarkedQuestionIDs.formIntersection(Set(allQuestions.map(\.id)))
            persistBookmarks()
            guard !allQuestions.isEmpty else {
                throw ContentRepositoryError.invalidResponse("No questions are available for this certification")
            }
            mockReviewMode = false
            let progress = subjectPerformance.mapValues {
                StudySubjectPerformance(attempts: $0.attempts, incorrect: $0.incorrect)
            }
            let selection = try StudyModeSelector.select(
                mode: mode,
                questions: allQuestions,
                certification: certification,
                incorrectQuestionIDs: incorrectIDs,
                bookmarkedQuestionIDs: bookmarkedQuestionIDs,
                subjectPerformance: progress,
                selectedSubject: selectedBuildSubject == "All subjects" ? nil : selectedBuildSubject,
                selectedConcept: selectedConcept == "All concepts" ? nil : selectedConcept,
                customQuestionCount: customQuestionCount
            )
            let available = selection.questions
            scoredQuestionIDs = selection.scoredQuestionIDs
            activeDurationMinutes = selection.durationMinutes
            guard !available.isEmpty else {
                throw ContentRepositoryError.invalidResponse("No eligible questions for \(mode.rawValue)")
            }
            questions = available
            optionOrderByQuestion = Dictionary(uniqueKeysWithValues: available.map { ($0.id, $0.options.map(\.id).shuffled()) })
            selectedMode = mode
            currentIndex = 0
            selectedAnswer = nil
            submitted = false
            answers = [:]
            sessionIncorrectCount = 0
            mockAttemptsRecorded = false
            startedAt = Date()
            sessionID = UUID().uuidString
            persistActiveSession()
        } catch {
            errorMessage = error.localizedDescription
        }
        loading = false
    }

    private func submit(_ question: PrepQuestion) {
        guard let selectedAnswer else { return }
        submitted = true
        answers[question.id] = selectedAnswer
        if selectedMode == .mockExam {
            persistActiveSession()
            return
        }
        if selectedAnswer != question.correctOptionID { sessionIncorrectCount += 1 }
        recordStudyAttempt(question, selectedAnswer: selectedAnswer, unanswered: false)
        saveProgress()
        persistActiveSession()
    }

    private func recordStudyAttempt(
        _ question: PrepQuestion,
        selectedAnswer: String?,
        unanswered: Bool
    ) {
        let isCorrect = selectedAnswer == question.correctOptionID

        let mappingKey: String
        switch certification {
        case .fnpC: mappingKey = "aanpcbFnpC"
        case .fnpBC: mappingKey = "anccFnpBc"
        case .ccrnAdult: mappingKey = "ccrnAdultDirectCare"
        case .barkley: mappingKey = "barkleyPrep"
        case .cmc: mappingKey = "cmc"
        }
        let mappedDomain = question.examMappings[mappingKey]?.practiceDomain
            ?? question.examMappings[mappingKey]?.contentDomain
            ?? question.examMappings[mappingKey]?.domain
            ?? question.subjectID
        let attempt = StudyAttempt(
            questionId: question.id,
            certificationId: certification.rawValue,
            examId: certification.rawValue,
            selectedOptionId: selectedAnswer,
            unanswered: unanswered,
            correct: isCorrect,
            subjectId: question.subjectID,
            domain: mappedDomain,
            attemptedAt: StudyAttemptTimestamp.string(from: Date()),
            sessionID: sessionID,
            mode: selectedMode?.rawValue
        )
        attempts = StudyAttemptMerger.merge(local: attempts, remote: [attempt])

        rebuildProgressIndexes()
    }

    private func recordMockExamAttempts() {
        guard !mockAttemptsRecorded else { return }
        mockAttemptsRecorded = true
        for question in questions where scoredQuestionIDs.contains(question.id) {
            let answer = answers[question.id]
            recordStudyAttempt(question, selectedAnswer: answer, unanswered: answer == nil)
        }
        saveProgress()
        persistActiveSession()
    }

    private func recordUnansweredQuestions() {
        let unanswered = questions.filter { answers[$0.id] == nil }
        guard !unanswered.isEmpty else {
            saveProgress()
            return
        }
        for question in unanswered {
            recordStudyAttempt(question, selectedAnswer: nil, unanswered: true)
        }
        saveProgress()
        persistActiveSession()
    }

    private func previousMockQuestion() {
        guard selectedMode == .mockExam, currentIndex > 0 else { return }
        currentIndex -= 1
        selectedAnswer = answers[questions[currentIndex].id]
        submitted = false
        persistActiveSession()
    }

    private func advance() {
        currentIndex += 1
        if currentIndex < questions.count && selectedMode == .mockExam {
            selectedAnswer = answers[questions[currentIndex].id]
        } else {
            selectedAnswer = nil
        }
        submitted = false
        if currentIndex >= questions.count && selectedMode == .mockExam {
            recordMockExamAttempts()
        } else {
            saveProgress()
        }
        if currentIndex >= questions.count {
            recordSessionCompletion()
        }
        persistActiveSession()
    }

    private func recordSessionCompletion(timeExpired: Bool = false) {
        guard let sessionID, let startedAt, let mode = selectedMode,
              !sessionHistory.contains(where: { $0.id == sessionID }) else { return }
        let sessionAttempts = attempts.filter { $0.sessionID == sessionID }
        let answered = sessionAttempts.filter { !$0.unanswered }.count
        let correct = sessionAttempts.filter(\.correct).count
        let incorrect = sessionAttempts.filter { !$0.correct && !$0.unanswered }.count
        let unanswered = sessionAttempts.filter(\.unanswered).count
        let total = mode == .mockExam ? scoredQuestionIDs.count : questions.count
        let isMockExam: Bool = (mode == .mockExam)
        let score: Int
        if isMockExam {
            score = Int(mockExamScore.percent.rounded())
        } else if answered == 0 {
            score = 0
        } else {
            let accuracy = Double(correct) / Double(answered)
            score = Int((accuracy * 100).rounded())
        }
        let formatter = ISO8601DateFormatter()
        formatter.formatOptions = [.withInternetDateTime, .withFractionalSeconds]
        let completedAt = formatter.string(from: Date())
        let record = StudySessionRecord(
            id: sessionID,
            certificationID: certification.rawValue,
            mode: mode.rawValue,
            startedAt: formatter.string(from: startedAt),
            completedAt: completedAt,
            total: total,
            answered: answered,
            correct: correct,
            incorrect: incorrect,
            unanswered: unanswered,
            scorePercent: score,
            durationSeconds: max(0, Int(Date().timeIntervalSince(startedAt))),
            isMockExam: mode == .mockExam,
            examTotalItems: mode == .mockExam ? questions.count : nil,
            scoredItems: mode == .mockExam ? scoredQuestionIDs.count : nil,
            simulatedPretestItems: mode == .mockExam ? max(0, questions.count - scoredQuestionIDs.count) : nil,
            durationMinutes: activeDurationMinutes,
            timeExpired: activeDurationMinutes == nil ? nil : timeExpired
        )
        sessionHistory.insert(record, at: 0)
        saveSessionHistory()
    }

    private func saveSessionHistory() {
        guard let localData = try? JSONEncoder().encode(sessionHistory) else { return }
        UserDefaults.standard.set(localData, forKey: sessionHistoryKey)
        guard let expectedAccountID = account.account?.id,
              let records = try? JSONSerialization.jsonObject(with: localData) else { return }
        let payload = [cloudSessionHistoryKey: records]
        guard let data = try? JSONSerialization.data(withJSONObject: payload) else { return }
        Task {
            do {
                try await account.syncProgressState(data, expectedAccountID: expectedAccountID)
            } catch {
                guard account.account?.id == expectedAccountID else { return }
                errorMessage = "Study history saved on this device; cloud sync pending: \(error.localizedDescription)"
            }
        }
    }

    private func resetSession() {
        selectedMode = nil
        mockReviewMode = false
        activeDurationMinutes = nil
        scoredQuestionIDs = []
        mockAttemptsRecorded = false
        questions = []
        optionOrderByQuestion = [:]
        currentIndex = 0
        selectedAnswer = nil
        submitted = false
        startedAt = nil
        sessionID = nil
        StudySessionSnapshotStore().clear(forKey: activeSessionKey)
    }

    private func persistActiveSession() {
        guard let mode = selectedMode, let startedAt, !questions.isEmpty else { return }
        let snapshot = StudySessionSnapshot(
            accountID: account.account?.id,
            certificationID: certification.rawValue,
            mode: mode.rawValue,
            sessionID: sessionID ?? "",
            questionIDs: questions.map(\.id),
            optionOrderByQuestion: optionOrderByQuestion,
            currentIndex: currentIndex,
            selectedAnswer: selectedAnswer,
            submitted: submitted,
            mockReviewMode: mockReviewMode,
            activeDurationMinutes: activeDurationMinutes,
            scoredQuestionIDs: scoredQuestionIDs.sorted(),
            mockAttemptsRecorded: mockAttemptsRecorded,
            answers: answers,
            sessionIncorrectCount: sessionIncorrectCount,
            startedAt: startedAt,
            savedAt: Date()
        )
        StudySessionSnapshotStore().save(snapshot, forKey: activeSessionKey)
    }

    private func restoreActiveSession() {
        // A failed/offline content load is not evidence that a saved session is
        // invalid. Keep its snapshot until the authoritative question source is
        // available so a later foreground retry can restore it safely.
        guard !sourceQuestions.isEmpty else { return }
        guard let snapshot = StudySessionSnapshotStore().load(forKey: activeSessionKey),
              snapshot.isRestorable(
                certificationID: certification.rawValue,
                accountID: account.account?.id,
                availableQuestions: sourceQuestions
              ),
              let mode = StudyMode(rawValue: snapshot.mode) else {
            UserDefaults.standard.removeObject(forKey: activeSessionKey)
            return
        }
        let byID = Dictionary(uniqueKeysWithValues: sourceQuestions.map { ($0.id, $0) })
        let restored = snapshot.questionIDs.compactMap { byID[$0] }
        questions = restored
        selectedMode = mode
        sessionID = snapshot.sessionID
        optionOrderByQuestion = snapshot.optionOrderByQuestion
        currentIndex = snapshot.currentIndex
        selectedAnswer = snapshot.selectedAnswer
        submitted = snapshot.submitted
        mockReviewMode = snapshot.mockReviewMode
        activeDurationMinutes = snapshot.activeDurationMinutes
        scoredQuestionIDs = Set(snapshot.scoredQuestionIDs)
        mockAttemptsRecorded = snapshot.mockAttemptsRecorded
        answers = snapshot.answers
        sessionIncorrectCount = snapshot.sessionIncorrectCount
        startedAt = snapshot.startedAt
    }

    @MainActor
    private func restoreProgress() async {
        bookmarkedQuestionIDs = Set(UserDefaults.standard.stringArray(forKey: bookmarkKey) ?? [])
        if let data = UserDefaults.standard.data(forKey: bookmarkChangesKey),
           let saved = try? JSONDecoder().decode([String: BookmarkChange].self, from: data) {
            bookmarkChanges = saved
        } else {
            bookmarkChanges = [:]
        }
        if !sourceQuestions.isEmpty {
            bookmarkedQuestionIDs.formIntersection(Set(sourceQuestions.map(\.id)))
            persistBookmarks()
        }
        incorrectIDs = []
        completedIDs = []
        subjectPerformance = [:]
        attempts = []
        if let data = UserDefaults.standard.data(forKey: progressKey),
           let saved = try? JSONDecoder().decode(LocalProgress.self, from: data) {
            attempts = saved.attempts
        }
        if let data = UserDefaults.standard.data(forKey: sessionHistoryKey),
           let saved = try? JSONDecoder().decode([StudySessionRecord].self, from: data) {
            sessionHistory = saved.sorted { $0.completedAt > $1.completedAt }
        } else {
            sessionHistory = []
        }

        guard let expectedAccountID = account.account?.id else {
            rebuildProgressIndexes()
            return
        }
        do {
            let cloudState = try await account.fetchProgressState()
            guard account.account?.id == expectedAccountID else { return }
            let localChanges = bookmarkChanges.mapValues { change in
                ["bookmarked": change.bookmarked, "updatedAt": change.updatedAt] as [String: Any]
            }
            let localBookmarkPayload: [String: Any] = [
                cloudBookmarksKey: bookmarkedQuestionIDs.sorted(),
                cloudBookmarkChangesKey: localChanges
            ]
            let existingPayloadData = try JSONSerialization.data(withJSONObject: cloudState)
            let localBookmarkData = try JSONSerialization.data(withJSONObject: localBookmarkPayload)
            let mergedBookmarkData = try ProgressPayloadMerger.merge(
                existing: existingPayloadData, incoming: localBookmarkData
            )
            let mergedPayload = try JSONSerialization.jsonObject(with: mergedBookmarkData) as? [String: Any] ?? [:]
            bookmarkedQuestionIDs = Set(mergedPayload[cloudBookmarksKey] as? [String] ?? [])
            let rawBookmarkChanges = mergedPayload[cloudBookmarkChangesKey] as? [String: Any] ?? [:]
            bookmarkChanges = rawBookmarkChanges.reduce(into: [:]) { result, entry in
                guard let value = entry.value as? [String: Any],
                      let bookmarked = value["bookmarked"] as? Bool else { return }
                let updatedAt = (value["updatedAt"] as? NSNumber)?.doubleValue ?? 0
                result[entry.key] = BookmarkChange(bookmarked: bookmarked, updatedAt: updatedAt)
            }
            persistBookmarks()
            let cloudAttempts = ProgressPayloadMerger.attempts(for: certification, in: cloudState)
            if !cloudAttempts.isEmpty {
                let data = try JSONSerialization.data(withJSONObject: cloudAttempts)
                let remote = try JSONDecoder().decode([StudyAttempt].self, from: data)
                attempts = StudyAttemptMerger.merge(local: attempts, remote: remote)
            }
            let cloudHistory = cloudState[cloudSessionHistoryKey] as? [[String: Any]] ?? []
            if !cloudHistory.isEmpty,
               let historyData = try? JSONSerialization.data(withJSONObject: cloudHistory),
               let remoteHistory = try? JSONDecoder().decode([StudySessionRecord].self, from: historyData) {
                sessionHistory = StudySessionHistoryMerger.merge(
                    local: sessionHistory,
                    remote: remoteHistory
                )
            }
            rebuildProgressIndexes()
            persistLocalProgress()
            saveProgress()
            saveBookmarks()
            saveSessionHistory()
        } catch {
            guard account.account?.id == expectedAccountID else { return }
            rebuildProgressIndexes()
            errorMessage = "Cloud progress could not be refreshed; your on-device history is available. \(error.localizedDescription)"
        }
    }

    private func rebuildProgressIndexes() {
        let latestByQuestion = StudyProgressIndex.latestAnsweredAttempts(attempts)
        completedIDs = Set(latestByQuestion.keys)
        incorrectIDs = Set(latestByQuestion.values.filter { !$0.correct }.map(\.questionId))
        subjectPerformance = [:]
        for attempt in latestByQuestion.values {
            guard let subject = attempt.subjectId else { continue }
            var performance = subjectPerformance[subject] ?? SubjectPerformance(attempts: 0, incorrect: 0)
            performance.attempts += 1
            if !attempt.correct { performance.incorrect += 1 }
            subjectPerformance[subject] = performance
        }
    }

    private func persistLocalProgress() {
        let saved = LocalProgress(
            incorrectQuestionIDs: incorrectIDs.sorted(),
            completedQuestionIDs: completedIDs.sorted(),
            subjectPerformance: subjectPerformance,
            attempts: attempts
        )
        guard let data = try? JSONEncoder().encode(saved) else { return }
        UserDefaults.standard.set(data, forKey: progressKey)
    }

    private func saveProgress() {
        persistLocalProgress()
        guard let expectedAccountID = account.account?.id else { return }
        guard let encoded = try? JSONEncoder().encode(attempts),
              let attemptObjects = try? JSONSerialization.jsonObject(with: encoded) else { return }
        let snapshot: [String: Any] = [
            cloudProgressKey: ["attempts": attemptObjects]
        ]
        guard let snapshotData = try? JSONSerialization.data(withJSONObject: snapshot) else { return }
        Task {
            do {
                try await account.syncProgressState(snapshotData, expectedAccountID: expectedAccountID)
            } catch {
                guard account.account?.id == expectedAccountID else { return }
                errorMessage = "Progress saved on this device; cloud sync pending: \(error.localizedDescription)"
            }
        }
    }

}

private struct LocalProgress: Codable {
    let incorrectQuestionIDs: [String]
    let completedQuestionIDs: [String]
    let subjectPerformance: [String: SubjectPerformance]
    let attempts: [StudyAttempt]

    private enum CodingKeys: String, CodingKey {
        case incorrectQuestionIDs, completedQuestionIDs, subjectPerformance, attempts
    }

    init(
        incorrectQuestionIDs: [String],
        completedQuestionIDs: [String],
        subjectPerformance: [String: SubjectPerformance],
        attempts: [StudyAttempt]
    ) {
        self.incorrectQuestionIDs = incorrectQuestionIDs
        self.completedQuestionIDs = completedQuestionIDs
        self.subjectPerformance = subjectPerformance
        self.attempts = attempts
    }

    init(from decoder: Decoder) throws {
        let container = try decoder.container(keyedBy: CodingKeys.self)
        incorrectQuestionIDs = try container.decodeIfPresent([String].self, forKey: .incorrectQuestionIDs) ?? []
        completedQuestionIDs = try container.decodeIfPresent([String].self, forKey: .completedQuestionIDs) ?? []
        subjectPerformance = try container.decodeIfPresent([String: SubjectPerformance].self, forKey: .subjectPerformance) ?? [:]
        attempts = try container.decodeIfPresent([StudyAttempt].self, forKey: .attempts) ?? []
    }
}

/// Derives question-level progress from the attempt log. Repeated attempts
/// update the question's current result without inflating unique completion,
/// accuracy, or weakest-subject calculations. Unanswered items do not count as
/// completed and do not erase an earlier answered result.
enum StudyAttemptTimestamp {
    static func string(from date: Date) -> String {
        let formatter = ISO8601DateFormatter()
        formatter.formatOptions = [.withInternetDateTime, .withFractionalSeconds]
        return formatter.string(from: date)
    }
}

enum StudyProgressIndex {
    static func latestAnsweredAttempts(_ attempts: [StudyAttempt]) -> [String: StudyAttempt] {
        let fractionalFormatter = ISO8601DateFormatter()
        fractionalFormatter.formatOptions = [.withInternetDateTime, .withFractionalSeconds]
        let legacyFormatter = ISO8601DateFormatter()
        legacyFormatter.formatOptions = [.withInternetDateTime]

        let ordered = attempts.map { attempt in
            (
                attempt: attempt,
                date: fractionalFormatter.date(from: attempt.attemptedAt)
                    ?? legacyFormatter.date(from: attempt.attemptedAt)
            )
        }.sorted { lhs, rhs in
            if let leftDate = lhs.date, let rightDate = rhs.date, leftDate != rightDate {
                return leftDate < rightDate
            }
            if lhs.date == nil, rhs.date != nil { return true }
            if lhs.date != nil, rhs.date == nil { return false }
            if lhs.date == nil, rhs.date == nil, lhs.attempt.attemptedAt != rhs.attempt.attemptedAt {
                return lhs.attempt.attemptedAt < rhs.attempt.attemptedAt
            }
            if (lhs.attempt.sessionID ?? "") != (rhs.attempt.sessionID ?? "") {
                return (lhs.attempt.sessionID ?? "") < (rhs.attempt.sessionID ?? "")
            }
            if (lhs.attempt.selectedOptionId ?? "") != (rhs.attempt.selectedOptionId ?? "") {
                return (lhs.attempt.selectedOptionId ?? "") < (rhs.attempt.selectedOptionId ?? "")
            }
            return lhs.attempt.questionId < rhs.attempt.questionId
        }

        var latest: [String: StudyAttempt] = [:]
        for entry in ordered where !entry.attempt.unanswered {
            latest[entry.attempt.questionId] = entry.attempt
        }
        return latest
    }
}

struct StudyAttempt: Codable {
    let questionId: String
    let certificationId: String
    let examId: String
    let selectedOptionId: String?
    let unanswered: Bool
    let correct: Bool
    let subjectId: String?
    let domain: String?
    let attemptedAt: String
    let sessionID: String?
    let mode: String?
}

private struct BookmarkChange: Codable {
    let bookmarked: Bool
    let updatedAt: Double
}

struct SubjectPerformance: Codable {
    var attempts: Int
    var incorrect: Int

    var accuracy: Double {
        guard attempts > 0 else { return 0 }
        return Double(attempts - incorrect) / Double(attempts)
    }
}
