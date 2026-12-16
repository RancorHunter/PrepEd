# Unified PrepEd Certification Integration

## Objective

Deliver one app-driven PrepEd application that supports independent certification products without sharing question content, blueprint rules, scoring configuration, or learner records across certifications.

## Protected source foundations

- PrepEd FNP source: `feat/fnp-question-bank-foundation` at `7dad0ae3363f491edc4ae8b55e377ccc66fbc6be`.
- CMC Prep source: `feat/cmc-certification-foundation` at `cffee55a671ed5272f95694ffa9fe13f77f4e33d`.
- Barkley Prep: source implementation and original 541-question bank not yet located in the inspected repository branches; do not substitute the FNP bank.

## Integration branch

`integration/unified-certifications` is based on the FNP branch and imports the complete `content/cmc/` subtree. The existing FNP application remains intact while CMC is added through a format adapter.

## Certification boundaries

| Product | Certification IDs | Bank/configuration boundary |
|---|---|---|
| PrepEd FNP | `aanpcb-fnp-c`, `ancc-fnp-bc` | Shared FNP clinical bank with independent AANPCB and ANCC eligibility, domain mapping, blueprint, and scoring configuration |
| CMC Prep | `cmc` | CMC-only bank, AACN blueprint, exam format, scoring, progress, and history |
| Barkley Prep | To be recovered | Separate question bank, settings, progress, and history; never alias FNP or CMC |

## Current implementation checkpoint

- The registry now defines the two FNP certifications and CMC as independent configurations.
- CMC has a versioned AACN blueprint configuration and an explicit source-format adapter.
- CMC adapter preserves source IDs, correct answer, rationale, all three distractor explanations, clinical pearl, references, and evidence-review status.
- CMC core blueprint now includes all 1,025 questions, including former supplemental IDs CMC-1001 through CMC-1025. Domain counts are 211 / 216 / 453 / 145; no CMC questions are excluded from the core blueprint.
- The CMC source batch loader is designed to load 21 source batches (1,025 core blueprint items) and rejects duplicate IDs or unexpected totals.
- These are integration-layer foundations, not a completed CMC application route or learner-ready release.

## Implementation sequence

1. Complete shared certification registry and preserve the existing FNP route.
2. Connect the CMC loader, adapter, blueprint and exam engine to a dedicated application route.
3. Add certification-scoped attempts, bookmarks, active sessions, and completed exam history.
4. Recover and integrate Barkley Prep as an independent product.
5. Run the full application acceptance matrix and regression suite for all certification IDs.

## Integrity rules

- Do not overwrite either source branch during integration.
- Do not represent a question as release-approved based only on evidence-based verification, schema checks, or automated tests.
- Do not change source question IDs or silently drop questions during normalization.
- Do not treat CMC supplemental questions as part of its 1,000-question core blueprint denominator.
- Do not share progress, bookmarks, sessions, or exam history across certification IDs.
- Do not claim end-to-end completion until application-level acceptance criteria have been executed and recorded.
