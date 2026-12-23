# PrepEd — Current Project Status

**Status date:** 2026-12-23  
**Production branch:** `feat/barkley-prep-foundation`  
**Production commit:** `fb5730b98ff31ea74bb84b344ade59350547bbd0`  
**Render service:** `srv-dcils7vavr4c73ceo200`  
**Production URL:** https://preped.onrender.com/fnp.html

## Production deployment

The integration work from PR #5 has been squash-merged into `feat/barkley-prep-foundation` and deployed. Render reports deployment `dep-dcm1a50ae00c73atu380` as **live**, built from commit `e8b349746ba3ba8de66fecab5e7f1cd14a8f31d5`.

The production interface now removes the legacy Content Plan panel and target/actual count rows across all four certifications, removes the inherited 36-card placeholder catalog, and provides real clickable subject sections. Selecting a subject opens a separate subject-detail screen; questions begin only after the learner selects **Start subject questions**. Subject-specific session position is retained when navigating back. Certification switching and the nine existing study modes remain available.

Render confirms the deployment is live. A separate hosted-browser run against the public production URL is still outstanding because the execution environment could not resolve the public host during the last attempt. CI Chromium regression passed on the exact production commit; this is not being represented as a hosted production browser test.

## Supported certification products

| Certification | Current question inventory |
|---|---:|
| AANPCB FNP-C | 1,086 shared FNP questions |
| ANCC FNP-BC | 1,086 shared FNP questions, independently mapped |
| AACN CMC | 1,026 |
| Barkley Prep | 550 |

AANPCB and ANCC share the FNP question records but retain separate eligibility rules, blueprint mappings, exam configurations, and progress namespaces. CMC and Barkley use separate banks.

## FNP question bank

The production FNP bank contains **1,086 unique questions** in the canonical master file, with 13 synchronized category shards:

| Category | Actual |
|---|---:|
| Cardiovascular | 128 |
| Respiratory and Infectious Disease | 84 |
| Endocrine, Metabolic, and Hematology | 96 |
| Gastrointestinal and Hepatobiliary | 102 |
| Women's Health, Pregnancy, and Pediatrics | 135 |
| Neurology and Psychiatry | 84 |
| Musculoskeletal and Rheumatology | 75 |
| Renal and Genitourinary | 84 |
| Dermatology and HEENT | 74 |
| Geriatrics, Prevention, Professional Practice, and Mixed Cases | 41 |
| Advanced Pharmacology and Medication Safety | 58 |
| Integrated Multisystem Cases | 59 |
| Population Health, Screening, and Prevention | 66 |
| **Total** | **1,086** |

All 1,086 records currently carry `reviewStatus: clinically_reviewed`, representing the completed editorial review state. This is separate from independent clinical sign-off and release approval. Current metadata reports zero draft, pending-review, or needs-revision records.

### Count reconciliation still open

- The canonical master file, all 13 category shards, and coverage inventory reconcile to **1,086 unique IDs**. The app loads data/fnp/questions.json; category shards are regenerated from it by npm run sync:fnp-shards and are checked for exact parity.
- The older user-supplied total of **1,104** is 18 higher. Those 18 additional source IDs have not been established in the accessible source material; no records were fabricated or added to force the historical total.
- WHP currently contains **135** records. The transfer mappings are present and regression-tested: `FNP-RI-1019 → FNP-WHP-0135`, `FNP-PH-0031 → FNP-WHP-0136`, pregnancy pyelonephritis → `FNP-WHP-0137`, and tamoxifen/CYP2D6 → `FNP-WHP-0138`. The prior requested WHP total of 136 is one higher than the current category file and remains subject to source-list reconciliation.
- The older 1,084 count is independently confirmed by the Library archive FNP questions.zip: 1,084 records and 1,084 unique IDs across 13 categories. It is a prior snapshot, not the current inventory. That archive contains the original FNP-RI-1019 and FNP-PH-0031 records now mapped to WHP-0135 and WHP-0136.

AANPCB FNP-C and ANCC FNP-BC blueprint mappings remain separate and preserved.

## CMC question bank and archive provenance

CMC contains **1,026 unique sequential IDs** (`CMC-0001` through `CMC-1026`) across 21 primary JSON batches. The uploaded `CMC Question Bank.zip` contains 1,025 unique primary archive IDs plus 24 supplemental seed rows that collide with primary IDs. Nine seed rows have different stems; the other 15 share stems but differ in other fields. The learner adapter and validation suite load only the 21 primary batches, so supplemental seeds cannot silently overwrite final records. Primary batch records are canonical; seed files are historical provenance.



The 2026-12-23 overlap review found zero exact-stem duplicate pairs. The initial 15 heuristic candidates were manually reviewed; CMC-0325 was revised to separate post-defibrillation management from the initial shock question CMC-0089. The latest CI artifact reports 14 remaining candidates, none exact-stem duplicates, and no longer flags CMC-0089/CMC-0325. The 14 remaining pairs are documented as complementary clinical objectives in docs/cmc-objective-overlap-review-2026-12-23.md.

The connected GitHub installation returns HTTP 404 for `RancorHunter/CMC-Question-Transfer`. The uploaded archive supports the source count and collision audit, but the separate repository's commit history and exact repository-level diff remain inaccessible.

## Reference currency inventories

| Bank | Reference instances | Normalized URL groups | Pre-2022 instances | Pending groups / instances |
|---|---:|---:|---:|---:|
| FNP | 1,269 | 769 | 315 | 0 / 0 |
| CMC | 1,161 | 358 | 287 | 0 / 0 |

Both audits report zero missing publication years and zero missing URLs. Older sources were evaluated against their specific question objectives; age alone was not treated as proof of supersession.

## Application architecture and study modes

PrepEd remains a static HTML/CSS/JavaScript application. Its nine shared study modes are Question of the Day, Quick 10, Timed Quiz, Missed Questions, Weakest Subject, Build Your Own, Level Up, Mock Exam, and Concept Quiz.

## Supabase and passwordless accounts

The Supabase project is provisioned under THE BUCKY on the free tier (**$0/month**), project reference `ljawmtymhkdqgbkudzmi`, region `us-east-1`. The `public.user_progress` table, owner-scoped RLS policies, grants, and update trigger are applied. The client uses the publishable key only; no service-role key is exposed.

Passwordless magic-link sign-in and cloud progress sync are implemented. Production activation is intentionally paused for the user's later setup session: Site URL, redirect allow-list, SMTP configuration, and a real email-delivery/sign-in test remain. Until those settings are completed, local browser progress remains available and production email sign-in is unverified.

## Current QA

On exact production commit `fb5730b98ff31ea74bb84b344ade59350547bbd0`, GitHub Actions run **51410130017** completed successfully:
- **152 tests passed**
- **0 failed**
- **0 skipped**
- FNP and CMC structural, ID, reference, rationale, and domain-count checks passed.
- Objective-overlap and clinical-review inventory artifacts generated.
- Chromium browser regression passed.

The successful Chromium regression is a CI browser test against the checked-out application build. A hosted production browser pass remains outstanding until the public Render host is reachable from the execution environment.

## Remaining external or reconciliation tasks

1. Reconcile the 18-question difference between the historical 1,104 snapshot and the current 1,086 unique-ID bank using original source records.
2. Reconcile the one-question WHP difference (current 135 versus prior expected 136) against the original source list.
3. Perform a hosted production browser pass when the execution environment can reach the public Render host.
4. Resume Supabase email activation when the user is ready to configure Site URL, redirects, and SMTP.
5. Revisit the CMC transfer repository comparison if GitHub access to that repository becomes available.

The protected `main` and `feat/fnp-question-bank-foundation` branches and the separate `xtool` repository have not been modified.
