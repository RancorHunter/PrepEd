# Authentication, account security, and synchronization release gates

**Audit date:** 2026-12-28  
**Supabase project:** PrepEd (`ljawmtymhkdqgbkudzmi`)  
**Scope:** read-only inspection of production Supabase plus source-branch implementation and local CI evidence.

## Production configuration — verified

- Project status: `ACTIVE_HEALTHY`; PostgreSQL 17.
- `public.user_progress` has RLS enabled and owner-scoped SELECT/INSERT/UPDATE policies based on `auth.uid() = user_id`.
- The `user_progress.user_id` foreign key cascades on Auth-user deletion.
- Production migration history contains only:
  - `20261222225951_prepped_user_progress_rls`
  - `20261222230011_restrict_progress_table_grants`
  - `20261225055558_registration_rate_limit`
- Production Edge Function inventory contains only `username-register` version 2 (`verify_jwt=false`). Production does **not** yet have `merge_user_progress`, `issue-recovery-code`, `recover-account`, or `delete-account`.
- Supabase Security Advisor reports auth_leaked_password_protection as a warning. The native setting is disabled on the Free plan; registration and recovery use a custom HIBP Pwned Passwords range check that sends only the first five SHA-1 hash characters.
- No production schema, Auth setting, Edge Function, or user record was changed in this work.

## Source-branch implementation — not production deployed

### Atomic multi-device synchronization

The development branch now contains `public.merge_user_progress(jsonb)`:

- It derives the user exclusively from `auth.uid()`; clients cannot supply another user's ID.
- It inserts the per-user row if absent, then locks that row `FOR UPDATE` before merging. Concurrent device writes serialize within the database transaction.
- It preserves browser/native-compatible progress keys and merges attempts, bookmarks, timestamped bookmark changes/removal tombstones, exam history, sync metadata, active sessions, and legacy object keys.
- It enforces a 1 MiB payload limit and uses security-invoker execution with the authenticated role.
- Browser and native source clients call the RPC instead of treating client-side read/merge/upsert as the final write.

The latest completed core job for app/content commit `a388f9a879f8c3d594ca959471546cd7d493f03d` passed in workflow run [#52216783017](https://github.com/RancorHunter/PrepEd/actions/runs/52216783017). It passed all 77 Swift tests, the complete content inventory, Deno Edge Function type checks, and PostgreSQL 17 atomic-merge/concurrency/RLS/recovery-code tests. The same run's local Supabase Auth lifecycle job also passed.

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

**Current disposition:** source implementation, all 77 Swift tests, PostgreSQL concurrency/RLS tests, and the local Supabase Auth lifecycle have passed CI. Production/staging deployment and controlled account acceptance remain unapproved and incomplete. Native leaked-password protection remains unavailable on the current Free plan. The custom registration/recovery HIBP screening is now shared and has dedicated fail-closed/k-anonymity unit tests; current-head CI and staging acceptance are pending.

### Recovery failure-path hardening (2026-12-28)

A consumed recovery code is now restored only when Supabase Auth returns a definitive 4xx password-update rejection. For 5xx, timeout, or otherwise ambiguous outcomes, the code is not restored because the password may already have changed; the endpoint returns a support-reconciliation response. This avoids accidentally making a one-time code reusable after an ambiguous commit. The failure-injection cases still need explicit staging validation. The 4xx-restoration change was validated by local Supabase Auth lifecycle integration in run #52217253594.


### API-level multi-device and account-isolation test expansion

The local Supabase Auth integration script now signs into the same synthetic account twice (two independent sessions), submits concurrent merge_user_progress requests to the same certification key, and verifies both question attempts survive. It also creates a second account using the same local progress key, verifies the second account cannot read the first account's row under RLS, and confirms deleting the first account leaves the second account and its progress intact. The first run (#52219466451) exposed a test-fixture issue: the second synthetic account used the public registration endpoint and correctly hit its rate limit (HTTP 429). The fixture now uses the local service-role admin endpoint to create only the second test identity; the public registration rate limit is unchanged. The corrected rerun is pending.


## Recovery-code session hygiene and breached-password screening

Registration and password recovery use a shared Pwned Passwords range helper. It sends only the first five SHA-1 hash characters with the Add-Padding header; the full password and digest are never transmitted. The helper fails closed for non-success responses, malformed/empty responses, and network failures. Dedicated Deno unit tests now cover compromised-password detection, zero-count suffixes, prefix-only requests, padding, malformed responses, and service failures. The native Supabase leaked-password setting remains disabled because it is not available on the current Free plan; the custom check is the no-upgrade mitigation for new and recovered passwords, not a retroactive scan of existing accounts.

Issuing a recovery code previously created a temporary password-verification Auth session without explicitly revoking it. The source implementation now calls the Admin sign-out API with local scope for that temporary session, preserving the caller's existing device session. The local account-flow integration test verifies the original access token remains valid after recovery-code issuance. These changes await current-head CI and staging acceptance.
