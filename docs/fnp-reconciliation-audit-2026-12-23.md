# FNP source and structural reconciliation — updated 2026-12-27

> **Current inventory:** the active master now contains 1,093 unique questions. The detailed 1,086-question structural and reference metrics below are the dated December 23 audit snapshot; the December 27 inventory and category distribution are recorded in the current-state section below.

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

The final FNP overlap screen reports 0 exact normalized-stem duplicate groups and 1 heuristic candidate pair. FNP-CV-1016 and FNP-RGU-0036 were manually adjudicated as distinct objectives: initial SGLT2 inhibitor therapy versus finerenone add-on after ACE-inhibitor plus SGLT2 therapy. The candidate is recorded in data/fnp/overlap-manual-review.json; unresolved candidate pairs: 0. The screen is a candidate-finding aid, not a substitute for clinical-objective review.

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

The original **1,104-question historical master has been recovered** from repository history:

- Commit `f1d370febc16faa12d839def6a3517624c24d37e` contains 1,104 records and 1,104 unique IDs.
- Commit `b709d673370eab97796a62e6a066f4202beeda50` removed 20 confirmed duplicate records, reducing the active master to 1,084 records and 1,084 unique IDs.
- The 20 full original records are now preserved in `data/fnp/source-archive/fnp-duplicate-records-removed-2026-12-21.json`; they remain provenance records and are not loaded into the learner bank.
- The metadata at the removal commit still declared 1,104 total questions and WHP 136 even though the active JSON master had been reduced to 1,084. The subsequent cleanup branch corrected the active metadata to 1,084 and WHP 133.
- The 1,086 count in the December 23 audit was an intermediate snapshot. The current master contains **1,093 unique IDs**. Exact reconciliation: the post-removal 1,084-record master plus nine later active records equals 1,093. Against the original 1,104-record master, 19 records remain archived as confirmed duplicates, one archived record (FNP-WHP-0135) was reintroduced under its original ID, and eight additional unique records were added: FNP-WHP-0095, FNP-GPP-1087, FNP-CV-1037, FNP-EMH-1029, FNP-WHP-0157, FNP-RI-1023, FNP-DH-0994, and FNP-DH-0995. Thus 1,104 − 19 archived records + 8 new active records = 1,093. The full original 20-record archive remains preserved; WHP-0135 is active again, leaving 19 archived records excluded from the learner bank.

The Dec 20 WHP transcript for overall questions 951–1084 contains 134 numbered IDs. The prior content-level reconciliation identified 38 repeated stem pairs; the FNP-WHP-0076 / FNP-WHP-0116 pair shares a stem but tests distinct objectives and is retained as two questions. This yields 96 distinct learning objectives in that 134-entry sequence. Two unique source items absent from the 1,084 baseline were added as WHP-0137 and WHP-0138; 18 further WHP questions (WHP-0139 through WHP-0156) were subsequently added during the historical completion pass. The 1,104 count is therefore a real pre-dedup master, not a fabricated or purely estimated total.

The current WHP category count is **136**. The historical WHP count was also 136. Of the three archived WHP records, FNP-WHP-0135 was reintroduced, while FNP-WHP-0040 and FNP-WHP-0046 remain archived because their objectives are represented in Respiratory/Infectious (FNP-RI-0918, bronchiolitis) and Dermatology/HEENT (FNP-DH-0019, adolescent acne). Two later unique WHP questions, FNP-WHP-0095 and FNP-WHP-0157, are active. The net category count is therefore 136 − 2 remaining archived WHP duplicates + 2 new active WHP questions = 136. No unrelated question was moved to force the count.

FNP-WHP-0135 and FNP-WHP-1025 previously overlapped on first-season infant RSV monoclonal-antibody eligibility. FNP-WHP-1025 has now been revised to the distinct 2026–2027 AAP second-season high-risk recommendation for a child with Down syndrome, preserving both question IDs while eliminating the repeated decision objective.

The uploaded 1,084-record ZIP and preserved repository snapshot remain valuable provenance, but the repository's pre-dedup commit is the authoritative source for the exact 1,104 historical records and the 20 removed records.




## Current active category inventory — 2026-12-27

The current 1,093-question master was recounted directly from the FNP taxonomy subject IDs. These are active learner-bank counts, not the historical pre-dedup category snapshot:

| Category | Active questions |
|---|---:|
| Cardiovascular | 129 |
| Respiratory / Infectious | 85 |
| Endocrine / Metabolic / Hematology | 97 |
| Gastrointestinal / Hepatobiliary | 102 |
| Women's Health / Pregnancy / Pediatrics | 136 |
| Neurology / Psychiatry | 84 |
| Musculoskeletal / Rheumatology | 75 |
| Renal / Genitourinary | 84 |
| Dermatology / HEENT | 76 |
| Geriatrics / Prevention / Professional / Mixed | 42 |
| Advanced Pharmacology / Medication Safety | 58 |
| Integrated Multisystem | 59 |
| Population Health / Screening / Prevention | 66 |
| **Total** | **1,093** |

The earlier 1,104 category snapshot describes the pre-dedup master. The 11-question net difference is explained by the 19 archived duplicate records that remain excluded and eight later unique additions, offset by reintroduction of FNP-WHP-0135. The current source-bank inventory and CI audit both report 1,093 unique active IDs.

## Archived duplicate-record disposition map

The pre-deduplication master contained 20 archived records. The 19 that remain excluded map to retained questions with the same learning objective; the remaining archived record, WHP-0135, was reintroduced under its original ID.

| Archived ID | Retained current ID | Shared learning objective |
|---|---|---|
| FNP-CV-0025 | FNP-CV-0013 | Aortic-stenosis diagnostic echocardiography |
| FNP-CV-1032 | FNP-APM-0036 | Apixaban dose reduction for nonvalvular AF |
| FNP-EMH-0011 | FNP-EMH-1020 | Deintensification for recurrent hypoglycemia |
| FNP-EMH-0051 | FNP-APM-0015 | Perioperative SGLT2-inhibitor withholding |
| FNP-EMH-0814 | FNP-EMH-0029 | Metformin / SGLT2 sick-day medication management during acute illness |
| FNP-EMH-1027 | FNP-APM-0015 | Perioperative SGLT2-inhibitor withholding |
| FNP-GI-0008 | FNP-GI-0069 | Colonoscopy after a positive FIT |
| FNP-GPM-0842 | FNP-GI-0069 | Colonoscopy after a positive FIT |
| FNP-GPM-0841 | FNP-NP-0006 | Initial evaluation of progressive cognitive decline |
| FNP-GPM-0892 | FNP-MSK-0005 | Osteoporosis lifestyle and fracture prevention |
| FNP-GPP-0007 | FNP-GPM-0840 | Fall-risk / functional-mobility assessment |
| FNP-IMS-0031 | FNP-EMH-0050 | Emergency management of chemotherapy-associated febrile neutropenia |
| FNP-CV-0029 | FNP-PH-0009 | One-time AAA screening in men aged 65–75 who have ever smoked |
| FNP-GPM-0893 | FNP-GPM-1022 | No routine AAA screening in never-smoking men aged 65–75 without family history |
| FNP-GPP-0037 | FNP-RI-0030 | RSV vaccination in adults aged 50–74 at increased risk |
| FNP-PH-0004 | FNP-RI-0030 | RSV vaccination in adults aged 50–74 at increased risk |
| FNP-RI-0812 | FNP-RI-0035 | Initial evaluation and infection control for suspected pulmonary TB |
| FNP-WHP-0040 | FNP-RI-0918 | Supportive management of infant bronchiolitis |
| FNP-WHP-0046 | FNP-DH-0019 | Initial topical combination therapy for moderate acne |
| FNP-WHP-0135 | FNP-WHP-0135 | First-season infant RSV immunoprophylaxis when maternal vaccination was not received (reintroduced) |

The archived records remain preserved in data/fnp/source-archive/fnp-duplicate-records-removed-2026-12-21.json; this map is an identity/provenance reconciliation, not an instruction to load the archived duplicates into the learner bank.

## Disposition

The current 1,093-record master and all 13 shards remain canonical. The historical count reconciliation preserves all 20 removed source records in the provenance archive, with 19 remaining excluded and FNP-WHP-0135 reintroduced. A separate subsequent overlap correction revised FNP-WHP-1025 to the 2026–2027 second-season high-risk RSV recommendation so it tests a distinct objective from FNP-WHP-0135. The recoverable 1,084-record post-removal master, exact 1,104-record pre-dedup master, archived duplicate records, and 1,093-record current master now have their count differences and provenance documented.


Final automated closeout: the production-branch CI run 51504256681 passed the FNP overlap adjudication, all 161 unit/structural/reference tests, and the real-browser and production-hosted smoke suites. The 1,104-to-1,086 source reconciliation and WHP 135 active-count result are now covered by the documented source archive and per-record disposition map.
