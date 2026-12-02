import type { Dict } from '../types';
import { gwaWa, joinAnd } from './josa';

export const pain: Dict['pain'] = {
  card: (parts) => parts.join(', '),
  firstSentence: (text) => text.split(/(?<=[.!?])\s/)[0]!,
  doctorsCall: (term) => `의학 용어로 "${term}"`,
  navLabel: '통증 용어',
  index: {
    title: '통증 사전: 방사통·파도처럼 밀려오는 통증·연관통',
    description: (count) =>
      `의사가 말하는 방사통, 연관통, 파도처럼 밀려오는 통증(산통), 반발통은 어떤 느낌일까요? 통증 용어 ${count}가지를 3D 인체 애니메이션과 쉬운 말로 설명합니다.`,
    lede: (count) => `의사가 말하는 "방사통", "파도처럼 밀려오는 통증(산통)", "반발통"은 어떤 느낌일까요? 통증 용어 ${count}가지를 3D 애니메이션과 쉬운 한 문장으로 설명합니다.`,
    diseaseCount: (count) => `이 사이트에서 이런 통증이 나타나는 질환 ${count}개`,
  },
  page: {
    viewerLabel: (term, card) => `${term} 3D 시연: ${card}`,
    legendPain: '통증이 느껴지는 곳',
    legendSource: '실제 문제가 있는 장기',
    variants: '흔한 양상',
    hints: {
      tender: '모델의 빛나는 원을 길게 누르거나 왼쪽 아래 "누르기" 버튼을 사용해 보세요',
      rebound: '원을 눌렀다가 떼어 보세요. 손을 뗄 때 더 밝게 빛나는 것이 반발통입니다',
      referred: '보라색이 실제 문제가 있는 장기이고, 주황색이 통증이 느껴지는 부위입니다',
    },
    mechanism: '왜 이렇게 아플까요?',
    seenIn: '주로 나타나는 질환',
    confusable: (term, other) => `${gwaWa(term)} ${other}의 차이`,
    confusableMore: (others) => `표에서는 함께 헷갈리기 쉬운 ${joinAnd(others)}도 같이 비교합니다.`,
    compareColumn: '비교 항목',
    feelsLike: '아픈 느낌',
    whatItIs: '무엇인가요',
    example: '예시',
  },
};
