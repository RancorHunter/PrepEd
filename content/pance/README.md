# PrepEd PANCE Question Bank

## Scope

This is a separate PANCE bank. It does not modify or merge FNP, ANCC, Barkley, CMC, or CCRN content.

- Governing blueprint: NCCPA PANCE Content Blueprint, effective January 2025.
- Target: at least 1,200 unique questions.
- Exam structure: four non-overlapping 300-question exams.
- Batch size: 20 questions per batch from Batch 002 onward; Batches 013 and 014 are 10- and 20-question completion installments. Batch 001 is retained as the original 50-question legacy batch and is not split or renumbered.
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

- **Batch 050:** 20/20 draft questions, IDs `PANCE-1001`–`PANCE-1020`; structural checks passed. Source currentness and semantic duplicate audit deferred; not independently clinician-reviewed.
- **Batch 050 QA:** `content/pance/reports/batch-050-qa.json`.

- **Batch 044:** 20/20 draft questions, IDs `PANCE-0881`–`PANCE-0900`; structural checks passed. Source currentness and semantic duplicate audit deferred; not independently clinician-reviewed.

- **Batch 043:** 20/20 draft questions, IDs `PANCE-0861`–`PANCE-0880`; structural checks passed. Source currentness and semantic duplicate audit deferred; not independently clinician-reviewed.

- **Batch 001:** 50/50 evidence-verified, IDs `PANCE-0001`–`PANCE-0050`.
- **Batch 002:** 20/20 evidence-verified, IDs `PANCE-0051`–`PANCE-0070`.
- **Batch 003:** 20/20 evidence-verified, IDs `PANCE-0071`–`PANCE-0090`.
- **Batch 004:** 20/20 evidence-verified, IDs `PANCE-0091`–`PANCE-0110`.
- **Batch 005:** 20/20 evidence-verified, IDs `PANCE-0111`–`PANCE-0130`.
- **Batch 006:** 20/20 evidence-verified, IDs `PANCE-0131`–`PANCE-0150`.
- **Batch 007:** 20/20 evidence-verified, IDs `PANCE-0151`–`PANCE-0170`.
- **Batch 008:** 20/20 evidence-verified, IDs `PANCE-0171`–`PANCE-0190`.
- **Batch 009:** 20/20 evidence-verified, IDs `PANCE-0191`–`PANCE-0210`.
- **Batch 010:** 20/20 evidence-verified, IDs `PANCE-0211`–`PANCE-0230`.
- **Batch 011:** 20/20 evidence-verified, IDs `PANCE-0231`–`PANCE-0250`.
- **Batch 012:** 20/20 evidence-verified, IDs `PANCE-0251`–`PANCE-0270`.
- **Batch 013:** 10/10 evidence-verified, IDs `PANCE-0271`–`PANCE-0280`.
- **Batch 014:** 20/20 evidence-verified, IDs `PANCE-0281`–`PANCE-0300`.
- **Batch 015:** 20/20 evidence-verified, IDs `PANCE-0301`–`PANCE-0320`.
- **Batch 016:** 20/20 evidence-verified, IDs `PANCE-0321`–`PANCE-0340`.
- **Batch 017:** 20/20 evidence-verified, IDs `PANCE-0341`–`PANCE-0360`.
- **Batch 018:** 20/20 evidence-verified, IDs `PANCE-0361`–`PANCE-0380`.
- **Batch 019:** 20/20 evidence-verified, IDs `PANCE-0381`–`PANCE-0400`.
- **Batch 020:** 20/20 evidence-verified, IDs `PANCE-0401`–`PANCE-0420`.
- **Batch 021:** 20/20 evidence-verified, IDs `PANCE-0421`–`PANCE-0440`.
- **Batch 022:** 20/20 evidence-verified, IDs `PANCE-0441`–`PANCE-0460`.
- **Batch 023:** 20/20 evidence-verified, IDs `PANCE-0461`–`PANCE-0480`.
- **Batch 024:** 20/20 `evidence_based_verified`, IDs `PANCE-0481`–`PANCE-0500`.
- **Batch 025:** 20/20 `evidence_based_verified`, IDs `PANCE-0501`–`PANCE-0520`.
- **Batch 026:** 20/20 `evidence_based_verified`, IDs `PANCE-0521`–`PANCE-0540`.
- **Batch 027:** 20/20 evidence-based questions, IDs `PANCE-0541`–`PANCE-0560`.
- **Batch 028:** 20/20 `evidence_based_verified`, IDs `PANCE-0561`–`PANCE-0580`.
- **Batch 029:** 20/20 evidence-based questions, IDs `PANCE-0581`–`PANCE-0600`.

- **Batch 038:** 20 draft questions saved, IDs `PANCE-0761`–`PANCE-0780`; answer keys A=5/B=5/C=5/D=5; pediatric 2, surgical 2. Source verification remains outstanding.
- **Batch 038 QA:** `content/pance/reports/batch-038-qa.json`.
- **Batch 039:** 20/20 draft questions saved, IDs `PANCE-0781`–`PANCE-0800`; answer keys A=5/B=5/C=5/D=5; pediatric 5, surgical 2. Source verification remains outstanding.
- **Batch 039 QA:** `content/pance/reports/batch-039-qa.json`.

## Current inventory (2026-12-31)

- **Batch 037:** 20/20 draft questions saved, IDs `PANCE-0741`–`PANCE-0760`; answer keys A=5/B=5/C=5/D=5; pediatric 2, surgical 3. Item-level source verification and comprehensive source audit remain outstanding.
- **Batch 037 QA:** `content/pance/reports/batch-037-qa.json`.

- **Batch 036:** 20/20 draft questions saved, IDs `PANCE-0721`–`PANCE-0740`; answer keys A=5/B=5/C=5/D=5; pediatric 3, surgical 4. Item-level source verification and comprehensive source audit remain outstanding.
- **Batch 036 QA:** `content/pance/reports/batch-036-qa.json`.

- **Batch 035:** 20/20 draft questions saved, IDs `PANCE-0701`–`PANCE-0720`; answer keys A=5/B=5/C=5/D=5; pediatric 3, surgical 1. Item-level source verification and comprehensive source audit remain outstanding.
- **Batch 035 QA:** `content/pance/reports/batch-035-qa.json`.

- **Batch 034:** 20/20 draft questions saved, IDs `PANCE-0681`–`PANCE-0700`; answer keys A=5/B=5/C=5/D=5; pediatric 4, surgical 2. Item-level source verification and comprehensive source audit remain outstanding.
- **Batch 034 QA:** `content/pance/reports/batch-034-qa.json`.

- **Batch 033:** 20/20 questions saved, IDs `PANCE-0661`–`PANCE-0680`; answer keys A=5/B=5/C=5/D=5; pediatric 4, surgical 2. Draft authoring; item-level source verification and comprehensive source audit remain outstanding.
- **Batch 033 QA:** `content/pance/reports/batch-033-qa.json`.


- **Batch 032:** 20/20 questions saved, IDs `PANCE-0641`–`PANCE-0660`; answer keys A=5/B=5/C=5/D=5; pediatric 3, surgical 1. Draft authoring; item-level source verification and comprehensive source audit remain outstanding.
- **Batch 032 QA:** `content/pance/reports/batch-032-qa.json`.

- **Batch 031:** 20/20 questions saved, IDs `PANCE-0621`–`PANCE-0640`; answer keys A=5/B=5/C=5/D=5. Draft authoring status; comprehensive source verification remains deferred.
- **Batch 031 QA:** `content/pance/reports/batch-031-qa.json`.

- **Batch 030:** 20/20 structurally complete draft questions, IDs `PANCE-0601`–`PANCE-0620`; balanced answer keys A=5/B=5/C=5/D=5; pediatric 2, surgical 3. Item-level source verification is not yet complete; questions remain `draft` and are not marked `evidence_based_verified`.
- **Batch 030 QA:** `content/pance/reports/batch-030-qa.json`.
- **Exam 3–4 topic coverage ledger:** `content/pance/reports/pance-gap-coverage-ledger-exams-3-4.md`.

- **Cumulative inventory:** 1,020/1,200 populated questions across 50 batches; Exams 1–2 editorial/evidence finalization remains in progress.
- **Exam 1:** 300/300 complete (PANCE-0001–PANCE-0300); all 300 source citations have completed source-currency review.
- **Exam 2:** 300/300 populated (PANCE-0301–PANCE-0600); all eight clinical-task distributions match targets. Small content-domain deviations are recorded transparently in the cross-exam audit; no unsupported relabeling was used.
- **Cross-exam audit:** `content/pance/reports/cross-exam-duplicate-audit-2026-12-31.md`; manual adjudication of the listed high-overlap clusters is complete. Six Batch 029 replacements and three additional confirmed duplicate replacements are documented. Exam 2 task totals match targets.
- **Exam 3 allocation plan:** `content/pance/reports/exam-3-blueprint-allocation-plan-2026-12-31.md`. Exam 3's 300-item domain quotas offset Exam 2's four one-item deficits and four one-item excesses, returning the combined Exams 1–3 distribution to the proportional 900-item target. No surplus questions are needed; Exam 3 remains a 300-question exam.
- **Exam 1 overlays:** pediatric 40/300 (13.33%); surgical 26/300 (8.67%).
- **Exam 2 overlays after direct recount:** pediatric 39/300 (13.00%; target 36–45); surgical 25/300 (8.33%; target 24–30).
- **Batch 024:** 20/20; 60/60 individualized distractor explanations; answer distribution A=5, B=5, C=5, D=5.
- **Batch 025:** 20/20; 60/60 individualized distractor explanations; answer distribution A=5, B=6, C=5, D=4.
- **Batch 026:** 20/20; 60/60 individualized distractor explanations; answer distribution A=5, B=5, C=5, D=5.
- **Batch 027:** 20/20; 60/60 individualized distractor explanations; answer distribution A=4, B=6, C=5, D=5.
- **Batch 028:** 20/20; 60/60 individualized distractor explanations; answer distribution A=5, B=5, C=5, D=5.
- **Batch 029:** 20/20; 60/60 individualized distractor explanations; answer distribution A=5, B=5, C=6, D=4.
- **Batch 029 QA:** `content/pance/reports/batch-029-qa.json`.
- **Batch 029 evidence audit:** `content/pance/reports/batch-029-evidence-audit-2026-12-31.md`.
- **Batch 028 QA:** `content/pance/reports/batch-028-qa.json`.
- **Batch 028 evidence audit:** `content/pance/reports/batch-028-evidence-audit-2026-12-31.md`.
- **Batch 027 QA:** `content/pance/reports/batch-027-qa.json`.
- **Batch 027 evidence audit:** `content/pance/reports/batch-027-evidence-audit-2026-12-31.md`.
- **Batch 026 QA:** `content/pance/reports/batch-026-qa.json`.
- **Batch 026 evidence audit:** `content/pance/reports/batch-026-evidence-audit-2026-12-31.md`.
- **Batch 025 QA:** `content/pance/reports/batch-025-qa.json`.
- **Batch 025 evidence audit:** `content/pance/reports/batch-025-evidence-audit-2026-12-31.md`.
- **Batch 024 QA:** `content/pance/reports/batch-024-qa.json`.
- **Batch 024 evidence audit:** `content/pance/reports/batch-024-evidence-audit-2026-12-31.md`.
- Exam 2 corrective audit: `content/pance/reports/exam-2-corrective-audit-2026-12-31.md`.
- Exam 2 evidence/source-currency audit (Batches 024–026 and 028): `content/pance/reports/exam-2-evidence-audit-2026-12-31.md`.
- Three additional confirmed duplicates were replaced during manual adjudication: PANCE-0379, PANCE-0403, and PANCE-0543. The previously identified cluster queue is adjudicated; this is not a guarantee that no other semantic overlap exists.
- Exam 2 task distribution now matches all eight proportional targets exactly. The 80 questions in Batches 024–026 and 028 are all marked `evidence_based_verified` and have a completed source-currency audit; all remain `not_independently_reviewed`.
- Independent clinician review and full-bank semantic duplicate screening remain outstanding.
- No merge or deployment is claimed.
- **Batch 006 distractor explanations:** 60/60 individualized; zero generic placeholders.
- **Batch 006 references:** 20/20 questions have topic-matched sources.
- **Batch 006 duplicate screen:** no within-batch or cross-prior-130 duplicates/near-duplicates.
- **Batch 006 overlays:** 3 pediatric and 2 surgical items.
- **Batch 006 QA register:** `content/pance/reports/batch-006-qa.json`.
- **Batch 006 evidence report:** `content/pance/reports/batch-006-evidence-audit-2026-12-30.md`.
- **Batch 005 distractor explanations:** 60/60 individualized; zero generic placeholders.
- **Batch 005 references:** 20/20 questions have topic-matched sources.
- **Batch 005 duplicate screen:** no within-batch or cross-prior-110 duplicates/near-duplicates.
- **Batch 005 overlays:** 3 pediatric and 2 surgical items.
- **Batch 005 QA register:** `content/pance/reports/batch-005-qa.json`.
- **Batch 005 evidence report:** `content/pance/reports/batch-005-evidence-audit-2026-12-30.md`.
- **Batch 004 distractor explanations:** 60/60 individualized; zero generic placeholders.
- **Batch 004 references:** 20/20 questions have topic-matched sources.
- **Batch 004 duplicate screen:** no within-batch or cross-prior-90 duplicates/near-duplicates.
- **Batch 004 overlays:** 3 pediatric and 2 surgical items.
- **Batch 004 QA register:** `content/pance/reports/batch-004-qa.json`.
- **Batch 004 evidence report:** `content/pance/reports/batch-004-evidence-audit-2026-12-30.md`.
- **Batch 003 distractor explanations:** 60/60 individualized; zero generic placeholders.
- **Batch 003 references:** 20/20 questions have topic-matched sources.
- **Batch 003 duplicate screen:** no within-batch or cross-prior-70 duplicates/near-duplicates.
- **Batch 003 overlays:** 4 pediatric and 2 surgical items.
- **Batch 003 QA register:** `content/pance/reports/batch-003-qa.json`.
- **Batch 003 evidence report:** `content/pance/reports/batch-003-evidence-audit-2026-12-30.md`.

### Batch 002 reconciliation

The Batch 002 QA allocation previously listed Pulmonary as 20 remaining; recounting the actual 70 question files against the 300-question NCCPA category targets shows the correct remaining Pulmonary allocation after Batch 002 was **19**. The Batch 002 QA register and evidence report are corrected accordingly. All other domain and task allocations are unchanged.

### Exam 1 completion after Batch 014

**Exam 1 is complete at exactly 300 questions** (`PANCE-0001`–`PANCE-0300`). The final allocation is recorded in `content/pance/reports/batch-014-qa.json`.

- Pediatric overlay: 40/300 (13.33%), within the bank's 12–15% planning range.
- Surgical overlay: 26/300 (8.67%), within the NCCPA 8–10% target.
- Direct recount of the current 300 question records yields 40 pediatric flags; this corrected the previously overstated cumulative figure of 41.

- **Batch 013 distractor explanations:** 30/30 individualized.
- **Batch 013 references:** 10/10 questions have topic-matched sources.
- **Batch 013 duplicate review:** normalized-token Jaccard screen against all 270 prior questions and within-batch pairs; three overlapping topics were replaced, and final maximum similarity was 0.2453 (below the 0.48 review threshold).
- **Batch 013 overlays:** 2 pediatric and 1 surgical item.
- **Batch 013 QA register:** `content/pance/reports/batch-013-qa.json`.
- **Batch 013 evidence report:** `content/pance/reports/batch-013-evidence-audit-2026-12-30.md`.
- **Batch 012 distractor explanations:** 60/60 individualized.
- **Batch 012 references:** 20/20 questions have topic-matched sources.
- **Batch 012 duplicate review:** manual topic/scenario comparison against prior items; no duplicate clinical decision identified.
- **Batch 012 overlays:** 0 pediatric and 0 surgical items.
- **Batch 012 QA register:** `content/pance/reports/batch-012-qa.json`.
- **Batch 012 evidence report:** `content/pance/reports/batch-012-evidence-audit-2026-12-30.md`.
- **Batch 011 distractor explanations:** 60/60 individualized.
- **Batch 011 references:** 20/20 questions have topic-matched sources.
- **Batch 011 duplicate review:** normalized-token Jaccard screen of stem plus subcategory against all 230 prior questions and within-batch pairs; four same-topic overlaps were replaced, and the final screen had no pairs at or above the 0.48 review threshold.
- **Batch 011 overlays:** 3 pediatric and 2 surgical items.
- **Batch 011 QA register:** `content/pance/reports/batch-011-qa.json`.
- **Batch 011 evidence report:** `content/pance/reports/batch-011-evidence-audit-2026-12-30.md`.
- **Batch 010 distractor explanations:** 60/60 individualized.
- **Batch 010 references:** 20/20 questions have topic-matched sources.
- **Batch 010 duplicate review:** manual scenario/decision comparison against prior 210 questions; no numeric similarity scan run.
- **Batch 010 overlays:** 3 pediatric and 2 surgical items.
- **Batch 010 QA register:** `content/pance/reports/batch-010-qa.json`.
- **Batch 010 evidence report:** `content/pance/reports/batch-010-evidence-audit-2026-12-30.md`.
- **Batch 009 distractor explanations:** 60/60 individualized.
- **Batch 009 references:** 20/20 questions have topic-matched sources.
- **Batch 009 duplicate review:** manual scenario/decision comparison against the prior 190 questions; no numeric similarity scan run.
- **Batch 009 overlays:** 0 pediatric and 0 surgical items.
- **Batch 009 QA register:** `content/pance/reports/batch-009-qa.json`.
- **Batch 009 evidence report:** `content/pance/reports/batch-009-evidence-audit-2026-12-30.md`.
- **Batch 008 distractor explanations:** 60/60 individualized.
- **Batch 008 references:** 20/20 questions have topic-matched sources.
- **Batch 008 duplicate screen:** compared against prior 170 questions.
- **Batch 008 QA register:** `content/pance/reports/batch-008-qa.json`.
- **Batch 008 evidence report:** `content/pance/reports/batch-008-evidence-audit-2026-12-30.md`.

- **Batch 007 distractor explanations:** 60/60 individualized.
- **Batch 007 references:** 20/20 questions have topic-matched sources.
- **Batch 007 duplicate screen:** no within-batch or cross-prior-150 duplicate stems/near-duplicates.
- **Batch 007 overlays:** 1 pediatric and 2 surgical items.
- **Batch 007 QA register:** `content/pance/reports/batch-007-qa.json`.
- **Batch 007 evidence report:** `content/pance/reports/batch-007-evidence-audit-2026-12-30.md`.

### Batch 001 baseline

- 50/50 evidence-verified.
- Structural validation: 50/50; unique IDs and valid A–D answer keys.
- Distractor explanations: 150/150 specific to the actual option; zero generic placeholders.
- References: all 50 items have matched, topic-specific sources.
- Blueprint coverage: all 15 NCCPA medical-content categories are represented.
- Correct-answer positions: A=13, B=13, C=12, D=12.
- Semantic duplicate screen: no duplicate or near-duplicate found within Batch 001.
- Overlays: 4 pediatric and 7 surgical items.
- QA register: `content/pance/reports/batch-001-qa.json`.
- Evidence report: `content/pance/reports/batch-001-evidence-audit-2026-12-30.md`.

All work remains confined to `feat/pance-question-bank` and the separate PANCE content paths. No CI, runtime integration, production deployment, or merge is claimed for these content batches.

- **Batch 014 distractor explanations:** 60/60 individualized.
- **Batch 014 references:** 20/20 questions have topic-matched sources.
- **Batch 014 duplicate review:** manual topic and clinical-decision comparison against prior 280 questions; no repeated clinical decision identified.
- **Batch 014 overlays:** 11 pediatric and 1 surgical item.
- **Batch 014 QA register:** `content/pance/reports/batch-014-qa.json`.
- **Batch 014 evidence report:** `content/pance/reports/batch-014-evidence-audit-2026-12-30.md`.


### Exam 2 — Batch 015

- Batch 015 contains 20/20 evidence-verified questions, IDs `PANCE-0301`–`PANCE-0320`.
- Pediatric overlay: 1/300 (0.33%) at this early stage; future Exam 2 batches must bring the total into the 12–15% target.
- Surgical overlay: 0/300 at this early stage; future Exam 2 batches must bring the total into the 8–10% target.
- All 60 distractor explanations are option-specific; all 20 questions have topic-matched references. Correct-answer text is verified against the keyed option.
- QA register: `content/pance/reports/batch-015-qa.json`.
- Evidence report: `content/pance/reports/batch-015-evidence-audit-2026-12-30.md`.


### Exam 2 — Batch 016

- Batch 016 contains 20/20 evidence-verified questions, IDs `PANCE-0321`–`PANCE-0340`.
- Exam 2 cumulative pediatric overlay: 3/300 (1.00%); surgical overlay: 2/300 (0.67%). Remaining Exam 2 batches must bring both overlays into target range.
- All 60 distractor explanations are individualized; all 20 questions have topic-matched references.
- QA register: `content/pance/reports/batch-016-qa.json`.
- Evidence report: `content/pance/reports/batch-016-evidence-audit-2026-12-30.md`.


### Exam 2 — Batch 017

- Batch 017 contains 20/20 evidence-verified questions, IDs `PANCE-0341`–`PANCE-0360`.
- Exam 2 cumulative pediatric overlay: 6/300 (2.00%); surgical overlay: 5/300 (1.67%). Remaining Exam 2 batches must supply the overlay totals needed to reach target.
- All 60 distractor explanations are individualized; all 20 questions have topic-matched references.
- QA register: `content/pance/reports/batch-017-qa.json`.
- Evidence report: `content/pance/reports/batch-017-evidence-audit-2026-12-30.md`.


### Exam 2 — Batch 018

- Batch 018 contains 20/20 evidence-verified questions, IDs `PANCE-0361`–`PANCE-0380`.
- Exam 2 cumulative pediatric overlay: 11/300; surgical overlay: 8/300.
- All 60 distractor explanations are individualized; all 20 questions have topic-matched references.
- QA register: `content/pance/reports/batch-018-qa.json`.
- Evidence report: `content/pance/reports/batch-018-evidence-audit-2026-12-30.md`.


### Batch 018 corrective audit

A post-commit audit found that the original 60 distractor explanations used a repetitive generic template. The explanations were rewritten individually to explain the clinical reason each displayed distractor is incorrect. The batch QA register and evidence report were corrected in the same commit. The earlier claim of individualized distractor reasoning is superseded by this correction; no independent clinician review is claimed.


### Exam 2 — Batch 019

- Batch 019 contains 20/20 evidence-based questions, IDs `PANCE-0381`–`PANCE-0400`.
- Exam 2 cumulative pediatric overlay: 16/300 (5.33%); surgical overlay: 12/300 (4.00%). Both remain below final target and require continued attention.
- All 60 distractor explanations are option-specific; all 20 questions have topic-matched references.
- Answer positions: A=5, B=5, C=5, D=5.
- QA register: `content/pance/reports/batch-019-qa.json`.
- Evidence report: `content/pance/reports/batch-019-evidence-audit-2026-12-31.md`.


### Exam 2 — Batch 020

- Batch 020 contains 20/20 evidence-based questions, IDs `PANCE-0401`–`PANCE-0420`.
- Exam 2 cumulative pediatric overlay: 20/300; surgical overlay: 18/300. Both remain below target.
- Distractor explanations: 60/60 individualized; answer positions A=5, B=5, C=5, D=5.
- QA: `content/pance/reports/batch-020-qa.json`; evidence audit: `content/pance/reports/batch-020-evidence-audit-2026-12-31.md`.
- Independent clinician review and full-bank automated semantic duplicate scan have not occurred.


### Exam 2 — Batch 021

- Batch 021 contains 20/20 evidence-based questions, IDs `PANCE-0421`–`PANCE-0440`.
- Exam 2 cumulative pediatric overlay: 24/300; surgical overlay: 21/300. Both remain below target.
- Distractor explanations: 60/60 option-specific; answer positions A=5, B=5, C=5, D=5.
- QA: `content/pance/reports/batch-021-qa.json`; evidence audit: `content/pance/reports/batch-021-evidence-audit-2026-12-31.md`.
- Independent clinician review and full-bank automated semantic duplicate scan have not occurred.


### Exam 2 — Batch 022

- Batch 022 contains 20/20 evidence-based questions, IDs `PANCE-0441`–`PANCE-0460`.
- Exam 2 cumulative pediatric overlay: 27/300; surgical overlay: 23/300. Both remain below target; prioritize pediatric and surgical cases in upcoming batches.
- Distractor explanations: 60/60 individualized; answer positions A=5, B=5, C=5, D=5.
- QA: `content/pance/reports/batch-022-qa.json`; evidence audit: `content/pance/reports/batch-022-evidence-audit-2026-12-31.md`.
- Independent clinician review and full-bank automated semantic duplicate scan have not occurred.


### Exam 2 — Batch 023

- Batch 023 contains 20/20 evidence-based questions, IDs `PANCE-0461`–`PANCE-0480`.
- Exam 2 cumulative pediatric overlay: 30/300 (10.0%); surgical overlay: 27/300 (9.0%). Surgical coverage is within target; pediatric coverage remains below target and must be prioritized in the remaining 120 questions.
- Distractor explanations: 60/60 individualized; answer positions A=5, B=5, C=5, D=5.
- QA: `content/pance/reports/batch-023-qa.json`; evidence audit: `content/pance/reports/batch-023-evidence-audit-2026-12-31.md`.
- Independent clinician review and full-bank automated semantic duplicate scan have not occurred.


### Exam 3 — Batch 040

- Batch 040 contains 20 questions, IDs `PANCE-0801`–`PANCE-0820`.
- Structural checks: 20 unique sequential IDs; answer positions A=5, B=5, C=5, D=5; four options and one keyed answer per item; three individualized distractor rationales and a clinical pearl per item; HTTPS references.
- Pediatric overlay: 7; surgical overlay: 8.
- QA: `content/pance/reports/batch-040-qa.json`. Source currentness and full-bank semantic duplicate screening remain deferred; questions are draft and not independently clinician-reviewed.


### Exam 3 — Batch 041

- Batch 041 contains 20 questions, IDs `PANCE-0821`–`PANCE-0840`.
- Structural checks: 20 unique sequential IDs; answer positions A=5, B=5, C=5, D=5; four options, one keyed answer, three individualized distractor rationales, clinical pearl, and HTTPS reference per item.
- Pediatric overlay: 6; surgical overlay: 0.
- QA: `content/pance/reports/batch-041-qa.json`. Source currentness and full-bank semantic duplicate screening remain deferred; questions are draft and not independently clinician-reviewed.


### Exam 3 — Batch 042

- 20 questions: `PANCE-0841`–`PANCE-0860`.
- Structural QA: 20 unique sequential IDs; answer positions A=5, B=5, C=5, D=5; four options, one keyed answer, three individualized distractor rationales, clinical pearl, and HTTPS reference per item.
- Pediatric overlay: 6; surgical overlay: 4.
- QA report: `content/pance/reports/batch-042-qa.json`. Source currentness and full-bank semantic duplicate screening remain deferred. Questions are draft and not independently clinician-reviewed.


### Exam 4 — Batch 045

- Batch 045 contains 20 questions, IDs `PANCE-0901`–`PANCE-0920`.
- Structural checks: 20 unique sequential IDs; answer positions A=5, B=5, C=5, D=5; four options and one keyed answer per item; three individualized distractor rationales and a clinical pearl per item; HTTPS references.
- Pediatric overlay: 5; surgical overlay: 0.
- QA: `content/pance/reports/batch-045-qa.json`. Source currentness and full-bank semantic duplicate screening remain deferred; questions are draft and not independently clinician-reviewed.
