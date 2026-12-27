# PrepEd native iOS architecture and source-of-truth plan

**Development branch:** `feat/preped-ios-native-foundation`  
**Application project:** `ios/PrepEd-iOS`  
**Build tool:** separate `RancorHunter/xtool` fork; no xtool source changes are in scope.

## Repository inspection findings

- `RancorHunter/xtool` is a fork of the xtool Swift-based cross-platform Xcode replacement. It supports SwiftPM iOS app projects, device installation, and Apple Developer Services workflows. It is not itself the PrepEd app.
- PrepEd's production branch is `Unified-PrepEd-release` (inspected head `2a20d4f35d9a7208057b4262e7f86d3387004624`). Its static build contains FNP, CMC, and Barkley sources but does not contain the CCRN bank.
- The current all-products development baseline is `feat/aacn-ccrn-adult-foundation` (inspected head `9d3c1d3bf394eef73fd5fd526025c0c87c17af72`). It contains the FNP, CMC, Barkley, and 600-question CCRN source trees, plus the shared certification registry and progress namespaces.
- The CCRN source README explicitly says the default production static build omits the CCRN question asset and that the 600 questions remain draft/internal-preview content. This must remain enforced in the iOS app.
- The certification registry marks FNP-C, FNP-BC, Barkley, and CMC as eligible under their existing standard-session status rules. Barkley's source records carry `reviewStatus: draft`, and the browser deliberately includes that status in its standard release-status list; the native app must mirror this exact policy rather than imposing a new draft-only restriction. CCRN is preview-only and must remain host-gated.
- FNP-C and FNP-BC intentionally share one question bank but have distinct certification IDs, blueprint mappings, and progress namespaces.
- PrepEd's current learner progress uses certification-scoped keys. The Supabase `user_progress` table stores one owner-scoped JSON payload per authenticated user. Native sync must preserve the existing payload/key semantics and row-level security.

## Architecture decisions

1. Keep the web app and native app as independent clients. The existing HTML/CSS/JS browser experience is not replaced.
2. Keep `ios/PrepEd-iOS` as a standalone SwiftPM/SwiftUI project. Use xtool only as the iOS build/deploy tool; do not modify the xtool repository.
3. Treat PrepEd's question banks, blueprints, eligibility mappings, and references as the only content source of truth. Native adapters will normalize existing source formats at runtime; no hand-maintained bank copies or new question IDs.
4. Implement a certification registry in Swift that mirrors stable certification IDs, while fetching authoritative eligibility and content from PrepEd rather than treating local counts as proof of release readiness.
5. Preserve the distinct namespaces for FNP-C, FNP-BC, CCRN Adult, Barkley, and CMC. Do not infer certification identity from question IDs alone.
6. Do not make the 600-question CCRN draft bank available in ordinary learner sessions. CCRN preview access must be explicitly development-gated. Preserve Barkley's current standard-session behavior as configured by the PrepEd registry.
7. Integrate with the existing Supabase auth and `user_progress` service only after confirming the current live auth flow and schema. Never embed service-role credentials or other server secrets in the app.
8. Add parity tests that compare native decoding and certification eligibility with the web adapters and source validators.

## Verified content-source inventory (development baseline)

| Product view | Source inventory | Separation rule |
|---|---:|---|
| AANPCB FNP-C | 1,093 | Shared FNP source; AANPCB mapping and progress |
| ANCC FNP-BC | 1,093 | Shared FNP source; ANCC mapping and progress |
| AACN CCRN Adult | 600 | Separate draft bank; preview-only |
| Barkley Prep | 553 | Separate batches; draft-only in inspected registry |
| AACN CMC | 1,030 | Separate CMC batches and blueprint |

Counts describe source inventory only. They do not mean every item is eligible for normal learner sessions.

## Open architecture gates

- Production currently omits CCRN; a mobile release cannot enable CCRN questions until the question bank is explicitly published through an approved content channel.
- Preserve the browser registry's current Barkley status policy (`releaseStatuses: ["draft"]`); do not independently change its session eligibility during native porting.
- The auth source files and SQL comments have inconsistent historical descriptions (username/password implementation versus passwordless/email comments). Confirm the live Supabase auth contract before implementing native sign-in.
- Confirm the current production content URLs and the exact CMC/Barkley batch inventory before implementing remote loaders.
- No iOS device, Apple signing session, or physical iPhone has been tested by this initial repository inspection.

## Planned implementation sequence

1. Native package, certification registry, and SwiftUI navigation shell.
2. Read-only content transport and per-certification decoders.
3. Question session engine, answer feedback, rationale/distractor/pearl/reference views.
4. Certification-scoped local persistence, attempts, bookmarks, and session history.
5. Verified Supabase authentication and progress sync.
6. Offline cache, conflict handling, and data-version invalidation.
7. Study-mode parity and blueprint-driven mock exams.
8. Automated native tests, source-bank parity tests, simulator QA, accessibility, and physical iPhone installation/acceptance.

No production deployment, app-store publication, or production data migration is authorized by this plan.
