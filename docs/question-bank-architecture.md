# PrepEd question-bank architecture

## FNP source of truth and category shards

The canonical FNP question bank is data/fnp/questions.json, a flat JSON array containing 1,093 unique question records. The static learner application loads this file once and filters subject sessions using each question's taxonomy.subjectId.

The 13 files listed by data/fnp/metadata.json are generated category shards retained for category-level review, source-control diffs, and validation. They must match the master file exactly. After editing the master, run:

```bash
npm run sync:fnp-shards
npm run check
```

The synchronization script rebuilds category shards and their actual/authored counts from the master. The validator and test suite reject missing master data, duplicate IDs, count drift, taxonomy mismatches, or a shard that differs from its corresponding master subset. Do not edit a category shard as the sole source of a content change.

A shared FNP bank serves both AANPCB FNP-C and ANCC FNP-BC. Every question has independent mappings for the two certifications. Subject allocation targets in metadata are PrepEd authoring baselines, not official exam blueprint percentages.

### Current FNP inventory

| Category | Questions |
|---|---:|
| Cardiovascular | 129 |
| Respiratory and Infectious Disease | 85 |
| Endocrine, Metabolic, and Hematology | 97 |
| Gastrointestinal and Hepatobiliary | 102 |
| Women's Health, Pregnancy, and Pediatrics | 136 |
| Neurology and Psychiatry | 84 |
| Musculoskeletal and Rheumatology | 75 |
| Renal and Genitourinary | 84 |
| Dermatology and HEENT | 76 |
| Geriatrics, Prevention, Professional Practice, and Mixed Cases | 42 |
| Advanced Pharmacology and Medication Safety | 58 |
| Integrated Multisystem Cases | 59 |
| Population Health, Screening, and Prevention | 66 |
| **Total** | **1,093** |

All 1,093 records currently carry reviewStatus clinically_reviewed, reflecting completed editorial review. Current metadata reports zero draft, pending-review, or needs-revision records. This status is separate from independent clinician sign-off and release approval; the approved_for_release count is zero.

## Certification blueprints

- AANPCB FNP-C: 150 total items, 135 scored, 15 pretest. Scored domain counts: Assess 43, Diagnose 36, Plan 36, Evaluate 20. Published age-group counts total 135: newborn 3, infant 4, toddler 5, child 6, adolescent 12, young adult 30, middle adult 35, older adult 40. Prenatal content is included in adolescent, young-adult, and middle-adult classifications. Age groups are a second marginal classification; do not invent a domain-by-age cross-tabulation.
- ANCC FNP-BC: 175 total items, 150 scored, 25 pretest. Effective October 30, 2026. Scored domain counts: Assessment 26, Diagnosis 25, Planning 29, Implementation 50, Evaluation 20. Published percentages are rounded (17%, 17%, 19%, 33%, and 13%). Published percentages are rounded and may not total exactly 100%.

Blueprint definitions and source metadata are maintained in data/fnp/blueprints/.

## Other certification banks

PrepEd currently has four certification views:
- AANPCB FNP-C and ANCC FNP-BC share the FNP master bank but use separate mappings, eligibility, exam configuration, and progress namespaces.
- AACN CMC uses its own 1,030-question bank and four blueprint domains.
- Barkley Prep uses its own 553-question bank and 15 subject sections.

The former 36-card placeholder catalog is not a supported product catalog and is removed from the learner UI. The subject browser presents real clickable subject sections, opens a separate detail screen, and requires an explicit Start action before questions begin.

## Application, progress, and authentication

The application is a static HTML/CSS/JavaScript site. The learner interface retains nine shared study modes: Question of the Day, Quick 10, Timed Quiz, Missed Questions, Weakest Subject, Build Your Own, Level Up, Mock Exam, and Concept Quiz.

Anonymous progress remains available in browser storage. Passwordless email magic-link authentication and Supabase cloud-progress sync are implemented. The Supabase project and owner-scoped RLS schema are provisioned; production Site URL, redirect allow-list, SMTP, and a real email-delivery test remain pending.

## Reference currency and validation

The current FNP reference manifest contains 1,269 reference instances, 769 normalized URL groups, and 315 pre-2022 instances; its pending currency-review queue is zero. Publication age alone does not establish supersession.

Run npm run check for JavaScript syntax checks, FNP/CMC structural and reference validation, clinical-review inventory checks, automated tests, overlap screening, and the static build. The GitHub Actions workflow additionally runs Chromium browser regression. Automated checks do not establish clinical accuracy, originality, guideline currency, or independent clinical sign-off.
