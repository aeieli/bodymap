import type { Dict } from '../types';

export const viewer: Dict['viewer'] = {
  toolbar: '3D 인체 조작',
  views: { label: '보기 방향', front: '앞면', back: '뒷면', side: '옆면' },
  layers: {
    button: '표시 층: 피부, 뼈, 장기, 신경, 근육',
    panel: '표시 중인 층',
    names: { skin: '피부', skeleton: '뼈', organs: '장기', nerves: '신경', muscles: '근육' },
  },
  sex: '인체 모델 성별',
  press: '누르기',
  pressLabel: (region: string) => `${region} 눌러 보기`,
  release: '손 떼기',
  pause: '애니메이션 일시정지',
  play: '애니메이션 재생',
  loading: '3D 인체를 불러오는 중…',
  noWebgl: '이 기기에서는 3D 모델을 표시할 수 없습니다.',
  loadFailed: '3D 모델을 불러오지 못했습니다. 페이지를 새로고침해 주세요.',
};
