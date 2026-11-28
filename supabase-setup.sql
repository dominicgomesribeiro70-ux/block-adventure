-- Ejecutar uma vez no SQL Editor do seu projeto Supabase.
-- Perfil do jogo: Nick público e definitivo, único sem diferenciar maiúsculas/minúsculas.
create table if not exists public.profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  nickname text not null,
  nickname_key text not null unique,
  created_at timestamptz not null default now(),
  constraint profiles_nickname_key_unique unique (nickname)
);

alter table public.profiles enable row level security;
drop policy if exists "profile owner can read" on public.profiles;
create policy "profile owner can read" on public.profiles
  for select to authenticated using ((select auth.uid()) = user_id);
-- Sem policies de INSERT/UPDATE/DELETE: o cliente não pode forjar/permutar perfis.

create or replace function public.claim_nickname(desired_nickname text)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  caller uuid := auth.uid();
  chosen text := btrim(desired_nickname);
  normalized text := lower(btrim(desired_nickname));
  current_name text;
begin
  if caller is null then raise exception 'not_authenticated'; end if;
  if chosen is null or chosen !~ '^[A-Za-z0-9_]{3,20}$' then
    raise exception 'invalid_nickname';
  end if;
  select p.nickname into current_name from public.profiles p where p.user_id = caller;
  if current_name is not null then
    if lower(current_name) = normalized then return current_name; end if;
    raise exception 'nickname_already_permanent';
  end if;
  begin
    insert into public.profiles(user_id, nickname, nickname_key)
      values (caller, chosen, normalized);
  exception when unique_violation then
    raise exception 'nickname_taken';
  end;
  return chosen;
end;
$$;
revoke all on function public.claim_nickname(text) from public, anon;
grant execute on function public.claim_nickname(text) to authenticated;
revoke all on table public.profiles from anon, authenticated;
grant select on table public.profiles to authenticated;
