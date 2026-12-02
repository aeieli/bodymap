import type { Dict } from '../types';

export const pain: Dict['pain'] = {
  card: (parts) => parts.join('、'),
  firstSentence: (text) => {
    const first = text.split('。')[0]!;
    return /[。！？]$/.test(first) ? first : `${first}。`;
  },
  doctorsCall: (term) => `医学では「${term}」`,
  navLabel: '痛みの用語',
  index: {
    title: '痛み辞典：放散痛・疝痛・関連痛などの違いを解説',
    description: (count) =>
      `医師がよく使う放散痛・関連痛・疝痛・反跳痛とはどんな痛み？${count}種類の痛み用語を3D人体アニメーションとわかりやすい言葉で解説し、よくある病気も紹介します。`,
    lede: (count) => `医師が言う「放散痛」「疝痛」「反跳痛」とはどんな痛み？${count}種類の用語を3Dアニメーションと平易な言葉で解説します。`,
    diseaseCount: (count) => `本サイトの${count}種類の病気でみられる痛み`,
  },
  page: {
    viewerLabel: (term, card) => `${term}の3Dアニメーション：${card}`,
    legendPain: '痛みを感じる場所',
    legendSource: '原因となっている臓器',
    variants: 'よくあるパターン',
    hints: {
      tender: 'モデル上の光る丸を押し続けるか、左下の「押す」ボタンを使ってみてください',
      rebound: '丸を押してから離すと、離した瞬間にさらに明るく光ります。これが反跳痛です',
      referred: '紫色が実際に原因のある臓器、オレンジ色が痛みを感じる場所です',
    },
    mechanism: 'なぜそう痛むのか',
    seenIn: 'よくある病気',
    confusable: (term, other) => `${term}と${other}の違い`,
    confusableMore: (others) => `表では、混同されやすい${others.join('や')}とも比較しています。`,
    compareColumn: '比較項目',
    feelsLike: '痛みの感じ方',
    whatItIs: '特徴',
    example: '身近な例',
  },
};
