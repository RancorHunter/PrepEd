import Foundation

public struct DisplayedAnswerOption: Equatable, Sendable, Identifiable {
    public let optionID: String
    public let label: String
    public let text: String
    public var id: String { optionID }
}

public enum AnswerOptionPresenter {
    private static let labels = ["A", "B", "C", "D"]

    public static func present(
        question: PrepQuestion,
        optionOrder: [String]
    ) -> [DisplayedAnswerOption] {
        let order = optionOrder.isEmpty ? question.options.map(\.id) : optionOrder
        let textByID = Dictionary(
            question.options.map { ($0.id, $0.text) },
            uniquingKeysWith: { first, _ in first }
        )
        return order.enumerated().compactMap { index, optionID in
            guard let text = textByID[optionID], index < labels.count else { return nil }
            return DisplayedAnswerOption(
                optionID: optionID,
                label: labels[index],
                text: text
            )
        }
    }

    public static func displayLabel(for optionID: String, optionOrder: [String]) -> String {
        guard let index = optionOrder.firstIndex(of: optionID), index < labels.count else {
            return optionID
        }
        return labels[index]
    }
}
