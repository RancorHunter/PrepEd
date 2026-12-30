# PrepEd iOS

A native SwiftUI iOS application maintained independently from the browser app. It consumes existing PrepEd content and services through read-only adapters; it does not maintain manually edited copies of the certification banks.

## Project

- Native SwiftUI application entry point: Sources/PrepEdApp/PrepEdApp.swift.
- Minimum deployment target: iOS 17.
- Bundle identifier: com.preped.mobile.
- Swift Package Manager products: PrepEdApp and PrepEdCore.
- xtool configuration: xtool.yml.
- The separate RancorHunter/xtool repository is the build-tool foundation and is not modified by this project.

## Certification boundaries and current source inventory

| Product | Source and eligibility boundary | Current source count |
|---|---|---:|
| AANPCB FNP-C | Shared FNP bank; AANPCB mapping and clinical review status | 1,093 source / 1,091 eligible |
| ANCC FNP-BC | Same source bank; independent ANCC mapping and progress namespace | 1,093 source / 1,091 eligible |
| Barkley Prep | Separate batch bank; draft-practice stage and browser-compatible draft eligibility | 553 |
| AACN CMC | Separate batch bank; evidence-based review status | 1,030 |
| AACN CCRN Adult | Dedicated feature-branch bank; internal preview only | 600 |

FNP-C and FNP-BC share source questions but retain separate certification IDs, mappings, blueprint selection, and progress namespaces. Barkley and CMC remain separate products.

FNP-C/ANCC FNP-BC and CMC content is fetched from immutable native-development source commit `119ec75e27e6d1ed87f36572f558a58bdd1cfc33`; Barkley practice content is pinned to `788c7dafbe4983881b2e00b95d44c0e789d5d4bd`; CCRN preview content is pinned to `9d3c1d3bf394eef73fd5fd526025c0c87c17af72`. This keeps native content independent of browser production deployments. CCRN is visibly marked as internal preview and is not a learner-release bank.

The native library distinguishes standard-session sources, Barkley draft-practice content, and CCRN internal-preview content. Barkley remains available for practice but is labeled as draft content rather than as a production-reviewed source.

The CI workflow pins the separate xtool build-tool checkout to commit d802c719e43fb2d66a7c7879f7dff75bfdd96a27; the xtool repository itself remains unchanged.

The current FNP source count is 1,093, with 1,091 questions eligible for each certification. FNP-DH-0994 and FNP-DH-0995 remain in the source inventory but are excluded from both certification pools pending independent clinical review and explicit release approval. The historical 1,104-record master was reduced by archiving 20 confirmed duplicate records (1,084), then two later active WHP records brought the reconciled bank to 1,086. Seven subsequent original additions brought the canonical source to 1,093. The 11-record difference from the historical pre-dedup count is therefore explained by the duplicate-removal and later-addition history, not an unresolved inventory gap. See CONTENT-INVENTORY-RECONCILIATION.md for the record-level provenance.

AACN's December 10, 2026 administration FAQ states that both CCRN Adult and CMC exam administration remain suspended until further notice. AACN anticipates CCRN Adult resumption toward the end of Q1 2027 and CMC toward the end of Q2 2027; both timelines are subject to change. The app displays the applicable warning for each product and must not represent either exam as currently schedulable.

## Implemented native experience

- Certification library and certification overview.
- Persistent System / Light / Dark appearance preference, stored locally and available from account settings; native screen colors adapt to the selected color scheme.
- Apple privacy manifest (`Resources/PrivacyInfo.xcprivacy`) declares app-linked account identifiers, study interactions, authentication credentials, no tracking, and the app-only UserDefaults required-reason API (`CA92.1`). CI validates the manifest and verifies it is present in both the simulator app bundle and unsigned device IPA.
- Question presentation with per-session answer-option shuffling while retaining original answer IDs.
- Correct-answer rationale, explanations for distractors, clinical pearls, and references.
- Nine learner-facing study modes: Question of the Day, Quick 10, Timed Quiz, Missed Questions, Weakest Subject, Build Your Own, Level Up, Mock Exam, and Concept Quiz. Saved questions are reviewed through a separate Review bookmarks utility.
- Subject and concept filters, configurable custom session length, and timed-session expiry.
- Blueprint-driven mock exams:
  - FNP-C: 150 total / 135 scored / 15 simulated pretest / 180 minutes, including domain and age-group marginals.
  - FNP-BC: 175 total / 150 scored / 25 simulated pretest / 210 minutes.
  - CCRN Adult: 150 total / 125 scored / 25 simulated pretest / 180 minutes.
  - CMC: 90 total / 75 scored / 15 simulated pretest / 120 minutes, using AACN's updated test plan effective November 19, 2026 (21% / 21% / 44% / 14%).
  - Barkley: separate 100-question proportional mock exam.
- Mock exams suppress correctness feedback until post-exam review. Simulated pretest items are excluded from scores and progress attempts; unanswered scored questions are recorded at completion.
- Progress summary with unique completed-question count over the active certification bank, latest answered-result accuracy, unique missed questions, saved questions, and weakest subject.
- Account/certification-scoped bookmarks with timestamped cloud changes, cross-device merge, and a separate Review bookmarks utility.
- Username/password account registration and sign-in; one-time recovery-code enrollment/rotation and password reset; current-password-confirmed account deletion.
- Keychain-backed credentials and account/certification-scoped local progress.
- Browser-compatible user_progress payload keys. Browser and native clients call a row-locked server-side merge RPC; PostgreSQL integration tests cover concurrent writers, bookmark tombstones, legacy progress, RLS isolation, and account-deletion cascades. Native exam history merges by stable session UUID, preserves distinct same-time sessions, and prefers newer/more-complete summaries over stale device copies while retaining legacy browser composite-key compatibility. The latest history-merge migration is applied only to isolated staging; production remains unchanged.
- Per-source-file disk cache with HTTP cache revalidation and offline fallback after content has been downloaded. Cache storage is best-effort and may be purged by iOS.

Level Up uses difficulty tags that actually exist in each bank. The current Barkley bank has only the moderate tag and CMC has no difficulty tags, so those products currently fall back to mixed eligible practice rather than inventing difficulty levels.

## Build and test

Requirements: macOS, Xcode 26.6 with iOS Simulator SDKs, and the authorized RancorHunter/xtool repository. The CI workflow installs pinned Swift 6.4.4 for xtool; app/core tests use Xcode's bundled Swift toolchain.

From ios/PrepEd-iOS:
- swift package dump-package
- python3 scripts/content_inventory.py
- swift test
- swift build --target PrepEdApp

To build, install, and launch on an iOS Simulator:
- In the separate RancorHunter/xtool checkout, run swift build -c release and add its .build/release directory to PATH.
- xcrun simctl list devices available
- xcrun simctl boot SIMULATOR-UDID
- xcrun simctl bootstatus SIMULATOR-UDID -b
- xtool dev run --simulator
- xcrun simctl launch SIMULATOR-UDID com.preped.mobile

The CI workflow runs core/content and backend lifecycle checks on Ubuntu, then runs Apple-platform tests, iOS Simulator XCTest, Xcode static analysis, a pinned xtool build, two-iPhone and iPad simulator installation, system/light/dark and accessibility screenshots, Maestro UI acceptance, and an unsigned physical-device IPA build on macOS. It pins the separate RancorHunter/xtool checkout. Simulator and unsigned IPA outputs do not replace physical-device signing and acceptance.

A physical iPhone run still requires a connected device and xtool's device-signing setup. No Apple credentials are stored in this repository or CI.

## Content and release QA

scripts/content_inventory.py validates IDs, answer structure, rationale and reference coverage, item-level FNP audit-register parity, release eligibility versus audit disposition, blueprint domain quotas, FNP-C domain/age feasibility, Barkley proportional allocation, and scored/pretest pool sufficiency against the checked-in banks.

This remains a structural and selection-feasibility audit, not a complete clinical correctness review, publisher-level verification, or independent release approval.

See AUTHENTICATION-SYNC-RELEASE-GATES.md for the verified Supabase security audit and server-side account/synchronization blockers.

Outstanding release gates include production migration/Edge Function deployment after separate approval; current-head CI and simulator acceptance; native two-device UI acceptance; physical-iPhone signing and acceptance; manual VoiceOver, Full Keyboard Access, Switch Control, Reduce Motion, pointer, rotation, and device-layout acceptance; App Store visual review; public privacy/support URLs; and legal review. Local Auth lifecycle and isolated staging synthetic-account API acceptance passed in run #598; those results do not establish native UI or production acceptance. Atomic progress merging, recovery codes, and account deletion are implemented in source; the production Supabase project has not been changed. Bookmark sync uses browser-compatible timestamped add/remove keys.

## Release boundary

- The browser app remains intact and is not replaced by this native project.
- All development changes remain on feat/preped-ios-native-foundation.
- No production deployment, merge, App Store publication, paid service, or xtool source modification is authorized by this project setup.
- Simulator and physical-device acceptance are recorded separately; neither may be inferred from a macOS Swift package build.


## Account security and sync deployment state

The source branch includes four Supabase Edge Functions: `username-register`, `issue-recovery-code`, `recover-account`, and `delete-account`. Recovery uses a 192-bit random one-time code; only its SHA-256 hash is stored, and users can rotate the code while signed in. Account deletion reauthenticates with the current password, revokes sessions, deletes the Auth identity, and relies on account-owned foreign-key cascades. Password registration and recovery use HIBP Pwned Passwords k-anonymity screening as an application-level mitigation. Supabase's native leaked-password-protection setting remains disabled on the Free plan.

The atomic merge RPC, recovery-code table/functions, and new Edge Functions are not deployed to production. Apply and validate them in an isolated staging environment before any production release. Existing production Supabase data and settings have not been changed.
