# PANCE development continuation checkpoint

Checkpoint date: 2026-12-30
Authorized branch: `feat/pance-certification-foundation`
Base: `Unified-PrepEd-release`
Draft PR: https://github.com/RancorHunter/PrepEd/pull/23
Current branch head at last recorded commit: `4a22ad39ddd4014bf65c18c18c333a495b993183` (verify latest head after subsequent documentation commits)
User-set bank target: **1,200 unique questions** (four non-overlapping 300-item forms); not a cap.

## Boundaries

Continue only on `feat/pance-certification-foundation`. Do not modify `main`, `feat/fnp-question-bank-foundation`, the production branch, existing source certification content, `RancorHunter/xtool`, or the paused iOS branch. Do not merge or deploy. Keep PR #23 in draft until all release gates pass.

## Completed implementation

- Added the NCCPA PANCE Content Blueprint effective January 2025: 15 medical content categories, eight clinical task categories, overlapping pediatric (12–15%) and general-surgery (8–10%) ranges, and official topic-area headings.
- Configured the 300-item exam: five 60-item blocks, 60 minutes per block, 45 total break minutes, and a 15-minute tutorial.
- Set `data/pance/blueprint.json` `bankTarget.minimumUniqueQuestions` to **1,200**. This provides four non-overlapping 300-item simulations and is tested.
- Registered PANCE independently with its own question bank, schema, adapter, loader, certification selector, subject navigation, progress namespace, and question-engine mapping.
- Implemented a dual-dimension PANCE mock sampler using blueprint content and task quotas plus pediatric/surgical cross-category constraints.
- Implemented the PANCE tutorial, five timed blocks, block locking, shared break countdown, within-block navigation, response persistence, and post-exam review.
- Added a static-build fix: `scripts/build-static.mjs` now copies `data/pance` into `dist`; a test asserts that PANCE assets are packaged. This fixed the earlier accessibility-test timeout because the app loads every registered certification blueprint before rendering the bank count.
- Added source reuse, reference, clinical-review, inventory, mock-exam, and FNP/Barkley overlap audit reports.
- Added `data/pance/topic-inventory.json`: 89 expanded topic clusters spanning all 15 official medical categories, with condition/concept examples, task mappings, pediatric/surgical flags, priority, provisional question targets, review state, and question links.
- Added `data/pance/topic-coverage-matrix.json`: first-pass question-to-topic crosswalk. All 35 existing questions now have an explicit primary topic mapping. The first-pass matrix shows 60/89 clusters with no mapped questions, 24 with one, and five with multiple; no cluster is complete merely from a mention.
- Added automated consistency test for topic inventory IDs, category coverage, matrix totals, and valid question references.
- Updated the PANCE README to distinguish the expanded working taxonomy from the official NCCPA blueprint and to state that topic-specific reference verification and PA review remain outstanding.
- Added `data/pance/topic-inventory.json`: 89 expanded topic clusters spanning all 15 official medical categories, with specific condition/concept examples, clinical task mappings, pediatric/surgical flags, priority, provisional question targets, review state, and question links.
- Added `data/pance/topic-coverage-matrix.json`: first-pass question-to-topic crosswalk. At generation, 72/89 clusters had no mapped questions, 16 had one, and one had multiple; no cluster is complete merely from a mention.
- Added automated consistency test for topic inventory IDs, category coverage, matrix totals, and valid question references.
- Updated PANCE README to distinguish the expanded working taxonomy from the official NCCPA blueprint and to state that topic-specific reference verification and PA review remain outstanding.

## Current PANCE bank

- Total: **35 unique questions** / 1,200 target.
- Original PANCE questions: **17**.
- Rewritten source adaptations: **18** (13 from individually audited FNP-C items; 5 from individually audited AACN CMC items).
- Unchanged copied questions: **0**.
- All 15 medical categories and all eight clinical tasks have at least one item, but distributions are not blueprint-balanced.
- Pediatric-tagged: **3**.
- General-surgery-tagged: **2**.
- Independent PANCE/PA clinical approvals: **0**.
- All 35 items remain `evidence_reviewed_pending_independent_clinical_review` and are excluded from standard learner sessions.
- The current bank cannot generate a real 300-item learner mock. The sampler has been unit-tested against a synthetic 510-item fixture, not a completed PANCE bank.

### Source adaptations recorded

FNP-C source IDs:
- FNP-CV-0001 → PANCE-CV-0001
- FNP-CV-0004 → PANCE-CV-0002
- FNP-RI-0001 → PANCE-PULM-0002
- FNP-EMH-0003 → PANCE-ENDO-0002
- FNP-GI-0002 → PANCE-GI-0003
- FNP-GI-0005 → PANCE-GI-0004
- FNP-WHP-0004 → PANCE-ID-0002
- FNP-NP-0002 → PANCE-NEURO-0003
- FNP-MSK-0002 → PANCE-MS-0002
- FNP-DH-0003 → PANCE-ID-0003
- FNP-DH-0008 → PANCE-ID-0004
- FNP-APM-0003 → PANCE-ENDO-0003
- FNP-IMS-0001 → PANCE-ID-0005

AACN CMC source IDs:
- CMC-0001 → PANCE-CV-0003
- CMC-0003 → PANCE-CV-0004
- CMC-0005 → PANCE-CV-0005
- CMC-0007 → PANCE-CV-0006
- CMC-0008 → PANCE-CV-0007

The 13 FNP sources have individual source audit disposition APPROVED. The five CMC sources have individual source audit disposition APPROVED and source clinicalReviewStatus `evidence_based_verified`. These are source-bank review results only; they do not constitute PANCE-specific independent clinical approval. Source banks were not modified.

## Existing source-bank inventory and reuse work

- FNP-C/FNP-BC: 1,093 records; 1,080 APPROVED and 13 CORRECTED in the individual audit register. A reference-date screen found 873 items with at least one reference dated 2022 or later; this is only a candidate filter, not a currentness or PANCE-scope approval.
- Barkley: 553 records; 550 corrected_and_verified and 3 verified_without_changes. No Barkley item has been added to PANCE yet.
- AACN CMC: 1,030 records; 1,030 marked APPROVED in the individual audit register. Five PA-scope cardiovascular decision items were rewritten for PANCE.
- CCRN Adult: 600 records, still `draft_needs_evidence_based_verification`. Do not reuse nursing-role content unchanged; only consider transferable clinical knowledge after a full PA-scope rewrite and evidence review.
- A cross-bank FNP/Barkley heuristic screen found 0 exact normalized stem matches, 38 exact normalized topic-label matches, 76 stem-similarity pairs at Jaccard ≥0.45, and 21 at ≥0.60. Highest-priority pairs are documented in `data/pance/audits/fnp-barkley-overlap-screen.md`. These are triage flags, not final clinical-equivalence findings.

## CI and verification history

- CI run **52698247751** completed successfully on commit `d0a5239f2ad84c5a14b3b3628dfed3f632b63425`: [workflow run](https://github.com/RancorHunter/PrepEd/actions/runs/52698247751).
- That run passed question-bank/reference/review-inventory/unit checks, live Supabase auth smoke test, local WCAG 2.1 AA accessibility audit, production-hosted accessibility audit, real-browser regression tests, cross-certification/storage-failure smoke tests, and production-hosted acceptance smoke tests.
- The earlier accessibility timeout was caused by the static build omitting `data/pance/blueprint.json`; `loadBank()` waits for all certification blueprints before calling `updateMetrics()`. Adding `data/pance` to the static build resolved it. The CI run above confirms the fix.
- The successful run used the 30-question bank. Subsequent 35-question content and CMC adaptation commits need their own latest-head CI run; do not treat the older green run as validation of those later commits.
- Existing-certification browser tests passed. PANCE-specific real-browser testing remains limited because the current bank is too small and has no independently approved questions.

## Remaining work

1. Refresh Actions and verify a successful run matching the latest branch SHA, including the topic inventory/matrix test.
2. Expand the taxonomy beyond the current 89 clusters where blueprint detail and PA review identify gaps; attach individually verified, current clinical references and refine expected coverage targets.
3. Continue item-level PANCE suitability audits across all FNP, Barkley, CMC, and CCRN source records. Expand the source-to-PANCE inclusion/exclusion ledger; do not infer PA suitability from source audit status.
4. Expand to at least 1,200 unique questions, with clinically meaningful topic coverage, difficulty mix, 12–15% pediatric and 8–10% general surgery. Avoid near-duplicate learning objectives.
5. Add additional original questions with authoritative, dated references and full correct/distractor explanations and clinical pearls.
6. Complete PANCE-specific clinical accuracy, answer-key, distractor, reference support, URL, currency, and duplicate reviews. All current items need independent PA/physician review before release.
7. Generate and verify final domain/task distributions, source reuse/exclusion totals, reference currency, pediatric/surgical counts, and difficulty distribution.
8. Run a real 300-item mock from independently approved questions; verify all five blocks, timers, tutorial, shared breaks, answer persistence, block lock, scoring, and review.
9. Complete PANCE desktop/mobile, light/dark, accessibility, certification switching, and persistence acceptance.
10. Keep PR #23 draft. Do not merge or deploy.

## Current release disposition

**Not complete.** The PANCE bank is 35/1,200; the working taxonomy has 89 clusters but 72 currently map to no question; zero PANCE-specific independent clinical approvals; no real full-length PANCE mock can be generated; item-level audits of all source banks are incomplete; and the new taxonomy test needs a green CI run on the latest head.