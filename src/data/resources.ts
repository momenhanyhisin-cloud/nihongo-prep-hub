import type { IResourceGroup } from './types';

export const RESOURCES: IResourceGroup[] = [
  {
    title: '官方考试资源',
    desc: 'JLPT 主办方公开的样题与考试信息。完整历年真题集受版权保护，请购买正版《日本語能力試験 公式問題集》。',
    items: [
      { name: 'JLPT 官方网站', url: 'https://www.jlpt.jp/', desc: '日本国际交流基金会与日本国际教育支援协会主办。考试概要、各级认定标准、报名时间与考点信息的第一手来源。', tag: '官方' },
      { name: '官方试题集介绍（简体中文）', url: 'https://www.jlpt.jp/cn/samples/sampleindex.html', desc: '官方公开的各级试题样例与说明，可以了解 N1–N5 每个科目的题型、题量与计分方式。', tag: '官方样题' },
      { name: '官方例题挑战（繁体中文）', url: 'https://www.jlpt.jp/tw/samples/forlearners.html', desc: '按级别在线体验官方例题，做完可对照答案，适合第一次接触 JLPT 的学习者摸底。', tag: '在线练习' },
      { name: 'JLPT 中国报名（教育部考试院）', url: 'https://jlpt.neea.edu.cn/', desc: '中国大陆考区的官方报名网站。每年 7 月与 12 月两次考试，报名通常在考前约 3–4 个月开放，考位紧张需尽早抢报。', tag: '报名' },
    ],
  },
  {
    title: '听力与新闻泛听',
    desc: '用真实语料磨耳朵。建议每天 15 分钟：先盲听，再看原文，最后跟读。',
    items: [
      { name: 'NHK NEWS WEB EASY', url: 'https://news.web.nhk/news/easy/', desc: 'NHK 用简单日语写的新闻，全文标假名、附语音播报，语速慢。N4–N3 阶段最经典的泛听材料。', tag: '免费' },
      { name: 'NHK Easier', url: 'https://nhkeasier.com/', desc: '第三方辅助站，把 NHK Easy 新闻做成更适合学习的排版，可按日期浏览，方便做听写练习。', tag: '第三方' },
      { name: '本站听力练习', url: '', desc: '六个原创场景（便利店、课堂、订位、车站广播等），浏览器日语语音合成朗读，可调语速、逐句对照原文。注意：是合成音而非真人录音。', tag: '站内' },
    ],
  },
  {
    title: '视频课程与系统学习',
    desc: '官方机构制作的免费系统课程，质量远高于碎片化短视频。',
    items: [
      { name: 'エリンが挑戦！にほんごできます。', url: 'https://www.erin.jpf.go.jp/', desc: '国际交流基金制作的情景剧课程：留学生 Erin 在日本高中的生活。短剧＋语法讲解＋文化介绍，手机可看，无需注册。', tag: '免费视频' },
      { name: 'つながるひろがる にほんごでのくらし', url: 'https://tsunagarujp.mext.go.jp/', desc: '文部科学省的免费日语学习平台，按生活场景组织课程，覆盖假名入门到日常会话，配练习与文化专栏。', tag: '官方课程' },
      { name: 'エリンと挑戦！にほんごテスト（App）', url: 'https://www.apperin.jpf.go.jp/', desc: '国际交流基金的官方免费测试 App，用卡牌游戏、漫画和小测验巩固初级词汇表达，适合碎片时间刷题。', tag: '官方App' },
    ],
  },
  {
    title: '本站教材专区',
    desc: '站内已内置的教材资料，与你的课程进度一致。',
    items: [
      { name: '《新时代大学日语1》第3–12课', url: '', desc: '房颖、周异夫主编，上海外语教育出版社。本站教材页收录十课课文（假名＋罗马音＋中文对照）、生词表、语法与表达详解。', tag: '站内' },
      { name: '课程期末真题 128 题', url: '', desc: '2026-10-24 与 2026-11-17 两批课程考试真题已全量补全（含汉字读音题与教师订正说明），全部带假名、罗马音与逐题解析，在刷题页「教材真题」分组。', tag: '站内' },
    ],
  },
];
