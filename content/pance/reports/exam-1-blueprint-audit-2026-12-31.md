# Exam 1 Blueprint Audit — 2026-12-31

## Scope

- Branch: `feat/pance-question-bank`
- Inventory: `PANCE-0001`–`PANCE-0300`
- Files: `batch-001.json`–`batch-014.json`
- Blueprint basis: NCCPA PANCE Content Blueprint effective January 2025.
- Audit performed against the actual question records, not the batch-level labels or prior hand-entered reports.

## Inventory and structural checks

- Questions: 300
- Unique IDs: 300
- Missing IDs: 0
- Batch sizes: 50 questions in Batch 001; 20 in Batches 002–012 and 014; 10 in Batch 013.
- All 15 NCCPA content domains are represented.
- All eight NCCPA clinical-task categories are represented.

## Medical-content distribution

| NCCPA content domain | Actual | 300-item proportional target |
|---|---:|---:|
| Cardiovascular | 33 | 33 |
| Dermatologic | 12 | 12 |
| Endocrine | 18 | 18 |
| Eyes, Ears, Nose, and Throat | 18 | 18 |
| Gastrointestinal/Nutrition | 24 | 24 |
| Genitourinary | 12 | 12 |
| Hematologic | 15 | 15 |
| Infectious Diseases | 21 | 21 |
| Musculoskeletal | 24 | 24 |
| Neurologic | 21 | 21 |
| Professional Practice | 18 | 18 |
| Psychiatry/Behavioral | 21 | 21 |
| Pulmonary | 27 | 27 |
| Renal | 15 | 15 |
| Reproductive | 21 | 21 |
| **Total** | **300** | **300** |

## Clinical-task distribution

| Clinical task | Actual | 300-item proportional target |
|---|---:|---:|
| History taking and physical examination | 48 | 48 |
| Diagnostic and laboratory studies | 30 | 30 |
| Most likely diagnosis | 54 | 54 |
| Health maintenance and prevention | 33 | 33 |
| Clinical intervention | 48 | 48 |
| Pharmaceutical therapeutics | 45 | 45 |
| Foundational scientific concepts | 24 | 24 |
| Professional practice | 18 | 18 |
| **Total** | **300** | **300** |

## Overlay checks

- Pediatric flag: 41/300 (13.67%).
- Surgical flag: 26/300 (8.67%).
- The pediatric overlay count is within the 12–15% planning range used for this bank.
- The surgical overlay count is within the 8–10% planning range used for this bank.

## Correction made during this audit

- `PANCE-0258` concerns asymptomatic bacteriuria screening in a pregnant adult. Its `pediatric` flag was incorrectly true. The flag was corrected to false; the population remains `Pregnant adult`.
- A detailed structural check identified 13 Exam 1 answer keys in Batch 011 that pointed to distractors while the option-level explanations identified a different correct option. The answer keys were corrected for `PANCE-0232`, `0233`, `0234`, `0236`, `0237`, `0238`, `0241`, `0242`, `0245`, `0246`, `0248`, `0249`, and `0250`. A subsequent structural recheck passed for all 300 questions: four options, valid answer key, three distractor explanations, at least one reference, substantive clinical pearl, and authoring/review status fields.
- The pediatric flag/population consistency check also found four adolescent records using the population value `Pediatric/adolescent`: `PANCE-0227`, `PANCE-0229`, `PANCE-0239`, and `PANCE-0248`. These remain pediatric-overlay items and were not changed.

## Conclusion and limitations

Exam 1 exactly matches the 300-question proportional allocations for all 15 content domains and all eight clinical-task categories. No numerical blueprint rebalancing is indicated.

The 13 answer-key corrections were checked against the question stems, options, and supplied clinical rationale; they have not undergone independent clinician review. This is a distribution and structural audit, not a full clinical-content verification. It does not establish that every question's domain/task classification is semantically correct, that every clinical claim and reference has been independently checked against current evidence, or that the bank has received independent clinician review. Those checks remain separate acceptance requirements before release.

