import type { Dict } from '../types';

export const viewer: Dict['viewer'] = {
  toolbar: '3D人体モデルの操作',
  views: { label: '視点', front: '正面', back: '背面', side: '側面' },
  layers: {
    button: '表示レイヤー：皮膚・骨・臓器・神経・筋肉',
    panel: '表示するレイヤー',
    names: { skin: '皮膚', skeleton: '骨', organs: '臓器', nerves: '神経', muscles: '筋肉' },
  },
  sex: 'モデルの性別',
  press: '押す',
  pressLabel: (region: string) => `${region}を押す`,
  release: '離す',
  pause: 'アニメーションを一時停止',
  play: 'アニメーションを再生',
  loading: '人体モデルを読み込み中…',
  noWebgl: 'この端末では3Dモデルを表示できません。',
  loadFailed: '3Dモデルを読み込めませんでした。ページを再読み込みしてお試しください。',
};
