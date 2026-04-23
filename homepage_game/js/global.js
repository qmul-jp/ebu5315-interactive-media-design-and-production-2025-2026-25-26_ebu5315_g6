// ============================================
// Arcade Atlas — Global JavaScript
// Navigation, Theme, Accessibility, Chatbot
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  const iconMarkup = {
    soundOn: `
      <svg class="nav__icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 14h3l4 4V6L8 10H5z"></path>
        <path d="M16 9a5 5 0 0 1 0 6"></path>
        <path d="M18.5 6.5a8.5 8.5 0 0 1 0 11"></path>
      </svg>
    `,
    soundOff: `
      <svg class="nav__icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 14h3l4 4V6L8 10H5z"></path>
        <path class="nav__icon-accent" d="M6 6l12 12"></path>
      </svg>
    `,
    sun: `
      <svg class="nav__icon" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="4"></circle>
        <path d="M12 2v3"></path>
        <path d="M12 19v3"></path>
        <path d="M4.93 4.93l2.12 2.12"></path>
        <path d="M16.95 16.95l2.12 2.12"></path>
        <path d="M2 12h3"></path>
        <path d="M19 12h3"></path>
        <path d="M4.93 19.07l2.12-2.12"></path>
        <path d="M16.95 7.05l2.12-2.12"></path>
      </svg>
    `,
    moon: `
      <svg class="nav__icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"></path>
      </svg>
    `,
    accessibility: `
      <svg class="nav__icon" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="5" r="2.5"></circle>
        <path d="M5 9.5h14"></path>
        <path d="M12 9.5v5"></path>
        <path d="M9 22l3-7 3 7"></path>
      </svg>
    `
  };

  const storageKeys = {
    theme: 'circlewise-theme',
    fontScale: 'circlewise-font-scale',
    language: 'circlewise-language',
    contrast: 'circlewise-contrast',
    motion: 'circlewise-reduce-motion',
    dyslexia: 'circlewise-dyslexia'
  };

  const gameTranslations = {
    en: {
      skip: 'Skip to main content',
      brand: 'CircleWise',
      'nav.home': 'Home',
      'nav.learn': 'Learn',
      'nav.game': 'Game',
      'nav.quiz': 'Quiz',
      'nav.contact': 'Contact',
      'a11y.title': 'Accessibility',
      'a11y.language': 'Language',
      'a11y.font': 'Text',
      'a11y.contrast': 'High Contrast',
      'a11y.motion': 'Reduce Motion',
      'a11y.dyslexia': 'Dyslexia-friendly Font',
      'a11y.blind': 'Blind Mode',
      'a11y.blindHint': 'Coming soon',
      'breadcrumb.home': 'Home',
      'breadcrumb.game': 'Game',
      'hero.eyebrow': 'Interactive Practice',
      'hero.title': 'Practise circle geometry through focused challenges.',
      'hero.copy': 'Move from visual exploration to quick theorem recall with three GCSE-friendly activities designed for clear, confident practice.',
      'hero.browse': 'Browse Activities',
      'hero.explorer': 'Start with Explorer',
      'stats.modes': 'learning modes',
      'stats.scenes': 'circle theorem scenes',
      'stats.practice': 'aligned practice',
      'route.eyebrow': 'Suggested route',
      'route.title': 'Build intuition, then speed.',
      'route.step1.title': 'See it live',
      'route.step1.copy': 'Use Circle Theorem Explorer to manipulate arcs, tangents, and cyclic shapes before answering anything.',
      'route.step2.title': 'Lock in theorem recall',
      'route.step2.copy': 'Move into Cyber Vault for calmer theorem questions with a timer and score rhythm.',
      'route.step3.title': 'Sharpen judgement',
      'route.step3.copy': 'Finish in Angle Lab to build quicker central-angle to inscribed-angle recognition.',
      'route.outcomeEyebrow': 'Session outcome',
      'route.outcomeCopy': 'Follow this order to move from seeing a theorem, to naming it, to using it quickly under pressure.',
      'route.stat1Value': '3 stages',
      'route.stat1Label': 'from concept to speed',
      'route.stat2Value': 'GCSE',
      'route.stat2Label': 'aligned practice flow',
      'route.stat3Value': 'Mixed',
      'route.stat3Label': 'visual, recall, judgement',
      'hub.eyebrow': 'Choose by learning goal',
      'hub.title': 'Three ways to practise the same circle ideas.',
      'hub.copy': 'Each mode teaches a different part of the skill stack: visual understanding, theorem recall, or rapid angle judgement. Pick one based on how you want to study today.',
      'vault.tag': 'Logic / Circle Theorems',
      'vault.copy': 'Tackle cyclic quadrilateral angle challenges in a calm format, with timed rounds and steady score building.',
      'vault.best': 'Best for methodical practice',
      'vault.focus': 'Theorem recall + structured solving',
      'vault.meta1': 'Timer + score system',
      'vault.meta2': 'Language and text-size settings',
      'vault.meta3': 'Keyboard + mobile friendly controls',
      'vault.pace': 'Pace: steady',
      'vault.button': 'Launch Cyber Vault',
      'angle.tag': 'Reflex / Spatial Awareness',
      'angle.copy': 'Read central angles, estimate the matching inscribed angle, and build fast visual judgement through instant feedback.',
      'angle.best': 'Best for quick warm-ups',
      'angle.focus': 'Visual judgement + speed under pressure',
      'angle.meta1': 'Fast central-to-inscribed angle training',
      'angle.meta2': 'Visual feedback on the same intercepted arc',
      'angle.meta3': 'Desktop and mobile compatible',
      'angle.pace': 'Pace: fast',
      'angle.button': 'Launch Angle Lab',
      'explorer.tag': 'Visualisation / Circle Theorems',
      'explorer.copy': 'Manipulate live diagrams to observe how GCSE circle theorems behave, including semicircles, tangents, chords, cyclic quadrilaterals, and equal angles in the same segment.',
      'explorer.best': 'Best for concept building',
      'explorer.focus': 'Interactive diagrams + intuition first',
      'explorer.meta1': 'Seven interactive theorem scenes',
      'explorer.meta2': 'Live values, angle readouts, and guided explanations',
      'explorer.meta3': 'Built for desktop and mobile touch play',
      'explorer.pace': 'Pace: exploratory',
      'explorer.button': 'Open Theorem Explorer',
      'path.eyebrow': 'Learning pathway',
      'path.title': 'A clear route for mixed study sessions.',
      'path.copy': 'Begin with Circle Theorem Explorer to build intuition from live diagrams, then move to Cyber Vault for methodical theorem questions and Angle Lab for a faster central-to-inscribed angle drill. Together, the three activities cover visual understanding, theorem recall, and quick judgement.',
      'path.pill1': 'Visual understanding',
      'path.pill2': 'Theorem recall',
      'path.pill3': 'Quick judgement',
      'path.explore': 'Explore Theorems',
      'path.vault': 'Play Cyber Vault',
      'path.angle': 'Play Angle Lab',
      'footer.copy': '© 2026 CircleWise. A standalone circle game hall for GCSE learners.',
      'footer.note': 'Accessible, focused, and free to play.'
    },
    zh: {
      skip: '跳到主要内容',
      brand: 'CircleWise',
      'nav.home': '首页',
      'nav.learn': '学习',
      'nav.game': '游戏',
      'nav.quiz': '测验',
      'nav.contact': '联系',
      'a11y.title': '辅助功能',
      'a11y.language': '语言',
      'a11y.font': '字号',
      'a11y.contrast': '高对比度',
      'a11y.motion': '减少动画',
      'a11y.dyslexia': '阅读友好字体',
      'breadcrumb.home': '首页',
      'breadcrumb.game': '游戏',
      'hero.eyebrow': '互动练习',
      'hero.title': '通过聚焦挑战练习圆几何。',
      'hero.copy': '从可视化探索到圆定理快速回忆，三个活动帮助你清晰、自信地完成 GCSE 圆几何练习。',
      'hero.browse': '浏览活动',
      'hero.explorer': '先进入探索器',
      'stats.modes': '种学习模式',
      'stats.scenes': '个圆定理场景',
      'stats.practice': '匹配 GCSE 练习',
      'route.eyebrow': '推荐路线',
      'route.title': '先建立直觉，再提升速度。',
      'route.step1.title': '先看见规律',
      'route.step1.copy': '用圆定理探索器拖动弧、切线和圆内图形，在答题前先理解变化规律。',
      'route.step2.title': '巩固定理回忆',
      'route.step2.copy': '进入 Cyber Vault，用计时和得分节奏练习更稳定的定理判断。',
      'route.step3.title': '提升判断速度',
      'route.step3.copy': '最后用 Angle Lab 训练圆心角与圆周角的快速识别。',
      'route.outcomeEyebrow': '本次学习结果',
      'route.outcomeCopy': '按这个顺序练习，可以从看懂定理，过渡到能说出定理，再到限时下快速判断并使用它。',
      'route.stat1Value': '3 个阶段',
      'route.stat1Label': '从理解到提速',
      'route.stat2Value': 'GCSE',
      'route.stat2Label': '匹配练习路径',
      'route.stat3Value': '综合',
      'route.stat3Label': '图像、回忆、判断',
      'hub.eyebrow': '按学习目标选择',
      'hub.title': '用三种方式练习同一组圆几何概念。',
      'hub.copy': '每个模式训练不同能力：视觉理解、定理回忆或快速角度判断。按今天的学习状态选择一个开始。',
      'vault.tag': '逻辑 / 圆定理',
      'vault.copy': '用较平稳的节奏练习圆内接四边形角度问题，包含计时轮次和得分反馈。',
      'vault.best': '适合系统练习',
      'vault.focus': '定理回忆 + 结构化解题',
      'vault.meta1': '计时与得分系统',
      'vault.meta2': '语言和字号设置',
      'vault.meta3': '支持键盘和移动端操作',
      'vault.pace': '节奏：稳定',
      'vault.button': '启动 Cyber Vault',
      'angle.tag': '反应 / 空间感知',
      'angle.copy': '读取圆心角，估计对应圆周角，并通过即时反馈建立更快的视觉判断。',
      'angle.best': '适合快速热身',
      'angle.focus': '视觉判断 + 限时速度',
      'angle.meta1': '圆心角到圆周角训练',
      'angle.meta2': '同弧角度的视觉反馈',
      'angle.meta3': '兼容桌面和移动端',
      'angle.pace': '节奏：快速',
      'angle.button': '启动 Angle Lab',
      'explorer.tag': '可视化 / 圆定理',
      'explorer.copy': '通过动态图观察半圆、切线、弦、圆内接四边形和同弧圆周角等 GCSE 圆定理。',
      'explorer.best': '适合理解概念',
      'explorer.focus': '互动图形 + 先建立直觉',
      'explorer.meta1': '七个互动定理场景',
      'explorer.meta2': '实时数值、角度读数和解释',
      'explorer.meta3': '支持桌面和移动端触控',
      'explorer.pace': '节奏：探索',
      'explorer.button': '打开圆定理探索器',
      'path.eyebrow': '学习路径',
      'path.title': '适合混合复习的清晰路线。',
      'path.copy': '先用圆定理探索器从动态图建立直觉，再用 Cyber Vault 做定理题，最后用 Angle Lab 练圆心角到圆周角的快速判断。三个活动覆盖视觉理解、定理回忆和快速判断。',
      'path.pill1': '视觉理解',
      'path.pill2': '定理回忆',
      'path.pill3': '快速判断',
      'path.explore': '探索定理',
      'path.vault': '玩 Cyber Vault',
      'path.angle': '玩 Angle Lab',
      'footer.copy': '© 2026 CircleWise。面向 GCSE 学习者的静态圆几何游戏大厅。',
      'footer.note': '可访问、聚焦、免费练习。'
    }
  };

  function readPreference(key, fallback) {
    try {
      return localStorage.getItem(key) || fallback;
    } catch (error) {
      return fallback;
    }
  }

  function readUrlPreference(key) {
    try {
      return new URLSearchParams(window.location.search).get(key);
    } catch (error) {
      return null;
    }
  }

  function writePreference(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      // Preferences are progressive enhancement.
    }
  }

  let currentGameLanguage = 'en';

  function applyGameTranslations(language) {
    const selected = gameTranslations[language] ? language : 'en';
    currentGameLanguage = selected;
    document.documentElement.lang = selected === 'zh' ? 'zh' : 'en';
    writePreference(storageKeys.language, selected);

    document.querySelectorAll('[data-i18n]').forEach((element) => {
      const key = element.getAttribute('data-i18n');
      const text = gameTranslations[selected]?.[key] || gameTranslations.en[key];
      if (text) element.textContent = text;
    });

    document.querySelectorAll('[data-language]').forEach((button) => {
      const active = button.getAttribute('data-language') === selected;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });

    syncPreferenceLinks();
  }

  function syncPreferenceLinks() {
    const theme = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const fontSize = parseFloat(root.style.fontSize);
    const font = Number.isNaN(fontSize) ? 1 : fontSize / 16;

    try {
      const currentUrl = new URL(window.location.href);
      currentUrl.searchParams.set('theme', theme);
      currentUrl.searchParams.set('font', String(Number(font.toFixed(2))));
      currentUrl.searchParams.set('lang', currentGameLanguage);
      currentUrl.searchParams.set('contrast', root.getAttribute('data-contrast') === 'high' ? 'true' : 'false');
      currentUrl.searchParams.set('motion', root.getAttribute('data-reduce-motion') === 'true' ? 'true' : 'false');
      currentUrl.searchParams.set('dyslexia', root.getAttribute('data-dyslexia') === 'true' ? 'true' : 'false');
      window.history.replaceState(window.history.state, '', currentUrl.href);
    } catch (error) {
      // URL syncing is optional; storage still preserves preferences.
    }

    document.querySelectorAll('a[href]').forEach((link) => {
      const originalHref = link.getAttribute('href');
      if (!originalHref || originalHref.startsWith('#') || /^(https?:|mailto:|tel:|javascript:)/i.test(originalHref)) {
        return;
      }

      try {
        const url = new URL(originalHref, window.location.href);
        const path = url.pathname.toLowerCase();
        if (!path.includes('.html') && !path.endsWith('/')) {
          return;
        }

        url.searchParams.set('theme', theme);
        url.searchParams.set('font', String(Number(font.toFixed(2))));
        url.searchParams.set('lang', currentGameLanguage);
        url.searchParams.set('contrast', root.getAttribute('data-contrast') === 'high' ? 'true' : 'false');
        url.searchParams.set('motion', root.getAttribute('data-reduce-motion') === 'true' ? 'true' : 'false');
        url.searchParams.set('dyslexia', root.getAttribute('data-dyslexia') === 'true' ? 'true' : 'false');
        link.href = url.href;
      } catch (error) {
        // Leave unusual URLs unchanged.
      }
    });
  }

  // ---- Theme ----
  const root = document.documentElement;
  const savedTheme = readUrlPreference('theme') || readPreference(storageKeys.theme, readPreference('ch_theme', 'light'));
  const savedScale = Number(readUrlPreference('font') || readPreference(storageKeys.fontScale, '1')) || 1;
  const savedFont = savedScale >= 1.14 ? 'x-large' : savedScale >= 1.07 ? 'large' : 'normal';
  const urlContrast = readUrlPreference('contrast');
  const storedContrast = readPreference(storageKeys.contrast, readPreference('ch_contrast', 'normal'));
  const savedContrast = urlContrast !== null
    ? (urlContrast === 'true' ? 'high' : 'normal')
    : (storedContrast === 'true' || storedContrast === 'high' ? 'high' : 'normal');
  const savedMotion = readUrlPreference('motion') || readPreference(storageKeys.motion, readPreference('ch_reduce_motion', 'false'));
  const savedDyslexia = readUrlPreference('dyslexia') || readPreference(storageKeys.dyslexia, readPreference('ch_dyslexia', 'false'));
  const savedLanguage = readUrlPreference('lang') || readPreference(storageKeys.language, 'en');

  root.setAttribute('data-theme', savedTheme === 'dark' ? 'dark' : 'light');
  root.style.fontSize = `${16 * Math.min(Math.max(savedScale, 0.9), 1.15)}px`;
  if (savedFont !== 'normal') root.setAttribute('data-font-size', savedFont);
  if (savedContrast === 'high') root.setAttribute('data-contrast', 'high');
  if (savedMotion === 'true') root.setAttribute('data-reduce-motion', 'true');
  if (savedDyslexia === 'true') root.setAttribute('data-dyslexia', 'true');
  applyGameTranslations(savedLanguage);

  // Theme toggle
  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    updateThemeIcon(root.getAttribute('data-theme'));
    themeBtn.addEventListener('click', () => {
      SoundManager.click();
      const current = root.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      writePreference(storageKeys.theme, next);
      updateThemeIcon(next);
      syncPreferenceLinks();
    });
  }
  function updateThemeIcon(theme) {
    if (!themeBtn) return;
    themeBtn.innerHTML = theme === 'dark' ? '☀️' : '🌙';
    themeBtn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    themeBtn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    themeBtn.innerHTML = theme === 'dark' ? iconMarkup.sun : iconMarkup.moon;
  }

  // ---- Sound Toggle ----
  const soundBtn = document.getElementById('sound-toggle');
  if (soundBtn) {
    updateSoundIcon();
    soundBtn.addEventListener('click', () => {
      SoundManager.toggle();
      updateSoundIcon();
      if (!SoundManager.muted) SoundManager.click();
    });
  }
  function updateSoundIcon() {
    if (!soundBtn) return;
    soundBtn.innerHTML = SoundManager.muted ? '🔇' : '🔊';
    soundBtn.setAttribute('aria-label', SoundManager.muted ? 'Unmute sounds' : 'Mute sounds');
    soundBtn.setAttribute('aria-pressed', SoundManager.muted ? 'false' : 'true');
    soundBtn.classList.toggle('muted', SoundManager.muted);
    soundBtn.innerHTML = SoundManager.muted ? iconMarkup.soundOff : iconMarkup.soundOn;
  }

  // ---- Hamburger Nav ----
  const hamburger = document.getElementById('nav-hamburger');
  const mobileNav = document.getElementById('nav-mobile');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      SoundManager.click();
      hamburger.classList.toggle('active');
      mobileNav.classList.toggle('active');
      const expanded = hamburger.classList.contains('active');
      hamburger.setAttribute('aria-expanded', expanded);
    });
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileNav.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ---- Accessibility Panel ----
  const a11yBtn = document.getElementById('a11y-toggle');
  const a11yPanel = document.getElementById('a11y-panel');
  if (a11yBtn && a11yPanel) {
    a11yBtn.innerHTML = iconMarkup.accessibility;
    a11yBtn.addEventListener('click', () => {
      SoundManager.click();
      a11yPanel.classList.toggle('active');
      a11yBtn.setAttribute('aria-expanded', a11yPanel.classList.contains('active'));
    });
    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!a11yPanel.contains(e.target) && e.target !== a11yBtn && !a11yBtn.contains(e.target)) {
        a11yPanel.classList.remove('active');
      }
    });

    // Font size buttons
    document.querySelectorAll('.a11y-font-btn').forEach(btn => {
      if (!btn.dataset.size) return;
      btn.classList.toggle('active', btn.dataset.size === savedFont || (btn.dataset.size === 'normal' && savedFont === 'normal'));
      btn.addEventListener('click', () => {
        SoundManager.click();
        document.querySelectorAll('.a11y-font-btn[data-size]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const size = btn.dataset.size;
        const scale = size === 'x-large' ? 1.15 : size === 'large' ? 1.08 : 1;
        if (size === 'normal') {
          root.removeAttribute('data-font-size');
        } else {
          root.setAttribute('data-font-size', size);
        }
        root.style.fontSize = `${16 * scale}px`;
        writePreference(storageKeys.fontScale, String(scale));
        syncPreferenceLinks();
      });
    });

    document.querySelectorAll('[data-language]').forEach(btn => {
      btn.addEventListener('click', () => {
        SoundManager.click();
        applyGameTranslations(btn.getAttribute('data-language') || 'en');
      });
    });

    // High contrast toggle
    const contrastToggle = document.getElementById('contrast-toggle');
    if (contrastToggle) {
      contrastToggle.checked = savedContrast === 'high';
      contrastToggle.addEventListener('change', () => {
        SoundManager.click();
        const val = contrastToggle.checked ? 'high' : 'normal';
        if (val === 'high') root.setAttribute('data-contrast', 'high');
        else root.removeAttribute('data-contrast');
        writePreference(storageKeys.contrast, contrastToggle.checked ? 'true' : 'false');
        writePreference('ch_contrast', val);
        syncPreferenceLinks();
      });
    }

    // Reduce motion toggle
    const motionToggle = document.getElementById('motion-toggle');
    if (motionToggle) {
      motionToggle.checked = savedMotion === 'true';
      motionToggle.addEventListener('change', () => {
        SoundManager.click();
        const val = motionToggle.checked ? 'true' : 'false';
        if (val === 'true') root.setAttribute('data-reduce-motion', 'true');
        else root.removeAttribute('data-reduce-motion');
        writePreference(storageKeys.motion, val);
        writePreference('ch_reduce_motion', val);
        syncPreferenceLinks();
      });
    }

    // Dyslexia font toggle
    const dyslexiaToggle = document.getElementById('dyslexia-toggle');
    if (dyslexiaToggle) {
      dyslexiaToggle.checked = savedDyslexia === 'true';
      dyslexiaToggle.addEventListener('change', () => {
        SoundManager.click();
        const val = dyslexiaToggle.checked ? 'true' : 'false';
        if (val === 'true') root.setAttribute('data-dyslexia', 'true');
        else root.removeAttribute('data-dyslexia');
        writePreference(storageKeys.dyslexia, val);
        writePreference('ch_dyslexia', val);
        syncPreferenceLinks();
      });
    }
  }

  window.addEventListener('storage', (event) => {
    if (event.key === storageKeys.theme) {
      const theme = event.newValue === 'dark' ? 'dark' : 'light';
      root.setAttribute('data-theme', theme);
      updateThemeIcon(theme);
      syncPreferenceLinks();
    }

    if (event.key === storageKeys.fontScale) {
      const scale = Math.min(Math.max(Number(event.newValue) || 1, 0.9), 1.15);
      root.style.fontSize = `${16 * scale}px`;
      root.removeAttribute('data-font-size');
      if (scale >= 1.14) root.setAttribute('data-font-size', 'x-large');
      else if (scale >= 1.07) root.setAttribute('data-font-size', 'large');
      syncPreferenceLinks();
    }

    if (event.key === storageKeys.language) {
      applyGameTranslations(event.newValue || 'en');
    }

    if (event.key === storageKeys.contrast) {
      if (event.newValue === 'true') root.setAttribute('data-contrast', 'high');
      else root.removeAttribute('data-contrast');
      const contrastToggle = document.getElementById('contrast-toggle');
      if (contrastToggle) contrastToggle.checked = event.newValue === 'true';
      syncPreferenceLinks();
    }

    if (event.key === storageKeys.motion) {
      if (event.newValue === 'true') root.setAttribute('data-reduce-motion', 'true');
      else root.removeAttribute('data-reduce-motion');
      const motionToggle = document.getElementById('motion-toggle');
      if (motionToggle) motionToggle.checked = event.newValue === 'true';
      syncPreferenceLinks();
    }

    if (event.key === storageKeys.dyslexia) {
      if (event.newValue === 'true') root.setAttribute('data-dyslexia', 'true');
      else root.removeAttribute('data-dyslexia');
      const dyslexiaToggle = document.getElementById('dyslexia-toggle');
      if (dyslexiaToggle) dyslexiaToggle.checked = event.newValue === 'true';
      syncPreferenceLinks();
    }
  });

  // ---- Scroll Reveal ----
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(el => observer.observe(el));
  }

  const deferredAnimations = document.querySelectorAll('.game-hero__diagram--deferred');
  if (deferredAnimations.length > 0) {
    if ('IntersectionObserver' in window) {
      const animationObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            animationObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.35, rootMargin: '0px 0px -8% 0px' });

      deferredAnimations.forEach(el => animationObserver.observe(el));
    } else {
      deferredAnimations.forEach(el => el.classList.add('is-visible'));
    }
  }

  // ---- Chatbot ----
  initChatbot();

  // ---- Cookie Banner ----
  const cookieBanner = document.getElementById('cookie-banner');
  const cookieAccept = document.getElementById('cookie-accept');
  if (cookieBanner && !localStorage.getItem('ch_cookie_accepted')) {
    setTimeout(() => cookieBanner.classList.add('active'), 1500);
  }
  if (cookieAccept) {
    cookieAccept.addEventListener('click', () => {
      SoundManager.click();
      localStorage.setItem('ch_cookie_accepted', 'true');
      cookieBanner.classList.remove('active');
    });
  }

  // Sound on interactive elements
  document.querySelectorAll('.btn, .nav__link, .card').forEach(el => {
    el.addEventListener('mouseenter', () => SoundManager.hover());
  });
});

// ---- Chatbot Logic ----
function initChatbot() {
  const toggle = document.getElementById('chatbot-toggle');
  const chatbot = document.getElementById('chatbot');
  if (!toggle || !chatbot) return;

  const messagesEl = chatbot.querySelector('.chatbot__messages');
  const inputEl = chatbot.querySelector('.chatbot__input');
  const sendBtn = chatbot.querySelector('.chatbot__send');
  const suggestionsEl = chatbot.querySelector('.chatbot__suggestions');
  const tabs = chatbot.querySelectorAll('.chatbot__tab');
  const chatView = chatbot.querySelector('.chatbot__chat-view');
  const contactForm = chatbot.querySelector('.chatbot__contact-form');

  let isOpen = false;
  let greeted = false;

  // Knowledge base
  const kb = {
    'circumference': 'The circumference of a circle is C = 2πr or C = πd, where r is the radius and d is the diameter. At GCSE level, you\'ll use π ≈ 3.14159.',
    'area': 'The area of a circle is A = πr², where r is the radius. Remember to square the radius first, then multiply by π.',
    'arc length': 'Arc length = (θ/360°) × 2πr, where θ is the central angle in degrees. It\'s a fraction of the circumference.',
    'sector area': 'Sector area = (θ/360°) × πr², where θ is the central angle. It\'s a fraction of the total area.',
    'tangent': 'A tangent to a circle is a line that touches the circle at exactly one point. Key theorem: The tangent is perpendicular (90°) to the radius at the point of contact.',
    'chord': 'A chord is a line segment connecting two points on a circle. The perpendicular from the centre to a chord bisects the chord.',
    'diameter': 'The diameter is a chord that passes through the centre. It\'s the longest chord and equals twice the radius (d = 2r).',
    'radius': 'The radius is the distance from the centre to any point on the circle. All radii of a circle are equal.',
    'angle at centre': 'The angle at the centre theorem states that the angle at the centre is twice the angle at the circumference when both are subtended by the same arc.',
    'angle in semicircle': 'The angle in a semicircle is always 90°. If one side of a triangle inscribed in a circle is the diameter, the opposite angle is a right angle.',
    'cyclic quadrilateral': 'In a cyclic quadrilateral (all vertices on the circle), opposite angles sum to 180°.',
    'alternate segment': 'The alternate segment theorem: The angle between a tangent and a chord equals the angle in the alternate segment.',
    'hello': 'Hello! 👋 I\'m Atlas Guide, your geometry game hall assistant. Ask me about circle topics or which game to try next.',
    'help': 'I can help with: circumference, area, arc length, sector area, tangent, chord, angle theorems, cyclic quadrilaterals, and more. What would you like to learn?',
    'game': 'Arcade Atlas includes two circle challenges: Cyber Vault for theorem logic and Angle Lab for faster visual practice.',
    'quiz': 'This standalone page focuses on games rather than quizzes, but I can still explain the circle idea you are practising.',
  };

  const suggestions = ['Circumference', 'Area', 'Tangent', 'Chord', 'Angle theorems', 'Help'];

  toggle.addEventListener('click', () => {
    SoundManager.click();
    isOpen = !isOpen;
    toggle.classList.toggle('active', isOpen);
    chatbot.classList.toggle('active', isOpen);
    toggle.innerHTML = isOpen ? '✕' : '💬';
    if (isOpen && !greeted) {
      greeted = true;
      setTimeout(() => {
        addBotMsg('Hello! 👋 I\'m Atlas Guide. Ask me about circle geometry, or use the quick topics below to warm up before playing.');
        showSuggestions();
      }, 500);
    }
    if (isOpen) inputEl?.focus();
  });

  // Tabs
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      SoundManager.click();
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const view = tab.dataset.tab;
      if (view === 'chat') {
        chatView.style.display = 'flex';
        contactForm.classList.remove('active');
      } else {
        chatView.style.display = 'none';
        contactForm.classList.add('active');
      }
    });
  });

  function addBotMsg(text) {
    SoundManager.notification();
    const div = document.createElement('div');
    div.className = 'chatbot__msg chatbot__msg--bot';
    div.setAttribute('role', 'log');
    div.textContent = text;
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function addUserMsg(text) {
    const div = document.createElement('div');
    div.className = 'chatbot__msg chatbot__msg--user';
    div.textContent = text;
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function showSuggestions() {
    if (!suggestionsEl) return;
    suggestionsEl.innerHTML = '';
    suggestions.forEach(s => {
      const btn = document.createElement('button');
      btn.className = 'chatbot__suggestion';
      btn.textContent = s;
      btn.addEventListener('click', () => {
        SoundManager.click();
        handleQuery(s);
      });
      suggestionsEl.appendChild(btn);
    });
  }

  function handleQuery(text) {
    addUserMsg(text);
    const lower = text.toLowerCase().trim();
    let response = null;
    for (const [key, val] of Object.entries(kb)) {
      if (lower.includes(key)) { response = val; break; }
    }
    if (!response) {
      if (lower.includes('hi') || lower.includes('hey')) response = kb['hello'];
      else response = "That's a great question. I can help with circle basics and point you toward the game that best matches the skill you want to practise: circumference, area, arc length, sector area, tangent, chord, or angle theorems.";
    }
    setTimeout(() => addBotMsg(response), 600);
  }

  if (sendBtn && inputEl) {
    const send = () => {
      const text = inputEl.value.trim();
      if (!text) return;
      handleQuery(text);
      inputEl.value = '';
    };
    sendBtn.addEventListener('click', send);
    inputEl.addEventListener('keydown', (e) => { if (e.key === 'Enter') send(); });
  }

  // Contact form submission
  const contactSubmit = document.getElementById('contact-submit');
  if (contactSubmit) {
    contactSubmit.addEventListener('click', (e) => {
      e.preventDefault();
      SoundManager.success();
      const name = document.getElementById('contact-name')?.value;
      const email = document.getElementById('contact-email')?.value;
      const msg = document.getElementById('contact-message')?.value;
      if (name && email && msg) {
        contactSubmit.textContent = '✓ Sent!';
        contactSubmit.disabled = true;
        contactSubmit.style.background = 'var(--accent-green)';
        setTimeout(() => {
          contactSubmit.textContent = 'Send Message';
          contactSubmit.disabled = false;
          contactSubmit.style.background = '';
          document.getElementById('contact-name').value = '';
          document.getElementById('contact-email').value = '';
          document.getElementById('contact-message').value = '';
        }, 3000);
      }
    });
  }
}
