-- Atomic per-account progress merging and single-use recovery codes.
-- Apply to an isolated staging project and run CI integration tests before production.

create schema if not exists private;

create table if not exists private.account_recovery_codes (
  user_id uuid primary key references auth.users(id) on delete cascade,
  username text not null unique,
  code_hash bytea not null,
  created_at timestamptz not null default now()
);
alter table private.account_recovery_codes enable row level security;
revoke all on table private.account_recovery_codes from public, anon, authenticated, service_role;

create or replace function public.store_account_recovery_code(p_user_id uuid, p_code_hash text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_username text;
begin
  if p_user_id is null or p_code_hash is null or p_code_hash !~ '^[0-9a-f]{64}$' then
    raise exception 'Invalid recovery-code material';
  end if;

  select pg_catalog.lower(auth_user.raw_app_meta_data ->> 'username')
    into v_username
    from auth.users as auth_user
   where auth_user.id = p_user_id;

  if v_username is null or v_username !~ '^[a-z0-9][a-z0-9_]{2,23}$' then
    raise exception 'Account username is unavailable';
  end if;

  insert into private.account_recovery_codes(user_id, username, code_hash, created_at)
  values (p_user_id, v_username, pg_catalog.decode(p_code_hash, 'hex'), pg_catalog.now())
  on conflict (user_id) do update
    set username = excluded.username,
        code_hash = excluded.code_hash,
        created_at = excluded.created_at;
end;
$$;
revoke all on function public.store_account_recovery_code(uuid, text) from public, anon, authenticated;
grant execute on function public.store_account_recovery_code(uuid, text) to service_role;

create or replace function public.consume_account_recovery_code(p_username text, p_code_hash text)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid;
begin
  if p_username is null or p_code_hash is null or p_code_hash !~ '^[0-9a-f]{64}$'
     or pg_catalog.length(p_username) > 24 then
    return null;
  end if;

  delete from private.account_recovery_codes as recovery
   where recovery.username = pg_catalog.lower(p_username)
     and recovery.code_hash = pg_catalog.decode(p_code_hash, 'hex')
  returning recovery.user_id into v_user_id;

  return v_user_id;
end;
$$;
revoke all on function public.consume_account_recovery_code(text, text) from public, anon, authenticated;
grant execute on function public.consume_account_recovery_code(text, text) to service_role;

create or replace function public.merge_user_progress(p_incoming jsonb)
returns table(payload jsonb, updated_at timestamptz)
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_user_id uuid := (select auth.uid());
  v_payload jsonb;
  v_key text;
  v_incoming jsonb;
  v_existing jsonb;
  v_merged jsonb;
  v_array jsonb;
  v_bookmark_key text;
  v_changes jsonb;
begin
  if v_user_id is null then
    raise exception 'Authentication required' using errcode = '42501';
  end if;
  if p_incoming is null or pg_catalog.jsonb_typeof(p_incoming) <> 'object'
     or pg_catalog.octet_length(p_incoming::text) > 1048576 then
    raise exception 'Progress payload must be a JSON object no larger than 1 MiB'
      using errcode = '22023';
  end if;

  -- Create and lock the account row in one transaction. Concurrent devices
  -- serialize here, so each merge sees the previously committed payload.
  insert into public.user_progress(user_id, payload)
  values (v_user_id, '{}'::jsonb)
  on conflict (user_id) do nothing;

  select progress.payload
    into v_payload
    from public.user_progress as progress
   where progress.user_id = v_user_id
   for update;

  for v_key, v_incoming in
    select item.key, item.value
      from pg_catalog.jsonb_each(p_incoming) as item
  loop
    v_existing := v_payload -> v_key;

    if (v_key like '%:progress:%' or v_key = 'preped:fnp:v1:progress')
       and pg_catalog.jsonb_typeof(v_incoming) = 'object' then
      v_merged := coalesce(v_existing, '{}'::jsonb) || v_incoming;

      if pg_catalog.jsonb_typeof(v_existing -> 'attempts') = 'array'
         or pg_catalog.jsonb_typeof(v_incoming -> 'attempts') = 'array' then
        select coalesce(
          pg_catalog.jsonb_agg(
            dedup.item order by
              dedup.item ->> 'attemptedAt',
              dedup.item ->> 'questionId',
              coalesce(dedup.item ->> 'selectedOptionId', '')
          ),
          '[]'::jsonb
        )
          into v_array
          from (
            select distinct on (
              source.item ->> 'questionId',
              source.item ->> 'attemptedAt',
              coalesce(source.item ->> 'selectedOptionId', '')
            ) source.item
              from (
                select old_item.item, 0 as priority
                  from pg_catalog.jsonb_array_elements(
                    case when pg_catalog.jsonb_typeof(v_existing -> 'attempts') = 'array'
                      then v_existing -> 'attempts' else '[]'::jsonb end
                  ) as old_item(item)
                union all
                select new_item.item, 1 as priority
                  from pg_catalog.jsonb_array_elements(
                    case when pg_catalog.jsonb_typeof(v_incoming -> 'attempts') = 'array'
                      then v_incoming -> 'attempts' else '[]'::jsonb end
                  ) as new_item(item)
              ) as source
             order by
               source.item ->> 'questionId',
               source.item ->> 'attemptedAt',
               coalesce(source.item ->> 'selectedOptionId', ''),
               source.priority desc
          ) as dedup;
        v_merged := pg_catalog.jsonb_set(v_merged, '{attempts}', v_array, true);
      end if;

      v_payload := pg_catalog.jsonb_set(v_payload, array[v_key], v_merged, true);

    elsif v_key like '%:bookmarks:%'
      and pg_catalog.jsonb_typeof(v_incoming) = 'array' then
      select coalesce(pg_catalog.jsonb_agg(to_jsonb(ids.bookmark_id) order by ids.bookmark_id), '[]'::jsonb)
        into v_array
        from (
          select distinct candidates.bookmark_id
            from (
              select old_ids.bookmark_id
                from pg_catalog.jsonb_array_elements_text(
                  case when pg_catalog.jsonb_typeof(v_existing) = 'array'
                    then v_existing else '[]'::jsonb end
                ) as old_ids(bookmark_id)
              union all
              select new_ids.bookmark_id
                from pg_catalog.jsonb_array_elements_text(v_incoming) as new_ids(bookmark_id)
            ) as candidates
        ) as ids;
      v_payload := pg_catalog.jsonb_set(v_payload, array[v_key], v_array, true);

    elsif v_key like '%:bookmarkChanges:%'
      and pg_catalog.jsonb_typeof(v_incoming) = 'object' then
      select coalesce(pg_catalog.jsonb_object_agg(changes.question_id, changes.change), '{}'::jsonb)
        into v_changes
        from (
          select distinct on (source.question_id)
            source.question_id, source.change
            from (
              select old_change.key as question_id, old_change.value as change, 0 as priority
                from pg_catalog.jsonb_each(
                  case when pg_catalog.jsonb_typeof(v_existing) = 'object'
                    then v_existing else '{}'::jsonb end
                ) as old_change
              union all
              select new_change.key as question_id, new_change.value as change, 1 as priority
                from pg_catalog.jsonb_each(v_incoming) as new_change
            ) as source
           order by source.question_id,
             coalesce(
               case when (source.change ->> 'updatedAt') ~ '^-?[0-9]+([.][0-9]+)?$'
                 then (source.change ->> 'updatedAt')::numeric else 0 end,
               0
             ) desc,
             source.priority desc
        ) as changes;
      v_payload := pg_catalog.jsonb_set(v_payload, array[v_key], v_changes, true);

    elsif v_key like '%:examHistory:%'
      and pg_catalog.jsonb_typeof(v_incoming) = 'array' then
      select coalesce(
        pg_catalog.jsonb_agg(
          dedup.item order by
            dedup.item ->> 'completedAt',
            dedup.item ->> 'mode',
            coalesce(dedup.item ->> 'total', '0')
        ),
        '[]'::jsonb
      )
        into v_array
        from (
          select distinct on (source.identity) source.item
            from (
              select combined.item,
                     combined.priority,
                     coalesce(
                       nullif(combined.item ->> 'id', ''),
                       pg_catalog.concat_ws(
                         '|',
                         coalesce(combined.item ->> 'completedAt', ''),
                         coalesce(combined.item ->> 'mode', ''),
                         coalesce(combined.item ->> 'total', '0')
                       )
                     ) as identity
                from (
                  select old_item.item, 0 as priority
                    from pg_catalog.jsonb_array_elements(
                      case when pg_catalog.jsonb_typeof(v_existing) = 'array'
                        then v_existing else '[]'::jsonb end
                    ) as old_item(item)
                  union all
                  select new_item.item, 1 as priority
                    from pg_catalog.jsonb_array_elements(v_incoming) as new_item(item)
                ) as combined
            ) as source
           order by source.identity, source.priority desc
        ) as dedup;
      v_payload := pg_catalog.jsonb_set(v_payload, array[v_key], v_array, true);

    elsif v_key = 'preped:fnp:v1:syncMeta'
      and pg_catalog.jsonb_typeof(v_incoming) = 'object' then
      select coalesce(pg_catalog.jsonb_object_agg(metadata.meta_key, metadata.meta_value), '{}'::jsonb)
        into v_merged
        from (
          select distinct on (source.meta_key)
            source.meta_key, source.meta_value
            from (
              select old_meta.key as meta_key, old_meta.value as meta_value, 0 as priority
                from pg_catalog.jsonb_each(
                  case when pg_catalog.jsonb_typeof(v_existing) = 'object'
                    then v_existing else '{}'::jsonb end
                ) as old_meta
              union all
              select new_meta.key as meta_key, new_meta.value as meta_value, 1 as priority
                from pg_catalog.jsonb_each(v_incoming) as new_meta
            ) as source
           order by source.meta_key,
             coalesce(
               case when (source.meta_value ->> 'updatedAt') ~ '^-?[0-9]+([.][0-9]+)?$'
                 then (source.meta_value ->> 'updatedAt')::numeric else 0 end,
               0
             ) desc,
             source.priority desc
        ) as metadata;
      v_payload := pg_catalog.jsonb_set(v_payload, array[v_key], v_merged, true);

    elsif v_key like '%:activeSession:%'
      and pg_catalog.jsonb_typeof(v_incoming) = 'object'
      and pg_catalog.jsonb_typeof(v_existing) = 'object' then
      if coalesce(
           case when (v_incoming ->> 'savedAt') ~ '^-?[0-9]+([.][0-9]+)?$'
             then (v_incoming ->> 'savedAt')::numeric else 0 end,
           0
         ) >= coalesce(
           case when (v_existing ->> 'savedAt') ~ '^-?[0-9]+([.][0-9]+)?$'
             then (v_existing ->> 'savedAt')::numeric else 0 end,
           0
         ) then
        v_payload := pg_catalog.jsonb_set(v_payload, array[v_key], v_incoming, true);
      end if;

    elsif pg_catalog.jsonb_typeof(v_incoming) = 'object'
      and pg_catalog.jsonb_typeof(v_existing) = 'object' then
      v_payload := pg_catalog.jsonb_set(v_payload, array[v_key], v_existing || v_incoming, true);
    else
      v_payload := pg_catalog.jsonb_set(v_payload, array[v_key], v_incoming, true);
    end if;
  end loop;

  -- Apply browser storage deletion tombstones after merging their timestamps.
  for v_key in
    select item.key
      from pg_catalog.jsonb_each(
        case when pg_catalog.jsonb_typeof(v_payload -> 'preped:fnp:v1:syncMeta') = 'object'
          then v_payload -> 'preped:fnp:v1:syncMeta' else '{}'::jsonb end
      ) as item
     where item.value ->> 'deleted' = 'true'
  loop
    v_payload := v_payload - v_key;
  end loop;

  -- Apply per-question bookmark add/remove changes after merging bookmark arrays.
  for v_key, v_changes in
    select item.key, item.value
      from pg_catalog.jsonb_each(v_payload) as item
     where item.key like '%:bookmarkChanges:%'
       and pg_catalog.jsonb_typeof(item.value) = 'object'
  loop
    v_bookmark_key := pg_catalog.replace(v_key, ':bookmarkChanges:', ':bookmarks:');
    select coalesce(pg_catalog.jsonb_agg(to_jsonb(ids.question_id) order by ids.question_id), '[]'::jsonb)
      into v_array
      from (
        select distinct candidate.question_id
          from (
            select current_ids.question_id
              from pg_catalog.jsonb_array_elements_text(
                case when pg_catalog.jsonb_typeof(v_payload -> v_bookmark_key) = 'array'
                  then v_payload -> v_bookmark_key else '[]'::jsonb end
              ) as current_ids(question_id)
            union all
            select change.key as question_id
              from pg_catalog.jsonb_each(v_changes) as change
             where change.value ->> 'bookmarked' = 'true'
          ) as candidate
         where not exists (
           select 1
             from pg_catalog.jsonb_each(v_changes) as change
            where change.key = candidate.question_id
              and change.value ->> 'bookmarked' = 'false'
         )
      ) as ids;
    v_payload := pg_catalog.jsonb_set(v_payload, array[v_bookmark_key], v_array, true);
  end loop;

  update public.user_progress as progress
     set payload = v_payload
   where progress.user_id = v_user_id
  returning progress.payload, progress.updated_at into payload, updated_at;
  return next;
end;
$$;

revoke all on function public.merge_user_progress(jsonb) from public, anon;
grant execute on function public.merge_user_progress(jsonb) to authenticated;

-- Refresh PostgREST's RPC schema cache after creating the callable functions.
notify pgrst, 'reload schema';
