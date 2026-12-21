create table if not exists public.tt_limits(bucket text primary key, hits int not null);
create table if not exists public.tt_leads(id uuid primary key default gen_random_uuid(), created_at timestamptz default now(), email text not null, company text, role text, spend text, intent text, report text not null);
alter table public.tt_limits enable row level security;
alter table public.tt_leads enable row level security;
revoke all on public.tt_limits,public.tt_leads from anon,authenticated;
grant insert on public.tt_leads to service_role;
create or replace function public.tt_reserve(client_id text, kind text) returns boolean
language plpgsql security definer set search_path = public,pg_temp as $$
declare n integer;
begin
 if kind not in ('lead','intake') then return false; end if;
 insert into tt_limits values(kind||client_id||':'||floor(extract(epoch from now())/3600),1)
 on conflict(bucket) do update set hits=tt_limits.hits+1 returning hits into n;
 if n>5 then return false; end if;
 insert into tt_limits values(kind||':'||(now() at time zone 'UTC')::date,1)
 on conflict(bucket) do update set hits=tt_limits.hits+1 returning hits into n;
 return n<=100;
end $$;
revoke execute on function public.tt_reserve(text,text) from public,anon,authenticated;
grant execute on function public.tt_reserve(text,text) to service_role;
