# PrepEd

PrepEd is a nursing exam-preparation app prototype. The existing `index.html` interface is preserved.

## FNP bank foundation
- Current authoring milestone: 696/1,000 questions (69.6%); all authored items remain `draft` pending clinical review.
- Automated structural validation, Node tests, overlap screening, and a Playwright Chromium browser smoke test run in GitHub Actions. Passing software checks does not establish clinical accuracy or release readiness.
- Shared original-question architecture with independent AANPCB FNP-C and ANCC FNP-BC mappings.
- AANPCB scored practice sets now dynamically satisfy both the published domain and age-group marginals without inventing a fixed domain-by-age cross-tab. Questions tagged only as generic `adult` are not used for scored age slots until explicitly classified.
- Versioned JSON Schema, certification-specific blueprints, 13 planned subject files, review workflow, modular engines, and validation.
- Target: 1,000 questions. The category counts are PrepEd planning targets, not official board exam weights.
- ANCC's current official outline effective October 30, 2026 is Assessment 29, Diagnosis 26, Planning 29, Implementation 43, Evaluation 23 (150 scored items).

See [question-bank architecture](docs/question-bank-architecture.md).

## FNP study experience
A dedicated FNP study experience is available at `fnp.html`, linked from the main library.
- The FNP page supports Question of the Day, Quick 10, Timed Quiz, Missed Questions, Weakest Subject, Build Your Own, Level Up, Concept Quiz, bookmarks, and blueprint-based mock exams.
- Options are shuffled for presentation while answer and distractor mappings remain attached to their source option IDs.
- Progress and bookmarks are stored in the current browser only; there is no account sync or cloud database.
- Drafts are excluded by default. Use the explicit development preview query only for internal testing.

## Run locally
- Install Node.js 18 or newer.
- From the repository root, run `npm run dev`.
- Open `http://localhost:4173/fnp.html?preview=drafts` to test the current draft bank.
- Open `http://localhost:4173/fnp.html` to see release mode, which currently has no questions because none have been approved.
- Run `npm run check` to run JavaScript syntax checks, structural validation, and automated tests.

No item is considered clinically reviewed merely because it passes automated checks.
