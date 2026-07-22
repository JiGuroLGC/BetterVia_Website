# CODEBUDDY.md

本文档为 CodeBuddy Code 在此仓库中工作时提供指引。

## 项目概述

**BetterVia** 是一款面向安卓浏览器 Via 的 Xposed 优化模块的推广落地页。纯静态单页应用（SPA），无框架、无构建工具。

- **产品：** BetterVia（Xposed 模块）— https://github.com/JiGuroLGC/BetterVia
- **网站：** 基于 GitHub Pages 托管的静态 SPA 落地页
- **语言：** 简体中文为主，繁体中文、English 支持

## 项目结构

```
BetterVia/
├── favicon.ico              # 网站图标
├── index.html               # 入口 — HTML 骨架、导航栏、移动端菜单
├── css/
│   └── style.css            # 全部 CSS（~1100 行）。CSS 自定义属性驱动明暗主题
├── js/
│   ├── app.js               # 应用壳：Hash 路由、主题切换、滚动行为、动画系统
│   └── pages.js             # 8 个页面的模板 & 渲染函数 + 共享工具
├── raw/
│   ├── changelog.json       # 更新日志数据，运行时 fetch() 加载
│   ├── useragreement_zh.html
│   ├── useragreement_tw.html
│   └── useragreement_en.html
└── CODEBUDDY.md
```

## 架构

### SPA 路由

`js/app.js:49-71` 中实现基于 Hash 的原生 SPA 路由。路由由 `js/pages.js` 中的页面对象定义（见 `ROUTES` 数组第 892 行）。每个页面对象包含 `path`、`title`、`render()` 和可选的 `onMount()`。

8 个页面：

| 路径 | 常量 | 说明 |
|------|------|------|
| `/` | `PageHome` | 首页：Hero 区、数据统计、特性卡片、FAQ 预览、CTA 下载板块 |
| `/features` | `PageFeatures` | 功能介绍：交替行布局，双屏截图 |
| `/install` | `PageInstall` | 安装指南：LSPosed / LSPatch 双方案、验证安装、注意事项 |
| `/faq` | `PageFaq` | 常见问题：手风琴展开 |
| `/download` | `PageDownload` | 发行渠道：渠道卡片、版本横幅、系统要求、安全提示 |
| `/changelog` | `PageChangelog` | 更新记录：从 `changelog.json` 渲染的时间线 |
| `/agreement` | `PageAgreement` | 用户协议：三语言切换标签 |
| `/credits` | `PageCredits` | 其他：鸣谢列表、许可证说明 |

### 动画系统（三层）

CSS 缓动曲线 `--ease-premium: cubic-bezier(0.22, 0.61, 0.36, 1)` 贯穿所有过渡。

- **第 1 层：容器淡入** — `#app` 容器初始 `opacity: 0`，路由导航完成后 JS 添加 `.is-loaded` 类，0.4s 过渡至可见，防止加载闪烁。
- **第 2 层：头部交错入场** — `startHeroReveal()` 选择 `.hero` / `.page-hero` 内的 `.animate-reveal` 元素，按 `idx × 80ms` 依次添加 `.is-revealed` 类。初始态：`opacity: 0; transform: translateY(20px); filter: blur(6px)`。
- **第 3 层：滚动模糊渐显** — `initScrollReveal()` 使用 IntersectionObserver（`threshold: 0.15`），页面加载后延迟 400ms 开始观察。`.scroll-reveal` 元素进入视口时添加 `.is-revealed`。根据元素标签名自动设置 `data-type` 属性（media / text / small-heading / list / code / large-heading / blockquote），CSS 据此差异化延迟时长。

### 主题系统（`js/app.js:14-41`）

- CSS 自定义属性驱动明暗双主题（`<html data-theme="light">` / `data-theme="dark"`）
- 偏好存储于 `localStorage` 键 `bettervia-theme`
- 未存储时回退到 `prefers-color-scheme` 媒体查询
- 主题切换时通过 `<body>` 上的 `.theme-anim` 类触发平滑过渡

### 数据加载

- `changelog.json` — 运行时 fetch，由 `PageChangelog.onMount()` 和 `PageDownload.onMount()`（通过 `fetchLatestVersion()`）加载
- 用户协议 — `raw/useragreement_*.html` 由 `PageAgreement.loadLang()` 加载，用 `DOMParser` 解析，提取 `#write` 内容
- 截图图片 — 通过 jsDelivr CDN 加载：`${CDN}xxx.png`（`CDN = https://cdn.jsdelivr.net/gh/JiGuroLGC/BetterVia/img/`）

### 共享工具函数（`js/pages.js:732-805`）

- `startCounters()` — IntersectionObserver 驱动的数字计数动画
- `bindFaq()` — FAQ 手风琴，控制 max-height 展开/收起
- `fetchLatestVersion(cb)` — 获取 changelog 并缓存，回调返回 `(version, date)`
- `renderFooter()` — 所有页面共享的页脚组件
- `shot(img, cls)` — 生成手机截图框（`.shot-frame`），支持主图和小图

### 关键 CSS 组件

- **手机截图框（`.shot-frame`）** — 圆角 + 内边距 + 渐变背景模拟手机边框，图片保持 `aspect-ratio: 315/660`。支持双屏并排（主图 230px，小图 180px），`aspect-ratio: 115/232` 保证外框比例一致。
- **卡片组件（`.feature-card` / `.channel-card` / `.tl-card`）** — 使用 `.scroll-reveal` 实现滚动渐显，通过 `.xxx.scroll-reveal` 组合选择器解决 transition 层叠冲突。
- **通知卡片（`.notice-card`）** — 左侧彩色边框标识（默认蓝色 `.accent`、黄色 `.warn`、红色 `.danger`）。桌面端竖版布局。
- **终端代码框（`.terminal`）** — 深色背景代码块，支持 `white-space: pre-wrap` 文本换行。
- **响应式断点** — 1024px（平板/移动端切换）、680px（小屏手机）。`@media (min-width: 1025px)` 用于桌面端专属样式。

## 开发

### 如何运行

纯静态站点，无构建步骤：

```bash
# 直接用浏览器打开
open index.html        # macOS
start index.html       # Windows
# 如需 fetch() 正常工作，需通过 HTTP 服务器运行：
python3 -m http.server 8000
```

### 无构建工具

- 无 package.json、无打包器、无转译器
- 两个 JS 文件使用 ES5 兼容的 IIFE 模式
- CSS 为单文件，无预处理器

### 开发流程

1. 直接编辑 HTML / CSS / JS 文件
2. 刷新浏览器查看变更
3. 如需测试 SPA 路由和 `raw/` 数据加载，必须通过 HTTP 服务器访问（`file://` 协议不支持 fetch()）

### 新增页面

1. 在 `js/pages.js` 中创建页面对象（含 `path`、`title`、`render()`、可选 `onMount()`）
2. 将页面常量添加到 `ROUTES` 数组末尾
3. 在 `index.html` 的 `.nav-menu` 和 `.mobile-menu-nav` 中添加导航链接

### 关键约定

- **无框架** — 所有渲染通过模板字面量拼接 HTML 字符串
- **无外部 CSS 库** — 所有样式自定义于 `style.css`
- **图片** — 新增截图需上传至 GitHub 仓库的 `img/` 目录，通过 CDN 引用（`${CDN}文件名.png`）
- **数据文件** — `raw/changelog.json` 是唯一的动态数据源
- **图标** — 所有 SVG 图标定义在 `pages.js` 的 `ICONS` 常量对象中
