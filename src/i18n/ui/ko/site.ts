import care from '../../../content/i18n/ko/care.json' with { type: 'json' };
import type { Dict } from '../types';

export const site: Dict['site'] = {
  description: "BodyMap은 Safafish의 건강 정보 사이트로, 3D 인체를 통해 증상과 통증, 흔한 검사를 설명합니다.",
  home: '홈',
  mainNav: '주 메뉴',
  menuNav: '주 메뉴(펼침)',
  menu: '메뉴',
  openMenu: '메뉴 열기',
  closeMenu: '메뉴 닫기',
  search: {
    label: '증상이나 질환 검색',
    placeholder: '증상 검색',
    menuPlaceholder: '증상을 입력하세요 (예: 오른쪽 아랫배 통증)',
    results: '검색 결과',
    kinds: { symptom: '증상', disease: '질환', pain: '통증 사전' },
    empty: '"{text}"에 대한 검색 결과가 없습니다. 다른 말로 검색하거나 인체에서 아픈 부위를 눌러 보세요.',
    unavailable: '검색 기능을 일시적으로 사용할 수 없습니다. 잠시 후 다시 시도해 주세요.',
    bloodPressure: '혈압 {reading} · 진료실 기준 {band}. 가정혈압 평균이 수축기 135 또는 이완기 85 mmHg 이상이면 진료받으세요.',
  },
  links: {
    symptoms: '흔한 증상',
    departments: '의원·병원 진료과',
    exams: '병원 검사',
    diseases: '흔한 질환',
    about: '사이트 소개',
    credits: '출처 및 저작권',
  },
  footer: {
    note: care.copy.footer.replace('{emergencyNumber}', care.emergencyNumber).replace('{adviceLine}', care.adviceLine),
    nav: '하단 메뉴',
  },
  tabs: { label: '하단 탐색', home: '홈', symptom: '증상', disease: '질환', pain: '통증', vital: '수치' },
  credits: {
    button: '저작권 및 출처',
    close: '닫기',
    modelHeading: '3D 인체 모델',
    modelText:
      'Z-Anatomy(CC BY-SA 4.0)를 바탕으로 제작했으며, 원본 형상은 BodyParts3D © DBCLS(CC BY 4.0)에서 가져왔습니다. 필요한 부위만 추려 메시를 경량화하고 형식을 변환했습니다.',
    textHeading: '본문',
    textText: '직접 알기 쉽게 새로 썼으며, 각 페이지의 참고 출처는 출처 페이지에 정리되어 있습니다.',
    license: '전체 라이선스',
    sources: '참고 출처',
  },
  crumbs: '현재 위치',
  trust: {
    updated: '최근 업데이트: ',
    reviewedBy: (name: string, credential: string) => `감수: ${name}(${credential}), `,
    notReviewed: '아직 의사 감수 전입니다',
    method: '콘텐츠 작성 방식',
    date: (iso: string) => {
      const [y, m, d] = iso.split('-').map(Number);
      return `${y}년 ${m}월 ${d}일`;
    },
  },
  sources: {
    heading: '참고 출처 (영어 원문 포함)',
    line: (shown: readonly string[], total: number) =>
      `이 페이지의 출처: ${shown.join(', ')}${total > shown.length ? ` 외 ${total - shown.length}건` : ''}.`,
    all: '이 페이지의 전체 출처 보기',
  },
  language: {
    label: '언어',
    switchTo: '언어 변경',
  },
  notFound: {
    title: '페이지를 찾을 수 없습니다',
    description:
      '요청하신 주소에 페이지가 없습니다. BodyMap에서 3D 인체로 부위별·증상별 흔한 질환과 진료과, 주요 검사를 찾아볼 수 있습니다.',
    before: '이 주소에는 페이지가 없습니다. ',
    home: '홈으로 이동',
    middle: '하거나 ',
    finder: '증상 찾아보기',
    after: '를 이용해 보세요.',
  },
};
