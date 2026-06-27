type Props = {
  onCopyLink: () => Promise<void>
  onXShare: () => Promise<void>
  onImageSave: () => Promise<void>
}

export function ShareButtons({ onCopyLink, onXShare, onImageSave }: Props) {
  return (
    <section className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
      <h3 className="text-lg font-semibold text-stone-900">결과 공유하기</h3>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <button
          type="button"
          onClick={onCopyLink}
          className="min-h-12 rounded-2xl bg-stone-900 px-4 py-3 font-semibold text-white hover:bg-stone-800"
        >
          링크 복사
        </button>
        <button
          type="button"
          onClick={onXShare}
          className="min-h-12 rounded-2xl bg-sky-600 px-4 py-3 font-semibold text-white hover:bg-sky-500"
        >
          X 공유
        </button>
        <button
          type="button"
          onClick={onImageSave}
          className="min-h-12 rounded-2xl bg-orange-500 px-4 py-3 font-semibold text-white hover:bg-orange-400"
        >
          이미지 저장
        </button>
      </div>
    </section>
  )
}
