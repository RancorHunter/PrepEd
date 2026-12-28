-- Match the production Data API grants: authenticated users may only
-- perform owner-scoped CRUD permitted by RLS; anonymous users have no access.

revoke all on table public.user_progress from public, anon, authenticated, service_role;

grant select, insert, update on table public.user_progress to authenticated;
grant select, insert, update, delete on table public.user_progress to service_role;
