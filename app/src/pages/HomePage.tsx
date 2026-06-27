import { Link } from 'react-router-dom'

export function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col px-4 py-8 sm:px-6">
      <section className="rounded-3xl border border-orange-200 bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 p-6 shadow-sm sm:p-10">
        <p className="text-sm font-semibold tracking-wide text-orange-700">심리 성향 테스트</p>
        <h1 className="mt-2 text-3xl font-extrabold leading-tight text-stone-900 sm:text-4xl">
          내 안의 갈등 버튼 테스트
        </h1>
        <p className="mt-4 whitespace-pre-line text-lg text-stone-700">
          친구가 약속을 또 펑크냈다.
          {'\n'}당신 안의 갈등 버튼은 어떻게 눌릴까?
        </p>
        <p className="mt-4 text-stone-600">
          참는 사람, 바로 말하는 사람, 조용히 멀어지는 사람. 갈등 상황에서 내가 자주 보이는 반응 패턴을
          확인해보세요.
        </p>

        <Link
          to="/test"
          className="mt-7 inline-flex min-h-12 items-center justify-center rounded-2xl bg-stone-900 px-6 py-3 text-base font-semibold text-white hover:bg-stone-800"
        >
          내 갈등 버튼 확인하기 🗣️
        </Link>

        <div className="mt-7 grid grid-cols-3 gap-2 text-center text-sm">
          <div className="rounded-xl bg-white/80 p-3 font-medium text-stone-700">약 1~2분 소요</div>
          <div className="rounded-xl bg-white/80 p-3 font-medium text-stone-700">12문항</div>
          <div className="rounded-xl bg-white/80 p-3 font-medium text-stone-700">결과 이미지 공유 가능</div>
        </div>
      </section>

      <p className="mt-6 text-center text-sm text-stone-500">
        가볍게 즐기는 성향 테스트입니다. 의학적·심리학적 진단이 아닙니다.
      </p>
    </main>
  )
}
