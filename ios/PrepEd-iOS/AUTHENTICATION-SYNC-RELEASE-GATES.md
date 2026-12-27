# Authentication, account security, and synchronization release gates

**Audit date:** 2026-12-27  
**Supabase project:** PrepEd (`ljawmtymhkdqgbkudzmi`)  
**Scope:** Read-only project configuration, schema, policy, function, and security-advisor inspection.

## Verified configuration

- Project is `ACTIVE_HEALTHY`.
- `public.user_progress` is the only table in the exposed `public` schema and has RLS enabled.
- SELECT, INSERT, and UPDATE policies restrict operations to the authenticated row owner using `auth.uid() = user_id`. UPDATE has both `USING` and `WITH CHECK`.
- The active Edge Function inventory contains only `username-register`, version 2, with JWT verification disabled because the endpoint performs its own request validation and registration throttling.
- The custom SQL function inventory contains `consume_registration_attempt(p_ip text, p_max_attempts integer, p_window_seconds integer)` (security definer) and `set_user_progress_updated_at()` (security invoker). No progress-merge, password-recovery, or account-deletion function is present.
- The registration rate-limit tables in the private schema have RLS enabled and no client policies; this intentionally denies client access.

## Resolved in the native development branch

- Password minimum validation now counts UTF-16 code units, matching JavaScript's string-length semantics.
- Password maximum validation remains 72 UTF-8 bytes, matching the browser and Edge Function.
- Tests cover ASCII boundaries, emoji/Unicode behavior, and the UTF-8 byte limit.
- Progress remains namespaced by user and certification.

## External/server-side blockers

### Multi-device conflict safety

The browser/iOS architecture still performs a client-side read/merge/upsert against one JSONB row per user. Two devices can read the same version, independently merge, and overwrite one another. The current database has no atomic merge RPC or per-record conflict-safe write model.

A transaction-backed server-side merge operation or normalized append-only records with uniqueness constraints is required. Implementing and deploying it requires a database migration and application deployment. Those production changes are outside the current authorization and were not attempted.

### Password recovery

Accounts are created with synthetic `users.preped.invalid` addresses. A standard email password-reset flow cannot reach the account owner. A verified recovery channel must be designed before implementing recovery. Do not expose an unauthenticated username-to-account lookup or a privileged reset endpoint without appropriate verification and abuse controls.

### Account deletion

No privileged deletion endpoint is deployed. Deletion must be implemented server-side, revoke or invalidate active sessions, delete Auth records, and rely on the `user_progress.user_id` foreign-key cascade for progress cleanup. A client-side attempt to delete an Auth user is not safe or supported. This requires an approved Edge Function deployment and integration testing.

### Leaked-password protection

Supabase's security advisor reports leaked-password protection disabled. This is a project-level Auth setting, not a code change. Enabling it must be done through an authorized project-settings operation and then tested against the current password policy. No project settings were changed during this read-only audit.

## Verification limits

- The project configuration, table/policies, custom function inventory, deployed Edge Function inventory, and Supabase security findings were inspected directly.
- No production rows or user account contents were read.
- No live account credentials were available for real-account registration/login/token-refresh tests.
- No database schema, RLS policies, Auth settings, Edge Functions, or production data were modified.

These are genuine external gates, not completed features. They must remain open until the required server-side work and controlled acceptance tests are authorized and completed.
