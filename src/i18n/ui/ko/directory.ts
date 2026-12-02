import type { Dict } from '../types';
import { joinComma } from './josa';

export const directory: Dict['directory'] = {
  symptoms: {
    title: (n: number) => `흔한 증상 ${n}가지: 가능한 원인 질환과 진료과`,
    description: (n: number) =>
      `두통, 가슴 통증, 배 통증, 어지럼증, 기침 외 ${n - 5}가지 증상의 관련 질환, 즉시 응급실에 가야 할 위험 신호, 진료과와 주요 검사를 정리했습니다.`,
    heading: '흔한 증상',
    lede: (n: number) =>
      `일상에서 흔히 쓰는 말로 정리한 증상 ${n}가지입니다. 증상을 선택하면 관련될 수 있는 질환, 진료과, 주요 검사, 그리고 즉시 응급 진료가 필요한 신호를 볼 수 있습니다.`,
    hint: (shown: readonly string[], total: number) => `${joinComma(shown)}${total > shown.length ? ` 외 ${total - shown.length}개` : ''}`,
  },
  departments: {
    title: (n: number) => `병원 진료과 ${n}곳: 각 과에서 보는 흔한 질환`,
    description: (n: number) =>
      `어느 진료과에 가야 할지 모르겠다면 확인해 보세요. 병원 진료과 ${n}곳에서 다루는 흔한 질환, 주요 증상, 검사, 바로 응급실에 가야 하는 경우를 정리했습니다.`,
    lede: '병원 진료과 목록입니다. 외래 분류는 중국 본토 병원의 체계를 바탕으로 하며 한국에서 널리 쓰이는 진료과 명칭으로 옮겼습니다. 한 질환도 여러 진료과에서 볼 수 있으며, 각 진료과 페이지에서 우선 방문 과인지 대안인지 안내합니다.',
    hint: (shown: readonly string[], total: number) =>
      `질환 ${total}개: ${joinComma(shown)}${total > shown.length ? ' 등' : ''}`,
  },
  exams: {
    title: (n: number) => `흔한 병원 검사 ${n}가지: 검사 방법과 확인 항목`,
    description: (n: number) =>
      `혈액검사, 심전도, 흉부 X선, 초음파, 내시경, CT, MRI 등 검사 ${n}가지를 쉬운 말로 설명합니다. 검사 방법, 확인 항목, 방사선 여부를 확인하세요.`,
    heading: '흔한 병원 검사',
    lede: '각 검사를 어떻게 진행하고 무엇을 확인하는지 한 문장으로 설명합니다. "몸 안으로 기구 삽입" 표시는 내시경·관·바늘 등이 몸 안으로 들어가는 검사이며, "방사선 노출" 표시는 소량의 방사선을 사용하는 검사입니다.',
    invasive: '몸 안으로 기구 삽입',
    radiation: '방사선 노출',
  },
  diseases: {
    title: (n: number) => `흔한 질환 ${n}가지: 진료과·통증·응급도별 목록`,
    description: (n: number) =>
      `흔한 질환 ${n}가지를 신체 부위, 진료과, 통증 느낌, 응급도, 가정용 기기 측정 가능 여부로 분류했습니다. 각 질환의 증상, 진료과, 검사를 확인하세요.`,
    heading: '흔한 질환 목록',
    lede: (n: number) => `흔한 질환 ${n}가지를 여러 기준으로 분류했습니다`,
    filter: '목록 필터링',
    placeholder: '질환 이름이나 증상으로 찾기',
    tabs: '분류 기준',
    system: {
      label: '신체 부위',
    },
    department: {
      label: '진료과',
      hint: '먼저 진료과를 골라 보세요. 같은 질환도 여러 과에서 볼 수 있으며, 통증이 심하거나 응급 위험 신호가 있으면 바로 응급실로 가세요.',
      emergencyNote: '먼저 응급실에 가시면 상태에 따라 해당 전문과로 연계됩니다.',
    },
    pain: {
      label: '통증 느낌',
      hint: '아픈 느낌으로 질환을 찾아보세요. 작은 용어를 누르면 3D 애니메이션을 볼 수 있습니다.',
      card: (card: readonly string[]) => card.join(', '),
      term: (name: string) => `의학 용어로 "${name}"`,
    },
    urgency: {
      label: '응급도',
      hint: '같은 질환도 가볍게 지나가거나 위중할 수 있어 방문할 곳이 달라집니다. 각 질환 페이지의 응급 위험 신호를 기준으로 판단하세요.',
      emergencyNote: '응급 위험 신호가 있다면 즉시 119에 신고하거나 응급실로 가세요.',
    },
    device: {
      label: '가정용 기기',
      hint: '가정용 측정기나 스마트워치로 단서를 얻을 수 있는 질환입니다. 기기 수치는 진단이 아닙니다.',
      note: (direct: readonly string[], flags: readonly string[]) =>
        [direct.length ? `직접 측정: ${joinComma(direct)}.` : '', flags.length ? `알림·참고용: ${joinComma(flags)}.` : ''].filter(Boolean).join(' '),
      term: '정상 범위 보기',
    },
    showAll: '전체 보기',
    noneBefore: '일치하는 질환이 없습니다. 다른 단어로 찾아보거나 ',
    noneLink: '증상 찾아보기',
    noneAfter: '를 이용해 보세요.',
    client: {
      count: '질환 {n}개',
      countOne: '질환 {n}개',
      hidden: '"{sex}" 선택으로 질환 {n}개 숨김',
      hiddenOne: '"{sex}" 선택으로 질환 {n}개 숨김',
    },
  },
};
