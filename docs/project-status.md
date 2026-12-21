# PrepEd — Project Status

**Status date:** 2026-12-21  
**Active integration branch:** `chore/fnp-content-plan-integration`  
**Integration base:** `feat/barkley-prep-foundation`

## Certification inventory and learner availability

| Certification | Authored bank | Standard-session available | Notes |
|---|---:|---:|---|
| AANPCB FNP-C | 1,084 | 1,065 | Shared FNP bank; AANPCB-specific mapping |
| ANCC FNP-BC | 1,084 | 1,065 | Same FNP questions; independent ANCC mapping |
| AACN CMC | 1,025 | 1,025 | Separate CMC bank |
| Barkley Prep | 541 | 541 | Separate Barkley bank and progress namespace |

FNP-C and FNP-BC are separate certification choices over one shared FNP bank; do not double-count them as unique questions. The 19 FNP items not currently available to standard sessions are 18 pending-review questions and 1 draft in Women's Health, Pregnancy, and Pediatrics.

## FNP bank — actual available questions by category

| Category | Authored | Standard available |
|---|---:|---:|
| Cardiovascular | 128 | 128 |
| Respiratory and Infectious Disease | 84 | 84 |
| Endocrine, Metabolic, and Hematology | 96 | 96 |
| Gastrointestinal and Hepatobiliary | 102 | 102 |
| Women's Health, Pregnancy, and Pediatrics | 133 | 114 |
| Neurology and Psychiatry | 84 | 84 |
| Musculoskeletal and Rheumatology | 75 | 75 |
| Renal and Genitourinary | 84 | 84 |
| Dermatology and HEENT | 74 | 74 |
| Geriatrics, Prevention, Professional Practice, and Mixed Cases | 41 | 41 |
| Advanced Pharmacology and Medication Safety | 58 | 58 |
| Integrated Multisystem Cases | 59 | 59 |
| Population Health, Screening, and Prevention | 66 | 66 |
| **Total** | **1,084** | **1,065** |

Repository integrity checks on 2026-12-21:
- 1,084 records, 1,084 unique IDs.
- All 13 category-file counts match metadata.
- Every question's taxonomy category matches its containing file.
- No exact normalized-stem duplicates.
- AANPCB and ANCC eligibility mappings are preserved independently.
- Content Plan now calculates category counts from the certification's actual standard-session availability statuses. Preview mode can show the full authored bank.

FNP review-status counts: 1,065 `clinically_reviewed`, 18 `pending_clinical_review`, and 1 `draft`.

FNP reference inventory: 1,226 instances, 752 normalized URL groups, 321 pre-2022 reference instances, 0 missing years, and 0 missing URLs. Current full-bank inventory: `data/fnp/reference-audit-current.json`. The prior `data/fnp/reference-audit.json` is retained as a historical 800-question snapshot. Older sources remain queued for individual currency checks.

## AACN CMC bank

| AACN CMC domain | Questions | Official exam weight |
|---|---:|---:|
| I. Cardiovascular Conditions | 211 | 21% |
| II. Non-Cardiovascular Conditions | 216 | 21% |
| III. Therapeutic Interventions | 453 | 44% |
| IV. Monitoring and Diagnostics | 145 | 14% |
| **Total** | **1,025** | **100%** |

Repository integrity:
- 1,025 sequential, unique IDs CMC-0001 through CMC-1025 across 21 batches.
- All 1,025 records have `clinicalReviewStatus: evidence_based_verified` and `authoringStatus: complete_draft`.
- All records are eligible for standard CMC study sessions under the current certification registry.
- Four domain counts reconcile with `data/cmc/blueprint.json`.
- Four answer choices, correct key, rationale, three distractor explanations, clinical pearl, and references are validated through the learner adapter.

CMC reference inventory:
- 1,093 reference instances.
- 308 references dated before 2022.
- 0 references missing a publication year.
- 0 references missing a URL.
- 1,025 questions with reference metadata.
- Inventory manifest: `data/cmc/reference-audit.json`; detailed shards: `data/cmc/reference-audit-batches-001-010.json` and `data/cmc/reference-audit-batches-011-021.json`.
- Publication years were checked against publisher/PubMed records where missing. Older references remain individually queued for currency review.

CMC exact normalized-stem duplicates: two documented pairs remain in the bank and are explicitly reported by validation:
- CMC-0275 / CMC-0344 — post-ROSC temperature control.
- CMC-0288 / CMC-0343 — DKA bicarbonate use.
These IDs occur in the preserved first 500-question foundation; do not silently delete them. Their duplicate-objective status remains visible for future adjudication.

The 2026-12-15 cross-batch duplicate audit is a **pre-remediation baseline** for the 1,000-question bank. The 2026-12-16 rebalancing report rewrote selected later questions while preserving IDs and blueprint allocation. A complete post-remediation objective-level audit across all 1,025 current questions remains open; the old candidate list must not be treated as a current duplicate count.

## Application availability and certification selector

The integration branch's certification selector contains:
1. AANPCB FNP-C — 1,065 standard-session questions.
2. ANCC FNP-BC — 1,065 standard-session questions.
3. AACN CMC — 1,025 standard-session questions.
4. Barkley Prep — 541 standard-session questions.

The app exposes nine study modes: Question of the Day, Quick 10, Timed Quiz, Missed Questions, Weakest Subject, Build Your Own, Level Up, Mock Exam, and Concept Quiz. Content Plan category counts now use the same review-status eligibility as standard question selection, so displayed counts no longer include questions unavailable in standard sessions.

## Automated QA

- Main checks include FNP question validation, CMC validation, unit tests, static build, and browser smoke tests.
- CMC validation reports pre-2022 references as currency-review warnings and missing publication years as warnings.
- Dedicated hosted-preview browser workflow: `.github/workflows/preview-smoke.yml`, triggered on pushes, manually, and on a six-hour schedule. It runs the full browser suite against the Render preview after waiting for availability.
- Latest previously verified integration run before the most recent availability/reference changes: [50808710714](https://github.com/RancorHunter/PrepEd/actions/runs/50808710714), successful. CI is rerunning for the current changes; do not treat the older run as verification of these latest commits.

## Branches and deployment

- Integration branch: `chore/fnp-content-plan-integration`.
- Intended PR base: `feat/barkley-prep-foundation`. The integration branch was created from this base; keep the review path through a PR and do not merge until current checks and hosted-preview verification are green.
- Separate Render preview: [preped-integration-preview.onrender.com](https://preped-integration-preview.onrender.com).
- Preview service builds the integration branch using `npm run check && npm run build:static`.
- Production was not changed by this integration work.
- Current hosted-preview deployment and browser verification are pending after the most recent application/content commits.

## Priority queue

1. Complete the full CMC post-remediation near-duplicate/objective audit for all 1,025 questions; preserve unique content and stable IDs.
2. Individually check currency of 308 pre-2022 CMC references and 321 pre-2022 FNP references, updating only sources confirmed superseded or outdated.
3. Expand FNP duplicate/near-duplicate audit after the category and availability reconciliation.
4. Verify current integration CI and hosted-preview browser run; confirm all four certification selectors, available counts, question loading, scoring, and persistence.
5. Prepare and review the integration PR against `feat/barkley-prep-foundation`.
6. Expand mobile viewport, keyboard accessibility, and storage-failure/recovery regression coverage.

Counts in this report are repository inventory counts, not blueprint authoring targets. Unique questions and stable IDs are preserved.
