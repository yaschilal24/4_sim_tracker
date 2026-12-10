-- FILE: supabase/migrations/002_devices.sql
create table if not exists public.devices (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  role text not null check (role in ('main','home')),
  public_key text not null,
  is_online boolean not null default false,
  last_seen_at timestamptz,
  revoked boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists devices_user_idx on public.devices(user_id);
create unique index if not exists devices_user_role_uidx on public.devices(user_id, role) where revoked = false;

alter table public.devices enable row level security;

create policy "devices_select_own" on public.devices
  for select using (auth.uid() = user_id and revoked = false);

create policy "devices_insert_own" on public.devices
  for insert with check (auth.uid() = user_id);

create policy "devices_update_own" on public.devices
  for update using (auth.uid() = user_id);