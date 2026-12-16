# CMC Phase 1 — Question Bank Integrity Audit

**Date:** 2026-12-16  
**Branch:** `feat/cmc-certification-foundation`  
**Scope:** CMC-0001 through CMC-1025 (21 batch files)

## Executive summary

The repository contains 1,025 sequential CMC question IDs across 20 core batches of 50 questions and one supplemental batch of 25 questions. The initial structural pass confirms the question records can be normalized to the current schema, but it also uncovered substantive educational-content defects that must be corrected before the bank is considered ready for application integration.

This report is an interim Phase 1 audit, not a claim that all 1,025 questions have been clinically verified. Evidence-based clinical review and the post-remediation duplicate-objective audit remain open.

## Work completed

1. Standardized `clinicalReviewStatus` across all 1,025 questions to `draft_needs_evidence_based_verification`, replacing the misleading independent-clinician-review wording.
2. Updated `content/cmc/question.schema.json` to use the evidence-based verification lifecycle:
   - `draft_needs_evidence_based_verification`
   - `evidence_based_verified`
   - `release_approved`
3. Standardized `distractorRationales` to the schema's string representation, preserving existing keyed explanations where they were structurally valid.
4. Filled missing `authoringStatus` metadata in batches 12–17. Existing complete content was marked `complete_draft`; questions with defective explanation content were marked `needs_revision`.
5. Corrected CMC-0999 and CMC-1000:
   - CMC-0999 now specifies that resting and standard provocative maneuvers have not shown an LVOT gradient of at least 50 mm Hg, then tests exercise transthoracic echocardiography for dynamic LVOTO. Its reference now points to the 2026 AHA/ACC multisociety HCM guideline.
   - CMC-1000 now has a complete physiologic explanation of reduced mixed venous oxygen saturation and a specific 2024 pulmonary artery catheterisation reference.
   - Both questions now have substantive distractor explanations and are marked `evidence_based_verified`.

## Structural findings

- Batch files 001–021 contain 1,025 questions in the expected sequential ID ranges.
- All records now contain the required schema fields.
- All records now use a string for `distractorRationales`.
- All records have four answer options, a valid A–D answer key, and at least one reference.
- The original 1,000-question blueprint distribution remains the established target of 210 / 210 / 440 / 140. This interim audit did not alter question domains or IDs.

## Questions requiring content revision

The initial review found 80 questions with inadequate or malformed distractor explanations. They are marked `authoringStatus: needs_revision` and must not be treated as complete educational content.

### Generic filler explanations
- Batch 011: CMC-0514, CMC-0515, CMC-0518, CMC-0520, CMC-0521, CMC-0532, CMC-0533
- Batch 012: CMC-0565, CMC-0566, CMC-0569, CMC-0570
- Batch 017: CMC-0833, CMC-0834

### Malformed placeholder explanations
- Batch 019: CMC-0901–CMC-0906, CMC-0908, CMC-0910–CMC-0911, CMC-0916, CMC-0918–CMC-0919, CMC-0923–CMC-0939, CMC-0942–CMC-0950
- Batch 020: CMC-0952, CMC-0954–CMC-0955, CMC-0958–CMC-0961, CMC-0963, CMC-0969, CMC-0973, CMC-0975–CMC-0980, CMC-0982, CMC-0984, CMC-0986–CMC-0989, CMC-0991–CMC-0996, CMC-0998

The malformed/generic text was converted to the required string field without inventing clinical explanations. Each listed question still requires a content-specific explanation for every incorrect answer choice, based on the actual stem and options.

## Remaining Phase 1 work

1. Rewrite the 80 flagged distractor explanations with clinically specific, evidence-supported reasoning.
2. Complete question-by-question evidence-based verification for all 1,025 items, including answer key, rationale, distractors, clinical pearl, thresholds, contraindications, and reference currency.
3. Replace generic or imprecise references with direct authoritative sources where possible.
4. Perform the full cross-batch learning-objective comparison across CMC-0001–CMC-1025. Rewrite genuine duplicate decisions without changing IDs or batch positions; do not treat different decisions about the same disease as duplicates.
5. Re-run schema, ID, reference, domain-allocation, and application-import validation after corrections.

## Verification status

Only CMC-0999 and CMC-1000 have been marked `evidence_based_verified` during this interim pass. The remaining questions remain pending evidence-based verification. No question is marked `release_approved`.

**Conclusion:** The bank is structurally much cleaner, but it is not yet ready for app integration. The next work should address the 80 explanation defects, then proceed through the evidence-based clinical review and duplicate-objective audit in controlled batches.
