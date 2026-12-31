# Batch 009 Evidence Audit — 2026-12-30

## Scope
- IDs: PANCE-0191–PANCE-0210 (exactly 20).
- Branch: `feat/pance-question-bank`.
- Evidence state: item-level evidence review recorded; independent clinician review has not been performed.

## Review performed
For each item, the keyed answer, clinical rationale, clinical pearl, three option-specific distractor explanations, blueprint domain/task, and cited source relevance were reviewed. Current guideline updates were prioritized where available, including the 2026 HCM, primary-prevention cardiovascular, ischemic stroke, migraine-prevention, and Lyme disease guidance; 2025 ulcerative-colitis and rotator-cuff guidance; and 2026 HRSA cervical-screening updates.

## Structural checks
- 20 unique sequential IDs; 4 options per item; one keyed answer per item.
- 60 individualized distractor rationales; 20 questions with references.
- Answer-key position balance: A=20, B=0, C=0, D=0.
- All items carry the required schema fields.

## Duplicate review limitation
The 20 scenarios and tested decisions were manually compared against the existing 190-question inventory and within this batch. No repeated tested decision or substantially similar vignette was identified in the review performed. A numeric lexical or embedding similarity scan was not run for this batch; this is not a mathematical guarantee of semantic uniqueness.

## Clinical review limitation
`clinicalReviewStatus` remains `not_independently_reviewed`. Evidence-based authoring checks do not substitute for independent clinician review.

## Sources
The per-item references are embedded in `batch-009.json` and summarized in `batch-009-qa.json`. Source dates are stated per item; where a guideline is older but remains the current online guideline, that limitation is identified in its metadata.
