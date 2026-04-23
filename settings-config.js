(function () {
  "use strict";

  var defaults = Object.freeze({
    theme: "light",
    language: "en",
    fontScale: 1,
    contrast: false,
    motion: false,
    dyslexia: false,
    eyeCare: false,
    soundMuted: false,
    soundVolume: 0.3,
    colorBlind: false,
    audioAssist: false
  });

  var navItems = Object.freeze([
    { key: "home", i18nKey: "nav.home", target: "index.html" },
    { key: "learn", i18nKey: "nav.learn", target: "index.html#rules" },
    { key: "game", i18nKey: "nav.game", target: "homepage_game/game.html" },
    { key: "quiz", i18nKey: "nav.quiz", target: "quiz.html" },
    { key: "contact", i18nKey: "nav.contact", target: "index.html#contact" }
  ]);

  var pageConfigs = Object.freeze({
    home: Object.freeze({
      rootPrefix: "",
      activeNavKey: "home",
      supports: Object.freeze(["theme", "language", "fontScale", "contrast", "motion", "dyslexia", "eyeCare", "soundMuted", "soundVolume", "audioAssist", "colorBlind"])
    }),
    game: Object.freeze({
      rootPrefix: "../",
      activeNavKey: "game",
      supports: Object.freeze(["theme", "language", "fontScale", "contrast", "motion", "dyslexia", "eyeCare", "soundMuted", "soundVolume", "colorBlind"])
    }),
    quiz: Object.freeze({
      rootPrefix: "",
      activeNavKey: "quiz",
      supports: Object.freeze(["theme", "language", "fontScale", "contrast", "motion", "dyslexia", "eyeCare", "soundMuted", "soundVolume", "colorBlind"])
    }),
    "quiz-play": Object.freeze({
      rootPrefix: "",
      activeNavKey: "quiz",
      supports: Object.freeze(["theme", "language", "fontScale", "contrast", "motion", "dyslexia", "eyeCare", "soundMuted", "soundVolume", "colorBlind"])
    }),
    explorer: Object.freeze({
      rootPrefix: "../",
      activeNavKey: "game",
      supports: Object.freeze(["theme", "language", "fontScale", "contrast", "motion", "dyslexia", "eyeCare", "colorBlind"])
    }),
    "cyber-vault": Object.freeze({
      rootPrefix: "../",
      activeNavKey: "game",
      supports: Object.freeze(["theme", "language", "fontScale", "contrast", "motion", "dyslexia", "eyeCare", "soundMuted", "soundVolume", "colorBlind"])
    }),
    "angle-lab": Object.freeze({
      rootPrefix: "../",
      activeNavKey: "game",
      supports: Object.freeze(["theme", "language", "fontScale", "contrast", "motion", "dyslexia", "eyeCare", "soundMuted", "soundVolume", "colorBlind"])
    })
  });

  var legacyKeys = Object.freeze({
    theme: Object.freeze(["circlewise-theme", "circlewise-quiz-theme", "ch_theme"]),
    language: Object.freeze(["circlewise-language"]),
    fontScale: Object.freeze(["circlewise-font-scale", "circlewise-quiz-font-scale"]),
    contrast: Object.freeze(["circlewise-contrast", "ch_contrast"]),
    motion: Object.freeze(["circlewise-reduce-motion", "ch_reduce_motion"]),
    dyslexia: Object.freeze(["circlewise-dyslexia", "ch_dyslexia"]),
    eyeCare: Object.freeze(["circlewise-eye-care", "circlewise-eyecare"]),
    soundMuted: Object.freeze(["circlewise-sound-muted", "ch_sound_muted"]),
    soundVolume: Object.freeze(["circlewise-sound-volume", "ch_sound_volume"]),
    colorBlind: Object.freeze(["circlewise-color-blind", "circlewise-colorblind"]),
    audioAssist: Object.freeze(["circlewise-audio-assist"])
  });

  var managedStorageKeys = {};
  Object.keys(legacyKeys).forEach(function (settingKey) {
    legacyKeys[settingKey].forEach(function (legacyKey) {
      managedStorageKeys[legacyKey] = settingKey;
    });
  });

  window.CircleWiseSettingsConfig = Object.freeze({
    storageKey: "circlewise-settings",
    defaults: defaults,
    navItems: navItems,
    pageConfigs: pageConfigs,
    legacyKeys: legacyKeys,
    managedStorageKeys: Object.freeze(managedStorageKeys)
  });
}());
