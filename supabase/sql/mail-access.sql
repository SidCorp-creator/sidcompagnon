-- v90 — à appliquer uniquement après accord de Sid.
begin;

create table public.mail_access (
  user_id uuid primary key references auth.users(id) on delete cascade,
  gmail text not null,
  status text not null check (status in ('pending', 'approved', 'refused')),
  token_hash text check (token_hash ~ '^[0-9a-f]{64}$'),
  requested_at timestamptz not null default now(),
  decided_at timestamptz,
  attempts timestamptz[] not null default '{}'
);

create unique index mail_access_token_hash_idx on public.mail_access (token_hash)
  where token_hash is not null;

alter table public.mail_access enable row level security;
revoke all on public.mail_access from public, anon, authenticated;
grant select (user_id, gmail, status, requested_at, decided_at) on public.mail_access to authenticated;
grant select on public.mail_access to service_role;
create policy "read own mail access" on public.mail_access
  for select to authenticated using ((select auth.uid()) = user_id);

-- The upsert locks the account row even when a previous request is still pending.
-- Record the attempt before contacting Resend, including failed deliveries.
create function public.mail_access_reserve(p_user_id uuid, p_gmail text, p_token_hash text)
returns text
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_now timestamptz := clock_timestamp();
  v_status text;
begin
  insert into public.mail_access as existing
    (user_id, gmail, status, token_hash, requested_at, attempts)
  values (p_user_id, p_gmail, 'pending', p_token_hash, v_now, array[v_now])
  on conflict (user_id) do update set
    gmail = excluded.gmail,
    status = 'pending',
    token_hash = excluded.token_hash,
    requested_at = v_now,
    decided_at = null,
    attempts = array(
      select attempt from unnest(existing.attempts) as attempt
      where attempt > v_now - interval '24 hours'
    ) || array[v_now]
  where existing.status <> 'approved'
    and not exists (
      select 1 from unnest(existing.attempts) as attempt
      where attempt > v_now - interval '10 minutes'
    )
    and (
      select count(*) from unnest(existing.attempts) as attempt
      where attempt > v_now - interval '24 hours'
    ) < 5
  returning status into v_status;

  if found then return v_status; end if;
  select status into v_status from public.mail_access where user_id = p_user_id;
  if v_status = 'approved' then return 'approved'; end if;
  return 'rate_limited';
end;
$$;

-- Recheck the hash and expiry in the same statement that consumes the token.
create function public.mail_access_decide(p_user_id uuid, p_token_hash text, p_status text)
returns text
language sql
security invoker
set search_path = ''
as $$
  update public.mail_access
  set status = p_status, decided_at = clock_timestamp(), token_hash = null
  where user_id = p_user_id and status = 'pending' and token_hash = p_token_hash
    and p_status in ('approved', 'refused')
    and requested_at > clock_timestamp() - interval '30 days'
  returning gmail;
$$;

grant insert, update on public.mail_access to service_role;
revoke all on function public.mail_access_reserve(uuid, text, text) from public, anon, authenticated;
revoke all on function public.mail_access_decide(uuid, text, text) from public, anon, authenticated;
grant execute on function public.mail_access_reserve(uuid, text, text) to service_role;
grant execute on function public.mail_access_decide(uuid, text, text) to service_role;

commit;
