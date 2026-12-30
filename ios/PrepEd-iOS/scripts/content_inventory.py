#!/usr/bin/env python3
"""Audit complete PrepEd source banks used by the native iOS content adapters.

Counts are derived from checked-in source assets; no expected bank totals are
hardcoded. This is a structural/mapping audit, not a clinical-content review.
"""
from __future__ import annotations

import json
import re
from pathlib import Path
from collections import Counter

ROOT = Path(__file__).resolve().parents[3]


def read_json(path: Path):
    with path.open(encoding="utf-8") as handle:
        return json.load(handle)


def unwrap_questions(value, path: Path):
    if isinstance(value, list):
        return value
    if isinstance(value, dict) and isinstance(value.get("questions"), list):
        return value["questions"]
    raise AssertionError(f"{path}: expected question array or object with questions array")


def collect(pattern: str, wrapped: bool = False):
    paths = sorted(ROOT.glob(pattern))
    if not paths:
        raise AssertionError(f"No source files matched {pattern}")
    questions = []
    for path in paths:
        parsed = read_json(path)
        batch = unwrap_questions(parsed, path) if wrapped else parsed
        if not isinstance(batch, list):
            raise AssertionError(f"{path}: expected list")
        questions.extend(batch)
    return paths, questions


def validate_ids(name: str, questions: list[dict]):
    ids = [q.get("questionId") or q.get("id") for q in questions]
    missing = sum(not item for item in ids)
    duplicates = [key for key, count in Counter(item for item in ids if item).items() if count > 1]
    if missing or duplicates:
        raise AssertionError(f"{name}: missing IDs={missing}, duplicate IDs={duplicates[:10]}")
    return len(set(ids))


def eligible_count(questions, predicate):
    return sum(1 for question in questions if predicate(question))


def validate_question_structure(name: str, questions: list[dict]):
    failures = []
    for question in questions:
        question_id = question.get("questionId") or question.get("id") or "<missing-id>"
        stem = question.get("stem")
        options = question.get("options")
        if not isinstance(stem, str) or not stem.strip():
            failures.append(f"{question_id}: missing stem")
            continue
        if isinstance(options, list):
            option_ids = {item.get("id") for item in options if isinstance(item, dict)}
        elif isinstance(options, dict):
            option_ids = set(options.keys())
        else:
            failures.append(f"{question_id}: invalid options structure")
            continue
        if option_ids != {"A", "B", "C", "D"}:
            failures.append(f"{question_id}: options must contain A-D exactly")
        answer = question.get("correctOptionId") or question.get("correctAnswer")
        if answer not in option_ids:
            failures.append(f"{question_id}: correct answer does not match an option")
        rationale = question.get("rationale")
        correct_rationale = rationale.get("correctAnswer") if isinstance(rationale, dict) else rationale
        if not isinstance(correct_rationale, str) or not correct_rationale.strip():
            failures.append(f"{question_id}: missing correct-answer rationale")
        distractors = set()
        if isinstance(rationale, dict) and isinstance(rationale.get("distractors"), list):
            distractors = {
                item.get("optionId") for item in rationale["distractors"]
                if isinstance(item, dict) and isinstance(item.get("whyIncorrect"), str)
                and item["whyIncorrect"].strip()
            }
        if not distractors:
            legacy = question.get("distractorRationales", "")
            if isinstance(legacy, str):
                normalized = re.sub(r"\*\*|__", "", legacy)
                for match in re.finditer(r"(?m)(?:^|\s)([A-D](?:\s*(?:,|and|&)\s*[A-D])*)\s*:", normalized):
                    distractors.update(re.findall(r"[A-D]", match.group(1)))
        expected_distractors = option_ids - {answer}
        if not expected_distractors.issubset(distractors):
            failures.append(f"{question_id}: missing distractor explanations for {sorted(expected_distractors - distractors)}")
        references = question.get("references")
        if not isinstance(references, list) or not references:
            failures.append(f"{question_id}: missing references")
    if failures:
        raise AssertionError(f"{name}: {len(failures)} content-structure failures; first findings: {failures[:15]}")




def largest_remainder(items: list[dict], total: int) -> dict[str, int]:
    weight = sum(int(item.get("scoredItems", 0)) for item in items)
    if weight <= 0:
        raise AssertionError("Blueprint domain weights must total above zero")
    allocations = []
    for index, item in enumerate(items):
        exact = total * int(item.get("scoredItems", 0)) / weight
        base = int(exact)
        allocations.append({"id": item["id"], "count": base, "remainder": exact - base, "index": index})
    remaining = total - sum(item["count"] for item in allocations)
    for item in sorted(allocations, key=lambda value: (-value["remainder"], value["index"]))[:remaining]:
        item["count"] += 1
    return {item["id"]: item["count"] for item in allocations}


def maximum_age_domain_flow(questions: list[dict], blueprint: dict, domain_quotas: dict[str, int],
                            age_quotas: dict[str, int], mapping_key: str) -> int:
    domains = [item["id"] for item in blueprint["domains"]]
    ages = [item["id"] for item in blueprint["ageDistribution"]]
    pools = Counter()
    for question in questions:
        mapping = question.get("examMappings", {}).get(mapping_key, {})
        domain = mapping.get("practiceDomain")
        if domain not in domains:
            continue
        matching_ages = [
            age for age in question.get("taxonomy", {}).get("ageGroups", [])
            if age in ages
        ]
        if len(matching_ages) == 1:
            pools[(domain, matching_ages[0])] += 1

    source = 0
    domain_start = 1
    age_start = domain_start + len(domains)
    sink = age_start + len(ages)
    graph: list[list[list[int]]] = [[] for _ in range(sink + 1)]

    def add_edge(start: int, end: int, capacity: int):
        forward = [end, len(graph[end]), capacity]
        reverse = [start, len(graph[start]), 0]
        graph[start].append(forward)
        graph[end].append(reverse)

    for index, domain in enumerate(domains):
        add_edge(source, domain_start + index, domain_quotas[domain])
    for domain_index, domain in enumerate(domains):
        for age_index, age in enumerate(ages):
            add_edge(domain_start + domain_index, age_start + age_index, pools[(domain, age)])
    for index, age in enumerate(ages):
        add_edge(age_start + index, sink, age_quotas[age])

    flow = 0
    while True:
        parent_node = [-1] * len(graph)
        parent_edge = [-1] * len(graph)
        parent_node[source] = source
        queue = [source]
        cursor = 0
        while cursor < len(queue) and parent_node[sink] == -1:
            node = queue[cursor]
            cursor += 1
            for edge_index, edge in enumerate(graph[node]):
                if edge[2] > 0 and parent_node[edge[0]] == -1:
                    parent_node[edge[0]] = node
                    parent_edge[edge[0]] = edge_index
                    queue.append(edge[0])
                    if edge[0] == sink:
                        break
        if parent_node[sink] == -1:
            break
        amount = float("inf")
        node = sink
        while node != source:
            previous = parent_node[node]
            amount = min(amount, graph[previous][parent_edge[node]][2])
            node = previous
        node = sink
        while node != source:
            previous = parent_node[node]
            edge_index = parent_edge[node]
            reverse_index = graph[previous][edge_index][1]
            graph[previous][edge_index][2] -= amount
            graph[node][reverse_index][2] += amount
            node = previous
        flow += int(amount)
    return flow


def validate_blueprint_feasibility(
    name: str,
    questions: list[dict],
    blueprint_path: str,
    statuses: set[str],
    mapping_key: str | None = None,
    domain_key: str | None = None,
    cmc_domains: bool = False,
    aanpcb_age_marginals: bool = False,
) -> str:
    blueprint = read_json(ROOT / blueprint_path)
    exam = blueprint["exam"]
    total = int(exam["totalItems"])
    scored = int(exam["scoredItems"])
    pretest = int(exam["pretestItems"])
    if total != scored + pretest:
        raise AssertionError(f"{name}: blueprint total does not equal scored plus pretest items")

    eligible = []
    for question in questions:
        status = question.get("reviewStatus") or question.get("clinicalReviewStatus")
        if status not in statuses:
            continue
        if mapping_key and question.get("examMappings", {}).get(mapping_key, {}).get("eligible") is not True:
            continue
        eligible.append(question)
    if len(eligible) < total:
        raise AssertionError(f"{name}: eligible bank has {len(eligible)} questions; exam requires {total}")

    domains = blueprint["domains"]
    quotas = largest_remainder(domains, scored)
    available = Counter()
    domain_ids = {item["id"] for item in domains}
    for question in eligible:
        if cmc_domains:
            raw = (question.get("domain") or "").strip().lower()
            normalized = {
                "i. cardiovascular conditions": "cardiovascular-conditions",
                "ii. non-cardiovascular conditions": "non-cardiovascular-conditions",
                "iii. therapeutic interventions": "therapeutic-interventions",
                "iv. monitoring and diagnostics": "monitoring-and-diagnostics",
            }.get(raw)
            if normalized is None:
                normalized = re.sub(r"[^a-z0-9]+", "-", re.sub(r"^[ivx]+\.\s*", "", raw)).strip("-")
        else:
            normalized = question.get("examMappings", {}).get(mapping_key, {}).get(domain_key)
        if normalized in domain_ids:
            available[normalized] += 1

    if cmc_domains:
        for item in domains:
            expected_bank_count = int(item.get("bankQuestions", -1))
            if expected_bank_count >= 0 and available[item["id"]] != expected_bank_count:
                raise AssertionError(
                    f"CMC source count mismatch for {item['id']}: "
                    f"blueprint={expected_bank_count}, actual={available[item['id']]}"
                )

    if aanpcb_age_marginals:
        age_quotas = largest_remainder(blueprint["ageDistribution"], scored)
        flow = maximum_age_domain_flow(eligible, blueprint, quotas, age_quotas, mapping_key)
        if flow != scored:
            raise AssertionError(f"{name}: domain/age marginal allocation can fill only {flow}/{scored} scored items")
        distribution = f"domain/age flow={flow}/{scored}"
    else:
        shortages = {
            domain: {"needed": quota, "available": available[domain]}
            for domain, quota in quotas.items()
            if available[domain] < quota
        }
        if shortages:
            raise AssertionError(f"{name}: mock-exam domain shortages {shortages}")
        distribution = f"domain quotas={quotas}"

    remaining = len(eligible) - scored
    if remaining < pretest:
        raise AssertionError(f"{name}: simulated pretest pool has {remaining}; needs {pretest}")
    return f"eligible={len(eligible)}; {distribution}; pretest pool={remaining}/{pretest} required"




def validate_cmc_2026_topic_coverage(questions: list[dict], blueprint: dict) -> str:
    source = blueprint.get("source", {})
    expected_bank_total = int(blueprint.get("questionBank", {}).get("totalSourceQuestions", -1))
    if expected_bank_total >= 0 and len(questions) != expected_bank_total:
        raise AssertionError(
            f"CMC source total mismatch: blueprint={expected_bank_total}, actual={len(questions)}"
        )
    if source.get("effectiveDate") != "2026-11-19":
        raise AssertionError("CMC blueprint must use the AACN test plan effective 2026-11-19")
    percentages = [int(item.get("publishedPercent", -1)) for item in blueprint.get("domains", [])]
    if percentages != [21, 21, 44, 14]:
        raise AssertionError(f"CMC 2026 published domain weights changed unexpectedly: {percentages}")

    required_topics = {
        "SCAD": ("scad", "spontaneous coronary artery dissection"),
        "Cardiac arrest and post-ROSC care": ("cardiac arrest", "post-rosc", "post-arrest", "post cardiac arrest"),
        "Dyslipidemia": ("dyslipidemia", "lipid lowering", "pcsk9", "ldl"),
        "Delirium": ("delirium",),
        "Fluid, electrolyte, and acid-base disorders": ("fluid, electrolyte", "acid-base", "electrolyte"),
        "Cardiac MRI and CT": ("cardiac mri", "cardiac ct", "coronary ct", "ccta"),
        "Chest tubes and drains": ("chest tube", "chest drain"),
        "Oxygen therapy delivery": ("oxygen therapy", "oxygen delivery", "high-flow nasal", "high flow nasal"),
        "Cardiac rehabilitation": ("cardiac rehabilitation", "cardiac rehab"),
        "Digoxin concentration interpretation": ("serum digoxin", "digoxin concentration", "digoxin level", "digoxin toxicity"),
        "Transcatheter structural heart interventions": ("tavr", "tmvr", "transcatheter aortic", "transcatheter mitral"),
        "Ventricular assist and mechanical support": ("ventricular assist", "lvad", "impella", "mechanical circulatory support"),
    }
    coverage = {}
    for label, aliases in required_topics.items():
        matches = [
            question for question in questions
            if any(alias in " ".join([
                str(question.get("subcategory") or ""),
                str(question.get("stem") or ""),
                str(question.get("title") or ""),
            ]).lower() for alias in aliases)
        ]
        if not matches:
            raise AssertionError(f"CMC 2026 blueprint topic has no bank matches: {label}")
        coverage[label] = len(matches)
    return f"effective={source['effectiveDate']}; weights={percentages}; required topic matches={coverage}"


def validate_barkley_mock_feasibility(questions: list[dict]) -> str:
    subjects = [
        "cardiovascular", "dermatology", "endocrine-metabolic", "eyes-ears-nose-throat",
        "gastrointestinal-hepatobiliary", "general-primary-care", "hematology-immunology",
        "musculoskeletal-rheumatology", "neurology-psychiatry", "pediatrics-development",
        "preventive-health", "professional-role-evidence", "renal-genitourinary",
        "respiratory-infectious", "womens-health-pregnancy"
    ]
    eligible = [
        question for question in questions
        if question.get("reviewStatus") == "draft"
        and question.get("examMappings", {}).get("barkleyPrep", {}).get("eligible") is True
    ]
    counts = Counter(question.get("taxonomy", {}).get("subjectId") for question in eligible)
    missing = [subject for subject in subjects if counts[subject] == 0]
    if missing:
        raise AssertionError(f"Barkley mock exam has empty subject pools: {missing}")
    if len(eligible) < 100:
        raise AssertionError(f"Barkley mock exam needs 100 questions; eligible bank has {len(eligible)}")
    allocation = largest_remainder(
        [{"id": subject, "scoredItems": counts[subject]} for subject in subjects], 100
    )
    if any(value < 1 for value in allocation.values()):
        raise AssertionError("Barkley proportional mock exam cannot represent every subject")
    return f"eligible={len(eligible)}; 100-item proportional allocation={allocation}"


def main():
    report = []

    fnp_paths, fnp = collect("data/fnp/questions.json")
    fnp_count = validate_ids("FNP shared bank", fnp)
    validate_question_structure("FNP shared bank", fnp)

    # Keep the machine-readable FNP schema and summary aligned with actual
    # source status values; stale metadata can overstate release eligibility.
    fnp_status_counts = Counter(q.get("reviewStatus") for q in fnp)
    if None in fnp_status_counts:
        raise AssertionError("FNP source contains questions without a reviewStatus")
    fnp_schema = read_json(ROOT / "data/fnp/schema/question.schema.json")
    schema_statuses = set(fnp_schema.get("properties", {}).get("reviewStatus", {}).get("enum", []))
    metadata = read_json(ROOT / "data/fnp/metadata.json")
    metadata_statuses = set(metadata.get("reviewStatuses", []))
    actual_statuses = set(fnp_status_counts)
    if not actual_statuses.issubset(schema_statuses):
        raise AssertionError(f"FNP review statuses missing from JSON schema: {sorted(actual_statuses - schema_statuses)}")
    if not actual_statuses.issubset(metadata_statuses):
        raise AssertionError(f"FNP review statuses missing from metadata: {sorted(actual_statuses - metadata_statuses)}")
    summary = metadata.get("reviewSummary", {})
    expected_summary = {
        "totalQuestions": fnp_count,
        "clinicallyReviewed": fnp_status_counts["clinically_reviewed"],
        "pendingClinicalReview": fnp_status_counts["pending_clinical_review"],
        "draft": fnp_status_counts["draft"],
        "draftNeedsEvidenceBasedVerification": fnp_status_counts["draft_needs_evidence_based_verification"],
        "needsRevision": fnp_status_counts["needs_revision"],
        "approvedForRelease": fnp_status_counts["approved_for_release"],
    }
    mismatched_summary = {
        key: {"metadata": summary.get(key, 0), "source": value}
        for key, value in expected_summary.items()
        if summary.get(key, 0) != value
    }
    if mismatched_summary:
        raise AssertionError(f"FNP metadata review summary does not match source records: {mismatched_summary}")

    # Reconcile the live FNP source against the current item-level audit register.
    fnp_audit = read_json(ROOT / "data/audits/fnp-individual-audit-register-v2.json")
    audit_records = fnp_audit.get("records", [])
    source_ids = {q.get("questionId") or q.get("id") for q in fnp}
    audit_ids = [item.get("questionId") for item in audit_records]
    if len(audit_ids) != len(set(audit_ids)) or set(audit_ids) != source_ids:
        raise AssertionError("FNP source IDs and current item-level audit register are not a one-to-one match")
    audit_dispositions = Counter(item.get("disposition") for item in audit_records)
    if dict(audit_dispositions) != fnp_audit.get("statusSummary"):
        raise AssertionError(
            f"FNP audit disposition summary mismatch: records={dict(audit_dispositions)}, "
            f"summary={fnp_audit.get('statusSummary')}"
        )
    question_by_id = {q.get("questionId") or q.get("id"): q for q in fnp}
    for item in audit_records:
        question = question_by_id[item["questionId"]]
        release_status = question.get("reviewStatus") in {"clinically_reviewed", "approved_for_release"}
        mappings = question.get("examMappings", {})
        mapped_for_exam = any(
            mappings.get(key, {}).get("eligible") is True
            for key in ("aanpcbFnpC", "anccFnpBc")
        )
        if item.get("disposition") == "FURTHER_REVIEW_REQUIRED":
            if release_status or mapped_for_exam:
                raise AssertionError(
                    f"FNP question {item['questionId']} is pending review but remains release-eligible"
                )
        elif item.get("disposition") in {"APPROVED", "CORRECTED"}:
            if not release_status:
                raise AssertionError(
                    f"FNP question {item['questionId']} is audited as approved but its source status is not release-eligible"
                )
        else:
            raise AssertionError(
                f"FNP question {item['questionId']} has an unsupported audit disposition: {item.get('disposition')}"
            )

    prior_fnp_audit = read_json(ROOT / "data/audits/fnp-individual-audit-register.json")
    prior_ids = {item.get("questionId") for item in prior_fnp_audit.get("records", [])}
    added_since_prior_audit = source_ids - prior_ids
    report.append((
        "FNP audit reconciliation",
        2,
        fnp_count,
        f"prior register={len(prior_ids)}; additions reconciled={len(added_since_prior_audit)}; "
        f"approved={audit_dispositions['APPROVED']}; corrected={audit_dispositions['CORRECTED']}; "
        f"held for independent review={audit_dispositions['FURTHER_REVIEW_REQUIRED']}"
    ))
    fnpc = eligible_count(fnp, lambda q:
        q.get("examMappings", {}).get("aanpcbFnpC", {}).get("eligible") is True
        and q.get("reviewStatus") in {"clinically_reviewed", "approved_for_release"})
    fnpbc = eligible_count(fnp, lambda q:
        q.get("examMappings", {}).get("anccFnpBc", {}).get("eligible") is True
        and q.get("reviewStatus") in {"clinically_reviewed", "approved_for_release"})
    report.append(("FNP shared", len(fnp_paths), fnp_count, f"FNP-C eligible={fnpc}; FNP-BC eligible={fnpbc}"))
    if fnpc == 0 or fnpbc == 0:
        raise AssertionError("FNP certification mapping yielded an empty eligible bank")

    report.append(("FNP-C mock exam", 1, fnpc, validate_blueprint_feasibility(
        "FNP-C", fnp, "data/fnp/blueprints/aanpcb-fnp-c.json",
        {"clinically_reviewed", "approved_for_release"},
        mapping_key="aanpcbFnpC", domain_key="practiceDomain", aanpcb_age_marginals=True
    )))
    report.append(("FNP-BC mock exam", 1, fnpbc, validate_blueprint_feasibility(
        "FNP-BC", fnp, "data/fnp/blueprints/ancc-fnp-bc.json",
        {"clinically_reviewed", "approved_for_release"},
        mapping_key="anccFnpBc", domain_key="contentDomain"
    )))

    barkley_paths, barkley = collect("data/barkley/batches/batch-*.json")
    barkley_count = validate_ids("Barkley", barkley)
    validate_question_structure("Barkley", barkley)
    barkley_eligible = eligible_count(barkley, lambda q:
        q.get("examMappings", {}).get("barkleyPrep", {}).get("eligible") is True
        and q.get("reviewStatus") == "draft")
    report.append(("Barkley", len(barkley_paths), barkley_count, f"eligible={barkley_eligible}"))
    if barkley_eligible == 0:
        raise AssertionError("Barkley mapping yielded an empty eligible bank")

    report.append(("Barkley mock exam", 1, barkley_eligible, validate_barkley_mock_feasibility(barkley)))

    cmc_paths = sorted(
        path for path in (ROOT / "content/cmc/batches").glob("batch-*.json")
        if (
            path.name.startswith("batch-")
            and len(path.name) == 14
            and path.name[6:9].isdigit()
            and path.name.endswith(".json")
        )
    )
    if not cmc_paths:
        raise AssertionError("No numbered CMC source batches found")
    cmc = []
    for path in cmc_paths:
        cmc.extend(unwrap_questions(read_json(path), path))
    cmc_count = validate_ids("CMC", cmc)
    validate_question_structure("CMC", cmc)
    cmc_eligible = eligible_count(cmc, lambda q:
        q.get("clinicalReviewStatus") in {"evidence_based_verified", "release_approved"})
    report.append(("CMC", len(cmc_paths), cmc_count, f"verified eligible={cmc_eligible}"))
    if cmc_eligible == 0:
        raise AssertionError("CMC verified source bank yielded no eligible questions")

    report.append(("CMC mock exam", 1, cmc_eligible, validate_blueprint_feasibility(
        "CMC", cmc, "data/cmc/blueprint.json",
        {"evidence_based_verified", "release_approved"}, cmc_domains=True
    )))
    report.append(("CMC 2026 test-plan topics", 1, cmc_eligible,
                   validate_cmc_2026_topic_coverage(cmc, read_json(ROOT / "data/cmc/blueprint.json"))))

    ccrn_paths = sorted(ROOT.glob("data/ccrn/questions.json"))
    if ccrn_paths:
        ccrn = unwrap_questions(read_json(ccrn_paths[0]), ccrn_paths[0])
        ccrn_count = validate_ids("CCRN internal preview", ccrn)
        validate_question_structure("CCRN internal preview", ccrn)
        ccrn_eligible = eligible_count(ccrn, lambda q:
            q.get("reviewStatus") in {"draft_needs_evidence_based_verification", "evidence_based_verified", "release_approved"})
        report.append(("CCRN internal preview", len(ccrn_paths), ccrn_count,
                       f"preview-eligible={ccrn_eligible}; production publishing intentionally excluded"))
        report.append(("CCRN mock exam preview", 1, ccrn_eligible, validate_blueprint_feasibility(
            "CCRN Adult", ccrn, "data/ccrn/blueprint.json",
            {"draft_needs_evidence_based_verification", "evidence_based_verified", "release_approved"},
            mapping_key="ccrnAdultDirectCare", domain_key="domain"
        )))
    else:
        report.append(("CCRN internal preview", 0, 0,
                       "SKIPPED: source bank is not present on this branch; production publishing remains excluded"))

    print("PrepEd native content inventory")
    for name, files, total, details in report:
        print(f"{name}: files={files}, source_questions={total}, {details}")
    print("PASS: IDs are present and unique within each available complete source bank.")
    print("NOTE: Eligibility totals are derived from the current mappings and review statuses.")
    print("NOTE: This audit does not establish clinical accuracy or release approval.")


if __name__ == "__main__":
    main()
