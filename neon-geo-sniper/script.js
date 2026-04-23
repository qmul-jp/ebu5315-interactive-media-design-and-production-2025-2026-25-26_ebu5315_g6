document.addEventListener("DOMContentLoaded", () => {
    const i18n = {
        en: {
            "crumb-home": "Home",
            "crumb-game": "Game",
            "topbar-back": "Main Menu",
            "hero-eyebrow": "CircleWise Visual Challenge",
            "hero-title": "Angle Lab",
            "hero-subtitle": "Read the central angle on the diagram, then set the matching inscribed angle before time runs out.",
            "brief-title": "CHALLENGE GUIDE",
            "brief-p1": "Each round shows a central angle that intercepts an arc on the circle.",
            "brief-p2": "Use the slider to set the inscribed angle that meets the same arc.",
            "brief-p3": "Remember: an inscribed angle is half of the central angle over the same arc.",
            "btn-start": "START CHALLENGE",
            "btn-options": "SETTINGS",
            "btn-leaderboard": "BEST SCORES",
            "options-eyebrow": "Accessibility and Preferences",
            "opt-title": "SETTINGS",
            "opt-lang": "Language / Chinese",
            "lang-en": "English",
            "lang-zh": "Simplified Chinese",
            "opt-theme": "Theme",
            "theme-dark": "Dark",
            "theme-light": "Light",
            "opt-size": "Text Size",
            "opt-size-sm": "Small",
            "opt-size-md": "Normal",
            "opt-size-lg": "Large",
            "opt-sound": "Sound",
            "sound-on": "On",
            "sound-off": "Off",
            "opt-eye-care": "Eye Care Mode",
            "opt-colorblind": "Colour-blind Mode",
            "toggle-on": "On",
            "toggle-off": "Off",
            "btn-return": "BACK TO MENU",
            "leaderboard-eyebrow": "Progress Tracker",
            "lb-title": "TOP SCORES",
            "hud-score": "SCORE",
            "hud-time": "TIME",
            "hud-sec": "s",
            "hud-target": "CENTRAL ANGLE",
            "btn-menu-short": "Menu",
            "btn-settings-short": "Settings",
            "visual-eyebrow": "Inscribed Angle Trainer",
            "visual-title": "Match the Same Arc",
            "visual-note": "Use the central angle shown on the circle to estimate the matching inscribed angle.",
            "control-label": "Inscribed Angle",
            "control-copy": "Move the slider until the blue angle matches the same intercepted arc.",
            "btn-fire": "CHECK ANGLE",
            "summary-eyebrow": "Round Complete",
            "game-over-title": "TIME UP",
            "res-final": "FINAL SCORE",
            "res-high": "BEST SCORE",
            "retry-mission": "PLAY AGAIN",
            "no-records": "NO SCORES YET. TRY A ROUND!",
            "btn-clear": "CLEAR LOCAL RECORDS",
            "modal-warn": "Clear Local Records?",
            "modal-desc": "This will remove saved scores and preferences on this device.",
            "btn-cancel": "Cancel",
            "btn-confirm": "Confirm"
        },
        zh: {
            "crumb-home": "首页",
            "crumb-game": "游戏",
            "topbar-back": "返回主菜单",
            "hero-eyebrow": "CircleWise 视觉挑战",
            "hero-title": "角度实验室",
            "hero-subtitle": "读取图中的圆心角，然后在倒计时结束前调出对应的圆周角。",
            "brief-title": "挑战说明",
            "brief-p1": "每一轮都会显示一个截取同一段弧的圆心角。",
            "brief-p2": "使用滑杆设置与这段弧对应的圆周角。",
            "brief-p3": "记住：同弧所对的圆周角等于圆心角的一半。",
            "btn-start": "开始挑战",
            "btn-options": "设置",
            "btn-leaderboard": "最佳成绩",
            "options-eyebrow": "无障碍与偏好设置",
            "opt-title": "设置",
            "opt-lang": "语言 / English",
            "lang-en": "English",
            "lang-zh": "简体中文",
            "opt-theme": "主题",
            "theme-dark": "深色",
            "theme-light": "浅色",
            "opt-size": "文字大小",
            "opt-size-sm": "小",
            "opt-size-md": "正常",
            "opt-size-lg": "大",
            "opt-sound": "音效",
            "sound-on": "开启",
            "sound-off": "关闭",
            "btn-return": "返回菜单",
            "leaderboard-eyebrow": "成绩记录",
            "lb-title": "排行榜",
            "hud-score": "得分",
            "hud-time": "时间",
            "hud-sec": "秒",
            "hud-target": "圆心角",
            "btn-menu-short": "菜单",
            "btn-settings-short": "设置",
            "visual-eyebrow": "圆周角训练",
            "visual-title": "匹配同弧角度",
            "visual-note": "根据图中的圆心角，估算与同一段弧对应的圆周角。",
            "control-label": "圆周角",
            "control-copy": "拖动滑杆，直到蓝色角度与同一段弧匹配。",
            "btn-fire": "检查角度",
            "summary-eyebrow": "本轮结束",
            "game-over-title": "时间到",
            "res-final": "本轮得分",
            "res-high": "最佳成绩",
            "retry-mission": "再来一局",
            "no-records": "还没有成绩，先来挑战一局吧！",
            "btn-clear": "清除本地记录",
            "modal-warn": "清除本地记录？",
            "modal-desc": "这会删除当前设备上的成绩和偏好设置。",
            "btn-cancel": "取消",
            "btn-confirm": "确认"
        }
    };

    i18n.zh["opt-eye-care"] = "\u62a4\u773c\u6a21\u5f0f";
    i18n.zh["opt-colorblind"] = "\u8272\u76f2\u6a21\u5f0f";
    i18n.zh["toggle-on"] = "\u5f00\u542f";
    i18n.zh["toggle-off"] = "\u5173\u95ed";

    const screens = {
        start: document.getElementById("start-screen"),
        settings: document.getElementById("settings-screen"),
        leaderboard: document.getElementById("leaderboard-screen"),
        game: document.getElementById("game-screen")
    };

    const elements = {
        btnStart: document.getElementById("btn-start"),
        btnSettings: document.getElementById("btn-settings"),
        btnLeaderboard: document.getElementById("btn-leaderboard"),
        btnSettingsBack: document.getElementById("btn-settings-back"),
        btnLeaderboardBack: document.getElementById("btn-leaderboard-back"),
        btnGameMenu: document.getElementById("btn-game-menu"),
        btnGameSettings: document.getElementById("btn-game-settings"),
        btnFire: document.getElementById("btn-fire"),
        btnRestart: document.getElementById("btn-restart"),
        btnResultMenu: document.getElementById("btn-result-menu"),
        btnClearRecords: document.getElementById("btn-clear-records"),
        btnModalCancel: document.getElementById("btn-modal-cancel"),
        btnModalConfirm: document.getElementById("btn-modal-confirm"),
        selLang: document.getElementById("sel-lang"),
        selTheme: document.getElementById("sel-theme"),
        selSize: document.getElementById("sel-size"),
        selSound: document.getElementById("sel-sound"),
        selEyeCare: document.getElementById("sel-eye-care"),
        selColorblind: document.getElementById("sel-colorblind"),
        scoreDisplay: document.getElementById("score-display"),
        timeDisplay: document.getElementById("time-display"),
        centralAngleDisplay: document.getElementById("central-angle-display"),
        sliderValue: document.getElementById("slider-value"),
        angleSlider: document.getElementById("angle-slider"),
        leaderboardList: document.getElementById("leaderboard-list"),
        finalScore: document.getElementById("final-score"),
        bestScore: document.getElementById("best-score"),
        gameOverScreen: document.getElementById("game-over-screen"),
        confirmModal: document.getElementById("confirm-modal"),
        radarContainer: document.getElementById("radar-container"),
        canvas: document.getElementById("game-canvas"),
        visualPanel: document.querySelector(".visual-panel"),
        visualCopy: document.querySelector(".visual-copy")
    };

    const ctx = elements.canvas.getContext("2d");
    const MAX_TIME = 30;
    const SETTINGS_KEY = "orbitalDefenseSettings";
    const SCORES_KEY = "orbitalDefenseScores";

    let currentSettings = {
        lang: "en",
        theme: "dark",
        size: "md",
        sound: "on",
        eyeCare: false,
        colorBlind: false
    };

    let currentScreenKey = "start";
    let settingsReturnScreen = "start";
    let score = 0;
    let timeRemaining = MAX_TIME;
    let timerInterval = null;
    let targetCentralAngle = 0;
    let correctInscribedAngle = 0;
    let currentSliderAngle = 90;
    let isAnimating = false;
    let isGameOver = false;
    let renderFrame = 0;
    let settleDrawTimeouts = [];

    function t(key) {
        return i18n[currentSettings.lang][key] || i18n.en[key] || key;
    }

    function playSound(method) {
        if (!window.Sfx || typeof window.Sfx[method] !== "function") {
            return;
        }

        if (method !== "stopBGM" && currentSettings.sound !== "on") {
            return;
        }

        if (method !== "stopBGM" && typeof window.Sfx.init === "function") {
            window.Sfx.init();
        }

        window.Sfx[method]();
    }

    function stopTimer() {
        if (timerInterval) {
            clearInterval(timerInterval);
            timerInterval = null;
        }
    }

    function clearScheduledDraw() {
        if (renderFrame) {
            cancelAnimationFrame(renderFrame);
            renderFrame = 0;
        }

        settleDrawTimeouts.forEach((timeoutId) => {
            clearTimeout(timeoutId);
        });
        settleDrawTimeouts = [];
    }

    function getUrlPreference(key) {
        try {
            return new URLSearchParams(window.location.search).get(key);
        } catch (error) {
            return null;
        }
    }

    function getSharedPreference(key) {
        if (window.CircleWiseSettings && typeof window.CircleWiseSettings.readStorageValue === "function") {
            return window.CircleWiseSettings.readStorageValue(key);
        }
        try {
            return localStorage.getItem(key);
        } catch (error) {
            return null;
        }
    }

    function fontSizeFromScale(value) {
        const scale = Number(value);
        if (scale >= 1.05) return "lg";
        if (scale <= 0.95) return "sm";
        return "md";
    }

    function scaleFromFontSize(size) {
        if (size === "lg") return 1.1;
        if (size === "sm") return 0.9;
        return 1;
    }

    function applySharedPreferences() {
        const lang = getUrlPreference("lang") || getSharedPreference("circlewise-language");
        const theme = getUrlPreference("theme") || getSharedPreference("circlewise-theme");
        const sharedFontScale = getUrlPreference("font") || getSharedPreference("circlewise-font-scale");

        if (lang === "en" || lang === "zh") currentSettings.lang = lang;
        if (theme === "dark" || theme === "light") currentSettings.theme = theme;
        if (sharedFontScale !== null && typeof sharedFontScale !== "undefined" && sharedFontScale !== "") {
            currentSettings.size = fontSizeFromScale(sharedFontScale);
        }
        const sharedMuted = getSharedPreference("circlewise-sound-muted");
        if (sharedMuted === "true") currentSettings.sound = "off";
        if (sharedMuted === "false") currentSettings.sound = "on";

        const contrast = getUrlPreference("contrast") || getSharedPreference("circlewise-contrast");
        const motion = getUrlPreference("motion") || getSharedPreference("circlewise-reduce-motion");
        const dyslexia = getUrlPreference("dyslexia") || getSharedPreference("circlewise-dyslexia");
        const eyeCare = getUrlPreference("eyecare") || getSharedPreference("circlewise-eye-care") || getSharedPreference("circlewise-eyecare");
        const colorBlind = getUrlPreference("colorblind") || getSharedPreference("circlewise-color-blind") || getSharedPreference("circlewise-colorblind");

        if (contrast === "true") document.documentElement.setAttribute("data-contrast", "high");
        else document.documentElement.removeAttribute("data-contrast");
        if (motion === "true") document.documentElement.setAttribute("data-reduce-motion", "true");
        else document.documentElement.removeAttribute("data-reduce-motion");
        if (dyslexia === "true") document.documentElement.setAttribute("data-dyslexia", "true");
        else document.documentElement.removeAttribute("data-dyslexia");
        currentSettings.eyeCare = eyeCare === "true";
        currentSettings.colorBlind = colorBlind === "true";
    }

    function syncPreferenceLinks() {
        const contrast = document.documentElement.getAttribute("data-contrast") === "high" ? "true" : "false";
        const motion = document.documentElement.getAttribute("data-reduce-motion") === "true" ? "true" : "false";
        const dyslexia = document.documentElement.getAttribute("data-dyslexia") === "true" ? "true" : "false";
        const eyeCare = currentSettings.eyeCare ? "true" : "false";
        const colorBlind = currentSettings.colorBlind ? "true" : "false";
        const fontScale = String(scaleFromFontSize(currentSettings.size));

        try {
            const currentUrl = new URL(window.location.href);
            currentUrl.searchParams.set("theme", currentSettings.theme);
            currentUrl.searchParams.set("lang", currentSettings.lang);
            currentUrl.searchParams.set("font", fontScale);
            currentUrl.searchParams.set("contrast", contrast);
            currentUrl.searchParams.set("motion", motion);
            currentUrl.searchParams.set("dyslexia", dyslexia);
            currentUrl.searchParams.set("eyecare", eyeCare);
            currentUrl.searchParams.set("colorblind", colorBlind);
            window.history.replaceState(window.history.state, "", currentUrl.href);
        } catch (error) {
            // Leave the current URL unchanged if the browser blocks history updates.
        }

        document.querySelectorAll("a[href]").forEach((link) => {
            const href = link.getAttribute("href");
            if (!href || href.startsWith("#") || /^(https?:|mailto:|tel:|javascript:)/i.test(href)) return;

            try {
                const url = new URL(href, window.location.href);
                const path = url.pathname.toLowerCase();
                if (!path.includes(".html") && !path.endsWith("/")) return;
                url.searchParams.set("theme", currentSettings.theme);
                url.searchParams.set("lang", currentSettings.lang);
                url.searchParams.set("font", fontScale);
                url.searchParams.set("contrast", contrast);
                url.searchParams.set("motion", motion);
                url.searchParams.set("dyslexia", dyslexia);
                url.searchParams.set("eyecare", eyeCare);
                url.searchParams.set("colorblind", colorBlind);
                link.href = url.href;
            } catch (error) {
                // Leave unusual URLs unchanged.
            }
        });
    }

    function syncSharedPreferences() {
        const fontScale = scaleFromFontSize(currentSettings.size);

        if (window.CircleWiseSettings && typeof window.CircleWiseSettings.saveSettings === "function") {
            window.CircleWiseSettings.saveSettings({
                language: currentSettings.lang,
                theme: currentSettings.theme,
                fontScale: fontScale,
                soundMuted: currentSettings.sound !== "on",
                eyeCare: currentSettings.eyeCare,
                colorBlind: currentSettings.colorBlind
            });
        } else {
            try {
                localStorage.setItem("circlewise-language", currentSettings.lang);
                localStorage.setItem("circlewise-theme", currentSettings.theme);
                localStorage.setItem("circlewise-font-scale", String(fontScale));
                localStorage.setItem("circlewise-sound-muted", currentSettings.sound === "on" ? "false" : "true");
                localStorage.setItem("circlewise-eye-care", currentSettings.eyeCare ? "true" : "false");
                localStorage.setItem("circlewise-eyecare", currentSettings.eyeCare ? "true" : "false");
                localStorage.setItem("circlewise-color-blind", currentSettings.colorBlind ? "true" : "false");
                localStorage.setItem("circlewise-colorblind", currentSettings.colorBlind ? "true" : "false");
            } catch (error) {
                // Shared preferences are optional when storage is blocked.
            }
        }
        syncPreferenceLinks();
    }

    function saveSettings() {
        localStorage.setItem(SETTINGS_KEY, JSON.stringify(currentSettings));
    }

    function applySettings() {
        saveSettings();

        document.documentElement.lang = currentSettings.lang === "zh" ? "zh-CN" : "en";
        document.documentElement.setAttribute("data-theme", currentSettings.theme);
        document.documentElement.classList.remove("text-size-sm", "text-size-md", "text-size-lg");
        document.documentElement.classList.add(`text-size-${currentSettings.size}`);
        document.documentElement.style.fontSize = `${16 * scaleFromFontSize(currentSettings.size)}px`;
        if (currentSettings.eyeCare) document.documentElement.setAttribute("data-eye-care", "true");
        else document.documentElement.removeAttribute("data-eye-care");
        if (currentSettings.colorBlind) document.documentElement.setAttribute("data-colorblind", "true");
        else document.documentElement.removeAttribute("data-colorblind");
        document.title = currentSettings.lang === "zh" ? "CircleWise | 角度实验室" : "CircleWise | Angle Lab";

        elements.selLang.value = currentSettings.lang;
        elements.selTheme.value = currentSettings.theme;
        elements.selSize.value = currentSettings.size;
        elements.selSound.value = currentSettings.sound;
        elements.selEyeCare.value = currentSettings.eyeCare ? "on" : "off";
        elements.selColorblind.value = currentSettings.colorBlind ? "on" : "off";

        document.querySelectorAll("[data-i18n]").forEach((element) => {
            const key = element.getAttribute("data-i18n");
            element.textContent = t(key);
        });

        elements.btnGameMenu.title = t("btn-menu-short");
        elements.btnGameSettings.title = t("btn-settings-short");

        syncSharedPreferences();

        if (currentSettings.sound === "off") {
            playSound("stopBGM");
        } else if (currentScreenKey === "game" && !isGameOver) {
            playSound("startBGM");
        }

        scheduleSettledDraw();
    }

    function loadSettings() {
        const saved = localStorage.getItem(SETTINGS_KEY);

        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                currentSettings.lang = parsed.lang || currentSettings.lang;
                currentSettings.theme = parsed.theme || currentSettings.theme;
                currentSettings.size = parsed.size || currentSettings.size;
                currentSettings.sound = parsed.sound || currentSettings.sound;
                currentSettings.eyeCare = parsed.eyeCare === true;
                currentSettings.colorBlind = parsed.colorBlind === true;
            } catch (error) {
                // Ignore malformed local settings.
            }
        }

        applySharedPreferences();
        applySettings();
    }

    function switchScreen(screenKey) {
        Object.values(screens).forEach((screen) => screen.classList.remove("active"));
        screens[screenKey].classList.add("active");
        currentScreenKey = screenKey;

        if (screenKey === "game") {
            scheduleSettledDraw();
        } else {
            clearScheduledDraw();
        }
    }

    function openSettings(fromScreen) {
        settingsReturnScreen = fromScreen;
        switchScreen("settings");
    }

    function closeSettings() {
        const targetScreen = settingsReturnScreen === "game" && !isGameOver ? "game" : "start";
        switchScreen(targetScreen);
    }

    function saveScore(newScore) {
        const now = new Date();
        const stamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")} ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
        const scores = JSON.parse(localStorage.getItem(SCORES_KEY) || "[]");

        scores.push({ score: newScore, date: stamp });
        scores.sort((a, b) => b.score - a.score);
        localStorage.setItem(SCORES_KEY, JSON.stringify(scores.slice(0, 10)));
    }

    function getBestScore() {
        const scores = JSON.parse(localStorage.getItem(SCORES_KEY) || "[]");
        return scores.length ? scores[0].score : 0;
    }

    function loadLeaderboard() {
        const scores = JSON.parse(localStorage.getItem(SCORES_KEY) || "[]");
        elements.leaderboardList.innerHTML = "";

        if (scores.length === 0) {
            const item = document.createElement("li");
            item.className = "leaderboard-item";
            item.innerHTML = `<div class="lb-score">${t("no-records")}</div>`;
            elements.leaderboardList.appendChild(item);
            return;
        }

        scores.forEach((record, index) => {
            const item = document.createElement("li");
            item.className = "leaderboard-item";
            item.innerHTML = `
                <div class="lb-rank">#${index + 1}</div>
                <div class="lb-score">${record.score}</div>
                <div class="lb-date">${record.date}</div>
            `;
            elements.leaderboardList.appendChild(item);
        });
    }

    function resetGameState() {
        stopTimer();
        clearScheduledDraw();
        isAnimating = false;
        isGameOver = false;
        score = 0;
        timeRemaining = MAX_TIME;
        targetCentralAngle = 0;
        correctInscribedAngle = 0;
        currentSliderAngle = 90;
        elements.angleSlider.value = currentSliderAngle;
        elements.sliderValue.textContent = currentSliderAngle;
        elements.centralAngleDisplay.textContent = "--";
        updateHud();
        elements.gameOverScreen.classList.remove("visible");
    }

    function updateHud() {
        elements.scoreDisplay.textContent = score.toString().padStart(3, "0");
        elements.timeDisplay.textContent = Math.max(0, Math.ceil(timeRemaining));
        elements.sliderValue.textContent = currentSliderAngle;
    }

    function scheduleCanvasDraw() {
        if (renderFrame) {
            cancelAnimationFrame(renderFrame);
            renderFrame = 0;
        }

        renderFrame = requestAnimationFrame(() => {
            renderFrame = 0;
            drawScene(currentSliderAngle);
        });
    }

    function scheduleLayoutAndDraw() {
        if (currentScreenKey !== "game") {
            return;
        }

        layoutRadarPanel();
        scheduleCanvasDraw();
    }

    function scheduleSettledDraw() {
        clearScheduledDraw();

        scheduleLayoutAndDraw();

        const retryDelays = [60, 160];
        retryDelays.forEach((delay) => {
            const timeoutId = window.setTimeout(() => {
                settleDrawTimeouts = settleDrawTimeouts.filter((item) => item !== timeoutId);

                if (currentScreenKey === "game") {
                    scheduleLayoutAndDraw();
                }
            }, delay);

            settleDrawTimeouts.push(timeoutId);
        });
    }

    function layoutRadarPanel() {
        if (!elements.visualPanel || !elements.radarContainer || currentScreenKey !== "game") {
            return;
        }

        const isMobile = window.innerWidth <= 640;
        const ratio = isMobile ? 1 : (3 / 2);
        const styles = getComputedStyle(elements.visualPanel);
        const gap = parseFloat(styles.rowGap || styles.gap || "0");
        const paddingX = parseFloat(styles.paddingLeft || "0") + parseFloat(styles.paddingRight || "0");
        const paddingY = parseFloat(styles.paddingTop || "0") + parseFloat(styles.paddingBottom || "0");
        const copyVisible = Boolean(elements.visualCopy && elements.visualCopy.offsetParent !== null);
        const copyHeight = copyVisible ? elements.visualCopy.offsetHeight : 0;
        const availableWidth = Math.max(isMobile ? 180 : 260, elements.visualPanel.clientWidth - paddingX - 4);
        const availableHeight = Math.max(isMobile ? 180 : 220, elements.visualPanel.clientHeight - paddingY - (copyVisible ? copyHeight + gap : 0) - 4);

        let panelWidth = Math.min(availableWidth, availableHeight * ratio);
        let panelHeight = panelWidth / ratio;

        if (panelHeight > availableHeight) {
            panelHeight = availableHeight;
            panelWidth = panelHeight * ratio;
        }

        elements.radarContainer.style.width = `${Math.floor(panelWidth)}px`;
        elements.radarContainer.style.height = `${Math.floor(panelHeight)}px`;
    }

    function resizeCanvas() {
        const rect = elements.radarContainer.getBoundingClientRect();
        const width = Math.max(1, Math.floor(rect.width));
        const height = Math.max(1, Math.floor(rect.height));
        const dpr = window.devicePixelRatio || 1;
        const targetWidth = Math.floor(width * dpr);
        const targetHeight = Math.floor(height * dpr);

        if (elements.canvas.width !== targetWidth || elements.canvas.height !== targetHeight) {
            elements.canvas.width = targetWidth;
            elements.canvas.height = targetHeight;
        }

        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, elements.canvas.width, elements.canvas.height);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        return { width, height };
    }

    function getColors() {
        const styles = getComputedStyle(document.documentElement);
        return {
            blue: styles.getPropertyValue("--lab-blue").trim() || "#5ac8fa",
            purple: styles.getPropertyValue("--lab-purple").trim() || "#0a84ff",
            pink: styles.getPropertyValue("--lab-pink").trim() || "#64c5ff",
            green: styles.getPropertyValue("--lab-green").trim() || "#30d158",
            red: styles.getPropertyValue("--lab-red").trim() || "#ff453a",
            orange: styles.getPropertyValue("--lab-orange").trim() || "#ff9f0a",
            text: styles.getPropertyValue("--text-primary").trim() || "#ffffff",
            textSecondary: styles.getPropertyValue("--text-secondary").trim() || "#a1a1a6",
            bg: document.documentElement.getAttribute("data-theme") === "light" ? "rgba(255,255,255,0.78)" : "rgba(6,12,24,0.78)"
        };
    }

    function getGeometry(width, height) {
        const isMobile = window.innerWidth <= 640;
        const sideInset = isMobile ? 26 : 42;
        const topInset = isMobile ? 34 : 46;
        const bottomInset = isMobile ? 24 : 34;
        const radius = Math.min(
            (width - (sideInset * 2)) / 2,
            (height - topInset - bottomInset) / 2
        );
        const centerX = width / 2;
        const centerY = topInset + radius;

        return { width, height, radius, centerX, centerY };
    }

    function getPuzzlePoints(guessAngle, geometry) {
        const centralHalfRad = (targetCentralAngle / 2) * (Math.PI / 180);
        const startRad = -Math.PI / 2 - centralHalfRad;
        const endRad = -Math.PI / 2 + centralHalfRad;

        const pointA = {
            x: geometry.centerX + geometry.radius * Math.cos(startRad),
            y: geometry.centerY + geometry.radius * Math.sin(startRad)
        };
        const pointB = {
            x: geometry.centerX + geometry.radius * Math.cos(endRad),
            y: geometry.centerY + geometry.radius * Math.sin(endRad)
        };

        const apexRad = Math.PI / 2;
        const apex = {
            x: geometry.centerX + geometry.radius * Math.cos(apexRad),
            y: geometry.centerY + geometry.radius * Math.sin(apexRad)
        };

        const guessHalfRad = (guessAngle / 2) * (Math.PI / 180);
        const directionRad = -Math.PI / 2;
        const rayLength = geometry.radius * 2.2;

        const rayOneEnd = {
            x: apex.x + rayLength * Math.cos(directionRad - guessHalfRad),
            y: apex.y + rayLength * Math.sin(directionRad - guessHalfRad)
        };
        const rayTwoEnd = {
            x: apex.x + rayLength * Math.cos(directionRad + guessHalfRad),
            y: apex.y + rayLength * Math.sin(directionRad + guessHalfRad)
        };

        return { pointA, pointB, apex, rayOneEnd, rayTwoEnd };
    }

    function drawLabel(text, x, y, color, size) {
        ctx.save();
        ctx.fillStyle = color;
        ctx.font = `700 ${size}px Outfit, Inter, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(text, x, y);
        ctx.restore();
    }

    function drawScene(guessAngle) {
        if (currentScreenKey !== "game" && targetCentralAngle === 0) {
            return;
        }

        const { width, height } = resizeCanvas();
        const geometry = getGeometry(width, height);
        const colors = getColors();

        ctx.save();

        ctx.beginPath();
        ctx.arc(geometry.centerX, geometry.centerY, geometry.radius, 0, Math.PI * 2);
        ctx.strokeStyle = colors.blue;
        ctx.globalAlpha = 0.8;
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 6]);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.globalAlpha = 1;

        ctx.beginPath();
        ctx.arc(geometry.centerX, geometry.centerY, geometry.radius * 0.62, 0, Math.PI * 2);
        ctx.strokeStyle = `${colors.blue}55`;
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(geometry.centerX, geometry.centerY, geometry.radius * 0.35, 0, Math.PI * 2);
        ctx.strokeStyle = `${colors.blue}33`;
        ctx.stroke();

        if (!targetCentralAngle) {
            ctx.restore();
            return;
        }

        const puzzle = getPuzzlePoints(guessAngle, geometry);

        ctx.beginPath();
        ctx.moveTo(geometry.centerX, geometry.centerY);
        ctx.lineTo(puzzle.pointA.x, puzzle.pointA.y);
        ctx.moveTo(geometry.centerX, geometry.centerY);
        ctx.lineTo(puzzle.pointB.x, puzzle.pointB.y);
        ctx.strokeStyle = colors.blue;
        ctx.lineWidth = 2;
        ctx.globalAlpha = 0.65;
        ctx.stroke();
        ctx.globalAlpha = 1;

        ctx.beginPath();
        ctx.moveTo(puzzle.apex.x, puzzle.apex.y);
        ctx.lineTo(puzzle.rayOneEnd.x, puzzle.rayOneEnd.y);
        ctx.moveTo(puzzle.apex.x, puzzle.apex.y);
        ctx.lineTo(puzzle.rayTwoEnd.x, puzzle.rayTwoEnd.y);
        ctx.strokeStyle = colors.purple;
        ctx.lineWidth = 2;
        ctx.setLineDash([8, 8]);
        ctx.globalAlpha = 0.6;
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.globalAlpha = 1;

        const coreGradient = ctx.createRadialGradient(geometry.centerX, geometry.centerY, 0, geometry.centerX, geometry.centerY, 18);
        coreGradient.addColorStop(0, "#ffffff");
        coreGradient.addColorStop(0.4, colors.blue);
        coreGradient.addColorStop(1, "transparent");
        ctx.fillStyle = coreGradient;
        ctx.beginPath();
        ctx.arc(geometry.centerX, geometry.centerY, 18, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = colors.blue;
        ctx.beginPath();
        ctx.arc(geometry.centerX, geometry.centerY, 6, 0, Math.PI * 2);
        ctx.fill();

        [puzzle.pointA, puzzle.pointB].forEach((point) => {
            ctx.fillStyle = colors.pink;
            ctx.shadowBlur = 14;
            ctx.shadowColor = colors.pink;
            ctx.beginPath();
            ctx.arc(point.x, point.y, 6.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
        });

        ctx.fillStyle = colors.purple;
        ctx.beginPath();
        ctx.arc(puzzle.apex.x, puzzle.apex.y, 4.5, 0, Math.PI * 2);
        ctx.fill();

        drawLabel(`${targetCentralAngle}\u00B0`, geometry.centerX, geometry.centerY - 22, colors.blue, Math.max(16, Math.floor(width * 0.035)));
        drawLabel(`${guessAngle}\u00B0`, puzzle.apex.x, puzzle.apex.y - 20, colors.purple, Math.max(16, Math.floor(width * 0.035)));

        ctx.restore();
    }

    function drawLaserBurst(points, color) {
        points.forEach((point) => {
            for (let i = 0; i < 2; i += 1) {
                ctx.save();
                ctx.strokeStyle = color;
                ctx.globalAlpha = 0.55 - (i * 0.18);
                ctx.lineWidth = 3 - i;
                ctx.beginPath();
                ctx.arc(point.x, point.y, 16 + (i * 10), 0, Math.PI * 2);
                ctx.stroke();
                ctx.restore();
            }
        });
    }

    function animateLaser(isHit, callback) {
        isAnimating = true;
        const duration = 420;
        const startTime = performance.now();

        function frame(now) {
            const progress = Math.min(1, (now - startTime) / duration);
            drawScene(currentSliderAngle);

            const { width, height } = { width: elements.canvas.clientWidth, height: elements.canvas.clientHeight };
            const geometry = getGeometry(width, height);
            const puzzle = getPuzzlePoints(currentSliderAngle, geometry);
            const laserColor = isHit ? getColors().purple : getColors().red;

            const rayOneCurrent = {
                x: puzzle.apex.x + ((puzzle.rayOneEnd.x - puzzle.apex.x) * progress),
                y: puzzle.apex.y + ((puzzle.rayOneEnd.y - puzzle.apex.y) * progress)
            };
            const rayTwoCurrent = {
                x: puzzle.apex.x + ((puzzle.rayTwoEnd.x - puzzle.apex.x) * progress),
                y: puzzle.apex.y + ((puzzle.rayTwoEnd.y - puzzle.apex.y) * progress)
            };

            ctx.save();
            ctx.strokeStyle = "#ffffff";
            ctx.lineWidth = 5;
            ctx.shadowBlur = 22;
            ctx.shadowColor = laserColor;
            ctx.beginPath();
            ctx.moveTo(puzzle.apex.x, puzzle.apex.y);
            ctx.lineTo(rayOneCurrent.x, rayOneCurrent.y);
            ctx.moveTo(puzzle.apex.x, puzzle.apex.y);
            ctx.lineTo(rayTwoCurrent.x, rayTwoCurrent.y);
            ctx.stroke();

            ctx.strokeStyle = laserColor;
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.moveTo(puzzle.apex.x, puzzle.apex.y);
            ctx.lineTo(rayOneCurrent.x, rayOneCurrent.y);
            ctx.moveTo(puzzle.apex.x, puzzle.apex.y);
            ctx.lineTo(rayTwoCurrent.x, rayTwoCurrent.y);
            ctx.stroke();
            ctx.restore();

            if (progress < 1) {
                requestAnimationFrame(frame);
                return;
            }

            if (isHit) {
                playSound("playHit");
                drawLaserBurst([puzzle.pointA, puzzle.pointB], getColors().pink);
            } else {
                playSound("playMiss");
                elements.radarContainer.classList.add("shake");
                setTimeout(() => {
                    elements.radarContainer.classList.remove("shake");
                }, 420);
            }

            setTimeout(() => {
                isAnimating = false;
                callback();
            }, 260);
        }

        requestAnimationFrame(frame);
    }

    function generateNewPuzzle() {
        targetCentralAngle = (Math.floor(Math.random() * 91) * 2) + 60;
        if (targetCentralAngle > 240) {
            targetCentralAngle = 240;
        }

        correctInscribedAngle = targetCentralAngle / 2;
        elements.centralAngleDisplay.textContent = targetCentralAngle;

        const offset = Math.random() > 0.5 ? 32 : -32;
        currentSliderAngle = Math.max(10, Math.min(170, correctInscribedAngle + offset));
        elements.angleSlider.value = currentSliderAngle;
        updateHud();
        scheduleLayoutAndDraw();
    }

    function checkAnswer() {
        if (isAnimating || isGameOver || currentScreenKey !== "game") {
            return;
        }

        playSound("playLaser");

        const difference = Math.abs(currentSliderAngle - correctInscribedAngle);
        const isHit = difference <= 2;

        animateLaser(isHit, () => {
            if (isHit) {
                score += 100;
                updateHud();
            }

            if (!isGameOver) {
                generateNewPuzzle();
            }
        });
    }

    function endGame() {
        if (isGameOver) {
            return;
        }

        isGameOver = true;
        stopTimer();
        playSound("stopBGM");
        saveScore(score);
        elements.finalScore.textContent = score;
        elements.bestScore.textContent = getBestScore();
        elements.gameOverScreen.classList.add("visible");
    }

    function startGame() {
        resetGameState();
        switchScreen("game");
        generateNewPuzzle();

        if (currentSettings.sound === "on") {
            playSound("startBGM");
        }

        timerInterval = setInterval(() => {
            if (isGameOver || currentScreenKey !== "game") {
                return;
            }

            timeRemaining = Math.max(0, timeRemaining - 1);
            updateHud();

            if (timeRemaining <= 0) {
                endGame();
            }
        }, 1000);
    }

    function returnToMenu() {
        playSound("playClick");
        playSound("stopBGM");
        resetGameState();
        switchScreen("start");
    }

    elements.btnStart.addEventListener("click", () => {
        playSound("playClick");
        startGame();
    });

    elements.btnLeaderboard.addEventListener("click", () => {
        playSound("playClick");
        loadLeaderboard();
        switchScreen("leaderboard");
    });

    elements.btnSettings.addEventListener("click", () => {
        playSound("playClick");
        openSettings("start");
    });

    elements.btnSettingsBack.addEventListener("click", () => {
        playSound("playClick");
        closeSettings();
    });

    elements.btnLeaderboardBack.addEventListener("click", () => {
        playSound("playClick");
        switchScreen("start");
    });

    elements.btnGameMenu.addEventListener("click", returnToMenu);

    elements.btnGameSettings.addEventListener("click", () => {
        playSound("playClick");
        openSettings("game");
    });

    elements.btnFire.addEventListener("click", checkAnswer);

    elements.btnRestart.addEventListener("click", () => {
        playSound("playClick");
        startGame();
    });

    elements.btnResultMenu.addEventListener("click", returnToMenu);

    elements.btnClearRecords.addEventListener("click", () => {
        playSound("playClick");
        elements.confirmModal.classList.add("visible");
    });

    elements.btnModalCancel.addEventListener("click", () => {
        playSound("playClick");
        elements.confirmModal.classList.remove("visible");
    });

    elements.btnModalConfirm.addEventListener("click", () => {
        playSound("playClick");
        localStorage.removeItem(SCORES_KEY);
        localStorage.removeItem(SETTINGS_KEY);
        currentSettings = {
            lang: "en",
            theme: "dark",
            size: "md",
            sound: "on",
            eyeCare: false,
            colorBlind: false
        };
        elements.confirmModal.classList.remove("visible");
        loadSettings();
        loadLeaderboard();
        returnToMenu();
    });

    elements.selLang.addEventListener("change", (event) => {
        currentSettings.lang = event.target.value;
        applySettings();
    });

    elements.selTheme.addEventListener("change", (event) => {
        currentSettings.theme = event.target.value;
        applySettings();
    });

    elements.selSize.addEventListener("change", (event) => {
        currentSettings.size = event.target.value;
        applySettings();
    });

    elements.selSound.addEventListener("change", (event) => {
        currentSettings.sound = event.target.value;
        applySettings();
        if (currentSettings.sound === "on") {
            playSound("playClick");
        }
    });

    elements.selEyeCare.addEventListener("change", (event) => {
        currentSettings.eyeCare = event.target.value === "on";
        applySettings();
    });

    elements.selColorblind.addEventListener("change", (event) => {
        currentSettings.colorBlind = event.target.value === "on";
        applySettings();
    });

    elements.angleSlider.addEventListener("input", (event) => {
        if (isAnimating || isGameOver) {
            event.preventDefault();
            elements.angleSlider.value = currentSliderAngle;
            return;
        }

        currentSliderAngle = parseInt(event.target.value, 10);
        updateHud();
        scheduleCanvasDraw();
    });

    window.addEventListener("resize", scheduleSettledDraw);

    resetGameState();
    loadSettings();
    switchScreen("start");
});
