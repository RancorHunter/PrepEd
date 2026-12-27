import Foundation

public enum Certification: String, CaseIterable, Identifiable, Sendable {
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

    public var sourceQuestionCount: Int {
        switch self {
        case .fnpC, .fnpBC: 1_093
        case .ccrnAdult: 600
        case .barkley: 553
        case .cmc: 1_030
        }
    }

    /// These gates reflect the currently inspected PrepEd source configuration.
    /// They are not a substitute for the certification-specific release policy.
    public var contentStage: ContentStage {
        switch self {
        case .fnpC, .fnpBC, .cmc: .productionSource
        case .ccrnAdult, .barkley: .internalPreview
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

public enum ContentStage: String, Sendable {
    case productionSource
    case internalPreview
}
