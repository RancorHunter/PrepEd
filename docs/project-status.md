# PrepEd — current project status

**Status date:** 2026-12-17  
**Barkley separation branch:** feat/barkley-prep-foundation  
**Base branch:** integration/unified-certifications

## Four separate dropdown entries

The shared app's dropdown is titled **Certification** and exposes four distinct entries:

| Dropdown option | Bank | Product-specific configuration |
|---|---:|---|
| AANPCB FNP-C | 1,084 shared FNP questions | AANPCB blueprint, mappings, mock settings, learner state |
| ANCC FNP-BC | 1,084 shared FNP questions | ANCC blueprint, mappings, mock settings, learner state |
| Barkley Prep | 541 questions | Barkley bank, subjects, full-bank mock practice, learner state |
| AACN CMC | 1,025 questions | AACN CMC blueprint, exam settings, learner state |

Barkley Prep is a standalone prep option. It is not AANPCB FNP-C, ANCC FNP-BC, or AACN CMC. AACN CMC remains a separate cardiac-medicine product. The dropdown label is the app's product selector; it does not imply that each entry is a formal credential.

## Shared Study Modes

The shared application has the same nine Study Modes for all four dropdown entries:
1. Question of the Day
2. Quick 10
3. Timed Quiz
4. Missed Questions
5. Weakest Subject
6. Build Your Own
7. Level Up
8. Mock Exam
9. Concept Quiz

The interface and mode behavior are shared. The selected product supplies its question content, answer keys, rationales, distractor explanations, clinical pearls, references, subject organization, exam settings where applicable, and learner progress. Bookmarks remain a separate review utility.

## Barkley Prep reconciliation

- Original 1-541.docx remains unchanged.
- The consolidated working copy contains all 541 question numbers, with no gaps or duplicate IDs.
- The latest Q1–150 and Q150–541 working copies were reconciled into one sequential 541-question bank; the unchanged original remains preserved.
- Questions 1–100 had explanations in separate answer-key sections; those explanations were attached to the corresponding questions in the standardized learner copy.
- The new learner-facing Word file has 541 real Heading 2 question headings, each showing its number and topic in Word's Navigation Pane.
- The standardized bank contains four options, one correct answer, a rationale, three distractor explanations, a clinical pearl, references, and a subject classification for every question.
- The structured bank is stored in 11 JSON batches at data/barkley/batches/.
- The Barkley adapter validates sequential IDs, 541 total questions, required answer/explanation fields, and subject classification.
- Questions retain draft status. Draft status is not independent clinician approval.

## AACN CMC boundary

AACN CMC remains separate:
- Source questions CMC-0001 through CMC-1025 in content/cmc/.
- AACN blueprint and exam settings in data/cmc/.
- Separate question adapter and learner-state namespace.
- No CMC source question is loaded into Barkley Prep.

## FNP boundary

AANPCB FNP-C and ANCC FNP-BC continue to share the FNP bank while retaining separate blueprint mappings, exam settings, and learner progress. No FNP question-bank mapping or progress is shared with Barkley Prep or AACN CMC.

## Implementation and verification

Barkley separation and the four-entry selector are being implemented on feat/barkley-prep-foundation. The branch adds Barkley as an independent bank and re-identifies the existing CMC entry as AACN CMC. It also makes the static build include Barkley data and updates tests for the four dropdown entries and nine shared Study Modes.

The full automated and browser suites still need to be run against this feature branch before it is considered complete. The branch has not been merged into main.
