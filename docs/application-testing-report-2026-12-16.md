# PrepEd Application Testing Report

**Execution date:** 2026-12-16  
**Repository:** `RancorHunter/PrepEd`  
**Branch:** `feat/fnp-question-bank-foundation`  
**Tested code commit:** `890f050fa7cfa32025f4e74eecdc118a66a89bf2`  
**Successful GitHub Actions run:** [49837319513](https://github.com/RancorHunter/PrepEd/actions/runs/49837319513) (push)  
**Matching pull-request run:** [49837340639](https://github.com/RancorHunter/PrepEd/actions/runs/49837340639)

## Executive result

**PASS — automated application and browser testing completed successfully.**

The application was served at `http://127.0.0.1:4173` inside an ephemeral GitHub Actions runner. Playwright launched Chromium and interacted with the running `fnp.html?preview=drafts` application. No public site was deployed and no public application URL was used.

The successful run completed all validation and browser-test steps:

- Question-bank validation: **1,084 questions** loaded and structurally validated.
- Node test suite: **69 passed, 0 failed**.
- Static checks, overlap audit, and static build: completed successfully as part of `npm run check`.
- Playwright browser workflow: completed successfully.
- Browser runtime errors: **0**.

## Test environment

- Node.js: 22.x (runner log reports 22.23.5).
- Playwright: 1.66.0, the repository's locked dependency.
- Browser: Playwright Chromium 160.0.8195.19.
- App server: repository `npm run dev`, bound to loopback at port 4173.
- Test page: `/fnp.html?preview=drafts`.
- The app was not deployed to GitHub Pages or another public host.

## Application behavior exercised

### Study modes and test catalog

The Playwright workflow exercised the following:

- All **36** configured preset tests: each was opened, checked for a non-empty question set, and checked for a visible test title.
- Question of the Day.
- Quick 10.
- Timed Quiz.
- Missed Questions, including removal from the missed list after a correct retry.
- Bookmarks.
- Weakest Subject.
- Level Up.
- Build Your Own, with a selected subject and five-question count.
- Concept Quiz, using a hypertension search term.

The existing end-to-end flow answered questions through the interface, submitted responses, advanced through sessions, and reached session results.

### Scoring

- Quick 10 was deliberately completed with one incorrect answer: **9 correct, 1 incorrect, 90%**.
- Each full mock exam was completed with one deliberately incorrect scored response and all other items answered correctly.
- ANCC: **149/150 scored correct = 99.3%**.
- AANPCB: **134/135 scored correct = 99.3%**.
- The result denominator excluded simulated-pretest items, as required by the mock-exam scoring logic.
- Each mock's persisted attempt count increased by the scored-item count only. Simulated-pretest responses were excluded from learner progress.

### Full mock examinations

| Certification | Total items | Scored items | Simulated pretest | Time limit | Result |
|---|---:|---:|---:|---:|---|
| ANCC FNP-BC | 175 | 150 | 25 | 210 minutes | PASS |
| AANPCB FNP-C | 150 | 135 | 15 | 180 minutes | PASS |

For both examinations, the browser test verified the full exam length, initial time limit, certification selector lock while an exam was active, completion, scored result, and progress persistence. The ANCC timer was also checked to confirm that it counts down while the exam is active.

**Important terminology:** PrepEd randomly designates practice-bank questions as simulated-pretest items. These are not actual or known secured board-exam pretest questions.

### Persistence

The browser workflow verified that:

- Each submitted answer is saved.
- Attempt totals and accuracy are restored after a page reload.
- Bookmarks survive a page reload.
- Missed-question state updates after a later correct attempt.
- Progress totals, accuracy, missed count, and progress details remain unchanged after closing the app page and reopening it in the same browser context.

This verifies browser local-storage persistence in the tested browser profile. It does not establish cross-device or cloud-account synchronization.

### Feedback and interface

The workflow checked that submitted answers display:

- Correct-answer feedback.
- Explanations for all three distractors.
- A clinical pearl.
- References.

It also checked that the mobile layout at a 390-pixel viewport does not overflow horizontally, and that standard release mode does not expose draft questions.

## Failures observed and corrections made

Two early Playwright executions failed at the same persistence assertion. The test expected the reopened app to show exactly 10 attempts, even though the same test had subsequently completed additional study modes before closing the page. The application correctly showed the accumulated total (58 at the point of failure); the assertion was wrong.

**Correction:** The test now captures the complete progress state immediately before closing the page and compares that snapshot with the reopened app. It verifies that the actual accumulated attempt count, accuracy, missed count, and progress details survive reopening rather than assuming a fixed count.

The full-mock persistence assertion was also hardened to compare the total stored-attempt count before and after each exam. This distinguishes the selected certification's displayed attempt count from the combined local history for both certifications and verifies that pretest items are not persisted as scored attempts.

After these changes, the successful run passed every workflow step, including both full mock examinations. No application-code defect was exposed by the final run.

## Final execution record

Successful push run `49837319513` completed with:

| Workflow step | Result |
|---|---|
| Install locked dependencies | PASS |
| `npm run check` | PASS |
| Question-bank structure validation | PASS — 1,084 questions |
| Node automated tests | PASS — 69 passed, 0 failed |
| Install Chromium | PASS |
| Start local PrepEd server | PASS |
| Playwright browser tests | PASS |
| Overall GitHub Actions job | **SUCCESS** |

The matching pull-request run `49837340639` also completed successfully.

## Release-readiness limitation

The tested question bank currently contains **1,084 authored questions**, but the repository metadata reports **0 questions approved for release**. The browser tests therefore used the internal `?preview=drafts` mode. The release-mode check correctly confirmed that draft questions are excluded and the release-mode bank currently displays zero eligible questions.

The successful application test run demonstrates that the preview application, study flows, scoring, mock-exam mechanics, and browser persistence work under the tested conditions. It does **not** mean the question bank is approved for learner release, and automated software tests do not independently establish clinical accuracy.

## Scope limitation

These browser tests ran against a loopback server on an ephemeral GitHub Actions runner, not on the user's physical computer. This kept the application local to the test runner and avoided public deployment. A separate run on the user's own computer and browser has not been performed.
