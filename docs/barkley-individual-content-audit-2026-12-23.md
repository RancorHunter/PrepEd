> **Historical snapshot:** This 2026-12-23 audit was recorded against the then-current `feat/barkley-prep-foundation` branch. It is superseded for current classification, metadata, and regression status by [`barkley-subject-classification-audit.md`](barkley-subject-classification-audit.md). Current production is `Unified-PrepEd-release`; the active audit branch is `audit/barkley-subject-classification`.

# Barkley Prep — Individual Content Audit

**Audit date:** 2026-12-23  
**Repository:** `RancorHunter/PrepEd`  
**Branch:** `feat/barkley-prep-foundation`  
**Scope:** Barkley Prep only

## Authoritative inventory

- Active bank: **553 questions** in 13 JSON batches.
- IDs: `BARKLEY-0001` through `BARKLEY-0553`.
- Original source: `1-541.docx` in the user's ChatGPT Library; nine supplemental questions cover 542–550.
- Audit ledger: `data/barkley/clinical-review/audit-register.json`.
- Each active question has one ledger entry; every entry is currently marked `corrected_and_verified`.

## Individual content review

All 553 active questions have an individual review record covering:
- Clinical accuracy and the keyed answer.
- All four answer options and the three distractor explanations.
- Correct-answer rationale and clinical pearl.
- Traceable authoritative references.
- Subject/exam-domain mapping.
- Clarity and educational value.

The original Library source `1-541.docx` was recovered and reconciled. All 541 source question numbers are represented; all 541 answer-key letters now match the source answer key (the one mismatch was question 305, restored to the source's Erikson infancy item and answer C). Questions 542–550 are supplemental; questions 551–553 are new original additions authored and individually reviewed on 2026-12-24. A regression test now locks the 541 source answer-key entries. The full ledger records findings and corrections per question. Learner-facing `reviewStatus` remains `draft`; the audit ledger is not a release-status control.

## Cross-record integrity remediation

A second pass compared stems, choices, answer keys, rationales, pearls, references, topics, and taxonomy across the structured bank. It exposed **13 cross-record alignment defects** that were repaired:
- `BARKLEY-0305`, `0308`, `0335`, and `0338`: restored the source-aligned infancy and school-age developmental items, scoliosis screening, and sports-clearance content; eliminated the duplicate stems.
- `BARKLEY-0351`, `0357`, and `0359`: mismatched stems against valvular, insulin-initiation, and amenorrhea content.
- `BARKLEY-0402`, `0409`, `0410`, and `0455`: repaired rosacea, sickle-cell fever, leukemia, and Wilms tumor alignment.
- `BARKLEY-0458` and `0460`: restored the source preschool asthma reliever item and corrected the unrelated Ménière stem.
- `BARKLEY-0451`–`0459`: corrected inaccurate topic labels and taxonomy where the clinical stems/options identified different conditions; corrected the infant reflux rationale and neuroblastoma rationale.
- `BARKLEY-0461` and `0522`, `0529`, `0530`: reconciled subject mappings to the actual learning objective.

The additional cross-record review also found missing reference lists in 78 records. Those records now have traceable authoritative reference URLs. The bank now contains **753 reference instances** (715 unique reference strings). The audit ledger's topic and subject metadata were synchronized to the question records.

## Duplicate and objective-overlap review

- Exact normalized stem duplicates: **0** after correction.
- Seven high-similarity candidate pairs were manually inspected.
- Two overlapping epidemiology pairs were revised to distinct objectives: cumulative incidence vs person-time incidence rate, and point prevalence vs period prevalence.
- The remaining candidates were retained because they test distinct clinical decisions or populations (community-acquired pneumonia in healthy vs comorbid adults; stage 1 vs stage 2 hypertension; DOAC eligibility vs mechanical-valve anticoagulation; hand osteoarthritis vs axial spondyloarthritis; diagnosis coding vs service coding).
- A lexical screen is a candidate-finding aid, not a substitute for reviewing clinical objective overlap. The review notes are preserved in the audit history and the validator prevents exact normalized-stem duplicates.

## Automated validation

`scripts/validate-barkley-audit.mjs` and `tests/barkley-audit.test.mjs` validate:
- 553-question inventory and sequential unique IDs.
- Four-option structure and valid answer key.
- Complete correct and distractor rationales.
- Clinical pearls and traceable references.
- Subject/exam mapping consistency.
- One matching audit record per question, with complete review scope and no unresolved findings for verified records.
- Topic consistency and exact normalized-stem duplicates.

A prior CI run exposed a validator null-guard defect, stale subject-count assertions, and missing-reference/taxonomy mismatches. These were repaired. The current GitHub Actions run 51504256681 passed the full 161-test unit/structural suite, real-browser regression, cross-certification browser/storage-failure smoke, and production-hosted browser smoke.

## Final verification

- Full GitHub Actions validation: **passed** (unit, structural, reference, inventory, FNP/CMC regression, and Barkley checks).
- Real-browser regression: **passed**, including the full 553-question Barkley mock, scoring, missed-question review, subject navigation, persistence, keyboard operation, and storage-failure handling.
- Production-hosted browser smoke: **passed** against `https://preped.onrender.com`, including all certification selectors, all 15 Barkley subjects, question launch/feedback, theme persistence, storage recovery, and mobile layout.
- Render production deployment: **live** on the current audited application-content commit `971bb271dc4fc2b8db222fe8b0882308d9e0b7bf` (`dep-dcm9ebbbc2fs73bodsl0`).
- FNP and CMC question-bank data were not modified by this Barkley audit; only shared test/workflow coverage was updated.

## Subject inventory

| Barkley subject | Questions |
|---|---:|
| Preventive health | 49 |
| Women's health and pregnancy | 40 |
| General primary care | 21 |
| Cardiovascular | 52 |
| Endocrine and metabolic | 28 |
| Respiratory and infectious | 40 |
| Pediatrics and development | 62 |
| Neurology and psychiatry | 48 |
| Eyes, ears, nose, and throat | 32 |
| Gastrointestinal and hepatobiliary | 30 |
| Renal and genitourinary | 30 |
| Musculoskeletal and rheumatology | 32 |
| Dermatology | 23 |
| Hematology and immunology | 25 |
| Professional role and evidence | 38 |
| **Total** | **553** |

**Audit status: closed.** All 553 questions have completed individual audit records; all 541 original source answer keys match; no exact normalized duplicate stems remain; no missing reference lists or unresolved audit findings remain.

**Current content checkpoint:** 553 / 553 questions have individual ledger entries; 550 are marked `corrected_and_verified` and 3 new questions are individually verified without changes. The baseline CI and production-hosted browser regression passed for the 550-question inventory before this expansion. The three new questions are individually reviewed, but the 553-question CI/browser regression remains pending on the expansion branch; no production deployment has occurred.


## Current follow-up status — 2026-12-26

- Current bank remains **553 questions across 13 batches**, with IDs `BARKLEY-0001`–`BARKLEY-0553`.
- The separate subject-classification/content-contamination pass documents 65 corrected records; see `docs/barkley-subject-classification-audit.md` for question IDs and exact changes.
- Latest CI for audit branch commit `c4b7637671d3fdc7bd6345a29be7530ac5da0b9d` passed question-bank/reference/inventory/unit checks, accessibility audits, real-browser regression, cross-certification/storage-failure smoke tests, and production-hosted acceptance smoke tests. Two live-production wait/browser steps were skipped by workflow conditions.
- The 553-question source inventory and batch/ID integrity are preserved. No merge or deployment was performed.
