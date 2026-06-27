import { resultTypes } from '../data/conflictResults'
import type { ResultKey } from '../types/test'

type Props = {
  primary: ResultKey
  secondary: ResultKey
}

export function ResultCard({ primary, secondary }: Props) {
  const primaryMeta = resultTypes[primary]
  const secondaryMeta = resultTypes[secondary]

  return (
    <section className="rounded-3xl border border-orange-200 bg-gradient-to-br from-orange-50 via-amber-50 to-rose-50 p-6 shadow-sm">
      <div className="text-4xl">{primaryMeta.emoji}</div>
      <h2 className="mt-2 text-2xl font-bold text-stone-900">{primaryMeta.title}</h2>
      <p className="mt-1 text-stone-700">{primaryMeta.subtitle}</p>

      <div className="mt-5 grid gap-3 rounded-2xl bg-white/80 p-4 text-sm sm:grid-cols-2">
        <div>
          <p className="text-stone-500">대표 유형</p>
          <p className="font-semibold text-stone-900">{primaryMeta.title}</p>
        </div>
        <div>
          <p className="text-stone-500">보조 유형</p>
          <p className="font-semibold text-stone-900">{secondaryMeta.title}</p>
        </div>
      </div>
    </section>
  )
}
