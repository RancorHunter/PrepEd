# PrepEd — Unified Certification and Prep Application

PrepEd uses one shared application and one shared set of study modes. The **Certification** dropdown is the entry point for four separate study products:

| Dropdown option | Question bank | Configuration |
|---|---:|---|
| AANPCB FNP-C | 1,087 authored and available | AANPCB blueprint, mappings, and learner progress |
| ANCC FNP-BC | 1,087 shared FNP questions (1,087 available) | Separate ANCC blueprint, mappings, and learner progress |
| Barkley Prep | 550 questions | Its own subject organization, question bank, and learner progress |
| AACN CMC | 1,026 questions | AACN CMC blueprint, exam configuration, and learner progress |

Barkley Prep is its own prep option. It is not another name for AANPCB FNP-C, ANCC FNP-BC, or AACN CMC. AACN CMC is a separate cardiac-medicine product. The FNP options share their underlying bank but retain independent blueprint eligibility, exam weighting, and learner records. The inherited 36-card focused-test catalog from the reverse-engineered shell has been removed because it was placeholder content, not 36 supported certification exams. The long-term goal of expanding to 36 certifications is a future product roadmap, not a claim about current support.

## FNP master question bank

The canonical FNP bank is data/fnp/questions.json (1,087 unique records). The 13 subject JSON files are synchronized category shards retained for subject-level review and validation. Edit the master file, then run npm run sync:fnp-shards followed by npm run check; the validator rejects any master/shard mismatch.

The current FNP bank includes original item `FNP-GPP-1087`, which addresses responsible verification of AI-generated clinical documentation, a current ANCC Implementation objective and an AANPCB assessment/safety objective.

## Shared Study Modes

Every dropdown option uses the same nine Study Modes:

1. Question of the Day
2. Quick 10
3. Timed Quiz
4. Missed Questions
5. Weakest Subject
6. Build Your Own
7. Level Up
8. Mock Exam
9. Concept Quiz

The modes and interface are shared. The selected product supplies its own questions, answer keys, explanations, clinical pearls, references, subject organization, exam settings where applicable, and progress namespace. Bookmarks remain available as a separate review utility.

## Subject-first learner navigation

The former FNP Content Plan panel and its target/actual count rows are not part of the learner interface. The four certification options use one subject browser that adapts to the selected bank. Subject rows are accessible buttons; selecting one opens a separate detail screen with its available-question count and a **Start subject questions** action. Questions do not begin until that action is selected. Returning to the subject list preserves the subject's saved session and question position. The old 36-card focused-test placeholder catalog is also removed.

## Barkley Prep bank

- 550 numbered questions, BARKLEY-0001 through BARKLEY-0550.
- Stored in data/barkley/batches/ in 12 batches.
- Each record includes four options, the correct answer, a rationale, explanations for the three distractors, a clinical pearl, references, and a subject classification.
- The original 1-541.docx remains an unchanged source artifact in the user's Library; nine supplemental questions (542–550) were added to the structured bank.
- The standardized learner-facing Word copy uses a real Heading 2 for every question so Word's Navigation Pane lists all 541 original source questions and topics; the nine supplemental questions need to be incorporated in a refreshed learner-facing export.
- Questions currently retain draft status. This is not a claim of independent clinician approval.

## AACN CMC bank

AACN CMC remains separate in content/cmc/ with question IDs CMC-0001 through CMC-1026, its own AACN blueprint (effective November 19, 2026), exam settings, and progress namespace. The CMC branch and question bank are not Barkley Prep.

## Validation and development

- npm run check runs syntax checks, question validation, Node tests, overlap checks, and the static build.
- npm run test:browser runs browser-based certification and study-flow checks.
- PrepEd learner access is gated behind username/password authentication. Registration uses a server-side Supabase Edge Function to create confirmed Auth users with a deterministic internal alias at the reserved `.invalid` domain; learners never enter or receive email addresses. The function uses Supabase's server-provided service-role environment variable, never browser code. Sessions persist across reloads, logout returns the browser to the protected gate, and cloud progress sync is scoped to `auth.uid()` with row-level security. The `username-register` Edge Function must be deployed to the PrepEd Supabase project before real registration is enabled. Existing RLS policies were audited and already restrict SELECT/INSERT/UPDATE to the authenticated owner. Because no email address or phone number is collected, forgotten passwords require an administrator-assisted reset; there is no email-based recovery flow.

The current Barkley separation work is on feat/barkley-prep-foundation. It has not been merged into main.

## Quality assurance and maintenance

Run the complete local validation suite before merging or deploying:

- `npm run sync:fnp-shards` — rebuilds the 13 FNP category shards and metadata counts from the canonical master JSON.
- `npm run check` — validates FNP master/shard parity, CMC question banks, certification/domain mappings, reference inventories, the structured clinical-review inventory, duplicate/near-duplicate screens, unit tests, and the static build.
- `npm run test:browser` — runs the full Playwright learner-workflow regression suite across FNP, CMC, and Barkley Prep.
- `npm run test:preview-smoke` — checks the hosted integration preview, certification selectors, removal of the obsolete FNP Content Plan panel and target/actual ratios, clickable subjects across all four certifications, subject-detail screens, explicit Start actions, question loading, answer feedback, and mobile layout.
- `npm run build:clinical-review-inventory` — regenerates `data/clinical-review-inventory.json` after review-status changes.
- `npm run audit:cmc-overlap` — generates the CMC objective-overlap report.

The GitHub Actions validation workflow runs on relevant pushes and pull requests, supports manual dispatch, and includes a weekly scheduled run once the workflow is present on the repository's default branch. The hosted integration preview receives a lightweight smoke test on pushes and daily. Audit reports are retained as workflow artifacts.
