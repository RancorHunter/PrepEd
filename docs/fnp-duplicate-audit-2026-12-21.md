# PrepEd FNP Question-Bank Duplicate Audit and Reconciliation

**Repository:** `RancorHunter/PrepEd`  
**Branch audited and updated:** `chore/preped-code-cleanup`  
**Audit date:** 2026-12-21  
**Authoritative runtime file:** `data/fnp/questions.json`

## Executive result

The pre-audit cleanup-branch bank contained **1,104 records**. It had no duplicate IDs, exact normalized stems, or exact full-content fingerprints. A full-bank semantic-overlap screen produced 95 candidate pair comparisons. Manual comparison of the clinical objective, scenario, keyed answer, and rationale identified **20 redundant records across 17 duplicate clusters**. Those redundant records were removed; the best canonical versions were retained.

The reconciled bank now contains **1,084 unique question records**. No question content was rewritten. The audit removed duplicates only; it did not move any unique question to a different category.

## 1. Authoritative bank and branch reconciliation

The application on `chore/preped-code-cleanup` loads the single master file named by `data/fnp/metadata.json` (`data/fnp/questions.json`). The category-specific JSON paths are historical compatibility paths; they are not separate runtime banks on this branch. The source archive and `coverage-inventory.json` are retained for provenance and are not loaded by the FNP application.

The currently deployed Render preview was found to use `feat/barkley-prep-foundation`, whose split-category FNP bank contained 1,084 records at the time of comparison. The cleanup branch contained 1,104 records before this audit.

Branch comparison before cleanup:
- 1,082 question IDs were shared.
- Two IDs found only on the deployed branch (`FNP-RI-1019` and `FNP-PH-0031`) had their content represented on cleanup as `FNP-WHP-0135` and `FNP-WHP-0136`, respectively, after category/ID reconciliation.
- Twenty additional cleanup-branch WHP records (`FNP-WHP-0137`–`FNP-WHP-0156`) were new authored questions. Similarity screening found no duplicate among those 20; the apparent overlap between 18-month screening (`FNP-WHP-0033`) and 30-month screening (`FNP-WHP-0154`) is a distinct age-specific preventive objective.
- Thus the original branch-total difference of 20 was a net content expansion, not evidence that 20 repeated records had been imported. The duplicate cleanup below was an independent audit of the full 1,104-record cleanup bank.

The deployed branch was not merged into or modified. The cleanup branch remains separate because the branches have substantial unrelated application divergence.

## 2. Duplicate-detection method

Every record was inventoried by ID, taxonomy subject, certification eligibility, stem, options, keyed answer, and rationale. The audit applied:
1. Duplicate-ID detection.
2. Unicode- and punctuation-normalized exact-stem comparison.
3. Exact-content fingerprint comparison using normalized stem, answer-option text, keyed option, and rationale.
4. Pairwise semantic screening using stem-token similarity and matching subtopic labels.
5. Manual review of candidate pairs to distinguish repeated objectives from legitimate related questions.

Before cleanup, the bank had:
- 1,104 records and 1,104 unique IDs.
- Zero duplicate IDs.
- Zero exact normalized-stem groups.
- Zero exact full-content fingerprint groups.
- 95 semantic candidate pair comparisons screened.

Semantic similarity alone was not treated as proof of duplication. The remaining 71 candidate comparisons were retained because they tested materially different decisions, clinical settings, severity levels, age-specific recommendations, or management stages.

## 3. Confirmed duplicate clusters and canonical records retained

| Redundant record(s) removed | Canonical record retained | Repeated objective |
|---|---|---|
| `FNP-GPP-0007` | `FNP-GPM-0840` | Timed Up and Go testing in fall-risk assessment |
| `FNP-EMH-0011` | `FNP-EMH-1020` | Deintensifying hypoglycemia-causing diabetes therapy for recurrent symptomatic lows |
| `FNP-CV-1032` | `FNP-APM-0036` | Apixaban dose-reduction criteria in nonvalvular atrial fibrillation |
| `FNP-GPM-0893` | `FNP-GPM-1022` | No routine AAA screening for never-smoking men without family history |
| `FNP-WHP-0135` | `FNP-WHP-1025` | Infant RSV monoclonal-antibody prevention when maternal vaccination was not given |
| `FNP-CV-0025` | `FNP-CV-0013` | Transthoracic echocardiography for suspected symptomatic aortic stenosis |
| `FNP-GI-0008`, `FNP-GPM-0842` | `FNP-GI-0069` | Diagnostic colonoscopy after a positive FIT |
| `FNP-CV-0029` | `FNP-PH-0009` | One-time AAA ultrasound screening in men aged 65–75 who have ever smoked |
| `FNP-PH-0004`, `FNP-GPP-0037` | `FNP-RI-0030` | RSV vaccination for adults aged 50–74 with increased risk |
| `FNP-GPM-0892` | `FNP-MSK-0005` | Lifestyle and fall-prevention measures to reduce osteoporotic fracture risk |
| `FNP-WHP-0046` | `FNP-DH-0019` | Initial topical retinoid plus benzoyl-peroxide therapy for moderate acne |
| `FNP-EMH-0051`, `FNP-EMH-1027` | `FNP-APM-0015` | Withholding SGLT2 inhibitors before elective surgery |
| `FNP-EMH-0814` | `FNP-APM-0016` | Temporarily withholding metformin during significant dehydration/acute kidney injury |
| `FNP-GPM-0841` | `FNP-NP-0006` | Initial evaluation of progressive cognitive decline affecting function |
| `FNP-WHP-0040` | `FNP-RI-0918` | Supportive management of uncomplicated infant bronchiolitis |
| `FNP-IMS-0031` | `FNP-EMH-0050` | Immediate hospital-level management of febrile neutropenia |
| `FNP-RI-0812` | `FNP-RI-0035` | Airborne isolation and diagnostic workup for suspected pulmonary tuberculosis |

**Total removed:** 20 redundant records.  
**Duplicate clusters:** 17.  
**Questions rewritten:** 0.  
**Unique questions moved during this audit:** 0.

## 4. Similar questions intentionally retained

The following examples were screened and retained because the tested clinical objective is meaningfully different:
- Mild croup treated with dexamethasone versus moderate croup requiring nebulized epinephrine.
- Polymyalgia rheumatica recognition versus initial glucocorticoid treatment.
- Familial hypertrophic-cardiomyopathy clinical screening when no variant is found versus targeted cascade testing when a pathogenic variant is known.
- Nephrolithiasis recognition versus pregnancy-specific imaging selection.
- Acute pancreatitis diagnosis versus initial management.
- Developmental screening at 18 months versus the separate 30-month screening milestone.
- Uncomplicated pyelonephritis versus pyelonephritis during pregnancy.
- BPH use of a 5-alpha-reductase inhibitor versus combination treatment with an alpha blocker.

These are not counted as duplicates merely because they involve the same disease or guideline.

## 5. Final category inventory and certification eligibility

All remaining records are eligible for both certifications. AANPCB FNP-C and ANCC FNP-BC counts are identical.

| FNP category | AANPCB FNP-C | ANCC FNP-BC |
|---|---:|---:|
| Cardiovascular | 128 | 128 |
| Respiratory and Infectious Disease | 84 | 84 |
| Endocrine, Metabolic, and Hematology | 96 | 96 |
| Gastrointestinal and Hepatobiliary | 102 | 102 |
| Women's Health, Pregnancy, and Pediatrics | 133 | 133 |
| Neurology and Psychiatry | 84 | 84 |
| Musculoskeletal and Rheumatology | 75 | 75 |
| Renal and Genitourinary | 84 | 84 |
| Dermatology and HEENT | 74 | 74 |
| Geriatrics, Prevention, Professional Practice, and Mixed Cases | 41 | 41 |
| Advanced Pharmacology and Medication Safety | 58 | 58 |
| Integrated Multisystem Cases | 59 | 59 |
| Population Health, Screening, and Prevention | 66 | 66 |
| **Total** | **1,084** | **1,084** |

## 6. Data integrity and review status

After cleanup:
- 1,084 unique question IDs.
- 13 recognized subject categories; no missing or unknown subject assignments.
- No exact normalized duplicate stems or full-content duplicates.
- Both AANPCB and ANCC mapping objects remain present and valid for all retained records.
- Review statuses: 1,065 model-editorially-reviewed, 18 pending clinical review, 1 draft, and 0 independently approved for release.

The label `clinically_reviewed` represents model editorial review only. It is not independent clinician sign-off or release approval.

## 7. Updated safeguards and inventory artifacts

The repository validation now checks duplicate IDs, normalized stems, and exact-content fingerprints. The semantic-overlap script continues to report candidate pairs for human review but does not fail CI solely because two questions share a disease, subtopic, or clinical vocabulary. Exact duplicate IDs, stems, or content remain blocking validation errors.

Updated artifacts:
- `data/fnp/questions.json` — removed the 20 confirmed redundant records.
- `data/fnp/metadata.json` — actual category counts and review totals synchronized.
- `data/fnp/current-inventory.json` — total, category counts, and WHP ID inventory synchronized.
- `data/fnp/reference-audit.json` — reference-instance and source counts recalculated from the retained bank.
- `docs/fnp-content-plan.md` — final actual counts documented.
- `tests/question-bank.test.mjs` and `tests/fnp-ui.test.mjs` — expected counts and canonical-question assertions updated.
- `scripts/validate-question-bank.mjs` and `scripts/audit-question-overlap.mjs` — duplicate safeguards strengthened.

The FNP application code on the cleanup branch already renders one certification-eligible count per category, and the UI test now expects the reconciled totals for both certifications. The cleanup branch was not deployed to the Render preview because that preview is configured to use the separate `feat/barkley-prep-foundation` branch; no unrelated deployed branch was changed.
