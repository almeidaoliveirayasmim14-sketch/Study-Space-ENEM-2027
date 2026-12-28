create table if not exists public.study_space_backups (
  user_id uuid primary key references auth.users (id) on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.study_space_backups enable row level security;

drop policy if exists "Users can read their own study backup" on public.study_space_backups;
create policy "Users can read their own study backup"
  on public.study_space_backups
  for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Users can create their own study backup" on public.study_space_backups;
create policy "Users can create their own study backup"
  on public.study_space_backups
  for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Users can update their own study backup" on public.study_space_backups;
create policy "Users can update their own study backup"
  on public.study_space_backups
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

revoke all on public.study_space_backups from anon, public;
grant usage on schema public to authenticated;
grant select, insert, update on public.study_space_backups to authenticated;
