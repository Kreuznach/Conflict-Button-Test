# 역할

너는 Vite/React/TypeScript/Supabase 기반의 테스트형 웹서비스를 구현하는 시니어 풀스택 개발자다.

아래 기획을 바탕으로 **“내 안의 갈등 버튼 테스트”** MVP를 구현해라.

이 서비스는 단일 테스트가 아니라, 앞으로 여러 심리테스트/성향테스트를 하나의 Supabase 프로젝트에 담을 수 있는 구조로 만들어야 한다.

이미 제공된 Supabase DB 구조는 그대로 활용한다.
특정 테스트 전용 테이블명을 새로 만들지 말고, 반드시 아래 공통 테이블 구조를 사용한다.

/supabase/schema.sql 은 이미 반영되어 있으므로 참고하라.

VITE_SUPABASE_URL=https://mhxziejkfildkemictpr.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1oeHppZWprZmlsZGtlbWljdHByIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE1NjUyNzAsImV4cCI6MjA5NzE0MTI3MH0.IHoukJwWK67ROJeXa-LNJYOs1ARMtKgc4N5io6quNmg


* `test_series`
* `test_versions`
* `test_sessions`
* `test_answers`
* `test_events`
* `test_share_logs`
* `test_leads`

---

# 서비스 개요

## 서비스명

```text
내 안의 갈등 버튼 테스트
```

## 테스트 키

```text
conflict_button_style
```

## 핵심 카피

```text
친구가 약속을 또 펑크냈다.
당신 안의 갈등 버튼은 어떻게 눌릴까?
```

## 설명

```text
갈등 상황에서 나는 참는 편일까, 바로 말하는 편일까, 아니면 조용히 멀어지는 편일까?

이 테스트는 친구, 연애, 가족, 직장, 단톡방 같은 일상 속 갈등 상황에서
내가 자주 보이는 반응 패턴을 가볍게 확인하는 테스트입니다.
```

## 주의 문구

결과 페이지와 하단 안내에 반드시 포함한다.

```text
이 테스트는 의학적·심리학적 진단이 아닙니다.
답변 경향을 바탕으로 갈등 상황에서의 반응 패턴을 가볍게 돌아보기 위한 콘텐츠입니다.
```

성향 분포 근처에는 아래 문구를 포함한다.

```text
이 비율은 답변 경향을 보기 쉽게 바꾼 참고용 수치입니다.
```

---

# 기술 스택

우선순위:

1. Vite + React + TypeScript + Supabase + Cloudflare Pages
2. 또는 Next.js App Router + TypeScript + Supabase + Vercel

프로젝트가 이미 특정 스택으로 시작되어 있다면 기존 스택을 유지해라.

## 스타일 방향

* 모바일 우선
* Tailwind CSS 사용
* 카드형 UI
* 너무 무겁지 않은 심리테스트 톤
* 20대~40대가 공유해도 부담 없는 문체
* 이모지는 적당히 사용
* 결과명은 재밌게, 설명은 너무 공격적이지 않게
* “너는 문제 있다”가 아니라 “이런 반응 패턴이 있다”는 톤 유지

---

# 페이지 구성

## 1. 랜딩 페이지 `/`

포함할 내용:

```text
내 안의 갈등 버튼 테스트

친구가 약속을 또 펑크냈다.
당신 안의 갈등 버튼은 어떻게 눌릴까?

참는 사람, 바로 말하는 사람, 조용히 멀어지는 사람.
갈등 상황에서 내가 자주 보이는 반응 패턴을 확인해보세요.
```

버튼:

```text
내 갈등 버튼 확인하기 🗣️
```

부가 안내:

```text
약 1~2분 소요
12문항
결과 이미지 공유 가능
```

하단 안내:

```text
가볍게 즐기는 성향 테스트입니다.
의학적·심리학적 진단이 아닙니다.
```

---

## 2. 테스트 페이지 `/test`

요구사항:

* 12문항
* 한 화면에 한 문항씩 표시
* 진행률 표시
* 이전/다음 이동 가능
* 선택지는 4개
* 선택 즉시 다음으로 넘어가지 말고, 선택 후 “다음” 버튼으로 이동
* 모바일에서 엄지로 누르기 쉬운 버튼 크기
* 완료 후 결과 계산
* Supabase에 세션, 답변, 결과 저장
* Supabase 저장 실패 시에도 로컬 결과 페이지 표시
* 문항별 선택 시 `question_answered` 이벤트 기록

---

## 3. 결과 페이지 `/result/:sessionId`

포함할 내용:

* 대표 유형
* 보조 유형
* 한 줄 요약
* 개인 성향 분포 %
* 성향 분포 가로 막대 차트
* 갈등 상황에서 자주 하는 반응
* 장점
* 조심할 점
* 나에게 맞는 대화 문장
* 잘 맞는 유형
* 부딪히기 쉬운 유형
* 추천 미니 프로그램 카테고리
* 결과 이미지 저장
* 링크 복사
* X/Twitter 공유
* 다시 테스트하기
* 다른 테스트 또는 CodingLan 서비스 링크

주의:

* 결과 %는 개인 답변 기준의 참고용 수치다.
* 전체 사용자 대비 %는 MVP에서는 표시하지 않는다.
* 다만 관리자 페이지에서는 결과 유형별 분포를 확인할 수 있게 한다.

---

## 4. 관리자 페이지 `/admin`

간단한 비밀번호 보호를 구현해라.

환경변수:

```text
ADMIN_PASSWORD
```

표시 지표:

* 테스트별 시작 수
* 테스트별 완료 수
* 완료율
* 결과 유형별 분포
* 공유 클릭 수
* 공유 채널별 비율
* CTA 클릭 수
* 평균 완료 시간
* 최근 결과 20개
* 최근 이벤트 30개

반드시 `test_key`로 필터링 가능하게 만들어라.

초기 테스트 키:

```text
conflict_button_style
```

---

# 결과 유형

아래 6개 유형을 사용한다.

```ts
type ResultKey =
  | "silent_avoider"
  | "people_pleaser"
  | "pressure_exploder"
  | "direct_talker"
  | "calm_mediator"
  | "boundary_keeper";
```

각 결과 데이터는 아래 구조를 따른다.

```ts
type ResultType = {
  id: ResultKey;
  title: string;
  emoji: string;
  subtitle: string;
  description: string;
  commonReactions: string[];
  strengths: string[];
  pitfalls: string[];
  recommendedPhrases: string[];
  compatibleTypes: ResultKey[];
  difficultTypes: ResultKey[];
  recommendedProgramCategories: string[];
  shareText: string;
};
```

---

# 결과 유형 데이터

## 1. silent_avoider

```text
title: 조용히 사라지는 회피형
emoji: 🌫️
subtitle: 괜찮다고 말하지만 마음속 거리는 이미 벌어지는 타입
```

description:

```text
갈등이 생기면 바로 부딪히기보다 일단 말을 줄이고 거리를 둡니다.
겉으로는 괜찮아 보일 수 있지만, 마음속에서는 이미 관계의 온도를 낮추고 있을 가능성이 큽니다.
```

commonReactions:

```text
- “괜찮아”라고 말하지만 먼저 연락하지 않는다
- 바로 따지기보다 혼자 정리한다
- 상대가 눈치채주길 기다린다
- 반복되면 말없이 마음을 닫는다
```

strengths:

```text
- 감정적으로 큰 충돌을 만들지 않는다
- 바로 상처 주는 말을 잘 하지 않는다
- 혼자 감정을 정리하는 능력이 있다
```

pitfalls:

```text
- 상대는 당신이 정말 괜찮은 줄 알 수 있다
- 쌓인 감정이 갑자기 관계 단절로 이어질 수 있다
- 필요한 말을 너무 늦게 할 수 있다
```

recommendedPhrases:

```text
- “지금 바로 싸우고 싶은 건 아닌데, 이 부분은 조금 속상했어.”
- “괜찮다고 말했지만 사실은 마음에 걸렸어.”
- “다음에는 미리 말해주면 좋겠어.”
```

recommendedProgramCategories:

```text
- 감정 정리 메모장
- 말하기 전 문장 정리 도우미
- 관계 거리두기 체크리스트
- 오늘의 대화 문장 추천기
- 속마음 기록 카드 생성기
```

shareText:

```text
나는 조용히 사라지는 회피형 🌫️
괜찮다고 했지만, 마음속 거리두기는 이미 시작된 타입.
```

---

## 2. people_pleaser

```text
title: 분위기 살피는 눈치형
emoji: 👀
subtitle: 내 감정보다 관계의 분위기를 먼저 확인하는 타입
```

description:

```text
갈등 상황에서 상대 기분과 분위기를 먼저 살핍니다.
내가 예민한 건 아닌지, 지금 말하면 분위기가 깨지지 않을지 고민하는 시간이 긴 편입니다.
```

commonReactions:

```text
- “내가 너무 예민한가?”를 먼저 생각한다
- 상대 표정과 말투를 계속 확인한다
- 불편해도 웃으면서 넘긴다
- 나중에 혼자 곱씹는다
```

strengths:

```text
- 상대 입장을 잘 헤아린다
- 관계를 부드럽게 유지하는 능력이 있다
- 말투와 분위기에 민감해 세심하다
```

pitfalls:

```text
- 내 감정을 뒤로 미루는 일이 많다
- 거절이나 불편함 표현이 늦어진다
- 상대에게 맞추다가 피로해질 수 있다
```

recommendedPhrases:

```text
- “내가 예민하게 느낀 걸 수도 있는데, 이 부분은 조금 불편했어.”
- “분위기를 깨고 싶은 건 아니지만 내 입장도 말하고 싶어.”
- “다음에는 이 부분만 조금 신경 써주면 좋겠어.”
```

recommendedProgramCategories:

```text
- 부탁 거절 문장 추천기
- 상황별 대화 톤 추천기
- 인간관계 피로도 체크
- 내 감정 우선순위 정리표
- 오늘의 자기표현 연습 카드
```

shareText:

```text
나는 분위기 살피는 눈치형 👀
내 마음보다 먼저 상대 표정부터 읽는 타입.
```

---

## 3. pressure_exploder

```text
title: 한 번 참다 터지는 폭발형
emoji: 💥
subtitle: 참는 시간은 길지만, 한계가 오면 강하게 터지는 타입
```

description:

```text
처음부터 바로 화내는 편은 아닙니다.
하지만 같은 일이 반복되거나 무시당한다고 느끼면 그동안 쌓인 감정이 한 번에 올라올 수 있습니다.
```

commonReactions:

```text
- 처음엔 참는다
- 같은 일이 반복되면 말투가 세진다
- “내가 몇 번을 말했는데”라는 생각이 든다
- 한 번 터지면 과거 일까지 같이 나온다
```

strengths:

```text
- 중요한 문제를 그냥 넘기지 않는다
- 감정 에너지가 강하다
- 부당한 상황에 반응할 줄 안다
```

pitfalls:

```text
- 표현 강도가 실제 의도보다 세게 전달될 수 있다
- 상대가 내용보다 말투에 집중할 수 있다
- 쌓이기 전에 말하는 연습이 필요하다
```

recommendedPhrases:

```text
- “지금 감정이 올라와서 조금 정리하고 말할게.”
- “이 문제는 이번 한 번이 아니라 반복돼서 더 크게 느껴졌어.”
- “화내고 싶은 게 아니라, 이건 꼭 바뀌었으면 해.”
```

recommendedProgramCategories:

```text
- 감정 온도 체크 앱
- 화나기 전 3문장 정리기
- 갈등 대화 타이머
- 반복 문제 기록장
- 말투 부드럽게 바꿔주는 문장 변환기
```

shareText:

```text
나는 한 번 참다 터지는 폭발형 💥
괜찮다고 넘겼지만, 누적 게이지는 조용히 차오르는 타입.
```

---

## 4. direct_talker

```text
title: 바로 말하는 직진형
emoji: 🎯
subtitle: 불편한 건 빨리 꺼내서 정리해야 마음이 편한 타입
```

description:

```text
갈등을 오래 끌기보다 바로 이야기해서 정리하려는 편입니다.
문제를 숨기기보다 드러내는 쪽을 선호하고, 애매한 분위기를 오래 견디기 어렵습니다.
```

commonReactions:

```text
- 불편하면 비교적 빨리 말한다
- 돌려 말하기보다 핵심을 말한다
- 문제를 오래 묵히는 걸 싫어한다
- “지금 말하고 끝내자”는 생각이 든다
```

strengths:

```text
- 문제 해결 속도가 빠르다
- 오해를 오래 방치하지 않는다
- 기준과 입장이 명확하다
```

pitfalls:

```text
- 상대에게는 갑작스럽거나 차갑게 느껴질 수 있다
- 감정보다 해결을 앞세울 수 있다
- 부드러운 완충 문장이 필요할 수 있다
```

recommendedPhrases:

```text
- “이야기를 꺼내는 이유는 싸우자는 게 아니라 정리하고 싶어서야.”
- “내가 느낀 부분을 먼저 말해볼게.”
- “서로 오해 없게 지금 짧게 얘기해보자.”
```

recommendedProgramCategories:

```text
- 대화 주제 정리 카드
- 갈등 해결 체크리스트
- 회의/대화 핵심 정리기
- 짧은 사과문 생성기
- 관계 정리 질문 카드
```

shareText:

```text
나는 바로 말하는 직진형 🎯
불편한 건 묵히기보다 꺼내서 정리해야 마음이 편한 타입.
```

---

## 5. calm_mediator

```text
title: 차분히 맞추는 조율형
emoji: 🕊️
subtitle: 내 입장과 상대 입장을 함께 놓고 해결점을 찾는 타입
```

description:

```text
갈등 상황에서도 한쪽만 몰아가기보다 서로의 입장을 같이 보려 합니다.
감정은 느끼지만, 대화를 통해 조정 가능한 지점을 찾는 편입니다.
```

commonReactions:

```text
- 먼저 상황을 정리하려 한다
- 상대 이유를 들어본다
- 내 감정도 설명하려 한다
- 다음에는 어떻게 할지 기준을 세우려 한다
```

strengths:

```text
- 대화로 문제를 풀 가능성이 높다
- 감정과 해결 사이의 균형을 잡는다
- 관계를 유지하면서도 필요한 말을 할 수 있다
```

pitfalls:

```text
- 너무 이해하려다 내 감정이 뒤로 밀릴 수 있다
- 갈등 해결 담당처럼 느껴질 수 있다
- 상대가 책임을 덜 느낄 수 있다
```

recommendedPhrases:

```text
- “네 상황도 이해하지만, 내 입장에서는 이렇게 느껴졌어.”
- “다음에 같은 일이 생기지 않게 기준을 정해보자.”
- “우리 둘 다 덜 상하는 방식으로 얘기해보고 싶어.”
```

recommendedProgramCategories:

```text
- 관계 대화 가이드
- 상황별 중재 문장 추천기
- 약속 조율 체크리스트
- 서로의 입장 정리표
- 갈등 후 회복 루틴 카드
```

shareText:

```text
나는 차분히 맞추는 조율형 🕊️
싸우기보다 서로 덜 다치는 방법을 찾는 타입.
```

---

## 6. boundary_keeper

```text
title: 기준을 세우는 단호형
emoji: 🧱
subtitle: 반복되는 문제에는 관계보다 기준을 먼저 세우는 타입
```

description:

```text
한두 번은 이해할 수 있지만, 같은 문제가 반복되면 선을 긋는 편입니다.
감정보다 기준과 반복 여부를 중요하게 보고, 관계를 유지하더라도 조건이 필요하다고 생각합니다.
```

commonReactions:

```text
- 반복되는 행동을 중요하게 본다
- “이번이 몇 번째지?”를 생각한다
- 사과보다 변화 여부를 본다
- 필요하면 관계의 거리를 조정한다
```

strengths:

```text
- 자기 보호 기준이 분명하다
- 반복되는 문제에 휘둘리지 않는다
- 관계에서 필요한 선을 세울 수 있다
```

pitfalls:

```text
- 상대에게는 차갑거나 단호하게 느껴질 수 있다
- 회복 가능성이 있는 관계도 빨리 정리할 수 있다
- 기준을 말하기 전에 결론부터 낼 수 있다
```

recommendedPhrases:

```text
- “나는 이 부분이 반복되면 관계를 유지하기 어렵게 느껴져.”
- “이번만의 문제가 아니라 반복되는 점이 중요해.”
- “앞으로 이 기준은 지켜졌으면 해.”
```

recommendedProgramCategories:

```text
- 관계 기준 체크리스트
- 반복 갈등 기록장
- 약속 신뢰도 체크 앱
- 선 긋기 문장 추천기
- 관계 유지/거리두기 판단 카드
```

shareText:

```text
나는 기준을 세우는 단호형 🧱
한 번은 이해하지만, 반복되면 선을 긋는 타입.
```

---

# 문항 수

12문항을 구현해라.

문항은 친구, 연애, 가족, 직장, 단톡방, 약속, 돈, 말투, 사과, 반복 갈등 상황을 섞어서 구성한다.

너무 무겁거나 임상적인 표현은 피하고, 일상적인 시나리오형 문항으로 작성한다.

---

# 문항 데이터 구조

```ts
type OptionId = "a" | "b" | "c" | "d";

type QuestionOption = {
  id: OptionId;
  text: string;
  scores: Partial<Record<ResultKey, number>>;
  helpText?: string;
};

type Question = {
  id: string;
  title: string;
  options: QuestionOption[];
};
```

---

# 문항 데이터

아래 12문항을 사용하되, 필요하면 문구만 자연스럽게 다듬어라.
점수 구조는 유지한다.

```ts
export const questions: Question[] = [
  {
    id: "q01",
    title: "친구가 약속을 또 당일에 취소했다. 당신은?",
    options: [
      {
        id: "a",
        text: "괜찮다고 답하지만, 다음 약속은 먼저 잡지 않는다.",
        scores: { silent_avoider: 3, boundary_keeper: 1 }
      },
      {
        id: "b",
        text: "속상하지만 친구 사정이 있겠지 하고 넘긴다.",
        scores: { people_pleaser: 3, calm_mediator: 1 }
      },
      {
        id: "c",
        text: "이번엔 조금 속상하다고 바로 말한다.",
        scores: { direct_talker: 3, calm_mediator: 1 }
      },
      {
        id: "d",
        text: "그동안 쌓였던 것까지 같이 터져 나온다.",
        scores: { pressure_exploder: 3, boundary_keeper: 1 }
      }
    ]
  },
  {
    id: "q02",
    title: "단톡방에서 내 의견만 계속 묻히는 느낌이 든다.",
    options: [
      {
        id: "a",
        text: "그냥 더 이상 의견을 내지 않는다.",
        scores: { silent_avoider: 3 }
      },
      {
        id: "b",
        text: "분위기 깨기 싫어서 리액션만 한다.",
        scores: { people_pleaser: 3 }
      },
      {
        id: "c",
        text: "내 의견도 한 번만 봐달라고 말한다.",
        scores: { direct_talker: 3, calm_mediator: 1 }
      },
      {
        id: "d",
        text: "이런 흐름이 반복되면 조용히 거리를 둔다.",
        scores: { boundary_keeper: 3, silent_avoider: 1 }
      }
    ]
  },
  {
    id: "q03",
    title: "상대가 사과했지만 진심 같지 않다.",
    options: [
      {
        id: "a",
        text: "알겠다고 하지만 마음은 쉽게 풀리지 않는다.",
        scores: { silent_avoider: 2, people_pleaser: 1 }
      },
      {
        id: "b",
        text: "더 따지면 분위기가 안 좋아질까 봐 넘긴다.",
        scores: { people_pleaser: 3 }
      },
      {
        id: "c",
        text: "어떤 부분이 아직 불편한지 차분히 말한다.",
        scores: { calm_mediator: 3, direct_talker: 1 }
      },
      {
        id: "d",
        text: "사과보다 다음 행동이 중요하다고 생각한다.",
        scores: { boundary_keeper: 3 }
      }
    ]
  },
  {
    id: "q04",
    title: "가족이나 가까운 사람이 내 말을 대수롭지 않게 넘긴다.",
    options: [
      {
        id: "a",
        text: "말해봤자 소용없다고 느껴져 입을 닫는다.",
        scores: { silent_avoider: 3 }
      },
      {
        id: "b",
        text: "괜히 예민한 사람처럼 보일까 봐 참는다.",
        scores: { people_pleaser: 3 }
      },
      {
        id: "c",
        text: "방금 말은 조금 무시당한 느낌이었다고 말한다.",
        scores: { direct_talker: 3 }
      },
      {
        id: "d",
        text: "계속 그런 식이면 나도 더는 맞춰주기 어렵다고 말한다.",
        scores: { boundary_keeper: 3, pressure_exploder: 1 }
      }
    ]
  },
  {
    id: "q05",
    title: "직장이나 모임에서 누군가 내 공을 자기 것처럼 말한다.",
    options: [
      {
        id: "a",
        text: "속은 상하지만 그 자리에서는 조용히 있는다.",
        scores: { silent_avoider: 2, people_pleaser: 1 }
      },
      {
        id: "b",
        text: "나중에 따로 이야기하는 게 낫겠다고 생각한다.",
        scores: { calm_mediator: 3 }
      },
      {
        id: "c",
        text: "그 자리에서 내가 한 부분을 바로 정정한다.",
        scores: { direct_talker: 3 }
      },
      {
        id: "d",
        text: "참다가 말투가 강하게 나갈 것 같다.",
        scores: { pressure_exploder: 3 }
      }
    ]
  },
  {
    id: "q06",
    title: "상대가 장난이라며 선 넘는 말을 했다.",
    options: [
      {
        id: "a",
        text: "웃고 넘기지만 마음속으로는 오래 남는다.",
        scores: { people_pleaser: 2, silent_avoider: 1 }
      },
      {
        id: "b",
        text: "다음부터 그 사람 앞에서는 말을 줄인다.",
        scores: { silent_avoider: 3 }
      },
      {
        id: "c",
        text: "그 말은 장난이어도 불편하다고 말한다.",
        scores: { direct_talker: 3, boundary_keeper: 1 }
      },
      {
        id: "d",
        text: "비슷한 일이 반복되면 확실히 선을 긋는다.",
        scores: { boundary_keeper: 3 }
      }
    ]
  },
  {
    id: "q07",
    title: "돈 문제로 친구와 애매하게 불편한 상황이 생겼다.",
    options: [
      {
        id: "a",
        text: "큰돈이 아니면 그냥 내가 감수한다.",
        scores: { people_pleaser: 3 }
      },
      {
        id: "b",
        text: "말하기 껄끄러워서 한동안 혼자 신경 쓴다.",
        scores: { silent_avoider: 3 }
      },
      {
        id: "c",
        text: "금액과 상황을 정확히 말하고 정리한다.",
        scores: { direct_talker: 3, boundary_keeper: 1 }
      },
      {
        id: "d",
        text: "앞으로 돈이 얽히는 일은 피해야겠다고 정한다.",
        scores: { boundary_keeper: 3 }
      }
    ]
  },
  {
    id: "q08",
    title: "상대가 내 메시지를 계속 늦게 읽고 답도 짧다.",
    options: [
      {
        id: "a",
        text: "나도 연락 빈도를 줄인다.",
        scores: { silent_avoider: 3 }
      },
      {
        id: "b",
        text: "바쁜가 보다 하면서도 계속 신경 쓰인다.",
        scores: { people_pleaser: 3 }
      },
      {
        id: "c",
        text: "요즘 연락이 줄어서 무슨 일 있는지 물어본다.",
        scores: { calm_mediator: 3 }
      },
      {
        id: "d",
        text: "이런 식이면 나도 더 기대하지 않겠다고 생각한다.",
        scores: { boundary_keeper: 2, pressure_exploder: 1 }
      }
    ]
  },
  {
    id: "q09",
    title: "갈등 상황에서 가장 가까운 내 반응은?",
    options: [
      {
        id: "a",
        text: "말하면 더 커질 것 같아서 일단 피한다.",
        scores: { silent_avoider: 3 }
      },
      {
        id: "b",
        text: "상대가 불편해할까 봐 표현을 많이 고른다.",
        scores: { people_pleaser: 3 }
      },
      {
        id: "c",
        text: "문제가 생기면 가능한 한 빨리 말한다.",
        scores: { direct_talker: 3 }
      },
      {
        id: "d",
        text: "참다가 한계가 오면 한 번에 말한다.",
        scores: { pressure_exploder: 3 }
      }
    ]
  },
  {
    id: "q10",
    title: "갈등 후 관계를 회복할 때 당신은?",
    options: [
      {
        id: "a",
        text: "시간이 지나면 자연스럽게 괜찮아지길 기다린다.",
        scores: { silent_avoider: 3 }
      },
      {
        id: "b",
        text: "상대가 어색해하지 않도록 먼저 평소처럼 군다.",
        scores: { people_pleaser: 3 }
      },
      {
        id: "c",
        text: "서로 무엇이 불편했는지 정리하고 싶다.",
        scores: { calm_mediator: 3 }
      },
      {
        id: "d",
        text: "같은 문제가 반복되지 않을 기준이 필요하다.",
        scores: { boundary_keeper: 3 }
      }
    ]
  },
  {
    id: "q11",
    title: "상대가 내 기분을 모르는 것 같을 때 당신은?",
    options: [
      {
        id: "a",
        text: "알아주길 바라지만 직접 말하긴 어렵다.",
        scores: { silent_avoider: 2, people_pleaser: 1 }
      },
      {
        id: "b",
        text: "괜찮은 척하다가 나중에 혼자 지친다.",
        scores: { people_pleaser: 3 }
      },
      {
        id: "c",
        text: "내가 왜 불편했는지 구체적으로 설명한다.",
        scores: { direct_talker: 2, calm_mediator: 1 }
      },
      {
        id: "d",
        text: "계속 모른다면 더 이상 기대하지 않는다.",
        scores: { boundary_keeper: 2, silent_avoider: 1 }
      }
    ]
  },
  {
    id: "q12",
    title: "갈등 상황에서 당신이 가장 듣고 싶은 말은?",
    options: [
      {
        id: "a",
        text: "말하지 않아도 네가 불편했던 걸 알아챘어.",
        scores: { silent_avoider: 3 }
      },
      {
        id: "b",
        text: "네가 예민한 게 아니라 그럴 수 있는 감정이야.",
        scores: { people_pleaser: 3 }
      },
      {
        id: "c",
        text: "우리 지금 얘기해서 깔끔하게 정리하자.",
        scores: { direct_talker: 3 }
      },
      {
        id: "d",
        text: "다음부터는 같은 일이 반복되지 않게 할게.",
        scores: { boundary_keeper: 2, calm_mediator: 1 }
      }
    ]
  }
];
```

---

# 점수 계산

점수 계산 함수는 아래를 반환해야 한다.

```ts
type ScoringResult = {
  primaryResult: ResultKey;
  secondaryResult: ResultKey;
  scores: Record<ResultKey, number>;
  percentages: Record<ResultKey, number>;
  topResults: {
    type: ResultKey;
    score: number;
    percentage: number;
  }[];
};
```

계산 방식:

1. 각 답변의 점수 합산
2. 총점 대비 각 유형 점수를 %로 변환
3. 가장 높은 점수를 대표 유형으로 선택
4. 두 번째 점수를 보조 유형으로 선택
5. 동점이면 아래 타이브레이크 우선순위 사용

타이브레이크 우선순위:

```ts
const resultPriority: ResultKey[] = [
  "calm_mediator",
  "direct_talker",
  "boundary_keeper",
  "silent_avoider",
  "people_pleaser",
  "pressure_exploder"
];
```

주의:

* percentages 합계는 반올림 때문에 100이 정확히 아닐 수 있다.
* UI에서는 “참고용 비율”이라고 표시한다.
* 특정 유형이 너무 과도하게 많이 나오지 않도록 관리자 페이지의 결과 분포를 보고 추후 문항 가중치를 조정할 수 있게 데이터를 분리해둔다.

---

# Supabase 테이블

기존 문서의 공통 Supabase 구조를 그대로 사용한다.

특정 테스트 전용 테이블명을 만들지 마라.

나쁜 예:

```sql
conflict_results
conflict_answers
conflict_shares
```

좋은 예:

```sql
test_series
test_versions
test_sessions
test_answers
test_events
test_share_logs
test_leads
```

SQL 파일을 `supabase/schema.sql`에 작성하되, 기존 프로젝트에 이미 동일한 테이블이 있다면 중복 생성 없이 `create table if not exists`를 사용한다.

---

# Supabase SQL

아래 구조를 기준으로 구현해라.

```sql
create extension if not exists "pgcrypto";

create table if not exists public.test_series (
  id uuid primary key default gen_random_uuid(),
  test_key text not null unique,
  title text not null,
  description text,
  status text default 'active',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.test_versions (
  id uuid primary key default gen_random_uuid(),
  test_series_id uuid not null references public.test_series(id) on delete cascade,
  version text not null,
  question_count int not null,
  result_type_count int not null,
  scoring_config jsonb,
  is_active boolean default true,
  created_at timestamptz default now(),
  unique(test_series_id, version)
);

create table if not exists public.test_sessions (
  id uuid primary key default gen_random_uuid(),

  test_series_id uuid not null references public.test_series(id) on delete cascade,
  test_version_id uuid references public.test_versions(id) on delete set null,

  anonymous_id text,
  locale text default 'ko',

  started_at timestamptz default now(),
  completed_at timestamptz,

  primary_result text,
  secondary_result text,

  result_scores jsonb,
  result_percentages jsonb,
  top_results jsonb,

  answers_count int default 0,
  duration_seconds int,

  referrer text,
  utm_source text,
  utm_medium text,
  utm_campaign text,

  shared_clicked boolean default false,
  share_image_clicked boolean default false,
  share_link_clicked boolean default false,
  cta_clicked boolean default false,

  recommended_category_clicked text,
  outbound_clicked_url text,

  created_at timestamptz default now()
);

create table if not exists public.test_answers (
  id uuid primary key default gen_random_uuid(),

  session_id uuid not null references public.test_sessions(id) on delete cascade,

  question_id text not null,
  option_id text not null,
  score_delta jsonb,

  created_at timestamptz default now()
);

create table if not exists public.test_events (
  id uuid primary key default gen_random_uuid(),

  session_id uuid references public.test_sessions(id) on delete set null,
  test_key text,

  event_name text not null,
  event_payload jsonb,

  created_at timestamptz default now()
);

create table if not exists public.test_share_logs (
  id uuid primary key default gen_random_uuid(),

  session_id uuid references public.test_sessions(id) on delete cascade,
  test_key text not null,

  share_type text not null,

  created_at timestamptz default now()
);

create table if not exists public.test_leads (
  id uuid primary key default gen_random_uuid(),

  session_id uuid references public.test_sessions(id) on delete set null,
  test_key text not null,

  email text,
  primary_result text,
  consent_marketing boolean default false,

  created_at timestamptz default now()
);
```

---

# 집계 View

기존 문서와 동일한 집계 View를 사용한다.

```sql
create or replace view public.test_daily_summary as
select
  ts.test_key,
  date_trunc('day', s.created_at) as day,
  count(*) as started_count,
  count(*) filter (where s.completed_at is not null) as completed_count,
  count(*) filter (where s.shared_clicked = true) as shared_count,
  count(*) filter (where s.cta_clicked = true) as cta_count,
  round(
    count(*) filter (where s.completed_at is not null) * 100.0 / nullif(count(*), 0),
    1
  ) as completion_rate_pct
from public.test_sessions s
join public.test_series ts on ts.id = s.test_series_id
group by ts.test_key, date_trunc('day', s.created_at)
order by day desc;
```

```sql
create or replace view public.test_result_distribution as
select
  ts.test_key,
  s.primary_result,
  count(*) as result_count,
  round(
    count(*) * 100.0 / sum(count(*)) over (partition by ts.test_key),
    1
  ) as result_pct
from public.test_sessions s
join public.test_series ts on ts.id = s.test_series_id
where s.completed_at is not null
group by ts.test_key, s.primary_result
order by ts.test_key, result_count desc;
```

```sql
create or replace view public.test_share_channel_summary as
select
  test_key,
  share_type,
  count(*) as share_count
from public.test_share_logs
group by test_key, share_type
order by test_key, share_count desc;
```

---

# 초기 test_series seed

앱 시작 또는 SQL seed로 아래 데이터를 넣어라.

```sql
insert into public.test_series (test_key, title, description)
values (
  'conflict_button_style',
  '내 안의 갈등 버튼 테스트',
  '갈등 상황에서 내가 자주 보이는 반응 패턴을 확인하는 시나리오형 테스트'
)
on conflict (test_key) do nothing;
```

---

# 초기 test_versions seed

```sql
insert into public.test_versions (
  test_series_id,
  version,
  question_count,
  result_type_count,
  scoring_config,
  is_active
)
select
  id,
  '1.0.0',
  12,
  6,
  '{
    "result_keys": [
      "silent_avoider",
      "people_pleaser",
      "pressure_exploder",
      "direct_talker",
      "calm_mediator",
      "boundary_keeper"
    ],
    "scoring": "sum_scores_to_percentages",
    "tie_breaker": [
      "calm_mediator",
      "direct_talker",
      "boundary_keeper",
      "silent_avoider",
      "people_pleaser",
      "pressure_exploder"
    ]
  }'::jsonb,
  true
from public.test_series
where test_key = 'conflict_button_style'
on conflict (test_series_id, version) do nothing;
```

---

# 결과 저장 데이터 예시

```json
{
  "test_key": "conflict_button_style",
  "primary_result": "silent_avoider",
  "secondary_result": "people_pleaser",
  "result_scores": {
    "silent_avoider": 12,
    "people_pleaser": 8,
    "pressure_exploder": 3,
    "direct_talker": 5,
    "calm_mediator": 6,
    "boundary_keeper": 7
  },
  "result_percentages": {
    "silent_avoider": 29.3,
    "people_pleaser": 19.5,
    "pressure_exploder": 7.3,
    "direct_talker": 12.2,
    "calm_mediator": 14.6,
    "boundary_keeper": 17.1
  },
  "top_results": [
    {
      "type": "silent_avoider",
      "score": 12,
      "percentage": 29.3
    },
    {
      "type": "people_pleaser",
      "score": 8,
      "percentage": 19.5
    }
  ]
}
```

---

# 이벤트 로깅

아래 형태의 이벤트 로깅 함수를 구현해라.

```ts
trackEvent(sessionId, testKey, eventName, payload)
```

이벤트명:

```text
test_started
question_answered
test_completed
result_viewed
share_image_clicked
share_link_clicked
x_share_clicked
copy_link_clicked
cta_clicked
recommended_category_clicked
restart_clicked
```

각 이벤트는 `test_events`에 저장한다.

공유 관련 이벤트는 `test_share_logs`에도 저장한다.

share_type 값:

```text
image_download
link_copy
x_share
native_share
```

---

# 공유 기능

우선순위:

1. 링크 복사
2. X/Twitter 공유
3. 이미지 저장

이미지 저장은 결과 카드 전용 DOM을 만들고 `html2canvas` 또는 `dom-to-image-more`로 구현해라.

공유 이미지 포함 요소:

```text
내 안의 갈등 버튼 테스트

🌫️ 조용히 사라지는 회피형

괜찮다고 했지만,
마음속 거리두기는 이미 시작된 타입.

대표 성향 29%
보조 성향 20%

서비스 URL
```

공유 이미지에는 너무 많은 설명을 넣지 않는다.
결과 페이지의 긴 설명과 공유 이미지는 분리한다.

---

# 결과 페이지 UI 예시

```text
┌───────────────────────────────┐
│ 🌫️ 조용히 사라지는 회피형       │
│ 괜찮다고 말하지만 마음속 거리는  │
│ 이미 벌어지는 타입              │
├───────────────────────────────┤
│ 대표 유형: 회피형               │
│ 보조 유형: 눈치형               │
├───────────────────────────────┤
│ 📊 나의 갈등 버튼 분포           │
│ 🌫️ 회피형        █████████ 29%  │
│ 👀 눈치형        ██████ 20%      │
│ 🧱 단호형        █████ 17%       │
│ 🕊️ 조율형        ████ 15%        │
│ 🎯 직진형        ███ 12%         │
│ 💥 폭발형        ██ 7%           │
├───────────────────────────────┤
│ 자주 하는 반응                   │
│ 장점 / 조심할 점                 │
│ 나에게 맞는 대화 문장             │
│ 잘 맞는 유형 / 부딪히기 쉬운 유형 │
├───────────────────────────────┤
│ [이미지 저장] [링크 복사] [X 공유]│
└───────────────────────────────┘
```

---

# 추천 미니 프로그램 카테고리

각 결과 페이지 하단에 “이런 기능도 잘 맞아요” 섹션을 만든다.

예:

```text
당신에게 잘 맞는 미니 프로그램 아이디어
```

결과별 추천 프로그램 카테고리는 위 결과 데이터의 `recommendedProgramCategories`를 사용한다.

추천 카테고리를 클릭하면 `recommended_category_clicked` 이벤트를 기록한다.

---

# 다른 테스트 연결

결과 하단에 다음 테스트를 추천할 수 있는 영역을 만든다.

초기에는 링크만 넣고, 실제 테스트가 없으면 disabled 또는 coming soon 상태로 표시한다.

추천 테스트:

```text
- 나의 사과 방식 테스트
- 나의 부탁 거절 유형 테스트
- 나의 인간관계 배터리 테스트
- 나의 손절 신호 테스트
- 나의 대화 온도 테스트
```

---

# 접근성 및 UX

* 모든 버튼은 모바일에서 누르기 쉬운 크기로 만든다.
* 진행률은 `3 / 12`처럼 명확하게 표시한다.
* 뒤로가기 시 답변이 유지되게 한다.
* 결과 계산 중에는 짧은 분석 연출을 넣는다.
* Supabase 저장 실패 시 사용자를 막지 않는다.
* 로컬 스토리지에 임시 답변을 저장해 새로고침에도 복구 가능하게 한다.
* 결과 페이지 URL은 공유 가능해야 한다.

---

# 환경변수

```text
VITE_SUPABASE_URL
VITE_SUPABASE_ANON_KEY
ADMIN_PASSWORD
VITE_PUBLIC_SITE_URL
```

Next.js를 쓰는 경우에는 프로젝트 컨벤션에 맞게 `NEXT_PUBLIC_` prefix를 사용한다.

---

# 파일 구조 예시

Vite 기준:

```text
src/
  app/
  components/
    ResultCard.tsx
    ResultBarChart.tsx
    ShareButtons.tsx
    QuestionCard.tsx
  data/
    conflictQuestions.ts
    conflictResults.ts
  lib/
    supabaseClient.ts
    scoring.ts
    tracking.ts
    share.ts
  pages/
    HomePage.tsx
    TestPage.tsx
    ResultPage.tsx
    AdminPage.tsx
supabase/
  schema.sql
  seed.sql
```

Next.js 기준이라면 app router 구조에 맞게 변환해도 된다.

---

# 완료 기준

* 랜딩 페이지가 작동한다.
* 12문항 테스트가 작동한다.
* 대표 유형과 보조 유형이 계산된다.
* 개인 성향 분포 %가 표시된다.
* 결과 데이터가 Supabase에 저장된다.
* 여러 테스트 시리즈를 수용할 수 있는 공통 테이블 구조를 사용한다.
* 특정 테스트 전용 테이블을 만들지 않는다.
* 결과 페이지 링크 공유가 가능하다.
* 결과 이미지 저장이 가능하다.
* 결과별 추천 대화 문장이 표시된다.
* 결과별 추천 미니 프로그램 카테고리가 표시된다.
* 관리자 페이지에서 `test_key`별 지표를 볼 수 있다.
* 관리자 페이지에서 `conflict_button_style` 결과 분포를 확인할 수 있다.
* 공유 클릭, 링크 복사, 이미지 저장 이벤트가 기록된다.
* 모바일에서 보기 편하고 공유하고 싶은 결과 페이지를 제공한다.
