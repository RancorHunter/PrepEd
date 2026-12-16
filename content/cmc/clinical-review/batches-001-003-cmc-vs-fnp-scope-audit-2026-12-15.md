# CMC Batches 1–3: CMC vs FNP Scope Audit
**Date:** 2026-12-15  
**Branch:** `feat/cmc-certification-foundation`  
**Files reviewed:** `content/cmc/batches/batch-001.json`, `batch-002.json`, and `batch-003.json`.

## Conclusion

**The content in Batches 1–3 is CMC / acute cardiac-care material. I found no evidence that FNP primary-care questions were accidentally mixed into these three batches.**

The 150 questions focus on acute cardiovascular disease, cardiac complications, critical-care comorbidities, cardiovascular therapeutics, mechanical circulatory support, resuscitation, invasive monitoring, ECG interpretation, echocardiography, and hemodynamics. The non-cardiovascular questions are largely acute-care problems that commonly affect cardiac/critical-care patients (e.g., shock, respiratory failure, AKI, DKA, adrenal crisis, coagulopathy, sepsis, neurologic emergencies, and transfusion reactions). These are not characteristic outpatient FNP board-prep items.

The scan found no questions about routine well-child care, immunization schedules, prenatal primary care, routine screening, uncomplicated outpatient infections, common ambulatory dermatology, or routine chronic disease follow-up. The absence of these markers is a screening result; the substantive judgment is based on review of the question topics and clinical framing.

## Batch-by-batch findings

| Batch | IDs | Questions | Domain allocation | CMC/FNP scope conclusion |
|---|---|---:|---|---|
| 1 | CMC-0001–0050 | 50 | 10 CV / 10 non-CV / 22 therapeutic / 8 diagnostics | CMC-focused; no FNP crossover found |
| 2 | CMC-0051–0100 | 50 | 11 / 11 / 22 / 6 | CMC-focused; no FNP crossover found |
| 3 | CMC-0101–0150 | 50 | 11 / 11 / 22 / 6 | CMC-focused; no FNP crossover found |

### Batch 1 topics
- Cardiovascular: ACS, tamponade, HF, dysrhythmias, valvular disease, aortic dissection, cardiogenic shock, pericardial disease, vascular complications.
- Non-cardiovascular: PE, AKI, electrolyte disturbance, respiratory failure, anemia, stroke, shock, acid-base disturbance, thyroid disease, delirium.
- Therapeutics: PCI, IABP, VADs, pericardiocentesis, anticoagulants, antiarrhythmics, diuretics, inotropes, vasoactive agents, antiplatelets, thrombolytics, HF therapies, pacing, cardioversion, ventilation, CRRT, temperature management.
- Diagnostics: hemodynamic monitoring, ECG, echocardiography, laboratory testing, SvO2/ScvO2, capnography, ABGs.

### Batch 2 topics
- Cardiovascular: ACS risk stratification, CAD, HF phenotypes, HCM, endocarditis, PAD, AF, aortic regurgitation, pulmonary hypertension, bradyarrhythmias, myocarditis.
- Non-cardiovascular: sepsis-related organ dysfunction, COPD exacerbation, pneumonia, GI bleeding, diabetic emergencies, liver dysfunction, acute neurologic change, adrenal crisis, transfusion reaction, coagulopathy, AKI.
- Therapeutics: mechanical circulatory support, ECMO anticoagulation, Impella, temporary support, vasopressors, nitroglycerin, adenosine, amiodarone, digoxin toxicity, anticoagulant/DOAC/heparin reversal, insulin and electrolyte infusions, cardioversion, defibrillation, post-ROSC care, stroke thrombolysis, ventilation, renal replacement, sedation.
- Diagnostics: ECG intervals/localization, Doppler echo, biomarkers, arterial-line waveform, pulmonary artery catheter.

### Batch 3 topics
- Cardiovascular: post-MI mechanical complications, RV infarction, myocarditis, pulmonary hypertension/RV failure, thoracic aortic aneurysm, prosthetic valve complications, endocarditis complications, constrictive pericarditis, acute limb ischemia, tamponade.
- Non-cardiovascular: severe asthma, DKA and cerebral injury, adrenal crisis, HIT, central-line infection, uremic pericarditis, beta-blocker toxicity, hepatic encephalopathy, DIC, sepsis-associated encephalopathy.
- Therapeutics: septic/cardiogenic shock management, mechanical support and VA-ECMO complications, pacing, anticoagulant reversal, ventilation, electrolyte emergencies, post-arrest care, PE reperfusion, acute severe MR, vasopressor extravasation, NIV, RRT, neuromuscular blockade, fluid responsiveness, massive transfusion.
- Diagnostics: ScvO2, SVR, Brugada ECG, RV strain on echo, PA catheter interpretation, QT prolongation/torsades.

## Structural and blueprint observations

All three files contain 50 questions with sequential IDs. Each question has four answer options, a valid keyed answer, rationale, clinical pearl, references, and draft status. No question-level structural failures were detected in this check.

- **Batch 1 allocation discrepancy:** It has 10 cardiovascular, 10 non-cardiovascular, 22 therapeutic, and 8 diagnostics questions. The established batch target used in Batches 2–3 is 11 / 11 / 22 / 6. This is a blueprint-allocation defect, not evidence of FNP crossover.
- **Batches 2 and 3:** Both match 11 / 11 / 22 / 6.

## Reference-quality flags

This was not a full source-by-source clinical currency review. The structural scan found:
- Batch 1: 26 generic or broad reference URLs and 3 references dated before 2021.
- Batch 2: 26 generic or broad reference URLs and 3 references dated before 2021.
- Batch 3: no generic URL or pre-2021 year flags in this automated check.

Generic URLs need replacement with exact guideline/statements or source documents, and older references need a check for superseding guidance. A reference being recent does not itself establish that it supports the specific answer.

## Disposition

- **CMC vs FNP crossover:** No crossover found; retain the CMC scope classification for all three batches.
- **Question rewrites for FNP crossover:** None indicated.
- **Blueprint correction:** Batch 1 should be reconciled with the established 11 / 11 / 22 / 6 distribution. Do not casually relabel or move questions; inspect the blueprint assignment and intended test objective before making any change.
- **Remaining QA:** Complete source-level reference verification and independent clinical review before release. All 150 questions remain drafts, not clinically approved.

This report is a scope and structural audit, not a certification that every clinical answer is correct.
