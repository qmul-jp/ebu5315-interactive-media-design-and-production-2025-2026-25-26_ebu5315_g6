const sharedSettingsApi = window.CircleWiseSettings || null;

function readStoredPreference(key) {
  if (sharedSettingsApi && typeof sharedSettingsApi.readStorageValue === 'function') {
    return sharedSettingsApi.readStorageValue(key);
  }

  try {
    return localStorage.getItem(key);
  } catch (error) {
    return null;
  }
}

function writeStoredPreference(key, value) {
  if (sharedSettingsApi && typeof sharedSettingsApi.writeStorageValue === 'function') {
    sharedSettingsApi.writeStorageValue(key, value);
    return;
  }

  try {
    localStorage.setItem(key, value);
  } catch (error) {
    // Ignore storage errors; runtime state still works.
  }
}

const CircleWiseSound = (() => {
  let audioContext = null;
  let isMuted = false;
  let volume = 0.3;

  function getContext() {
    if (!audioContext) {
      audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
    return audioContext;
  }

  function resumeContext() {
    const context = getContext();
    if (context.state === 'suspended') {
      context.resume();
    }
  }

  try {
    const storedMuted = readStoredPreference('circlewise-sound-muted');
    if (storedMuted !== null) isMuted = storedMuted === 'true';
    const storedVolume = readStoredPreference('circlewise-sound-volume');
    if (storedVolume !== null) {
      volume = Math.max(0, Math.min(1, parseFloat(storedVolume) || 0.3));
    }
  } catch (error) {
    isMuted = false;
    volume = 0.3;
  }

  function tone(frequency, duration, type = 'sine', multiplier = 1) {
    if (isMuted) return;

    resumeContext();
    const context = getContext();
    const oscillator = context.createOscillator();
    const gain = context.createGain();

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, context.currentTime);
    gain.gain.setValueAtTime(volume * multiplier, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + duration);

    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(context.currentTime);
    oscillator.stop(context.currentTime + duration);
  }

  function init() {
    const unlock = () => {
      resumeContext();
      document.removeEventListener('click', unlock);
      document.removeEventListener('touchstart', unlock);
      document.removeEventListener('keydown', unlock);
    };

    document.addEventListener('click', unlock);
    document.addEventListener('touchstart', unlock);
    document.addEventListener('keydown', unlock);
  }

  return {
    click() {
      tone(800, 0.08, 'sine', 0.4);
    },
    hover() {
      tone(600, 0.05, 'sine', 0.15);
    },
    success() {
      tone(523.25, 0.15, 'sine', 0.5);
      setTimeout(() => tone(659.25, 0.15, 'sine', 0.5), 100);
      setTimeout(() => tone(783.99, 0.2, 'sine', 0.5), 200);
    },
    error() {
      tone(200, 0.3, 'square', 0.3);
      setTimeout(() => tone(150, 0.3, 'square', 0.3), 150);
    },
    notification() {
      tone(880, 0.1, 'sine', 0.4);
      setTimeout(() => tone(1108.73, 0.15, 'sine', 0.4), 120);
    },
    pop() {
      tone(1200, 0.05, 'sine', 0.5);
    },
    toggle() {
      isMuted = !isMuted;
      writeStoredPreference('circlewise-sound-muted', isMuted ? 'true' : 'false');
      return isMuted;
    },
    setMuted(nextMuted) {
      isMuted = Boolean(nextMuted);
      writeStoredPreference('circlewise-sound-muted', isMuted ? 'true' : 'false');
    },
    setVolume(nextVolume) {
      volume = Math.max(0, Math.min(1, Number(nextVolume) || 0));
      writeStoredPreference('circlewise-sound-volume', String(volume));
    },
    get muted() {
      return isMuted;
    },
    get currentVolume() {
      return volume;
    },
    init
  };
})();

window.CircleWiseSound = CircleWiseSound;
CircleWiseSound.init();

const quizTranslations = {
  en: {
    'common.brandName': 'CircleWise',
    'common.skip': 'Skip to main content',
    'common.brandAria': 'CircleWise homepage',
    'common.navMain': 'Main navigation',
    'common.a11yTools': 'Accessibility tools',
    'common.a11ySettings': 'Accessibility and reading preferences',
    'common.breadcrumbAria': 'Breadcrumb',
    'common.decreaseText': 'Decrease text size',
    'common.resetText': 'Reset text size',
    'common.increaseText': 'Increase text size',
    'common.toggleSound': 'Toggle sound',
    'common.unmuteSounds': 'Unmute sounds',
    'common.muteSounds': 'Mute sounds',
    'common.switchToLight': 'Switch to light mode',
    'common.switchToDark': 'Switch to dark mode',
    'nav.home': 'Home',
    'nav.learn': 'Learn',
    'nav.game': 'Game',
    'nav.quiz': 'Quiz',
    'nav.contact': 'Contact',
    'tools.language': 'Language',
    'tools.text': 'Text',
    'tools.dark': 'Dark Mode',
    'tools.light': 'Light Mode',
    'a11y.title': 'Accessibility',
    'a11y.contrast': 'High Contrast',
    'a11y.motion': 'Reduce Motion',
    'a11y.dyslexia': 'Dyslexia-friendly Font',
    'a11y.eyeCare': 'Eye Care Mode',
    'a11y.colorBlind': 'Colour-blind Mode',
    'breadcrumb.home': 'Home',
    'breadcrumb.quiz': 'Quiz',
    'breadcrumb.playing': 'Playing',
    'quiz.title': 'Quiz',
    'quiz.pageTitle': 'CircleWise | Quiz',
    'quiz.metaDescription': 'Level-based GCSE circle geometry quiz with practice and mock test modes.',
    'quiz.intro': 'Choose your level, question count, and mode before starting a circle geometry mock test.',
    'quiz.difficulty': 'Difficulty',
    'quiz.level1': 'Level 1',
    'quiz.level2': 'Level 2',
    'quiz.level3': 'Level 3',
    'quiz.count': 'Number of Questions',
    'quiz.mode': 'Mode',
    'quiz.practice': 'Practice',
    'quiz.test': 'Test',
    'quiz.adaptive': 'AI Adaptive',
    'quiz.start': 'Start Quiz',
    'quiz.aiSoon': 'Stay tuned!',
    'play.timeLeft': 'Time Left',
    'play.pageTitle': 'CircleWise | Quiz Play',
    'play.metaDescription': 'Interactive GCSE circle geometry quiz play page with timed questions and feedback.',
    'play.quit': 'Quit',
    'play.loading': 'Loading question...',
    'play.last': 'Last',
    'play.submit': 'Submit',
    'play.retry': 'Try Again',
    'play.next': 'Next',
    'play.analysis': 'Analysis:',
    'play.noQuestion': 'No question',
    'play.noQuestions': 'No questions are available for this level yet.',
    'play.chooseLevel': 'Please go back and choose another level.',
    'play.emptyBank': 'Question bank is empty.',
    'play.mode': 'Mode',
    'play.questionPrefix': 'No.',
    'play.diagramFor': 'Diagram for',
    'play.optionalQuestionImage': 'Optional question image',
    'play.level': 'Selected level',
    'play.questionId': 'Question ID',
    'play.selectFirst': 'Please select an answer first.',
    'play.correct': 'Correct!',
    'play.incorrect': 'Incorrect.',
    'play.correctAnswer': 'Correct answer',
    'play.finishAssessment': 'Finish'
  },
  zh: {
    'common.brandName': 'CircleWise',
    'common.skip': '跳到主要内容',
    'common.brandAria': 'CircleWise 首页',
    'common.navMain': '主导航',
    'common.a11yTools': '无障碍工具',
    'common.a11ySettings': '辅助功能设置',
    'common.breadcrumbAria': '面包屑导航',
    'common.decreaseText': '减小字号',
    'common.resetText': '重置字号',
    'common.increaseText': '增大字号',
    'common.toggleSound': '切换声音',
    'common.unmuteSounds': '取消静音',
    'common.muteSounds': '静音',
    'common.switchToLight': '切换到浅色模式',
    'common.switchToDark': '切换到深色模式',
    'nav.home': '首页',
    'nav.learn': '学习内容',
    'nav.game': '游戏',
    'nav.quiz': '测验',
    'nav.contact': '联系我们',
    'tools.language': '语言',
    'tools.text': '字号',
    'tools.dark': '深色模式',
    'tools.light': '浅色模式',
    'a11y.title': '辅助功能',
    'a11y.contrast': '高对比度',
    'a11y.motion': '减少动画',
    'a11y.dyslexia': '阅读友好字体',
    'a11y.eyeCare': '护眼模式',
    'a11y.colorBlind': '色盲模式',
    'breadcrumb.home': '首页',
    'breadcrumb.quiz': '测验',
    'breadcrumb.playing': '答题中',
    'quiz.title': '测验',
    'quiz.pageTitle': 'CircleWise | 测验',
    'quiz.metaDescription': '按难度分级的圆几何测验，支持练习和模拟测试模式。',
    'quiz.intro': '选择难度、题目数量和模式，然后开始圆几何模拟测验。',
    'quiz.difficulty': '难度',
    'quiz.level1': '第 1 级',
    'quiz.level2': '第 2 级',
    'quiz.level3': '第 3 级',
    'quiz.count': '题目数量',
    'quiz.mode': '模式',
    'quiz.practice': '练习',
    'quiz.test': '测试',
    'quiz.adaptive': 'AI 自适应',
    'quiz.start': '开始测验',
    'quiz.aiSoon': '敬请期待！',
    'play.timeLeft': '剩余时间',
    'play.pageTitle': 'CircleWise | 答题',
    'play.metaDescription': '交互式圆几何答题页面，包含计时、反馈与解析。',
    'play.quit': '退出',
    'play.loading': '题目加载中...',
    'play.last': '上一题',
    'play.submit': '提交',
    'play.retry': '重新作答',
    'play.next': '下一题',
    'play.finishAssessment': '完成评估',
    'play.analysis': '解析：',
    'play.noQuestion': '暂无题目',
    'play.noQuestions': '当前级别还没有可用题目。',
    'play.chooseLevel': '请返回并选择其他级别。',
    'play.emptyBank': '题库为空。',
    'play.mode': '模式',
    'play.questionPrefix': '第',
    'play.diagramFor': '题图',
    'play.optionalQuestionImage': '可选题目图片',
    'play.level': '已选级别',
    'play.questionId': '题目编号',
    'play.selectFirst': '请先选择一个答案。',
    'play.correct': '回答正确！',
    'play.incorrect': '回答错误。',
    'play.correctAnswer': '正确答案'
  }
};

window.getQuizText = function getQuizText(key, fallback) {
  let language = 'en';
  try {
    language = new URLSearchParams(window.location.search).get('lang')
      || (sharedSettingsApi && typeof sharedSettingsApi.getSetting === 'function' ? sharedSettingsApi.getSetting('language') : null)
      || readStoredPreference('circlewise-language')
      || 'en';
  } catch (error) {
    language = 'en';
  }
  return quizTranslations[language]?.[key] || quizTranslations.en[key] || fallback || key;
};

window.withCircleWisePreferences = function withCircleWisePreferences(target) {
  if (sharedSettingsApi && typeof sharedSettingsApi.buildUrl === 'function') {
    return sharedSettingsApi.buildUrl(target);
  }
  return target;
};

document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const themeKey = 'circlewise-theme';
  const fontKey = 'circlewise-font-scale';
  const languageKey = 'circlewise-language';
  const oldThemeKey = 'circlewise-quiz-theme';
  const oldFontKey = 'circlewise-quiz-font-scale';
  const themeButtons = document.querySelectorAll('[data-quiz-theme-toggle], #theme-toggle');
  const soundToggle = document.getElementById('sound-toggle') || document.getElementById('quiz-sound-toggle');
  const fontButtons = document.querySelectorAll('[data-quiz-font], .a11y-font-btn[data-size]');
  const languageButtons = document.querySelectorAll('[data-language]');
  const dropdowns = document.querySelectorAll('.quiz-dropdown');
  const a11yToggle = document.getElementById('a11y-toggle') || document.getElementById('quiz-a11y-toggle');
  const a11yPanel = document.getElementById('a11y-panel') || document.getElementById('quiz-a11y-panel');
  const menuToggle = document.getElementById('nav-hamburger') || document.querySelector('.quiz-menu-toggle') || document.querySelector('.menu-toggle');
  const mobileMenu = document.getElementById('nav-mobile') || document.getElementById('quiz-mobile-menu') || document.getElementById('mobile-menu');
  const mobileMenuLinks = document.querySelectorAll('#nav-mobile a, #quiz-mobile-menu a, #mobile-menu a');
  const contrastToggle = document.getElementById('contrast-toggle') || document.getElementById('quiz-contrast-toggle');
  const motionToggle = document.getElementById('motion-toggle') || document.getElementById('quiz-motion-toggle');
  const dyslexiaToggle = document.getElementById('dyslexia-toggle') || document.getElementById('quiz-dyslexia-toggle');
  const eyeCareToggle = document.getElementById('eye-care-toggle') || document.getElementById('quiz-eye-care-toggle');
  const colorblindToggle = document.getElementById('colorblind-toggle') || document.getElementById('quiz-colorblind-toggle');
  const navIconMarkup = {
    soundOn: `
      <svg class="header-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 14h3l4 4V6L8 10H5z"></path>
        <path d="M16 9a5 5 0 0 1 0 6"></path>
        <path d="M18.5 6.5a8.5 8.5 0 0 1 0 11"></path>
      </svg>
    `,
    soundOff: `
      <svg class="header-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 14h3l4 4V6L8 10H5z"></path>
        <path class="header-icon-accent" d="M6 6l12 12"></path>
      </svg>
    `,
    sun: `
      <svg class="header-icon" viewBox="0 0 24 24" aria-hidden="true">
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
      <svg class="header-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"></path>
      </svg>
    `,
    accessibility: `
      <svg class="header-icon" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="5" r="2.5"></circle>
        <path d="M5 9.5h14"></path>
        <path d="M12 9.5v5"></path>
        <path d="M9 22l3-7 3 7"></path>
      </svg>
    `
  };
  let soundMuted = false;
  let currentLanguage = 'en';

  soundMuted = Boolean(window.CircleWiseSound?.muted);

  function updateSoundIcon() {
    if (!soundToggle) return;
    const soundLabel = soundMuted
      ? window.getQuizText('common.unmuteSounds', 'Unmute sounds')
      : window.getQuizText('common.muteSounds', 'Mute sounds');
    soundToggle.innerHTML = soundMuted ? navIconMarkup.soundOff : navIconMarkup.soundOn;
    soundToggle.setAttribute('aria-pressed', String(!soundMuted));
    soundToggle.setAttribute('aria-label', soundLabel);
    soundToggle.setAttribute('title', soundLabel);
  }

  if (soundToggle) {
    updateSoundIcon();
    soundToggle.addEventListener('click', () => {
      soundMuted = window.CircleWiseSound ? window.CircleWiseSound.toggle() : !soundMuted;
      if (!soundMuted && window.CircleWiseSound) {
        window.CircleWiseSound.click();
      }
      updateSoundIcon();
    });
  }

  document.addEventListener('click', (event) => {
    if (!window.CircleWiseSound || window.CircleWiseSound.muted) return;

    const trigger = event.target.closest('button, a, label');
    if (!trigger) return;

    if (trigger.id === 'quiz-sound-toggle' || trigger.id === 'sound-toggle') return;
    window.CircleWiseSound.click();
  });

  document.addEventListener('pointerenter', (event) => {
    if (!window.CircleWiseSound || window.CircleWiseSound.muted) return;

    const trigger = event.target.closest('button, .quiz-a11y-button, .quiz-tool-button, .quiz-nav a, .quiz-mobile-nav a, .a11y-font-btn, .nav__btn, .nav__link, .nav__mobile a, .header-icon-button, .site-nav__link, .mobile-nav a');
    if (!trigger) return;
    window.CircleWiseSound.hover();
  }, true);

  function closeA11yPanel() {
    if (!a11yToggle || !a11yPanel) return;
    a11yPanel.classList.remove('active');
    a11yToggle.setAttribute('aria-expanded', 'false');
  }

  function closeMobileMenu() {
    if (!menuToggle || !mobileMenu) return;
    mobileMenu.classList.remove('active');
    if (mobileMenu.id === 'mobile-menu') {
      mobileMenu.hidden = true;
    }
    menuToggle.classList.remove('is-active');
    menuToggle.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
  }

  if (a11yToggle && a11yPanel) {
    a11yToggle.innerHTML = navIconMarkup.accessibility;
    a11yToggle.addEventListener('click', (event) => {
      event.stopPropagation();
      const willOpen = !a11yPanel.classList.contains('active');
      a11yPanel.classList.toggle('active', willOpen);
      a11yToggle.setAttribute('aria-expanded', String(willOpen));
    });

    document.addEventListener('click', (event) => {
      if (!a11yPanel.contains(event.target) && event.target !== a11yToggle && !a11yToggle.contains(event.target)) {
        closeA11yPanel();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeA11yPanel();
    });
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const isHomeMenu = mobileMenu.id === 'mobile-menu';
      const willOpen = isHomeMenu ? mobileMenu.hidden : !mobileMenu.classList.contains('active');
      mobileMenu.classList.toggle('active', willOpen);
      if (isHomeMenu) {
        mobileMenu.hidden = !willOpen;
      }
      menuToggle.classList.toggle('is-active', willOpen);
      menuToggle.classList.toggle('active', willOpen);
      menuToggle.setAttribute('aria-expanded', String(willOpen));
    });

    if (menuToggle.tagName !== 'BUTTON') {
      menuToggle.addEventListener('keydown', (event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        const isHomeMenu = mobileMenu.id === 'mobile-menu';
        const willOpen = isHomeMenu ? mobileMenu.hidden : !mobileMenu.classList.contains('active');
        mobileMenu.classList.toggle('active', willOpen);
        if (isHomeMenu) {
          mobileMenu.hidden = !willOpen;
        }
        menuToggle.classList.toggle('is-active', willOpen);
        menuToggle.classList.toggle('active', willOpen);
        menuToggle.setAttribute('aria-expanded', String(willOpen));
      });
    }

    mobileMenuLinks.forEach((link) => {
      link.addEventListener('click', () => closeMobileMenu());
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMobileMenu();
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 1100) {
        closeMobileMenu();
      }
    });
  }

  function closeDropdowns(except = null) {
    dropdowns.forEach((dropdown) => {
      if (dropdown === except) {
        return;
      }
      dropdown.classList.remove('is-open');
      dropdown.querySelector('[data-quiz-dropdown-trigger]')?.setAttribute('aria-expanded', 'false');
    });
  }

  dropdowns.forEach((dropdown) => {
    const trigger = dropdown.querySelector('[data-quiz-dropdown-trigger]');
    if (!trigger) {
      return;
    }

    trigger.addEventListener('click', (event) => {
      event.stopPropagation();
      const willOpen = !dropdown.classList.contains('is-open');
      closeDropdowns(dropdown);
      dropdown.classList.toggle('is-open', willOpen);
      trigger.setAttribute('aria-expanded', String(willOpen));
    });

    dropdown.querySelectorAll('button:not([data-quiz-dropdown-trigger])').forEach((button) => {
      button.addEventListener('click', () => closeDropdowns());
    });
  });

  document.addEventListener('click', (event) => {
    const clickedInside = Array.from(dropdowns).some((dropdown) => dropdown.contains(event.target));
    if (!clickedInside) {
      closeDropdowns();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeDropdowns();
    }
  });

  function readUrlPreference(key) {
    try {
      return new URLSearchParams(window.location.search).get(key);
    } catch (error) {
      return null;
    }
  }

  function syncPreferenceLinks() {
    if (sharedSettingsApi && typeof sharedSettingsApi.applyMainNavigation === 'function') {
      sharedSettingsApi.applyMainNavigation('quiz');
    }
  }

  function applyTheme(theme) {
    const nextTheme = theme === 'dark' ? 'dark' : 'light';
    root.setAttribute('data-quiz-theme', nextTheme);
    root.setAttribute('data-theme', nextTheme);
    writeStoredPreference(themeKey, nextTheme);

    themeButtons.forEach((button) => {
      const isDark = nextTheme === 'dark';
      button.innerHTML = isDark ? navIconMarkup.sun : navIconMarkup.moon;
      button.setAttribute('aria-pressed', String(isDark));
      button.setAttribute(
        'aria-label',
        isDark
          ? window.getQuizText('common.switchToLight', 'Switch to light mode')
          : window.getQuizText('common.switchToDark', 'Switch to dark mode')
      );
      button.setAttribute('title', isDark ? window.getQuizText('tools.light') : window.getQuizText('tools.dark'));
    });

    syncPreferenceLinks();
  }

  function applyFontScale(scale) {
    const safeScale = Math.min(Math.max(Number(scale) || 1, 0.9), 1.15);
    const roundedScale = Number(safeScale.toFixed(2));
    root.style.setProperty('--quiz-font-scale', roundedScale.toFixed(2));
    writeStoredPreference(fontKey, String(roundedScale));

    document.querySelectorAll('.a11y-font-btn[data-size]').forEach((button) => {
      const size = button.getAttribute('data-size');
      const isActive = (size === 'normal' && roundedScale === 1)
        || (size === 'decrease' && roundedScale < 1)
        || (size === 'increase' && roundedScale > 1);
      button.classList.toggle('active', isActive);
      button.classList.toggle('is-active', isActive);
      button.setAttribute('aria-pressed', String(isActive));
    });

    fontButtons.forEach((button) => {
      const action = button.dataset.quizFont;
      if (!action) {
        return;
      }
      const isActive = (action === 'reset' && safeScale === 1)
        || (action === 'decrease' && safeScale < 1)
        || (action === 'increase' && safeScale > 1);
      button.classList.toggle('is-active', isActive);
      button.setAttribute('aria-pressed', String(isActive));
    });

    syncPreferenceLinks();
  }

  function readStoredBoolean(key, param) {
    try {
      return (readUrlPreference(param) || readStoredPreference(key)) === 'true';
    } catch (error) {
      return readUrlPreference(param) === 'true';
    }
  }

  function bindBooleanPreference(toggle, key, param, attribute, value = 'true') {
    if (!toggle) return;

    const apply = (enabled) => {
      if (enabled) root.setAttribute(attribute, value);
      else root.removeAttribute(attribute);
      toggle.checked = enabled;
      writeStoredPreference(key, enabled ? 'true' : 'false');
      syncPreferenceLinks();
    };

    apply(readStoredBoolean(key, param));
    toggle.addEventListener('change', () => apply(toggle.checked));
  }

  function ensureColorBlindStorageCompatibility() {
    try {
      const legacy = readStoredPreference('circlewise-colorblind');
      const standard = readStoredPreference('circlewise-color-blind');
      if (standard === null && legacy !== null) {
        writeStoredPreference('circlewise-color-blind', legacy);
      }
    } catch (error) {
      // Ignore storage access failures.
    }
  }

  function applyTranslations(language) {
    const safeLanguage = quizTranslations[language] ? language : 'en';
    currentLanguage = safeLanguage;
    document.documentElement.lang = safeLanguage === 'zh' ? 'zh' : 'en';
    writeStoredPreference(languageKey, safeLanguage);

    document.querySelectorAll('[data-i18n]').forEach((element) => {
      const key = element.getAttribute('data-i18n');
      const text = quizTranslations[safeLanguage]?.[key] || quizTranslations.en[key];
      if (text) {
        element.textContent = text;
      }
    });

    document.querySelectorAll('[data-i18n-aria-label]').forEach((element) => {
      const key = element.getAttribute('data-i18n-aria-label');
      const text = quizTranslations[safeLanguage]?.[key] || quizTranslations.en[key];
      if (text) {
        element.setAttribute('aria-label', text);
      }
    });

    document.querySelectorAll('[data-i18n-title]').forEach((element) => {
      const key = element.getAttribute('data-i18n-title');
      const text = quizTranslations[safeLanguage]?.[key] || quizTranslations.en[key];
      if (text) {
        element.setAttribute('title', text);
      }
    });

    document.querySelectorAll('[data-i18n-content]').forEach((element) => {
      const key = element.getAttribute('data-i18n-content');
      const text = quizTranslations[safeLanguage]?.[key] || quizTranslations.en[key];
      if (text) {
        element.setAttribute('content', text);
      }
    });

    languageButtons.forEach((button) => {
      const isActive = button.getAttribute('data-language') === safeLanguage;
      button.textContent = button.getAttribute('data-language') === 'zh' ? '中文' : 'EN';
      button.classList.toggle('active', isActive);
      button.classList.toggle('is-active', isActive);
      button.setAttribute('aria-pressed', String(isActive));
    });

    updateSoundIcon();
    const currentTheme = root.getAttribute('data-quiz-theme') || 'light';
    applyTheme(currentTheme);

    // 1. 更新当前页面 URL 中的 lang 参数，确保 quiz-play 的 getCurrentLanguage 读取到最新值
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('lang', safeLanguage);
      window.history.replaceState({}, '', url);
    } catch (e) {
      // 忽略 URL 操作错误
    }

    // 2. 如果当前在答题页面，触发题目重新渲染以同步语言
    if (window.location.pathname.includes('quiz-play.html') && typeof window.renderCurrentQuestion === 'function') {
      window.renderCurrentQuestion();
    }

    syncPreferenceLinks();
  }

  let savedTheme = 'light';
  let savedFontScale = 1;
  let savedLanguage = 'en';
  try {
    const storedSettings = sharedSettingsApi && typeof sharedSettingsApi.getAllSettings === 'function'
      ? sharedSettingsApi.getAllSettings()
      : null;
    savedTheme = readUrlPreference('theme') || (storedSettings && storedSettings.theme) || readStoredPreference(themeKey) || readStoredPreference(oldThemeKey) || savedTheme;
    savedFontScale = Number(readUrlPreference('font') || (storedSettings && storedSettings.fontScale) || readStoredPreference(fontKey) || readStoredPreference(oldFontKey)) || savedFontScale;
    savedLanguage = readUrlPreference('lang') || (storedSettings && storedSettings.language) || readStoredPreference(languageKey) || savedLanguage;
  } catch (error) {
    savedTheme = 'light';
    savedFontScale = 1;
    savedLanguage = 'en';
  }

  applyTheme(savedTheme);
  applyFontScale(savedFontScale);
  applyTranslations(savedLanguage);
  ensureColorBlindStorageCompatibility();
  bindBooleanPreference(contrastToggle, 'circlewise-contrast', 'contrast', 'data-contrast', 'high');
  bindBooleanPreference(motionToggle, 'circlewise-reduce-motion', 'motion', 'data-reduce-motion', 'true');
  bindBooleanPreference(dyslexiaToggle, 'circlewise-dyslexia', 'dyslexia', 'data-dyslexia', 'true');
  bindBooleanPreference(eyeCareToggle, 'circlewise-eye-care', 'eyecare', 'data-eye-care', 'true');
  bindBooleanPreference(colorblindToggle, 'circlewise-color-blind', 'colorblind', 'data-colorblind', 'true');

  themeButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const current = root.getAttribute('data-quiz-theme') || 'light';
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  });

  fontButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const action = button.dataset.quizFont || button.dataset.size;
      const current = Number(getComputedStyle(root).getPropertyValue('--quiz-font-scale')) || 1;

      if (action === 'increase') {
        applyFontScale(current + 0.1);
      } else if (action === 'decrease') {
        applyFontScale(current - 0.1);
      } else {
        applyFontScale(1);
      }
    });
  });

  languageButtons.forEach((button) => {
    button.addEventListener('click', () => {
      applyTranslations(button.getAttribute('data-language') || 'en');
    });
  });

  window.addEventListener('storage', (event) => {
    if (event.key === themeKey) applyTheme(event.newValue || 'light');
    if (event.key === fontKey) applyFontScale(event.newValue || 1);
    if (event.key === languageKey) applyTranslations(event.newValue || 'en');
  });
});

