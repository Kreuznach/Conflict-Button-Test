import type { ResultKey, ResultType } from '../types/test'

export const resultTypes: Record<ResultKey, ResultType> = {
  silent_avoider: {
    id: 'silent_avoider',
    title: '조용히 사라지는 회피형',
    emoji: '🌫️',
    subtitle: '괜찮다고 말하지만 마음속 거리는 이미 벌어지는 타입',
    description:
      '갈등이 생기면 바로 부딪히기보다 일단 말을 줄이고 거리를 둡니다. 겉으로는 괜찮아 보일 수 있지만, 마음속에서는 이미 관계의 온도를 낮추고 있을 가능성이 큽니다.',
    commonReactions: [
      '괜찮아라고 말하지만 먼저 연락하지 않는다',
      '바로 따지기보다 혼자 정리한다',
      '상대가 눈치채주길 기다린다',
      '반복되면 말없이 마음을 닫는다',
    ],
    strengths: [
      '감정적으로 큰 충돌을 만들지 않는다',
      '바로 상처 주는 말을 잘 하지 않는다',
      '혼자 감정을 정리하는 능력이 있다',
    ],
    pitfalls: [
      '상대는 당신이 정말 괜찮은 줄 알 수 있다',
      '쌓인 감정이 갑자기 관계 단절로 이어질 수 있다',
      '필요한 말을 너무 늦게 할 수 있다',
    ],
    recommendedPhrases: [
      '지금 바로 싸우고 싶은 건 아닌데, 이 부분은 조금 속상했어.',
      '괜찮다고 말했지만 사실은 마음에 걸렸어.',
      '다음에는 미리 말해주면 좋겠어.',
    ],
    compatibleTypes: ['calm_mediator', 'people_pleaser'],
    difficultTypes: ['direct_talker', 'pressure_exploder'],
    recommendedProgramCategories: [
      '감정 정리 메모장',
      '말하기 전 문장 정리 도우미',
      '관계 거리두기 체크리스트',
      '오늘의 대화 문장 추천기',
      '속마음 기록 카드 생성기',
    ],
    shareText:
      '나는 조용히 사라지는 회피형 🌫️\n괜찮다고 했지만, 마음속 거리두기는 이미 시작된 타입.',
  },
  people_pleaser: {
    id: 'people_pleaser',
    title: '분위기 살피는 눈치형',
    emoji: '👀',
    subtitle: '내 감정보다 관계의 분위기를 먼저 확인하는 타입',
    description:
      '갈등 상황에서 상대 기분과 분위기를 먼저 살핍니다. 내가 예민한 건 아닌지, 지금 말하면 분위기가 깨지지 않을지 고민하는 시간이 긴 편입니다.',
    commonReactions: [
      '내가 너무 예민한가를 먼저 생각한다',
      '상대 표정과 말투를 계속 확인한다',
      '불편해도 웃으면서 넘긴다',
      '나중에 혼자 곱씹는다',
    ],
    strengths: [
      '상대 입장을 잘 헤아린다',
      '관계를 부드럽게 유지하는 능력이 있다',
      '말투와 분위기에 민감해 세심하다',
    ],
    pitfalls: [
      '내 감정을 뒤로 미루는 일이 많다',
      '거절이나 불편함 표현이 늦어진다',
      '상대에게 맞추다가 피로해질 수 있다',
    ],
    recommendedPhrases: [
      '내가 예민하게 느낀 걸 수도 있는데, 이 부분은 조금 불편했어.',
      '분위기를 깨고 싶은 건 아니지만 내 입장도 말하고 싶어.',
      '다음에는 이 부분만 조금 신경 써주면 좋겠어.',
    ],
    compatibleTypes: ['calm_mediator', 'silent_avoider'],
    difficultTypes: ['pressure_exploder', 'boundary_keeper'],
    recommendedProgramCategories: [
      '부탁 거절 문장 추천기',
      '상황별 대화 톤 추천기',
      '인간관계 피로도 체크',
      '내 감정 우선순위 정리표',
      '오늘의 자기표현 연습 카드',
    ],
    shareText:
      '나는 분위기 살피는 눈치형 👀\n내 마음보다 먼저 상대 표정부터 읽는 타입.',
  },
  pressure_exploder: {
    id: 'pressure_exploder',
    title: '한 번 참다 터지는 폭발형',
    emoji: '💥',
    subtitle: '참는 시간은 길지만, 한계가 오면 강하게 터지는 타입',
    description:
      '처음부터 바로 화내는 편은 아닙니다. 하지만 같은 일이 반복되거나 무시당한다고 느끼면 그동안 쌓인 감정이 한 번에 올라올 수 있습니다.',
    commonReactions: [
      '처음엔 참는다',
      '같은 일이 반복되면 말투가 세진다',
      '내가 몇 번을 말했는데라는 생각이 든다',
      '한 번 터지면 과거 일까지 같이 나온다',
    ],
    strengths: [
      '중요한 문제를 그냥 넘기지 않는다',
      '감정 에너지가 강하다',
      '부당한 상황에 반응할 줄 안다',
    ],
    pitfalls: [
      '표현 강도가 실제 의도보다 세게 전달될 수 있다',
      '상대가 내용보다 말투에 집중할 수 있다',
      '쌓이기 전에 말하는 연습이 필요하다',
    ],
    recommendedPhrases: [
      '지금 감정이 올라와서 조금 정리하고 말할게.',
      '이 문제는 이번 한 번이 아니라 반복돼서 더 크게 느껴졌어.',
      '화내고 싶은 게 아니라, 이건 꼭 바뀌었으면 해.',
    ],
    compatibleTypes: ['direct_talker', 'boundary_keeper'],
    difficultTypes: ['people_pleaser', 'silent_avoider'],
    recommendedProgramCategories: [
      '감정 온도 체크 앱',
      '화나기 전 3문장 정리기',
      '갈등 대화 타이머',
      '반복 문제 기록장',
      '말투 부드럽게 바꿔주는 문장 변환기',
    ],
    shareText:
      '나는 한 번 참다 터지는 폭발형 💥\n괜찮다고 넘겼지만, 누적 게이지는 조용히 차오르는 타입.',
  },
  direct_talker: {
    id: 'direct_talker',
    title: '바로 말하는 직진형',
    emoji: '🎯',
    subtitle: '불편한 건 빨리 꺼내서 정리해야 마음이 편한 타입',
    description:
      '갈등을 오래 끌기보다 바로 이야기해서 정리하려는 편입니다. 문제를 숨기기보다 드러내는 쪽을 선호하고, 애매한 분위기를 오래 견디기 어렵습니다.',
    commonReactions: [
      '불편하면 비교적 빨리 말한다',
      '돌려 말하기보다 핵심을 말한다',
      '문제를 오래 묵히는 걸 싫어한다',
      '지금 말하고 끝내자라는 생각이 든다',
    ],
    strengths: [
      '문제 해결 속도가 빠르다',
      '오해를 오래 방치하지 않는다',
      '기준과 입장이 명확하다',
    ],
    pitfalls: [
      '상대에게는 갑작스럽거나 차갑게 느껴질 수 있다',
      '감정보다 해결을 앞세울 수 있다',
      '부드러운 완충 문장이 필요할 수 있다',
    ],
    recommendedPhrases: [
      '이야기를 꺼내는 이유는 싸우자는 게 아니라 정리하고 싶어서야.',
      '내가 느낀 부분을 먼저 말해볼게.',
      '서로 오해 없게 지금 짧게 얘기해보자.',
    ],
    compatibleTypes: ['calm_mediator', 'boundary_keeper'],
    difficultTypes: ['silent_avoider', 'people_pleaser'],
    recommendedProgramCategories: [
      '대화 주제 정리 카드',
      '갈등 해결 체크리스트',
      '회의 대화 핵심 정리기',
      '짧은 사과문 생성기',
      '관계 정리 질문 카드',
    ],
    shareText:
      '나는 바로 말하는 직진형 🎯\n불편한 건 묵히기보다 꺼내서 정리해야 마음이 편한 타입.',
  },
  calm_mediator: {
    id: 'calm_mediator',
    title: '차분히 맞추는 조율형',
    emoji: '🕊️',
    subtitle: '내 입장과 상대 입장을 함께 놓고 해결점을 찾는 타입',
    description:
      '갈등 상황에서도 한쪽만 몰아가기보다 서로의 입장을 같이 보려 합니다. 감정은 느끼지만, 대화를 통해 조정 가능한 지점을 찾는 편입니다.',
    commonReactions: [
      '먼저 상황을 정리하려 한다',
      '상대 이유를 들어본다',
      '내 감정도 설명하려 한다',
      '다음에는 어떻게 할지 기준을 세우려 한다',
    ],
    strengths: [
      '대화로 문제를 풀 가능성이 높다',
      '감정과 해결 사이의 균형을 잡는다',
      '관계를 유지하면서도 필요한 말을 할 수 있다',
    ],
    pitfalls: [
      '너무 이해하려다 내 감정이 뒤로 밀릴 수 있다',
      '갈등 해결 담당처럼 느껴질 수 있다',
      '상대가 책임을 덜 느낄 수 있다',
    ],
    recommendedPhrases: [
      '네 상황도 이해하지만, 내 입장에서는 이렇게 느껴졌어.',
      '다음에 같은 일이 생기지 않게 기준을 정해보자.',
      '우리 둘 다 덜 상하는 방식으로 얘기해보고 싶어.',
    ],
    compatibleTypes: ['direct_talker', 'silent_avoider'],
    difficultTypes: ['pressure_exploder', 'boundary_keeper'],
    recommendedProgramCategories: [
      '관계 대화 가이드',
      '상황별 중재 문장 추천기',
      '약속 조율 체크리스트',
      '서로의 입장 정리표',
      '갈등 후 회복 루틴 카드',
    ],
    shareText:
      '나는 차분히 맞추는 조율형 🕊️\n싸우기보다 서로 덜 다치는 방법을 찾는 타입.',
  },
  boundary_keeper: {
    id: 'boundary_keeper',
    title: '기준을 세우는 단호형',
    emoji: '🧱',
    subtitle: '반복되는 문제에는 관계보다 기준을 먼저 세우는 타입',
    description:
      '한두 번은 이해할 수 있지만, 같은 문제가 반복되면 선을 긋는 편입니다. 감정보다 기준과 반복 여부를 중요하게 보고, 관계를 유지하더라도 조건이 필요하다고 생각합니다.',
    commonReactions: [
      '반복되는 행동을 중요하게 본다',
      '이번이 몇 번째지를 생각한다',
      '사과보다 변화 여부를 본다',
      '필요하면 관계의 거리를 조정한다',
    ],
    strengths: [
      '자기 보호 기준이 분명하다',
      '반복되는 문제에 휘둘리지 않는다',
      '관계에서 필요한 선을 세울 수 있다',
    ],
    pitfalls: [
      '상대에게는 차갑거나 단호하게 느껴질 수 있다',
      '회복 가능성이 있는 관계도 빨리 정리할 수 있다',
      '기준을 말하기 전에 결론부터 낼 수 있다',
    ],
    recommendedPhrases: [
      '나는 이 부분이 반복되면 관계를 유지하기 어렵게 느껴져.',
      '이번만의 문제가 아니라 반복되는 점이 중요해.',
      '앞으로 이 기준은 지켜졌으면 해.',
    ],
    compatibleTypes: ['direct_talker', 'pressure_exploder'],
    difficultTypes: ['people_pleaser', 'calm_mediator'],
    recommendedProgramCategories: [
      '관계 기준 체크리스트',
      '반복 갈등 기록장',
      '약속 신뢰도 체크 앱',
      '선 긋기 문장 추천기',
      '관계 유지 거리두기 판단 카드',
    ],
    shareText:
      '나는 기준을 세우는 단호형 🧱\n한 번은 이해하지만, 반복되면 선을 긋는 타입.',
  },
}
