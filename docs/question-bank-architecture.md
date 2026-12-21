# PrepEd FNP question bank architecture

A shared original-question bank serves both certifications. The sole source of truth is `data/fnp/questions.json`; records are grouped by `taxonomy.subjectId` for category filtering, counts, and presets. Every question maps independently to AANPCB FNP-C and ANCC FNP-BC. Subject allocation is a PrepEd authoring target, not an official exam blueprint.

## Certification configurations

- AANPCB: 150 total items, 135 scored, 15 simulated pretest. Scored domain counts: Assess 43, Diagnose 36, Plan 36, Evaluate 20. The published age-group counts form a second marginal classification.
- ANCC (effective October 30, 2026): 175 total, 150 scored, 25 simulated pretest. Current official scored counts: Assessment 29, Diagnosis 26, Planning 29, Implementation 43, Evaluation 23. The 2026-effective outline retains the same domain counts as the prior September 28, 2022 outline.
- PrepEd simulated pretest items are randomly selected practice questions, not actual or known board-exam pretest items, and are excluded from mock-exam scoring.

## Question lifecycle

`draft` -> `pending_clinical_review` -> `clinically_reviewed` -> `approved_for_release`. `needs_revision` returns an item to revision. The default selector includes only `approved_for_release`. A script passing is not a clinical endorsement. Clinical-content review is not equivalent to independent licensed-clinician sign-off or release approval.

## Content requirements

Each question includes a clinical vignette, four A-D options, one best answer, a rationale for the correct answer, explanations for all three distractors, a clinical pearl, authoritative references, taxonomy, difficulty, age group, independent exam-domain mappings, and review status.

## Planned 1,000-item subject allocation

See `data/fnp/metadata.json` for all 13 categories and their actual counts and planning targets. The current bank contains 1,104 authored questions. All 1,026 are marked `clinically_reviewed` after documented editorial item-level clinical-content review; zero are `approved_for_release`. This review status is not an independent sign-off by a licensed clinician and does not authorize learner release.

## Exam simulation

- `buildBlueprintPracticeSet` builds a scored set aligned to the selected certification's scored domain counts.
- For AANPCB, a dynamic max-flow allocation satisfies both published domain and age-group marginals without inventing official domain-by-age percentages. As an additional internal coverage safeguard, every AANPCB and ANCC domain × life-span age-group pool is non-empty. Generic `adult` tags are not assigned to a published age group.
- `buildMockExam` adds randomly designated simulated pretest items to reproduce total exam length.
- Simulated pretest items are not actual board pretest questions and are excluded from the practice score.

## UI and persistence boundary

The dedicated FNP experience is `fnp.html`, linked from the main `index.html` library. It is connected to the modular question, exam, progress, and storage engines. The FNP dashboard includes nine core study modes and 36 focused test presets (13 subjects, 8 age groups, 9 certification-domain tests, and 6 major body systems). The broader 36-certification library remains a prototype outside the FNP-specific implementation. Progress and bookmarks are stored in the current browser's LocalStorage; no account sync or cloud database is configured.

## Validation

Run `npm run check`. The workflow performs JavaScript syntax checks, structural validation, automated tests, a cross-category question-overlap screening pass, and a Playwright Chromium smoke test covering real page loading, answer/rationale display, persistence, mock-exam launch, release filtering, all 36 focused test options, and mobile viewport overflow. Automated validation does not establish clinical accuracy, guideline currency, originality, or independent clinical sign-off. All authored questions have been marked clinically_reviewed, but release approval remains zero.


## Master bank storage

The FNP app loads one array from `data/fnp/questions.json`. Category filtering and counts use `taxonomy.subjectId`; no category-specific question JSON is loaded at runtime. Blueprints remain separate configuration files because they describe certification-specific exam structures rather than question content.
