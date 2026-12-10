-- FILE: supabase/migrations/004_encrypted_messages.sql
create table if not exists public.encrypted_messages (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  device_id uuid references public.devices(id) on delete cascade,
  message_uuid uuid not null,
  sender text not null,
  body text not null,
  received_at bigint not null,
  sim_id integer,
  sim_slot integer,
  key_id text,
  created_at timestamptz not null default now()
);

create unique index if not exists encrypted_messages_uid_uidx on public.encrypted_messages(user_id, message_uuid);
create index if not exists encrypted_messages_user_idx on public.encrypted_messages(user_id, received_at desc);

alter table public.encrypted_messages enable row level security;

create policy "messages_select_own" on public.encrypted_messages
  for select using (auth.uid() = user_id);

create policy "messages_insert_own" on public.encrypted_messages
  for insert with check (auth.uid() = user_id);

create policy "messages_delete_own" on public.encrypted_messages
  for delete using (auth.uid() = user_id);