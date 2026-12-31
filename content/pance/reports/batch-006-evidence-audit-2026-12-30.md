# PANCE Batch 006 — Item-Level Evidence Verification

**Audit date:** 2026-12-30  
**Branch:** `feat/pance-question-bank`  
**Question IDs:** `PANCE-0131`–`PANCE-0150`  
**Disposition:** **EVIDENCE VERIFIED — 20/20**

## Completion gate

| Check | Result |
|---|---:|
| Questions individually evidence-verified | 20/20 |
| Unique, sequential IDs | 20/20 |
| Four answer options and one answer key | 20/20 |
| Individualized distractor explanations | 60/60 |
| Generic distractor placeholders | 0 |
| Questions with topic-matched references | 20/20 |
| Within-batch duplicate/near-duplicate findings | 0 |
| Cross-batch duplicate/near-duplicate findings vs prior 130 | 0 |
| Pediatric overlay items | 3/20 |
| Surgical overlay items | 2/20 |

## Item-level evidence verification

- **PANCE-0131 — Atrial fibrillation—stroke prevention with oral anticoagulation:** 2023 AF guideline: anticoagulation recommended at annual thromboembolic risk ≥2%; DOACs preferred over warfarin in eligible nonvalvular AF.
- **PANCE-0132 — Aortic regurgitation—characteristic auscultatory finding:** ACC/AHA valvular guideline and classic examination findings: early diastolic decrescendo murmur at left sternal border supports aortic regurgitation.
- **PANCE-0133 — Basal cell carcinoma—clinical recognition:** AAD BCC guideline: pearly papule, telangiectasias, rolled border, and ulceration on sun-exposed skin warrant biopsy.
- **PANCE-0134 — Thyroid nodule—initial laboratory evaluation:** ATA thyroid nodule guideline: measure serum TSH during initial evaluation; low TSH prompts radionuclide scan.
- **PANCE-0135 — Acute otitis externa—focused examination and diagnosis:** AAO-HNSF AOE guideline: tragal/pinna tenderness and inflamed external canal distinguish otitis externa from middle-ear disease.
- **PANCE-0136 — Acute ascending cholangitis—timing of biliary decompression:** ASGE cholangitis guideline: ERCP is preferred for biliary drainage and suggested within 48 hours.
- **PANCE-0137 — Helicobacter pylori—empiric first-line eradication regimen:** 2024 ACG H. pylori guideline: optimized bismuth quadruple therapy for 14 days when susceptibility is unknown.
- **PANCE-0138 — Pyelonephritis during pregnancy—initial treatment setting:** ACOG pregnancy UTI consensus: pyelonephritis requires initial inpatient parenteral therapy and a 14-day total course.
- **PANCE-0139 — Warm autoimmune hemolytic anemia—confirmatory laboratory test:** 2024 AIHA review: DAT is the cornerstone test for immune-mediated hemolysis; warm AIHA commonly has IgG ± C3.
- **PANCE-0140 — Rocky Mountain spotted fever—empiric treatment in a young child:** CDC 2026: doxycycline is first-line for suspected RMSF in all ages; never delay for serology.
- **PANCE-0141 — Pertussis—postexposure prophylaxis for household contacts:** CDC 2025: offer PEP to asymptomatic household contacts within 21 days of index-case cough onset regardless of vaccination.
- **PANCE-0142 — Acute ankle injury—Ottawa Ankle Rules for radiography:** ACR Ottawa Ankle Rules: radiography indicated for malleolar pain with posterior-edge tenderness or inability to bear weight four steps.
- **PANCE-0143 — Achilles tendon rupture—Thompson calf-squeeze test:** ACFAS consensus: Thompson calf-squeeze test with absent plantar flexion supports complete Achilles rupture.
- **PANCE-0144 — Cluster headache—acute abortive treatment:** EAN 2023: acute cluster attacks treated with 100% oxygen ≥12 L/min or SC sumatriptan 6 mg.
- **PANCE-0145 — Delirium—acute fluctuating disturbance in attention:** NICE 2023 delirium guideline: acute fluctuating cognitive/attention changes warrant 4AT assessment and clinical diagnosis.
- **PANCE-0146 — Pulmonary hypertension—confirmatory hemodynamic test:** ESC/ERS 2022: right heart catheterization is the gold standard for diagnosing and classifying pulmonary hypertension.
- **PANCE-0147 — Drug-induced acute interstitial nephritis—clinical recognition:** Drug-induced AKI review: PPI-associated AIN can cause AKI and sterile pyuria; urine eosinophils are unreliable and biopsy may be needed.
- **PANCE-0148 — Preterm prelabor rupture of membranes at 30 weeks—initial expectant management:** ACOG PPROM guidance: before 34 weeks, stable patients receive expectant management, corticosteroids, latency antibiotics, and monitoring.
- **PANCE-0149 — Postpartum endometritis—initial intravenous antimicrobial regimen:** MSD Professional review: postpartum endometritis is treated with IV clindamycin plus gentamicin until afebrile for 48 hours.
- **PANCE-0150 — Suspected elder abuse—safety, documentation, and reporting:** HHS elder-abuse guidance: prioritize safety, document concerns, and report suspected abuse under applicable law.

## Blueprint distribution

**Medical content:** {"Cardiovascular":2,"Dermatologic":1,"Endocrine":1,"Eyes, Ears, Nose, and Throat":1,"GI/nutrition":2,"Genitourinary":1,"Hematologic":1,"Infectious diseases":2,"Musculoskeletal":2,"Neurologic":1,"Psychiatry/behavioral":1,"Pulmonary":1,"Renal":1,"Reproductive":2,"Professional practice":1}

**Task categories:** {"pharmaceutical_therapeutics":5,"history_taking_physical_examination":3,"most_likely_diagnosis":3,"diagnostic_laboratory_studies":4,"clinical_intervention":3,"health_maintenance_prevention":1,"professional_practice":1}

**Correct-answer positions:** {"A":5,"B":5,"C":5,"D":5}

## Duplicate screening

All 130 previously committed questions (PANCE-0001–PANCE-0130) were re-fetched from `feat/pance-question-bank` and compared with Batch 006 by clinical topic, presentation, tested decision, task, answer logic, and distractor structure. The batch was also screened internally. No duplicate or substantially similar item was identified. Related-but-distinct comparisons are documented in the QA register.

## Currentness and source notes

This batch uses current or still-applicable guidance, including the CDC's November 2026 RMSF clinical-care update, CDC's December 2025 pertussis PEP guidance, 2024 ACG H. pylori guidance, 2023 ACOG pregnancy-UTI consensus, 2023 EAN cluster-headache guidance, 2023 NICE delirium update, and 2022 ESC/ERS pulmonary-hypertension guideline. Other sources include the 2021 ASGE cholangitis guideline, 2020 ACOG PPROM guidance (current summary updated 2026), 2024 AIHA review, and specialty guidance for thyroid nodules and otitis externa. No independent clinician review is claimed.

## Exam 1 allocation after Batch 006

Cumulative inventory is 150/300. Remaining domain and task allocations are in `content/pance/reports/batch-006-qa.json`. Pediatric overlay total is 20/150; 16–25 additional pediatric questions are required to finish within the 12–15% target. Surgical overlay total is 17/150; 7–13 additional surgical questions are required to finish within the 8–10% target.

## Final disposition

**Batch 006 is evidence-verified: 20/20.** Each item has a permanent sequential ID, clinical vignette, four options, one keyed answer, full rationale, three individualized distractor rationales, clinical pearl, topic-matched references, NCCPA classifications, and pediatric/surgical overlay flags.

This report does not claim independent clinician review, runtime integration, CI execution, production deployment, or merge.
