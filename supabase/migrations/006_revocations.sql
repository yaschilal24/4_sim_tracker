-- FILE: supabase/migrations/006_revocations.sql
create table if not exists public.device_revocations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  device_id uuid not null references public.devices(id) on delete cascade,
  reason text,
  created_at timestamptz not null default now()
);

create index if not exists device_revocations_user_idx on public.device_revocations(user_id);

alter table public.device_revocations enable row level security;

create policy "revocations_select_own" on public.device_revocations
  for select using (auth.uid() = user_id);

create policy "revocations_insert_own" on public.device_revocations
  for insert with check (auth.uid() = user_id);