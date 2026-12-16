create table content (id int primary key check (id = 1), value jsonb not null);
create table events (
  id bigint generated always as identity primary key,
  type text not null check (type in ('view','click')),
  label text not null check (length(label) <= 200),
  visitor uuid not null,
  device text check (device in ('mobile','desktop')),
  created_at timestamptz not null default now()
);
alter table content enable row level security;
alter table events enable row level security;

create function is_admin() returns boolean language sql stable as
$$ select coalesce(auth.jwt() ->> 'email' = 'yasmeenmwd@gmail.com', false) $$;

create policy "public read" on content for select using (true);
create policy "admin write" on content for all using (is_admin()) with check (is_admin());
create policy "public insert" on events for insert with check (true);
create policy "admin read" on events for select using (is_admin());

create function stats() returns json language sql stable as $$
with e as (select * from events where created_at > now() - interval '30 days'),
g as (
  select 'daily' s, to_char(created_at at time zone 'Africa/Cairo','YYYY-MM-DD') k, count(*) n from e where type='view' group by 2
  union all select 'sources', label, count(*) from e where type='view' group by 2
  union all select 'links', label, count(*) from e where type='click' group by 2
  union all select 'devices', device, count(*) from e where type='view' group by 2
)
select json_build_object(
  'views', (select count(*) from e where type='view'),
  'visitors', (select count(distinct visitor) from e),
  'clicks', (select count(*) from e where type='click'),
  'daily', coalesce((select json_agg(json_build_object('k',k,'n',n) order by k desc) from g where s='daily'), '[]'),
  'sources', coalesce((select json_agg(json_build_object('k',k,'n',n) order by n desc) from g where s='sources'), '[]'),
  'links', coalesce((select json_agg(json_build_object('k',k,'n',n) order by n desc) from g where s='links'), '[]'),
  'devices', coalesce((select json_agg(json_build_object('k',k,'n',n) order by n desc) from g where s='devices'), '[]')
) $$;
