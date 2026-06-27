import type { OptionId, Question } from '../types/test'

type Props = {
  question: Question
  selected?: OptionId
  onSelect: (optionId: OptionId) => void
}

export function QuestionCard({ question, selected, onSelect }: Props) {
  return (
    <article className="rounded-3xl border border-stone-200 bg-white/90 p-5 shadow-sm sm:p-6">
      <h2 className="text-xl font-bold text-stone-900">{question.title}</h2>
      <p className="mt-2 text-sm text-stone-500">지금 가장 가까운 반응을 골라주세요.</p>

      <div className="mt-5 grid gap-3">
        {question.options.map((option) => {
          const active = selected === option.id
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => onSelect(option.id)}
              className={`min-h-14 rounded-2xl border px-4 py-3 text-left text-base leading-relaxed transition ${
                active
                  ? 'border-amber-500 bg-amber-50 text-stone-900'
                  : 'border-stone-200 bg-white text-stone-700 hover:border-amber-300 hover:bg-amber-50/60'
              }`}
            >
              <span className="mr-2 font-semibold uppercase text-amber-700">{option.id}.</span>
              {option.text}
            </button>
          )
        })}
      </div>
    </article>
  )
}
