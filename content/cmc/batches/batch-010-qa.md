# CMC Batch 10 Authoring QA — CMC-0451–0500

**Branch:** `feat/cmc-certification-foundation`  
**Question file:** `content/cmc/batches/batch-010.json`  
**Disposition: HOLD for objective-level deduplication and independent clinical review.**

## Structural verification

- 50 sequential items: CMC-0451 through CMC-0500.
- Domain allocation: Cardiovascular 11; Non-Cardiovascular 11; Therapeutic Interventions 22; Monitoring & Diagnostics 6.
- Correct-answer distribution: A 13; B 12; C 13; D 12.
- Every question has four options, one keyed answer, a rationale, three labeled distractor explanations, a clinical pearl, and at least one reference.
- All 50 items remain `draft_needs_independent_clinical_review`; none are represented as clinician-reviewed or release-approved.
- The committed JSON was fetched again after the write and parsed. Structural checks passed with no missing distractor labels.

## Preliminary objective-overlap flags

This is a screening comparison against the available batches 001–003 and 006–009, using topic labels and tested learning objectives. These items need replacement or substantive objective redesign before the bank is accepted as nonduplicative:

| Batch 10 ID | Potential overlap | Required action |
|---|---|---|
| CMC-0454 | Brugada ECG pattern in CMC-0147 | Ensure this tests syndrome diagnosis/risk context, not simply ECG recognition; otherwise replace. |
| CMC-0461 | CTEPH screening in CMC-0258 | Replace or change to a distinct CTEPH management/diagnostic decision objective. |
| CMC-0463 | TTP in CMC-0266 / CMC-0370 | Replace ADAMTS13 recognition with a distinct TMA differential or treatment objective. |
| CMC-0466 | Acute aortic syndrome/anti-impulse therapy in CMC-0137 / CMC-0303 | Replace with a distinct aortic intervention decision. |
| CMC-0467 | RV infarction in CMC-0103 | Distinguish the new decision objective from the earlier RV infarction item or replace. |
| CMC-0468–0469 | Temporary pacing failure to capture and undersensing in CMC-0323–0324 | Replace both with distinct device-related objectives. |
| CMC-0472 | Severe asthma ventilation in CMC-0131 / CMC-0337 | Replace or shift to a distinct asthma intervention objective. |
| CMC-0477 | Hyperkalemia treatment/dialysis in CMC-0134 / CMC-0338 | Replace or substantially change the clinical decision objective. |
| CMC-0478 | Severe symptomatic hyponatremia in CMC-0132 / CMC-0339 | Replace or change to a distinct hyponatremia complication objective. |
| CMC-0481 | Hypothermia in CMC-0304 | Replace with a distinct temperature-management decision. |
| CMC-0483 | Massive transfusion calcium in CMC-0330 | Replace or change to another transfusion-management objective. |
| CMC-0488 | Controlled oxygen/COPD respiratory support in CMC-0334 | Replace or make the decision objective clearly distinct. |
| CMC-0489 | LVO stroke reperfusion workflow overlaps prior stroke intervention content | Check exact objective and replace if repeated. |
| CMC-0490 | NIV for cardiogenic pulmonary edema in CMC-0139 | Replace or use a distinct escalation/failure decision. |
| CMC-0493 | Status epilepticus benzodiazepine treatment in CMC-0294 / CMC-0330-series neuro content | Replace with a distinct seizure-care objective. |
| CMC-0496 | V/Q screening for CTEPH in CMC-0258 | Replace; same core screening objective as CMC-0461 and prior bank item. |
| CMC-0497 | ADAMTS13/TTP confirmation in CMC-0266 / CMC-0370 | Replace; same core objective as CMC-0463 and prior bank items. |
| CMC-0498 | P/F ratio / oxygenation interpretation overlaps prior ABG and ARDS monitoring content | Verify objective-level distinction or replace. |

Potentially distinct items include anomalous coronary origin, coronary fistula, ARVC, short-QT syndrome, cardiac sarcoidosis, constrictive physiology, mitral balloon commissurotomy selection, combined PH hemodynamics, Rutherford IIa classification, adrenal hemorrhage, amiodarone AIT type 1, acute eosinophilic pneumonia, acute chest syndrome, early normal lactate in mesenteric ischemia, AIN, phosphate nephropathy, hypertriglyceridemic pancreatitis, bladder-program prevention, amyloid medication tolerance, pulmonary-hypertension airway preparation, stroke glucose management, warfarin ICH reversal, biliary pancreatitis with cholangitis, ethylene glycol, acetaminophen, burn inhalation airway, septic-shock hydrocortisone, IV magnesium for severe asthma, AKI contrast decision, rhabdomyolysis fluid endpoint, thermodilution limitation, E/e′ integration, and lung-ultrasound B-lines. This list is preliminary, not proof of uniqueness.

## Missing source files / audit limitation

The expected JSON source files for batches 004 and 005 were not available at the expected paths in the prior repository audit. Therefore a complete duplicate audit across CMC-0151–0250 remains outstanding. The current comparison cannot certify that any Batch 10 item is unique against those missing batches.

## Clinical-review priorities

Independent clinician review should verify:
- Congenital coronary anomaly risk and management language; inherited channelopathy diagnostic criteria; cardiac sarcoidosis workup; constriction/restriction Doppler interpretation.
- Pulmonary hypertension classification using current hemodynamic definitions; Rutherford limb-threat category; CTEPH diagnostic pathway.
- Type 1 versus type 2 amiodarone thyrotoxicosis; HUS/TTP differentiation; acute eosinophilic pneumonia; acute chest syndrome; mesenteric ischemia imaging urgency.
- Current stroke glucose and reperfusion workflows; warfarin-associated ICH reversal; hyperkalemia dialysis indications; severe symptomatic hyponatremia correction safeguards; ethylene glycol and acetaminophen antidote use.
- Ventilator management, hypothermia rewarming, burn airway timing, transfusion calcium, septic-shock corticosteroids, asthma adjuncts, COPD oxygen targets, and AKI contrast risk-benefit decisions.
- Reference currency: KDIGO AKI source is the finalized 2012 guideline and should not be described as a newly updated guideline; newer draft material is not a finalized replacement.

**No item is independently clinically reviewed or release-approved.** Structural authoring checks do not substitute for clinician review.
