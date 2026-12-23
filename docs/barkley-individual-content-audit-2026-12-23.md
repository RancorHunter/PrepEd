# Barkley Prep — Individual Content Audit Register and Interim Report

**Audit date:** 2026-12-23  
**Repository:** `RancorHunter/PrepEd`  
**Branch:** `feat/barkley-prep-foundation`  
**Scope:** Barkley Prep only

## Authoritative inventory

- Active bank: 550 questions in 12 JSON batches.
- IDs: `BARKLEY-0001` through `BARKLEY-0550`.
- Current source batches are `data/barkley/batches/batch-01.json` through `batch-12.json`.
- The original `1-541.docx` source document was located in the user's ChatGPT Library. It is not stored in this repository. The recovery note documents the nine supplemental questions 542–550 and the 550-question structured export.
- The audit ledger is `data/barkley/clinical-review/audit-register.json`, with one record for each active question.

## Subject counts at this checkpoint

| Subject | Questions |
|---|---:|
| Cardiovascular | 57 |
| Dermatology | 13 |
| Endocrine / Metabolic | 25 |
| Eyes / Ears / Nose / Throat | 99 |
| Gastrointestinal / Hepatobiliary | 18 |
| General Primary Care | 23 |
| Hematology / Immunology | 23 |
| Musculoskeletal / Rheumatology | 16 |
| Neurology / Psychiatry | 19 |
| Pediatrics / Development | 57 |
| Preventive Health | 77 |
| Professional Role / Evidence | 11 |
| Renal / Genitourinary | 26 |
| Respiratory / Infectious | 51 |
| Women's Health / Pregnancy | 35 |
| **Total** | **550** |

These are the current recorded mappings, not a claim that all 550 mappings have been individually confirmed. Subject mapping remains part of the individual review.

## Individual review dispositions

| Disposition | Count |
|---|---:|
| Corrected and verified | 50 |
| Verified without changes | 0 |
| Needs evidence | 0 |
| Unresolved | 0 |
| Pending individual review | 500 |
| **Total** | **550** |

Pending is an explicit work-in-progress state and is not counted as verified. The audit is not complete.

## Questions 1–50 individually reviewed

Questions `BARKLEY-0001`–`BARKLEY-0050` have been reviewed across the requested criteria: clinical claim, answer key, all four options, correct rationale, all distractors, clinical pearl, source support, subject mapping, clarity, and educational value.

Changes made in this tranche include:
- Replaced generic reference labels with direct primary or authoritative source URLs for each reviewed item.
- Corrected all three distractor explanations for question 18, which had contained unrelated heart-failure medication text.
- Corrected subject and exam-domain mappings where cardiovascular, endocrine, or other learning objectives had been assigned to unrelated categories (including prior ENT misclassifications).
- Updated guideline references for current 2026 recommendations, including GOLD 2026 and GINA 2026.
- Reconciled the current 2026 HRSA cervical screening guidance and the plan-year 2027 effective date in questions 4–5.
- Added current official sources for the 2025 hypertension guideline, 2025 primary aldosteronism guideline, 2026 dyslipidemia guideline, and other topic-specific authorities.

Every change is recorded in the per-question audit ledger. The question bank's learner-facing `reviewStatus` remains `draft`; this audit ledger is separate from release-status controls.

## Automated audit infrastructure

Added:
- `scripts/validate-barkley-audit.mjs`
- `tests/barkley-audit.test.mjs`
- `npm run audit:barkley`

The validator checks the 550-question inventory, sequential IDs, unique IDs, required four-option structure, answer-key validity, rationale and distractor completeness, clinical pearls, references, subject/exam mapping consistency, exact normalized stem duplicates, one audit record per active question, and evidence/scope requirements for any question marked verified.

This validator is structural and administrative QA. It does not replace the individual clinical review or manual near-duplicate assessment.

## Remaining work

1. Individually review questions 51–550 against current authoritative sources.
2. Correct any clinical errors, weak distractors, rationale defects, reference issues, and taxonomy errors discovered.
3. Perform a complete manual near-duplicate/objective-overlap review across all 550 questions.
4. Reconcile the structured questions against the original 1–541 Word source and supplemental 542–550 records where original content is available.
5. Run the Barkley validator and full application test suite after all changes.
6. Confirm production behavior and deploy only after the final audit and test gate.

**Checkpoint:** 50 / 550 individually reviewed (9.1%). The Barkley content audit is in progress and must not be represented as complete.
