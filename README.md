# PrepEd

PrepEd is a nursing exam-preparation app prototype. The existing `index.html` interface is preserved.

## FNP bank foundation
- Current authoring milestone: 1,026 original questions (102.6% of the initial 1,000-item target). All 1,026 have completed structured clinical-content review and are marked `clinically_reviewed`; none are `approved_for_release`.
- Automated structural validation, Node tests, strict overlap screening, and Playwright Chromium browser tests run in GitHub Actions. Latest verified run #1131 passed all 69 Node tests, the strict overlap audit, the static-site build, and the Playwright Chromium real-browser smoke test, including all 36 focused presets and both certification mock exams. Passing software checks does not establish clinical accuracy or release readiness.
- Shared original-question architecture with independent AANPCB FNP-C and ANCC FNP-BC mappings.
- AANPCB and ANCC question mappings are independent. All certification practice-domain × life-span age-group pools are non-empty; mock-exam scoring continues to follow each certification's published blueprint marginals rather than inventing unsupported cross-tab percentages.
- Versioned JSON Schema, certification-specific blueprints, 13 planned subject files, review workflow, modular engines, and validation.
- The initial 1,000-item milestone has been exceeded by 26 items to address blueprint and coverage needs. Category counts are PrepEd planning targets, not official board exam weights.
- ANCC's current official outline effective October 30, 2026 is Assessment 29, Diagnosis 26, Planning 29, Implementation 43, Evaluation 23 (150 scored items).

See [question-bank architecture](docs/question-bank-architecture.md).

## FNP study experience
A dedicated FNP study experience is available at `fnp.html`, linked from the main library.
- The FNP page supports nine core study modes plus 36 focused test options: 13 subject tests, 8 life-span age-group tests, 9 AANPCB/ANCC domain tests, and 6 major body-system tests. Each focused option draws up to 10 eligible questions.
- Additional core modes include Question of the Day, Quick 10, Timed Quiz, Missed Questions, Weakest Subject, Build Your Own, Level Up, Concept Quiz, bookmarks, and blueprint-based mock exams.
- Options are shuffled for presentation while answer and distractor mappings remain attached to their source option IDs.
- Progress and bookmarks are stored in the current browser only; there is no account sync or cloud database.
- Drafts are excluded by default. Use the explicit development preview query only for internal testing.

## Browser preview deployment
- A Render static-site blueprint is included in `render.yaml`. It runs `npm run check` and `npm run build:static`, then publishes only the app HTML, JavaScript, and FNP question-bank data (not the repository, test suite, or review documents).
- To publish, create a Render Blueprint from this GitHub repository and select branch `feat/fnp-question-bank-foundation`. The resulting static site can be opened at `/fnp.html?preview=drafts` for internal testing.
- The GitHub Pages workflow is also included at `.github/workflows/deploy-pages.yml` (manual trigger only); it requires GitHub Pages to be enabled for this repository with GitHub Actions as the publishing source before it can deploy. The current connected GitHub operations cannot change that repository Pages setting.
- Do not distribute the development preview as a learner release. It intentionally exposes content marked `clinically_reviewed` but not independently approved for release.

## Run locally
- Install Node.js 18 or newer.
- From the repository root, run `npm run dev`.
- Open `http://localhost:4173/fnp.html?preview=drafts` to test the clinically reviewed but not release-approved bank.
- Open `http://localhost:4173/fnp.html` to see release mode, which currently has no questions because none have been approved.
- Run `npm run check` to run JavaScript syntax checks, structural validation, and automated tests.

Clinical-content review is an editorial review, not independent sign-off by a licensed clinician. Passing automated checks does not establish clinical accuracy or release readiness; all questions remain excluded from standard learner sessions until independently approved for release.
