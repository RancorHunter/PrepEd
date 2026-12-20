# FNP Content Plan

The FNP Content Plan displays the actual number of question records loaded from each category JSON file. It does not display an authoring target, completion fraction, or progress percentage.

Counts are calculated at runtime from the category files listed in data/fnp/metadata.json. When questions are added, removed, or moved between category files, the displayed count changes automatically on the next bank load.

## Current category inventory

Verified on 2026-12-20 from branch chore/preped-code-cleanup.

| Category | Actual questions |
| --- | ---: |
| Cardiovascular | 130 |
| Respiratory and Infectious Disease | 90 |
| Endocrine, Metabolic, and Hematology | 100 |
| Gastrointestinal and Hepatobiliary | 103 |
| Women's Health, Pregnancy, and Pediatrics | 114 |
| Neurology and Psychiatry | 84 |
| Musculoskeletal and Rheumatology | 75 |
| Renal and Genitourinary | 84 |
| Dermatology and HEENT | 73 |
| Geriatrics, Prevention, Professional Practice, and Mixed Cases | 60 |
| Advanced Pharmacology and Medication Safety | 60 |
| Integrated Multisystem Cases | 60 |
| Population Health, Screening, and Prevention | 51 |
| **Total** | **1,084** |

These totals describe the current contents of the category files, not certification blueprint weights or completion targets. Original allocation targets remain in metadata for historical planning and validation and are not presented as learner-facing section progress.

## Audit notes

- All 1,084 records were checked against their category taxonomy subjectId; no file/category mismatches were found.
- No duplicate or malformed internal question IDs were found across the 13 files.
- No exact duplicate stems were found.
- The overlap-screening script flagged no pairs under its current same-subtopic / stem-similarity rules. This is an automated screening result, not proof that there are no clinically redundant learning objectives.
- Both AANPCB and ANCC mapping objects were present on all 1,084 records.
- The latest uploaded WHP source lists 134 questions (overall questions 951–1084), while the repository currently contains 114 WHP records. The additional 20 source questions have not been confidently matched to repository records, so no WHP IDs or question content were changed in this pass. This discrepancy requires separate content-level reconciliation before claiming all 134 are represented.
