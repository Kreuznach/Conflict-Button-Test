import { RESULT_KEYS, RESULT_PRIORITY, type OptionId, type ResultKey, type ScoringResult } from '../types/test'
import { questions } from '../data/conflictQuestions'

export type AnswerMap = Record<string, OptionId>

const findOptionScores = (questionId: string, optionId: OptionId) => {
  const q = questions.find((question) => question.id === questionId)
  const option = q?.options.find((item) => item.id === optionId)
  return option?.scores ?? {}
}

const tieBreakerIndex = (key: ResultKey) => RESULT_PRIORITY.indexOf(key)

export const calculateScoring = (answers: AnswerMap): ScoringResult => {
  const scores = RESULT_KEYS.reduce((acc, key) => {
    acc[key] = 0
    return acc
  }, {} as Record<ResultKey, number>)

  Object.entries(answers).forEach(([questionId, optionId]) => {
    const delta = findOptionScores(questionId, optionId)
    Object.entries(delta).forEach(([key, value]) => {
      const typedKey = key as ResultKey
      scores[typedKey] += value ?? 0
    })
  })

  const total = Math.max(1, Object.values(scores).reduce((sum, value) => sum + value, 0))
  const percentages = RESULT_KEYS.reduce((acc, key) => {
    acc[key] = Number(((scores[key] / total) * 100).toFixed(1))
    return acc
  }, {} as Record<ResultKey, number>)

  const ordered = [...RESULT_KEYS]
    .map((type) => ({ type, score: scores[type], percentage: percentages[type] }))
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score
      return tieBreakerIndex(a.type) - tieBreakerIndex(b.type)
    })

  const primaryResult = ordered[0].type
  const secondaryResult = ordered[1].type

  return {
    primaryResult,
    secondaryResult,
    scores,
    percentages,
    topResults: ordered.slice(0, 2),
  }
}
