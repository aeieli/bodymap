import type { Dict } from '../types';

export const credits: Dict['credits'] = {
  title: '저작권 및 참고 출처',
  description:
    'BodyMap의 3D 인체 모델은 Z-Anatomy와 BodyParts3D를 바탕으로 제작했습니다. 전체 라이선스와 질병관리청, 국내 학회, NHS, MSD 매뉴얼 등 출처를 안내합니다.',
  intro:
    '이 사이트는 진단이 아닌 건강 정보를 제공합니다. 아래 국내외 출처를 바탕으로 알기 쉽게 다시 썼습니다. 의사의 항목별 감수가 끝나기 전까지는 담당 의사의 판단을 따르세요.',
  diseases: '질환',
  model: {
    before: '3D 인체 모델과 애니메이션 클립은 ',
    authors: '(Gauthier Kervyn, Marcin Zielinski, Kousaku Okubo가 제작한 자유 3D 해부학 도감)를 바탕으로 하며, ',
    geometry: ' 라이선스로 배포됩니다. 원본 형상은 BodyParts3D, © The Database Center for Life Science(',
    citation: ')에서 가져왔습니다. Mitsuhashi N, et al. Nucleic Acids Res. 2009;37:D782-5.',
  },
  adapted:
    '피부 영역, 뼈, 근육, 일부 장기 및 말초신경만 남기고 메시를 경량화·변환·압축했습니다. 통증 애니메이션 클립도 같은 모델에서 오프라인으로 렌더링했습니다. 가공된 모델 파일 역시 CC BY-SA 4.0으로 공개됩니다.',
  license: '전체 라이선스 및 출처 보기',
  software: '소프트웨어: three.js(MIT) 및 Draco 디코더(Apache-2.0)',
};
