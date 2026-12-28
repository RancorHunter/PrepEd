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
- Supabase Security Advisor reports `auth_leaked_password_protection` as a warning. The native setting is disabled.
- No production schema, Auth setting, Edge Function, or user record was changed in this work.

## Source-branch implementation — not production deployed

### Atomic multi-device synchronization

The development branch now contains `public.merge_user_progress(jsonb)`:

- It derives the user exclusively from `auth.uid()`; clients cannot supply another user's ID.
- It inserts the per-user row if absent, then locks that row `FOR UPDATE` before merging. Concurrent device writes serialize within the database transaction.
- It preserves browser/native-compatible progress keys and merges attempts, bookmarks, timestamped bookmark changes/removal tombstones, exam history, sync metadata, active sessions, and legacy object keys.
- It enforces a 1 MiB payload limit and uses security-invoker execution with the authenticated role.
- Browser and native source clients call the RPC instead of treating client-side read/merge/upsert as the final write.

PostgreSQL 17 CI tests passed on intermediate commit `e0ae0ded115c2f29699060c12518386a4adab78a` (workflow run [#52212013317](https://github.com/RancorHunter/PrepEd/actions/runs/52212013317), core job). Coverage includes two concurrent writers, attempt deduplication, bookmark tombstones, malformed timestamps, exam history, legacy keys, cross-account RLS isolation, recovery-code one-time use, and Auth-deletion cascades.

**Remaining gate:** the migration has not been applied to a staging or production database. Production migration/function deployment and rollout remain blocked pending explicit approval. The new client must not be released against production before the migration and matching Edge Functions are deployed.

### Password recovery

The source branch implements a recovery-code model compatible with username-only accounts that have no deliverable email address:

- Registration creates a cryptographically random 192-bit one-time code; only its SHA-256 hash is stored in a private table.
- Signed-in users can reauthenticate with their current password and rotate the code.
- Signed-out recovery validates the username/code pair, consumes the code once, applies the password policy and Pwned Passwords screening, changes the password, and revokes sessions.
- The native and browser clients display the code once and instruct the user to store it safely.

The recovery Edge Functions and database migration are not deployed to production. Local Auth lifecycle integration is in CI but has not yet produced a successful completed run. This is source implementation, not live-account acceptance.

### Account deletion

The source branch implements a JWT-protected `delete-account` Edge Function that:
1. Resolves the identity from the validated bearer token; it accepts no user ID from the caller.
2. Reauthenticates the current password.
3. Revokes global sessions.
4. Deletes the Auth identity.
5. Relies on the verified `user_progress.user_id ON DELETE CASCADE` relationship and recovery-code cascade.
6. Clears account-scoped local state in the clients.

The function is not deployed to production. Local integration coverage is being completed.

### Leaked-password protection

Supabase's built-in leaked-password protection is a Pro-plan feature, not available on Free. Supabase's current documentation confirms this plan restriction. Registration and account recovery in the source branch use a server-side HaveIBeenPwned Pwned Passwords range check as a free-plan mitigation: only the first five SHA-1 hash characters are sent to the range endpoint.

This does **not** clear the Supabase Security Advisor warning, does not replace the built-in Auth control, and does not retroactively scan existing passwords. Do not upgrade the project or incur paid charges without approval. See https://supabase.com/docs/guides/auth/password-security.

## Controlled account testing

- A local Supabase Auth integration test now creates randomized synthetic accounts and exercises registration, recovery-code rotation, one-time reset, old-code rejection, refresh-token revocation, current-password reauthentication, account deletion, and progress cascade.
- PostgreSQL role/RLS tests use two synthetic identities and confirm one account cannot access another account's progress.
- The integration job initially failed before test execution because GitHub API rate limiting prevented the setup action from resolving the latest Supabase CLI. The workflow now pins Supabase CLI 3.8.0; its rerun is pending.
- No live production account was created, modified, reset, or deleted. No user credentials were inspected.

## Remaining authorization and acceptance gates

1. Complete the pinned-CLI local Supabase Auth lifecycle job and resolve any test failures.
2. Obtain explicit approval before applying the migration or deploying Edge Functions to the production Supabase project.
3. After approval, deploy to an isolated staging environment first and test browser/iOS compatibility, two-device concurrency, account switching, token refresh, recovery, deletion, and RLS.
4. Obtain controlled real-account acceptance using dedicated test accounts; do not use production users or personal progress.
5. Re-run Supabase Security Advisor. The leaked-password warning remains until the plan supports and the setting is enabled; the Free-plan application-level check is only a mitigation.

**Current disposition:** source implementation and PostgreSQL integration tests are in place; production deployment, successful local Auth lifecycle integration, live/staging account acceptance, and native leaked-password protection remain open.