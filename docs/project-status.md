# PrepEd — Current Project Status

**Status date:** 2026-12-23  
**Production branch:** `feat/barkley-prep-foundation`  
**Production app commit:** `4912e7de19463df1840ba4380e1ee419d43e052a`  
**Render service:** `srv-dcils7vavr4c73ceo200`  
**Production URL:** https://preped.onrender.com/fnp.html

## Production deployment

The integration work from PR #5 has been squash-merged into `feat/barkley-prep-foundation` and deployed. Render reports deployment `dep-dcm3dqtbedkc73eo8o9g` as **live**, built from app commit `4912e7de19463df1840ba4380e1ee419d43e052a`.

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

- The current canonical master, all 13 category shards, and coverage inventory reconcile to **1,086 unique IDs**.
- Two independent prior snapshots (Library `FNP questions.zip` and `PrepEd.zip`) each contain **1,084 records / 1,084 unique IDs**. The current bank has 1,086 records.
- No 1,104-record source archive or repository snapshot was found. The historical category-count snapshot sums to 1,104, but does not reconcile to the recovered source archives. The 18-record difference is not a verified list of missing IDs; no questions were fabricated to force the count.
- The Dec 20 WHP source transcript contains 134 numbered IDs for questions 951–1084, but 39 repeated stem pairs (IDs WHP-0056–0094 recur as WHP-0096–0134), leaving 95 distinct stems in that sequence. It cannot be treated as 134 unique WHP questions.
- Current WHP count is **135**, confirmed by the master, shard, and metadata. `FNP-RI-1019 → FNP-WHP-0135` and `FNP-PH-0031 → FNP-WHP-0136` are present. The earlier expected count of 136 is not supported by a 136-record unique source list. Two older WHP items (bronchiolitis and adolescent acne) are not retained as WHP records; their learning objectives are represented in Respiratory/Infectious and Dermatology/HEENT, respectively. No unrelated question was moved to force 136.
- The current WHP bank includes `FNP-WHP-0095`, a menopausal vasomotor-symptom question found in the later source transcript but absent from the older 1,084-record ZIP.

See `docs/fnp-reconciliation-audit-2026-12-23.md` for the detailed source and structural audit.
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

On app commit `4912e7de19463df1840ba4380e1ee419d43e052a`, GitHub Actions run **51437400334** completed successfully:

- **152 automated tests passed**
- **0 failed**
- **0 skipped**
- Question-bank validation, reference checks, clinical-review inventory, FNP/CMC overlap artifacts, and blueprint/domain checks passed.
- Full Chromium browser regression passed, including AANPCB FNP-C, ANCC FNP-BC, AACN CMC, Barkley Prep, subject-specific screens, explicit Start, question feedback, mock-exam scoring, progress isolation, session recovery, and mobile layout.
- Expanded CI preview smoke passed for all four certifications and added storage-failure handling, dark/light theme persistence, keyboard navigation, and checks that obsolete status/bank-loaded/draft banners remain absent.

The browser scripts run against the CI-local static preview. They do not constitute a live browser session against the public Render URL. The separate production URL check remains blocked by DNS resolution in the execution environment.
## Remaining external or reconciliation tasks

1. The historical 1,104 total remains unsupported by a recoverable 1,104-record source file; the 18 excess IDs have not been identified. The source evidence and duplicate-transcript analysis are documented.
2. Perform a hosted production browser pass when the execution environment can resolve the public Render host. Render currently reports the app deployment live.
3. Resume Supabase email activation only during the user's setup session: Site URL, redirect allow-list, SMTP, and real delivery/sign-in test remain intentionally deferred.
4. Revisit the CMC transfer repository comparison if GitHub access to `RancorHunter/CMC-Question-Transfer` becomes available; the connected GitHub installation currently returns HTTP 404.

The WHP 135-versus-136 issue is reconciled: 135 is the verified unique current category count, and no evidence supports adding a 136th record. The latest CI/browser regression is complete and passing.

The protected `main` and `feat/fnp-question-bank-foundation` branches and the separate `xtool` repository have not been modified.
