-- FILE: supabase/migrations/003_pairings.sql
create table if not exists public.device_pairings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  code text not null,
  device_id uuid references public.devices(id) on delete cascade,
  verified boolean not null default false,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '10 minutes'
);

create index if not exists device_pairings_code_idx on public.device_pairings(code);
create index if not exists device_pairings_user_idx on public.device_pairings(user_id);

alter table public.device_pairings enable row level security;

create policy "pairings_select_own" on public.device_pairings
  for select using (auth.uid() = user_id);

create policy "pairings_insert_own" on public.device_pairings
  for insert with check (auth.uid() = user_id);

create policy "pairings_update_own" on public.device_pairings
  for update using (auth.uid() = user_id);