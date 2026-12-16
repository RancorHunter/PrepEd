# Integrated core-bank disposition

The 25 items in this report (CMC-1001 through CMC-1025) were originally authored as a supplemental extension. In the unified PrepEd integration, all 25 are included in the 1,025-question core bank and are eligible for blueprint-based practice according to the official AACN domain weights. The word “supplemental” in this historical report title describes their origin only; they are not excluded from the integrated core bank.

# CMC Supplemental Extension — Questions 1001–1025

**Date:** 2026-12-16  
**Repository:** `RancorHunter/PrepEd`  
**Branch:** `feat/cmc-certification-foundation`  
**File:** `content/cmc/batches/batch-021.json`  
**Status:** Committed, fetched back, and evidence-based verified (25/25). This is not an independent clinician-signoff designation.

## Purpose

This supplemental extension adds 25 original questions to deepen topics identified as underrepresented after the original 1,000-question bank was rebalanced. It does not modify, renumber, or replace CMC-0001–CMC-1000 and does not change the original 1,000-question blueprint denominator or domain allocation.

## Topic coverage

| ID | Topic / tested decision |
|---|---|
| CMC-1001 | Select an implantable cardiac monitor for recurrent, infrequent unexplained syncope |
| CMC-1002 | Recognize intermittent advanced conduction disease risk with bifascicular block and syncope |
| CMC-1003 | Selective catheter-directed thrombolysis for acute symptomatic iliofemoral DVT |
| CMC-1004 | Consider a retrievable IVC filter when acute proximal DVT coexists with a temporary absolute anticoagulation contraindication |
| CMC-1005 | Add a PCSK9 monoclonal antibody for residual LDL elevation in very-high-risk ASCVD despite statin plus ezetimibe |
| CMC-1006 | Interpret a modest creatinine rise after ACE-inhibitor initiation in albuminuric CKD |
| CMC-1007 | Consider finerenone for diabetic CKD with persistent albuminuria despite RAS inhibition |
| CMC-1008 | Address reversible hyperkalemia contributors to preserve indicated cardiorenal therapy when safe |
| CMC-1009 | Consider IV iron for iron deficiency in symptomatic heart failure |
| CMC-1010 | Evaluate multifactorial anemia in CKD before attributing it solely to erythropoietin deficiency |
| CMC-1011 | Screen and follow up depression symptoms after MI |
| CMC-1012 | Identify medication affordability and caregiver burden as barriers to HF care |
| CMC-1013 | Arrange timely carotid intervention after appropriate symptomatic stenosis |
| CMC-1014 | Select carotid endarterectomy rather than transfemoral stenting in an appropriate older surgical candidate |
| CMC-1015 | Manage type II endoleak without sac expansion with surveillance |
| CMC-1016 | Recognize type I endoleak as a seal failure requiring prompt repair evaluation |
| CMC-1017 | Discontinue an MRA when potassium cannot be maintained below the guideline safety threshold |
| CMC-1018 | Initiate the four foundational HFrEF medication classes early with individualized sequencing |
| CMC-1019 | Initiate or resume beta-blockade after decompensated HFrEF is compensated and stable |
| CMC-1020 | Individualize bypass versus endovascular revascularization for CLTI |
| CMC-1021 | Use toe pressure/TBI when ABI is noncompressible |
| CMC-1022 | Select anatomic imaging to plan CLTI revascularization |
| CMC-1023 | Avoid exercise stress testing during active high-risk ACS |
| CMC-1024 | Terminate exercise testing for sustained VT with hemodynamic compromise |
| CMC-1025 | Identify iron deficiency as a treatable contributor to anemia in CKD |

Implanted pulmonary artery pressure monitoring was not duplicated: CMC-0997 already tests recognition and clinician-directed response to rising pressure trends before overt symptoms. Existing CMC-0951, CMC-0962, CMC-0970, CMC-0985, and CMC-0997 remain in place; the extension adds adjacent, distinct decisions where additional depth was useful.

## Supplemental domain distribution

| Domain | Questions |
|---|---:|
| I. Cardiovascular Conditions | 1 |
| II. Non-Cardiovascular Conditions | 6 |
| III. Therapeutic Interventions | 13 |
| IV. Monitoring and Diagnostics | 5 |
| **Total** | **25** |

These counts describe only this supplemental extension. They are not to be combined with the original blueprint denominator when reporting the 1,000-question core-bank allocation.

## Integrity verification

After the file was committed, it was fetched back from the target branch and parsed.

- 25 questions present.
- IDs are unique and sequential: CMC-1001 through CMC-1025.
- Each question has four answer options and a valid answer key.
- Each question has a rationale, four substantive distractor explanations, a clinical pearl, and at least one reference.
- All 25 are marked `evidence_based_verified` after checking clinical accuracy, answer keys, explanations, and reference support.
- No existing question in batches 001–020 was changed by this extension.

## Clinical-review limitations

These questions underwent evidence-based verification. The review specifically checked venous thrombolysis selection, IVC filter use, MRA potassium thresholds, finerenone eligibility, carotid intervention timing, and endoleak management. CMC-1005 was updated to the 2026 ACC/AHA multisociety dyslipidemia guideline. No independent clinician-signoff requirement is implied.

## Principal references

- 2024 ACC/AHA Lower Extremity PAD Guideline.
- 2022 AHA/ACC/HFSA Heart Failure Guideline.
- 2024 ACC Expert Consensus Decision Pathway for HFrEF.
- KDIGO 2024 CKD Guideline.
- ASH 2020 VTE Treatment Guideline.
- 2022 ACC Expert Consensus Decision Pathway on Nonstatin LDL-C Lowering.
- ESVS 2023 Carotid and Vertebral Artery Disease Guideline.
- 2022 ACC/AHA Aortic Disease Guideline.
- 2021 AHA/ACC Chest Pain Guideline.
- 2017 ACC/AHA/HRS Syncope Guideline.
