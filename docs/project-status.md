# PrepEd — current project status

**Status date:** 2026-12-16  
**Active integration branch:** integration/unified-certifications

## Executive status

PrepEd is being consolidated into one app-driven certification experience. The application exposes:
- AANPCB FNP-C
- ANCC FNP-BC
- Barkley Prep (AACN Cardiac Medicine Certification / CMC)

The FNP certifications share the 1,084-question FNP bank but use separate eligibility mappings, blueprints, and exam configurations. Barkley Prep is a separate CMC product with its own 1,025-question bank, question IDs, blueprint, mock-exam settings, and learner-data namespace.

The root application entry point redirects to the shared certification interface. Certification selection switches the active bank, focused practice, mock exam, scoring, and progress view.

## Examination configurations

| Certification | Total items | Scored | Simulated pretest | Time limit |
|---|---:|---:|---:|---:|
| AANPCB FNP-C | 150 | 135 | 15 | 180 minutes |
| ANCC FNP-BC | 175 | 150 | 25 | 210 minutes |
| Barkley Prep / AACN CMC | 90 | 75 | 15 | 120 minutes |

Pretest items in PrepEd mock exams are randomly designated practice questions. They are not actual or known secured board-exam pretest items.

## Question inventory

### FNP bank

The FNP bank contains 1,084 original question records across 13 subject categories, with separate AANPCB FNP-C and ANCC FNP-BC mappings.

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

### Barkley Prep / CMC bank

- 1,025 source questions, CMC-0001 through CMC-1025.
- All 25 questions previously labeled supplemental are included in the core bank.
- Actual source-bank domain counts: 211 / 216 / 453 / 145.
- Official AACN mock-exam domain weights remain 21% / 21% / 44% / 14%; bank counts do not replace exam weights.
- The adapter supports both object-wrapped and root-array source batch formats.
- CMC-0663 was corrected after its source item was found to contain an inconsistent answer key, duplicate option wording, and incomplete distractor explanations.

## Learner-data separation

Attempts, bookmarks, active sessions, and completed-session history are stored under certification-specific browser-storage keys. Existing legacy FNP attempt records are migrated by their recorded exam ID. CMC learner state is isolated from both FNP certifications. Data remains local to the browser and does not sync across devices.

## Evidence and release status

Evidence-based verification refers to checking the clinical claims, correct answer, rationale, distractor explanations, and references against authoritative evidence. It is distinct from the release status.

- FNP: 0 questions are currently marked approved for release.
- CMC: the 1,025 source questions have evidence-based verification recorded; standard learner mode still requires explicit release approval.

The internal preview route uses ?preview=drafts. Standard learner mode remains restricted to explicitly release-approved content.

## Automated validation

The integration branch includes:
- JavaScript syntax checks for the shared app, registry, progress module, and CMC adapter.
- FNP question-bank validation and overlap audit.
- Node tests for blueprint quotas, certification separation, CMC batch normalization, exam formats, scoring, progress, bookmarks, and completed-session history.
- Static build checks that copy both FNP and CMC banks.
- Chromium end-to-end tests for FNP and Barkley Prep app flows.

Latest recorded Node validation and static build passed on the integration branch. The real-browser run is being repeated after correcting the CMC batch normalizer and E2E answer-index loader; do not treat the browser regression as passed until the current run completes successfully.

## Repository structure

- data/fnp/: FNP question bank, metadata, schema, and separate AANPCB/ANCC blueprints.
- content/cmc/: Barkley Prep source batches, schema, and clinical-review/audit records.
- data/cmc/: CMC blueprint and exam configuration.
- js/: shared app, certification registry, exam engine, question engine, progress, storage, and CMC adapter.
- tests/: question-bank, exam, progress, UI, and browser regression tests.
- docs/barkley-prep-recovery.md: source recovery findings and current integration status.
- docs/unified-certification-integration-plan.md: integration contract and acceptance criteria.

## Outstanding work

1. Complete and confirm the full Chromium regression for all three certification options.
2. Verify certification switching, focused sessions, mock-exam scoring, timers, progress, bookmarks, active-session recovery, and completed history across all three products.
3. Continue checking the Barkley Prep source history for any additional implementation assets not present in the recovered CMC foundation.
4. Keep all non-release-approved questions out of standard learner sessions.
