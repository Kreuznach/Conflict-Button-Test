export type ResultKey =
  | 'silent_avoider'
  | 'people_pleaser'
  | 'pressure_exploder'
  | 'direct_talker'
  | 'calm_mediator'
  | 'boundary_keeper'

export type OptionId = 'a' | 'b' | 'c' | 'd'

export type QuestionOption = {
  id: OptionId
  text: string
  scores: Partial<Record<ResultKey, number>>
  helpText?: string
}

export type Question = {
  id: string
  title: string
  options: QuestionOption[]
}

export type ResultType = {
  id: ResultKey
  title: string
  emoji: string
  subtitle: string
  description: string
  commonReactions: string[]
  strengths: string[]
  pitfalls: string[]
  recommendedPhrases: string[]
  compatibleTypes: ResultKey[]
  difficultTypes: ResultKey[]
  recommendedProgramCategories: string[]
  shareText: string
}

export type ScoringResult = {
  primaryResult: ResultKey
  secondaryResult: ResultKey
  scores: Record<ResultKey, number>
  percentages: Record<ResultKey, number>
  topResults: {
    type: ResultKey
    score: number
    percentage: number
  }[]
}

export type EventName =
  | 'test_started'
  | 'question_answered'
  | 'test_completed'
  | 'result_viewed'
  | 'share_image_clicked'
  | 'share_link_clicked'
  | 'x_share_clicked'
  | 'copy_link_clicked'
  | 'cta_clicked'
  | 'recommended_category_clicked'
  | 'restart_clicked'

export type ShareType = 'image_download' | 'link_copy' | 'x_share' | 'native_share'

export const RESULT_KEYS: ResultKey[] = [
  'silent_avoider',
  'people_pleaser',
  'pressure_exploder',
  'direct_talker',
  'calm_mediator',
  'boundary_keeper',
]

export const RESULT_PRIORITY: ResultKey[] = [
  'calm_mediator',
  'direct_talker',
  'boundary_keeper',
  'silent_avoider',
  'people_pleaser',
  'pressure_exploder',
]

export const TEST_KEY = 'conflict_button_style'
export const TEST_TITLE = '내 안의 갈등 버튼 테스트'
export const TEST_VERSION = '1.0.0'
