import Foundation

public struct ExamDomainQuota: Equatable, Sendable {
    public let id: String
    public let scoredItems: Int
    public init(id: String, scoredItems: Int) { self.id = id; self.scoredItems = scoredItems }
}

public struct ExamBlueprint: Equatable, Sendable {
    public let certification: Certification
    public let totalItems: Int
    public let scoredItems: Int
    public let pretestItems: Int
    public let durationMinutes: Int
    public let domains: [ExamDomainQuota]

    public init(certification: Certification, totalItems: Int, scoredItems: Int,
                pretestItems: Int, durationMinutes: Int, domains: [ExamDomainQuota]) {
        self.certification = certification
        self.totalItems = totalItems
        self.scoredItems = scoredItems
        self.pretestItems = pretestItems
        self.durationMinutes = durationMinutes
        self.domains = domains
    }

    /// Mirrors the checked-in certification blueprints. Barkley has its own
    /// proportional practice-exam implementation rather than an external board blueprint.
    public static func forCertification(_ certification: Certification) -> ExamBlueprint? {
        switch certification {
        case .fnpC:
            return ExamBlueprint(certification: certification, totalItems: 150, scoredItems: 135,
                pretestItems: 15, durationMinutes: 180, domains: [
                    .init(id: "assess", scoredItems: 43), .init(id: "diagnose", scoredItems: 36),
                    .init(id: "plan", scoredItems: 36), .init(id: "evaluate", scoredItems: 20)
                ])
        case .fnpBC:
            return ExamBlueprint(certification: certification, totalItems: 175, scoredItems: 150,
                pretestItems: 25, durationMinutes: 210, domains: [
                    .init(id: "assessment", scoredItems: 26), .init(id: "diagnosis", scoredItems: 25),
                    .init(id: "planning", scoredItems: 29), .init(id: "implementation", scoredItems: 50),
                    .init(id: "evaluation", scoredItems: 20)
                ])
        case .ccrnAdult:
            return ExamBlueprint(certification: certification, totalItems: 150, scoredItems: 125,
                pretestItems: 25, durationMinutes: 180, domains: [
                    .init(id: "cardiovascular", scoredItems: 16), .init(id: "respiratory", scoredItems: 15),
                    .init(id: "endocrine-hematology-gi-renal-integumentary", scoredItems: 26),
                    .init(id: "musculoskeletal-neurological-behavioral", scoredItems: 23),
                    .init(id: "multisystem", scoredItems: 20),
                    .init(id: "professional-caring-ethical-practice", scoredItems: 25)
                ])
        case .cmc:
            // CMC blueprint domain scoredItems are bank allocations, not exam counts.
            // Apply its published percentages to the 75 scored exam items.
            return ExamBlueprint(certification: certification, totalItems: 90, scoredItems: 75,
                pretestItems: 15, durationMinutes: 120, domains: [
                    .init(id: "cardiovascular-conditions", scoredItems: 16),
                    .init(id: "non-cardiovascular-conditions", scoredItems: 16),
                    .init(id: "therapeutic-interventions", scoredItems: 33),
                    .init(id: "monitoring-and-diagnostics", scoredItems: 10)
                ])
        case .barkley:
            return nil
        }
    }
}
