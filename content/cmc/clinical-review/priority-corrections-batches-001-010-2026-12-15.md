# CMC Batches 1–10 — Applied Priority Corrections and Remaining Production Blockers

**Date:** 2026-12-15  
**Branch:** `feat/cmc-certification-foundation`  
**Scope:** CMC-0001–0500  
**Disposition:** PARTIAL CORRECTIONS APPLIED — HOLD ALL BATCHES FROM PRODUCTION.

## What was changed

I fetched the committed question-bank JSON, applied priority clinical-content and reference corrections directly to the available batch files, then fetched the changed files again to verify the saved content. The edits cover threshold-specific guidance, urgent-treatment principles, key rationale/clinical-pearl corrections, and replacement of clearly mismatched or generic references.

**68 question records were edited across eight available batch files.** All edited records were explicitly kept at:
- `clinicalReviewStatus: draft_needs_independent_clinical_review`
- `authoringStatus: needs_revision`

No question was marked clinically reviewed or release approved.

| Batch | IDs | Records edited | Commit/blob verification |
|---|---|---:|---|
| 1 | CMC-0001–0050 | 2 | Saved and fetched |
| 2 | CMC-0051–0100 | 7 | Saved and fetched |
| 3 | CMC-0101–0150 | 6 | Saved and fetched |
| 4 | CMC-0151–0200 | 0 | JSON file not present on branch |
| 5 | CMC-0201–0250 | 0 | JSON file not present on branch |
| 6 | CMC-0251–0300 | 10 | Saved and fetched |
| 7 | CMC-0301–0350 | 9 | Saved and fetched |
| 8 | CMC-0351–0400 | 21 | Saved and fetched |
| 9 | CMC-0401–0450 | 1 | Saved and fetched |
| 10 | CMC-0451–0500 | 12 | Saved and fetched |

## Applied changes by batch

### Batch 1
- **CMC-0011:** Replaced generic ACC landing-page reference with the 2026 multisociety acute PE guideline; clarified that suspected PE recognition does not itself establish severity or indicate thrombolysis.
- **CMC-0016:** Replaced generic reference with the 2026 AHA/ASA acute ischemic stroke guideline and strengthened the time-critical evaluation context.

### Batch 2
- **CMC-0066:** Updated euglycemic DKA reference and clarified diagnosis using ketones and acidosis rather than glucose alone.
- **CMC-0070:** Replaced generic reference and clarified the transfusion-reaction sequence: stop product, assess/stabilize, maintain IV access with new saline tubing, notify the blood bank/team, and complete the reaction workup.
- **CMC-0082:** Specified four-factor PCC plus IV vitamin K for life-threatening warfarin bleeding; noted INR/weight-based protocol dosing.
- **CMC-0083:** Specified idarucizumab 5 g IV for indicated dabigatran reversal.
- **CMC-0084:** Clarified UFH protamine dosing depends on amount/timing; protamine only partially reverses LMWH and does not reverse fondaparinux.
- **CMC-0085:** Added DKA potassium safety threshold: when K <3.5 mmol/L, replace potassium and delay insulin until K >3.5 mmol/L.
- **CMC-0091:** Rewrote as a focused pre-IV-thrombolysis BP question. Correct threshold is <185/110 mm Hg before IVT; maintain <180/105 mm Hg for at least 24 hours afterward. Distractor explanations now distinguish permissive hypertension and inappropriate lower targets.

### Batch 3
- **CMC-0113:** Added the explicit DKA potassium threshold (<3.5: replace K and delay insulin until >3.5) and corrected the distractor rationale.
- **CMC-0128:** Added idarucizumab 5 g IV and removed unrelated sepsis/CPR references.
- **CMC-0129:** Clarified 4-factor PCC plus IV vitamin K and protocol-based dosing for life-threatening warfarin bleeding.
- **CMC-0130:** Clarified exposure/time-dependent protamine dosing and monitoring.
- **CMC-0135:** Updated PE reperfusion language to the 2026 AHA/ACC A–E clinical-category framework and individualized modality selection.
- **CMC-0144:** Clarified massive-transfusion protocol-based balanced resuscitation, hemorrhage control, and monitoring of ionized calcium, temperature, coagulation/fibrinogen, platelets, acid-base status, and perfusion; removed implication of a universal fixed ratio.

### Batch 6
- **CMC-0258:** Replaced the mismatched HF guideline with the ESC/ERS pulmonary hypertension guideline for V/Q screening in suspected CTEPH.
- **CMC-0263:** Updated acute liver failure reference and strengthened early ICU/transplant-center referral.
- **CMC-0265:** Replaced unrelated sources with MHAUS crisis guidance and clarified trigger cessation, oxygen, prompt/repeated dantrolene, metabolic management, and calcium-channel blocker caution.
- **CMC-0266:** Replaced unrelated SSC reference with WSES acute mesenteric ischemia guidance; clarified that normal lactate does not exclude early ischemia and CTA should not be delayed.
- **CMC-0267:** Replaced unrelated transfusion reference with ISTH TTP guidance; clarified ADAMTS13 sampling and not delaying plasma exchange when probability is high.
- **CMC-0280:** Updated severe-asthma ventilation reference to GINA 2026 and clarified prevention of dynamic hyperinflation.
- **CMC-0281:** Added ATS 2024 ARDS source and clarified prone positioning in selected severe ARDS with prolonged sessions.
- **CMC-0287:** Added the current DKA potassium threshold and monitoring.
- **CMC-0288:** Clarified bicarbonate is not routine in DKA and is considered only in severe acidemia, generally pH <7.0.
- **CMC-0292:** Corrected reference to 2026 AHA/ASA AIS guidance and clarified that routine intensive SBP reduction to <140 after successful EVT is harmful/not recommended in the specified population.

### Batch 7
- **CMC-0310:** Updated acute PE risk terminology to 2026 AHA/ACC categories A–E and current reperfusion framework.
- **CMC-0312:** Replaced unrelated sepsis citation with endocrine guidance and clarified immediate treatment of suspected adrenal crisis without waiting for confirmatory testing.
- **CMC-0315:** Updated pancreatitis source and clarified moderately aggressive, goal-directed, frequently reassessed crystalloid rather than fixed-volume over-resuscitation.
- **CMC-0328–0329:** Replaced incorrect ICH references with the 2026 acute ischemic stroke guideline and stated pre-/post-IVT BP thresholds separately.
- **CMC-0334:** Replaced ARDS reference with GOLD 2026 for COPD NIV and clarified patient selection and failure reassessment.
- **CMC-0340:** Strengthened severe symptomatic hyponatremia bolus strategy, modest initial correction goal, and safeguards against overcorrection.
- **CMC-0342–0343:** Updated DKA potassium and bicarbonate thresholds and references.

### Batch 8
- **CMC-0363–0364, 0366–0369:** Replaced generic or mismatched toxicology/endocrine references for carbon monoxide, lithium, organophosphate poisoning, hypophosphatemia/refeeding, porphyria, and adrenal crisis.
- **CMC-0370:** Replaced unrelated toxicology reference with CDC Shiga toxin/HUS clinical guidance.
- **CMC-0377:** Updated sepsis/vasoplegia source to 2026 Surviving Sepsis Campaign guidance.
- **CMC-0383–0384:** Replaced generic toxicology citations with status-epilepticus and ASPEN refeeding references.
- **CMC-0385:** Retained the 2026 myxedema-coma consensus as the direct reference.
- **CMC-0386–0387, 0389–0390, 0393–0394:** Replaced generic toxicology references with focused toxicology, porphyria, HUS, refeeding, and alcohol-withdrawal sources.
- **CMC-0395–0398:** Updated sepsis perfusion-monitoring sources to the 2026 SSC guideline and clarified that lactate trends and capillary refill are adjuncts, not stand-alone targets.

### Batch 9
- **CMC-0433:** Clarified DKA IV-to-subcutaneous transition: administer basal insulin at least 1–2 hours before stopping the IV infusion; dose is individualized to prior regimen, weight, nutrition, and hypoglycemia risk.

**Important:** Batch 9's documented duplicate-objective failures were not resolved by this clinical-content pass. The batch still requires a separate objective-level rewrite/replacement and full cross-bank comparison.

### Batch 10
- **CMC-0463:** Replaced unrelated EXTRIP reference with thyroid guidance and clarified type 1 versus type 2 amiodarone-induced thyrotoxicosis.
- **CMC-0473:** Replaced unrelated congenital-heart reference with the ACC/AHA aortic disease guideline and clarified anti-impulse sequence.
- **CMC-0480:** Replaced KDIGO AKI citation with UK Kidney Association hyperkalemia guidance and clarified stabilize/shift/remove sequence.
- **CMC-0481:** Replaced unrelated KDIGO reference with hyponatremia guidance and clarified 3% saline boluses and overcorrection precautions.
- **CMC-0486:** Replaced inadequate RBC-only transfusion citation with major-bleeding guidance and clarified ionized-calcium monitoring.
- **CMC-0487:** Updated septic-shock hydrocortisone reference to the 2026 SSC guideline.
- **CMC-0490:** Updated LVO workflow reference to 2026 AHA/ASA stroke guidance and clarified that IVT does not remove the need for EVT evaluation.
- **CMC-0491:** Replaced ARDS reference with ERS/ATS NIV guidance for acute respiratory failure.
- **CMC-0492:** Replaced old KDIGO AKI reference with the ACR contrast manual; clarified that life-saving imaging should not be withheld solely because AKI is present.
- **CMC-0493:** Replaced KDIGO reference with AAST rhabdomyolysis consensus and clarified goal-directed fluids/overload monitoring.
- **CMC-0497:** Corrected the CTEPH reference to ESC/ERS pulmonary hypertension guidance.
- **CMC-0498:** Corrected the TTP/ADAMTS13 reference to ISTH TTP guidance and clarified that treatment must not await the result in high-probability cases.

## Verification after writes

For the eight available batch JSON files:
- All fetched successfully after the edits.
- Each still contains 50 questions with unchanged sequential IDs.
- Each edited item retains all required schema fields, four answer choices, a valid correct-answer key, rationale, distractor rationale, clinical pearl, and at least one reference.
- All questions remain `draft_needs_independent_clinical_review`.

**Batch 1 distribution exception:** The fetched file has domain counts 10 / 10 / 22 / 8, not the planned 11 / 11 / 22 / 6. This pre-existing allocation discrepancy was not silently altered because moving questions between domains without an approved blueprint/content decision could misclassify the tested objective. It remains a production blocker.

## Work not completed / blockers

1. **Batch 4 and Batch 5 JSON are missing from the branch.** The paths `content/cmc/batches/batch-004.json` and `batch-005.json` returned GitHub 404. Their prior clinical-review reports do not contain the complete source records needed to safely edit the question text. No changes are claimed for CMC-0151–0250.
2. **Duplicate-objective failures remain open.** Known overlaps in Batches 7, 9, and 10 require objective redesign/replacement, preserving IDs, count, and blueprint. This pass did not represent superficial rewording as a duplicate fix.
3. **The Batch 9 full-bank duplicate comparison is incomplete** until Batch 4 and 5 source JSON are restored and all prior batches are compared.
4. **Batch 1 domain allocation remains out of blueprint** (10/10/22/8 vs 11/11/22/6).
5. The reference changes and author edits are not independent clinician review. Every item still requires a qualified CMC/critical-care clinician to verify clinical accuracy, source applicability, doses/thresholds, and exam defensibility.
6. Some source entries are professional-society landing pages or older consensus/guideline documents where a newer final document may not exist; verify the precise cited recommendation and stable publication details before production. In particular, the status epilepticus, adrenal crisis, and hyponatremia references need clinician confirmation for currentness and applicability.

## Production decision

**Do not release any of Batches 1–10 yet.** This pass applied and saved priority clinical corrections to 68 questions in available batch files, but it did not resolve all duplicate objectives, recover Batches 4–5, correct Batch 1's blueprint allocation, or provide independent clinical sign-off.

The only acceptable next gates are:
- restore the exact Batch 4 and 5 question JSON from the source of truth;
- resolve all known objective duplicates and perform a full CMC-0001–0500 semantic duplicate review;
- reconcile Batch 1's blueprint allocation;
- re-run full schema/blueprint/answer-distribution/source-link checks;
- obtain and document independent qualified clinical review before any release approval.
