document.addEventListener("DOMContentLoaded", function () {
"use strict";

var storageKeys = {
theme: "circlewise-theme",
fontScale: "circlewise-font-scale",
language: "circlewise-language"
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
"contact.messagePlaceholder": "Write your question here...",
"theme.dark": "Dark Mode",
"theme.light": "Light Mode",
"ai.empty": "Please type a question first. You could ask about a semicircle, tangent, same segment, or centre angle.",
"ai.response.semicircle": "A useful rule to remember is that the angle in a semicircle is always 90 degrees.",
"ai.response.tangent": "A tangent touches the circle at one point, and it is perpendicular to the radius at that point.",
"ai.response.sameSegment": "The same segment theorem tells us that angles in the same segment are equal.",
"ai.response.centre": "The angle at the centre is twice the angle at the circumference when they stand on the same arc.",
"ai.response.radius": "A radius goes from the centre of the circle to the edge. It is useful for tangent and diameter questions.",
"ai.response.diameter": "A diameter goes across the circle through the centre. It is twice the length of the radius.",
"ai.response.default": "This is a simple demo response, not a real AI service. Try identifying whether the question uses a semicircle, tangent, centre angle, radius, or same segment rule.",
"contact.error.nameRequired": "Please enter your name.",
"contact.error.emailRequired": "Please enter your email address.",
"contact.error.emailInvalid": "Please enter a valid email address.",
"contact.error.messageRequired": "Please enter your message.",
"contact.error.summary": "Please fix the highlighted fields before submitting the form.",
"contact.success": "Your form has passed the basic front-end checks. In this demo version, it is not sent to a real server."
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
"contact.messagePlaceholder": "在这里写下你的问题……",
"theme.dark": "深色模式",
"theme.light": "浅色模式",
"ai.empty": "请先输入一个问题。你可以试试询问半圆、切线、同弧角、圆心角、半径或直径。",
"ai.response.semicircle": "一个很重要的规则是：半圆所对的圆周角永远是 90 度。",
"ai.response.tangent": "切线只会在一个点接触圆，并且它与该点的半径互相垂直。",
"ai.response.sameSegment": "同弧所对的圆周角相等，这就是常说的同弧角定理。",
"ai.response.centre": "如果圆心角和圆周角对应同一段弧，那么圆心角等于圆周角的两倍。",
"ai.response.radius": "半径是从圆心连接到圆周上一点的线段，在切线和直径题里都很常见。",
"ai.response.diameter": "直径会穿过圆心，并连接圆上的两点。它的长度等于两个半径。",
"ai.response.default": "这只是一个简单的演示回复，不是真正接入后台的 AI。你可以先判断题目涉及半圆、切线、圆心角、半径、直径还是同弧角。",
"contact.error.nameRequired": "请输入姓名。",
"contact.error.emailRequired": "请输入邮箱地址。",
"contact.error.emailInvalid": "请输入有效的邮箱地址。",
"contact.error.messageRequired": "请输入留言内容。",
"contact.error.summary": "请先修正标出的字段，再提交表单。",
"contact.success": "表单已通过基础前端验证。在这个演示版本中，它不会真的发送到服务器。"
}
};

var currentLanguage = safeGetItem(storageKeys.language) || "en";
if (!translations[currentLanguage]) {
currentLanguage = "en";
}

var languageButtons = toArray(safeQueryAll("[data-language]"));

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
  if (!element) {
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

currentLanguage = selectedLanguage;
updateLanguageButtonState(selectedLanguage);
safeSetItem(storageKeys.language, selectedLanguage);
updateThemeButtonLabel();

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

var themeToggle = safeQuery("#theme-toggle");

function getThemeButtonText(isDarkMode) {
return isDarkMode ? getText("theme.light") : getText("theme.dark");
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
safeSetItem(storageKeys.theme, isDarkMode ? "dark" : "light");
updateThemeButtonLabel();
}

var savedTheme = safeGetItem(storageKeys.theme);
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

}

function getStoredFontScale() {
var value = parseFloat(safeGetItem(storageKeys.fontScale));
if (isNaN(value)) {
return fontScaleConfig.default;
}
return value;
}

applyFontScale(getStoredFontScale());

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

var slides = toArray(safeQueryAll(".slide"));
var dots = toArray(safeQueryAll(".slideshow__dot"));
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

dots.forEach(function (dot, dotIndex) {
  if (!dot) {
    return;
  }

  dot.addEventListener("click", function () {
    updateSlides(dotIndex);
  });
});

}

var aiPanel = safeQuery(".ai-panel");
var aiForm = safeQuery(".ai-panel__form") || safeQuery("#ai-form");
var aiInput = safeQuery("#ai-question") || (aiForm ? safeQuery("input, textarea", aiForm) : null);
var aiResponseText = safeQuery(".ai-panel__response-text");

function ensureAIResponseElement() {
if (aiResponseText) {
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

function setAIResponse(message, type) {
var responseElement = ensureAIResponseElement();
if (!responseElement) {
return;
}

responseElement.textContent = message || "";
responseElement.classList.remove("is-error", "is-success", "is-info");
responseElement.classList.add(type === "error" ? "is-error" : "is-info");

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
    message: getText("ai.empty")
  };
}

if (containsAny(lowerInput, ["semicircle"]) || containsAny(rawInput, ["半圆"])) {
  return {
    type: "info",
    message: getText("ai.response.semicircle")
  };
}

if (containsAny(lowerInput, ["tangent"]) || containsAny(rawInput, ["切线"])) {
  return {
    type: "info",
    message: getText("ai.response.tangent")
  };
}

if (containsAny(lowerInput, ["same segment"]) || containsAny(rawInput, ["同弧", "同弦", "同弧角"])) {
  return {
    type: "info",
    message: getText("ai.response.sameSegment")
  };
}

if (containsAny(lowerInput, ["centre", "center"]) || containsAny(rawInput, ["圆心", "中心"])) {
  return {
    type: "info",
    message: getText("ai.response.centre")
  };
}

if (containsAny(lowerInput, ["radius"]) || containsAny(rawInput, ["半径"])) {
  return {
    type: "info",
    message: getText("ai.response.radius")
  };
}

if (containsAny(lowerInput, ["diameter"]) || containsAny(rawInput, ["直径"])) {
  return {
    type: "info",
    message: getText("ai.response.diameter")
  };
}

return {
  type: "info",
  message: getText("ai.response.default")
};

}

if (aiForm && aiInput) {
ensureAIResponseElement();

aiForm.addEventListener("submit", function (event) {
  var result;
  event.preventDefault();
  result = getAIResponse(aiInput.value);
  setAIResponse(result.message, result.type);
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

function showFieldError(field, message) {
var feedbackElement = ensureFieldFeedback(field);
if (!field || !feedbackElement) {
return;
}

field.setAttribute("aria-invalid", "true");
field.classList.add("is-invalid");
feedbackElement.textContent = message;
applyInlineFeedbackStyles(feedbackElement, "error", false);

}

function clearFieldError(field) {
var feedbackElement;
if (!field) {
return;
}

field.setAttribute("aria-invalid", "false");
field.classList.remove("is-invalid");

feedbackElement = ensureFieldFeedback(field);
if (feedbackElement) {
  feedbackElement.textContent = "";
  clearInlineFeedbackStyles(feedbackElement);
}

}

function showFormMessage(form, message, type) {
var summaryElement = ensureFormFeedback(form);
if (!summaryElement) {
return;
}

summaryElement.textContent = message;
summaryElement.setAttribute("role", type === "error" ? "alert" : "status");
applyInlineFeedbackStyles(summaryElement, type, true);

}

function clearFormMessage(form) {
var summaryElement = ensureFormFeedback(form);
if (!summaryElement) {
return;
}

summaryElement.textContent = "";
clearInlineFeedbackStyles(summaryElement);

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
  showFieldError(field, getText("contact.error.nameRequired"));
  return false;
}

if (fieldType === "email" && !value) {
  showFieldError(field, getText("contact.error.emailRequired"));
  return false;
}

if (fieldType === "email" && !isValidEmail(value)) {
  showFieldError(field, getText("contact.error.emailInvalid"));
  return false;
}

if (fieldType === "message" && !value) {
  showFieldError(field, getText("contact.error.messageRequired"));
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
    showFieldError(field, getText("contact.error.emailInvalid"));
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
    showFormMessage(contactForm, getText("contact.error.summary"), "error");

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
  showFormMessage(contactForm, getText("contact.success"), "success");
});

}

applyTranslations(currentLanguage);
});