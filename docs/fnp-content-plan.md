# FNP Content Plan

The FNP Content Plan reports actual counts derived from the single authoritative master file, `data/fnp/questions.json`. It does not display an authoring target, completion fraction, or progress percentage.

Counts are calculated by grouping master records on `taxonomy.subjectId`; category JSON files are no longer application data sources. The historical 1,000-question allocation remains an authoring milestone, not a hard maximum or an official certification blueprint.

## Current category inventory

Verified on 2026-12-21 from branch `chore/preped-code-cleanup` after category reclassification, source reconciliation, and full-bank duplicate cleanup.

| Category | Actual questions |
| --- | ---: |
| Cardiovascular | 128 |
| Respiratory and Infectious Disease | 84 |
| Endocrine, Metabolic, and Hematology | 96 |
| Gastrointestinal and Hepatobiliary | 102 |
| Women's Health, Pregnancy, and Pediatrics | 133 |
| Neurology and Psychiatry | 84 |
| Musculoskeletal and Rheumatology | 75 |
| Renal and Genitourinary | 84 |
| Dermatology and HEENT | 74 |
| Geriatrics, Prevention, Professional Practice, and Mixed Cases | 41 |
| Advanced Pharmacology and Medication Safety | 58 |
| Integrated Multisystem Cases | 59 |
| Population Health, Screening, and Prevention | 66 |
| **Total** | **1,084** |

These are actual master-file inventory counts, not blueprint weights or completion targets. Historical category targets remain in metadata for planning; they are not displayed as learner-facing section progress.

## Structural validation

- All 1,084 records in `data/fnp/questions.json` have unique internal IDs.
- All records have four distinct A–D options, one correct-option ID, three distractor explanations, a clinical pearl, at least one reference, and both AANPCB and ANCC mapping objects.
- Every question's `taxonomy.subjectId` matches its category grouping in the master JSON.
- Metadata actual counts match all 13 master-file category groupings.
- No exact duplicate IDs, normalized stems, or full-content fingerprints remain. A semantic screen reviewed 95 candidate pair comparisons; 20 confirmed duplicate records in 17 clusters were removed, while 71 similar-but-distinct comparisons were retained.
- The automated overlap screen is a screening aid, not proof that no two questions test overlapping clinical objectives.
- The existing 1,065 questions marked `clinically_reviewed` reflect model editorial review only, not independent clinician sign-off. Eighteen new WHP questions are `pending_clinical_review`, one existing question remains `draft`, and zero questions are approved for release.

## Women's Health, Pregnancy, and Pediatrics source reconciliation

The uploaded source inventory contains 134 numbered entries (overall questions 951–1084), but it is not a 134-unique-question inventory. Content comparison found 38 repeated stem pairs. One aligned source pair (FNP-WHP-0076 / FNP-WHP-0116) tests distinct objectives; the other 38 pairs are repeated stems. The 134 source rows therefore represent 96 unique source objectives.

- 94 unique source questions were already represented in the WHP repository inventory.
- Two unique source questions were missing and have now been added:
  - Overall question 1005, menopause-focused cognitive behavioral therapy → `FNP-WHP-0137`.
  - Overall question 1045, fezolinetant hepatic safety monitoring → `FNP-WHP-0138` (revised from a repeated medication-selection objective to distinguish it from `FNP-WHP-0075`, which tests gabapentin selection for nocturnal symptoms).
- Each of the 38 repeated pairs is represented once; the 38 redundant copies were not imported. The distinct FNP-WHP-0076 / FNP-WHP-0116 pair remains represented as two separate objectives.
- The 22 existing WHP questions that are not in this particular source inventory were preserved. They are additional WHP learning objectives, not evidence of missing source content.
- The 96 unique source objectives are represented by existing or revised WHP questions. The WHP inventory also preserves 22 additional distinct objectives outside this source file. Eighteen further original questions (FNP-WHP-0139–0156) were added to reach 136 actual WHP records at that checkpoint. The subsequent full-bank duplicate audit removed three redundant WHP records (FNP-WHP-0135, FNP-WHP-0040, and FNP-WHP-0046) and 17 redundant records from other subjects. The final WHP inventory is 133 and the final bank contains 1,084 questions.

See `docs/fnp-source-reconciliation-2026-12-21.md` for the source reconciliation and `docs/fnp-duplicate-audit-2026-12-21.md` for the full-bank duplicate audit.

## Category reclassification history (2026-12-21)

Twenty-three questions were reclassified by primary clinical subject or learning objective. Each retained its stem, options, correct answer, rationale, clinical pearl, references, review status, and exam mappings; only the category assignment and `taxonomy.subjectId` changed.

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

The refreshed repository-wide reference audit contains 1,226 reference instances. 321 reference instances are dated before 2022 and require individual currency/supersession review; publication age alone does not establish obsolescence. Each must be checked against the specific claim, current guidance, and supersession status. The two newly reconciled questions use current 2026 VA/DoD menopause guidance and the 2026 FDA-approved fezolinetant label. The full bank still requires individual reference currency review and independent clinician sign-off before release.


## WHP additions retained after duplicate reconciliation

The following 18 original questions were added as `pending_clinical_review` (not release-approved):

- `FNP-WHP-0139` — group B streptococcal screening in late pregnancy.
- `FNP-WHP-0140` — intrapartum group B streptococcal prophylaxis.
- `FNP-WHP-0141` — thiamine before dextrose in hyperemesis.
- `FNP-WHP-0142` — diagnostic evaluation of intrahepatic cholestasis of pregnancy.
- `FNP-WHP-0143` — delivery timing for severe intrahepatic cholestasis of pregnancy.
- `FNP-WHP-0144` — antenatal corticosteroids for threatened preterm birth.
- `FNP-WHP-0145` — magnesium sulfate for fetal neuroprotection.
- `FNP-WHP-0146` — expectant management of preterm prelabor rupture of membranes.
- `FNP-WHP-0147` — primary amenorrhea due to anatomic outflow obstruction.
- `FNP-WHP-0148` — first-line evaluation of secondary amenorrhea.
- `FNP-WHP-0149` — management of HPV 16-positive cervical screening.
- `FNP-WHP-0150` — routine intramuscular vitamin K prophylaxis in newborns.
- `FNP-WHP-0151` — newborn ocular prophylaxis against gonococcal ophthalmia.
- `FNP-WHP-0152` — iron supplementation for exclusively breastfed term infants.
- `FNP-WHP-0153` — selective hip imaging for developmental dysplasia risk.
- `FNP-WHP-0154` — standardized developmental screening at 30 months.
- `FNP-WHP-0155` — endometriosis evaluation in adolescents with refractory dysmenorrhea.
- `FNP-WHP-0156` — high-dose folic acid for neural tube defect recurrence prevention.


## Authoritative question-bank storage

The only runtime source of FNP question records is `data/fnp/questions.json` (1,084 records). Each record retains its original `questionId`, overall question number when present, full content, references, review status, taxonomy, and independent AANPCB/ANCC mappings. The 13 category totals in `data/fnp/metadata.json` are derived counts keyed by `taxonomy.subjectId`; they are not separate data files. Historical source archives and the 800-question coverage snapshot are retained for provenance and are not loaded by the application.
