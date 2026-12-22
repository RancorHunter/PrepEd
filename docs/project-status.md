## FNP Content Plan UI reconciliation (2026-12-22)

- All 13 category JSON files were independently counted and checked against each question's `taxonomy.subjectId`.
- Verified **1,084 unique FNP question IDs**, with no duplicate IDs or missing/mismatched category assignments. Both AANPCB and ANCC mappings mark all 1,084 as mapped/eligible in the bank.
- Displayed authored totals: Cardiovascular 128; Respiratory and Infectious Disease 84; Endocrine, Metabolic, and Hematology 96; Gastrointestinal and Hepatobiliary 102; Women's Health, Pregnancy, and Pediatrics 133; Neurology and Psychiatry 84; Musculoskeletal and Rheumatology 75; Renal and Genitourinary 84; Dermatology and HEENT 74; Geriatrics, Prevention, Professional Practice, and Mixed Cases 41; Advanced Pharmacology and Medication Safety 58; Integrated Multisystem Cases 59; Population Health, Screening, and Prevention 66.
- FNP Content Plan shows one total per section, not a target/actual ratio. Each section is a keyboard-accessible button that starts a section-specific study session using the selected certification's learner-availability rules.
- The legacy 36-option focused-test catalog has been removed from the UI. It was inherited reverse-engineered placeholder content, not a list of 36 supported certifications. Four certification choices remain supported in the current app.
- Each FNP section stores its own interrupted session and question position in local storage. Switching between sections and returning restores that section's saved position; the most recently active section is restored after a reload. Cross-device synchronization is not present; that would require user authentication and a shared persistence backend.
- Regression tests now assert category counts, clickable section navigation, removal of the legacy catalog, and interrupted section-session restoration.

# PrepEd — Project Status

**Status date:** 2026-12-22  
**Active integration branch:** `chore/fnp-content-plan-integration`  
**Integration base:** `feat/barkley-prep-foundation`  
**Integration PR:** [#5](https://github.com/RancorHunter/PrepEd/pull/5) — draft, open, unmerged. Production remains unchanged.

## Certification inventory and learner availability

| Certification | Authored bank | Standard-session available |
|---|---:|---:|
| AANPCB FNP-C | 1,084 | 1,065 |
| ANCC FNP-BC | 1,084 | 1,065 |
| AACN CMC | 1,026 | 1,026 |
| Barkley Prep | 550 | 550 |

AANPCB and ANCC are separate certification mappings over the shared FNP bank. The 19 FNP items excluded from standard sessions are 18 pending-review questions and 1 draft.

## FNP bank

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

FNP review-status inventory: 1,065 clinically reviewed, 18 pending clinical review, and 1 draft. The Content Plan reports authored category totals; standard-session availability is reported separately.

FNP reference inventory: **1,240 instances / 755 normalized URLs / 313 pre-2022 instances**. Remaining individual currency queue: **172 unique source groups / 204 reference instances**. See `data/fnp/reference-audit-current.json` and `docs/fnp-reference-audit-2026-12-21.md`. The legacy `data/fnp/reference-audit.json` is a historical 800-question snapshot, not the current manifest.

## AACN CMC bank

| Domain | Questions | Exam weight |
|---|---:|---:|
| I. Cardiovascular Conditions | 207 | 21% |
| II. Non-Cardiovascular Conditions | 209 | 21% |
| III. Therapeutic Interventions | 459 | 44% |
| IV. Monitoring and Diagnostics | 151 | 14% |
| **Total** | **1,026** | **100%** |

CMC IDs are sequential and unique from CMC-0001 through CMC-1026 across 21 batches. All 1,026 questions are eligible for standard sessions. The learner adapter validates four answer choices, key, rationale, distractor explanations, clinical pearl, and references.

CMC reference inventory: **1,126 instances / 352 normalized URLs / 300 pre-2022 instances**, with no missing publication years or URLs. Remaining currency queue: **96 unique source groups / 143 reference instances**. Current manifest and detailed shards are under `data/cmc/`.

The 2026 ATS acute respiratory-support guideline has been mapped to CMC-0213 and CMC-0334. NIV remains preferred for COPD-related acute hypercapnic respiratory acidosis; HFNC is only a conditional alternative in selected mild-acidemia cases with close monitoring and prompt escalation. The 2017 ERS/ATS guideline remains cited for cardiogenic-pulmonary-edema questions CMC-0014 and CMC-0140, which are not displaced by that COPD-specific update. Details: `docs/cmc-reference-audit-2026-12-21.md`.

CMC duplicate screen: latest adjudicated baseline found no exact normalized-stem duplicates and 17 similarity candidates retained as distinct learning objectives. See `docs/cmc-duplicate-audit-2026-12-21.md`.

## Application

The selector includes AANPCB FNP-C, ANCC FNP-BC, AACN CMC, and Barkley Prep. Nine study modes are available: Question of the Day, Quick 10, Timed Quiz, Missed Questions, Weakest Subject, Build Your Own, Level Up, Mock Exam, and Concept Quiz.

## QA and deployment

Validation covers FNP and CMC banks, reference/audit reconciliation, unit tests, overlap screens, static build, and real-browser regression. The hosted preview has a separate browser-smoke workflow. Preview: [preped-integration-preview.onrender.com](https://preped-integration-preview.onrender.com).

**Previously verified baseline (not the current head):** all three GitHub Actions runs for commit `4d4f2ffaf068688f09ddd3fbc9b3fad8ae5cf19a` completed successfully on 2026-12-22:
- [Question-bank validation (push)](https://github.com/RancorHunter/PrepEd/actions/runs/50959390563) — success.
- [Hosted preview smoke tests](https://github.com/RancorHunter/PrepEd/actions/runs/50959390635) — success.
- [Question-bank validation (pull request)](https://github.com/RancorHunter/PrepEd/actions/runs/50959397743) — success, including structural/reference/review-inventory checks, unit tests, overlap artifacts, Chromium installation, and real-browser regression.

The preview smoke test checks the hosted integration URL. The separate expanded local-application report remains explicit that a test against the user's own local/private endpoint has not been performed; CI localhost is not the user's computer. No production deployment was performed.

## Outstanding reconciliation

- Continue the individual FNP and CMC source-currency queues: **FNP 172 source groups / 204 instances; CMC 96 source groups / 143 instances**. Do not replace sources solely because of age; confirm supersession and question-objective relevance.
- The original `RancorHunter/CMC-Question-Transfer` repository returned GitHub API 404 through the connected installation. The 1,026-question CMC bank is verified internally in PrepEd, but source-to-source reconciliation against that separate repository remains blocked until the repository is visible or its source export is supplied.
- FNP clinical-review inventory remains **1,065 clinically reviewed, 18 pending clinical review, 1 draft**. CMC clinical-review inventory remains 1,026 evidence-based-verified. These statuses must not be silently promoted by automated structural or browser tests.
- PR #5 remains draft and unmerged. Production remains unchanged; do not merge or deploy without explicit instruction.

Counts above are repository inventory counts, not blueprint authoring targets. Unique question IDs and certification-specific mappings are preserved.


## Authentication and cross-device progress assessment

- The current app is a static HTML/CSS/JavaScript application served by the repository's Node static server; the repository contains no Supabase configuration, migrations, authentication client, or server-side user/session layer.
- The connected Supabase account currently exposes **no projects** (`list_projects` returned an empty project list). There is therefore no provisioned Supabase project, URL, publishable key, schema, or Auth configuration to integrate or verify.
- Local browser storage is appropriate for anonymous, single-device continuity and currently supports certification-scoped progress plus per-section active sessions. It does not synchronize progress across browsers or devices and can be lost when browser storage is cleared.
- Cross-device continuity requires a real user identity and shared persistence. Do not add a cosmetic login form or ship client-only identity claims. Implementation is blocked pending a Supabase project (or another approved backend) and its authorized configuration. No secrets or service-role keys belong in browser code.

## External source access blockers

- The connected GitHub installation returns HTTP 404 for `RancorHunter/CMC-Question-Transfer`. The in-repository CMC bank remains internally validated, but source-to-source reconciliation cannot be completed without read access to that repository or a source export.
- The current FNP and CMC reference queues remain open and explicitly itemized in the canonical machine-readable audit manifests. Additional focused source checks on 2026-12-22 reconciled six FNP source groups (seven references), plus one out-of-scope ACOG citation removed from FNP-IMS-0029 and twenty-three CMC source groups (forty-seven references) and replaced CMC-0878's 2005 metabolic-syndrome citation with the 2009 harmonized criteria statement; the corresponding manifests and audit logs were updated. No source has been marked current solely because a check was attempted.

## Latest integration-head verification

- Last fully successful integration head: `180fc2cf43deb4d2168c8517a8bca4e7fb19eb68`. Current branch head: `882d3bcf525265344b4c6f7079dd1b87e99af8fc`.
- The push validation workflow passed all **116 Node tests** and the complete Playwright browser regression suite; the matching hosted-preview smoke workflow passed for all four certifications and mobile layout.
- The 2026-12-22 follow-up commits add FNP and CMC reference-manifest currency checks, replace withdrawn dysmenorrhea guidance, remove an out-of-scope pregnancy-DKA citation, correct the FNP-GI-0044 contrast-option wording, and extend browser tests to click every FNP/CMC/Barkley section and restore an FNP section across a browser-process restart. The current head's fresh validation and hosted-preview workflows are queued; a full successful browser regression result is still required.
- The latest test report is `docs/application-testing-report-2026-12-16.md`; it distinguishes the last fully passing commit from subsequent edits awaiting revalidation.
- 2026-12-22 source correction: FNP-APM-0026's 2013 BMJ triple-whammy study DOI was corrected from an unrelated article (`10.1136/bmj.f6780`) to the verified Lapi et al. study (`10.1136/bmj.e8525`). The 2025 nationwide cohort remains supplementary. This clears one FNP source group from the pending queue; current queue is 175 groups / 207 reference instances after the subsequent focused review and withdrawn-source replacement.


## Current reconciliation checkpoint — 2026-12-22

- FNP bank: **1,084 questions**; 1,065 clinically reviewed, 18 pending clinical review, 1 draft; 0 release-approved. Standard sessions expose the 1,065 clinically reviewed questions.
- FNP reference inventory: **1,241 instances / 756 normalized URLs / 314 pre-2022 instances**; pending currency review **172 source groups / 204 instances**.
- CMC bank: **1,026 questions**; 1,026 evidence-based-verified; 0 queued for clinical review. CMC reference inventory: **1,111 instances / 348 normalized URLs / 304 pre-2022 instances**; pending currency review **96 source groups / 143 instances**.
- FNP-GI-0044's answer option now specifies oral and IV contrast, consistent with its rationale and the ACG colon-ischemia guideline.
- The last full successful CI head remains `180fc2cf43deb4d2168c8517a8bca4e7fb19eb68`; follow-up commits are awaiting CI revalidation.
