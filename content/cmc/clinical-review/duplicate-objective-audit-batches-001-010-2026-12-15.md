# CMC Questions 001–500: Cross-Batch Duplicate and Coverage Audit

**Date:** 2026-12-15  
**Branch:** `feat/cmc-certification-foundation`  
**Scope:** Batches 001–010, question IDs CMC-0001–CMC-0500  
**Status:** Audit findings recorded; candidate revisions are not yet applied.

## Integrity and coverage snapshot

- Files fetched successfully: 10/10.
- Questions parsed: 500.
- Unique question IDs: 500.
- Missing ID, stem, or domain fields: 0.
- Domain totals across 500 questions: cardiovascular 109; non-cardiovascular 109; therapeutic interventions 220; monitoring/diagnostics 62.
- Expected allocation for batches 002–010 is 11/11/22/6 per batch. Batch 001 uses its earlier 10/10/22/8 allocation (50 total). The aggregate matches those batch allocations.

## High-confidence duplicate / near-duplicate objective candidates

The following pairs have substantial stem overlap and appear to test the same or nearly the same clinical decision. They require content-level disposition before the bank is considered deduplicated. Similarity scores are lexical screening indicators, not a clinical verdict.

| IDs | Similarity | Subcategory labels | Initial disposition |
|---|---:|---|---|
| CMC-0275 / CMC-0344 | 1.00 | Post-ROSC temperature / Post-arrest temperature control | Review for objective duplication; preserve both IDs and replace one objective if redundant |
| CMC-0288 / CMC-0343 | 1.00 | DKA bicarbonate / DKA bicarbonate | Review for objective duplication; preserve both IDs and replace one objective if redundant |
| CMC-0084 / CMC-0130 | 0.79 | Heparin reversal / Anticoagulant reversal | Review for objective duplication; preserve both IDs and replace one objective if redundant |
| CMC-0287 / CMC-0342 | 0.73 | DKA potassium / DKA potassium | Review for objective duplication; preserve both IDs and replace one objective if redundant |
| CMC-0070 / CMC-0431 | 0.70 | Transfusion reaction / Acute hemolytic transfusion reaction | Review for objective duplication; preserve both IDs and replace one objective if redundant |
| CMC-0082 / CMC-0129 | 0.68 | Anticoagulation reversal / Anticoagulant reversal | Review for objective duplication; preserve both IDs and replace one objective if redundant |
| CMC-0371 / CMC-0419 | 0.68 | Acute compartment syndrome / Acute compartment syndrome recognition | Review for objective duplication; preserve both IDs and replace one objective if redundant |
| CMC-0089 / CMC-0425 | 0.67 | Defibrillation / Pulseless ventricular fibrillation | Review for objective duplication; preserve both IDs and replace one objective if redundant |
| CMC-0132 / CMC-0183 | 0.67 | Hyponatremia treatment / Hyponatremia With Seizures | Review for objective duplication; preserve both IDs and replace one objective if redundant |
| CMC-0340 / CMC-0481 | 0.67 | Symptomatic severe hyponatremia / Hyponatremia with seizure | Review for objective duplication; preserve both IDs and replace one objective if redundant |
| CMC-0207 / CMC-0359 | 0.65 | Cardiac Sarcoidosis / Cardiac sarcoidosis conduction disease | Review for objective duplication; preserve both IDs and replace one objective if redundant |
| CMC-0258 / CMC-0497 | 0.64 | CTEPH screening / VQ scan screening for CTEPH | Review for objective duplication; preserve both IDs and replace one objective if redundant |
| CMC-0286 / CMC-0487 | 0.63 | Refractory septic shock / Hydrocortisone in vasopressor-dependent septic shock | Review for objective duplication; preserve both IDs and replace one objective if redundant |
| CMC-0093 / CMC-0141 | 0.62 | Renal replacement therapy / Renal replacement therapy | Review for objective duplication; preserve both IDs and replace one objective if redundant |
| CMC-0139 / CMC-0225 | 0.59 | Vasopressor extravasation / Norepinephrine Extravasation | Review for objective duplication; preserve both IDs and replace one objective if redundant |
| CMC-0090 / CMC-0134 | 0.58 | Post-ROSC care / Post-cardiac arrest care | Review for objective duplication; preserve both IDs and replace one objective if redundant |
| CMC-0140 / CMC-0189 | 0.57 | Noninvasive ventilation / Acute Cardiogenic Pulmonary Edema | Review for objective duplication; preserve both IDs and replace one objective if redundant |
| CMC-0172 / CMC-0419 | 0.57 | Acute Compartment Syndrome / Acute compartment syndrome recognition | Review for objective duplication; preserve both IDs and replace one objective if redundant |
| CMC-0109 / CMC-0204 | 0.56 | Constrictive pericarditis / Constrictive Pericarditis | Review for objective duplication; preserve both IDs and replace one objective if redundant |
| CMC-0172 / CMC-0371 | 0.55 | Acute Compartment Syndrome / Acute compartment syndrome | Review for objective duplication; preserve both IDs and replace one objective if redundant |
| CMC-0167 / CMC-0362 | 0.54 | Myxedema Coma / Myxedema coma | Review for objective duplication; preserve both IDs and replace one objective if redundant |
| CMC-0190 / CMC-0488 | 0.54 | Acute Severe Asthma / IV magnesium in severe asthma | Review for objective duplication; preserve both IDs and replace one objective if redundant |
| CMC-0194 / CMC-0431 | 0.54 | Acute Hemolytic Transfusion Reaction / Acute hemolytic transfusion reaction | Review for objective duplication; preserve both IDs and replace one objective if redundant |
| CMC-0208 / CMC-0361 | 0.53 | Infective Endocarditis With Acute Heart Failure / Acute aortic regurgitation from endocarditis | Review for objective duplication; preserve both IDs and replace one objective if redundant |
| CMC-0270 / CMC-0467 | 0.53 | Acute chest syndrome / Acute chest syndrome | Review for objective duplication; preserve both IDs and replace one objective if redundant |
| CMC-0113 / CMC-0239 | 0.52 | Diabetic ketoacidosis / DKA and Insulin Therapy | Review for objective duplication; preserve both IDs and replace one objective if redundant |
| CMC-0146 / CMC-0245 | 0.52 | Systemic vascular resistance / Cardiac Output and Systemic Vascular Resistance | Review for objective duplication; preserve both IDs and replace one objective if redundant |
| CMC-0198 / CMC-0395 | 0.52 | Lactate Clearance / Lactate trend in shock | Review for objective duplication; preserve both IDs and replace one objective if redundant |
| CMC-0149 / CMC-0246 | 0.51 | Pulmonary artery catheter interpretation / Pulmonary Artery Catheter and Cardiogenic Shock | Review for objective duplication; preserve both IDs and replace one objective if redundant |
| CMC-0048 / CMC-0195 | 0.50 | SvO2 and ScvO2 / Mixed Venous Oxygen Saturation | Review for objective duplication; preserve both IDs and replace one objective if redundant |
| CMC-0069 / CMC-0171 | 0.50 | Adrenal crisis / Acute Adrenal Insufficiency | Review for objective duplication; preserve both IDs and replace one objective if redundant |
| CMC-0104 / CMC-0203 | 0.50 | Myocarditis / Acute Myocarditis | Review for objective duplication; preserve both IDs and replace one objective if redundant |
| CMC-0124 / CMC-0174 | 0.50 | Cardiogenic shock inotropy / Dobutamine in Low-Output Heart Failure | Review for objective duplication; preserve both IDs and replace one objective if redundant |
| CMC-0242 / CMC-0478 | 0.50 | Acute Severe Asthma and Mechanical Ventilation / Severe asthma dynamic hyperinflation | Review for objective duplication; preserve both IDs and replace one objective if redundant |
| CMC-0135 / CMC-0187 | 0.48 | Pulmonary embolism reperfusion / Acute Pulmonary Embolism With Shock | Review for objective duplication; preserve both IDs and replace one objective if redundant |
| CMC-0177 / CMC-0281 | 0.48 | Prone Positioning in ARDS / ARDS prone positioning | Review for objective duplication; preserve both IDs and replace one objective if redundant |
| CMC-0186 / CMC-0432 | 0.48 | Reversal of Factor Xa Inhibitors / Life-threatening apixaban bleeding | Review for objective duplication; preserve both IDs and replace one objective if redundant |
| CMC-0100 / CMC-0149 | 0.47 | Pulmonary artery catheter / Pulmonary artery catheter interpretation | Review for objective duplication; preserve both IDs and replace one objective if redundant |
| CMC-0370 / CMC-0390 | 0.47 | Acute hemolytic uremic syndrome / HUS supportive management | Review for objective duplication; preserve both IDs and replace one objective if redundant |
| CMC-0121 / CMC-0218 | 0.46 | Disseminated intravascular coagulation / Acute DIC | Review for objective duplication; preserve both IDs and replace one objective if redundant |
| CMC-0153 / CMC-0358 | 0.46 | Hypertrophic Cardiomyopathy With Dynamic Obstruction / Dynamic LV outflow tract obstruction | Review for objective duplication; preserve both IDs and replace one objective if redundant |
| CMC-0166 / CMC-0215 | 0.46 | Thyroid Storm / Acute Bacterial Meningitis | Review for objective duplication; preserve both IDs and replace one objective if redundant |
| CMC-0037 / CMC-0323 | 0.45 | Temporary pacing / Temporary pacemaker failure to capture | Review for objective duplication; preserve both IDs and replace one objective if redundant |
| CMC-0040 / CMC-0435 | 0.45 | Mechanical ventilation / ARDS lung-protective ventilation | Review for objective duplication; preserve both IDs and replace one objective if redundant |
| CMC-0167 / CMC-0227 | 0.44 | Myxedema Coma / Unstable Supraventricular Tachycardia | Review for objective duplication; preserve both IDs and replace one objective if redundant |

## Exact / near-exact repeats requiring priority repair

- **CMC-0275 / CMC-0344:** same post-ROSC temperature-control question stem.
- **CMC-0288 / CMC-0343:** same DKA bicarbonate question stem.
- **CMC-0287 / CMC-0342:** same DKA potassium-before-insulin objective.
- **CMC-0084 / CMC-0130:** heparin reversal with protamine.
- **CMC-0070 / CMC-0431:** immediate response to acute hemolytic transfusion reaction; also overlaps CMC-0194.
- **CMC-0082 / CMC-0129:** warfarin reversal in life-threatening bleeding.
- **CMC-0089 / CMC-0425:** priority intervention for pulseless ventricular fibrillation.
- **CMC-0132 / CMC-0183 / CMC-0340 / CMC-0481:** severe symptomatic hyponatremia with seizure and hypertonic saline.
- **CMC-0172 / CMC-0371 / CMC-0419:** acute compartment syndrome recognition.
- **CMC-0207 / CMC-0359:** cardiac sarcoidosis presenting with conduction disease/ventricular arrhythmia.
- **CMC-0258 / CMC-0497:** V/Q scan as preferred CTEPH screening test.
- **CMC-0286 / CMC-0487:** hydrocortisone adjunct in vasopressor-dependent septic shock.
- **CMC-0275 / CMC-0344** also overlaps broader post-arrest temperature-management items CMC-0090 and CMC-0134; distinguish temperature target/strategy from general post-ROSC bundle.
- **CMC-0093 / CMC-0141:** indications for renal replacement therapy in refractory AKI complications.
- **CMC-0139 / CMC-0225:** immediate response to peripheral norepinephrine extravasation.
- **CMC-0140 / CMC-0189 / CMC-0491:** noninvasive ventilation for acute cardiogenic pulmonary edema.

## Additional overlap candidates (not automatically duplicates)

These share a broad topic but may assess distinct objectives and should not be changed without reading the complete options, rationale, and intended learning objective:
- Myocarditis: CMC-0104 / CMC-0203.
- Cardiogenic shock hemodynamics: CMC-0100 / CMC-0149 / CMC-0246.
- SvO2 interpretation: CMC-0048 / CMC-0195 / CMC-0297 / CMC-0450.
- DKA: CMC-0113 / CMC-0239 / CMC-0287 / CMC-0342 / CMC-0433; distinguish potassium management, insulin initiation, and transition.
- Acute PE reperfusion: CMC-0135 / CMC-0187 / CMC-0310 / CMC-0442; distinguish shock reperfusion, risk category, and arrest management.
- ARDS: CMC-0177 / CMC-0281 / CMC-0345? / CMC-0412 / CMC-0435 / CMC-0444; distinguish prone positioning, lung-protective ventilation, and rescue therapy.
- Severe asthma: CMC-0190 / CMC-0242 / CMC-0280 / CMC-0337 / CMC-0478 / CMC-0488; distinguish pharmacologic adjunct from ventilator management.
- Acute liver failure: CMC-0263 / CMC-0414 / CMC-0441; distinguish diagnosis, syndrome management, and neuroprotection.
- Pulseless VF / electrical storm: CMC-0089 / CMC-0373 / CMC-0425 / CMC-0443; distinguish defibrillation, refractory VF algorithm, and electrical injury context.
- Lactate trend: CMC-0198 / CMC-0395 / CMC-0449; distinguish biomarker response from persistent hypoperfusion.

## Repair rules for the next pass

1. Preserve every question ID and retain exactly 500 questions.
2. Replace a repeated learning objective with a clinically distinct CMC-relevant objective; do not merely paraphrase the stem.
3. Preserve each question's domain allocation and four-option structure.
4. Re-check answer key, all distractor rationales, clinical pearl, and references after each rewrite.
5. Keep every question in draft status pending independent clinician review. No AI review constitutes independent clinical sign-off.
6. After editing, fetch each modified JSON from GitHub and validate IDs, counts, schema, and domain distribution.

## Limitations

This is a first-pass semantic screen based on question IDs, subcategory labels, and stems across the 10 fetched JSON files. Similarity scoring identifies candidate overlap; final decisions require comparing complete question content and the specific knowledge being tested. No question was silently deleted or rewritten during this audit pass. The source bank is not clinically release-approved by this report.
