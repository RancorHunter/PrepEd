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
- Latest integration commit at the time of this audit: `7ea9cad114126e2d618ecdcbd5dd455d43054bbf`.
- Latest verified CI run on the current feature-branch head: `48383413856` (success). The workflow's `npm run check` step passed; 18 tests passed, 0 failed.

## Question inventory

| Category | Current | Target |
|---|---:|---:|
| Cardiovascular | 45 | 130 |
| Respiratory / Infectious | 28 | 90 |
| Endocrine / Metabolic / Hematology | 22 | 100 |
| GI / Hepatobiliary | 27 | 80 |
| Women's Health / Pregnancy / Pediatrics | 28 | 110 |
| Neurology / Psychiatry | 30 | 80 |
| Musculoskeletal / Rheumatology | 22 | 65 |
| Renal / Genitourinary | 23 | 65 |
| Dermatology / HEENT | 23 | 60 |
| Geriatrics / Prevention / Professional Practice | 22 | 60 |
| Advanced Pharmacology / Medication Safety | 24 | 60 |
| Integrated Multisystem | 26 | 60 |
| Population Health / Screening / Prevention | 25 | 40 |
| **Total** | **345** | **1,000** |

All 333 items are marked `draft`. No item is approved for release. The category allocations are PrepEd authoring targets, not official board percentages.

## Structural checks performed
- All 333 questions parsed from their category JSON files.
- Every question had four unique A-D option IDs.
- Every question had exactly three distractor explanations, each mapped to one of the three incorrect option IDs.
- No option/distractor mapping anomalies were found by the audit script.
- The metadata authored counts match the category file counts.
- The automated validator checks unique IDs, duplicate normalized stems, category taxonomy, references, review status, mapping shape, and blueprint arithmetic.
- These checks do not prove clinical correctness, guideline currency, or reference-link availability.

## Blueprint capacity
AANPCB question mappings currently available: Assess 46, Diagnose 56, Plan 115, Evaluate 59. These exceed the scored quota counts of 43, 36, 36, and 20 respectively. The bank also has enough additional items by total count for the 15 simulated pretest slots.

ANCC question mappings currently available: Assessment 45, Diagnosis 56, Planning 35, Implementation 108, Evaluation 32. These exceed the scored quota counts of 26, 25, 29, 50, and 20 respectively. The bank also has enough additional items by total count for the 25 simulated pretest slots.

This is a count/capacity check; it does not prove that every mapped question is clinically appropriate for its domain.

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
The stored answer-key positions were highly imbalanced before display randomization (A 182, B 79, C 12, D 3). The FNP interface now shuffles the option order per question session and relabels the displayed options while retaining the stored option IDs for scoring and rationale mapping. This mitigates test-taking position cues in the learner experience; it does not independently validate answer correctness.

## Xtool assessment
`RancorHunter/xtool` is a fork of `xtool-org/xtool`, a SwiftPM/Xcode replacement used to build, sign, and deploy native iOS apps. At audit time, the personal fork was 45 commits behind upstream. PrepEd is currently a browser-based HTML/JavaScript app, so Xtool is not a suitable build or test dependency for the present FNP work. It was inspected but not modified. It may become relevant only if PrepEd later gains a native iOS app; review and update the fork before any future native integration.

## Remaining release blockers
- The FNP bank is 345/1,000; 655 questions remain. Four additional original neurology/psychiatry questions were added after the initial audit. Four additional original cardiovascular questions were added after the initial audit. Four additional original integrated emergency-care questions were added after the initial audit. Three additional original geriatrics/professional-practice questions were added after the initial audit. Five additional original population-health questions were added after the initial audit. Five additional original advanced pharmacology questions were added after the initial audit. Five additional original dermatology/HEENT questions were added after the initial audit. Five additional original renal/genitourinary questions were added after the initial audit. Four additional original musculoskeletal/rheumatology questions were added after the initial audit. Five additional original gastrointestinal/hepatobiliary questions were added after the initial audit. Five additional original endocrine/metabolic questions were added after the initial audit. Five additional original respiratory/infectious questions were added after the initial audit. Five additional original women's health and pregnancy questions were added after the initial audit. Five additional original neurology questions were added after the initial audit. Five new cardiovascular questions were added after the initial audit, following the same source and mapping requirements. The ANCC blueprint source URL was corrected to the current PDF linked from the official certification page after identifying an older duplicate PDF with conflicting counts.
- All existing items remain drafts and require clinical review before release.
- Reference metadata and URL format are structurally validated. Selected recent guideline and prescribing-label references were independently opened and checked; not all 345 references have yet received an individual live-link and currentness check.
- The FNP page has passed JavaScript syntax checks and an automated DOM smoke test (18 tests, 0 failures), but a real browser/device end-to-end test is still required.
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
