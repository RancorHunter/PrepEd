# CMC Blueprint Rebalancing and Missing-Topic Remediation
**Date:** 2026-12-16  
**Repository:** `RancorHunter/PrepEd`  
**Branch:** `feat/cmc-certification-foundation`  
**Scope:** CMC-0001–CMC-1000; batches 001–020  
**Status:** Repository changes committed and fetched back for verification. Clinical review remains pending.

## Executive result

The 18-question domain imbalance has been corrected without adding questions or changing any IDs. The bank remains exactly 1,000 questions. The three genuinely missing intervention topics have been added using duplicate-objective replacements. Sleep apnea was not actually absent in the baseline bank: CMC-0772 already tested OSA diagnostic evaluation. CMC-0881 was rewritten to add a distinct OSA treatment decision (PAP/CPAP selection and adherence follow-up), completing the topic's diagnostic-to-treatment coverage.

### Final domain allocation

| AACN CMC domain | Blueprint weight | Target | Verified count | Difference |
|---|---:|---:|---:|---:|
| I. Cardiovascular Conditions | 21% | 210 | 210 | 0 |
| II. Non-Cardiovascular Conditions | 21% | 210 | 210 | 0 |
| III. Therapeutic Interventions | 44% | 440 | 440 | 0 |
| IV. Monitoring and Diagnostics | 14% | 140 | 140 | 0 |
| **Total** | **100%** | **1,000** | **1,000** | **0** |

## 1. Eighteen domain reassignments: confirmed duplicate objectives replaced with Monitoring and Diagnostics decisions

The following nine Domain I and nine Domain II items were confirmed duplicate/overlapping objectives in the prior cross-batch audit. Their IDs and batch positions were retained; their content and domain were rewritten to test distinct Monitoring and Diagnostics decisions.

| ID | Prior repeated objective | New Monitoring and Diagnostics decision |
|---|---|---|
| CMC-0867 | Arrhythmogenic right ventricular cardiomyopathy recognition | Select stress-imaging modality when baseline LBBB and inability to exercise make exercise ECG unsuitable |
| CMC-0869 | Peripartum spontaneous coronary artery dissection recognition | Select long-term implantable ECG monitoring for infrequent unexplained syncope |
| CMC-0872 | Pulmonary vein stenosis after AF ablation | Recognize arterial-line waveform overdamping and validate pressure measurements |
| CMC-0873 | LV hypertrabeculation phenotype | Validate pulmonary artery catheter wedge waveform and identify over-wedging |
| CMC-0876 | Atrial functional mitral regurgitation | Interpret tissue-Doppler indices in the assessment of LV filling pressure |
| CMC-0907 | Pacemaker lead-associated tricuspid regurgitation | Select TEE for suspected prosthetic-valve endocarditis and periannular complication |
| CMC-0953 | Takotsubo syndrome recognition | Interpret nonischemic mid-wall late gadolinium enhancement on cardiac MRI |
| CMC-0956 | Coronary-subclavian steal syndrome | Select CCTA in an appropriately selected patient with stable chest pain and no known CAD |
| CMC-0957 | Aortic intramural hematoma recognition | Select CTA to define suspected acute aortic syndrome in a stable patient |
| CMC-0568 | Severe symptomatic hyponatremia with seizure | Assess reliability of thermodilution cardiac output in severe tricuspid regurgitation and consider Fick measurement |
| CMC-0663 | Hydrocortisone adjunct in vasopressor-dependent septic shock | Interpret a sudden sustained ETCO2 rise during CPR as a possible sign of ROSC |
| CMC-0720 | Tumor lysis syndrome recognition | Interpret fibrin-based viscoelastic clot firmness in post-cardiac-surgery bleeding |
| CMC-0774 | Diuretic-associated hypokalemia with ventricular ectopy | Respond to QTc prolongation during sotalol therapy with electrolyte correction and medication reassessment |
| CMC-0877 | TTP emergency recognition/management | Distinguish telemetry artifact from true ventricular tachycardia |
| CMC-0879 | Acute mesenteric ischemia diagnostic imaging | Select EEG monitoring for possible electrographic seizures in a comatose post-arrest patient with myoclonus |
| CMC-0884 | Tumor lysis syndrome recognition | Apply exercise stress-test termination criteria for ischemic symptoms and hemodynamic deterioration |
| CMC-0912 | Hemophagocytic lymphohistiocytosis recognition | Interpret focused cardiac ultrasound findings supporting tamponade physiology |
| CMC-0914 | Methemoglobinemia recognition | Assess pulse-oximeter reliability in a low-perfusion state and confirm oxygenation when needed |

**Allocation arithmetic:** nine Domain I questions and nine Domain II questions were reassigned to Domain IV. This reduces Domains I and II from 219 each to 210 each and increases Domain IV from 122 to 140. Domain III was not altered by these reassignments.

## 2. Three missing Therapeutic Interventions topics filled

These replacements preserve the original Domain III assignment and use IDs from previously identified duplicate objectives.

| ID | Prior repeated objective | New question objective | Blueprint domain retained |
|---|---|---|---|
| CMC-0857 | Noninvasive ventilation for acute hypercapnic COPD exacerbation | Angiographic assessment with intent to perform endovascular revascularization for chronic limb-threatening ischemia | III. Therapeutic Interventions |
| CMC-0858 | Ventilator-associated pneumonia prevention bundle | Catheter-directed thrombolysis as an option for selected salvageable acute limb ischemia | III. Therapeutic Interventions |
| CMC-0863 | Adjunctive hydrocortisone in vasopressor-dependent septic shock | Initiation and laboratory monitoring of an MRA in eligible symptomatic HFrEF | III. Therapeutic Interventions |

The catheter-directed thrombolysis item specifies a salvageable limb and no major contraindication; the question does not imply that thrombolysis is appropriate for every acute limb ischemia presentation. The peripheral intervention item concerns chronic limb-threatening ischemia and a revascularization plan, not prophylactic intervention in asymptomatic PAD. The MRA item tests eligibility and monitoring rather than merely naming the medication class.

## 3. Sleep apnea: baseline audit correction and added decision

The baseline audit incorrectly classified sleep apnea as Missing. CMC-0772 already tested OSA diagnostic evaluation. That means sleep apnea was present, although the topic had only one diagnostic decision and was better classified as underrepresented than missing.

CMC-0881 was rewritten to test PAP/CPAP treatment selection and adherence follow-up for symptomatic moderate-to-severe OSA. It now complements CMC-0772 rather than repeating the diagnostic question.

## 4. Repository and integrity verification

All 20 batch files were fetched from the target branch after the edits.

| Check | Result |
|---|---|
| Total questions | 1,000 |
| Batch count | 20 |
| Questions per batch | 50 in every batch |
| Unique sequential IDs | CMC-0001 through CMC-1000; 1,000 unique IDs |
| Domain I | 210 |
| Domain II | 210 |
| Domain III | 440 |
| Domain IV | 140 |
| Modified questions | 22 |
| Modified question schema | All 22 have four answer choices, a keyed answer, rationale, four distractor explanations, clinical pearl, and references |
| Questions 1–500 | Preserved; batch files 001–010 retained their pre-edit Git blob SHAs |
| Clinical review status | All 1,000 remain `draft_needs_independent_clinical_review` |

No question was added or deleted. All 22 edited records retain their original IDs and batch positions. The 18 Domain IV replacements and three Domain III topic replacements account for 21 changes; CMC-0881 is the additional Domain II OSA treatment-depth replacement.

## 5. Clinical-review and remaining-audit limitations

This is a blueprint-allocation and content-remediation pass, not independent clinical approval. All modified items remain drafts. A qualified clinician must verify clinical accuracy, answer defensibility, distractors, thresholds, contraindications, and reference currency before release.

The changes resolve the selected confirmed duplicate objectives used for the domain reallocation and topic replacement. They do **not** establish that every candidate in the earlier cross-batch duplicate report has been resolved. The full duplicate-objective audit should be rerun against the updated branch, comparing the actual decision tested rather than disease labels alone.

## 6. Principal references used for new clinical content

- AACN CMC Test Plan effective November 19, 2026 — four-domain allocation.
- 2024 ACC/AHA Guideline for the Management of Lower Extremity Peripheral Artery Disease — CLTI revascularization and acute limb ischemia revascularization, including selected catheter-directed thrombolysis.
- 2022 AHA/ACC/HFSA Guideline for the Management of Heart Failure — MRA eligibility and potassium/renal monitoring in HFrEF.
- AASM Clinical Practice Guideline for Treatment of Adult Obstructive Sleep Apnea with Positive Airway Pressure — PAP treatment and follow-up.
- 2021 AHA/ACC Chest Pain Guideline — stress-test modality selection and contraindications.
- 2022 ACC/AHA Guideline for the Diagnosis and Management of Aortic Disease — acute aortic syndrome imaging.
- 2017 ACC/AHA/HRS Syncope Guideline — ambulatory monitoring selection.
- ASE recommendations for LV diastolic function and echocardiographic evaluation of pericardial disease.
- AHA resuscitation guidance on waveform capnography and post-arrest care.
- STS/SCA/AmSECT/SABM Patient Blood Management Guideline — goal-directed perioperative bleeding management.
- FDA guidance on pulse-oximeter accuracy and limitations.

## Final status

**Domain imbalance corrected. The four baseline Missing-topic findings are addressed or corrected: OSA was already present and now has an additional treatment decision; peripheral angiography/revascularization, catheter-directed thrombolysis for selected acute limb ischemia, and MRA initiation/monitoring are now represented. The 1,000-question ceiling, IDs, and 50-question batch structure are preserved. Independent clinical review and a full post-remediation duplicate audit remain pending.**
