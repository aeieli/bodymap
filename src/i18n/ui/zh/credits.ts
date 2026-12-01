// The credits page: the 3D model's licence and every page's sources.
export const credits = {
  title: '版权与内容来源',
  description:
    '身体信号图鉴的三维人体模型来自 Z-Anatomy 和 BodyParts3D，这里列出许可与署名全文，以及每个疾病、疼痛术语和身体数值页面所参考的 NHS、默沙东诊疗手册等来源。',
  intro: '本站为医学科普，不能代替医生诊断。文字是本站根据下面的来源转述整理的，未经医生逐条审核前，请以医生的意见为准。',
  diseases: '疾病',
  /** The model paragraph, in the pieces around its three links: Z-Anatomy, CC BY-SA 4.0 and CC BY 4.0. */
  model: {
    before: '页面上的三维人体和动画片段改编自 ',
    authors: '（The libre 3D atlas of anatomy，作者 Gauthier Kervyn、Marcin Zielinski、Kousaku Okubo），以 ',
    geometry: ' 发布。原始几何数据来自 BodyParts3D, © The Database Center for Life Science（',
    citation: '）；Mitsuhashi N, et al. Nucleic Acids Res. 2009;37:D782-5。',
  },
  adapted:
    '本站只保留体表分区、骨骼、肌肉、部分内脏和周围神经，做了减面、坐标转换和压缩；疼痛动画片段由同一模型离线渲染。改编后的模型文件同样以 CC BY-SA 4.0 发布。',
  license: '许可与署名全文',
  software: '软件：three.js（MIT）、Draco 解码器（Apache-2.0）',
};
