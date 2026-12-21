# FNP Content Plan

The FNP Content Plan reports the actual number of question records loaded from each category JSON file. It does not display an authoring target, completion fraction, or progress percentage.

Counts are calculated from the category files listed in `data/fnp/metadata.json`. The historical 1,000-question allocation remains an authoring milestone, not a hard maximum or an official certification blueprint.

## Current category inventory

Verified on 2026-12-21 from branch `chore/preped-code-cleanup` after category reclassification and source reconciliation.

| Category | Actual questions |
| --- | ---: |
| Cardiovascular | 130 |
| Respiratory and Infectious Disease | 85 |
| Endocrine, Metabolic, and Hematology | 100 |
| Gastrointestinal and Hepatobiliary | 104 |
| Women's Health, Pregnancy, and Pediatrics | 118 |
| Neurology and Psychiatry | 84 |
| Musculoskeletal and Rheumatology | 75 |
| Renal and Genitourinary | 84 |
| Dermatology and HEENT | 74 |
| Geriatrics, Prevention, Professional Practice, and Mixed Cases | 44 |
| Advanced Pharmacology and Medication Safety | 58 |
| Integrated Multisystem Cases | 60 |
| Population Health, Screening, and Prevention | 70 |
| **Total** | **1,086** |

These are actual repository inventory counts, not blueprint weights or completion targets. Historical category targets remain in metadata for planning; they are not displayed as learner-facing section progress.

## Structural validation

- All 1,086 records have unique internal IDs.
- All records have four distinct A–D options, one correct-option ID, three distractor explanations, a clinical pearl, at least one reference, and both AANPCB and ANCC mapping objects.
- Every question's `taxonomy.subjectId` matches its category file.
- Metadata authored counts match all 13 category-file record counts.
- The repository contains no exact duplicate stems.
- The automated overlap screen is a screening aid, not proof that no two questions test overlapping clinical objectives.
- All 1,086 questions are marked `clinically_reviewed` for model editorial review; this is not independent clinician sign-off. No questions are approved for release unless their status is explicitly `approved_for_release`.

## Women's Health, Pregnancy, and Pediatrics source reconciliation

The uploaded source inventory contains 134 numbered entries (overall questions 951–1084), but it is not a 134-unique-question inventory. Content comparison found 39 repeated stem pairs: overall questions 1006–1044 are repeated at 1046–1084. The source therefore contains 95 unique question stems.

- 93 unique source questions were already represented in the WHP repository inventory.
- Two unique source questions were missing and have now been added:
  - Overall question 1005, menopause-focused cognitive behavioral therapy → `FNP-WHP-0137`.
  - Overall question 1045, fezolinetant hepatic safety monitoring → `FNP-WHP-0138` (revised from a repeated medication-selection objective to distinguish it from `FNP-WHP-0075`, which tests gabapentin selection for nocturnal symptoms).
- The 39 repeated source entries were not imported as duplicate questions.
- The 23 existing WHP questions that are not in this particular source inventory were preserved. They are additional WHP learning objectives, not evidence of missing source content.
- The WHP repository inventory is now 118 questions. The earlier apparent 18-question deficit resulted from comparing the raw 134-entry source count (including 39 repeated stems) with a repository inventory that also contains additional non-source questions.

See `docs/fnp-source-reconciliation-2026-12-21.md` for the reconciliation method and detail.

## Category reclassification history (2026-12-21)

Twenty-three questions were reclassified by primary clinical subject or learning objective. Each retained its stem, options, correct answer, rationale, clinical pearl, references, review status, and exam mappings; only category file and `taxonomy.subjectId` changed.

- Advanced Pharmacology → Population Health: `FNP-APM-0046`, `FNP-APM-0048`.
- Cardiovascular → Population Health: `FNP-CV-0029`.
- Geriatrics / Prevention → Population Health: `FNP-GPP-0022`, `FNP-GPP-0023`, `FNP-GPP-0025`, `FNP-GPP-0026`, `FNP-GPP-0027`, `FNP-GPP-0031`, `FNP-GPP-0037`, `FNP-GPP-0038`, `FNP-GPP-0039`, `FNP-GPP-0043`, `FNP-GPP-0044`, `FNP-GPM-0893`, `FNP-GPM-1022`.
- Geriatrics / Prevention → Cardiovascular: `FNP-GPP-0024`.
- Geriatrics / Prevention → Dermatology / HEENT: `FNP-GPP-0042`.
- Geriatrics / Prevention → Gastrointestinal / Hepatobiliary: `FNP-GPM-0842`.
- Respiratory / Infectious → Population Health: `FNP-RI-0022`, `FNP-RI-0030`, `FNP-RI-0051`, `FNP-RI-1020`.
- Respiratory / Infectious → WHP: `FNP-RI-1019` became `FNP-WHP-0135` (infant RSV immunoprophylaxis).
- Population Health → WHP: `FNP-PH-0031` became `FNP-WHP-0136` (low-dose aspirin prophylaxis in a high-risk pregnancy).

## Reference currency and clinical sign-off

The refreshed repository-wide reference audit contains 1,229 reference instances across 742 normalized URLs. It identifies 317 reference instances dated before 2022 across 231 normalized URLs. Age alone does not establish obsolescence; each must be checked against the specific claim, current guidance, and supersession status. The two newly reconciled questions use current 2026 VA/DoD menopause guidance and the 2026 FDA-approved fezolinetant label. The full bank still requires individual reference currency review and independent clinician sign-off before release.
