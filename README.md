# PrepEd

PrepEd is a nursing exam-preparation application. The existing main-library experience is preserved, with a dedicated Family Nurse Practitioner (FNP) study experience.

## Current FNP project status

- **Question bank:** 1,104 original question records in one authoritative master JSON across 13 subject categories.
- **Certification coverage:** separate AANPCB FNP-C and ANCC FNP-BC domain mappings and blueprint-driven mock-exam construction.
- **Content status:** 1,104 items have undergone model-assisted editorial review; **0 are independently clinician-approved for release**. Do not interpret the editorial status as external clinical sign-off.
- **Automated quality:** the expanded testing report dated 2026-12-16 records 73 passing Node tests and successful Chromium browser tests against commit `d5aa6aa1a04e2b143fa1283299e1c25fe12349e6`. This is a dated test result, not a claim that later commits have been re-tested; validate the current branch before release.
- **Category allocation:** all 13 PrepEd planning targets are met or exceeded. Category targets are internal authoring goals, not official board-exam weights.

See [current project status](docs/project-status.md), [question-bank architecture](docs/question-bank-architecture.md), and the [clinical review log](docs/clinical-review-log.md).

## FNP study experience

A dedicated FNP study experience is available at `fnp.html`, linked from the main library.

- Nine core study modes plus 36 focused test options: 13 subject tests, 8 life-span age-group tests, 9 AANPCB/ANCC domain tests, and 6 major body-system tests.
- Core modes include Question of the Day, Quick 10, Timed Quiz, Missed Questions, Weakest Subject, Build Your Own, Level Up, Concept Quiz, bookmarks, and blueprint-based mock exams.
- Answer options are shuffled while answer and distractor mappings remain attached to their source option IDs.
- Progress and bookmarks are stored in the current browser only; there is no account sync or cloud database.
- Draft and editorial-review content is excluded from standard release sessions. The development preview query is for internal testing only.

## Browser preview deployment

- A Render static-site blueprint is included in `render.yaml`. It runs `npm run check` (including a static-build content check), then publishes only app HTML, CSS, JavaScript, certification blueprints, metadata, and active FNP question-bank data. Internal source archives and audit snapshots remain in GitHub but are excluded from the public build.
- To publish a preview, create a Render Blueprint from this repository and select branch `feat/fnp-question-bank-foundation`.
- A GitHub Pages workflow is included at `.github/workflows/deploy-pages.yml` (manual trigger only). GitHub Pages must be enabled with GitHub Actions as the publishing source before it can deploy.
- Do not distribute the development preview as a learner release. No question is currently approved for release.

## Run locally

- Install Node.js 20 or newer.
- From the repository root, run `npm ci` to install the locked development dependencies.
- Run `npm run dev` and open `http://localhost:4173/fnp.html?preview=drafts` for internal development testing.
- Open `http://localhost:4173/fnp.html` to see standard release mode; it currently has no eligible questions because none have been approved.
- Run `npm run check` for syntax checks, question-bank validation, automated tests, overlap screening, and static build.
- Run `node node_modules/playwright/cli.js install chromium` once to install the local browser binary, then `npm run test:browser` to run the real-browser smoke test against a locally running PrepEd server.

## Review and release policy

Clinical-content review recorded in this repository is editorial/model-assisted review, not independent sign-off by a licensed clinician. Passing automated checks does not establish clinical accuracy or release readiness. All items remain excluded from standard learner sessions until qualified independent clinical review and explicit release approval are recorded.
