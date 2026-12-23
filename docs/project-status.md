# PrepEd — Current Project Status

**Status date:** 2026-12-23  
**Integration branch:** `chore/fnp-content-plan-integration`  
**Integration PR:** [#5](https://github.com/RancorHunter/PrepEd/pull/5) — open, draft, unmerged  
**Production:** unchanged; no deployment performed.

## Supported certification products

PrepEd currently supports four real products. The inherited 36-card focused-test catalog was placeholder UI from the reverse-engineered shell, not 36 supported certification exams.

| Product | Authored question bank | Current learner availability |
|---|---:|---|
| AANPCB FNP-C | 1,086 shared FNP questions | 1,086 clinically reviewed questions |
| ANCC FNP-BC | 1,086 shared FNP questions | 1,086 clinically reviewed questions, with independent ANCC mapping |
| AACN CMC | 1,026 | 1,026 evidence-based-verified records |
| Barkley Prep | 550 | Separate question bank; records retain draft status |

AANPCB and ANCC share the FNP source bank but use independent blueprint/domain mappings, eligibility rules, exam configurations, and progress namespaces. CMC and Barkley use their own banks and mappings.

## Subject navigation and section sessions

The old certification content-plan panel, including its target/actual count rows, is absent from the integration build across all four certification views. The live production page is still on the older deployment and has not yet received these changes. Each certification now has a subject browser without question-count ratios.

Selecting a subject opens a separate subject detail screen. The integration branch's Playwright suite exercises this click-through and explicit Start action for all 13 FNP subjects, all four CMC domains, and all 15 Barkley subjects. The learner can review the subject name and available-question count, then explicitly choose **Start subject questions**. A back action returns to the subject list. During a section session, the learner can return to the subject screen without discarding the saved session. Each subject maintains its own session and exact question position across subject switching and browser reloads.

- AANPCB FNP-C and ANCC FNP-BC: the shared FNP bank's 13 mapped subjects, using independent certification eligibility.
- AACN CMC: its four blueprint domains.
- Barkley Prep: its 15 subject sections.

The subject browser is separate from the Build Your Own quiz subject selector, which remains available in the study-mode tools.
## CMC inventory

CMC contains 1,026 unique sequential IDs (CMC-0001 through CMC-1026) across 21 batches.

| AACN CMC domain | Questions | Blueprint weight |
|---|---:|---:|
| I. Cardiovascular Conditions | 207 | 21% |
| II. Non-Cardiovascular Conditions | 209 | 21% |
| III. Therapeutic Interventions | 459 | 44% |
| IV. Monitoring and Diagnostics | 151 | 14% |
| **Total** | **1,026** | **100%** |

All 1,026 records are marked `evidence_based_verified` in the current inventory. This is distinct from release approval.

## Reference inventory and currency queue

The authoritative totals below come from the current audit manifests, not older narrative notes. CMC pending source groups are deduplicated across the two question-range shards.

| Bank | Reference instances | Normalized URL groups | Pre-2022 instances | Pending source groups | Pending reference instances |
|---|---:|---:|---:|---:|---:|
| FNP | 1,269 | 769 | 315 | 0 | 0 |
| CMC | 1,161 | 358 | 287 | 0 | 0 |

Both current manifests report zero missing publication years and zero missing URLs. Publication age alone does not establish that a source is obsolete; remaining source groups require question-objective-specific currency checks.

Recent CMC corrections and checks are recorded in `docs/cmc-reference-currency-review-2026-12-22.md` and the CMC audit manifests. The latest full-bank objective-overlap screen found 0 exact-stem duplicates and 15 similarity candidates; all 15 were reviewed as distinct objectives after differentiating two near-duplicate pairs. They include updated guidance for methemoglobinemia, resistant hypertension, coronary CTA, TTP, heat illness, and anaphylaxis; CMC-0038's implantation consensus was also checked against the ESC CIED reference library. Question IDs and answer keys were preserved.

The FNP audit records the replacement of superseded citations, including FNP-WHP-0028's updated cfDNA screening source, the ACOG-endorsed SMFM Consult Series #74. Detailed source history is in `docs/fnp-reference-audit-2026-12-21.md` and `data/fnp/reference-audit-current.json`.

## Application architecture and study modes

The application is a static HTML/CSS/JavaScript application. The selected certification supplies its own content, blueprint mappings, eligibility, exam settings, and progress namespace. The learner interface uses a separate subject-detail screen before a subject-specific question session begins.

The nine shared study modes are:
1. Question of the Day
2. Quick 10
3. Timed Quiz
4. Missed Questions
5. Weakest Subject
6. Build Your Own
7. Level Up
8. Mock Exam
9. Concept Quiz

The integration branch includes certification-specific section navigation and saved progress, question loading, answer selection and rationales, scoring, missed-question handling, bookmarks, mock exams, timers, and certification switching.

## Persistence and account decision

- Anonymous progress continues to use local browser storage until a learner signs in.
- Passwordless email authentication and cloud-progress sync are implemented in the client integration using Supabase Auth magic links and the hosted static-client implicit flow; no password is requested or stored. Background sync merges remote and local progress before saving and also reacts to cross-tab storage changes.
- Supabase project `PrepEd` is provisioned under THE BUCKY on the free tier at **$0/month**, project reference `ljawmtymhkdqgbkudzmi`, region `us-east-1`. The `public.user_progress` table, ownership-scoped RLS policies, grants, and update trigger are applied and verified. Anonymous access is revoked; authenticated users can only SELECT/INSERT/UPDATE their own row.
- `js/supabase-config.js` contains only the project URL and publishable key. No service-role/secret key is exposed.
- Passwordless email magic-link sign-in is implemented for the static client. The client uses the browser-only implicit session flow and default confirmation URL; no password is requested or stored.
- Cloud progress merging is conflict-aware: attempts and exam history merge, active sessions prefer the newest save, bookmarks use per-question change records, and per-key tombstones propagate deletions. A per-browser account marker prevents one learner's local progress from being uploaded to another learner's account; switching accounts restores only the new account's cloud snapshot.
- **Remaining activation:** set the Supabase Site URL to `https://preped.onrender.com`, allow `https://preped.onrender.com/fnp.html` as a redirect, and configure production SMTP. Until those dashboard settings are completed, production email delivery and real sign-in remain unverified. Local progress continues to work. No production deployment has been performed.

## QA and integration state

At integration revision `963546f66c0521d600530313794f3d95e70456c0`, both push and pull-request question-bank validation workflows and the hosted integration-preview smoke workflow completed successfully:
- Question-bank, reference, clinical-review-inventory, blueprint, structural, unit, and browser checks passed.
- **150 Node tests passed; 0 failed, 0 cancelled, 0 skipped.**
- The full Chromium/Playwright learner-workflow regression suite passed, including FNP-C and ANCC subject-button click-through, separate subject-detail screens, explicit Start actions, mapped question loading, absence of legacy Content Plan/36-card/status banners across certifications, section-specific session recovery, certification switching, and study workflows.
- The hosted integration preview at `https://preped-integration-preview.onrender.com/fnp.html` passed smoke checks at revision `963546f66c0521d600530313794f3d95e70456c0` for AANPCB FNP-C, ANCC FNP-BC, AACN CMC, and Barkley Prep: certification switching, bank counts, question loading, answer feedback, subject navigation, and responsive/mobile layout.
- The obsolete FNP Content Plan panel, target/actual ratios, and inherited 36-card placeholder catalog are absent from the integration UI. The subject browser uses real buttons; each opens its own detail screen and requires the learner to press **Start subject questions** before questions begin. The live production page is still the legacy deployment until an authorized merge/deployment.
- Production remains unchanged. PR #5 remains draft and unmerged.
## Outstanding integration prerequisites

1. **CMC source provenance:** the original Library export `CMC Question Bank.zip` contains 1,025 unique sequential IDs (CMC-0001–CMC-1025) across 21 batches. The current integration bank contains 1,026 sequential IDs (CMC-0001–CMC-1026), preserving every source ID and adding CMC-1026. The connected GitHub installation still returns HTTP 404 for `RancorHunter/CMC-Question-Transfer`, so its commit history and exact repository-level content diff remain inaccessible; the uploaded archive resolves the source ID/count reconciliation.
2. **Passwordless email activation:** the Supabase project, client config, schema, RLS, magic-link UI, and cloud sync are provisioned/implemented. Only the Supabase dashboard Site URL/redirect allow-list and production SMTP settings remain before real email sign-in can be verified.
3. **FNP clinical review:** all 1,086 questions are now marked `clinically_reviewed`; 0 remain pending and 0 remain draft.
4. **Reference currency:** 0 FNP source groups / 0 instances and 0 CMC source groups / 0 instances remain in the individual currency-review queues.

The PR currently has no submitted GitHub reviews or review comments. Automated CI passing is not a substitute for independent code review. No valid question IDs or certification mappings have been removed to force counts to match.

## Reconciliation history and remaining external prerequisites

### FNP bank and WHP identifiers

The current integration bank contains **1,086 unique FNP questions across 13 categories**, all marked `clinically_reviewed`. There are no pending-clinical-review or draft FNP questions. WHP contains 135 questions. The WHP identifier reconciliation preserves the transferred items: FNP-RI-1019 is WHP-0135, FNP-PH-0031 is WHP-0136, pregnancy pyelonephritis is WHP-0137, and the tamoxifen/gabapentin question is WHP-0138. The historical overall question mappings are 1005 → WHP-0055 (CBT), 1025 → WHP-0075 (low-risk febrile infant), and 1045 → WHP-0095 (fezolinetant). WHP-0139–0156 were reviewed and included in standard FNP-C and FNP-BC sessions.

The earlier 1,084-question count is a prior bank snapshot; the current reconciled integration bank is 1,086. The older manually supplied 1,104 snapshot remains 18 above the current unique-ID inventory, and those 18 additional IDs have not been established. The current total is taken from the 13 live category files and the generated coverage inventory.

### FNP and CMC reference reconciliation

FNP reference inventory: **1,264 reference instances / 765 normalized URL groups / 314 pre-2022 instances**; **14 source groups / 15 instances** remain in the individual currency-review queue. The queue has been reduced through question-level checks of current AHA, ACC, AAP, ACOG/SMFM, ASAM, CDC, IDSA, NICE, AAOS, APA, AASLD, FDA labeling, and other specialty guidance. Notable corrections include the 2025 WSES appendicitis guideline for FNP-GI-0051 and FNP-GI-0866; the official 2023 AUA testicular-cancer amendment for FNP-RGU-0032 and FNP-RGU-0985; and the ACOG-endorsed 2025 SMFM Consult Series #74 for FNP-WHP-0028. ACOG Practice Bulletin 226 is retained as historical provenance and marked superseded.

CMC reference inventory: **1,161 reference instances / 358 normalized URL groups / 287 pre-2022 instances**; **0 pending source groups / 0 pending instances**. All 19 previously pending CMC groups were reviewed; current companion references and superseded-source markers are recorded in the CMC batch audit shards. The cross-shard normalized URL count is 358, deduplicated across the two question-range manifests.

### UI changes versus production

The inherited **36-card focused-test catalog** was placeholder UI, not 36 supported certification exams. It is removed from all four certification views, along with the old Content Plan panel and target/actual question-count rows. The integration branch uses clickable subject buttons for AANPCB FNP-C, ANCC FNP-BC, AACN CMC, and Barkley Prep. Selecting a subject opens a separate subject-detail screen; questions do not start until the learner presses **Start subject questions**. Each section preserves its own question position and saved progress.

The integration preview at `https://preped-integration-preview.onrender.com/fnp.html` passed its four-certification smoke test at revision `963546f66c0521d600530313794f3d95e70456c0`. The hosted smoke test verifies removal of both legacy UI sections, clickable subject navigation, subject-detail screens, explicit Start actions, question loading, answer feedback, certification switching, and responsive/mobile layout. The full Chromium/Playwright learner workflow also passed at this revision.

The deployed Render service still tracks `feat/barkley-prep-foundation` at commit `7c8a875f655673b8bb2ccc230155f1ed65be5032`; it therefore still shows the legacy content-plan/36-card UI and noninteractive subject rows. **Production has not been changed or deployed.** PR #5 remains draft and unmerged, as previously directed.

### External prerequisites

1. **CMC source provenance:** the original Library export `CMC Question Bank.zip` contains 1,025 unique sequential IDs (CMC-0001–CMC-1025) across 21 batches. The current integration bank contains 1,026 sequential IDs (CMC-0001–CMC-1026), preserving every source ID and adding CMC-1026. The connected GitHub installation still returns HTTP 404 for `RancorHunter/CMC-Question-Transfer`, so its commit history and exact repository-level content diff remain inaccessible; the uploaded archive resolves the source ID/count reconciliation.
2. **Supabase email activation:** the free project, schema, RLS, client configuration, magic-link flow, and account-isolated cloud progress are provisioned. Production Site URL/redirect settings and SMTP are intentionally paused until the user resumes the Supabase setup.
3. **Independent PR review:** PR #5 has no submitted GitHub reviews or review comments and no reviewers assigned. Automated validation is green; independent review remains a separate integration prerequisite.

No merge or production deployment has been performed.


FNP currency review continued: seven USPSTF recommendation groups were checked, with the cognitive-impairment topic correctly marked update-in-progress. FNP queue: **63 groups / 65 instances**.


FNP currency review continued: seven additional USPSTF recommendation groups were checked, with HIV correctly marked update-in-progress. FNP queue: **56 groups / 58 instances**.


FNP currency review continued: eight NICE/IDSA source groups were checked, including the July 2026 NG88 update. FNP queue: **48 groups / 50 instances**.


FNP currency review continued: six additional ASGE, FDA, USPSTF, AUA, and AHA source groups were checked. FNP queue: **42 groups / 44 instances**.


FNP currency review continued: ACOG CO783 and PB228 were confirmed current on the December 2026 ACOG List of Titles. FNP queue: **40 groups / 42 instances**.


FNP currency review continued: eight NICE, CDC, NHLBI, ACOG, and AAN source groups were checked and their question-level access dates refreshed. FNP queue: **32 groups / 34 instances**.


FNP currency review continued: eight ACC, AAO-HNS, JCIH, ATA, NICE, and USPSTF source groups were checked. FNP queue: **24 groups / 25 instances**.


FNP-GI and MSK source currency updates: IDSA 2025 cUTI, AAOS 2025 rotator cuff, and EBJIS 2023 SANJO guidelines are now cited by their mapped questions. FNP queue: **21 groups / 22 instances**.


FNP currency review continued: three AAFP review sources are historical_review_supplemented by current IDSA 2025, AAOS 2025, and EBJIS 2023 guidelines. FNP queue: **18 groups / 19 instances**.


**Current integration CI (2026-12-23):** The FNP reference manifest, normalized URL groups, pre-2022 counts, question-level coverage inventory, and regression assertions are reconciled. Current head `6d21437375ecb289f795c001e6a887264e8b24fd` passed both question-bank validation workflows and the hosted preview smoke. Node tests: **149 passed, 0 failed, 0 cancelled, 0 skipped**; Chromium/Playwright regression: **passed**.


FNP source updates on 2026-12-23: ACEP's 2019 acute-headache policy was confirmed as the current final policy (reconfirmed July 2025; 2026 revision remains draft). The 2019 HS guideline was superseded by the first joint 2026 AAD/HSF guideline; FNP-DH-0968 now cites the 2026 guideline and its rationale reflects biologic escalation, pain assessment, and tobacco cessation. Current FNP reference queue: 19 source groups / 20 instances.


FDA label refresh — 2026-12-23: current 2026 FDA prescribing information was added to FNP-CV-0945 (apixaban), FNP-APM-0006 (linezolid), and FNP-IMS-0946 (gabapentin). Superseded 2017/2021 labels remain as historical provenance. The FNP currency queue is now 16 source groups / 17 reference instances.


Low-back-pain guidance refresh — 2026-12-23: ACP's 2017 guideline is listed as inactive by ACP and is retained as historical provenance. FNP-MSK-0017 now cites current NICE NG59 (including July 2026 update information); the correct response and rationale emphasize normal activity, cautious NSAID use, and avoiding routine imaging. FNP currency queue: 15 groups / 16 instances.


The official IDSA page was checked on 2026-12-23; the 2018 ASCO/IDSA outpatient fever-and-neutropenia guideline remains the current joint update identified. FNP currency queue: 14 source groups / 15 instances.


**FNP reference-currency queue cleared — 2026-12-23.** All 14 remaining source groups / 15 reference instances were checked and resolved. Four new current companions were added (AAO HZO EyeWiki 2026, NLA statin-intolerance statement 2022, ETA Graves guideline 2018, and a 2024 unintentional-weight-loss review); the current 2026 FDA Neurontin label was also added to the second mapped gabapentin question. Older sources were retained as historical provenance or confirmed current for their specific scope. Final FNP reference inventory: **1,269 instances / 769 normalized URLs / 315 pre-2022 instances / 0 pending groups / 0 pending instances**. CMC queue remains **0 / 0**.
