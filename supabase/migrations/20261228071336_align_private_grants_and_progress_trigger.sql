-- Align private-schema access for authenticated RPC policies and keep
-- user_progress.updated_at monotonic whenever a row is merged.

grant usage on schema private to authenticated;

create or replace function public.set_user_progress_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists user_progress_updated_at on public.user_progress;
create trigger user_progress_updated_at
before update on public.user_progress
for each row
execute function public.set_user_progress_updated_at();
