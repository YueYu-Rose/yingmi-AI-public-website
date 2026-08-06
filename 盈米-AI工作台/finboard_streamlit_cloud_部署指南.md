# finboard 部署到 Streamlit Cloud 图文指南

## 这是什么
finboard 是一个开源的实时 A 股看板（涨跌幅排行、资金流向、🐯龙虎榜、融资融券、自选股 K 线），纯 Python + Streamlit 写成。把它部署到 Streamlit Community Cloud 后，你会得到一个公开网址，任何人（包括 mentor）点开就能看实时数据——**你本机零安装**。

为什么选这个组合：finboard 不需要任何 API key、不依赖外部账号，Streamlit Cloud 对它零配置（自动认 `app.py` + `requirements.txt`），所以纯小白也能 5 分钟搞定。

## 前置条件
- 一个 GitHub 账号（没有就去 github.com 注册，免费）
- 能联网的浏览器

就这两样。不用装 Python、不用装 git、不用绑信用卡。

## 步骤（截图级）

### 步骤 1：把 finboard 复制到你的 GitHub
1. 打开 https://github.com/finvfamily/finboard
2. 右上角点 **Fork**（叉子图标）
3. 选你自己的账号 → 点 **Create fork**
4. 几秒后，仓库会出现在你账号下：`github.com/你的用户名/finboard`

> 为什么要 Fork：你部署的必须是"你自己账号下的仓库"，这样以后想改代码也方便。原仓库也能直接部署，但 Fork 更规范。

### 步骤 2：用 GitHub 登录 Streamlit Cloud
1. 打开 https://share.streamlit.io
2. 点 **Continue with GitHub**
3. 授权 Streamlit 访问你的仓库（点 Authorize streamlit）
4. 登录成功，进入 App 面板

### 步骤 3：新建应用，指向 finboard
1. 右上角点 **New app**（或 Create app）
2. Repository 选 `你的用户名/finboard`
3. Branch 选 `main`
4. Main file path 填 `app.py`（默认就是，确认一下）
5. 其他不动

### 步骤 4：点 Deploy，等它构建
1. 点底部 **Deploy**
2. 页面会显示日志：Cloning → Processing dependencies → Starting up
3. 约 1–3 分钟，看到 app 加载出来就成功了

### 步骤 5：拿到网址，发给 mentor
1. 部署成功后，浏览器地址栏就是公开网址，格式：`https://你的app名.streamlit.app`
2. 点 Share / 复制链接，发给 mentor 即可
3. 你以后随时访问这个网址就能看实时龙虎榜

## 重要注意事项（避免踩坑）
- **永久免费、无需信用卡**：Streamlit Cloud 免费层不会"trial expired"，不用绑卡。
- **7 天没访问会休眠**：首次打开慢约 30 秒（冷启动），之后正常。给 mentor 演示前自己先点开一次唤醒。
- **不能自定义域名**：免费层只能用 `xxx.streamlit.app` 子域，不能用你买的域名。要用自己域名需升级付费版（或换 Render/Vercel 挂你的 Python/前端项目）。
- **数据实时性**：龙虎榜是盘后数据（交易所约 16:15–17:30 披露），行情/资金流是盘中实时。产品表述上别写成"盘中实时龙虎榜"。
- **零密钥**：finboard 用 finshare 免费库，不需要你填任何 API key / Secret。

## 验证它真的在跑
打开网址后，应该能看到：
- 涨跌幅排行榜（红涨绿跌，A 股惯例）
- 资金流向
- 🐯 每日龙虎榜
- 融资融券、自选股 K 线

如果页面空白或报错，回 Streamlit Cloud 的 App 面板看日志（Manage app → Logs），通常是依赖没装好，重跑一次 Deploy 即可。
