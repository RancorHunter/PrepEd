import SwiftUI

struct AccountView: View {
    @ObservedObject private var account = AccountService.shared
    @Environment(\.dismiss) private var dismiss
    @State private var username = ""
    @State private var password = ""
    @State private var creatingAccount = false
    @State private var recoveringAccount = false
    @State private var recoveryCodeInput = ""
    @State private var newPassword = ""
    @State private var deletePassword = ""
    @State private var issueRecoveryPassword = ""
    @State private var confirmingDelete = false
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
            } else if recoveringAccount {
                Section("Recover account") {
                    TextField("Username", text: $username)
                        #if os(iOS)
                        .textInputAutocapitalization(.never)
                        .autocorrectionDisabled()
                        #endif
                    SecureField("One-time recovery code", text: $recoveryCodeInput)
                    SecureField("New password", text: $newPassword)
                    Button("Reset password") {
                        Task {
                            do {
                                try await account.recoverAccount(
                                    username: username,
                                    recoveryCode: recoveryCodeInput,
                                    newPassword: newPassword
                                )
                                recoveringAccount = false
                                recoveryCodeInput = ""
                                newPassword = ""
                                password = ""
                                message = "Password reset. Sign in with your new password."
                            } catch {
                                message = error.localizedDescription
                            }
                        }
                    }
                    .disabled(account.isBusy || username.isEmpty || recoveryCodeInput.isEmpty || newPassword.isEmpty)
                    Button("Back to sign in") {
                        recoveringAccount = false
                        recoveryCodeInput = ""
                        newPassword = ""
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
                    .accessibilityLabel(creatingAccount ? "Create account" : "Sign in to PrepEd")
                    .disabled(account.isBusy || username.isEmpty || password.isEmpty)
                    if account.isBusy { ProgressView() }
                    Button(creatingAccount ? "Already have an account? Sign in" : "New to PrepEd? Create an account") {
                        creatingAccount.toggle()
                        message = nil
                    }
                    .font(.footnote)
                    if !creatingAccount {
                        Button("Forgot password? Use recovery code") {
                            recoveringAccount = true
                            message = nil
                        }
                        .font(.footnote)
                    }
                }
                Section {
                    Text("Your password is sent directly to PrepEd's Supabase authentication service over HTTPS. It is not stored by this app.")
                        .font(.footnote)
                        .foregroundStyle(.secondary)
                }
            }
            if let recoveryCode = account.recoveryCode {
                Section("Save your recovery code") {
                    Text("This code is shown only once. Store it in a password manager. Anyone with this code can reset your password.")
                        .font(.footnote)
                        .foregroundStyle(.secondary)
                    Text(recoveryCode)
                        .font(.system(.body, design: .monospaced))
                        .textSelection(.enabled)
                    Button("I've saved this code") {
                        account.clearRecoveryCode()
                    }
                }
            }
            if let message {
                Section("Message") { Text(message).foregroundStyle(.secondary) }
            }
        }
        .scrollContentBackground(.hidden)
        .background(PrepEdPalette.background)
        .listRowBackground(PrepEdPalette.surface)
        .tint(PrepEdPalette.ice)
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
                password = ""
                message = "Account created. Save your one-time recovery code below before leaving this screen."
            } else {
                try await account.signIn(username: username, password: password)
                password = ""
                message = "Signed in successfully."
            }
        } catch {
            message = error.localizedDescription
        }
    }
}
