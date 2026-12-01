// The 3D body viewer's own controls; the page passes the canvas label.
export const viewer = {
  toolbar: '三维人体控制',
  views: { label: '视角', front: '正面', back: '背面', side: '侧面' },
  layers: {
    button: '图层：皮肤、骨骼、器官、神经、肌肉',
    panel: '显示的图层',
    names: { skin: '皮肤', skeleton: '骨骼', organs: '器官', nerves: '神经', muscles: '肌肉' },
  },
  sex: '人体模型的性别',
  press: '按压',
  /** {region} is the place the press goes, already in the page's language. */
  pressLabel: (region: string) => `按压${region}`,
  release: '松开',
  pause: '暂停动画',
  play: '播放动画',
  loading: '正在载入人体模型…',
  noWebgl: '这台设备显示不了三维模型。',
  loadFailed: '三维模型没有载入成功，刷新页面再试一次。',
};
