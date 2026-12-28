# Atomic progress synchronization — migration proposal

**Status:** prepared for review; not applied  
**Target:** Supabase project `ljawmtymhkdqgbkudzmi`  
**Current table:** `public.user_progress(user_id uuid primary key, payload jsonb, updated_at timestamptz)

## Problem confirmed in the current client

The iOS client currently performs GET → client-side merge → upsert. Its task queue serializes writes only inside one running app process. Two devices can read the same row, independently merge, and then replace one another's payload. Row-level security protects ownership but does not prevent lost updates.

The browser stores progress beneath `preped:fnp:v1:` keys. Relevant key families include:

- `progress:<certification>`: attempt records.
- `bookmarks:<certification>`: bookmark ID arrays.
- `bookmarkChanges:<certification>`: per-question bookmark state with millisecond `updatedAt`.
- `examHistory:<certification>`: completed-session records.
- `syncMeta`: browser change/deletion metadata.

The current native `ProgressPayloadMerger` deduplicates attempts by question ID, attempted timestamp, and selected option; merges history by completed timestamp, mode, and total; unions bookmark IDs; and chooses the latest timestamped bookmark change. The server merge must preserve these compatibility rules or the browser and iOS clients can diverge.

## Proposed RPC contract

Add one authenticated, security-invoker RPC:

```sql
public.merge_user_progress(p_incoming jsonb)
returns table(payload jsonb, updated_at timestamptz)
```

The function must:

1. Require a non-null `auth.uid()`; reject calls without an authenticated subject.
2. Validate that `p_incoming` is a JSON object and enforce a documented payload-size limit.
3. Create the caller's row if absent, then lock that row with `SELECT ... FOR UPDATE`.
4. Merge the incoming snapshot into the locked latest payload inside the same transaction.
5. Update `updated_at` and return the committed merged payload.
6. Never accept a caller-supplied `user_id`; derive ownership exclusively from `auth.uid()`.
7. Use a fixed empty `search_path`, schema-qualify referenced objects, and remain security-invoker.
8. Revoke execution from `anon` and `public`; grant execution only to `authenticated`.

A row lock serializes simultaneous calls for one user. Each call merges against the latest committed row rather than a stale client snapshot. This prevents the current whole-row lost-update race while retaining the existing JSON payload contract.

## Merge rules required for compatibility

Implement and test these rules in SQL before enabling the RPC:

- Certification progress: preserve unrelated certification keys. Merge attempt arrays by the existing identity tuple `(questionId, attemptedAt, selectedOptionId)`; retain deterministic ordering.
- Bookmarks: union IDs, then apply the latest per-question bookmark change so a later removal is not resurrected by a stale device.
- Bookmark changes: choose the record with the greatest numeric `updatedAt` per question ID. Define deterministic tie behavior.
- Exam history: deduplicate using the same identity as the native merger: `(completedAt, mode, total)`; retain deterministic ordering.
- Browser sync metadata: merge per-key metadata by `updatedAt`, including deletion tombstones. Do not discard a tombstone merely because the corresponding browser key is absent from an incoming snapshot.
- Unknown top-level keys: preserve them unless a documented migration explicitly removes them. Do not overwrite other certifications while syncing one certification.

The merge function must be idempotent for identical input and safe when requests are retried after an ambiguous network failure.

## Client migration sequence

1. Add the RPC without removing existing table policies or REST access.
2. Add an iOS client path that sends only the incoming changed certification keys and consumes the returned merged payload.
3. Add a browser client path using the same RPC and merge contract.
4. Keep the legacy GET/merge/upsert path behind a temporary compatibility fallback only during controlled rollout; emit a non-sensitive diagnostic when fallback occurs.
5. After both clients are deployed and validated, disable legacy whole-row writes. Do not remove browser-compatible keys or existing RLS.
6. Verify account and certification isolation before making the RPC the only write path.

No client should optimistically mark cloud sync complete until the RPC confirms success. Retry only transient failures, with bounded exponential backoff and jitter; do not blindly retry validation or authorization failures.

## Migration and rollback controls

The production migration must be additive and transactional. It should add the merge function, grants/revokes, and any helper functions; it must not weaken RLS, change user IDs, rewrite user payloads, or delete data.

Before production application:
- Apply to a disposable Supabase project cloned from the schema.
- Run SQL tests for concurrent same-user writes, cross-user denial, unauthenticated denial, duplicate/replayed requests, stale bookmark removal, attempt/history deduplication, unknown-key preservation, and payload validation.
- Run browser/iOS contract tests against the same fixture corpus.
- Capture pre-migration schema and representative synthetic payload fixtures.
- Review function privileges and security posture.
- Obtain explicit production migration approval.

Rollback: stop clients from invoking the RPC, then drop the RPC and its helper functions in dependency order. The migration is additive and does not rewrite existing rows, so rollback must not modify or delete `user_progress` data. Keep the legacy client path available only as a controlled rollback window; do not silently leave both paths active indefinitely.

## Acceptance evidence

The gate closes only after the migration is tested in a non-production Supabase environment, both clients use the atomic RPC, two-device concurrency tests pass without lost updates, retries are idempotent, RLS cross-account tests pass, and a controlled real-account acceptance run confirms browser/iOS interoperability.

**Current disposition:** design and rollback requirements documented. No production migration, function deployment, schema change, or user-data access was performed. SQL implementation and staging execution remain to be completed before requesting production approval.
