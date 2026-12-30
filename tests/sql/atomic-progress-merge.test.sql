-- Run after supabase-test-setup.sql and the migration.
set role authenticated;
select set_config('request.jwt.claim.sub', '11111111-1111-4111-8111-111111111111', false);

select * from public.merge_user_progress('{
  "preped:fnp:v1:progress:aanpcb-fnp-c":{"attempts":[{"questionId":"q1","attemptedAt":"2026-12-28T00:00:00Z","selectedOptionId":"A","sessionID":"study-a","correct":true}]},
  "preped:fnp:v1:bookmarks:aanpcb-fnp-c":["q1"],
  "preped:fnp:v1:bookmarkChanges:aanpcb-fnp-c":{"q1":{"bookmarked":true,"updatedAt":100},"q2":{"bookmarked":true,"updatedAt":"unknown"}},
  "preped:fnp:v1:examHistory:aanpcb-fnp-c":[
    {"completedAt":"2026-12-28T00:01:00Z","mode":"mock","total":10},
    {"id":"session-a","completedAt":"2026-12-28T00:02:00Z","mode":"mock","total":100,"correct":80},
    {"id":"session-b","completedAt":"2026-12-28T00:02:00Z","mode":"mock","total":100,"correct":79},
    {"id":"session-c","completedAt":"2026-12-28T00:04:00Z","mode":"mock","total":10,"answered":10,"correct":8,"incorrect":2,"unanswered":0},
    {"id":"session-d","completedAt":"2026-12-28T00:05:00Z","mode":"mock","total":10,"answered":2,"correct":1,"incorrect":1,"unanswered":8}
  ],
  "custom":{"left":1},
  "preped:fnp:v1:progress:cmc":{"attempts":[]},
  "preped:fnp:v1:syncMeta":{"preped:fnp:v1:progress:cmc":{"deleted":true,"updatedAt":300}}
}'::jsonb);

-- Same attempt identity is deduplicated; newer and more complete session records win while stale copies cannot regress history.
select * from public.merge_user_progress('{
  "preped:fnp:v1:progress:aanpcb-fnp-c":{"attempts":[
    {"questionId":"q1","attemptedAt":"2026-12-28T00:00:00Z","selectedOptionId":"A","sessionID":"study-a","correct":false},
    {"questionId":"q1","attemptedAt":"2026-12-28T00:00:00Z","selectedOptionId":"A","sessionID":"study-b","correct":true}
  ]},
  "preped:fnp:v1:examHistory:aanpcb-fnp-c":[
    {"id":"session-a","completedAt":"2026-12-28T00:03:00Z","mode":"mock","total":100,"correct":81},
    {"id":"session-a","completedAt":"2026-12-28T00:01:00Z","mode":"mock","total":100,"correct":99},
    {"id":"session-c","completedAt":"2026-12-28T00:04:00Z","mode":"mock","total":10,"answered":2,"correct":1,"incorrect":1,"unanswered":8},
    {"id":"session-d","completedAt":"2026-12-28T00:05:00Z","mode":"mock","total":10,"answered":10,"correct":9,"incorrect":1,"unanswered":0}
  ],
  "custom":{"right":2}
}'::jsonb);

-- A newer removal tombstone wins over a stale device's bookmark array.
select * from public.merge_user_progress('{
  "preped:fnp:v1:bookmarks:aanpcb-fnp-c":["q1"],
  "preped:fnp:v1:bookmarkChanges:aanpcb-fnp-c":{"q1":{"bookmarked":false,"updatedAt":200}}
}'::jsonb);

do $$
declare p jsonb;
begin
  select payload into p from public.user_progress
   where user_id = '11111111-1111-4111-8111-111111111111';
  if jsonb_array_length(p->'preped:fnp:v1:progress:aanpcb-fnp-c'->'attempts') <> 2 then
    raise exception 'same-session deduplication or cross-session attempt preservation failed';
  end if;
  if (select item ->> 'correct'
        from jsonb_array_elements(p->'preped:fnp:v1:progress:aanpcb-fnp-c'->'attempts') as item
       where item ->> 'sessionID' = 'study-a') <> 'false' then
    raise exception 'newer same-session attempt value did not win';
  end if;
  if (select item ->> 'correct'
        from jsonb_array_elements(p->'preped:fnp:v1:progress:aanpcb-fnp-c'->'attempts') as item
       where item ->> 'sessionID' = 'study-b') <> 'true' then
    raise exception 'distinct-session attempt was not preserved';
  end if;
  if p->'preped:fnp:v1:bookmarks:aanpcb-fnp-c' <> '["q2"]'::jsonb then
    raise exception 'bookmark removal tombstone or malformed timestamp handling failed';
  end if;
  if p->'custom' <> '{"left":1,"right":2}'::jsonb then
    raise exception 'unknown nested object keys were overwritten';
  end if;
  if p ? 'preped:fnp:v1:progress:cmc' then
    raise exception 'browser deletion tombstone did not remove the stale key';
  end if;
  if jsonb_array_length(p->'preped:fnp:v1:examHistory:aanpcb-fnp-c') <> 5 then
    raise exception 'exam history identity merge lost distinct sessions';
  end if;
  if (select item ->> 'correct'
        from jsonb_array_elements(p->'preped:fnp:v1:examHistory:aanpcb-fnp-c') as item
       where item ->> 'id' = 'session-a') <> '81' then
    raise exception 'same-session incoming exam history did not win';
  end if;
  if (select item ->> 'correct'
        from jsonb_array_elements(p->'preped:fnp:v1:examHistory:aanpcb-fnp-c') as item
       where item ->> 'id' = 'session-c') <> '8' then
    raise exception 'same-time stale session copy regressed the more complete local history';
  end if;
  if (select item ->> 'correct'
        from jsonb_array_elements(p->'preped:fnp:v1:examHistory:aanpcb-fnp-c') as item
       where item ->> 'id' = 'session-d') <> '9' then
    raise exception 'same-time more complete incoming session history was not preferred';
  end if;
end $$;

-- The caller cannot read another user's row.
do $$
declare n integer;
begin
  select count(*) into n from public.user_progress
   where user_id = '22222222-2222-4222-8222-222222222222';
  if n <> 0 then raise exception 'cross-account RLS read was possible'; end if;
end $$;

-- The same authenticated RPC always writes to auth.uid(), never a supplied user id.
select * from public.merge_user_progress('{"preped:fnp:v1:progress:barkley-prep":{"attempts":[]}}'::jsonb);
do $$
declare n integer;
begin
  select count(*) into n from public.user_progress
   where user_id = '22222222-2222-4222-8222-222222222222';
  if n <> 0 then raise exception 'user A created or accessed user B progress'; end if;
end $$;
reset role;

-- Only service_role can write or consume recovery hashes.
do $$
begin
  if has_function_privilege('authenticated', 'public.store_account_recovery_code(uuid,text)', 'EXECUTE') then
    raise exception 'authenticated can call recovery-code storage';
  end if;
  if has_function_privilege('anon', 'public.consume_account_recovery_code(text,text)', 'EXECUTE') then
    raise exception 'anon can consume recovery codes';
  end if;
end $$;

set role service_role;
select public.store_account_recovery_code('22222222-2222-4222-8222-222222222222', repeat('a', 64));
do $$
declare first_use uuid; second_use uuid;
begin
  first_use := public.consume_account_recovery_code('learner_b', repeat('a', 64));
  second_use := public.consume_account_recovery_code('learner_b', repeat('a', 64));
  if first_use <> '22222222-2222-4222-8222-222222222222'::uuid then
    raise exception 'valid recovery code was not accepted';
  end if;
  if second_use is not null then raise exception 'recovery code was reusable'; end if;
end $$;
reset role;

set role service_role;
select public.store_account_recovery_code('22222222-2222-4222-8222-222222222222', repeat('b', 64));
reset role;

-- Deleting an Auth identity cascades both cloud progress and private recovery data.
set role authenticated;
select set_config('request.jwt.claim.sub', '22222222-2222-4222-8222-222222222222', false);
select * from public.merge_user_progress('{"preped:fnp:v1:progress:cmc":{"attempts":[]}}'::jsonb);
reset role;
delete from auth.users where id = '22222222-2222-4222-8222-222222222222';
do $$
begin
  if exists (select 1 from public.user_progress where user_id = '22222222-2222-4222-8222-222222222222') then
    raise exception 'progress row did not cascade on Auth deletion';
  end if;
  if exists (select 1 from private.account_recovery_codes where user_id = '22222222-2222-4222-8222-222222222222') then
    raise exception 'recovery code did not cascade on Auth deletion';
  end if;
end $$;
