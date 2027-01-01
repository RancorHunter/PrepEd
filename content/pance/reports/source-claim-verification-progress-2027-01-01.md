# PANCE source-currentness and claim-level evidence verification

**Audit date:** 2027-01-01  
**Branch:** `feat/pance-question-bank`  
**Scope:** Exams 1–4, PANCE-0001 through PANCE-1200

## Current regenerated inventory

| Measure | Count |
|---|---:|
| Questions | 1200 |
| Batches | 59 |
| Reference records | 1340 |
| Unique reference URLs | 1037 |
| References without URLs | 0 |
| References without a verified publication date | 231 |
| Unique URLs without a verified publication date | 209 |
| Pre-2020 reference records | 229 |
| Unique pre-2020 URLs | 165 |
| Questions with recorded targeted source/claim/rationale/distractor checks | 560 |
| Questions without a recorded complete targeted audit | 640 |

The machine-readable inventory is `content/pance/reports/source-claim-verification-inventory-2027-01-01.json`. The full-bank audit register is `content/pance/reports/full-bank-audit-2026-12-31.json`.

## Work completed in this continuation

- Audited Batches 030–035 and 038 at the question level; each batch has a dedicated evidence report and reconciled QA record.
- Corrected all 60 distractor rationales in Batch 030 after finding option-to-rationale mismatches.
- Replaced generic or inadequate source references across Batches 030–035 and 038 with named authoritative sources and explicit date/currentness qualifications.
- Updated PANCE-0605 to specify IV pulse glucocorticoids for suspected GCA with threatened vision.
- Updated PANCE-0626 and PANCE-0680 to use current ESVS acute mesenteric ischemia guidance and clarify that lactate alone cannot rule the condition in or out.
- Strengthened the SIADH and atypical HUS vignettes in Batch 032; strengthened IIH confirmation in Batch 033; refined cardiac amyloidosis, OHS, SBP, APS, and CDI claims in Batch 034.
- Updated the FIGO 2025 gestational trophoblastic disease source, pediatric DKA insulin timing/potassium threshold, and HIV PCP prophylaxis viral-load qualifier in Batch 035.
- Updated myxedema coma to the 2026 joint endocrine consensus statement in Batch 038.
- Verified that all 59 batches have a corresponding evidence-audit report and QA file.

## What the regenerated counts mean

The 560-question figure counts questions with a recorded targeted answer/claim/rationale/distractor review. It does **not** mean the full source-currentness audit is finished. The other 640 questions still require complete targeted adjudication. Older or undated references in already audited questions also remain subject to the explicit qualifications in their reports.

The 231 references without verified publication-date metadata include undated online pages and access-date placeholders. A missing publication date does not establish that the source is obsolete. Likewise, a pre-2020 publication date does not by itself establish that a guideline has been superseded. Each source must be checked against the issuing organization's current status and the specific claim used by the question.

## Remaining work

1. Complete source-by-source currentness and claim-level verification for the remaining 640 questions.
2. Resolve every older/undated source qualification across the already audited questions, replacing sources only when an authoritative current replacement exists.
3. Regenerate the source inventory and per-batch QA after each audit wave; keep counts derived from the actual batch JSON files.
4. Continue checking answer keys, all distractor explanations, clinical pearls, and question claims against the cited sources.
5. Keep semantic duplicate adjudication separate from evidence verification.
6. Independent clinician review remains unperformed and is not represented as complete.

**Status: partial.** No release approval, deployment, or independent clinician review is claimed.
