import { resultTypes } from '../data/conflictResults'
import type { ResultKey } from '../types/test'

type Row = {
  type: ResultKey
  percentage: number
}

type Props = {
  rows: Row[]
}

export function ResultBarChart({ rows }: Props) {
  return (
    <section className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
      <h3 className="text-lg font-semibold text-stone-900">나의 갈등 버튼 분포</h3>
      <p className="mt-1 text-sm text-stone-500">
        이 비율은 답변 경향을 보기 쉽게 바꾼 참고용 수치입니다.
      </p>

      <div className="mt-5 space-y-3">
        {rows.map((row) => {
          const meta = resultTypes[row.type]
          return (
            <div key={row.type}>
              <div className="mb-1 flex items-center justify-between text-sm">
                <span className="font-medium text-stone-700">
                  {meta.emoji} {meta.title}
                </span>
                <span className="font-semibold text-stone-900">{row.percentage}%</span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-stone-200">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-500 to-orange-400"
                  style={{ width: `${Math.max(3, row.percentage)}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
