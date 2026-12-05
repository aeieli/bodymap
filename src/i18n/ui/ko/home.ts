import care from '../../../content/i18n/ko/care.json' with { type: 'json' };
import type { Dict } from '../types';
import { joinComma } from './josa';

export const home: Dict['home'] = {
  title: '어디가 아프신가요? 3D 인체로 증상 원인 찾기',
  description:
    '3D 인체에서 아픈 부위를 누르거나 어지럼증 같은 증상을 검색해 보세요. 관련 흔한 질환, 진료과, 병원 검사와 응급 신호를 한눈에 확인할 수 있습니다.',
  heading: { first: '어디가 아프신가요?', rest: '몸이 보내는 신호를 확인해 보세요' },
  lede: '인체에서 아픈 부위를 누르거나 증상을 입력해 보세요. 어떤 질환과 관련 있는지, 가까운 의원이나 병원 중 어디에서 먼저 진료받을지, 보통 어떤 검사를 하는지 볼 수 있습니다.',
  search: { placeholder: '예: 배 통증, 어지럼증', label: '증상 입력', button: '검색' },
  popular: '자주 찾는 증상',
  viewerLabel: '3D 인체 모델. 부위를 누르면 해당 부위의 흔한 질환을 볼 수 있습니다',
  regionLine: (names) => `이 부위의 흔한 원인: ${joinComma(names)}`,
  regionGo: '가능한 원인 보기 →',
  hint: '인체에서 부위를 누르면 흔한 질환을 볼 수 있습니다',
  tip: '{name} · 눌러서 확인',
  missing: '이 부위는 아직 다루고 있지 않습니다. 다른 부위를 누르거나 위에서 증상을 입력해 보세요.',
  symptomsHeading: '흔한 증상',
  allSymptoms: '모든 증상 보기 →',
  painCount: (n) => `통증 표현 ${n}가지 모두 보기 →`,
  vitalsLede: '혈압이 높으면 어떤 느낌이 들까요? 스마트워치로 알 수 있을까요?',
  offReading: (label, feelings) => `${label}: ${joinComma(feelings)}.`,
  device: (name, measurement) => `${name}: ${measurement === 'estimate' ? '추정값' : measurement === 'direct' ? '직접 측정 가능' : '추정값 또는 알림 등 참고용'}`,
  emergencyHeading: `찾아보지 말고 지금 바로 ${care.emergencyNumber}에 신고하거나 응급실로 가세요`,
};
