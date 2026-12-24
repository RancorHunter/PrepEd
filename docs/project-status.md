# PrepEd — Current Project Status

**Current baseline:** 2026-12-24  
**Production branch:** `Unified-PrepEd-release`  
**Production commit:** `40fc60c07d978e70af5bbf0f19f30efcd3d99585`  
**Render service:** `srv-dcils7vavr4c73ceo200`  
**Production URL:** https://preped.onrender.com/fnp.html

## Current release baseline — supersedes the historical snapshot below

The unified release is the authoritative production branch. Render is configured to deploy this branch with the `checksPass` gate; the live deployment is commit `40fc60c07d978e70af5bbf0f19f30efcd3d99585`. The deployment is live. The production service is a static site built with `npm run check && npm run build:static`, publishing `dist`. This audit's release-candidate branch is separate and must not be deployed or merged without approval.

Current question-bank inventory: FNP-C/FNP-BC share 1,093 questions; AACN CMC has 1,030; Barkley Prep has 553. The FNP banks have separate certification mappings and progress namespaces. CMC and Barkley have separate banks, exam behavior, and progress namespaces.

The existing nine study modes are shared across the four certification views. The current CI suite is defined by `npm run check`, `npm run test:browser`, and `npm run test:preview-smoke`. The latest recorded production-commit workflow run is 51637563947 and completed successfully. This establishes CI success for that commit, not a live browser session against the public Render URL.

The public production host could not be fetched through the available browser/web execution environment during this audit. Render confirms the deployment is live, but direct production browser acceptance remains separately unverified until an environment can reach the public endpoint.

Supabase email/SMTP activation remains intentionally deferred. No authentication configuration or production environment variables are changed by this audit.

---

## Historical project snapshot — 2026-12-23 (superseded)

**Status date:** 2026-12-23  
**Production branch:** `feat/barkley-prep-foundation`  
**Production app commit:** `b88407bb1bd8206058c329b205464d74124e093d`  
**Render service:** `srv-dcils7vavr4c73ceo200`  
**Production URL:** https://preped.onrender.com/fnp.html

## Production deployment

The integration work from PR #5 has been squash-merged into `feat/barkley-prep-foundation` and deployed. Render confirms the current production branch deployment is **live**. The application code in production is commit `b88407bb1bd8206058c329b205464d74124e093d`; the latest status-only commit changes documentation, not runtime assets.

The production interface now removes the legacy Content Plan panel and target/actual count rows across all four certifications, removes the inherited 36-card placeholder catalog, and provides real clickable subject sections. Selecting a subject opens a separate subject-detail screen; questions begin only after the learner selects **Start subject questions**. Subject-specific session position is retained when navigating back. Certification switching and the nine existing study modes remain available.

Render confirms the deployment is live. CI Chromium regression and the expanded cross-certification browser/storage/theme smoke tests passed against the checked-out production app build. A separate browser run against the public Render URL remains outstanding: both web access and the container currently fail DNS resolution for `preped.onrender.com`. CI preview verification is not being represented as a hosted production browser test.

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

### Count reconciliation

- The historical 1,104-question master is recovered at commit `f1d370febc16faa12d839def6a3517624c24d37e` (1,104 records / 1,104 unique IDs).
- Commit `b709d673370eab97796a62e6a066f4202beeda50` removed 20 confirmed duplicates, leaving 1,084 active records. The 20 original records are now preserved in `data/fnp/source-archive/fnp-duplicate-records-removed-2026-12-21.json`.
- The current master is 1,086 unique IDs: 1,104 − 20 archived duplicate records + 2 later active records (WHP-0135 reintroduced after the duplicate pass and WHP-0095, the later unique menopause item). The archive retains the original versions; WHP-0135 is active again as the infant RSV item.
- The old metadata at the duplicate-removal commit remained stale at 1,104 / WHP 136; the subsequent cleanup branch corrected the active inventory.
- Current WHP count is **135**, verified by the master, shard, and metadata. The historical 1,084-record ZIP contains the infant RSV and preeclampsia-prevention records as `FNP-RI-1019` and `FNP-PH-0031`; the 1,104-record master and current bank carry those same learning items as `FNP-WHP-0135` and `FNP-WHP-0136`, respectively. Both are included in the current 135. The 136 historical WHP count reconciles as 136 − 3 duplicate WHP records + 2 later active records (WHP-0135 reintroduced and WHP-0095 added) = 135. WHP-0040 (bronchiolitis) and WHP-0046 (adolescent acne) remain excluded because their objectives are represented in Respiratory/Infectious and Dermatology/HEENT. WHP-0135's overlap with WHP-1025 is resolved by revising WHP-1025 to a distinct 2026–2027 second-season RSV objective.
- The Dec 20 source transcript contains 134 numbered WHP entries; prior content-level reconciliation found 38 repeated stem pairs and one same-stem pair (WHP-0076/WHP-0116) that tests distinct objectives, leaving 96 distinct learning objectives. Two unique source items were added as WHP-0137/0138; 18 additional WHP items were later added as WHP-0139–0156.

See `docs/fnp-reconciliation-audit-2026-12-23.md` and `data/fnp/source-archive/fnp-duplicate-records-removed-2026-12-21.json` for the full provenance and 20 recovered records.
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

On app commit `b88407bb1bd8206058c329b205464d74124e093d`, both GitHub Actions runs **51438952641** (push) and **51438963788** (pull request) completed successfully:

- **152 automated tests passed**
- **0 failed**
- **0 skipped**
- Question-bank validation, reference checks, review inventory, FNP/CMC overlap artifacts, blueprint/domain checks, and static build passed.
- Full Chromium browser regression passed for AANPCB FNP-C, ANCC FNP-BC, AACN CMC, and Barkley Prep, including subject detail, explicit Start, question feedback, mock-exam scoring, progress isolation, session recovery, and mobile layout.
- Expanded CI-local preview smoke passed for all four certifications and added storage-failure handling, dark/light theme persistence, keyboard navigation, and checks that obsolete status, bank-loaded, and draft-status banners remain absent.

The browser tests run against the CI-local static preview. They do not constitute a live browser session against the public Render URL. A separate production URL check remains blocked because the execution environment cannot resolve `preped.onrender.com` via DNS. Render nevertheless reports the app-bearing deployment above as live.
## Remaining external or reconciliation tasks

1. The 1,104 historical source master and all 20 duplicate-removal records have been recovered and archived. The current 1,086 count reconciles exactly.
2. Perform a hosted production browser pass when the execution environment can resolve the public Render host. Render currently reports the app deployment live.
3. Resume Supabase email activation only during the user's setup session: Site URL, redirect allow-list, SMTP, and real delivery/sign-in test remain intentionally deferred.
4. Revisit the CMC transfer repository comparison if GitHub access to `RancorHunter/CMC-Question-Transfer` becomes available; the connected GitHub installation currently returns HTTP 404.

The WHP 135-versus-136 issue is reconciled by the historical duplicate-removal and later-addition record; 135 is the verified current count. The latest CI/browser regression is complete and passing.

The protected `main` and `feat/fnp-question-bank-foundation` branches and the separate `xtool` repository have not been modified.


## 2026-12-24 question expansion

The separate branch `feat/certification-question-expansion-2026-12` adds 3 original FNP questions (shared by FNP-C and FNP-BC), 3 CMC questions, and 3 Barkley Prep questions. Current bank totals on that branch: FNP 1,089; CMC 1,029; Barkley 553. CI and browser regression for the expanded inventory are pending; the branch has not been deployed. Supabase email activation remains deferred.

## Unified production release reconciliation — 2026-12-24

- PR #7 (original FNP/CMC/Barkley expansion and candidate-research report) was merged into `Unified-PrepEd-release` without force-pushing or changing `main`.
- The FNP master bank reconciles to **1,093 unique questions**: the 1,092-question expansion plus the previously preserved unified-branch item `FNP-GPP-1087`. The master, category shard, metadata, coverage inventory, individual audit register, clinical-review inventory, and reference audit were reconciled to the same total.
- FNP reference inventory now reconciles to 1,285 reference instances across 783 normalized URLs; 316 pre-2022 instances remain classified for currency tracking, with no pending currency-review queue.
- CMC is at 1,030 questions; Barkley Prep is at 553. Their updated question, audit, blueprint, and reference artifacts are included.
- The existing Render production service remains attached to `Unified-PrepEd-release`, with auto-deploy gated on successful checks. The release validation workflow is being run against the merged branch before deployment.
- CMC source-domain reconciliation after the merged batch-019 revision: Cardiovascular 207; Non-Cardiovascular 211; Therapeutic Interventions 460; Monitoring and Diagnostics 152 (1,030 total). The CMC blueprint and coverage assertion now match these source records.
- Release regression follow-up: the AANPCB source verification date, FNP individual-audit approval tally, and CMC cardiovascular subject count assertions were reconciled to the actual source records.
- Merged-release CI passed on 2026-12-24 (161 unit tests, real-browser regression, and cross-certification/storage-failure smoke checks). Render deployed commit `205f73e8ef833756478946086d0734f950c883de` successfully; a separate post-deployment production-browser smoke run is now being triggered against that live version.
- Legacy branch retirement: `feat/barkley-prep-foundation` is no longer the Render production source and has been removed from release-workflow push/PR triggers. It remains intact as a historical branch because the connected GitHub API exposes no branch-delete operation; no history was rewritten. `feat/fnp-question-bank-foundation` remains untouched.
