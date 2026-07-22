/* =========================================================
   BetterVia 官网 — 页面模板与渲染函数
   每个页面对应一个 render 函数，返回 HTML 字符串
   ========================================================= */

const CDN = 'https://cdn.jsdelivr.net/gh/JiGuroLGC/BetterVia/img/';
const GITHUB = 'https://github.com/JiGuroLGC/BetterVia';

/* ---------- 通用 SVG 图标 ---------- */
const ICONS = {
  unlock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></svg>',
  palette: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>',
  code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
  droplet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
  zap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
  download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>',
  chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
  cpu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>',
  eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
  layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/></svg>',
  cookie: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5"/><path d="M8.5 8.5v.01"/><path d="M16 15.5v.01"/><path d="M12 12v.01"/><path d="M11 17v.01"/><path d="M7 14v.01"/></svg>',
  grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>',
  terminal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
  git: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>',
  tag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.83z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>',
  box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>',
  cloud: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>',
  alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
  smartphone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>',
  refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>',
  fingerprint: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12C2 6.5 6.5 2 12 2a10 10 0 0 1 8 4"/><path d="M5 19.5C5.5 18 6 15 6 12c0-.7.12-1.37.34-2"/><path d="M17.29 21.02c.12-.6.43-2.3.5-3.02"/><path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"/><path d="M8.65 22c.21-.66.45-1.32.57-2"/><path d="M14 13.12c0 2.38 0 6.38-1 8.88"/><path d="M2 16h.01"/><path d="M21.8 16c.2-2 .131-5.354 0-6"/><path d="M9 6.8a6 6 0 0 1 9 5.2v2"/></svg>'
};

/* 手机截图 frame */
function shot(img, cls = '') {
  return `<div class="shot-frame ${cls}"><img src="${CDN}${img}" alt="BetterVia 截图" loading="lazy"></div>`;
}

/* =========================================================
   页面 1：首页
   ========================================================= */
const PageHome = {
  path: '/',
  title: 'BetterVia — 让 Via 变得更好',
  render() {
    const features = [
      { icon: ICONS.unlock, g: 'g1', t: '解除白名单限制', d: '绕过 Via 内置的资源嗅探、广告拦截和脚本白名单限制，让功能在所有网站上完整生效。' },
      { icon: ICONS.palette, g: 'g2', t: '一键主题更换', d: '内置丰富的主题库，支持一键切换；更有主题编辑器，让你自由定制独一无二的浏览风格。' },
      { icon: ICONS.code, g: 'g3', t: '脚本大全', d: '汇聚海量实用浏览器脚本，一键安装、即开即用，大幅拓展 Via 的功能边界。' },
      { icon: ICONS.droplet, g: 'g4', t: '莫奈取色', d: '莫奈时刻动态取色，让浏览器 UI 随壁纸与主题自动变化，浑然天成。' },
      { icon: ICONS.lock, g: 'g5', t: '隐私锁', d: '为 Via 加上一道安全锁，配合超级隐身、截屏防护，全方位守护个人隐私。' },
      { icon: ICONS.zap, g: 'g6', t: '更多增强', d: '广告规则下载、Cookie 管理、护眼模式、视频倍速、老板手势、用户沙箱……持续进化。' },
    ];

    return `
    <div class="page">
      <!-- Hero -->
      <section class="hero">
        <div class="hero-bg">
          <div class="hero-orb hero-orb-1"></div>
          <div class="hero-orb hero-orb-2"></div>
          <div class="hero-orb hero-orb-3"></div>
        </div>
        <div class="container">
          <div class="hero-grid">
            <div class="hero-text">
              <div class="hero-badge animate-reveal"><span class="dot"></span>最新版本 v<span id="heroVersion">2.1.0</span> 现已发布</div>
              <h1 class="hero-title animate-reveal" data-delay="1"><span class="grad-text">BetterVia</span></h1>
              <div class="hero-subtitle animate-reveal" data-delay="2">让 Via 变得更好</div>
              <p class="hero-desc animate-reveal" data-delay="3">
                一款针对安卓浏览器 <strong>Via</strong> 的 Xposed 优化模块。
                解除限制、主题美化、隐私守护、效率增强 —
                支持 <strong>LSPosed / LSPatch</strong>，适配 Android 5 ~ 17。
              </p>
              <div class="hero-cta animate-reveal" data-delay="4">
                <a href="#/download" class="btn btn-primary btn-lg">${ICONS.download}立即下载</a>
                <a href="#/install" class="btn btn-ghost btn-lg">${ICONS.book}安装指南</a>
              </div>
              <div class="hero-stats-row animate-reveal" data-delay="4">
                <div class="hero-stat"><span class="hero-stat-value">1.2K+</span><span class="hero-stat-label">GitHub Stars</span></div>
                <div class="hero-stat"><span class="hero-stat-value">13+</span><span class="hero-stat-label">核心功能</span></div>
                <div class="hero-stat"><span class="hero-stat-value">V6.6.0+</span><span class="hero-stat-label">支持版本</span></div>
              </div>
              <div class="hero-meta animate-reveal" data-delay="5">
                <span class="hero-meta-item">${ICONS.shield}完全免费</span>
                <span class="hero-meta-item">${ICONS.globe}简 / 繁 / EN 三语</span>
                <span class="hero-meta-item">${ICONS.check}Via (CN / GP)</span>
              </div>
            </div>
            <div class="hero-visual animate-reveal" data-delay="2">
              <div class="phone-tilt">
                <div class="phone">
                  <div class="phone-glow"></div>
                  <div class="phone-screen">
                    <img src="${CDN}main.png" alt="BetterVia 主界面" fetchpriority="high">
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 数据统计 -->
      <section class="stats">
        <div class="container">
          <div class="stats-card scroll-reveal">
            <div class="stat-item"><div class="stat-num"><span class="count" data-target="1200" data-suffix="+">0</span></div><div class="stat-label">GitHub Stars</div></div>
            <div class="stat-item"><div class="stat-num"><span class="count" data-target="32000" data-suffix="+">0</span></div><div class="stat-label">总下载量</div></div>
            <div class="stat-item"><div class="stat-num"><span class="count" data-target="16" data-suffix="+">0</span></div><div class="stat-label">核心功能</div></div>
            <div class="stat-item"><div class="stat-num">V6.6.0<span style="font-size:.55em;font-weight:700">+</span></div><div class="stat-label">支持 Via 版本</div></div>
          </div>
        </div>
      </section>

      <!-- 核心特性 -->
      <section class="section">
        <div class="container">
          <div class="section-head scroll-reveal">
            <span class="section-tag">核心特性</span>
            <h2 class="section-title">为 Via 注入<span class="grad-text">超能力</span></h2>
            <p class="section-desc">从解除限制到界面美化，从隐私守护到效率提升，一应俱全。</p>
          </div>
          <div class="feature-grid">
            ${features.map((f, i) => `
              <div class="feature-card scroll-reveal" data-delay="${(i % 3) + 1}">
                <div class="feature-icon ${f.g}">${f.icon}</div>
                <h3>${f.t}</h3>
                <p>${f.d}</p>
              </div>`).join('')}
          </div>
        </div>
      </section>

      <!-- 快速安装 -->
      <section class="section" style="background:var(--bg-soft);border-top:1px solid var(--border);border-bottom:1px solid var(--border);">
        <div class="container">
          <div class="install-preview-grid">
            <div class="scroll-reveal">
              <span class="section-tag">快速部署</span>
              <h2 class="section-title" style="margin-bottom:12px;">三步上手</h2>
              <p class="section-desc" style="margin-bottom:24px;">无论你的设备是否已 Root，都有对应的安装方案。</p>
              <div class="steps">
                <div class="step-item">
                  <div class="step-num">1</div>
                  <div><h4>准备环境</h4><p>已 Root 设备安装 LSPosed；免 Root 设备使用 LSPatch 修补 Via。</p></div>
                </div>
                <div class="step-item">
                  <div class="step-num">2</div>
                  <div><h4>安装模块</h4><p>下载 BetterVia 安装包，在模块管理器中启用并勾选 Via 作用域。</p></div>
                </div>
                <div class="step-item">
                  <div class="step-num">3</div>
                  <div><h4>开始享用</h4><p>打开 Via，进入设置即可看到 BetterVia 入口，进行专属设置。</p></div>
                </div>
              </div>
              <div style="margin-top:28px;">
                <a href="#/install" class="btn btn-primary">${ICONS.arrow}查看完整安装指南</a>
              </div>
            </div>
            <div class="scroll-reveal" data-delay="2">
              <div class="terminal">
                <div class="terminal-bar">
                  <span class="terminal-dot r"></span><span class="terminal-dot y"></span><span class="terminal-dot g"></span>
                  <span class="terminal-title">bettervia — quick start</span>
                </div>
                <div class="terminal-body"><span class="c-comment"># 1. 安装 LSPosed 框架 (Zygisk)</span>
<span class="c-prompt">$</span> <span class="c-cmd">magisk --install-module "LSPosed-v1.9.3.zip"</span>

<span class="c-comment"># 2. 安装 BetterVia 模块</span>
<span class="c-prompt">$</span> <span class="c-cmd">adb install "BetterVia-v3.x.x.apk"</span>

<span class="c-comment"># 3. 启用模块并勾选作用域</span>
<span class="c-cmd">→ LSPosed Manager &gt; 模块 &gt; BetterVia</span>
<span class="c-cmd">→ 勾选 "mark.via" 或 "mark.via.gp"</span>

<span class="c-comment"># 4. 重启设备或作用域应用</span>
<span class="c-ok">✓ 强制停止 Via 并重新打开</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 常见问题预览 -->
      <section class="section">
        <div class="container">
          <div class="section-head scroll-reveal">
            <span class="section-tag">常见问题</span>
            <h2 class="section-title">答疑解惑</h2>
          </div>
          <div class="faq-list scroll-reveal" data-delay="1">
            ${this.faqItem('为什么 BetterVia 没有在我的设备上正常运行？',
              'BetterVia 在 Android 5~17 系统均测试成功，请确保您的<span class="hl">安卓版本不要过低或过高</span>。若仍无法正常运行，可能是暂未适配您的设备或 CPU 架构，欢迎向我们提交反馈，静待下一个版本的更新升级。')}
            ${this.faqItem('提示“安全检测异常”或“模块不合法”怎么办？',
              '您触发了 BetterVia 的<span class="hl">完整性校验</span>（签名校验等），说明极大可能下载的是盗版软件。若更新时触发，只需<span class="hl">清空软件的所有存储</span>后再次打开即可。新版本还引入了“安全修复”模式：授予模块 Root 或文件读取权限，在主页菜单中找到“安全修复”选项点击即可解除限制。')}
            ${this.faqItem('特殊区域用户无法下载怎么办？',
              '我们为您准备了<span class="hl">备用下载链接</span>，保证与发行版完全一致；同时在 Gitee 等开源社区也有仓库。请前往<a href="#/download" class="hl">发行渠道</a>页面，选择其他渠道下载。')}
          </div>
          <div style="text-align:center;margin-top:32px;" class="scroll-reveal" data-delay="2">
            <a href="#/faq" class="btn btn-ghost">查看全部常见问题${ICONS.arrow}</a>
          </div>
        </div>
      </section>

      <section class="cta-section scroll-reveal">
        <div class="container">
          <div class="cta-content">
            <h2>准备好让 Via 更强大了吗？</h2>
            <p>完全免费，持续更新，只为更好的浏览体验。</p>
            <a href="#/download" class="btn btn-primary btn-lg">${ICONS.download}免费下载 BetterVia</a>
          </div>
        </div>
      </section>

      ${renderFooter()}
    </div>`;
  },
  faqItem(q, a) {
    return `<div class="faq-item">
      <button class="faq-q">${q}<span class="faq-arrow">${ICONS.chevron}</span></button>
      <div class="faq-a"><div class="faq-a-inner">${a}</div></div>
    </div>`;
  },
  onMount() {
    startCounters();
    bindFaq();
    fetchLatestVersion(v => {
      const el = document.getElementById('heroVersion');
      if (el && v) el.textContent = v;
    });
  }
};

/* =========================================================
   页面 2：功能介绍
   ========================================================= */
const PageFeatures = {
  path: '/features',
  title: '功能介绍 — BetterVia',
  render() {
    const rows = [
      { icon: ICONS.unlock, g: 'g1', t: '解除白名单限制', img: 'settings.png',
        d: ['Via 内置的资源嗅探白名单、广告拦截白名单、脚本白名单限制了浏览器在部分网站的功能。BetterVia 从根源绕过限制，让所有网站都能使用嗅探、拦截与脚本。摆脱桎梏，做回自己。'],
        tags: ['资源嗅探', '广告拦截', '浏览器脚本'] },
      { icon: ICONS.palette, g: 'g2', t: '一键主题更换', img: 'theme.png', img2: 'editer.png',
        d: ['内置主题浏览中心，海量精美主题一键应用；更有强大的主题编辑器，自由定制每一处界面细节，打造专属于你的 Via。'],
        tags: ['主题浏览', '主题编辑器', '个性化'] },
      { icon: ICONS.code, g: 'g3', t: '脚本大全', img: 'script.png',
        d: ['收集整理了大量实用的浏览器用户脚本，涵盖视频解析、网页优化、功能增强等多个类别。支持一键安装和管理，无需手动复制粘贴脚本代码，让脚本使用变得前所未有的简单。'],
        tags: ['在线脚本仓库', '一键安装'] },
      { icon: ICONS.droplet, g: 'g4', t: '莫奈取色', img: 'monet.png', img2: 'monet2.png',
        d: ['基于 Android 12+ 的 Material You 动态色彩系统（Monet），自动提取系统壁纸的主色调和辅色调，浏览器 UI 随系统主题与壁纸自动变化。浑然天成，万象更新。'],
        tags: ['Material You', '动态取色'] },
      { icon: ICONS.lock, g: 'g5', t: '隐私锁与超级隐身', img: 'lock.png', img2: 'lock2.png',
        d: ['为 Via 加一道密码锁，防止他人随意打开；超级隐身模式配合截屏防护，让浏览痕迹无处遁形，全方位守护个人隐私。'],
        tags: ['应用锁', '超级隐身', '截屏防护'] },
      { icon: ICONS.cookie, g: 'g6', t: 'Cookie 管理器', img: 'cookie.png', img2: 'cookieinfo.png',
        d: ['强大的 Cookie 管理器，支持域名视图、全选操作、详情查看，网站数据尽在掌握。'],
        tags: ['域名视图', '批量操作', 'Cookie 详情'] },
      { icon: ICONS.eye, g: 'g1', t: '护眼模式', img: 'eye.png',
        d: ['自由调节屏幕色温与亮度，过滤蓝光，深夜浏览也能呵护双眼，有效减轻视觉疲劳，保护视力健康。'],
        tags: ['色温调节', '蓝光过滤'] },
      { icon: ICONS.grid, g: 'g2', t: '屏蔽组件', img: 'block.png', img2: 'blockmenu.png',
        d: ['屏蔽 Via 中不需要的组件与菜单项，还能在任意网页屏蔽长按菜单，界面更清爽，操作更纯粹。'],
        tags: ['组件屏蔽', '长按菜单屏蔽'] },
      { icon: ICONS.terminal, g: 'g3', t: '启动执行与快捷命令', img: 'cmd.png',
        d: ['自定义启动时执行的命令与脚本，配合快捷命令功能，让高级玩家的效率更上一层楼。'],
        tags: ['启动执行', '快捷命令'] },
      { icon: ICONS.play, g: 'g4', t: '视频缩放与倍速', img: 'settings2.png',
        d: ['网页视频自由缩放、随心倍速播放，突破网站限制，观影体验全面解放。'],
        tags: ['视频缩放', '倍速播放'] },
      { icon: ICONS.fingerprint, g: 'g5', t: '随机标识', img: 'ua.png',
        d: ['随机化浏览器标识，配合 UA 大全自由切换，有效防止网站追踪，让指纹无处遁形。'],
        tags: ['防追踪', 'UA 大全'] },
      { icon: ICONS.layers, g: 'g6', t: '用户沙箱与在线预览', img: 'source.png',
        d: ['用户沙箱隔离运行环境，隐私再升级；在线预览功能可实时打开 Word、Excel、PDF、PPT 等文件，无需额外应用。'],
        tags: ['用户沙箱', '文档在线预览'] },
      { icon: ICONS.zap, g: 'g1', t: '老板手势与更多', img: 'beautify.png',
        d: ['老板手势一触即达，完美伪装，安心摸鱼；更有美化提示、广告规则下载、拾穗收集等众多细节功能等你探索。'],
        tags: ['老板手势', '界面美化', '广告规则'] },
    ];

    return `
    <div class="page">
      <section class="page-hero">
        <div class="page-hero-bg"><div class="hero-orb hero-orb-2"></div></div>
        <div class="container">
          <span class="section-tag animate-reveal">功能介绍</span>
          <h1 class="animate-reveal" data-delay="1">强大功能，<span class="grad-text">应有尽有</span></h1>
          <p class="animate-reveal" data-delay="2">超过 16 项实用增强功能，覆盖美化、隐私、效率三大维度，持续进化中。</p>
        </div>
      </section>

      <section class="section-sm" style="padding-top:32px;">
        <div class="container">
          ${rows.map((r, i) => `
            <div class="feature-row ${i % 2 ? 'reverse' : ''}">
              <div class="feature-row-text scroll-reveal">
                <h3><span class="feature-icon ${r.g}">${r.icon}</span>${r.t}</h3>
                ${r.d.map(p => `<p>${p}</p>`).join('')}
                <div class="feature-tags">${r.tags.map(t => `<span class="feature-tag">${t}</span>`).join('')}</div>
              </div>
              <div class="feature-shot-wrap scroll-reveal" data-delay="1">
                ${shot(r.img)}
                ${r.img2 ? shot(r.img2, 'small') : ''}
              </div>
            </div>`).join('')}

          <div class="cta-band scroll-reveal">
            <h2>准备好体验全新的 Via 了吗？</h2>
            <p>三步安装，立即解锁全部功能。</p>
            <a href="#/install" class="btn btn-white btn-lg">${ICONS.arrow}前往安装指南</a>
          </div>
        </div>
      </section>

      ${renderFooter()}
    </div>`;
  }
};

/* =========================================================
   页面 3：安装指南
   ========================================================= */
const PageInstall = {
  path: '/install',
  title: '安装指南 — BetterVia',
  render() {
    const step = (n, h, p) => `
      <div class="install-step">
        <div class="install-step-num">${n}</div>
        <div class="install-step-body"><h4>${h}</h4><p>${p}</p></div>
      </div>`;

    return `
    <div class="page">
      <section class="page-hero">
        <div class="page-hero-bg"><div class="hero-orb hero-orb-1"></div></div>
        <div class="container">
          <span class="section-tag animate-reveal">安装指南</span>
          <h1 class="animate-reveal" data-delay="1">两种方案，<span class="grad-text">任选其一</span></h1>
          <p class="animate-reveal" data-delay="2">根据你的设备 Root 状态选择合适的安装方式，全程只需几分钟。</p>
        </div>
      </section>

      <section class="section-sm" style="padding-top:32px;">
        <div class="container">
          <div class="install-cols">
            <div class="install-plan scroll-reveal">
              <div class="install-plan-head">
                <span class="feature-icon g1">${ICONS.cpu}</span>
                <h3>方案 A · LSPosed</h3>
                <span class="plan-badge">已 Root</span>
              </div>
              <p>适用于已获取 Root 权限的设备，体验最完整稳定。</p>
              <div class="install-steps">
                ${step(1, '刷入 LSPosed 框架', '在你的设备上刷入 <a href="https://github.com/LSPosed/LSPosed" target="_blank" rel="noopener">LSPosed</a> 或其他 Xposed 框架，保证其可用性。')}
                ${step(2, '下载并安装模块', '在<a href="#/download">发行渠道</a>页面选择合适渠道，下载最新版本 BetterVia 安装包并安装。')}
                ${step(3, '阅读并同意声明', '首次打开模块时，请事先阅读并同意《软件使用声明》。')}
                ${step(4, '启用模块与作用域', '在 LSPosed 模块管理器中启用 BetterVia，并勾选作用域为 Via 浏览器。')}
                ${step(5, '重启 Via', '强制停止并重新打开 Via，即可在设置中看到模块入口。')}
              </div>
            </div>

            <div class="install-plan scroll-reveal" data-delay="1">
              <div class="install-plan-head">
                <span class="feature-icon g3">${ICONS.smartphone}</span>
                <h3>方案 B · LSPatch</h3>
                <span class="plan-badge">免 Root</span>
              </div>
              <p>适用于未 Root 的设备，通过修补 Via 安装包实现。</p>
              <div class="install-steps">
                ${step(1, '下载 LSPatch', '下载 <a href="https://github.com/LSPosed/LSPatch" target="_blank" rel="noopener">LSPatch</a> 或其他免 Root 框架，并给予适当权限。')}
                ${step(2, '修补 Via', '对 Via 进行修补，可选择本地修补或集成修补模式。')}
                ${step(3, '安装修补后的 Via', '卸载原版 Via（注意备份数据），安装修补完成的 Via 安装包。')}
                ${step(4, '安装并启用模块', '安装 BetterVia 安装包，阅读并同意声明，在模块管理器中启用并勾选作用域（本地修补）。')}
                ${step(5, '重启 Via', '重新打开修补后的 Via，即可在设置中看到模块入口。')}
              </div>
            </div>
          </div>

          <div class="install-extra">
            <!-- 验证安装 -->
            <div class="verify-box scroll-reveal">
              <div>
                <span class="section-tag">验证安装</span>
                <h3>如何确认安装成功？</h3>
                <p>打开 <strong>Via 浏览器</strong>，进入 <strong>设置</strong> 界面，如果能看到 <span class="grad-text" style="font-weight:700">BetterVia 模块设置按钮</span>，说明模块已正常运行。</p>
                <p style="color:var(--text-3);font-size:14px;">点击该按钮即可进入模块主页，进行你的专属设置，然后尽情享受吧！</p>
              </div>
              <div class="feature-shot-wrap">${shot('viaset.png')}</div>
            </div>

            <div class="notice-terminal-wrapper">
              <!-- 注意事项 -->
              <div class="notice-grid">
                <div class="notice-card scroll-reveal">
                  <h4>${ICONS.smartphone}系统与版本要求</h4>
                  <p>支持 <strong>Android 5 ~ 17</strong>；Via 浏览器需 <strong>V6.6.0 及以后版本</strong>（国内版 / 谷歌版均支持）。</p>
                </div>
                <div class="notice-card warn scroll-reveal" data-delay="1">
                  <h4>${ICONS.alert}完整性校验</h4>
                  <p>模块内置低强度完整性校验（签名校验等）。若提示"安全检测异常"，请确认从官方渠道下载；更新时触发可清空软件存储后重试。</p>
                </div>
                <div class="notice-card danger scroll-reveal" data-delay="2">
                  <h4>${ICONS.shield}免 Root 注意事项</h4>
                  <p>某些机型上免 Root 框架的补丁可能与模块运行环境冲突，导致闪退或失效。遇到此情况可更换修补方法或框架。</p>
                </div>
              </div>

              <div class="terminal scroll-reveal">
                <div class="terminal-bar">
                  <span class="terminal-dot r"></span><span class="terminal-dot y"></span><span class="terminal-dot g"></span>
                  <span class="terminal-title">验证清单</span>
                </div>
                <div class="terminal-body"><span class="c-comment">// 验证清单</span>
<span class="c-ok">✓ LSPosed / LSPatch 框架正常运行</span>
<span class="c-ok">✓ BetterVia 模块已启用</span>
<span class="c-ok">✓ Via 浏览器已勾选为作用域</span>
<span class="c-ok">✓ Via 设置中出现 BetterVia 入口</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      ${renderFooter()}
    </div>`;
  }
};

/* =========================================================
   页面 4：常见问题
   ========================================================= */
const PageFaq = {
  path: '/faq',
  title: '常见问题 — BetterVia',
  render() {
    return `
    <div class="page">
      <section class="page-hero">
        <div class="page-hero-bg"><div class="hero-orb hero-orb-3"></div></div>
        <div class="container">
          <span class="section-tag animate-reveal">FAQ</span>
          <h1 class="animate-reveal" data-delay="1">常见<span class="grad-text">问题</span></h1>
          <p class="animate-reveal" data-delay="2">遇到问题？这里有最常见的解答。仍未解决？欢迎通过邮箱联系我们。</p>
        </div>
      </section>

      <section class="section-sm" style="padding-top:32px;">
        <div class="container">
          <div class="faq-list scroll-reveal">
            ${PageHome.faqItem('为什么 BetterVia 没有在我的设备上正常运行？',
              `BetterVia 由 AIDE Pro 和 Android IDE 开发，在 <span class="hl">Android 5~17</span> 系统均测试成功，理论上适用于大多数用户，但是请确保您的<span class="hl">安卓版本不要过低或过高</span>。<br><br>
              如果您在确认完这些条件后，BetterVia 还是不能在您的设备上正常运行，可能是 BetterVia 还未适配您的设备或 CPU 架构。请您向我们提交意见后，实时查看 LSPosed 的更新页面或关注<a href="#/download" class="hl">发行渠道</a>中的渠道更新，静待下一个版本的更新升级。`)}

            ${PageHome.faqItem('为什么 BetterVia 的功能相对来说还是比较少？',
              `我们由于工作的原因，只能挤出周末的空闲时间来进行代码编写。<br><br>我们在以后的开发过程中，会让模块的功能<span class="hl">慢慢丰富</span>起来，敬请期待。`)}

            ${PageHome.faqItem('更新或逆向修改后提示“安全检测异常”，打开应用域软件时提示“模块不合法”？',
              `您触发了 BetterVia 的<span class="warn">完整性校验</span>。为了防止不法分子二改软件，我们设置了低强度的完整性校验，包括签名校验和其他校验。如果您触发了完整性校验，那么您应意识到您极大可能下载的是<span class="warn">盗版软件</span>。<br><br>
              由于某些未知问题，如果在更新时触发，那么您只需<span class="hl">清空软件的所有存储</span>，再次打开软件尝试即可。<br><br>
              在新版本中，我们引入了<span class="hl">"安全修复"模式</span>。您只需授予模块 Root 或文件读取权限，并在主页的菜单中找到"安全修复"选项，点击即可解除限制。
              <div class="faq-imgs"><img src="${CDN}menu.png" alt="模块菜单" loading="lazy"><img src="${CDN}fix.png" alt="安全修复" loading="lazy"></div>`)}

            ${PageHome.faqItem('为何在使用免 Root 框架时，模块功能可能失效甚至作用域软件闪退？',
              `该模块<span class="hl">理论上支持免 Root 框架</span>，但是在某些机型上，免 Root 框架的修改补丁可能会和 BetterVia 或作用域软件的运行环境冲突，导致闪退或失效。<br><br>遇到这种情况，您可以<span class="hl">更换修补方法或框架</span>（例如从本地修补改为集成修补）。`)}

            ${PageHome.faqItem('我是特殊区域用户，访问 GitHub 等渠道有问题怎么办？',
              `没关系，我们为您准备了<span class="hl">备用的下载链接</span>，我们保证备用链接下载的软件和发行版是完全一样的，而且我们在 Gitee 等开源社区也有我们的仓库。<br><br>您可以前往<a href="#/download" class="hl">发行渠道</a>页面，移步到其他渠道下载（如蓝奏云网盘，密码：8888）。`)}

            ${PageHome.faqItem('支持哪些 Via 版本和包名？',
              `支持 <span class="hl">mark.via / mark.via.gp / 其他任意包名</span>，要求 <span class="hl">V6.6.0 及以后版本</span>。国内版、谷歌版两种版本的 Via 均可使用。`)}

            ${PageHome.faqItem('BetterVia 收费吗？如何支持开发？',
              `本模块<span class="hl">完全免费</span>，如果您支付费用才获取软件，那么您受骗了。<br><br>如果您想支持我们，欢迎在 <a href="${GITHUB}" target="_blank" rel="noopener" class="hl">GitHub</a> 点击右上角 ⭐ Star，这是我们空余时间继续开发的最大动力。`)}
          </div>
        </div>
      </section>

      ${renderFooter()}
    </div>`;
  },
  onMount() { bindFaq(); }
};

/* =========================================================
   页面 5：发行渠道
   ========================================================= */
const PageDownload = {
  path: '/download',
  title: '发行渠道 — BetterVia',
  render() {
    const channels = [
      { name: 'GitHub Releases', tag: '正式版', desc: '官方主渠道，更新最及时，附带完整更新日志', url: GITHUB + '/releases',
        icon: `<span style="background:#24292e;width:100%;height:100%;display:flex;align-items:center;justify-content:center;">${ICONS.git}</span>` },
      { name: 'Gitee Releases', tag: '正式版', desc: '国内镜像渠道，访问速度快，与 GitHub 同步', url: 'https://gitee.com/jiguro/BetterVia/releases',
        icon: `<span style="background:#c71d23;width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:22px;font-style:italic;">G</span>` },
      { name: 'Xposed-Modules-Repo', tag: '正式版', desc: 'LSPosed 官方模块仓库，可在管理器内直接搜索', url: 'https://modules.lsposed.org/module/com.jiguro.bettervia',
        icon: `<span style="background:linear-gradient(135deg,#3b82f6,#8b5cf6);width:100%;height:100%;display:flex;align-items:center;justify-content:center;">${ICONS.box}</span>` },
      { name: '蓝奏云网盘', tag: '备用', desc: '备用下载渠道，密码：8888，与发行版完全一致', url: 'https://jiguro.lanzouw.com/iYLbN3vvmk5i',
        icon: `<span style="background:linear-gradient(135deg,#06b6d4,#3b82f6);width:100%;height:100%;display:flex;align-items:center;justify-content:center;">${ICONS.cloud}</span>` },
    ];

    return `
    <div class="page">
      <section class="page-hero">
        <div class="page-hero-bg"><div class="hero-orb hero-orb-1"></div></div>
        <div class="container">
          <span class="section-tag animate-reveal">发行渠道</span>
          <h1 class="animate-reveal" data-delay="1">获取<span class="grad-text">最新版本</span></h1>
          <p class="animate-reveal" data-delay="2">所有渠道均提供相同的正式版本，请根据网络环境选择。</p>
        </div>
      </section>

      <section class="section-sm" style="padding-top:32px;">
        <div class="container">
          <div class="version-banner scroll-reveal">
            <div class="version-badge-icon">${ICONS.tag}</div>
            <div class="version-banner-info">
              <div class="vb-label">当前最新 Release</div>
              <div class="vb-num">v<span id="dlVersion">…</span></div>
              <div class="vb-note">发布于 <span id="dlDate">…</span> · 所有渠道均提供此最新版本</div>
            </div>
            <a href="${GITHUB}/releases/latest" target="_blank" rel="noopener" class="btn btn-primary">${ICONS.download}立即下载</a>
          </div>

          <div class="channel-grid">
            ${channels.map((c, i) => `
              <a class="channel-card scroll-reveal" data-delay="${(i % 2) + 1}" href="${c.url}" target="_blank" rel="noopener">
                <div class="channel-icon">${c.icon}</div>
                <div class="channel-body">
                  <h3>${c.name}<span class="ch-tag">${c.tag}</span></h3>
                  <p>${c.desc}</p>
                </div>
                <span class="channel-go">${ICONS.arrow}</span>
              </a>`).join('')}
          </div>

          <div class="notice-grid" style="grid-template-columns:1fr;">
            <div class="notice-card danger scroll-reveal">
              <h4>${ICONS.alert}安全提示</h4>
              <p>本模块发布地址<strong>仅限于上述所列出的地址</strong>。从其他非正规渠道下载到的版本或对您造成任何影响均与我们无关。若触发完整性校验提示"安全检测异常"，请检查下载来源。</p>
            </div>
          </div>

          <div class="req-strip">
            <div class="req-item scroll-reveal"><div class="req-val grad-text">Android 5 ~ 17</div><div class="req-key">支持系统版本</div></div>
            <div class="req-item scroll-reveal" data-delay="1"><div class="req-val grad-text">Via V6.6.0+</div><div class="req-key">支持浏览器版本</div></div>
            <div class="req-item scroll-reveal" data-delay="2"><div class="req-val grad-text">LSPosed / LSPatch</div><div class="req-key">支持框架</div></div>
          </div>
        </div>
      </section>

      ${renderFooter()}
    </div>`;
  },
  onMount() {
    fetchLatestVersion((v, d) => {
      const ve = document.getElementById('dlVersion');
      const de = document.getElementById('dlDate');
      if (ve && v) ve.textContent = v;
      if (de && d) de.textContent = d;
    });
  }
};

/* =========================================================
   页面 6：更新记录（时间线）
   ========================================================= */
const PageChangelog = {
  path: '/changelog',
  title: '更新记录 — BetterVia',
  render() {
    return `
    <div class="page">
      <section class="page-hero">
        <div class="page-hero-bg"><div class="hero-orb hero-orb-2"></div></div>
        <div class="container">
          <span class="section-tag animate-reveal">Changelog</span>
          <h1 class="animate-reveal" data-delay="1">更新<span class="grad-text">记录</span></h1>
          <p class="animate-reveal" data-delay="2">每一次迭代，都让 Via 变得更好一点。</p>
        </div>
      </section>

      <section class="section-sm" style="padding-top:32px;">
        <div class="container">
          <div class="timeline auto-reveal" id="timeline">
            <div class="agreement-loading">正在加载更新记录…</div>
          </div>
        </div>
      </section>

      ${renderFooter()}
    </div>`;
  },
  onMount() {
    const tl = document.getElementById('timeline');
    fetch('raw/changelog.json')
      .then(r => r.json())
      .then(data => {
        const labels = data.type_labels || {};
        tl.innerHTML = data.releases.map((rel, i) => {
          const tag = rel.tag_url.split('/tag/').pop();
          const meta = [];
          if (rel.apk_size) meta.push(`<span>${ICONS.box}${rel.apk_size}</span>`);
          if (rel.downloads) meta.push(`<span>${ICONS.download}${rel.downloads.toLocaleString()} 次下载</span>`);
          if (rel.support_via) meta.push(`<span>${ICONS.smartphone}Via ${rel.support_via}</span>`);
          return `
          <div class="tl-item ${i === 0 ? 'latest' : ''}">
            <div class="tl-dot"></div>
            <div class="tl-card scroll-reveal">
              <div class="tl-head">
                <span class="tl-version">v${rel.version}</span>
                ${i === 0 ? '<span class="tl-latest-tag">LATEST</span>' : ''}
                <a class="tl-date" href="${rel.tag_url}" target="_blank" rel="noopener" title="查看 GitHub Release（tag: ${tag}）">${rel.date}</a>
              </div>
              <div class="tl-meta">${meta.join('')}</div>
              ${rel.note ? `<div class="tl-note">${rel.note}</div>` : ''}
              <div class="tl-changes">
                ${rel.changes.map(c => {
                  const lb = labels[c.type] || { color: '#6b7280', bg: '#f3f4f6' };
                  return `<div class="tl-change"><span class="tl-type" style="color:${lb.color};background:${lb.bg};">${c.type}</span><span>${c.content}</span></div>`;
                }).join('')}
              </div>
            </div>
          </div>`;
        }).join('');
        initScrollReveal(true);
      })
      .catch(() => {
        tl.innerHTML = `<div class="agreement-loading">更新记录加载失败，请前往 <a href="${GITHUB}/releases" style="color:var(--accent);">GitHub Releases</a> 查看。</div>`;
      });
  }
};

/* =========================================================
   页面 7：用户协议
   ========================================================= */
const PageAgreement = {
  path: '/agreement',
  title: '用户协议 — BetterVia',
  currentLang: 'zh',
  _cache: {},
  render() {
    return `
    <div class="page">
      <section class="page-hero">
        <div class="page-hero-bg"><div class="hero-orb hero-orb-3"></div></div>
        <div class="container">
          <span class="section-tag animate-reveal">Agreement</span>
          <h1 class="animate-reveal" data-delay="1">用户<span class="grad-text">协议</span></h1>
          <p class="animate-reveal" data-delay="2">使用 BetterVia 前，请务必审慎阅读并充分理解本协议各条款内容。</p>
        </div>
      </section>

      <section class="section-sm" style="padding-top:32px;">
        <div class="container" style="max-width:860px;">
          <div style="text-align:center;">
            <div class="lang-tabs auto-reveal" id="langTabs">
              <button class="lang-tab active" data-lang="zh">简体中文</button>
              <button class="lang-tab" data-lang="tw">繁體中文</button>
              <button class="lang-tab" data-lang="en">English</button>
            </div>
          </div>
          <div class="agreement-card auto-reveal">
            <div class="agreement-content" id="agreementContent">
              <div class="agreement-loading">正在加载协议内容…</div>
            </div>
          </div>
        </div>
      </section>

      ${renderFooter()}
    </div>`;
  },
  onMount() {
    const tabs = document.getElementById('langTabs');
    tabs.addEventListener('click', e => {
      const btn = e.target.closest('.lang-tab');
      if (!btn) return;
      tabs.querySelectorAll('.lang-tab').forEach(t => t.classList.remove('active'));
      btn.classList.add('active');
      this.loadLang(btn.dataset.lang);
    });
    // 加载默认语言，完成后预加载其他语言
    this.loadLang(this.currentLang);
    // 后台预加载其他语言
    setTimeout(() => {
      ['tw', 'en'].forEach(l => this._prefetch(l));
    }, 1000);
  },
  /* 后台预加载，不切换显示 */
  _prefetch(lang) {
    if (this._cache[lang]) return;
    fetch(`raw/useragreement_${lang}.html`)
      .then(r => r.text())
      .then(html => {
        const doc = new DOMParser().parseFromString(html, 'text/html');
        const write = doc.querySelector('#write');
        if (write) this._cache[lang] = write.innerHTML;
      })
      .catch(() => {});
  },
  loadLang(lang) {
    if (this.currentLang === lang && this._cache[lang]) return;
    this.currentLang = lang;
    const box = document.getElementById('agreementContent');

    // 已有缓存 → 直接淡入淡出切换
    if (this._cache[lang]) {
      box.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
      box.style.opacity = '0';
      box.style.transform = 'translateY(8px)';
      setTimeout(() => {
        box.innerHTML = this._cache[lang];
        box.style.transition = 'opacity 0.35s var(--ease-out), transform 0.35s var(--ease-out)';
        box.style.opacity = '1';
        box.style.transform = 'translateY(0)';
      }, 200);
      return;
    }

    // 首次加载：显示加载中
    box.innerHTML = '<div class="agreement-loading">正在加载协议内容…</div>';
    fetch(`raw/useragreement_${lang}.html`)
      .then(r => r.text())
      .then(html => {
        const doc = new DOMParser().parseFromString(html, 'text/html');
        const write = doc.querySelector('#write');
        const content = write ? write.innerHTML : html;
        this._cache[lang] = content;
        box.innerHTML = content;
        box.style.animation = 'none';
        box.offsetHeight;
        box.style.animation = 'pageIn .4s var(--ease-out)';
      })
      .catch(() => {
        box.innerHTML = '<div class="agreement-loading">协议内容加载失败，请检查 raw 目录下的协议文件是否存在。</div>';
      });
  }
};

/* =========================================================
   页脚组件
   ========================================================= */
function renderFooter() {
  return `
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <strong style="font-size:18px;">BetterVia</strong>
          <p>一款针对安卓浏览器 Via 的 Xposed 优化模块，让 Via 变得更好。</p>
        </div>
        <div class="footer-col">
          <h5>快速导航</h5>
          <a href="#/">首页</a>
          <a href="#/features">功能介绍</a>
          <a href="#/install">安装指南</a>
          <a href="#/faq">常见问题</a>
        </div>
        <div class="footer-col">
          <h5>资源</h5>
          <a href="#/download">发行渠道</a>
          <a href="#/changelog">更新记录</a>
          <a href="#/agreement">用户协议</a>
          <a href="#/credits">其他</a>
          <a href="${GITHUB}" target="_blank" rel="noopener">GitHub 仓库</a>
        </div>
        <div class="footer-col">
          <h5>联系我们</h5>
          <a href="https://www.196104.xyz/" target="_blank" rel="noopener">作者博客</a>
          <a href="mailto:jigurolui@gmail.com">jigurolui@gmail.com</a>
          <a href="mailto:JiGuroLiu@qq.com">JiGuroLiu@qq.com</a>
          <a href="${GITHUB}/issues" target="_blank" rel="noopener">问题反馈</a>
        </div>
      </div>
      <div class="footer-bottom">
        <span>Copyright © 2026 JiGuro. All rights reserved.</span>
        <span>本模块完全免费 · 仅供学习研究</span>
      </div>
    </div>
  </footer>`;
}

/* =========================================================
   共享工具函数
   ========================================================= */

/* 数字计数动画 */
function startCounters() {
  const counters = document.querySelectorAll('.count');
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      io.unobserve(el);
      const target = +el.dataset.target;
      const suffix = el.dataset.suffix || '';
      const dur = 1600;
      const t0 = performance.now();
      const fmt = n => n >= 1000 ? (n / 1000).toFixed(1).replace('.0', '') + 'K' : n;
      const tick = now => {
        const p = Math.min((now - t0) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = fmt(Math.round(target * eased)) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }, { threshold: .4 });
  counters.forEach(c => io.observe(c));
}

/* FAQ 手风琴 */
function bindFaq() {
  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-q');
    const a = item.querySelector('.faq-a');
    q.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      // 关闭其他
      document.querySelectorAll('.faq-item.open').forEach(o => {
        o.classList.remove('open');
        o.querySelector('.faq-a').style.maxHeight = '0';
      });
      if (!isOpen) {
        item.classList.add('open');
        a.style.maxHeight = a.scrollHeight + 'px';
      }
    });
  });
}

/* 读取最新版本号 */
let _changelogCache = null;
function fetchLatestVersion(cb) {
  const done = data => cb(data.latest_version, data.latest_release_date);
  if (_changelogCache) return done(_changelogCache);
  fetch('raw/changelog.json')
    .then(r => r.json())
    .then(data => { _changelogCache = data; done(data); })
    .catch(() => cb(null, null));
}

/* =========================================================
   页面 8：其他（鸣谢 & 许可证）
   ========================================================= */
const PageCredits = {
  path: '/credits',
  title: '其他 — BetterVia',
  render() {
    const credits = [
      { name: 'GitHub', url: 'https://github.com/', icon: 'git', desc: '提供开源平台' },
      { name: 'IntelliJ IDEA', url: 'https://www.jetbrains.com/idea/', icon: 'terminal', desc: '开发打包软件' },
      { name: 'AIDE + / AIDE Pro', url: 'https://github.com/AndroidIDE-CN/AIDE-Plus', icon: 'smartphone', desc: '开发打包软件' },
      { name: 'Android IDE', url: 'https://github.com/AndroidIDEOfficial/AndroidIDE', icon: 'smartphone', desc: '开发打包软件' },
      { name: 'AOSP', url: 'https://source.android.google.cn', icon: 'code', desc: '提供资源和参考' },
      { name: 'Xposed Framework API', url: 'https://api.xposed.info', icon: 'cpu', desc: '提供 Xposed 接口支持' },
      { name: 'jsDelivr', url: 'https://www.jsdelivr.com/', icon: 'cloud', desc: '提供 CDN 加速服务' },
      { name: 'apksig', url: 'https://mvnrepository.com/artifact/com.android.tools.build/apksig', icon: 'box', desc: '提供安装包签名支持' },
      { name: 'MT 管理器', url: 'https://mt2.cn', icon: 'layers', desc: '管理工程等' },
      { name: 'NP 管理器', url: 'https://github.com/githubXiaowangzi/NP-Manager', icon: 'shield', desc: '提供混淆保护支持' },
      { name: 'DeepSeek', url: 'https://www.deepseek.com', icon: 'cpu', desc: '辅助编程和整理文件' },
      { name: 'Kimi', url: 'https://www.kimi.com', icon: 'cpu', desc: '辅助编程和整理文件' },
      { name: 'ChatGPT', url: 'https://chatgpt.com', icon: 'cpu', desc: '辅助编程和整理文件' },
      { name: 'Google Gemini', url: 'https://gemini.google.com', icon: 'cpu', desc: '辅助编程和整理文件' },
      { name: 'iFlow', url: 'https://platform.iflow.cn', icon: 'cpu', desc: '辅助编程和整理文件' },
      { name: 'Hitokoto', url: 'https://hitokoto.cn', icon: 'book', desc: '提供句子 API 支持' },
      { name: 'HTML2WEB', url: 'https://www.html2web.com', icon: 'cloud', desc: '提供文件线上托管' },
      { name: '酷安 @半烟半雨溪桥畔', url: 'https://gitee.com/daybreak166/', icon: 'star', desc: '提供主题等资料参考' },
      { name: '酷安 @sgfox', url: 'https://www.sgfox.cc/archives/via-shisui.html', icon: 'star', desc: '提供"拾穗"内容' },
    ];

    function creditCard(c) {
      const cls = 'g' + ((credits.indexOf(c) % 6) + 1);
      return `<a href="${c.url}" target="_blank" rel="noopener" class="credit-card scroll-reveal"><div class="credit-body"><strong>${c.name}</strong><p>${c.desc}</p></div></a>`;
    }

    return `
    <div class="page">
      <section class="page-hero">
        <div class="page-hero-bg"><div class="hero-orb hero-orb-1"></div></div>
        <div class="container">
          <span class="section-tag animate-reveal">Credits &amp; License</span>
          <h1 class="animate-reveal" data-delay="1">鸣谢与<span class="grad-text">许可</span></h1>
          <p class="animate-reveal" data-delay="2">感谢所有为 BetterVia 提供帮助的开源项目、工具和伙伴。</p>
        </div>
      </section>

      <section class="section-sm" style="padding-top:32px;">
        <div class="container">
          <div class="section-head scroll-reveal">
            <span class="section-tag">鸣谢</span>
            <h2 class="section-title">致谢</h2>
            <p class="section-desc">感谢以下组织、项目和个人对 BetterVia 的贡献与支持。</p>
          </div>
          <div class="credit-grid">
            ${credits.map(c => creditCard(c)).join('')}
          </div>

          <div class="section-head scroll-reveal" style="margin-top:80px;">
            <span class="section-tag">License</span>
            <h2 class="section-title">许可证</h2>
          </div>
          <div class="license-card scroll-reveal">
            <p>BetterVia 为<strong>专有软件</strong>，未采用开源许可证。未经许可，不得引流、售卖、逆向及一切商业和修改。</p>
            <p>本软件使用了以下第三方开源组件：</p>
            <a href="https://mvnrepository.com/artifact/com.android.tools.build/apksig" target="_blank" rel="noopener" class="license-item" style="display:flex;gap:14px;align-items:flex-start;background:var(--bg-soft);border:1px solid var(--border);border-radius:var(--radius-md);padding:16px 18px;margin-top:12px;color:inherit;text-decoration:none;transition:transform .2s var(--ease-out),border-color .2s;"><div><strong style="font-size:15px;display:block;margin-bottom:4px;">apksig</strong>Android Open Source Project (AOSP)<br><span class="license-meta" style="font-size:13px;color:var(--text-3);">许可证：Apache License 2.0</span></div></a>
          </div>
        </div>
      </section>

      ${renderFooter()}
    </div>`;
  }
};

/* 路由表 */
const ROUTES = [PageHome, PageFeatures, PageInstall, PageFaq, PageDownload, PageChangelog, PageAgreement, PageCredits];
