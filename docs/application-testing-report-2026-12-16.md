# Verification addendum — 2026-12-22

## Latest passing integration-code verification

On integration head `58a852d581c07116a90dc21300cd54af261164c8` (push and pull-request workflows):

- `npm run check`: passed, including **116 Node tests, 0 failures**, FNP/CMC bank validation, reference-inventory reconciliation, review-inventory checks, overlap artifacts, and static build.
- `npm run test:browser`: passed in Chromium/Playwright against the built static application.
- Hosted preview smoke tests: passed for certification selectors, question-bank counts, question loading, and mobile layout.
- The browser suite covers the 13 FNP category buttons, four CMC domain buttons, 15 Barkley subject buttons, section-specific question loading, and restoration of FNP section position after a browser-process restart.
- The current project inventory is documented in `docs/project-status.md`. FNP: 1,084 questions; 1,065 clinically reviewed, 18 pending clinical review, 1 draft. CMC: 1,026 evidence-based-verified questions.
- The latest reference reconciliation records FNP 1,240 reference instances / 750 normalized URL groups / 312 pre-2022 instances / 147 pending source groups and CMC 1,126 reference instances / 349 normalized URL groups / 290 pre-2022 instances / 67 pending source groups.

## Changes after that passing code commit

Subsequent commits corrected the CMC audit note's pending-reference count and refreshed the project-status and README documentation. These commits do not change application code or question-bank content. GitHub Actions are rerunning on the new documentation head; the latest head must pass those workflows before the PR is considered fully verified.

The connected GitHub installation still cannot read `RancorHunter/CMC-Question-Transfer` (HTTP 404), and the connected Supabase account has no available projects. These remain external prerequisites for CMC source-to-source reconciliation and cross-device accounts, respectively. No production deployment has occurred.

---

# PrepEd Application Testing Report — Expanded Verification

**Original expanded execution:** 2026-12-16  
**Latest integration verification:** 2026-12-22  
**Repository:** `RancorHunter/PrepEd`  
**Branch:** `chore/fnp-content-plan-integration`  
**Latest fully passing integration commit:** `180fc2cf43deb4d2168c8517a8bca4e7fb19eb68`  
**Successful push run:** [49844633631](https://github.com/RancorHunter/PrepEd/actions/runs/49844633631)  
**Successful pull-request run:** [49844643383](https://github.com/RancorHunter/PrepEd/actions/runs/49844643383)

## Executive result

**PASS on integration commit `180fc2c` — 116 Node tests and Chromium browser regression completed successfully against the built static PrepEd application.** Subsequent source-manifest and question-wording corrections are being revalidated on the newer branch head; see the current workflow runs before treating those later edits as verified.

The workflow now runs `npm run check`, which validates the question bank, executes the Node test suite, audits question overlap, and builds the static application in `dist/`. It then serves that built artifact (not the source development directory) on loopback at port 4173 and launches Playwright Chromium against `/fnp.html?preview=drafts`.

No public site was deployed. The application was tested as a locally served static build inside an isolated GitHub Actions runner.

## Final execution results

| Check | Result |
|---|---|
| Question-bank structural validation | PASS — 1,084 questions |
| Node automated tests | PASS — 116 passed, 0 failed (integration head `180fc2c`) |
| Syntax checks | PASS |
| Question overlap audit | PASS |
| Static production build | PASS |
| Chromium installation | PASS |
| Serve built static artifact | PASS |
| Playwright end-to-end suite | PASS |
| Overall push workflow | SUCCESS |
| Matching pull-request workflow | SUCCESS |

The question-bank validator explicitly reports that structural validation does not assess clinical accuracy or clinical review.

## Requested test coverage

### 1. Existing automated and browser tests

Executed through the repository's GitHub Actions workflow. The final successful run completed all workflow steps, including `npm run check` and `npm run test:browser`.

### 2. Exact scoring, including unanswered questions

Added direct scoring tests for:

- One correct, one incorrect, and one unanswered response: 1/3 correct, 2/3 incorrect, **33.3%**.
- An entirely unanswered two-question session: 0 correct, 2 incorrect/unanswered, **0%**.
- Unanswered outcomes have a null selected option and are counted as incorrect.

The browser tests also verify exact Quick 10 results and full mock-exam results.

### 3. Full-length mock exams

Playwright completed both examinations by interacting with the app:

| Certification | Total | Scored | Simulated pretest | Time allowed | Verified score |
|---|---:|---:|---:|---:|---:|
| ANCC FNP-BC | 175 | 150 | 25 | 210 minutes | 149/150 = 99.3% |
| AANPCB FNP-C | 150 | 135 | 15 | 180 minutes | 134/135 = 99.3% |

One scored answer was deliberately incorrect in each exam. Simulated-pretest items were excluded from the scored denominator and progress attempts. Timer countdown and certification-selector locking were verified.

The simulated-pretest items are randomly designated PrepEd practice questions, not actual or known secured board-exam pretest questions.

### 4. Domain and age-group distributions

Added blueprint integration tests that construct full mocks from the actual authored question bank in development-preview status and count the resulting scored items.

**AANPCB — exact published scored-item quotas:**

- Assess: 43
- Diagnose: 36
- Plan: 36
- Evaluate: 20
- Age-group marginals: Newborn 3; Infant 4; Toddler 5; Child 6; Adolescent 12; Young Adult 30; Middle Adult 35; Older Adult 40.

The test asserts that all 135 scored questions satisfy both the domain and age-group marginals simultaneously, with exactly one AANPCB blueprint age tag per selected scored item.

**ANCC — exact published scored-item quotas:**

- Assessment: 29
- Diagnosis: 26
- Planning: 29
- Implementation: 43
- Evaluation: 23

The ANCC outline identifies age groups as secondary classifications but does not publish fixed scored-item quotas for those groups. The test therefore verifies that selected questions use recognized age taxonomy labels and that applicable ANCC-listed age classifications occur; it does not invent numeric age quotas that the ANCC blueprint does not publish.

### 5. Interrupted-session recovery

Implemented active-session persistence. PrepEd now saves the active exam, question sequence, current position, selected/submitted response state, option order, certification, mock scoring labels, and timer state to browser local storage.

Playwright interrupts a partially completed Quick 10 by reloading the page and verifies that the same mode and question position are restored. The selected answer is saved as the user interacts with the question.

A release-mode guard was added so a saved development-preview session cannot be restored when the app is opened in release mode; draft questions remain excluded.

### 6. Completed progress across browser restarts

Playwright now closes and relaunches a separate Chromium process using the same persistent browser profile. It verifies that saved progress and an active Quick 10 session survive the browser-process restart.

The suite also checks answer history, accuracy, missed-question status, bookmarks, and progress details after reload/reopen.

This verifies browser-profile local-storage persistence. It does not imply cross-device or cloud-account synchronization.

### 7. Every study mode

The end-to-end suite completes sessions through:

- Question of the Day
- Quick 10
- Timed Quiz
- Missed Questions
- Bookmarks
- Weakest Subject
- Level Up
- Mock Exam (both certifications)
- Concept Quiz
- Build Your Own

The obsolete inherited 36-card preset catalog has since been removed. Current browser coverage instead verifies all 13 FNP category buttons, all four CMC domain buttons, all 15 Barkley subject buttons, section-specific question loading, and saved FNP section-position restoration. The 36-card catalog was reverse-engineered placeholder UI, not 36 supported certifications.

Feedback is checked for correct-answer rationale, all three distractor explanations, clinical pearl, and references. Mobile layout is checked at a 390-pixel viewport for horizontal overflow.

### 8. Actual deployed URL

**Not completed against the user's own installed/local app URL.**

The final CI run was deliberately improved to test the static build in `dist/`, rather than the source development directory. However, the browser ran inside the GitHub Actions runner at its own loopback address (`127.0.0.1:4173`). It cannot reach the user's computer at `localhost:4173`, because localhost is machine-specific.

No public URL was created or used. To complete this final environment-specific check while keeping PrepEd private, the Playwright command must run on the same computer/profile where the user's actual app is running, or be given a private network endpoint that the test runner can reach. The existing browser test supports this through the `PREPED_URL` environment variable.

### 9. Corrections and reruns

Failures were observed during intermediate runs and corrected before the final successful run:

1. **Incorrect fixed persistence assertion:** The test expected exactly 10 attempts even after other modes had added attempts. Replaced it with before/after state snapshots.
2. **Active-session lifecycle bug:** A completed session could be re-saved during page unload. Persistence now occurs only while the question area is active and results are not displayed.
3. **Draft session release leakage:** A saved preview session could override the release-mode notice on reopening. Recovery now validates review status and certification eligibility before restoring a session; otherwise it clears the invalid saved session.
4. **Age taxonomy test assumption:** ANCC does not publish fixed age quotas, and the shared taxonomy contains labels used by the AANPCB classification as well. The test was corrected to validate shared taxonomy labels against the published classification sets while asserting only ANCC's actual domain quotas.

The latest successful integration run on commit `180fc2cf43deb4d2168c8517a8bca4e7fb19eb68` passed all 116 Node tests and the full Playwright suite. The hosted preview smoke checks also passed for AANPCB FNP-C, ANCC FNP-BC, AACN CMC, and Barkley Prep. Subsequent reference-manifest and question-wording corrections were committed after that run and require a fresh successful run.

## Remaining release-readiness limitation

The metadata reports 1,084 authored questions and **0 questions approved for release**. Browser tests therefore use `?preview=drafts`. Release mode correctly excludes draft questions. Successful software testing does not constitute independent clinical validation or release approval.

## Scope statement

This report confirms successful automated and browser testing of the built static PrepEd artifact in an isolated CI runner. It does not claim that the user's own computer, local installation, or private deployed endpoint has been tested. That final endpoint-specific check remains open until the test is run on that same machine or a private reachable endpoint is supplied.


### CMC reference-audit extension — 2026-12-22

The CMC source queue was further reduced by replacing the superseded 2020 BSH TLS guideline with the 2025 BSH update, removing an out-of-scope superseded ACOG citation from the acute pregnancy-DKA item, replacing the 2016 ASE diastolic-function guideline with the 2025 ASE update, and checking the mapped ASH anticoagulation, AHA ventricular-arrhythmia, and ACC/AHA/HRS bradycardia guidance against official society pages. Current CMC reference inventory: 1,126 instances / 349 normalized URL groups / 290 pre-2022 instances / 67 pending source groups / 98 pending reference instances.


The 2025 ASE diastolic-function update replaced the legacy 2016 source for CMC-0496, CMC-0696, and CMC-0876. Updated CMC inventory: 1,126 references / 349 normalized URLs / 290 pre-2022 references / 78 pending source groups / 116 pending references.


Additional CMC currency checks completed on 2026-12-22 against official ASH, AES, AASLD, ASAM, ASE, and FDA guideline pages. Current CMC pending queue: 67 normalized source groups / 98 reference instances.


### FNP reference-audit extension — 2026-12-22

Updated FNP-WHP-0136 to the 2021 ACOG/SMFM low-dose aspirin practice advisory and FNP-DH-0970 to the 2026 International Pressure Injury Guideline. Current FNP inventory: 1,240 reference instances / 755 normalized URLs / 312 pre-2022 instances / 170 pending source groups / 202 pending reference instances.


FNP official-source checks completed for ASMBS perioperative nutrition, AGA iron-deficiency GI evaluation, ACOG Rh D alloimmunization, EXTRIP metformin poisoning, EULAR APS, ATS home oxygen, and AAO-HNS sudden hearing loss. Duplicate source URLs were canonicalized without deleting references. Current FNP inventory: 1,240 references / 752 normalized URLs / 312 pre-2022 instances / 159 pending source groups / 188 pending reference instances.


Additional FNP currency checks completed for the mapped ACG, Tokyo Guidelines, ASH ITP, MG consensus, EAN trigeminal-neuralgia, AACE osteoporosis, and KDIGO CKD-MBD sources. The ACG IBS guideline's duplicate DOI/LWW/PubMed URLs were canonicalized. Current FNP inventory: 1,240 references / 750 normalized URLs / 312 pre-2022 references / 147 pending source groups / 174 pending reference instances.
