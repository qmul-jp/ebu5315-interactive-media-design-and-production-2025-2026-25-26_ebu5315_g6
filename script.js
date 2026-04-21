document.addEventListener("DOMContentLoaded", function () {
"use strict";

var storageKeys = {
theme: "circlewise-theme",
fontScale: "circlewise-font-scale",
language: "circlewise-language",
contrast: "circlewise-contrast",
motion: "circlewise-reduce-motion",
dyslexia: "circlewise-dyslexia"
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
element.style.backgroundColor = isSummary
  ? (type === "error" ? "rgba(176, 0, 32, 0.08)" : "rgba(20, 108, 46, 0.08)")
  : "transparent";
element.style.color = type === "error" ? "#b00020" : "#146c2e";
element.style.borderColor = type === "error" ? "rgba(176, 0, 32, 0.25)" : "rgba(20, 108, 46, 0.25)";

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
element.style.backgroundColor = "";
element.style.color = "";
element.style.borderColor = "";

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
"nav.aiHelp": "Try AI Help",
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
"hero.diagramPlaceholder": "Circle diagram placeholder",
"hero.caption": "Simple visuals can help you recognise circle rules faster.",

"media.eyebrow": "Visual Learning",
"media.title": "See Circle Geometry in Action",
"media.description": "Explore key ideas through a short slideshow with simple visuals and quick explanations.",
"media.slide1.placeholder": "Slide 1 Visual",
"media.slide1.title": "Parts of a Circle",
"media.slide1.text": "Start with the centre, radius, diameter, chord, arc, and tangent.",
"media.slide2.placeholder": "Slide 2 Visual",
"media.slide2.title": "Angle Patterns",
"media.slide2.text": "Compare angles at the centre and angles at the circumference.",
"media.slide3.placeholder": "Slide 3 Visual",
"media.slide3.title": "Quick Revision Tip",
"media.slide3.text": "Look for repeated angle relationships before solving the whole question.",

"activity.eyebrow": "Practice Paths",
"activity.title": "Continue with Game or Quiz",
"activity.description": "Move from learning the rules to applying them through interactive practice.",
"activity.gameTitle": "Game",
"activity.gameText": "Use circle rules in a visual challenge.",
"activity.gameButton": "Play Game",
"activity.quizTitle": "Quiz",
"activity.quizText": "Check your understanding with level-based questions.",
"activity.quizButton": "Take Quiz",

"rules.eyebrow": "Core Knowledge",
"rules.title": "Key Circle Rules",
"rules.description": "Start with the most important rules you need to recognise, remember, and apply.",
"rules.diagramPlaceholder": "Rule Diagram",
"rules.learnMore": "Learn More",
"rules.card1.title": "Angle at the Centre",
"rules.card1.text": "The angle at the centre is twice the angle at the circumference on the same arc.",
"rules.card2.title": "Angle in a Semicircle",
"rules.card2.text": "The angle in a semicircle is always 90 degrees.",
"rules.card3.title": "Same Segment Theorem",
"rules.card3.text": "Angles in the same segment are equal.",
"rules.card4.title": "Tangent and Radius",
"rules.card4.text": "A tangent is perpendicular to the radius at the point of contact.",

"usp.eyebrow": "Why This Homepage",
"usp.title": "Why Use This Website?",
"usp.description": "Built to make circle geometry easier to see, understand, and revise.",
"usp.card1.title": "Visual Learning",
"usp.card1.text": "Learn with clear diagrams and short explanations that are easier to follow.",
"usp.card2.title": "GCSE-Friendly",
"usp.card2.text": "Content is designed for secondary school learners who need practical revision support.",
"usp.card3.title": "AI Support",
"usp.card3.text": "Get a simple starting point when you are unsure which circle rule to use.",

"ai.eyebrow": "Guided Help",
"ai.title": "Ask for a Quick Hint",
"ai.description": "Use the AI entry point to begin with a simple question about circle rules.",
"ai.welcome": "Hi! I can help you start with a circle rule or revision question.",
"ai.label": "Ask a question",
"ai.placeholder": "Ask about a circle rule...",
"ai.button": "Ask AI",
"ai.exampleTitle": "Try asking:",
"ai.example1": "What is the angle in a semicircle?",
"ai.example2": "How do I spot the same segment theorem?",
"ai.example3": "Which rule should I check first?",
"ai.responseTitle": "Quick hint",
"ai.responseText": "A good place to begin is the angle in a semicircle rule. If a triangle is drawn inside a semicircle, the angle opposite the diameter is 90 degrees.",
"ai.empty": "Type a circle geometry question to get a quick starting hint.",
"ai.response.semicircle": "A useful rule to remember is that the angle in a semicircle is always 90 degrees.",
"ai.response.tangent": "A tangent touches the circle at one point, and it is perpendicular to the radius at that point.",
"ai.response.sameSegment": "The same segment theorem tells us that angles in the same segment are equal.",
"ai.response.centre": "The angle at the centre is twice the angle at the circumference when they stand on the same arc.",
"ai.response.radius": "A radius goes from the centre of the circle to the edge. It is useful for tangent and diameter questions.",
"ai.response.diameter": "A diameter goes across the circle through the centre. It is twice the length of the radius.",
"ai.response.default": "A useful place to start is checking whether the question involves a semicircle, a tangent, a centre angle, a radius, a diameter, or a same segment relationship.",

"contact.eyebrow": "Support",
"contact.title": "Contact Us",
"contact.description": "Send a message if you need help with the homepage, learning path, or general study support.",
"contact.legend": "Student enquiry form",
"contact.nameLabel": "Name",
"contact.emailLabel": "Email",
"contact.messageLabel": "Message",
"contact.namePlaceholder": "Your name",
"contact.emailPlaceholder": "your@email.com",
"contact.messagePlaceholder": "Write your question here...",
"contact.note": "We only use your message to respond to your enquiry.",
"contact.button": "Send Message",
"contact.supportTitle": "Before you send a message",
"contact.supportText": "You can also try the AI help section above for a quick explanation of a circle rule.",
"contact.supportButton": "Go to AI Help",
"contact.error.nameRequired": "Please enter your name.",
"contact.error.emailRequired": "Please enter your email address.",
"contact.error.emailInvalid": "Please enter a valid email address.",
"contact.error.messageRequired": "Please enter your message.",
"contact.error.summary": "Please fix the highlighted fields before submitting the form.",
"contact.success": "Your message has passed the page checks. In this static version, the form does not send to a live server.",

"sponsored.label": "Sponsored Learning Resource",
"sponsored.title": "Extra Circle Revision Pack",
"sponsored.text": "Explore an extra practice pack with revision questions, quick checks, and printable worksheets.",
"sponsored.button": "View Resource",
"sponsored.placeholder": "Sponsored banner placeholder",

"footer.description": "A simple GCSE circle geometry learning homepage with visual support and guided tools.",
"footer.quickLinks": "Quick Links",
"footer.home": "Home",
"footer.rules": "Circle Rules",
"footer.game": "Game",
"footer.quiz": "Quiz",
"footer.ai": "AI Help",
"footer.contact": "Contact",
"footer.support": "Support",
"footer.languageSupport": "English and Chinese are both available on this homepage.",
"footer.accessibility": "Font size controls and dark mode are included for accessible use.",
"footer.rights": "All rights reserved.",

"theme.dark": "Dark Mode",
"theme.light": "Light Mode"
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
"nav.aiHelp": "试试 AI 帮助",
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
"hero.diagramPlaceholder": "圆形示意图占位",
"hero.caption": "简单的图示可以帮助你更快识别圆几何规则。",

"media.eyebrow": "可视化学习",
"media.title": "直观看懂圆几何",
"media.description": "通过简短幻灯片，用简单图示和快速说明来理解核心概念。",
"media.slide1.placeholder": "第 1 张幻灯片示意图",
"media.slide1.title": "圆的基本部分",
"media.slide1.text": "先认识圆心、半径、直径、弦、弧和切线。",
"media.slide2.placeholder": "第 2 张幻灯片示意图",
"media.slide2.title": "角度规律",
"media.slide2.text": "比较圆心角和圆周角之间的关系。",
"media.slide3.placeholder": "第 3 张幻灯片示意图",
"media.slide3.title": "快速复习提示",
"media.slide3.text": "解题前先观察是否出现重复的角度关系。",

"activity.eyebrow": "练习路径",
"activity.title": "继续进入游戏或测验",
"activity.description": "先学习规则，再通过互动练习进行应用。",
"activity.gameTitle": "游戏",
"activity.gameText": "在视觉挑战中运用圆几何规则。",
"activity.gameButton": "进入游戏",
"activity.quizTitle": "测验",
"activity.quizText": "通过分级题目检查你的理解。",
"activity.quizButton": "开始测验",

"rules.eyebrow": "核心知识",
"rules.title": "关键圆几何规则",
"rules.description": "先掌握最重要的规则，学会识别、记忆并应用它们。",
"rules.diagramPlaceholder": "规则示意图",
"rules.learnMore": "了解更多",
"rules.card1.title": "圆心角定理",
"rules.card1.text": "同弧所对的圆心角，等于圆周角的两倍。",
"rules.card2.title": "半圆中的角",
"rules.card2.text": "半圆所对的圆周角永远是 90 度。",
"rules.card3.title": "同弧角定理",
"rules.card3.text": "同弧所对的圆周角相等。",
"rules.card4.title": "切线与半径",
"rules.card4.text": "切线在切点处与半径互相垂直。",

"usp.eyebrow": "为什么选择这个首页",
"usp.title": "为什么使用这个网站？",
"usp.description": "帮助你更容易看懂、理解并复习圆几何。",
"usp.card1.title": "可视化学习",
"usp.card1.text": "通过清晰图示和简短说明，让知识点更容易理解。",
"usp.card2.title": "适合 GCSE",
"usp.card2.text": "内容面向中学学习者，提供实用的复习支持。",
"usp.card3.title": "AI 帮助",
"usp.card3.text": "当你不确定该用哪条规则时，可以先得到一个简单提示。",

"ai.eyebrow": "引导式帮助",
"ai.title": "获取一个快速提示",
"ai.description": "通过这个 AI 入口，从一个简单的圆几何问题开始。",
"ai.welcome": "你好！我可以帮你从某条圆几何规则或复习问题开始。",
"ai.label": "提出一个问题",
"ai.placeholder": "输入一个关于圆几何规则的问题……",
"ai.button": "询问 AI",
"ai.exampleTitle": "你可以这样问：",
"ai.example1": "半圆中的角是多少？",
"ai.example2": "我怎么识别同弧角定理？",
"ai.example3": "我应该先检查哪条规则？",
"ai.responseTitle": "快速提示",
"ai.responseText": "一个很好的起点是半圆中的角定理。如果一个三角形画在半圆内，那么直径所对的角是 90 度。",
"ai.empty": "请输入一个圆几何问题，我会先给你一个简短提示。",
"ai.response.semicircle": "一个很重要的规则是：半圆所对的圆周角永远是 90 度。",
"ai.response.tangent": "切线只会在一个点接触圆，并且它与该点的半径互相垂直。",
"ai.response.sameSegment": "同弧所对的圆周角相等，这就是常说的同弧角定理。",
"ai.response.centre": "如果圆心角和圆周角对应同一段弧，那么圆心角等于圆周角的两倍。",
"ai.response.radius": "半径是从圆心连接到圆周上一点的线段，在切线和直径题里都很常见。",
"ai.response.diameter": "直径会穿过圆心，并连接圆上的两点。它的长度等于两个半径。",
"ai.response.default": "可以先从这里判断：题目是否涉及半圆、切线、圆心角、半径、直径，或同弧角关系。",

"contact.eyebrow": "支持",
"contact.title": "联系我们",
"contact.description": "如果你在首页使用、学习路径或一般学习支持方面需要帮助，可以发送消息给我们。",
"contact.legend": "学生咨询表单",
"contact.nameLabel": "姓名",
"contact.emailLabel": "邮箱",
"contact.messageLabel": "留言",
"contact.namePlaceholder": "你的姓名",
"contact.emailPlaceholder": "your@email.com",
"contact.messagePlaceholder": "在这里写下你的问题……",
"contact.note": "我们只会使用你的留言来回复你的咨询。",
"contact.button": "发送留言",
"contact.supportTitle": "发送留言之前",
"contact.supportText": "你也可以先试试上方的 AI 帮助区域，快速获取某条圆几何规则的解释。",
"contact.supportButton": "前往 AI 帮助",
"contact.error.nameRequired": "请输入姓名。",
"contact.error.emailRequired": "请输入邮箱地址。",
"contact.error.emailInvalid": "请输入有效的邮箱地址。",
"contact.error.messageRequired": "请输入留言内容。",
"contact.error.summary": "请先修正标出的字段，再提交表单。",
"contact.success": "你的留言已通过页面检查。在当前静态版本中，表单不会发送到实时服务器。",

"sponsored.label": "赞助学习资源",
"sponsored.title": "额外圆几何复习包",
"sponsored.text": "查看额外练习包，其中包含复习题、快速检测和可打印练习单。",
"sponsored.button": "查看资源",
"sponsored.placeholder": "赞助横幅占位图",

"footer.description": "一个简洁的 GCSE 圆几何学习首页，提供图示支持和引导工具。",
"footer.quickLinks": "快速链接",
"footer.home": "首页",
"footer.rules": "圆几何规则",
"footer.game": "游戏",
"footer.quiz": "测验",
"footer.ai": "AI 帮助",
"footer.contact": "联系我们",
"footer.support": "支持",
"footer.languageSupport": "本首页当前已支持英文和中文。",
"footer.accessibility": "已包含字体大小调节和深色模式，提升可访问性体验。",
"footer.rights": "保留所有权利。",

"theme.dark": "深色模式",
"theme.light": "浅色模式"
}
};

var currentLanguage = safeGetUrlParam("lang") || safeGetItem(storageKeys.language) || "en";
if (!translations[currentLanguage]) {
currentLanguage = "en";
}

var languageButtons = toArray(safeQueryAll("[data-language]"));
var dropdownControls = toArray(safeQueryAll(".control-dropdown"));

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

function updateLanguageButtonState(language) {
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

toArray(safeQueryAll("[data-i18n]")).forEach(function (element) {
  if (!element || element.getAttribute("data-circlewise-dynamic") === "true") {
    return;
  }

  var key = element.getAttribute("data-i18n");
  if (key && Object.prototype.hasOwnProperty.call(textMap, key)) {
    element.textContent = textMap[key];
  }
});

toArray(safeQueryAll("[data-i18n-placeholder]")).forEach(function (element) {
  if (!element) {
    return;
  }

  var placeholderKey = element.getAttribute("data-i18n-placeholder");
  if (placeholderKey && Object.prototype.hasOwnProperty.call(textMap, placeholderKey)) {
    element.setAttribute("placeholder", textMap[placeholderKey]);
  }
});

document.documentElement.lang = selectedLanguage === "zh" ? "zh" : "en";

currentLanguage = selectedLanguage;
updateLanguageButtonState(selectedLanguage);
safeSetItem(storageKeys.language, selectedLanguage);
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

var menuToggle = safeQuery(".menu-toggle");
var mobileMenu = safeQuery("#mobile-menu");
var mobileMenuLinks = toArray(safeQueryAll("#mobile-menu a"));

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
  if (window.innerWidth > 760) {
    closeMobileMenu();
  }
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeMobileMenu();
  }
});

}

var a11yToggle = safeQuery("#a11y-toggle");
var a11yPanel = safeQuery("#a11y-panel");

function closeA11yPanel() {
if (!a11yToggle || !a11yPanel) {
return;
}
a11yPanel.classList.remove("active");
a11yToggle.setAttribute("aria-expanded", "false");
}

function toggleA11yPanel() {
if (!a11yToggle || !a11yPanel) {
return;
}
var isOpen = !a11yPanel.classList.contains("active");
a11yPanel.classList.toggle("active", isOpen);
a11yToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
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

var soundToggle = safeQuery("#sound-toggle");
var soundMuted = safeGetItem("circlewise-sound-muted") === "true";

function updateSoundButton() {
if (!soundToggle) {
return;
}

soundToggle.innerHTML = soundMuted ? navIconMarkup.soundOff : navIconMarkup.soundOn;
soundToggle.setAttribute("aria-pressed", soundMuted ? "true" : "false");
soundToggle.setAttribute("aria-label", soundMuted ? "Unmute sounds" : "Mute sounds");
soundToggle.setAttribute("title", soundMuted ? "Unmute sounds" : "Mute sounds");
}

if (soundToggle) {
updateSoundButton();
soundToggle.addEventListener("click", function () {
soundMuted = !soundMuted;
safeSetItem("circlewise-sound-muted", soundMuted ? "true" : "false");
updateSoundButton();
});
}

var themeToggle = safeQuery("#theme-toggle");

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

if (menuToggle) {
  menuToggle.setAttribute("aria-label", getText("nav.menu"));
}

}

function applyTheme(theme) {
var isDarkMode = theme === "dark";
document.body.classList.toggle("dark-mode", isDarkMode);
safeSetItem(storageKeys.theme, isDarkMode ? "dark" : "light");
updateThemeButtonLabel();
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

var fontDecreaseButton = safeQuery("#font-decrease");
var fontResetButton = safeQuery("#font-reset");
var fontIncreaseButton = safeQuery("#font-increase");
var rootElement = document.documentElement;
var contrastToggle = safeQuery("#contrast-toggle");
var motionToggle = safeQuery("#motion-toggle");
var dyslexiaToggle = safeQuery("#dyslexia-toggle");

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
  currentUrl.searchParams.set("motion", rootElement.getAttribute("data-reduce-motion") === "true" ? "true" : "false");
  currentUrl.searchParams.set("dyslexia", rootElement.getAttribute("data-dyslexia") === "true" ? "true" : "false");
  window.history.replaceState(window.history.state, "", currentUrl.href);
} catch (error) {
}

toArray(safeQueryAll("a[href]")).forEach(function (link) {
  var originalHref = link.getAttribute("href");
  if (!originalHref || originalHref.charAt(0) === "#" || /^(https?:|mailto:|tel:|javascript:)/i.test(originalHref)) {
    return;
  }

  try {
    var url = new URL(originalHref, window.location.href);
    var pathname = url.pathname.toLowerCase();
    if (pathname.indexOf(".html") === -1 && pathname.charAt(pathname.length - 1) !== "/") {
      return;
    }

    url.searchParams.set("theme", theme);
    url.searchParams.set("font", String(Number(font.toFixed(2))));
    url.searchParams.set("lang", currentLanguage);
    url.searchParams.set("contrast", rootElement.getAttribute("data-contrast") === "high" ? "true" : "false");
    url.searchParams.set("motion", rootElement.getAttribute("data-reduce-motion") === "true" ? "true" : "false");
    url.searchParams.set("dyslexia", rootElement.getAttribute("data-dyslexia") === "true" ? "true" : "false");
    link.href = url.href;
  } catch (error) {
  }
});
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
}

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
    type: "error",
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
    'textarea',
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
    return;
  }

  if (fieldType === "email" && !isValidEmail(value)) {
    showFieldError(field, "contact.error.emailInvalid");
    return;
  }

  clearFieldError(field);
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
});
