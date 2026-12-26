# AACN CCRN Adult — Direct Care

This directory contains PrepEd's independent CCRN Adult Direct Care educational content.

- Governing blueprint: [blueprint.json](./blueprint.json), based on the AACN November 2026 Direct Care handbook.
- Question schema: [question.schema.json](./question.schema.json).
- Authored draft bank: **600 original questions** in 51 section batch files under [sections/](./sections/), assembled into [questions.json](./questions.json) for explicit preview testing.
- Section allocation: cardiovascular 78; respiratory 72; endocrine/hematology/GI/renal/integumentary 126; musculoskeletal/neurological/behavioral 108; multisystem 96; professional caring and ethical practice 120.
- Answer-key distribution is balanced across A-D (150 correct answers per position); options and distractor explanations are relabeled together so meaning is preserved.
- Exam configuration: 150 items in 180 minutes; the official structure is 125 scored and 25 unscored pretest items. PrepEd scores only the 125 scored items and randomly designates 25 additional practice questions as simulated pretest items; they are not actual or known AACN pretest items. The published raw passing cut score is 83 of 125 scored items (effective November 12, 2025) and may change with future exam updates or equating.
- Each draft includes a learning objective, blueprint domain, exam-plan category, correct-answer rationale, three mapped distractor explanations, clinical pearl, and at least one reference. Cardiovascular learning objectives were revised to state the item-specific clinical competency rather than a generic domain-level objective.
- The current draft inventory contains 741 reference instances across 342 unique URLs; 140 reference instances predate 2022 and 83 predate 2020. The full 600-item question-level clinical/evidence review is complete; older references were retained only when their relevance and continuing status were documented. The ledger distinguishes prior question-level verification from direct source checks.
- Run `npm run validate:ccrn` to check all section files, runtime/source synchronization, sequential IDs, section totals, option/distractor mapping and explanation quality, references, taxonomy, learning objectives, exam-plan mapping, and answer-position balance. Run `npm run audit:ccrn-topic-coverage` to verify that the editorial crosswalk contains all 120 official topics with valid supporting question IDs and no unresolved coverage classifications. The topic script validates traceability; semantic adequacy remains an editorial review. The validator also reports older-reference counts for review.

**Release status:** The 600-item bank has completed item-level clinical/editorial and evidence review, with 600/600 questions reviewed and zero pending. It is **not release-approved**. The integrated runtime file `questions.json` contains all 600 items, but every item remains draft. The loader rejects these items in normal release mode; they can be loaded only with the explicit `?preview=drafts` path for internal QA. Structural checks confirm 600 unique sequential IDs, exact blueprint allocations, 150 answer keys per option letter, unique titles, and no high-similarity duplicate stems. These checks supplement, but do not replace, the documented clinical review. Do not represent the bank as release-approved.

**Administration notice:** AACN reported CCRN Adult testing remains suspended as of December 26, 2026. Check AACN's [current exam-administration FAQ](https://www.aacn.org/newsroom/certification-exam-administration-faq-2026) for updates. PrepEd is not affiliated with or endorsed by AACN.

## Release gate

A question is not eligible for the learner bank until its correct answer, all three distractor explanations, clinical pearl, references, category mapping, learning objective, uniqueness, and current clinical accuracy have been reviewed. Draft content must not be represented as clinically validated. Do not merge or deploy until the CCRN validation, full regression suite, and production acceptance checks pass without changing protected certification data.
