const i18n = {
    en: {
        hero_eyebrow: "GEOMETRY BREACH SIMULATION",
        hero_subtitle: "Decrypt the vault by mastering cyclic quadrilateral angles before the system locks you out.",
        start_decryption: "START DECRYPTION",
        settings: "SETTINGS",
        leaderboard: "LEADERBOARD",
        language: "Language",
        lang_en: "English",
        lang_zh: "Chinese",
        text_size: "Text Size",
        sound: "Sound",
        sound_on: "On",
        sound_off: "Off",
        theme: "Theme",
        theme_dark: "Dark",
        theme_light: "Light",
        clear_saved_data: "CLEAR SAVED DATA",
        modal_warn: "CLEAR SAVED DATA?",
        modal_desc: "This will remove your local scores and settings for Cyber Vault on this device.",
        cancel: "CANCEL",
        confirm: "CONFIRM",
        alert_cleared: "Saved data has been cleared.",
        breadcrumb_home: "HOME",
        breadcrumb_game: "GAME",
        rules_title: "MISSION BRIEF",
        rules_copy: "Find the missing opposite angle in the cyclic quadrilateral. Opposite angles add up to 180 degrees.",
        keyboard_hint: "Keyboard: use 0-9, Backspace, Enter.",
        controls_eyebrow: "CYCLIC QUADRILATERAL TRAINER",
        controls_title: "DECRYPT INPUT",
        controls_text: "Enter the missing opposite angle to unlock the next vault pattern.",
        size_sm: "Small",
        size_md: "Medium",
        size_lg: "Large",
        back: "BACK",
        score: "SCORE",
        vault_timer: "VAULT TIMER",
        clear: "CLEAR",
        decrypt: "DECRYPT",
        game_over_title: "SYSTEM LOCKED",
        final_score: "FINAL SCORE",
        retry_mission: "RETRY MISSION",
        return_to_menu: "RETURN TO MENU",
        no_records: "NO RECORDS YET. BREAK THE VAULT!"
    },
    zh: {
        hero_eyebrow: "几何破解模拟",
        hero_subtitle: "在系统锁死前，掌握圆内接四边形角度关系完成解密。",
        start_decryption: "开始解密",
        settings: "设置",
        leaderboard: "排行榜",
        language: "语言",
        lang_en: "English",
        lang_zh: "中文",
        text_size: "文字大小",
        sound: "音效",
        sound_on: "开启",
        sound_off: "关闭",
        theme: "主题",
        theme_dark: "深色",
        theme_light: "浅色",
        clear_saved_data: "清空本地数据",
        modal_warn: "清空本地数据？",
        modal_desc: "这会删除本设备上 Cyber Vault 的本地成绩和设置。",
        cancel: "取消",
        confirm: "确认",
        alert_cleared: "本地数据已清除。",
        breadcrumb_home: "主页",
        breadcrumb_game: "游戏",
        rules_title: "任务说明",
        rules_copy: "找出圆内接四边形中缺失的对角。圆内接四边形的对角和为 180°。",
        keyboard_hint: "键盘支持：0-9 输入，Backspace 删除，Enter 提交。",
        controls_eyebrow: "圆内接四边形训练",
        controls_title: "输入解密",
        controls_text: "输入缺失的对角，解锁下一组金库图形。",
        size_sm: "小",
        size_md: "中",
        size_lg: "大",
        back: "返回",
        score: "分数",
        vault_timer: "倒计时",
        clear: "清除",
        decrypt: "解密",
        game_over_title: "系统锁定",
        final_score: "最终得分",
        retry_mission: "重新开始",
        return_to_menu: "返回菜单",
        no_records: "暂无记录，快去破解金库！"
    }
};

const DEFAULT_SETTINGS = {
    lang: "en",
    size: "md",
    theme: "dark",
    sound: "on"
};

let currentSettings = { ...DEFAULT_SETTINGS };
let settingsReturnScreen = "start";
let isPaused = false;

const screens = {
    start: document.getElementById("start-screen"),
    settings: document.getElementById("settings-screen"),
    leaderboard: document.getElementById("leaderboard-screen"),
    game: document.getElementById("game-screen")
};

const selLang = document.getElementById("sel-lang");
const selSize = document.getElementById("sel-size");
const selTheme = document.getElementById("sel-theme");
const selSound = document.getElementById("sel-sound");
const btnClearData = document.getElementById("btn-clear-data");
const confirmModal = document.getElementById("confirm-modal");
const btnModalCancel = document.getElementById("btn-modal-cancel");
const btnModalConfirm = document.getElementById("btn-modal-confirm");
const leaderboardList = document.getElementById("leaderboard-list");

const MAX_TIME = 60;
const REWARD_TIME = 2;
const PENALTY_TIME = 3;

let currentScore = 0;
let timeLeft = MAX_TIME;
let timerInterval = null;
let currentInput = "";
let targetAnswer = 0;
let isGameOver = false;

const timerBar = document.getElementById("timer-bar");
const scoreDisplay = document.getElementById("score-display");
const inputScreen = document.getElementById("input-screen");
const vaultArea = document.getElementById("vault-area");
const quadPoly = document.getElementById("quad-poly");
const labelsLayer = document.getElementById("labels-layer");
const gameOverScreen = document.getElementById("game-over-screen");
const finalScoreDisplay = document.getElementById("final-score");

const soundManager = {
    context: null,
    masterGain: null,
    enabled() {
        return currentSettings.sound === "on";
    },
    ensureReady() {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) {
            return false;
        }

        if (!this.context) {
            this.context = new AudioCtx();
            this.masterGain = this.context.createGain();
            this.masterGain.gain.value = 0.08;
            this.masterGain.connect(this.context.destination);
        }

        if (this.context.state === "suspended") {
            this.context.resume();
        }

        return true;
    },
    tone({ frequency, type = "sine", duration = 0.12, delay = 0, volume = 0.35, sweepTo = null }) {
        if (!this.enabled() || !this.ensureReady()) {
            return;
        }

        const start = this.context.currentTime + delay;
        const end = start + duration;
        const oscillator = this.context.createOscillator();
        const gain = this.context.createGain();

        oscillator.type = type;
        oscillator.frequency.setValueAtTime(frequency, start);
        if (sweepTo !== null) {
            oscillator.frequency.exponentialRampToValueAtTime(Math.max(1, sweepTo), end);
        }

        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(volume, start + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.0001, end);

        oscillator.connect(gain);
        gain.connect(this.masterGain);
        oscillator.start(start);
        oscillator.stop(end);
    },
    click() {
        this.tone({ frequency: 420, type: "square", duration: 0.04, volume: 0.18, sweepTo: 360 });
    },
    start() {
        this.tone({ frequency: 260, type: "triangle", duration: 0.1, volume: 0.22, sweepTo: 320 });
        this.tone({ frequency: 390, type: "triangle", duration: 0.12, delay: 0.06, volume: 0.2, sweepTo: 520 });
    },
    success() {
        this.tone({ frequency: 520, type: "triangle", duration: 0.12, volume: 0.24, sweepTo: 700 });
        this.tone({ frequency: 780, type: "triangle", duration: 0.14, delay: 0.08, volume: 0.2, sweepTo: 1040 });
    },
    failure() {
        this.tone({ frequency: 260, type: "sawtooth", duration: 0.14, volume: 0.18, sweepTo: 160 });
        this.tone({ frequency: 180, type: "sawtooth", duration: 0.18, delay: 0.06, volume: 0.14, sweepTo: 90 });
    },
    gameOver() {
        this.tone({ frequency: 330, type: "sawtooth", duration: 0.18, volume: 0.16, sweepTo: 220 });
        this.tone({ frequency: 210, type: "triangle", duration: 0.24, delay: 0.12, volume: 0.14, sweepTo: 130 });
        this.tone({ frequency: 130, type: "sine", duration: 0.3, delay: 0.28, volume: 0.12, sweepTo: 80 });
    }
};

function openConfirmModal() {
    if (confirmModal) {
        confirmModal.style.display = "flex";
    }
}

function closeConfirmModal() {
    if (confirmModal) {
        confirmModal.style.display = "none";
    }
}

function clearSavedData() {
    const clearedMessage = i18n[currentSettings.lang]?.alert_cleared || i18n.en.alert_cleared;
    const preservedLang = currentSettings.lang;

    localStorage.removeItem("cyberVaultScores");
    localStorage.removeItem("cyberVaultSettings");

    currentSettings = {
        ...DEFAULT_SETTINGS,
        lang: preservedLang
    };

    normalizeSettings();
    selLang.value = currentSettings.lang;
    selSize.value = currentSettings.size;
    selTheme.value = currentSettings.theme;
    selSound.value = currentSettings.sound;
    applySettings();

    closeConfirmModal();

    gameOverScreen.classList.remove("visible");
    isPaused = false;
    isGameOver = true;
    currentInput = "";
    settingsReturnScreen = "start";

    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }

    switchScreen("start");
    alert(clearedMessage);
}

function initMenu() {
    document.getElementById("btn-start").addEventListener("click", startGame);

    document.getElementById("btn-settings").addEventListener("click", () => {
        soundManager.click();
        openSettings("start");
    });

    const btnSettingsGame = document.getElementById("btn-settings-game");
    if (btnSettingsGame) {
        btnSettingsGame.addEventListener("click", () => {
            soundManager.click();
            openSettings("game");
        });
    }

    document.getElementById("btn-leaderboard").addEventListener("click", () => {
        soundManager.click();
        loadLeaderboard();
        switchScreen("leaderboard");
    });

    document.getElementById("btn-settings-back").addEventListener("click", () => {
        soundManager.click();
        closeSettings();
    });

    document.getElementById("btn-leaderboard-back").addEventListener("click", () => {
        soundManager.click();
        switchScreen("start");
    });

    if (btnClearData && confirmModal && btnModalCancel && btnModalConfirm) {
        btnClearData.addEventListener("click", () => {
            soundManager.click();
            openConfirmModal();
        });

        btnModalCancel.addEventListener("click", () => {
            soundManager.click();
            closeConfirmModal();
        });

        btnModalConfirm.addEventListener("click", () => {
            soundManager.click();
            clearSavedData();
        });

        confirmModal.addEventListener("click", (event) => {
            if (event.target === confirmModal) {
                closeConfirmModal();
            }
        });
    }

    selLang.addEventListener("change", (event) => {
        currentSettings.lang = event.target.value;
        applySettings();
    });

    selSize.addEventListener("change", (event) => {
        currentSettings.size = event.target.value;
        applySettings();
    });

    selTheme.addEventListener("change", (event) => {
        currentSettings.theme = event.target.value;
        applySettings();
    });

    selSound.addEventListener("change", (event) => {
        currentSettings.sound = event.target.value;
        applySettings();
        if (currentSettings.sound === "on") {
            soundManager.click();
        }
    });

    loadSettings();
    window.addEventListener("keydown", handleKeyboardInput);
    switchScreen("start");
}

function normalizeSettings() {
    if (!Object.prototype.hasOwnProperty.call(i18n, currentSettings.lang)) {
        currentSettings.lang = DEFAULT_SETTINGS.lang;
    }

    if (!["sm", "md", "lg"].includes(currentSettings.size)) {
        currentSettings.size = DEFAULT_SETTINGS.size;
    }

    if (!["dark", "light"].includes(currentSettings.theme)) {
        currentSettings.theme = DEFAULT_SETTINGS.theme;
    }

    if (!["on", "off"].includes(currentSettings.sound)) {
        currentSettings.sound = DEFAULT_SETTINGS.sound;
    }
}

function openSettings(fromScreen) {
    settingsReturnScreen = fromScreen;

    if (fromScreen === "game" && !isGameOver && !gameOverScreen.classList.contains("visible")) {
        isPaused = true;
    }

    switchScreen("settings");
}

function closeSettings() {
    if (settingsReturnScreen === "game" && !isGameOver) {
        isPaused = false;
        switchScreen("game");
        return;
    }

    switchScreen("start");
}

function switchScreen(screenKey) {
    Object.values(screens).forEach((screen) => screen.classList.remove("active"));
    screens[screenKey].classList.add("active");
}

function loadSettings() {
    const savedSettings = localStorage.getItem("cyberVaultSettings");
    if (savedSettings) {
        try {
            currentSettings = { ...currentSettings, ...JSON.parse(savedSettings) };
        } catch {
            currentSettings = { ...DEFAULT_SETTINGS };
        }
    }

    normalizeSettings();

    selLang.value = currentSettings.lang;
    selSize.value = currentSettings.size;
    selTheme.value = currentSettings.theme;
    selSound.value = currentSettings.sound;

    applySettings();
}

function applySettings() {
    normalizeSettings();
    localStorage.setItem("cyberVaultSettings", JSON.stringify(currentSettings));

    const langDict = i18n[currentSettings.lang];
    document.querySelectorAll("[data-i18n]").forEach((element) => {
        const key = element.getAttribute("data-i18n");
        if (langDict[key]) {
            element.textContent = langDict[key];
        }
    });

    document.documentElement.classList.remove("text-size-sm", "text-size-md", "text-size-lg");
    document.documentElement.classList.add(`text-size-${currentSettings.size}`);
    document.documentElement.setAttribute("data-theme", currentSettings.theme);
    document.documentElement.lang = currentSettings.lang === "zh" ? "zh-CN" : "en";
}

function saveScore(newScore) {
    let scores = JSON.parse(localStorage.getItem("cyberVaultScores") || "[]");
    const date = new Date();
    const dateString = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

    scores.push({ score: newScore, date: dateString });
    scores.sort((a, b) => b.score - a.score);
    scores = scores.slice(0, 10);

    localStorage.setItem("cyberVaultScores", JSON.stringify(scores));
}

function loadLeaderboard() {
    const scores = JSON.parse(localStorage.getItem("cyberVaultScores") || "[]");
    leaderboardList.innerHTML = "";

    if (scores.length === 0) {
        const item = document.createElement("li");
        item.textContent = i18n[currentSettings.lang].no_records;
        item.style.textAlign = "center";
        leaderboardList.appendChild(item);
        return;
    }

    const scoreLabel = i18n[currentSettings.lang].score;

    scores.forEach((record) => {
        const item = document.createElement("li");
        item.className = "leaderboard-item";
        item.innerHTML = `
            <span class="score">${scoreLabel}: ${record.score}</span>
            <span class="date">${record.date}</span>
        `;
        leaderboardList.appendChild(item);
    });
}

function startGame() {
    soundManager.start();
    currentScore = 0;
    timeLeft = MAX_TIME;
    isGameOver = false;
    isPaused = false;
    currentInput = "";
    settingsReturnScreen = "start";

    gameOverScreen.classList.remove("visible");
    switchScreen("game");
    updateScore();
    updateScreen();
    inputScreen.style.color = "var(--neon-green)";
    generateLevel();

    if (timerInterval) {
        clearInterval(timerInterval);
    }

    timerInterval = setInterval(gameLoop, 100);
}

function restartGame() {
    soundManager.click();
    startGame();
}

function gameLoop() {
    if (isGameOver || isPaused || !screens.game.classList.contains("active")) {
        return;
    }

    timeLeft -= 0.1;

    const pct = (timeLeft / MAX_TIME) * 100;
    timerBar.style.width = `${Math.max(0, pct)}%`;
    timerBar.style.backgroundColor = pct < 30 ? "var(--neon-red)" : "var(--neon-green)";

    if (timeLeft <= 0) {
        endGame();
    }
}

function endGame() {
    isGameOver = true;
    isPaused = false;

    clearInterval(timerInterval);
    timerInterval = null;

    soundManager.gameOver();
    saveScore(currentScore);
    finalScoreDisplay.innerText = currentScore;
    gameOverScreen.classList.add("visible");
}

function returnToMenu() {
    soundManager.click();
    gameOverScreen.classList.remove("visible");

    isPaused = false;
    isGameOver = true;

    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }

    switchScreen("start");
}

function generateLevel() {
    document.querySelectorAll(".dot").forEach((dot) => dot.remove());
    labelsLayer.innerHTML = "";
    quadPoly.classList.remove("success", "error");

    const containerSize = vaultArea.clientWidth || 320;
    const center = containerSize / 2;
    const radius = containerSize * 0.41;

    const angles = Array.from({ length: 4 }, () => Math.random() * Math.PI * 2).sort((a, b) => a - b);
    const points = angles.map((angle) => ({
        x: center + radius * Math.cos(angle),
        y: center + radius * Math.sin(angle)
    }));

    quadPoly.setAttribute("points", points.map((point) => `${point.x},${point.y}`).join(" "));

    points.forEach((point) => {
        const dot = document.createElement("div");
        dot.className = "dot";
        dot.style.left = `${point.x}px`;
        dot.style.top = `${point.y}px`;
        vaultArea.appendChild(dot);
    });

    const knownValue = Math.floor(Math.random() * 81) + 50;
    targetAnswer = 180 - knownValue;

    const knownIndex = Math.floor(Math.random() * 4);
    const targetIndex = (knownIndex + 2) % 4;
    const knownPoint = points[knownIndex];
    const targetPoint = points[targetIndex];

    const knownLabel = document.createElement("div");
    knownLabel.className = "angle-label";
    knownLabel.innerText = `${knownValue}°`;
    knownLabel.style.left = `${knownPoint.x}px`;
    knownLabel.style.top = `${knownPoint.y - 20}px`;
    labelsLayer.appendChild(knownLabel);

    const allDots = document.querySelectorAll(".dot");
    allDots[knownIndex].classList.add("known");
    allDots[targetIndex].classList.add("target");

    const targetLabel = document.createElement("div");
    targetLabel.className = "angle-label target-label";
    targetLabel.innerText = "?";
    targetLabel.style.left = `${targetPoint.x}px`;
    targetLabel.style.top = `${targetPoint.y - 25}px`;
    labelsLayer.appendChild(targetLabel);
}

function pressKey(num) {
    if (isGameOver || isPaused) {
        return;
    }

    soundManager.click();
    if (currentInput.length < 3) {
        currentInput += num;
        updateScreen();
    }
}

function clearInput() {
    if (isGameOver || isPaused) {
        return;
    }

    soundManager.click();
    currentInput = "";
    updateScreen();
}

function removeLastDigit() {
    if (isGameOver || isPaused || currentInput.length === 0) {
        return;
    }

    soundManager.click();
    currentInput = currentInput.slice(0, -1);
    updateScreen();
}

function updateScreen() {
    inputScreen.innerText = currentInput || "_";
}

function updateScore() {
    scoreDisplay.innerText = currentScore.toString().padStart(3, "0");
}

function submitDecrypt() {
    if (isGameOver || isPaused || currentInput === "") {
        return;
    }

    soundManager.click();
    const value = parseInt(currentInput, 10);
    if (value === targetAnswer) {
        handleSuccess();
    } else {
        handleFailure();
    }
}

function handleKeyboardInput(event) {
    if (confirmModal && confirmModal.style.display === "flex") {
        if (event.key === "Escape") {
            event.preventDefault();
            closeConfirmModal();
        }
        return;
    }

    const activeGame = screens.game.classList.contains("active");
    if (!activeGame || isPaused || gameOverScreen.classList.contains("visible")) {
        return;
    }

    if (event.key >= "0" && event.key <= "9") {
        event.preventDefault();
        pressKey(event.key);
        return;
    }

    if (event.key === "Backspace") {
        event.preventDefault();
        removeLastDigit();
        return;
    }

    if (event.key === "Delete") {
        event.preventDefault();
        clearInput();
        return;
    }

    if (event.key === "Enter") {
        event.preventDefault();
        submitDecrypt();
    }
}

function handleSuccess() {
    soundManager.success();
    quadPoly.classList.add("success");
    inputScreen.style.color = "var(--neon-green)";
    inputScreen.innerText = "MATCH";

    currentScore += 100;
    timeLeft = Math.min(timeLeft + REWARD_TIME, MAX_TIME);
    updateScore();

    setTimeout(() => {
        quadPoly.classList.remove("success");
        inputScreen.style.color = "var(--neon-green)";
        currentInput = "";
        updateScreen();
        generateLevel();
    }, 600);
}

function handleFailure() {
    soundManager.failure();
    const container = document.querySelector(".controls");
    container.classList.remove("shake");
    void container.offsetWidth;
    container.classList.add("shake");

    quadPoly.classList.add("error");
    inputScreen.style.color = "var(--neon-red)";
    timeLeft = Math.max(0, timeLeft - PENALTY_TIME);

    setTimeout(() => {
        quadPoly.classList.remove("error");
        inputScreen.style.color = "var(--neon-green)";
        currentInput = "";
        updateScreen();
    }, 500);
}

window.onload = initMenu;
