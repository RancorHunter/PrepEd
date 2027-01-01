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

- **Batch 051:** 20/20 draft questions, IDs `PANCE-1021`–`PANCE-1040`; structural checks passed. Source currency and item-level evidence verification remain pending deferred full-bank audit; not independently clinician-reviewed.
- **Total authored:** 1,040/1,200 (Exam 4: 140/300).


## Latest PANCE production update

- Batch 052: 20 draft questions, PANCE-1041–PANCE-1060; structural validation passed.
- Total authored inventory: 1,060/1,200 (Exam 4: 160/300).
- Source currency and semantic duplicate screening remain deferred; questions are not independently clinician-reviewed.


## Latest PANCE production update

- Batch 053: 20 draft questions, PANCE-1061–PANCE-1080; structural validation passed.
- Total authored inventory: 1,080/1,200 (Exam 4: 180/300).
- Source currency and semantic duplicate screening remain deferred; questions are not independently clinician-reviewed.


## Latest PANCE production update

- Batch 054: 20 draft questions, PANCE-1081–PANCE-1100; structural validation passed.
- Total authored inventory: 1,100/1,200 (Exam 4: 200/300).
- Source currency and semantic duplicate screening remain deferred; questions are not independently clinician-reviewed.


## Latest PANCE production update

- Batch 055: 20 draft questions, PANCE-1101–PANCE-1120; structural validation passed.
- Total authored inventory: 1,120/1,200 (Exam 4: 220/300).
- Source currency and semantic duplicate screening remain deferred; questions are not independently clinician-reviewed.


## Latest PANCE production update

- Batch 056: 20 draft questions, PANCE-1121–PANCE-1140; structural validation passed.
- Total authored inventory: 1,140/1,200 (Exam 4: 240/300).
- Source currency and semantic duplicate screening remain deferred; questions are not independently clinician-reviewed.


## Latest PANCE production update

- Batch 057: 20 draft questions, PANCE-1141–PANCE-1160; structural validation passed.
- Total authored inventory: 1,160/1,200 (Exam 4: 260/300).
- Source currency and semantic duplicate screening remain deferred; questions are not independently clinician-reviewed.


## Completion update — Exam 4 Batches 058–059

- Batch 058: 20 draft questions, PANCE-1161–PANCE-1180; structural checks passed; answer keys A5/B5/C5/D5.
- Batch 059: 20 draft questions, PANCE-1181–PANCE-1200; structural checks passed; answer keys A5/B5/C5/D5.
- **Total authored inventory: 1,200/1,200.** Exam 4 is complete at 300/300 questions.
- The final two batches address additional endocrine, renal, occupational/pulmonary, gastrointestinal, obstetric, pediatric, neurologic, psychiatric, dermatologic, ophthalmologic, and professional-practice gap candidates.
- Source currency, semantic duplicate screening, and independent clinical review remain outstanding. These are draft questions, not independently clinician-reviewed or evidence-verified items.


## Final audit correction pass — 2026-12-31

- A semantic duplicate adjudication pass replaced 50 repeated clinical decisions with distinct question objectives while preserving IDs and balanced answer keys. See `content/pance/reports/semantic-duplicate-adjudication-2026-12-31.md`.
- The modified batches were re-fetched and structurally checked. PANCE-1103 distractor alignment and PANCE-1140 answer-key alignment were checked and corrected.
- **The PANCE bank is not release-ready.** Full source-currentness and claim-level evidence verification across all 1,200 questions remains outstanding. Targeted complete audits are recorded for 80 questions so far; the remaining 1,120 questions still require adjudication. Those were preliminary baseline figures and have been superseded by the regenerated inventory below.
- Independent clinician review has not been performed and requires a qualified human clinician. No release approval is granted.


## Source-currentness and claim-level evidence audit — 2026-12-31

- Regenerated reference inventory from all 59 current batch files: 1,200 questions, 1,262 reference records, 991 unique URLs, zero missing URLs.
- 235 records across 215 unique URLs have blank publication-date metadata; 149 records across 120 unique URLs predate 2020 and need individual currentness adjudication.
- Targeted question-level verification and source corrections are documented in `content/pance/reports/source-claim-verification-progress-2026-12-31.md`; the audit remains **partial**, not complete.
- Do not treat the question bank as source-current or release-ready until every remaining reference and clinical claim has been checked.

- Continued source audit: Batch 001 (PANCE-0001–0050) question text and distractors inspected; 14 official source-status checks completed; corrected GOLD 2027 COPD antibiotic criteria in PANCE-0007. Batch 001 remains partial pending the remaining source-to-claim checks. See `content/pance/reports/source-claim-verification-progress-2026-12-31.md` and `content/pance/reports/batch-001-qa.json`.

- Continued source audit: Batch 002 (PANCE-0051–0070) inspected; 14 official source/claim checks completed; updated PANCE-0055 to ADA 2027 Standards. Six items still need source-specific adjudication. See `content/pance/reports/source-claim-verification-progress-2026-12-31.md` and `content/pance/reports/batch-002-qa.json`.

- Continued source audit: Batch 003 (PANCE-0071–0090) inspected; 15 official source/claim checks completed; updated HCM reaffirmation metadata and added newer acute-cholecystitis sources. Five items remain pending source-specific adjudication. See `content/pance/reports/source-claim-verification-progress-2026-12-31.md` and `content/pance/reports/batch-003-qa.json`.

- Continued source audit: Batch 004 (PANCE-0091–0110) inspected; 15 official source/claim checks completed; clarified 2026 NICE review status and added KDIGO 2024 chapter-updated GN source. Five items remain pending source-specific adjudication. See `content/pance/reports/source-claim-verification-progress-2026-12-31.md` and `content/pance/reports/batch-004-qa.json`.

- Continued source audit: Batch 005 (PANCE-0111–0130) inspected; 16 official source/claim checks completed; added primary ACOG 2026 cervical-screening statement and corrected PANCE-0071 to the 2026 HCM guideline. Four items remain pending source-specific adjudication. See `content/pance/reports/source-claim-verification-progress-2026-12-31.md` and `content/pance/reports/batch-005-qa.json`.

**Latest regenerated inventory after Batch 035:** 1,262 reference records across 991 unique URLs; 235 records across 215 unique URLs have blank publication-date metadata; 149 records across 120 unique URLs predate 2020. These are metadata counts, not a claim that all other sources have been fully adjudicated.


## Continued source audit — 2027-01-01

- Batch 049 (PANCE-0981–1000): 20 targeted item audits and source-status checks closed. ACOG Practice Bulletin No. 193 was confirmed reaffirmed in 2025 for PANCE-1000.
- Batch 050 (PANCE-1001–1020): 20 targeted item audits and source-status checks closed. ACOG Practice Bulletin No. 193 was confirmed reaffirmed in 2025 for PANCE-1015; SASGOG's ectopic-pregnancy review was updated March 2026.
- Regenerated source inventory through Batch 050: 1,324 reference records across 1,047 unique URLs; 316 records lack a verified publication date; 224 reference records predate 2020; 340 questions have targeted answer/rationale/distractor checks recorded.
- Full-bank source-currentness verification remains partial. These counts do not imply that all dated references are current. Independent clinician review has not been performed.


## Batch 051 — PANCE-1021–PANCE-1040 (2027-01-01)

- 20/20 questions received targeted answer, rationale, distractor, clinical-pearl and source checks.
- Updated the congenital heart, arrhythmia, ABPA, oxygen therapy, occupational asthma, pulmonary function, HCM, aortic disease and pulmonary hypertension sources to current specialty guidance.
- Corrected adolescent population overlays for PANCE-1026 and PANCE-1038.
- Updated PANCE-1028 to meet the 2024 ISHAM essential ABPA criteria, including positive Aspergillus-specific IgE and total IgE ≥500 IU/mL.
- Updated PANCE-1032 to the 2026 ERS/ESGE/ESTS mediastinal staging guideline.
- Batch evidence report: `content/pance/reports/batch-051-evidence-audit-2027-01-01.md`; QA: `content/pance/reports/batch-051-qa.json`.

### Regenerated inventory through Batch 051

| Measure | Count |
|---|---:|
| Questions | 1,200 |
| Reference records | 1324 |
| Unique reference URLs | 1040 |
| Missing URLs | 0 |
| References without verified publication-date metadata | 300 |
| Pre-2020 reference records | 226 |
| Unique pre-2020 URLs | 167 |
| Questions with recorded targeted source/claim review | 360 |
| Questions still without a recorded targeted source/claim review | 840 |

These counts do not establish that every dated source is current. All undated and older sources still require individual adjudication. Independent clinician review has not been performed.


## Batch 052 — PANCE-1041–PANCE-1060 (2027-01-01)

- 20/20 questions received targeted answer, rationale, distractor, clinical-pearl and source checks.
- Corrected nine critical answer-key mismatches: PANCE-1046, 1047, 1052, 1053, 1054, 1055, 1056, 1058 and 1059. Correct options and distractor rationales now align; answer-position distribution remains A5/B5/C5/D5.
- Corrected adolescent metadata for PANCE-1043.
- Updated PANCE-1045 to the 2025 AAO hydroxychloroquine screening revision (published 2026), PANCE-1047 to the 2026 BSR PMR guideline, and PANCE-1050 to WHO 2025 postpartum hemorrhage guidance.
- Batch evidence report: `content/pance/reports/batch-052-evidence-audit-2027-01-01.md`; QA: `content/pance/reports/batch-052-qa.json`.
- PANCE-1049: ACOG Practice Bulletin No. 193 was confirmed reaffirmed in 2025; SASGOG's March 2026-reviewed ectopic-pregnancy guidance added.

### Regenerated inventory through Batch 052

| Measure | Count |
|---|---:|
| Questions | 1,200 |
| Reference records | 1324 |
| Unique reference URLs | 1036 |
| Missing URLs | 0 |
| References without verified publication-date metadata | 286 |
| Pre-2020 reference records | 228 |
| Unique pre-2020 URLs | 168 |
| Questions with recorded targeted source/claim review | 380 |
| Questions still without a recorded targeted source/claim review | 820 |

These counts do not establish that every dated source is current. All undated and older sources still require individual adjudication. Independent clinician review has not been performed.


## Batch 053 — PANCE-1061–PANCE-1080 (2027-01-01)

- 20/20 questions received targeted answer, rationale, distractor, clinical-pearl and source checks.
- Clarified the APS obstetric history and corrected distractor rationale mapping for PANCE-1065, PANCE-1070 and PANCE-1079.
- Updated PANCE-1065/1066 to the 2025 AAFP late-pregnancy bleeding review (corrected 2026), and PANCE-1075 to KDIGO 2025 IgA nephropathy guidance.
- PANCE-1067: 2014 Porto criteria remain latest formal ESPGHAN criteria identified (age disclosed); PANCE-1070 updated to AAOS 2021/EBJIS 2021 after identifying IDSA 2013 as archived; PANCE-1080 supplemented with 2024 peer-reviewed capacity literature. All source-status checks closed.
- Batch evidence report: `content/pance/reports/batch-053-evidence-audit-2027-01-01.md`; QA: `content/pance/reports/batch-053-qa.json`.

### Regenerated inventory through Batch 053

| Measure | Count |
|---|---:|
| Questions | 1,200 |
| Reference records | 1324 |
| Unique reference URLs | 1034 |
| Missing URLs | 0 |
| References without verified publication-date metadata | 277 |
| Pre-2020 reference records | 230 |
| Unique pre-2020 URLs | 170 |
| Questions with recorded targeted source/claim review | 400 |
| Questions still without a recorded targeted source/claim review | 800 |

These counts do not establish that every dated source is current. All undated and older sources still require individual adjudication. Independent clinician review has not been performed.


## Batch 054 — PANCE-1081–PANCE-1100 (2027-01-01)

- 20/20 questions received targeted answer, rationale, distractor, clinical-pearl and source checks.
- Updated PANCE-1082 to EASL 2022 haemochromatosis guidance and clarified sex-specific transferrin saturation threshold.
- Updated PANCE-1085 to IMACS 2023 cancer-screening guidance; PANCE-1087/1088 to SMFM guidance reaffirmed in 2024; PANCE-1093/1094 to EAN/PNS CIDP and GBS guidelines; PANCE-1095 to ISHAM 2024; PANCE-1099 to the 2025 AAO Cataract Preferred Practice Pattern; and PANCE-1100 to a 2026 papilledema review.
- Batch evidence report: `content/pance/reports/batch-054-evidence-audit-2027-01-01.md`; QA: `content/pance/reports/batch-054-qa.json`.

### Regenerated inventory through Batch 054

| Measure | Count |
|---|---:|
| Questions | 1,200 |
| Reference records | 1324 |
| Unique reference URLs | 1032 |
| Missing URLs | 0 |
| References without verified publication-date metadata | 263 |
| Pre-2020 reference records | 233 |
| Unique pre-2020 URLs | 171 |
| Questions with recorded targeted source/claim review | 420 |
| Questions still without a recorded targeted source/claim review | 780 |

These counts do not establish that every dated source is current. All undated and older sources still require individual adjudication. Independent clinician review has not been performed.


## Batch 055 — PANCE-1101–PANCE-1120 (2027-01-01)

- 20/20 questions received targeted answer, rationale, distractor, clinical-pearl and source checks.
- Corrected distractor-rationale alignment in PANCE-1101, 1106–1108, 1110–1115 and 1117–1120.
- Updated PANCE-1112 to the 2022 NASPGHAN pediatric acute liver failure position paper, PANCE-1115 to ERS 2024 PAP guidance, PANCE-1116 to the 2025 ERS adult bronchiectasis guideline, PANCE-1117 to KDIGO 2024 lupus nephritis guidance, and PANCE-1108 to the 2026 SMFM AFE management checklist.
- Batch evidence report: `content/pance/reports/batch-055-evidence-audit-2027-01-01.md`; QA: `content/pance/reports/batch-055-qa.json`.

### Regenerated inventory through Batch 055

| Measure | Count |
|---|---:|
| Questions | 1,200 |
| Reference records | 1324 |
| Unique reference URLs | 1025 |
| Missing URLs | 0 |
| References without verified publication-date metadata | 251 |
| Pre-2020 reference records | 234 |
| Unique pre-2020 URLs | 171 |
| Questions with recorded targeted source/claim review | 440 |
| Questions still without a recorded targeted source/claim review | 760 |

These counts do not establish that every dated source is current. All undated and older sources still require individual adjudication. Independent clinician review has not been performed.


## Batch 056 — PANCE-1121–PANCE-1140 (2027-01-01)

- 20/20 questions received targeted answer, rationale, distractor, clinical-pearl and source checks.
- Updated PANCE-1125 to ATA 2025, PANCE-1126 to the 2025 acromegaly consensus, PANCE-1128 to ADA 2026, PANCE-1130 to the 2026 EAN/ESCMID encephalitis guideline, PANCE-1131 to AHA/ASA 2026, and PANCE-1135 to AAD 2026.
- Added a 4-month duration to PANCE-1132 to support the triptan medication-overuse threshold.
- PANCE-1136: AAP 2013 remains the latest identified AOM CPG (age disclosed); PANCE-1137: ACOG PB 205 reaffirmed 2024. Both source-status checks closed.
- Batch evidence report: `content/pance/reports/batch-056-evidence-audit-2027-01-01.md`; QA: `content/pance/reports/batch-056-qa.json`.

### Regenerated inventory through Batch 056

| Measure | Count |
|---|---:|
| Questions | 1,200 |
| Reference records | 1324 |
| Unique reference URLs | 1024 |
| Missing URLs | 0 |
| References without verified publication-date metadata | 251 |
| Pre-2020 reference records | 233 |
| Unique pre-2020 URLs | 169 |
| Questions with recorded targeted source/claim review | 460 |
| Questions still without a recorded targeted source/claim review | 740 |

These counts do not establish that every dated source is current. All undated and older sources still require individual adjudication. Independent clinician review has not been performed.


## Batch 057 — PANCE-1141–PANCE-1160 (2027-01-01)

- 20/20 questions received targeted answer, rationale, distractor, clinical-pearl and source checks.
- Updated PANCE-1143 to the 2025 BSR Sjögren disease guideline, PANCE-1144 to the 2025 GLADEL–PANLAR SLE guideline update, PANCE-1154 to the 2024 German Society of Neurology Parkinson guideline, and PANCE-1155 to AAOS 2022 DDH appropriate-use criteria.
- PANCE-1158's ACOG Practice Bulletin No. 193 status was confirmed reaffirmed in 2025; SASGOG's ectopic-pregnancy review (minor revision March 2026) was added for current claim-level support.
- Batch evidence report: `content/pance/reports/batch-057-evidence-audit-2027-01-01.md`; QA: `content/pance/reports/batch-057-qa.json`.

### Regenerated inventory through Batch 057

| Measure | Count |
|---|---:|
| Questions | 1,200 |
| Reference records | 1324 |
| Unique reference URLs | 1024 |
| Missing URLs | 0 |
| References without verified publication-date metadata | 251 |
| Pre-2020 reference records | 232 |
| Unique pre-2020 URLs | 168 |
| Questions with recorded targeted source/claim review | 480 |
| Questions still without a recorded targeted source/claim review | 720 |

These counts do not establish that every dated source is current. All undated and older sources still require individual adjudication. Independent clinician review has not been performed.


## Batch 058 — PANCE-1161–PANCE-1180 (2027-01-01)

- 20/20 questions received targeted answer, rationale, distractor, clinical-pearl and source checks.
- Updated PANCE-1175 to ASGE 2021/WSES 2020 acute cholangitis guidance; PANCE-1173/1176 to ACG 2025 ulcerative colitis guidance; PANCE-1169 to CDC/NIOSH 2026; PANCE-1172 to NIH 2026; and PANCE-1174/1179 to Merck 2025.
- PANCE-1167 updated to the 2026 AUA medical stone guideline; PANCE-1171 remains on the latest identified 2016 ATS/JRS LAM CPG (age disclosed); PANCE-1177 ACOG CO 713 reaffirmed 2020, with no later replacement identified for 29-week use.
- Batch evidence report: `content/pance/reports/batch-058-evidence-audit-2027-01-01.md`; QA: `content/pance/reports/batch-058-qa.json`.

### Regenerated inventory through Batch 058

| Measure | Count |
|---|---:|
| Questions | 1,200 |
| Reference records | 1324 |
| Unique reference URLs | 1024 |
| Missing URLs | 0 |
| References without verified publication-date metadata | 252 |
| Pre-2020 reference records | 231 |
| Unique pre-2020 URLs | 167 |
| Questions with recorded targeted source/claim review | 500 |
| Questions still without a recorded targeted source/claim review | 700 |

These counts do not establish that every dated source is current. All undated and older sources still require individual adjudication. Independent clinician review has not been performed.


## Batch 059 — PANCE-1181–PANCE-1200 (2027-01-01)

- 20/20 questions received targeted answer, rationale, distractor, clinical-pearl and source checks.
- Corrected PANCE-1193 population metadata to Pediatric for the 5-year-old mastoiditis case.
- Updated PANCE-1186 to 2022 DM1 cardiac recommendations/GeneReviews 2024, PANCE-1192 to MSD 2026, and PANCE-1194 to AAO 2025.
- Batch 059 completes the 1,200-question authoring inventory. Semantic duplicate screening across all 1,200 questions is now due; source-by-source adjudication remains partial.
- Batch evidence report: `content/pance/reports/batch-059-evidence-audit-2027-01-01.md`; QA: `content/pance/reports/batch-059-qa.json`.

### Regenerated inventory through Batch 059

| Measure | Count |
|---|---:|
| Questions | 1200 |
| Reference records | 1324 |
| Unique reference URLs | 1024 |
| Missing URLs | 0 |
| References without verified publication-date metadata | 252 |
| Pre-2020 reference records | 230 |
| Unique pre-2020 URLs | 166 |
| Questions with recorded targeted source/claim review | 520 |
| Questions still without a recorded targeted source/claim review | 680 |

These counts do not establish that every dated source is current. All undated and older sources still require individual adjudication. Independent clinician review has not been performed.


## Semantic duplicate correction — PANCE-0814 (2027-01-01)

- Confirmed PANCE-0814 and PANCE-0868 were duplicate ovarian-torsion vignettes testing the same urgent laparoscopy decision.
- Replaced PANCE-0814 with a distinct stable premenopausal hemorrhagic ovarian cyst management item, using ACR O-RADS US v2022 criteria and the ACR applicability clarification.
- Preserved PANCE-0868 as the ovarian-torsion item. Updated Batch 040 QA, the full-bank candidate register, and the source inventory snapshot.
- Batch 040 answer-key distribution remains A5/B5/C5/D5. No independent clinician review is claimed.


## Full-bank semantic duplicate screening — manual adjudication update (2027-01-01)

- Manually compared 20 additional high-similarity candidate pairs across full stems, keyed answers, and clinical tasks. All 20 were false positives caused by shared terminology or related-but-distinct clinical stages/tasks; they have been removed from the active candidate queue with reasons recorded in the full-bank audit.
- One confirmed duplicate pair, PANCE-0814/PANCE-0868, was resolved by replacing PANCE-0814 with a hemorrhagic ovarian cyst question.
- The active automated candidate queue is now 27 pairs. These remaining pairs still require manual adjudication; no full-bank duplicate-free claim is made.


## Current reconciled reference inventory snapshot — 2027-01-01

The following figures supersede earlier per-batch snapshot tables above after the PANCE-0814 reference replacement and inventory synchronization:

| Measure | Count |
|---|---:|
| Questions | 1,200 |
| Reference records | 1,343 |
| Unique reference URLs | 1,044 |
| Missing URLs | 0 |
| References without parseable publication year | 96 |
| Pre-2020 reference records | 225 |
| Unique pre-2020 URLs | 163 |
| Questions with recorded targeted answer/rationale/distractor audit | 560 |
| Questions without a recorded targeted answer/rationale/distractor audit | 640 |

Publication-year completeness is not the same as source-currentness verification. Full source-by-source adjudication remains in progress; independent clinician review has not been performed.


## Original topic inventory restored to the active PANCE branch — 2027-01-01

- Restored the January 2025 NCCPA-aligned working taxonomy: 15 official medical-content categories, 164 official illustrative topic-area headings, and 89 expanded clinical topic clusters.
- The taxonomy's expected topic allocations total 1,202 because of rounding against the 1,200-question inventory. The 1,200-question target is a minimum, not a cap; preserve useful repeated-subject questions when they test different clinical tasks.
- See `content/pance/reports/topic-coverage-audit-2027-01-01.md` for manually identified candidate gaps and the required explicit question-to-topic mapping. Do not claim all 89 clusters or 164 headings are covered until that mapping is complete.
- Duplicate policy: only substantially identical clinical scenarios, tested decisions/objectives, and answers are candidates for removal. Same subject alone is not duplication.


## Batch 060 — topic-gap extension (2027-01-01)

- Added 20 questions, PANCE-1201–PANCE-1220, to extend the bank to 1,220 items; the 1,200 target is a minimum, not a cap.
- Questions explicitly carry primary `topicInventoryId` tags and target underrepresented clusters including EENT trauma, adult neck masses, GI ingestion/diarrhea, parasitic/travel/perinatal infections, transfusion medicine, dialysis access, and conduction disease.
- Answer distribution A5/B5/C5/D5. Nineteen items are evidence_based_verified; PANCE-1217 remains complete_draft pending additional access-pathway/currentness confirmation. None are independently clinician-reviewed.
- Report: `content/pance/reports/batch-060-evidence-audit-2027-01-01.md`; QA: `content/pance/reports/batch-060-qa.json`.




## Batches 061–062 — topic-gap extensions (2027-01-01)

- Added 40 questions, PANCE-1221–PANCE-1260, in two batches of exactly 20; bank now contains 1,260 questions.
- Coverage includes Strongyloides, congenital syphilis, malaria, dialysis indications/access complications, transfusion thresholds/reactions/alloimmunization, EENT trauma, nasal foreign bodies, infectious diarrhea, and toxic alcohols.
- Every item has a primary topicInventoryId. See `content/pance/reports/batch-061-evidence-audit-2027-01-01.md`, `batch-062-evidence-audit-2027-01-01.md`, and their QA JSON files.
