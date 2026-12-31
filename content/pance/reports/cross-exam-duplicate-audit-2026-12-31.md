# PANCE Exams 1–2: Cross-Exam Audit and Corrective Work — 2026-12-31

## Scope

- Repository: `RancorHunter/PrepEd`
- Branch: `feat/pance-question-bank`
- Exam 1: `PANCE-0001`–`PANCE-0300`
- Exam 2: `PANCE-0301`–`PANCE-0600`
- Blueprint: NCCPA PANCE Content Blueprint effective January 2025.
- This report records confirmed duplicate corrections and the remaining adjudication queue. It does not claim independent clinician review or release approval.

## Exam 2 actual inventory and blueprint distribution

The 300 current Exam 2 records were recounted from Batches 015–029. IDs remain contiguous from PANCE-0301 through PANCE-0600, with 300 records.

### Clinical tasks

| Clinical task | Actual | 300-item target | Difference |
|---|---:|---:|---:|
| History taking / physical examination | 46 | 48 | -2 |
| Diagnostic / laboratory studies | 30 | 30 | 0 |
| Most likely diagnosis | 52 | 54 | -2 |
| Health maintenance / prevention | 27 | 33 | -6 |
| Clinical intervention | 64 | 48 | +16 |
| Pharmaceutical therapeutics | 45 | 45 | 0 |
| Foundational scientific concepts | 20 | 24 | -4 |
| Professional practice | 16 | 18 | -2 |
| **Total** | **300** | **300** | **0** |

Two additional task-classification corrections were made after item-level review: `PANCE-0364` is diagnostic/laboratory studies because it tests next-step imaging after a nondiagnostic ultrasound, and `PANCE-0405` is diagnostic/laboratory studies because it tests urinalysis and urine culture as the initial workup. The clinical-intervention excess is therefore 16 rather than 18. A 16-item task rebalance remains required; it must replace or genuinely reclassify decisions based on the question actually being tested, not alter labels to force the totals.

### Medical-content domains

After correcting clear content-domain misclassifications found during this pass:

| NCCPA domain | Actual | Approx. target |
|---|---:|---:|
| Cardiovascular | 33 | 33 |
| Dermatologic | 12 | 12 |
| Endocrine | 18 | 18 |
| Eyes/Ears/Nose/Throat | 17 | 18 |
| Gastrointestinal/Nutrition | 23 | 24 |
| Genitourinary | 13 | 12 |
| Hematologic | 15 | 15 |
| Infectious Diseases | 22 | 21 |
| Musculoskeletal | 24 | 24 |
| Neurologic | 20 | 21 |
| Professional Practice | 19 | 18 |
| Psychiatry/Behavioral | 21 | 21 |
| Pulmonary | 27 | 27 |
| Renal | 14 | 15 |
| Reproductive | 22 | 21 |
| **Total** | **300** | **300** |

Corrections:
- `PANCE-0360`: moved from Neurologic to Genitourinary; the item tests pediatric testicular torsion.
- `PANCE-0598`: moved from Professional Practice to Infectious Diseases; the item tests universal adult hepatitis B vaccination.
- `PANCE-0600`: moved from Professional Practice to Reproductive; the item tests Tdap during pregnancy.

The resulting domain deviations are small but should be retained in the final combined-exam reconciliation rather than hidden.

### Overlays

- Pediatric: 40/300 (13.33%).
- Surgical: 29/300 (9.67%).
- Both remain within the bank's planning ranges.

The current README previously listed 41 pediatric and 28 surgical flags for Exam 2; the actual records in Batches 015–029 yield 40 and 29 respectively.

## Confirmed duplicate-decision corrections in Batch 029

Six items were replaced while preserving IDs, domains, clinical-task categories, and overlay flags:

| ID | Prior repeated decision | Replacement decision |
|---|---|---|
| PANCE-0584 | Lung-cancer screening eligibility repeated PANCE-0089 and PANCE-0592 | OSA population screening in asymptomatic adults |
| PANCE-0585 | Cluster-headache acute treatment repeated PANCE-0144 and PANCE-0452 | Parkinson disease initial symptomatic pharmacotherapy |
| PANCE-0587 | Acute gout flare pharmacotherapy repeated several prior gout-treatment items | Initial pharmacologic fracture prevention in primary osteoporosis |
| PANCE-0592 | Lung-cancer screening eligibility repeated PANCE-0089 and PANCE-0584 | COPD screening in asymptomatic adults |
| PANCE-0594 | Acne combination therapy repeated PANCE-0304 | Hidradenitis suppurativa topical therapy |
| PANCE-0596 | HCV antibody-to-RNA confirmation repeated PANCE-0384 | HIV laboratory diagnostic algorithm after a reactive Ag/Ab assay |

Evidence sources were checked for these replacements: USPSTF OSA screening (2022), AAN Parkinson dopaminergic therapy guideline (2021), ACP osteoporosis pharmacotherapy guideline (2023), USPSTF COPD screening (2022), AAD hidradenitis suppurativa guideline (current 2026 page), and CDC HIV diagnostic guidance / CDC-APHL laboratory testing update.

The updated Batch 029 was fetched back from GitHub. Structural verification passed for all 20 records: four options, valid answer key, three distractor explanations, at least one reference, and substantive clinical pearl. Answer-key totals remain A=5, B=5, C=6, D=4.

## Cross-exam duplicate clusters requiring adjudication

These are high-overlap clusters identified by comparing the current Exam 1 and Exam 2 subcategories and tested decisions. Similar disease labels do not automatically prove duplication; the clinical decision, task, patient population, and intended learning objective must be compared before replacing an item.

| Cluster | IDs requiring item-level comparison | Audit concern |
|---|---|---|
| Major depressive disorder diagnosis | PANCE-0031, PANCE-0561 | Repeated diagnostic decision |
| Mania / bipolar I diagnosis | PANCE-0033, PANCE-0551, PANCE-0562 | Repeated manic-episode diagnostic decision |
| Parkinson disease diagnosis | PANCE-0029, PANCE-0566 | Repeated clinical diagnosis |
| Psoriasis diagnosis | PANCE-0054, PANCE-0575 | Repeated clinical recognition |
| Delirium diagnosis | PANCE-0145, PANCE-0517 | Repeated acute fluctuating inattention diagnosis |
| PTSD diagnosis | PANCE-0084, PANCE-0518 | Repeated duration / symptom-cluster diagnosis |
| Capacity assessment | PANCE-0034, PANCE-0379, PANCE-0513, PANCE-0559, PANCE-0576 | Several items may test the same four-abilities / refusal decision |
| Informed consent | PANCE-0250, PANCE-0357, PANCE-0560, PANCE-0577 | Repeated consent elements and capacity |
| Medical-error disclosure | PANCE-0110, PANCE-0514 | Repeated disclosure duty |
| Qualified interpreter use | PANCE-0130, PANCE-0230, PANCE-0515 | Repeated language-access decision |
| Adolescent confidentiality | PANCE-0229, PANCE-0516 | Repeated limits and safety exceptions |
| Melanoma recognition / biopsy | PANCE-0073, PANCE-0173, PANCE-0351, PANCE-0415, PANCE-0543 | Several items may overlap across diagnosis, history, and biopsy technique |
| Acute angle-closure glaucoma | PANCE-0116, PANCE-0434, PANCE-0545 | Diagnosis and emergency treatment need separation |
| Iron deficiency anemia | PANCE-0046, PANCE-0336, PANCE-0366, PANCE-0409, PANCE-0443, PANCE-0547, PANCE-0597 | Multiple diagnosis, evaluation, and treatment items; distinct tasks must be preserved |
| Acute gout | PANCE-0016, PANCE-0264, PANCE-0327, PANCE-0372, PANCE-0413, PANCE-0442, PANCE-0549, PANCE-0587 | Repeated diagnosis / acute-flare treatment decisions |
| Acute cholecystitis | PANCE-0077, PANCE-0356, PANCE-0408, PANCE-0449, PANCE-0465 | Diagnosis and definitive-management decisions may be repeated |
| Appendicitis | PANCE-0014, PANCE-0325, PANCE-0364, PANCE-0402, PANCE-0448 | Repeated diagnosis / imaging / management decisions |
| Ectopic pregnancy | PANCE-0041, PANCE-0349, PANCE-0370, PANCE-0406, PANCE-0556 | Several items concern unstable ectopic pregnancy or recognition |
| Testicular torsion | PANCE-0045, PANCE-0360, PANCE-0419 | Diagnosis and emergency treatment need separation |
| Acute pancreatitis | PANCE-0011, PANCE-0012, PANCE-0343, PANCE-0417, PANCE-0457 | Diagnosis and fluid-management decisions may be repeated |
| COPD exacerbation | PANCE-0007, PANCE-0377, PANCE-0403, PANCE-0441, PANCE-0572 | Antibiotic, steroid-duration, and diagnosis decisions need item-level separation |
| Sinusitis / ABRS | PANCE-0237, PANCE-0352, PANCE-0582, PANCE-0583 | Pediatric criteria, adult antibiotic threshold, and observation decisions need separation |
| Lung-cancer screening | PANCE-0089, PANCE-0584, PANCE-0592 | Corrected in Batch 029; the two replacements now test distinct screening recommendations |

## Evidence and structural status

- Exam 1: the existing audit reports 300/300 structurally valid records and exact blueprint task/domain totals. Its answer-key corrections and prior duplicate-screen replacements are documented in `exam-1-blueprint-audit-2026-12-31.md`.
- Exam 2: 300 records are present. Structural checks have been performed in prior batch audits and Batch 029 was rechecked after the six replacements.
- Exam 2 authoring status remains 220 `evidence_based_verified` and 80 `complete_draft`. The 80 drafts are in Batches 024–026 and 028. All items remain `not_independently_reviewed`.
- No independent clinician review is claimed.

## Remaining work before either exam can be frozen

1. Complete the full semantic adjudication of the cross-exam clusters above, including stem, answer, rationale, distractors, task, population, and learning-objective comparisons.
2. Replace every confirmed repeated clinical decision while preserving stable IDs, domain totals, task totals, and pediatric/surgical overlays.
3. Rebalance Exam 2's task distribution by resolving the 18-item intervention excess and the corresponding deficits; do not relabel items without a content-based reason.
4. Complete source-by-source claim verification for all 80 `complete_draft` questions in Exam 2.
5. Recompute both exams together after all replacements and verify unique IDs, answer keys, option/distractor alignment, domain/task totals, overlay counts, and semantic uniqueness.
6. Do not label either exam frozen, independently reviewed, or release-approved until those checks are actually complete.

**Status: active audit; not complete; not frozen; no release approval.**
