import care from '../../../content/i18n/ja/care.json' with { type: 'json' };
import type { Dict } from '../types';

export const home: Dict['home'] = {
  title: 'どこが痛い？3D人体図で症状と原因を調べる',
  description:
    '3D人体図で気になる場所をタップするか、めまい・胸痛などの症状を入力。考えられる身近な病気、受診する診療科、主な検査、緊急サインをわかりやすく確認できます。',
  heading: { first: 'どこが痛みますか？', rest: '体のサインをわかりやすく確認' },
  lede: '人体図の気になる場所をタップするか、症状を入力してください。考えられる病気、最初の受診先、よく行われる検査がわかります。',
  search: { placeholder: '例：腹痛、めまい', label: '症状を入力', button: '検索' },
  popular: '症状の例',
  viewerLabel: '3D人体モデル。気になる部位をタップすると、その場所によくある病気が表示されます',
  regionLine: (names) => `この部位で考えられる主な病気：${names.join('、')}`,
  regionGo: '考えられる原因を見る →',
  hint: '人体図をタップすると、その部位のよくある病気がわかります',
  tip: '{name} · タップして調べる',
  missing: 'この部位はまだ登録されていません。別の場所をタップするか、上の検索欄に症状を入力してください。',
  symptomsHeading: 'よくある症状',
  allSymptoms: 'すべての症状を見る →',
  painCount: (n) => `${n}種類の痛みをすべて見る →`,
  vitalsLede: '血圧が高くても自覚症状がないことはある？スマートウォッチで気づける？',
  offReading: (label, feelings) => `${label}：${feelings.join('、')}。`,
  device: (name, measurement) => `${name}：${measurement === 'estimate' ? '推定値' : measurement === 'direct' ? '数値を直接測定' : '参考情報のみ'}`,
  emergencyHeading: `今すぐ${care.emergencyNumber}番で救急車を呼ぶサイン`,
};
