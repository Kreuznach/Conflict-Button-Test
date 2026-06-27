import { useMemo, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { TEST_KEY } from '../types/test'

type SummaryRow = {
  day: string
  started_count: number
  completed_count: number
  shared_count: number
  cta_count: number
  completion_rate_pct: number
}

type DistributionRow = {
  primary_result: string
  result_count: number
  result_pct: number
}

type ShareChannelRow = {
  share_type: string
  share_count: number
}

type SessionRow = {
  id: string
  created_at: string
  completed_at: string | null
  primary_result: string | null
  secondary_result: string | null
  duration_seconds: number | null
}

type EventRow = {
  id: string
  event_name: string
  created_at: string
  event_payload: Record<string, unknown>
}

export function AdminPage() {
  const [password, setPassword] = useState('')
  const [authorized, setAuthorized] = useState(false)
  const [testKey, setTestKey] = useState(TEST_KEY)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [summary, setSummary] = useState<SummaryRow[]>([])
  const [distribution, setDistribution] = useState<DistributionRow[]>([])
  const [channels, setChannels] = useState<ShareChannelRow[]>([])
  const [recentSessions, setRecentSessions] = useState<SessionRow[]>([])
  const [recentEvents, setRecentEvents] = useState<EventRow[]>([])

  const expectedPassword = (import.meta.env.ADMIN_PASSWORD as string | undefined) ?? ''

  const totalStarted = useMemo(
    () => summary.reduce((sum, row) => sum + Number(row.started_count ?? 0), 0),
    [summary],
  )
  const totalCompleted = useMemo(
    () => summary.reduce((sum, row) => sum + Number(row.completed_count ?? 0), 0),
    [summary],
  )
  const totalShared = useMemo(
    () => summary.reduce((sum, row) => sum + Number(row.shared_count ?? 0), 0),
    [summary],
  )
  const totalCta = useMemo(
    () => summary.reduce((sum, row) => sum + Number(row.cta_count ?? 0), 0),
    [summary],
  )
  const completionRate = totalStarted ? ((totalCompleted / totalStarted) * 100).toFixed(1) : '0.0'

  const avgDuration = useMemo(() => {
    const durations = recentSessions
      .map((row) => row.duration_seconds)
      .filter((value): value is number => Number.isFinite(value))

    if (!durations.length) return 0
    return Math.round(durations.reduce((sum, value) => sum + value, 0) / durations.length)
  }, [recentSessions])

  const channelTotal = useMemo(
    () => channels.reduce((sum, row) => sum + Number(row.share_count ?? 0), 0),
    [channels],
  )

  const authorize = () => {
    if (!expectedPassword) {
      setError('ADMIN_PASSWORD 환경변수가 설정되지 않았습니다.')
      return
    }

    if (password === expectedPassword) {
      setAuthorized(true)
      setError(null)
      void loadAdminData(testKey)
      return
    }

    setError('비밀번호가 올바르지 않습니다.')
  }

  const loadAdminData = async (key: string) => {
    if (!supabase) {
      setError('Supabase 환경변수가 없어 관리자 데이터를 불러올 수 없습니다.')
      return
    }

    setLoading(true)
    setError(null)

    try {
      const [summaryRes, distributionRes, channelRes, seriesRes, eventRes] = await Promise.all([
        supabase.from('test_daily_summary').select('*').eq('test_key', key).order('day', { ascending: false }),
        supabase
          .from('test_result_distribution')
          .select('*')
          .eq('test_key', key)
          .order('result_count', { ascending: false }),
        supabase
          .from('test_share_channel_summary')
          .select('*')
          .eq('test_key', key)
          .order('share_count', { ascending: false }),
        supabase.from('test_series').select('id').eq('test_key', key).single(),
        supabase.from('test_events').select('id,event_name,created_at,event_payload').eq('test_key', key).order('created_at', { ascending: false }).limit(30),
      ])

      if (summaryRes.error || distributionRes.error || channelRes.error || seriesRes.error || eventRes.error) {
        setError('관리자 데이터 조회 중 오류가 발생했습니다.')
        return
      }

      setSummary((summaryRes.data ?? []) as SummaryRow[])
      setDistribution((distributionRes.data ?? []) as DistributionRow[])
      setChannels((channelRes.data ?? []) as ShareChannelRow[])
      setRecentEvents((eventRes.data ?? []) as EventRow[])

      const seriesId = seriesRes.data?.id
      if (seriesId) {
        const sessionsRes = await supabase
          .from('test_sessions')
          .select('id,created_at,completed_at,primary_result,secondary_result,duration_seconds')
          .eq('test_series_id', seriesId)
          .order('created_at', { ascending: false })
          .limit(20)

        if (!sessionsRes.error) {
          setRecentSessions((sessionsRes.data ?? []) as SessionRow[])
        }
      }
    } finally {
      setLoading(false)
    }
  }

  if (!authorized) {
    return (
      <main className="mx-auto flex min-h-screen w-full max-w-md items-center px-4">
        <section className="w-full rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
          <h1 className="text-2xl font-bold text-stone-900">관리자 페이지</h1>
          <p className="mt-2 text-sm text-stone-600">간단한 비밀번호 확인 후 접근할 수 있습니다.</p>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="비밀번호 입력"
            className="mt-4 min-h-12 w-full rounded-2xl border border-stone-300 px-4"
          />
          <button
            type="button"
            onClick={authorize}
            className="mt-3 min-h-12 w-full rounded-2xl bg-stone-900 px-4 py-3 font-semibold text-white"
          >
            확인
          </button>
          {error ? <p className="mt-3 text-sm text-red-600">{error}</p> : null}
        </section>
      </main>
    )
  }

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <section className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
        <h1 className="text-2xl font-bold text-stone-900">테스트 관리자 대시보드</h1>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <input
            value={testKey}
            onChange={(event) => setTestKey(event.target.value)}
            className="min-h-12 flex-1 rounded-2xl border border-stone-300 px-4"
            placeholder="test_key 입력"
          />
          <button
            type="button"
            onClick={() => void loadAdminData(testKey)}
            className="min-h-12 rounded-2xl bg-stone-900 px-6 py-3 font-semibold text-white"
          >
            조회
          </button>
        </div>
        {error ? <p className="mt-3 text-sm text-red-600">{error}</p> : null}
      </section>

      {loading ? (
        <div className="mt-6 h-10 w-10 animate-spin rounded-full border-4 border-orange-200 border-t-orange-500" />
      ) : (
        <>
          <section className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Metric title="시작 수" value={String(totalStarted)} />
            <Metric title="완료 수" value={String(totalCompleted)} />
            <Metric title="완료율" value={`${completionRate}%`} />
            <Metric title="공유 클릭 수" value={String(totalShared)} />
            <Metric title="CTA 클릭 수" value={String(totalCta)} />
            <Metric title="평균 완료 시간" value={`${avgDuration}초`} />
          </section>

          <section className="mt-4 grid gap-4 lg:grid-cols-2">
            <article className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="text-lg font-semibold text-stone-900">결과 유형별 분포</h2>
              <div className="mt-3 space-y-2 text-sm">
                {distribution.map((row) => (
                  <div key={row.primary_result} className="flex items-center justify-between">
                    <span className="text-stone-700">{row.primary_result}</span>
                    <span className="font-semibold text-stone-900">
                      {row.result_count} ({row.result_pct}%)
                    </span>
                  </div>
                ))}
                {distribution.length === 0 ? <p className="text-stone-500">데이터가 없습니다.</p> : null}
              </div>
            </article>

            <article className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="text-lg font-semibold text-stone-900">공유 채널 비율</h2>
              <div className="mt-3 space-y-2 text-sm">
                {channels.map((row) => {
                  const pct = channelTotal ? ((row.share_count / channelTotal) * 100).toFixed(1) : '0.0'
                  return (
                    <div key={row.share_type} className="flex items-center justify-between">
                      <span className="text-stone-700">{row.share_type}</span>
                      <span className="font-semibold text-stone-900">
                        {row.share_count} ({pct}%)
                      </span>
                    </div>
                  )
                })}
                {channels.length === 0 ? <p className="text-stone-500">데이터가 없습니다.</p> : null}
              </div>
            </article>
          </section>

          <section className="mt-4 grid gap-4 lg:grid-cols-2">
            <article className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="text-lg font-semibold text-stone-900">최근 결과 20개</h2>
              <div className="mt-3 space-y-2 text-xs sm:text-sm">
                {recentSessions.map((row) => (
                  <div key={row.id} className="rounded-xl border border-stone-200 p-3">
                    <p className="font-medium text-stone-900">{row.id}</p>
                    <p className="text-stone-600">{new Date(row.created_at).toLocaleString()}</p>
                    <p className="text-stone-700">
                      {row.primary_result ?? '미완료'} / {row.secondary_result ?? '-'} · {row.duration_seconds ?? 0}초
                    </p>
                  </div>
                ))}
                {recentSessions.length === 0 ? <p className="text-stone-500">데이터가 없습니다.</p> : null}
              </div>
            </article>

            <article className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="text-lg font-semibold text-stone-900">최근 이벤트 30개</h2>
              <div className="mt-3 space-y-2 text-xs sm:text-sm">
                {recentEvents.map((row) => (
                  <div key={row.id} className="rounded-xl border border-stone-200 p-3">
                    <p className="font-medium text-stone-900">{row.event_name}</p>
                    <p className="text-stone-600">{new Date(row.created_at).toLocaleString()}</p>
                    <pre className="mt-1 overflow-x-auto whitespace-pre-wrap text-xs text-stone-700">
                      {JSON.stringify(row.event_payload ?? {}, null, 2)}
                    </pre>
                  </div>
                ))}
                {recentEvents.length === 0 ? <p className="text-stone-500">데이터가 없습니다.</p> : null}
              </div>
            </article>
          </section>
        </>
      )}
    </main>
  )
}

type MetricProps = {
  title: string
  value: string
}

function Metric({ title, value }: MetricProps) {
  return (
    <article className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
      <p className="text-sm text-stone-500">{title}</p>
      <p className="mt-1 text-xl font-bold text-stone-900">{value}</p>
    </article>
  )
}
