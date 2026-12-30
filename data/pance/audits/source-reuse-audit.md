# PANCE source-bank reuse audit — initial inventory and disposition

Audit baseline: `Unified-PrepEd-release` plus the separate CCRN Adult foundation branch. This report distinguishes existing source-bank editorial/evidence review from PANCE-specific suitability review. An existing source audit does **not** establish PA-scope suitability.

## Source inventory

| Source | Inventory inspected | Existing source audit | PANCE disposition at this stage |
|---|---:|---|---|
| FNP-C / FNP-BC | 1,093 questions | Individual register: 1,080 APPROVED, 13 CORRECTED, 0 further-review-required. Source metadata says all 1,093 are `clinically_reviewed`; none are `approved_for_release`. | Candidate pool only. FNP-specific scope and assumptions require item-level PANCE/PA review. No item yet approved for PANCE reuse. |
| Barkley Prep | 553 questions | Individual register: 550 corrected_and_verified, 3 verified_without_changes, 0 unresolved. Expanded register: 553 dispositions (550 corrected, 3 approved). | Candidate pool only. The existing bank is FNP-oriented; PA scope, current recommendations, and each answer/explanation must be independently checked. No item yet approved for PANCE reuse. |
| AACN CMC | 1,030 loader/audit records: 1,026 questions in batches 001–021, plus CMC-1027–1029 in batch 022 and CMC-1030 in batch 023 | Expanded individual audit: 1,030 records, 1,030 marked approved in that audit; README describes 1,026 core items. | Candidate pool only. CMC source includes cardiac critical-care nursing content; nursing actions and role-specific stems cannot be copied unchanged. The four-record difference is reconciled: batches 022 and 023 contain three plus one additional non-supplemental questions. The README's 1,026 count is the earlier baseline and needs updating on the CMC source branch; all 1,030 records are loaded by the current adapter. No CMC source files were changed for this PANCE audit. |
| CCRN Adult | 600 questions | The inspected bank records use `draft_needs_evidence_based_verification`; no completed PANCE-specific review is established. | Lowest-priority candidate pool. Many stems explicitly test nursing actions and ICU nursing responsibilities; exclude unchanged nursing-scope items. Consider only transferable clinical knowledge after complete PA-scope rewrite and evidence review. |

## PANCE-specific review policy

Each candidate must be reviewed against all of the following before inclusion:

1. Does the stem assess entry-level PA knowledge and decision-making rather than nursing scope, delegation, monitoring, or bedside nursing priority?
2. Is the clinical information sufficient to support exactly one best answer?
3. Are the key, correct-answer rationale, and all three distractor explanations correct?
4. Are diagnostic, treatment, medication, and disposition recommendations current and supported by the cited source?
5. Can the item be classified to one NCCPA medical content category and (except Professional Practice) one clinical task?
6. Are pediatric and general-surgery tags accurate?
7. Is the item sufficiently distinct from all other PANCE items?

Any modified source item receives a new PANCE ID and a `rewritten` provenance record. Exact unchanged reuse is allowed only after PANCE-specific approval and receives a `reused` provenance record. Source certification records and IDs are never modified.

## Current disposition

- PANCE items reused unchanged: **0**
- PANCE items rewritten from another bank: **29** (23 FNP-C, 5 AACN CMC, 1 Barkley adaptation)
- Original PANCE questions in bank: **17**
- PANCE items awaiting independent clinical sign-off: **46**
- PANCE-specific release approvals: **0**

The initial source-bank inventory is not the completed item-level reuse audit. The 29 source adaptations comprise 23 FNP-C, five AACN CMC, and one Barkley item. The 13 FNP-C and five CMC sources have APPROVED individual source-audit dispositions; the CMC sources also carry `evidence_based_verified` status in their original bank. The Barkley source has `corrected_and_verified` disposition, but its source record remains marked draft. These source dispositions are not independent PANCE clinical approval. Each adaptation has a new PANCE ID and remains `evidence_reviewed_pending_independent_clinical_review`. No item is standard-session eligible. Candidate screening and PANCE-specific clinical review remain outstanding.


## PANCE source-to-target adaptation ledger

The following 23 FNP-C records have individual source audit disposition APPROVED. Each received a new PANCE ID and a PANCE-specific stem or taxonomy adaptation. Their PANCE review status remains pending independent clinical review. Source approval is not PANCE approval.

| Source FNP ID | New PANCE ID | Source learning objective | Source audit | Evidence references |
|---|---|---|---|---|
| FNP-CV-0001 | PANCE-CV-0001 | hypertension pharmacotherapy | APPROVED | 2025 High Blood Pressure Guideline (2025) |
| FNP-CV-0004 | PANCE-CV-0002 | heart failure guideline-directed therapy | APPROVED | 2022 AHA/ACC/HFSA Heart Failure Guideline (2022) |
| FNP-RI-0001 | PANCE-PULM-0002 | asthma controller therapy | APPROVED | Global Strategy for Asthma Management and Prevention (2026) |
| FNP-EMH-0003 | PANCE-ENDO-0002 | diabetic ketoacidosis recognition | APPROVED | Hyperglycemic Crises in Adults With Diabetes: A Consensus Report (2024) |
| FNP-GI-0002 | PANCE-GI-0003 | H pylori test of cure | APPROVED | ACG Clinical Guideline: Treatment of Helicobacter pylori Infection (2024) |
| FNP-GI-0005 | PANCE-GI-0004 | hepatic encephalopathy precipitants | APPROVED | ACG Clinical Guideline: Hepatic Encephalopathy (2026) |
| FNP-WHP-0004 | PANCE-ID-0002 | pediatric streptococcal pharyngitis | APPROVED | Clinical Guidance for Group A Streptococcal Pharyngitis (2025) |
| FNP-NP-0002 | PANCE-NEURO-0003 | delirium recognition | APPROVED | Delirium: prevention, diagnosis and management in hospital and long-term care (CG103; updated January 2023) (2023) |
| FNP-MSK-0002 | PANCE-MS-0002 | cauda equina syndrome | APPROVED | Cauda Equina Syndrome (2024) |
| FNP-DH-0003 | PANCE-ID-0003 | erythema migrans diagnosis | APPROVED | Clinical Testing and Diagnosis for Lyme Disease (2024) |
| FNP-DH-0008 | PANCE-ID-0004 | acute herpes zoster treatment | APPROVED | Clinical Overview of Shingles (2024) |
| FNP-APM-0003 | PANCE-ENDO-0003 | metformin interruption for iodinated contrast | APPROVED | Metformin Hydrochloride Prescribing Information (2026) |
| FNP-IMS-0001 | PANCE-ID-0005 | sepsis recognition and escalation | APPROVED | Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock 2026 (2026) |

These records are not eligible for standard PANCE sessions until independent PA-scope review is completed and the PANCE-specific status is explicitly advanced.

## CMC-to-PANCE adaptation ledger

Five cardiovascular clinical-decision items were selected from the individually audited CMC bank. The source audit marked each APPROVED and each source record is evidence_based_verified. The PANCE stems and distractor explanations were rewritten to remove nursing-role framing and assess PA-level diagnosis or intervention. This is not independent PANCE clinical approval.

| Source CMC ID | New PANCE ID | Source topic | Source audit / evidence status | Evidence references |
|---|---|---|---|---|
| CMC-0001 | PANCE-CV-0003 | Acute coronary syndrome | APPROVED / evidence_based_verified | 2025 ACC/AHA/ACEP/NAEMSP/SCAI Guideline for the Management of Patients With Acute Coronary Syndromes (2025) |
| CMC-0003 | PANCE-CV-0004 | Cardiac tamponade | APPROVED / evidence_based_verified | 2025 ESC Guidelines for the Management of Myocarditis and Pericarditis (2025) |
| CMC-0005 | PANCE-CV-0005 | Dysrhythmias | APPROVED / evidence_based_verified | 2025 AHA Guidelines for CPR and ECC (2025); 2023 ACC/AHA/ACCP/HRS Guideline for the Diagnosis and Management of Atrial Fibrillation (2023) |
| CMC-0007 | PANCE-CV-0006 | Aortic dissection | APPROVED / evidence_based_verified | 2022 ACC/AHA Guideline for the Diagnosis and Management of Aortic Disease (2022) |
| CMC-0008 | PANCE-CV-0007 | Cardiogenic shock | APPROVED / evidence_based_verified | 2025 ACC/AHA/ACEP/NAEMSP/SCAI Guideline for the Management of Patients With Acute Coronary Syndromes (2025) |

All five PANCE adaptations remain pending independent PA-scope review.

## Expanded taxonomy status — 2026-12-30

An expanded working taxonomy and first-pass topic coverage matrix were added at `data/pance/topic-inventory.json` and `data/pance/topic-coverage-matrix.json`. The 89 clusters span all 15 medical categories. The initial matrix mechanically maps all 46 current PANCE questions exactly once: 52 clusters have no mapped question, 30 have one, and seven have multiple. This does not constitute adequate coverage. These additions are planning and traceability infrastructure, not a completed item-level suitability audit of the four source banks. No source bank was modified.


## Barkley-to-PANCE adaptation ledger

One pediatric prevention item was selected from the individually audited Barkley bank. The source audit disposition is `corrected_and_verified`; the source record itself remains marked draft in the source bank. The PANCE adaptation uses the current CDC child/adolescent immunization schedule reference and remains pending PANCE-specific clinical review.

| Source Barkley ID | New PANCE ID | Topic | Source audit | PANCE disposition |
|---|---|---|---|---|
| BARKLEY-0017 | PANCE-ID-0006 | HPV vaccine dosing for an adolescent who started before age 15 | corrected_and_verified | Rewritten; pediatric tag; health-maintenance/prevention task; independent PA review pending |

### Barkley candidate exclusions from the initial screen

- BARKLEY-0002 lung cancer screening overlaps the FNP-C lung cancer screening item FNP-RI-0051.
- BARKLEY-0006 abdominal aortic aneurysm screening overlaps FNP-PH-0009.
- BARKLEY-0008 routine HIV screening overlaps FNP-PH-0012.
- BARKLEY-0015 pneumococcal vaccination overlaps FNP-PH-0005 and FNP-RI-1020.
- BARKLEY-0017 was retained as a single HPV two-dose schedule item; the FNP-C HPV item FNP-WHP-1010 addresses initiation at age 15 or older and was not also selected. The two age-start schedules are complementary but must not be duplicated without distinct learning objectives.

These are item-level overlap screens, not final PANCE clinical approvals. Source certification banks remain unchanged.


## Additional FNP-C adaptations added in this continuation

| Source FNP ID | New PANCE ID | Source learning objective | Source audit | Evidence references |
|---|---|---|---|---|
| FNP-DH-0010 | PANCE-EENT-0002 | A bulging tympanic membrane with middle-ear effusion is a key finding supporting acute otitis media | APPROVED | Acute Otitis Media – Clinician Guide (2026); The Diagnosis and Management of Acute Otitis Media (2013) |
| FNP-RGU-0007 | PANCE-GU-0002 | microscopic hematuria evaluation | APPROVED | Microhematuria: AUA/SUFU Guideline (2025) |
| FNP-RGU-0009 | PANCE-GU-0003 | nephrolithiasis urgent evaluation | APPROVED | Kidney Stones: Diagnosis and Management (2025) |
| FNP-NP-0008 | PANCE-NEURO-0004 | first unprovoked seizure evaluation | APPROVED | Evaluation After a First Seizure in Adults (2022) |
| FNP-NP-0018 | PANCE-PSY-0002 | bipolar disorder screening before antidepressant | APPROVED | Practice Guideline for the Treatment of Patients With Bipolar Disorder (2024) |
| FNP-WHP-0003 | PANCE-REPRO-0002 | preeclampsia with severe features | APPROVED | Gestational Hypertension and Preeclampsia (2020); Gestational Hypertension and Preeclampsia: ACOG Practice Bulletin No. 222 (2025 Interim Update) (2025) |
| FNP-WHP-0007 | PANCE-REPRO-0003 | contraception with migraine aura | APPROVED | U.S. Medical Eligibility Criteria for Contraceptive Use (2024) |
| FNP-WHP-0035 | PANCE-ENDO-0004 | intensive lifestyle treatment for pediatric obesity | APPROVED | Clinical Practice Guideline for the Evaluation and Treatment of Children and Adolescents With Obesity (2023) |
| FNP-WHP-0037 | PANCE-ID-0007 | meningococcal ACWY booster at age 16 | APPROVED | Child and Adolescent Immunization Schedule Notes: Meningococcal Vaccination (2025) |
| FNP-WHP-0044 | PANCE-REPRO-0004 | adolescent PCOS diagnostic criteria | APPROVED | Recommendations From the 2023 International Evidence-Based Guideline for the Assessment and Management of Polycystic Ovary Syndrome (2023) |
