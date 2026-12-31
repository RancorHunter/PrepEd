# PANCE Batch 005 — Item-Level Evidence Verification

**Audit date:** 2026-12-30  
**Branch:** `feat/pance-question-bank`  
**Question IDs:** `PANCE-0111`–`PANCE-0130`  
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
| Cross-batch duplicate/near-duplicate findings vs prior 110 | 0 |
| Pediatric overlay items | 3/20 |
| Surgical overlay items | 2/20 |

## Item-level evidence verification

- **PANCE-0111 — Hypertrophic cardiomyopathy—three-generation family history:** 2026 HCM guideline: obtain a three-generation family history for HCM and unexplained sudden death.
- **PANCE-0112 — Lipoprotein(a)—once-in-adulthood ASCVD risk assessment:** 2026 dyslipidemia guideline: measure Lp(a) in all adults at least once for ASCVD risk assessment.
- **PANCE-0113 — Plaque psoriasis—topical treatment of limited extensor disease:** AAD guidance supports topical corticosteroids for limited plaque psoriasis on nonintertriginous skin.
- **PANCE-0114 — Diabetic ketoacidosis—most specific ketone measurement:** 2024 hyperglycemic-crises consensus: beta-hydroxybutyrate ≥3.0 mmol/L supports the ketonemia criterion for DKA.
- **PANCE-0115 — Primary adrenal insufficiency—confirmatory testing in a stable patient:** Endocrine Society recommends corticotropin stimulation to confirm primary adrenal insufficiency when stable.
- **PANCE-0116 — Acute angle-closure crisis—clinical recognition:** AAO 2025 Preferred Practice Pattern identifies the acute angle-closure clinical pattern and need for emergency IOP reduction.
- **PANCE-0117 — Overt upper gastrointestinal bleeding—timing of endoscopy:** ACG 2021 UGIB guideline suggests endoscopy within 24 hours after initial resuscitation.
- **PANCE-0118 — Acute urinary retention—initial evaluation:** AAFP urinary retention review: medication history, focused neurologic exam, and PVR/bladder volume are part of initial evaluation.
- **PANCE-0119 — Newly diagnosed immune thrombocytopenia—observation threshold:** ASH 2026 recommends observation in adults with new ITP, platelets ≥30 × 10⁹/L, and absent/minor mucocutaneous bleeding.
- **PANCE-0120 — Invasive meningococcal disease—chemoprophylaxis for close contacts:** CDC recommends prompt chemoprophylaxis for close contacts of invasive meningococcal disease regardless of vaccination.
- **PANCE-0121 — Latent syphilis of unknown duration—recommended regimen:** CDC recommends three weekly benzathine penicillin G doses for latent syphilis of unknown duration.
- **PANCE-0122 — Low back pain—red-flag history for malignancy:** ACR low-back-pain criteria: prior malignancy is a red flag that changes imaging appropriateness.
- **PANCE-0123 — Pediatric acute hematogenous osteomyelitis—abscess source control:** PIDS/IDSA suggests debridement for pediatric osteomyelitis with substantial abscess >2 cm.
- **PANCE-0124 — Bell palsy—clinical recognition of peripheral facial nerve palsy:** AAO-HNSF guideline supports clinical recognition of acute peripheral facial palsy; atypical findings need further evaluation.
- **PANCE-0125 — Panic disorder—diagnostic criteria:** NICE CG113: recurrent unexpected panic attacks plus ≥1 month concern or maladaptive behavior support panic disorder.
- **PANCE-0126 — Adult bronchiectasis—airway-clearance management:** ERS 2025 guideline strongly recommends individualized airway-clearance techniques for adult bronchiectasis.
- **PANCE-0127 — Moderate-to-severe asthma exacerbation in an adolescent—systemic corticosteroid course:** GINA 2026 recommends short-course oral systemic corticosteroids for moderate/severe adolescent asthma exacerbations.
- **PANCE-0128 — CKD and SGLT2 inhibition—tubuloglomerular feedback mechanism:** KDIGO 2024: SGLT2 inhibition restores tubuloglomerular feedback and reduces intraglomerular pressure.
- **PANCE-0129 — Cervical cancer screening—average-risk patient aged 21–29 years:** ACOG 2026: average-risk patients aged 21–29 receive cervical cytology every 3 years.
- **PANCE-0130 — Limited English proficiency—qualified medical interpreter:** HHS Section 1557: offer a qualified interpreter free of charge; language assistance must be accurate, timely, and confidential.

## Blueprint distribution

**Medical content:** {"Cardiovascular":2,"Dermatologic":1,"Endocrine":2,"Eyes, Ears, Nose, and Throat":1,"GI/nutrition":1,"Genitourinary":1,"Hematologic":1,"Infectious diseases":2,"Musculoskeletal":2,"Neurologic":1,"Psychiatry/behavioral":1,"Pulmonary":2,"Renal":1,"Reproductive":1,"Professional practice":1}

**Task categories:** {"history_taking_physical_examination":3,"health_maintenance_prevention":2,"pharmaceutical_therapeutics":4,"diagnostic_laboratory_studies":2,"most_likely_diagnosis":3,"clinical_intervention":4,"foundational_scientific_concepts":1,"professional_practice":1}

**Correct-answer positions:** {"A":5,"B":5,"C":5,"D":5}

## Duplicate screening

All 110 previously committed questions (PANCE-0001–PANCE-0110) were re-fetched from `feat/pance-question-bank` and compared with Batch 005 by clinical topic, presentation, tested decision, task, answer logic, and distractor structure. The batch was also screened internally. No duplicate or substantially similar item was identified. Related-but-distinct comparisons are documented in the QA register.

## Currentness and source notes

This batch incorporates recent guidance including the 2026 multisociety dyslipidemia and HCM guidelines, 2026 ASH ITP update, 2026 ACOG cervical screening summary, 2026 GINA strategy report, 2025 AAO angle-closure Preferred Practice Pattern, and 2025 ERS bronchiectasis guideline. Other sources include the 2024 international DKA consensus and KDIGO CKD guideline, CDC STI and meningococcal guidance, 2021 ACG UGIB guidance, and PIDS/IDSA pediatric osteomyelitis guidance. Older sources are explicitly dated in citations (including 2016 adrenal, 2018 urinary-retention, and 2013 Bell palsy guidance). No independent clinician review is claimed.

## Exam 1 allocation after Batch 005

Cumulative inventory is 130/300. Remaining allocations are in `content/pance/reports/batch-005-qa.json`. Pediatric overlay total is 17/130; 19–28 additional pediatric questions are required to finish within the 12–15% target. Surgical overlay total is 15/130; 9–15 additional surgical questions are required to finish within the 8–10% target.

## Final disposition

**Batch 005 is evidence-verified: 20/20.** Each item has a permanent sequential ID, clinical vignette, four options, one keyed answer, full rationale, three individualized distractor rationales, clinical pearl, topic-matched references, NCCPA classifications, and pediatric/surgical overlay flags.

This report does not claim independent clinician review, runtime integration, CI execution, production deployment, or merge.
