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
                normalized = re.sub(r"\\*\\*|__", "", legacy)
                for match in re.finditer(r"(?m)(?:^|\\s)([A-D](?:\\s*(?:,|and|&)\\s*[A-D])*)\\s*:", normalized):
                    distractors.update(re.findall(r"[A-D]", match.group(1)))
        expected_distractors = option_ids - {answer}
        if not expected_distractors.issubset(distractors):
            failures.append(f"{question_id}: missing distractor explanations for {sorted(expected_distractors - distractors)}")
        references = question.get("references")
        if not isinstance(references, list) or not references:
            failures.append(f"{question_id}: missing references")
    if failures:
        raise AssertionError(f"{name}: {len(failures)} content-structure failures; first findings: {failures[:15]}")


def main():
    report = []

    fnp_paths, fnp = collect("data/fnp/questions.json")
    fnp_count = validate_ids("FNP shared bank", fnp)
    validate_question_structure("FNP shared bank", fnp)
    fnpc = eligible_count(fnp, lambda q:
        q.get("examMappings", {}).get("aanpcbFnpC", {}).get("eligible") is True
        and q.get("reviewStatus") in {"clinically_reviewed", "approved_for_release"})
    fnpbc = eligible_count(fnp, lambda q:
        q.get("examMappings", {}).get("anccFnpBc", {}).get("eligible") is True
        and q.get("reviewStatus") in {"clinically_reviewed", "approved_for_release"})
    report.append(("FNP shared", len(fnp_paths), fnp_count, f"FNP-C eligible={fnpc}; FNP-BC eligible={fnpbc}"))
    if fnpc == 0 or fnpbc == 0:
        raise AssertionError("FNP certification mapping yielded an empty eligible bank")

    barkley_paths, barkley = collect("data/barkley/batches/batch-*.json")
    barkley_count = validate_ids("Barkley", barkley)
    validate_question_structure("Barkley", barkley)
    barkley_eligible = eligible_count(barkley, lambda q:
        q.get("examMappings", {}).get("barkleyPrep", {}).get("eligible") is True
        and q.get("reviewStatus") == "draft")
    report.append(("Barkley", len(barkley_paths), barkley_count, f"eligible={barkley_eligible}"))
    if barkley_eligible == 0:
        raise AssertionError("Barkley mapping yielded an empty eligible bank")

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

    ccrn_paths = sorted(ROOT.glob("data/ccrn/questions.json"))
    if ccrn_paths:
        ccrn = unwrap_questions(read_json(ccrn_paths[0]), ccrn_paths[0])
        ccrn_count = validate_ids("CCRN internal preview", ccrn)
        validate_question_structure("CCRN internal preview", ccrn)
        ccrn_eligible = eligible_count(ccrn, lambda q:
            q.get("reviewStatus") in {"draft_needs_evidence_based_verification", "evidence_based_verified", "release_approved"})
        report.append(("CCRN internal preview", len(ccrn_paths), ccrn_count,
                       f"preview-eligible={ccrn_eligible}; production publishing intentionally excluded"))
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
