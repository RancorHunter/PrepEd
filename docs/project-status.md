# PrepEd — current project status

**Status date:** 2026-12-13  
**Active development branch:** `feat/fnp-question-bank-foundation`  
**Status baseline:** `38921b6be47bf40440b1cb4968e4f4638b3a01d8`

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

The latest verified CI run is workflow **#1170** on commit `38921b6be47bf40440b1cb4968e4f4638b3a01d8`. It passed `npm ci`, question-bank validation, all **69 Node tests**, overlap screening (0 pairs flagged), static build, Chromium installation, web-server startup, and real-browser smoke tests.

The browser suite covers question-bank loading, focused test presets, mock-exam launch, answer feedback/rationales, progress/bookmark persistence, release-mode filtering, runtime errors, and a narrow mobile viewport. This is automated Chromium coverage, not physical-device testing or cross-browser certification.

## Repository structure and branch policy

- `data/fnp/questions/`: the 13 production category arrays.
- `data/fnp/blueprints/`: independent AANPCB and ANCC blueprint definitions.
- `data/fnp/schema/`: question schema.
- `data/fnp/source-archive/`: preserved source backups; do not delete as cleanup.
- `docs/clinical-review/`: detailed review and coverage artifacts.
- `docs/clinical-review-log.md`: editorial review log and limitations.
- `tests/`, `scripts/`, `.github/workflows/`: automated validation and deployment support.

Historical audit snapshots are retained with explicit labels; they are evidence of prior states, not current inventory. The merged `feat/fnp-801-1000-review-package` branch corresponds to merged PR #1. The `review/fnp-801-1000-clinical-qc` branch contained a supplemental Q841–1000 review note, now copied into `docs/clinical-review/fnp-841-1000-additional-review.md` on this branch. Both source branches are being retained as archival safety refs; the connected GitHub integration exposes no branch-deletion action, so branch deletion was intentionally not simulated or attempted. No question data, source archives, or review evidence should be removed merely to reduce repository size.

The repository default branch remains `main`. Draft pull request [#2](https://github.com/RancorHunter/PrepEd/pull/2) proposes the FNP foundation as the development baseline. It is open and mergeable, but remains a draft; do not merge or publish it as a learner release while the independent clinical-review gate remains open.

## Outstanding release work

1. Obtain qualified independent clinical review of every item, recording reviewer identity/credentials, date, findings, and disposition in an auditable manner.
2. Resolve clinical corrections and source-currency concerns raised by reviewers.
3. Set `approved_for_release` only for individually approved items; keep all others excluded.
4. Re-run structural validation, overlap audit, automated tests, and browser tests after review corrections.
5. Review the draft pull request and merge only when the owner explicitly decides the branch should become the default development baseline. Learner release remains a separate approval decision.
