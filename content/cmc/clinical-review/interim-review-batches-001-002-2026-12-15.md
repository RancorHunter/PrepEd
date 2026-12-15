# CMC Prep Clinical Review — Interim Audit of Batches 001–002

**Review date:** 2026-12-15  
**Scope actually available on branch `feat/cmc-certification-foundation`:** CMC-0001–CMC-0100 (100 questions).  
**Requested scope:** CMC-0001–CMC-0250 (five batches).  
**Disposition:** HOLD — not eligible for production.

## Scope and evidence limitation

The branch tree at the review commit contains only:
- `batch-001.json` and `batch-001-qa.md` (CMC-0001–0050)
- `batch-002.json` and `batch-002-qa.md` (CMC-0051–0100)

No batch 003, 004, or 005 files are present on this branch. Batch 003 was previously drafted in chat but is not saved in the repository; the complete text of batches 004–005 was not retrievable for this review. Therefore this document is not a review of 250 questions and makes no claim about CMC-0101–0250. Question 192 is not present in the available files and cannot be inspected.

## Executive findings for the 100 available questions

- All 100 are marked `draft_needs_independent_clinical_review`; retain that status.
- Structural completeness is not clinical approval.
- Reference quality is inadequate: 54/100 questions cite a generic ACC guideline landing page or generic ACC practice-guideline label; 53/100 have only generic/umbrella references (including generic ACC, ASE, or SCAI pages) rather than a directly applicable named guideline or primary source.
- Six questions cite the 2012 KDIGO AKI guideline: CMC-0012, 0013, 0041, 0072, 0086, and 0093.
- CMC-0091 has non-specific distractor rationales (“B, C, D: None establishes safe eligibility...”), not an explanation of each distractor.
- The available first 100 do not contain a DKA insulin-hold potassium threshold or bicarbonate-use threshold question, and do not contain a massive-transfusion protocol question. These topics may exist in unavailable batches, but cannot be assumed.

## Priority clinical findings

### 1. Pulmonary embolism — CMC-0011

The stem tests recognition of possible PE only. It does not test diagnostic probability, imaging, hemodynamic risk classification, anticoagulant selection, or reperfusion. Its only reference is a generic ACC page dated 2025 and should be replaced.

Use the 2026 multisociety AHA/ACC/ACCP/ACEP/CHEST/SCAI/SHM/SIR/SVM/SVN adult acute PE guideline as the governing source. It recommends LMWH over UFH when initial parenteral anticoagulation is required and recommends DOACs over VKAs for eligible patients without contraindications. Questions about advanced therapies must distinguish hemodynamically unstable/high-risk PE from stable PE and must not imply routine systemic thrombolysis for all PE.

**Disposition:** Revise reference and strengthen the learning objective; independently verify any treatment thresholds and risk-category wording against the full guideline before approval.

### 2. Acute ischemic stroke blood pressure — CMC-0016 and CMC-0091

CMC-0016 appropriately emphasizes urgent stroke activation and last-known-well time, but does not test BP thresholds. CMC-0091 says brain imaging must exclude hemorrhage and mentions BP only as a criterion to assess; it gives no threshold and its distractor rationales are inadequate.

The 2026 AHA/ASA acute ischemic stroke guideline provides the current framework. For IV thrombolysis, BP must be below 185/110 mm Hg before treatment and maintained below 180/105 mm Hg afterward. In patients not receiving reperfusion therapy and without another emergency indication, routine early lowering is generally not recommended when BP is below 220/120 mm Hg; when above that level, cautious individualized reduction (often about 15% initially) is considered. After successful EVT, intensive SBP lowering to below 140 mm Hg is not recommended and may be harmful.

These thresholds must be written with their clinical context; they are not interchangeable. The question must specify IV thrombolysis, EVT, or no reperfusion treatment.

**Disposition:** Revise CMC-0091 to test one clearly defined treatment context and include the appropriate BP threshold; add an explicit explanation for each distractor. Add a current 2026 AHA/ASA reference. CMC-0016 may remain a recognition/activation item if its reference is upgraded.

### 3. DKA potassium and bicarbonate thresholds — CMC-0066 and CMC-0085

CMC-0066 is a valid recognition concept for SGLT2-associated euglycemic DKA, but cites only a generic ACC page. CMC-0085 correctly notes insulin-associated intracellular potassium shift but does not specify a safe initiation threshold.

Use the 2024 international ADA/EASD/JBDS/AACE/DTS consensus report (and the 2026 ADA Standards as applicable):
- If serum potassium is below 3.5 mmol/L, begin potassium replacement and delay insulin until potassium is above 3.5 mmol/L.
- Once potassium falls below 5.0 mmol/L, replacement is generally started to maintain potassium around 4–5 mmol/L, with serial monitoring.
- Routine bicarbonate is not recommended in DKA; consider it only for severe acidemia, pH below 7.0.
- Do not confuse the DKA diagnostic bicarbonate criterion (less than 18 mmol/L) with the bicarbonate-treatment threshold (pH below 7.0).

**Disposition:** Add a threshold-focused DKA treatment item or revise a relevant item; explicitly separate diagnosis from treatment. CMC-0066 needs the 2024 consensus citation. Verify exact infusion and monitoring details against the full consensus report and local protocol.

### 4. Anticoagulant reversal — CMC-0082–0084

The core concepts are broadly correct but are too abbreviated for a high-stakes examination item, and all three cite only a generic ACC page.

- CMC-0082: specify four-factor PCC plus IV vitamin K for life-threatening warfarin-associated bleeding; dosing is INR- and weight-dependent and should follow the current product/institutional protocol.
- CMC-0083: specify idarucizumab for dabigatran when urgent reversal is indicated; the standard total dose is 5 g IV. Include supportive hemostatic care and the possibility of rebound anticoagulant effect in appropriate circumstances.
- CMC-0084: protamine reverses UFH; dose depends on the amount and timing of heparin exposure. Do not imply complete reversal of LMWH or fondaparinux.
- The available questions do not address factor Xa inhibitor reversal. Consider a separate item that distinguishes andexanet alfa (where indicated/available) from four-factor PCC strategies under current institutional guidance.

A 2026 NEJM review of anticoagulant antidotes is a useful current secondary synthesis, but the final bank should also cite agent-specific prescribing information and current specialty guidance.

**Disposition:** Revise all three references and add clinically meaningful details without turning the questions into protocol memorization. A qualified reviewer must confirm indications, doses, contraindications, and local availability.

### 5. Transfusion and massive transfusion — CMC-0015 and CMC-0070

CMC-0070 tests the immediate response to a suspected acute transfusion reaction, not a transfusion protocol. Its first action (stop the transfusion) is appropriate, but its reference is generic and the rationale should specify maintaining IV access with normal saline using new tubing, notifying the blood bank/provider, checking patient/product identification, and following the reaction workup protocol.

CMC-0015 concerns anemia in a patient with CAD and new exertional chest discomfort. It must not teach a single universal hemoglobin threshold. The 2023 AABB guideline supports restrictive thresholds for most hemodynamically stable hospitalized adults (typically considering transfusion below 7 g/dL; clinicians may choose 8 g/dL for pre-existing cardiovascular disease). In contrast, the 2025 AABB AMI-specific guideline conditionally suggests a liberal RBC transfusion strategy when hemoglobin is below 10 g/dL in hospitalized patients with acute MI, with decisions individualized to clinical context. If CMC-0015 is intended to test a transfusion threshold, the stem must clearly establish whether the patient has acute MI versus stable CAD.

No massive-transfusion protocol question is present in batches 001–002. A massive-transfusion item must define the clinical context (e.g., uncontrolled life-threatening hemorrhage), avoid presenting a fixed component ratio as universally mandatory, and address early activation, balanced component resuscitation per local protocol, warming, calcium, coagulation/fibrinogen monitoring, and transition to goal-directed therapy.

**Disposition:** Separate transfusion-reaction management, stable anemia thresholds, AMI-specific transfusion decisions, and massive-transfusion resuscitation into distinct learning objectives.

### 6. KDIGO AKI currency — CMC-0012, 0013, 0041, 0072, 0086, 0093

The 2012 KDIGO AKI guideline remains the last finalized KDIGO AKI guideline currently listed by KDIGO. However, KDIGO has posted a 2026 AKI/AKD guideline public-review draft and describes it as the first major update since 2012. The public-review draft is not the finalized published guideline and must not be cited as though it is final.

- CMC-0012 (post-contrast AKI): the 2012 reference is old; update the evidence discussion and avoid implying contrast exposure alone proves causation.
- CMC-0013 (hyperkalemia): cite a current hyperkalemia emergency source rather than relying on an AKI guideline.
- CMC-0041 (CRRT): the general principle that CRRT is often preferred in hemodynamically unstable patients is consistent with the 2012 guideline, but the exact modality choice is individualized.
- CMC-0072 (sepsis-associated AKI): use current sepsis and AKI sources; avoid implying renal hypoperfusion is the only mechanism.
- CMC-0086 (IV potassium): cite a current medication-safety/critical-care source and institutional policy; KDIGO AKI is not an adequate primary reference for infusion safety.
- CMC-0093 (RRT indications): retain the principle that urgent RRT is considered for life-threatening fluid, electrolyte, or acid-base derangements, not a single creatinine or BUN threshold; update the evidence review.

**Disposition:** Keep the 2012 guideline clearly dated as the finalized guideline until KDIGO publishes its final update. Add a note to re-review these questions when the 2026/2027 update is finalized. Do not cite the public-review draft as final guidance.

## Production gate

**HOLD all 100 available questions from release pending:**
1. Qualified independent clinical review of each item.
2. Replacement of generic references with directly applicable primary guidelines or authoritative sources.
3. Correction/expansion of CMC-0091 distractor rationales.
4. Explicit contextualization of stroke BP and transfusion thresholds.
5. Completion of the missing high-priority DKA and massive-transfusion coverage, if those objectives are required by the approved blueprint.
6. Semantic duplicate and blueprint-coverage review across the full 250-item set.

No question in this audit is promoted to `clinically_reviewed` or `release_approved`.

## Sources checked for this interim review

- 2026 multisociety acute PE guideline: https://www.jacc.org/doi/10.1016/j.jacc.2025.11.005
- 2026 AHA/ASA acute ischemic stroke guideline: https://www.ahajournals.org/doi/10.1161/STR.0000000000000513
- 2024 international consensus report on hyperglycemic crises: https://diabetesjournals.org/care/article/47/8/1257/156811/Hyperglycemic-Crises-in-Adults-With-Diabetes-A
- 2026 ADA Standards of Care, hospital diabetes care: https://diabetesjournals.org/care/article/49/Supplement_1/S339/163925/16-Diabetes-Care-in-the-Hospital-Standards-of-Care
- 2026 review, Antidotes for Anticoagulation Reversal: https://www.nejm.org/doi/full/10.1056/NEJMra2506021
- 2025 AABB AMI transfusion recommendation: https://www.aabb.org/news-resources/news/article/2025/08/20/expert-panel-recommends-liberal-transfusion-strategy-for-hospitalized-patients-with-ami
- 2023 AABB international RBC transfusion guideline: https://pubmed.ncbi.nlm.nih.gov/37824153/
- KDIGO AKI/AKD guideline update page and public-review status: https://kdigo.org/guidelines/acute-kidney-injury/
