import SwiftUI
import PrepEdCore

private enum PrepEdPalette {
    static let background = Color(red: 0.055, green: 0.075, blue: 0.095)
    static let surface = Color(red: 0.105, green: 0.135, blue: 0.165)
    static let ice = Color(red: 0.42, green: 0.78, blue: 0.94)
    static let muted = Color(red: 0.66, green: 0.72, blue: 0.77)
}

struct ContentView: View {
    @ObservedObject private var account = AccountService.shared
    @State private var selectedCertification: Certification?
    @State private var showingAccount = false

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: 24) {
                    header
                    VStack(alignment: .leading, spacing: 12) {
                        Text("YOUR STUDY LIBRARY")
                            .font(.caption.weight(.bold))
                            .tracking(1.5)
                            .foregroundStyle(PrepEdPalette.ice)

                        ForEach(Certification.allCases) { certification in
                            CertificationCard(certification: certification) {
                                selectedCertification = certification
                            }
                        }
                    }
                }
                .padding(.horizontal, 20)
                .padding(.top, 22)
                .padding(.bottom, 36)
            }
            .background(PrepEdPalette.background.ignoresSafeArea())
            #if os(iOS)
            .toolbar(.hidden, for: .navigationBar)
            #endif
            .navigationDestination(item: $selectedCertification) { certification in
                CertificationOverview(certification: certification)
            }
            .sheet(isPresented: $showingAccount) {
                NavigationStack { AccountView() }
            }
        }
        .tint(PrepEdPalette.ice)
    }

    private var header: some View {
        VStack(alignment: .leading, spacing: 10) {
            HStack {
                Text("PrepEd")
                    .font(.system(size: 34, weight: .bold, design: .rounded))
                    .foregroundStyle(.white)
                Spacer()
                Button {
                    showingAccount = true
                } label: {
                    Image(systemName: account.account == nil ? "person.crop.circle" : "person.crop.circle.fill")
                        .font(.title2)
                        .foregroundStyle(PrepEdPalette.ice)
                }
                .accessibilityLabel("PrepEd account")
                Image(systemName: "graduationcap.fill")
                    .font(.title2)
                    .foregroundStyle(PrepEdPalette.ice)
                    .accessibilityHidden(true)
            }

            Text("Prepare with purpose.")
                .font(.title3.weight(.semibold))
                .foregroundStyle(.white)

            Text("Choose a certification to continue your study plan.")
                .font(.subheadline)
                .foregroundStyle(PrepEdPalette.muted)
        }
        .padding(.bottom, 4)
    }
}

private struct CertificationCard: View {
    let certification: Certification
    let action: () -> Void

    var body: some View {
        Button(action: action) {
            HStack(spacing: 14) {
                RoundedRectangle(cornerRadius: 13)
                    .fill(PrepEdPalette.ice.opacity(0.13))
                    .frame(width: 48, height: 48)
                    .overlay {
                        Image(systemName: iconName)
                            .font(.title3.weight(.semibold))
                            .foregroundStyle(PrepEdPalette.ice)
                    }
                    .accessibilityHidden(true)

                VStack(alignment: .leading, spacing: 5) {
                    Text(certification.shortName)
                        .font(.headline)
                        .foregroundStyle(.white)
                    Text(certification.name)
                        .font(.caption)
                        .foregroundStyle(PrepEdPalette.muted)
                        .multilineTextAlignment(.leading)
                    Text(stageLabel)
                        .font(.caption2)
                        .foregroundStyle(PrepEdPalette.muted)
                }

                Spacer(minLength: 4)

                Image(systemName: "chevron.right")
                    .font(.caption.weight(.bold))
                    .foregroundStyle(PrepEdPalette.ice)
                    .accessibilityHidden(true)
            }
            .padding(16)
            .background(PrepEdPalette.surface, in: RoundedRectangle(cornerRadius: 18))
            .overlay {
                RoundedRectangle(cornerRadius: 18)
                    .stroke(PrepEdPalette.ice.opacity(0.13), lineWidth: 1)
            }
            .contentShape(RoundedRectangle(cornerRadius: 18))
        }
        .buttonStyle(.plain)
        .accessibilityHint("Opens the \(certification.shortName) study area")
    }

    private var stageLabel: String {
        switch certification.contentStage {
        case .standardSession: "Standard-session source"
        case .draftPractice: "Draft practice content"
        case .internalPreview: "Internal preview"
        }
    }

    private var iconName: String {
        switch certification {
        case .fnpC, .fnpBC: "stethoscope"
        case .ccrnAdult, .cmc: "heart.text.square"
        case .barkley: "book.closed"
        }
    }
}

private struct CertificationOverview: View {
    let certification: Certification

    var body: some View {
        VStack(alignment: .leading, spacing: 18) {
            Text(certification.shortName)
                .font(.largeTitle.bold())
                .foregroundStyle(.white)
            Text(certification.name)
                .font(.headline)
                .foregroundStyle(PrepEdPalette.muted)

            Label(contentStageLabel, systemImage: contentStageIcon)
            .font(.subheadline)
            .foregroundStyle(PrepEdPalette.ice)

            Text("Practice with the certification's existing PrepEd content. Study history is isolated by certification and account; signed-in attempts sync through PrepEd, and bookmarks sync through PrepEd when signed in.")
                .font(.body)
                .foregroundStyle(PrepEdPalette.muted)

            if let notice = certification.administrationStatusNotice {
                VStack(alignment: .leading, spacing: 8) {
                    Label("Exam administration suspended", systemImage: "exclamationmark.triangle.fill")
                        .font(.headline)
                        .foregroundStyle(.orange)
                    Text(notice)
                        .font(.footnote)
                        .foregroundStyle(PrepEdPalette.muted)
                    if let url = certification.administrationStatusURL {
                        Link("AACN administration FAQ", destination: url)
                            .font(.footnote.weight(.semibold))
                    }
                }
                .padding(14)
                .background(Color.orange.opacity(0.08), in: RoundedRectangle(cornerRadius: 12))
            }

            NavigationLink {
                StudySessionView(certification: certification)
            } label: {
                Label("Start studying", systemImage: "play.fill")
                    .font(.headline)
                    .frame(maxWidth: .infinity)
                    .padding(.vertical, 14)
            }
            .buttonStyle(.borderedProminent)
            .tint(PrepEdPalette.ice)

            Spacer()
        }
        .padding(22)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(PrepEdPalette.background.ignoresSafeArea())
        #if os(iOS)
        .toolbarColorScheme(.dark, for: .navigationBar)
        #endif
    }

    private var contentStageLabel: String {
        switch certification.contentStage {
        case .standardSession: "Production content source identified"
        case .draftPractice: "Draft practice content — currently marked draft"
        case .internalPreview: "Internal preview content — not approved for learner release"
        }
    }

    private var contentStageIcon: String {
        switch certification.contentStage {
        case .standardSession: "checkmark.circle"
        case .draftPractice: "doc.text"
        case .internalPreview: "lock.shield"
        }
    }
}
