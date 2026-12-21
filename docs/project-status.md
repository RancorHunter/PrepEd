# PrepEd — current project status

**Status date:** 2026-12-21  
**Active branch:** chore/preped-code-cleanup  
**Latest question-bank commit:** 92c5e98ad7fb3caf0453cc82c2f017fa8fd8756b

## Executive status

The FNP bank contains **1,104 question records** in `data/fnp/questions.json`, grouped into 13 subject categories. The Women's Health / Pregnancy / Pediatrics category now contains **136 actual records**. The 1,000-question figure remains an initial authoring milestone, not a maximum.

AANPCB FNP-C and ANCC FNP-BC mappings remain separate on every record.

**Release gate: NOT APPROVED.** Current statuses are 1,085 clinically_reviewed records (model-assisted editorial review only), 18 pending_clinical_review new WHP records, one draft record, and **0 approved for release**. Model editorial review is not independent clinician sign-off. Do not enable release without qualified clinical review and explicit approval.

## Actual category inventory

| Category | Actual questions |
|---|---:|
| Cardiovascular | 130 |
| Respiratory and Infectious Disease | 85 |
| Endocrine, Metabolic, and Hematology | 100 |
| Gastrointestinal and Hepatobiliary | 104 |
| Women's Health, Pregnancy, and Pediatrics | 136 |
| Neurology and Psychiatry | 84 |
| Musculoskeletal and Rheumatology | 75 |
| Renal and Genitourinary | 84 |
| Dermatology and HEENT | 74 |
| Geriatrics, Prevention, Professional Practice, and Mixed Cases | 44 |
| Advanced Pharmacology and Medication Safety | 58 |
| Integrated Multisystem Cases | 60 |
| Population Health, Screening, and Prevention | 70 |
| **Total** | **1,104** |

These are actual records read from the master JSON file, not planning targets or certification blueprint weights.

## WHP source reconciliation

The uploaded source contains 134 numbered entries and 96 unique stems. Thirty-eight aligned pairs repeat the same stem; the FNP-WHP-0076 / FNP-WHP-0116 pair contains distinct objectives and was retained separately. Ninety-four unique source objectives were already represented; the two remaining source objectives were added or revised as FNP-WHP-0137 (CBT for menopausal vasomotor symptoms) and FNP-WHP-0138 (fezolinetant hepatic safety monitoring). Twenty-two additional WHP objectives outside the source were retained.

Eighteen original WHP questions (FNP-WHP-0139–FNP-WHP-0156) were added to bring the category to 136 actual records. They cover GBS screening/prophylaxis, hyperemesis safety, intrahepatic cholestasis, preterm birth management, amenorrhea, HPV follow-up, newborn prophylaxis, infant nutrition/screening, adolescent dysmenorrhea, and high-risk folate supplementation. All 18 are pending_clinical_review.

## Structural validation and references

The pre-addition audit found 1,086 unique IDs, no exact duplicate stems, correct category taxonomy, four options, a correct-option key, three distractor explanations, clinical pearls, references, and separate AANPCB/ANCC mapping objects. The 18 additions have unique IDs, four distinct options, one answer key, three distractor explanations, a clinical pearl, references, taxonomy, and both exam mappings. The WHP file contains 136 unique IDs and no exact duplicate stems.

The bank now contains **1,247 reference instances**; **328** are dated before 2022 and require item-by-item currency and supersession review. Older publication dates do not automatically mean a source is obsolete.

data/fnp/current-inventory.json and docs/fnp-content-plan.md contain the current category totals. data/fnp/coverage-inventory.json is explicitly retained as a historical 800-question foundation snapshot, not the current inventory.

## Automated test status

GitHub Actions run #1361 (run ID 50753883266) on commit 92c5e98ad7fb3caf0453cc82c2f017fa8fd8756b reported a failure in the repository-check step; the browser smoke-test step was still running at the last check. This failure is being triaged. Do not treat the suite as passed until a later run completes successfully.

## Branch policy

- All changes remain on chore/preped-code-cleanup.
- No changes were made to main or feat/fnp-question-bank-foundation.
- xtool was not accessed or modified.
- No merge or deployment was performed.

## Remaining work

1. Triage and resolve automated repository-check failures and rerun browser tests.
2. Independently verify all clinical answers and references with a qualified clinician; the 18 new questions are pending this review.
3. Review the 328 pre-2022 reference instances for claim relevance and supersession.
4. Keep all questions out of release until individually approved.


## Consolidation

The complete FNP bank is stored in the single authoritative file `data/fnp/questions.json`. The 13 category totals are derived from each record's `taxonomy.subjectId`; legacy category-specific JSON files are scheduled for removal only after the application and browser tests verify the master-file migration. The previous 1,084 count predates the 18 additional WHP records; the reconciled current total is 1,104.
