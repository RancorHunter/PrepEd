#!/usr/bin/env bash
set -euo pipefail
: "${PGPASSWORD:=postgres}"
export PGPASSWORD
PGHOST="${PGHOST:-127.0.0.1}" PGPORT="${PGPORT:-5432}" PGUSER="${PGUSER:-postgres}" PGDATABASE="${PGDATABASE:-postgres}"
export PGHOST PGPORT PGUSER PGDATABASE
psql -v ON_ERROR_STOP=1 -f tests/sql/supabase-test-setup.sql
psql -v ON_ERROR_STOP=1 -f supabase/migrations/20261228071119_atomic_progress_and_recovery.sql
psql -v ON_ERROR_STOP=1 -f supabase/migrations/20261228071336_align_private_grants_and_progress_trigger.sql
psql -v ON_ERROR_STOP=1 -f supabase/migrations/20261229074108_stable_exam_history_merge_identity.sql
psql -v ON_ERROR_STOP=1 -f supabase/migrations/20261230004354_study_attempt_session_identity.sql
psql -v ON_ERROR_STOP=1 -f supabase/migrations/20261230012207_stale_safe_exam_history_merge.sql
psql -v ON_ERROR_STOP=1 -f supabase/migrations/20261230014626_idempotent_session_question_attempts.sql
psql -v ON_ERROR_STOP=1 -f supabase/migrations/20261230154000_prefer_answered_exam_history_tiebreak.sql
psql -v ON_ERROR_STOP=1 -f tests/sql/atomic-progress-merge.test.sql
psql -v ON_ERROR_STOP=1 -f tests/sql/session-attempt-idempotency.test.sql

# Two independent sessions merge different fields into the same JSON object.
psql -v ON_ERROR_STOP=1 -c "set role authenticated; select set_config('request.jwt.claim.sub','11111111-1111-4111-8111-111111111111',false); select * from public.merge_user_progress('{\"concurrent\":{\"device_a\":1}}'::jsonb);" &
pid_a=$!
psql -v ON_ERROR_STOP=1 -c "set role authenticated; select set_config('request.jwt.claim.sub','11111111-1111-4111-8111-111111111111',false); select * from public.merge_user_progress('{\"concurrent\":{\"device_b\":1}}'::jsonb);" &
pid_b=$!
wait "$pid_a"
wait "$pid_b"
psql -v ON_ERROR_STOP=1 -c "do \$\$ begin if (select payload->'concurrent' from public.user_progress where user_id='11111111-1111-4111-8111-111111111111') <> '{\"device_a\":1,\"device_b\":1}'::jsonb then raise exception 'concurrent merge lost a device update'; end if; end \$\$;"
