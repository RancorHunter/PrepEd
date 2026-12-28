> **Historical status snapshot:** This document's original status date and production branch/commit/counts are superseded. As of 2026-12-25, production is `Unified-PrepEd-release` at `849b27aba8a8b02d851b24ba316ae6ccc70518c0`, deployed live on Render. Current inventories are FNP 1,093, AACN CMC 1,030, and Barkley 553. The active repository ruleset protects the release branch and requires the `validate` GitHub Actions check with strict up-to-date enforcement. Current verified facts and remaining acceptance items are maintained in [production-readiness-current.md](production-readiness-current.md). Retain the dated material below as historical provenance; do not use it as the current release status.
>
> ---
>
# PrepEd — Current Project Status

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


## Weekly repository audit — 2026-12-28

Audit basis: production-source branch snapshot `Unified-PrepEd-release` at `2a20d4f35d9a7208057b4262e7f86d3387004624`. This audit report is committed on a separate non-production documentation branch; it does not change the production ref.

### Repository and CI state

- Default branch: `main`, head `67db8caa8bc971cc13aaf143d5ab52f5a9f23b63`.
- Production-source branch: `Unified-PrepEd-release`, head `2a20d4f35d9a7208057b4262e7f86d3387004624`.
- Latest completed question-bank validation on that exact production-source head: [run 51826145246](https://github.com/RancorHunter/PrepEd/actions/runs/51826145246), conclusion **success**. Its validation job completed all 24 steps successfully, including question/reference/review-inventory/unit checks, FNP and CMC overlap artifact generation, Chromium installation, WCAG 2.1 AA audits, real-browser regression, cross-certification/storage-failure smoke, production-hosted acceptance smoke, live production wait, and production-hosted browser smoke.
- The latest repository-wide Actions activity is dominated by the separate native iOS workstream. Run [52252754817](https://github.com/RancorHunter/PrepEd/actions/runs/52252754817) on `feat/preped-ios-native-foundation` has successful Barkley publisher-link, Swift/content audit, local Supabase lifecycle, and isolated staging-account jobs. Its native app job failed in Apple-platform account/offline-recovery failure-injection; subsequent xtool build, simulator boot/install, launch, and appearance captures were skipped. This is not a failure of the web-app validation run above. No iOS or xtool files were changed in this audit.
- A direct browser open of the Render production and preview URLs was unavailable from the current web retrieval environment. The successful production-hosted browser and accessibility steps in run 51826145246 are the available verified hosted evidence; this report does not claim a new independent browser session outside CI.

### Current source inventories

- **FNP-C:** 1,093 unique source questions in the shared FNP master bank.
- **FNP-BC:** the same 1,093-question master bank, with separate ANCC mapping; it is not a second independently duplicated bank.
- The 13 FNP category shard counts in `data/fnp/metadata.json` sum to 1,093: CV 129; Respiratory/Infectious 85; Endocrine/Metabolic/Hematology 97; GI/Hepatobiliary 102; WHP/Pediatrics 136; Neurology/Psychiatry 84; MSK/Rheumatology 75; Renal/Genitourinary 84; Dermatology/HEENT 76; Geriatrics/Prevention/Professional/Mixed 42; Advanced Pharmacology 58; Integrated Multisystem 59; Population Health 66.
- **AACN CMC:** 1,030 source questions. The four source-domain totals in `data/cmc/blueprint.json` are Cardiovascular 207; Non-Cardiovascular 211; Therapeutic Interventions 460; Monitoring/Diagnostics 152. These are bank counts, not AACN scored-item quotas.
- **Barkley Prep:** 553 source questions in 13 batches; the audit register contains 553 records. Its recorded dispositions are 550 `corrected_and_verified` and 3 `verified_without_changes`. Those are audit-register dispositions, not independent clinician approval.

### Review lifecycle and evidence

- FNP metadata records 1,093 `clinically_reviewed` items, zero queued editorial-review items, and zero `approved_for_release` items. Its allocation status remains `editorial_review_complete_pending_independent_clinical_review_and_release_approval`; all 1,093 remain pending that separate independent clinical review/release approval. The `clinically_reviewed` label must not be interpreted as clinician sign-off.
- CMC inventory records 1,030 `evidence_based_verified` items and zero items in its generated queue. That status is not reinterpreted here as independent clinician approval.
- Barkley review dispositions remain exactly as recorded in its 553-row audit register. No review-status or disposition values were changed.
- FNP has a manual objective-overlap disposition for the currently documented candidate pair; CMC has a manual objective-overlap register that distinguishes complementary clinical decisions from duplicates. The policy remains that similarity candidates are not deleted automatically and exact-stem duplication is a validation failure. No question content or IDs were changed in this audit.
- FNP-C and FNP-BC retain separate official blueprint files and mappings. CMC bank allocations remain separate from official AACN examination weighting.

### Highest-priority remaining work

1. Resolve the Apple-platform failure-injection failure on the native iOS branch before treating simulator validation as complete; keep that work isolated from this web-app audit and do not change xtool without explicit authorization.
2. Continue independent clinician review and release approval for the 1,093 FNP questions; do not promote editorial status values.
3. Complete human adjudication of any newly generated FNP/CMC similarity candidates and maintain the existing question IDs/content unless a documented substantive correction is warranted.
4. Continue publisher-level currentness and clinical-evidence review, especially source locators not directly confirmed by the source owner.
5. Repeat hosted web acceptance after any future application changes; the current production-source head has a successful CI-hosted smoke, but this audit did not make a new deployment.

No question records, answer keys, references, mappings, review-status values, production refs, `main`, `feat/fnp-question-bank-foundation`, `rea`, or `xtool` were modified by this audit.


### Exact CI audit results on the production-source head

The full validation log for run 51826145246 was inspected, not inferred from its green badge:

- Unit tests: **176 passed, 0 failed**.
- FNP overlap screen: **1,093 questions; 0 exact-duplicate groups; 1 similarity candidate; that candidate is manually dispositioned as distinct; 0 unresolved**.
- CMC overlap screen: **1,030 questions; 0 exact-stem pairs; 13 similarity candidates; all 13 manually dispositioned as distinct; 0 unresolved; 0 unmatched manual-review entries**.
- Real-browser checks explicitly loaded and answered questions for AANPCB FNP-C, ANCC FNP-BC, CMC, and Barkley Prep. Hosted preview smoke also passed for all four and mobile layout.
- Accessibility logs report zero violations for the unauthenticated account gate, authenticated learner home, active question view, mobile active question view, session results, and subject detail.
- Production-targeted accessibility and production-hosted browser acceptance steps both completed successfully in the same run.
- The FNP reference audit reconciled to every reference in the 1,093-question bank. The current CMC reference-audit record reports 1,167 reference instances across 1,030 questions, 364 normalized URL groups, and zero pending currency-review groups/instances/source records.

These are CI results on `2a20d4f35d9a7208057b4262e7f86d3387004624`; they do not certify independent clinician approval or resolve any human clinical decisions.


- FNP reference inventory: **1,285 reference instances**, **783 normalized URL groups**, **316 pre-2022 instances**, zero missing publication years, zero missing URLs, and zero pending currency-review groups/instances. Older references have been assigned objective-specific dispositions; age alone is not treated as obsolescence.
