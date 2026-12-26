# Barkley Prep subject-classification audit

**Repository:** `RancorHunter/PrepEd`  
**Source branch audited:** `Unified-PrepEd-release`  
**Question bank:** `data/barkley/batches/`  
**Verified inventory:** 553 questions in 13 batches

## Method

The audit compared each question's topic, clinical stem, answer, rationale, and stated learning objective with its assigned subject. Keyword-only matches were treated as screening signals, not proof of a classification error. Cross-disciplinary comorbidities and contextual details were not used to override the primary learning objective.

## Evidence-based subject corrections

| Question ID | Previous subject | Correct subject | Reason |
|---|---|---|---|
| BARKLEY-0054 | Endocrine / Metabolic | Respiratory / Infectious | COPD controller escalation and ICS use are respiratory-disease management. Eosinophils modify the treatment decision but are not the primary subject. |
| BARKLEY-0058 | Endocrine / Metabolic | Respiratory / Infectious | The objective is empiric outpatient treatment of community-acquired pneumonia. Diabetes and COPD are comorbidities affecting antibiotic selection. |
| BARKLEY-0353 | Gastrointestinal / Hepatobiliary | Respiratory / Infectious | The question tests acute COPD exacerbation management, not gastrointestinal disease. |
| BARKLEY-0362 | Cardiovascular | Endocrine / Metabolic | The objective is eligibility for anti-obesity pharmacotherapy; hypertension is the qualifying weight-related comorbidity. |

All four question IDs and source records were preserved. Both the question taxonomy and corresponding clinical-review register subjectId were updated. No question was added or removed.

## Reconciled inventory

- Total: 553
- Batches 01–10: 50 each (500)
- Batch 11: 41
- Batch 12: 9
- Batch 13: 3
- IDs: BARKLEY-0001 through BARKLEY-0553, unique and sequential

## Subject totals after corrections

| Subject | Questions | Share |
|---|---:|---:|
| Preventive Health | 49 | 8.86% |
| Women's Health / Pregnancy | 40 | 7.23% |
| General Primary Care | 21 | 3.80% |
| Cardiovascular | 52 | 9.40% |
| Endocrine / Metabolic | 27 | 4.88% |
| Respiratory / Infectious | 44 | 7.96% |
| Pediatrics / Development | 62 | 11.21% |
| Neurology / Psychiatry | 48 | 8.68% |
| Eyes / Ears / Nose / Throat | 32 | 5.79% |
| Gastrointestinal / Hepatobiliary | 29 | 5.24% |
| Renal / Genitourinary | 31 | 5.61% |
| Musculoskeletal / Rheumatology | 32 | 5.79% |
| Dermatology | 23 | 4.16% |
| Hematology / Immunology | 25 | 4.52% |
| Professional Role / Evidence | 38 | 6.87% |
| **Total** | **553** | **100.00%** |

Percentages are calculated from 553 source questions and rounded to two decimal places; displayed percentages may sum to 99.99% or 100.01% due to rounding.

## Remaining limitation

This is a targeted semantic correction pass, not a claim that an independent specialist has clinically re-reviewed all 553 items. The existing register's per-item review status remains unchanged except for the documented subject-mapping correction notes above. The automated validator checks structure and register consistency; it does not prove semantic classification or reference currency.
