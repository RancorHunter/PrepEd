# PANCE development continuation checkpoint

Checkpoint date: 2026-12-30 (continued session)
Authorized branch: `feat/pance-certification-foundation`
Base: `Unified-PrepEd-release`
Draft PR: https://github.com/RancorHunter/PrepEd/pull/23
Latest PR head at checkpoint update: pending final checkpoint commit

## Boundaries

Continue only on `feat/pance-certification-foundation`. Do not modify `main`, `feat/fnp-question-bank-foundation`, the production branch, existing source certification content, `RancorHunter/xtool`, or the paused iOS branch. Do not merge or deploy. Keep PR #23 in draft until all release gates pass.

## Completed implementation

- Added `data/pance/blueprint.json` using the NCCPA PANCE Content Blueprint effective January 2025:
  - 15 medical content categories and percentages.
  - 8 clinical task categories and percentages.
  - Professional Practice is a standalone 6% content/task category, not also mapped to the other seven tasks.
  - Pediatric range 12–15%, general-surgery range 8–10%.
  - Topic-area headings from the official blueprint.
  - 300 items, five 60-item blocks, 60 minutes per block, 45 total break minutes, 15-minute tutorial.
  - User-set minimum planning bank size 1,200, sufficient for four non-overlapping full-length forms; not a cap.
- Added PANCE certification registration, selector, subject navigation, loader, schema, and adapter.
- Added PANCE-specific progress namespace and question-engine mapping.
- Added PANCE mock sampler that uses a bipartite max-flow allocation to match both blueprint marginals and a same-cell swap step to meet cross-category ranges.
- Added PANCE UI for a 15-minute tutorial, 5 timed blocks, locked completed blocks, shared 45-minute break countdown, within-block answer editing, immediate response persistence, and post-exam review.
- Added 30 PANCE drafts in `data/pance/questions.json`:
  - 1 rewritten FNP-C source item: `FNP-CV-0001` → `PANCE-CV-0001`.
  - 17 original questions.
  - All 15 medical content categories and all 8 clinical task categories are represented.
  - 2 pediatric-tagged items and 2 general-surgery-tagged items; this is far below final coverage.
  - All 18 remain `evidence_reviewed_pending_independent_clinical_review`; none are release-eligible.
- Added initial source-reuse, clinical review, reference currency, question inventory, and mock-exam validation reports.
- Added PANCE tests covering schema, bank records, provenance, progress isolation, blueprint counts, mock sampler allocation, UI controls, and undersized-bank fail-closed behavior.

## Source-bank audit inventory

- FNP-C/FNP-BC: 1,093 records; 1,080 APPROVED and 13 CORRECTED in the inspected individual audit register. PANCE scope still needs item-level review.
- Barkley: 553 records; 550 corrected_and_verified and 3 verified_without_changes in the inspected audit register. FNP-oriented; PANCE scope still needs item-level review.
- CMC: 1,030 current loader records: 1,026 in batches 001–021 plus CMC-1027–1029 in batch 022 and CMC-1030 in batch 023. CMC README count 1,026 is the earlier baseline.
- CCRN Adult: 600 records; inspected question data is draft_needs_evidence_based_verification. Nursing-role content must not be reused unchanged.
- Only FNP-C question FNP-CV-0001 has been selected and rewritten so far. No other source item is approved for PANCE use. Existing source banks were not changed.

## Known test/CI history

- Initial CI failures were corrected for certification registry count, PANCE question-engine mapping, PANCE progress allowlist, PANCE question bank loader, and mock sampler result property.
- A subsequent synthetic mock sampler test exposed and led to a fix for the missing `generalSurgeryCount` return property.
- GitHub Actions workflow: `PrepEd question-bank validation`; latest run IDs and current statuses must be refreshed from Actions before relying on them. Several earlier runs were cancelled by newer commits. Do not call CI green until the run for the latest head completes successfully.
- The mock sampler unit test uses a synthetic 510-item fixture. The real PANCE bank has only 18 drafts and zero standard-session eligible questions, so no real 300-question PANCE exam has been generated or end-to-end tested.

## Remaining work (must continue)

1. Verify the latest-head CI run, inspect logs, fix all failures, rerun until green.
2. Run browser/accessibility/regression tests and manually inspect PANCE desktop/mobile, light/dark, certification switching, progress, and session restore.
3. Finish item-level PANCE suitability audits across all 1,093 FNP, 553 Barkley, 1,030 CMC, and 600 CCRN source records. Select and adapt only clinically sound PA-scope items; record all inclusions/exclusions and provenance.
4. Expand PANCE content to at least 1,200 unique items, likely more if topic-level coverage requires it. Balance actual content and task distributions, pediatric 12–15%, general surgery 8–10%, and difficulty. Avoid shallow variants and duplicates.
5. Complete question-by-question clinical review, reference support checks, reference URL checks, currentness checks, and duplicate/near-duplicate audit. Current drafts require independent PA/physician clinical sign-off; do not mark them independently verified without a real qualified review.
6. Build complete reports for actual bank distribution, task distribution, pediatric/surgical coverage, reference audit, and source reuse.
7. Test actual 300-item mock generation from the completed eligible bank, five blocks, timer, shared breaks, tutorial, answer persistence, block lock, scoring, and post-exam review.
8. Validate cross-certification isolation and all existing certification regressions.
9. Update this checkpoint after material progress and keep PR #23 draft. Do not merge or deploy.

## Continued work on 2026-12-30\n\n- User clarified the project target is **1,200 unique questions**, sufficient for four non-overlapping 300-item full-length mock examinations. The target is not a cap; increase it if topic coverage or quality requires.\n- Updated `data/pance/blueprint.json` minimumUniqueQuestions to 1,200 and updated README, clinical-review inventory, mock-exam validation, question inventory, PR #23 description, and a test asserting the 1,200 target.\n- Current real bank independently re-counted: 18 unique IDs, 15/15 medical categories, 8/8 task categories, 2 pediatric-tagged, 2 general-surgery-tagged, 1 rewritten source item, 17 original drafts; all 18 still pending independent clinical review, zero approved. Structural checks found no missing options/distractor explanations/reference fields.\n- Prior CI run `52690878986` failed after unit checks passed, at the automated accessibility test. The timeout occurred at `tests/accessibility-axe.e2e.mjs:101` waiting for the FNP bank count to equal `1093`; the guest unauthenticated accessibility audit passed. Need determine whether the expected count, auth mock, or app startup/data load caused the timeout. Do not weaken the assertion without confirming the actual intended count and cause.\n- A later run `52697582635` was queued for an earlier head; refresh Actions and wait for a run matching the latest branch SHA before declaring CI status.\n\n## Current release disposition

**Not complete.** Bank is 18/1,200 target, zero independent clinical approvals, no full-bank mock run, and latest-head CI/browser acceptance are not yet verified. Do not present the PANCE certification as ready for release.

## Continued work after 1,200-target clarification

- User explicitly set the PANCE target at **1,200 unique questions**, enough for four non-overlapping 300-item mock forms. Blueprint `bankTarget.minimumUniqueQuestions` is 1,200 and is tested; this is not a cap.
- Added 12 new PANCE records adapted from individually audited FNP-C questions: FNP-CV-0004, FNP-RI-0001, FNP-EMH-0003, FNP-GI-0002, FNP-GI-0005, FNP-WHP-0004, FNP-NP-0002, FNP-MSK-0002, FNP-DH-0003, FNP-DH-0008, FNP-APM-0003, FNP-IMS-0001. Together with the first FNP-CV-0001 rewrite, there are now 13 source adaptations and 17 original PANCE drafts.
- Added item-level FNP source-to-PANCE adaptation ledger. All 13 source records have APPROVED individual source audit dispositions; this is not independent PANCE clinical approval.
- Recounted PANCE bank: 30 unique IDs, all 15 medical categories and all 8 clinical tasks represented, 3 pediatric-tagged, 2 general-surgery-tagged. Distribution is not balanced. All 30 remain pending independent PANCE/PA clinical review; zero approved for release.
- The FNP source bank has 1,093 individual audit records (1,080 APPROVED, 13 CORRECTED). A screening pass found 873 with at least one reference dated 2022 or later; this is a candidate filter, not confirmation that those references are current or that the questions are PANCE-suitable.
- The 553 Barkley and 1,030 CMC individual audit records are available for further item-level PA-scope screening; CCRN Adult's 600 records remain draft_needs_evidence_based_verification and are not to be reused unchanged because of nursing-role content.
- Prior CI run 52690878986 passed the question-bank/reference/review-inventory/unit step and failed at accessibility: tests/accessibility-axe.e2e.mjs:101 timed out waiting for authenticated FNP #bankCount to equal 1093. The unauthenticated account gate passed axe with zero violations. Subsequent runs were cancelled by newer commits. Refresh latest-head CI and fix the underlying timeout without weakening the check.