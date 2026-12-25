> **Current-state correction — 2026-12-25:** The dated inventory, branch, commit, and question totals in the historical tracker below are superseded. The authoritative production branch is `Unified-PrepEd-release`, currently deployed at `849b27aba8a8b02d851b24ba316ae6ccc70518c0`. Current bank totals are FNP 1,093 (shared by FNP-C/FNP-BC), AACN CMC 1,030, and Barkley 553 — 2,676 unique question records across the three banks. Current item-level registers cover all records: FNP 1,093 (1,080 approved, 13 corrected), CMC 1,030 approved, and Barkley 553 (550 corrected/verified, 3 verified without changes); each register reports zero further-review items. Current FNP and CMC reference audits report zero pending currency-review items. See [the current production-readiness baseline](production-readiness-current.md) and the authoritative registers under `data/audits/`.
>
> The remainder of this file is retained as historical audit provenance and must not be read as the current production inventory or branch status.
>
> ---
>
# Four-certification individual content audit — authoritative closeout tracker

**Last reconciled:** 2026-12-24  
**Repository:** RancorHunter/PrepEd  
**Authorized branch:** `feat/barkley-prep-foundation`  
**Latest verified application-content commit:** `971bb271dc4fc2b8db222fe8b0882308d9e0b7bf`  
**Verified production deploy for that application-content commit:** `dep-dcm9ebbbc2fs73bodsl0` — live  
**Latest verified full CI/browser run:** `51504256681` (run 3397) — success; 161 unit tests passed, 0 failed, 0 skipped; real-browser and production-hosted browser smoke steps passed

This file is the single persistent closeout tracker. Update this document and the three individual audit registers as actual question-level work is completed. Do not recreate audit registers, repeat completed checks, or infer completion from prior status labels.

## 1. Authoritative bank inventory

| Certification view | Questions in view | Unique underlying bank |
|---|---:|---:|
| AANPCB FNP-C | 1,086 | Shared FNP bank |
| ANCC FNP-BC | 1,086 | Shared FNP bank |
| AACN CMC | 1,026 | 1,026 |
| Barkley Prep | 553 | 553 |
| **View entries / unique total** | **3,760** | **2,671** |

FNP content is audited once per unique question; AANPCB and ANCC blueprint applicability is assessed separately.

Current FNP category counts (sum 1,086): cardiovascular 128; respiratory/infectious 84; endocrine/metabolic/hematology 96; gastrointestinal/hepatobiliary 102; women's health/pregnancy/pediatrics 135; neurology/psychiatry 84; musculoskeletal/rheumatology 75; renal/genitourinary 84; dermatology/HEENT 74; geriatrics/prevention/professional/mixed 41; advanced pharmacology/medication safety 58; integrated multisystem 59; population health/screening/prevention 66.

## 2. Expanded individual-audit registers

The three authoritative expanded registers cover every unique source question:

- `data/audits/fnp-individual-audit-register-v2.json` — 1,086 shared FNP questions, with separate AANPCB and ANCC mapping fields. The earlier `fnp-individual-audit-register.json` is a superseded draft and is retained only for provenance.
- `data/audits/cmc-individual-audit-register.json` — 1,026 CMC questions.
- `data/audits/barkley-expanded-audit-register.json` — 553 Barkley questions, preserving the earlier audit evidence.

**Current expanded-audit disposition:**

| Bank | Approved | Corrected in expanded audit | Further review required |
|---|---:|---:|---:|
| Shared FNP | 1,073 | 13 | 0 |
| AACN CMC | 1,026 | 0 | 0 |
| Barkley Prep | 3 | 550 | 0 |
| **Unique questions** | **2,099** | **563** | **0** |

The reconciled FNP v2 register records 1,076 approved and 13 corrected questions, with 0 further review required. CMC records 1,029 approved; Barkley records 550 corrected and 3 approved. All 2,671 unique questions across the three banks therefore have an individual expanded-audit disposition. These are question-audit outcomes, not external independent release approvals.

Prior evidence retained:
- FNP: `data/audits/fnp-individual-audit-register-v2.json` is authoritative: 1,073 `APPROVED`, 13 `CORRECTED`, 0 further review required. It reconciles 976 unchanged questions to prior item-by-item review evidence and records 110 expanded individual reviews, including 13 corrected records. AANPCB and ANCC mappings are separately verified for all 1,086.
- CMC: 1,029/1,029 are `APPROVED` in the expanded register. The register reconciles 1,025 questions to the sequential individual evidence-based batch reviews and records a new individual expanded audits for CMC-1027 through CMC-1029; all records include question-level evidence and no outstanding issues.
- Barkley: 550 are `CORRECTED` and 3 new questions are `APPROVED` in the expanded register. Each record is reconciled to its prior individual audit ledger, with explicit expanded-criteria evidence, corrections, and no outstanding issues.

## 3. Audit lifecycle and inventory correction

Commit `454b44e45d933c2d99a115ea39acd372399b5879` corrected the FNP inventory so editorial review and independent clinical review/release approval are reported separately.

Current FNP lifecycle:
- Editorially reviewed: 1,086.
- Editorial review queue: 0.
- Independently approved for release: 0.
- Pending independent clinical review/release approval: 1,086.

The inventory now records these separately in `data/clinical-review-inventory.json`. A zero editorial queue must not be interpreted as zero questions awaiting independent review or release approval.

## 4. Historical FNP count and WHP reconciliation

**Resolved: the exact 1,104-question historical master and the full 20-record duplicate archive have been recovered.**

- Source master: commit `f1d370febc16faa12d839def6a3517624c24d37e` — 1,104 records and 1,104 unique IDs.
- Duplicate-removal commit: `b709d673370eab97796a62e6a066f4202beeda50` — 20 original duplicate records removed; the complete original records are preserved in `data/fnp/source-archive/fnp-duplicate-records-removed-2026-12-21.json`.
- Current master: 1,086 unique records = 1,104 − 20 archived duplicates + 2 later active records. Of the 20 archived records, 19 remain excluded because their objectives are represented by retained questions; `FNP-WHP-0135` was reintroduced under the same ID. The other later active record is `FNP-WHP-0095`, a distinct nonhormonal menopause-treatment question.

| Category | Historical 1,104 | Current 1,086 | Net change |
|---|---:|---:|---:|
| Cardiovascular | 130 | 128 | −2 |
| Respiratory / Infectious | 85 | 84 | −1 |
| Endocrine / Metabolic / Hematology | 100 | 96 | −4 |
| Gastrointestinal / Hepatobiliary | 104 | 102 | −2 |
| Women's Health / Pregnancy / Pediatrics | 136 | 135 | −1 |
| Neurology / Psychiatry | 84 | 84 | 0 |
| Musculoskeletal / Rheumatology | 75 | 75 | 0 |
| Renal / Genitourinary | 84 | 84 | 0 |
| Dermatology / HEENT | 74 | 74 | 0 |
| Geriatrics / Prevention / Professional / Mixed | 44 | 41 | −3 |
| Advanced Pharmacology / Medication Safety | 58 | 58 | 0 |
| Integrated Multisystem | 60 | 59 | −1 |
| Population Health / Screening / Prevention | 70 | 66 | −4 |
| **Total** | **1,104** | **1,086** | **−18** |

**WHP is resolved at 135 active questions, not 136.** The historical 136 count lost two net active records after duplicate cleanup: `FNP-WHP-0040` (infant bronchiolitis) is represented by `FNP-RI-0918`, and `FNP-WHP-0046` (adolescent acne) is represented by `FNP-DH-0019`. The third removed WHP record, `FNP-WHP-0135`, was reintroduced under its original ID for first-season infant RSV immunoprophylaxis. The later unique `FNP-WHP-0095` menopause item brings the active WHP count to 135. A WHP ID suffix is a stable identifier, not a promise that the active category contains that many records.

The source ZIP reassignment lineage is verified: `FNP-RI-1019` (infant RSV prevention) → `FNP-WHP-0135`; `FNP-PH-0031` (preeclampsia prevention) → `FNP-WHP-0136`. Both current IDs exist with the intended content. Current `FNP-WHP-1026` retains the historical WHP-0134 identity/content mapping; no ID renumbering is needed.

The complete per-record retained-equivalent mapping for all 20 archived records is documented in `docs/fnp-reconciliation-audit-2026-12-23.md`. No question was added merely to force historical counts.

## 5. Reference-audit evidence retained

FNP:
- 1,086 questions.
- 1,274 reference instances.
- 775 unique normalized URLs.
- 315 pre-2022 reference instances.
- 0 pending currency-review reference instances.
- 8 superseded sources explicitly classified in the audit.

CMC:
- 1,026 questions.
- 1,164 reference instances.
- 361 unique normalized URLs.
- 284 pre-2022 reference instances.
- 0 pending currency-review reference instances.
- Historical/superseded sources are explicitly classified in the source audit.

The CMC validator now links each pre-2022 reference to its completed source-currency record: 284/284 matched, 0 unresolved. Age alone is not treated as supersession, and the previous generic age-warning flood has been removed. The validator also reconciles the 1,164 reference instances and 361 normalized URLs against the root inventory.

## 6. Duplicate and objective-overlap closeout

- FNP: 0 exact normalized-stem duplicate groups; 1 similarity candidate manually reviewed as distinct objectives (`FNP-CV-1016` SGLT2 initiation versus `FNP-RGU-0036` finerenone add-on after ACEi plus SGLT2); 0 unresolved candidates.
- CMC: 0 exact-stem duplicate pairs; 14 remaining heuristic candidates were individually reviewed and retained as distinct clinical decisions. The previously too-similar CMC-0089 / CMC-0325 pair was revised and no longer appears in the candidate list.
- Barkley: 0 exact normalized-stem duplicates; 7 high-similarity candidates manually reviewed, with 2 revised to distinct objectives and the remaining 5 retained as distinct.

The FNP automated overlap script now requires explicit manual adjudication for heuristic candidates; a candidate is not treated as unresolved merely because a lexical similarity threshold was crossed.

## 7. Application functionality and regression

The following functionality is implemented and covered by the current browser regression:

- Clickable subject rows and a separate subject-detail screen with a start-question action.
- Subject question selection and return navigation across FNP-C, FNP-BC, CMC, and Barkley.
- Removal of the inherited content-plan/status banner elements covered by the browser assertions.
- Certification selector works from the study home screen; the selector is intentionally disabled during an active quiz/mock session to prevent changing certification mid-session, and is restored when the session ends.
- Graphite & Ice Blue styling and visible top-right theme toggle.
- Dark-mode preference persists after refresh.
- Question loading, answer feedback, progress, and storage-failure handling.
- Four-certification and mobile production smoke checks.

Latest full GitHub Actions run `51504256681` (run 3397) completed successfully:
- Unit/structural/reference/review-inventory checks: passed.
- Real-browser regression: passed, including the new dark-mode persistence and AANPCB/ANCC selector-switching assertions.
- Cross-certification browser/storage-failure smoke tests: passed.
- Production-hosted smoke tests for FNP, CMC, Barkley, and mobile layout: passed.
- Test totals: 161 passed, 0 failed, 0 skipped.

The run on commit `971bb271dc4fc2b8db222fe8b0882308d9e0b7bf` completed all steps successfully: the 161-test suite (161 passed, 0 failed, 0 skipped), FNP and CMC overlap artifact generation, real-browser regression, cross-certification browser/storage-failure smoke, and production-hosted browser smoke against `https://preped.onrender.com`. The Render deployment `dep-dcm9ebbbc2fs73bodsl0` for the same application-content commit is live.

## 8. Remaining work

No independently actionable content-audit, historical-count, WHP-numbering, overlap-screen, or application-regression items remain open. Supabase email activation remains deliberately deferred to the user's separate setup session.

## 9. Deferred work and protection

- Supabase email activation remains deferred until the user's separate setup session.
- Do not modify `main`, `feat/fnp-question-bank-foundation`, or the separate `xtool` repository.
- All further authorized changes remain on `feat/barkley-prep-foundation`.
- All three authoritative individual audit registers now show zero `FURTHER_REVIEW_REQUIRED` questions.


## 2026-12-24 original-question expansion update

Added three original, current-guideline-based questions to the shared FNP-C/FNP-BC bank, three to CMC, and three to Barkley Prep. The resulting unique-bank inventories are FNP 1,089, CMC 1,029, and Barkley 553 (2,671 unique questions; 3,760 certification-view entries). Each addition has an individual audit-register entry, subject/domain mapping, four choices, answer rationale, three distractor explanations, clinical pearl, and source references. This expansion branch has not yet completed CI/browser regression and has not been deployed; prior baseline test/deployment results do not validate these new additions.
