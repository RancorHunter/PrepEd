# PrepEd FNP foundation audit

Audit date: 2026-12-09  
Repository: `RancorHunter/PrepEd`  
Working branch: `feat/fnp-question-bank-foundation`  
Audit baseline commit: `7ebbe10bdbaa34bb80c084084a1d52d0d692e6c1`

## Repository and branch status

- The connected GitHub account has repository push and admin permissions.
- The feature branch is 415 commits ahead of `main` and 0 commits behind at the audit baseline. The FNP work remains isolated on the feature branch; `main` has not been modified.
- The feature branch contains the dedicated FNP page, engines, 13 question files, schema, blueprints, validator, tests, and GitHub Actions workflow.
- The main library links to `fnp.html`. The other certification tiles in the main library remain a prototype and are not part of this FNP release.
- No merge to `main` has been made or authorized.

## Question inventory

| Category | Current | Target |
|---|---:|---:|
| Cardiovascular | 72 | 130 |
| Respiratory / Infectious | 48 | 90 |
| Endocrine / Metabolic / Hematology | 48 | 100 |
| GI / Hepatobiliary | 51 | 80 |
| Women's Health / Pregnancy / Pediatrics | 61 | 110 |
| Neurology / Psychiatry | 50 | 80 |
| Musculoskeletal / Rheumatology | 42 | 65 |
| Renal / Genitourinary | 34 | 65 |
| Dermatology / HEENT | 33 | 60 |
| Geriatrics / Prevention / Professional Practice | 31 | 60 |
| Advanced Pharmacology / Medication Safety | 34 | 60 |
| Integrated Multisystem | 26 | 60 |
| Population Health / Screening / Prevention | 40 | 40 |
| **Total** | **570** | **1,000** |

The bank is 57.0% complete; 430 questions remain. These are PrepEd content-development targets, not official board-exam percentages. All 546 existing questions remain `draft`; none is approved for release.

## Certification blueprints

- AANPCB FNP-C: 150 total, 135 scored, 15 simulated pretest; scored domains Assess 43, Diagnose 36, Plan 36, Evaluate 20. The eight published age-group marginal counts total 135. The engine uses a dynamic allocation algorithm to satisfy the domain and age marginals without inventing a domain-by-age cross-tab.
- ANCC FNP-BC: 175 total, 150 scored, 25 simulated pretest; the official 2026 outline lists Assessment 29, Diagnosis 26, Planning 29, Implementation 43, Evaluation 23. Counts total 150; percentages total 99% after rounding.
- PrepEd simulated pretest items are randomly designated practice-bank items, not actual board pretest questions, and are excluded from scored results.
- AANPCB age-group tags use a documented internal convention for practice simulation only; they are not official age cutoffs.

## Structural and automated QA

At the audit baseline:
- All 570 questions parse from the 13 JSON category files.
- All 570 question IDs and all 570 normalized subtopics are unique.
- Metadata authored counts match the category file counts.
- The scanned questions have four distinct A-D options and exactly three distractor explanations mapped to the incorrect option IDs.
- Taxonomy `bodySystems` and `ageGroups` values are non-empty string arrays.
- All current items are `draft`.
- The validator checks question structure, category mapping, answer/distractor mapping, references, review statuses, exam-domain mappings, and blueprint arithmetic.
- The overlap screening script flags repeated normalized subtopics across categories as well as similar stems. A broader manual token-overlap review identified high-confidence near-duplicate learning objectives. The following were rewritten into distinct competencies: normal-colonoscopy interval vs starting age; RSV age 75+ vs adults 50–74 at increased risk; RZV routine age 50+ vs immunosuppression; primary aldosteronism screening vs adrenal incidentaloma follow-up; levothyroxine dose adjustment vs pregnancy monitoring; IDA evaluation vs oral iron dosing; nonvalvular AF anticoagulation vs mechanical-valve anticoagulation; AAA screening vs aneurysm surveillance. Related-but-distinct pairs remain under review. Subsequent new items add HCM treatment and maternal RSV vaccination in subsequent pregnancies. This is a screening aid, not proof that semantic duplicates do not exist.

Latest verified GitHub Actions run before the ANCC blueprint correction: [48416158146](https://github.com/RancorHunter/PrepEd/actions/runs/48416158146) (run 425) — success. The workflow ran `npm run check`; 29 automated tests passed, 0 failed, the overlap screen flagged 0 pairs, and the Playwright Chromium smoke test passed. The overlap screen previously flagged `FNP-IMS-0010` and `FNP-IMS-0018` as a likely near-duplicate pair; `FNP-IMS-0018` was rewritten around a distinct serotonin-toxicity competency. The subsequent run flagged zero pairs. Four hematology/pituitary questions, two pediatric questions (febrile infant 8–21 days and Kawasaki disease), three GI questions (acute severe ulcerative colitis, acute variceal bleeding, and appendicitis imaging during pregnancy), and three cardiovascular questions (ApoB residual-risk assessment, Lp(a) cascade testing, and familial-hypercholesterolemia genetic evaluation) were added in later content batches; all remain `draft`.

A prior failure exposed a test expectation error: attempt totals count repeat attempts, while the missed-question list counts distinct question IDs. The test now derives the expected unique missed count from stored attempts.

## FNP learner experience

- `fnp.html` is linked from the main library and loads the JSON bank through `js/fnp-app.js`.
- Study modes include Question of the Day, Quick 10, Timed Quiz, Missed Questions, Weakest Subject, Level Up, Mock Exam, Bookmarks, Concept Quiz, and Build Your Own.
- Answer choices are shuffled for display while option IDs preserve answer and distractor mapping.
- Feedback shows the correct answer, correct-answer rationale, each distractor explanation, clinical pearl, and references.
- AANPCB and ANCC exam selection is separate.
- Unanswered scored questions are recorded as misses; simulated pretest questions do not enter progress.
- Progress and bookmarks persist in browser LocalStorage only. There is no account sync or cloud database.
- Drafts are excluded in release mode. Use `?preview=drafts` only for internal testing; release mode currently has no questions because no items are approved.
- Automated UI coverage includes the simulated-DOM suite and a real Playwright Chromium smoke test. The browser test verifies bank loading against metadata, Quick 10 answer/feedback display (including all three distractor explanations), bookmark and progress persistence across reload, ANCC mock-exam launch and timer, draft exclusion in release mode, no browser runtime errors, and no horizontal overflow at a 390-pixel mobile viewport. This is an emulated mobile viewport, not a physical-device test; Safari/Firefox cross-browser testing remains outstanding.

## Clinical review and reference currency

Automated validation is not clinical review. No question has been marked clinically reviewed or approved. Each answer, distractor, clinical pearl, and reference must be reviewed against current authoritative guidance before release.

The bank contains 418 distinct reference URLs and 203 reference instances published before 2022. The latest batch adds a 2026 ATA levothyroxine dose-adjustment scenario, a 2025 AUA low-risk microhematuria pathway, a 2025 USPSTF evidence statement on routine caregiver-abuse screening, mild hyperprolactinemia confirmation, the diagnostic sequence for suspected idiopathic intracranial hypertension, cardiac amyloidosis monoclonal-protein screening, and clinical HCM family screening. Twelve new questions were added in recent batches: first-line pharmacotherapy for symptomatic obstructive hypertrophic cardiomyopathy, infant RSV protection when maternal RSV vaccine was received in a prior pregnancy, HCM sudden-death risk reassessment, 2025 Endocrine Society primary aldosteronism screening, and interpretation of normal ammonia in suspected hepatic encephalopathy. A number of reference entries cite guidance published before 2022; age alone does not make a guideline obsolete, but each older citation needs an individual currency check. Specific source maintenance performed during this audit:
- `FNP-APM-0034`: repaired malformed taxonomy and moved the DailyMed warfarin interaction label into the references array. The oral product labeling specifically recommends PT/INR monitoring with warfarin.
- `FNP-PH-0003`: updated the tobacco-cessation reference and rationale to the 2021 USPSTF recommendation.
- `FNP-RI-0041`: clarified the chronic-cough duration and added the 2025 German Respiratory Society cough guideline alongside the ACCP reference.
- `FNP-GPP-0002`: updated the falls assessment reference to NICE NG249 (2025), which replaces CG161.
- `FNP-DH-0005`: updated painful red-eye red-flag guidance to the 2026 AAFP review.
- `FNP-DH-0032`: updated allergic contact dermatitis management to the 2026 EAACI algorithm.
- `FNP-GI-0005`: updated hepatic encephalopathy precipitants to the 2026 ACG guideline.
- `FNP-GI-0034`: updated Crohn disease diagnostics to the 2025 ACG guideline and specified MR enterography preference in a patient younger than 35.
- `FNP-CV-0014`: updated acute pericarditis diagnostic framing to the 2025 ACC consensus.
- `FNP-WHP-0012`: revised postmenopausal bleeding evaluation to the 2026 ACOG update, which now recommends ultrasound plus tissue sampling for most patients.
- `FNP-WHP-0019`: updated emergency contraception options to include the 52-mg levonorgestrel IUD and current 3–5-day oral-method effectiveness counseling, using Society of Family Planning and CDC guidance.
- `FNP-WHP-0057`: updated postpartum thyroiditis guidance to the 2026 ATA pregnancy/postpartum guideline.
- `FNP-PH-0018`: updated intimate partner violence screening to the 2025 USPSTF recommendation.
- `FNP-WHP-0050`: added the 2025 ACOG focused update on nonsurgical postpartum hemorrhage-control devices.
- `FNP-CV-0031`: updated cardiac tamponade/pericardial disease reference to the 2025 ESC myocarditis and pericarditis guideline.
- `FNP-EMH-0021`: the 2008 Endocrine Society Cushing syndrome guideline remains listed on the Society's official guideline page; it was not replaced by a narrower 2026 consensus statement.

These targeted checks do not establish that all 551 questions have been clinically validated. Qualified clinical review remains required.

## Xtool assessment

`RancorHunter/xtool` is a fork of `xtool-org/xtool`, a SwiftPM/Xcode replacement for building, signing, and deploying native iOS apps. PrepEd is currently a browser-based HTML/JavaScript application, so Xtool is not a suitable build or test dependency for the current FNP web experience. The fork was inspected and not modified. It may become relevant if PrepEd later adds a native iOS application.

## Remaining work and release blockers

1. Complete the remaining 430 original FNP questions while maintaining the 13-category targets and separate AANPCB/ANCC mappings.
2. Continue item-by-item clinical and reference-currency review; retain draft status until qualified review is completed.
3. Expand real-browser testing to Safari/Firefox and physical devices; the current automated browser test uses Chromium and a mobile viewport emulation.
4. Recheck all mock exam quotas, scoring, progress persistence, and UI behavior after content changes.
5. Build a reusable certification template only after the FNP product is stable.
6. Do not merge the feature branch into `main` without explicit user approval.
