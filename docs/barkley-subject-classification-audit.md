# Barkley Prep subject-classification and metadata audit

**Repository:** `RancorHunter/PrepEd`  
**Source branch audited:** `Unified-PrepEd-release`  
**Audit branch:** `audit/barkley-subject-classification`  
**Question bank:** `data/barkley/batches/`  
**Verified inventory:** 553 questions in 13 batches

## Method and scope

The review compares each question's topic, clinical stem, answer, rationale, clinical pearl, taxonomy subtopic, stated learning objective, and Barkley exam mapping. Keyword matches are screening signals only; comorbidities and contextual details do not override the primary learning objective.

This pass found subject-classification errors and cross-record metadata contamination, including topic/subtopic labels and clinical pearls unrelated to the actual question. Corrections below are limited to clear, directly evidenced mismatches. This is not a declaration that all 553 items have completed a new independent clinical evidence review.

## Documented corrections

| Question ID | Previous subject / metadata | Corrected subject / metadata | Reason |
|---|---|---|---|
| BARKLEY-0054 | Endocrine / Metabolic | Respiratory / Infectious | COPD controller escalation and inhaled corticosteroid use are respiratory-disease management objectives. |
| BARKLEY-0058 | Endocrine / Metabolic | Respiratory / Infectious | The primary objective is outpatient community-acquired pneumonia treatment; diabetes and COPD are comorbidities. |
| BARKLEY-0353 | Gastrointestinal / Hepatobiliary | Respiratory / Infectious | The question tests acute COPD exacerbation management. |
| BARKLEY-0362 | Cardiovascular | Endocrine / Metabolic | The objective is eligibility for anti-obesity pharmacotherapy; hypertension is a qualifying comorbidity. |
| BARKLEY-0401 | Endocrine / Metabolic; unrelated CYP3A4 topic, distractor explanation, and clinical pearl | Dermatology; pediatric atopic dermatitis | Repaired unrelated carryover content and aligned subject/exam mapping to the actual skin condition. |
| BARKLEY-0403 | Renal / Genitourinary; unrelated acetaminophen-hepatotoxicity topic | General Primary Care; thermal burn depth classification | Repaired unrelated topic and aligned to the existing clinical-review disposition. |
| BARKLEY-0455 | Renal / Genitourinary; unrelated scarlet-fever subtopic | Renal / Genitourinary; Wilms tumor | Corrected unrelated subtopic and added explicit learning objective. |
| BARKLEY-0456 | Hematology / Immunology; unrelated dyslipidemia subtopic | Hematology / Immunology; neuroblastoma | Corrected unrelated subtopic and added explicit learning objective. |
| BARKLEY-0306 | Pediatrics / Development; unrelated Jones-criteria topic | Pediatrics / Development; Erikson autonomy stage | Corrected unrelated topic metadata; the stem tests toddler psychosocial development. |
| BARKLEY-0409 | Hematology / Immunology; unrelated number-needed-to-treat subtopic | Hematology / Immunology; fever in sickle cell disease | Corrected unrelated subtopic and added explicit fever-emergency objective. |
| BARKLEY-0410 | Hematology / Immunology; unrelated motivational-interviewing subtopic | Hematology / Immunology; childhood leukemia workup | Corrected unrelated subtopic and aligned it to CBC/peripheral-smear evaluation. |
| BARKLEY-0451 | GI / Hepatobiliary; unrelated hemochromatosis subtopic | GI / Hepatobiliary; Hirschsprung disease | Corrected unrelated subtopic and added neonatal bowel-obstruction objective. |
| BARKLEY-0452 | GI / Hepatobiliary; unrelated head-lice subtopic | GI / Hepatobiliary; physiologic infant reflux | Corrected unrelated subtopic and aligned it to conservative management. |
| BARKLEY-0453 | Dermatology; unrelated onychomycosis subtopic | Dermatology; candidal diaper dermatitis | Corrected unrelated subtopic and aligned it to fold involvement and satellite lesions. |
| BARKLEY-0454 | Respiratory / Infectious; unrelated pediatric lipid subtopic and hyponatremia pearl | Pediatrics / Development; aspirin and Reye syndrome | Reclassified the pediatric medication-safety objective and replaced the unrelated clinical pearl. |
| BARKLEY-0457 | Renal / Genitourinary; unrelated hip-fracture subtopic and rubella pearl | Renal / Genitourinary; imaging after febrile UTI | Corrected subtopic and replaced the unrelated clinical pearl with UTI imaging follow-up. |
| BARKLEY-0458 | Respiratory / Infectious; unrelated hordeolum subtopic | Respiratory / Infectious; preschool asthma reliever | Corrected unrelated subtopic and added explicit SABA-reliever objective. |
| BARKLEY-0459 | Respiratory / Infectious; unrelated chalazion subtopic | Respiratory / Infectious; preschool persistent-asthma controller | Corrected unrelated subtopic and added explicit daily-ICS controller objective. |
| BARKLEY-0326 | Preventive Health; generic “Age 16” topic | Preventive Health; routine MenACWY booster at age 16 | Replaced the overly generic topic/subtopic with the actual adolescent immunization objective. |
| BARKLEY-0412 | Preventive Health; generic “TMP-SMX” metadata | Respiratory / Infectious; PJP prophylaxis in HIV | Synchronized the source classification with the existing clinical-review finding and actual opportunistic-infection prevention objective. |
| BARKLEY-0418 | Women's Health / Pregnancy; truncated “St” topic | Women's Health / Pregnancy; St. John's wort interaction with hormonal contraception | Repaired truncated topic/subtopic and stated the enzyme-induction learning objective. |
| BARKLEY-0420 | Respiratory / Infectious; generic “TMP-SMX” metadata | Hematology / Immunology; TMP-SMX–warfarin interaction | Synchronized taxonomy with the existing review finding and anticoagulation/bleeding-risk objective. |
| BARKLEY-0517 | Professional Role / Evidence; generic “ICD-10-CM” label | Professional Role / Evidence; ICD-10-CM diagnosis coding | Expanded topic/subtopic and stated the distinction between diagnosis and service coding. |
| BARKLEY-0518 | Professional Role / Evidence; generic “CPT” label | Professional Role / Evidence; CPT evaluation-and-management coding | Expanded topic/subtopic and stated the professional service coding objective. |

For all 24 corrected records, question IDs and source records were preserved. Taxonomy and Barkley exam mappings were synchronized. Corresponding clinical-review register entries were reconciled. Unrelated clinical pearls on BARKLEY-0454 and BARKLEY-0457 were replaced.

## Reconciled inventory

- Total: 553
- Batches 01–10: 50 each (500)
- Batch 11: 41
- Batch 12: 9
- Batch 13: 3
- IDs: BARKLEY-0001 through BARKLEY-0553, unique and sequential
- Taxonomy-to-exam-domain mapping mismatches: 0

## Subject totals after corrections

| Subject | Questions | Share |
|---|---:|---:|
| Cardiovascular | 52 | 9.40% |
| Dermatology | 24 | 4.34% |
| Endocrine / Metabolic | 26 | 4.70% |
| Eyes / Ears / Nose / Throat | 32 | 5.79% |
| Gastrointestinal / Hepatobiliary | 29 | 5.24% |
| General Primary Care | 22 | 3.98% |
| Hematology / Immunology | 26 | 4.70% |
| Musculoskeletal / Rheumatology | 32 | 5.79% |
| Neurology / Psychiatry | 48 | 8.68% |
| Pediatrics / Development | 63 | 11.39% |
| Preventive Health | 48 | 8.68% |
| Professional Role / Evidence | 38 | 6.87% |
| Renal / Genitourinary | 30 | 5.42% |
| Respiratory / Infectious | 43 | 7.78% |
| Women's Health / Pregnancy | 40 | 7.23% |
| **Total** | **553** | **100.00%** |

Percentages are calculated from 553 questions and rounded to two decimal places.

## Separation and validation

- Barkley records retain `BARKLEY-####` IDs.
- Barkley remains loaded through its own adapter and 13-batch source.
- Targeted tests reject CCRN and CMC IDs at the Barkley normalizer.
- CCRN-side reciprocal rejection tests are maintained on the separate CCRN development branch.
- Automated validators confirm inventory, ID uniqueness, and taxonomy/exam-domain consistency.
- Regression tests cover documented topic/subtopic/learning-objective repairs and ensure unrelated clinical pearls are not reintroduced.

## Remaining limitation

The 24 documented item and metadata corrections do not establish complete semantic validation of all 553 questions. The existing audit register's evidence-review status must not be interpreted as a new independent specialist sign-off. Full CI and browser regression must pass after the latest corrections before PR #22 is considered ready.
