# 像素级复制网页 & Vibe Coding 一致性 · 权威方法报告

> 整理时间：2026-07-24
> 适用场景：你这种「把官网某页面原样扒下来 + 用 AI 做类似页面/二级页」的需求，业界叫 **Web Cloning（网页克隆）+ Design System Replication（设计系统复刻）**。这两件事其实是两个阶段，分开做才靠谱。

---

## 先给结论（给你这种场景）

你这次做的「customer-eg 页面扒下来 → 二级页对齐」踩的每一个坑，业界都有对应的权威解法：

- **扒页面**：现代网站（React/Next.js + styled-components 这种）不能用「另存为」，必须用「真实渲染 + 运行时样式抽取」或 SingleFile 这种一键自包含工具。
- **对齐一致性**：AI 做页面会「瞎编 token、跨会话漂移」，唯一靠谱的解法是把设计令牌写成**一个文件（DESIGN.md / tokens）当唯一事实源**，每次生成前让 AI 读它。

下面展开。

---

## 一、像素级 copy 网页（所有，像素级别）

### 1.1 方法分两派，按网站类型选

**派 1：传统静态站（HTML 服务端渲染，CSS 是独立 .css 文件）**

| 方法 | 说明 | 缺点 |
|---|---|---|
| `wget --mirror` / HTTrack | 整站镜像、可离线 | **跑不了 JS**，遇到 SPA 直接空壳 |
| 浏览器「另存为 → 网页,仅 HTML」 | 只存外壳 | 样式/图片全丢 |
| DevTools「Copy outerHTML」+ 手动抽 CSS | 最细粒度 | 累、且抓不全整页 |

> 结论：纯静态站现在很少，且「看着像其实破了一堆」。一般不够用。

**派 2：现代站（SPA / React / Next.js / CSS-in-JS）—— 你这次就是这种**

- **最权威工具：SingleFile（开源浏览器扩展，Chrome/Firefox/Edge/Safari 都有，也有 CLI）**
  - 一键把整页（CSS / 图片 / 字体 / iframe）打包成**一个自包含 HTML**，离线双击就能看，和原页**像素一致**。
  - 这是「完整 + 离线 + 像素一致」三件事同时解决的业界标准方案。
  - CLI 版可批量、可脚本化（适合你以后批量扒多个页面）。
  - 官方：getsinglefile.com / GitHub: gildas-lormeau/SingleFile
- **但你这次要「二次加工」（把卡片链接改成本地二级页、加 tab 交互），所以用「无头浏览器渲染 + 样式抽取」更合适**：
  - Playwright / Puppeteer 真渲染页面 → 拿到的才是用户真正看到的终态。
  - **关键坑（权威资料没明说，但实战必踩）：CSS-in-JS（styled-components / emotion）的样式是 JS 运行时注入到 `<style>` 的 CSSOM 里**，不在 HTML 源码 textContent，也不在静态 .css 文件里。必须遍历 `document.styleSheets[i].cssRules` 才能抽到（这正是你上次扒 customer-eg 能成功的核心）。
  - **跨域 `<link>` 样式表读不了 cssRules（CORS 限制）**，要单独下载 .css 文件再内联。
  - 字体/图片要离线一致，得 base64 内联或本地化。

> **对你为什么有用**：SingleFile 适合「纯存档/给别人看」；你这种「要改链接、加交互、做二级页」必须用渲染+抽取法，否则样式永远对不齐（你上次一开始就是这么栽的）。

### 1.2 怎么确认「真的」像素级（校验）

- **截图比对**：同视口 Playwright `page.screenshot()`，和官方截图并排/像素 diff。
- **computed style 逐项复测**：字号 ±1px、间距 ±2px、颜色精确匹配（这是下一节 vibe coding 也要用的硬校验）。

---

## 二、Vibe Coding 时确保组件和原页面一致

### 2.1 问题根源（权威共识，非我编造）

AI 没有「设计记忆」，会：
1. **编造 token** —— 链接蓝色今天 `#2563EB`、明天 `#1D4ED8`，各自「合理」但加起来不一致；
2. **跨 session 漂移** —— 新开一个对话，AI 从零开始猜，上一轮的 200 个视觉决策全忘；
3. **读不懂设计意图** —— 它能 `import Button`，但不知道「什么时候用哪个、间距多少、怎么组合」。

vibecoder.me 引用的 2025 研究：**600 个 vibe coded app，有设计系统的 UI 一致性比没有的高 67%**。

### 2.2 四个权威做法

**① DESIGN.md / 令牌文档 = 唯一事实源**（dev.to GeekyAnts、hvpandya.com、xmsumi.com 一致结论）
- 把颜色 / 字体 / 间距写成一个文件，AI 每次生成前读它，不靠猜。
- 放进版本控制，在 CLAUDE.md / 项目说明里指向它。
- 规格要**小而聚焦**（<200 行），具体胜过完整。

**② W3C DTCG Design Tokens 规范 2025.10（首个稳定版，已发布）**
- 设计令牌的**行业标准格式**（JSON，`.tokens` / `.tokens.json`）。
- Figma / Style Dictionary / Tokens Studio / Penpot / Supernova 等已支持或正在实现。
- 这是「为什么 token 要这么组织、要有类型/别名/分组」的权威依据。
- 官方：designtokens.org/TR/2025.10/format/

**③ 实测 computed style，禁止目测**
- 和抓取层的校验一致。AI 一旦「目测估算」就会漂移，必须量真实渲染值。
- 这条正好对应我帮你优化过的 `replicate-web-design-system` skill 的核心约束。

**④ 闭环三动作**（vibecoder.me 总结的 AI 设计系统有效模式）
1. **Prompt 引用 spec** —— 生成前让 AI 读 DESIGN.md / tokens；
2. **组件优先** —— 复用现有组件，只有真没才新建；
3. **输出校验** —— 用截图 / computed style 比对 spec，不合格主动修正。

**⑤ 治理层**：谁决定改 token、走 PR review，防止「建了不用」。

> **对你为什么有用**：你现在 `prototype-native/styles.css` 已经有一套不错的令牌雏形（主蓝 `#1b88ee`、间距刻度 `--space-1..8`）。把它抽成 DESIGN.md，以后让 AI 改任意页面前先读它，就能保证「所有页面像同一个团队做的」，不用每次手动调。

---

## 三、给你的一条可落地流水线

```
1. 抓取层（本报告的「一」）
   SingleFile 一键存档  OR  Playwright 渲染 + 抽取 CSSOM 样式（要二次加工时）
        ↓
2. 提取令牌层（关键衔接）
   用 computed style 实测 → 产出 token 表（颜色/字号/间距/圆角/字体栈）
        ↓
3. 复刻/对齐层（vibe coding 一致性）
   把 token 写成 DESIGN.md，AI 每次生成前读 → 组件优先 → 截图/computed style 校验
```

你之前的 `replicate-web-design-system` skill 只覆盖了第 3 层，缺第 1、2 层（怎么把真网页原样扒下来并抽出令牌）。建议把它升级成完整流水线。

---

## 四、权威来源清单（备查）

- SingleFile 官方：https://www.getsinglefile.com/ ｜ GitHub: gildas-lormeau/SingleFile
- W3C DTCG Design Tokens 规范 2025.10：https://www.designtokens.org/TR/2025.10/format/
- DESIGN.md 解决 vibe coding 失忆：https://dev.to/geekyants/your-vibe-code-has-no-memory-designmd-fixes-that-1jm3
- 让 LLM 用上设计系统：http://www.hvpandya.com/llm-design-systems
- Vibe Coded App 设计系统深潜：http://blog.vibecoder.me/design-systems-vibe-coded-apps-deep-dive
- 像素级克隆工具对比（CopyWeb / same.new / v0）：https://m.aitntnews.com/newDetail.html?newId=15114
- 网站克隆方法综述（Hostinger）：https://www.hostinger.co.uk/tutorials/clone-website
