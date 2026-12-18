# Unified PrepEd application — certification boundaries and shared Study Modes

## Product selector

The shared application exposes four separate entries under the dropdown titled **Certification**:

| Dropdown entry | Bank | Independent configuration |
|---|---:|---|
| AANPCB FNP-C | 1,084 shared FNP questions | AANPCB blueprint, mapping, scoring, progress |
| ANCC FNP-BC | 1,084 shared FNP questions | ANCC blueprint, mapping, scoring, progress |
| Barkley Prep | 541 Barkley questions | Barkley question bank, subject taxonomy, progress |
| AACN CMC | 1,025 CMC questions | AACN CMC blueprint, exam settings, progress |

Barkley Prep is a standalone prep option, not a synonym for either FNP dropdown entry or AACN CMC. AACN CMC remains a distinct cardiac-medicine product. The dropdown is the app's access selector and does not require every option to be a formal credential.

## Shared Study Modes

All four entries use the same nine Study Modes and the same shared runtime:
- Question of the Day
- Quick 10
- Timed Quiz
- Missed Questions
- Weakest Subject
- Build Your Own
- Level Up
- Mock Exam
- Concept Quiz

The selected bank supplies its questions, answers, rationales, distractor explanations, clinical pearls, references, subjects, exam settings where applicable, and learner progress. Bookmarks are a separate review utility, not a replacement for Build Your Own in the nine-mode set.

## Bank boundaries

- AANPCB FNP-C and ANCC FNP-BC share the FNP question content but use independent exam mappings, blueprint ratios, and learner-state namespaces.
- Barkley Prep uses BARKLEY-0001 through BARKLEY-0541 from data/barkley/batches/. It has subject-based practice and its own learner-state namespace. It does not use the CMC question adapter or AACN blueprint.
- AACN CMC uses CMC-0001 through CMC-1025 from content/cmc/, with its own AACN blueprint and learner-state namespace.

No question bank or learner progress is shared between Barkley Prep and AACN CMC. The shared interface and study-mode engine are reusable; the selected product's content/configuration is not.

## Barkley reconciliation record

- Original 1-541.docx preserved unchanged.
- Consolidated working copy reconciled to a complete 541-question sequence.
- Latest Q1–150 and Q150–541 working-copy content reconciled into one sequential bank; original source preserved unchanged.
- Answer explanations for questions 1–100 moved from answer-key sections into their question-level records.
- Standardized Word copy contains 541 actual Heading 2 question headings with number and topic.
- Structured bank is split into 11 JSON batches; adapter validates sequential IDs, four options, correct answer, rationale, three distractor explanations, clinical pearl, references, and subject classification.
- Draft status is retained; no independent clinician approval is claimed.

## Implementation branch

Barkley separation and integration work is isolated on feat/barkley-prep-foundation, based on integration/unified-certifications. The CMC and FNP source branches remain unchanged. This feature branch has not been merged into main.
