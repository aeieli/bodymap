import type { Dict } from '../types';

export const credits: Dict['credits'] = {
  title: '著作権・出典一覧',
  description:
    'BodyMapの3D人体モデルはZ-AnatomyとBodyParts3Dをもとに改変しています。ライセンス全文とクレジット、厚生労働省、国内の学会、NHSやMSDマニュアルなど全ページの出典一覧です。',
  intro:
    '本サイトは一般的な健康情報であり、医師の診断に代わるものではありません。文章は以下の出典をもとに独自の言葉でまとめています。医師による全項目の監修が完了するまでは、必ず担当医の判断を優先してください。',
  diseases: '病気一覧',
  model: {
    before: '3D人体モデルとアニメーションは ',
    authors: '（Gauthier Kervyn、Marcin Zielinski、大久保公策によるフリーの3D解剖学アトラス、ライセンス：',
    geometry: '）をもとに改変しています。元の形状データは BodyParts3D、© ライフサイエンス統合データベースセンター（',
    citation: '）由来です（Mitsuhashi N, et al. Nucleic Acids Res. 2009;37:D782-5）。',
  },
  adapted:
    '皮膚の区分、骨、筋肉、一部の臓器と末梢神経のみを抽出し、ポリゴン数の削減・形式変換・圧縮を行いました。痛みのアニメーション動画も同じモデルから事前レンダリングしています。改変後のモデルファイルも CC BY-SA 4.0 で公開しています。',
  license: 'ライセンス全文とクレジット',
  software: '使用ソフトウェア：three.js（MIT）および Draco デコーダー（Apache-2.0）',
};
