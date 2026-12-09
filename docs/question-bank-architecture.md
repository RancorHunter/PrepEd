# PrepEd FNP question bank

A shared original-question bank serves both certifications. Each question maps independently to AANPCB FNP-C and ANCC FNP-BC. Subject allocation is a PrepEd authoring target, not an official exam blueprint.

## Certification configurations
- AANPCB: 150 total items, 135 scored, 15 pretest. Scored domain counts: Assess 43, Diagnose 36, Plan 36, Evaluate 20. Age-group counts form a second cross-cutting classification.
- ANCC (effective October 30, 2026): 175 total, 150 scored, 25 pretest. Scored counts: Assessment 26, Diagnosis 25, Planning 29, Implementation 50, Evaluation 20. Percentages total 99 due to rounding.

## Question lifecycle
draft -> pending_clinical_review -> clinically_reviewed -> approved_for_release. needs_revision returns an item to revision. The default selector includes only approved_for_release. A script passing is not a clinical endorsement.

## Content requirements
Each question includes a clinical vignette, four A-D options, one best answer, a rationale for the correct answer, explanations for all three distractors, clinical pearl, authoritative references, taxonomy, difficulty, age group, independent exam-domain mapping, and review status.

## Planned 1,000-item subject allocation
See data/fnp/metadata.json. Empty category files are intentional authoring placeholders until content is created and reviewed.

## Implementation boundary
Existing index.html is preserved in the foundation commit. New ES modules are additive and not yet wired into the legacy single-file UI. LocalStorage persistence is local-browser only; no account sync.

## Validation
Run `node scripts/validate-question-bank.mjs` and `node --test tests/*.test.mjs`. Automated validation checks data structure and blueprint arithmetic, not clinical accuracy, originality, guideline currency, or clinical review.
