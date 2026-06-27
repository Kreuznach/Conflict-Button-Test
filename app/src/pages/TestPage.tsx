import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { QuestionCard } from '../components/QuestionCard'
import { questions } from '../data/conflictQuestions'
import { calculateScoring, type AnswerMap } from '../lib/scoring'
import {
  clearProgress,
  createLocalSessionId,
  getOrCreateSession,
  loadProgress,
  saveAnswer,
  saveProgress,
  type LocalProgress,
} from '../lib/session'
import { trackEvent } from '../lib/tracking'
import { TEST_KEY, type OptionId } from '../types/test'

export function TestPage() {
  const navigate = useNavigate()
  const [sessionId, setSessionId] = useState<string>('')
  const [startedAt, setStartedAt] = useState<string>(new Date().toISOString())
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<AnswerMap>({})
  const [analyzing, setAnalyzing] = useState(false)

  useEffect(() => {
    const restore = async () => {
      const cached = loadProgress()
      if (cached) {
        setSessionId(cached.sessionId)
        setStartedAt(cached.startedAt)
        setCurrentIndex(cached.currentIndex)
        setAnswers(cached.answers)
        return
      }

      const bootstrap = await getOrCreateSession()
      const id = bootstrap.sessionId ?? createLocalSessionId()
      const nowIso = new Date().toISOString()

      setSessionId(id)
      setStartedAt(nowIso)

      const progress: LocalProgress = {
        sessionId: id,
        startedAt: nowIso,
        currentIndex: 0,
        answers: {},
      }
      saveProgress(progress)
      void trackEvent(id, TEST_KEY, 'test_started', { started_at: nowIso })
    }

    void restore()
  }, [])

  const currentQuestion = questions[currentIndex]
  const selected = answers[currentQuestion.id]

  const progressLabel = useMemo(() => `${currentIndex + 1} / ${questions.length}`, [currentIndex])

  const handleSelect = (optionId: OptionId) => {
    const nextAnswers = { ...answers, [currentQuestion.id]: optionId }
    setAnswers(nextAnswers)

    const picked = currentQuestion.options.find((option) => option.id === optionId)
    if (picked) {
      void saveAnswer(sessionId, currentQuestion.id, optionId, picked.scores)
      void trackEvent(sessionId, TEST_KEY, 'question_answered', {
        question_id: currentQuestion.id,
        option_id: optionId,
      })
    }

    saveProgress({
      sessionId,
      startedAt,
      currentIndex,
      answers: nextAnswers,
    })
  }

  const goNext = async () => {
    if (!selected) return
    if (currentIndex < questions.length - 1) {
      const nextIndex = currentIndex + 1
      setCurrentIndex(nextIndex)
      saveProgress({ sessionId, startedAt, currentIndex: nextIndex, answers })
      return
    }

    setAnalyzing(true)
    const result = calculateScoring(answers)
    localStorage.setItem(`clan:${TEST_KEY}:result:${sessionId}`, JSON.stringify(result))
    clearProgress()

    setTimeout(() => {
      navigate(`/result/${sessionId}`, {
        state: {
          result,
          answers,
          startedAt,
          fromTest: true,
        },
      })
    }, 900)
  }

  const goPrev = () => {
    if (currentIndex === 0) return
    const prev = currentIndex - 1
    setCurrentIndex(prev)
    saveProgress({ sessionId, startedAt, currentIndex: prev, answers })
  }

  if (analyzing) {
    return (
      <main className="mx-auto flex min-h-screen w-full max-w-2xl items-center justify-center px-4">
        <section className="w-full rounded-3xl border border-orange-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-orange-200 border-t-orange-500" />
          <h2 className="mt-4 text-xl font-bold text-stone-900">답변을 분석하는 중...</h2>
          <p className="mt-2 text-stone-500">내 안의 갈등 버튼을 정리하고 있어요.</p>
        </section>
      </main>
    )
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col px-4 py-6 sm:px-6">
      <section className="mb-4 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-stone-600">진행률 {progressLabel}</p>
          <p className="text-sm text-stone-500">약 1~2분</p>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-stone-200">
          <div
            className="h-full rounded-full bg-gradient-to-r from-orange-400 to-amber-500"
            style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
          />
        </div>
      </section>

      <QuestionCard question={currentQuestion} selected={selected} onSelect={handleSelect} />

      <section className="mt-4 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={goPrev}
          disabled={currentIndex === 0}
          className="min-h-12 rounded-2xl border border-stone-300 bg-white font-semibold text-stone-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          이전
        </button>
        <button
          type="button"
          onClick={() => void goNext()}
          disabled={!selected}
          className="min-h-12 rounded-2xl bg-stone-900 font-semibold text-white hover:bg-stone-800 disabled:cursor-not-allowed disabled:bg-stone-400"
        >
          {currentIndex === questions.length - 1 ? '결과 보기' : '다음'}
        </button>
      </section>
    </main>
  )
}
