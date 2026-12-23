# Barkley Prep — Individual Content Audit

**Audit date:** 2026-12-23  
**Repository:** `RancorHunter/PrepEd`  
**Branch:** `feat/barkley-prep-foundation`  
**Scope:** Barkley Prep only

## Authoritative inventory

- Active bank: **550 questions** in 12 JSON batches.
- IDs: `BARKLEY-0001` through `BARKLEY-0550`.
- Original source: `1-541.docx` in the user's ChatGPT Library; nine supplemental questions cover 542–550.
- Audit ledger: `data/barkley/clinical-review/audit-register.json`.
- Each active question has one ledger entry; every entry is currently marked `corrected_and_verified`.

## Individual content review

All 550 active questions have an individual review record covering:
- Clinical accuracy and the keyed answer.
- All four answer options and the three distractor explanations.
- Correct-answer rationale and clinical pearl.
- Traceable authoritative references.
- Subject/exam-domain mapping.
- Clarity and educational value.

The original Library source `1-541.docx` was recovered and reconciled. All 541 source question numbers are represented; all 541 answer-key letters now match the source answer key (the one mismatch was question 305, restored to the source's Erikson infancy item and answer C). Questions 542–550 are supplemental. A regression test now locks the 541 source answer-key entries. The full ledger records findings and corrections per question. Learner-facing `reviewStatus` remains `draft`; the audit ledger is not a release-status control.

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
- 550-question inventory and sequential unique IDs.
- Four-option structure and valid answer key.
- Complete correct and distractor rationales.
- Clinical pearls and traceable references.
- Subject/exam mapping consistency.
- One matching audit record per question, with complete review scope and no unresolved findings for verified records.
- Topic consistency and exact normalized-stem duplicates.

A prior CI run exposed a validator null-guard defect, stale subject-count assertions, and missing-reference/taxonomy mismatches. These were repaired. The latest full local CI run passed, including question-bank checks, the 550-question mock exam, subject navigation, question rendering, progress persistence, keyboard operation, storage-failure handling, and mobile layout. A production-hosted browser smoke step has now been added for the next CI run.

## Remaining gates

1. Complete the new live-production browser smoke job against `https://preped.onrender.com` (the local unit and browser regression suites are green).
2. Finish any final manual wording/clinical source spot-checks not covered by the structured comparison; source numbering and answer-key parity for 1–541 are reconciled, and 542–550 are supplemental.
3. Confirm no unrelated FNP or CMC question-bank data was changed by the Barkley-only work.

**Current content checkpoint:** 550 / 550 questions have individual ledger entries; all 550 are marked `corrected_and_verified`. Structural/content remediation is committed, but the overall audit is not closed until the CI, production verification, and source reconciliation gates pass.
