# PrepEd PANCE Question Bank

## Scope

This is a separate PANCE bank. It does not modify or merge FNP, ANCC, Barkley, CMC, or CCRN content.

- Governing blueprint: NCCPA PANCE Content Blueprint, effective January 2025.
- Target: at least 1,200 unique questions.
- Exam structure: four non-overlapping 300-question exams.
- Batch size: exactly 20 questions beginning with Batch 002. Batch 001 is retained as the original 50-question legacy batch and is not split or renumbered.
- Stable IDs: PANCE-0001 onward.
- Pediatric overlay: 12–15% of each 300-question exam.
- Surgical overlay: 8–10% of each 300-question exam.

## Required item schema

Each item must contain:
`id`, `domain`, `subcategory`, `clinicalTask`, `population`, `difficulty`, `stem`, `options` (A–D), `correctAnswer`, `rationale`, `distractorRationales`, `clinicalPearl`, `references`, `pediatric`, `surgical`, `authoringStatus`, and `clinicalReviewStatus`.

## Evidence states

- `complete_draft`: required educational fields are present, but evidence verification is incomplete.
- `evidence_based_verified`: the answer, rationale, clinical pearl, all three distractor explanations, topic/task mapping, and cited sources have passed documented item-level evidence checks.

## Source of truth

NCCPA PANCE blueprint: https://www.nccpa.net/become-certified/pance-blueprint/

Official PDF: https://www.nccpa.net/wp-content/uploads/PANCE-Blueprint.pdf

The blueprint's medical-content and task weights govern each 300-question exam. Pediatric and surgical percentages are overlapping overlays, not additional content categories.

## Batch status

Batch 001 is complete as an evidence-verification batch. It contains exactly 50 questions, IDs `PANCE-0001`–`PANCE-0050`, with all 50 items marked `evidence_based_verified`.

## Current inventory (2026-12-30)

- **Batch 002:** 20/20 evidence-verified (PANCE-0051–PANCE-0070).
- **Cumulative inventory:** 70/70 evidence-verified across Batch 001 and Batch 002.
- **Batch 002 distractor explanations:** 60/60 individualized; zero generic placeholders.
- **Batch 002 references:** 20/20 questions have topic-matched sources.
- **Batch 002 duplicate screen:** no within-batch or cross-Batch-001 duplicates/near-duplicates.

- **Batch 001:** 50/50 evidence-verified.
- **Structural validation:** 50/50; unique IDs and valid A–D answer keys.
- **Distractor explanations:** 150/150 specific to the actual option; zero generic placeholders.
- **References:** all 50 items have matched, topic-specific sources.
- **Blueprint coverage:** all 15 NCCPA medical-content categories are represented.
- **Correct-answer positions:** A=13, B=13, C=12, D=12.
- **Semantic duplicate screen:** no duplicate or near-duplicate found within Batch 001.
- **Overlays:** 4 pediatric items (8%) and 7 surgical items (14%). These are batch-level counts, not final exam proportions; the remaining Exam 1 allocation is documented in `content/pance/reports/batch-001-evidence-audit-2026-12-30.md`.
- **QA register:** `content/pance/reports/batch-001-qa.json`.
- **Evidence report:** `content/pance/reports/batch-001-evidence-audit-2026-12-30.md`.

Batch 001 remains the original 50-question legacy batch. Batch 002 (PANCE-0051–PANCE-0070) begins the exactly-20-question cadence. The remaining 230 Exam 1 questions must follow the updated category, task, pediatric, and surgical allocations in `content/pance/reports/batch-002-qa.json`. Each subsequent batch must contain exactly 20 fully verified questions and pass the same structural, evidence, distractor, reference, and cross-batch duplicate checks before work advances.

All work remains confined to `feat/pance-question-bank` and the separate PANCE content paths.
