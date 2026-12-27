import Foundation

public struct ExamDomainQuota: Equatable, Sendable {
    public let id: String
    public let scoredItems: Int
    public init(id: String, scoredItems: Int) { self.id = id; self.scoredItems = scoredItems }
}

public struct ExamAgeQuota: Equatable, Sendable {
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
    public let ageGroups: [ExamAgeQuota]

    public init(certification: Certification, totalItems: Int, scoredItems: Int,
                pretestItems: Int, durationMinutes: Int, domains: [ExamDomainQuota],
                ageGroups: [ExamAgeQuota] = []) {
        self.certification = certification
        self.totalItems = totalItems
        self.scoredItems = scoredItems
        self.pretestItems = pretestItems
        self.durationMinutes = durationMinutes
        self.domains = domains
        self.ageGroups = ageGroups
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
                ], ageGroups: [
                    .init(id: "newborn", scoredItems: 3), .init(id: "infant", scoredItems: 4),
                    .init(id: "toddler", scoredItems: 5), .init(id: "child", scoredItems: 6),
                    .init(id: "adolescent", scoredItems: 12), .init(id: "young-adult", scoredItems: 30),
                    .init(id: "middle-adult", scoredItems: 35), .init(id: "older-adult", scoredItems: 40)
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
                    .init(id: "professional-caring-and-ethical-practice", scoredItems: 25)
                ])
        case .cmc:
            // CMC blueprint domain weights are bank allocations. Their published
            // percentages yield 16/16/33/10 when applied to 75 scored exam items.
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

public struct MockExamSelection: Sendable {
    public let orderedQuestions: [PrepQuestion]
    public let scoredQuestionIDs: Set<String>
    public let durationMinutes: Int
    public var totalItems: Int { orderedQuestions.count }
}

public enum MockExamSelectionError: Error, Equatable, LocalizedError {
    case invalidBlueprint
    case domainShortage(domain: String, needed: Int, available: Int)
    case ageDistributionInfeasible
    case duplicateQuestionID(String)

    public var errorDescription: String? {
        switch self {
        case .invalidBlueprint:
            "The exam blueprint has inconsistent item counts or quotas."
        case let .domainShortage(domain, needed, available):
            "Not enough eligible questions in \(domain): need \(needed), have \(available)."
        case .ageDistributionInfeasible:
            "The eligible questions cannot satisfy the AANPCB age-group and domain distribution simultaneously."
        case .duplicateQuestionID(let id):
            "The question pool contains a duplicate ID: \(id)."
        }
    }
}

public enum MockExamBuilder {
    public static func build(questions: [PrepQuestion], blueprint: ExamBlueprint) throws -> MockExamSelection {
        var seenIDs = Set<String>()
        for question in questions where !seenIDs.insert(question.id).inserted {
            throw MockExamSelectionError.duplicateQuestionID(question.id)
        }
        let eligibleQuestions = questions.filter {
            $0.isEligible(for: blueprint.certification, preview: blueprint.certification == .ccrnAdult)
        }
        guard blueprint.totalItems == blueprint.scoredItems + blueprint.pretestItems,
              blueprint.domains.reduce(0, { $0 + $1.scoredItems }) == blueprint.scoredItems else {
            throw MockExamSelectionError.invalidBlueprint
        }

        let scored: [PrepQuestion]
        if blueprint.certification == .fnpC {
            guard blueprint.ageGroups.reduce(0, { $0 + $1.scoredItems }) == blueprint.scoredItems else {
                throw MockExamSelectionError.invalidBlueprint
            }
            scored = try allocateAANPCBMarginals(eligibleQuestions, blueprint: blueprint)
        } else {
            var selected: [PrepQuestion] = []
            for quota in blueprint.domains {
                let pool = eligibleQuestions.filter {
                    domainID(for: $0, certification: blueprint.certification) == quota.id
                }
                guard pool.count >= quota.scoredItems else {
                    throw MockExamSelectionError.domainShortage(
                        domain: quota.id, needed: quota.scoredItems, available: pool.count
                    )
                }
                selected.append(contentsOf: pool.shuffled().prefix(quota.scoredItems))
            }
            scored = selected
        }

        let scoredIDs = Set(scored.map(\.id))
        let remaining = eligibleQuestions.filter { !scoredIDs.contains($0.id) }
        guard remaining.count >= blueprint.pretestItems else {
            throw MockExamSelectionError.domainShortage(
                domain: "simulated pretest pool", needed: blueprint.pretestItems, available: remaining.count
            )
        }
        let pretest = Array(remaining.shuffled().prefix(blueprint.pretestItems))
        let ordered = (scored + pretest).shuffled()
        guard ordered.count == blueprint.totalItems else {
            throw MockExamSelectionError.invalidBlueprint
        }
        return MockExamSelection(
            orderedQuestions: ordered,
            scoredQuestionIDs: scoredIDs,
            durationMinutes: blueprint.durationMinutes
        )
    }


    public static func buildBarkleyProportional(
        questions: [PrepQuestion],
        totalItems: Int = 100,
        durationMinutes: Int = 100
    ) throws -> MockExamSelection {
        let subjects = [
            "cardiovascular", "dermatology", "endocrine-metabolic", "eyes-ears-nose-throat",
            "gastrointestinal-hepatobiliary", "general-primary-care", "hematology-immunology",
            "musculoskeletal-rheumatology", "neurology-psychiatry", "pediatrics-development",
            "preventive-health", "professional-role-evidence", "renal-genitourinary",
            "respiratory-infectious", "womens-health-pregnancy"
        ]
        guard totalItems >= subjects.count, durationMinutes > 0, questions.count >= totalItems else {
            throw MockExamSelectionError.invalidBlueprint
        }
        var pools = Dictionary(uniqueKeysWithValues: subjects.map { ($0, [PrepQuestion]()) })
        var seen = Set<String>()
        for question in questions {
            guard seen.insert(question.id).inserted,
                  let subject = question.subjectID,
                  subjects.contains(subject),
                  question.isEligible(for: .barkley),
                  question.examMappings["barkleyPrep"]?.contentDomain == subject else {
                throw MockExamSelectionError.invalidBlueprint
            }
            pools[subject, default: []].append(question)
        }
        guard subjects.allSatisfy({ !(pools[$0] ?? []).isEmpty }) else {
            throw MockExamSelectionError.invalidBlueprint
        }

        let bankTotal = questions.count
        var allocations = subjects.enumerated().map { index, subject -> (id: String, count: Int, remainder: Double, index: Int) in
            let exact = Double(totalItems) * Double(pools[subject]?.count ?? 0) / Double(bankTotal)
            let count = Int(exact.rounded(.down))
            return (subject, count, exact - Double(count), index)
        }
        let remaining = totalItems - allocations.reduce(0) { $0 + $1.count }
        for item in allocations.sorted(by: {
            $0.remainder == $1.remainder ? $0.index < $1.index : $0.remainder > $1.remainder
        }).prefix(remaining) {
            if let index = allocations.firstIndex(where: { $0.id == item.id }) {
                allocations[index].count += 1
            }
        }
        guard allocations.allSatisfy({ $0.count > 0 }) else {
            throw MockExamSelectionError.invalidBlueprint
        }

        var selected: [PrepQuestion] = []
        for allocation in allocations {
            selected.append(contentsOf: (pools[allocation.id] ?? []).shuffled().prefix(allocation.count))
        }
        let ordered = selected.shuffled()
        return MockExamSelection(
            orderedQuestions: ordered,
            scoredQuestionIDs: Set(ordered.map(\.id)),
            durationMinutes: durationMinutes
        )
    }

    private static func domainID(for question: PrepQuestion, certification: Certification) -> String? {
        let mappingKey: String
        switch certification {
        case .fnpC: mappingKey = "aanpcbFnpC"
        case .fnpBC: mappingKey = "anccFnpBc"
        case .ccrnAdult: mappingKey = "ccrnAdultDirectCare"
        case .barkley: mappingKey = "barkleyPrep"
        case .cmc: mappingKey = "cmc"
        }
        let mapping = question.examMappings[mappingKey]
        if let mapping {
            guard mapping.eligible else { return nil }
        } else if certification != .cmc {
            return nil
        }
        switch certification {
        case .fnpC: return mapping?.practiceDomain
        case .fnpBC: return mapping?.contentDomain
        case .ccrnAdult: return mapping?.domain
        case .barkley: return mapping?.contentDomain
        case .cmc:
            let raw = (mapping?.contentDomain ?? question.subjectID ?? "")
                .lowercased()
                .replacingOccurrences(of: #"^[ivx]+\.\s*"#, with: "", options: .regularExpression)
            return raw.replacingOccurrences(of: #"[^a-z0-9]+"#, with: "-", options: .regularExpression)
                .trimmingCharacters(in: CharacterSet(charactersIn: "-"))
        }
    }

    /// AANPCB uses simultaneous domain and age-group marginal quotas. A
    /// maximum-flow allocation prevents greedy choices from starving a later quota.
    private static func allocateAANPCBMarginals(
        _ questions: [PrepQuestion],
        blueprint: ExamBlueprint
    ) throws -> [PrepQuestion] {
        let domains = blueprint.domains.map(\.id)
        let ages = blueprint.ageGroups.map(\.id)
        var pools: [String: [PrepQuestion]] = [:]
        var domainAvailable = Dictionary(uniqueKeysWithValues: domains.map { ($0, 0) })
        var ageAvailable = Dictionary(uniqueKeysWithValues: ages.map { ($0, 0) })

        for question in questions {
            guard question.examMappings["aanpcbFnpC"]?.eligible == true,
                  let domain = question.examMappings["aanpcbFnpC"]?.practiceDomain,
                  domains.contains(domain) else { continue }
            let matchingAges = question.ageGroups.filter { ages.contains($0) }
            guard matchingAges.count == 1, let age = matchingAges.first else { continue }
            let key = "\(domain)::\(age)"
            pools[key, default: []].append(question)
            domainAvailable[domain, default: 0] += 1
            ageAvailable[age, default: 0] += 1
        }

        let source = 0
        let domainStart = 1
        let ageStart = domainStart + domains.count
        let sink = ageStart + ages.count
        var graph = Array(repeating: [FlowEdge](), count: sink + 1)
        var pairEdges: [String: (node: Int, edge: Int)] = [:]

        func addEdge(_ from: Int, _ to: Int, _ capacity: Int) {
            let forward = FlowEdge(to: to, reverseIndex: graph[to].count, capacity: capacity, initialCapacity: capacity)
            let reverse = FlowEdge(to: from, reverseIndex: graph[from].count, capacity: 0, initialCapacity: 0)
            graph[from].append(forward)
            graph[to].append(reverse)
        }

        for index in domains.indices {
            addEdge(source, domainStart + index, blueprint.domains[index].scoredItems)
        }
        for (d, domain) in domains.enumerated() {
            for (a, age) in ages.enumerated() {
                let key = "\(domain)::\(age)"
                let node = domainStart + d
                pairEdges[key] = (node, graph[node].count)
                addEdge(node, ageStart + a, pools[key]?.count ?? 0)
            }
        }
        for index in ages.indices {
            addEdge(ageStart + index, sink, blueprint.ageGroups[index].scoredItems)
        }

        var flow = 0
        while true {
            var parentNode = Array(repeating: -1, count: graph.count)
            var parentEdge = Array(repeating: -1, count: graph.count)
            var queue = [source]
            parentNode[source] = source
            var cursor = 0
            while cursor < queue.count && parentNode[sink] == -1 {
                let node = queue[cursor]
                cursor += 1
                for (edgeIndex, edge) in graph[node].enumerated() where edge.capacity > 0 && parentNode[edge.to] == -1 {
                    parentNode[edge.to] = node
                    parentEdge[edge.to] = edgeIndex
                    queue.append(edge.to)
                    if edge.to == sink { break }
                }
            }
            if parentNode[sink] == -1 { break }
            var amount = Int.max
            var node = sink
            while node != source {
                let previous = parentNode[node]
                amount = min(amount, graph[previous][parentEdge[node]].capacity)
                node = previous
            }
            node = sink
            while node != source {
                let previous = parentNode[node]
                let edgeIndex = parentEdge[node]
                let reverse = graph[previous][edgeIndex].reverseIndex
                graph[previous][edgeIndex].capacity -= amount
                graph[node][reverse].capacity += amount
                node = previous
            }
            flow += amount
        }

        guard flow == blueprint.scoredItems else {
            for domain in domains where (domainAvailable[domain] ?? 0) < (blueprint.domains.first { $0.id == domain }?.scoredItems ?? 0) {
                throw MockExamSelectionError.domainShortage(
                    domain: domain,
                    needed: blueprint.domains.first { $0.id == domain }?.scoredItems ?? 0,
                    available: domainAvailable[domain] ?? 0
                )
            }
            throw MockExamSelectionError.ageDistributionInfeasible
        }

        var selected: [PrepQuestion] = []
        for (key, location) in pairEdges {
            let edge = graph[location.node][location.edge]
            let used = edge.initialCapacity - edge.capacity
            if used > 0 {
                selected.append(contentsOf: (pools[key] ?? []).shuffled().prefix(used))
            }
        }
        guard selected.count == blueprint.scoredItems else {
            throw MockExamSelectionError.ageDistributionInfeasible
        }
        return selected
    }
}

private struct FlowEdge {
    let to: Int
    let reverseIndex: Int
    var capacity: Int
    let initialCapacity: Int
}
