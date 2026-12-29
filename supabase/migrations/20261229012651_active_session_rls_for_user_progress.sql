-- Reject already-issued access JWTs after their Auth session is revoked.
-- Supabase access tokens are stateless until exp; checking session_id closes
-- that window for every protected user_progress operation.

create or replace function private.has_active_auth_session()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
      from auth.sessions as active_session
     where active_session.id = nullif((select auth.jwt() ->> 'session_id'), '')::uuid
       and active_session.user_id = (select auth.uid())
  );
$$;

revoke all on function private.has_active_auth_session() from public, anon, authenticated;
grant usage on schema private to authenticated;
grant execute on function private.has_active_auth_session() to authenticated;

drop policy if exists "Users can create their own progress" on public.user_progress;
drop policy if exists "Users can read their own progress" on public.user_progress;
drop policy if exists "Users can update their own progress" on public.user_progress;

create policy "Users can create their own active-session progress"
  on public.user_progress for insert
  to authenticated
  with check (
    (select auth.uid()) = user_id
    and (select private.has_active_auth_session())
  );

create policy "Users can read their own active-session progress"
  on public.user_progress for select
  to authenticated
  using (
    (select auth.uid()) = user_id
    and (select private.has_active_auth_session())
  );

create policy "Users can update their own active-session progress"
  on public.user_progress for update
  to authenticated
  using (
    (select auth.uid()) = user_id
    and (select private.has_active_auth_session())
  )
  with check (
    (select auth.uid()) = user_id
    and (select private.has_active_auth_session())
  );
