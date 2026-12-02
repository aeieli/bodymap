import type { Dict } from '../types';

export const vital: Dict['vital'] = {
  list: (items) => items.join('、'),
  phrases: (items) => items.join('、'),
  feelings: (items) => items.join('、'),
  shortUnit: (unit) => unit.split(/[;；]/)[0]!.replace(/\s*[（(][^（）()]*[）)]$/, ''),
  measuresDirectly: (devices) => `直接測定：${devices}`,
  hintOnly: (devices) => `参考情報のみ：${devices}`,
  index: {
    title: '体の数値：血圧・心拍数・SpO2の正常範囲と目安',
    description:
      '血圧・心拍数・血中酸素（SpO2）・体温・血糖値の正常範囲と区分、異常値に伴うことがある症状、家庭用機器やスマートウォッチで測れる範囲をまとめました。',
    lede: '血圧が高いと自覚症状はある？スマートウォッチで気づける？',
    bandCount: (count) => `${count}つの区分`,
    bandTitle: (label, range) => `${label}：${range}`,
    bandHidden: (label, severity) => `${label}（${severity}）`,
  },
  page: {
    unit: (unit) => `単位：${unit}`,
    bands: '数値の区分と、各区分でみられることがある症状',
    bandsLabel: '区分を選ぶと、症状が出やすい部位が人体図に表示されます',
    devices: '測定や参考情報に使う機器',
    device: '機器',
    feature: 'できること',
    reading: '測定内容',
    caution: '注意点',
    direct: '直接測定',
    hint: '参考情報のみ',
    notes: '知っておきたいポイント',
    related: '関係する病気',
    viewerLabel: (name) => `3D人体図：${name}が選択中の区分にあるときに症状が出やすい部位`,
    feltIn: (where) => `症状が出やすい部位：${where}`,
    nothingFelt: 'この範囲では通常、自覚症状はありません',
    check: {
      heading: '自分の血圧をチェック',
      top: '上の血圧（収縮期血圧）',
      bottom: '下の血圧（拡張期血圧）',
      result: '{reading} の区分：{band}',
      split: '上と下で区分が異なる場合は、高い方の区分で判定します。',
      invalid: '数値を確認してください：整数で、上は60〜300、下は30〜200、上の数値が下より大きい必要があります。',
    },
  },
};
