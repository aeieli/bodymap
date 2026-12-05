import type { Dict } from '../types';
import { iGa, joinComma } from './josa';

export const vital: Dict['vital'] = {
  list: joinComma,
  phrases: joinComma,
  feelings: (items) => items.join(', '),
  shortUnit: (unit) => unit.split(';')[0]!.replace(/\s*\([^()]*\)$/, ''),
  measuresDirectly: (devices) => `직접 측정: ${devices}`,
  hintOnly: (devices) => `추정값·알림 등 참고용: ${devices}`,
  index: {
    title: '신체 수치: 혈압·심박수·산소포화도 정상 범위',
    description:
      '혈압, 심박수, 혈중 산소, 체온, 혈당의 정상 범위와 이상할 때의 느낌, 가정용 기기와 스마트워치로 측정할 수 있는 항목을 정리했습니다.',
    lede: '혈압이 높으면 몸으로 느껴질까요? 스마트워치로 잡아낼 수 있을까요?',
    bandCount: (count) => `${count}개 구간`,
    bandTitle: (label, range) => `${label}: ${range}`,
    bandHidden: (label, severity) => `${label} (${severity})`,
  },
  unclassified: '이 지침으로는 이번 측정값({reading})을 분류할 수 없습니다. 어지럽거나 실신했거나 몸이 좋지 않으면 의사에게 연락하세요. 응급 징후가 있으면 {emergencyNumber}에 신고하세요.',
  page: {
    unit: (unit) => `단위: ${unit}`,
    bands: '수치 구간과 몸의 느낌',
    bandsLabel: '구간을 선택하면 어느 부위에서 증상이 느껴지는지 볼 수 있습니다',
    devices: '측정할 수 있는 기기',
    device: '기기',
    feature: '기능',
    reading: '측정 방식',
    caution: '주의할 점',
    estimate: '추정값',
    direct: '직접 측정',
    hint: '추정값·알림 등 참고용',
    notes: '함께 알아두면 좋은 점',
    related: '관련 질환',
    viewerLabel: (name) => `3D 인체: ${iGa(name)} 선택한 구간일 때 증상이 느껴지는 부위`,
    feltIn: (where) => `느껴지는 부위: ${where}`,
    nothingFelt: '수치만으로 몸의 상태를 판단하기 어렵습니다',
    check: {
      heading: '진료실 기준으로 혈압 확인하기',
      top: '수축기 혈압 (높은 숫자)',
      bottom: '이완기 혈압 (낮은 숫자)',
      result: '혈압 {reading} · 진료실 기준 {band}',
      split: '수축기와 이완기의 진료실 구간이 다르면 더 높은 구간을 표시합니다. 수축기 90 또는 이완기 60 mmHg 미만이면 표시된 구간과 별개로 저혈압 참고 범위에도 해당합니다.',
      invalid: '숫자를 확인해 주세요. 정수만 입력할 수 있으며, 수축기 60–300, 이완기 30–200, 수축기가 더 커야 합니다.',
    },
  },
};
