# PrepEd — current project status

**Status date:** 2026-12-13  
**Active development branch:** `feat/fnp-question-bank-foundation`  
**Status baseline:** `50c7e5fcf05c042e9679de0363c6f8dfa620d3d0`

## Executive status

The active FNP foundation contains **1,084 original question records** in 13 subject files. The initial 1,000-question milestone has been exceeded to preserve useful content and meet category/blueprint coverage. All category targets are met or exceeded.

The bank has separate AANPCB FNP-C and ANCC FNP-BC mappings. The app includes 36 focused test presets, core study modes, blueprint-based mock exams, browser-local progress/bookmark persistence, rationale display, and missed-question review.

**Release gate: NOT APPROVED.** The 1,084 questions have undergone model-assisted editorial review. This is not independent sign-off by a licensed clinician. Metadata records **0 approved for release**. Standard learner mode intentionally excludes all unapproved questions. Do not change this gate without documented qualified clinical review and explicit release approval.

## Question inventory

| PrepEd subject category | Current | Planning target |
|---|---:|---:|
| Cardiovascular | 130 | 130 |
| Respiratory and Infectious Disease | 90 | 90 |
| Endocrine, Metabolic, and Hematology | 100 | 100 |
| Gastrointestinal and Hepatobiliary | 103 | 80 |
| Women's Health, Pregnancy, and Pediatrics | 114 | 110 |
| Neurology and Psychiatry | 84 | 80 |
| Musculoskeletal and Rheumatology | 75 | 65 |
| Renal and Genitourinary | 84 | 65 |
| Dermatology and HEENT | 73 | 60 |
| Geriatrics, Prevention, Professional Practice, and Mixed Cases | 60 | 60 |
| Advanced Pharmacology and Medication Safety | 60 | 60 |
| Integrated Multisystem Cases | 60 | 60 |
| Population Health, Screening, and Prevention | 51 | 40 |
| **Total** | **1,084** | **1,000 initial milestone** |

Targets are PrepEd content-planning allocations, not official AANPCB or ANCC exam weights. Above-target questions have been retained rather than deleted.

## Quality and test status

The last previously verified CI run was workflow **#1157**, associated with the active branch's prior baseline commit. It reported 69 passing Node tests, successful validation/build, and successful Playwright Chromium real-browser smoke tests. That run predates this repository housekeeping; the maintenance commit must receive its own green CI run before it is considered verified.

The browser suite covers question-bank loading, focused test presets, mock-exam launch, answer feedback/rationales, progress/bookmark persistence, release-mode filtering, runtime errors, and a narrow mobile viewport. This is automated Chromium coverage, not physical-device testing or cross-browser certification.

## Repository structure and branch policy

- `data/fnp/questions/`: the 13 production category arrays.
- `data/fnp/blueprints/`: independent AANPCB and ANCC blueprint definitions.
- `data/fnp/schema/`: question schema.
- `data/fnp/source-archive/`: preserved source backups; do not delete as cleanup.
- `docs/clinical-review/`: detailed review and coverage artifacts.
- `docs/clinical-review-log.md`: editorial review log and limitations.
- `tests/`, `scripts/`, `.github/workflows/`: automated validation and deployment support.

Historical audit snapshots are retained with explicit labels; they are evidence of prior states, not current inventory. Review branches are retained as safety archives until their unique content is compared and all relevant artifacts are verified in the active branch. No question data, source archives, or review evidence should be removed merely to reduce repository size.

The repository default branch remains `main`. The FNP foundation is proposed to `main` through a draft pull request for review and CI; it must not be merged or published as a learner release while the independent clinical-review gate remains open.

## Outstanding release work

1. Obtain qualified independent clinical review of every item, recording reviewer identity/credentials, date, findings, and disposition in an auditable manner.
2. Resolve clinical corrections and source-currency concerns raised by reviewers.
3. Set `approved_for_release` only for individually approved items; keep all others excluded.
4. Re-run structural validation, overlap audit, automated tests, and browser tests after review corrections.
5. Review the draft pull request and merge only when the owner explicitly decides the branch should become the default development baseline. Learner release remains a separate approval decision.
