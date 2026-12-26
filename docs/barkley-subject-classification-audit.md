# Barkley Prep subject-classification and metadata audit

**Repository:** `RancorHunter/PrepEd`  
**Source branch audited:** `Unified-PrepEd-release`  
**Audit branch:** `audit/barkley-subject-classification`  
**Question bank:** `data/barkley/batches/`  
**Verified inventory:** 553 questions in 13 batches

## Method and scope

The review compares the question topic, clinical stem, answer, rationale, clinical pearl, taxonomy subtopic, stated learning objective, and Barkley exam mapping. Keyword matches are screening signals only; comorbidities and contextual details do not override the primary learning objective.

This pass found both subject classification errors and cross-record metadata contamination (topic/subtopic text unrelated to the actual stem). Corrections below are limited to clear, directly evidenced mismatches. It is not a declaration that all 553 items have completed a new independent clinical evidence review.

## Documented corrections

| Question ID | Previous subject / metadata | Corrected subject / metadata | Reason |
|---|---|---|---|
| BARKLEY-0054 | Endocrine / Metabolic | Respiratory / Infectious | COPD controller escalation and inhaled corticosteroid use are respiratory-disease management objectives. |
| BARKLEY-0058 | Endocrine / Metabolic | Respiratory / Infectious | The primary objective is outpatient community-acquired pneumonia treatment; diabetes and COPD are comorbidities. |
| BARKLEY-0353 | Gastrointestinal / Hepatobiliary | Respiratory / Infectious | The question tests acute COPD exacerbation management. |
| BARKLEY-0362 | Cardiovascular | 52 | 9.40% |
| Dermatology | 24 | 4.34% |
| Endocrine / Metabolic | 26 | 4.70% |
| Eyes / Ears / Nose / Throat | 32 | 5.79% |
| Gastrointestinal / Hepatobiliary | 29 | 5.24% |
| General Primary Care | 22 | 3.98% |
| Hematology / Immunology | 25 | 4.52% |
| Musculoskeletal / Rheumatology | 32 | 5.79% |
| Neurology / Psychiatry | 48 | 8.68% |
| Pediatrics / Development | 63 | 11.39% |
| Preventive Health | 49 | 8.86% |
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

## Remaining limitation

The 18 documented item and metadata corrections do not establish complete semantic validation of all 553 questions. The existing audit register's evidence-review status must not be interpreted as a new independent specialist sign-off. The full browser suite must pass after these changes before PR #22 is considered ready.
