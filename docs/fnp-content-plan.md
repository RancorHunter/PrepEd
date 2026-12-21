# FNP Content Plan

The FNP Content Plan displays the actual number of question records loaded from each category JSON file. It does not display an authoring target, completion fraction, or progress percentage.

Counts are calculated at runtime from the category files listed in data/fnp/metadata.json. When questions are added, removed, or moved between category files, the displayed count changes automatically on the next bank load.

## Current category inventory

Verified on 2026-12-21 from branch chore/preped-code-cleanup after primary-objective category reclassification of 23 non-WHP questions.

| Category | Actual questions |
| --- | ---: |
| Cardiovascular | 130 |
| Respiratory and Infectious Disease | 86 |
| Endocrine, Metabolic, and Hematology | undefined |
| Gastrointestinal and Hepatobiliary | 104 |
| Women's Health, Pregnancy, and Pediatrics | 114 |
| Neurology and Psychiatry | undefined |
| Musculoskeletal and Rheumatology | undefined |
| Renal and Genitourinary | undefined |
| Dermatology and HEENT | 74 |
| Geriatrics, Prevention, Professional Practice, and Mixed Cases | 44 |
| Advanced Pharmacology and Medication Safety | 58 |
| Integrated Multisystem Cases | undefined |
| Population Health, Screening, and Prevention | 71 |
| **Total** | **1,084** |

These totals describe the current contents of the category files, not certification blueprint weights or completion targets. Original allocation targets remain in metadata for historical planning and validation and are not presented as learner-facing section progress.

## Audit notes

- All 1,084 records were checked against their category taxonomy subjectId; no file/category mismatches were found.
- No duplicate or malformed internal question IDs were found across the 13 files.
- No exact duplicate stems were found.
- The overlap-screening script flagged no pairs under its current same-subtopic / stem-similarity rules. This is an automated screening result, not proof that there are no clinically redundant learning objectives.
- Both AANPCB and ANCC mapping objects were present on all 1,084 records.
- The latest uploaded WHP source lists 134 questions (overall questions 951–1084), while the repository currently contains 114 WHP records. The additional 20 source questions have not been confidently matched to repository records, so no WHP IDs or question content were changed in this pass. This discrepancy requires separate content-level reconciliation before claiming all 134 are represented.


## Category reclassification (2026-12-21)

- Reclassified 23 questions by their primary clinical subject or learning objective. Each moved record retains its question ID, stem, options, correct answer, rationale, clinical pearl, references, review status, AANPCB mapping, ANCC mapping, and other classifications; only the category file and taxonomy.subjectId changed.
- Moved from Advanced Pharmacology to Population Health: FNP-APM-0046, FNP-APM-0048.
- Moved from Cardiovascular to Population Health: FNP-CV-0029.
- Moved from Geriatrics/Prevention to Population Health: FNP-GPP-0022, FNP-GPP-0023, FNP-GPP-0025, FNP-GPP-0026, FNP-GPP-0027, FNP-GPP-0031, FNP-GPP-0037, FNP-GPP-0038, FNP-GPP-0039, FNP-GPP-0043, FNP-GPP-0044, FNP-GPM-0893, FNP-GPM-1022.
- Moved from Geriatrics/Prevention to Cardiovascular: FNP-GPP-0024.
- Moved from Geriatrics/Prevention to Dermatology/HEENT: FNP-GPP-0042.
- Moved from Geriatrics/Prevention to Gastrointestinal/Hepatobiliary: FNP-GPM-0842.
- Moved from Respiratory/Infectious to Population Health: FNP-RI-0022, FNP-RI-0030, FNP-RI-0051, FNP-RI-1020.
- Kept FNP-RI-1019 flagged for separate WHP inventory reconciliation; no WHP ID assigned. Kept FNP-PH-0031 in Population Health pending resolution of its cross-domain pregnancy/prevention ambiguity.
- The WHP inventory remains at 114 repository records; the separate source-to-repository discrepancy (134 source questions) is not resolved by this reclassification.
