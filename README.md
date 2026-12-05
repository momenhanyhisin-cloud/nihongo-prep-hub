# 言葉学堂 · N1–N5 日语备考助手

[![ci](https://github.com/momenhanyhisin-cloud/nihongo-prep-hub/actions/workflows/ci.yml/badge.svg)](https://github.com/momenhanyhisin-cloud/nihongo-prep-hub/actions/workflows/ci.yml)

ことば学堂 —— 从 N5 到 N1 的一站式日语备考网站：刷真题、练听力、学语法、读教材、了解日本风土人情。

以《新时代大学日语1》（房颖主编，上海外语教育出版社，2021）第 3–12 课的课程资料为地基，向 JLPT 全级别延伸。

## 功能

| 页面 | 内容 |
|------|------|
| 首页 | 五级修炼路径、学习统计、各模块入口 |
| 刷真题 | N1–N5 分级练习（34 题，仿真模拟卷）＋教材真题 128 题（2026-10-24 / 2026-11-17 两批全量补全，含汉字读音题）；错题本、正确率统计 |
| 练听力 | 6 个原创听力场景（N5–N2），浏览器日语 TTS 逐句朗读，可调速、可隐藏原文 |
| 学语法 | 32 条 JLPT 分级语法 ＋ 教材 36 条重点解说，例句均含假名 / 罗马音 / 中文 |
| 教材 | 《新时代大学日语1》第 3–12 课：课文逐句对照、398 词条单词表、词语用法、日常用语 |
| 日本文化 | 茶道、花见、祭、温泉、礼仪、和食 6 个专题，附文化词表 |
| 备考资源 | JLPT 官方信息、学习工具与听力材料入口＋大学日语精品教材库（8 套系列：新时代大学日语 / 新编日语 / 日语综合教程 / 综合日语 / 新大学日语系列 / 大家的日语 / 标准日本语 / 新编日语教程，分册 ISBN 与核验出处可展开查看） |

所有日语句子（含题干与选项）均标注假名与罗马音。刷题遵循「先出题、后对答案」。

## 本地运行

```bash
npm install
npm run dev
```

## 构建与部署

```bash
npm run build
```

仓库自带 GitHub Actions 工作流（`.github/workflows/deploy.yml`）：推送到 `main` 后自动构建并发布到 GitHub Pages。首次使用需在仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。

另有 `ci.yml`：每次 push 自动跑 typecheck、ESLint、构建，并对教材 JSON 数据做 sha256 完整性校验。

## 数据说明

- 教材课文、单词、语法解说与 128 道真题来自课程教材与课件整理，其中 5 处课件原题有误，已按日语语法订正并在解析中标注；汉字读音题的干扰项为整理时按读音规则补配（正确读音不变），个别两可题以 ⚠️ 注明并建议以老师答案为准。
- JLPT 各级练习为**仿真模拟题**（官方不公开真题），按各级考纲题型与难度编写。
- 听力为原创脚本，由浏览器 `speechSynthesis` 日语语音合成朗读，非真人录音；需浏览器支持日语语音。
- 合格分数线等考试信息引自 JLPT 官方（jlpt.jp）。
- 教材库书名、主编、ISBN 经出版社官网、国家出版发行信息平台或高校馆藏书目核验，每套系列卡片内附出处链接；未核验分册只列系列构成，不列书号。
- 学习记录（错题本、统计）保存在浏览器 localStorage，换设备不共享。
- 教材 JSON（`src/data/textbook-*.json`）由 CI 做 sha256 校验；修改数据后需同步重新生成 `SHA256SUMS`。

## 技术栈

React 19 + TypeScript + Vite + Tailwind CSS v4 + shadcn/ui + react-router。插画以 base64 内嵌于 `src/assets/images/`，仓库克隆后无需额外素材即可运行。
