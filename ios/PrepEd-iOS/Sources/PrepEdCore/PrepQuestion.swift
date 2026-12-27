import Foundation

public struct PrepQuestion: Decodable, Identifiable, Sendable {
    public let id: String
    public let number: Int?
    public let title: String
    public let stem: String
    public let options: [AnswerOption]
    public let correctOptionID: String
    public let rationale: QuestionRationale
    public let clinicalPearl: String
    public let references: [QuestionReference]
    public let subjectID: String?
    public let subtopic: String?
    public let difficulty: String?
    public let ageGroups: [String]
    public let reviewStatus: String?
    public let examMappings: [String: QuestionMapping]

    public var correctOption: AnswerOption? {
        options.first { $0.id == correctOptionID }
    }

    public func isEligible(for certification: Certification, preview: Bool = false) -> Bool {
        switch certification {
        case .fnpC:
            return examMappings["aanpcbFnpC"]?.eligible == true &&
                ["clinically_reviewed", "approved_for_release"].contains(reviewStatus ?? "")
        case .fnpBC:
            return examMappings["anccFnpBc"]?.eligible == true &&
                ["clinically_reviewed", "approved_for_release"].contains(reviewStatus ?? "")
        case .ccrnAdult:
            let allowed = preview
                ? ["draft_needs_evidence_based_verification", "evidence_based_verified", "release_approved"]
                : ["evidence_based_verified", "release_approved"]
            return examMappings["ccrnAdultDirectCare"]?.eligible == true &&
                allowed.contains(reviewStatus ?? "")
        case .barkley:
            // Keep Barkley eligibility tied to its own mapping and existing draft status.
            return examMappings["barkleyPrep"]?.eligible == true && reviewStatus == "draft"
        case .cmc:
            return ["evidence_based_verified", "release_approved"].contains(reviewStatus ?? "") &&
                (examMappings["cmc"]?.eligible ?? true)
        }
    }

    private enum CodingKeys: String, CodingKey {
        case id, questionId, number, title, topic, stem, options
        case correctOptionId, correctAnswer, rationale, distractorRationales
        case clinicalPearl, references, taxonomy, subjectId, subtopic, difficulty
        case domain, subcategory, reviewStatus, clinicalReviewStatus, examMappings
    }

    public init(from decoder: Decoder) throws {
        let container = try decoder.container(keyedBy: CodingKeys.self)

        guard let questionID = try container.decodeIfPresent(String.self, forKey: .questionId)
                ?? container.decodeIfPresent(String.self, forKey: .id) else {
            throw DecodingError.keyNotFound(
                CodingKeys.questionId,
                .init(codingPath: decoder.codingPath, debugDescription: "Question is missing questionId/id.")
            )
        }
        guard let questionStem = try container.decodeIfPresent(String.self, forKey: .stem),
              !questionStem.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty else {
            throw DecodingError.keyNotFound(
                CodingKeys.stem,
                .init(codingPath: decoder.codingPath, debugDescription: "Question is missing its stem.")
            )
        }

        id = questionID
        number = try container.decodeIfPresent(Int.self, forKey: .number)
        title = try container.decodeIfPresent(String.self, forKey: .title)
            ?? container.decodeIfPresent(String.self, forKey: .topic)
            ?? questionID
        stem = questionStem
        options = try Self.decodeOptions(from: container, decoder: decoder)

        guard let answer = try container.decodeIfPresent(String.self, forKey: .correctOptionId)
                ?? container.decodeIfPresent(String.self, forKey: .correctAnswer) else {
            throw DecodingError.keyNotFound(
                CodingKeys.correctOptionId,
                .init(codingPath: decoder.codingPath, debugDescription: "Question is missing its answer key.")
            )
        }
        correctOptionID = answer.trimmingCharacters(in: .whitespacesAndNewlines).uppercased()

        let decodedRationale = try Self.decodeRationale(from: container, decoder: decoder)
        let distractorText = try container.decodeIfPresent(String.self, forKey: .distractorRationales)
        let normalizedCorrectOptionID = answer.trimmingCharacters(in: .whitespacesAndNewlines).uppercased()
        let decodedDistractors = decodedRationale.distractors.isEmpty
            ? Self.parseDistractors(distractorText ?? "")
            : decodedRationale.distractors
        rationale = QuestionRationale(
            correctAnswer: decodedRationale.correctAnswer,
            distractors: decodedDistractors.filter { $0.optionID != normalizedCorrectOptionID }
        )
        clinicalPearl = try container.decodeIfPresent(String.self, forKey: .clinicalPearl) ?? ""
        references = try Self.decodeReferences(from: container, decoder: decoder)

        let taxonomy = try? container.decode(QuestionTaxonomy.self, forKey: .taxonomy)
        let decodedSubjectID = try container.decodeIfPresent(String.self, forKey: .subjectId)
        let decodedDomain = try container.decodeIfPresent(String.self, forKey: .domain)
        let decodedSubtopic = try container.decodeIfPresent(String.self, forKey: .subtopic)
        let decodedSubcategory = try container.decodeIfPresent(String.self, forKey: .subcategory)
        let decodedDifficulty = try container.decodeIfPresent(String.self, forKey: .difficulty)
        subjectID = Self.normalizeSubjectID(taxonomy?.subjectID ?? decodedSubjectID ?? decodedDomain)
        subtopic = taxonomy?.subtopic ?? decodedSubtopic ?? decodedSubcategory
        difficulty = taxonomy?.difficulty ?? decodedDifficulty
        ageGroups = taxonomy?.ageGroups ?? []
        reviewStatus = try container.decodeIfPresent(String.self, forKey: .reviewStatus)
            ?? container.decodeIfPresent(String.self, forKey: .clinicalReviewStatus)
        examMappings = try container.decodeIfPresent([String: QuestionMapping].self, forKey: .examMappings) ?? [:]
    }

    private static func normalizeSubjectID(_ value: String?) -> String? {
        guard let value else { return nil }
        switch value.trimmingCharacters(in: .whitespacesAndNewlines).lowercased() {
        case "i. cardiovascular conditions", "cardiovascular conditions":
            return "cardiovascular-conditions"
        case "ii. non-cardiovascular conditions", "non-cardiovascular conditions":
            return "non-cardiovascular-conditions"
        case "iii. therapeutic interventions", "therapeutic interventions":
            return "therapeutic-interventions"
        case "iv. monitoring and diagnostics", "monitoring and diagnostics":
            return "monitoring-and-diagnostics"
        default:
            return value
        }
    }

    private static func decodeOptions(
        from container: KeyedDecodingContainer<CodingKeys>,
        decoder: Decoder
    ) throws -> [AnswerOption] {
        if let array = try? container.decode([AnswerOption].self, forKey: .options) {
            return array.sorted { $0.id < $1.id }
        }
        let keyed = try container.decode([String: String].self, forKey: .options)
        return keyed.keys.sorted().map { AnswerOption(id: $0, text: keyed[$0] ?? "") }
    }

    private static func decodeRationale(
        from container: KeyedDecodingContainer<CodingKeys>,
        decoder: Decoder
    ) throws -> QuestionRationale {
        if let structured = try? container.decode(QuestionRationale.self, forKey: .rationale) {
            return structured
        }
        let text = try container.decodeIfPresent(String.self, forKey: .rationale) ?? ""
        return QuestionRationale(correctAnswer: text, distractors: [])
    }

    private static func decodeReferences(
        from container: KeyedDecodingContainer<CodingKeys>,
        decoder: Decoder
    ) throws -> [QuestionReference] {
        if let objects = try? container.decode([QuestionReference].self, forKey: .references) {
            return objects
        }
        let strings = try container.decodeIfPresent([String].self, forKey: .references) ?? []
        return strings.map(QuestionReference.init(sourceText:))
    }

    private static func parseDistractors(_ source: String) -> [DistractorExplanation] {
        guard !source.isEmpty else { return [] }
        let pattern = "(?:^|\\s)([A-D](?:\\s*(?:and|&|,|/)\\s*[A-D])*)\\s*:\\s*"
        guard let regex = try? NSRegularExpression(pattern: pattern),
              let labelRegex = try? NSRegularExpression(pattern: "[A-D]") else { return [] }
        let nsSource = source as NSString
        let matches = regex.matches(in: source, range: NSRange(location: 0, length: nsSource.length))
        var result: [DistractorExplanation] = []
        var seen = Set<String>()
        for (index, match) in matches.enumerated() {
            guard match.numberOfRanges > 1 else { continue }
            let labelText = nsSource.substring(with: match.range(at: 1))
            let start = match.range.location + match.range.length
            let end = index + 1 < matches.count ? matches[index + 1].range.location : nsSource.length
            guard end >= start else { continue }
            let explanation = nsSource.substring(with: NSRange(location: start, length: end - start))
                .trimmingCharacters(in: .whitespacesAndNewlines)
            guard !explanation.isEmpty else { continue }
            let labels = labelRegex.matches(in: labelText, range: NSRange(location: 0, length: (labelText as NSString).length))
            for label in labels {
                let optionID = (labelText as NSString).substring(with: label.range)
                if seen.insert(optionID).inserted {
                    result.append(DistractorExplanation(optionID: optionID, explanation: explanation))
                }
            }
        }
        return result
    }
}

public struct AnswerOption: Decodable, Sendable, Identifiable {
    public let id: String
    public let text: String
    public var identifiableID: String { id }

    public init(id: String, text: String) {
        self.id = id
        self.text = text
    }

    private enum CodingKeys: String, CodingKey { case id, text }
}

public struct QuestionRationale: Decodable, Sendable {
    public let correctAnswer: String
    public let distractors: [DistractorExplanation]

    private enum CodingKeys: String, CodingKey { case correctAnswer, distractors }
}

public struct DistractorExplanation: Decodable, Sendable {
    public let optionID: String
    public let explanation: String

    private enum CodingKeys: String, CodingKey {
        case optionID = "optionId"
        case explanation = "whyIncorrect"
    }

    public init(optionID: String, explanation: String) {
        self.optionID = optionID
        self.explanation = explanation
    }
}

public struct QuestionReference: Decodable, Sendable {
    public let title: String
    public let organization: String?
    public let url: URL?
    public let year: Int?

    private enum CodingKeys: String, CodingKey { case title, organization, url, year }

    public init(sourceText: String) {
        title = sourceText
        organization = nil
        let candidate = sourceText.split(whereSeparator: \.isWhitespace).first {
            $0.hasPrefix("https://") || $0.hasPrefix("http://")
        }.map(String.init)
        url = candidate.flatMap(URL.init(string:))
        let yearMatch = sourceText.range(of: #"(19|20)\d{2}"#, options: .regularExpression)
        year = yearMatch.flatMap { Int(sourceText[$0]) }
    }
}

public struct QuestionTaxonomy: Decodable, Sendable {
    public let subjectID: String?
    public let subtopic: String?
    public let difficulty: String?
    public let ageGroups: [String]?

    private enum CodingKeys: String, CodingKey {
        case subjectID = "subjectId"
        case subtopic
        case difficulty
        case ageGroups
    }
}

public struct QuestionMapping: Decodable, Sendable {
    public let eligible: Bool
    public let practiceDomain: String?
    public let contentDomain: String?
    public let domain: String?
}
