# PrepEd FNP foundation audit

Audit date: 2026-12-09  
Repository: `RancorHunter/PrepEd`  
Working branch: `feat/fnp-question-bank-foundation`  
Audit starting commit: `1d80b56b3a68aa60254193cdd6fd5406eeb05b58`

## Repository and CI
- The connected GitHub account has repository push and admin permissions.
- `main` and the FNP feature branch are separate; this work is confined to the feature branch.
- The starting branch contained the question bank, schema, validator, blueprints, engines, tests, and original single-file prototype.
- Starting CI run `48362205068` completed successfully.
- Latest verified feature-branch commit at this update: `9f82982dbe169477715fd63eccd7bc83df6e27b7`.
- Latest verified CI run on the current feature-branch head: `48388840012` (success). The workflow's `npm run check` step passed; 18 tests passed, 0 failed.

## Question inventory

| Category | Current | Target |
|---|---:|---:|
| Cardiovascular | 55 | 130 |
| Respiratory / Infectious | 38 | 90 |
| Endocrine / Metabolic / Hematology | 32 | 100 |
| GI / Hepatobiliary | 37 | 80 |
| Women's Health / Pregnancy / Pediatrics | 47 | 110 |
| Neurology / Psychiatry | 40 | 80 |
| Musculoskeletal / Rheumatology | 32 | 65 |
| Renal / Genitourinary | 23 | 65 |
| Dermatology / HEENT | 23 | 60 |
| Geriatrics / Prevention / Professional Practice | 22 | 60 |
| Advanced Pharmacology / Medication Safety | 24 | 60 |
| Integrated Multisystem | 26 | 60 |
| Population Health / Screening / Prevention | 40 | 40 |
| **Total** | **439** | **1,000** |

All 439 items are marked `draft`. No item is approved for release. The category allocations are PrepEd authoring targets, not official board percentages.

## Structural checks performed
- All 439 questions parsed from their category JSON files.
- Every question had four unique A-D option IDs.
- Every question had exactly three distractor explanations, each mapped to one of the three incorrect option IDs.
- No option/distractor mapping anomalies were found by the audit script.
- The metadata authored counts match the category file counts.
- The automated validator checks unique IDs, duplicate normalized stems, category taxonomy, references, review status, mapping shape, and blueprint arithmetic.
- These checks do not prove clinical correctness, guideline currency, or reference-link availability.

## Blueprint capacity
AANPCB question mappings currently available: Assess 108, Diagnose 60, Plan 186, Evaluate 55. These exceed the scored quota counts of 43, 36, 36, and 20 respectively. The bank also has enough additional items by total count for the 15 simulated pretest slots.

ANCC question mappings currently available: Assessment 107, Diagnosis 60, Planning 37, Implementation 171, Evaluation 34. These exceed the scored quota counts of 26, 25, 29, 50, and 20 respectively. The bank also has enough additional items by total count for the 25 simulated pretest slots.

This is a count/capacity check; it does not prove that every mapped question is clinically appropriate for its domain.



### AANPCB age-marginal allocation
Current tagged counts are newborn 3/3, infant 4/4, toddler 5/5, child 8/6, adolescent 12/12, young adult 65/30, middle adult 117/35, and older adult 138/40. Items tagged only as generic `adult` remain unassigned to an AANPCB age group and are not selected for scored AANPCB slots until explicitly classified. The exam engine now uses dynamic max-flow allocation to satisfy both published domain and age-group marginals without imposing a fixed domain-by-age cross-tab; the test suite verifies the exact counts.

## Findings and changes
1. The legacy `index.html` interface was not connected to the FNP JSON bank or ES-module engines. It displayed static sample content and generic placeholder questions for other certifications.
2. Added a dedicated `fnp.html` study experience and linked it from the main library.
3. Connected the FNP page to the question, exam, and progress engines.
4. Added Question of the Day, Quick 10, Timed Quiz, Missed Questions, Weakest Subject, Level Up, Concept Quiz, Build Your Own, bookmarks, and blueprint-based mock exam modes.
5. Added local-browser progress and bookmark views. No cloud sync is configured.
6. Added a clearly labeled `?preview=drafts` development view. Default release mode remains restricted to `approved_for_release`.
7. Added a small Node static server for local testing via `npm run dev`.
8. Added JavaScript syntax checks to `npm run check`.
9. Kept the work on the FNP feature branch. No changes were made to `main` or Xtool.

## Answer-position observation
The stored answer-key positions are imbalanced (A 200, B 119, C 58, D 32). The FNP interface shuffles option order per question session and relabels displayed options while retaining stored option IDs for scoring and rationale mapping, so stored-position imbalance does not create a visible answer-position cue. The FNP interface now shuffles the option order per question session and relabels the displayed options while retaining the stored option IDs for scoring and rationale mapping. This mitigates test-taking position cues in the learner experience; it does not independently validate answer correctness.

## Xtool assessment
`RancorHunter/xtool` is a fork of `xtool-org/xtool`, a SwiftPM/Xcode replacement used to build, sign, and deploy native iOS apps. At audit time, the personal fork was 45 commits behind upstream. PrepEd is currently a browser-based HTML/JavaScript app, so Xtool is not a suitable build or test dependency for the present FNP work. It was inspected but not modified. It may become relevant only if PrepEd later gains a native iOS app; review and update the fork before any future native integration.


- Recent source maintenance: two dyslipidemia questions were refreshed to the 2026 ACC/AHA guideline; the outpatient CAP-duration question was refreshed to the 2025 ATS guideline; three delirium items now cite the NICE CG103 update and include the 4AT assessment context. Nineteen additional pediatric questions, fifteen population-health questions, ten endocrine/metabolic questions, ten cardiovascular questions, and ten GI/hepatobiliary questions were added. Recent guideline sources include the 2026 ACC/AHA dyslipidemia guideline, 2025 Endocrine Society primary aldosteronism guideline, 2026 ADA Standards of Care, 2026 ATA pregnancy thyroid guideline, 2025 ACG ulcerative colitis guideline, 2025 IAP pancreatitis guideline, and 2025 ACC/AHA ACS guideline. All remain `draft` and have not been marked clinically reviewed.

## Remaining release blockers
- The FNP bank is 439/1,000; 561 questions remain. Content has been expanded in controlled batches across cardiovascular, endocrine/metabolic, GI/hepatobiliary, pediatric, and population-health topics. The population-health category has reached its 40-question target. The ANCC blueprint source URL was corrected to the current PDF linked from the official certification page after identifying an older duplicate PDF with conflicting counts.
- All existing items remain drafts and require clinical review before release.
- Reference metadata and URL format are structurally validated. Selected recent guideline and prescribing-label references were independently opened and checked; not all reference entries have yet received an individual live-link and currentness check.
- The FNP page has passed JavaScript syntax checks and an automated DOM smoke test (18 tests, 0 failures; latest run 48388840012), but a real browser/device end-to-end test is still required.
- The legacy 36-exam library remains a prototype outside the FNP-specific page.
- Progress is local to one browser; account login and cross-device sync are not implemented.

## Next work
1. Perform hands-on browser testing of the FNP page and fix any UI/runtime issues.
2. Expand automated UI coverage after the first real-browser pass.
3. Clinically review existing items and references with qualified reviewers.
4. Continue original question development in controlled batches, with answer-position balance and separate blueprint mappings.
5. Re-run full technical and clinical QA after every content batch.


## Near-duplicate screening
A new optional overlap audit compares same-category subtopics and stem-token similarity. It is a review aid only: similar wording may represent different competencies, and different wording may still test the same competency. Run `npm run audit:overlap` and manually adjudicate every flagged pair before content release. The latest automated pass on the current branch flags zero pairs. Manual review nevertheless found several similar competencies that the lexical detector missed (including repeated screening and sepsis/AKI scenarios); those items were revised. Zero automated flags does not prove that no semantic duplicates remain, so clinical/editorial review is still required.


## AANPCB age-group allocation convention

The current AANPCB exam page publishes scored-item counts for eight age groups and states that age parameters are not defined for any population. PrepEd therefore uses an explicit **internal tagging convention solely to balance practice simulations**; these are not official AANPCB age cutoffs and must not be represented as such: newborn through 28 days; infant 29 days to under 12 months; toddler 1–3 years; child 4–11 years; adolescent 12–19 years; young adult 20–39 years; middle adult 40–64 years; older adult 65 years and older. Prenatal cases are tagged by the pregnant patient's age group, consistent with the blueprint's note that prenatal content is included in the adolescent, young-adult, and middle-adult marginals. The allocator enforces only the published age and domain marginals; it does not invent domain-by-age cross-tabulations.
