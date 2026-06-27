create extension if not exists "pgcrypto";

create table if not exists public.test_series (
  id uuid primary key default gen_random_uuid(),
  test_key text not null unique,
  title text not null,
  description text,
  status text default 'active',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.test_versions (
  id uuid primary key default gen_random_uuid(),
  test_series_id uuid not null references public.test_series(id) on delete cascade,
  version text not null,
  question_count int not null,
  result_type_count int not null,
  scoring_config jsonb,
  is_active boolean default true,
  created_at timestamptz default now(),
  unique(test_series_id, version)
);

create table if not exists public.test_sessions (
  id uuid primary key default gen_random_uuid(),

  test_series_id uuid not null references public.test_series(id) on delete cascade,
  test_version_id uuid references public.test_versions(id) on delete set null,

  anonymous_id text,
  locale text default 'ko',

  started_at timestamptz default now(),
  completed_at timestamptz,

  primary_result text,
  secondary_result text,

  result_scores jsonb,
  result_percentages jsonb,
  top_results jsonb,

  answers_count int default 0,
  duration_seconds int,

  referrer text,
  utm_source text,
  utm_medium text,
  utm_campaign text,

  shared_clicked boolean default false,
  share_image_clicked boolean default false,
  share_link_clicked boolean default false,
  cta_clicked boolean default false,

  recommended_category_clicked text,
  outbound_clicked_url text,

  created_at timestamptz default now()
);

create table if not exists public.test_answers (
  id uuid primary key default gen_random_uuid(),

  session_id uuid not null references public.test_sessions(id) on delete cascade,

  question_id text not null,
  option_id text not null,
  score_delta jsonb,

  created_at timestamptz default now()
);

create table if not exists public.test_events (
  id uuid primary key default gen_random_uuid(),

  session_id uuid references public.test_sessions(id) on delete set null,
  test_key text,

  event_name text not null,
  event_payload jsonb,

  created_at timestamptz default now()
);

create table if not exists public.test_share_logs (
  id uuid primary key default gen_random_uuid(),

  session_id uuid references public.test_sessions(id) on delete cascade,
  test_key text not null,

  share_type text not null,

  created_at timestamptz default now()
);

create table if not exists public.test_leads (
  id uuid primary key default gen_random_uuid(),

  session_id uuid references public.test_sessions(id) on delete set null,
  test_key text not null,

  email text,
  primary_result text,
  consent_marketing boolean default false,

  created_at timestamptz default now()
);

grant usage on schema public to anon, authenticated;

grant select, insert, update on table public.test_series to anon, authenticated;
grant select, insert, update on table public.test_versions to anon, authenticated;
grant select, insert, update on table public.test_sessions to anon, authenticated;
grant select, insert, delete on table public.test_answers to anon, authenticated;
grant insert on table public.test_events to anon, authenticated;
grant select, insert on table public.test_share_logs to anon, authenticated;
grant insert on table public.test_leads to anon, authenticated;

alter table public.test_series enable row level security;
alter table public.test_versions enable row level security;
alter table public.test_sessions enable row level security;
alter table public.test_answers enable row level security;
alter table public.test_events enable row level security;
alter table public.test_share_logs enable row level security;
alter table public.test_leads enable row level security;

drop policy if exists p_test_series_public_rw on public.test_series;
create policy p_test_series_public_rw
  on public.test_series
  for all
  to anon, authenticated
  using (true)
  with check (true);

drop policy if exists p_test_versions_public_rw on public.test_versions;
create policy p_test_versions_public_rw
  on public.test_versions
  for all
  to anon, authenticated
  using (true)
  with check (true);

drop policy if exists p_test_sessions_public_rw on public.test_sessions;
create policy p_test_sessions_public_rw
  on public.test_sessions
  for all
  to anon, authenticated
  using (true)
  with check (true);

drop policy if exists p_test_answers_public_rw on public.test_answers;
create policy p_test_answers_public_rw
  on public.test_answers
  for all
  to anon, authenticated
  using (true)
  with check (true);

drop policy if exists p_test_events_public_insert on public.test_events;
create policy p_test_events_public_insert
  on public.test_events
  for insert
  to anon, authenticated
  with check (true);

drop policy if exists p_test_share_logs_public_rw on public.test_share_logs;
create policy p_test_share_logs_public_rw
  on public.test_share_logs
  for all
  to anon, authenticated
  using (true)
  with check (true);

drop policy if exists p_test_leads_public_insert on public.test_leads;
create policy p_test_leads_public_insert
  on public.test_leads
  for insert
  to anon, authenticated
  with check (true);

create index if not exists idx_test_sessions_series_created
  on public.test_sessions(test_series_id, created_at desc);

create index if not exists idx_test_events_session_created
  on public.test_events(session_id, created_at desc);

create index if not exists idx_test_share_logs_key_created
  on public.test_share_logs(test_key, created_at desc);

create or replace view public.test_daily_summary as
select
  ts.test_key,
  date_trunc('day', s.created_at) as day,
  count(*) as started_count,
  count(*) filter (where s.completed_at is not null) as completed_count,
  count(*) filter (where s.shared_clicked = true) as shared_count,
  count(*) filter (where s.cta_clicked = true) as cta_count,
  round(
    count(*) filter (where s.completed_at is not null) * 100.0 / nullif(count(*), 0),
    1
  ) as completion_rate_pct
from public.test_sessions s
join public.test_series ts on ts.id = s.test_series_id
group by ts.test_key, date_trunc('day', s.created_at)
order by day desc;

create or replace view public.test_result_distribution as
select
  ts.test_key,
  s.primary_result,
  count(*) as result_count,
  round(
    count(*) * 100.0 / sum(count(*)) over (partition by ts.test_key),
    1
  ) as result_pct
from public.test_sessions s
join public.test_series ts on ts.id = s.test_series_id
where s.completed_at is not null
group by ts.test_key, s.primary_result
order by ts.test_key, result_count desc;

create or replace view public.test_share_channel_summary as
select
  test_key,
  share_type,
  count(*) as share_count
from public.test_share_logs
group by test_key, share_type
order by test_key, share_count desc;

grant select on public.test_daily_summary to anon, authenticated;
grant select on public.test_result_distribution to anon, authenticated;
grant select on public.test_share_channel_summary to anon, authenticated;

insert into public.test_series (test_key, title, description)
values (
  'dev_work_style',
  '내가 개발자라면? 개발 모드 테스트',
  '무언가를 만들 때의 시작 방식, 완성 기준, 공개 성향을 알아보는 테스트'
)
on conflict (test_key) do nothing;

insert into public.test_series (test_key, title, description)
values (
  'conflict_button_style',
  '내 안의 갈등 버튼 테스트',
  '갈등 상황에서 내가 자주 보이는 반응 패턴을 확인하는 시나리오형 테스트'
)
on conflict (test_key) do nothing;

insert into public.test_versions (
  test_series_id,
  version,
  question_count,
  result_type_count,
  scoring_config,
  is_active
)
select
  id,
  '1.0.0',
  12,
  6,
  '{
    "result_keys": [
      "silent_avoider",
      "people_pleaser",
      "pressure_exploder",
      "direct_talker",
      "calm_mediator",
      "boundary_keeper"
    ],
    "scoring": "sum_scores_to_percentages",
    "tie_breaker": [
      "calm_mediator",
      "direct_talker",
      "boundary_keeper",
      "silent_avoider",
      "people_pleaser",
      "pressure_exploder"
    ]
  }'::jsonb,
  true
from public.test_series
where test_key = 'conflict_button_style'
on conflict (test_series_id, version) do nothing;
