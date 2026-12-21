# PrepEd — Project Status

**Status date:** 2026-12-21  
**Active integration branch:** `chore/fnp-content-plan-integration`  
**Integration base:** `feat/barkley-prep-foundation`  
**Latest verified integration commit:** `22acb9d493494936dfb7ca5074225280a6f0e68f`

## Certification inventory

| Certification | Questions | Inventory detail |
|---|---:|---|
| AANPCB FNP-C | 1,084 | Shared FNP bank; AANPCB-specific exam/domain mapping |
| ANCC FNP-BC | 1,084 | Same shared FNP bank; independent ANCC exam/domain mapping |
| AACN CMC | 1,025 | Separate CMC bank, four AACN blueprint domains |
| Barkley Prep | 541 | Separate Barkley bank and learner-progress namespace |

FNP-C and FNP-BC are separate certification choices over one shared FNP content bank. They must not be counted as 2,168 unique FNP questions.

## FNP bank

| Category | Actual questions |
|---|---:|
| Cardiovascular | 128 |
| Respiratory and Infectious Disease | 84 |
| Endocrine, Metabolic, and Hematology | 96 |
| Gastrointestinal and Hepatobiliary | 102 |
| Women's Health, Pregnancy, and Pediatrics | 133 |
| Neurology and Psychiatry | 84 |
| Musculoskeletal and Rheumatology | 75 |
| Renal and Genitourinary | 84 |
| Dermatology and HEENT | 74 |
| Geriatrics, Prevention, Professional Practice, and Mixed Cases | 41 |
| Advanced Pharmacology and Medication Safety | 58 |
| Integrated Multisystem Cases | 59 |
| Population Health, Screening, and Prevention | 66 |
| **Total** | **1,084** |

Live repository reconciliation on 2026-12-21:
- 1,084 records and 1,084 unique question IDs across the 13 category files.
- All 13 category-file counts match the corresponding `authoredCount` and `actualCount` in `data/fnp/metadata.json`.
- All 1,084 questions' `taxonomy.subjectId` values match their containing category file.
- No exact normalized-stem duplicates were found in this pass.
- Certification eligibility remains separately mapped for AANPCB and ANCC.

FNP editorial-review metadata: 1,065 `clinically_reviewed`, 18 `pending_clinical_review`, and 1 `draft`. The label is the repository's editorial-review field.

FNP reference inventory: 1,226 reference instances; 321 instances cite sources dated before 2022. The detailed inventory currently in `data/fnp/reference-audit.json` was generated for an earlier 800-question snapshot (dated 2026-12-10) and must be regenerated for the current 1,084-question bank before it is treated as a complete current inventory. Older sources require individual currency checks; age alone does not establish supersession.

## AACN CMC bank

| AACN CMC domain | Actual questions | Official exam weight |
|---|---:|---:|
| I. Cardiovascular Conditions | 211 | 21% |
| II. Non-Cardiovascular Conditions | 216 | 21% |
| III. Therapeutic Interventions | 453 | 44% |
| IV. Monitoring and Diagnostics | 145 | 14% |
| **Total** | **1,025** | **100%** |

Live repository reconciliation on 2026-12-21:
- 1,025 questions across 21 batches; sequential IDs CMC-0001 through CMC-1025.
- All 1,025 records carry `clinicalReviewStatus: evidence_based_verified`.
- 140 records still carry `authoringStatus: needs_revision`. This is an unresolved metadata/content-quality queue and must be reconciled question by question; do not bulk-clear it solely because the evidence-review field is set.
- 2 exact normalized-stem duplicate pairs remain explicitly registered in the validator: CMC-0275 / CMC-0344 and CMC-0288 / CMC-0343.
- The earlier cross-batch objective audit contains a large set of near-duplicate candidates. The subsequent 2026-12-16 blueprint remediation replaced selected repeated objectives while preserving IDs, but the audit itself explicitly says a full post-remediation objective-level rerun is still needed.
- 1,092 reference instances: 286 with publication years before 2022 and 77 with no publication year recorded. Missing-year metadata must be resolved from the actual source, not guessed.
- Current validator checks structure, IDs, exact duplicate stems, answer/rationale normalization, references, and domain counts. It reports missing-year references as warnings; add a durable, question-level currency inventory and old-reference warnings.

## Application and certification selector

The integration branch preserves the four separate selector entries:
1. AANPCB FNP-C
2. ANCC FNP-BC
3. Barkley Prep
4. AACN CMC

The shared application provides nine study modes: Question of the Day, Quick 10, Timed Quiz, Missed Questions, Weakest Subject, Build Your Own, Level Up, Mock Exam, and Concept Quiz.

The real-browser suite exercises the 36-option FNP test catalog, AANPCB/ANCC selection and mock-exam settings, question feedback and distractor explanations, scoring, missed-question review, bookmarks, progress persistence, session resume, CMC domain practice and 90-item mock settings, and Barkley functionality. The most recent successful integration run completed the browser smoke-test step.

## Automated quality assurance

Latest verified GitHub Actions run:
- Run: [50808710714](https://github.com/RancorHunter/PrepEd/actions/runs/50808710714)
- Commit: `22acb9d493494936dfb7ca5074225280a6f0e68f`
- Result: success.
- Project check, question-bank checks, Node test suite (100 passing tests in the build log), static build, and Chromium real-browser smoke tests completed successfully.

CMC validation was added to `npm run check` through `npm run validate:cmc`, with a dedicated CMC bank test file.

## Branches and deployment

- Integration branch: `chore/fnp-content-plan-integration`.
- Integration branch is 24 commits ahead of and 0 behind `feat/barkley-prep-foundation`; the comparison has a common base and no divergent commits on the target side. A pull request is the appropriate review/integration path; do not merge without checking its final CI and diff.
- Separate Render static preview: [preped-integration-preview.onrender.com](https://preped-integration-preview.onrender.com).
- Preview service is configured to build `chore/fnp-content-plan-integration` using `npm run check && npm run build:static`; latest observed deployment for commit `22acb9d` is `live`.
- Existing production service was not changed by this integration work.
- Direct hosted end-to-end verification is not yet recorded. A dedicated GitHub Actions workflow is being added to run the full browser suite against the hosted preview after deploys and on a schedule.

## Priority queue

1. **CMC content-quality reconciliation:** inspect the 140 `needs_revision` records, verify whether each defect was corrected in the later evidence-review pass, and update status only when the actual content supports it.
2. **CMC duplicate-objective audit:** rerun the old candidate list against the current 1,025 records; preserve IDs and distinct clinical decisions, and rewrite only confirmed duplicate objectives.
3. **CMC reference currency:** build a question-level inventory for 77 missing-year and 286 pre-2022 reference instances; verify source metadata and currentness.
4. **FNP reference inventory:** regenerate the stale 800-question reference audit for all 1,084 current questions and triage its 321 pre-2022 reference instances.
5. **Hosted preview verification:** run the browser suite against the live Render preview and verify the four selector options, counts, content loading, scoring, and persisted progress.
6. **Production integration:** prepare a reviewable PR to `feat/barkley-prep-foundation`; do not replace production until the PR checks and preview verification are green.
7. **Longer-term product QA:** expand responsive/mobile viewport coverage and test accessibility, keyboard navigation, and storage failure/recovery behavior.

## Reporting rules

Counts in this report are repository inventory counts, not blueprint authoring targets. FNP-C and FNP-BC share questions and must not be double-counted. CMC domain counts describe the current bank; official exam weights remain separate. Never change unique content or stable IDs merely to force category totals.
