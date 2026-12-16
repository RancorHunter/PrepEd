# Unified PrepEd Certification Integration

## Objective

Deliver one app-driven PrepEd application that supports independent certification products without sharing question content, blueprint rules, scoring configuration, or learner records across certifications.

## Protected source foundations

- PrepEd FNP source: `feat/fnp-question-bank-foundation` at `7dad0ae3363f491edc4ae8b55e377ccc66fbc6be`.
- CMC Prep source: `feat/cmc-certification-foundation` at `cffee55a671ed5272f95694ffa9fe13f77f4e33d`.
- Barkley Prep: source implementation and original 541-question bank not yet located in the inspected repository branches; do not substitute the FNP bank.

## Integration branch

`integration/unified-certifications` is based on the FNP branch and imports the complete `content/cmc/` subtree from the CMC branch. The existing FNP files and application are retained unchanged in this foundation commit. The CMC source branch remains untouched.

## Certification boundaries

| Product | Certification IDs | Bank/configuration boundary |
|---|---|---|
| PrepEd FNP | `aanpcb-fnp-c`, `ancc-fnp-bc` | Shared FNP clinical bank with independent AANPCB and ANCC eligibility, domain mapping, blueprint, and scoring configuration |
| CMC Prep | `cmc` | CMC-only bank, AACN blueprint, exam format, scoring, progress, and history |
| Barkley Prep | To be recovered | Separate question bank, settings, progress, and history; never alias FNP or CMC |

## Required application contract

Every certification must expose a registry entry with:
- stable certification ID and display metadata;
- its own question loader and question normalization/validation;
- versioned blueprint and exam configuration;
- exam generation and scoring functions;
- supported study modes and timed/mock-exam behavior;
- certification-scoped persistence for attempts, bookmarks, active sessions, and completed exam history;
- navigation metadata and a return path to the certification library.

Shared UI components may be reused. Certification-specific rules and learner data must remain isolated.

## Acceptance criteria

For each certification, test through the application:
1. Select certification and verify its displayed configuration.
2. Load its bank and verify count, unique IDs, schema, and eligibility.
3. Generate mixed and blueprint-weighted exams and verify allocation.
4. Submit correct, incorrect, and unanswered items; verify score and feedback.
5. Verify correct-answer rationale, every distractor explanation, clinical pearl, and references.
6. Exercise every advertised study mode and custom/focused tests.
7. Verify mock exam length, scored/pretest handling, timer, timeout, and completion.
8. Reload or restart during an active session and verify recovery.
9. Verify attempts, missed questions, bookmarks, progress, and completed exam history persist.
10. Switch among certifications and prove there is no cross-certification leakage.
11. Navigate into, within, and out of each certification without broken routes or stale UI state.

## Current status at foundation creation

- FNP: existing dedicated application and FNP-specific tests are retained. The FNP metadata currently reports 1,084 questions and zero `approved_for_release`; development-preview functionality must not be described as release-ready.
- CMC: all source content and review records are preserved under `content/cmc/`. Its 1,025-question source bank is not yet connected to the application. The CMC batch format differs from the FNP runtime schema and requires an explicit adapter/normalizer.
- Barkley Prep: not yet located. Continue searching repository branches, tags, PRs, history, conversation files, and Library artifacts before deciding whether recovery or reconstruction is required.

## Implementation sequence

1. Add a certification registry and shared application shell without removing the working FNP route.
2. Extract reusable study-session, scoring, and persistence interfaces while preserving FNP behavior with regression tests.
3. Add a CMC adapter, blueprint configuration, mock-exam generation, certification-scoped progress/history, and application route.
4. Recover and integrate Barkley Prep as an independent product.
5. Run the full acceptance matrix and regression suite for all certification IDs.

## Safety and integrity rules

- Do not overwrite either source branch during integration.
- Do not represent a question as release-approved based only on schema checks or automated tests.
- Do not change source question IDs or silently drop questions during normalization.
- Do not treat CMC supplemental questions as part of its 1,000-question core blueprint denominator.
- Do not share progress, bookmarks, sessions, or exam history across certification IDs.
- Do not claim end-to-end completion until the application-level acceptance criteria have been executed and results recorded.
