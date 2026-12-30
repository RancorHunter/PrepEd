# PrepEd PANCE

Independent PANCE certification implementation.

## Governing blueprint

The governing specification is the NCCPA Content Blueprint effective January 2025. Medical content and clinical tasks are separate blueprint dimensions. Professional Practice is its own 6% category and is not additionally classified into the other task categories. Pediatric and general-surgery percentages are overlapping tags.

- Official blueprint: https://www.nccpa.net/wp-content/uploads/PANCE-Blueprint.pdf
- Blueprint landing page: https://www.nccpa.net/become-certified/pance-blueprint/
- Official test-day structure: https://www.nccpa.net/become-certified/test-day/

The official structure is 300 items in five 60-item blocks, 60 minutes per block, 45 total break minutes, and a 15-minute tutorial.

## Content status

This branch contains the verified blueprint, independent certification registration, mock-exam sampler, and tutorial/block/break UI. The bank currently contains 35 draft questions: 18 rewritten, provenance-linked questions from FNP-C and AACN CMC, plus 17 original PANCE questions. The bank is not complete, independently clinically reviewed, or release-approved, and is excluded from standard learner sessions. The user-set minimum content target is **1,200 unique questions**, sufficient for four non-overlapping 300-question simulations. This is a minimum, not a cap; the final bank must grow beyond 1,200 if needed to achieve adequate blueprint topic coverage, difficulty balance, and meaningful clinical variety. PANCE question records use new PANCE IDs and provenance metadata; source certification records remain unchanged.

## Reuse policy

FNP, Barkley, CCRN Adult, and AACN CMC items are candidates only. Every candidate requires PANCE relevance, PA-scope, accuracy, rationale, distractor, source currency, and blueprint review. Nursing-scope questions must not be copied unchanged. Any adaptation receives a new PANCE ID and retains source provenance.

## Mock examination

The target simulation follows the NCCPA structure above. Practice results are raw PrepEd performance, not an official NCCPA scaled score. Each block locks on exit or timeout in simulation mode; explanations are withheld until completion. Practice mode may show immediate explanations.

## Release gate

Standard sessions may load only questions marked `independently_clinically_verified` or `approved_for_release`. Editorial/evidence review alone is not represented as independent clinician sign-off.


## Expanded topic taxonomy and coverage tracking

- `topic-inventory.json` defines an expanded working taxonomy of **89 topic clusters** across all 15 official medical-content categories. Each cluster includes condition/concept examples, task mappings, pediatric/surgical relevance, priority, a provisional coverage target, and linked question IDs.
- `topic-coverage-matrix.json` is the first-pass, mechanically generated crosswalk to the current question bank. All 35 existing questions now have an explicit primary topic mapping. The first-pass matrix currently shows 60 clusters with no mapped questions, 24 with one mapped question, and five with multiple mapped questions. None are considered complete based solely on these counts.
- The taxonomy expands NCCPA's category and illustrative topic-area structure. It is **not** an official or exhaustive NCCPA disease list. NCCPA explicitly says its examples are indicative and that an individual exam cannot include every topic. See the [official blueprint](https://www.nccpa.net/wp-content/uploads/PANCE-Blueprint.pdf) and [NCCPA blueprint page](https://www.nccpa.net/become-certified/pance-blueprint/).
- Reference fields currently identify the official blueprint as the taxonomy source. Condition-specific clinical references, currentness checks, and PA subject-matter review remain outstanding; the inventory does not claim those have been completed.
- A test now checks inventory/matrix structure, unique topic IDs, all 15 medical categories, matrix consistency, and that linked question IDs exist in the bank.
