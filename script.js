javascript
document.addEventListener("DOMContentLoaded", function () {
  "use strict";

  /* =========================================================
     Helpers
     ========================================================= */
  var storageKeys = {
    theme: "circlewise-theme",
    fontScale: "circlewise-font-scale",
    language: "circlewise-language"
  };

  function safeGetItem(key) {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  }

  function safeSetItem(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      /* Ignore storage errors safely */
    }
  }

  function safeQuery(selector, parent) {
    var scope = parent || document;
    return scope ? scope.querySelector(selector) : null;
  }

  function safeQueryAll(selector, parent) {
    var scope = parent || document;
    return scope ? scope.querySelectorAll(selector) : [];
  }

  function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }

  /* =========================================================
     Language Toggle Foundation
     - Uses data-i18n and data-i18n-placeholder
     - V1 only covers a subset of key texts
     ========================================================= */
  var translations = {
    en: {
      "utility.text": "Accessible learning tools",
      "brand.name": "CircleWise",
      "nav.home": "Home",
      "nav.learn": "Learn",
      "nav.quiz": "Quiz",
      "nav.contact": "Contact",
      "nav.aiHelp": "Try AI Help",
      "breadcrumb.home": "Home",
      "breadcrumb.current": "Homepage",
      "hero.eyebrow": "GCSE Circle Geometry",
      "hero.title": "Learn Circle Geometry Clearly",
      "hero.description": "A simple and visual learning space for key circle rules, quick revision, and guided support.",
      "hero.primaryButton": "Start Learning",
      "hero.secondaryButton": "Explore Rules",
      "hero.highlight1": "Visual explanations",
      "hero.highlight2": "GCSE-friendly content",
      "hero.highlight3": "Responsive design",
      "hero.caption": "Simple visuals can help you recognise circle rules faster.",
      "ai.placeholder": "Ask about a circle rule...",
      "contact.namePlaceholder": "Your name",
      "contact.emailPlaceholder": "your@email.com",
      "contact.messagePlaceholder": "Write your question here..."
    },
    zh: {
      "utility.text": "无障碍学习工具",
      "brand.name": "CircleWise",
      "nav.home": "首页",
      "nav.learn": "学习内容",
      "nav.quiz": "测验",
      "nav.contact": "联系我们",
      "nav.aiHelp": "试试 AI 帮助",
      "breadcrumb.home": "首页",
      "breadcrumb.current": "主页",
      "hero.eyebrow": "GCSE 圆几何",
      "hero.title": "清晰学习圆几何",
      "hero.description": "一个简洁、直观的学习空间，帮助你掌握重要圆几何规则、快速复习并获得引导支持。",
      "hero.primaryButton": "开始学习",
      "hero.secondaryButton": "查看规则",
      "hero.highlight1": "可视化讲解",
      "hero.highlight2": "适合 GCSE 学生",
      "hero.highlight3": "响应式布局",
      "hero.caption": "简单的图示可以帮助你更快识别圆几何规则。",
      "ai.placeholder": "输入一个关于圆几何规则的问题……",
      "contact.namePlaceholder": "你的姓名",
      "contact.emailPlaceholder": "your@email.com",
      "contact.messagePlaceholder": "在这里写下你的问题……"
    }
  };

  var languageButtons = safeQueryAll("[data-language]");
  var currentLanguage = safeGetItem(storageKeys.language) || "en";

  function updateLanguageButtonState(language) {
    if (!languageButtons || !languageButtons.length) {
      return;
    }

    languageButtons.forEach(function (button) {
      if (!button) {
        return;
      }

      var buttonLanguage = button.getAttribute("data-language");
      var isActive = buttonLanguage === language;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", isActive ? "true" : "false");
    });
  }

  function applyTranslations(language) {
    var selectedLanguage = translations[language] ? language : "en";
    var textMap = translations[selectedLanguage];

    var elements = safeQueryAll("[data-i18n]");
    elements.forEach(function (element) {
      if (!element) {
        return;
      }

      var key = element.getAttribute("data-i18n");
      if (key && Object.prototype.hasOwnProperty.call(textMap, key)) {
        element.textContent = textMap[key];
      }
    });

    var placeholderElements = safeQueryAll("[data-i18n-placeholder]");
    placeholderElements.forEach(function (element) {
      if (!element) {
        return;
      }

      var placeholderKey = element.getAttribute("data-i18n-placeholder");
      if (placeholderKey && Object.prototype.hasOwnProperty.call(textMap, placeholderKey)) {
        element.setAttribute("placeholder", textMap[placeholderKey]);
      }
    });

    currentLanguage = selectedLanguage;
    updateLanguageButtonState(selectedLanguage);
    safeSetItem(storageKeys.language, selectedLanguage);

    updateThemeButtonLabel();
  }

  if (languageButtons && languageButtons.length) {
    languageButtons.forEach(function (button) {
      if (!button) {
        return;
      }

      button.addEventListener("click", function () {
        var selectedLanguage = button.getAttribute("data-language");
        if (!selectedLanguage) {
          return;
        }

        applyTranslations(selectedLanguage);
      });
    });
  }

  /* =========================================================
     Mobile Menu Toggle
     ========================================================= */
  var menuToggle = safeQuery(".menu-toggle");
  var mobileMenu = safeQuery("#mobile-menu");
  var mobileMenuLinks = safeQueryAll("#mobile-menu a");

  function closeMobileMenu() {
    if (!menuToggle || !mobileMenu) {
      return;
    }

    mobileMenu.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
  }

  function openMobileMenu() {
    if (!menuToggle || !mobileMenu) {
      return;
    }

    mobileMenu.hidden = false;
    menuToggle.setAttribute("aria-expanded", "true");
  }

  function toggleMobileMenu() {
    if (!menuToggle || !mobileMenu) {
      return;
    }

    var isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    if (isExpanded) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", function () {
      toggleMobileMenu();
    });

    if (mobileMenuLinks && mobileMenuLinks.length) {
      mobileMenuLinks.forEach(function (link) {
        if (!link) {
          return;
        }

        link.addEventListener("click", function () {
          closeMobileMenu();
        });
      });
    }

    window.addEventListener("resize", function () {
      if (window.innerWidth > 760) {
        closeMobileMenu();
      }
    });
  }

  /* =========================================================
     Dark Mode Toggle
     ========================================================= */
  var themeToggle = safeQuery("#theme-toggle");

  function getThemeButtonText(isDarkMode) {
    if (currentLanguage === "zh") {
      return isDarkMode ? "浅色模式" : "深色模式";
    }
    return isDarkMode ? "Light Mode" : "Dark Mode";
  }

  function updateThemeButtonLabel() {
    if (!themeToggle) {
      return;
    }

    var isDarkMode = document.body.classList.contains("dark-mode");
    themeToggle.textContent = getThemeButtonText(isDarkMode);
    themeToggle.setAttribute("aria-pressed", isDarkMode ? "true" : "false");
  }

  function applyTheme(theme) {
    var isDarkMode = theme === "dark";
    document.body.classList.toggle("dark-mode", isDarkMode);
    updateThemeButtonLabel();
    safeSetItem(storageKeys.theme, isDarkMode ? "dark" : "light");
  }

  var savedTheme = safeGetItem(storageKeys.theme);
  if (savedTheme === "dark") {
    applyTheme("dark");
  } else {
    applyTheme("light");
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var isDarkMode = document.body.classList.contains("dark-mode");
      applyTheme(isDarkMode ? "light" : "dark");
    });
  }

  /* =========================================================
     Font Size Adjustment
     - Uses html font-size
     ========================================================= */
  var fontDecreaseButton = safeQuery("#font-decrease");
  var fontResetButton = safeQuery("#font-reset");
  var fontIncreaseButton = safeQuery("#font-increase");
  var rootElement = document.documentElement;

  var fontScaleConfig = {
    min: 0.9,
    default: 1,
    max: 1.15,
    step: 0.05
  };

  function updateFontButtons(scale) {
    var roundedScale = Number(scale.toFixed(2));

    if (fontDecreaseButton) {
      fontDecreaseButton.classList.toggle("is-active", roundedScale < fontScaleConfig.default);
    }
    if (fontResetButton) {
      fontResetButton.classList.toggle("is-active", roundedScale === fontScaleConfig.default);
    }
    if (fontIncreaseButton) {
      fontIncreaseButton.classList.toggle("is-active", roundedScale > fontScaleConfig.default);
    }
  }

  function applyFontScale(scale) {
    var safeScale = clamp(scale, fontScaleConfig.min, fontScaleConfig.max);
    rootElement.style.fontSize = (16 * safeScale) + "px";
    safeSetItem(storageKeys.fontScale, String(safeScale));
    updateFontButtons(safeScale);
  }

  var savedFontScale = parseFloat(safeGetItem(storageKeys.fontScale));
  if (isNaN(savedFontScale)) {
    savedFontScale = fontScaleConfig.default;
  }
  applyFontScale(savedFontScale);

  if (fontDecreaseButton) {
    fontDecreaseButton.addEventListener("click", function () {
      var currentSize = parseFloat(safeGetItem(storageKeys.fontScale));
      if (isNaN(currentSize)) {
        currentSize = fontScaleConfig.default;
      }
      applyFontScale(currentSize - fontScaleConfig.step);
    });
  }

  if (fontResetButton) {
    fontResetButton.addEventListener("click", function () {
      applyFontScale(fontScaleConfig.default);
    });
  }

  if (fontIncreaseButton) {
    fontIncreaseButton.addEventListener("click", function () {
      var currentSize = parseFloat(safeGetItem(storageKeys.fontScale));
      if (isNaN(currentSize)) {
        currentSize = fontScaleConfig.default;
      }
      applyFontScale(currentSize + fontScaleConfig.step);
    });
  }

  /* =========================================================
     Slideshow Basic Controls
     ========================================================= */
  var slides = Array.prototype.slice.call(safeQueryAll(".slide"));
  var dots = Array.prototype.slice.call(safeQueryAll(".slideshow__dot"));
  var slidePrevButton = safeQuery("#slide-prev");
  var slideNextButton = safeQuery("#slide-next");
  var currentSlideIndex = 0;

  function updateSlides(index) {
    if (!slides.length) {
      return;
    }

    currentSlideIndex = (index + slides.length) % slides.length;

    slides.forEach(function (slide, slideIndex) {
      if (!slide) {
        return;
      }

      var isActive = slideIndex === currentSlideIndex;
      slide.classList.toggle("is-active", isActive);
      slide.setAttribute("aria-hidden", isActive ? "false" : "true");
    });

    if (dots.length) {
      dots.forEach(function (dot, dotIndex) {
        if (!dot) {
          return;
        }

        var isActive = dotIndex === currentSlideIndex;
        dot.classList.toggle("is-active", isActive);
        dot.setAttribute("aria-pressed", isActive ? "true" : "false");
      });
    }
  }

  if (slides.length) {
    var initiallyActiveIndex = slides.findIndex(function (slide) {
      return slide && slide.classList.contains("is-active");
    });

    currentSlideIndex = initiallyActiveIndex >= 0 ? initiallyActiveIndex : 0;
    updateSlides(currentSlideIndex);

    if (slidePrevButton) {
      slidePrevButton.addEventListener("click", function () {
        updateSlides(currentSlideIndex - 1);
      });
    }

    if (slideNextButton) {
      slideNextButton.addEventListener("click", function () {
        updateSlides(currentSlideIndex + 1);
      });
    }

    if (dots.length) {
      dots.forEach(function (dot, dotIndex) {
        if (!dot) {
          return;
        }

        dot.addEventListener("click", function () {
          updateSlides(dotIndex);
        });
      });
    }
  }

  /* =========================================================
     AI Entry Demo Interaction
     ========================================================= */
  var aiForm = safeQuery(".ai-panel__form");
  var aiInput = safeQuery("#ai-question");
  var aiResponseText = safeQuery(".ai-panel__response-text");

  function getAIResponse(userInput) {
    var message = userInput.toLowerCase().trim();

    if (!message) {
      return "Please type a question first. You could ask about a semicircle, tangent, same segment, or centre angle.";
    }

    if (message.indexOf("semicircle") !== -1) {
      return "A useful rule to remember is that the angle in a semicircle is always 90 degrees.";
    }

    if (message.indexOf("tangent") !== -1) {
      return "A tangent touches the circle at one point, and it is perpendicular to the radius at that point.";
    }

    if (message.indexOf("same segment") !== -1) {
      return "The same segment theorem tells us that angles in the same segment are equal.";
    }

    if (message.indexOf("centre") !== -1 || message.indexOf("center") !== -1) {
      return "The angle at the centre is twice the angle at the circumference when they stand on the same arc.";
    }

    if (message.indexOf("radius") !== -1) {
      return "A radius goes from the centre of the circle to the edge. It is useful for tangent and diameter questions.";
    }

    if (message.indexOf("diameter") !== -1) {
      return "A diameter goes across the circle through the centre. It is twice the length of the radius.";
    }

    return "That is a good starting question. Try identifying the diagram first, then check whether the problem uses a semicircle, tangent, centre angle, or same segment rule.";
  }

  if (aiForm && aiInput && aiResponseText) {
    aiForm.addEventListener("submit", function (event) {
      event.preventDefault();

      var userQuestion = aiInput.value || "";
      var reply = getAIResponse(userQuestion);
      aiResponseText.textContent = reply;
    });
  }

  /* =========================================================
     Initial Language Application
     ========================================================= */
  applyTranslations(currentLanguage);
});

