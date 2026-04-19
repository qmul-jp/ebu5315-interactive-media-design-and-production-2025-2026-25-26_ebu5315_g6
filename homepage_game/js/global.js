// ============================================
// Arcade Atlas - Global JavaScript
// Navigation, Theme, Accessibility, Chatbot
// ============================================

const uiText = {
  en: {
    title: 'Arcade Atlas - Geometry Game Hall',
    description: 'Arcade Atlas is a standalone geometry game hall with interactive circle challenges and theorem visualisations designed for quick, accessible play.',
    'skip-link': 'Skip to main content',
    'nav-game': 'Game',
    'a11y-title': 'Accessibility',
    'a11y-language': 'Language',
    'a11y-font-size': 'Font Size',
    'a11y-high-contrast': 'High Contrast',
    'a11y-reduce-motion': 'Reduce Motion',
    'a11y-dyslexia': 'Dyslexia-friendly Font',
    'hero-label': 'Independent Game Hall',
    'hero-title': 'Train circle geometry like an arcade campaign.',
    'hero-copy': 'Arcade Atlas brings together quick-fire drills, theorem logic, and live visual exploration in one focused hub. Start with the mode that matches your energy, then build toward faster and more confident GCSE circle work.',
    'hero-browse': 'Browse the missions',
    'hero-explorer': 'Start with explorer mode',
    'stat-modes': 'learning modes',
    'stat-scenes': 'circle theorem scenes',
    'stat-aligned': 'aligned practice',
    'route-eyebrow': 'Suggested route',
    'route-title': 'Build intuition, then speed.',
    'route-step-1-title': 'See it live',
    'route-step-1-copy': 'Use Circle Theorem Explorer to manipulate arcs, tangents, and cyclic shapes before answering anything.',
    'route-step-2-title': 'Lock in theorem recall',
    'route-step-2-copy': 'Move into Cyber Vault for calmer theorem questions with a timer and score rhythm.',
    'route-step-3-title': 'Sharpen judgement',
    'route-step-3-copy': 'Finish in Angle Lab to build quicker central-angle to inscribed-angle recognition.',
    'hub-label': 'Choose by learning goal',
    'hub-title': 'Three ways to practise the same circle ideas.',
    'hub-copy': 'Each mode teaches a different part of the skill stack: visual understanding, theorem recall, or rapid angle judgement. Pick one based on how you want to study today.',
    'vault-tag': 'Logic / Circle Theorems',
    'vault-copy': 'Tackle cyclic quadrilateral angle challenges in a calmer arcade format, with timed rounds and steady score building.',
    'vault-focus-label': 'Best for methodical practice',
    'vault-focus-strong': 'Theorem recall + structured solving',
    'vault-meta-1': 'Timer + score system',
    'vault-meta-2': 'Language and text-size settings',
    'vault-meta-3': 'Keyboard + mobile friendly controls',
    'vault-badge': 'Pace: steady',
    'vault-launch': 'Launch Cyber Vault',
    'sniper-tag': 'Reflex / Spatial Awareness',
    'sniper-copy': 'Read central angles, estimate the matching inscribed angle, and build fast visual judgement through instant feedback.',
    'sniper-focus-label': 'Best for quick warm-ups',
    'sniper-focus-strong': 'Visual judgement + speed under pressure',
    'sniper-meta-1': 'Fast central-to-inscribed angle training',
    'sniper-meta-2': 'Visual feedback on the same intercepted arc',
    'sniper-meta-3': 'Desktop and mobile compatible',
    'sniper-badge': 'Pace: fast',
    'sniper-launch': 'Launch Angle Lab',
    'explorer-tag': 'Visualisation / Circle Theorems',
    'explorer-copy': 'Manipulate live diagrams to observe how GCSE circle theorems behave, including semicircles, tangents, chords, cyclic quadrilaterals, and equal angles in the same segment.',
    'explorer-focus-label': 'Best for concept building',
    'explorer-focus-strong': 'Interactive diagrams + intuition first',
    'explorer-meta-1': 'Seven interactive theorem scenes',
    'explorer-meta-2': 'Live values, angle readouts, and guided explanations',
    'explorer-meta-3': 'Built for desktop and mobile touch play',
    'explorer-badge': 'Pace: exploratory',
    'explorer-launch': 'Open Theorem Explorer',
    'path-label': 'Learning pathway',
    'path-title': 'A stronger homepage route for mixed study sessions.',
    'path-copy': 'Begin with Circle Theorem Explorer to build intuition from live diagrams, then move to Cyber Vault for methodical theorem questions and Angle Lab for a faster central-to-inscribed angle drill. Together, the three activities cover visual understanding, theorem recall, and quick judgement.',
    'path-pill-1': 'Visual understanding',
    'path-pill-2': 'Theorem recall',
    'path-pill-3': 'Quick judgement',
    'path-action-1': 'Explore Theorems',
    'path-action-2': 'Play Cyber Vault',
    'path-action-3': 'Play Angle Lab',
    'footer-copy-1': '© 2026 Arcade Atlas. A standalone circle game hall for GCSE learners.',
    'footer-copy-2': 'Accessible, focused, and free to play.',
    'chatbot-status': 'Online',
    'chatbot-tab-chat': 'Chat',
    'chatbot-tab-contact': 'Contact Us',
    'chatbot-input-placeholder': 'Ask about circle skills or the games...',
    'chatbot-input-aria': 'Type your message',
    'chatbot-send-aria': 'Send message',
    'contact-name-label': 'Name',
    'contact-name-placeholder': 'Your name',
    'contact-email-label': 'Email',
    'contact-email-placeholder': 'you@example.com',
    'contact-message-label': 'Message',
    'contact-message-placeholder': 'Your message...',
    'contact-submit': 'Send Message',
    'contact-submit-sent': 'Sent!',
    'cookie-copy': 'We use localStorage to save your preferences. No personal data is collected.',
    'cookie-accept': 'Got it',
    'sound-on-aria': 'Mute sounds',
    'sound-off-aria': 'Unmute sounds',
    'theme-dark-aria': 'Switch to light mode',
    'theme-light-aria': 'Switch to dark mode',
    'a11y-open-aria': 'Accessibility settings',
    'menu-open-aria': 'Toggle menu'
  },
  zh: {
    title: 'Arcade Atlas - 几何游戏大厅',
    description: 'Arcade Atlas 是一个独立的几何游戏大厅，提供交互式圆几何挑战和定理可视化，适合快速且易用的学习体验。',
    'skip-link': '跳到主要内容',
    'nav-game': '游戏',
    'a11y-title': '无障碍设置',
    'a11y-language': '语言',
    'a11y-font-size': '字体大小',
    'a11y-high-contrast': '高对比度',
    'a11y-reduce-motion': '减少动画',
    'a11y-dyslexia': '阅读友好字体',
    'hero-label': '独立游戏大厅',
    'hero-title': '像街机闯关一样训练圆几何。',
    'hero-copy': 'Arcade Atlas 把快节奏练习、定理推理和动态可视化整合到一个专注的学习中心里。先选择最适合你当下状态的模式，再逐步建立更快、更自信的 GCSE 圆几何能力。',
    'hero-browse': '浏览任务',
    'hero-explorer': '先从演示模式开始',
    'stat-modes': '学习模式',
    'stat-scenes': '圆定理场景',
    'stat-aligned': 'GCSE 对齐练习',
    'route-eyebrow': '建议路线',
    'route-title': '先建立直觉，再提升速度。',
    'route-step-1-title': '先看动态演示',
    'route-step-1-copy': '先用 Circle Theorem Explorer 操作弧、切线和圆内四边形，再开始答题。',
    'route-step-2-title': '巩固定理回忆',
    'route-step-2-copy': '接着进入 Cyber Vault，在计时和分数节奏下完成更平稳的定理题。',
    'route-step-3-title': '强化判断速度',
    'route-step-3-copy': '最后进入 Angle Lab，更快建立圆心角与圆周角之间的识别能力。',
    'hub-label': '按学习目标选择',
    'hub-title': '用三种方式练习同一组圆几何知识。',
    'hub-copy': '每个模式分别训练不同能力：图形理解、定理回忆，或快速角度判断。根据你今天想怎么学来选择。',
    'vault-tag': '逻辑 / 圆定理',
    'vault-copy': '在更平稳的街机节奏中解决圆内接四边形角度挑战，结合计时回合与分数累积。',
    'vault-focus-label': '适合系统练习',
    'vault-focus-strong': '定理回忆 + 结构化求解',
    'vault-meta-1': '计时 + 分数系统',
    'vault-meta-2': '语言与字号设置',
    'vault-meta-3': '支持键盘与移动端操作',
    'vault-badge': '节奏：稳定',
    'vault-launch': '启动 Cyber Vault',
    'sniper-tag': '反应 / 空间感知',
    'sniper-copy': '读取圆心角，估算对应的圆周角，并通过即时反馈建立快速的图形判断能力。',
    'sniper-focus-label': '适合快速热身',
    'sniper-focus-strong': '图形判断 + 压力下速度',
    'sniper-meta-1': '快速训练圆心角到圆周角',
    'sniper-meta-2': '同一所对弧的即时图形反馈',
    'sniper-meta-3': '兼容桌面端与移动端',
    'sniper-badge': '节奏：快速',
    'sniper-launch': '启动 Angle Lab',
    'explorer-tag': '可视化 / 圆定理',
    'explorer-copy': '通过操作动态几何图，观察 GCSE 圆定理如何变化，包括半圆、切线、弦、圆内接四边形和同弧所对角等内容。',
    'explorer-focus-label': '适合概念建立',
    'explorer-focus-strong': '交互图形 + 先形成直觉',
    'explorer-meta-1': '七个互动定理场景',
    'explorer-meta-2': '实时数值、角度读数与引导说明',
    'explorer-meta-3': '为桌面端和移动触控优化',
    'explorer-badge': '节奏：探索',
    'explorer-launch': '打开定理演示器',
    'path-label': '学习路径',
    'path-title': '适合混合学习的更完整路线。',
    'path-copy': '先用 Circle Theorem Explorer 从动态图形建立直觉，再进入 Cyber Vault 做更系统的定理题，最后用 Angle Lab 进行更快的圆心角与圆周角判断训练。三者一起覆盖图形理解、定理回忆和快速判断。',
    'path-pill-1': '图形理解',
    'path-pill-2': '定理回忆',
    'path-pill-3': '快速判断',
    'path-action-1': '探索定理',
    'path-action-2': '游玩 Cyber Vault',
    'path-action-3': '游玩 Angle Lab',
    'footer-copy-1': '© 2026 Arcade Atlas。面向 GCSE 学习者的独立圆几何游戏大厅。',
    'footer-copy-2': '易用、专注、免费体验。',
    'chatbot-status': '在线',
    'chatbot-tab-chat': '聊天',
    'chatbot-tab-contact': '联系我们',
    'chatbot-input-placeholder': '可以问圆几何知识或游戏相关问题……',
    'chatbot-input-aria': '输入你的消息',
    'chatbot-send-aria': '发送消息',
    'contact-name-label': '姓名',
    'contact-name-placeholder': '你的姓名',
    'contact-email-label': '邮箱',
    'contact-email-placeholder': 'you@example.com',
    'contact-message-label': '留言',
    'contact-message-placeholder': '请输入你的消息……',
    'contact-submit': '发送消息',
    'contact-submit-sent': '已发送！',
    'cookie-copy': '我们使用 localStorage 保存你的偏好设置，不会收集个人数据。',
    'cookie-accept': '知道了',
    'sound-on-aria': '关闭声音',
    'sound-off-aria': '开启声音',
    'theme-dark-aria': '切换到浅色模式',
    'theme-light-aria': '切换到深色模式',
    'a11y-open-aria': '无障碍设置',
    'menu-open-aria': '切换菜单'
  }
};

function getLangPack(lang) {
  return uiText[lang] || uiText.en;
}

function currentLang() {
  return document.documentElement.getAttribute('data-lang') || 'en';
}

function applyLanguage(lang) {
  const root = document.documentElement;
  const pack = getLangPack(lang);
  root.setAttribute('data-lang', lang);
  root.lang = lang === 'zh' ? 'zh-CN' : 'en';
  localStorage.setItem('ch_lang', lang);

  document.title = pack.title;
  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription) metaDescription.setAttribute('content', pack.description);

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (pack[key]) el.textContent = pack[key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (pack[key]) el.setAttribute('placeholder', pack[key]);
  });
  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const key = el.dataset.i18nAria;
    if (pack[key]) el.setAttribute('aria-label', pack[key]);
  });
  document.querySelectorAll('[data-lang]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  const themeBtn = document.getElementById('theme-toggle');
  const soundBtn = document.getElementById('sound-toggle');
  const a11yBtn = document.getElementById('a11y-toggle');
  const hamburger = document.getElementById('nav-hamburger');

  if (themeBtn) {
    const isDark = root.getAttribute('data-theme') === 'dark';
    themeBtn.setAttribute('aria-label', pack[isDark ? 'theme-dark-aria' : 'theme-light-aria']);
  }
  if (soundBtn) {
    soundBtn.setAttribute('aria-label', pack[SoundManager.muted ? 'sound-off-aria' : 'sound-on-aria']);
  }
  if (a11yBtn) a11yBtn.setAttribute('aria-label', pack['a11y-open-aria']);
  if (hamburger) hamburger.setAttribute('aria-label', pack['menu-open-aria']);

  const contactSubmit = document.getElementById('contact-submit');
  if (contactSubmit && !contactSubmit.disabled) {
    contactSubmit.textContent = pack['contact-submit'];
  }
}

function getChatbotLocale(lang) {
  const locales = {
    en: {
      suggestions: ['Circumference', 'Area', 'Tangent', 'Chord', 'Angle theorems', 'Help'],
      greeting: "Hello! I'm Atlas Guide. Ask me about circle geometry, or use the quick topics below to warm up before playing.",
      fallback: "That's a great question. I can help with circle basics and point you toward the game that best matches the skill you want to practise: circumference, area, arc length, sector area, tangent, chord, or angle theorems.",
      kb: {
        circumference: 'The circumference of a circle is C = 2pr or C = pd, where r is the radius and d is the diameter.',
        area: 'The area of a circle is A = pr^2, where r is the radius. Square the radius first, then multiply by p.',
        'arc length': 'Arc length = (angle/360) x 2pr. It is the fraction of the circumference covered by the central angle.',
        'sector area': 'Sector area = (angle/360) x pr^2. It is the fraction of the circle area covered by the sector.',
        tangent: 'A tangent touches the circle at exactly one point and is perpendicular to the radius at that point.',
        chord: 'A chord joins two points on a circle. A line from the centre that is perpendicular to a chord bisects it.',
        diameter: 'The diameter passes through the centre and equals twice the radius.',
        radius: 'The radius is the distance from the centre to the circle. All radii in the same circle are equal.',
        'angle at centre': 'The angle at the centre is twice the angle at the circumference when both stand on the same arc.',
        'angle in semicircle': 'The angle in a semicircle is always 90 degrees.',
        'cyclic quadrilateral': 'Opposite angles in a cyclic quadrilateral add up to 180 degrees.',
        'alternate segment': 'The angle between a tangent and a chord equals the angle in the opposite segment.',
        hello: "Hello! I'm Atlas Guide, your geometry game hall assistant.",
        help: 'I can help with circumference, area, arc length, sector area, tangent, chord, and angle theorems.',
        game: 'Arcade Atlas includes Cyber Vault for theorem logic and Angle Lab for faster visual practice.',
        quiz: 'This page focuses on games, but I can still explain the circle idea you are practising.'
      }
    },
    zh: {
      suggestions: ['周长', '面积', '切线', '弦', '角定理', '帮助'],
      greeting: '你好，我是 Atlas Guide。你可以问我圆几何知识，也可以先点下面的快捷主题热身。',
      fallback: '这是个好问题。我可以帮你解释圆的基础概念，并推荐最适合你当前练习目标的游戏，比如周长、面积、弧长、扇形面积、切线、弦和角定理。',
      kb: {
        '周长': '圆的周长公式是 C = 2pr 或 C = pd，其中 r 是半径，d 是直径。',
        circumference: '圆的周长公式是 C = 2pr 或 C = pd，其中 r 是半径，d 是直径。',
        '面积': '圆的面积公式是 A = pr^2。先把半径平方，再乘以 p。',
        area: '圆的面积公式是 A = pr^2。先把半径平方，再乘以 p。',
        '弧长': '弧长 = (圆心角/360) x 2pr，本质上是整条圆周的一部分。',
        'arc length': '弧长 = (圆心角/360) x 2pr，本质上是整条圆周的一部分。',
        '扇形': '扇形面积 = (圆心角/360) x pr^2，本质上是整个圆面积的一部分。',
        'sector area': '扇形面积 = (圆心角/360) x pr^2，本质上是整个圆面积的一部分。',
        '切线': '切线只在一个点接触圆，并且在切点处与半径垂直。',
        tangent: '切线只在一个点接触圆，并且在切点处与半径垂直。',
        '弦': '弦是连接圆上两点的线段。圆心到弦的垂线会平分这条弦。',
        chord: '弦是连接圆上两点的线段。圆心到弦的垂线会平分这条弦。',
        '直径': '直径经过圆心，长度等于两倍半径。',
        diameter: '直径经过圆心，长度等于两倍半径。',
        '半径': '半径是圆心到圆上一点的距离，同一个圆里所有半径都相等。',
        radius: '半径是圆心到圆上一点的距离，同一个圆里所有半径都相等。',
        '圆心角': '同弧所对时，圆心角等于圆周角的两倍。',
        'angle at centre': '同弧所对时，圆心角等于圆周角的两倍。',
        '半圆': '半圆所对的圆周角恒为 90 度。',
        'angle in semicircle': '半圆所对的圆周角恒为 90 度。',
        '圆内接四边形': '圆内接四边形的对角和等于 180 度。',
        'cyclic quadrilateral': '圆内接四边形的对角和等于 180 度。',
        '切割线': '切线与弦所成的角，等于弦在对侧弧上所对的圆周角。',
        'alternate segment': '切线与弦所成的角，等于弦在对侧弧上所对的圆周角。',
        '你好': '你好，我是 Atlas Guide，很高兴帮你一起学圆几何。',
        hello: '你好，我是 Atlas Guide，很高兴帮你一起学圆几何。',
        '帮助': '我可以帮你解释周长、面积、弧长、扇形面积、切线、弦和角定理。',
        help: '我可以帮你解释周长、面积、弧长、扇形面积、切线、弦和角定理。',
        '游戏': 'Arcade Atlas 目前包括 Cyber Vault 和 Angle Lab 两个主要游戏，也可以先去定理演示器建立直觉。',
        game: 'Arcade Atlas 目前包括 Cyber Vault 和 Angle Lab 两个主要游戏，也可以先去定理演示器建立直觉。'
      }
    }
  };

  return locales[lang] || locales.en;
}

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

  const root = document.documentElement;
  const savedLang = localStorage.getItem('ch_lang') || 'en';
  const savedTheme = localStorage.getItem('ch_theme') || 'dark';
  const savedFont = localStorage.getItem('ch_font_size') || 'normal';
  const savedContrast = localStorage.getItem('ch_contrast') || 'normal';
  const savedMotion = localStorage.getItem('ch_reduce_motion') || 'false';
  const savedDyslexia = localStorage.getItem('ch_dyslexia') || 'false';

  root.setAttribute('data-theme', savedTheme);
  if (savedFont !== 'normal') root.setAttribute('data-font-size', savedFont);
  if (savedContrast === 'high') root.setAttribute('data-contrast', 'high');
  if (savedMotion === 'true') root.setAttribute('data-reduce-motion', 'true');
  if (savedDyslexia === 'true') root.setAttribute('data-dyslexia', 'true');
  applyLanguage(savedLang);

  const themeBtn = document.getElementById('theme-toggle');
  const soundBtn = document.getElementById('sound-toggle');
  const a11yBtn = document.getElementById('a11y-toggle');
  const hamburger = document.getElementById('nav-hamburger');
  const mobileNav = document.getElementById('nav-mobile');
  const a11yPanel = document.getElementById('a11y-panel');

  function updateThemeIcon(theme) {
    if (!themeBtn) return;
    themeBtn.innerHTML = theme === 'dark' ? iconMarkup.sun : iconMarkup.moon;
    themeBtn.setAttribute('aria-label', getLangPack(currentLang())[theme === 'dark' ? 'theme-dark-aria' : 'theme-light-aria']);
  }

  function updateSoundIcon() {
    if (!soundBtn) return;
    soundBtn.classList.toggle('muted', SoundManager.muted);
    soundBtn.innerHTML = SoundManager.muted ? iconMarkup.soundOff : iconMarkup.soundOn;
    soundBtn.setAttribute('aria-label', getLangPack(currentLang())[SoundManager.muted ? 'sound-off-aria' : 'sound-on-aria']);
  }

  if (themeBtn) {
    updateThemeIcon(savedTheme);
    themeBtn.addEventListener('click', () => {
      SoundManager.click();
      const current = root.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('ch_theme', next);
      updateThemeIcon(next);
      applyLanguage(currentLang());
    });
  }

  if (soundBtn) {
    updateSoundIcon();
    soundBtn.addEventListener('click', () => {
      SoundManager.toggle();
      updateSoundIcon();
      if (!SoundManager.muted) SoundManager.click();
    });
  }

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      SoundManager.click();
      hamburger.classList.toggle('active');
      mobileNav.classList.toggle('active');
      const expanded = hamburger.classList.contains('active');
      hamburger.setAttribute('aria-expanded', String(expanded));
      document.body.style.overflow = expanded ? 'hidden' : '';
    });
    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileNav.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  if (a11yBtn && a11yPanel) {
    a11yBtn.innerHTML = iconMarkup.accessibility;
    a11yBtn.addEventListener('click', () => {
      SoundManager.click();
      a11yPanel.classList.toggle('active');
      a11yBtn.setAttribute('aria-expanded', String(a11yPanel.classList.contains('active')));
    });

    document.addEventListener('click', (e) => {
      if (!a11yPanel.contains(e.target) && e.target !== a11yBtn && !a11yBtn.contains(e.target)) {
        a11yPanel.classList.remove('active');
      }
    });

    document.querySelectorAll('.a11y-font-btn[data-size]').forEach((btn) => {
      if (btn.dataset.size === savedFont || (btn.dataset.size === 'normal' && savedFont === 'normal')) {
        btn.classList.add('active');
      }
      btn.addEventListener('click', () => {
        SoundManager.click();
        document.querySelectorAll('.a11y-font-btn[data-size]').forEach((node) => node.classList.remove('active'));
        btn.classList.add('active');
        const size = btn.dataset.size;
        if (size === 'normal') root.removeAttribute('data-font-size');
        else root.setAttribute('data-font-size', size);
        localStorage.setItem('ch_font_size', size);
      });
    });

    document.querySelectorAll('[data-lang]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === savedLang);
      btn.addEventListener('click', () => {
        SoundManager.click();
        applyLanguage(btn.dataset.lang);
        updateThemeIcon(root.getAttribute('data-theme'));
        updateSoundIcon();
      });
    });

    const contrastToggle = document.getElementById('contrast-toggle');
    if (contrastToggle) {
      contrastToggle.checked = savedContrast === 'high';
      contrastToggle.addEventListener('change', () => {
        SoundManager.click();
        const val = contrastToggle.checked ? 'high' : 'normal';
        if (val === 'high') root.setAttribute('data-contrast', 'high');
        else root.removeAttribute('data-contrast');
        localStorage.setItem('ch_contrast', val);
      });
    }

    const motionToggle = document.getElementById('motion-toggle');
    if (motionToggle) {
      motionToggle.checked = savedMotion === 'true';
      motionToggle.addEventListener('change', () => {
        SoundManager.click();
        const val = motionToggle.checked ? 'true' : 'false';
        if (val === 'true') root.setAttribute('data-reduce-motion', 'true');
        else root.removeAttribute('data-reduce-motion');
        localStorage.setItem('ch_reduce_motion', val);
      });
    }

    const dyslexiaToggle = document.getElementById('dyslexia-toggle');
    if (dyslexiaToggle) {
      dyslexiaToggle.checked = savedDyslexia === 'true';
      dyslexiaToggle.addEventListener('change', () => {
        SoundManager.click();
        const val = dyslexiaToggle.checked ? 'true' : 'false';
        if (val === 'true') root.setAttribute('data-dyslexia', 'true');
        else root.removeAttribute('data-dyslexia');
        localStorage.setItem('ch_dyslexia', val);
      });
    }
  }

  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach((el) => observer.observe(el));
  }

  initChatbot();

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

  document.querySelectorAll('.btn, .nav__link, .card').forEach((el) => {
    el.addEventListener('mouseenter', () => SoundManager.hover());
  });
});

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
  const contactSubmit = document.getElementById('contact-submit');

  let isOpen = false;
  let greeted = false;

  function locale() {
    return getChatbotLocale(currentLang());
  }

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
    locale().suggestions.forEach((suggestion) => {
      const btn = document.createElement('button');
      btn.className = 'chatbot__suggestion';
      btn.textContent = suggestion;
      btn.addEventListener('click', () => {
        SoundManager.click();
        handleQuery(suggestion);
      });
      suggestionsEl.appendChild(btn);
    });
  }

  function handleQuery(text) {
    addUserMsg(text);
    const normalized = text.toLowerCase().trim();
    const knowledge = locale().kb;
    let response = null;

    for (const [key, value] of Object.entries(knowledge)) {
      if (normalized.includes(key.toLowerCase())) {
        response = value;
        break;
      }
    }

    if (!response) {
      if (normalized.includes('hi') || normalized.includes('hey') || normalized.includes('你好')) response = knowledge.hello;
      else response = locale().fallback;
    }

    setTimeout(() => addBotMsg(response), 600);
  }

  toggle.addEventListener('click', () => {
    SoundManager.click();
    isOpen = !isOpen;
    toggle.classList.toggle('active', isOpen);
    chatbot.classList.toggle('active', isOpen);
    if (isOpen && !greeted) {
      greeted = true;
      setTimeout(() => {
        addBotMsg(locale().greeting);
        showSuggestions();
      }, 500);
    } else if (isOpen) {
      showSuggestions();
    }
    if (isOpen) inputEl?.focus();
  });

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      SoundManager.click();
      tabs.forEach((node) => node.classList.remove('active'));
      tab.classList.add('active');
      if (tab.dataset.tab === 'chat') {
        chatView.style.display = 'flex';
        contactForm.classList.remove('active');
      } else {
        chatView.style.display = 'none';
        contactForm.classList.add('active');
      }
    });
  });

  if (sendBtn && inputEl) {
    const send = () => {
      const text = inputEl.value.trim();
      if (!text) return;
      handleQuery(text);
      inputEl.value = '';
    };
    sendBtn.addEventListener('click', send);
    inputEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') send();
    });
  }

  if (contactSubmit) {
    contactSubmit.addEventListener('click', (e) => {
      e.preventDefault();
      SoundManager.success();
      const name = document.getElementById('contact-name')?.value;
      const email = document.getElementById('contact-email')?.value;
      const msg = document.getElementById('contact-message')?.value;
      if (name && email && msg) {
        contactSubmit.textContent = getLangPack(currentLang())['contact-submit-sent'];
        contactSubmit.disabled = true;
        contactSubmit.style.background = 'var(--accent-green)';
        setTimeout(() => {
          contactSubmit.textContent = getLangPack(currentLang())['contact-submit'];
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
