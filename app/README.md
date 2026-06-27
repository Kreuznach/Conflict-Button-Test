# Conflict Button Style Web App

Vite + React + TypeScript + Supabase 기반의 "내 안의 갈등 버튼 테스트" MVP입니다.

## 실행 방법

```bash
npm install
npm run dev
```

## 환경변수

`.env` 파일을 만들고 아래 값을 설정하세요.

```env
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
VITE_PUBLIC_SITE_URL=
ADMIN_PASSWORD=
```

`ADMIN_PASSWORD`는 Vite `define`으로 클라이언트에 주입되므로 간단한 보호용입니다. 민감한 관리자 인증이 필요하면 서버 기반 인증으로 교체하세요.

## 라우트

- `/` : 랜딩 페이지
- `/test` : 12문항 테스트
- `/result/:sessionId` : 결과 페이지 및 공유
- `/admin` : 관리자 통계 페이지

## Supabase

- 스키마: `../supabase/schema.sql`
- 시드: `../supabase/seed.sql`

필수 테이블은 공통 테이블(`test_series`, `test_versions`, `test_sessions`, `test_answers`, `test_events`, `test_share_logs`, `test_leads`)만 사용합니다.
