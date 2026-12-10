-- FILE: supabase/migrations/008_rpc_functions.sql
create or replace function public.create_device_pairing(p_role text)
returns table(device_id uuid, pairing_id uuid, code text)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_device_id uuid;
  v_pairing_id uuid;
  v_code text;
begin
  if p_role not in ('main','home') then
    raise exception 'invalid role %', p_role;
  end if;

  insert into public.devices (user_id, name, role, public_key)
  values (auth.uid(), p_role, p_role, 'pending')
  on conflict (user_id, role) do update set last_seen_at = now()
  returning id into v_device_id;

  v_code := lpad(floor(random() * 1000000)::text, 6, '0');
  insert into public.device_pairings (user_id, code, device_id)
  values (auth.uid(), v_code, v_device_id)
  returning id into v_pairing_id;

  return query select v_device_id, v_pairing_id, v_code;
end;
$$;

create or replace function public.verify_pairing_code(p_code text)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  v_pairing public.device_pairings;
begin
  select * into v_pairing from public.device_pairings
    where code = p_code and user_id = auth.uid() and verified = false
    order by created_at desc limit 1;
  if v_pairing.id is null then
    raise exception 'pairing code not found or expired';
  end if;
  update public.device_pairings set verified = true where id = v_pairing.id;
  return true;
end;
$$;

create or replace function public.revoke_device(p_device_id uuid)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.devices set revoked = true, is_online = false, last_seen_at = now()
    where id = p_device_id and user_id = auth.uid();
  insert into public.device_revocations (user_id, device_id, reason)
    values (auth.uid(), p_device_id, 'user-revoked');
  return true;
end;
$$;