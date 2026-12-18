# Barkley Prep — 550-question bank and integration

## Product identity

Barkley Prep is a standalone prep option in PrepEd's **Certification** dropdown. It is not AANPCB FNP-C, ANCC FNP-BC, or AACN CMC. The dropdown is the app's product selector; it does not imply that every option is the name of a formal credential.

AACN CMC is a separate product and remains in content/cmc/ with its own 1,025-question bank and AACN exam blueprint. Nothing in the CMC bank is a Barkley question.

## Source and reconciliation

- The original 1-541.docx is preserved unchanged.
- The consolidated Barkley working copy contains the original 541 questions plus nine supplemental questions (542–550), with no missing question numbers.
- The latest Q1–150 and Q150–541 working copies were reconciled into one sequential 541-question bank; the unchanged original remains preserved as the source artifact.
- Questions 1–100 had answer explanations in separate answer-key sections. Those explanations were attached to their corresponding questions in the standardized learner copy.
- The 550-question structured bank is stored in data/barkley/batches/ as 12 JSON batches.
- IDs are stable and sequential: BARKLEY-0001 through BARKLEY-0550.

## Standardized question format

Every question is presented in the same order:
1. Number and descriptive topic heading.
2. Question stem.
3. Four answer choices (A–D).
4. Correct answer and full answer text.
5. Rationale.
6. Individual explanations for the three incorrect options.
7. Clinical pearl.
8. References.

The learner-facing Word file uses a true Word Heading 2 style for each question. The Navigation Pane therefore lists the original 541 source questions by number and topic; the nine supplemental questions need to be incorporated in a refreshed learner-facing export. Separate answer-key blocks and administrative audit notes are excluded from the learner copy.

## Shared Study Modes

Barkley Prep uses the same nine shared Study Modes as the other PrepEd dropdown options. Only the selected question bank, subjects, explanations, and learner progress change. Barkley subject classifications are stored on the question records and are used by subject-based practice and progress analysis.

## Review status

Questions retain draft status. The application makes the Barkley draft bank available for practice while clearly identifying that draft status is not independent clinician approval. Automated structural validation is not clinical sign-off.

## GitHub boundaries

The isolated implementation branch is feat/barkley-prep-foundation, based on integration/unified-certifications. The branch adds Barkley as its own bank and selector entry while retaining AACN CMC as a separate entry. The original FNP and CMC source branches are not modified.
