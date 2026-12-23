# Barkley Prep — AACN CMC Project Foundation

## Product identity

The official certification is the AACN Cardiac Medicine Certification (CMC). Barkley Prep is PrepEd's separate CMC preparation product; it is not either FNP certification.

## Scope

Barkley Prep uses its own AACN blueprint, CMC question IDs, content bank, progress namespace, and exam configuration. It is integrated through PrepEd's shared certification application without merging CMC content into the FNP bank.

## Governing blueprint

Use the AACN Cardiac Medicine Certification (CMC) Test Plan effective November 19, 2026. The official exam weights remain:

- I. Cardiovascular Conditions — 21%
- II. Non-Cardiovascular Conditions — 21%
- III. Therapeutic Interventions — 44%
- IV. Monitoring and Diagnostics — 14%

The current core bank contains **1,026 questions** across 21 batches. Batches 001–020 contain 50 questions each; batch 021 contains 26. The 25 formerly supplemental IDs CMC-1001 through CMC-1025 are integrated into the core bank, and CMC-1026 adds coverage for the explicit 2026 blueprint topic of pleural chest-tube air-leak troubleshooting.

Actual bank counts:

| AACN CMC domain | Questions | Official exam weight |
|---|---:|---:|
| I. Cardiovascular Conditions | 207 | 21% |
| II. Non-Cardiovascular Conditions | 209 | 21% |
| III. Therapeutic Interventions | 459 | 44% |
| IV. Monitoring and Diagnostics | 151 | 14% |
| **Total** | **1,026** | **100%** |

Bank counts describe the current source inventory. They do not replace AACN's published exam weighting. Mock exams use the official 21% / 21% / 44% / 14% distribution.

Official test plan: https://www.aacn.org/~/media/aacn-website/certification/get-certified/cmc-test-plan.pdf

AACN states the updated plan applies to exams taken on or after November 19, 2026.

## Bank integrity

- Stable sequential IDs: CMC-0001 through CMC-1026.
- All 1,026 questions are included in the core bank; none are excluded as supplemental.
- Every question is expected to include four answer options, one correct answer, a correct-answer rationale, explanations for the three distractors, a clinical pearl, references with publication year and URL, a blueprint domain, and a subcategory.
- The automated validator checks batch counts, sequential and unique IDs, domain mapping, exact normalized-stem duplicates, adapter normalization, answer/rationale fields, clinical pearls, and reference metadata.
- The full-bank objective-overlap screen is report-only: textual similarity is a review signal, not a deletion rule. Preserve distinct clinical objectives and stable IDs.

## Review states and learner availability

- `complete_draft`: authored with required fields.
- `evidence_based_verified`: answer, rationale, distractors, and references have passed evidence-based content checks.
- `release_approved`: the item has passed the defined release checks and is eligible for standard learner sessions.

Standard CMC sessions currently include questions marked `evidence_based_verified` or `release_approved`. Questions in other states remain excluded until their recorded status changes.

## Examination configuration

AACN's exam has 90 items: 75 scored and 15 unscored pretest items, with a two-hour time limit. Mock-exam configuration uses 90 questions / 120 minutes. Practice allocations follow the official domain weights; they do not guarantee the exact distribution of scored items on an operational exam.

## Reference currency inventory

The current CMC bank contains **1,161 reference instances across 358 normalized URL groups**. There are **287 reference instances dated before 2022**, with zero missing publication years and zero missing URLs. The individual source-currency review is complete: **0 pending source groups / 0 pending reference instances**. Publication age alone does not establish that a source is obsolete; historical and foundational sources are retained when they remain relevant to the mapped objective.

The inventory is maintained in `data/cmc/reference-audit.json`; detailed question-level source records are in `data/cmc/reference-audit-batches-001-010.json` and `data/cmc/reference-audit-batches-011-021.json`. The final currency review was reconciled on 2026-12-23 in `docs/cmc-reference-currency-review-2026-12-22.md`.
