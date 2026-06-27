import { TEST_KEY, TEST_VERSION, type OptionId, type ResultKey, type ScoringResult } from '../types/test'
import { supabase } from './supabaseClient'
import type { AnswerMap } from './scoring'

export type SessionBootstrap = {
  sessionId: string
  testSeriesId?: string
  testVersionId?: string
}

export const STORAGE_KEYS = {
  progress: `clan:${TEST_KEY}:progress`,
  latestSessionId: `clan:${TEST_KEY}:latest-session`,
} as const

export const getAnonymousId = () => {
  const key = 'clan:anon-id'
  const existing = localStorage.getItem(key)
  if (existing) return existing

  const value = crypto.randomUUID()
  localStorage.setItem(key, value)
  return value
}

export const createLocalSessionId = () => `local-${crypto.randomUUID()}`

export const getOrCreateSession = async (): Promise<SessionBootstrap> => {
  const testSeries = await supabase
    ?.from('test_series')
    .select('id')
    .eq('test_key', TEST_KEY)
    .single()

  const testSeriesId = testSeries?.data?.id as string | undefined

  const testVersion = testSeriesId
    ? await supabase
        ?.from('test_versions')
        .select('id')
        .eq('test_series_id', testSeriesId)
        .eq('version', TEST_VERSION)
        .eq('is_active', true)
        .single()
    : null

  const testVersionId = testVersion?.data?.id as string | undefined

  if (!supabase || !testSeriesId) {
    return { sessionId: createLocalSessionId(), testSeriesId, testVersionId }
  }

  const { data, error } = await supabase
    .from('test_sessions')
    .insert({
      test_series_id: testSeriesId,
      test_version_id: testVersionId ?? null,
      anonymous_id: getAnonymousId(),
      locale: 'ko',
      referrer: document.referrer || null,
      utm_source: getUrlParam('utm_source'),
      utm_medium: getUrlParam('utm_medium'),
      utm_campaign: getUrlParam('utm_campaign'),
    })
    .select('id')
    .single()

  if (error || !data?.id) {
    return { sessionId: createLocalSessionId(), testSeriesId, testVersionId }
  }

  return { sessionId: data.id, testSeriesId, testVersionId }
}

const getUrlParam = (name: string) => new URLSearchParams(window.location.search).get(name)

export const saveAnswer = async (
  sessionId: string,
  questionId: string,
  optionId: OptionId,
  scoreDelta: Partial<Record<ResultKey, number>>,
) => {
  if (!supabase || sessionId.startsWith('local-')) return

  await supabase
    .from('test_answers')
    .delete()
    .eq('session_id', sessionId)
    .eq('question_id', questionId)

  await supabase.from('test_answers').insert({
    session_id: sessionId,
    question_id: questionId,
    option_id: optionId,
    score_delta: scoreDelta,
  })
}

export const completeSession = async (
  sessionId: string,
  result: ScoringResult,
  answers: AnswerMap,
  startedAt: string,
) => {
  if (!supabase || sessionId.startsWith('local-')) return false

  const durationSeconds = Math.max(
    1,
    Math.round((Date.now() - new Date(startedAt).getTime()) / 1000),
  )

  const { error } = await supabase
    .from('test_sessions')
    .update({
      completed_at: new Date().toISOString(),
      primary_result: result.primaryResult,
      secondary_result: result.secondaryResult,
      result_scores: result.scores,
      result_percentages: result.percentages,
      top_results: result.topResults,
      answers_count: Object.keys(answers).length,
      duration_seconds: durationSeconds,
    })
    .eq('id', sessionId)

  return !error
}

export const markSessionShareFlags = async (sessionId: string, patch: Partial<Record<'shared_clicked' | 'share_image_clicked' | 'share_link_clicked' | 'cta_clicked', boolean>>) => {
  if (!supabase || sessionId.startsWith('local-')) return
  await supabase.from('test_sessions').update(patch).eq('id', sessionId)
}

export const markRecommendedCategory = async (sessionId: string, category: string) => {
  if (!supabase || sessionId.startsWith('local-')) return
  await supabase
    .from('test_sessions')
    .update({ recommended_category_clicked: category })
    .eq('id', sessionId)
}

export const loadSessionResult = async (sessionId: string) => {
  if (!supabase || sessionId.startsWith('local-')) return null

  const { data, error } = await supabase
    .from('test_sessions')
    .select('*')
    .eq('id', sessionId)
    .single()

  if (error) return null
  return data
}

export type LocalProgress = {
  sessionId: string
  startedAt: string
  currentIndex: number
  answers: Record<string, OptionId>
}

export const loadProgress = () => {
  const raw = localStorage.getItem(STORAGE_KEYS.progress)
  if (!raw) return null

  try {
    return JSON.parse(raw) as LocalProgress
  } catch {
    return null
  }
}

export const saveProgress = (progress: LocalProgress) => {
  localStorage.setItem(STORAGE_KEYS.progress, JSON.stringify(progress))
  localStorage.setItem(STORAGE_KEYS.latestSessionId, progress.sessionId)
}

export const clearProgress = () => {
  localStorage.removeItem(STORAGE_KEYS.progress)
}
