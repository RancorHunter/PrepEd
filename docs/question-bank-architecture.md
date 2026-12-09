# PrepEd FNP question bank

A shared original-question bank serves both certifications. Each question maps independently to AANPCB FNP-C and ANCC FNP-BC. Subject allocation is a PrepEd authoring target, not an official exam blueprint.

## Certification configurations
- AANPCB: 150 total items, 135 scored, 15 pretest. Scored domain counts: Assess 43, Diagnose 36, Plan 36, Evaluate 20. Age-group counts form a second cross-cutting classification.
- ANCC (effective October 30, 2026): 175 total, 150 scored, 25 pretest. Scored counts: Assessment 26, Diagnosis 25, Planning 29, Implementation 50, Evaluation 20. Source: [current ANCC Test Content Outline](https://www.nursingworld.org/globalassets/study-aids/family-nurse-practitioner-tco_04062026.pdf), linked from the official FNP-BC certification page. Percentages total 99% because of rounding.

## Question lifecycle
draft -> pending_clinical_review -> clinically_reviewed -> approved_for_release. needs_revision returns an item to revision. The default selector includes only approved_for_release. A script passing is not a clinical endorsement.

## Content requirements
Each question includes a clinical vignette, four A-D options, one best answer, a rationale for the correct answer, explanations for all three distractors, clinical pearl, authoritative references, taxonomy, difficulty, age group, independent exam-domain mapping, and review status.

## Planned 1,000-item subject allocation
See data/fnp/metadata.json. Current authored content is a partial draft bank; empty files are intentional authoring placeholders. The validator reports per-bank shortfalls. Do not interpret draft items as clinically approved.

## Exam simulation
- `buildBlueprintPracticeSet` builds a scored set aligned to the selected certification's scored domain counts.
- `buildMockExam` adds randomly designated simulated pretest items to reproduce total exam length.
- Simulated pretest items are drawn from PrepEd's practice bank. They are not actual or known board-exam pretest questions and are excluded from the practice score.
- AANPCB age-group marginal targets are stored in the blueprint; a full cross-tab quota allocator is a later enhancement because the public outline does not publish domain-by-age cross-tab counts.

## UI and persistence boundary
Existing `index.html` is preserved. New ES modules are additive and not yet wired into the legacy single-file UI. LocalStorage persistence is local-browser only; no account sync.

## Validation
Run `npm run check`. The validator checks required fields, question IDs, duplicate IDs, mappings, references, review statuses, blueprint totals, and planned category allocation. Automated validation does not establish clinical accuracy, guideline currency, originality, or clinical review.
