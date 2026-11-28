-- Apply to the same Supabase project used by Block Adventure.
-- The browser cannot execute this RPC: EXECUTE is granted only to service_role.
create table if not exists public.feedback_rate_limits (
  key_hash text primary key check (length(key_hash)=64),
  window_started_at timestamptz not null default now(),
  request_count integer not null default 0 check (request_count >= 0),
  updated_at timestamptz not null default now()
);
alter table public.feedback_rate_limits enable row level security;
revoke all on public.feedback_rate_limits from public, anon, authenticated;
grant all on public.feedback_rate_limits to service_role;

create or replace function public.consume_feedback_rate_limit(p_key_hash text)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare n integer;
begin
  if p_key_hash is null or p_key_hash !~ '^[a-f0-9]{64}$' then return false; end if;
  insert into public.feedback_rate_limits(key_hash,window_started_at,request_count,updated_at)
  values(p_key_hash,now(),1,now())
  on conflict(key_hash) do update set
    request_count = case when public.feedback_rate_limits.window_started_at <= now()-interval '1 hour' then 1 else public.feedback_rate_limits.request_count+1 end,
    window_started_at = case when public.feedback_rate_limits.window_started_at <= now()-interval '1 hour' then now() else public.feedback_rate_limits.window_started_at end,
    updated_at = now()
  returning request_count into n;
  delete from public.feedback_rate_limits where updated_at < now()-interval '2 days';
  return n <= 3;
end;
$$;
revoke all on function public.consume_feedback_rate_limit(text) from public, anon, authenticated;
grant execute on function public.consume_feedback_rate_limit(text) to service_role;
