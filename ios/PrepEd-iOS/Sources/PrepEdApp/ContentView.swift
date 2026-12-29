import SwiftUI
import PrepEdCore
#if os(iOS)
import UIKit
#elseif os(macOS)
import AppKit
#endif

enum PrepEdPalette {
    #if os(iOS)
    // Graphite & Ice Blue: a consistent app identity with accessible light/dark
    // variants. Dynamic UIColor providers follow the selected SwiftUI scheme.
    static let background = Color(uiColor: UIColor { traits in
        traits.userInterfaceStyle == .dark
            ? UIColor(red: 0.063, green: 0.094, blue: 0.125, alpha: 1)
            : UIColor(red: 0.953, green: 0.969, blue: 0.980, alpha: 1)
    })
    static let surface = Color(uiColor: UIColor { traits in
        traits.userInterfaceStyle == .dark
            ? UIColor(red: 0.106, green: 0.157, blue: 0.200, alpha: 1)
            : UIColor.white
    })
    static let primary = Color(uiColor: UIColor { traits in
        traits.userInterfaceStyle == .dark
            ? UIColor(red: 0.929, green: 0.957, blue: 0.973, alpha: 1)
            : UIColor(red: 0.094, green: 0.169, blue: 0.220, alpha: 1)
    })
    static let muted = Color(uiColor: UIColor { traits in
        traits.userInterfaceStyle == .dark
            ? UIColor(red: 0.659, green: 0.729, blue: 0.776, alpha: 1)
            : UIColor(red: 0.370, green: 0.450, blue: 0.500, alpha: 1)
    })
    static let ice = Color(uiColor: UIColor { traits in
        traits.userInterfaceStyle == .dark
            ? UIColor(red: 0.486, green: 0.788, blue: 0.937, alpha: 1)
            : UIColor(red: 0.071, green: 0.400, blue: 0.545, alpha: 1)
    })
    static let success = Color(uiColor: UIColor { traits in
        traits.userInterfaceStyle == .dark
            ? UIColor(red: 0.475, green: 0.839, blue: 0.604, alpha: 1)
            : UIColor(red: 0.090, green: 0.420, blue: 0.227, alpha: 1)
    })
    static let warning = Color(uiColor: UIColor { traits in
        traits.userInterfaceStyle == .dark
            ? UIColor(red: 1.000, green: 0.769, blue: 0.420, alpha: 1)
            : UIColor(red: 0.541, green: 0.294, blue: 0.000, alpha: 1)
    })
    static let urgent = Color(uiColor: UIColor { traits in
        traits.userInterfaceStyle == .dark
            ? UIColor(red: 1.000, green: 0.482, blue: 0.447, alpha: 1)
            : UIColor(red: 0.706, green: 0.137, blue: 0.094, alpha: 1)
    })
    #elseif os(macOS)
    static let background = Color(nsColor: .windowBackgroundColor)
    static let surface = Color(nsColor: .controlBackgroundColor)
    static let primary = Color.primary
    static let muted = Color.secondary
    static let ice = Color.accentColor
    static let success = Color.green
    static let warning = Color.orange
    static let urgent = Color.red
    #endif
}

struct ContentView: View {
    @Environment(\.dynamicTypeSize) private var dynamicTypeSize
    @ObservedObject private var account = AccountService.shared
    @State private var selectedCertification: Certification?
    @State private var showingAccount = false
    @AppStorage("preped.appearance") private var appearance = "system"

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
        .preferredColorScheme(preferredColorScheme)
    }

    private var preferredColorScheme: ColorScheme? {
        switch appearance {
        case "light": .light
        case "dark": .dark
        default: nil
        }
    }

    private func toggleAppearance() {
        appearance = appearance == "dark" ? "light" : "dark"
    }

    private var brandTitle: some View {
        Text("PrepEd")
            .font(.system(.largeTitle, design: .rounded, weight: .bold))
            .foregroundStyle(PrepEdPalette.primary)
            .lineLimit(1)
            .fixedSize(horizontal: true, vertical: false)
            .accessibilityAddTraits(.isHeader)
    }

    private var headerActions: some View {
        HStack(spacing: 8) {
            Button {
                showingAccount = true
            } label: {
                Image(systemName: account.account == nil ? "person.crop.circle" : "person.crop.circle.fill")
                    .font(.system(size: 22))
                    .foregroundStyle(PrepEdPalette.ice)
            }
            .frame(minWidth: 44, minHeight: 44)
            .accessibilityLabel("PrepEd account")
            .accessibilityHint("Opens account settings, recovery, and appearance preferences.")

            Button(action: toggleAppearance) {
                Image(systemName: appearance == "dark" ? "sun.max" : "moon")
                    .font(.system(size: 20))
                    .foregroundStyle(PrepEdPalette.ice)
            }
            .frame(minWidth: 44, minHeight: 44)
            .accessibilityLabel(appearance == "dark" ? "Switch to light appearance" : "Switch to dark appearance")
            .accessibilityHint("Changes PrepEd appearance. You can select System in account settings.")

            Image(systemName: "graduationcap.fill")
                .font(.system(size: 22))
                .foregroundStyle(PrepEdPalette.ice)
                .frame(minWidth: 44, minHeight: 44)
                .accessibilityHidden(true)
        }
    }

    private var header: some View {
        VStack(alignment: .leading, spacing: 10) {
            if dynamicTypeSize.isAccessibilitySize {
                VStack(alignment: .leading, spacing: 8) {
                    brandTitle
                    HStack {
                        Spacer(minLength: 0)
                        headerActions
                    }
                }
            } else {
                ViewThatFits(in: .horizontal) {
                    HStack(spacing: 12) {
                        brandTitle
                        Spacer(minLength: 4)
                        headerActions
                    }

                    VStack(alignment: .leading, spacing: 8) {
                        brandTitle
                        HStack {
                            Spacer(minLength: 0)
                            headerActions
                        }
                    }
                }
            }

            Text("Prepare with purpose.")
                .font(.title3.weight(.semibold))
                .foregroundStyle(PrepEdPalette.primary)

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
                        .foregroundStyle(PrepEdPalette.primary)
                    Text(certification.name)
                        .font(.caption)
                        .foregroundStyle(PrepEdPalette.muted)
                        .multilineTextAlignment(.leading)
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
        ScrollView {
            VStack(alignment: .leading, spacing: 18) {
                Text(certification.shortName)
                    .font(.largeTitle.bold())
                    .foregroundStyle(PrepEdPalette.primary)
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
                            .foregroundStyle(PrepEdPalette.warning)
                        Text(notice)
                            .font(.footnote)
                            .foregroundStyle(PrepEdPalette.muted)
                        if let url = certification.administrationStatusURL {
                            Link("AACN administration FAQ", destination: url)
                                .font(.footnote.weight(.semibold))
                        }
                    }
                    .padding(14)
                    .background(PrepEdPalette.warning.opacity(0.08), in: RoundedRectangle(cornerRadius: 12))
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
            }
            .padding(22)
            .frame(maxWidth: .infinity, alignment: .leading)
        }
        .background(PrepEdPalette.background.ignoresSafeArea())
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