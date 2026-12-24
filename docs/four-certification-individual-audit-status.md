# Four-certification individual content audit — authoritative closeout tracker

**Last reconciled:** 2026-12-24  
**Repository:** RancorHunter/PrepEd  
**Authorized branch:** `feat/barkley-prep-foundation`  
**Latest verified code commit at this update:** `d277131279b2cf216cfc1a8e9ac01bcdc7a3b5de`  
**Latest verified production deploy:** `dep-dcm7qn3l550s73ec8r2g` — live  
**Latest verified CI run:** `51487903964` (run 3365) — 158 passed, 0 failed, 0 skipped

This file is the single persistent closeout tracker. Update this document and the three individual audit registers as actual question-level work is completed. Do not recreate audit registers, repeat completed checks, or infer completion from prior status labels.

## 1. Authoritative bank inventory

| Certification view | Questions in view | Unique underlying bank |
|---|---:|---:|
| AANPCB FNP-C | 1,086 | Shared FNP bank |
| ANCC FNP-BC | 1,086 | Shared FNP bank |
| AACN CMC | 1,026 | 1,026 |
| Barkley Prep | 550 | 550 |
| **View entries / unique total** | **3,748** | **2,662** |

FNP content is audited once per unique question; AANPCB and ANCC blueprint applicability is assessed separately.

Current FNP category counts (sum 1,086): cardiovascular 128; respiratory/infectious 84; endocrine/metabolic/hematology 96; gastrointestinal/hepatobiliary 102; women's health/pregnancy/pediatrics 135; neurology/psychiatry 84; musculoskeletal/rheumatology 75; renal/genitourinary 84; dermatology/HEENT 74; geriatrics/prevention/professional/mixed 41; advanced pharmacology/medication safety 58; integrated multisystem 59; population health/screening/prevention 66.

## 2. Expanded individual-audit registers

The three existing registers are authoritative and already cover every unique source question:

- `data/audits/fnp-individual-audit-register.json` — 1,086 shared FNP questions, with separate AANPCB and ANCC mapping fields.
- `data/audits/cmc-individual-audit-register.json` — 1,026 CMC questions.
- `data/audits/barkley-expanded-audit-register.json` — 550 Barkley questions, preserving the earlier audit evidence.

**Current expanded-audit disposition:**

| Bank | Approved | Corrected in expanded audit | Further review required |
|---|---:|---:|---:|
| Shared FNP | 1,073 | 13 | 0 |
| AACN CMC | 1,026 | 0 | 0 |
| Barkley Prep | 0 | 550 | 0 |
| **Unique questions** | **2,099** | **563** | **0** |

The reconciled FNP v2 register records 1,073 approved and 13 corrected questions, with 0 further review required. CMC records 1,026 approved; Barkley records 550 corrected. All 2,662 unique questions across the three banks therefore have an individual expanded-audit disposition. These are question-audit outcomes, not external independent release approvals.

Prior evidence retained:
- FNP: `data/audits/fnp-individual-audit-register-v2.json` is authoritative: 1,073 `APPROVED`, 13 `CORRECTED`, 0 further review required. It reconciles 976 unchanged questions to prior item-by-item review evidence and records 110 expanded individual reviews, including 13 corrected records. AANPCB and ANCC mappings are separately verified for all 1,086.
- CMC: 1,026/1,026 are `APPROVED` in the expanded register. The register reconciles 1,025 questions to the sequential individual evidence-based batch reviews and records a new individual expanded audit for CMC-1026; all records include question-level evidence and no outstanding issues.
- Barkley: 550/550 are `CORRECTED` in the expanded register. Each record is reconciled to its prior individual audit ledger, with explicit expanded-criteria evidence, corrections, and no outstanding issues.

## 3. Audit lifecycle and inventory correction

Commit `454b44e45d933c2d99a115ea39acd372399b5879` corrected the FNP inventory so editorial review and independent clinical review/release approval are reported separately.

Current FNP lifecycle:
- Editorially reviewed: 1,086.
- Editorial review queue: 0.
- Independently approved for release: 0.
- Pending independent clinical review/release approval: 1,086.

The inventory now records these separately in `data/clinical-review-inventory.json`. A zero editorial queue must not be interpreted as zero questions awaiting independent review or release approval.

## 4. Historical FNP count and WHP reconciliation

**Unresolved: 1,086 current questions versus the historical 1,104 count (difference: 18).**

Historical category totals supplied for the 1,104 snapshot were: 130, 85, 100, 104, 136, 84, 75, 84, 74, 44, 58, 60, and 70. The current category counts are listed in section 1. The full original source records for all 13 historical categories have not been recovered; do not add or invent 18 questions to force the count.

**WHP:** current category count is 135; historical expectation is 136. No ID renumbering or question insertion has been made.

Source recovery findings:
- The archived WHP source file `Pasted text(2).txt` contains 134 WHP ID labels.
- Those 134 labels resolve to 95 unique normalized question stems; 39 entries repeat an already represented stem.
- 92 of the 95 unique stems have an exact stem match somewhere in the current FNP master.
- Three unique source stems do not have an exact current-bank stem match. Two have related current questions in respiratory/infectious and dermatology/HEENT; one RSV item appears to have been rewritten.
- The source archive covers WHP material only and is not the original 1,104-question, 13-category source archive. It cannot establish the full 18-question difference or independently prove a WHP total of 136.

Specific identity finding:
- Current `FNP-WHP-1026` exactly matches archived Question 1084 / historical `FNP-WHP-0134`. Preserve the current stable ID unless historical progress/reference dependencies are fully checked.
- Current `FNP-WHP-0135` and `FNP-WHP-0136` exist and their expected content is covered by the source-identifier regression test.
- Historical IDs `FNP-RI-1019` and `FNP-PH-0031` are absent from the current master. Their exact identity-to-new-ID lineage still needs confirmation from the historical repository/conversation records.
- The source archive has duplicate and changed identifiers; do not infer that a missing old ID means a missing question.

## 5. Reference-audit evidence retained

FNP:
- 1,086 questions.
- 1,269 reference instances.
- 769 unique normalized URLs.
- 315 pre-2022 reference instances.
- 0 pending currency-review reference instances.
- 8 superseded sources explicitly classified in the audit.

CMC:
- 1,026 questions.
- 1,161 reference instances.
- 358 unique normalized URLs.
- 287 pre-2022 reference instances.
- 0 pending currency-review reference instances.
- Historical/superseded sources are explicitly classified in the source audit.

The CMC validator still prints 287 generic pre-2022 age warnings. Those are not 287 unresolved currency-review items: the CMC reference audit currently records zero pending currency-review instances. Continue to inspect source dispositions in context; age alone does not establish supersession.

## 6. Application functionality and regression

The following functionality is implemented and covered by the current browser regression:

- Clickable subject rows and a separate subject-detail screen with a start-question action.
- Subject question selection and return navigation across FNP-C, FNP-BC, CMC, and Barkley.
- Removal of the inherited content-plan/status banner elements covered by the browser assertions.
- Certification selector works from the study home screen; the selector is intentionally disabled during an active quiz/mock session to prevent changing certification mid-session, and is restored when the session ends.
- Graphite & Ice Blue styling and visible top-right theme toggle.
- Dark-mode preference persists after refresh.
- Question loading, answer feedback, progress, and storage-failure handling.
- Four-certification and mobile production smoke checks.

Latest CI run `51487903964` completed successfully:
- Unit/structural/reference/review-inventory checks: passed.
- Real-browser regression: passed, including the new dark-mode persistence and AANPCB/ANCC selector-switching assertions.
- Cross-certification browser/storage-failure smoke tests: passed.
- Production-hosted smoke tests for FNP, CMC, Barkley, and mobile layout: passed.
- Test totals: 158 passed, 0 failed, 0 skipped.

Latest production deployment `dep-dcm7qn3l550s73ec8r2g` is live on the authorized branch. The deployment commit is `d277131279b2cf216cfc1a8e9ac01bcdc7a3b5de`.

## 7. Remaining work — do not mark complete prematurely

1. Recover the full 13-category source records behind the historical 1,104 count and reconcile all 18 records.
2. Resolve the WHP 135-versus-136 difference and the exact lineage of `FNP-RI-1019` / `FNP-PH-0031`.
3. Complete the post-correction global duplicate/overlap screen and retain explicit manual adjudication for any similarity candidates.
4. Recover the original 13-category source records behind the historical 1,104 count and reconcile the 18-question difference.
5. Resolve the WHP 135-versus-136 lineage, including historical `FNP-RI-1019` and `FNP-PH-0031`, without changing stable IDs until source identity and progress dependencies are verified.
6. Re-run the full test suite and live production verification after the overlap closeout changes.

## 8. Deferred work and protection

- Supabase email activation remains deferred until the user's separate setup session.
- Do not modify `main`, `feat/fnp-question-bank-foundation`, or the separate `xtool` repository.
- All further authorized changes remain on `feat/barkley-prep-foundation`.
- Do not claim the expanded question-level audit is complete while any register remains `FURTHER_REVIEW_REQUIRED`.
