# CMC Full Question Bank — Evidence-Based Clinical Review Summary

**Repository:** `RancorHunter/PrepEd`  
**Branch:** `feat/cmc-certification-foundation`  
**Review completion:** 2026-12-16  
**Disposition:** **All 1,025 questions across Batches 1–21 are evidence-based verified.**

## Review standard

Each question was reviewed for the clinical premise, one defensible keyed answer, rationale, each distractor explanation, clinical pearl, and relevance/currency of its supporting references. The label `evidence_based_verified` means the question content was checked for evidence-based clinical accuracy. This status is distinct from `release_approved`.

The original first 1,000 questions retain their IDs and batch positions. CMC-1001–CMC-1025 were originally authored as an extension; all 25 are now included in the integrated 1,025-question core bank.

## Batch disposition

| Batch | Question IDs | Count | Status |
|---:|---|---:|---|
| 1 | CMC-0001–0050 | 50 | Complete — evidence-based verified |
| 2 | CMC-0051–0100 | 50 | Complete — evidence-based verified |
| 3 | CMC-0101–0150 | 50 | Complete — evidence-based verified |
| 4 | CMC-0151–0200 | 50 | Complete — evidence-based verified |
| 5 | CMC-0201–0250 | 50 | Complete — evidence-based verified |
| 6 | CMC-0251–0300 | 50 | Complete — evidence-based verified |
| 7 | CMC-0301–0350 | 50 | Complete — evidence-based verified |
| 8 | CMC-0351–0400 | 50 | Complete — evidence-based verified |
| 9 | CMC-0401–0450 | 50 | Complete — evidence-based verified |
| 10 | CMC-0451–0500 | 50 | Complete — evidence-based verified |
| 11 | CMC-0501–0550 | 50 | Complete — evidence-based verified |
| 12 | CMC-0551–0600 | 50 | Complete — evidence-based verified |
| 13 | CMC-0601–0650 | 50 | Complete — evidence-based verified |
| 14 | CMC-0651–0700 | 50 | Complete — evidence-based verified |
| 15 | CMC-0701–0750 | 50 | Complete — evidence-based verified |
| 16 | CMC-0751–0800 | 50 | Complete — evidence-based verified |
| 17 | CMC-0801–0850 | 50 | Complete — evidence-based verified |
| 18 | CMC-0851–0900 | 50 | Complete — evidence-based verified |
| 19 | CMC-0901–0950 | 50 | Complete — evidence-based verified |
| 20 | CMC-0951–1000 | 50 | Complete — evidence-based verified |
| 21 | CMC-1001–1025 | 25 | Complete — evidence-based verified (original extension) |
| **Total** | **CMC-0001–1025** | **1,025** | **All verified** |

## Core blueprint integrity

AACN's official exam blueprint weights remain 21% / 21% / 44% / 14%. The original 1,000-item allocation expresses those exam weights; the integrated 1,025-question source bank includes all 25 former extension questions.

| Domain | Official exam allocation | Integrated bank questions |
|---|---:|---:|
| I. Cardiovascular Conditions | 21% (210 of 1,000) | 211 |
| II. Non-Cardiovascular Conditions | 21% (210 of 1,000) | 216 |
| III. Therapeutic Interventions | 44% (440 of 1,000) | 453 |
| IV. Monitoring and Diagnostics | 14% (140 of 1,000) | 145 |
| **Total** | **100% (1,000 exam allocation)** | **1,025** |

The 25 former extension questions have domain counts of I = 1, II = 6, III = 13, and IV = 5. These are included in the integrated bank counts and do not change AACN's official examination weights.

## Final repository integrity audit

All 21 batch files were fetched from the target branch and parsed. The audit confirmed:

- 1,025 question records total.
- 1,025 unique sequential IDs from CMC-0001 through CMC-1025.
- All 1,025 records have `clinicalReviewStatus: "evidence_based_verified"`.
- Every question has four answer options, a valid keyed answer, rationale, distractor explanations, clinical pearl, and at least one reference.
- No generic placeholder answer options remain.
- No generic distractor-explanation templates remain in the final pattern audit.
- The original 1,000-item allocation continues to represent the AACN exam blueprint weights.
- The 25 questions CMC-1001 through CMC-1025, originally maintained as a supplemental extension, are now included in the integrated 1,025-question core bank. The official exam weights remain 21% / 21% / 44% / 14%.

## Important content corrections during review

- Batch 1: corrected posterior MI ECG ambiguity, COPD ABG interpretation, LVAD pulse/perfusion assessment, AF cardioversion anticoagulation, and post-ROSC temperature control.
- Batch 4: corrected hyponatremia and IVC/hemodynamic monitoring references.
- Batch 5: updated acute SCI hemodynamic guidance and hyponatremia references.
- Batch 6: replaced generic distractor explanations across all 50 questions and corrected multiple mismatched references.
- Batch 7: replaced generic distractor explanations across all 50 questions and corrected three option-to-rationale mapping errors.
- Batch 9: corrected option-to-rationale mapping errors in CMC-0438, CMC-0439, and CMC-0440.
- Batch 10: corrected a substantive cross-assignment error between CTEPH and TTP rationales in CMC-0497 and CMC-0498.
- Batch 12 and 13: replaced generic distractor explanations and remediated multiple topic-mismatched references.
- Batch 14: replaced placeholder incorrect answer options and generic explanations with 150 clinically relevant distractors and item-specific explanations; rewrote the main rationales. A subsequent integration pass also corrected CMC-0663's mismatched answer key, duplicate option wording, and incomplete distractor explanations.
- Batch 15–20: corrected remaining generic distractor explanations, source mismatches, and individual clinical-content errors, including CMC-0893's mislabeled variceal-bleeding item.
- Batch 21: completed evidence-based review and updated the LDL/PCSK9 reference to the 2026 multisociety dyslipidemia guideline.

## Per-batch review reports

Detailed reports are stored under `content/cmc/clinical-review/` as `batch-001-evidence-based-review-2026-12-15.md` and `batch-002` through `batch-020-evidence-based-review-2026-12-16.md`. The supplemental report is `supplemental-extension-questions-1001-1025-2026-12-16.md`.

## Integration follow-up — 2026-12-16

All 1,025 questions, including the former supplemental IDs CMC-1001 through CMC-1025, are included in the integrated core bank. CMC-0663 received a further answer-key and distractor correction during adapter integration; see the Batch 14 follow-up note above.

The shared application engine, CMC adapter, scoring, persistence, mock exams, UI, and browser workflows were subsequently validated in CI run 1232 on commit 315530ed942486668ca6fa7a5e69ac6005fbd4ee. The run passed 90 Node tests and the Chromium end-to-end regression. This validates application behavior; question release status remains controlled separately by `release_approved`.
