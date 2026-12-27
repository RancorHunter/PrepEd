/// Mirrors the browser and registration edge function's password policy:
/// JavaScript string length counts UTF-16 code units; the upper limit is UTF-8 bytes.
public enum AccountPasswordPolicy {
    public static let minimumUTF16Length = 10
    public static let maximumUTF8Length = 72

    public static func isValid(_ password: String) -> Bool {
        password.utf16.count >= minimumUTF16Length &&
            password.utf8.count <= maximumUTF8Length
    }
}
