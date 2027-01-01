# Batch 009 Evidence Audit — 2026-12-30

## Scope
- IDs: PANCE-0191–PANCE-0210 (exactly 20).
- Branch: `feat/pance-question-bank`.
- Evidence state: answer, rationale, clinical pearl, three option-specific distractor explanations, source relevance, and blueprint mapping reviewed.
- Independent clinician review has not been performed; `clinicalReviewStatus` remains `not_independently_reviewed`.

## Duplicate-control correction
A second, full topic-inventory comparison identified overlap between several initial Batch 009 drafts and earlier questions (including HCM, lipoprotein(a), psoriasis, thyroid storm, Lyme disease, rotator cuff injury, migraine, PTSD, OSA, CKD albuminuria, cervical screening, and informed-consent/capacity topics). Those overlapping items were replaced before this corrected batch was finalized. The final 20 items were manually compared against batches 001–008 by topic and tested clinical decision. No numeric lexical or embedding similarity scan was run, so this review is not a mathematical guarantee of semantic uniqueness.

## Structural checks
- 20 unique sequential IDs; four A–D options per item; one keyed answer per item.
- 60 individualized distractor rationales; 20 questions with references.
- Correct-answer positions: A=5, B=5, C=5, D=5.
- Pediatric and surgical overlays: 0 each.
- All items retain the required schema; clinical review status is not independently reviewed.

## Evidence review
Current sources were prioritized where available: 2025 ACC pericarditis consensus; CDC 2026 babesiosis care; AUA 2024 overactive bladder guidance; 2025 OCD guidance; 2026 endometriosis guidance; and AHRQ PSNet's 2025 patient-safety review. Publication dates and source URLs are included per item in the JSON and QA register. Older but current online guideline resources are identified by their actual publication dates.


## Post-audit structural correction — PANCE-0205 (2027-01-01)

A cross-check of age stated in the clinical stem against the question metadata found that PANCE-0205 describes a 17-year-old but was classified as `population: Adult` with `pediatric: false`. Corrected both fields to `population: Pediatric` and `pediatric: true`. The clinical stem, answer, rationale, distractors, and evidence were not changed. Batch QA pediatric count and Exam 1 cumulative/remaining pediatric allocation were recalculated accordingly. This is a metadata correction, not an independent clinician review.
