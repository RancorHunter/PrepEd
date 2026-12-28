create role anon nologin;
create role authenticated nologin;
create role service_role nologin;

create schema auth;
create table auth.users (
  id uuid primary key,
  raw_app_meta_data jsonb not null default '{}'::jsonb
);
create function auth.uid()
returns uuid
language sql stable
as $$
  select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid;
$$;
grant usage on schema auth to authenticated;
grant execute on function auth.uid() to authenticated;

create table public.user_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.user_progress enable row level security;
grant usage on schema public to authenticated;
grant select, insert, update on public.user_progress to authenticated;
create policy user_progress_select on public.user_progress
  for select to authenticated using ((select auth.uid()) = user_id);
create policy user_progress_insert on public.user_progress
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy user_progress_update on public.user_progress
  for update to authenticated using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

insert into auth.users(id, raw_app_meta_data) values
 ('11111111-1111-4111-8111-111111111111', '{"username":"learner_a"}'),
 ('22222222-2222-4222-8222-222222222222', '{"username":"learner_b"}');
