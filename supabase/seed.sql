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
