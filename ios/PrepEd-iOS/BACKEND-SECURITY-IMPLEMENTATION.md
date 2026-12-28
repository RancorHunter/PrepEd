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
