document.addEventListener("DOMContentLoaded", function () {
"use strict";

var storageKeys = {
  theme: "circlewise-theme",
  fontScale: "circlewise-font-scale",
  language: "circlewise-language",
  contrast: "circlewise-contrast",
  colorBlind: "circlewise-color-blind",
  motion: "circlewise-reduce-motion",
  dyslexia: "circlewise-dyslexia",
  audioAssist: "circlewise-audio-assist",
  soundMuted: "ch_sound_muted",
  soundVolume: "ch_sound_volume"
};

var feedbackCounter = 0;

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
  }
}

function safeGetUrlParam(key) {
  try {
    return new URLSearchParams(window.location.search).get(key);
  } catch (error) {
    return null;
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

function toArray(nodeList) {
  return Array.prototype.slice.call(nodeList || []);
}

function createUniqueId(prefix) {
  feedbackCounter += 1;
  return (prefix || "circlewise-id") + "-" + feedbackCounter;
}

function getCurrentTextMap() {
  return translations[currentLanguage] || translations.en;
}

function getText(key) {
  var textMap = getCurrentTextMap();
  if (Object.prototype.hasOwnProperty.call(textMap, key)) {
    return textMap[key];
  }
  return translations.en[key] || "";
}

function mergeDescribedBy(element, id) {
  if (!element || !id) {
    return;
  }

  var existing = (element.getAttribute("aria-describedby") || "").trim();
  if (!existing) {
    element.setAttribute("aria-describedby", id);
    return;
  }

  var ids = existing.split(/\s+/);
  if (ids.indexOf(id) === -1) {
    ids.push(id);
    element.setAttribute("aria-describedby", ids.join(" ").trim());
  }
}

function applyInlineFeedbackStyles(element, type, isSummary) {
  var isColorBlindMode = rootElement && rootElement.getAttribute("data-colorblind") === "true";

  if (!element) {
    return;
  }

  element.style.display = "block";
  element.style.marginTop = isSummary ? "0" : "0.5rem";
  element.style.marginBottom = isSummary ? "1rem" : "0";
  element.style.fontSize = "0.95rem";
  element.style.lineHeight = "1.4";
  element.style.padding = isSummary ? "0.75rem 0.9rem" : "0";
  element.style.borderRadius = isSummary ? "0.6rem" : "0";
  element.style.border = isSummary ? "1px solid" : "0";
  element.style.borderLeft = "";
  element.style.backgroundImage = "";
  element.style.fontWeight = "";
  element.style.backgroundColor = isSummary
    ? (type === "error" ? "rgba(176, 0, 32, 0.08)" : "rgba(20, 108, 46, 0.08)")
    : "transparent";
  element.style.color = type === "error" ? "#b00020" : "#146c2e";
  element.style.borderColor = type === "error" ? "rgba(176, 0, 32, 0.25)" : "rgba(20, 108, 46, 0.25)";

  if (isColorBlindMode) {
    element.style.fontWeight = isSummary ? "700" : "600";

    if (isSummary) {
      element.style.border = "2px solid";
      element.style.borderLeft = type === "error" ? "0.4rem double currentColor" : "0.4rem dashed currentColor";
      element.style.backgroundImage =
        "repeating-linear-gradient(135deg, rgba(15, 23, 32, 0.04) 0 8px, transparent 8px 16px)";
    }
  }
}

function clearInlineFeedbackStyles(element) {
  if (!element) {
    return;
  }

  element.style.display = "none";
  element.style.marginTop = "";
  element.style.marginBottom = "";
  element.style.fontSize = "";
  element.style.lineHeight = "";
  element.style.padding = "";
  element.style.borderRadius = "";
  element.style.border = "";
  element.style.borderLeft = "";
  element.style.backgroundColor = "";
  element.style.backgroundImage = "";
  element.style.color = "";
  element.style.borderColor = "";
  element.style.fontWeight = "";
}

function ensureMessageElement(options) {
  if (!options || !options.parent) {
    return null;
  }

  var parent = options.parent;
  var existing = options.selector ? safeQuery(options.selector, parent) : null;
  if (existing) {
    return existing;
  }

  var element = document.createElement(options.tagName || "div");
  if (options.className) {
    element.className = options.className;
  }
  if (options.id) {
    element.id = options.id;
  }
  if (options.role) {
    element.setAttribute("role", options.role);
  }
  if (options.live) {
    element.setAttribute("aria-live", options.live);
  }
  if (options.atomic) {
    element.setAttribute("aria-atomic", "true");
  }

  if (options.insert === "prepend") {
    parent.insertBefore(element, parent.firstChild);
  } else if (options.insert === "after" && options.reference && options.reference.parentNode) {
    options.reference.parentNode.insertBefore(element, options.reference.nextSibling);
  } else {
    parent.appendChild(element);
  }

  return element;
}

var translations = {
  en: {
    "skip.link": "Skip to main content",

    "utility.text": "Accessible learning tools",
    "utility.language": "Language",
    "utility.textSize": "Text",
    "utility.theme": "Theme",
    "a11y.title": "Accessibility",
    "a11y.contrast": "High Contrast",
    "a11y.motion": "Reduce Motion",
    "a11y.dyslexia": "Dyslexia-friendly Font",

    "brand.name": "CircleWise",

    "nav.home": "Home",
    "nav.learn": "Learn",
    "nav.game": "Game",
    "nav.quiz": "Quiz",
    "nav.contact": "Contact",
    "nav.aiHelp": "AI Help",
    "nav.menu": "Menu",

    "breadcrumb.home": "Home",
    "breadcrumb.current": "Homepage",

    "hero.eyebrow": "GCSE Circle Geometry",
    "hero.title": "Learn Circle Geometry Clearly",
    "hero.description": "A simple and visual learning space for key circle rules, quick revision, and guided support.",
    "hero.primaryButton": "Start Learning",
    "hero.secondaryButton": "Explore Rules",
    "hero.gameButton": "Play Game",
    "hero.quizButton": "Take Quiz",
    "hero.highlight1": "Visual explanations",
    "hero.highlight2": "GCSE-friendly content",
    "hero.highlight3": "Responsive design",
    "hero.caption": "Clear visuals can help you recognise circle rules more quickly.",

    "media.eyebrow": "Visual Learning",
    "media.title": "See Circle Geometry in Action",
    "media.description": "Explore key ideas through a short slideshow with simple visuals and quick explanations.",
    "media.slide1.title": "Parts of a Circle",
    "media.slide1.text": "Start with the centre, radius, diameter, chord, arc, and tangent.",
    "media.slide2.title": "Angle Patterns",
    "media.slide2.text": "Compare angles at the centre and angles at the circumference.",
    "media.slide3.title": "Quick Revision Tip",
    "media.slide3.text": "Look for repeated angle relationships before solving the whole question.",

    "activity.eyebrow": "Practice Paths",
    "activity.title": "Continue with Game or Quiz",
    "activity.description": "Move from learning the rules to applying them through interactive practice and revision.",
    "activity.gameTitle": "Game",
    "activity.gameText": "Use circle rules in a visual challenge.",
    "activity.gameButton": "Play Game",
    "activity.quizTitle": "Quiz",
    "activity.quizText": "Check your understanding with level-based questions.",
    "activity.quizButton": "Take Quiz",

    "rules.eyebrow": "Core Knowledge",
    "rules.title": "Key Circle Rules",
    "rules.description": "Start with the most important rules you need to recognise, remember, and apply.",
    "rules.learnMore": "Learn More",
    "rules.showLess": "Show Less",
    "rules.card1.title": "Angle at the Centre",
    "rules.card1.text": "The angle at the centre is twice the angle at the circumference on the same arc.",
    "rules.card1.detail1": "Spot this when two angles stand on the same arc and one is at the centre.",
    "rules.card1.detail2": "It helps you switch quickly between a centre angle and a circumference angle.",
    "rules.card1.detail3": "If you know one angle already, try doubling or halving it before doing anything else.",
    "rules.card2.title": "Angle in a Semicircle",
    "rules.card2.text": "The angle in a semicircle is always 90 degrees.",
    "rules.card2.detail1": "Check this early if a triangle is drawn inside a semicircle or you can see a diameter.",
    "rules.card2.detail2": "The angle opposite the diameter is always 90 degrees.",
    "rules.card2.detail3": "It is a quick way to find missing angles and spot a right-angled triangle.",
    "rules.card3.title": "Same Segment Theorem",
    "rules.card3.text": "Angles in the same segment are equal.",
    "rules.card3.detail1": "Use this when two angles stand on the same chord or arc from different points on the circle.",
    "rules.card3.detail2": "If the two angles are looking at the same curved section, they are often equal.",
    "rules.card3.detail3": "This usually helps you justify equal angles before solving the rest of the diagram.",
    "rules.card4.title": "Tangent and Radius",
    "rules.card4.text": "A tangent is perpendicular to the radius at the point of contact.",
    "rules.card4.detail1": "Look for a tangent touching the circle at exactly one point and a radius drawn to that point.",
    "rules.card4.detail2": "At the point of contact, the tangent and the radius make a right angle.",
    "rules.card4.detail3": "This often helps you mark a 90-degree angle and build a right-angled triangle.",

    "usp.eyebrow": "Why This Homepage",
    "usp.title": "Why Use This Website?",
    "usp.description": "Designed to make circle geometry easier to see, understand, and revise with confidence.",
    "usp.card1.title": "Visual Learning",
    "usp.card1.text": "Learn with clear diagrams and short explanations that are easier to follow.",
    "usp.card2.title": "GCSE-Friendly",
    "usp.card2.text": "Content is designed for secondary school learners who need practical revision support.",
    "usp.card3.title": "AI Support",
    "usp.card3.text": "Get a simple starting point when you are unsure which circle rule to use.",

    "ai.eyebrow": "Guided Help",
    "ai.title": "Ask for a Quick Hint",
    "ai.description": "Use this quick-help entry point to get started with a circle rule, key idea, or revision question.",
    "ai.welcome": "Hi! I can help you get started with a circle rule, a key idea, or a quick revision question.",
    "ai.label": "Ask a study question",
    "ai.placeholder": "Ask about a circle rule or revision point...",
    "ai.button": "Ask AI",
    "ai.exampleTitle": "Try one of these questions:",
    "ai.example1": "What is the angle in a semicircle?",
    "ai.example2": "How do I spot the same segment theorem?",
    "ai.example3": "Which rule should I check first?",
    "ai.responseTitle": "Quick hint",
    "ai.responseText": "A good place to begin is the angle in a semicircle rule. If a triangle is drawn inside a semicircle, the angle opposite the diameter is always 90 degrees.",
    "ai.empty": "Type a circle geometry question and I will point you to a useful rule to check first.",
    "ai.response.semicircle": "A useful rule to remember is that the angle in a semicircle is always 90 degrees. Look for a diameter before you decide what to do next.",
    "ai.response.tangent": "Check whether a tangent meets a radius. At the point of contact, they form a right angle.",
    "ai.response.sameSegment": "If two angles stand on the same chord or arc, the same segment theorem may help. Those angles are equal.",
    "ai.response.centre": "When a centre angle and a circumference angle stand on the same arc, the centre angle is twice the circumference angle.",
    "ai.response.radius": "A radius runs from the centre to the circle. It is often the first clue in tangent and diameter questions.",
    "ai.response.diameter": "A diameter passes through the centre and equals two radii. It is also a strong clue for the semicircle rule.",
    "ai.response.default": "A good first step is to check for a semicircle, a tangent, a centre angle, a radius, a diameter, or a same segment relationship.",

    "contact.eyebrow": "Support",
    "contact.title": "Contact Us",
    "contact.description": "Fill in this form to prepare a support message and check your details locally in the browser.",
    "contact.legend": "Support form",
    "contact.nameLabel": "Name",
    "contact.emailLabel": "Email",
    "contact.messageLabel": "Message",
    "contact.namePlaceholder": "Your name",
    "contact.emailPlaceholder": "your@email.com",
    "contact.messagePlaceholder": "Write your message here...",
    "contact.note": "This homepage checks your details in the browser only. It does not send or store your message.",
    "contact.button": "Check Message",
    "contact.supportTitle": "Before you get in touch",
    "contact.supportText": "You can also try the AI help section above for a quick starting hint before sending a message.",
    "contact.supportButton": "Go to AI Help",
    "contact.error.nameRequired": "Please enter your name.",
    "contact.error.emailRequired": "Please enter your email address.",
    "contact.error.emailInvalid": "Please enter a valid email address.",
    "contact.error.messageRequired": "Please enter your message.",
    "contact.error.summary": "Please review the highlighted fields and try again.",
    "contact.success": "Your details look complete and your message is ready to share manually.",

    "sponsored.label": "Sponsored Premium Resource",
    "sponsored.title": "Premium Circle Revision Pack",
    "sponsored.text": "This sponsored add-on includes printable practice pages, quick checks, and worksheet-style tasks for extra revision.",
    "sponsored.badge": "PDF download",
    "sponsored.price": "GBP 2.99 student access",
    "sponsored.note": "Use the contact form to ask about premium access or classroom copies.",
    "sponsored.button": "Ask About Access",

    "footer.description": "A GCSE circle geometry learning homepage with visual revision support, guided tools, and accessible study features.",
    "footer.quickLinks": "Quick Links",
    "footer.home": "Home",
    "footer.rules": "Circle Rules",
    "footer.game": "Game",
    "footer.quiz": "Quiz",
    "footer.ai": "AI Help",
    "footer.contact": "Contact",
    "footer.support": "Support",
    "footer.languageSupport": "English and Chinese options are included across the homepage interface.",
    "footer.accessibility": "Font controls, contrast options, and dark mode support more accessible use.",
    "footer.rights": "All rights reserved.",

    "theme.dark": "Dark Mode",
    "theme.light": "Light Mode",

    "semantic.brandHomeAria": "CircleWise home",
    "semantic.primaryNavAria": "Primary navigation",
    "semantic.mobileNavAria": "Mobile navigation menu",
    "semantic.footerNavAria": "Footer navigation",
    "semantic.breadcrumbAria": "Breadcrumb trail",
    "semantic.menuOpen": "Open navigation menu",
    "semantic.menuClose": "Close navigation menu",
    "semantic.a11yOpen": "Open accessibility and reading preferences",
    "semantic.a11yClose": "Close accessibility and reading preferences",
    "semantic.a11yPanelAria": "Accessibility and reading preferences",
    "semantic.soundMute": "Mute sounds",
    "semantic.soundUnmute": "Unmute sounds",
    "semantic.fontDecrease": "Decrease text size",
    "semantic.fontReset": "Reset text size",
    "semantic.fontIncrease": "Increase text size",
    "semantic.highlightsAria": "Homepage highlights",
    "semantic.aiPanelAria": "Quick AI help panel",
    "semantic.contactSupportAria": "Contact support guidance",
    "semantic.slideshowAria": "Circle geometry learning slideshow",
    "semantic.slide1Aria": "Slide 1: Parts of a circle",
    "semantic.slide2Aria": "Slide 2: Angle patterns",
    "semantic.slide3Aria": "Slide 3: Quick revision tip",
    "semantic.dot1": "Show slide 1: Parts of a circle",
    "semantic.dot2": "Show slide 2: Angle patterns",
    "semantic.dot3": "Show slide 3: Quick revision tip"
  },
  zh: {
    "skip.link": "跳到主要内容",

    "utility.text": "无障碍学习工具",
    "utility.language": "语言",
    "utility.textSize": "文字",
    "utility.theme": "主题",
    "a11y.title": "辅助功能",
    "a11y.contrast": "高对比度",
    "a11y.motion": "减少动画",
    "a11y.dyslexia": "阅读友好字体",

    "brand.name": "CircleWise",

    "nav.home": "首页",
    "nav.learn": "学习内容",
    "nav.game": "游戏",
    "nav.quiz": "测验",
    "nav.contact": "联系我们",
    "nav.aiHelp": "AI 帮助",
    "nav.menu": "菜单",

    "breadcrumb.home": "首页",
    "breadcrumb.current": "主页",

    "hero.eyebrow": "GCSE 圆几何",
    "hero.title": "清晰学习圆几何",
    "hero.description": "一个简洁、直观的学习空间，帮助你掌握重要圆几何规则、快速复习并获得引导支持。",
    "hero.primaryButton": "开始学习",
    "hero.secondaryButton": "查看规则",
    "hero.gameButton": "进入游戏",
    "hero.quizButton": "开始测验",
    "hero.highlight1": "可视化讲解",
    "hero.highlight2": "适合 GCSE 学生",
    "hero.highlight3": "响应式布局",
    "hero.caption": "清晰图示可以帮助你更快识别圆几何规则。",

    "media.eyebrow": "可视化学习",
    "media.title": "直观看懂圆几何",
    "media.description": "通过简短幻灯片，用简单图示和快速说明来理解核心概念。",
    "media.slide1.title": "圆的基本部分",
    "media.slide1.text": "先认识圆心、半径、直径、弦、弧和切线。",
    "media.slide2.title": "角度规律",
    "media.slide2.text": "比较圆心角和圆周角之间的关系。",
    "media.slide3.title": "快速复习提示",
    "media.slide3.text": "解题前先观察是否出现重复的角度关系。",

    "activity.eyebrow": "练习路径",
    "activity.title": "继续进入游戏或测验",
    "activity.description": "先学习规则，再通过互动练习和复习进行应用。",
    "activity.gameTitle": "游戏",
    "activity.gameText": "在视觉挑战中运用圆几何规则。",
    "activity.gameButton": "进入游戏",
    "activity.quizTitle": "测验",
    "activity.quizText": "通过分级题目检查你的理解。",
    "activity.quizButton": "开始测验",

    "rules.eyebrow": "核心知识",
    "rules.title": "关键圆几何规则",
    "rules.description": "先掌握最重要的规则，学会识别、记忆并应用它们。",
    "rules.learnMore": "了解更多",
    "rules.showLess": "\u6536\u8d77\u8bf4\u660e",
    "rules.card1.title": "圆心角定理",
    "rules.card1.text": "同弧所对的圆心角，等于圆周角的两倍。",
    "rules.card1.detail1": "\u5f53\u4f60\u770b\u5230\u540c\u4e00\u6761\u5f27\u5bf9\u5e94\u4e24\u4e2a\u89d2\uff0c\u800c\u5176\u4e2d\u4e00\u4e2a\u5728\u5706\u5fc3\u65f6\uff0c\u5c31\u4f18\u5148\u60f3\u5230\u8fd9\u6761\u89c4\u5219\u3002",
    "rules.card1.detail2": "\u5b83\u80fd\u5e2e\u4f60\u5feb\u901f\u5728\u5706\u5fc3\u89d2\u548c\u5706\u5468\u89d2\u4e4b\u95f4\u8fdb\u884c\u8f6c\u5316\u3002",
    "rules.card1.detail3": "\u5982\u679c\u5df2\u7ecf\u77e5\u9053\u4e00\u4e2a\u89d2\uff0c\u5148\u8bd5\u8bd5\u5c06\u5b83\u52a0\u500d\u6216\u51cf\u534a\uff0c\u518d\u505a\u540e\u9762\u7684\u63a8\u7406\u3002",
    "rules.card2.title": "半圆中的角",
    "rules.card2.text": "半圆所对的圆周角永远是 90 度。",
    "rules.card2.detail1": "\u5982\u679c\u56fe\u5f62\u91cc\u6709\u534a\u5706\u5185\u7684\u4e09\u89d2\u5f62\uff0c\u6216\u8005\u4f60\u80fd\u770b\u5230\u76f4\u5f84\uff0c\u5c31\u5148\u68c0\u67e5\u8fd9\u6761\u89c4\u5219\u3002",
    "rules.card2.detail2": "\u76f4\u5f84\u6240\u5bf9\u7684\u90a3\u4e2a\u89d2\u4e00\u5b9a\u662f 90 \u5ea6\u3002",
    "rules.card2.detail3": "\u5b83\u5f88\u9002\u5408\u7528\u6765\u627e\u7f3a\u5931\u89d2\uff0c\u4e5f\u80fd\u5e2e\u4f60\u5feb\u901f\u8bc6\u522b\u76f4\u89d2\u4e09\u89d2\u5f62\u3002",
    "rules.card3.title": "同弧角定理",
    "rules.card3.text": "同弧所对的圆周角相等。",
    "rules.card3.detail1": "\u5f53\u4e24\u4e2a\u89d2\u4ece\u5706\u5468\u4e0d\u540c\u7684\u70b9\u770b\u5411\u540c\u4e00\u6761\u5f26\u6216\u540c\u4e00\u6bb5\u5f27\u65f6\uff0c\u53ef\u4ee5\u4f18\u5148\u8003\u8651\u8fd9\u6761\u89c4\u5219\u3002",
    "rules.card3.detail2": "\u5982\u679c\u4e24\u4e2a\u89d2\u5bf9\u7740\u540c\u4e00\u6bb5\u66f2\u7ebf\u90e8\u5206\uff0c\u5b83\u4eec\u5f80\u5f80\u662f\u76f8\u7b49\u7684\u3002",
    "rules.card3.detail3": "\u8fd9\u6761\u89c4\u5219\u901a\u5e38\u7528\u6765\u5148\u8bf4\u660e\u4e24\u4e2a\u89d2\u76f8\u7b49\uff0c\u518d\u7ee7\u7eed\u89e3\u5176\u4ed6\u90e8\u5206\u3002",
    "rules.card4.title": "切线与半径",
    "rules.card4.text": "切线在切点处与半径互相垂直。",
    "rules.card4.detail1": "\u5148\u627e\u90a3\u79cd\u53ea\u5728\u4e00\u4e2a\u70b9\u78b0\u5230\u5706\u7684\u5207\u7ebf\uff0c\u53ca\u8fde\u5230\u8fd9\u4e2a\u5207\u70b9\u7684\u534a\u5f84\u3002",
    "rules.card4.detail2": "\u5728\u5207\u70b9\u5904\uff0c\u5207\u7ebf\u548c\u534a\u5f84\u4f1a\u5f62\u6210\u4e00\u4e2a\u76f4\u89d2\u3002",
    "rules.card4.detail3": "\u5b83\u5e38\u5e38\u80fd\u5e2e\u4f60\u5148\u6807\u51fa 90 \u5ea6\uff0c\u7136\u540e\u6784\u9020\u76f4\u89d2\u4e09\u89d2\u5f62\u3002",

    "usp.eyebrow": "为什么选择这个首页",
    "usp.title": "为什么使用这个网站？",
    "usp.description": "帮助你更容易看懂、理解并更有信心地复习圆几何。",
    "usp.card1.title": "可视化学习",
    "usp.card1.text": "通过清晰图示和简短说明，让知识点更容易理解。",
    "usp.card2.title": "适合 GCSE",
    "usp.card2.text": "内容面向中学学习者，提供实用的复习支持。",
    "usp.card3.title": "AI 帮助",
    "usp.card3.text": "当你不确定该用哪条规则时，可以先得到一个简单提示。",

    "ai.eyebrow": "引导式帮助",
    "ai.title": "获取一个快速提示",
    "ai.description": "通过这个快速帮助入口，从一条圆几何规则、一个关键概念或一个复习问题开始。",
    "ai.welcome": "你好！我可以帮你从某条圆几何规则、关键概念或简短复习问题开始。",
    "ai.label": "提出一个学习问题",
    "ai.placeholder": "输入一个关于圆几何规则或复习点的问题……",
    "ai.button": "询问 AI",
    "ai.exampleTitle": "你可以这样问：",
    "ai.example1": "半圆中的角是多少？",
    "ai.example2": "我怎么识别同弧角定理？",
    "ai.example3": "我应该先检查哪条规则？",
    "ai.responseTitle": "快速提示",
    "ai.responseText": "一个很好的起点是半圆中的角定理。如果一个三角形画在半圆内，那么直径所对的角永远是 90 度。",
    "ai.empty": "请输入一个圆几何问题，我会先帮你找到值得优先检查的规则。",
    "ai.response.semicircle": "一个很重要的规则是：半圆所对的圆周角永远是 90 度。先看看题目里有没有直径。",
    "ai.response.tangent": "先检查切线是否与半径相交。在切点处，它们会形成直角。",
    "ai.response.sameSegment": "如果两个角对应同一条弦或同一段弧，同弧角定理可能会有帮助，这两个角相等。",
    "ai.response.centre": "如果圆心角和圆周角对应同一段弧，那么圆心角等于圆周角的两倍。",
    "ai.response.radius": "半径是从圆心连接到圆上的线段，在切线题和直径题里常常是关键线索。",
    "ai.response.diameter": "直径会穿过圆心，并等于两个半径的长度。它也是判断半圆定理的重要线索。",
    "ai.response.default": "可以先从这里判断：题目是否涉及半圆、切线、圆心角、半径、直径，或同弧角关系。",

    "contact.eyebrow": "支持",
    "contact.title": "联系我们",
    "contact.description": "填写这个表单即可在浏览器本地整理一条支持留言，并检查你填写的信息。",
    "contact.legend": "支持表单",
    "contact.nameLabel": "姓名",
    "contact.emailLabel": "邮箱",
    "contact.messageLabel": "留言",
    "contact.namePlaceholder": "你的姓名",
    "contact.emailPlaceholder": "your@email.com",
    "contact.messagePlaceholder": "在这里写下你的留言……",
    "contact.note": "这个首页只会在浏览器中检查你填写的信息，不会发送或存储你的留言。",
    "contact.button": "检查留言",
    "contact.supportTitle": "联系之前",
    "contact.supportText": "在发送留言前，你也可以先试试上方的 AI 帮助区域，获得一个快速起点。",
    "contact.supportButton": "前往 AI 帮助",
    "contact.error.nameRequired": "请输入姓名。",
    "contact.error.emailRequired": "请输入邮箱地址。",
    "contact.error.emailInvalid": "请输入有效的邮箱地址。",
    "contact.error.messageRequired": "请输入留言内容。",
    "contact.error.summary": "请先检查标出的字段，然后再次提交表单。",
    "contact.success": "你填写的信息已通过检查，这条留言已准备好供你手动分享。",

    "sponsored.label": "赞助高级资源",
    "sponsored.title": "高级圆几何复习包",
    "sponsored.text": "这是一个赞助型付费补充资源，包含可打印练习页、快速检测和练习单风格任务，适合额外复习。",
    "sponsored.badge": "PDF 下载",
    "sponsored.price": "学生版 GBP 2.99",
    "sponsored.note": "可通过联系表单咨询个人使用权限或课堂套装。",
    "sponsored.button": "咨询获取方式",

    "footer.description": "一个 GCSE 圆几何学习首页，提供图示复习支持、引导工具和无障碍学习功能。",
    "footer.quickLinks": "快速链接",
    "footer.home": "首页",
    "footer.rules": "圆几何规则",
    "footer.game": "游戏",
    "footer.quiz": "测验",
    "footer.ai": "AI 帮助",
    "footer.contact": "联系我们",
    "footer.support": "支持",
    "footer.languageSupport": "本首页界面支持英文和中文切换。",
    "footer.accessibility": "字体调节、高对比度与深色模式可帮助更舒适地使用页面。",
    "footer.rights": "保留所有权利。",

    "theme.dark": "深色模式",
    "theme.light": "浅色模式",

    "semantic.brandHomeAria": "CircleWise 首页",
    "semantic.primaryNavAria": "主导航",
    "semantic.mobileNavAria": "移动端导航菜单",
    "semantic.footerNavAria": "页脚导航",
    "semantic.breadcrumbAria": "面包屑导航",
    "semantic.menuOpen": "打开导航菜单",
    "semantic.menuClose": "关闭导航菜单",
    "semantic.a11yOpen": "打开辅助功能与阅读偏好设置",
    "semantic.a11yClose": "关闭辅助功能与阅读偏好设置",
    "semantic.a11yPanelAria": "辅助功能与阅读偏好设置",
    "semantic.soundMute": "关闭声音",
    "semantic.soundUnmute": "打开声音",
    "semantic.fontDecrease": "减小文字大小",
    "semantic.fontReset": "重置文字大小",
    "semantic.fontIncrease": "增大文字大小",
    "semantic.highlightsAria": "首页亮点",
    "semantic.aiPanelAria": "快速 AI 帮助面板",
    "semantic.contactSupportAria": "联系支持说明",
    "semantic.slideshowAria": "圆几何学习幻灯片",
    "semantic.slide1Aria": "第 1 张：圆的基本部分",
    "semantic.slide2Aria": "第 2 张：角度规律",
    "semantic.slide3Aria": "第 3 张：快速复习提示",
    "semantic.dot1": "显示第 1 张：圆的基本部分",
    "semantic.dot2": "显示第 2 张：角度规律",
    "semantic.dot3": "显示第 3 张：快速复习提示"
  }
};

Object.assign(translations.en, {
  "a11y.colorBlind": "Colour-blind Support",
  "semantic.audioAssistEnable": "Turn on audio assist",
  "semantic.audioAssistDisable": "Turn off audio assist",
  "semantic.soundEffectsEnable": "Turn on sound effects",
  "semantic.soundEffectsDisable": "Turn off sound effects",
  "semantic.colorBlindToggle": "Colour-blind support",
  "audio.assistOn": "Audio assist is on. Use Tab to hear buttons, links, and form fields. Click a card to hear a short explanation.",
  "audio.assistOff": "Audio assist is off.",
  "audio.assistUnsupported": "Audio assist is not available in this browser.",
  "audio.stateExpanded": "Expanded",
  "audio.stateCollapsed": "Collapsed",
  "audio.stateOn": "On",
  "audio.stateOff": "Off",
  "audio.stateChecked": "Checked",
  "audio.stateUnchecked": "Unchecked",
  "audio.stateSelected": "Selected",
  "audio.stateNotSelected": "Not selected",
  "audio.stateCurrentPage": "Current page",
  "audio.readMoreFor": "Learn more for",
  "audio.inputField": "Input field"
});

Object.assign(translations.zh, {
  "a11y.colorBlind": "\u8272\u89c9\u8f85\u52a9",
  "semantic.audioAssistEnable": "\u6253\u5f00\u8bed\u97f3\u8f85\u52a9",
  "semantic.audioAssistDisable": "\u5173\u95ed\u8bed\u97f3\u8f85\u52a9",
  "semantic.soundEffectsEnable": "\u6253\u5f00\u97f3\u6548",
  "semantic.soundEffectsDisable": "\u5173\u95ed\u97f3\u6548",
  "semantic.colorBlindToggle": "\u8272\u89c9\u8f85\u52a9",
  "audio.assistOn": "\u8bed\u97f3\u8f85\u52a9\u5df2\u5f00\u542f\u3002\u4f60\u53ef\u4ee5\u7528 Tab \u952e\u542c\u53d6\u6309\u94ae\u3001\u94fe\u63a5\u548c\u8868\u5355\u9879\uff0c\u70b9\u51fb\u5361\u7247\u53ef\u4ee5\u542c\u7b80\u77ed\u8bb2\u89e3\u3002",
  "audio.assistOff": "\u8bed\u97f3\u8f85\u52a9\u5df2\u5173\u95ed\u3002",
  "audio.assistUnsupported": "\u5f53\u524d\u6d4f\u89c8\u5668\u4e0d\u652f\u6301\u8bed\u97f3\u8f85\u52a9\u3002",
  "audio.stateExpanded": "\u5df2\u5c55\u5f00",
  "audio.stateCollapsed": "\u5df2\u6536\u8d77",
  "audio.stateOn": "\u5df2\u5f00\u542f",
  "audio.stateOff": "\u5df2\u5173\u95ed",
  "audio.stateChecked": "\u5df2\u9009\u4e2d",
  "audio.stateUnchecked": "\u672a\u9009\u4e2d",
  "audio.stateSelected": "\u5df2\u9009\u62e9",
  "audio.stateNotSelected": "\u672a\u9009\u62e9",
  "audio.stateCurrentPage": "\u5f53\u524d\u9875\u9762",
  "audio.readMoreFor": "\u5c55\u5f00\u8be6\u89e3\uff1a",
  "audio.inputField": "\u8f93\u5165\u6846"
});

var currentLanguage = safeGetUrlParam("lang") || safeGetItem(storageKeys.language) || "en";
if (!translations[currentLanguage]) {
  currentLanguage = "en";
}

var languageButtons = toArray(safeQueryAll("[data-language]"));
var dropdownControls = toArray(safeQueryAll(".control-dropdown"));
var rootElement = document.documentElement;
var themeColorMeta = safeQuery('meta[name="theme-color"]');

var fontScaleConfig = {
  min: 0.9,
  default: 1,
  max: 1.15,
  step: 0.05
};

function closePreferenceDropdowns(except) {
  dropdownControls.forEach(function (dropdown) {
    if (!dropdown || dropdown === except) {
      return;
    }

    dropdown.classList.remove("is-open");
    var trigger = safeQuery("[data-dropdown-trigger]", dropdown);
    if (trigger) {
      trigger.setAttribute("aria-expanded", "false");
    }
  });
}

dropdownControls.forEach(function (dropdown) {
  var trigger = safeQuery("[data-dropdown-trigger]", dropdown);
  if (!trigger) {
    return;
  }

  trigger.addEventListener("click", function (event) {
    event.stopPropagation();
    var willOpen = !dropdown.classList.contains("is-open");
    closePreferenceDropdowns(dropdown);
    dropdown.classList.toggle("is-open", willOpen);
    trigger.setAttribute("aria-expanded", willOpen ? "true" : "false");
  });

  toArray(safeQueryAll(".control-button", dropdown)).forEach(function (button) {
    button.addEventListener("click", function () {
      closePreferenceDropdowns();
    });
  });
});

document.addEventListener("click", function (event) {
  var clickedInside = dropdownControls.some(function (dropdown) {
    return dropdown && dropdown.contains(event.target);
  });
  if (!clickedInside) {
    closePreferenceDropdowns();
  }
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closePreferenceDropdowns();
  }
});

function updateLanguageButtonState(selectedLanguage) {
  languageButtons.forEach(function (button) {
    var isActive = button && button.getAttribute("data-language") === selectedLanguage;
    if (!button) {
      return;
    }

    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", isActive ? "true" : "false");
  });
}

var menuToggle = safeQuery(".menu-toggle");
var mobileMenu = safeQuery("#mobile-menu");
var mobileMenuLinks = toArray(safeQueryAll("#mobile-menu a"));
var mobileNavBreakpoint = 1100;
var a11yToggle = safeQuery("#a11y-toggle");
var a11yPanel = safeQuery("#a11y-panel");
var soundToggle = safeQuery("#sound-toggle");
var themeToggle = safeQuery("#theme-toggle");
var fontDecreaseButton = safeQuery("#font-decrease");
var fontResetButton = safeQuery("#font-reset");
var fontIncreaseButton = safeQuery("#font-increase");
var contrastToggle = safeQuery("#contrast-toggle");
var colorBlindToggle = safeQuery("#colorblind-toggle");
var motionToggle = safeQuery("#motion-toggle");
var dyslexiaToggle = safeQuery("#dyslexia-toggle");

function applyStaticSemanticText() {
  var brandLink = safeQuery(".site-brand");
  var footerBrandLink = safeQuery(".site-footer__logo");
  var primaryNav = safeQuery(".site-nav");
  var footerNav = safeQuery(".site-footer__nav");
  var breadcrumb = safeQuery(".breadcrumb");
  var highlights = safeQuery(".hero__highlights");
  var aiPanel = safeQuery(".ai-panel");
  var contactSupport = safeQuery(".contact-support");
  var slideshow = safeQuery("#review-slides") || safeQuery(".slideshow");
  var slides = toArray(safeQueryAll(".slide"));
  var dots = toArray(safeQueryAll(".slideshow__dot"));

  if (brandLink) {
    brandLink.setAttribute("aria-label", getText("semantic.brandHomeAria"));
  }

  if (footerBrandLink) {
    footerBrandLink.setAttribute("aria-label", getText("semantic.brandHomeAria"));
  }

  if (primaryNav) {
    primaryNav.setAttribute("aria-label", getText("semantic.primaryNavAria"));
  }

  if (mobileMenu) {
    mobileMenu.setAttribute("aria-label", getText("semantic.mobileNavAria"));
  }

  if (footerNav) {
    footerNav.setAttribute("aria-label", getText("semantic.footerNavAria"));
  }

  if (breadcrumb) {
    breadcrumb.setAttribute("aria-label", getText("semantic.breadcrumbAria"));
  }

  if (a11yPanel) {
    a11yPanel.setAttribute("aria-label", getText("semantic.a11yPanelAria"));
  }

  if (highlights) {
    highlights.setAttribute("aria-label", getText("semantic.highlightsAria"));
  }

  if (aiPanel) {
    aiPanel.setAttribute("aria-label", getText("semantic.aiPanelAria"));
  }

  if (contactSupport) {
    contactSupport.setAttribute("aria-label", getText("semantic.contactSupportAria"));
  }

  if (slideshow) {
    slideshow.setAttribute("aria-label", getText("semantic.slideshowAria"));
  }

  if (slides[0]) {
    slides[0].setAttribute("aria-label", getText("semantic.slide1Aria"));
  }
  if (slides[1]) {
    slides[1].setAttribute("aria-label", getText("semantic.slide2Aria"));
  }
  if (slides[2]) {
    slides[2].setAttribute("aria-label", getText("semantic.slide3Aria"));
  }

  if (dots[0]) {
    dots[0].setAttribute("aria-label", getText("semantic.dot1"));
    dots[0].setAttribute("title", getText("semantic.dot1"));
  }
  if (dots[1]) {
    dots[1].setAttribute("aria-label", getText("semantic.dot2"));
    dots[1].setAttribute("title", getText("semantic.dot2"));
  }
  if (dots[2]) {
    dots[2].setAttribute("aria-label", getText("semantic.dot3"));
    dots[2].setAttribute("title", getText("semantic.dot3"));
  }

  if (fontDecreaseButton) {
    fontDecreaseButton.setAttribute("aria-label", getText("semantic.fontDecrease"));
    fontDecreaseButton.setAttribute("title", getText("semantic.fontDecrease"));
  }
  if (fontResetButton) {
    fontResetButton.setAttribute("aria-label", getText("semantic.fontReset"));
    fontResetButton.setAttribute("title", getText("semantic.fontReset"));
  }
  if (fontIncreaseButton) {
    fontIncreaseButton.setAttribute("aria-label", getText("semantic.fontIncrease"));
    fontIncreaseButton.setAttribute("title", getText("semantic.fontIncrease"));
  }

  if (contrastToggle) {
    contrastToggle.setAttribute("aria-label", getText("a11y.contrast"));
    contrastToggle.setAttribute("title", getText("a11y.contrast"));
  }
  if (colorBlindToggle) {
    colorBlindToggle.setAttribute("aria-label", getText("semantic.colorBlindToggle"));
    colorBlindToggle.setAttribute("title", getText("semantic.colorBlindToggle"));
  }
  if (motionToggle) {
    motionToggle.setAttribute("aria-label", getText("a11y.motion"));
    motionToggle.setAttribute("title", getText("a11y.motion"));
  }
  if (dyslexiaToggle) {
    dyslexiaToggle.setAttribute("aria-label", getText("a11y.dyslexia"));
    dyslexiaToggle.setAttribute("title", getText("a11y.dyslexia"));
  }
}

function updateMenuToggleLabel() {
  if (!menuToggle) {
    return;
  }

  var isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  var label = getText(isExpanded ? "semantic.menuClose" : "semantic.menuOpen");
  menuToggle.setAttribute("aria-label", label);
  menuToggle.setAttribute("title", label);
}

function updateA11yToggleLabel() {
  if (!a11yToggle) {
    return;
  }

  var isExpanded = a11yToggle.getAttribute("aria-expanded") === "true";
  var label = getText(isExpanded ? "semantic.a11yClose" : "semantic.a11yOpen");
  a11yToggle.setAttribute("aria-label", label);
  a11yToggle.setAttribute("title", label);
}

var navIconMarkup = {
  soundOn:
    '<svg class="header-icon" viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M5 14h3l4 4V6L8 10H5z"></path>' +
    '<path d="M16 9a5 5 0 0 1 0 6"></path>' +
    '<path d="M18.5 6.5a8.5 8.5 0 0 1 0 11"></path>' +
    "</svg>",
  soundOff:
    '<svg class="header-icon" viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M5 14h3l4 4V6L8 10H5z"></path>' +
    '<path class="header-icon-accent" d="M6 6l12 12"></path>' +
    "</svg>",
  sun:
    '<svg class="header-icon" viewBox="0 0 24 24" aria-hidden="true">' +
    '<circle cx="12" cy="12" r="4"></circle>' +
    '<path d="M12 2v3"></path>' +
    '<path d="M12 19v3"></path>' +
    '<path d="M4.93 4.93l2.12 2.12"></path>' +
    '<path d="M16.95 16.95l2.12 2.12"></path>' +
    '<path d="M2 12h3"></path>' +
    '<path d="M19 12h3"></path>' +
    '<path d="M4.93 19.07l2.12-2.12"></path>' +
    '<path d="M16.95 7.05l2.12-2.12"></path>' +
    "</svg>",
  moon:
    '<svg class="header-icon" viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"></path>' +
    "</svg>"
};

var SoundManager = (function () {
  var audioContext = null;
  var mutedPreference = safeGetItem(storageKeys.soundMuted);
  var storedVolume = parseFloat(safeGetItem(storageKeys.soundVolume));
  var isMuted = mutedPreference === "true";
  var volume = isNaN(storedVolume) ? 0.3 : clamp(storedVolume, 0, 1);

  function getAudioContext() {
    var AudioContextConstructor = window.AudioContext || window.webkitAudioContext;

    if (!AudioContextConstructor) {
      return null;
    }

    if (!audioContext) {
      try {
        audioContext = new AudioContextConstructor();
      } catch (error) {
        audioContext = null;
      }
    }

    return audioContext;
  }

  function resumeAudioContext() {
    var context = getAudioContext();
    var resumeResult;

    if (!context) {
      return null;
    }

    if (context.state === "suspended" && typeof context.resume === "function") {
      try {
        resumeResult = context.resume();
        if (resumeResult && typeof resumeResult.catch === "function") {
          resumeResult.catch(function () {});
        }
      } catch (error) {
      }
    }

    return context;
  }

  function playTone(frequency, duration, type, multiplier) {
    var context;
    var oscillator;
    var gain;
    var now;

    if (isMuted) {
      return;
    }

    context = resumeAudioContext();
    if (!context) {
      return;
    }

    try {
      oscillator = context.createOscillator();
      gain = context.createGain();
      now = context.currentTime;

      oscillator.type = type || "sine";
      oscillator.frequency.setValueAtTime(frequency, now);
      gain.gain.setValueAtTime(Math.max(volume * (multiplier || 1), 0.001), now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start(now);
      oscillator.stop(now + duration);
    } catch (error) {
    }
  }

  function saveMutedState() {
    safeSetItem(storageKeys.soundMuted, isMuted ? "true" : "false");
  }

  function unlockAudio() {
    resumeAudioContext();
    document.removeEventListener("click", unlockAudio);
    document.removeEventListener("touchstart", unlockAudio);
    document.removeEventListener("keydown", unlockAudio);
  }

  return {
    init: function () {
      document.addEventListener("click", unlockAudio);
      document.addEventListener("touchstart", unlockAudio, { passive: true });
      document.addEventListener("keydown", unlockAudio);
    },
    click: function () {
      playTone(800, 0.08, "sine", 0.4);
    },
    hover: function () {
      playTone(600, 0.05, "sine", 0.15);
    },
    success: function () {
      playTone(523.25, 0.15, "sine", 0.5);
      window.setTimeout(function () {
        playTone(659.25, 0.15, "sine", 0.5);
      }, 100);
      window.setTimeout(function () {
        playTone(783.99, 0.2, "sine", 0.5);
      }, 200);
    },
    error: function () {
      playTone(200, 0.3, "square", 0.3);
      window.setTimeout(function () {
        playTone(150, 0.3, "square", 0.3);
      }, 150);
    },
    notification: function () {
      playTone(880, 0.1, "sine", 0.4);
      window.setTimeout(function () {
        playTone(1108.73, 0.15, "sine", 0.4);
      }, 120);
    },
    toggle: function () {
      isMuted = !isMuted;
      saveMutedState();
      return isMuted;
    },
    setMuted: function (nextMuted) {
      isMuted = !!nextMuted;
      saveMutedState();
      return isMuted;
    },
    isMuted: function () {
      return isMuted;
    }
  };
}());

SoundManager.init();

var audioAssistEnabled = false;
var speechSynthesisSupported =
  typeof window.speechSynthesis !== "undefined" &&
  typeof window.SpeechSynthesisUtterance === "function";
var audioAssistLiveRegion = null;
var audioAssistLastText = "";
var audioAssistLastTime = 0;
var audioAssistFocusTimer = null;

if (audioAssistEnabled && !speechSynthesisSupported) {
  audioAssistEnabled = false;
  safeSetItem(storageKeys.audioAssist, "false");
}

function normalizeText(text) {
  return String(text || "").replace(/\s+/g, " ").trim();
}

function joinSpeechParts(parts) {
  return normalizeText((parts || []).filter(Boolean).join(". "));
}

function applyVisuallyHiddenStyles(element) {
  if (!element) {
    return;
  }

  element.style.position = "absolute";
  element.style.width = "1px";
  element.style.height = "1px";
  element.style.padding = "0";
  element.style.margin = "-1px";
  element.style.overflow = "hidden";
  element.style.clip = "rect(0, 0, 0, 0)";
  element.style.whiteSpace = "nowrap";
  element.style.border = "0";
}

function ensureAudioAssistLiveRegion() {
  if (audioAssistLiveRegion) {
    return audioAssistLiveRegion;
  }

  audioAssistLiveRegion = document.createElement("div");
  audioAssistLiveRegion.className = "audio-assist-status";
  audioAssistLiveRegion.setAttribute("role", "status");
  audioAssistLiveRegion.setAttribute("aria-live", "polite");
  audioAssistLiveRegion.setAttribute("aria-atomic", "true");
  applyVisuallyHiddenStyles(audioAssistLiveRegion);
  document.body.appendChild(audioAssistLiveRegion);

  return audioAssistLiveRegion;
}

function updateAudioAssistLiveRegion(text) {
  var liveRegion = ensureAudioAssistLiveRegion();
  if (!liveRegion) {
    return;
  }

  liveRegion.textContent = normalizeText(text);
}

function getAudioAssistLanguage() {
  return currentLanguage === "zh" ? "zh-CN" : "en-GB";
}

function cancelAudioAssistSpeech() {
  if (!speechSynthesisSupported) {
    return;
  }

  try {
    window.speechSynthesis.cancel();
  } catch (error) {
  }
}

function speakAudioAssist(text, options) {
  var normalized = normalizeText(text);
  var force = !!(options && options.force);
  var now;
  var utterance;

  if (!normalized) {
    return;
  }

  updateAudioAssistLiveRegion(normalized);

  if (!speechSynthesisSupported || (!audioAssistEnabled && !force)) {
    return;
  }

  now = Date.now();
  if (!force && normalized === audioAssistLastText && now - audioAssistLastTime < 700) {
    return;
  }

  audioAssistLastText = normalized;
  audioAssistLastTime = now;
  cancelAudioAssistSpeech();

  utterance = new SpeechSynthesisUtterance(normalized);
  utterance.lang = getAudioAssistLanguage();
  utterance.rate = currentLanguage === "zh" ? 1.02 : 0.98;
  utterance.pitch = 1;

  try {
    window.speechSynthesis.speak(utterance);
  } catch (error) {
  }
}

function getAssociatedLabelText(field) {
  var label;
  var parentLabel;

  if (!field) {
    return "";
  }

  if (field.id) {
    label = safeQuery('label[for="' + field.id + '"]');
    if (label) {
      return normalizeText(label.textContent);
    }
  }

  parentLabel = field.closest("label");
  return parentLabel ? normalizeText(parentLabel.textContent) : "";
}

function getFieldFeedbackText(field) {
  var describedBy;
  var ids;
  var messages = [];

  if (!field) {
    return "";
  }

  describedBy = normalizeText(field.getAttribute("aria-describedby"));
  if (!describedBy) {
    return "";
  }

  ids = describedBy.split(/\s+/);
  ids.forEach(function (id) {
    var feedbackElement = document.getElementById(id);
    var message = feedbackElement ? normalizeText(feedbackElement.textContent) : "";
    if (message) {
      messages.push(message);
    }
  });

  return joinSpeechParts(messages);
}

function getInteractiveElementSpeechText(element) {
  var parts = [];
  var baseText = "";
  var pressedState;
  var cardTitle;
  var card;

  if (!element) {
    return "";
  }

  if (element.matches("[data-rule-toggle]")) {
    card = element.closest(".rule-card");
    cardTitle = card ? normalizeText(safeQuery(".rule-card__title", card) && safeQuery(".rule-card__title", card).textContent) : "";
    baseText = normalizeText(getText("audio.readMoreFor") + " " + cardTitle);
  } else if (element.matches("input, textarea, select")) {
    baseText = normalizeText(element.getAttribute("aria-label")) || getAssociatedLabelText(element) || getText("audio.inputField");
    if (element.getAttribute("placeholder")) {
      parts.push(baseText);
      parts.push(normalizeText(element.getAttribute("placeholder")));
      baseText = "";
    }
  } else {
    baseText =
      normalizeText(element.getAttribute("aria-label")) ||
      normalizeText(element.textContent) ||
      normalizeText(element.getAttribute("title"));
  }

  if (baseText) {
    parts.unshift(baseText);
  }

  if (element.getAttribute("aria-current") === "page") {
    parts.push(getText("audio.stateCurrentPage"));
  }

  if (element.hasAttribute("aria-expanded")) {
    parts.push(getText(element.getAttribute("aria-expanded") === "true" ? "audio.stateExpanded" : "audio.stateCollapsed"));
  }

  if (element.hasAttribute("aria-pressed")) {
    pressedState = element.getAttribute("aria-pressed") === "true";
    if (element === soundToggle || element === themeToggle) {
      parts.push(getText(pressedState ? "audio.stateOn" : "audio.stateOff"));
    } else {
      parts.push(getText(pressedState ? "audio.stateSelected" : "audio.stateNotSelected"));
    }
  }

  if (element.type === "checkbox") {
    parts.push(getText(element.checked ? "audio.stateChecked" : "audio.stateUnchecked"));
  }

  if (element.matches("input, textarea, select") && element.getAttribute("aria-invalid") === "true") {
    parts.push(getFieldFeedbackText(element));
  }

  return joinSpeechParts(parts);
}

function getReadableContentSpeechText(target) {
  var title;
  var text;
  var details;
  var listItems;

  if (!target) {
    return "";
  }

  if (target.matches("[data-rule-card]")) {
    title = normalizeText(safeQuery(".rule-card__title", target) && safeQuery(".rule-card__title", target).textContent);
    text = normalizeText(safeQuery(".rule-card__text", target) && safeQuery(".rule-card__text", target).textContent);
    details = safeQuery("[data-rule-details]", target);
    listItems = details && !details.hidden
      ? toArray(safeQueryAll("li", details)).map(function (item) {
          return normalizeText(item.textContent);
        })
      : [];

    return joinSpeechParts([title, text].concat(listItems));
  }

  if (target.matches(".activity-card, .usp-card, .contact-support")) {
    title =
      normalizeText(safeQuery("h3", target) && safeQuery("h3", target).textContent) ||
      normalizeText(safeQuery("h2", target) && safeQuery("h2", target).textContent);
    text = normalizeText(safeQuery("p", target) && safeQuery("p", target).textContent);

    return joinSpeechParts([title, text]);
  }

  if (target.matches(".slide")) {
    title = normalizeText(safeQuery(".slide__title", target) && safeQuery(".slide__title", target).textContent);
    text = normalizeText(safeQuery(".slide__text", target) && safeQuery(".slide__text", target).textContent);

    return joinSpeechParts([title, text]);
  }

  if (target.matches(".ai-panel__response")) {
    title = normalizeText(safeQuery(".ai-panel__response-title", target) && safeQuery(".ai-panel__response-title", target).textContent);
    text = normalizeText(safeQuery(".ai-panel__response-text", target) && safeQuery(".ai-panel__response-text", target).textContent);

    return joinSpeechParts([title, text]);
  }

  return "";
}

function updateSoundButton() {
  var soundEffectsEnabled;
  var label;

  if (!soundToggle) {
    return;
  }

  soundEffectsEnabled = !SoundManager.isMuted();
  label = soundEffectsEnabled ? getText("semantic.soundEffectsDisable") : getText("semantic.soundEffectsEnable");
  soundToggle.innerHTML = soundEffectsEnabled ? navIconMarkup.soundOn : navIconMarkup.soundOff;
  soundToggle.setAttribute("aria-pressed", soundEffectsEnabled ? "true" : "false");
  soundToggle.setAttribute("aria-label", label);
  soundToggle.setAttribute("title", label);
  soundToggle.classList.toggle("muted", !soundEffectsEnabled);
}

function setSoundEffectsEnabled(shouldEnable) {
  var shouldMute = !shouldEnable;
  var wasMuted = SoundManager.isMuted();

  if (!shouldMute && wasMuted) {
    SoundManager.setMuted(false);
    updateSoundButton();
    SoundManager.click();
    return;
  }

  if (shouldMute && !wasMuted) {
    SoundManager.click();
    SoundManager.setMuted(true);
  } else {
    SoundManager.setMuted(shouldMute);
  }

  updateSoundButton();
}

function getThemeButtonText(isDarkMode) {
  return isDarkMode ? getText("theme.light") : getText("theme.dark");
}

function updateThemeButtonLabel() {
  if (!themeToggle) {
    return;
  }

  var isDarkMode = document.body.classList.contains("dark-mode");
  var buttonText = getThemeButtonText(isDarkMode);
  themeToggle.innerHTML = isDarkMode ? navIconMarkup.sun : navIconMarkup.moon;
  themeToggle.setAttribute("aria-pressed", isDarkMode ? "true" : "false");
  themeToggle.setAttribute("aria-label", buttonText);
  themeToggle.setAttribute("title", buttonText);
}

function updateThemeMetaColor() {
  if (!themeColorMeta) {
    return;
  }
  themeColorMeta.setAttribute("content", document.body.classList.contains("dark-mode") ? "#11171f" : "#ffffff");
}

function syncPreferenceLinks() {
  if (!rootElement) {
    return;
  }

  var theme = document.body.classList.contains("dark-mode") ? "dark" : "light";
  var font = parseFloat(rootElement.style.fontSize) / 16;
  if (isNaN(font)) {
    font = fontScaleConfig.default;
  }

  try {
    var currentUrl = new URL(window.location.href);
    currentUrl.searchParams.set("theme", theme);
    currentUrl.searchParams.set("font", String(Number(font.toFixed(2))));
    currentUrl.searchParams.set("lang", currentLanguage);
    currentUrl.searchParams.set("contrast", rootElement.getAttribute("data-contrast") === "high" ? "true" : "false");
    currentUrl.searchParams.set("colorblind", rootElement.getAttribute("data-colorblind") === "true" ? "true" : "false");
    currentUrl.searchParams.set("motion", rootElement.getAttribute("data-reduce-motion") === "true" ? "true" : "false");
    currentUrl.searchParams.set("dyslexia", rootElement.getAttribute("data-dyslexia") === "true" ? "true" : "false");
    window.history.replaceState(window.history.state, "", currentUrl.href);
  } catch (error) {
  }
}

function applyTranslations(selectedLanguage) {
  if (!translations[selectedLanguage]) {
    selectedLanguage = "en";
  }

  var textMap = translations[selectedLanguage];

  toArray(safeQueryAll("[data-i18n]")).forEach(function (element) {
    var key = element.getAttribute("data-i18n");
    if (key && Object.prototype.hasOwnProperty.call(textMap, key)) {
      element.textContent = textMap[key];
    }
  });

  toArray(safeQueryAll("[data-i18n-placeholder]")).forEach(function (element) {
    var placeholderKey = element.getAttribute("data-i18n-placeholder");
    if (placeholderKey && Object.prototype.hasOwnProperty.call(textMap, placeholderKey)) {
      element.setAttribute("placeholder", textMap[placeholderKey]);
    }
  });

  document.documentElement.lang = selectedLanguage === "zh" ? "zh" : "en";
  currentLanguage = selectedLanguage;
  updateLanguageButtonState(selectedLanguage);
  safeSetItem(storageKeys.language, selectedLanguage);
  applyStaticSemanticText();
  updateMenuToggleLabel();
  updateA11yToggleLabel();
  updateSoundButton();
  updateThemeButtonLabel();
  refreshDynamicUI();
  syncPreferenceLinks();
}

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

function closeMobileMenu() {
  if (!menuToggle || !mobileMenu) {
    return;
  }

  mobileMenu.hidden = true;
  menuToggle.setAttribute("aria-expanded", "false");
  updateMenuToggleLabel();
}

function openMobileMenu() {
  if (!menuToggle || !mobileMenu) {
    return;
  }

  mobileMenu.hidden = false;
  menuToggle.setAttribute("aria-expanded", "true");
  updateMenuToggleLabel();
}

function toggleMobileMenu() {
  if (!menuToggle || !mobileMenu) {
    return;
  }

  if (menuToggle.getAttribute("aria-expanded") === "true") {
    closeMobileMenu();
  } else {
    openMobileMenu();
  }
}

if (menuToggle && mobileMenu) {
  if (!menuToggle.getAttribute("aria-controls")) {
    menuToggle.setAttribute("aria-controls", "mobile-menu");
  }
  if (!menuToggle.getAttribute("aria-expanded")) {
    menuToggle.setAttribute("aria-expanded", "false");
  }

  closeMobileMenu();

  menuToggle.addEventListener("click", function () {
    toggleMobileMenu();
  });

  mobileMenuLinks.forEach(function (link) {
    if (!link) {
      return;
    }

    link.addEventListener("click", function () {
      closeMobileMenu();
    });
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > mobileNavBreakpoint) {
      closeMobileMenu();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeMobileMenu();
    }
  });
}

function closeA11yPanel() {
  if (!a11yToggle || !a11yPanel) {
    return;
  }
  a11yPanel.classList.remove("active");
  a11yToggle.setAttribute("aria-expanded", "false");
  updateA11yToggleLabel();
}

function toggleA11yPanel() {
  if (!a11yToggle || !a11yPanel) {
    return;
  }
  var isOpen = !a11yPanel.classList.contains("active");
  a11yPanel.classList.toggle("active", isOpen);
  a11yToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  updateA11yToggleLabel();
}

if (a11yToggle && a11yPanel) {
  a11yToggle.addEventListener("click", function (event) {
    event.stopPropagation();
    toggleA11yPanel();
  });

  document.addEventListener("click", function (event) {
    if (!a11yPanel.contains(event.target) && event.target !== a11yToggle && !a11yToggle.contains(event.target)) {
      closeA11yPanel();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeA11yPanel();
    }
  });
}

if (soundToggle) {
  updateSoundButton();
  soundToggle.addEventListener("click", function () {
    setSoundEffectsEnabled(SoundManager.isMuted());
  });
}

function isSoundEffectTarget(target) {
  if (!target || !target.closest) {
    return false;
  }

  if (target.closest("#sound-toggle")) {
    return false;
  }

  return !!target.closest("button, a[href], input[type='button'], input[type='submit'], input[type='checkbox'], [role='button']");
}

document.addEventListener("click", function (event) {
  if (isSoundEffectTarget(event.target)) {
    SoundManager.click();
  }
});

toArray(safeQueryAll("button, a[href], .rule-card, .usp-card, .activity-card, .contact-support")).forEach(function (element) {
  element.addEventListener("mouseenter", function () {
    SoundManager.hover();
  });
});

document.addEventListener("focusin", function (event) {
  var target = event.target;
  var interactiveTarget;

  if (!audioAssistEnabled || !target || !target.closest) {
    return;
  }

  interactiveTarget = target.closest("a[href], button, input, textarea, select, [role='button']");
  if (!interactiveTarget) {
    return;
  }

  if (audioAssistFocusTimer) {
    window.clearTimeout(audioAssistFocusTimer);
  }

  audioAssistFocusTimer = window.setTimeout(function () {
    speakAudioAssist(getInteractiveElementSpeechText(interactiveTarget));
  }, 90);
});

document.addEventListener("click", function (event) {
  var contentTarget;

  if (!audioAssistEnabled || !event.target || !event.target.closest) {
    return;
  }

  if (event.target.closest("#sound-toggle")) {
    return;
  }

  contentTarget = event.target.closest("[data-rule-card], .activity-card, .usp-card, .slide.is-active, .contact-support, .ai-panel__response");
  if (!contentTarget) {
    return;
  }

  window.setTimeout(function () {
    speakAudioAssist(getReadableContentSpeechText(contentTarget));
  }, 120);
});

function applyTheme(theme) {
  var isDarkMode = theme === "dark";
  document.body.classList.toggle("dark-mode", isDarkMode);
  safeSetItem(storageKeys.theme, isDarkMode ? "dark" : "light");
  updateThemeButtonLabel();
  updateThemeMetaColor();
  syncPreferenceLinks();
}

var savedTheme = safeGetUrlParam("theme") || safeGetItem(storageKeys.theme);
applyTheme(savedTheme === "dark" ? "dark" : "light");

if (themeToggle) {
  themeToggle.addEventListener("click", function () {
    var isDarkMode = document.body.classList.contains("dark-mode");
    applyTheme(isDarkMode ? "light" : "dark");
  });
}

function updateFontButtons(scale) {
  var roundedScale = Number(scale.toFixed(2));

  if (fontDecreaseButton) {
    fontDecreaseButton.classList.toggle("is-active", roundedScale < fontScaleConfig.default);
    fontDecreaseButton.setAttribute("aria-pressed", roundedScale < fontScaleConfig.default ? "true" : "false");
  }

  if (fontResetButton) {
    fontResetButton.classList.toggle("is-active", roundedScale === fontScaleConfig.default);
    fontResetButton.setAttribute("aria-pressed", roundedScale === fontScaleConfig.default ? "true" : "false");
  }

  if (fontIncreaseButton) {
    fontIncreaseButton.classList.toggle("is-active", roundedScale > fontScaleConfig.default);
    fontIncreaseButton.setAttribute("aria-pressed", roundedScale > fontScaleConfig.default ? "true" : "false");
  }
}

function applyFontScale(scale) {
  var safeScale = clamp(Number(scale) || fontScaleConfig.default, fontScaleConfig.min, fontScaleConfig.max);
  var roundedScale = Number(safeScale.toFixed(2));

  rootElement.style.fontSize = (16 * roundedScale) + "px";
  safeSetItem(storageKeys.fontScale, String(roundedScale));
  updateFontButtons(roundedScale);
  syncPreferenceLinks();
}

function getStoredFontScale() {
  var urlValue = parseFloat(safeGetUrlParam("font"));
  if (!isNaN(urlValue)) {
    return urlValue;
  }

  var value = parseFloat(safeGetItem(storageKeys.fontScale));
  if (isNaN(value)) {
    return fontScaleConfig.default;
  }
  return value;
}

applyFontScale(getStoredFontScale());

function applyBinaryPreference(options) {
  if (!options || !options.key || !options.attribute) {
    return;
  }

  var urlValue = safeGetUrlParam(options.param);
  var storedValue = safeGetItem(options.key);
  var enabled = (urlValue || storedValue) === "true";
  if (enabled) {
    rootElement.setAttribute(options.attribute, options.attributeValue || "true");
  } else {
    rootElement.removeAttribute(options.attribute);
  }
  if (options.toggle) {
    options.toggle.checked = enabled;
  }
  safeSetItem(options.key, enabled ? "true" : "false");
  syncPreferenceLinks();
}

function bindBinaryPreference(toggle, key, param, attribute, attributeValue) {
  if (!toggle) {
    return;
  }

  applyBinaryPreference({
    toggle: toggle,
    key: key,
    param: param,
    attribute: attribute,
    attributeValue: attributeValue
  });

  toggle.addEventListener("change", function () {
    if (toggle.checked) {
      rootElement.setAttribute(attribute, attributeValue || "true");
    } else {
      rootElement.removeAttribute(attribute);
    }
    safeSetItem(key, toggle.checked ? "true" : "false");
    syncPreferenceLinks();
  });
}

bindBinaryPreference(contrastToggle, storageKeys.contrast, "contrast", "data-contrast", "high");
bindBinaryPreference(colorBlindToggle, storageKeys.colorBlind, "colorblind", "data-colorblind", "true");
bindBinaryPreference(motionToggle, storageKeys.motion, "motion", "data-reduce-motion", "true");
bindBinaryPreference(dyslexiaToggle, storageKeys.dyslexia, "dyslexia", "data-dyslexia", "true");

if (fontDecreaseButton) {
  fontDecreaseButton.addEventListener("click", function () {
    applyFontScale(getStoredFontScale() - fontScaleConfig.step);
  });
}

if (fontResetButton) {
  fontResetButton.addEventListener("click", function () {
    applyFontScale(fontScaleConfig.default);
  });
}

if (fontIncreaseButton) {
  fontIncreaseButton.addEventListener("click", function () {
    applyFontScale(getStoredFontScale() + fontScaleConfig.step);
  });
}

var revealSelectors = [
  ".hero__content",
  ".activity-section .section-header",
  ".activity-card",
  ".media-section .section-header",
  ".slideshow",
  ".rules-section .section-header",
  ".rule-card",
  ".usp-section .section-header",
  ".usp-card",
  ".ai-section__intro",
  ".ai-panel",
  ".contact-section .section-header",
  ".contact-form",
  ".contact-support",
  ".sponsored-banner"
];

var revealTargets = [];
revealSelectors.forEach(function (selector) {
  toArray(safeQueryAll(selector)).forEach(function (element, index) {
    if (!element || element.classList.contains("reveal")) {
      return;
    }
    element.classList.add("reveal");
    if (!element.classList.contains("section-header") && index % 4) {
      element.classList.add("reveal-delay-" + (index % 4));
    }
    revealTargets.push(element);
  });
});

if (revealTargets.length) {
  if (
    rootElement.getAttribute("data-reduce-motion") === "true" ||
    (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)
  ) {
    revealTargets.forEach(function (element) {
      element.classList.add("visible");
    });
  } else if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) {
            return;
          }
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealTargets.forEach(function (element) {
      revealObserver.observe(element);
    });
  } else {
    revealTargets.forEach(function (element) {
      element.classList.add("visible");
    });
  }
}

var slides = toArray(safeQueryAll(".slide"));
var dots = toArray(safeQueryAll(".slideshow__dot"));
var slideshowTrack = safeQuery(".slideshow__track");
var currentSlideIndex = 0;
var slideWheelState = {
  isHovering: false,
  lastSwitchTime: 0,
  accumulatedDelta: 0
};
var slideTouchState = {
  startX: 0,
  startY: 0,
  endX: 0,
  endY: 0,
  isTracking: false
};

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

  dots.forEach(function (dot, dotIndex) {
    if (!dot) {
      return;
    }

    var isActive = dotIndex === currentSlideIndex;
    dot.classList.toggle("is-active", isActive);
    dot.setAttribute("aria-pressed", isActive ? "true" : "false");
  });
}

if (slides.length) {
  var initiallyActiveIndex = slides.findIndex(function (slide) {
    return slide && slide.classList.contains("is-active");
  });

  currentSlideIndex = initiallyActiveIndex >= 0 ? initiallyActiveIndex : 0;
  updateSlides(currentSlideIndex);

  dots.forEach(function (dot, dotIndex) {
    if (!dot) {
      return;
    }

    dot.addEventListener("click", function () {
      updateSlides(dotIndex);
    });
  });

  if (slideshowTrack) {
    slideshowTrack.addEventListener("mouseenter", function () {
      slideWheelState.isHovering = true;
      slideWheelState.accumulatedDelta = 0;
    });

    slideshowTrack.addEventListener("mouseleave", function () {
      slideWheelState.isHovering = false;
      slideWheelState.accumulatedDelta = 0;
    });

    slideshowTrack.addEventListener(
      "wheel",
      function (event) {
        var delta;
        var now;
        var deltaScale = 1;

        if (!slideWheelState.isHovering) {
          return;
        }

        delta = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
        if (!delta) {
          return;
        }

        if (event.deltaMode === 1) {
          deltaScale = 16;
        } else if (event.deltaMode === 2) {
          deltaScale = 80;
        }

        event.preventDefault();
        slideWheelState.accumulatedDelta += delta * deltaScale;
        now = Date.now();

        if (Math.abs(slideWheelState.accumulatedDelta) < 32) {
          return;
        }

        if (now - slideWheelState.lastSwitchTime < 360) {
          return;
        }

        updateSlides(currentSlideIndex + (slideWheelState.accumulatedDelta > 0 ? 1 : -1));
        slideWheelState.lastSwitchTime = now;
        slideWheelState.accumulatedDelta = 0;
      },
      { passive: false }
    );

    slideshowTrack.addEventListener(
      "touchstart",
      function (event) {
        var touch;

        if (!event.touches || event.touches.length !== 1) {
          slideTouchState.isTracking = false;
          return;
        }

        touch = event.touches[0];
        slideTouchState.startX = touch.clientX;
        slideTouchState.startY = touch.clientY;
        slideTouchState.endX = touch.clientX;
        slideTouchState.endY = touch.clientY;
        slideTouchState.isTracking = true;
      },
      { passive: true }
    );

    slideshowTrack.addEventListener(
      "touchmove",
      function (event) {
        var touch;

        if (!slideTouchState.isTracking || !event.touches || event.touches.length !== 1) {
          return;
        }

        touch = event.touches[0];
        slideTouchState.endX = touch.clientX;
        slideTouchState.endY = touch.clientY;
      },
      { passive: true }
    );

    slideshowTrack.addEventListener(
      "touchend",
      function () {
        var deltaX;
        var deltaY;
        var now;

        if (!slideTouchState.isTracking) {
          return;
        }

        slideTouchState.isTracking = false;
        deltaX = slideTouchState.endX - slideTouchState.startX;
        deltaY = slideTouchState.endY - slideTouchState.startY;
        now = Date.now();

        if (Math.abs(deltaX) < 48 || Math.abs(deltaX) <= Math.abs(deltaY) * 1.15) {
          return;
        }

        if (now - slideWheelState.lastSwitchTime < 320) {
          return;
        }

        updateSlides(currentSlideIndex + (deltaX < 0 ? 1 : -1));
        slideWheelState.lastSwitchTime = now;
      },
      { passive: true }
    );

    slideshowTrack.addEventListener(
      "touchcancel",
      function () {
        slideTouchState.isTracking = false;
      },
      { passive: true }
    );
  }
}

var ruleCards = toArray(safeQueryAll("[data-rule-card]"));

function getRuleCardElements(card) {
  if (!card) {
    return {
      button: null,
      label: null,
      details: null
    };
  }

  return {
    button: safeQuery("[data-rule-toggle]", card),
    label: safeQuery(".rule-card__toggle-label", card),
    details: safeQuery("[data-rule-details]", card)
  };
}

function updateRuleCardToggle(button, label, isExpanded) {
  var labelKey;

  if (!button || !label) {
    return;
  }

  labelKey = isExpanded ? "rules.showLess" : "rules.learnMore";
  button.setAttribute("aria-expanded", isExpanded ? "true" : "false");
  label.setAttribute("data-i18n", labelKey);
  label.textContent = getText(labelKey);
}

function setRuleCardExpanded(card, shouldExpand) {
  var elements = getRuleCardElements(card);

  if (!elements.button || !elements.label || !elements.details) {
    return;
  }

  elements.details.hidden = !shouldExpand;
  card.classList.toggle("is-expanded", !!shouldExpand);
  updateRuleCardToggle(elements.button, elements.label, !!shouldExpand);
}

function collapseRuleCards(exceptCard) {
  ruleCards.forEach(function (card) {
    if (!card || card === exceptCard) {
      return;
    }

    setRuleCardExpanded(card, false);
  });
}

function refreshRuleCardDetails() {
  ruleCards.forEach(function (card) {
    var elements = getRuleCardElements(card);
    var isExpanded;

    if (!elements.button || !elements.label || !elements.details) {
      return;
    }

    isExpanded = elements.button.getAttribute("aria-expanded") === "true" && !elements.details.hidden;
    updateRuleCardToggle(elements.button, elements.label, isExpanded);
  });
}

if (ruleCards.length) {
  ruleCards.forEach(function (card) {
    var elements = getRuleCardElements(card);

    if (!elements.button || !elements.details) {
      return;
    }

    setRuleCardExpanded(card, false);

    elements.button.addEventListener("click", function () {
      var isExpanded = elements.button.getAttribute("aria-expanded") === "true";

      collapseRuleCards(card);
      setRuleCardExpanded(card, !isExpanded);
    });
  });
}

var aiPanel = safeQuery(".ai-panel");
var aiForm = safeQuery(".ai-panel__form") || safeQuery("#ai-form");
var aiInput = safeQuery("#ai-question") || (aiForm ? safeQuery("input, textarea", aiForm) : null);
var aiResponseText = safeQuery(".ai-panel__response-text");
var aiResponseState = {
  key: aiResponseText && aiResponseText.getAttribute("data-i18n") ? aiResponseText.getAttribute("data-i18n") : "ai.responseText",
  type: "info"
};

function ensureAIResponseElement() {
  if (aiResponseText) {
    if (aiResponseText.parentNode) {
      aiResponseText.parentNode.setAttribute("aria-live", "polite");
      aiResponseText.parentNode.setAttribute("aria-atomic", "true");
    }
    return aiResponseText;
  }

  if (!aiForm && !aiPanel) {
    return null;
  }

  var parent = aiPanel || aiForm.parentNode || aiForm;
  var wrapper = ensureMessageElement({
    parent: parent,
    selector: ".ai-panel__response",
    className: "ai-panel__response"
  });

  if (wrapper) {
    wrapper.setAttribute("aria-live", "polite");
    wrapper.setAttribute("aria-atomic", "true");
  }

  aiResponseText = ensureMessageElement({
    parent: wrapper || parent,
    selector: ".ai-panel__response-text",
    className: "ai-panel__response-text",
    role: "status",
    live: "polite",
    atomic: true
  });

  return aiResponseText;
}

function setAIDynamicState(key) {
  var responseElement = ensureAIResponseElement();
  if (!responseElement) {
    return;
  }

  if (key && key !== "ai.responseText") {
    responseElement.setAttribute("data-circlewise-dynamic", "true");
  } else {
    responseElement.removeAttribute("data-circlewise-dynamic");
  }
}

function setAIResponseFromKey(key, type) {
  var responseElement = ensureAIResponseElement();
  if (!responseElement) {
    return;
  }

  aiResponseState.key = key || "ai.responseText";
  aiResponseState.type = type || "info";
  responseElement.textContent = getText(aiResponseState.key);
  responseElement.classList.remove("is-error", "is-success", "is-info");
  responseElement.classList.add(aiResponseState.type === "error" ? "is-error" : "is-info");
  setAIDynamicState(aiResponseState.key);
}

function refreshAIResponse() {
  var responseElement = ensureAIResponseElement();
  if (!responseElement) {
    return;
  }

  setAIResponseFromKey(aiResponseState.key || "ai.responseText", aiResponseState.type || "info");
}

function containsAny(text, keywords) {
  var i;
  for (i = 0; i < keywords.length; i += 1) {
    if (text.indexOf(keywords[i]) !== -1) {
      return true;
    }
  }
  return false;
}

function getAIResponse(userInput) {
  var rawInput = (userInput || "").trim();
  var lowerInput = rawInput.toLowerCase();

  if (!rawInput) {
    return {
      type: "info",
      key: "ai.empty"
    };
  }

  if (containsAny(lowerInput, ["semicircle"]) || containsAny(rawInput, ["半圆"])) {
    return {
      type: "info",
      key: "ai.response.semicircle"
    };
  }

  if (containsAny(lowerInput, ["tangent"]) || containsAny(rawInput, ["切线"])) {
    return {
      type: "info",
      key: "ai.response.tangent"
    };
  }

  if (containsAny(lowerInput, ["same segment"]) || containsAny(rawInput, ["同弧", "同弦", "同弧角"])) {
    return {
      type: "info",
      key: "ai.response.sameSegment"
    };
  }

  if (containsAny(lowerInput, ["centre", "center"]) || containsAny(rawInput, ["圆心", "中心"])) {
    return {
      type: "info",
      key: "ai.response.centre"
    };
  }

  if (containsAny(lowerInput, ["radius"]) || containsAny(rawInput, ["半径"])) {
    return {
      type: "info",
      key: "ai.response.radius"
    };
  }

  if (containsAny(lowerInput, ["diameter"]) || containsAny(rawInput, ["直径"])) {
    return {
      type: "info",
      key: "ai.response.diameter"
    };
  }

  return {
    type: "info",
    key: "ai.response.default"
  };
}

if (aiForm && aiInput) {
  ensureAIResponseElement();

  aiForm.addEventListener("submit", function (event) {
    var result;
    event.preventDefault();
    result = getAIResponse(aiInput.value);
    setAIResponseFromKey(result.key, result.type);
  });

  toArray(safeQueryAll(".ai-panel__example-list li", aiPanel)).forEach(function (item) {
    if (!item) {
      return;
    }

    item.setAttribute("tabindex", "0");
    item.setAttribute("role", "button");

    function useExamplePrompt() {
      if (!aiInput) {
        return;
      }

      aiInput.value = item.textContent.trim();
      setAIResponseFromKey(getAIResponse(aiInput.value).key, "info");
      aiInput.focus();
    }

    item.addEventListener("click", function () {
      useExamplePrompt();
    });

    item.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        useExamplePrompt();
      }
    });
  });
}

var contactForm =
  safeQuery("#contact-form") ||
  safeQuery(".contact__form") ||
  safeQuery(".contact form") ||
  safeQuery("#contact form") ||
  safeQuery("form[data-contact-form]");

function findContactField(form, type) {
  if (!form) {
    return null;
  }

  var selectors = {
    name: [
      "#contact-name",
      "#name",
      'input[name="name"]',
      'input[name="full-name"]',
      'input[name="fullname"]',
      'input[type="text"]'
    ],
    email: [
      "#contact-email",
      "#email",
      'input[name="email"]',
      'input[type="email"]'
    ],
    message: [
      "#contact-message",
      "#message",
      'textarea[name="message"]',
      "textarea",
      'input[name="message"]'
    ]
  };

  var list = selectors[type] || [];
  var i;
  for (i = 0; i < list.length; i += 1) {
    var field = safeQuery(list[i], form);
    if (field) {
      return field;
    }
  }

  return null;
}

var contactNameInput = findContactField(contactForm, "name");
var contactEmailInput = findContactField(contactForm, "email");
var contactMessageInput = findContactField(contactForm, "message");

function ensureFieldFeedback(field) {
  var messageId;
  var feedbackElement;

  if (!field || !field.parentNode) {
    return null;
  }

  if (field._circlewiseFeedbackElement) {
    return field._circlewiseFeedbackElement;
  }

  messageId = field.id ? field.id + "-feedback" : createUniqueId("field-feedback");

  feedbackElement = ensureMessageElement({
    parent: field.parentNode,
    selector: "#" + messageId,
    id: messageId,
    className: "form-feedback form-feedback--field",
    role: "alert",
    live: "polite",
    atomic: true,
    insert: "after",
    reference: field
  });

  clearInlineFeedbackStyles(feedbackElement);
  mergeDescribedBy(field, messageId);

  field._circlewiseFeedbackElement = feedbackElement;
  return feedbackElement;
}

function ensureFormFeedback(form) {
  var feedbackElement;

  if (!form) {
    return null;
  }

  if (form._circlewiseSummaryElement) {
    return form._circlewiseSummaryElement;
  }

  feedbackElement = ensureMessageElement({
    parent: form,
    selector: ".form-feedback--summary",
    className: "form-feedback form-feedback--summary",
    role: "status",
    live: "polite",
    atomic: true,
    insert: "prepend"
  });

  clearInlineFeedbackStyles(feedbackElement);
  form._circlewiseSummaryElement = feedbackElement;
  return feedbackElement;
}

function showFieldError(field, key) {
  var feedbackElement = ensureFieldFeedback(field);
  if (!field || !feedbackElement) {
    return;
  }

  field.setAttribute("aria-invalid", "true");
  field.classList.add("is-invalid");
  field._circlewiseFeedbackKey = key || "";
  feedbackElement.textContent = key ? getText(key) : "";
  applyInlineFeedbackStyles(feedbackElement, "error", false);
}

function clearFieldError(field) {
  var feedbackElement;
  if (!field) {
    return;
  }

  field.setAttribute("aria-invalid", "false");
  field.classList.remove("is-invalid");
  field._circlewiseFeedbackKey = "";

  feedbackElement = ensureFieldFeedback(field);
  if (feedbackElement) {
    feedbackElement.textContent = "";
    clearInlineFeedbackStyles(feedbackElement);
  }
}

function showFormMessage(form, key, type) {
  var summaryElement = ensureFormFeedback(form);
  if (!summaryElement) {
    return;
  }

  form._circlewiseSummaryKey = key || "";
  form._circlewiseSummaryType = type || "info";
  summaryElement.textContent = key ? getText(key) : "";
  summaryElement.setAttribute("role", type === "error" ? "alert" : "status");
  applyInlineFeedbackStyles(summaryElement, type, true);
}

function clearFormMessage(form) {
  var summaryElement = ensureFormFeedback(form);
  if (!summaryElement) {
    return;
  }

  form._circlewiseSummaryKey = "";
  form._circlewiseSummaryType = "";
  summaryElement.textContent = "";
  clearInlineFeedbackStyles(summaryElement);
}

function refreshContactFeedbacks() {
  var fields = [contactNameInput, contactEmailInput, contactMessageInput];

  fields.forEach(function (field) {
    var feedbackElement;
    if (!field) {
      return;
    }

    feedbackElement = ensureFieldFeedback(field);
    if (feedbackElement && field._circlewiseFeedbackKey && feedbackElement.textContent) {
      feedbackElement.textContent = getText(field._circlewiseFeedbackKey);
      applyInlineFeedbackStyles(feedbackElement, "error", false);
    }
  });

  if (contactForm) {
    var summaryElement = ensureFormFeedback(contactForm);
    if (summaryElement && contactForm._circlewiseSummaryKey && summaryElement.textContent) {
      summaryElement.textContent = getText(contactForm._circlewiseSummaryKey);
      summaryElement.setAttribute("role", contactForm._circlewiseSummaryType === "error" ? "alert" : "status");
      applyInlineFeedbackStyles(summaryElement, contactForm._circlewiseSummaryType || "info", true);
    }
  }
}

function refreshDynamicUI() {
  applyStaticSemanticText();
  refreshRuleCardDetails();
  refreshAIResponse();
  refreshContactFeedbacks();
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function validateSingleField(fieldType) {
  var field = null;
  var value = "";

  if (fieldType === "name") {
    field = contactNameInput;
  } else if (fieldType === "email") {
    field = contactEmailInput;
  } else if (fieldType === "message") {
    field = contactMessageInput;
  }

  if (!field) {
    return true;
  }

  value = (field.value || "").trim();

  if (fieldType === "name" && !value) {
    showFieldError(field, "contact.error.nameRequired");
    return false;
  }

  if (fieldType === "email" && !value) {
    showFieldError(field, "contact.error.emailRequired");
    return false;
  }

  if (fieldType === "email" && !isValidEmail(value)) {
    showFieldError(field, "contact.error.emailInvalid");
    return false;
  }

  if (fieldType === "message" && !value) {
    showFieldError(field, "contact.error.messageRequired");
    return false;
  }

  clearFieldError(field);
  return true;
}

function validateContactForm() {
  var isNameValid = validateSingleField("name");
  var isEmailValid = validateSingleField("email");
  var isMessageValid = validateSingleField("message");

  return isNameValid && isEmailValid && isMessageValid;
}

function attachLiveValidation(field, fieldType) {
  if (!field) {
    return;
  }

  ensureFieldFeedback(field);

  field.addEventListener("input", function () {
    var value = (field.value || "").trim();

    if (!value) {
      clearFieldError(field);
      clearFormMessage(contactForm);
      return;
    }

    if (fieldType === "email" && !isValidEmail(value)) {
      showFieldError(field, "contact.error.emailInvalid");
      return;
    }

    clearFieldError(field);
    clearFormMessage(contactForm);
  });

  field.addEventListener("blur", function () {
    validateSingleField(fieldType);
  });
}

if (contactForm && contactNameInput && contactEmailInput && contactMessageInput) {
  ensureFormFeedback(contactForm);
  attachLiveValidation(contactNameInput, "name");
  attachLiveValidation(contactEmailInput, "email");
  attachLiveValidation(contactMessageInput, "message");

  contactForm.addEventListener("submit", function (event) {
    var isFormValid;

    event.preventDefault();
    clearFormMessage(contactForm);
    isFormValid = validateContactForm();

    if (!isFormValid) {
      showFormMessage(contactForm, "contact.error.summary", "error");

      if (contactNameInput && contactNameInput.getAttribute("aria-invalid") === "true") {
        contactNameInput.focus();
      } else if (contactEmailInput && contactEmailInput.getAttribute("aria-invalid") === "true") {
        contactEmailInput.focus();
      } else if (contactMessageInput && contactMessageInput.getAttribute("aria-invalid") === "true") {
        contactMessageInput.focus();
      }

      return;
    }

    clearFieldError(contactNameInput);
    clearFieldError(contactEmailInput);
    clearFieldError(contactMessageInput);
    showFormMessage(contactForm, "contact.success", "success");
  });
}

applyTranslations(currentLanguage);
updateMenuToggleLabel();
updateA11yToggleLabel();
updateSoundButton();
updateThemeButtonLabel();
updateThemeMetaColor();
});
