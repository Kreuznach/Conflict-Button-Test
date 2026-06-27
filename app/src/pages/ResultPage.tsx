import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { ResultBarChart } from '../components/ResultBarChart'
import { ResultCard } from '../components/ResultCard'
import { ShareButtons } from '../components/ShareButtons'
import { resultTypes } from '../data/conflictResults'
import { completeSession, loadSessionResult, markRecommendedCategory, markSessionShareFlags } from '../lib/session'
import { buildResultUrl, copyToClipboard, downloadElementAsImage, getXShareUrl } from '../lib/share'
import type { AnswerMap } from '../lib/scoring'
import { TEST_KEY, type ResultKey, type ScoringResult } from '../types/test'
import { trackEvent, trackShare } from '../lib/tracking'

type ResultPageState = {
  result?: ScoringResult
  answers?: AnswerMap
  startedAt?: string
  fromTest?: boolean
}

const DISCLAIMER = '이 테스트는 의학적·심리학적 진단이 아닙니다. 답변 경향을 바탕으로 갈등 상황에서의 반응 패턴을 가볍게 돌아보기 위한 콘텐츠입니다.'

export function ResultPage() {
  const { sessionId = '' } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const state = (location.state ?? {}) as ResultPageState
  const cardRef = useRef<HTMLDivElement>(null)

  const [result, setResult] = useState<ScoringResult | null>(state.result ?? null)
  const [loading, setLoading] = useState(!state.result)

  useEffect(() => {
    const init = async () => {
      if (!sessionId) {
        navigate('/')
        return
      }

      if (state.result) {
        if (state.fromTest && state.answers && state.startedAt) {
          void completeSession(sessionId, state.result, state.answers, state.startedAt)
          void trackEvent(sessionId, TEST_KEY, 'test_completed', {
            primary_result: state.result.primaryResult,
            secondary_result: state.result.secondaryResult,
          })
        }
        void trackEvent(sessionId, TEST_KEY, 'result_viewed', { path: window.location.pathname })
        setLoading(false)
        return
      }

      const remote = await loadSessionResult(sessionId)
      if (remote?.result_scores && remote?.result_percentages && remote?.primary_result && remote?.secondary_result) {
        const derived: ScoringResult = {
          primaryResult: remote.primary_result as ResultKey,
          secondaryResult: remote.secondary_result as ResultKey,
          scores: remote.result_scores as Record<ResultKey, number>,
          percentages: remote.result_percentages as Record<ResultKey, number>,
          topResults: (remote.top_results ?? []) as ScoringResult['topResults'],
        }
        setResult(derived)
      } else {
        const localRaw = localStorage.getItem(`clan:${TEST_KEY}:result:${sessionId}`)
        if (localRaw) {
          setResult(JSON.parse(localRaw) as ScoringResult)
        }
      }

      void trackEvent(sessionId, TEST_KEY, 'result_viewed', { path: window.location.pathname })
      setLoading(false)
    }

    void init()
  }, [navigate, sessionId, state.answers, state.fromTest, state.result, state.startedAt])

  const rows = useMemo(() => {
    if (!result) return []
    return (Object.keys(result.percentages) as ResultKey[])
      .map((type) => ({ type, percentage: result.percentages[type] }))
      .sort((a, b) => b.percentage - a.percentage)
  }, [result])

  if (loading) {
    return (
      <main className="mx-auto flex min-h-screen w-full max-w-2xl items-center justify-center px-4">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-orange-200 border-t-orange-500" />
      </main>
    )
  }

  if (!result) {
    return (
      <main className="mx-auto flex min-h-screen w-full max-w-2xl flex-col items-center justify-center px-4 text-center">
        <h1 className="text-2xl font-bold text-stone-900">결과를 찾지 못했어요</h1>
        <p className="mt-2 text-stone-600">테스트를 다시 진행해 주세요.</p>
        <Link
          to="/"
          className="mt-5 inline-flex min-h-12 items-center justify-center rounded-2xl bg-stone-900 px-6 py-3 font-semibold text-white"
        >
          홈으로 이동
        </Link>
      </main>
    )
  }

  const primary = result.primaryResult
  const secondary = result.secondaryResult
  const primaryMeta = resultTypes[primary]
  const secondaryMeta = resultTypes[secondary]

  const resultUrl = buildResultUrl(sessionId)

  const handleCopyLink = async () => {
    await copyToClipboard(resultUrl)
    await trackShare(sessionId, 'link_copy', { url: resultUrl })
    await markSessionShareFlags(sessionId, { shared_clicked: true, share_link_clicked: true })
    await trackEvent(sessionId, TEST_KEY, 'share_link_clicked', { share_type: 'link_copy' })
  }

  const handleXShare = async () => {
    const url = getXShareUrl(primaryMeta.shareText, resultUrl)
    window.open(url, '_blank', 'noopener,noreferrer')
    await trackShare(sessionId, 'x_share', { url: resultUrl })
    await markSessionShareFlags(sessionId, { shared_clicked: true })
  }

  const handleSaveImage = async () => {
    if (!cardRef.current) return
    await downloadElementAsImage(cardRef.current, `conflict-result-${sessionId}.png`)
    await trackShare(sessionId, 'image_download', { session_id: sessionId })
    await markSessionShareFlags(sessionId, { shared_clicked: true, share_image_clicked: true })
  }

  const handleCategoryClick = async (category: string) => {
    await trackEvent(sessionId, TEST_KEY, 'recommended_category_clicked', {
      category,
    })
    await markRecommendedCategory(sessionId, category)
  }

  const handleRestart = async () => {
    await trackEvent(sessionId, TEST_KEY, 'restart_clicked')
    navigate('/test')
  }

  const handleCtaClick = async () => {
    await trackEvent(sessionId, TEST_KEY, 'cta_clicked', { href: 'https://codinglan.com' })
    await markSessionShareFlags(sessionId, { cta_clicked: true })
    window.open('https://codinglan.com', '_blank', 'noopener,noreferrer')
  }

  const otherTests = [
    '나의 사과 방식 테스트',
    '나의 부탁 거절 유형 테스트',
    '나의 인간관계 배터리 테스트',
    '나의 손절 신호 테스트',
    '나의 대화 온도 테스트',
  ]

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-6 sm:px-6 sm:py-8">
      <div ref={cardRef} className="rounded-3xl border border-orange-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold text-orange-700">내 안의 갈등 버튼 테스트</p>
        <ResultCard primary={primary} secondary={secondary} />

        <div className="mt-6 rounded-2xl border border-stone-200 bg-stone-50 p-4 text-center">
          <p className="text-stone-700">{primaryMeta.emoji + ' ' + primaryMeta.title}</p>
          <p className="mt-2 whitespace-pre-line text-sm text-stone-600">{primaryMeta.shareText}</p>
          <p className="mt-3 text-sm font-semibold text-stone-900">
            대표 성향 {result.percentages[primary]}% · 보조 성향 {result.percentages[secondary]}%
          </p>
          <p className="mt-2 text-xs text-stone-500">{resultUrl}</p>
        </div>
      </div>

      <div className="mt-4 space-y-4">
        <ResultBarChart rows={rows} />

        <section className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
          <h3 className="text-lg font-semibold text-stone-900">한 줄 요약</h3>
          <p className="mt-2 text-stone-700">{primaryMeta.subtitle}</p>
          <p className="mt-4 text-stone-700">{primaryMeta.description}</p>
        </section>

        <section className="grid gap-4 sm:grid-cols-2">
          <article className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm">
            <h3 className="font-semibold text-stone-900">갈등 상황에서 자주 하는 반응</h3>
            <ul className="mt-3 space-y-2 text-sm text-stone-700">
              {primaryMeta.commonReactions.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </article>
          <article className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm">
            <h3 className="font-semibold text-stone-900">장점</h3>
            <ul className="mt-3 space-y-2 text-sm text-stone-700">
              {primaryMeta.strengths.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </article>
          <article className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm">
            <h3 className="font-semibold text-stone-900">조심할 점</h3>
            <ul className="mt-3 space-y-2 text-sm text-stone-700">
              {primaryMeta.pitfalls.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </article>
          <article className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm">
            <h3 className="font-semibold text-stone-900">나에게 맞는 대화 문장</h3>
            <ul className="mt-3 space-y-2 text-sm text-stone-700">
              {primaryMeta.recommendedPhrases.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </article>
        </section>

        <section className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
          <h3 className="text-lg font-semibold text-stone-900">관계 궁합</h3>
          <p className="mt-3 text-sm text-stone-600">잘 맞는 유형</p>
          <p className="mt-1 font-medium text-stone-800">
            {primaryMeta.compatibleTypes.map((key) => resultTypes[key].title).join(', ')}
          </p>
          <p className="mt-3 text-sm text-stone-600">부딪히기 쉬운 유형</p>
          <p className="mt-1 font-medium text-stone-800">
            {primaryMeta.difficultTypes.map((key) => resultTypes[key].title).join(', ')}
          </p>
          <p className="mt-3 text-sm text-stone-600">보조 유형</p>
          <p className="mt-1 font-medium text-stone-800">
            {secondaryMeta.emoji} {secondaryMeta.title}
          </p>
        </section>

        <section className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
          <h3 className="text-lg font-semibold text-stone-900">당신에게 잘 맞는 미니 프로그램 아이디어</h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {primaryMeta.recommendedProgramCategories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => void handleCategoryClick(category)}
                className="min-h-12 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-left text-sm font-medium text-amber-900 hover:bg-amber-100"
              >
                {category}
              </button>
            ))}
          </div>
        </section>

        <ShareButtons
          onCopyLink={handleCopyLink}
          onXShare={handleXShare}
          onImageSave={handleSaveImage}
        />

        <section className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
          <h3 className="text-lg font-semibold text-stone-900">다른 테스트도 준비 중이에요</h3>
          <div className="mt-4 grid gap-2">
            {otherTests.map((name) => (
              <button
                key={name}
                type="button"
                disabled
                className="min-h-12 rounded-2xl border border-stone-200 bg-stone-100 px-4 py-3 text-left text-sm text-stone-500"
              >
                {name} · Coming soon
              </button>
            ))}
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => void handleRestart()}
              className="min-h-12 rounded-2xl bg-stone-900 px-4 py-3 font-semibold text-white hover:bg-stone-800"
            >
              다시 테스트하기
            </button>
            <button
              type="button"
              onClick={() => void handleCtaClick()}
              className="min-h-12 rounded-2xl border border-orange-300 bg-orange-50 px-4 py-3 font-semibold text-orange-700 hover:bg-orange-100"
            >
              CodingLan 서비스 보러가기
            </button>
          </div>
        </section>

        <footer className="pb-4 text-center text-sm text-stone-500">
          <p>{DISCLAIMER}</p>
        </footer>
      </div>
    </main>
  )
}
