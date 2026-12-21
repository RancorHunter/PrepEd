# PrepEd — current project status

**Status date:** 2026-12-21  
**Active reconciliation branch:** `chore/preped-code-cleanup`  
**Question-bank and reconciliation commit:** `c45642e8ea3feca661156272c1907b2f33444f75`

## Executive status

The FNP question bank contains **1,086 original question records** across 13 subject files. The initial 1,000-question milestone has been exceeded to preserve useful content and support blueprint and life-span coverage. The 13 category files, metadata authored counts, and current content plan are synchronized.

The bank maintains separate AANPCB FNP-C and ANCC FNP-BC mappings. The application includes 36 focused test presets, core study modes, blueprint-based mock exams, browser-local progress/bookmark persistence, rationale display, and missed-question review.

**Release gate: NOT APPROVED.** All 1,086 records are marked `clinically_reviewed` for model-assisted editorial review. This is not independent sign-off by a licensed clinician. Metadata records **0 approved for release**. Standard learner mode intentionally excludes all unapproved questions. Do not change this gate without documented qualified clinical review and explicit release approval.

## Question inventory

| PrepEd subject category | Actual questions | Historical planning target |
|---|---:|---:|
| Cardiovascular | 130 | 130 |
| Respiratory and Infectious Disease | 85 | 90 |
| Endocrine, Metabolic, and Hematology | 100 | 100 |
| Gastrointestinal and Hepatobiliary | 104 | 80 |
| Women's Health, Pregnancy, and Pediatrics | 118 | 110 |
| Neurology and Psychiatry | 84 | 80 |
| Musculoskeletal and Rheumatology | 75 | 65 |
| Renal and Genitourinary | 84 | 65 |
| Dermatology and HEENT | 74 | 60 |
| Geriatrics, Prevention, Professional Practice, and Mixed Cases | 44 | 60 |
| Advanced Pharmacology and Medication Safety | 58 | 60 |
| Integrated Multisystem Cases | 60 | 60 |
| Population Health, Screening, and Prevention | 70 | 40 |
| **Total** | **1,086** | **1,000 initial milestone** |

Actual inventory is shown separately from the historical planning target. Targets are PrepEd authoring allocations, not official AANPCB or ANCC exam weights. The 1,000-item figure is a milestone, not a hard maximum.

## Source reconciliation and references

The uploaded WHP source inventory contains 134 entries and 96 unique stems; 38 stem pairs are repeated. Content-level comparison found 94 unique source questions already represented in the repository and two missing unique questions. Both have been added as `FNP-WHP-0137` (menopause-focused CBT) and `FNP-WHP-0138` (fezolinetant). The 38 repeated entries were not imported as duplicates. The 22 pre-existing WHP records not in this source inventory were retained as additional learning objectives. See `docs/fnp-source-reconciliation-2026-12-21.md`.

The refreshed reference audit covers 1,229 reference instances across 742 normalized URLs. **317 instances across 231 normalized URLs are dated before 2022** and remain subject to individual currency/supersession review. Publication age alone does not establish obsolescence.

## Structural validation

The current branch audit found:
- 1,086 questions and 1,086 unique internal IDs.
- No duplicate IDs or exact duplicate stems.
- Four distinct A–D options, a correct-option ID, three distractor explanations, clinical pearl, and at least one reference on every question.
- Both AANPCB and ANCC mapping objects on all questions.
- Category taxonomy and metadata counts synchronized.

Structural validation does not establish that each citation supports each clinical claim or that every answer is clinically correct.

## Test status

The latest GitHub Actions workflow covering the reconciled question-bank changes is run **#1358** (run ID `50742059161`) on question-bank commit `c45642e8ea3feca661156272c1907b2f33444f75`. It was queued at the time of this status update; do not treat it as passed until the workflow completes successfully. Earlier intermediate runs were cancelled or remained in progress when later commits superseded them.

## Repository and branch policy

- All changes described here are on `chore/preped-code-cleanup`.
- `main` and `feat/fnp-question-bank-foundation` have not been modified by this reconciliation.
- The separate `RancorHunter/xtool` repository has not been accessed or modified.
- No merge or deployment has been performed.
- Historical audit snapshots remain in the repository and are explicitly labeled as historical where applicable.

## Remaining release work

1. Obtain qualified independent clinical review of every item, recording reviewer identity/credentials, date, findings, and disposition in an auditable manner.
2. Resolve clinical corrections and source-currency concerns raised by reviewers, including the 317 pre-2022 reference instances.
3. Set `approved_for_release` only for individually approved items; keep all others excluded.
4. Re-run structural validation, overlap audit, automated tests, and browser tests after review corrections.
5. Review the draft pull request and merge only when the owner explicitly decides the branch should become the default development baseline. Learner release remains a separate approval decision.


## WHP reconciliation update — 2026-12-21

The WHP category has been expanded from 118 to 136 actual question records with 18 original additions (`FNP-WHP-0139`–`FNP-WHP-0156`). The full FNP bank now contains 1,104 records. The 18 new questions are pending independent clinical review; no items are approved for release. Category counts were regenerated from the question JSON files. `coverage-inventory.json` remains a historical 800-question foundation snapshot; it is not the current inventory.
