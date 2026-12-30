# PANCE source-bank reuse audit — initial inventory and disposition

Audit baseline: `Unified-PrepEd-release` plus the separate CCRN Adult foundation branch. This report distinguishes existing source-bank editorial/evidence review from PANCE-specific suitability review. An existing source audit does **not** establish PA-scope suitability.

## Source inventory

| Source | Inventory inspected | Existing source audit | PANCE disposition at this stage |
|---|---:|---|---|
| FNP-C / FNP-BC | 1,093 questions | Individual register: 1,080 APPROVED, 13 CORRECTED, 0 further-review-required. Source metadata says all 1,093 are `clinically_reviewed`; none are `approved_for_release`. | Candidate pool only. FNP-specific scope and assumptions require item-level PANCE/PA review. No item yet approved for PANCE reuse. |
| Barkley Prep | 553 questions | Individual register: 550 corrected_and_verified, 3 verified_without_changes, 0 unresolved. Expanded register: 553 dispositions (550 corrected, 3 approved). | Candidate pool only. The existing bank is FNP-oriented; PA scope, current recommendations, and each answer/explanation must be independently checked. No item yet approved for PANCE reuse. |
| AACN CMC | 1,030 loader/audit records: 1,026 questions in batches 001–021, plus CMC-1027–1029 in batch 022 and CMC-1030 in batch 023 | Expanded individual audit: 1,030 records, 1,030 marked approved in that audit; README describes 1,026 core items. | Candidate pool only. CMC source includes cardiac critical-care nursing content; nursing actions and role-specific stems cannot be copied unchanged. The four-record difference is reconciled: batches 022 and 023 contain three plus one additional non-supplemental questions. The README's 1,026 count is the earlier baseline and needs updating on the CMC source branch; all 1,030 records are loaded by the current adapter. No CMC source files were changed for this PANCE audit. |
| CCRN Adult | 600 questions | The inspected bank records use `draft_needs_evidence_based_verification`; no completed PANCE-specific review is established. | Lowest-priority candidate pool. Many stems explicitly test nursing actions and ICU nursing responsibilities; exclude unchanged nursing-scope items. Consider only transferable clinical knowledge after complete PA-scope rewrite and evidence review. |

## PANCE-specific review policy

Each candidate must be reviewed against all of the following before inclusion:

1. Does the stem assess entry-level PA knowledge and decision-making rather than nursing scope, delegation, monitoring, or bedside nursing priority?
2. Is the clinical information sufficient to support exactly one best answer?
3. Are the key, correct-answer rationale, and all three distractor explanations correct?
4. Are diagnostic, treatment, medication, and disposition recommendations current and supported by the cited source?
5. Can the item be classified to one NCCPA medical content category and (except Professional Practice) one clinical task?
6. Are pediatric and general-surgery tags accurate?
7. Is the item sufficiently distinct from all other PANCE items?

Any modified source item receives a new PANCE ID and a `rewritten` provenance record. Exact unchanged reuse is allowed only after PANCE-specific approval and receives a `reused` provenance record. Source certification records and IDs are never modified.

## Current disposition

- PANCE items reused unchanged: **0**
- PANCE items rewritten from another bank: **13** (FNP-C `FNP-CV-0001` plus 12 additional FNP-C items adapted with new PANCE stems and classifications)
- Original PANCE questions in bank: **17**
- PANCE items awaiting independent clinical sign-off: **30**
- PANCE-specific release approvals: **0**

The initial source-bank inventory is not the completed item-level reuse audit. The initial set of 13 rewrites is based on FNP-C source items with APPROVED individual audit dispositions and references, whose source individual-audit disposition is APPROVED and whose 2025 AHA/ACC guideline reference is marked verified. The question was rewritten for PA-level decision-making, assigned a new PANCE ID, and explicitly remains `evidence_reviewed_pending_independent_clinical_review`. No item is standard-session eligible. Candidate screening and PANCE-specific clinical review remain outstanding.
