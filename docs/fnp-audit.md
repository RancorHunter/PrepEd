> **Historical snapshot — superseded.** This audit records the repository as of 2026-12-09. Its counts, branch SHA, test run, and category gaps are not current. For the live inventory and release gate, see [the current project status](project-status.md). The historical findings below are retained for provenance; do not use them as current-state claims.

# PrepEd FNP foundation audit

Audit date: 2026-12-09  
Repository: `RancorHunter/PrepEd`  
Working branch: `feat/fnp-question-bank-foundation`  
Audit baseline commit: `837e92b02057a5a47b4f50ea7a85a1133e55dd75`

## Repository and branch status

- The connected GitHub account has repository push and admin permissions. The FNP work remains isolated on `feat/fnp-question-bank-foundation`; `main` has not been modified or merged.
- The feature branch contains the dedicated FNP page, engines, 13 question files, schema, blueprints, validator, tests, and GitHub Actions workflow.
- The main library links to `fnp.html`. The other certification tiles in the main library remain a prototype and are not part of this FNP release.
- No merge to `main` has been made or authorized.


## Current repository snapshot (2026-12-09)

- Verified feature-branch head: `2e55e981fb08ffebc680e10fafdff6d8100fcb32`.
- The feature branch is 512 commits ahead of `main` and 0 commits behind it; `main` remains unchanged.
- Current inventory: 696 questions across 13 category files; metadata authored counts match file counts; all items are `draft`.
- Static cross-file scan found no duplicate question IDs or exact duplicate stems. All 696 items have four A–D options, one correct-option ID, exactly three distractor explanations mapped to the other options, non-empty clinical pearls, and both exam mappings.
- All 737 reference entries have the required title, organization, HTTP(S) URL shape, integer year, and accessed date. This checks metadata shape only—not URL reachability or whether each citation supports the associated clinical claim.
- Latest workflow run #507 is green; it ran `npm run check` and the Playwright Chromium smoke test. The Node test suite reported 65 passed and 0 failed.
- The overlap screen flags one high-similarity pair: `FNP-APM-0040` (finerenone + clarithromycin) and `FNP-APM-0041` (colchicine + clarithromycin in renal impairment). They address distinct drug-specific interaction mechanisms and remain on the editorial review list.
- The 529 distinct reference URLs are not all independently confirmed reachable or current. The 208 reference instances dated before 2022 require case-by-case currency review.
- The connected `RancorHunter/xtool` repository is a fork of `xtool-org/xtool`, a cross-platform Xcode/Swift Package Manager tool for building and deploying iOS apps. It is not a general-purpose JavaScript/HTML project build tool and is not part of the current PrepEd web-app pipeline. No Xtool files were changed.

## Question inventory

| Category | Current | Target |
|---|---:|---:|
| Cardiovascular | 85 | 130 |
| Respiratory / Infectious | 58 | 90 |
| Endocrine / Metabolic / Hematology | 57 | 100 |
| GI / Hepatobiliary | 61 | 80 |
| Women's Health / Pregnancy / Pediatrics | 73 | 110 |
| Neurology / Psychiatry | 61 | 80 |
| Musculoskeletal / Rheumatology | 54 | 65 |
| Renal / Genitourinary | 48 | 65 |
| Dermatology / HEENT | 41 | 60 |
| Geriatrics / Prevention / Professional Practice | 41 | 60 |
| Advanced Pharmacology / Medication Safety | 41 | 60 |
| Integrated Multisystem | 36 | 60 |
| Population Health / Screening / Prevention | 40 | 40 |
| **Total** | **696** | **1,000** |

The bank is 69.6% complete; 304 questions remain. These are PrepEd content-development targets, not official board-exam percentages. All 696 current questions remain `draft`; none is approved for release.

## Certification blueprints

- AANPCB FNP-C: 150 total, 135 scored, 15 simulated pretest; scored domains Assess 43, Diagnose 36, Plan 36, Evaluate 20. The eight published age-group marginal counts total 135. The engine uses a dynamic allocation algorithm to satisfy the domain and age marginals without inventing a domain-by-age cross-tab.
- ANCC FNP-BC: 175 total, 150 scored, 25 simulated pretest; the current official outline effective October 30, 2026 lists Assessment 26, Diagnosis 25, Planning 29, Implementation 50, Evaluation 20. Counts total 150; percentages total 99% after rounding. The current official PDF, updated April 6, 2026, is `https://www.nursingworld.org/globalassets/study-aids/family-nurse-practitioner-tco_04062026.pdf`.
- PrepEd simulated pretest items are randomly designated practice-bank items, not actual board pretest questions, and are excluded from scored results.
- AANPCB age-group tags use a documented internal convention for practice simulation only; they are not official age cutoffs.

## Structural and automated QA

At the current validation checkpoint:
- All 685 questions parse from the 13 JSON category files.
- All 685 question IDs and all 685 normalized subtopics are unique.
- Metadata authored counts match the category file counts.
- The scanned questions have four distinct A-D options and exactly three distractor explanations mapped to the incorrect option IDs.
- Taxonomy `bodySystems` and `ageGroups` values are non-empty string arrays.
- All current items are `draft`.
- AANPCB eligible question pools currently contain Assess 179, Diagnose 86, Plan 351, and Evaluate 80 questions. ANCC eligible pools currently contain Assessment 171, Diagnosis 84, Planning 109, Implementation 274, and Evaluation 58 questions; each pool exceeds its current scored-domain quota.
- The validator checks question structure, category mapping, answer/distractor mapping, references, review statuses, exam-domain mappings, and blueprint arithmetic.
- The overlap screening script flags repeated normalized subtopics across categories as well as similar stems. A broader manual token-overlap review identified high-confidence near-duplicate learning objectives. The following were rewritten into distinct competencies: normal-colonoscopy interval vs starting age; RSV age 75+ vs adults 50–74 at increased risk; RZV routine age 50+ vs immunosuppression; primary aldosteronism screening vs adrenal incidentaloma follow-up; levothyroxine dose adjustment vs pregnancy monitoring; IDA evaluation vs oral iron dosing; nonvalvular AF anticoagulation vs mechanical-valve anticoagulation; AAA screening vs aneurysm surveillance. Related-but-distinct pairs remain under review. Subsequent new items add HCM treatment and maternal RSV vaccination in subsequent pregnancies. This is a screening aid, not proof that semantic duplicates do not exist.

[GitHub Actions run 509](https://github.com/RancorHunter/PrepEd/actions/runs/48446339273) passed after the 2026 source refresh: 66 tests passed, 0 failed, and the Playwright Chromium smoke test passed. The low-risk diverticulitis vignette was then further clarified with short-segment imaging, no fluid collection, and a low CRP; the current commit's workflow must verify that final clarification. The workflow includes JavaScript syntax checks, schema/metadata validation, simulated-DOM tests, and a real Chromium smoke test. All new content remains `draft`.

A prior failure exposed a test expectation error: attempt totals count repeat attempts, while the missed-question list counts distinct question IDs. The test now derives the expected unique missed count from stored attempts.

## FNP learner experience

- `fnp.html` is linked from the main library and loads the JSON bank through `js/fnp-app.js`.
- Study modes include Question of the Day, Quick 10, Timed Quiz, Missed Questions, Weakest Subject, Level Up, Mock Exam, Bookmarks, Concept Quiz, and Build Your Own. Concept Quiz uses an inline search field rather than a blocking browser prompt.
- Answer choices are shuffled for display while option IDs preserve answer and distractor mapping.
- Feedback shows the correct answer, correct-answer rationale, each distractor explanation, clinical pearl, and references.
- AANPCB and ANCC exam selection is separate.
- Unanswered scored questions are recorded as misses; simulated pretest questions do not enter progress.
- Progress and bookmarks persist in browser LocalStorage only. There is no account sync or cloud database.
- Drafts are excluded in release mode. Use `?preview=drafts` only for internal testing; release mode currently has no questions because no items are approved.
- Automated UI coverage includes the simulated-DOM suite and a real Playwright Chromium smoke test. The browser test verifies bank loading against metadata, Quick 10 answer/feedback display (including all three distractor explanations), bookmark and progress persistence across reload, ANCC mock-exam launch and timer, draft exclusion in release mode, no browser runtime errors, and no horizontal overflow at a 390-pixel mobile viewport. This is an emulated mobile viewport, not a physical-device test; Safari/Firefox cross-browser testing remains outstanding.

### Additional source checks in this update
- `FNP-GI-0010` and `FNP-GI-0018`: diverticulitis imaging and selective-antibiotic content refreshed against the 2026 ACG Colonic Diverticulitis guideline; the low-risk case now states the clinical features supporting outpatient care without routine antibiotics.
- `FNP-WHP-0010`: average-risk cervical screening ages 30–65 refreshed against the 2026 HRSA/WPSI recommendation and ACOG Committee Statement No. 28, including patient-collected hrHPV intervals.
- `FNP-EMH-0026`: thyroid-storm treatment sequence cross-checked against the 2026 joint ETA/BTA/Society for Endocrinology consensus; the vignette now specifies hemodynamic stability and the rationale flags beta-blocker caution in heart failure or shock.
- `FNP-RGU-0038`: risk-based nephrology referral uses KDIGO 2024's 5-year KFRE 3%–5% practice point.
- `FNP-RGU-0039`: nondialysis CKD iron-initiation thresholds were checked against KDIGO 2026 Recommendation 2.3.
- `FNP-RGU-0040`: dialysis ESA initiation range and adult hemoglobin ceiling were checked against KDIGO 2026 Recommendations 3.2.1 and 3.3.1.
- `FNP-RGU-0041`: recurrent stone fluid target was checked against the EAU Urolithiasis guideline's strong recommendation for 24-hour urine volume above 2.5 L.

## Clinical review and reference currency

Automated validation is not clinical review. No question has been marked clinically reviewed or approved. Each answer, distractor, clinical pearl, and reference must be reviewed against current authoritative guidance before release.

The bank contains 527 distinct reference URLs and 735 reference instances, 211 of which were published before 2022. Since the 558-question baseline, 138 additional original questions have been added across hematology/pituitary, pediatrics, GI, cardiovascular, respiratory, renal, neurology, musculoskeletal, dermatology/HEENT, geriatrics, advanced pharmacology, and integrated multisystem topics. These additions remain `draft`. A number of reference entries cite guidance published before 2022; age alone does not make a guideline obsolete, but each older citation needs an individual currency check. Specific source maintenance performed during this audit:
- `FNP-MSK-0052`: MRI-first imaging for suspected axial spondyloarthritis checked against the 2025 EULAR imaging update published in 2026.
- `FNP-MSK-0053`: individualized aerobic and strengthening activity checked against the 2025 EULAR physical-activity update published in 2026.
- `FNP-MSK-0054`: biologic escalation for persistent enthesitis in psoriatic arthritis checked against the 2023 EULAR PsA recommendations.
- `FNP-MSK-0020` and `FNP-MSK-0049` through `FNP-MSK-0051`: initial DMARD selection, treat-to-target monitoring, biologic/JAK escalation, and tapering after remission checked against the 2025 EULAR RA recommendations published in 2026.
- `FNP-NP-0056` through `FNP-NP-0058`: pre-thrombolysis blood-pressure threshold, permissive hypertension when reperfusion is not planned, and posterior-circulation stroke recognition checked against the 2026 AHA/ASA acute ischemic stroke guideline.
- `FNP-IMS-0001` and `FNP-IMS-0032` through `FNP-IMS-0034`: sepsis recognition, 30 mL/kg initial fluid strategy, balanced crystalloids, peripheral norepinephrine, and serial perfusion assessment checked against the 2026 Surviving Sepsis Campaign guideline.
- `FNP-IMS-0016`: normalized the taxonomy subtopic to a concise learning objective.
- `FNP-WHP-0070`: universal first-prenatal-visit syphilis screening checked against the 2025 USPSTF final recommendation.
- `FNP-WHP-0071`: infant RSV monoclonal antibody eligibility and the 14-day maternal-vaccination interval checked against CDC 2025 guidance.
- `FNP-WHP-0072`: penicillin desensitization and treatment of syphilis in pregnancy checked against CDC STI treatment guidance.
- `FNP-GPP-0037`: CDC 2026 RSV eligibility for adults aged 50–74 with increased risk checked against current adult RSV vaccine guidance.
- `FNP-GPP-0038`: preferred influenza vaccine formulations for adults aged 65+ checked against CDC 2026 clinical considerations.
- `FNP-GPP-0039`: osteoporosis screening criteria checked against the 2025 USPSTF final recommendation.
- `FNP-CV-0076` and `FNP-CV-0077`: ACS transfusion and early beta-blocker recommendations checked against the 2025 ACC/AHA ACS guideline.
- `FNP-CV-0078`: potassium-based salt substitute safety in CKD and with potassium-retaining medications checked against the 2025 AHA/ACC hypertension guideline.
- `FNP-RGU-0021`: updated dietary kidney-stone prevention support to the 2026 AUA medical-management guideline.
- `FNP-RGU-0045`: lupus-nephritis biopsy threshold checked against the 2024 ACR guideline published in 2025.
- `FNP-RGU-0046`: pregnancy stone-imaging sequence checked against the 2026 EAU guideline.
- `FNP-RGU-0047`: thiazide laboratory-monitoring intervals checked against the 2026 AUA guideline.
- `FNP-APM-0037`: HLA-B*58:01 screening and allopurinol hypersensitivity risk checked against the 2020 ACR gout guideline.
- `FNP-APM-0038`: HLA-B*15:02-associated carbamazepine/oxcarbazepine severe cutaneous adverse-reaction risk checked against 2026 pharmacogenetic and FDA resources.
- `FNP-APM-0039`: CYP2C19 poor-metabolizer clopidogrel recommendations after ACS/PCI checked against the 2022 CPIC update.
- `FNP-EMH-0054`: myxedema-coma recognition and early hydrocortisone/IV thyroid-hormone treatment checked against the 2026 joint endocrine-society consensus.
- `FNP-EMH-0055`: severe hypercalcemia-of-malignancy treatment and 48–72-hour calcitonin limit checked against the 2023 Endocrine Society guideline.
- `FNP-NP-0053`: basilar-artery thrombectomy selection criteria checked against the 2026 AHA/ASA acute ischemic stroke guideline.
- `FNP-NP-0054`: IVIG/plasma-exchange treatment windows and corticosteroid recommendation checked against the 2023 EAN/PNS GBS guideline.
- `FNP-NP-0055`: lecanemab MRI schedule checked against the 2025 FDA safety communication and current 2026 prescribing information.
- `FNP-GI-0056`: HBeAg-negative chronic hepatitis B treatment and monitoring checked against the 2025 AASLD/IDSA guideline published in 2026.
- `FNP-GI-0057` and `FNP-GI-0058`: EoE diagnostic threshold, biopsy sampling, and first-line treatment choices checked against the 2025 ACG guideline.
- `FNP-DH-0037`: DRESS recognition and immediate culprit-drug withdrawal checked against the 2024 international Delphi consensus.
- `FNP-DH-0038`: confirmatory testing before oral treatment of onychomycosis checked against the 2025 AAFP review.
- `FNP-DH-0039`: simultaneous close-contact treatment and environmental control for scabies checked against CDC 2024 guidance.
- `FNP-IMS-0029`: HHS diagnostic pattern and fluid-first treatment sequence checked against the 2024 multi-society hyperglycemic-crisis consensus report.
- `FNP-IMS-0030`: tumor-lysis recognition and emergency risk checked against the 2025 British Society for Haematology guideline.
- `FNP-IMS-0031`: febrile-neutropenia threshold and prompt empiric antibiotic timing checked against the ASCO/IDSA guideline.
- `FNP-MSK-0004` and `FNP-MSK-0031`: updated osteoarthritis treatment references to the 2026 ACR guideline.
- `FNP-MSK-0019`: added the 2026-published EULAR GCA/PMR recommendations, including urgent specialist assessment.
- `FNP-MSK-0046` through `FNP-MSK-0048`: GLP-1 use in knee OA with obesity, selected erosive hand OA methotrexate use, and IL-6 receptor inhibition in relapsing PMR checked against the 2026 ACR and EULAR guidance.
- `FNP-RI-0053` through `FNP-RI-0056`: adult CAP lung-ultrasound, antibiotic-duration, and corticosteroid questions checked against the 2025 ATS guideline. The recommendations are conditional where indicated and are not represented as ATS/IDSA joint guidance.
- `FNP-MSK-0013`: replaced a 2012 OA citation with NICE 2022 and VA/DoD 2026 guidance on clinical assessment and hip examination.
- `FNP-MSK-0021`: updated the PMR starting prednisone range from the superseded 2015 recommendation to the 2025 EULAR recommendations published in 2026 (15–25 mg/day).
- `FNP-WHP-0050`: added the WHO 2025 first-response postpartum hemorrhage bundle to the ACOG references.
- `FNP-RI-0041`: removed the superseded 2006 ACE-inhibitor cough reference; retained the 2025 German Respiratory Society guideline.
- `FNP-EMH-0015`: replaced the 2013 iron-deficiency citation with the 2025 AAFP review and specified ferritin 8 ng/mL to remove ambiguity.
- `FNP-DH-0023`: replaced the 2016 SJS/TEN reference with the 2024 S3 guideline, valid through 2027.
- `FNP-NP-0025`: updated essential-tremor treatment support to the 2025 International Essential Tremor Foundation advisory.
- `FNP-WHP-0009`: updated the gestational-diabetes screening source to ACOG's 2024 Clinical Practice Update, which supersedes Practice Bulletin No. 190.
- `FNP-WHP-0067` through `FNP-WHP-0069`: early pregestational-diabetes testing, postpartum OGTT timing, and the inpatient postpartum OGTT alternative checked against ACOG's 2024 update.
- `FNP-GPP-0033`: removed the retired 2018 AAN MCI guideline and replaced it with current Alzheimer's Association primary-care evaluation guidance, the 2025 AAFP primary-care review, and WHO 2026 cognitive-health recommendations.
- `FNP-GPP-0034`: benzodiazepine taper pace and monitoring checked against the 2025 joint ASAM guideline.
- `FNP-GPP-0035` and `FNP-GPP-0036`: 4Ms and fall-risk-screening content checked against AAFP's 2026 age-friendly geriatric assessment review and IHI's 4Ms framework.
- `FNP-RGU-0042`: two consecutive 24-hour urine collections and timing of specific metabolic evaluation checked against the 2026 EAU Urolithiasis guideline.
- `FNP-RGU-0043`: nephrology referral for unexplained AKI with hematuria and proteinuria checked against NICE NG148.
- `FNP-RGU-0044`: poststreptococcal glomerulonephritis timing and clinical findings checked against CDC 2025 guidance.
- `FNP-RGU-0011`: replaced the 2016 prostatitis citation with the 2024 AAFP review and 2026 EAU urological-infections guideline; clarified that prostate massage is not recommended in suspected acute bacterial prostatitis.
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

- `FNP-CV-0079` and `FNP-CV-0080`: normoxic ACS oxygen use checked against the 2025 ACC/AHA ACS guideline; reassessment of long-term beta-blocker therapy checked against the 2023 chronic coronary disease guideline and metoprolol taper instructions checked against DailyMed.
- `FNP-EMH-0056` and `FNP-EMH-0057`: continuation of SGLT2 inhibitor therapy as eGFR falls below 20 and GLP-1 receptor agonist use in diabetic CKD checked against the 2026 ADA Standards of Care.
- `FNP-GI-0059`: EoE response assessment with symptoms, endoscopy, and histology checked against the 2025 ACG guideline.
- `FNP-NP-0059` and `FNP-NP-0060`: post-thrombectomy blood-pressure strategy and avoidance of intensive glucose targets checked against the 2026 AHA/ASA acute ischemic stroke guideline.
- `FNP-RI-0057` and `FNP-RI-0058`: antibiotic decisions in viral-positive outpatient CAP and minimum duration for clinically stable nonsevere inpatient CAP checked against the 2025 ATS guideline.
- `FNP-GPP-0040`: exercise interventions for community-dwelling older adults at increased fall risk checked against the 2024 USPSTF recommendation.
- `FNP-WHP-0073`: acute treatment timing and immediate-release oral nifedipine for postpartum severe hypertension without IV access checked against ACOG Committee Opinion 767.
- `FNP-DH-0040` and `FNP-DH-0041`: proactive intermittent topical corticosteroid maintenance and roflumilast cream use in adult atopic dermatitis checked against the AAD topical-therapy guideline and 2025 focused update.
- `FNP-RGU-0048`: potassium monitoring after finerenone initiation checked against KDIGO 2024 and current DailyMed prescribing information.
- `FNP-APM-0040` and `FNP-APM-0041`: finerenone with strong CYP3A4 inhibitors and colchicine with clarithromycin in renal impairment checked against current DailyMed prescribing information. The overlap tool flags this pair because both involve CYP3A4 inhibitor interactions; manual review found distinct drugs, contraindication contexts, and clinical risks, so they remain related-but-distinct rather than duplicate questions.

These targeted checks do not establish that all 685 questions have been clinically validated. Qualified clinical review remains required.

## Development tool assessment

- `RancorHunter/xtool` is a fork of `xtool-org/xtool`, a SwiftPM/Xcode replacement for building, signing, and deploying native iOS apps. PrepEd is currently a browser-based HTML/JavaScript application, so Xtool is not a suitable build or test dependency for the current FNP web experience. The fork was inspected and not modified. It may become relevant if PrepEd later adds a native iOS application.
- `RancorHunter/rea` is the reverse-engineering project used as a reference for the original app shell. It is not the PrepEd application and was not modified.

## Remaining work and release blockers

1. Complete the remaining 315 original FNP questions while maintaining the 13-category targets and separate AANPCB/ANCC mappings.
2. Continue item-by-item clinical and reference-currency review; retain draft status until qualified review is completed.
3. Expand real-browser testing to Safari/Firefox and physical devices; the current automated browser test uses Chromium and a mobile viewport emulation.
4. Recheck all mock exam quotas, scoring, progress persistence, and UI behavior after content changes.
5. Build a reusable certification template only after the FNP product is stable.
6. Do not merge the feature branch into `main` without explicit user approval.
