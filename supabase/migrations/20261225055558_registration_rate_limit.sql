-- Persistent, privacy-preserving registration rate limiting.
-- The HMAC pepper is generated inside Postgres and never leaves the database.
create schema if not exists private;
revoke all on schema private from public, anon, authenticated, service_role;

create table private.registration_rate_limit_secret (
  singleton boolean primary key default true check (singleton),
  pepper bytea not null
);
insert into private.registration_rate_limit_secret (singleton, pepper)
values (true, extensions.gen_random_bytes(32));

create table private.registration_rate_limits (
  ip_hash bytea primary key,
  window_started_at timestamptz not null,
  attempt_count integer not null check (attempt_count > 0)
);
create index registration_rate_limits_window_idx
  on private.registration_rate_limits (window_started_at);

alter table private.registration_rate_limit_secret enable row level security;
alter table private.registration_rate_limits enable row level security;
revoke all on all tables in schema private from public, anon, authenticated, service_role;

create or replace function public.consume_registration_attempt(
  p_ip text,
  p_max_attempts integer default 5,
  p_window_seconds integer default 900
)
returns table (allowed boolean, retry_after_seconds integer)
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_ip_hash bytea;
  v_now timestamptz := pg_catalog.clock_timestamp();
  v_window_started_at timestamptz;
  v_attempt_count integer;
begin
  if p_ip is null or pg_catalog.length(p_ip) = 0
     or p_max_attempts < 1 or p_max_attempts > 20
     or p_window_seconds < 60 or p_window_seconds > 86400 then
    raise exception 'Invalid registration rate-limit arguments';
  end if;

  select extensions.hmac(
    pg_catalog.convert_to(p_ip, 'UTF8'),
    secret.pepper,
    'sha256'
  )
  into v_ip_hash
  from private.registration_rate_limit_secret as secret
  where secret.singleton = true;

  if v_ip_hash is null then
    raise exception 'Registration rate-limit secret is unavailable';
  end if;

  insert into private.registration_rate_limits as current_limit
    (ip_hash, window_started_at, attempt_count)
  values (v_ip_hash, v_now, 1)
  on conflict (ip_hash) do update
    set window_started_at = case
          when current_limit.window_started_at <= v_now - (p_window_seconds * interval '1 second')
            then v_now
          else current_limit.window_started_at
        end,
        attempt_count = case
          when current_limit.window_started_at <= v_now - (p_window_seconds * interval '1 second')
            then 1
          else current_limit.attempt_count + 1
        end
  returning current_limit.window_started_at, current_limit.attempt_count
    into v_window_started_at, v_attempt_count;

  delete from private.registration_rate_limits
  where window_started_at < v_now - interval '1 day';

  return query
    select
      v_attempt_count <= p_max_attempts,
      case
        when v_attempt_count <= p_max_attempts then 0
        else greatest(
          1,
          ceil(extract(epoch from (
            v_window_started_at + (p_window_seconds * interval '1 second') - v_now
          )))::integer
        )
      end;
end;
$$;

revoke all on function public.consume_registration_attempt(text, integer, integer)
  from public, anon, authenticated, service_role;
grant execute on function public.consume_registration_attempt(text, integer, integer)
  to service_role;

comment on function public.consume_registration_attempt(text, integer, integer)
  is 'Atomically enforces registration attempts per source IP using a database-only HMAC key; callable only by service_role.';
