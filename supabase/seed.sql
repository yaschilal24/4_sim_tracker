-- FILE: supabase/seed.sql
-- Optional test data only. No real SMS.
insert into public.profiles (id, email)
values ('00000000-0000-0000-0000-000000000000', 'seed@example.com')
on conflict (id) do nothing;