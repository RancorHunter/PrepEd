# FNP individual question-level content audit — closeout report

**Audit date:** 2026-12-23  
**Production branch:** `feat/barkley-prep-foundation`  
**Question bank:** `data/fnp/questions.json`  
**Certifications:** AANPCB FNP-C and ANCC FNP-BC

## Result

All **1,086 current FNP questions** now have an individual audit disposition.

| Disposition | Questions |
|---|---:|
| Approved after prior question-level review reconciliation | 976 |
| Approved after expanded individual review | 97 |
| Corrected and reverified during expanded review | 13 |
| Further review required | **0** |
| **Total** | **1,086** |

The expanded review covered 110 questions: newly introduced or previously unreviewed questions, material content changes, and category reclassifications. Thirteen records received substantive corrections. The shared question content was audited once, while AANPCB and ANCC mappings were checked and recorded separately for every item.

## Method

1. The prior 1,026-question review log was reconciled to the current production bank using question content, not the inherited `reviewStatus` label.
2. Current questions with no material content or taxonomy changes were reconciled to the prior individual review evidence.
3. Newly introduced, previously unreviewed, materially changed, and reclassified questions received an expanded question-level review of the clinical objective, answer key, rationale, all distractors, references, difficulty/construction, and certification mappings.
4. The current reference inventory was regenerated after content corrections.
5. The final CI duplicate/overlap artifact was regenerated on commit 971bb271dc4fc2b8db222fe8b0882308d9e0b7bf; the single heuristic candidate pair was manually reviewed as distinct objectives and the unresolved count is zero.

## Corrections made

- Clarified SGLT2 use for albuminuric diabetic CKD, risk refinement with Lp(a)/CAC, DOAC interruption for high-bleeding-risk polypectomy, and resistant hypertension management.
- Replaced a repeated SGLT2/HFrEF item with a distinct IV-iron-in-HFrEF objective.
- Strengthened stable chest-pain testing, PAD exercise therapy, and CKD metformin dose adjustment.
- Replaced a duplicate SGLT2/CKD item with metformin dosing at eGFR 30–44.
- Revised MASLD to assess the second-step VCTE/ELF pathway after an indeterminate FIB-4.
- Strengthened sick-day AKI, acute dyspnea, dual ACEi/ARB safety, and head injury while anticoagulated.

## Reference inventory

- 1,274 reference instances across 775 unique URLs.
- 315 pre-2022 reference instances assessed for continued currency and applicability.
- Zero missing reference URLs or publication years.
- Zero pending currency-review reference instances.

The reference audit is stored in `data/fnp/reference-audit-current.json`.

## Category and certification mapping

Every question retains an individual subject assignment based on the actual learning objective. Category reclassifications were reviewed, including preventive screening/vaccination items moved to Population Health, infant RSV and preeclampsia prevention items moved to Women's Health/Pediatrics, and AAA surveillance moved to Cardiovascular.

Each question's AANPCB FNP-C and ANCC FNP-BC mapping is separately recorded in `data/audits/fnp-individual-audit-register-v2.json`.

## Authoritative register

`data/audits/fnp-individual-audit-register-v2.json` is the authoritative closeout register. It supersedes the earlier draft register whose dispositions had not yet been reconciled to the prior review log.

## Final release checks

The final FNP overlap screen reports 0 exact-stem duplicate groups, 1 candidate pair manually reviewed as distinct objectives, and 0 unresolved candidates. The full GitHub Actions run 51504256681 passed all 161 unit/structural/reference tests, the real-browser regression, cross-certification browser smoke, and production-hosted browser smoke. The production deployment for application-content commit c7dd2278aedb7910efc59e596ef30c7084564972 is live (dep-dcm9ebbbc2fs73bodsl0). The FNP individual content audit and its global overlap closeout are complete.
