# FNP source and structural reconciliation — 2026-12-23

## Canonical bank and category shards

The production FNP master file `data/fnp/questions.json` contains **1,086 records and 1,086 unique question IDs**. All 13 category JSON shards were compared against the master:

- Master: 1,086 records / 1,086 unique IDs.
- Category shards combined: 1,086 records / 1,086 unique IDs.
- Duplicate IDs across shards: 0.
- Master records missing from shards: 0.
- Extra records in shards: 0.
- Category totals agree with the master taxonomy and `data/fnp/metadata.json`.

The canonical master and shards are in exact ID-set parity. The 13 category files remain synchronized derived files.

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

The current FNP overlap artifact reports:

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

## Historical count and source-record reconciliation

Two independently accessible source snapshots support **1,084 records / 1,084 unique IDs**:

- The Library file `FNP questions.zip` contains 13 category arrays with 1,084 records and 1,084 unique IDs.
- The Library file `PrepEd.zip` contains the same 13 FNP category-shard counts, totaling 1,084.
- The repository's preserved 801–1000 source backup documents 200 numbered source questions; it is a provenance source, not an additional 200 records on top of the 1,084 archive.

No source archive or repository snapshot containing 1,104 unique FNP records was found. The historical category-count snapshot sums to 1,104, but its category values do not reconcile to the recoverable 1,084-record source snapshot or the current 1,086-record master. The difference of 18 between 1,104 and the current master is therefore **not a verified list of 18 missing question IDs**. No questions were fabricated or added to force that historical number.

The Dec 20 source transcript for overall question numbers 951–1084 contains 134 numbered WHP IDs. However, 39 question-stem pairs are repeated in that transcript (IDs FNP-WHP-0056–0094 recur as FNP-WHP-0096–0134), leaving 95 distinct stems within those 134 entries. The numbered range is therefore not evidence of 134 distinct WHP questions. The duplicate-pair finding is based on normalized stems and should be retained as source-provenance evidence rather than treated as 39 current-bank deletions.

The uploaded 1,084-record snapshot includes FNP-RI-1019 (infant RSV immunoprophylaxis) and FNP-PH-0031 (low-dose aspirin prophylaxis for preeclampsia). The current master preserves these learning items under WHP IDs FNP-WHP-0135 and FNP-WHP-0136, respectively. These are category/identifier transfers, not two new questions.

## WHP 135-versus-136 reconciliation

The current canonical master, WHP shard, and metadata all agree on **135 WHP records**. The two transfers above are present, as are the subsequent WHP additions and current category mappings.

The older source ZIP contains two WHP records that are not retained as separate WHP items in the current master:

- FNP-WHP-0040, supportive management of infant bronchiolitis, is not in the current master; the current bank covers bronchiolitis management in the Respiratory/Infectious category (FNP-RI-0918).
- FNP-WHP-0046, initial topical therapy for adolescent acne, is not in the current master; the current bank covers initial topical acne management in Dermatology/HEENT (FNP-DH-0019).

Those are subject-placement/overlap decisions, not evidence that a valid question should be forced back into WHP. The current master also includes FNP-WHP-0095 (nonhormonal menopausal vasomotor-symptom treatment), which is present in the later source transcript but absent from the older 1,084-record ZIP snapshot.

The earlier expected WHP total of 136 is not supported by a 136-record unique source list. The current **135** is the verified count; no additional unique WHP source record has been identified to justify a 136th item. Do not move an unrelated question or restore a duplicate merely to match the historical count.

## Disposition

The current master and all 13 shards remain canonical. No question content was changed during this reconciliation. The recoverable 1,084-record snapshots, the later transcript variants, and the 1,086-record current master now have their count differences and provenance documented. The unsupported 1,104 and 136 historical totals are not being treated as required bank sizes.
