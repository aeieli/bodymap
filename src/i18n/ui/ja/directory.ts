import care from '../../../content/i18n/ja/care.json' with { type: 'json' };
import type { Dict } from '../types';

export const directory: Dict['directory'] = {
  symptoms: {
    title: (n: number) => `よくある症状${n}選：考えられる病気と受診科`,
    description: (n: number) =>
      `頭痛・胸痛・腹痛・めまい・咳など${n}種類のよくある症状を一覧で紹介。考えられる病気、救急受診の目安、受診すべき診療科と主な検査をわかりやすく解説しています。`,
    heading: 'よくある症状',
    lede: (n: number) =>
      `日常の言葉でまとめた${n}種類のよくある症状です。気になる症状を開くと、考えられる病気、受診する診療科、主な検査、すぐに救急受診すべきサインを確認できます。`,
    hint: (shown: readonly string[], total: number) =>
      `${shown.join('、')}${total > shown.length ? ` など計${total}件` : ''}`,
  },
  departments: {
    title: (n: number) => `診療科一覧：${n}科で診る病気と受診の目安`,
    description: (n: number) =>
      `何科を受診すればよいか迷ったときに。${n}の診療科ごとに、主に診る病気、よくある症状、代表的な検査、119番で救急車を呼ぶべきサインをまとめました。`,
    lede: care.copy.directoryIntro,
    hint: (shown: readonly string[], total: number) =>
      `${total}種類の病気：${shown.join('、')}${total > shown.length ? ' など' : ''}`,
  },
  exams: {
    title: (n: number) => `病院の主な検査${n}選：調べる内容と手順`,
    description: (n: number) =>
      `血液検査・心電図・胸部レントゲン・超音波・胃カメラ・CT・MRIなど${n}種類の検査をやさしく解説。検査の進め方、わかること、被ばくの有無を確認できます。`,
    heading: '病院の主な検査',
    lede: 'それぞれの検査について、進め方と調べる内容を1文でまとめています。「体内に器具を入れる」とある検査は内視鏡・カテーテル・針などを用い、「放射線を使う」とある検査は少量の放射線被ばくを伴います。',
    invasive: '体内に器具を入れる',
    radiation: '放射線を使う',
  },
  diseases: {
    title: (n: number) => `よくある病気${n}選：診療科・痛み・緊急度別一覧`,
    description: (n: number) =>
      `${n}種類の身近な病気を、体の系統・診療科・痛みの感じ方・緊急度・家庭用機器でわかること別に整理。症状、受診科、主な検査と緊急サインをまとめて確認できます。`,
    heading: 'よくある病気一覧',
    lede: (n: number) => `${n}種類の身近な病気を、いろいろな切り口から探せます`,
    filter: '一覧を絞り込む',
    placeholder: 'この一覧を絞り込む（例：胸痛）',
    tabs: '並び替え・分類',
    system: {
      label: '体の系統',
    },
    department: {
      label: '診療科',
      hint: '診療科から病気を探せます。各ページには最初に相談できるクリニックと、必要に応じて関わる診療科を載せています。突然の激痛など緊急サインがあるときは119番へ。',
      emergencyNote: `緊急時は${care.emergencyNumber}番へ。救急外来で診察を受け、必要に応じて専門科に引き継がれます。`,
    },
    pain: {
      label: '痛みの感じ方',
      hint: '痛みの感じ方から探せます。小さな用語名をタップするとアニメーション解説を見られます。',
      card: (card: readonly string[]) => card.join('、'),
      term: (name: string) => `医学では「${name}」と呼ばれます`,
    },
    urgency: {
      label: '緊急度',
      hint: '同じ病気でも軽症から重症まで幅があり、受診先も変わります。各病気ページの緊急サインを目安にしてください。',
      emergencyNote: `緊急サインがある場合は、すぐに${care.emergencyNumber}番に電話して救急車を呼んでください。`,
    },
    device: {
      label: '家庭で測れるもの',
      hint: '家庭用機器やスマートウォッチが気づくきっかけになる病気です。機器の数値だけで診断はできません。',
      note: (direct: readonly string[], flags: readonly string[]) =>
        [direct.length ? `直接測定：${direct.join('、')}。` : '', flags.length ? `参考情報のみ：${flags.join('、')}。` : ''].filter(Boolean).join(''),
      term: '数値の目安を見る',
    },
    showAll: 'すべて表示',
    noneBefore: '一致する病気が見つかりませんでした。別の言葉で試すか、',
    noneLink: '症状から調べる',
    noneAfter: 'をご利用ください。',
    client: {
      count: '{n}件の病気',
      countOne: '{n}件の病気',
      hidden: '「{sex}」を選択中のため、{n}件の病気を非表示にしています',
      hiddenOne: '「{sex}」を選択中のため、{n}件の病気を非表示にしています',
    },
  },
};
