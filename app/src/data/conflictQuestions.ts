import type { Question } from '../types/test'

export const questions: Question[] = [
  {
    id: 'q01',
    title: '친구가 약속을 또 당일에 취소했다. 당신은?',
    options: [
      {
        id: 'a',
        text: '괜찮다고 답하지만, 다음 약속은 먼저 잡지 않는다.',
        scores: { silent_avoider: 3, boundary_keeper: 1 },
      },
      {
        id: 'b',
        text: '속상하지만 친구 사정이 있겠지 하고 넘긴다.',
        scores: { people_pleaser: 3, calm_mediator: 1 },
      },
      {
        id: 'c',
        text: '이번엔 조금 속상하다고 바로 말한다.',
        scores: { direct_talker: 3, calm_mediator: 1 },
      },
      {
        id: 'd',
        text: '그동안 쌓였던 것까지 같이 터져 나온다.',
        scores: { pressure_exploder: 3, boundary_keeper: 1 },
      },
    ],
  },
  {
    id: 'q02',
    title: '단톡방에서 내 의견만 계속 묻히는 느낌이 든다.',
    options: [
      {
        id: 'a',
        text: '그냥 더 이상 의견을 내지 않는다.',
        scores: { silent_avoider: 3 },
      },
      {
        id: 'b',
        text: '분위기 깨기 싫어서 리액션만 한다.',
        scores: { people_pleaser: 3 },
      },
      {
        id: 'c',
        text: '내 의견도 한 번만 봐달라고 말한다.',
        scores: { direct_talker: 3, calm_mediator: 1 },
      },
      {
        id: 'd',
        text: '이런 흐름이 반복되면 조용히 거리를 둔다.',
        scores: { boundary_keeper: 3, silent_avoider: 1 },
      },
    ],
  },
  {
    id: 'q03',
    title: '상대가 사과했지만 진심 같지 않다.',
    options: [
      {
        id: 'a',
        text: '알겠다고 하지만 마음은 쉽게 풀리지 않는다.',
        scores: { silent_avoider: 2, people_pleaser: 1 },
      },
      {
        id: 'b',
        text: '더 따지면 분위기가 안 좋아질까 봐 넘긴다.',
        scores: { people_pleaser: 3 },
      },
      {
        id: 'c',
        text: '어떤 부분이 아직 불편한지 차분히 말한다.',
        scores: { calm_mediator: 3, direct_talker: 1 },
      },
      {
        id: 'd',
        text: '사과보다 다음 행동이 중요하다고 생각한다.',
        scores: { boundary_keeper: 3 },
      },
    ],
  },
  {
    id: 'q04',
    title: '가족이나 가까운 사람이 내 말을 대수롭지 않게 넘긴다.',
    options: [
      {
        id: 'a',
        text: '말해봤자 소용없다고 느껴져 입을 닫는다.',
        scores: { silent_avoider: 3 },
      },
      {
        id: 'b',
        text: '괜히 예민한 사람처럼 보일까 봐 참는다.',
        scores: { people_pleaser: 3 },
      },
      {
        id: 'c',
        text: '방금 말은 조금 무시당한 느낌이었다고 말한다.',
        scores: { direct_talker: 3 },
      },
      {
        id: 'd',
        text: '계속 그런 식이면 나도 더는 맞춰주기 어렵다고 말한다.',
        scores: { boundary_keeper: 3, pressure_exploder: 1 },
      },
    ],
  },
  {
    id: 'q05',
    title: '직장이나 모임에서 누군가 내 공을 자기 것처럼 말한다.',
    options: [
      {
        id: 'a',
        text: '속은 상하지만 그 자리에서는 조용히 있는다.',
        scores: { silent_avoider: 2, people_pleaser: 1 },
      },
      {
        id: 'b',
        text: '나중에 따로 이야기하는 게 낫겠다고 생각한다.',
        scores: { calm_mediator: 3 },
      },
      {
        id: 'c',
        text: '그 자리에서 내가 한 부분을 바로 정정한다.',
        scores: { direct_talker: 3 },
      },
      {
        id: 'd',
        text: '참다가 말투가 강하게 나갈 것 같다.',
        scores: { pressure_exploder: 3 },
      },
    ],
  },
  {
    id: 'q06',
    title: '상대가 장난이라며 선 넘는 말을 했다.',
    options: [
      {
        id: 'a',
        text: '웃고 넘기지만 마음속으로는 오래 남는다.',
        scores: { people_pleaser: 2, silent_avoider: 1 },
      },
      {
        id: 'b',
        text: '다음부터 그 사람 앞에서는 말을 줄인다.',
        scores: { silent_avoider: 3 },
      },
      {
        id: 'c',
        text: '그 말은 장난이어도 불편하다고 말한다.',
        scores: { direct_talker: 3, boundary_keeper: 1 },
      },
      {
        id: 'd',
        text: '비슷한 일이 반복되면 확실히 선을 긋는다.',
        scores: { boundary_keeper: 3 },
      },
    ],
  },
  {
    id: 'q07',
    title: '돈 문제로 친구와 애매하게 불편한 상황이 생겼다.',
    options: [
      {
        id: 'a',
        text: '큰돈이 아니면 그냥 내가 감수한다.',
        scores: { people_pleaser: 3 },
      },
      {
        id: 'b',
        text: '말하기 껄끄러워서 한동안 혼자 신경 쓴다.',
        scores: { silent_avoider: 3 },
      },
      {
        id: 'c',
        text: '금액과 상황을 정확히 말하고 정리한다.',
        scores: { direct_talker: 3, boundary_keeper: 1 },
      },
      {
        id: 'd',
        text: '앞으로 돈이 얽히는 일은 피해야겠다고 정한다.',
        scores: { boundary_keeper: 3 },
      },
    ],
  },
  {
    id: 'q08',
    title: '상대가 내 메시지를 계속 늦게 읽고 답도 짧다.',
    options: [
      {
        id: 'a',
        text: '나도 연락 빈도를 줄인다.',
        scores: { silent_avoider: 3 },
      },
      {
        id: 'b',
        text: '바쁜가 보다 하면서도 계속 신경 쓰인다.',
        scores: { people_pleaser: 3 },
      },
      {
        id: 'c',
        text: '요즘 연락이 줄어서 무슨 일 있는지 물어본다.',
        scores: { calm_mediator: 3 },
      },
      {
        id: 'd',
        text: '이런 식이면 나도 더 기대하지 않겠다고 생각한다.',
        scores: { boundary_keeper: 2, pressure_exploder: 1 },
      },
    ],
  },
  {
    id: 'q09',
    title: '갈등 상황에서 가장 가까운 내 반응은?',
    options: [
      {
        id: 'a',
        text: '말하면 더 커질 것 같아서 일단 피한다.',
        scores: { silent_avoider: 3 },
      },
      {
        id: 'b',
        text: '상대가 불편해할까 봐 표현을 많이 고른다.',
        scores: { people_pleaser: 3 },
      },
      {
        id: 'c',
        text: '문제가 생기면 가능한 한 빨리 말한다.',
        scores: { direct_talker: 3 },
      },
      {
        id: 'd',
        text: '참다가 한계가 오면 한 번에 말한다.',
        scores: { pressure_exploder: 3 },
      },
    ],
  },
  {
    id: 'q10',
    title: '갈등 후 관계를 회복할 때 당신은?',
    options: [
      {
        id: 'a',
        text: '시간이 지나면 자연스럽게 괜찮아지길 기다린다.',
        scores: { silent_avoider: 3 },
      },
      {
        id: 'b',
        text: '상대가 어색해하지 않도록 먼저 평소처럼 군다.',
        scores: { people_pleaser: 3 },
      },
      {
        id: 'c',
        text: '서로 무엇이 불편했는지 정리하고 싶다.',
        scores: { calm_mediator: 3 },
      },
      {
        id: 'd',
        text: '같은 문제가 반복되지 않을 기준이 필요하다.',
        scores: { boundary_keeper: 3 },
      },
    ],
  },
  {
    id: 'q11',
    title: '상대가 내 기분을 모르는 것 같을 때 당신은?',
    options: [
      {
        id: 'a',
        text: '알아주길 바라지만 직접 말하긴 어렵다.',
        scores: { silent_avoider: 2, people_pleaser: 1 },
      },
      {
        id: 'b',
        text: '괜찮은 척하다가 나중에 혼자 지친다.',
        scores: { people_pleaser: 3 },
      },
      {
        id: 'c',
        text: '내가 왜 불편했는지 구체적으로 설명한다.',
        scores: { direct_talker: 2, calm_mediator: 1 },
      },
      {
        id: 'd',
        text: '계속 모른다면 더 이상 기대하지 않는다.',
        scores: { boundary_keeper: 2, silent_avoider: 1 },
      },
    ],
  },
  {
    id: 'q12',
    title: '갈등 상황에서 당신이 가장 듣고 싶은 말은?',
    options: [
      {
        id: 'a',
        text: '말하지 않아도 네가 불편했던 걸 알아챘어.',
        scores: { silent_avoider: 3 },
      },
      {
        id: 'b',
        text: '네가 예민한 게 아니라 그럴 수 있는 감정이야.',
        scores: { people_pleaser: 3 },
      },
      {
        id: 'c',
        text: '우리 지금 얘기해서 깔끔하게 정리하자.',
        scores: { direct_talker: 3 },
      },
      {
        id: 'd',
        text: '다음부터는 같은 일이 반복되지 않게 할게.',
        scores: { boundary_keeper: 2, calm_mediator: 1 },
      },
    ],
  },
]
