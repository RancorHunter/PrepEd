# PrepEd — Current Project Status

**Status date:** 2026-12-22  
**Integration branch:** `chore/fnp-content-plan-integration`  
**Integration PR:** [#5](https://github.com/RancorHunter/PrepEd/pull/5) — open, draft, unmerged  
**Production:** unchanged; no deployment performed.

## Supported certification products

PrepEd currently supports four real products. The imported 36-card focused-test catalog was placeholder UI from the reverse-engineered application and has been removed. It was not a set of 36 built or supported certification exams.

| Product | Authored question bank | Current standard/release status |
|---|---:|---|
| AANPCB FNP-C | 1,084 shared FNP questions | 1,065 clinically reviewed questions available to standard sessions |
| ANCC FNP-BC | 1,084 shared FNP questions | Separate ANCC mapping; 1,065 clinically reviewed questions available to standard sessions |
| AACN CMC | 1,026 | 1,026 evidence-based-verified records |
| Barkley Prep | 550 | Separate question bank; content retains draft status |

AANPCB and ANCC share the same FNP source bank but use independent blueprint/domain mappings, eligibility rules, exam configurations, and progress namespaces. CMC and Barkley use their own banks and mappings.

## FNP Content Plan and section navigation

All 13 FNP category files were counted against actual question records and their taxonomy assignments. The Content Plan displays one authored total per category (not a target/actual ratio). Each category is a keyboard-accessible clickable control that opens a section-specific study session.

| FNP category | Authored questions |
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

FNP review/availability status is separate from authored totals:

- Clinically reviewed: **1,065**
- Pending clinical review: **18**
- Draft: **1**
- Release-approved: **0**

The 19 pending/draft questions are excluded from standard FNP sessions. The category's displayed count remains the actual authored question count.

Each FNP section has an independent saved session and question position. Switching sections preserves the other section's position; reload restores the last active section. CMC domains and Barkley subjects also have clickable section navigation. Progress is stored in browser local storage, scoped by certification and section.

## CMC inventory

CMC contains 1,026 unique sequential IDs (CMC-0001 through CMC-1026) across 21 batches.

| AACN CMC domain | Questions | Blueprint weight |
|---|---:|---:|
| I. Cardiovascular Conditions | 207 | 21% |
| II. Non-Cardiovascular Conditions | 209 | 21% |
| III. Therapeutic Interventions | 459 | 44% |
| IV. Monitoring and Diagnostics | 151 | 14% |
| **Total** | **1,026** | **100%** |

All 1,026 records are marked `evidence_based_verified` in the current inventory. This is not a release-approval status.

## Reference inventory and currency queue

The canonical manifests are `data/fnp/reference-audit-current.json`, `data/cmc/reference-audit.json`, and their CMC detail shards.

| Bank | Reference instances | Normalized URL groups | Pre-2022 instances | Pending source groups | Pending reference instances |
|---|---:|---:|---:|---:|---:|
| FNP | 1,240 | 750 | 312 | 147 | 174 |
| CMC | 1,126 | 349 | 290 | 67 | 98 |

Older publication dates are not, by themselves, proof that a source is obsolete. The remaining source groups require question-objective-specific currency checks. Missing publication years and URLs are zero in both current manifests.

Recent CMC corrections include:
- Replacing the 2021 ESC heart-failure guideline references in CMC-0189, CMC-0234, and CMC-0500 after the 2026 ESC heart-failure guideline was published. CMC-0189 now uses the 2022 AHA/ACC/HFSA guideline; CMC-0234 retains its AHA guideline; CMC-0500 retains the 2023 EACVI lung-ultrasound consensus. The 2026 ESC guideline was not embedded in the app because its official terms require a formal license for use in software.
- Merging duplicate normalized AHA 2017 hospital ECG-monitoring source records while preserving the separate 2009 AHA/ACCF/HRS ECG-standardization source.
- Confirming that ELSO continues to list the 2021 adult VV-ECMO respiratory-failure guideline; no newer ELSO replacement was identified.
- Retaining the 2017 ERS/ATS NIV guideline for cardiogenic pulmonary-edema questions CMC-0014 and CMC-0140. The 2026 ATS update was mapped to COPD-related hypercapnic respiratory-failure questions CMC-0213 and CMC-0334, where it is directly relevant.

## Application architecture and study modes

The application is a static HTML/CSS/JavaScript application. The selected certification supplies its own content, blueprint mappings, eligibility, exam settings, and progress namespace.

The nine shared study modes are:
1. Question of the Day
2. Quick 10
3. Timed Quiz
4. Missed Questions
5. Weakest Subject
6. Build Your Own
7. Level Up
8. Mock Exam
9. Concept Quiz

The integration branch includes certification-specific section navigation and saved progress, question loading, answer selection and rationales, scoring, missed-question handling, bookmarks, mock exams, timers, and certification switching.

## Persistence and account decision

- Current persistence is local browser storage. It supports anonymous, single-browser/single-device continuity, including separate certification and section sessions.
- It does not synchronize across browsers or devices and can be lost if browser storage is cleared.
- The connected Supabase account exposes no projects. The repository has no Supabase project configuration, migrations, Auth client, or server-side user/session layer.
- A secure cross-device account system cannot be completed until an authorized Supabase project (or another approved backend) and its configuration are available. No cosmetic login form or incomplete authentication flow has been added. No service-role key or other secret belongs in browser code.

## QA and integration state

The latest completed checks on integration head `58a852d581c07116a90dc21300cd54af261164c8` passed on both push and pull-request workflows:
- Question-bank, reference, clinical-review-inventory, and unit checks: **116 Node tests, 0 failures**.
- Full Chromium/Playwright real-browser regression suite: **passed**.
- Hosted preview smoke tests for certification selectors, bank counts, question loading, and mobile layout: **passed**.

The hosted preview smoke workflow also passed on this same head. The latest branch head is verified by the push and pull-request validation workflows; production remains unchanged.

## Outstanding external blockers

1. **CMC source-to-source reconciliation:** GitHub returns HTTP 404 for `RancorHunter/CMC-Question-Transfer` through the connected installation. The internal 1,026-question CMC bank is validated, but comparison with that separate source repository requires repository read access or a source export.
2. **Cross-device accounts:** no Supabase project is available. Provisioning and authorized project configuration are required before secure login and shared progress can be implemented.
3. **FNP clinical review:** 18 questions remain pending clinical review and 1 remains a draft. Automated structural, reference, and browser tests do not change those statuses.
4. **Reference currency:** 147 FNP and 67 CMC normalized source groups remain in the individual currency-review queues.

PR #5 remains draft and unmerged. Production remains unchanged. No valid question IDs or certification mappings have been removed to force counts to match targets.


Additional 2026-12-22 CMC reference corrections: the 2020 BSH TLS guideline was replaced with the 2025 BSH update for CMC-0219/0317; CMC-0239's superseded ACOG 2018 screening/diabetes bulletin citation was removed because the 2024 hyperglycemic-crises consensus is the acute DKA source; and CMC-0496's 2016 ASE diastolic-function reference was replaced with the 2025 ASE update. The ASH 2018 anticoagulation, AHA 2017 ventricular-arrhythmia, and 2018 ACC/AHA/HRS bradycardia sources were checked against official society pages and remain listed/current with relevant focused updates.


The 2016 ASE/EACVI diastolic-function guideline was replaced across CMC-0496, CMC-0696, and CMC-0876 with the 2025 ASE update. The current CMC reference inventory is 1,126 instances / 349 normalized URL groups / 290 pre-2022 instances / 78 pending source groups / 116 pending reference instances.


Official ASH, AES, AASLD, ASAM, ASE, and FDA pages were checked for additional mapped CMC sources. The CMC currency queue is now 67 normalized source groups / 98 reference instances.


FNP-WHP-0136's 2018 aspirin source was replaced with the 2021 ACOG/SMFM practice advisory, and FNP-DH-0970's 2019 pressure-injury source was replaced with the 2026 International Pressure Injury Guideline. Current FNP reference queue: 170 normalized source groups / 202 reference instances.


FNP URL variants for the AGA 2020 GI-evaluation guideline, ACOG PB181, and AAO-HNS sudden-hearing-loss guideline were consolidated to canonical official URLs. The current FNP reference queue is 159 normalized source groups / 188 reference instances.


The ACG 2021 IBS guideline's DOI, LWW, and PubMed URL variants were consolidated to the DOI. Additional official-page currency checks confirmed the mapped ACG, Tokyo Guidelines, ASH ITP, MG consensus, EAN trigeminal-neuralgia, AACE osteoporosis, and KDIGO CKD-MBD sources remain current for their mapped objectives. Current FNP queue: 147 source groups / 174 reference instances.
