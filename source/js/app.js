/* =========================================================
   BetterVia 官网 — 路由、主题、动画主逻辑
   ========================================================= */

(function () {
  const app = document.getElementById('app');
  const navbar = document.getElementById('navbar');
  const burger = document.getElementById('navBurger');
  const mobileMenu = document.getElementById('mobileMenu');
  const backToTop = document.getElementById('backToTop');
  const themeToggle = document.getElementById('themeToggle');

  /* ---------- 主题管理 ---------- */
  const THEME_KEY = 'bettervia-theme';

  function getPreferredTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function applyTheme(theme, animate) {
    if (animate) {
      document.body.classList.add('theme-anim');
      setTimeout(() => document.body.classList.remove('theme-anim'), 350);
    }
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
  }

  applyTheme(getPreferredTheme(), false);

  themeToggle.addEventListener('click', () => {
    const cur = document.documentElement.getAttribute('data-theme');
    applyTheme(cur === 'dark' ? 'light' : 'dark', true);
  });

  // 跟随系统主题变化（当用户未手动选择过时）
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    if (!localStorage.getItem(THEME_KEY)) applyTheme(e.matches ? 'dark' : 'light', true);
  });

  /* ---------- Hash 路由 ---------- */
  function getRoute() {
    const hash = location.hash.replace(/^#/, '') || '/';
    return ROUTES.find(r => r.path === hash) || PageHome;
  }

  function navigate() {
    const route = getRoute();
    // 第 1 层：重置容器淡入
    app.classList.remove('is-loaded');
    // 渲染页面
    app.innerHTML = route.render();
    document.title = route.title;
    // 回到顶部
    window.scrollTo({ top: 0, behavior: 'instant' });
    // 更新导航高亮
    updateNavActive(route.path);
    // 关闭移动端菜单
    closeMobileMenu();
    // 第 3 层：滚动渐显
    initScrollReveal();
    // 页面钩子
    if (typeof route.onMount === 'function') route.onMount();
    // 第 1 + 2 层：容器淡入 + 头部交错入场（下一帧执行，确保 DOM 已就绪）
    requestAnimationFrame(function () {
      startHeroReveal();
      app.classList.add('is-loaded');
    });
  }

  function updateNavActive(path) {
    document.querySelectorAll('.nav-link, .mobile-link').forEach(a => {
      a.classList.toggle('active', a.dataset.route === path);
    });
  }

  window.addEventListener('hashchange', navigate);

  /* ---------- 移动端菜单 ---------- */
  function closeMobileMenu() {
    burger.classList.remove('open');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  }
  burger.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('open');
    burger.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  mobileMenu.addEventListener('click', e => {
    if (e.target.closest('.mobile-link')) closeMobileMenu();
  });

  /* ---------- 滚动行为 ---------- */
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      navbar.classList.toggle('scrolled', y > 10);
      backToTop.classList.toggle('show', y > 500);
      ticking = false;
    });
  }, { passive: true });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- 第 2 层：头部元素交错入场 ---------- */
  function startHeroReveal() {
    var els = document.querySelectorAll('.hero .animate-reveal, .page-hero .animate-reveal');
    els.forEach(function (el, idx) {
      setTimeout(function () {
        el.classList.add('is-revealed');
      }, idx * 80);
    });
  }

  /* ---------- 第 3 层：滚动渐显（全局共享） ---------- */
  var scrollRevealIO = null;
  window.initScrollReveal = function (skipDelay) {
    if (scrollRevealIO) scrollRevealIO.disconnect();
    scrollRevealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        // 根据标签类型设置 data-type，CSS 据此差异化延时
        var tag = el.tagName.toLowerCase();
        var type = 'text';
        if (tag === 'img' || tag === 'video' || tag === 'picture' || tag === 'figure') type = 'media';
        else if (tag === 'h1' || tag === 'h2') type = 'large-heading';
        else if (tag === 'h3' || tag === 'h4' || tag === 'h5' || tag === 'h6') type = 'small-heading';
        else if (tag === 'ul' || tag === 'ol' || tag === 'li') type = 'list';
        else if (tag === 'pre' || tag === 'code') type = 'code';
        else if (tag === 'blockquote') type = 'blockquote';
        el.setAttribute('data-type', type);
        el.classList.add('is-revealed');
        scrollRevealIO.unobserve(el);
      });
    }, { threshold: 0.15 });
    // 延迟 400ms 开始观察，给头部动画留出时间
    var delay = skipDelay ? 0 : 400;
    setTimeout(function () {
      document.querySelectorAll('.scroll-reveal:not(.is-revealed)').forEach(function (el) {
        scrollRevealIO.observe(el);
      });
    }, delay);
  };

  /* ---------- 启动 ---------- */
  navigate();
})();
