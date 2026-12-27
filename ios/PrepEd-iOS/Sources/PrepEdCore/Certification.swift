import Foundation

public enum Certification: String, CaseIterable, Identifiable, Hashable, Sendable {
    case fnpC = "aanpcb-fnp-c"
    case fnpBC = "ancc-fnp-bc"
    case ccrnAdult = "ccrn-adult-direct-care"
    case barkley = "barkley-prep"
    case cmc = "cmc"

    public var id: String { rawValue }

    public var name: String {
        switch self {
        case .fnpC: "AANPCB Family Nurse Practitioner"
        case .fnpBC: "ANCC Family Nurse Practitioner"
        case .ccrnAdult: "AACN CCRN Adult — Direct Care"
        case .barkley: "Barkley Prep"
        case .cmc: "AACN Cardiac Medicine Certification"
        }
    }

    public var shortName: String {
        switch self {
        case .fnpC: "FNP-C"
        case .fnpBC: "FNP-BC"
        case .ccrnAdult: "CCRN Adult"
        case .barkley: "Barkley"
        case .cmc: "CMC"
        }
    }

    public var administrationStatusNotice: String? {
        switch self {
        case .ccrnAdult:
            return "AACN's December 10, 2026 FAQ states CCRN Adult exam administration remains suspended until further notice. AACN anticipates resumption toward the end of Q1 2027, but the timeline is subject to change. Do not treat the exam as currently schedulable."
        case .cmc:
            return "AACN's December 10, 2026 FAQ states CMC exam administration remains suspended until further notice. AACN anticipates resumption toward the end of Q2 2027, but the timeline is subject to change. Do not treat the exam as currently schedulable."
        default:
            return nil
        }
    }

    public var administrationStatusURL: URL? {
        switch self {
        case .ccrnAdult, .cmc:
            return URL(string: "https://www.aacn.org/newsroom/certification-exam-administration-faq-2026")
        default:
            return nil
        }
    }

    /// Mirrors the inspected PrepEd source registry. Runtime eligibility is authoritative.
    public var contentStage: ContentStage {
        switch self {
        case .fnpC, .fnpBC, .cmc: .standardSession
        case .barkley: .draftPractice
        case .ccrnAdult: .internalPreview
        }
    }

    public var productGroup: String {
        switch self {
        case .fnpC, .fnpBC: "PrepEd FNP"
        case .ccrnAdult, .cmc: "AACN"
        case .barkley: "Barkley Prep"
        }
    }
}

public enum ContentStage: String, Equatable, Sendable {
    case standardSession
    case draftPractice
    case internalPreview
}
