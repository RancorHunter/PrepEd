# Authentication, account security, and synchronization release gates

**Audit date:** 2026-12-28  
**Supabase project:** PrepEd (`ljawmtymhkdqgbkudzmi`)  
**Scope:** read-only inspection of production Supabase plus source-branch implementation and local CI evidence.

## Production configuration — verified

- Project status: `ACTIVE_HEALTHY`; PostgreSQL 17.
- `public.user_progress` has RLS enabled and owner-scoped SELECT/INSERT/UPDATE policies based on `auth.uid() = user_id`.
- The `user_progress.user_id` foreign key is verified as `ON DELETE CASCADE` (`pg_constraint.confdeltype = 'c'`). The live RLS policies are owner-scoped for SELECT, INSERT, and UPDATE; UPDATE has both `USING` and `WITH CHECK` predicates. The live table currently contains one row; no row contents were read.
- Production migration history contains only:
  - `20261222225951_prepped_user_progress_rls`
  - `20261222230011_restrict_progress_table_grants`
  - `20261225055558_registration_rate_limit`
- Production Edge Function inventory contains only `username-register` version 2 (`verify_jwt=false`). Its deployed source validates username/password length and registration rate limits, but has no breached-password check. Production does **not** yet have `merge_user_progress`, `issue-recovery-code`, `recover-account`, or `delete-account`.
- Supabase Security Advisor reports `auth_leaked_password_protection` as a warning. The native setting is disabled; Supabase's current docs state this control is Pro plan and above. The deployed production `username-register` v2 source was inspected and **does not** perform the custom HaveIBeenPwned range check. The HIBP range helper exists only in the development branch and has not been deployed.
- No production schema, Auth setting, Edge Function, or user record was changed in this work.

## Source-branch implementation — not production deployed

### Atomic multi-device synchronization

The development branch now contains `public.merge_user_progress(jsonb)`:

- It derives the user exclusively from `auth.uid()`; clients cannot supply another user's ID.
- It inserts the per-user row if absent, then locks that row `FOR UPDATE` before merging. Concurrent device writes serialize within the database transaction.
- It preserves browser/native-compatible progress keys and merges attempts, bookmarks, timestamped bookmark changes/removal tombstones, exam history, sync metadata, active sessions, and legacy object keys.
- It enforces a 1 MiB payload limit and uses security-invoker execution with the authenticated role.
- Browser and native source clients call the RPC instead of treating client-side read/merge/upsert as the final write.

The core job in workflow [#52239050482](https://github.com/RancorHunter/PrepEd/actions/runs/52239050482) passed on commit `8e983f9f796307fa33cce44e1f25f1c6d9b5ff35`: Swift core tests, complete source inventory, Deno Edge Function type checks, and PostgreSQL 17 atomic-merge/concurrency/RLS tests. Its local Supabase Auth integration job also passed, including two concurrent device sessions, cross-account RLS isolation, recovery-code rotation/reset, account deletion, and per-account progress cascade. The source head has since advanced with content/audit-only corrections; the current-head run is tracked separately. The native iOS Simulator job remains queued/in progress and has not produced acceptance evidence.

**Remaining gate:** the migration has not been applied to a staging or production database. Production migration/function deployment and rollout remain blocked pending explicit approval. The new client must not be released against production before the migration and matching Edge Functions are deployed.

### Password recovery

The source branch implements a recovery-code model compatible with username-only accounts that have no deliverable email address:

- Registration creates a cryptographically random 192-bit one-time code; only its SHA-256 hash is stored in a private table.
- Signed-in users can reauthenticate with their current password and rotate the code.
- Signed-out recovery validates the username/code pair, consumes the code once, applies the password policy and Pwned Passwords screening, changes the password, and revokes sessions.
- The native and browser clients display the code once and instruct the user to store it safely.

The recovery Edge Functions and database migration are not deployed to production. Local Supabase Auth lifecycle integration, including the later 4xx-restoration hardening, passed in CI run #52217253594. This is synthetic local acceptance, not live-account or staging acceptance.

### Account deletion

The source branch implements a JWT-protected `delete-account` Edge Function that:
1. Resolves the identity from the validated bearer token; it accepts no user ID from the caller.
2. Reauthenticates the current password.
3. Revokes global sessions.
4. Deletes the Auth identity.
5. Relies on the verified `user_progress.user_id ON DELETE CASCADE` relationship and recovery-code cascade.
6. Clears account-scoped local state in the clients.

The function is not deployed to production. Local integration coverage passed in CI run #52217253594, including account deletion and progress cascade.

### Leaked-password protection

Supabase's built-in leaked-password protection is a Pro-plan feature, not available on Free. Supabase's current documentation confirms this plan restriction. Registration and account recovery in the source branch use a server-side HaveIBeenPwned Pwned Passwords range check as a free-plan mitigation: only the first five SHA-1 hash characters are sent to the range endpoint.

This does **not** clear the Supabase Security Advisor warning, does not replace the built-in Auth control, and does not retroactively scan existing passwords. Do not upgrade the project or incur paid charges without approval. See https://supabase.com/docs/guides/auth/password-security.

## Controlled account testing

- A local Supabase Auth integration test now creates randomized synthetic accounts and exercises registration, recovery-code rotation, one-time reset, old-code rejection, refresh-token revocation, current-password reauthentication, account deletion, and progress cascade.
- PostgreSQL role/RLS tests use two synthetic identities and confirm one account cannot access another account's progress.
- The integration job initially failed because of GitHub API rate limiting during Supabase CLI setup and then exposed a missing baseline `user_progress` migration in the source branch. The branch now restores the two already-applied production baseline migration files and explicitly reloads the PostgREST schema cache after local migrations. Supabase CLI 3.8.0 is pinned. The expanded local Auth lifecycle passed in run #52232103782, including two-device concurrent progress merge, cross-account RLS isolation, account deletion, and per-account progress cascade. A new assertion now verifies that issuing a recovery code preserves the caller's existing session after the temporary password-verification session is revoked.
- No live production account was created, modified, reset, or deleted. No user credentials were inspected.

## Remaining authorization and acceptance gates

1. Obtain explicit authorization for isolated staging deployment and failure-injection tests; the pinned-CLI local Auth lifecycle has passed.
2. Obtain explicit approval before applying the migration or deploying Edge Functions to the production Supabase project.
3. After approval, deploy to an isolated staging environment first and test browser/iOS compatibility, two-device concurrency, account switching, token refresh, recovery, deletion, and RLS.
4. Obtain controlled real-account acceptance using dedicated test accounts; do not use production users or personal progress.
5. Re-run Supabase Security Advisor. The leaked-password warning remains until the plan supports and the setting is enabled; the Free-plan application-level check is only a mitigation.

**Current disposition:** source implementation, all 77 Swift tests, PostgreSQL concurrency/RLS tests, and the local Supabase Auth lifecycle have passed CI. Production/staging deployment and controlled account acceptance remain unapproved and incomplete. Native leaked-password protection remains unavailable on the current Free plan. The custom registration/recovery HIBP screening is now shared in the development branch and has dedicated fail-closed/k-anonymity unit tests. It is not deployed to production.

### Recovery failure-path hardening (2026-12-28)

A consumed recovery code is now restored only when Supabase Auth returns a definitive 4xx password-update rejection. For 5xx, timeout, or otherwise ambiguous outcomes, the code is not restored because the password may already have changed; the endpoint returns a support-reconciliation response. This avoids accidentally making a one-time code reusable after an ambiguous commit. The failure-injection cases still need explicit staging validation. The 4xx-restoration change was validated by local Supabase Auth lifecycle integration in run #52217253594.


### API-level multi-device and account-isolation test expansion

The local Supabase Auth integration script now signs into the same synthetic account twice (two independent sessions), submits concurrent merge_user_progress requests to the same certification key, and verifies both question attempts survive. It also creates a second account using the same local progress key, verifies the second account cannot read the first account's row under RLS, and confirms deleting the first account leaves the second account and its progress intact. The first run (#52219466451) exposed a test-fixture issue: the second synthetic account used the public registration endpoint and correctly hit its rate limit (HTTP 429). The fixture now uses the local service-role admin endpoint to create only the second test identity; the public registration rate limit is unchanged. The corrected rerun is pending.


## Recovery-code session hygiene and breached-password screening

Registration and password recovery use a shared Pwned Passwords range helper. It sends only the first five SHA-1 hash characters with the Add-Padding header; the full password and digest are never transmitted. The helper fails closed for non-success responses, malformed/empty responses, and network failures. Dedicated Deno unit tests now cover compromised-password detection, zero-count suffixes, prefix-only requests, padding, malformed responses, and service failures. The native Supabase leaked-password setting remains disabled because it is not available on the current Free plan; the custom check is the no-upgrade mitigation for new and recovered passwords, not a retroactive scan of existing accounts.

Issuing a recovery code previously created a temporary password-verification Auth session without explicitly revoking it. The source implementation now calls the Admin sign-out API with local scope for that temporary session, preserving the caller's existing device session. The local account-flow integration test verifies the original access token remains valid after recovery-code issuance. These changes await current-head CI and staging acceptance.


## Additional live-project verification — 2026-12-28

- Supabase organization project listing contains only the single PrepEd project; **no isolated staging project exists**. A separate staging deployment therefore cannot be performed without creating another project or branch, which may incur charges. No project/branch was created.
- Production migration history contains exactly the three migrations listed above. The development migration `20261228020000_atomic_progress_and_recovery` is not applied to production.
- The live `public.user_progress` table has RLS enabled, with owner-matched SELECT/INSERT/UPDATE policies; UPDATE includes both ownership `USING` and `WITH CHECK`. The foreign key to `auth.users` is `ON DELETE CASCADE`. The live merge RPC is absent.
- The live `username-register` version 2 function was inspected read-only. It enforces the registration rate-limit RPC and password length/byte limits, but does not run the HIBP range check. The source-branch helper must not be described as a production mitigation until a separately authorized deployment and verification.
- Supabase Security Advisor currently returns one warning: built-in leaked-password protection disabled. Supabase documentation says the feature is available on Pro and above. This project is on the Free plan; do not upgrade or create paid resources without explicit approval.
- No production schema, Auth setting, Edge Function, or user account was changed during this inspection. No user progress payload or credential was read.


## Native refresh-token and account-switch race hardening — 2026-12-28

The native `AccountService` now coalesces simultaneous expired-session refresh requests into one in-flight refresh operation. This prevents concurrent API calls from redeeming the same rotating refresh token and invalidating one another. A monotonically increasing auth generation plus refresh-token identity checks prevent a refresh response that returns after sign-out, account deletion, or successful account replacement from restoring stale credentials into Keychain or the active account state. Transport failures leave the stored session available for a later retry; definitive refresh rejection clears the session. One-time recovery codes are cleared when a new sign-in starts and on sign-out.

Implementation commits: `9a8bce71d18df0be49dc2762bbcbdec2b63d50b3` and `c15fa6c221e27a47956ef4e4acee014a03066aba`. These source changes are awaiting the current-head CI run; the coalescing and stale-response behavior has not yet received dedicated automated URLSession failure-injection coverage or staging acceptance.

## Interrupted-network and offline recovery evidence

- Content downloads have a dedicated URLProtocol test proving that a previously cached FNP bank remains loadable after the transport becomes unavailable. Multi-file CMC/Barkley content is cached per asset, so successfully downloaded batches remain independently reusable after a partial outage.
- Study attempts, bookmarks, exam history, and active-session snapshots are persisted locally before cloud synchronization. Sync failures surface a pending-sync message; the scene-active lifecycle reissues the local progress, bookmark, and history snapshots when the app returns to the foreground.
- Active-session snapshots are keyed by account and certification and are validated against the current account, certification, available question IDs, and answer-option IDs before restoration. Invalid or stale snapshots are discarded rather than restored into a different account or changed source bank.
- Existing coverage includes content-cache offline fallback and account/certification storage-key isolation. Dedicated app-level transport interruption/reconnect and active-session snapshot restart tests remain outstanding; these require the Apple-platform app test harness and simulator execution.


## Native failure-injection and restart tests — 2026-12-28

The native `AccountService` now accepts an injected `URLSession` while retaining production defaults. The Apple-only `PrepEdAppTests` target uses a custom `URLProtocol` to exercise:

- Two concurrent requests against an expired session share exactly one refresh-token rotation.
- A delayed refresh from account A is rejected after account B signs in.
- A delayed refresh cannot restore credentials after sign-out.
- A temporary offline refresh failure preserves the stored account session so a later request can retry.
- A progress RPC interrupted by a simulated network disconnect fails visibly and can be retried without clearing the signed-in session.

Refresh waiters now share the same cleanup path, so any waiter observing a failed refresh can clear the matching in-flight task and allow a later retry. These tests are committed but remain pending execution on the Apple runner.

Active-session persistence has been extracted into `StudySessionSnapshotStore`, which writes/reads account- and certification-scoped snapshots through UserDefaults. The app uses this store on save, restore, and reset. Core tests recreate the store instance to simulate a fresh app process and validate round-trip recovery; they also reject account/certification mismatch, missing source questions, removed answer IDs, and changed option orders.

The Linux core/content suite passed on commit `dbcfaec65b65691fd8b6edaf4be5c74d36d0831a`, including the first set of active-session restore tests. That run's local Supabase lifecycle job was still running and its macOS simulator job remained queued. The latest account-failure test changes are on `05ad00cfc1f64bb64f2e334b5478aa25ccad07ca`; current-head CI has not yet completed. The Apple-only URLProtocol tests have not yet been executed.

## Remaining acceptance limits

- A UserDefaults store recreation test validates durable serialization and the same restore gate used by the app, but it is not a physical process-kill/relaunch test on an iPhone.
- Simulator build/install/launch and system/light/dark screenshots remain unverified until the macOS job runs and uploads artifacts.
- VoiceOver, Dynamic Type, increased contrast, Reduce Motion, Full Keyboard Access, Switch Control, iPad pointer, rotation, and narrow-device acceptance require hands-on Apple-device testing.
- No isolated Supabase staging project exists. No staging project was created because this would create another cloud resource and could incur charges. No real account was created or modified.


## Current authentication and account-switch failure-path coverage — 2026-12-28

The native account service now uses an authentication-request generation in addition to the refresh-session generation. A late successful sign-in response cannot overwrite a newer sign-in, sign-out invalidates pending authentication responses, and failed account-switch attempts preserve the existing signed-in account. Recovery-code issuance and account deletion verify the original account/session generation before changing local account state; a response from a previous account cannot overwrite the current account's recovery-code/session state. Registration clears any stale recovery code and validates inputs before superseding an in-flight authentication request.

The Apple-only `PrepEdAppTests` suite now contains nine URLProtocol failure-injection cases:

1. Concurrent expired-session requests redeem one refresh token only once.
2. A later sign-in wins if an earlier authentication response arrives last.
3. A failed account-switch attempt leaves the original account signed in.
4. A delayed refresh from account A is rejected after account B signs in.
5. A delayed refresh cannot restore a session after sign-out.
6. A definitive refresh-token rejection clears the invalid session.
7. A temporary offline refresh failure preserves the session and permits a later retry.
8. An interrupted progress-sync request can be retried with the exact same request body.
9. A successful account switch replaces the active identity and session.

The test protocol runs delayed responses away from URLSession's delegate queue so account-switch and sign-out races are genuinely concurrent rather than serialized behind a blocking test callback.

Active-session persistence now uses `StudySessionSnapshotStore` in the app's save, restore, and reset paths. The core suite tests store recreation as a process-restart simulation and rejects stale account/certification IDs, missing questions, removed answer options, and changed option order.

### CI checkpoint

On code head `9224af92a73ac26fd4554ec964e88ec59e7e6d09`, run [#52244449648](https://github.com/RancorHunter/PrepEd/actions/runs/52244449648) reports:
- Swift core/content suite: **81 tests passed, 0 failures**; inventory, Deno type checks, PostgreSQL 17 concurrency/RLS checks also passed.
- Barkley publisher URL audit: **passed**.
- Local Supabase account lifecycle integration: **in progress** at this checkpoint.
- macOS 26 simulator build/install/launch and Apple-only URLProtocol tests: **queued**; no simulator result or screenshots exist yet.

The eight Apple-only tests have been source-reviewed and type-checked against a Swift 6 test harness, but they have **not** been executed by the Apple runner. Do not treat them as passed until the macOS job completes.


## Isolated Supabase staging deployment — 2026-12-28

An isolated Free-tier project was created after explicit user authorization and a verified $0/month project quote:

- Project: `PrepEd-iOS-Staging`
- Project ref: `zqkkfekpjgktdcnroqje`
- Region: `us-east-1`
- API URL: `https://zqkkfekpjgktdcnroqje.supabase.co`
- Production project `ljawmtymhkdqgbkudzmi` was not modified.

The staging database now has the three production baseline migrations reconstructed from read-only production catalog inspection, plus the branch's `20261228020000_atomic_progress_and_recovery.sql` migration. The rate-limit HMAC pepper was generated independently in staging; no production data or secret was copied.

The following branch Edge Functions are deployed to staging only: `username-register` v5, `recover-account` v3, `issue-recovery-code` v2, and `delete-account` v3. The username registration and recovery functions include the branch's k-anonymity Pwned Passwords screening helper. JWT verification remains disabled only for public registration/recovery endpoints; authenticated recovery-code issuance and account deletion require JWT verification. Staging CORS allowlists localhost origins rather than the production web origin.

Initial staging checks:
- `user_progress` exists with RLS enabled and all three owner-scoped policies.
- Anonymous users cannot read progress or execute the merge/recovery RPCs.
- Authenticated users can execute `merge_user_progress`.
- Only `service_role` can execute the private recovery/rate-limit RPCs.
- Registration rate-limit RPC returned an allowed result for a synthetic staging-only test identifier.
- Supabase linter reports informational `rls_enabled_no_policy` findings for the private tables. These tables intentionally have no client policies and have no grants to client roles; access is restricted to their narrowly granted security-definer RPCs.
- Staging security/performance/health checks completed; no critical or warning findings were returned, only the expected informational private-table RLS findings.

Native app builds can target staging without changing the production defaults by setting these process environment variables in the launch environment:
`PREPED_SUPABASE_URL=https://zqkkfekpjgktdcnroqje.supabase.co`
`PREPED_SUPABASE_PUBLISHABLE_KEY=<staging publishable key>`

**Still outstanding:** controlled synthetic account registration/sign-in, two-device progress concurrency, recovery-code rotation and one-time recovery, account deletion/cascade, and live native-client acceptance have not yet been executed against staging. The connected management interface can deploy functions and run SQL but does not expose a direct Auth Admin user-creation or arbitrary HTTP POST action, so no credentials or synthetic user records have been fabricated through SQL. Use the native client against the staging URL and a dedicated synthetic account for these acceptance tests. Production remains untouched.


## Staging acceptance automation (2026-12-28)

A dedicated GitHub Actions job, `staging-account-acceptance`, now runs against the isolated `PrepEd-iOS-Staging` project using only its public publishable key. It creates two random synthetic accounts through the deployed `username-register` endpoint and is designed to remove both through the authenticated `delete-account` endpoint after the assertions complete. No production project, production credentials, or production accounts are used.

The acceptance script verifies:
- Public registration and password sign-in for both synthetic accounts.
- Refresh-token rotation; an immediate parent-token retry must return the already-active child token, while replay of a superseded grandparent token after the reuse interval must be rejected and terminate that session.
- Recovery-code rotation, rejection of the superseded code, successful one-time recovery, and rejection of code reuse.
- Two independent sessions for one account writing concurrently without losing either progress attempt.
- Cross-account RLS isolation and independent progress rows.
- Account deletion and progress cascade.

The script runs on the next branch workflow push. Its result must be read from the actual job log before marking staging acceptance complete. The existing local Supabase integration has already passed registration, recovery rotation and one-time recovery, password change, two-device concurrent synchronization, cross-account RLS isolation, reauthentication, account deletion, and per-account progress cascade. A separate native failure-injection test now covers a successful account switch in addition to failed/stale switch races.

Still external to hosted CI: physical iPhone acceptance, real-device VoiceOver/Dynamic Type/touch-target review, and any required App Store/TestFlight provisioning. Simulator success is not a substitute for physical-device acceptance.


## Current-head acceptance checkpoint — 2026-12-28

- Current branch head: `71446e0260568dd0fba5291e7513f3a63bb7c3b1` on `feat/preped-ios-native-foundation`.
- Current-head workflow [#52250286894](https://github.com/RancorHunter/PrepEd/actions/runs/52250286894): Swift core/content audit and Barkley publisher audit passed. The local Supabase lifecycle and macOS Simulator jobs are still pending at this checkpoint.
- Local Supabase lifecycle run [#52249903895](https://github.com/RancorHunter/PrepEd/actions/runs/52249903895) passed the complete synthetic account lifecycle, including the corrected refresh-token chain behavior, recovery, two-session synchronization, RLS isolation, deletion, and progress cascade.
- Staging acceptance run #52250286894 reached the staging registration endpoint but its second synthetic registration was rate-limited (HTTP 429). This was caused by multiple overlapping CI attempts sharing a source-IP rate-limit window; it is not evidence of an account-flow defect. All synthetic users, progress rows, and recovery-code rows were cleaned up. The staging rate-limit counter table was reset after the older staging jobs completed, and staging acceptance jobs are now serialized by a workflow concurrency group to prevent overlapping attempts.
- The refresh-token test now follows Supabase's documented rotation-chain semantics: replaying the immediate parent returns the active child (safe retry); after another rotation, replaying the original grandparent token outside the reuse interval is rejected. The rejection invalidates that session, so the test signs in again before continuing recovery and multi-device checks.
- The macOS simulator job is configured to build, install, and launch the app; capture system, light, dark, largest Dynamic Type, and increased-contrast screenshots; and run the Apple-only nine-case URLProtocol failure-injection suite. These checks are not marked passed until the runner completes and artifacts are inspected.
- Physical iPhone acceptance remains external. No production database, Auth setting, Edge Function, or account was changed.


## Latest isolated staging acceptance — 2026-12-29

GitHub Actions run [#598](https://github.com/RancorHunter/PrepEd/actions/runs/52434334777) completed the isolated `PrepEd-iOS-Staging` API acceptance job successfully using the staging publishable key and two randomized synthetic accounts. The job log reported successful:
- Username registration and password sign-in through the deployed staging registration endpoint.
- Refresh-token rotation, safe immediate-parent retry, and rejection of superseded-token replay.
- Recovery-code rotation, rejection of the old code, one-time password recovery, and rejection of recovery-code reuse.
- Revocation of previously issued access JWTs after password recovery and local sign-out.
- Concurrent progress writes from two sessions for one account, with both attempts preserved.
- Cross-account RLS isolation and independent account progress.
- Account deletion, refresh-token rejection, and progress cascade.

The script deletes both synthetic accounts through the staging account-deletion endpoint after successful assertions. This is API-level staging acceptance, not a native iOS UI test and not a production test. No production account, schema, Auth setting, or Edge Function was changed.

**Current disposition:** local Supabase lifecycle and isolated staging synthetic-account API acceptance have passed. Native simulator UI acceptance, including the two-device Maestro flow and recovery-form interaction, remains pending on the macOS workflow. Production migration/Edge Function deployment remains blocked pending separate approval. The Free-plan built-in leaked-password-protection setting remains unavailable; staging registration/recovery uses the application-level HIBP range check.
