# PrepEd — Unified Certification and Exam Preparation Application

PrepEd is a static HTML/CSS/JavaScript study application with a shared learner experience and certification-specific question banks, blueprints, subject organization, and progress.

## Active study products

| Certification / product | Question bank | Configuration |
|---|---:|---|
| AANPCB FNP-C | 1,093 | AANPCB blueprint, eligibility mapping, and learner progress |
| ANCC FNP-BC | 1,093 shared FNP questions | Separate ANCC blueprint, eligibility mapping, and learner progress |
| AACN CMC | 1,030 | AACN CMC blueprint, exam configuration, and learner progress |
| Barkley Prep | 553 | Separate Barkley question bank, subjects, and learner progress |

The FNP-C and FNP-BC products share `data/fnp/questions.json` but retain independent exam mappings and progress namespaces. CMC and Barkley are separate banks.

## CCRN Adult development-only bank

The 600-question AACN CCRN Adult bank is still in development and is not an active production product. The default static build used by Render intentionally omits `data/ccrn/questions.json`; the public blueprint metadata may be included, but the draft question asset is not published.

For local QA only, run `npm run build:preview` to opt in to the CCRN question asset. The CCRN `preview=drafts` app route is also host-gated to localhost, 127.0.0.1, and the designated integration-preview host. FNP, CMC, and Barkley preview behavior is unchanged.

This build exclusion protects the deployed static site; it does not make the source file private in the Git repository. Repository visibility and branch permissions continue to govern source access.

**CMC exam-status note:** AACN reported that CMC exam administration remains suspended as of its December 10, 2026 certification-administration FAQ. PrepEd's CMC study bank remains available as a study resource; learners should check [AACN's current exam-administration FAQ](https://www.aacn.org/newsroom/certification-exam-administration-faq-2026) for scheduling status.

## Shared study modes

The four products currently use these nine study modes:

1. Question of the Day
2. Quick 10
3. Timed Quiz
4. Missed Questions
5. Weakest Subject
6. Build Your Own
7. Level Up
8. Mock Exam
9. Concept Quiz

Bookmarks and subject-level progress are additional learner utilities. Subject counters show completed distinct questions over eligible questions, for example `20/23`. Incorrectly answered questions count as completed; repeating the same question does not increase the completed count.

The historical product target is a catalog of **36 distinct nursing certification/exam products**, not 36 study modes. The current application has four product views: AANPCB FNP-C, ANCC FNP-BC, AACN CMC, and Barkley Prep. Of the historical 36 candidate exams, FNP-C and FNP-BC are active; 34 candidates remain unimplemented. CMC is an additional active exam product outside that historical list, and Barkley is a separate preparation bank. The inherited 36-card catalog was removed because it did not contain validated banks and blueprints; its displayed question counts were placeholders, not actual inventories. Add future exams only when each has an official blueprint, original question bank, eligibility mapping, exam settings, separate progress namespace, and regression tests. The nine study modes are shared across current products. See [the 36-exam product roadmap](36-exam-product-roadmap.md) for the candidate list and acceptance criteria.

## Question-bank architecture

### FNP-C / FNP-BC

- Canonical master: `data/fnp/questions.json` (1,093 unique records).
- Thirteen category JSON files under `data/fnp/questions/` are generated shards.
- Every question has separate AANPCB and ANCC mapping.
- Edit the master file, then run `npm run sync:fnp-shards` and `npm run check`.

### AACN CMC

- 1,030 primary questions in `content/cmc/batches/`.
- Separate AACN blueprint, question adapter, exam settings, and progress namespace.
- Blueprint effective date and official exam weights are maintained in `data/cmc/blueprint.json`.

### Barkley Prep

- 553 questions in `data/barkley/batches/`.
- Separate subject organization, exam behavior, and progress namespace.
- Content audit register: `data/barkley/clinical-review/audit-register.json`.

Question records use four answer choices, a correct answer, a rationale, explanations for incorrect choices, a clinical pearl, references, and subject classification. Editorial review status is not a substitute for independent clinical sign-off.

## Authentication and learner data

- Username/password authentication is provided through the Supabase `username-register` Edge Function.
- The username-only flow does not collect learner email addresses; internal aliases use the reserved `users.preped.invalid` domain.
- The browser client uses the Supabase publishable key. The service-role credential is restricted to the server-side Edge Function.
- Signed-in progress sync is stored in `public.user_progress` and protected by owner-scoped row-level security policies.
- Local browser progress remains available.
- Because no email address is collected, password recovery is administrator-assisted rather than email-based.

## Production

- Repository: [RancorHunter/PrepEd](https://github.com/RancorHunter/PrepEd)
- Production branch: `Unified-PrepEd-release`
- Production URL: https://preped.onrender.com/fnp.html
- Render deploys the production branch after required checks pass.
- Current deployment baseline and verified repository protections: [Production readiness status](docs/production-readiness-current.md).

## Validation and maintenance

Run the complete validation suite before proposing changes for release:

- `npm run sync:fnp-shards` — regenerate the FNP category shards and metadata.
- `npm run check` — syntax, question-bank, reference, blueprint, review-inventory, overlap, unit-test, and static-build checks.
- `npm run test:browser` — Chromium learner-workflow regression.
- `npm run test:preview-smoke` — cross-certification preview smoke tests.
- `npm run test:accessibility` — accessibility regression.
- `npm run test:auth-live` — live username-registration smoke harness; use only its safe test flow.
- `npm run audit:cmc-overlap` — CMC objective-overlap audit.
- `npm run audit:clinical-review` — structured clinical-review inventory.

The production branch is protected by an active repository ruleset requiring the GitHub Actions `validate` check and up-to-date pull-request code. Do not weaken or modify that ruleset as part of routine development.
