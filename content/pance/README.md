# PrepEd PANCE Question Bank

## Scope
This is a separate PANCE bank. It does not modify or merge FNP, ANCC, Barkley, CMC, or CCRN content.

- Governing blueprint: NCCPA PANCE Content Blueprint, effective January 2025.
- Target: at least 1,200 unique questions.
- Exam structure: four non-overlapping 300-question exams.
- Batch size: 50 questions.
- Stable IDs: PANCE-0001 onward.
- Pediatric overlay: 12–15% of each 300-question exam.
- Surgical overlay: 8–10% of each 300-question exam.

## Required item schema
Each item must contain:
`id`, `domain`, `subcategory`, `clinicalTask`, `population`, `difficulty`, `stem`, `options` (A-D), `correctAnswer`, `rationale`, `distractorRationales`, `clinicalPearl`, `references`, `pediatric`, `surgical`, `authoringStatus`, and `clinicalReviewStatus`.

## Review states
- `complete_draft`: all required educational fields are present.
- `evidence_based_verified`: answer, rationale, distractors, topic mapping, and references have passed documented evidence checks.
- `release_approved`: all release requirements have been met, including independent clinician review where required.

AI-assisted internal review must never be represented as independent review by a licensed PA or physician.

## Source of truth
NCCPA PANCE blueprint: https://www.nccpa.net/become-certified/pance-blueprint/
Official PDF: https://www.nccpa.net/wp-content/uploads/PANCE-Blueprint.pdf

The blueprint's medical-content and task weights govern allocation. Pediatric and surgical percentages are overlapping overlays, not additional content categories.

## Batch status
No PANCE question batches existed in the inspected repository at branch creation. Batch 001 must not be marked complete until exactly 50 questions pass the defined validation checks.

## Current production inventory (2026-12-30)
- Batch 001: 50 original draft items committed at `content/pance/batches/batch-001.json`.
- Batch 001 QA disposition: `NOT_ACCEPTED_FOR_RELEASE`; 50 drafts, 0 evidence-verified, 0 release-approved.
- The QA report is `content/pance/reports/batch-001-qa.json`.
- Structural validation confirms exactly 50 unique IDs and required top-level fields. Clinical claim verification, individualized distractor rationales, full duplicate screening, and independent clinician review remain outstanding.
- No item is represented as independently clinician-reviewed or release-approved.
