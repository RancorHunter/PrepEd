# Barkley Prep — Project Foundation

## Product identity
The official certification is AACN Cardiac Medicine Certification (CMC). Barkley Prep is the product name for this separate CMC preparation experience; it is not the FNP board-preparation product.

## Scope
Barkley Prep is a standalone AACN CMC certification-preparation product inside PrepEd. It remains separate from the AANPCB FNP-C and ANCC FNP-BC products. It is independent of the FNP question bank and uses its own blueprint, content IDs, question bank, progress namespace, and exam configuration. Barkley Prep is integrated through the shared PrepEd certification application without changing the FNP bank or certification mappings.

## Governing blueprint
Use the AACN Cardiac Medicine Certification (CMC) Test Plan effective November 19, 2026. The official exam weights remain:
- I. Cardiovascular Conditions — 21%
- II. Non-Cardiovascular Conditions — 21%
- III. Therapeutic Interventions — 44%
- IV. Monitoring and Diagnostics — 14%

All 1,025 questions, including the 25 formerly supplemental IDs CMC-1001 through CMC-1025, are now included in the core question bank. Actual bank counts are:
- I. Cardiovascular Conditions — 211 (20.59% of bank)
- II. Non-Cardiovascular Conditions — 216 (21.07% of bank)
- III. Therapeutic Interventions — 453 (44.20% of bank)
- IV. Monitoring and Diagnostics — 145 (14.15% of bank)

The bank counts include every question; they do not replace AACN's published exam weighting. Mock exams continue to use the official 21% / 21% / 44% / 14% distribution.

Official test plan: https://www.aacn.org/~/media/aacn-website/certification/get-certified/cmc-test-plan.pdf

AACN states the updated plan applies to exams taken on or after November 19, 2026. Do not substitute older blueprint weights.

## Bank production
- Target: 1,025 original questions, including all 25 items previously labeled supplemental.
- Production batch: 50 questions.
- Batch allocation should rotate across all four domains while maintaining cumulative targets exactly by completion.
- Every item: original scenario, four options, one best answer, rationale, rationale for each distractor, clinical pearl, references with publication year and URL, domain and subcategory.
- Preserve stable sequential IDs CMC-0001 through CMC-1025. All 1,025 IDs are part of the core blueprint; none are excluded as supplemental.
- Avoid duplicate tested objectives and superficial scenario rewrites.

## Review states

The current 1,025-question bank is marked `evidence_based_verified`. This means answer keys, clinical reasoning, distractor explanations, and references have been checked against authoritative evidence. Evidence-based verification and release approval are separate statuses.

- `complete_draft`: authored with required fields.
- `evidence_based_verified`: answer, rationale, distractors, and references have passed evidence-based review.
- `release_approved`: the item has passed the defined release checks and is eligible for standard learner sessions.

Standard learner sessions include questions marked `evidence_based_verified` or `release_approved`. Questions that remain drafts or are pending revision are excluded from standard sessions. The app's availability configuration determines which reviewed status values are eligible for each certification.

## Quality gates per batch
1. Validate count, IDs, option count, answer key, rationale, distractor rationales, clinical pearl, references, and blueprint labels.
2. Check internal duplicate concepts and scenario overlap against all prior batches.
3. Verify references and clinical claims against current primary guidelines or authoritative specialty sources.
4. Record unresolved clinical questions; do not silently guess.
5. Commit the batch and audit report separately from production app integration.

## Examination configuration
The bank blueprint now includes all 1,025 source questions. AACN's handbook describes a 90-question exam, of which 75 are scored and 15 are unscored pretest items, with a two-hour time limit. Use 90 questions / 120 minutes for mock-exam configuration, while explaining that practice allocation is approximate and not a promise of exact scored-item distribution.

## First batch
Batch 001 covers questions 1–50 with the following allocation:
- Cardiovascular Conditions: 10
- Non-Cardiovascular Conditions: 10
- Therapeutic Interventions: 22
- Monitoring and Diagnostics: 8

Batch 001 questions have evidence-based verification recorded and are eligible for standard CMC learner sessions under the current availability policy.


## Reference currency inventory

The current CMC bank has 1,099 reference instances across 342 unique URLs across 1,025 questions. All references now have a recorded publication year and URL. The maintained inventory is in `data/cmc/reference-audit.json`, with question-level source records split into `reference-audit-batches-001-010.json` and `reference-audit-batches-011-021.json`.

There are 313 reference instances dated before 2022. They are individually listed in the audit files and remain queued for source-currentness checks; publication age by itself does not mean a source is obsolete.
