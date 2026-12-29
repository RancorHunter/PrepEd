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
    }}