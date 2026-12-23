# FNP source and structural reconciliation — 2026-12-23

## Canonical bank and category shards

The production FNP master file `data/fnp/questions.json` contains **1,086 records and 1,086 unique question IDs**. All 13 category JSON shards were fetched from the same production branch and compared against the master:

- Master: 1,086 records / 1,086 unique IDs.
- Category shards combined: 1,086 records / 1,086 unique IDs.
- Duplicate IDs across shards: 0.
- Master records missing from shards: 0.
- Extra records in shards: 0.
- Category totals agree with the master taxonomy and `data/fnp/metadata.json`.

The canonical master and shards are therefore in exact ID-set parity. The 13 category files remain synchronized derived files.

## Distractor and question-structure audit

A separate structural pass checked all 1,086 master records:

- Exactly four answer options per question.
- Unique option IDs.
- Correct-answer ID exists among the four options.
- One correct-answer rationale is present.
- The three distractor explanations map exactly to the three incorrect option IDs.
- All distractor explanations are nonempty.
- A clinical pearl is present.
- At least one reference is present.

**Result: 0 structural or distractor-mapping defects across 1,086 questions.** This is a structural audit; it does not substitute for clinical-content review.

The previously identified cases FNP-RI-0020, FNP-GI-0019, FNP-WHP-0019, FNP-WHP-0020, FNP-MSK-0016, FNP-RGU-0016, and FNP-PH-0018 were individually rechecked. Their correct-answer and distractor mappings are consistent.

## Duplicate and overlap screen

The current FNP overlap artifact from GitHub Actions run 51410710209 reports:

- Exact normalized-stem duplicate groups: 0.
- Heuristic candidate pairs at the configured 0.55 threshold: 0.

This rules out detected exact-stem duplicates and threshold-level candidates under the current screen; it is not a guarantee that every pair of clinical objectives is distinct.

## Reference inventory

The current FNP reference audit reports:

- 1,269 reference instances.
- 769 normalized URL groups.
- 315 pre-2022 reference instances across 227 normalized URLs.
- 0 missing publication years.
- 0 missing URLs.
- 0 pending source groups / 0 pending reference instances.

Pre-2022 references were individually assessed against their mapped learning objectives. Publication age alone was not treated as evidence that a source is superseded.

## Historical count reconciliation

The uploaded Library file `FNP questions.zip` is an older snapshot. Its metadata and all 13 category arrays independently confirm **1,084 records with 1,084 unique IDs**. The production master currently contains 1,086 records. The snapshot is therefore 2 records smaller than the current bank; it is not evidence for the separate historical 1,104 claim.

The archive contains the original records `FNP-RI-1019` (infant RSV immunoprophylaxis) and `FNP-PH-0031` (low-dose aspirin prophylaxis for preeclampsia). In the current master these same learning items are present as `FNP-WHP-0135` and `FNP-WHP-0136`, respectively. These are category/identifier transfers, not two additional questions.

Current WHP taxonomy count is **135**, including both transferred records. The previously requested expected total of 136 remains one higher than the current bank. No question was fabricated or moved solely to force the target. The exact source-list item needed to resolve that final one-question difference has not yet been identified.

The separate historical snapshot of 1,104 remains 18 above the current 1,086 bank; the original records supporting that 1,104 count have not been recovered. Do not add placeholder or inferred records to close either difference.

## Disposition

No question content was changed during this audit. The source snapshot is retained as provenance; the current master and 13 shards remain canonical. Follow-up work is limited to recovering the exact original source list behind the 1,104 and WHP-136 expectations.
