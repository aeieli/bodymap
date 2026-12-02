import type { Dict } from '../types';

export const home: Dict['home'] = {
  title: 'どこが痛い？3D人体図で症状と原因を調べる',
  description:
    '3D人体図で気になる場所をタップするか、めまい・胸痛などの症状を入力。考えられる身近な病気、受診する診療科、主な検査、緊急サインをわかりやすく確認できます。',
  heading: { first: 'どこが痛みますか？', rest: '体のサインをわかりやすく確認' },
  lede: '人体図の気になる場所をタップするか、症状を入力してください。考えられる病気、受診する診療科、よく行われる検査がわかります。',
  search: { placeholder: '例：腹痛、めまい', label: '症状を入力', button: '検索' },
  popular: 'よく調べられている症状',
  viewerLabel: '3D人体モデル。気になる部位をタップすると、その場所によくある病気が表示されます',
  regionLine: (names) => `この部位で考えられる主な病気：${names.join('、')}`,
  regionGo: '考えられる原因を見る →',
  hint: '人体図をタップすると、その部位のよくある病気がわかります',
  tip: '{name} · タップして調べる',
  missing: 'この部位はまだ登録されていません。別の場所をタップするか、上の検索欄に症状を入力してください。',
  symptomsHeading: 'よくある症状',
  allSymptoms: 'すべての症状を見る →',
  painCount: (n) => `${n}種類の痛みをすべて見る →`,
  vitalsLede: '血圧が高いとどんな症状が出る？スマートウォッチで気づける？',
  offReading: (label, feelings) => `${label}：${feelings.join('、')}。`,
  device: (name, direct) => `${name}：${direct ? '数値を直接測定' : '通知のみ（数値は非表示）'}`,
  emergencyHeading: '調べる前に、今すぐ救急受診または119番（救急車）が必要なサイン',
};
