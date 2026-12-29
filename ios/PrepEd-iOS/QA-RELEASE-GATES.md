# PrepEd iOS — QA and Release Gates

## Scope and protected boundaries

- Development branch: feat/preped-ios-native-foundation.
- Application repository: RancorHunter/PrepEd.
- Build-tool repository: RancorHunter/xtool, consumed read-only. Its main branch was 54 commits behind xtool-org/xtool at the comparison point; the authorized fork is used unchanged rather than silently replaced or upgraded.
- The browser application and production content host are not replaced or modified by the iOS project.
- No merge, production deployment, App Store publication, paid service, or xtool source change has been performed.

## Verified source inventory

| Product | Current source count | Source eligibility |
|---|---:|---|
| AANPCB FNP-C | 1,093 | clinically_reviewed; AANPCB mapping |
| ANCC FNP-BC | 1,093 | clinically_reviewed; ANCC mapping |
| Barkley Prep | 553 | draft; Barkley mapping |
| AACN CMC | 1,030 | evidence_based_verified |
| AACN CCRN Adult | 600 | internal preview; evidence verification still required |

FNP-C and FNP-BC intentionally share the same 1,093-question source file, but use distinct mappings, blueprints, and progress IDs. The historical 1,104-question pre-dedup master reconciles to the current 1,093-question bank: 20 confirmed duplicate records were archived, two later WHP records brought the bank to 1,086, and seven subsequent original additions brought it to 1,093. The inventory script independently confirms 1,093 unique FNP source IDs and 1,093 eligible mappings for each certification. See CONTENT-INVENTORY-RECONCILIATION.md.

FNP-C, FNP-BC, Barkley, and CMC are fetched from the current PrepEd Render static-content host, whose deployed source branch is Unified-PrepEd-release. CCRN is fetched from the dedicated feat/aacn-ccrn-adult-foundation branch on GitHub and is not served by the production static site.

AACN's December 10, 2026 administration FAQ states that both CCRN Adult and CMC exam administration remain suspended until further notice. AACN anticipates CCRN Adult resumption toward the end of Q1 2027 and CMC toward the end of Q2 2027; both timelines are subject to change. The native certification overview displays the applicable warning and links to AACN. Neither exam must be described as currently schedulable; CCRN remains an internal preview for separate content-quality reasons.

## Blueprint and bank feasibility

The source inventory script now checks real-bank exam feasibility as well as structural content integrity.

- FNP-C: the 135 scored-item domain and age-group marginals can be filled from the current eligible bank; the 958-question residual pool is sufficient for 15 simulated pretest items.
- FNP-BC: every published domain quota can be filled; the residual eligible pool is sufficient for 25 simulated pretest items.
- CCRN Adult: every 125-item scored domain quota can be filled from the 600-question internal preview; the residual pool is sufficient for 25 simulated pretest items.
- CMC: the blueprint is the AACN test plan effective November 19, 2026. Its published weights are 21% / 21% / 44% / 14%; 75 scored items allocate 16 cardiovascular, 16 non-cardiovascular, 33 therapeutic interventions, and 10 monitoring/diagnostics. The residual pool is sufficient for 15 simulated pretest items. The inventory script also checks presence of key revised topics including SCAD, cardiac arrest/post-ROSC, dyslipidemia, delirium, cardiac MRI/CT, oxygen delivery, cardiac rehabilitation, digoxin levels, and transcatheter interventions.
- Barkley: all 15 subject pools are represented; a 100-question proportional mock exam is feasible.

The older CMC distribution previously used in project planning (43% cardiovascular, 18% other patient care, 23% therapeutic interventions, 16% monitoring/diagnostics) differs from AACN's current November 19, 2026 test plan. The native board-style mock exam follows the current official 21% / 21% / 44% / 14% plan; the older distribution is not silently substituted.

CMC's 23 source batches use mixed top-level JSON shapes (arrays and wrapped question objects). The native repository adapter and its tests handle both. Three CMC items use grouped distractor explanations; the native decoder expands those groups to the applicable option IDs.

Difficulty taxonomy audit:
- FNP: 47 easy, 732 moderate, 314 hard.
- CCRN: 152 moderate, 448 hard.
- Barkley: all 553 currently tagged moderate.
- CMC: no difficulty tags are present.

Level Up selects only difficulty values present in the selected bank. Barkley therefore uses its sole moderate level; CMC falls back to mixed eligible practice. No difficulty labels are fabricated.

## Native behavior implemented

- SwiftUI application, certification library, and certification-specific content loading.
- Apple privacy manifest declares the account identifiers, study interactions, and authentication credentials processed for app functionality; tracking is disabled. The UserDefaults required-reason API is declared as `CA92.1`. CI validates the property list and confirms the manifest is packaged in simulator and physical-device builds. App Store Connect privacy answers still require owner review against the final deployed services and privacy policy before submission.
- Nine learner-facing study modes, with saved/bookmarked questions presented as a separate review utility (ten selector cases exist internally). The native account-and-study Maestro flow asserts the separate bookmark entry, empty count, and absence of a tenth grid mode.
- Per-session answer-option shuffling while preserving original option IDs for scoring and progress records.
- Correct rationale, distractor explanations, clinical pearls, and references.
- Subject and concept filtering, custom session size, and timed quiz expiry.
- Blueprint-driven FNP-C, FNP-BC, CCRN Adult, and CMC mock exams; separate Barkley proportional mock exam.
- Mock exam feedback is hidden until post-exam review. Simulated pretest items are excluded from score and progress. Unanswered scored items are recorded at completion.
- Testable mock scoring and study-mode selection in PrepEdCore.
- Progress summary, missed-question review, local bookmarks, account/certification-scoped attempt history, locally persisted active sessions, and completed study/exam history.
- Keychain-backed authentication through existing PrepEd Supabase endpoints.
- Browser-compatible cloud progress keys. Browser and native clients now call a row-locked server-side merge RPC. PostgreSQL 17 integration tests cover concurrent writers, attempts/history, bookmark timestamp merges and removal tombstones, legacy progress, RLS isolation, and recovery-code/account deletion cascades. Production migration and staging deployment remain pending.
- HTTP cache revalidation and per-file disk fallback for previously downloaded question content. Foregrounding the app retries cloud progress sync.

## Automated verification status

The latest completed job-level evidence before the current hardening changes is workflow run [#52232103782](https://github.com/RancorHunter/PrepEd/actions/runs/52232103782), on prior commit 857eecb84fcf59012598957e969ca8d5080e2f77. Its core job passed 77 Swift tests with zero failures, content inventory/blueprint checks, browser-auth syntax, Deno Edge Function type checks, and PostgreSQL 17 atomic-merge/concurrency/RLS tests. Its local Supabase Auth integration passed registration, recovery-code rotation/reuse, password reset/change, reauthentication, two-device concurrent progress merge, cross-account RLS isolation, account deletion, and per-account progress cascade. Its 631-record Barkley URL scan passed as a workflow job; the artifact reported 483 HTTP 2xx, 141 access-restricted, five network errors, one HTTP 5xx, and one HTTP 405. The network-error pages were manually confirmed live; the Nature URL and NIA detail-page link have since been replaced with accessible PMC/NIA overview URLs. The macOS native-app/Simulator job remained queued and produced no build or launch evidence. The workflow now targets macos-26-intel; a new full-head CI run is required for the latest password-screening, recovery-session, and content changes.

This release-gate document is refreshed separately from the app code. The workflow now uses `cancel-in-progress: false` so a later push does not cancel an in-flight macOS simulator build; GitHub may still replace an older pending run in the same concurrency group. The workflow pins the read-only xtool build-tool checkout to d802c719e43fb2d66a7c7879f7dff75bfdd96a27 so builds do not silently change when xtool's main branch advances.

The workflow separates portable Swift core tests and source inventory on Ubuntu from Apple-platform app compilation and simulator smoke testing on macOS. The package manifest excludes the SwiftUI app target only on Linux; the app product remains present on macOS for native builds and xtool. This lets core-test results complete even if macOS simulator runners are queued.

The workflow now:
1. Reports the Swift toolchain and validates the Swift package manifest.
2. Runs the source inventory and real-bank blueprint feasibility audit.
3. Runs the complete PrepEdCore test suite.
4. Compiles the native app target for macOS.
5. Clones and builds RancorHunter/xtool from its own repository.
6. Boots an iOS Simulator, installs the app through xtool, launches com.preped.mobile, and captures a screenshot artifact.

A macOS package build is not iOS Simulator acceptance. A simulator install/launch is not physical-device acceptance.

## Supabase authentication and synchronization audit (2026-12-27)

Read-only inspection of the connected PrepEd Supabase project confirmed:

- Project status is ACTIVE_HEALTHY.
- `public.user_progress` has RLS enabled.
- SELECT, INSERT, and UPDATE policies restrict rows to `auth.uid() = user_id`; UPDATE has a matching WITH CHECK.
- The only deployed Edge Function is `username-register` (version 2, `verify_jwt=false`), which validates registration requests and uses a registration-rate-limit RPC.
- The only custom public/private SQL functions found are `consume_registration_attempt` and `set_user_progress_updated_at()`. There is no atomic progress-merge RPC, account-deletion function, or password-recovery function.
- Supabase security checks report leaked-password protection disabled (warning). Two private rate-limit tables have RLS enabled without policies, denying client access by default.

The native password policy now matches browser and Edge Function validation: at least 10 JavaScript-compatible UTF-16 code units and no more than 72 UTF-8 bytes. Unicode boundary regression tests are included.

Outstanding server/account gates cannot be safely solved with client-only changes:
- Atomic progress merge, recovery-code issuance/reset, and current-password-confirmed account deletion are implemented in source with PostgreSQL/local Auth integration tests. Their migration and Edge Functions are not deployed to production.
- Username-only accounts cannot use email reset because their synthetic `users.preped.invalid` addresses are not deliverable. The source branch instead provides single-use 192-bit recovery codes; the normal local Auth lifecycle and recovery-code restoration-on-4xx change passed in run #52217253594. Staging failure-injection testing remains outstanding.
- The production project still has only the original `username-register` Edge Function deployed. Production deployment requires explicit approval.
- Supabase's native leaked-password protection remains disabled because it is a Pro-plan feature and continues to appear in Security Advisor. Registration and recovery use a server-side HIBP range check; the shared implementation now has unit tests for k-anonymity, response validation, compromised-password detection, and fail-closed service errors. The new tests still require current-head CI and staging acceptance.

No production database, Auth settings, Edge Functions, or user records were changed during this audit. Real-account authentication, refresh, cross-device, recovery, and deletion tests remain unperformed because they require controlled test-account credentials and server endpoints.

## Outstanding release gates

- Current-head macOS native-app build, iOS Simulator installation/launch, and review of all simulator logs.
- Physical iPhone install, login, study, timed-session, offline, and progress-sync acceptance. No physical device is connected to this environment.
- Obtain controlled staging/real-account acceptance for registration, token refresh, recovery-code rotation/reuse, password reset, account deletion, and cloud-progress cascade.
- Production atomic synchronization is implemented in source and has passed PostgreSQL concurrency/RLS tests, but the migration and RPC are not deployed to production. Deploy to staging and verify browser/iOS multi-device conflict behavior before production approval.
- Local account- and certification-scoped active-session recovery is implemented; simulator regression coverage and physical-device acceptance remain required.
- Full session/exam history is implemented locally and syncs through the browser-compatible examHistory key; real-account and cross-device acceptance remain required.
- Bookmark state and timestamped add/remove changes now use browser-compatible cloud keys; multi-device conflict behavior still requires real-account acceptance testing.
- Full VoiceOver, Dynamic Type, contrast, and iPad layout audit.
- System / Light / Dark appearance preference is implemented and persisted locally. Full visual contrast, Dynamic Type, and layout acceptance across all three schemes remains outstanding.
- App icon, launch assets, privacy policy, legal disclosures, and App Store metadata.
- FNP count reconciliation is documented and confirmed by the complete source inventory: 1,093 unique IDs.
- Barkley publisher-level source-currentness review, including undated citations and older AAP/AAN/ACOG guidance, plus final 553-question expansion CI/browser regression. The 553-question individual audit ledger is populated, but the expanded source-currentness/release gate is not closed.
- CCRN: all 600 question-level review records and six domain phases are complete; the ledger records 740 reference instances across 335 unique URLs. Independent qualified clinical release approval remains outstanding; maintain internal-preview status.
- CMC: all 1,030 questions have individual dispositions; the reference audit records 1,169 reference instances, 364 normalized URLs, and zero pending currency-review source groups/instances. Independent qualified clinical release approval remains outstanding.
- FNP's 1,093-question individual audit register records 1,080 approved and 13 corrected dispositions; corrections and evidence are recorded, but source inventory completion is not a substitute for independent clinical release sign-off.
- CCRN publisher/evidence review and administration-status refresh before any learner release.

The inventory script is a structural, mapping, and selection-feasibility check. It does not establish clinical correctness, publisher-level source verification, or independent certification release readiness.


## Additional execution work (2026-12-28)

### CI workflow reliability

The iOS workflow previously used `cancel-in-progress: true`. Repeated commits to the development branch could cancel an in-flight macOS simulator acceptance job before it produced a result. The workflow now uses `cancel-in-progress: false` so an in-flight simulator job is allowed to finish; GitHub may still replace an older pending run with a newer pending run in the same concurrency group.

Workflow correction commits:
- `9c0329c1ecf68f785fd1a1fd66e6d29e6d3e39e0` — disable in-flight cancellation.
- `97cebab4919d03e194d412e70f8f81c759f236f9` — correct the simulator job working directory to `ios/PrepEd-iOS`.

Run #52198698785 tested the earlier workflow commit `9c0329c1...`: Ubuntu package validation, source inventory/blueprint audit, and Swift core tests passed; the macOS simulator job was queued at the last inspection. That run's simulator job uses the intermediate working-directory typo and is not acceptable as simulator evidence. Run #52198841513 for commit `0492cf1a7b6504ce16e98c4fa0c126e1a063b3db` was pending at the last inspection. A successful current-head simulator result has not yet been obtained.

### Prepared documents

- `SYNC-CONCURRENCY-MIGRATION-PROPOSAL.md` documents the atomic per-user RPC contract, merge semantics required for browser/iOS compatibility, client rollout, security controls, staging test matrix, and additive rollback strategy. It is a proposal, not an applied migration or deployed function.
- `APP-STORE-METADATA-DRAFT.md` contains draft store copy, privacy-policy language, terms preparation notes, and the unresolved publication checklist. It is not legal approval or a published policy.

### AACN exam-administration status recheck

On 2026-12-28, AACN's official [Certification Exam Administration FAQ](https://www.aacn.org/newsroom/certification-exam-administration-faq-2026) continued to state that CCRN Adult and CMC examination administration is suspended until further notice. AACN's current estimate is CCRN Adult toward the end of Q1 2027 and CMC toward the end of Q2 2027, subject to change. Keep both notices visible; do not imply either exam is currently schedulable. Recheck the official FAQ immediately before any learner-facing release.

### Remaining unverified gates

Source implementation now exists for atomic sync, recovery codes, and account deletion. PostgreSQL 17 merge/RLS/recovery tests and the expanded local Supabase Auth lifecycle, including recovery-code 4xx restoration, two-device concurrent writes, and cross-account RLS isolation, passed in run #52228512028. Remaining gates are: current-head native-app build and simulator acceptance; deploy the migration/functions to staging after authorization; staging failure-injection, controlled real-account, and multi-device acceptance; controlled staging/real-account validation of the custom HIBP password-screening path and review of legacy accounts; Supabase's native leaked-password setting remains unavailable on the Free plan; full manual VoiceOver/Dynamic Type/contrast/iPad audit; physical iPhone acceptance; App Store screenshot/launch visual acceptance; public privacy/support URLs and legal review; the remaining Barkley publisher and claim review; and qualified independent clinical approval for Barkley, CCRN, and CMC.


### Barkley reference-count reconciliation and preliminary publisher triage (2026-12-28)

The current machine-readable source register records 553 questions, 766 reference instances, 723 unique citation strings, and 624 directly cited URLs, plus five supplemental publisher-status records (629 total). It reconciles every active citation and question ID. The source-batch recount confirms 424 citation instances with a four-digit year and 342 without one; these metadata counts do not establish currentness.

Organization text-match counts in the stored citations: AAP 26 instances (10 without a year), AAN 2 (0 without a year), and ACOG 32 (13 without a year). These are not unique-source counts.

Preliminary AAP publisher-policy review found that AAP reviews clinical practice guidelines on a five-year cycle and that guidance may be reaffirmed, revised, or retired after that period. AAP also separates current guidelines from under-review/expired guidance. Most AAP citations have now been checked against the current AAP CPG collection or publisher reaffirmation records. Two sources remain unresolved under the five-year policy: BARKLEY-0501's 2013 sinusitis CPG (still listed but no formal reaffirmation date located) and BARKLEY-0180's 2016 DDH CPG (reaffirmed June 2021; five-year review point elapsed June 2026).
- BARKLEY-0166 cites the 2021 well-appearing febrile-infant guideline for a sleepy, poorly feeding infant. The guideline explicitly excludes moderately/severely ill infants and says not to apply its pathway when well appearance is uncertain. This is a citation-to-population mismatch requiring a source specifically addressing ill-appearing febrile neonates and pediatric clinician review.
- BARKLEY-0167 and BARKLEY-0168 cite the 2013 AOM guideline; AAP's current CPG collection still lists it, so publisher currentness is confirmed. High-dose amoxicillin and amoxicillin-clavulanate treatment claims still require current-source and pediatric clinician review.
- BARKLEY-0171 cites the 2014 bronchiolitis guideline; AAP's 2026 subcommittee review reports recommendations unchanged from 2014. Publisher currentness is confirmed; oxygen threshold and management claims still require current evidence and pediatric clinician review.
- BARKLEY-0438 no longer cites the AAP 2011 guideline; it now cites AAFP's 2019 clinical review and FP Essentials #523. The AAFP review is not a formal guideline, so EEG/lab/imaging claims still require current primary-guidance and pediatric-neurology review.

Evidence and URLs are recorded in `docs/barkley-reference-currentness-audit-2026-12-28.md`. Most Barkley corrections were citation-only. BARKLEY-0164's rationale and clinical pearl were also adjusted to remove an unsupported honey-heating claim and align with the current CDC infant-nutrition page; no stem, options, or answer key changed. The 633-record source register currently has 329 pending records and 304 records with non-pending dispositions across publisher-currency, claim-alignment, hold, access, and replacement categories. ACOG publisher-list checks were expanded; full claim alignment and qualified independent clinical signoff remain open.

AACN's official FAQ rechecked on 2026-12-28 still reports CCRN Adult and CMC exam administration suspended until further notice, with tentative resumption toward the end of Q1 2027 and Q2 2027 respectively, subject to change: https://www.aacn.org/newsroom/certification-exam-administration-faq-2026


### Native appearance and accessibility implementation work (2026-12-28)

- Added a persisted `System / Light / Dark` appearance selector to the account/settings sheet using `@AppStorage("preped.appearance")`. The preference is device-local and remains independent of account switching.
- Replaced fixed dark-only app backgrounds and text colors in the certification library and study experience with adaptive platform colors. The ice-blue accent selects a higher-contrast variant in light mode.
- Removed the root-level forced dark color scheme so System mode follows iOS/macOS appearance.
- Improved Dynamic Type behavior for the PrepEd title.
- Added VoiceOver hints for answer selection, answer submission, and mock-exam skip; marked the question title as a heading; identified the countdown as a frequently updating accessibility element; combined progress metrics; and hid the decorative completion icon from accessibility.
- These are implementation improvements, not a completed accessibility audit. Full VoiceOver navigation, large accessibility text, contrast measurements, iPad layouts, keyboard navigation, and physical-device acceptance remain outstanding.

### Additional release drafts

- `TERMS-OF-USE-DRAFT.md` now contains a full legal-review draft with explicit placeholders for operator identity, contact details, governing law, and other jurisdiction-dependent terms.
- `APP-STORE-METADATA-DRAFT.md` contains the store listing and publication checklist. The standalone `PRIVACY-POLICY-DRAFT.md` and `SUPPORT-PAGE-DRAFT.md` are separate publication drafts. None is approved or published.

### Current-head verification checkpoint

The latest backend/core verification run [#52217253594](https://github.com/RancorHunter/PrepEd/actions/runs/52217253594) passed 77 Swift tests, content inventory, Deno type checks, PostgreSQL 17 concurrency/RLS tests, and local Supabase Auth lifecycle. The latest completed source/content run [#52222511687](https://github.com/RancorHunter/PrepEd/actions/runs/52222511687) scanned the deduplicated 625-URL register and passed. The scan returned 480 HTTP 2xx, 141 access-restricted, three network errors, zero 5xx, and one 405; the three network errors and 405 were manually confirmed as live publisher pages. Core tests and the API-level two-device account integration are still being revalidated on the newest documentation-only head. The native macOS build and iOS Simulator smoke test are not yet complete on the latest content head. No physical iPhone acceptance has been performed.


## Release blocker execution update — 2026-12-28

### Atomic multi-device synchronization

Implemented in source:
- Added `public.merge_user_progress(jsonb)`, a per-account row-locked merge RPC that serializes concurrent writers and merges attempts, bookmarks, bookmark-change timestamps/tombstones, exam history, sync metadata, active sessions, and legacy progress keys.
- Browser and native clients call the RPC rather than relying on a client-side read/merge/upsert as the final write.
- The RPC is security-invoker, derives the account from `auth.uid()`, and is executable only by authenticated users.
- PostgreSQL 17 CI integration tests cover concurrent writers, cross-account RLS isolation, deletion tombstones, malformed timestamps, recovery-code single use, and foreign-key cascades.

**Not deployed:** the production Supabase database still does not contain this migration. Do not ship the new client against production until the migration is applied to an isolated staging environment, browser/native compatibility is verified, and explicit production approval is received.

### Account recovery and deletion

Implemented in source:
- Registration generates a 192-bit recovery code; only a SHA-256 hash is stored in a private table. The plaintext code is returned once.
- Signed-in users can reauthenticate and rotate their recovery code.
- Signed-out password recovery consumes the code once, applies the password policy and HIBP screening, updates the password, and revokes sessions.
- Account deletion requires a valid JWT and the current password, revokes sessions, deletes the Auth identity, and clears local account-scoped progress. The existing production `user_progress` foreign key was independently checked and is `ON DELETE CASCADE`.
- `recover-account` is configured as a public Edge Function because recovery-code verification is its authentication factor; `issue-recovery-code` and `delete-account` require JWTs.

A local Supabase Auth lifecycle integration job passed in run #52217253594, creating synthetic accounts, rotating/reusing recovery codes, resetting passwords, verifying reauthentication, deleting the account, and confirming cloud-progress cascade. The test was then expanded to exercise two independent sessions concurrently merging progress for one account, plus cross-account RLS isolation and deletion-cascade isolation; the first expanded run #52219466451 failed because the second synthetic account hit the intentionally enforced public registration rate limit (HTTP 429); no sync or RLS assertion failed. The test fixture now uses the local service-role admin endpoint for the second identity without changing the public rate limit. In run #52220105126, all registration, concurrent merge, RLS isolation, reauthentication, deletion, and cascade assertions passed; the job was marked failed only because the older workflow teardown command returned nonzero after assertions. The current workflow has best-effort teardown handling, and current-head rerun #52220973632 is pending. This is not a production-account test.

**Not deployed:** the production project currently has only the original `username-register` Edge Function deployed. The recovery, deletion, and atomic-sync migration/functions are source-controlled only. No production accounts were created, changed, or deleted.

### Supabase password security

The connected Supabase organization is on the Free plan. Supabase's native leaked-password protection remains disabled and is a Pro-plan feature. No upgrade was made. Registration and password recovery now include a server-side HIBP Pwned Passwords range check that sends only the first five SHA-1 hash characters. This is an application-level mitigation for new/reset passwords, not Supabase's built-in setting and not a retroactive scan of existing passwords.

### Real-account and device testing

- Synthetic local Auth lifecycle testing, including the 4xx recovery-code restoration path, passed in CI; live/staging user testing and ambiguous 5xx/timeout failure-injection testing remain outstanding.
- PostgreSQL integration tests pass on the core CI job for the tested intermediate head.
- The last completed macOS build on commit `8082df3a1696efb43a9ac5008cee4fce60fea450` failed at `StudySessionView.swift:813` because a `Double` mock-exam percentage was assigned to an `Int` session-history field. The source was corrected to round the percentage to an integer. Current-head macOS build and simulator results are pending.
- No physical iPhone acceptance has been performed.

### Accessibility and appearance

- System / Light / Dark preference is persisted locally and semantic system colors are used.
- VoiceOver labels/hints, question heading, timer announcement, bookmark/account touch targets, and Dynamic Type title sizing were improved.
- Accent contrast calculations are documented in `ACCESSIBILITY-APPEARANCE-AUDIT.md`.
- Manual VoiceOver, large Dynamic Type, keyboard/switch control, iPad, orientation, reduced-motion, and device contrast acceptance remain open.

### App Store assets and legal

- Added an original 1024×1024 icon generator and wired the PNG into `xtool.yml`. CI generated the icon and uploaded it as an artifact; the current-head native build and visual acceptance are pending.
- Genuine App Store screenshots and final launch-screen visual acceptance remain outstanding.
- Privacy policy and terms drafts include the new recovery/deletion/HIBP data flows. Legal entity, support contact, retention details, jurisdictional review, and public URLs remain unresolved; neither draft is approved for publication.

### Barkley publisher currentness

The source register `data/audits/barkley-publisher-source-register.json` now reconciles all 766 reference instances and 723 unique citation strings from 553 questions: 626 directly cited URLs plus five supplemental publisher-status records (631 total). It records 329 pending and 304 non-pending dispositions; the latter are not all fully verified or clinically approved. The source-batch recount confirms 424 year-bearing and 342 yearless citation instances; these metadata counts do not establish source currency. One AAP source (BARKLEY-0180) is beyond the publisher's five-year review point without a newer reaffirmation located; that question remains held for current reaffirmation status. See `docs/barkley-reference-currentness-audit-2026-12-28.md`. No independent pediatric/primary-care clinical signoff has been obtained.

### CCRN Adult and CMC clinical status

- CCRN Adult: 600 question-level review records; 472 retained after editorial review and 128 revised/rechecked. The ledger contains 740 reference instances and 335 unique URLs; the latest tranche directly rechecked 55 reference instances across 47 questions. Independent clinical approval is not obtained.
- CMC: 1,030 individual audit-register dispositions are marked approved. The blueprint matches AACN's revised test plan effective November 19, 2026 (21% / 21% / 44% / 14%; 90 total, 75 scored, 15 pretest, 120 minutes). Bank domain counts are 207 / 211 / 460 / 152; scored mock allocation is 16 / 16 / 33 / 10. Independent clinical approval is not obtained.
- AACN's December 10, 2026 FAQ says CCRN Adult and CMC exams remain suspended until further notice; tentative resumption estimates are end of Q1 2027 and end of Q2 2027 respectively, subject to change. CMC uses the new test plan; CCRN Adult's plan is unchanged.
- A clinician signoff template is available at `docs/clinical-independent-review-signoff-template.md`. AI/editorial audit completion does not replace qualified independent approval.

## Current release disposition

**Not release-ready.** The source-level synchronization/account features and tests are prepared, but production migration/function deployment, staging validation, full current-head iOS simulator acceptance, physical iPhone testing, full Barkley 629-record publisher review, qualified independent clinical signoff for Barkley/CCRN/CMC, and legal/App Store publication details remain open.


### Additional Barkley ACOG/AAN publisher checks (2026-12-28)

ACOG's December 2026 List of Titles confirms the latest review dates for ten question-linked documents: PB200 (2025), CO797 (2025), PB228 (2025), CO518 (2025), CO700 (2025), CO762 (2024), CO823 (2024), PB183 (2024), PB193 (2025), and PB222 (2026). The same list records CO181/Rh D alloimmunization as reaffirmed 2026. These are publisher-status checks only; the associated questions still require claim-by-claim review. The Rh-factor FAQ has no visible date, and the Guideline Central summary should be replaced or supplemented by primary ACOG guidance.

IDSA's current guideline index lists the joint AAN/ACR/IDSA 2020 Lyme guideline as current. The AAN/AES 2015 first-seizure guideline is reported as reaffirmed 2024 by a secondary index, but official AAN status remains unconfirmed and the source is held.

Barkley source register: 633 records (628 directly cited URLs plus five supplemental); 329 pending and 304 with non-pending dispositions (including currency, claim-alignment, hold, access, and replacement statuses). These dispositions are not independent clinical approval. Full source and claim alignment plus qualified independent clinical signoff remain release blockers.


### Additional Barkley source verification and link audit (2026-12-28)

Three more source records were verified against official publisher resources and marked current in the source register:
- BARKLEY-0359: ASRM 2024 *Current Evaluation of Amenorrhea*; pregnancy exclusion and initial prolactin/TSH/FSH workup align.
- BARKLEY-0378: ASRM 2026 *Fertility Evaluation of Infertile Women*; the 12-month threshold for patients younger than 35 is explicitly supported.
- BARKLEY-0513: National Institute on Aging advance-care-planning resource; advance-directive and health-care-proxy descriptions align, with state-law caveats.

Run [#52222511687](https://github.com/RancorHunter/PrepEd/actions/runs/52222511687) completed the 625-URL link scan: 480 HTTP 2xx, 141 access-restricted (401/403/407), three network errors, zero HTTP 5xx, and one HTTP 405. The three network-error pages (NCEA and both ASRM pages) were independently verified as live official publisher resources; the NIA 405 page was also verified live. BARKLEY-0501's current AAO EyeWiki link resolves. Access-restricted responses are not classified as dead links. Link reachability is not publisher-currentness or clinical claim approval.

The current source register now records 345 pending URLs and 284 non-pending dispositions, including 190 current sources. Full publisher review and independent pediatric/primary-care signoff remain open.


Three AAO source records were also corrected and marked current:
- BARKLEY-0252 now cites AAO's 2024 Posterior Vitreous Detachment, Retinal Breaks, and Lattice Degeneration PPP plus the AAO 2026 floaters/flashes resource.
- BARKLEY-0254 now cites the official July 2025 Cataract in the Adult Eye PPP PDF.
- BARKLEY-0408 now cites the 2023 Conjunctivitis PPP (publisher page dated February 2024), which includes allergic conjunctivitis.

AAO states that PPP recommendations are reviewed annually and each remains valid for five years unless superseded. The question wording and answer keys were not changed. Source currency is not independent clinical signoff.


### Barkley source-register reconciliation (2026-12-28)

The publisher register has been rebuilt from all 13 active batches. Verified totals: 553 unique questions, 766 reference instances, 723 unique citation strings, 624 directly cited URLs, and five supplemental publisher-status records (629 total). Every active citation variant and question ID maps to the register; per-source instance and variant totals reconcile exactly.

Reference corrections were made without changing question stems, answer choices, keys, rationales, or clinical pearls. Corrections include the NCI symptom sources for BARKLEY-0112, direct ACR 2023/2024 narratives for BARKLEY-0100 and BARKLEY-0487, CDC archive lesson pages for BARKLEY-0426/0427 and BARKLEY-0532/0533, and canonical ASRM/AAO references for BARKLEY-0359, BARKLEY-0252, BARKLEY-0254, and BARKLEY-0408.

The two CDC epidemiology sources are archival (updated/reviewed 2011–2012), so they remain flagged for currency review despite their foundational definitions being applicable. Fifteen CDC references were verified in the first currentness batch and 23 additional CDC records in the second; currentness does not replace independent clinical claim review. The NCI symptom sources support the symptom clusters, while urgency wording in BARKLEY-0112 remains for clinician claim review.


The latest publisher checks also confirm: USPSTF colorectal screening remains the 2021 recommendation (ages 45–75, with selective screening ages 76–85); CDC's 9-month milestone page was reviewed December 15, 2026; the USPSTF IPV/caregiver-abuse statement is dated June 24, 2025; and the NCEA resource page was last modified March 25, 2025. The USPSTF statement distinguishes routine screening of asymptomatic older/vulnerable adults (I statement) from clinical assessment when abuse is suspected.


BARKLEY-0501's failing AAO orbital-cellulitis statement URL was replaced with the current AAO EyeWiki *Orbital Cellulitis* article, reviewed August 12, 2026. The source directly supports the question's orbital warning signs and emergency evaluation; the question content was not changed.


BARKLEY-0501's secondary AAP sinusitis reference is the 2013 CPG. It remains listed in the AAP CPG collection and its Key Action Statement 2B supports imaging for suspected orbital complications, but no formal reaffirmation date was located. It is flagged for publisher-currency confirmation under AAP's five-year review policy; the question's AAO orbital-cellulitis reference now points to the current 2026 EyeWiki article.


Standalone privacy-policy and support-page drafts have been added under `ios/PrepEd-iOS/` and linked from the App Store metadata draft. They are not publication-ready: the operator/legal entity, monitored contact addresses, retention periods, provider locations/terms, public HTTPS hosting, and legal review remain required.


Fifteen additional CDC publisher records were verified and marked current: adult outpatient antibiotic guidance, varicella clinical guidance/features, 2024 emergency contraception recommendations, 2026 influenza antiviral guidance, HPV vaccination, three developmental-milestone pages, perinatal hepatitis B overview/vaccine administration, HIV clinical care, blood-lead follow-up, erythema migrans treatment, and measles clinical overview. Two citation dates were corrected: influenza antivirals now cite the December 18, 2026 update; perinatal HepB vaccine administration distinguishes the August 27, 2025 update from the November 9, 2026 review.


BARKLEY-0325's CDC child/adolescent immunization schedule is also verified current: the July 2, 2025 schedule remains the CDC-posted schedule as of December 2026 because a March 16, 2026 court order stayed specified 2025 ACIP votes and the January 5, 2026 CDC decision memo.


BARKLEY-0517's outdated FY 2026 ICD-10-CM reference was replaced with the official CMS/NCHS FY 2027 guidelines, updated October 1, 2026 and effective through September 30, 2027. The diagnosis-versus-procedure coding concept remains unchanged.


The expanded CDC review added currentness dispositions for 23 additional sources and flagged the USPSTF prostate-screening statement for currency watch because an update is in progress. BARKLEY-0517 now cites the FY 2027 CMS/NCHS ICD-10-CM guidelines. The source register currently reconciles 553 questions, 769 references, 726 citation strings, 620 directly cited URLs, and five supplemental records (625 total); 413 remain pending and 212 have non-pending dispositions.


BARKLEY-0062's clinical pearl now specifies CDC's 21-day postexposure prophylaxis windows for asymptomatic household contacts and high-risk contacts, and cites the current CDC PEP guidance (updated December 2, 2025). The source register now reconciles 553 questions, 769 reference instances, 726 unique citation strings, 620 directly cited URLs, and five supplemental records (625 total): 413 pending, 212 non-pending, including 122 current. All citation variants match the active batches.


BARKLEY-0062's pertussis source set includes the CDC postexposure-prophylaxis page updated December 2, 2025 in addition to the PCR and treatment pages. BARKLEY-0409's CDC sickle-cell fever and infection pages are also confirmed current (updated May 14, 2024 and August 7, 2026).


BARKLEY-0409's outdated 2014 NHLBI report and generic CDC overview were replaced with direct CDC fever (reviewed May 15, 2024) and infection (updated August 7, 2026) guidance. The question taxonomy and topic mismatches were also corrected for BARKLEY-0306, -0410, -0444, -0451, -0452, -0453, -0455, -0456, -0457, -0458, and -0459. No answer keys were changed in this metadata repair.


The 625-URL scan is complete: 480 HTTP 2xx, 141 access-restricted, three network errors, zero 5xx, and one HTTP 405. All three network-error URLs and the single 405 page were manually confirmed as live official publisher resources; no dead or 5xx URLs remain. The remaining link-audit workload is the 141 access-restricted responses, which are not classified as dead and require targeted publisher verification.


BARKLEY-0416's RMSF topic, subject classification, and exam mapping now correctly identify an infectious-disease question rather than neurology; both CDC sources were verified current (November 18 and 19, 2026). BARKLEY-0471's truncated topic/subtopic label was repaired. The CDC adult RSV vaccine page (February 24, 2026) is verified current for both BARKLEY-0471 and BARKLEY-0551. The register now records 625 sources: 413 pending, 212 non-pending, including 122 current.


Additional topic-label repairs were applied to BARKLEY-0135, -0345, -0422, -0425, -0432, -0435, -0443, -0449, -0473, -0476, -0479, and -0495 to replace truncated stems-as-titles with concise clinical topics. No answer keys, stems, or references changed.


Final source-register reconciliation after duplicate URL removal: 553 questions; 769 references; 726 unique citation strings; 620 directly cited URLs plus five supplemental records (625 total). All active citation variants are represented exactly once. Dispositions: 122 current, 11 currency-review-required, 58 claim-alignment-review-required, 3 publisher-status holds, 2 access-restricted, 1 partial-claim/full-text review, 1 full-recommendation review, 2 primary-authority replacements, 1 current-label hold, 6 current-source claim-alignment reviews, and 413 pending. Independent clinical signoff remains outstanding.


The latest content changes also corrected citations for BARKLEY-0130 (ACOG, CDC, and USPSTF folic acid guidance), BARKLEY-0110 (CDC and AASLD-IDSA HCV testing), BARKLEY-0160 (MedlinePlus infant weight-gain milestones), BARKLEY-0159 (current CDC autism screening page), BARKLEY-0414 (current CDC HPV vaccination page), and BARKLEY-0470 (2026–2027 influenza guidance). The current CDC source queue has zero pending URLs; two older CDC resources remain on currency watch.


Latest register reconciliation: 553 questions; 769 references; 726 unique citation strings; 620 directly cited URLs plus five supplemental records (625 total). Dispositions: 122 current, 11 currency-review-required, 58 claim-alignment-review-required, 3 publisher-status holds, 2 access-restricted, 1 partial-claim/full-text review, 1 full-recommendation review, 2 primary-authority replacements, 1 current-label hold, 11 current-source claim-alignment reviews, and 413 pending. Independent clinical signoff remains outstanding.


### Final December 28 publisher update — medication labels and primary citations

The active Barkley inventory was reconciled again against all 13 question batches after citation corrections: **553 questions, 766 reference instances, 723 unique citation strings, 624 directly cited URLs, and five supplemental records (629 total)**. Current source dispositions are **185 current, 18 currency-review-required, 58 claim-alignment-review-required, 16 current-source claim-alignment reviews, 2 access-restricted, 1 publisher-status hold, 1 partial-claim/full-text review, 1 full-recommendation review, 2 primary-authority replacements, and 345 pending**. A source marked current is not equivalent to independent clinical approval.

Fourteen current DailyMed labels were checked for question-linked medication claims: lisinopril (updated October 28, 2026); pioglitazone (effective December 8, 2026); metformin (effective July 8 and September 25, 2026, for two source labels); empagliflozin (updated January 21, 2026); hydrochlorothiazide (relevant warning sections dated September 11, 2026); finasteride (revised August 2026); sildenafil (section 4.1, July 2026 label); doxycycline (April 2025 label); warfarin (effective June 29, 2026); digoxin (effective July 2, 2025); carbamazepine (effective November 30, 2026); simvastatin (updated August 25, 2026); clarithromycin (effective December 9, 2026); and amiodarone (revised June 2026). The register now points to valid current DailyMed records for simvastatin, amiodarone, and lisinopril.

Two misdirected primary-source links were repaired: BARKLEY-0123 now links to the official 2023 AUA BPH guideline amendment, and BARKLEY-0128 now links to the 2023 AHA/ACC chronic coronary disease guideline's nitrate/PDE5 recommendation. BARKLEY-0248's doxycycline counseling was narrowed to trimester-specific pregnancy risks and pediatric exceptions; BARKLEY-0419 now distinguishes usual-dose fish oil from high-dose purified EPA bleeding-risk evidence; BARKLEY-0421's topic label was repaired. These editorial changes do not constitute independent clinical signoff.


### Latest source and security changes awaiting CI

- Barkley source inventory: 553 questions; 766 reference instances; 723 unique citation strings; 624 directly cited URLs plus five supplemental records (629 total). Dispositions: 185 current, 18 currency-review-required, 58 claim-alignment-review-required, 16 current-source claim-alignment reviews, 2 access-restricted, 1 publisher-status hold, 1 partial-claim/full-text review, 1 full-recommendation review, 2 primary-authority replacements, and 345 pending. These are source-register states, not independent clinical signoff.
- Corrected a clear source mismatch in BARKLEY-0310: Erikson's adult psychosocial sequence now cites the 2026-updated StatPearls chapter, not unrelated PDA/heart-murmur references. Removed redundant older AAFP citations from BARKLEY-0398, BARKLEY-0490, BARKLEY-0472, and BARKLEY-0473. Replaced the intermittent Nature 503 URL with the open-access PMC full text and replaced the NIA detail URL returning 405 with the NIA advance-care-planning overview.
- Verified the USPSTF adult depression recommendation and triaged AAFP sources: the 2024 lumbar stenosis, 2025 SCFE, and 2026 potassium chapters remain current sources with claim review open; six older AAFP secondary reviews are flagged for currency review.
- Password breach screening has been consolidated into a shared server-side Pwned Passwords helper. Unit tests cover the five-character SHA-1 prefix only, Add-Padding, compromised/zero-count matches, malformed responses, non-success status, and network failure. The Supabase native leaked-password setting remains disabled on Free, but registration and recovery are screened by the custom service.
- Recovery-code issuance now revokes the temporary password-verification session with local scope while preserving the caller's existing session. The local account integration test now asserts that the original device session remains valid after code rotation.
- These latest changes have not yet passed current-head CI. The macOS simulator job also remains unverified; the runner was switched to macos-26-intel after the ARM64 runner remained queued.


Additional source work: corrected BARKLEY-0131 to cite ADA Standards of Care—2026 Section 2 recommendation 2.32 and the 2024 ACOG Clinical Practice Update; corrected BARKLEY-0137 to distinguish the USPSTF final recommendation from the joint ACOG/SMFM practice advisory; corrected BARKLEY-0485's nonspecific sulfonamide trigger to dapsone because CPIC classifies dapsone high risk but sulfamethoxazole low-to-no risk; and moved BARKLEY-0381's ACOG mental-health guideline to currency-review-required pending formal reaffirmation/currentness confirmation.


The latest complete inventory recount (after current maternal-health/G6PD citation corrections) confirms 553 questions, 766 reference instances, 723 unique citation strings, and 631 unique URLs (626 directly cited plus five supplemental). All citation variants reconcile exactly; no duplicates or missing/extra variants. Dispositions: 190 current, 20 currency-review-required, 58 claim-alignment-review-required, 16 current-source claim-alignment reviews, two access-restricted, one publisher-status hold, one partial-claim/full-text review, one full-recommendation review, two primary-authority replacements, and 341 pending. The current link scan is running in [#52238816392](https://github.com/RancorHunter/PrepEd/actions/runs/52238816392); the previous 629-URL scan in [#52234529972](https://github.com/RancorHunter/PrepEd/actions/runs/52234529972) reported 484 HTTP 2xx, 140 access-restricted, four network errors, and one HTTP 405. These transport classifications do not establish publisher currentness.


Latest 631-URL scan [#52238854618](https://github.com/RancorHunter/PrepEd/actions/runs/52238854618): 485 HTTP 2xx, 142 access-restricted, three network errors (NCEA and two ASRM pages, all independently confirmed live), zero HTTP 5xx, and one HTTP 405. The USPSTF prostate-screening URL now resolves. The 405 was the older NIA advance-care-planning URL; BARKLEY-0513 has been corrected to the current NIA canonical Advance Care Planning: Advance Directives for Health Care URL. A rerun will verify it.


AAOS publisher-currentness verification moved five sources out of pending: acute meniscal pathology (2024), ACL injuries (2022), carpal tunnel syndrome (2024), hip fractures in older adults (2021), and rotator cuff injuries (2025). All remain listed in AAOS's current CPG catalogue. Their dispositions are current-source/claim-alignment-review-required; no claim-level clinical approval is implied.

Latest link scan [#52239050482](https://github.com/RancorHunter/PrepEd/actions/runs/52239050482) confirms 631 URLs: 485 HTTP 2xx, 142 access-restricted, three network errors (NCEA and both ASRM pages, each independently confirmed live), zero HTTP 5xx, and one HTTP 405. The 405 is NIA's current canonical advance-care-planning page, which is independently confirmed by the publisher search listing but presents a human-verification response to automated scanning. The USPSTF prostate-screening URL now resolves. A 405/403/network classification is not proof of a dead source.


**Current Barkley source checkpoint (supersedes earlier counts):** 631 source records (626 directly cited URLs plus five supplemental); 766 reference instances; 723 unique citation strings. Dispositions: 190 current, 19 currency-review-required, 58 claim-alignment-review-required, 29 current-source/claim-alignment-review-required, two access-restricted, one publisher-status hold, one partial-claim/full-text review, one full-recommendation review, two primary-authority replacements, and 336 pending. Qualified independent clinical signoff has not been obtained.

The latest 631-URL scan, [#52239050482](https://github.com/RancorHunter/PrepEd/actions/runs/52239050482), reports 485 HTTP 2xx, 142 access-restricted, three network errors (NCEA and both ASRM pages, all independently confirmed live), zero HTTP 5xx, and one HTTP 405 (NIA's current canonical page, independently confirmed via NIA search but blocked by automated human verification). The USPSTF prostate-screening URL now resolves. Current-head content/core verification is running in [#52239248034](https://github.com/RancorHunter/PrepEd/actions/runs/52239248034); its latest job status must be checked before claiming CI green on this exact head.


**Current Barkley inventory (supersedes earlier counts):** 553 questions; 766 reference instances; 720 unique citation strings; 628 directly cited URLs plus five supplemental records (633 total). Dispositions: 189 current, 20 currency-review-required, 58 claim-alignment-review-required, 30 current-source/claim-alignment-review-required, two access-restricted, one publisher-status hold, one partial-claim/full-text review, one full-recommendation review, two primary-authority replacements, and 329 pending. All citation variants and per-source reference-instance counts reconcile exactly to the active bank. Qualified independent clinical signoff remains outstanding.

Urology source updates: BARKLEY-0120 cites the 2026 AUA surgical stone and EAU urolithiasis guidelines; BARKLEY-0121 cites the 2025-amended AUA/SUFU hematuria guideline; BARKLEY-0122 cites the 2026 AUA BPH medical-management guideline; BARKLEY-0125/0126 now use the official EAU 2026 acute-scrotum chapter; BARKLEY-0181, 0284/0285, and 0371 reflect current AUA publisher status. BARKLEY-0371 taxonomy is corrected to renal-genitourinary. The AUA Acute Scrotum curriculum remains on currency review pending confirmation of its last revision date.

The 633-URL link audit is queued in [#52239601573](https://github.com/RancorHunter/PrepEd/actions/runs/52239601573). The latest completed scan of the previous 631-URL set [#52239050482](https://github.com/RancorHunter/PrepEd/actions/runs/52239050482) reported 485 HTTP 2xx, 142 access-restricted, three publisher-confirmed-live network-error pages (NCEA and two ASRM pages), zero HTTP 5xx, and one NIA human-verification HTTP 405.


Completed 633-URL publisher-link scan [#52239601573](https://github.com/RancorHunter/PrepEd/actions/runs/52239601573): 487 HTTP 2xx, 142 access-restricted (401/403/407), three network errors, zero HTTP 5xx, and one HTTP 405. NCEA and both ASRM network-error pages are independently confirmed live via publisher search. The NIA canonical page is confirmed current by NIA's publisher search but automated scanning returns a human-verification 405. The USPSTF prostate-screening URL resolves. No source is labeled dead solely from access restriction or transport error.


BARKLEY-0123's superseded AUA 2023 BPH citation was replaced with the official 2026 AUA guideline Part II medical-management source. The finasteride/PSA claim continues to cite current FDA labeling; clinician claim review remains open.

**Current exact source inventory:** 553 questions, 766 reference instances, 720 unique citation strings, 628 directly cited URLs plus five supplemental records (633 total). Dispositions: 189 current, 20 currency-review-required, 58 claim-alignment-review-required, 30 current-source/claim-alignment-review-required, two access-restricted, one publisher-status hold, one partial-claim/full-text review, one full-recommendation review, two primary-authority replacements, and 329 pending. Full-bank citation reconciliation passes with no missing/extra variants.

The current 633-URL scan including the updated AUA BPH URL is queued in [#52239896612](https://github.com/RancorHunter/PrepEd/actions/runs/52239896612). Prior 633-URL scan [#52239601573](https://github.com/RancorHunter/PrepEd/actions/runs/52239601573) recorded 487 HTTP 2xx, 142 access-restricted, three publisher-confirmed-live network errors, zero HTTP 5xx, and one NIA human-verification HTTP 405.


### Live Supabase release-gate verification — 2026-12-28

Read-only inspection confirms the sole PrepEd Supabase project is healthy on PostgreSQL 17. Production has only the three baseline migrations and only the deployed `username-register` v2 Edge Function. The development atomic-progress/recovery migration and `issue-recovery-code`, `recover-account`, and `delete-account` functions are not deployed. The production `merge_user_progress` RPC is absent.

The live `user_progress` table has RLS enabled and owner-matched SELECT/INSERT/UPDATE policies; UPDATE includes both `USING` and `WITH CHECK`. Its Auth-user foreign key cascades on delete. The deployed registration function enforces the rate limit and password length but does not use the development branch's HIBP range-check helper. Security Advisor currently reports leaked-password protection disabled; Supabase documentation states native leaked-password protection is available on Pro and above. The project remains Free; no upgrade or paid resource was created.

Only one Supabase project is present in the connected organization; no isolated staging project exists. No production changes, account changes, or user-data reads were performed. Staging acceptance and production deployment remain explicit-authorization gates.


## Native iOS regression status — 2026-12-28

### Automated evidence already present in the source branch

- Core tests include an offline content-cache fallback test: after a successful bank download, a simulated `notConnectedToInternet` response still loads the cached question bank.
- Storage-key tests verify local progress, bookmarks, bookmark changes, active sessions, and session history remain separated by account and certification.
- Local Supabase integration covers two sessions on one account, concurrent cloud progress merges, cross-account RLS isolation, recovery-code rotation/reset, and account deletion/cascade.
- Source-level accessibility review records semantic system colors, explicit high-contrast ice-blue accents, Dynamic Type-friendly text styles, accessible labels/hints, and minimum 44-point targets for key account/bookmark controls.

### Current-head validation

- Current source head at this checkpoint: `a5b8ad43f86b6adeb23c8c6f25f7d930a82c41c2`.
- GitHub Actions run [#52242109704](https://github.com/RancorHunter/PrepEd/actions/runs/52242109704) was triggered for the preceding code head; its Linux core/content and Barkley jobs were still running at the time of this update. The documentation-only follow-up commit triggers a fresh current-head run. No result is asserted here.
- Earlier run [#52241677598](https://github.com/RancorHunter/PrepEd/actions/runs/52241677598) passed Swift core/content and Barkley audit jobs on its earlier head, while its `macos-26-intel` simulator job remained queued. That is not simulator acceptance.

### Still open — do not treat as release-ready

1. Obtain a completed macOS simulator build, install, launch, and system/light/dark screenshot artifacts on the current source head.
2. Add or execute app-level failure injection for simultaneous token refresh, refresh rejection, sign-out during refresh, and account replacement while requests are in flight.
3. Execute app-level progress-sync interruption/reconnect tests and verify no lost attempts/bookmark tombstones after foreground retry.
4. Add automated active-session snapshot restore/rejection tests, including account mismatch, certification mismatch, deleted questions, and invalid option IDs.
5. Complete manual VoiceOver traversal, largest Dynamic Type, increased contrast, Reduce Motion, Full Keyboard Access, switch control, iPad pointer, rotation, and narrow-device layout acceptance. Simulator screenshots and calculated accent contrast do not replace this matrix.
6. Complete isolated staging acceptance and controlled test-account acceptance only after explicit authorization. Production migration/Edge Function deployment, Supabase Auth configuration changes, paid upgrades, and release remain blocked.


## Native iOS test additions — 2026-12-28

- `AccountService` now accepts an injected `URLSession` for deterministic Apple-platform failure testing. `PrepEdAppTests` covers one-refresh coalescing, delayed refresh after account replacement, sign-out during refresh, transient offline refresh recovery, and progress-sync retry after a transport interruption.
- `StudySessionSnapshotStore` now owns active-session UserDefaults persistence and is used by the app's save/restore/reset paths. Core tests simulate app-process recreation by writing with one store instance and restoring with another, then validate the current certification, account, question IDs, answer IDs, and option order.
- Linux core/content and Barkley checks passed on earlier commit `dbcfaec65b65691fd8b6edaf4be5c74d36d0831a`. The account lifecycle job and macOS simulator job had not completed on that run. Latest source head at the time of this update is `05ad00cfc1f64bb64f2e334b5478aa25ccad07ca`; its current-head CI and Apple-only failure-injection tests are still pending.
- Earlier snapshot-fixture CI failures were caused by incorrectly escaped interpolation in the test JSON fixture; the source was corrected and the subsequent core run passed. Do not treat the failed earlier runs as current-head failures, and do not claim the new Apple-only tests passed before the macOS runner executes them.

## Manual acceptance and authorization — still blocked

1. Simulator screenshots are not a substitute for a real iPhone/iPad. Complete VoiceOver traversal, maximum Dynamic Type, increased contrast, Reduce Motion, Full Keyboard Access, Switch Control, pointer, rotation, and narrow-width checks on Apple devices and record device/OS/evidence.
2. The connected Supabase organization currently has no isolated staging project. Creating one or enabling a paid branch/project is not authorized; no cloud resource has been created.
3. Controlled real-account acceptance requires explicit authorization and dedicated test-account credentials or approval to create dedicated synthetic staging accounts. Do not use production users or personal progress.
4. Production migration/Edge Function deployment, Supabase Auth configuration changes, paid upgrades, merges, and release remain blocked.


## Current-head account, offline-sync, and restart coverage — 2026-12-28

The native account implementation now rejects stale authentication responses using a request-generation token. Concurrent sign-ins are last-request-wins; failed sign-in does not replace the current account; sign-out invalidates pending sign-ins and token refreshes. Recovery-code and account-deletion responses verify the originating account/session generation before mutating local state.

Eight Apple-only URLProtocol tests cover refresh coalescing, overlapping sign-ins, failed account switching, stale refresh after account replacement, sign-out during refresh, definitive refresh rejection, temporary offline refresh recovery, and interrupted progress sync. The progress test asserts that the exact same request body is sent on retry after a transport interruption. Delayed test responses execute away from URLSession's delegate queue to preserve true request overlap.

Active-session persistence is now encapsulated in `StudySessionSnapshotStore`; the app uses it for save, restore, and reset. Core tests recreate the store to simulate a fresh process, round-trip the snapshot, and reject account/certification mismatch, removed questions, invalid answer IDs, and changed option order.

### Verified CI checkpoint

Run [#52244449648](https://github.com/RancorHunter/PrepEd/actions/runs/52244449648), on code head `9224af92a73ac26fd4554ec964e88ec59e7e6d09`:
- Swift core/content: **81 tests passed, 0 failures**; content inventory, Deno Edge Function type checks, and PostgreSQL 17 concurrency/RLS checks passed.
- Barkley publisher URL audit: **passed**.
- Local Supabase account lifecycle integration: **in progress**.
- macOS 26 native app build and iOS Simulator smoke test: **queued**. The Apple-only app tests, simulator installation/launch, and system/light/dark screenshot artifacts are therefore not yet verified.

The Apple-only test source was separately Swift 6 type-checked in an isolated test harness; that is not a substitute for the queued macOS SwiftPM test run.

## Still open

- Real iPhone/iPad VoiceOver traversal and the full accessibility matrix remain manual acceptance tasks. This environment cannot operate the user's physical Apple device.
- The simulator appearance screenshots are not yet available; even after they are produced, they do not replace manual device acceptance.
- No isolated Supabase staging project exists. Creating it and using dedicated controlled accounts requires explicit authorization. No production users or progress will be used.


## Latest development checkpoint — 2026-12-29

- Current development branch head: `884cb74f03e91aba92a568e01586ba1cbc55237c`.
- The learner-facing study-mode grid now exposes nine modes; bookmark review is a separate utility. A regression test enforces this separation.
- Workflow run [#598](https://github.com/RancorHunter/PrepEd/actions/runs/52434334777) is executing on the immediately preceding commit. Its portable core/content job passed **83 Swift tests with zero failures**; local Supabase lifecycle, isolated staging-account acceptance, and Barkley publisher URL scan jobs passed. The macOS job has passed lint, app-icon generation, and Apple-platform failure-injection setup/tests, and is currently booting the primary iPhone simulator. Simulator XCTest, Xcode analysis, xtool build, install/launch, UI acceptance, and IPA steps have not yet completed.
- Workflow run [#599](https://github.com/RancorHunter/PrepEd/actions/runs/52448349494) targets the current branch head containing the nine-mode correction. It was pending when this checkpoint was recorded; no result is claimed.
- The 83-test result belongs to commit `31a1e3bb29853fee6a5f89c17a96e73cee8064c7`, not the current head. Current-head verification remains required.
- No production merge, deployment, migration, paid upgrade, or xtool source modification has been performed.


## Latest development checkpoint — 2026-12-29 (continued)

- Development branch head at this checkpoint: `cc370b300cf25810ffe3e1197831bbe9bc5d4fac`.
- Nine learner-facing study modes remain separate from the bookmark-review utility. Maestro coverage now asserts the bookmark utility is separate and runs the large-text/contrast flow with the actual accessibility simulator overrides enabled.
- Completed code hardening adds timed-session expiry metadata to completed history and adds native client tests for recovery-code issuance/session preservation and account-recovery request construction. A dedicated Maestro flow checks the recovery form and return-to-sign-in path.
- Run [#598](https://github.com/RancorHunter/PrepEd/actions/runs/52434334777) on earlier commit `31a1e3bb29853fee6a5f89c17a96e73cee8064c7`: core/content **83 tests passed**; local Supabase lifecycle, isolated staging synthetic-account acceptance, and Barkley publisher URL scan passed. The primary iPhone simulator boot succeeded. Its simulator XCTest step was still running at the time of this checkpoint; no result is claimed for that step.
- Earlier run [#597](https://github.com/RancorHunter/PrepEd/actions/runs/52434247079) on Xcode 26.6 passed **83 core tests, 10 Apple app tests, simulator XCTest, and Xcode static analysis**. Its xtool build timed out at the 25-minute step limit while compiling the large dependency graph (1,579 of 1,680 reported build units). The workflow now prefers the verified Xcode 26.6 simulator toolchain, caches the pinned xtool `.build` directory, allows 45 minutes for a cold xtool build, and allows 120 minutes for the complete macOS job.
- Current-head CI is pending after the workflow/cache changes. No merge, production deployment, production migration, paid upgrade, or xtool source modification has been performed.



## Native iOS CI failure analysis — 2026-12-29 (latest)

Run [#598](https://github.com/RancorHunter/PrepEd/actions/runs/52434334777), attempt 2, completed with a macOS simulator-job failure on older source commit `31a1e3bb29853fee6a5f89c17a96e73cee8064c7`. The failure is isolated to the optional iPad simulator boot step: the older workflow parsed a model label (`M5`) as a device identifier, and `simctl` rejected it. Because the step was not configured as best-effort in that run's workflow revision, the subsequent app build/install, app launch, Maestro UI acceptance, and unsigned IPA steps were skipped.

Verified results from that run:
- Apple-platform SwiftPM failure-injection suite: **93 tests passed, 0 failures**.
- iOS Simulator XCTest failure-injection suite: **93 tests passed, 0 failures**.
- Xcode static analysis: **passed**.
- Pinned xtool build: **passed**.
- Secondary iPhone simulator boot: **passed**.
- Ubuntu core/content, local Supabase account lifecycle, isolated staging account acceptance, and Barkley publisher URL scan jobs: **passed**.
- Primary iPhone simulator boot: **passed**.
- iPad simulator boot: **failed** due to the invalid `M5` identifier; this is a workflow device-selection defect, not an app compile or test failure.
- Native app install/launch, UI flows, appearance screenshots, and unsigned device IPA: **not run** because the iPad step stopped the job.
- Best-effort simulator log capture hit its step timeout. The uploaded artifact contains the App Store icon and XCTest result bundle, but no appearance screenshots or IPA. The captured app logs contain no useful app diagnostics.

The current branch head `6a8a3a4d6270520c33841fc7ce89850d34b7ade0` includes the corrective workflow revision: iPad selection reads the structured `simctl ... -j` inventory and passes the simulator UDID, the optional iPad boot is `continue-on-error`, and simulator log collection uses bounded per-device subprocess timeouts. The earlier pending run [#609](https://github.com/RancorHunter/PrepEd/actions/runs/52449855190) was cancelled and provides no current-head evidence.

**Required next verification:** run the full workflow on the current branch head and confirm that the corrected optional iPad step no longer blocks primary iPhone build/install/launch, Maestro acceptance, screenshot capture, and unsigned IPA generation. Until that run completes, current-head CI and native UI acceptance remain unverified. Physical-device signing/installation and manual accessibility acceptance still require the owner's Apple account and hardware.
