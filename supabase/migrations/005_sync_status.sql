-- FILE: supabase/migrations/005_sync_status.sql
create table if not exists public.sync_status (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  device_id uuid references public.devices(id) on delete cascade,
  pending int not null default 0,
  needs_attention int not null default 0,
  last_successful_sync timestamptz,
  updated_at timestamptz not null default now()
);

create index if not exists sync_status_user_idx on public.sync_status(user_id);

alter table public.sync_status enable row level security;

create policy "sync_select_own" on public.sync_status
  for select using (auth.uid() = user_id);

create policy "sync_insert_own" on public.sync_status
  for insert with check (auth.uid() = user_id);

create policy "sync_update_own" on public.sync_status
  for update using (auth.uid() = user_id);