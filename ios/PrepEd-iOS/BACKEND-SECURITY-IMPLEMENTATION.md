# Supabase additive migration: atomic progress merge and recovery codes

This migration is prepared in source only. It has **not** been applied to production or a staging database.

## Changes
- Adds `public.merge_user_progress(jsonb)`, an authenticated, security-invoker RPC. It derives ownership from `auth.uid()`, locks the user's row, merges against the latest committed payload, and returns the merged result.
- Preserves browser-compatible progress, bookmark changes/tombstones, exam history, unknown keys, and active-session timestamps.
- Adds private, RLS-enabled, non-client-readable one-time recovery-code storage.
- Adds service-role-only functions to store a SHA-256 recovery-code hash and atomically consume it once.

## Preconditions and limitations
- The app must not switch to the RPC until this migration is applied to the target Supabase project.
- Existing accounts have no recovery code until they explicitly enroll in a recovery mechanism. The registration endpoint issues codes only after the updated Edge Function is deployed. Users must save the code outside the app.
- A recovery code is a bearer credential. Display it once, never log it, and recommend storing it in a password manager.
- The SQL function is additive; it does not rewrite existing user rows.
- The function has a 1 MiB payload cap. Confirm actual maximum payload sizes before enabling it.

## Required staging tests
1. Unauthenticated invocation is denied.
2. User A cannot read, modify, or merge User B's payload.
3. Two simultaneous calls for one user preserve both independent updates.
4. Replaying an identical attempt or history entry does not duplicate it.
5. A newer bookmark removal is not undone by an older device's bookmark array.
6. FNP, Barkley, CCRN, CMC, FNP-C, and FNP-BC keys remain separate.
7. Unknown top-level keys survive.
8. Invalid JSON type and payloads over 1 MiB are rejected.
9. Recovery hashes are unreadable to anon/authenticated roles.
10. A recovery code is consumed once only and cannot be reused.
11. Deleting an Auth user cascades their progress and recovery-code rows.
12. Existing browser and native fixtures round-trip without loss.

## Production boundary
Production schema changes remain unapproved. Apply only after staging tests, security review, and explicit production migration authorization.


## Account endpoints now implemented in source

- `username-register`: creates the Auth user, generates a 192-bit random recovery code, stores only its SHA-256 hash through a service-role-only RPC, and returns the code once to the registering user. If recovery-code storage fails, the newly created Auth user is deleted rather than leaving an account with no recovery path.
- `issue-recovery-code`: lets an existing signed-in user enroll or rotate a recovery code after reauthentication with the current password. Requests are rate-limited.
- `recover-account`: applies the same username/password policy, checks the proposed password against HIBP Pwned Passwords using the five-character SHA-1 k-anonymity range, consumes the recovery hash atomically once, updates the password through the Admin API, and revokes sessions.
- `delete-account`: requires a valid user JWT and the current password, revokes sessions, then deletes the Auth identity. The `user_progress` and private recovery-code foreign keys cascade on Auth-user deletion. Browser and native clients clear account-scoped local progress after success.
- The browser and native clients now call `public.merge_user_progress` rather than doing a read/merge/upsert sequence. The SQL row lock serializes concurrent writers for one account.

## Password protection on the no-paid-plan constraint

Supabase's built-in leaked-password-protection setting is a Pro-plan-and-above feature, not available on the Free plan. No upgrade or paid plan was selected. The Edge Functions therefore add a separate server-side Pwned Passwords range check on account creation and recovery. Only the first five characters of the SHA-1 hash are sent to Have I Been Pwned; the full hash and password remain in the Edge Function. Requests fail closed if the screening service is unavailable. This is an application-level mitigation, **not** a claim that Supabase's dashboard feature has been enabled, and it does not retroactively inspect existing passwords.

References:
- Supabase password security and plan requirement: https://supabase.com/docs/guides/auth/password-security
- Supabase pricing matrix: https://supabase.com/pricing
- HIBP range/k-anonymity and Add-Padding: https://haveibeenpwned.com/API/V3

## Remaining integration gates

- The migration and Edge Functions are source-controlled only. No production or staging Supabase schema, settings, functions, or data were changed.
- Apply the migration to an isolated staging project, deploy all four functions, and run the PostgreSQL and live Auth integration suites before production authorization.
- The one-time recovery code must be retained by the user. Accounts created before deployment can enroll using the signed-in "Generate recovery code" flow. If a user loses the code, there is no email reset route because the current product does not collect verified email addresses.
- Recovery consumes the code before updating the password. If Auth returns a definitive 4xx rejection, the function restores the same code hash so the user can retry. For a 5xx/timeout or other ambiguous failure, it deliberately does not restore the code because the password may already have changed; support-assisted reconciliation is required. Injected failure-path testing is still required in staging.
- Account deletion is permanent and requires the current password. Confirm Auth deletion cascades the exact deployed progress tables and any future account-owned tables before release.
