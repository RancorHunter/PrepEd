# Batch 009 Evidence Audit — 2026-12-30

## Scope
- IDs: PANCE-0191–PANCE-0210 (exactly 20).
- Branch: `feat/pance-question-bank`.
- Evidence state: item-level answer, rationale, distractor, clinical pearl, source relevance, and blueprint mapping review recorded.
- Independent clinician review has not been performed; `clinicalReviewStatus` remains `not_independently_reviewed`.

## Structural checks
- 20 unique sequential IDs; four A–D options per item; one keyed answer per item.
- 60 individualized distractor rationales; 20 questions with topic-matched references.
- Correct-answer positions: A=5, B=5, C=5, D=5.
- All items carry the required question schema fields.

## Evidence review
References and claim alignment are documented per item in `batch-009.json` and `batch-009-qa.json`. Current 2026 guidance was used for HCM, primary cardiovascular prevention, acute ischemic stroke, migraine prevention, and early Lyme disease; 2025 guidance was used for ulcerative colitis and rotator cuff injuries; HRSA's updated cervical-screening recommendation is identified as taking effect for most plans beginning in 2027. Other sources are identified with their actual publication/review dates, including older guidelines that remain the cited online guidance.

## Duplicate review limitation
The scenarios and tested decisions were manually compared against the existing 190-question inventory and within this batch. No repeated tested decision or substantially similar vignette was identified in that review. A numeric lexical or embedding similarity scan was not run for this batch; this is not a mathematical guarantee of semantic uniqueness.

## Overlay
- Pediatric: 0/20.
- Surgical: 0/20.
