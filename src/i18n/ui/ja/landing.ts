import care from '../../../content/i18n/ja/care.json' with { type: 'json' };
import { shortName } from '../../../lib/names';
import type { Dict } from '../types';
import { phoneAdvice } from './doctor';

const list = (items: readonly string[]) => items.join('、');
const names = (items: readonly string[]) => items.map(shortName).join('、');
const conditions = (n: number) => `${n}件の病気`;
const emergencyTitle = `すぐに対応が必要なサイン。突然の激痛、急な息苦しさ、片側の脱力、意識の異常、吐血・血便などは${care.emergencyNumber}番。救急外来と案内されている場合は直ちに受診してください`;

export const landing: Dict['landing'] = {
  list,
  labels: list,
  linkSep: (i: number) => (i === 0 ? '' : '、'),
  count: conditions,
  signs: {
    more: (n: number) => `ほか${n}件`,
    from: (items: readonly string[]) => `（${list(items)}）`,
  },
  derived: {
    before: (n: number) => (n === 1 ? 'このページは次の病気ページの情報をもとにまとめています：' : `このページは次の${n}件の病気ページの情報をもとにまとめています：`),
    link: (name: string) => `${shortName(name)}の出典`,
    after: (publishers: readonly string[]) => `。参考資料（主に英語）には${list(publishers)}などがあります。`,
  },
  usedFor: (items: readonly string[]) => `${names(items)}などを調べる検査`,
  symptomsTitle: 'これらの病気によくある症状',
  symptom: {
    crumb: '症状',
    aliases: (aliases: readonly string[]) => `別名・よくある言い方：${list(aliases)}`,
    answerOne: (symptom: string, items: readonly string[]) =>
      `本サイトに掲載している身近な病気のうち、${symptom}は主に${names(items)}でみられます。`,
    answerMany: (symptom: string, shown: readonly string[], total: number) =>
      `本サイトで取り上げている病気のうち、${names(shown)}${total > shown.length ? `など計${total}種類` : ''}で${shortName(symptom)}がみられることがあります。`,
    answerUrgent: (items: readonly string[]) => `このうち${names(items)}は、すぐに救急受診が必要になることがあります。`,
    viewer: (symptom: string, where: string) => `${symptom}が出やすい部位を示した3D人体図：${where}`,
    where: '症状が出やすい部位',
    diseasesTitle: '関係する可能性がある病気',
    introOne: (total: number, symptom: string, items: readonly string[]) =>
      `本サイトに掲載している${total}種類の身近な病気のうち、${symptom}を主な症状として挙げているのは${names(items)}のみです。未掲載の病気が原因になることもあるため、これだけで他の病気を否定するものではありません。`,
    introMany: (total: number, symptom: string, n: number) =>
      `本サイトに掲載している${total}種類の身近な病気のうち、${n}種類で${symptom}が起こることがあります。救急受診が必要な可能性がある病気を先に、同じ緊急度のものは名称順に並べています。`,
    departments: (items: readonly string[]) => `診療科：${list(items)}`,
    exams: (items: readonly string[]) => `主な検査：${list(items)}`,
    examsTitle: 'よく行われる検査',
    examsOne: (items: readonly string[]) => `${names(items)}でよく行われる検査です。検査の順番は症状や診察の結果によって変わります。`,
    examsMany: '関係する病気で多く使われる順に並べており、どの病気を調べる検査かも明記しています。実際に必要な検査は診察のうえで医師が判断します。',
    examMeta: (items: readonly string[], plain: string) => `${names(items)}を調べる際に使われます。${plain}`,
    painChip: (card: readonly string[], name: string) => `${card.join('、')}（${name}）`,
    feelTitle: (symptom: string) => `痛みの感じ方別に見る${shortName(symptom)}`,
    feelIntro: (symptom: string) =>
      `同じ${shortName(symptom)}でも感じ方によって考えられる病気は変わります。本サイトの各病気ページの記載をもとに分類しており、1つの病気が複数のグループに入ることもあります。感じ方はあくまで手がかりであり、診断は医師の診察によります。`,
    painTitle: '起こりうる痛みの感じ方',
    painIntro: 'タップすると3Dアニメーションで自分の痛みに近いか確認できます。',
    nearbyTitle: '一緒に起こりやすい症状',
    nearbyIntro: (symptom: string) => `${symptom}に加えて、これらの病気では次のような症状が伴うことがあります（共通して多い順）。`,
    emergencyTitle: '今すぐ救急受診が必要なサイン',
    emergencyEmpty: (_symptom: string) =>
      `突然の激痛、急な息苦しさ、意識の異常があれば、すぐに${care.emergencyNumber}番で救急車を呼んでください。${phoneAdvice}`,
    departmentsTitle: '受診する診療科',
    departmentsMany: '関係する病気を多く診る診療科の順に表示',
    departmentsOne: (items: readonly string[]) => `${names(items)}で検討する一般的な順番`,
    ctaTitle: '症状チェックでさらに絞り込む',
    ctaNote: '痛みの感じ方やほかに気になる症状を加えて、近い病気を確認できます',
    soonTitle: '早めの受診が必要なサイン（「今日中」「今すぐ」とある場合は、その時期に従ってください）',
    safetySources: '病名が書かれていない緊急サインは、本サイトでまだ扱っていない病気が原因の場合についての注意です。緊急サインの参考資料',
  },
  department: {
    noConditions: 'このサイトには現在、{department}に関連付けられた病気はありません。',
    role: {
      first: '最初に相談できる診療科',
      'after-emergency': '救急対応のあとに診る専門科',
      alternative: '別の選択肢となる診療科',
      'when-severe': '痛みが強いときに受診',
    },
    ledeOne: (total: number, items: readonly string[], _department: string) =>
      `本サイトに掲載している${total}種類の身近な病気のうち、この診療科を挙げているのは${names(items)}のみです。未掲載の病気も数多く診療しています。`,
    ledeMany: (total: number, n: number, firsts: number, _department: string) =>
      `本サイトに掲載している${total}種類の身近な病気のうち${n}種類がこの診療科が関わり、そのうち${firsts}種類では最初に相談できる診療科です。`,
    order: (departments: readonly string[]) => `受診・紹介の流れ：${departments.join(' → ')}`,
    diseasesTitle: (department: string) => `${department}で診る主な病気`,
    examsTitle: 'よく行われる検査',
    emergencyTitle,
    skipClinicTitle: emergencyTitle,
    emergencyEmpty:
      `突然の激痛、急な息苦しさ、意識の異常があれば、すぐに${care.emergencyNumber}番で救急車を呼んでください。${phoneAdvice}`,
    alongsideTitle: '同じ病気を診るほかの診療科',
    emergencyLink: '救急科で診る病気を見る',
  },
  exam: {
    crumb: '検査',
    invasive: {
      label: '体内に器具を入れる検査',
      text: '内視鏡、カテーテル、針などの器具を体内に入れます。検査前の準備やリスクについては事前に医師から説明があります。',
    },
    noninvasive: {
      label: '体内に器具を入れない検査',
      text: 'このサイトでは、採血、電極の貼り付け、皮膚にゼリーを塗ることだけでは「体内に器具を入れる検査」に分類していません。',
    },
    radiation: {
      label: '少量の放射線を使用',
      text: '少量の放射線による被ばくがあります。妊娠中または妊娠の可能性がある場合は、検査前に必ず医師へ伝えてください。',
    },
    noRadiation: {
      label: '放射線を使わない検査',
      text: 'X線、CT、放射性薬剤などの放射線は使用しません。',
    },
    coverageOne: (total: number, items: readonly string[]) =>
      `本サイトに掲載している${total}種類の身近な病気のうち、この検査を挙げているのは${names(items)}のみです。未掲載のほかの病気の検査にも使われます。`,
    coverageMany: (total: number, n: number, firsts: number) =>
      `本サイトに掲載している${total}種類の身近な病気のうち${n}種類でよく行われる検査です${firsts ? `（うち${firsts}種類のページでは先頭に掲載）` : ''}。`,
    first: '病気ページで先頭に掲載',
    others: (items: readonly string[]) => `ほかによく行われる検査：${list(items) || 'なし'}`,
    alongsideMeta: (items: readonly string[]) => `${names(items)}を調べるときに一緒に行うことが多い検査`,
    diseasesTitle: 'この検査で調べる主な病気',
    symptomsIntro: '次のような症状があり、上のいずれかの病気が疑われるときに、医師がこの検査を検討することがあります。',
    departmentsTitle: 'この検査を使う病気に関わる診療科',
    departmentsNote: 'この検査を掲載している関連の病気ページをもとに表示しています。',
    alongsideTitle: '一緒に行われることが多い検査',
  },
};
