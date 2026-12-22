# PrepEd — Project Status

**Status date:** 2026-12-22 (last successful full QA `50918608827`; follow-up runs `50939993656` and `50940822635` exposed stale reference-audit assertions; run `50941112388` exposed the pre-2022 CMC count mismatch. All identified assertions and audit metrics have since been corrected; current-head validation is pending.)  
**Active integration branch:** `chore/fnp-content-plan-integration`  
**Integration base:** `feat/barkley-prep-foundation`

## Certification inventory and learner availability

| Certification | Authored bank | Standard-session available | Notes |
|---|---:|---:|---|
| AANPCB FNP-C | 1,084 | 1,065 | Shared FNP bank; AANPCB-specific mapping |
| ANCC FNP-BC | 1,084 | 1,065 | Same FNP questions; independent ANCC mapping |
| AACN CMC | 1,026 | 1,026 | Separate CMC bank |
| Barkley Prep | 550 | 550 | Separate Barkley bank and progress namespace |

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
- Content Plan category counts show the complete authored inventory by category. The bank-availability metric separately reports the questions eligible for standard learner sessions.

FNP review-status counts: 1,065 `clinically_reviewed`, 18 `pending_clinical_review`, and 1 `draft`.

FNP reference inventory: 1,239 instances, 754 normalized URL groups, 315 pre-2022 reference instances, 0 missing years, and 0 missing URLs; 195 source groups / 250 reference instances remain in the individual currency-review queue. Current full-bank inventory: `data/fnp/reference-audit-current.json`. The prior `data/fnp/reference-audit.json` is retained as a historical 800-question snapshot. Older sources remain queued for individual currency checks. The remaining FNP currency queue is 195 pending source groups covering 250 reference instances.

## AACN CMC bank

| AACN CMC domain | Questions | Official exam weight |
|---|---:|---:|
| I. Cardiovascular Conditions | 207 | 21% |
| II. Non-Cardiovascular Conditions | 209 | 21% |
| III. Therapeutic Interventions | 459 | 44% |
| IV. Monitoring and Diagnostics | 151 | 14% |
| **Total** | **1,026** | **100%** |

Repository integrity:
- 1,026 sequential, unique IDs CMC-0001 through CMC-1026 across 21 batches.
- All 1,026 records have `clinicalReviewStatus: evidence_based_verified` and `authoringStatus: complete_draft`.
- All records are eligible for standard CMC study sessions under the current certification registry.
- Four domain counts reconcile with `data/cmc/blueprint.json`.
- Four answer choices, correct key, rationale, three distractor explanations, clinical pearl, and references are validated through the learner adapter.

CMC reference inventory:
- 1,109 reference instances across 347 normalized URL groups and 305 pre-2022 references.
- 311 references dated before 2022.
- 0 references missing a publication year.
- 0 references missing a URL.
- 1,026 questions with reference metadata.
- Inventory manifest: `data/cmc/reference-audit.json`; detailed shards: `data/cmc/reference-audit-batches-001-010.json` and `data/cmc/reference-audit-batches-011-021.json`.
- Publication years were checked against publisher/PubMed records where missing. Older references remain individually queued for currency review. The remaining CMC currency queue is 127 pending normalized source groups covering 218 reference instances.

CMC duplicate/near-duplicate screen (full 1,026-question bank): the latest full-bank screen (run 50914619677) found 0 exact normalized-stem pairs and 17 similarity candidates. CMC-0145 was revised to distinguish high ScvO₂ with persistent hyperlactatemia in septic shock from the low SvO₂ interpretation in CMC-0048; that pair no longer appears as a similarity candidate. The 17 remaining candidates were retained as distinct objectives. High textual similarity can reflect complementary recognition, diagnosis, treatment, or monitoring questions; preserve distinct objectives. The previous exact-stem pairs CMC-0275/CMC-0344 and CMC-0288/CMC-0343 were revised, and no longer appear as exact stems in that screen. The screen uses normalized-stem token Jaccard similarity and is not a substitute for comparing clinical objectives, answer keys, and rationales.

The 2026-12-15 cross-batch duplicate audit is a **pre-remediation baseline** for the 1,000-question bank. The 2026-12-16 rebalancing report rewrote selected later questions while preserving IDs and blueprint allocation. The current 17-candidate screen is the post-remediation baseline; all 17 candidates were adjudicated and retained as distinct objectives. See `docs/cmc-duplicate-audit-2026-12-21.md`.

## Application availability and certification selector

The integration branch's certification selector contains:
1. AANPCB FNP-C — 1,065 standard-session questions.
2. ANCC FNP-BC — 1,065 standard-session questions.
3. AACN CMC — 1,026 standard-session questions.
4. Barkley Prep — 550 standard-session questions.

The app exposes nine study modes: Question of the Day, Quick 10, Timed Quiz, Missed Questions, Weakest Subject, Build Your Own, Level Up, Mock Exam, and Concept Quiz. Content Plan category counts now use the same review-status eligibility as standard question selection, so displayed counts no longer include questions unavailable in standard sessions.

## Automated QA

- Main checks include FNP question validation, CMC validation, unit tests, static build, and browser smoke tests.
- CMC validation reports pre-2022 references as currency-review warnings and missing publication years as warnings.
- Dedicated hosted-preview browser workflow: `.github/workflows/preview-smoke.yml`, triggered on pushes, manually, and on a six-hour schedule. It runs the full browser suite against the Render preview after waiting for availability.
- Latest full question-bank validation: [50918608827](https://github.com/RancorHunter/PrepEd/actions/runs/50918608827) passed, including FNP/CMC validation, unit tests, overlap artifacts, clinical-review inventory generation, static build, and real-browser regression. Hosted preview verification: [50918600441](https://github.com/RancorHunter/PrepEd/actions/runs/50918600441) passed certification selectors, category/domain counts, question loading and feedback, keyboard operation, storage recovery, and mobile layout checks.

## Branches and deployment

- Integration branch: `chore/fnp-content-plan-integration`.
- Intended PR base: `feat/barkley-prep-foundation`. The integration branch was created from this base; keep the review path through a PR and do not merge until current checks and hosted-preview verification are green.
- Separate Render preview: [preped-integration-preview.onrender.com](https://preped-integration-preview.onrender.com).
- Preview service builds the integration branch using `npm run check && npm run build:static`.
- Production was not changed by this integration work.
- The separate preview is auto-deployed from the integration branch. Hosted browser smoke tests passed on content commit `2a26e81eb1520c6c9f41fe7a295a11bec9e85555`.

## Priority queue

1. Continue CMC duplicate surveillance; the current 1,026-question screen has 0 duplicate IDs, 0 exact-stem pairs, and 17 similarity candidates retained as distinct objectives.
2. Complete the remaining currency checks for 138 CMC normalized source groups (233 pending reference instances) and 207 FNP source groups (264 pending reference instances); prioritize high-impact guidelines and update only sources confirmed superseded or outdated.
3. Maintain the FNP duplicate/near-duplicate screen; the latest full-bank screen found 0 exact duplicates and 0 similarity candidates.
4. Verify current integration CI and hosted-preview browser run; confirm all four certification selectors, bank counts, question loading, scoring, and persistence.
5. Prepare and review the integration PR against `feat/barkley-prep-foundation`.
6. Continue mobile viewport, keyboard accessibility, and storage-failure/recovery regression coverage as new defects or gaps are identified.

Counts in this report are repository inventory counts, not blueprint authoring targets. Unique questions and stable IDs are preserved.


CMC reference currency checks: the 2021 ESC heart-failure guideline remains the base source with selected recommendations updated by the 2023 focused update; 2015 ESC pericardial guidance was replaced by the 2025 ESC myopericardial guideline; the 2019 ESPEN ICU nutrition source was replaced by the 2023 partial revision; and the 2017 ARDS/NMBA material was updated with 2024 ATS and 2026 SCCM guidance where applicable.


## Reference currency checks completed — 2026-12-21

- CMC: reviewed KDIGO AKI (2012; 2026 update remains a public-review draft), ISTH TTP (2025 focused update), AASLD ascites/SBP (2024 ADQI/ICA HRS-AKI consensus), UKKA hyperkalemia (2023), ACC/AHA valvular disease (2020), AHA/ACC chest pain (2021), ESC pacing (2021), Endocrine Society primary adrenal insufficiency (2016), and ACC anticoagulant-bleeding guidance (2020). Source-specific status and related-update metadata are recorded in the audit shards. Remaining queue: 127 pending normalized source groups (218 reference instances).
- FNP: reviewed ACOG gestational hypertension/preeclampsia (2020 with 2024 focused update), BSG iron-deficiency anemia (2021 page reviewed 2026), ACR gout (2020), ACC/AHA valvular disease (2020), Endocrine Society primary adrenal insufficiency (2016), AHA/ACC chest pain (2021), USPSTF AAA screening (2019), ACG colorectal screening (2021), ACG upper-GI bleeding (2021 page reviewed 2026), and ATA thyroid-nodule guidance (2015). The 2017 ATA pregnancy guideline was superseded for the linked question by the 2026 ATA pregnancy guideline. Remaining queue: 195 pending source groups (250 reference instances).
- Remaining older references stay flagged for individual currency review; publication age alone is not treated as proof of supersession.


## Additional reconciliation notes

- CMC now contains 1,026 questions rather than 1,025 because CMC-1026 was added to cover the explicit 2026 blueprint topic of pleural chest-tube air-leak troubleshooting. It is a distinct objective, mapped to Therapeutic Interventions, and passes the CMC adapter and blueprint-coverage checks.
- The original `RancorHunter/CMC-Question-Transfer` repository was not visible in the connected GitHub installation during this audit. The current CMC inventory figures are verified against the 21 batch files in PrepEd; a source-to-source reconciliation remains blocked until that repository is accessible.
- FNP-EMH-0025 no longer cites the retired 2014 Endocrine Society PPGL guideline; its reference and audit entry now point to the 2025 Japan Endocrine Society PPGL guideline.

- FNP-APM-0030 now cites the 2026 FDA azithromycin label; FNP-EMH-0040 uses the 2024 AAP sickle-cell fever guidance for the tested pediatric triage decision.

- CMC-0567 now includes 2023 EULAR/ACR early-recognition points to consider and the 2024 adult HiHASC consensus guideline alongside the historical HLH-2004 criteria.

- CMC reference currency reconciliation now counts 127 unique pending normalized source groups (218 reference instances); repeated source URLs across the two question-ID shards are counted once in the project-level queue.


- PPGL currency reconciliation: removed the formally retired 2014 Endocrine Society guideline from FNP-EMH-0819, CMC-0544, and CMC-0713; affected questions now cite the 2025 Japan Endocrine Society PPGL guideline (published online October 2025; 2026 issue). Updated queues: FNP 195 source groups / 250 instances; CMC 128 source groups / 216 instances. The CMC reference inventory now contains 347 unique normalized URLs and 304 pre-2022 instances; FNP has 315 pre-2022 instances.


- Additional reference checks: IDSA's 2019 asymptomatic-bacteriuria guideline and Endocrine Society's 2018 testosterone guideline remain listed on their professional pages; the latter was supplemented in FNP-EMH-0987 with the Society's 2026 statement. The 2014 ESE hyponatraemia guideline remains listed on the ESE professional page; no formal replacement was identified. Updated queues: FNP 195 / 250; CMC 127 / 218 source groups / reference instances.


- ATA hyperthyroidism source check: the ATA professional index still lists the 2016 adult hyperthyroidism guideline; FNP-EMH-0026 additionally cites the 2026 multi-society thyroid-storm consensus. The FNP pending queue is now 201 groups / 256 instances. The 2026 ESE/ERA hyponatraemia guideline located in public search is a draft for professional review, not a final replacement; CMC's 2014 source remains in place pending publication of the final update.


- Additional checks: EULAR CPPD diagnosis/management sources remain current for their tested objectives; CMC's 2011 IDSA neutropenia and 2018 ASCO/IDSA outpatient neutropenia pages remain the currently listed joint/IDSA guidance. Updated queues: FNP 195 / 250 and CMC 127 / 218.


- Validation follow-up: workflow run 50939993656 on earlier commit `f75ab86d` failed two audit assertions (CMC expected 350 URLs instead of the reconciled 349; FNP expected 1,238 references instead of the reconciled 1,239). The CMC test constants and FNP audit total were corrected afterward. A second run, 50941112388, then exposed an outdated CMC pre-2022 count (308 in the audit versus 305 in raw questions); the audit shards and summary were reconciled to the raw bank, and CMC-0409's superseded 2020 reference was replaced with 2025 guidance. A fresh full validation and hosted browser run is still required before merging.


- CMC-0117 source correction: removed the archived 2009 IDSA catheter-infection guideline; the 2024 IDSA/ASM microbiology-laboratory guide directly supports paired catheter/peripheral blood cultures and differential time-to-positivity. Current CMC reference inventory is 1,109 instances / 347 normalized URL groups / 304 pre-2022 instances; pending queue 130 groups / 222 instances.


- CMC-0409 now cites the 2025 multisociety adult congenital heart disease guideline for Ebstein anomaly; the 2020 ESC ACHD reference was removed. FNP-APM-0034's CHEST 2012 INR-management source was checked against the later CHEST compendium and remains applicable; the 2022 CHEST update is perioperative only. Updated queues: FNP 195 / 250; CMC 127 / 218.


- Additional currency checks: EULAR's 2017 fibromyalgia management recommendations remain the latest EULAR management guidance identified; ASH's official HIT guideline page records a 2022 review and a decision to continue monitoring rather than revise or retire the 2018 guideline. Updated queues: FNP 195 / 250; CMC 127 / 218.


- NASS lumbar spinal stenosis source check: the official NASS index still lists the 2011 stenosis-specific guideline; the 2021 low-back-pain guideline is separate and does not replace it. FNP currency queue: 195 groups / 250 instances.


- ESC SVT guideline check: the official ESC page still lists the 2019 SVT guideline and no newer SVT replacement is identified in its current publication schedule. CMC queue: 128 source groups / 219 instances.


- CMC ATA hyperthyroidism guideline check: the ATA professional index still lists the 2016 adult hyperthyroidism guideline; the 2026 thyroid-storm consensus is supplementary rather than a replacement. CMC queue: 128 groups / 216 reference instances.


- Current reconciled queues as of the latest integration head: FNP 195 source groups / 250 reference instances; CMC 128 source groups / 216 reference instances. The current-head `npm run check` stage passed in workflow 50942533928; the real-browser regression stage is still running.


## December 21–22, 2026 follow-up

- Full current-head validation workflow `50942655419` completed successfully, including question-bank/reference/unit checks, FNP and CMC overlap artifact generation, review-inventory upload, and real-browser regression.
- Hosted preview smoke workflow `50942655367` also passed certification-selector, question-count, question-loading, and mobile-layout checks.
- FNP older-source currency queue after this audit pass: **192 unique source groups / 240 reference instances**. Three groups were reviewed and moved out of the pending queue: 2014 joint hyponatraemia guideline (the successor remains an unpublished draft), ACOG Practice Bulletin 193 for tubal ectopic pregnancy (reaffirmed 2025), and ACR 2021 rheumatoid arthritis guideline (still the latest ACR RA treatment guideline listed).
- CMC older-source currency queue remains **128 unique source groups / 216 reference instances**; the 1,109 reference instances, 347 normalized URL groups, and 304 pre-2022 instances remain reconciled.
- Integration PR #5 remains draft and unmerged pending completion of the remaining source-by-source currency queue and final integration review.


### Latest source-currency queue — December 22, 2026
- FNP: **189 pending source groups / 231 reference instances** (1,239 total reference instances; 754 normalized URLs; 315 pre-2022 instances).
- CMC: **127 pending source groups / 203 reference instances** (1,109 total reference instances; 347 normalized URLs; 304 pre-2022 instances).
- Additional FNP checks completed for ESE hyponatraemia, ACOG ectopic pregnancy, ACR rheumatoid arthritis, AASM OSA diagnostic testing, AAD melanoma, and USPSTF colorectal screening. CMC ELSO anticoagulation guideline listing checked.

- FNP-APM-0026 received a supplementary 2025 nationwide cohort reference; FNP inventory is now **1,240 references / 755 normalized URLs / 315 pre-2022 references**, with 189 pending groups / 231 pending instances.


### December 22 source-review continuation
- FNP: **184 pending source groups / 219 reference instances**; total **1,240 references / 755 normalized URLs / 315 pre-2022**. Reviewed the focused 2025/2026 ATS CAP update and the 2025 ACOG postpartum-hemorrhage device update; retained the older base guidelines for unaffected clinical scopes.
- CMC: **127 pending source groups / 203 reference instances** remains the deduplicated pending inventory across the two audit shards. Shard files contain duplicate URL records across question ranges, so their raw source-entry count must not be mistaken for unique URL-group count.
- The 2026 ATS noninvasive respiratory-support guideline was identified as a potential update to the 2017 ERS/ATS NIV source group. Question-level mapping is still being inspected before changing CMC references or rationales.
