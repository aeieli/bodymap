import care from '../../../content/i18n/ko/care.json' with { type: 'json' };
import { shortName } from '../../../lib/names';
import type { Dict } from '../types';
import { eulReul, eunNeun, gwaWa, iGa, joinComma } from './josa';

const list = (items: readonly string[]) => joinComma(items);
const labels = (items: readonly string[]) => items.join(', ');
const names = (items: readonly string[]) => list(items.map((n) => shortName(n)));
const conditions = (n: number) => `${n}개 질환`;

export const landing: Dict['landing'] = {
  list,
  labels,
  linkSep: (i: number) => (i === 0 ? '' : ', '),
  count: conditions,
  signs: {
    more: (n: number) => `외 ${n}건`,
    from: (items: readonly string[]) => ` (${list(items)})`,
  },
  derived: {
    before: (n: number) => (n === 1 ? '이 페이지의 내용은 다음 1개 질환 페이지에서 가져왔습니다: ' : `이 페이지의 내용은 다음 ${n}개 질환 페이지에서 가져왔습니다: `),
    link: (name: string) => `${shortName(name)} 출처`,
    after: (publishers: readonly string[]) => {
      const names = [...new Set(publishers.map((title) =>
        title.endsWith(' | 국가건강정보포털 | 질병관리청') ? '질병관리청 국가건강정보포털' : title))];
      return `. 주요 출처는 ${list(names)} 등입니다.`;
    },
  },
  usedFor: (items: readonly string[]) => `${names(items)} 확인에 사용`,
  symptomsTitle: '이 질환들의 흔한 증상',
  symptom: {
    crumb: '증상',
    aliases: (aliases: readonly string[]) => `흔한 표현: ${labels(aliases)}`,
    answerOne: (symptom: string, items: readonly string[]) =>
      `이 사이트에 수록된 흔한 질환 중 ${eunNeun(shortName(symptom))} 주로 ${names(items)}에서 나타납니다.`,
    answerMany: (symptom: string, shown: readonly string[], total: number) => {
      const shownList = shown.map((n) => shortName(n));
      const tail = total > shown.length ? `${list(shownList)} 외 ${total - shown.length}개 질환` : list(shownList);
      return `${eunNeun(shortName(symptom))} ${gwaWa(tail)} 관련될 수 있습니다.`;
    },
    answerUrgent: (items: readonly string[]) => ` 이 가운데 ${eunNeun(names(items))} 즉시 응급 진료가 필요할 수 있습니다.`,
    viewer: (symptom: string, where: string) => `${iGa(shortName(symptom))} 나타나는 부위를 보여주는 3D 인체: ${where}`,
    where: '나타나는 부위',
    diseasesTitle: '관련될 수 있는 질환',
    introOne: (total: number, symptom: string, items: readonly string[]) =>
      `이 사이트의 흔한 질환 ${total}가지 중 ${eulReul(shortName(symptom))} 주요 증상으로 다루는 질환은 ${names(items)}뿐입니다. 여기에 실리지 않은 다른 질환도 원인이 될 수 있으므로 배제할 수는 없습니다.`,
    introMany: (total: number, symptom: string, n: number) =>
      `이 사이트의 흔한 질환 ${total}가지 중 ${n}가지에서 ${iGa(shortName(symptom))} 나타날 수 있습니다. 응급 진료가 필요할 수 있는 질환을 먼저 보여 주며, 같은 응급도에서는 이름순으로 정렬합니다.`,
    departments: (items: readonly string[]) => `진료과: ${labels(items)}`,
    exams: (items: readonly string[]) => `주요 검사: ${labels(items)}`,
    examsTitle: '주요 검사',
    examsOne: (items: readonly string[]) => `${names(items)}에서 주로 시행하는 검사이며, 보통 먼저 하는 검사부터 위에 적었습니다.`,
    examsMany: '이 증상과 관련된 질환 중 몇 곳에서 사용하는지 많은 순으로 정렬했습니다. 각 검사가 어느 질환을 확인하는지 함께 표시하며, 실제 필요한 검사는 진료 후 의사가 결정합니다.',
    examMeta: (items: readonly string[], plain: string) => `${names(items)} 확인에 사용. ${plain}`,
    painChip: (card: readonly string[], name: string) => `${card.join(', ')} (${name})`,
    feelTitle: (symptom: string) => `아픈 느낌으로 보는 ${shortName(symptom)}`,
    feelIntro: (symptom: string) =>
      `같은 ${shortName(symptom)}이라도 아픈 느낌에 따라 의심되는 질환이 달라집니다. 아래 분류는 각 질환 페이지의 통증 설명을 바탕으로 정리했으며, 한 질환이 여러 항목에 함께 나올 수 있습니다. 느낌은 단서일 뿐 정확한 판단은 의사의 진찰이 필요합니다.`,
    painTitle: '나타날 수 있는 통증 느낌',
    painIntro: '항목을 열면 3D 애니메이션으로 어떤 느낌인지 비교해 볼 수 있습니다.',
    nearbyTitle: '자주 함께 나타나는 증상',
    nearbyIntro: (symptom: string) => `${shortName(symptom)} 외에 이 질환들에서 자주 동반되는 증상입니다. 흔한 순으로 정렬했습니다.`,
    emergencyTitle: `아래 위험 신호가 있으면 즉시 ${care.emergencyNumber}에 신고하거나 응급실로 가세요`,
    emergencyEmpty: (_symptom: string) =>
      `이 사이트에 수록된 관련 질환 중에는 즉시 ${care.emergencyNumber} 신고가 필요한 별도 위험 신호가 적혀 있지 않습니다. 다만 갑자기 매우 심해지거나 평소와 다르게 이상하다고 느껴지면 바로 응급실로 가세요.`,
    departmentsTitle: '어느 진료과에 갈까요?',
    departmentsMany: '관련 질환을 많이 다루는 진료과 순으로 정렬했습니다',
    departmentsOne: (items: readonly string[]) => `${names(items)}에서 보통 방문하는 순서`,
    ctaTitle: '증상 확인 도구로 더 좁혀 보기',
    ctaNote: '통증 느낌과 동반 증상을 함께 선택해 어떤 질환과 가장 가까운지 확인해 보세요',
    soonTitle: '진료가 필요한 경우와 방문 시점',
    safetySources: '질환 이름이 적히지 않은 응급 신호는 이 사이트에 아직 수록되지 않은 원인을 다룹니다. 참고 출처: ',
  },
  department: {
    noConditions: '이 목록에는 현재 {department}와 연결된 질환이 없습니다.',
    role: {
      first: '먼저 방문하는 과',
      'after-emergency': '응급 진료 후 연계 전문과',
      alternative: '함께 고려할 수 있는 과',
      'when-severe': '통증이 심할 때 방문',
    },
    ledeOne: (total: number, items: readonly string[], _department: string) =>
      `이 사이트의 흔한 질환 ${total}가지 중 이 진료과 방문을 안내하는 질환은 ${names(items)}뿐입니다. 이 밖에도 여기에 실리지 않은 다양한 질환을 진료합니다.`,
    ledeMany: (total: number, n: number, firsts: number, _department: string) =>
      `이 사이트의 흔한 질환 ${total}가지 중 ${n}가지를 이 진료과에서 볼 수 있습니다.${firsts > 0 ? ` 그중 ${firsts}가지는 이곳에서 먼저 진료받을 수 있습니다.` : ''}`,
    order: (departments: readonly string[]) => `방문 순서: ${departments.join(' → ')}`,
    diseasesTitle: (department: string) => `${department}에서 다루는 흔한 질환`,
    examsTitle: '주요 검사',
    emergencyTitle: `이런 증상이 있으면 지금 바로 ${care.emergencyNumber}에 신고하세요`,
    skipClinicTitle: '외래를 기다리지 않고 즉시 119에 신고하거나 응급실로 가야 하는 경우',
    emergencyEmpty:
      `이 사이트에 수록된 해당 질환에는 즉시 ${care.emergencyNumber} 신고가 필요한 별도 위험 신호가 적혀 있지 않습니다. 다만 증상이 갑자기 악화되거나 이상하다고 느껴지면 바로 응급실로 가세요.`,
    alongsideTitle: '이 질환들을 함께 다루는 다른 진료과',
    emergencyLink: '응급실에서 다루는 질환 보기',
  },
  exam: {
    crumb: '검사',
    invasive: {
      label: '몸 안으로 기구 삽입',
      text: '내시경, 관(카테터), 바늘 같은 기구가 몸 안으로 들어가는 검사입니다. 검사 전 준비 사항과 위험성은 의사가 미리 설명해 줍니다.',
    },
    noninvasive: {
      label: '몸 안으로 기구를 넣지 않음',
      text: '몸 안으로 기구를 넣지 않는 검사입니다. 채혈, 전극 부착, 피부에 젤을 바르는 과정은 여기에 해당하지 않습니다.',
    },
    radiation: {
      label: '소량의 방사선 사용',
      text: '소량의 방사선에 노출되는 검사입니다. 임신 중이거나 임신 가능성이 있다면 검사 전에 반드시 의료진에게 알리세요.',
    },
    noRadiation: {
      label: '방사선 노출 없음',
      text: 'X선, CT, 방사성 의약품 등 방사선을 사용하지 않는 검사입니다.',
    },
    coverageOne: (total: number, items: readonly string[]) =>
      `이 사이트의 흔한 질환 ${total}가지 중 이 검사를 주요 검사로 다루는 질환은 ${names(items)}뿐입니다. 여기에 실리지 않은 다른 질환에도 사용됩니다.`,
    coverageMany: (total: number, n: number, firsts: number) =>
      `이 사이트의 흔한 질환 ${total}가지 중 ${n}가지에서 이 검사를 자주 사용하며${firsts ? `, 그중 ${firsts}가지는 보통 가장 먼저 시행합니다` : ''}.`,
    first: '보통 가장 먼저 하는 검사',
    others: (items: readonly string[]) => `함께 하는 다른 검사: ${labels(items) || '없음'}`,
    alongsideMeta: (items: readonly string[]) => `${names(items)} 확인 시 함께 시행`,
    diseasesTitle: '어떤 질환을 확인할 때 쓰나요?',
    symptomsIntro: '아래 증상이 있고 의사가 위 질환 중 하나를 의심할 때 이 검사를 권할 수 있습니다.',
    departmentsTitle: '이 검사를 의뢰하는 진료과',
    departmentsNote: '위 질환 중 이 검사를 의뢰하는 질환 수가 많은 진료과부터 표시합니다',
    alongsideTitle: '함께 자주 시행하는 검사',
  },
};
