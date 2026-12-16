# CMC Batches 11–20 Clinical-Relevance / Blueprint Audit
**Date:** 2026-12-15  
**Repository:** RancorHunter/PrepEd  
**Branch:** feat/cmc-certification-foundation  
**Scope reviewed:** 500 questions, CMC-0501–CMC-1000, in Batches 11–20.

## Executive finding

The 500 questions are predominantly written for acute/critical-care medicine and cardiac-care decision-making. I found **no routine FNP/primary-care crossover** such as well-child care, routine immunization, prenatal primary care, screening visits, uncomplicated outpatient infections, or routine chronic-disease follow-up.

However, “acute-care” is broader than the CMC exam blueprint. A meaningful subset of the non-cardiovascular material tests stand-alone gastrointestinal, toxicologic, neurologic, dermatologic, ophthalmic, obstetric, or other specialty emergencies without a clear cardiac-medicine nursing decision. Those questions are clinically real, but their presence does not automatically make them relevant to the AACN CMC examination. They should be narrowed, reframed around the acute/critically ill adult cardiac patient, or replaced with blueprint-aligned content.

This is a **clinical-scope relevance audit**, not an independent medical accuracy review. It does not validate every answer, threshold, rationale, reference, or distractor.

## Governing exam standard

The audit used the AACN CMC Test Plan effective **November 19, 2026**, not the superseded 2022 plan. The updated plan identifies these weights:

- Cardiovascular Conditions — 21%
- Non-Cardiovascular Conditions — 21%
- Therapeutic Interventions — 44%
- Monitoring and Diagnostics — 14%

The non-cardiovascular scope is specifically organized around respiratory, endocrine (diabetes, metabolic syndrome, thyroid), hematologic (coagulopathies, anemia), neurologic (stroke, delirium), renal (AKI, CKD, fluid/electrolyte/acid-base), multisystem (MODS, shock, non-cardiac chest pain), and behavioral/psychosocial (substance use disorder) conditions. The updated plan also adds cardiac arrest and explicitly lists additional interventions and diagnostics. Adrenal disorders are not separately listed in the new endocrine scope.

Official plan: https://www.aacn.org/~/media/aacn-website/certification/get-certified/cmc-test-plan.pdf  
AACN announcement of the revised exam: https://www.aacn.org/newsroom/revised-cmc-csc-exams-launch-nov-19-2026

## Structural verification

All ten batch files were fetched from the target branch and parsed.

| Batch | Question IDs | Count | CV | Non-CV | Therapeutic | Monitoring |
|---|---|---:|---:|---:|---:|---:|
| 11 | 0501–0550 | 50 | 11 | 11 | 22 | 6 |
| 12 | 0551–0600 | 50 | 11 | 11 | 22 | 6 |
| 13 | 0601–0650 | 50 | 11 | 11 | 22 | 6 |
| 14 | 0651–0700 | 50 | 11 | 11 | 22 | 6 |
| 15 | 0701–0750 | 50 | 11 | 11 | 22 | 6 |
| 16 | 0751–0800 | 50 | 11 | 11 | 22 | 6 |
| 17 | 0801–0850 | 50 | 11 | 11 | 22 | 6 |
| 18 | 0851–0900 | 50 | 11 | 11 | 22 | 6 |
| 19 | 0901–0950 | 50 | 11 | 11 | 22 | 6 |
| 20 | 0951–1000 | 50 | 11 | 11 | 22 | 6 |
| **Total** | **0501–1000** | **500** | **110** | **110** | **220** | **60** |

All 500 remain draft questions. This audit does not promote any question to clinically approved or production status.

The 11/11/22/6 allocation is structurally correct for the existing 50-question batch template. It is also close to the revised AACN domain weights, subject to rounding across the full bank.

## Strongly aligned material

The following major content groups are clearly relevant to CMC clinical judgment and/or explicitly represented in the current test plan:

- ACS, MINOCA, SCAD, coronary disease, coronary physiology, aortic disease, valvular disease, cardiomyopathies, pericardial disease, congenital/adult structural disease, pulmonary hypertension, and dysrhythmias.
- HF pharmacology and disease-modifying therapy; ICD, CRT, pacing, ablation, cardioversion, defibrillation, and device complications.
- PCI, TAVR, structural interventions, mechanical valves, LVADs, temporary mechanical circulatory support, IABP, Impella, and VA-ECMO.
- Cardiogenic shock, RV failure, post-cardiotomy low output, tamponade, pulmonary edema, and hemodynamic support.
- PE, respiratory failure, ARDS, pulmonary hypertension, ventilation, oxygenation, and pulmonary vascular interventions.
- AKI/CKD, potassium/sodium/calcium/magnesium abnormalities, acid-base disorders, anemia, coagulopathy, anticoagulation, stroke, and shock.
- Hemodynamic calculations, PA catheter interpretation, echocardiography, ECG, cardiac MRI/CT, coronary physiology, stress testing, and oxygenation monitoring.
- Cardiac rehabilitation, palliative/end-of-life decisions, peri-procedural care, and prevention of hospital-acquired complications.

## Questions requiring scope review

The following topics are not named CMC test-plan topics, or appear to test a separate specialty problem without a clear cardiac-care decision in the current stem. These are **review candidates**, not automatic deletions. Some may be retained if the stem is revised to make the cardiac/critical-care connection explicit and the tested decision clearly maps to a CMC knowledge statement or testable nursing action.

### Batch 11 — CMC-0501–0550
- **CMC-0514** Myasthenic crisis — neuromuscular respiratory failure; currently a stand-alone neuromuscular emergency.
- **CMC-0515** Guillain-Barré dysautonomia — neurologic autonomic disorder; needs a clear cardiac monitoring/hemodynamic decision.
- **CMC-0518** Febrile neutropenia — oncology/infectious emergency; currently not clearly tied to cardiac care.
- **CMC-0520** Fulminant C. difficile infection — gastrointestinal emergency.
- **CMC-0521** Heat stroke — environmental emergency; retain only if the cardiac instability/shock decision is the actual tested objective.
- **CMC-0532** Ethylene glycol poisoning — toxicology/acid-base emergency; currently no clear cardiac-specific decision.
- **CMC-0533** Acetaminophen toxicity — toxicology/hepatology.
- **CMC-0537** Temperature management after traumatic brain injury — neurocritical-care topic rather than cardiac-arrest temperature management.

### Batch 12 — CMC-0551–0600
- **CMC-0565** DRESS syndrome — dermatologic/drug hypersensitivity emergency.
- **CMC-0566** Stevens-Johnson syndrome — dermatologic emergency.
- **CMC-0568** Acute hepatic porphyria — metabolic/hepatologic-neurologic diagnosis.
- **CMC-0569** Pheochromocytoma testing — endocrine diagnostic workup; not a current named CMC endocrine topic.
- **CMC-0570** Acute angle-closure glaucoma — ophthalmic emergency.
- **CMC-0577** Calciphylaxis — renal/dermatologic complication; no clear cardiac decision in the topic framing.

### Batch 13 — CMC-0601–0650
- **CMC-0612** Adynamic ileus — gastrointestinal.
- **CMC-0615** Isopropanol ingestion — toxicology.
- **CMC-0617** Acute hepatic porphyria medication safety — metabolic/hepatologic-neurologic.
- **CMC-0618** Glucocorticoid withdrawal adrenal insufficiency — adrenal disorders are not separately listed in the 2026 CMC endocrine scope; could be retained only if the tested decision is shock recognition/management.
- **CMC-0643** Nutrition in severe acute pancreatitis — gastrointestinal/nutrition.
- **CMC-0644** Suspected acute variceal hemorrhage — hepatology/gastrointestinal bleeding; retain only if focused on hemodynamic shock, transfusion, or anticoagulant implications in a cardiac patient.

### Batch 14 — CMC-0651–0700
- **CMC-0663** Adrenal crisis after steroid withdrawal — adrenal disorder; possible shock overlap, but not a separately named 2026 CMC topic.
- **CMC-0664** Bilateral adrenal hemorrhage — adrenal disorder; needs a clear shock/coagulopathy connection to justify inclusion.
- **CMC-0666** Acute severe ulcerative colitis — gastroenterology.
- **CMC-0667** Methanol poisoning — toxicology.
- **CMC-0668** Baclofen toxicity — toxicology.
- **CMC-0670** Neuroleptic malignant syndrome — neurologic/toxicologic emergency.
- **CMC-0672** Acute porphyria neuropathy — metabolic/neurologic.
- **CMC-064?** No additional question ID is implied; the above list is limited to the identified topics in this batch.

### Batch 15 — CMC-0701–0750 (reconstructed)
- **CMC-0713** Pheochromocytoma crisis — adrenal/endocrine crisis; could be retained if the question is explicitly about acute hypertensive cardiac decompensation, but the endocrine diagnosis itself is not a named 2026 CMC topic.
- **CMC-0716** Acute hepatic porphyria — metabolic/hepatologic-neurologic.
- **CMC-0718** Acute liver failure definition — hepatology; no direct cardiac-care decision.
- **CMC-0722** Ethylene glycol poisoning — toxicology/acid-base; no clear cardiac-specific decision.
- **CMC-0717** Amniotic fluid embolism — obstetric emergency; consider replacement unless reframed around adult shock/acute RV failure in a cardiac critical-care context.
- **CMC-0715** Fat embolism syndrome — trauma-related respiratory emergency; consider reframing around acute respiratory failure and RV strain if retained.
- **CMC-0714** Acute chest syndrome — hematologic/respiratory; retain only if the decision is clearly respiratory failure, oxygenation, or cardiac consequences rather than general sickle-cell management.

### Batch 16 — CMC-0751–0800
- **CMC-0773** Pheochromocytoma — endocrine diagnosis not named in the 2026 CMC plan; retain only with a focused hypertensive emergency/cardiac complication decision.
- **CMC-0774** Primary aldosteronism — endocrine diagnostic workup not named in the current CMC plan; weak fit unless the question is explicitly about resistant hypertension and cardiac end-organ injury.

### Batch 17 — CMC-0801–0850
- **CMC-0815** Sickle-cell intrahepatic cholestasis — hepatologic/hematologic subspecialty topic.
- **CMC-0817** Hypertriglyceridemic pancreatitis — gastrointestinal/metabolic; could be retained if the tested objective is DKA/electrolyte management or shock in a cardiac critical-care patient.
- **CMC-0818** Severe alcohol-associated hepatitis — hepatology.
- **CMC-0819** Toxic megacolon — gastrointestinal emergency.
- **CMC-0822** Severe hyperammonemia in acute liver failure — hepatology/metabolic emergency.
- **CMC-0844** Insulin treatment of hypertriglyceridemic pancreatitis — gastrointestinal/metabolic; ensure it does not simply duplicate DKA/insulin or pancreatitis content.

### Batch 18 — CMC-0851–0900
- **CMC-0863** Adrenal crisis — adrenal disorder; possible shock overlap but not a separately named 2026 CMC endocrine topic.
- **CMC-0864** Acute variceal hemorrhage — gastrointestinal/hepatology.
- **CMC-0865** Acute pancreatitis nutrition — gastrointestinal/nutrition.
- **CMC-0880** Myasthenic crisis — neuromuscular respiratory emergency.
- **CMC-0881** Toxic megacolon — gastrointestinal emergency.
- **CMC-0883** Spontaneous bacterial peritonitis — hepatology/infectious disease.
- **CMC-0885** Acute angle-closure glaucoma — ophthalmic emergency.
- **CMC-0893** Variceal hemorrhage antibiotic prophylaxis — hepatology/infectious disease.

### Batch 19 — CMC-0901–0950
- **CMC-0913** Acute intermittent porphyria — metabolic/hepatologic-neurologic.
- **CMC-0915** Serotonin syndrome — toxicologic emergency.
- **CMC-0917** Adynamic ileus versus acute colonic pseudo-obstruction — gastrointestinal.
- **CMC-0920** Tumor-induced osteomalacia — endocrine/metabolic; weak CMC fit.
- **CMC-0921** Acute limb compartment syndrome — trauma/vascular surgery; retain only if the decision is acute limb ischemia or post-intervention vascular assessment.
- **CMC-0922** Acute spinal epidural abscess — infectious/neurologic.
- **CMC-0940** Acute upper GI bleeding in portal hypertension — hepatology/gastrointestinal bleeding.
- **CMC-0941** Acute adrenal crisis refractory shock — possible shock overlap, but adrenal diagnosis is not a named 2026 CMC topic.

### Batch 20 — CMC-0951–1000
- **CMC-0966** Acute cholestatic drug-induced liver injury — hepatology.
- **CMC-0967** Acute pancreatitis severity assessment — gastroenterology.
- **CMC-0968** Spontaneous bacterial peritonitis — hepatology/infectious disease.
- **CMC-0970** Acute severe ulcerative colitis — gastroenterology.
- **CMC-0971** Adrenal incidentaloma hormonal evaluation — endocrine diagnostic workup not named in the 2026 CMC plan.
- **CMC-0972** Myasthenic crisis — neuromuscular respiratory emergency.
- **CMC-0964** Acute hemolytic uremic syndrome — the current stem uses a child; the CMC exam is adult-focused. Reframe to an adult only if the clinical objective is clearly relevant to CMC, otherwise replace.
- **CMC-0981** Severe hypertension in pregnancy with pulmonary edema — adult cardiac/respiratory physiology is relevant, but the obstetric management framing is not a core CMC test-plan topic.
- **CMC-0983** Severe asthma in pregnancy — pregnancy-specific framing is weak for the adult CMC exam; consider a nonpregnant adult acute respiratory failure scenario.
- **CMC-0990** Severe PAH in pregnancy — PAH is in scope, but pregnancy-specific management is a specialty extension; consider an adult PAH/RV failure scenario without obstetric emphasis.

## Adjacent topics that can be retained with careful framing

Some questions do not match a named topic word-for-word but can be relevant when the stem tests a CMC clinical judgment task:

- TTP, HUS, DIC, HIT, APS, transfusion reactions, and major bleeding: retain when focused on coagulopathy, anemia, anticoagulation, shock, or cardiac-procedure complications.
- Tumor lysis, rhabdomyolysis, toxic alcohols, hypercalcemia, and other metabolic emergencies: retain only when the tested decision is fluid/electrolyte/acid-base management or acute kidney injury in a critically ill cardiac patient.
- Mesenteric ischemia and venous thrombosis: potentially relevant as acute vascular/thrombotic emergencies, but should not become a general abdominal-disease question.
- Sepsis, cholangitis with shock, and other infection-related emergencies: retain when the tested objective is shock, MODS, hemodynamic support, or myocardial dysfunction.
- Stroke, thrombectomy, dysphagia, and intracranial hemorrhage: retain when the question tests acute stroke recognition, anticoagulant reversal, hemodynamic management, or a cardiac patient's stroke complication.
- Myasthenic crisis, GBS, severe asthma, COPD, ARDS, and fat embolism: retain only when the question tests respiratory failure, ventilation, oxygenation, or cardiac consequences.
- Pheochromocytoma/adrenal crisis: because adrenal disorders are no longer separately named in the 2026 plan, any retained item should be explicitly testing hypertensive emergency, shock, or cardiac decompensation—not adrenal workup as a stand-alone objective.

## Batch-level conclusion

| Batch | Relevance assessment |
|---|---|
| 11 | Strong cardiac core and interventions; several non-CV questions are stand-alone specialty emergencies and need scope narrowing. |
| 12 | Strong structural/electrophysiology content; DRESS/SJS, porphyria, glaucoma, and calciphylaxis are weak CMC fits. |
| 13 | Strong cardiac/device/hemodynamic content; GI, toxicology, porphyria, and adrenal topics need review. |
| 14 | Strong cardiac/structural/device/MCS content; multiple toxicology, GI, neurologic, and adrenal topics exceed the explicit test plan. |
| 15 | Strong cardiac/MCS/intervention content; several non-CV topics need reframing; this is a reconstructed batch and should receive special scrutiny. |
| 16 | Strong cardiac and HF pharmacology; pheochromocytoma and primary aldosteronism are weak standalone fits under the revised plan. |
| 17 | Strong cardiac procedures and hemodynamics; liver/GI topics are the main scope concern. |
| 18 | Strong cardiac/PE/hemodynamic content mixed with a relatively broad set of GI, neurologic, ophthalmic, and adrenal emergencies. |
| 19 | Strong arrhythmia/cardiomyopathy/acute cardiac management content; several unrelated toxicology, GI, musculoskeletal, and neurologic topics need scope review. |
| 20 | Strong cardiovascular and therapeutic content; GI/hepatology/endocrine/neuromuscular and obstetric questions need scope narrowing; one pediatric stem is inconsistent with the adult exam population. |

## Recommended disposition

1. **Do not delete questions automatically.** Keep IDs stable and preserve the first 500-question bank as previously directed.
2. For every flagged item, decide whether the tested action can be mapped to a 2026 CMC test-plan topic or testable nursing action.
3. If yes, rewrite the stem and answer choices to make the acute/critically ill adult cardiac-care relevance explicit while preserving a distinct learning objective.
4. If no, replace the question with a new CMC-aligned objective, retaining the original question ID.
5. Prioritize Batch 15 because it was reconstructed, then review the other batches in ascending order.
6. This scope audit must be followed by a separate clinical accuracy/reference review. None of these findings establish that a keyed answer is clinically correct or current.

## Important limitation

The review assessed question topics and clinical framing for CMC relevance. It did not independently validate every clinical threshold, drug dose, contraindication, reference URL, distractor explanation, or answer key. All 500 remain drafts requiring independent clinical review.
