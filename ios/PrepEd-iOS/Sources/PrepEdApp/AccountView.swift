import SwiftUI

struct AccountView: View {
    @ObservedObject private var account = AccountService.shared
    @Environment(\.dismiss) private var dismiss
    @State private var username = ""
    @State private var password = ""
    @State private var creatingAccount = false
    @State private var message: String?
    @AppStorage("preped.appearance") private var appearance = "system"

    var body: some View {
        Form {
            Section("Appearance") {
                Picker("Color scheme", selection: $appearance) {
                    Text("System").tag("system")
                    Text("Light").tag("light")
                    Text("Dark").tag("dark")
                }
                .accessibilityHint("Choose whether PrepEd follows the device appearance or uses light or dark mode.")
            }
            if let signedIn = account.account {
                Section("Account") {
                    LabeledContent("Username", value: signedIn.username)
                    LabeledContent("Status", value: "Signed in")
                    Button("Sign out", role: .destructive) {
                        account.signOut()
                    }
                }
            } else {
                Section(creatingAccount ? "Create a PrepEd account" : "Sign in") {
                    #if os(iOS)
                    TextField("Username", text: $username)
                        .textInputAutocapitalization(.never)
                        .autocorrectionDisabled()
                        .textContentType(.username)
                    #else
                    TextField("Username", text: $username)
                    #endif
                    SecureField("Password", text: $password)
                        #if os(iOS)
                        .textContentType(creatingAccount ? .newPassword : .password)
                        #endif
                    Button(creatingAccount ? "Create account" : "Sign in") {
                        Task { await submit() }
                    }
                    .disabled(account.isBusy || username.isEmpty || password.isEmpty)
                    if account.isBusy { ProgressView() }
                    Button(creatingAccount ? "Already have an account? Sign in" : "New to PrepEd? Create an account") {
                        creatingAccount.toggle()
                        message = nil
                    }
                    .font(.footnote)
                }
                Section {
                    Text("Your password is sent directly to PrepEd's Supabase authentication service over HTTPS. It is not stored by this app.")
                        .font(.footnote)
                        .foregroundStyle(.secondary)
                }
            }
            if let message {
                Section("Message") { Text(message).foregroundStyle(.secondary) }
            }
        }
        .navigationTitle("PrepEd Account")
        #if os(iOS)
        .navigationBarTitleDisplayMode(.inline)
        #endif
        .toolbar {
            ToolbarItem(placement: .confirmationAction) {
                Button("Done") { dismiss() }
            }
        }
    }

    @MainActor
    private func submit() async {
        message = nil
        do {
            if creatingAccount {
                try await account.register(username: username, password: password)
            } else {
                try await account.signIn(username: username, password: password)
            }
            password = ""
            message = "Signed in successfully."
        } catch {
            message = error.localizedDescription
        }
    }
}
