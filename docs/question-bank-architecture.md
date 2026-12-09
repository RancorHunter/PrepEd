# PrepEd FNP question bank architecture

A shared original-question bank serves both certifications. Every question maps independently to AANPCB FNP-C and ANCC FNP-BC. Subject allocation is a PrepEd authoring target, not an official exam blueprint.

## Certification configurations

- AANPCB: 150 total items, 135 scored, 15 simulated pretest. Scored domain counts: Assess 43, Diagnose 36, Plan 36, Evaluate 20. The published age-group counts form a second marginal classification.
- ANCC (effective October 30, 2026): 175 total, 150 scored, 25 simulated pretest. Current official scored counts: Assessment 26, Diagnosis 25, Planning 29, Implementation 50, Evaluation 20. Percentages total 99% because of rounding. The previous September 28, 2022 outline used 29, 26, 29, 43, 23.
- PrepEd simulated pretest items are randomly selected practice questions, not actual or known board-exam pretest items, and are excluded from mock-exam scoring.

## Question lifecycle

`draft` -> `pending_clinical_review` -> `clinically_reviewed` -> `approved_for_release`. `needs_revision` returns an item to revision. The default selector includes only `approved_for_release`. A script passing is not a clinical endorsement.

## Content requirements

Each question includes a clinical vignette, four A-D options, one best answer, a rationale for the correct answer, explanations for all three distractors, a clinical pearl, authoritative references, taxonomy, difficulty, age group, independent exam-domain mappings, and review status.

## Planned 1,000-item subject allocation

See `data/fnp/metadata.json` for all 13 categories and their targets. The current bank is a partial draft bank; the validator reports per-category shortfalls. Do not interpret draft items as clinically approved.

## Exam simulation

- `buildBlueprintPracticeSet` builds a scored set aligned to the selected certification's scored domain counts.
- For AANPCB, a dynamic max-flow allocation satisfies both published domain and age-group marginals without inventing a domain-by-age cross-tab. Generic `adult` tags are not assigned to a published age group.
- `buildMockExam` adds randomly designated simulated pretest items to reproduce total exam length.
- Simulated pretest items are not actual board pretest questions and are excluded from the practice score.

## UI and persistence boundary

The dedicated FNP experience is `fnp.html`, linked from the main `index.html` library. It is connected to the modular question, exam, progress, and storage engines. The broader 36-certification library remains a prototype outside the FNP-specific implementation. Progress and bookmarks are stored in the current browser's LocalStorage; no account sync or cloud database is configured.

## Validation

Run `npm run check`. The workflow performs JavaScript syntax checks, structural validation, automated tests, a cross-category question-overlap screening pass, and a Playwright Chromium smoke test covering real page loading, answer/rationale display, persistence, mock-exam launch, release filtering, and mobile viewport overflow. Automated validation does not establish clinical accuracy, guideline currency, originality, or clinical review.
