-- Verify recovered attempts are idempotent per session/question while legacy
-- records without a session ID retain their timestamp/answer composite identity.
begin;
set role authenticated;
select set_config('request.jwt.claim.sub', '11111111-1111-4111-8111-111111111111', true);

select * from public.merge_user_progress('{
  "preped:fnp:v1:progress:attempt-idempotency-test":{"attempts":[
    {"questionId":"q1","attemptedAt":"2026-12-29T10:00:00.000Z","selectedOptionId":"A","sessionID":"session-a","correct":false},
    {"questionId":"q1","attemptedAt":"2026-12-29T10:00:00.000Z","selectedOptionId":"B","sessionID":"session-b","correct":true},
    {"questionId":"q2","attemptedAt":"2026-12-29T10:00:00.000Z","selectedOptionId":"A","correct":false}
  ]}
}'::jsonb);

select * from public.merge_user_progress('{
  "preped:fnp:v1:progress:attempt-idempotency-test":{"attempts":[
    {"questionId":"q1","attemptedAt":"2026-12-29T10:00:01.000Z","selectedOptionId":"C","sessionID":"session-a","correct":true},
    {"questionId":"q1","attemptedAt":"2026-12-29T09:59:59.000Z","selectedOptionId":"D","sessionID":"session-b","correct":false},
    {"questionId":"q2","attemptedAt":"2026-12-29T10:00:01.000Z","selectedOptionId":"B","correct":true}
  ]}
}'::jsonb);

do $$
declare p jsonb; attempts jsonb;
begin
  select payload into p from public.user_progress
   where user_id = '11111111-1111-4111-8111-111111111111';
  attempts := p->'preped:fnp:v1:progress:attempt-idempotency-test'->'attempts';
  if jsonb_array_length(attempts) <> 4 then
    raise exception 'expected two session-scoped and two legacy attempts, got %', jsonb_array_length(attempts);
  end if;
  if (select item ->> 'selectedOptionId'
        from jsonb_array_elements(attempts) as item
       where item ->> 'sessionID' = 'session-a') <> 'C' then
    raise exception 'newer recovered session-a attempt did not replace the old answer';
  end if;
  if (select item ->> 'correct'
        from jsonb_array_elements(attempts) as item
       where item ->> 'sessionID' = 'session-a') <> 'true' then
    raise exception 'newer recovered session-a correctness was not retained';
  end if;
  if (select item ->> 'selectedOptionId'
        from jsonb_array_elements(attempts) as item
       where item ->> 'sessionID' = 'session-b') <> 'B' then
    raise exception 'older session-b retry regressed the existing answer';
  end if;
  if (select count(*)
        from jsonb_array_elements(attempts) as item
       where item ->> 'questionId' = 'q2' and item ->> 'sessionID' is null) <> 2 then
    raise exception 'legacy attempts without a session ID lost their composite identity';
  end if;
end $$;
rollback;
