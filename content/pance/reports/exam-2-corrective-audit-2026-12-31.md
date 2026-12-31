# Exam 2 Corrective Audit — 2026-12-31

## Scope

- Branch: `feat/pance-question-bank`
- Inventory: PANCE-0301–PANCE-0600, Batches 015–029.
- Blueprint: NCCPA PANCE Content Blueprint effective January 2025.
- This report supersedes earlier stale statements about a 16-item task excess and 80 `complete_draft` items.

## Current inventory and status

- 300/300 questions populated with contiguous IDs PANCE-0301–PANCE-0600.
- Direct structural recount: all 300 records have four answer options, valid answer keys, three distractor rationales, references, and clinical pearls.
- All 300 currently carry `evidence_based_verified`.
- All 300 remain `not_independently_reviewed`.
- Batches 024–026 and 028 (80 items) are not `complete_draft` in the current branch. All 80 are marked `evidence_based_verified`; their separate source-currency audit is recorded in `exam-2-evidence-audit-2026-12-31.md`.

## Clinical-task distribution

The current records were recounted after the committed task corrections to PANCE-0364 and PANCE-0405. The actual distribution exactly matches the 300-item proportional target in every task category. The previously reported 64 clinical-intervention items and 16-item excess were stale counts; no further task rebalancing is required.

| Clinical task | Actual | Target |
|---|---:|---:|
| History taking / physical examination | 48 | 48 |
| Diagnostic / laboratory studies | 30 | 30 |
| Most likely diagnosis | 54 | 54 |
| Health maintenance / prevention | 33 | 33 |
| Clinical intervention | 48 | 48 |
| Pharmaceutical therapeutics | 45 | 45 |
| Foundational scientific concepts | 24 | 24 |
| Professional practice | 18 | 18 |
| **Total** | **300** | **300** |

## Content-domain distribution

| NCCPA domain | Actual | Target |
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

The one-item domain deviations are retained rather than changing clinically correct classifications solely to force target totals.

## Overlay distribution

- Pediatric: 39/300 (13.00%; planning range 12–15%).
- Surgical: 25/300 (8.33%; planning range 8–10%).

The previously published counts of 40 pediatric and 29 surgical were incorrect for the current branch and are superseded by this direct recount.

## Corrective actions

- PANCE-0364 was reclassified from clinical intervention to diagnostic/laboratory studies because its principal decision is escalation after a nondiagnostic pediatric appendicitis ultrasound.
- PANCE-0405 was reclassified from clinical intervention to diagnostic/laboratory studies because its principal decision is diagnostic workup rather than treatment.
- PANCE-0346, PANCE-0413: updated knee osteoarthritis references to the 2026 ACR guideline.
- PANCE-0365: updated acute ischemic stroke reference to the 2026 AHA/ASA guideline.
- PANCE-0588: refreshed severe hypertriglyceridemia references and wording to ADA Standards of Care 2026 and the 2026 ACC/AHA dyslipidemia guideline.
- PANCE-0599: added the 2023 AAFP clinical review alongside EULAR recommendations.
- PANCE-0379: replaced a confirmed duplicate decision-capacity/refusal question with medical-record late-entry integrity.
- PANCE-0403: replaced a repeated COPD-exacerbation antibiotic-indication question with noninvasive ventilation for acute hypercapnic respiratory failure.
- PANCE-0543: replaced a near-duplicate melanoma-evolution question with personal/familial melanoma-risk history.
- Six earlier Batch 029 replacements remain: PANCE-0584, 0585, 0587, 0592, 0594, and 0596.

## Final disposition

Exam 2's inventory and task distribution are reconciled. The 80 items in Batches 024–026 and 028 have completed source-currency review and are correctly represented as `evidence_based_verified` in the current branch. The listed cross-exam semantic-duplicate clusters have been manually adjudicated and confirmed repeated decisions replaced. No Exam 3 work, merge, or production deployment is included. Independent clinician review remains outstanding for all Exam 2 items.
