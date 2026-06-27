import { Navigate, Route, Routes } from 'react-router-dom'
import { AdminPage } from './pages/AdminPage'
import { HomePage } from './pages/HomePage'
import { ResultPage } from './pages/ResultPage'
import { TestPage } from './pages/TestPage'

function App() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_20%_20%,#fff7ed_0%,#fffbeb_35%,#fefce8_55%,#fafaf9_100%)]">
      <header className="sticky top-0 z-20 border-b border-orange-100/70 bg-white/80 backdrop-blur">
        <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <a href="/" className="text-sm font-bold tracking-wide text-stone-800 sm:text-base">
            CodingLan · 갈등 버튼 테스트
          </a>
          <a
            href="/admin"
            className="rounded-xl border border-stone-300 px-3 py-2 text-xs font-semibold text-stone-600 hover:bg-stone-50"
          >
            ADMIN
          </a>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/test" element={<TestPage />} />
        <Route path="/result/:sessionId" element={<ResultPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}

export default App
