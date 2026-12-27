# FNP duplicate and near-duplicate screen — 2026-12-21

> Historical snapshot: this 1,084-question result describes the December 21 post-dedup bank. The active master was subsequently expanded and now contains 1,093 unique IDs; see docs/fnp-reconciliation-audit-2026-12-23.md for the December 27 reconciliation and current category counts.

## Result

- Scope: **1,084 FNP questions** mapped for AANPCB FNP-C and ANCC FNP-BC.
- Exact normalized-stem duplicate groups: **0**.
- Near-duplicate candidate pairs under the current screening rule: **0**.
- All 1,084 question IDs remain present; no question was deleted to alter category totals.

The automated screen compares normalized taxonomy subtopics and token Jaccard similarity. It runs as part of `npm run check` and emits `artifacts/fnp-objective-overlap-screen.json`, which GitHub Actions retains as a workflow artifact.

## Documented remediation

The prior overlap between `FNP-CV-1023` and the existing severe-aortic-stenosis intervention item was resolved by making `FNP-CV-1023` test surveillance of an asymptomatic patient with severe aortic stenosis, including six-month reassessment and intervention triggers. Its ID and bank placement were preserved.

## Inventory

The content-plan inventory remains 1,084 questions across 13 categories. Standard FNP practice availability is 1,065 questions; the remaining 19 records are tracked in `data/clinical-review-inventory.json`.
