import care from '../../../content/i18n/ja/care.json' with { type: 'json' };
import type { Dict } from '../types';

export const site: Dict['site'] = {
  description: "BodyMapはSafafishの健康情報サイトです。3Dの人体で、症状や痛み、よく行われる検査をわかりやすく説明します。",
  home: 'ホーム',
  mainNav: 'メインナビゲーション',
  menuNav: 'メインナビゲーション（メニュー）',
  menu: 'メニュー',
  openMenu: 'メニューを開く',
  closeMenu: 'メニューを閉じる',
  search: {
    label: '症状や病気を検索',
    placeholder: '症状・病気を検索',
    menuPlaceholder: '症状を入力（例：右下腹部の痛み）',
    results: '検索結果',
    kinds: { symptom: '症状', disease: '病気', pain: '痛み辞典' },
    empty: '「{text}」は見つかりませんでした。どのあたりに症状がありますか？「右下腹部の痛み」のように部位を添えて検索するか、人体図でその部位を選んでください。',
    unavailable: '検索を一時的に利用できません。もう一度お試しください。',
    bloodPressure: '血圧 {reading} · 診察室血圧（高血圧の区分）：{band}。低血圧の危険度は判定できません。普段より著しく低く、意識がおかしい、失神した場合は119番。',
  },
  links: {
    symptoms: 'よくある症状',
    departments: '診療科',
    exams: '主な検査',
    diseases: 'よくある病気',
    about: 'このサイトについて',
    credits: '出典・ライセンス',
  },
  footer: {
    note: care.copy.footer.replace('{emergencyNumber}', care.emergencyNumber),
    nav: 'フッターナビゲーション',
  },
  tabs: { label: '下部ナビゲーション', home: 'ホーム', symptom: '症状', disease: '病気', pain: '痛み', vital: '数値' },
  credits: {
    button: '著作権・出典',
    close: '閉じる',
    modelHeading: '3D人体モデル',
    modelText:
      'Z-Anatomy（CC BY-SA 4.0）をもとに改変。元の形状データは BodyParts3D © DBCLS（CC BY 4.0）です。部位の選定、ポリゴン削減、形式変換を行っています。',
    textHeading: '文章',
    textText: '出典をもとに独自の文章でまとめています。各ページの参考資料は「出典・ライセンス」ページに一覧表示しています。',
    license: 'ライセンス全文',
    sources: '出典一覧',
  },
  crumbs: 'パンくずリスト',
  trust: {
    updated: '最終更新：',
    reviewedBy: (name: string, credential: string) => `監修：${name}（${credential}）、`,
    notReviewed: '医師による監修はまだ完了していません',
    method: '記事の作成方針',
    date: (iso: string) => {
      const [y, m, d] = iso.split('-').map(Number);
      return `${y}年${m}月${d}日`;
    },
  },
  sources: {
    heading: '参考資料（英語ページを含みます）',
    line: (shown: readonly string[], total: number) =>
      `このページの参考資料：${shown.join('、')}${total > shown.length ? ` など計${total}件` : ''}。`,
    all: 'このページの参考資料をすべて見る',
  },
  language: {
    label: '言語',
    switchTo: '言語を切り替える',
  },
  notFound: {
    title: 'ページが見つかりません',
    description:
      'お探しのアドレスにはページがありません。BodyMapでは3D人体図から気になる部位や症状ごとの病気、受診すべき診療科、主な検査を調べられます。',
    before: 'お探しのアドレスにはページがありません。',
    home: 'トップページに戻る',
    middle: 'か、',
    finder: '症状から調べる',
    after: 'をご利用ください。',
  },
};
