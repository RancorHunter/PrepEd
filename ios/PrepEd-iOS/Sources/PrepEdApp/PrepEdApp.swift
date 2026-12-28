import SwiftUI

// SwiftPM's XCTest runner supplies its own @main entry point. Keep the
// application entry point out of the test build to avoid duplicate _main symbols.
#if !PREPED_TESTING
@main
struct PrepEdApp: App {
    @AppStorage("preped.appearance") private var appearance = "system"

    var body: some Scene {
        WindowGroup {
            ContentView()
                .preferredColorScheme(selectedColorScheme)
        }
    }

    private var selectedColorScheme: ColorScheme? {
        switch appearance {
        case "light": .light
        case "dark": .dark
        default: nil
        }
    }
}
#endif
