import care from '../../../content/i18n/ko/care.json' with { type: 'json' };
import type { Dict } from '../types';
import { joinComma } from './josa';

export const disease: Dict['disease'] = {
  places: (names) => joinComma(names),
  alsoCalled: (alias) => `다른 이름: ${alias}`,
  viewerPain: (name, card, where) => `3D 인체: ${name}. 통증 느낌: ${card}. 부위: ${where}`,
  viewerRegions: (name, where) => `3D 인체: ${name}. 주로 관련되는 부위: ${where}`,
  switchPains: '이 질환에서 나타나는 통증 유형 전환',
  regionsTag: '주로 관련되는 부위',
  regionsLine: (where) => `${where}. 이 질환은 보통 통증이 주된 증상은 아닙니다.`,
  symptoms: '흔한 증상',
  signs: '함께 알아두면 좋은 점',
  devices: '스마트워치·가정용 기기로 확인할 수 있는 것',
  measuresDirectly: (devices) => `직접 측정: ${devices}`,
  hintsOnly: (devices) => `추정값·알림 등 참고용: ${devices}`,
  vitalBands: '수치 구간과 기준 보기 →',
  reading: '더 읽어보기',
  msdConsumer: 'MSD 매뉴얼 · 일반인용 (영어)',
  msdConsumerNote: '누구나 이해하기 쉽게 설명한 영어 원문 페이지',
  msdProfessional: 'MSD 매뉴얼 · 전문가용 (영어)',
  msdProfessionalNote: '진단, 감별, 치료를 다룬 영어 원문 페이지',
  hospital: '어디에서 진료받을까요?',
  departments: '진료과',
  severePain: (department) => `통증이 심할 때 · ${department}`,
  exams: '보통 시행하는 검사',
  ambulanceWarning: '다음 증상이 하나라도 있으면 즉시 {emergencyNumber}에 신고하세요',
  redFlags: `아래 중 하나라도 있으면 지금 바로 ${care.emergencyNumber}에 신고하거나 응급실로 가세요`,
  seeDoctorSoon: '진료가 필요한 경우와 방문 시점',
  related: '같은 부위의 다른 질환',
};
