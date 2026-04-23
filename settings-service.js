(function () {
  "use strict";

  var config = window.CircleWiseSettingsConfig;
  if (!config) {
    return;
  }

  var storageKey = config.storageKey;
  var defaults = config.defaults;
  var pageConfigs = config.pageConfigs;
  var navItems = config.navItems;
  var legacyKeys = config.legacyKeys;
  var managedStorageKeys = config.managedStorageKeys;
  var hasInitialized = false;
  var memorySettings = null;

  function isPlainObject(value) {
    return Object.prototype.toString.call(value) === "[object Object]";
  }

  function safeGetLocalStorage(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  }

  function safeSetLocalStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
      return true;
    } catch (error) {
      return false;
    }
  }

  function parseStoredObject(value) {
    if (!value) {
      return null;
    }

    try {
      var parsed = JSON.parse(value);
      return isPlainObject(parsed) ? parsed : null;
    } catch (error) {
      return null;
    }
  }

  function normalizeTheme(value) {
    return value === "dark" ? "dark" : "light";
  }

  function normalizeLanguage(value) {
    return String(value || "").toLowerCase().indexOf("zh") === 0 ? "zh" : "en";
  }

  function normalizeScale(value) {
    var numeric = parseFloat(value);
    if (isNaN(numeric)) {
      return defaults.fontScale;
    }
    return Math.min(Math.max(Number(numeric.toFixed(2)), 0.9), 1.15);
  }

  function normalizeVolume(value) {
    var numeric = parseFloat(value);
    if (isNaN(numeric)) {
      return defaults.soundVolume;
    }
    return Math.min(Math.max(Number(numeric.toFixed(2)), 0), 1);
  }

  function normalizeBoolean(value) {
    if (value === true || value === "true" || value === 1 || value === "1" || value === "high") {
      return true;
    }
    if (value === false || value === "false" || value === 0 || value === "0" || value === "normal") {
      return false;
    }
    return false;
  }

  function normalizeSettings(input) {
    var source = isPlainObject(input) ? input : {};
    return {
      theme: normalizeTheme(source.theme),
      language: normalizeLanguage(source.language),
      fontScale: normalizeScale(source.fontScale),
      contrast: normalizeBoolean(source.contrast),
      motion: normalizeBoolean(source.motion),
      dyslexia: normalizeBoolean(source.dyslexia),
      eyeCare: normalizeBoolean(source.eyeCare),
      soundMuted: normalizeBoolean(source.soundMuted),
      soundVolume: normalizeVolume(source.soundVolume),
      colorBlind: normalizeBoolean(source.colorBlind),
      audioAssist: normalizeBoolean(source.audioAssist)
    };
  }

  function readStoredSettingsObject() {
    var stored = parseStoredObject(safeGetLocalStorage(storageKey));
    if (stored) {
      return normalizeSettings(stored);
    }
    if (memorySettings) {
      return normalizeSettings(memorySettings);
    }
    return normalizeSettings(defaults);
  }

  function settingFromLegacyValue(settingKey, rawValue) {
    if (rawValue === null || typeof rawValue === "undefined") {
      return undefined;
    }

    if (settingKey === "theme") {
      return normalizeTheme(rawValue);
    }
    if (settingKey === "language") {
      return normalizeLanguage(rawValue);
    }
    if (settingKey === "fontScale") {
      return normalizeScale(rawValue);
    }
    if (settingKey === "soundVolume") {
      return normalizeVolume(rawValue);
    }
    return normalizeBoolean(rawValue);
  }

  function settingToLegacyValue(settingKey, settings, legacyKey) {
    if (settingKey === "theme") {
      return settings.theme;
    }
    if (settingKey === "language") {
      return settings.language;
    }
    if (settingKey === "fontScale") {
      return String(settings.fontScale);
    }
    if (settingKey === "soundVolume") {
      return String(settings.soundVolume);
    }
    if (settingKey === "contrast" && legacyKey === "ch_contrast") {
      return settings.contrast ? "high" : "normal";
    }
    return settings[settingKey] ? "true" : "false";
  }

  function collectLegacySettings() {
    var collected = {};

    Object.keys(legacyKeys).forEach(function (settingKey) {
      legacyKeys[settingKey].some(function (legacyKey) {
        var value = safeGetLocalStorage(legacyKey);
        if (value === null || typeof value === "undefined") {
          return false;
        }

        collected[settingKey] = settingFromLegacyValue(settingKey, value);
        return true;
      });
    });

    return collected;
  }

  function collectUrlCompatibilitySettings() {
    try {
      var params = new URLSearchParams(window.location.search);
      var collected = {};
      if (params.has("theme")) collected.theme = params.get("theme");
      if (params.has("lang")) collected.language = params.get("lang");
      if (params.has("font")) collected.fontScale = params.get("font");
      if (params.has("contrast")) collected.contrast = params.get("contrast");
      if (params.has("motion")) collected.motion = params.get("motion");
      if (params.has("dyslexia")) collected.dyslexia = params.get("dyslexia");
      if (params.has("eyecare")) collected.eyeCare = params.get("eyecare");
      if (params.has("colorblind")) collected.colorBlind = params.get("colorblind");
      return collected;
    } catch (error) {
      return {};
    }
  }

  function persistSettings(settings) {
    var normalized = normalizeSettings(settings);
    var serialized = JSON.stringify(normalized);
    memorySettings = normalized;
    safeSetLocalStorage(storageKey, serialized);
    syncLegacyKeys(normalized);
    return normalized;
  }

  function migrateLegacySettings() {
    var stored = parseStoredObject(safeGetLocalStorage(storageKey));
    var merged = normalizeSettings(Object.assign({}, defaults, stored || {}, collectLegacySettings(), collectUrlCompatibilitySettings()));
    return persistSettings(merged);
  }

  function ensureInitialized() {
    if (hasInitialized) {
      return;
    }
    hasInitialized = true;
    migrateLegacySettings();
  }

  function loadSettings() {
    ensureInitialized();
    return readStoredSettingsObject();
  }

  function saveSettings(partial) {
    ensureInitialized();
    var current = readStoredSettingsObject();
    return persistSettings(Object.assign({}, current, partial || {}));
  }

  function getSetting(key) {
    return loadSettings()[key];
  }

  function getAllSettings() {
    return loadSettings();
  }

  function syncLegacyKeys(settings) {
    Object.keys(legacyKeys).forEach(function (settingKey) {
      legacyKeys[settingKey].forEach(function (legacyKey) {
        safeSetLocalStorage(legacyKey, settingToLegacyValue(settingKey, settings, legacyKey));
      });
    });
  }

  function isManagedStorageKey(key) {
    return Object.prototype.hasOwnProperty.call(managedStorageKeys, key);
  }

  function readStorageValue(key) {
    ensureInitialized();

    if (key === storageKey) {
      return JSON.stringify(loadSettings());
    }

    if (isManagedStorageKey(key)) {
      var settingKey = managedStorageKeys[key];
      return settingToLegacyValue(settingKey, loadSettings(), key);
    }

    return safeGetLocalStorage(key);
  }

  function writeStorageValue(key, value) {
    ensureInitialized();

    if (key === storageKey) {
      var parsed = parseStoredObject(String(value || ""));
      if (parsed) {
        return persistSettings(parsed);
      }
      return loadSettings();
    }

    if (isManagedStorageKey(key)) {
      var partial = {};
      partial[managedStorageKeys[key]] = settingFromLegacyValue(managedStorageKeys[key], value);
      return saveSettings(partial);
    }

    safeSetLocalStorage(key, value);
    return loadSettings();
  }

  function getPageConfig(pageId) {
    return pageConfigs[pageId] || pageConfigs.home;
  }

  function buildUrl(target) {
    if (!target) {
      return "";
    }

    try {
      return new URL(target, window.location.href).href;
    } catch (error) {
      return target;
    }
  }

  function buildMainNav(pageId) {
    var pageConfig = getPageConfig(pageId);
    var prefix = pageConfig.rootPrefix || "";
    var activeKey = pageConfig.activeNavKey;

    return navItems.map(function (item) {
      return {
        key: item.key,
        i18nKey: item.i18nKey,
        href: prefix + item.target,
        isCurrent: item.key === activeKey
      };
    });
  }

  function applyLinkState(link, item) {
    if (!link) {
      return;
    }

    link.setAttribute("href", item.href);

    if (item.isCurrent) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }

    if (link.classList.contains("site-nav__link")) {
      link.classList.toggle("is-current", item.isCurrent);
    }
    if (link.classList.contains("nav__link")) {
      link.classList.toggle("nav__link--active", item.isCurrent);
    }
  }

  function applyMainNavigation(pageId) {
    var navMap = {};
    buildMainNav(pageId).forEach(function (item) {
      navMap[item.key] = item;
    });

    Array.prototype.forEach.call(document.querySelectorAll("[data-nav-key]"), function (link) {
      var item = navMap[link.getAttribute("data-nav-key")];
      if (item) {
        applyLinkState(link, item);
      }
    });
  }

  function applyBooleanAttribute(root, attribute, enabled, truthyValue) {
    if (enabled) {
      root.setAttribute(attribute, truthyValue || "true");
    } else {
      root.removeAttribute(attribute);
    }
  }

  function applySettingsToPage(pageId) {
    var settings = loadSettings();
    var root = document.documentElement;
    var body = document.body;
    var metaTheme = document.querySelector('meta[name="theme-color"]');
    var resolvedPageId = pageId || root.getAttribute("data-page-id") || "home";

    root.lang = settings.language === "zh" ? "zh" : "en";
    root.setAttribute("data-theme", settings.theme);
    applyBooleanAttribute(root, "data-contrast", settings.contrast, "high");
    applyBooleanAttribute(root, "data-reduce-motion", settings.motion, "true");
    applyBooleanAttribute(root, "data-dyslexia", settings.dyslexia, "true");
    applyBooleanAttribute(root, "data-eye-care", settings.eyeCare, "true");
    applyBooleanAttribute(root, "data-colorblind", settings.colorBlind, "true");

    if (resolvedPageId === "home") {
      root.style.fontSize = (16 * settings.fontScale) + "px";
      if (body) {
        body.classList.toggle("dark-mode", settings.theme === "dark");
      }
      if (metaTheme) {
        metaTheme.setAttribute("content", settings.theme === "dark" ? "#11171f" : "#ffffff");
      }
    } else if (resolvedPageId === "game") {
      root.style.fontSize = (16 * settings.fontScale) + "px";
    } else if (resolvedPageId === "quiz" || resolvedPageId === "quiz-play") {
      root.setAttribute("data-quiz-theme", settings.theme);
      root.style.setProperty("--quiz-font-scale", String(settings.fontScale));
    } else if (resolvedPageId === "explorer" || resolvedPageId === "cyber-vault" || resolvedPageId === "angle-lab") {
      // Child games still own their layout-specific sizing classes, but they also share the base font scale.
      root.lang = settings.language === "zh" ? "zh-CN" : "en";
      root.setAttribute("data-theme", settings.theme);
      root.style.fontSize = (16 * settings.fontScale) + "px";
    }

    return settings;
  }

  function handleStorage(event) {
    if (!event || !event.key) {
      return;
    }

    if (event.key !== storageKey && !isManagedStorageKey(event.key)) {
      return;
    }

    var pageId = document.documentElement.getAttribute("data-page-id") || "home";
    migrateLegacySettings();
    applySettingsToPage(pageId);
    applyMainNavigation(pageId);
  }

  var api = {
    loadSettings: loadSettings,
    saveSettings: saveSettings,
    getSetting: getSetting,
    getAllSettings: getAllSettings,
    applySettingsToPage: applySettingsToPage,
    syncLegacyKeys: syncLegacyKeys,
    migrateLegacySettings: migrateLegacySettings,
    buildMainNav: buildMainNav,
    applyMainNavigation: applyMainNavigation,
    buildUrl: buildUrl,
    isManagedStorageKey: isManagedStorageKey,
    readStorageValue: readStorageValue,
    writeStorageValue: writeStorageValue
  };

  window.CircleWiseSettings = api;

  ensureInitialized();

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      var pageId = document.documentElement.getAttribute("data-page-id") || "home";
      applySettingsToPage(pageId);
      applyMainNavigation(pageId);
    });
  } else {
    var pageId = document.documentElement.getAttribute("data-page-id") || "home";
    applySettingsToPage(pageId);
    applyMainNavigation(pageId);
  }

  window.addEventListener("storage", handleStorage);
}());
