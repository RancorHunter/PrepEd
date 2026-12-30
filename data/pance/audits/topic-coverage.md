# PANCE topic coverage and 1,200-item allocation

Generated 2026-12-30 from `data/pance/topic-coverage-matrix.json` and `data/pance/questions.json`.

## Current coverage

- Current unique questions: **35**
- NCCPA-aligned topic clusters: **89**
- Topics with no mapped question: **60**
- Topics with exactly one mapped question: **24**
- Topics with multiple mapped questions: **5**
- Topics with at least one question: **29**
- Question-to-topic mappings: **35**
- Duplicate question mappings: **0**
- Unmapped or unknown question IDs: **0**
- All topics remain `requires_PA_subject_matter_review`.

The mapping is an editorial first-pass topic association, not a clinical coverage audit. One question in a topic does not establish sufficient coverage. The current 35-item bank is far too small and uneven for exam preparation.

## Medical-content allocation targets

The expected counts below sum to exactly 1,200 and preserve the NCCPA medical-content category weights. Actual counts reflect the current 35 draft questions.

| Medical content category | 1,200-item target | Current drafts | Topics with zero questions |
|---|---:|---:|---:|
| Cardiovascular | 132 | 7 | 0/6 |
| Dermatologic | 48 | 1 | 5/6 |
| Endocrine | 72 | 3 | 5/6 |
| EENT | 72 | 1 | 5/6 |
| Gastrointestinal/Nutrition | 96 | 4 | 4/8 |
| Genitourinary | 48 | 1 | 4/5 |
| Hematologic | 60 | 1 | 4/5 |
| Infectious Diseases | 84 | 5 | 2/6 |
| Musculoskeletal | 96 | 2 | 4/6 |
| Neurologic | 84 | 3 | 4/6 |
| Psychiatry/Behavioral Science | 84 | 1 | 5/6 |
| Pulmonary | 108 | 2 | 5/6 |
| Renal | 60 | 2 | 3/5 |
| Reproductive | 84 | 1 | 5/6 |
| Professional Practice | 72 | 1 | 5/6 |

## Topic allocation rule

The topic-level expected counts sum to **1200**. For the five genitourinary topic clusters, the 48-question category target is apportioned 10, 10, 10, 9, and 9. This resolves the previous 1,202-item rounding total and keeps the overall target exactly 1,200.

## Topics currently represented more than once

| Topic | Current questions | PANCE IDs |
|---|---:|---|
| Hypertension, hypotension, and shock | 2 | PANCE-CV-0001, PANCE-CV-0007 |
| Diabetes mellitus and acute glycemic emergencies | 3 | PANCE-ENDO-0001, PANCE-ENDO-0002, PANCE-ENDO-0003 |
| Spirochetal and vector-borne infections | 2 | PANCE-ID-0001, PANCE-ID-0003 |
| Cerebrovascular disease and intracranial emergencies | 2 | PANCE-NEURO-0001, PANCE-NEURO-0002 |
| Obstructive airway disease | 2 | PANCE-PULM-0001, PANCE-PULM-0002 |

## Release and authoring requirements

- Fill every zero-question topic with clinically distinct, evidence-supported items.
- Expand one-question topics with additional presentations, age groups, diagnostic decisions, treatment choices, and task mappings.
- Keep the medical-content and clinical-task marginal allocations aligned to the NCCPA blueprint.
- Maintain pediatric coverage at 12–15% and general-surgery coverage at 8–10%.
- Independently verify each item’s PA scope, answer key, distractors, clinical rationale, references, and topic mapping.
- Do not count an item toward release coverage until its PANCE-specific clinical review is approved.
