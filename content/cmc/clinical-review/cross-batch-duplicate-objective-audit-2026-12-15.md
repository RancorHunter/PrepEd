> **Historical baseline notice (2026-12-21):** This report describes the pre-remediation 1,000-question bank as of 2026-12-15. The bank has since expanded to 1,025 questions and selected duplicate objectives were rewritten in the 2026-12-16 remediation pass. Do not use this file as the current duplicate count; use the project status report and the post-remediation audit when available.

# CMC 1,000-Question Cross-Batch Duplicate-Objective Audit
**Date:** 2026-12-15  
**Branch:** `feat/cmc-certification-foundation`  
**Scope:** Batches 1–20, CMC-0001 through CMC-1000 (all 1,000 questions fetched directly from the branch).

## Executive result

**The bank is not duplicate-objective clear and should not be released yet.** All 20 batch files were fetched from GitHub and parsed; each contains 50 questions (1,000 total). A cross-batch screen using question titles, stems, and lexical similarity identified repeated or near-repeated tested objectives across multiple batches. Several are essentially the same question with minor wording changes. Others test the same clinical decision from slightly different vignettes and should be adjudicated as duplicate objectives unless the clinical task is demonstrably different.

This audit is a duplicate-objective screen, not a clinical accuracy review. It does not certify answer keys, thresholds, references, distractors, or blueprint coverage.

## Method and limits

1. Retrieved all 20 batch JSON files from `feat/cmc-certification-foundation`.
2. Parsed all 1,000 question records and compared titles and clinical stems across batches.
3. Used normalized token overlap as a candidate-generation screen, then manually classified the strongest matches by the stated tested task.
4. Grouped obvious duplicates and likely objective overlaps below. Moderate-similarity candidates are included for adjudication rather than automatically labeled duplicates.

Lexical similarity is not a substitute for clinical judgment: it can miss paraphrased duplicates and can overflag shared disease names when the questions test different decisions. Therefore, the list below is a conservative, actionable set of duplicate/near-duplicate candidates, not a claim that every pair above a numerical threshold is identical.

## High-confidence duplicate objectives

These pairs test substantially the same decision or knowledge point. For questions 501–1000, retain the IDs and rewrite one member of each pair to a genuinely distinct learning objective. Do not alter questions 1–500 under the standing preservation instruction; where both members are in the first 500, record the overlap but preserve both.

| Question IDs | Repeated objective |
|---|---|
| CMC-0288 / CMC-0343 | DKA bicarbonate use at pH 7.16 |
| CMC-0287 / CMC-0342 | DKA potassium replacement before insulin when K is 3.1 |
| CMC-0431 / CMC-0840 | Immediate response to suspected acute hemolytic transfusion reaction |
| CMC-0642 / CMC-0854 | NPO / swallow safety after failed post-stroke swallow screen |
| CMC-0323 / CMC-0823 | Temporary pacemaker failure to capture with hypotension |
| CMC-0475 / CMC-0823 | Temporary pacemaker failure to capture with hypotension (third instance in this cluster) |
| CMC-0481 / CMC-0886 | Immediate hypertonic-saline treatment for seizure from severe hyponatremia |
| CMC-0467 / CMC-0519 | Recognition of acute chest syndrome |
| CMC-0275 / CMC-0344 | Temperature control in comatose patient after ROSC |
| CMC-0557 / CMC-0804 | Carcinoid heart disease mechanism / right-sided valvular fibrosis |
| CMC-0709 / CMC-0909 | Recognition of left atrial myxoma from positional symptoms and septal attachment |
| CMC-0281 / CMC-0861 | Prone positioning for severe ARDS |
| CMC-0360 / CMC-0958 | Dobutamine stress echocardiography for low-flow, low-gradient AS with reduced EF |
| CMC-0371 / CMC-0419 | Acute compartment syndrome recognition despite palpable distal pulses |
| CMC-0334 / CMC-0857 | Noninvasive ventilation for acute hypercapnic COPD exacerbation |
| CMC-0517 / CMC-0884 | Tumor lysis syndrome recognition |
| CMC-0638 / CMC-0851 | Long-term anticoagulation choice in triple-positive antiphospholipid syndrome |
| CMC-0834 / CMC-0974 | Acute severe aortic regurgitation from endocarditis with pulmonary edema/shock; urgent definitive intervention |
| CMC-0634 / CMC-0727 | Post-cardiotomy low-output syndrome management |
| CMC-0757 / CMC-0926 | Mechanical circulatory-support escalation for fulminant myocarditis with refractory cardiogenic shock |
| CMC-0774 / CMC-0971 | Diuretic-associated hypokalemia/hypomagnesemia with ventricular ectopy |
| CMC-0173 / CMC-0527 | Add vasopressin to norepinephrine for vasodilatory septic shock |
| CMC-0487 / CMC-0863 | Adjunctive hydrocortisone for vasopressor-dependent septic shock |
| CMC-0760 / CMC-0867 / CMC-0951 | Arrhythmogenic right ventricular cardiomyopathy recognition in young athlete with exertional syncope and ventricular ectopy |
| CMC-0408 / CMC-0709 / CMC-0770 / CMC-0909 | Left atrial myxoma recognition (multiple near-identical diagnostic vignettes) |
| CMC-0194 / CMC-0431 / CMC-0840 | Stop transfusion / immediate response to suspected acute hemolytic transfusion reaction |
| CMC-0221 / CMC-0331 / CMC-0751 / CMC-0985 | Initial treatment of severe hypercalcemia of malignancy |
| CMC-0177 / CMC-0281 / CMC-0412 / CMC-0861 | Prone positioning for severe ARDS |
| CMC-0270 / CMC-0467 / CMC-0519 / CMC-0714 | Acute chest syndrome recognition / progression to hypoxemic respiratory failure |
| CMC-0401 / CMC-0707 / CMC-0761 / CMC-0869 | Spontaneous coronary artery dissection recognition / peripartum SCAD |
| CMC-0219 / CMC-0517 / CMC-0884 | Tumor lysis syndrome recognition |
| CMC-0323 / CMC-0475 / CMC-0823 | Temporary pacemaker failure to capture |
| CMC-0258 / CMC-0497 | V/Q scan as preferred screening test for CTEPH |
| CMC-0634 / CMC-0727 | Post-cardiotomy low-output syndrome |
| CMC-0607 / CMC-0872 | Pulmonary vein stenosis after AF ablation |
| CMC-0761 / CMC-0869 | Peripartum spontaneous coronary artery dissection |
| CMC-0339 / CMC-0859 | Source control for septic shock due to obstructed infected ureter |
| CMC-0649 / CMC-0797 / CMC-0997 | Interpretation/use of invasive coronary fractional flow reserve |
| CMC-0603 / CMC-0764 / CMC-0956 | Coronary-subclavian steal in patient with LIMA graft |
| CMC-0653 / CMC-0957 | Aortic intramural hematoma recognition |
| CMC-0637 / CMC-0852 | Cancer-associated thrombosis / anticoagulation in malignancy |
| CMC-0512 / CMC-0962 | Urgent treatment of suspected immune TTP |
| CMC-0267 / CMC-0877 | Immediate management of suspected TTP |
| CMC-0511 / CMC-0907 | Pacemaker lead-associated tricuspid regurgitation |
| CMC-0207 / CMC-0359 | Cardiac sarcoidosis presenting with high-grade AV block/ventricular arrhythmia |
| CMC-0648 / CMC-0748 | Coronary vasomotor dysfunction / coronary flow reserve and vasoreactivity testing |
| CMC-0584 / CMC-0741 | MRI safety in patients with legacy/non-MRI-conditional cardiac devices |
| CMC-0324 / CMC-0476 | Pacemaker undersensing |
| CMC-0624 / CMC-0752 | LVAD driveline infection |
| CMC-0604 / CMC-0876 | Atrial functional mitral regurgitation |
| CMC-0704 / CMC-0873 | LV hypertrabeculation phenotype |
| CMC-0353 / CMC-0953 | Takotsubo syndrome |
| CMC-0377 / CMC-0753 | Post-cardiopulmonary-bypass vasoplegia |
| CMC-0641 / CMC-0853 | Short-course DAPT after minor noncardioembolic ischemic stroke |
| CMC-0737 / CMC-0928 | Acute severe mitral stenosis with pulmonary edema / stabilization |
| CMC-0577 / CMC-0891 | Hyperkalemia with ECG changes: immediate myocardial stabilization |
| CMC-0774 / CMC-0844 | Hypokalemia with ventricular ectopy (diuretic-associated vs insulin-associated; confirm distinct learning objective) |
| CMC-0878 / CMC-0969 | Hepatorenal syndrome-AKI recognition/management |
| CMC-0892 / CMC-0983 | Impending respiratory failure in severe asthma |
| CMC-0879 / CMC-0965 | Acute mesenteric ischemia diagnostic imaging in AF |
| CMC-0881 / CMC-0970 | Septic shock with toxic megacolon concern / urgent source-control assessment |
| CMC-0104 / CMC-0203 | Acute myocarditis recognition after viral prodrome with troponin, arrhythmia, LV dysfunction |
| CMC-0164 / CMC-0416 | Persistent organ failure >48 hours classifies severe acute pancreatitis |
| CMC-0083 / CMC-0987 | Idarucizumab reversal of life-threatening dabigatran-associated bleeding |
| CMC-0113 / CMC-0239 | DKA with hypokalemia: replace potassium before insulin |
| CMC-0090 / CMC-0134 | General post-ROSC care / temperature management in comatose survivor |
| CMC-0253 / CMC-0833 | Obstructive mechanical mitral valve thrombosis management |
| CMC-0222 / CMC-0712 | Rhabdomyolysis-associated AKI mechanism |
| CMC-0654 / CMC-0961 | Surveillance/follow-up of bicuspid aortic valve aortopathy |
| CMC-0132 / CMC-0183 | Hypertonic saline for seizure due to severe symptomatic hyponatremia |
| CMC-0211 / CMC-0925 | Atrial fibrillation with pre-excitation: avoid AV-nodal blockers / choose appropriate rhythm strategy |
| CMC-0640 / CMC-0986 | Anticoagulant-associated intracranial hemorrhage / stroke-reperfusion decision-making (confirm whether distinct clinical tasks) |
| CMC-0502 / CMC-0959 | MINOCA diagnostic evaluation |
| CMC-0516 / CMC-0914 | Methemoglobinemia recognition/management |
| CMC-0139 / CMC-0225 | Vasopressor extravasation management |
| CMC-0093 / CMC-0141 | Indications for renal replacement therapy in critical illness |
| CMC-0109 / CMC-0204 | Constrictive pericarditis recognition after cardiac surgery |
| CMC-0137 / CMC-0728 | Acute aortic syndrome anti-impulse therapy |
| CMC-0153 / CMC-0358 | Hypertrophic cardiomyopathy with dynamic LV outflow tract obstruction |
| CMC-0048 / CMC-0297 / CMC-0450 | Low mixed venous oxygen saturation interpretation in shock |
| CMC-0149 / CMC-0246 | Pulmonary artery catheter hemodynamics in cardiogenic shock |
| CMC-0335 / CMC-0858 | Ventilator-associated pneumonia prevention bundle |
| CMC-0373 / CMC-0973 | Refractory ventricular fibrillation management |
| CMC-0457 / CMC-0870 | Constrictive versus restrictive physiology / constrictive pericarditis hemodynamics |
| CMC-0504 / CMC-0905 | Fabry cardiomyopathy recognition |
| CMC-0274 / CMC-0428 | LVAD low-flow alarm evaluation |
| CMC-0172 / CMC-0371 / CMC-0419 | Acute compartment syndrome recognition |
| CMC-0286 / CMC-0487 / CMC-0618 / CMC-0863 | Corticosteroid adjunct in vasopressor-dependent septic shock |
| CMC-0312 / CMC-0887 | Adrenal crisis after steroid withdrawal |
| CMC-0340 / CMC-0481 / CMC-0886 | Severe symptomatic hyponatremia with seizure: hypertonic saline |
| CMC-0466 / CMC-0719 / CMC-0916 | Acute eosinophilic pneumonia diagnosis |
| CMC-0567 / CMC-0912 | Hemophagocytic lymphohistiocytosis recognition |
| CMC-0578 / CMC-0839 | Protamine-associated pulmonary vasoconstriction/reaction |
| CMC-0370 / CMC-0390 | Hemolytic uremic syndrome recognition/supportive management (same batch; check distinctness) |
| CMC-0187 / CMC-0890 | High-risk pulmonary embolism with shock |
| CMC-0351 / CMC-0959 | MINOCA diagnostic evaluation |
| CMC-0289 / CMC-0577 / CMC-0891 | ECG-toxic hyperkalemia: immediate calcium and potassium-shifting/removal strategy |

## Additional probable overlaps requiring objective-level adjudication

These share a disease or broad topic but may test different decisions. Confirm the exact keyed task before deciding whether to rewrite:
- CMC-0069 / CMC-0171 / CMC-0114 / CMC-0312 / CMC-0887 — adrenal crisis recognition and treatment.
- CMC-0138 / CMC-0208 / CMC-0361 / CMC-0834 / CMC-0974 — infective endocarditis with acute valve failure; distinguish diagnosis, hemodynamic stabilization, and definitive surgical referral.
- CMC-0140 / CMC-0189 — noninvasive ventilation in acute cardiogenic pulmonary edema.
- CMC-0190 / CMC-0488 / CMC-0337 / CMC-0860 — adjunctive treatment for severe asthma; separate magnesium indication from escalation/ventilatory failure.
- CMC-0191 / CMC-0286 / CMC-0487 / CMC-0618 / CMC-0863 — septic shock corticosteroid decision.
- CMC-0200 / CMC-0289 / CMC-0577 / CMC-0891 — ECG manifestations and emergency management of hyperkalemia.
- CMC-0219 / CMC-0517 / CMC-0884 — tumor lysis syndrome recognition (same concept appears in three batches).
- CMC-0221 / CMC-0331 / CMC-0751 / CMC-0985 — severe hypercalcemia; likely repeated initial fluid-resuscitation decision.
- CMC-0269 / CMC-0421 — serotonin syndrome recognition.
- CMC-0282 / CMC-0862 — neuromuscular blockade safety in mechanically ventilated patients.
- CMC-0341 / CMC-0856 — restrictive red-cell transfusion threshold in stable ICU patients.
- CMC-0365 / CMC-0942 — severe alcohol withdrawal/delirium management.
- CMC-0401 / CMC-0707 / CMC-0761 / CMC-0869 — SCAD diagnosis and management; separate diagnostic pattern from conservative treatment only if the questions truly test distinct tasks.
- CMC-0423 / CMC-0924 — electrical cardioversion for atrial flutter; assess stable versus unstable distinction.
- CMC-0468 / CMC-0879 / CMC-0965 — acute mesenteric ischemia; lactate limitations versus imaging choice may be distinct.
- CMC-0502 / CMC-0351 / CMC-0959 — MINOCA.
- CMC-0542 / CMC-0673 — transcatheter edge-to-edge valve repair; mitral versus tricuspid anatomy/selection may be distinct.
- CMC-0577 / CMC-0891 — hyperkalemia with ECG changes.
- CMC-0649 / CMC-0797 / CMC-0997 — FFR interpretation.
- CMC-0707 / CMC-0761 / CMC-0869 — peripartum SCAD.
- CMC-0737 / CMC-0928 — acute severe mitral stenosis.
- CMC-0774 / CMC-0844 / CMC-0971 — electrolyte depletion with ventricular ectopy; retain only if distinct precipitant/management decisions are tested.
- CMC-0878 / CMC-0969 — hepatorenal syndrome-AKI.
- CMC-0892 / CMC-0983 — severe asthma with impending respiratory failure.

## Recommended remediation policy

1. **Questions 1–500:** Preserve the exact existing content and IDs, per standing instruction. Record duplicate objectives but do not rewrite these items in this pass.
2. **Questions 501–1000:** For each duplicate cluster, retain all IDs and batch placement, but rewrite the later question(s) to test a different, blueprint-relevant clinical decision. Do not merely change demographics, lab values, wording, or distractors.
3. If two questions test different stages of the same clinical pathway, retain both only when the decision point is genuinely distinct (for example, diagnostic recognition versus treatment selection), and document that distinction.
4. Preserve the 2026 AACN blueprint allocation and question schema while revising.
5. Keep every revised question in draft status pending independent clinical review.
6. After remediation, rerun a full 1,000-question comparison and verify every ID, count, blueprint allocation, JSON parse, and cross-batch objective distinction.

## Release status

**NOT CLEARED — duplicate-objective remediation and independent clinical review remain required.** The report is committed as an audit artifact only; no question content was changed by this audit.
