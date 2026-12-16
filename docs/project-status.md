# PrepEd — current project status

**Status date:** 2026-12-16  
**Active integration branch:** integration/unified-certifications  
**Latest verified commit:** 315530ed942486668ca6fa7a5e69ac6005fbd4ee

## Executive status

PrepEd is consolidated into one app-driven certification experience. The application exposes:
- AANPCB FNP-C
- ANCC FNP-BC
- Barkley Prep (AACN Cardiac Medicine Certification / CMC)

The FNP certifications share the 1,084-question FNP bank but use separate eligibility mappings, blueprints, and exam configurations. Barkley Prep is a separate CMC product with its own 1,025-question bank, question IDs, blueprint, mock-exam settings, and learner-data namespace.

The root application entry point opens the shared certification interface. The certification selector switches between all three products, and the CMC bank is loaded when Barkley Prep is selected.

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

Evidence-based verification refers to checking clinical claims, correct answers, rationales, distractor explanations, and references against authoritative evidence. It is distinct from release status.

- FNP: 0 questions are currently marked approved for release.
- CMC: the 1,025 source questions have evidence-based verification recorded; standard learner mode still requires explicit release approval.

The internal preview route uses ?preview=drafts. Standard learner mode remains restricted to explicitly release-approved content.

## Automated validation

CI run 1232 on commit 315530ed942486668ca6fa7a5e69ac6005fbd4ee completed successfully:
- npm run check passed.
- All 90 Node tests passed (0 failures).
- FNP question-bank validation and overlap audit passed.
- Static build copied both FNP and CMC data.
- Chromium end-to-end regression passed.

The browser regression covers FNP focused-study modes, both full-length FNP mock exams, a Barkley Prep focused-domain session, the full CMC mock exam, timers, feedback/rationales/references, scoring and pretest exclusion, certification switching, certification-specific progress/history, browser persistence, active-session recovery, mobile-width layout, and release-mode filtering.

## Repository structure

- data/fnp/: FNP question bank, metadata, schema, and separate AANPCB/ANCC blueprints.
- content/cmc/: Barkley Prep source batches, schema, and evidence-review/audit records.
- data/cmc/: CMC blueprint and exam configuration.
- js/: shared app, certification registry, exam engine, question engine, progress, storage, and CMC adapter.
- tests/: question-bank, exam, progress, UI, and browser regression tests.
- docs/barkley-prep-recovery.md: source recovery findings and integration evidence.
- docs/unified-certification-integration-plan.md: integration contract and acceptance results.

## Remaining work

- Continue monitoring source history for additional Barkley-specific assets if any new connected repository or artifact becomes available; no separate Barkley-named source was found in the current connected GitHub scope.
- Preserve the release gate: only questions explicitly marked release-approved may appear in standard learner sessions.
- Re-run the full suite after any future question-bank, blueprint, app, or learner-storage changes.
