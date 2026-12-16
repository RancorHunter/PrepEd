# Unified PrepEd Certification Integration

## Objective

Deliver one app-driven PrepEd application with independent certification configurations and learner records. The shared interface supports PrepEd FNP (AANPCB FNP-C and ANCC FNP-BC) and Barkley Prep (AACN Cardiac Medicine Certification / CMC).

## Product identities and protected source foundations

- PrepEd FNP source: feat/fnp-question-bank-foundation, source head 7dad0ae3363f491edc4ae8b55e377ccc66fbc6be.
- Barkley Prep / CMC source: feat/cmc-certification-foundation, source head cffee55a671ed5272f95694ffa9fe13f77f4e33d.
- Unified application: integration/unified-certifications.

Barkley Prep is the separate CMC preparation product, not a renamed FNP product. The complete content/cmc source subtree is preserved in the integration branch. Searches of repository branches, code, commits, pull requests, and connected repositories did not identify a separate Barkley-named source implementation. The CMC foundation branch is the verified source for Barkley Prep's question bank, blueprint, and evidence-review records. The generic prototype shell from the CMC branch was not adopted as the runtime.

The original source branches remain untouched.

## Certification boundaries

| Product | Certification ID | Bank/configuration boundary |
|---|---|---|
| PrepEd FNP | aanpcb-fnp-c | Shared FNP bank with independent AANPCB eligibility, blueprint, domain mapping, scoring, and learner state |
| PrepEd FNP | ancc-fnp-bc | Shared FNP bank with independent ANCC eligibility, blueprint, domain mapping, scoring, and learner state |
| Barkley Prep | cmc | CMC-only bank, AACN blueprint, exam format, scoring, feedback, and learner state |

No question bank, blueprint eligibility, attempts, bookmarks, active sessions, or completed-exam history is shared across certification IDs.

## Implemented application integration

- A certification registry defines all three certification IDs and their product names, routes, blueprints, bank formats, and release/preview statuses.
- The root index opens the shared application interface.
- The certification selector switches between both FNP exams and Barkley Prep.
- The CMC bank is loaded when Barkley Prep is selected, rather than loading 1,025 CMC questions during ordinary FNP startup.
- The CMC adapter normalizes both object-wrapped and root-array batch formats, preserves original IDs and content, and parses combined/Markdown distractor labels.
- CMC-0663 was corrected after source inspection found a mismatched answer key, duplicate option wording, and incomplete distractor explanations.
- All 1,025 CMC questions, including CMC-1001 through CMC-1025, are part of the core bank. Actual bank counts are 211 / 216 / 453 / 145. AACN exam weights remain 21% / 21% / 44% / 14%.
- FNP mock exams are configured as:
  - AANPCB FNP-C: 150 total, 135 scored, 15 simulated pretest, 180 minutes.
  - ANCC FNP-BC: 175 total, 150 scored, 25 simulated pretest, 210 minutes.
- Barkley Prep mock exams are configured as 90 total, 75 scored, 15 simulated pretest, 120 minutes.
- The shared engine provides question sessions, feedback, rationales, distractor explanations, clinical pearls, references, mock-exam timing, and scored/pretest separation.
- Attempts, bookmarks, active sessions, and completed-session history use certification-specific browser-storage keys. Legacy FNP attempts are migrated according to their recorded exam ID.
- The static build copies both FNP and CMC data trees.

## Acceptance results

The integration acceptance matrix has been exercised in automated tests:

| Acceptance area | Result |
|---|---|
| Certification selection and switching | Passed, including switching into Barkley Prep and back to AANPCB |
| FNP question loading and focused practice | Passed |
| Barkley Prep loading (1,025 questions) and focused domain session | Passed |
| AANPCB 150-item mock, timer, scoring, and pretest exclusion | Passed |
| ANCC 175-item mock, timer, scoring, and pretest exclusion | Passed |
| Barkley Prep 90-item mock, 120-minute timer, 75 scored / 15 pretest | Passed |
| Answer feedback, rationales, distractor explanations, pearls, references | Passed |
| Certification-specific attempts and exam history | Passed |
| Cross-certification progress isolation | Passed |
| Browser-local persistence, active-session recovery, and mobile-width smoke test | Passed |
| Release-mode filtering | Passed |

CI run 1232 on commit 315530ed942486668ca6fa7a5e69ac6005fbd4ee passed the Node suite (90 tests, 0 failures), question validation, overlap audit, static build, and Chromium end-to-end regression.

## Evidence and release rules

Evidence-based verification means checking clinical claims, answer keys, rationales, distractor explanations, and references against authoritative evidence. It is distinct from release approval.

- FNP has 0 questions marked approved for release.
- CMC's 1,025 source questions carry evidence-based verification; standard learner mode still requires explicit release_approved status.
- Preview content is for internal validation only. Passing automated tests does not automatically change question release status.

## Integrity rules

- Do not overwrite either source branch during integration.
- Do not change source question IDs or silently drop questions during normalization.
- Keep all 25 former CMC supplemental questions in the core bank.
- Preserve AACN's official CMC exam weights; source-bank domain counts do not replace exam weights.
- Keep learner records isolated by certification ID.
- Keep non-release-approved questions out of standard learner sessions.
