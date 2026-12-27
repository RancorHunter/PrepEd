import Foundation

public enum DifficultyProgression {
    private static let order = ["easy", "moderate", "hard"]

    public static func preferredDifficulty(accuracy: Double) -> String {
        if accuracy >= 0.85 { return "hard" }
        if accuracy >= 0.65 { return "moderate" }
        return "easy"
    }

    /// Chooses the nearest level that actually exists in this certification's eligible bank.
    /// This prevents sparse taxonomies (for example, CCRN's moderate/hard-only bank)
    /// from silently falling back to an unfiltered random set.
    public static func availableDifficulty(
        accuracy: Double,
        availableLevels: Set<String>
    ) -> String? {
        let normalized = Set(availableLevels.map { $0.trimmingCharacters(in: .whitespacesAndNewlines).lowercased() })
        let preferred = preferredDifficulty(accuracy: accuracy)
        guard let targetIndex = order.firstIndex(of: preferred) else { return nil }
        return order
            .filter { normalized.contains($0) }
            .min {
                abs((order.firstIndex(of: $0) ?? targetIndex) - targetIndex)
                    < abs((order.firstIndex(of: $1) ?? targetIndex) - targetIndex)
            }
    }
}
