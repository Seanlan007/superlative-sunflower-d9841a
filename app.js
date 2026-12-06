const STORAGE_KEY = "number-guess-web-stats-v1";
const MAX_RANGE_SIZE = 1000000;

const COPY = {
    zh: {
        brandName: "猜數字",
        brandCaption: "猜數字遊戲",
        eyebrow: "觀察線索，找到答案",
        headlineOne: "猜中它。",
        headlineTwo: "少猜幾次。",
        introText: "選擇難度，依照提示縮小範圍。你可以獨自挑戰，也可以和朋友輪流猜。",
        stampCaption: "先想，再猜",
        panelKicker: "準備開始",
        gameTitle: "新的一局",
        statusReady: "等待開始",
        statusActive: "進行中",
        statusWon: "挑戰成功",
        statusLost: "回合結束",
        modeLabel: "遊戲模式",
        soloMode: "單人",
        versusMode: "雙人輪流",
        difficultyLabel: "難度",
        playerOne: "玩家名稱",
        playerTwo: "第二位玩家",
        rangeMin: "最小數字",
        rangeMax: "最大數字",
        attemptLimit: "猜測次數",
        timerToggle: "限時挑戰",
        secondsPerGuess: "每次秒數",
        easy: "簡單",
        normal: "普通",
        hard: "困難",
        custom: "自訂",
        startGame: "開始遊戲",
        playAgain: "再玩一局",
        readyTitle: "準備好試試了嗎？",
        readyText: "設定好模式與難度，按下「開始遊戲」開始挑戰。",
        dailyEyebrow: "每日挑戰",
        dailyTitle: "七次內猜中，不使用提示",
        dailyStart: "開始今日挑戰",
        dailyDone: "今日挑戰已完成，明天再來。",
        dailyFailed: "今日挑戰已結束，明天再試。",
        dailyReady: "今天的答案固定，猜中可獲得額外分數並延續連勝。",
        dailyActive: "今日挑戰進行中，已猜 {attempts}/{limit} 次。",
        dailyWon: "今日挑戰完成，已連勝 {count} 天！",
        dailyLost: "今日挑戰結束，答案是 {answer}。明天再來。",
        dailyInProgress: "挑戰進行中",
        dailyRoundInProgress: "請先完成目前這一局。",
        dailyRoundInProgressButton: "目前回合進行中",
        dailyDoneButton: "明天再來",
        dailyStreak: "每日連勝 {count} 天",
        dailyScore: "{name} 本局得分 {score}，連勝加成 x{multiplier}。每日挑戰獎勵 +{bonus} 分。",
        dailyBadgeProgress: "再連勝 {count} 天，解鎖「{badge}」",
        dailyBadgeEarned: "已解鎖：{badge}",
        dailyBadge3: "三日連勝徽章",
        dailyBadge7: "七日連勝徽章",
        dailyBadge14: "雙週連勝徽章",
        dailyBadge30: "月度連勝徽章",
        rangeLabel: "答案範圍",
        remainingRange: "剩餘範圍",
        remainingCount: "還有 {count} 個可能答案",
        attemptsLabel: "已猜次數",
        timerLabel: "剩餘時間",
        makeGuess: "輸入一個數字開始猜測。",
        guessLabel: "你的猜測",
        guessPlaceholder: "輸入整數",
        guessButton: "確認猜測",
        hintButton: "取得提示",
        historyTitle: "猜測紀錄",
        emptyHistory: "有效猜測會顯示在這裡。",
        roundsLabel: "完成局數",
        winsLabel: "勝利局數",
        winRateLabel: "勝率",
        bestScoreLabel: "最高分",
        streakEmpty: "連勝紀錄會顯示在這裡。",
        streak: "{name} 目前連勝 {count} 局",
        leaderboardTitle: "排行榜",
        topTen: "前 10 名",
        leaderboardEmpty: "完成一局並取得分數，就能登上排行榜。",
        storageNote: "遊戲紀錄保存在這個瀏覽器。",
        footerLeft: "猜數字",
        footerRight: "每一步都更接近答案。",
        languageToggle: "切換為英文",
        languageButton: "語言",
        rangeTo: "{min} 到 {max}",
        turnPrompt: "輪到 {name} 猜測。",
        validRange: "請輸入 {min} 到 {max} 之間的整數。",
        invalidRange: "最大值必須大於最小值，且數字範圍不可超過 1,000,000。",
        invalidAttempts: "猜測次數須介於 1 到 100。",
        invalidTimer: "每次猜測的時限須介於 5 到 300 秒。",
        missingName: "請輸入玩家名稱。",
        duplicateNames: "兩位玩家的名稱不能相同。",
        tooLow: "太低了，再試一次。",
        tooHigh: "太高了，再試一次。",
        wonSolo: "{name} 猜中了答案 {answer}！",
        wonVersus: "{name} 猜中答案 {answer}，獲得勝利！",
        lost: "猜測次數用完，答案是 {answer}。",
        timeout: "時間到，這次算一次猜測。",
        hintEven: "提示：答案是偶數。",
        hintOdd: "提示：答案是奇數。",
        hintBelow: "提示：答案不大於 {midpoint}。",
        hintAbove: "提示：答案大於 {midpoint}。",
        hintsRemaining: "還有 {count} 次提示，不消耗猜測次數。",
        hintsUsed: "提示已用完。",
        score: "{name} 本局得分 {score}，連勝加成 x{multiplier}。",
        historyLow: "偏低",
        historyHigh: "偏高",
        historyCorrect: "答對",
        historyTimeout: "超時",
        statsTitle: "你的紀錄",
        statsScope: "累計",
        roundsTotal: "{count} 局",
        winsTotal: "{count} 勝",
        bestName: "{name}",
        boardScore: "{score} 分",
        modeSolo: "單人",
        modeVersus: "雙人",
        loadError: "無法讀取本機遊戲紀錄，已使用空白紀錄。",
        saveError: "無法儲存遊戲紀錄，請檢查瀏覽器儲存空間。",
        unavailableStorage: "瀏覽器不支援本機紀錄，遊戲仍可正常進行。"
    },
    en: {
        brandName: "NUMBER GUESS",
        brandCaption: "NUMBER GAME",
        eyebrow: "READ THE CLUES. FIND THE NUMBER.",
        headlineOne: "Find it.",
        headlineTwo: "In fewer tries.",
        introText: "Choose a difficulty and narrow the range with each clue. Play solo or take turns with a friend.",
        stampCaption: "THINK / GUESS",
        panelKicker: "READY WHEN YOU ARE",
        gameTitle: "A new round",
        statusReady: "Ready",
        statusActive: "In play",
        statusWon: "You got it",
        statusLost: "Round over",
        modeLabel: "Game mode",
        soloMode: "Solo",
        versusMode: "Two players",
        difficultyLabel: "Difficulty",
        playerOne: "Player name",
        playerTwo: "Second player",
        rangeMin: "Minimum",
        rangeMax: "Maximum",
        attemptLimit: "Guess limit",
        timerToggle: "Timed challenge",
        secondsPerGuess: "Seconds",
        easy: "Easy",
        normal: "Normal",
        hard: "Hard",
        custom: "Custom",
        startGame: "Start game",
        playAgain: "Play again",
        readyTitle: "Ready to take a guess?",
        readyText: "Choose a mode and difficulty, then start your round.",
        dailyEyebrow: "DAILY CHALLENGE",
        dailyTitle: "Find the number in 7 guesses. No hints.",
        dailyStart: "Start today’s challenge",
        dailyDone: "Today’s challenge is complete. Come back tomorrow.",
        dailyFailed: "Today’s challenge is over. Try again tomorrow.",
        dailyReady: "The number is the same all day. Win for bonus points and a streak.",
        dailyActive: "Daily challenge in progress. {attempts}/{limit} guesses used.",
        dailyWon: "Daily challenge complete. {count}-day streak!",
        dailyLost: "Daily challenge over. The number was {answer}. Try again tomorrow.",
        dailyInProgress: "Challenge in progress",
        dailyRoundInProgress: "Finish your current round first.",
        dailyRoundInProgressButton: "Round in progress",
        dailyDoneButton: "Come back tomorrow",
        dailyStreak: "Daily streak: {count} {unit}",
        dailyScore: "{name} scored {score}. Streak multiplier x{multiplier}. Daily challenge bonus: +{bonus}.",
        dailyBadgeProgress: "{count} more daily wins to unlock “{badge}”.",
        dailyBadgeEarned: "Unlocked: {badge}",
        dailyBadge3: "3-day streak badge",
        dailyBadge7: "7-day streak badge",
        dailyBadge14: "14-day streak badge",
        dailyBadge30: "30-day streak badge",
        rangeLabel: "Number range",
        remainingRange: "Remaining range",
        remainingCount: "{count} possible answers left",
        attemptsLabel: "Guesses used",
        timerLabel: "Time left",
        makeGuess: "Enter a number to make your first guess.",
        guessLabel: "Your guess",
        guessPlaceholder: "Whole number",
        guessButton: "Submit guess",
        hintButton: "Get a hint",
        historyTitle: "Guess history",
        emptyHistory: "Your valid guesses will appear here.",
        roundsLabel: "Rounds played",
        winsLabel: "Rounds won",
        winRateLabel: "Win rate",
        bestScoreLabel: "Best score",
        streakEmpty: "Your streak will appear here.",
        streak: "{name} is on a {count}-round streak",
        leaderboardTitle: "Leaderboard",
        topTen: "TOP 10",
        leaderboardEmpty: "Win a round to earn a place on the board.",
        storageNote: "Game records stay in this browser.",
        footerLeft: "NUMBER GUESS",
        footerRight: "Observe. Reason. Guess again.",
        languageToggle: "Switch to Traditional Chinese",
        languageButton: "中文",
        rangeTo: "{min} to {max}",
        turnPrompt: "{name}, it is your turn.",
        validRange: "Enter a whole number from {min} to {max}.",
        invalidRange: "Maximum must be greater than minimum. Range cannot exceed 1,000,000.",
        invalidAttempts: "Guess limit must be from 1 to 100.",
        invalidTimer: "Timer must be from 5 to 300 seconds per guess.",
        missingName: "Enter a player name.",
        duplicateNames: "Player names must be different.",
        tooLow: "Too low. Try again.",
        tooHigh: "Too high. Try again.",
        wonSolo: "{name} found the number: {answer}!",
        wonVersus: "{name} found {answer} and wins!",
        lost: "No guesses left. The number was {answer}.",
        timeout: "Time is up. This counts as a guess.",
        hintEven: "Hint: the number is even.",
        hintOdd: "Hint: the number is odd.",
        hintBelow: "Hint: the number is at or below {midpoint}.",
        hintAbove: "Hint: the number is above {midpoint}.",
        hintsRemaining: "{count} hints left. Hints do not use a guess.",
        hintsUsed: "No hints left.",
        score: "{name} scored {score}. Streak multiplier x{multiplier}.",
        historyLow: "Low",
        historyHigh: "High",
        historyCorrect: "Correct",
        historyTimeout: "Timed out",
        statsTitle: "Your record",
        statsScope: "TOTAL",
        roundsTotal: "{count} rounds",
        winsTotal: "{count} wins",
        bestName: "{name}",
        boardScore: "{score} pts",
        modeSolo: "Solo",
        modeVersus: "Duo",
        loadError: "Could not read saved records. A blank record is being used.",
        saveError: "Could not save your game record. Check browser storage.",
        unavailableStorage: "Local storage is unavailable. You can still play."
    }
};

const presets = {
    easy: { min: 1, max: 50, attempts: 10, multiplier: 1 },
    normal: { min: 1, max: 100, attempts: 7, multiplier: 1.5 },
    hard: { min: 1, max: 200, attempts: 6, multiplier: 2 }
};

const $ = (selector) => document.querySelector(selector);
const elements = {
    language: $("#language-toggle"),
    setupForm: $("#setup-form"),
    setupError: $("#setup-error"),
    mode: $("#mode-select"),
    difficulty: $("#difficulty-select"),
    playerOne: $("#player-one"),
    playerTwo: $("#player-two"),
    playerTwoField: $("#player-two-field"),
    customFields: $("#custom-fields"),
    customMin: $("#custom-min"),
    customMax: $("#custom-max"),
    customAttempts: $("#custom-attempts"),
    timerEnabled: $("#timer-enabled"),
    timerSecondsField: $("#timer-seconds-field"),
    timerSeconds: $("#timer-seconds"),
    startButton: $("#start-button"),
    startLabel: $("#start-label"),
    readyState: $("#ready-state"),
    playArea: $("#play-area"),
    roundStatus: $("#round-status"),
    rangeValue: $("#range-value"),
    attemptsValue: $("#attempts-value"),
    timerReadout: $("#timer-readout"),
    timerValue: $("#timer-value"),
    turnIndex: $("#turn-index"),
    turnPrompt: $("#turn-prompt"),
    guessForm: $("#guess-form"),
    guessInput: $("#guess-input"),
    guessButton: $("#guess-button"),
    hintButton: $("#hint-button"),
    hintCount: $("#hint-count"),
    attemptsNote: $("#attempts-note"),
    feedback: $("#feedback"),
    history: $("#guess-history"),
    historyCount: $("#history-count"),
    statRounds: $("#stat-rounds"),
    statWins: $("#stat-wins"),
    statWinRate: $("#stat-win-rate"),
    statBestScore: $("#stat-best-score"),
    streakLine: $("#streak-line"),
    leaderboard: $("#leaderboard"),
    leaderboardEmpty: $("#leaderboard-empty"),
    dailyChallenge: $("#daily-challenge"),
    dailyStreak: $("#daily-streak"),
    dailyStatus: $("#daily-status"),
    dailyBadge: $("#daily-badge"),
    dailyButton: $("#daily-button"),
    dailyButtonLabel: $("#daily-button-label"),
    remainingCount: $("#remaining-count"),
    rangeMeterFill: $("#range-meter-fill")
};

const dropdowns = [
    {
        select: elements.mode,
        trigger: $("#mode-trigger"),
        value: $("#mode-value"),
        menu: $("#mode-options")
    },
    {
        select: elements.difficulty,
        trigger: $("#difficulty-trigger"),
        value: $("#difficulty-value"),
        menu: $("#difficulty-options")
    }
];

let language = "zh";
let clock = null;
let round = null;
let currentPlayers = [];
let currentFeedback = null;
let currentNote = null;
let currentSetupError = null;
let storageWarning = null;

function emptyStats() {
    return {
        rounds: 0,
        wins: 0,
        totalGuesses: 0,
        bestScore: 0,
        bestName: "",
        leaderboard: [],
        streaks: [],
        daily: {
            lastAttemptDate: "",
            lastCompletedDate: "",
            streak: 0,
            bestStreak: 0
        }
    };
}

function loadStats() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
        return emptyStats();
    }

    const data = JSON.parse(raw);
    if (
        !data ||
        !Number.isInteger(data.rounds) ||
        !Number.isInteger(data.wins) ||
        !Number.isInteger(data.totalGuesses) ||
        !Number.isInteger(data.bestScore) ||
        !Array.isArray(data.leaderboard) ||
        !Array.isArray(data.streaks)
    ) {
        throw new Error("Invalid saved game data.");
    }
    const savedDaily = data.daily && typeof data.daily === "object" && !Array.isArray(data.daily)
        ? data.daily
        : {};
    // 舊版紀錄尚未包含每日挑戰欄位，載入時以預設值補齊並保留既有統計。
    const restored = {
        ...emptyStats(),
        ...data,
        daily: {
            lastAttemptDate: typeof savedDaily.lastAttemptDate === "string" ? savedDaily.lastAttemptDate : "",
            lastCompletedDate: typeof savedDaily.lastCompletedDate === "string" ? savedDaily.lastCompletedDate : "",
            streak: Number.isInteger(savedDaily.streak) && savedDaily.streak >= 0 ? savedDaily.streak : 0,
            bestStreak: Number.isInteger(savedDaily.bestStreak) && savedDaily.bestStreak >= 0
                ? savedDaily.bestStreak
                : 0
        }
    };
    const today = getLocalDateKey();
    if (restored.daily.lastAttemptDate === today && restored.daily.lastCompletedDate !== today) {
        restored.daily.streak = 0;
    }
    return restored;
}

let stats;
try {
    stats = loadStats();
} catch (error) {
    console.error(error);
    stats = emptyStats();
    storageWarning = "loadError";
}

function text(key, values = {}) {
    let result = COPY[language][key];
    for (const [name, value] of Object.entries(values)) {
        result = result.split(`{${name}}`).join(String(value));
    }
    return result;
}

function setFeedback(key, values = {}, kind = "") {
    currentFeedback = { key, values, kind };
    elements.feedback.textContent = text(key, values);
    elements.feedback.dataset.kind = kind;
}

function setError(key, values = {}) {
    currentSetupError = { key, values };
    elements.setupError.textContent = text(key, values);
    elements.setupError.hidden = false;
}

function clearError() {
    currentSetupError = null;
    elements.setupError.textContent = "";
    elements.setupError.hidden = true;
}

function setNote(key, values = {}) {
    currentNote = key ? { key, values } : null;
    elements.attemptsNote.textContent = currentNote ? text(key, values) : "";
}

function setSetupLocked(locked) {
    for (const control of elements.setupForm.querySelectorAll("input, select, button")) {
        control.disabled = locked;
    }
    elements.startButton.disabled = locked;
}

function updateLanguage() {
    document.documentElement.lang = language === "zh" ? "zh-Hant" : "en";
    document.querySelectorAll("[data-i18n]").forEach((element) => {
        if (element.id === "start-label") {
            return;
        }
        element.textContent = text(element.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
        element.placeholder = text(element.dataset.i18nPlaceholder);
    });
    syncDropdowns();

    elements.language.textContent = text("languageButton");
    elements.language.setAttribute("aria-label", text("languageToggle"));
    elements.startLabel.textContent = text(round ? "playAgain" : "startGame");
    if (round) {
        renderRange();
    } else {
        elements.rangeValue.textContent = "";
    }

    if (currentFeedback) {
        elements.feedback.textContent = text(currentFeedback.key, currentFeedback.values);
    }
    if (currentNote) {
        elements.attemptsNote.textContent = text(currentNote.key, currentNote.values);
    }
    if (currentSetupError) {
        elements.setupError.textContent = text(currentSetupError.key, currentSetupError.values);
    }
    if (round) {
        const statusKey = round.active ? "statusActive" : round.won ? "statusWon" : "statusLost";
        elements.roundStatus.textContent = text(statusKey);
    }

    renderStats();
    renderLeaderboard();
    renderDailyChallenge();
    renderTurn();
    renderHistory();
}

function updateSetupVisibility() {
    elements.playerTwoField.hidden = elements.mode.value !== "versus";
    elements.customFields.hidden = elements.difficulty.value !== "custom";
    elements.timerSecondsField.hidden = !elements.timerEnabled.checked;
}

function syncDropdown(dropdown) {
    const selectedOption = [...dropdown.menu.querySelectorAll("[data-value]")]
        .find((option) => option.dataset.value === dropdown.select.value);
    if (selectedOption) {
        dropdown.value.textContent = selectedOption.textContent;
    }

    dropdown.menu.querySelectorAll("[data-value]").forEach((option) => {
        option.setAttribute("aria-selected", String(option.dataset.value === dropdown.select.value));
    });
}

function syncDropdowns() {
    dropdowns.forEach(syncDropdown);
}

function closeDropdown(dropdown, returnFocus = false) {
    dropdown.trigger.setAttribute("aria-expanded", "false");
    dropdown.menu.setAttribute("aria-hidden", "true");
    dropdown.menu.dataset.open = "false";
    dropdown.menu.inert = true;
    if (returnFocus) {
        dropdown.trigger.focus();
    }
}

function openDropdown(dropdown, focusIndex = null) {
    dropdowns.forEach((other) => {
        if (other !== dropdown) {
            closeDropdown(other);
        }
    });

    dropdown.trigger.setAttribute("aria-expanded", "true");
    dropdown.menu.setAttribute("aria-hidden", "false");
    dropdown.menu.dataset.open = "true";
    dropdown.menu.inert = false;

    const options = [...dropdown.menu.querySelectorAll("[role=option]")];
    const selectedIndex = options.findIndex((option) => option.dataset.value === dropdown.select.value);
    const optionToFocus = options[focusIndex === null ? selectedIndex : focusIndex];
    if (optionToFocus) {
        window.requestAnimationFrame(() => {
            if (dropdown.menu.dataset.open === "true") {
                optionToFocus.focus();
            }
        });
    }
}

function selectDropdownOption(dropdown, option) {
    dropdown.select.value = option.dataset.value;
    dropdown.select.dispatchEvent(new Event("change", { bubbles: true }));
    closeDropdown(dropdown, true);
}

function handleDropdownKeydown(event, dropdown, onOption = false) {
    const options = [...dropdown.menu.querySelectorAll("[role=option]")];
    const currentIndex = options.indexOf(document.activeElement);

    if (event.key === "Escape") {
        event.preventDefault();
        closeDropdown(dropdown, true);
        return;
    }

    if (!onOption && ["ArrowDown", "ArrowUp", "Enter", " "].includes(event.key)) {
        event.preventDefault();
        openDropdown(dropdown, event.key === "ArrowUp" ? options.length - 1 : null);
        return;
    }

    if (!onOption) {
        return;
    }

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        const direction = event.key === "ArrowDown" ? 1 : -1;
        const nextIndex = (currentIndex + direction + options.length) % options.length;
        options[nextIndex].focus();
    } else if (event.key === "Home" || event.key === "End") {
        event.preventDefault();
        options[event.key === "Home" ? 0 : options.length - 1].focus();
    } else if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        selectDropdownOption(dropdown, event.target);
    } else if (event.key === "Tab") {
        closeDropdown(dropdown);
    }
}

function initializeDropdown(dropdown) {
    dropdown.trigger.addEventListener("click", () => {
        if (dropdown.trigger.getAttribute("aria-expanded") === "true") {
            closeDropdown(dropdown);
        } else {
            openDropdown(dropdown);
        }
    });
    dropdown.trigger.addEventListener("keydown", (event) => {
        handleDropdownKeydown(event, dropdown);
    });
    dropdown.menu.addEventListener("click", (event) => {
        const option = event.target.closest("[role=option]");
        if (option && !option.disabled) {
            selectDropdownOption(dropdown, option);
        }
    });
    dropdown.menu.addEventListener("keydown", (event) => {
        handleDropdownKeydown(event, dropdown, true);
    });
}

function getPlayerNames() {
    const first = elements.playerOne.value.trim();
    const second = elements.playerTwo.value.trim();

    if (!first) {
        setError("missingName");
        elements.playerOne.focus();
        return null;
    }

    const names = [first];
    if (elements.mode.value === "versus") {
        if (!second) {
            setError("missingName");
            elements.playerTwo.focus();
            return null;
        }
        if (first.toLocaleLowerCase() === second.toLocaleLowerCase()) {
            setError("duplicateNames");
            elements.playerTwo.focus();
            return null;
        }
        names.push(second);
    }
    return names;
}

function getRules() {
    let rules;
    if (elements.difficulty.value === "custom") {
        const min = Number(elements.customMin.value);
        const max = Number(elements.customMax.value);
        const attempts = Number(elements.customAttempts.value);

        if (
            !Number.isInteger(min) ||
            !Number.isInteger(max) ||
            min < 1 ||
            max <= min ||
            max > 1000000 ||
            max - min + 1 > MAX_RANGE_SIZE
        ) {
            setError("invalidRange");
            return null;
        }
        if (!Number.isInteger(attempts) || attempts < 1 || attempts > 100) {
            setError("invalidAttempts");
            return null;
        }
        rules = { min, max, attempts, multiplier: 1 };
    } else {
        rules = { ...presets[elements.difficulty.value] };
    }

    const timerSeconds = elements.timerEnabled.checked ? Number(elements.timerSeconds.value) : 0;
    if (timerSeconds && (!Number.isInteger(timerSeconds) || timerSeconds < 5 || timerSeconds > 300)) {
        setError("invalidTimer");
        return null;
    }
    return { ...rules, timerSeconds };
}

function startRound(event) {
    event.preventDefault();
    clearError();

    const players = getPlayerNames();
    if (!players) {
        return;
    }
    const rules = getRules();
    if (!rules) {
        return;
    }

    beginRound(rules, players);
}

function getLocalDateKey(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

function getPreviousDateKey(dateKey) {
    const [year, month, day] = dateKey.split("-").map(Number);
    return getLocalDateKey(new Date(year, month - 1, day - 1));
}

function getDailyAnswer(dateKey) {
    // 以本地日期產生固定答案，確保同一天重新開啟遊戲時仍是相同挑戰。
    let hash = 2166136261;
    const seed = `guess-number:${dateKey}`;
    for (let index = 0; index < seed.length; index++) {
        hash = Math.imul(hash ^ seed.charCodeAt(index), 16777619);
    }
    return (hash >>> 0) % 100 + 1;
}

function startDailyChallenge() {
    if (round && round.active) {
        return;
    }

    const challengeDate = getLocalDateKey();
    if (stats.daily.lastAttemptDate === challengeDate) {
        renderDailyChallenge();
        return;
    }

    clearError();
    const player = elements.playerOne.value.trim();
    if (!player) {
        setError("missingName");
        elements.playerOne.focus();
        return;
    }

    beginRound(
        { min: 1, max: 100, attempts: 7, multiplier: 2, timerSeconds: 0 },
        [player],
        challengeDate
    );
    stats.daily.lastAttemptDate = challengeDate;
    // 開始前先保存今日已使用狀態，避免重新整理後再次取得挑戰機會。
    saveStats();
}

function beginRound(rules, players, dailyDate = null) {
    stopClock();
    currentPlayers = players;
    currentNote = null;
    round = {
        active: true,
        answer: dailyDate
            ? getDailyAnswer(dailyDate)
            : Math.floor(Math.random() * (rules.max - rules.min + 1)) + rules.min,
        rules,
        players,
        attempts: 0,
        turns: 0,
        hintsLeft: dailyDate ? 0 : 2,
        remainingSeconds: rules.timerSeconds,
        currentMin: rules.min,
        currentMax: rules.max,
        possibleAnswers: Array.from(
            { length: rules.max - rules.min + 1 },
            (_, index) => rules.min + index
        ),
        dailyDate,
        history: []
    };

    elements.readyState.hidden = true;
    elements.playArea.hidden = false;
    elements.setupForm.hidden = true;
    elements.guessForm.hidden = false;
    elements.hintButton.hidden = Boolean(dailyDate);
    elements.roundStatus.dataset.state = "active";
    elements.roundStatus.textContent = text("statusActive");
    delete elements.playArea.dataset.outcome;
    elements.hintCount.textContent = String(round.hintsLeft);
    elements.attemptsValue.textContent = `0 / ${rules.attempts}`;
    elements.timerReadout.hidden = !rules.timerSeconds;
    elements.timerReadout.classList.remove("is-low");
    elements.history.replaceChildren();
    elements.historyCount.textContent = "0";
    elements.attemptsNote.textContent = "";
    elements.guessInput.value = "";
    elements.startLabel.textContent = text("startGame");
    elements.startButton.hidden = true;
    setSetupLocked(true);
    setFeedback("makeGuess");
    renderRange();
    renderDailyChallenge();
    renderHistory();
    beginTurn();
}

function beginTurn() {
    if (!round || !round.active) {
        return;
    }
    const player = round.players[round.turns % round.players.length];
    renderTurn();
    elements.guessInput.value = "";
    elements.guessInput.disabled = false;
    elements.guessButton.disabled = false;
    elements.hintButton.disabled = round.hintsLeft === 0;

    if (round.rules.timerSeconds) {
        round.remainingSeconds = round.rules.timerSeconds;
        renderTimer();
        clock = window.setInterval(() => {
            round.remainingSeconds = Math.max(0, round.remainingSeconds - 1);
            renderTimer();
            if (round.remainingSeconds <= 0) {
                stopClock();
                handleTimeout();
            }
        }, 1000);
    } else {
        elements.timerReadout.hidden = true;
    }
    elements.turnPrompt.textContent = text("turnPrompt", { name: player });
}

function renderTurn() {
    if (!round) {
        return;
    }
    const player = round.players[round.turns % round.players.length];
    elements.turnIndex.textContent = String(round.turns + 1).padStart(2, "0");
    elements.turnPrompt.textContent = text("turnPrompt", { name: player });
    elements.attemptsValue.textContent = `${round.attempts} / ${round.rules.attempts}`;
    elements.hintCount.textContent = String(round.hintsLeft);
    elements.hintButton.disabled = !round.active || round.hintsLeft === 0;
    renderDailyChallenge();
}

function renderRange() {
    if (!round) {
        return;
    }

    const total = round.rules.max - round.rules.min + 1;
    // 統計實際候選答案，而非只計算區間寬度，才能反映奇偶提示的篩選結果。
    const remaining = round.possibleAnswers.length;
    const count = remaining.toLocaleString(language === "zh" ? "zh-TW" : "en-US");
    const percentage = Math.max(2, Math.min(100, (remaining / total) * 100));

    elements.rangeValue.textContent = text("rangeTo", {
        min: round.currentMin,
        max: round.currentMax
    });
    elements.remainingCount.textContent = text("remainingCount", { count });
    elements.rangeMeterFill.style.width = `${percentage}%`;
    elements.guessInput.min = String(round.currentMin);
    elements.guessInput.max = String(round.currentMax);
}

function renderTimer() {
    const seconds = round ? round.remainingSeconds : 0;
    elements.timerValue.textContent = `${seconds}s`;
    elements.timerReadout.classList.toggle("is-low", seconds <= 5);
}

function stopClock() {
    if (clock !== null) {
        window.clearInterval(clock);
        clock = null;
    }
}

function addHistory(value, resultKey) {
    round.history.unshift({ value, resultKey });
    round.history = round.history.slice(0, 8);
    renderHistory();
}

function renderHistory() {
    if (!elements.history) {
        return;
    }
    elements.history.replaceChildren();
    if (!round || round.history.length === 0) {
        const empty = document.createElement("li");
        empty.className = "history-empty";
        empty.textContent = text("emptyHistory");
        elements.history.append(empty);
        elements.historyCount.textContent = "0";
        return;
    }

    elements.historyCount.textContent = String(round.history.length);
    for (const entry of round.history) {
        const item = document.createElement("li");
        item.dataset.result = entry.resultKey;
        const guess = document.createElement("span");
        guess.textContent = String(entry.value);
        const result = document.createElement("span");
        result.className = "history-result";
        result.textContent = entry.resultKey === "timeout"
            ? ""
            : text(`history${entry.resultKey[0].toUpperCase()}${entry.resultKey.slice(1)}`);
        item.append(guess, result);
        elements.history.append(item);
    }
}

function submitGuess(event) {
    event.preventDefault();
    if (!round || !round.active) {
        return;
    }

    const rawGuess = elements.guessInput.value.trim();
    const guess = Number(rawGuess);
    if (
        rawGuess === "" ||
        !Number.isInteger(guess) ||
        guess < round.currentMin ||
        guess > round.currentMax
    ) {
        setFeedback("validRange", { min: round.currentMin, max: round.currentMax }, "error");
        elements.guessInput.focus();
        return;
    }

    stopClock();
    const player = round.players[round.turns % round.players.length];
    round.attempts++;
    addHistory(guess, guess === round.answer ? "correct" : guess < round.answer ? "low" : "high");
    elements.attemptsValue.textContent = `${round.attempts} / ${round.rules.attempts}`;

    if (guess === round.answer) {
        finishRound(player, Math.floor(round.remainingSeconds));
        return;
    }

    setFeedback(guess < round.answer ? "tooLow" : "tooHigh");
    if (guess < round.answer) {
        round.currentMin = guess + 1;
        round.possibleAnswers = round.possibleAnswers.filter((answer) => answer > guess);
    } else {
        round.currentMax = guess - 1;
        round.possibleAnswers = round.possibleAnswers.filter((answer) => answer < guess);
    }
    renderRange();
    moveToNextTurn();
}

function handleTimeout() {
    if (!round || !round.active) {
        return;
    }
    round.attempts++;
    addHistory("", "timeout");
    elements.attemptsValue.textContent = `${round.attempts} / ${round.rules.attempts}`;
    setFeedback("timeout", {}, "error");
    moveToNextTurn();
}

function moveToNextTurn() {
    if (round.attempts >= round.rules.attempts) {
        finishRound(null, 0);
        return;
    }
    round.turns++;
    renderTurn();
    beginTurn();
}

function useHint() {
    if (!round || !round.active) {
        return;
    }
    if (round.hintsLeft === 0) {
        setFeedback("hintsUsed", {}, "error");
        return;
    }

    stopClock();
    round.hintsLeft--;
    const midpoint = Math.floor((round.currentMin + round.currentMax) / 2);
    let hintKey;
    let values = {};
    if (round.hintsLeft === 1) {
        hintKey = round.answer % 2 === 0 ? "hintEven" : "hintOdd";
        const answerIsEven = hintKey === "hintEven";
        round.possibleAnswers = round.possibleAnswers.filter((answer) => answer % 2 === (answerIsEven ? 0 : 1));
    } else {
        hintKey = round.answer <= midpoint ? "hintBelow" : "hintAbove";
        values = { midpoint };
        if (hintKey === "hintBelow") {
            round.currentMax = midpoint;
            round.possibleAnswers = round.possibleAnswers.filter((answer) => answer <= midpoint);
        } else {
            round.currentMin = midpoint + 1;
            round.possibleAnswers = round.possibleAnswers.filter((answer) => answer > midpoint);
        }
    }
    renderRange();
    setFeedback(hintKey, values);
    elements.hintCount.textContent = String(round.hintsLeft);
    elements.hintButton.disabled = round.hintsLeft === 0;
    setNote("hintsRemaining", { count: round.hintsLeft });

    if (round.players.length > 1) {
        round.turns++;
        renderTurn();
    }
    beginTurn();
}

function getStreak(name) {
    const existing = stats.streaks.find((entry) => entry.name.toLowerCase() === name.toLowerCase());
    return existing ? existing.count : 0;
}

function setStreak(name, count) {
    const existing = stats.streaks.find((entry) => entry.name.toLowerCase() === name.toLowerCase());
    if (existing) {
        existing.name = name;
        existing.count = count;
    } else {
        stats.streaks.push({ name, count });
    }
}

function finishRound(winner, remainingSeconds) {
    if (!round || !round.active) {
        return;
    }
    stopClock();
    round.active = false;
    round.won = Boolean(winner);
    stats.rounds++;
    stats.totalGuesses += round.attempts;
    elements.setupForm.hidden = false;
    setSetupLocked(false);
    elements.startButton.hidden = false;
    elements.startLabel.textContent = text("playAgain");
    elements.guessForm.hidden = true;
    elements.hintButton.hidden = true;
    elements.timerReadout.hidden = true;
    elements.playArea.dataset.outcome = winner ? "won" : "lost";

    let dailyBonus = 0;
    if (round.dailyDate) {
        stats.daily.lastAttemptDate = round.dailyDate;
        if (winner) {
            const alreadyCompleted = stats.daily.lastCompletedDate === round.dailyDate;
            if (!alreadyCompleted) {
                // 只有前一天完成的挑戰才延續連勝，跳過日期後會重新從一天計算。
                stats.daily.streak = stats.daily.lastCompletedDate === getPreviousDateKey(round.dailyDate)
                    ? stats.daily.streak + 1
                    : 1;
                stats.daily.lastCompletedDate = round.dailyDate;
                stats.daily.bestStreak = Math.max(stats.daily.bestStreak, stats.daily.streak);
                dailyBonus = 250;
            }
        } else {
            stats.daily.streak = 0;
        }
    }

    if (winner) {
        stats.wins++;
        const previousStreak = getStreak(winner);
        const streakMultiplier = 1 + Math.min(previousStreak, 10) * 0.1;
        const baseScore = Math.max(100, (round.rules.attempts - round.attempts + 1) * 100);
        const timeBonus = round.rules.timerSeconds ? remainingSeconds * 10 : 0;
        const score = Math.round(baseScore * round.rules.multiplier * streakMultiplier) + timeBonus + dailyBonus;
        setStreak(winner, previousStreak + 1);
        for (const player of round.players) {
            if (player.toLowerCase() !== winner.toLowerCase()) {
                setStreak(player, 0);
            }
        }

        if (score > stats.bestScore) {
            stats.bestScore = score;
            stats.bestName = winner;
        }
        stats.leaderboard.push({
            name: winner,
            score,
            mode: round.players.length === 1 ? "solo" : "versus",
            attempts: round.attempts,
            date: new Date().toISOString()
        });
        stats.leaderboard.sort((a, b) => b.score - a.score || a.attempts - b.attempts);
        stats.leaderboard = stats.leaderboard.slice(0, 10);
        setFeedback(
            round.players.length === 1 ? "wonSolo" : "wonVersus",
            { name: winner, answer: round.answer },
            "success"
        );
        elements.roundStatus.dataset.state = "won";
        elements.roundStatus.textContent = text("statusWon");
        setNote(
            round.dailyDate ? "dailyScore" : "score",
            round.dailyDate
                ? {
                    name: winner,
                    score,
                    multiplier: streakMultiplier.toFixed(1),
                    bonus: dailyBonus
                }
                : {
                    name: winner,
                    score,
                    multiplier: streakMultiplier.toFixed(1)
                }
        );
    } else {
        for (const player of round.players) {
            setStreak(player, 0);
        }
        setFeedback("lost", { answer: round.answer }, "error");
        elements.roundStatus.dataset.state = "lost";
        elements.roundStatus.textContent = text("statusLost");
        setNote(null);
    }

    renderStats();
    renderLeaderboard();
    renderDailyChallenge();
    saveStats();
}

function saveStats() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
    } catch (error) {
        console.error(error);
        setFeedback("saveError", {}, "error");
    }
}

function renderStats() {
    elements.statRounds.textContent = String(stats.rounds);
    elements.statWins.textContent = String(stats.wins);
    const winRate = stats.rounds === 0 ? 0 : Math.round((stats.wins / stats.rounds) * 100);
    elements.statWinRate.textContent = `${winRate}%`;
    elements.statBestScore.textContent = String(stats.bestScore);

    const players = currentPlayers.length
        ? currentPlayers
        : [elements.playerOne.value.trim()].filter(Boolean);
    const streaks = players
        .map((name) => ({ name, count: getStreak(name) }))
        .filter((entry) => entry.count > 0);
    elements.streakLine.textContent = streaks.length
        ? streaks.map((entry) => text("streak", entry)).join(" / ")
        : text("streakEmpty");
}

function renderLeaderboard() {
    elements.leaderboard.replaceChildren();
    const entries = stats.leaderboard.slice(0, 10);
    elements.leaderboardEmpty.hidden = entries.length > 0;

    for (const entry of entries) {
        const item = document.createElement("li");
        const name = document.createElement("span");
        const score = document.createElement("span");
        name.className = "leaderboard-name";
        score.className = "leaderboard-score";
        name.textContent = entry.name;
        score.textContent = text("boardScore", { score: entry.score });
        item.append(name, score);
        elements.leaderboard.append(item);
    }
}

function renderDailyChallenge() {
    const today = getLocalDateKey();
    const isDailyRound = Boolean(round && round.active && round.dailyDate);
    const anotherRoundActive = Boolean(round && round.active && !round.dailyDate);
    const attemptedToday = stats.daily.lastAttemptDate === today;
    const completedToday = stats.daily.lastCompletedDate === today;
    const yesterday = getPreviousDateKey(today);
    const currentStreak = stats.daily.lastCompletedDate === today ||
        (stats.daily.lastCompletedDate === yesterday && (isDailyRound || !attemptedToday))
        ? stats.daily.streak
        : 0;

    elements.dailyStreak.textContent = text("dailyStreak", {
        count: currentStreak,
        unit: currentStreak === 1 ? "day" : "days"
    });
    elements.dailyChallenge.dataset.state = isDailyRound
        ? "active"
        : completedToday
            ? "complete"
            : attemptedToday
                ? "ended"
                : "ready";

    if (isDailyRound) {
        elements.dailyStatus.textContent = text("dailyActive", {
            attempts: round.attempts,
            limit: round.rules.attempts
        });
        elements.dailyButtonLabel.textContent = text("dailyInProgress");
        elements.dailyButton.disabled = true;
    } else if (anotherRoundActive) {
        elements.dailyStatus.textContent = text("dailyRoundInProgress");
        elements.dailyButtonLabel.textContent = text("dailyRoundInProgressButton");
        elements.dailyButton.disabled = true;
    } else if (completedToday) {
        elements.dailyStatus.textContent = text("dailyWon", { count: currentStreak });
        elements.dailyButtonLabel.textContent = text("dailyDoneButton");
        elements.dailyButton.disabled = true;
    } else if (attemptedToday) {
        elements.dailyStatus.textContent = text("dailyLost", { answer: getDailyAnswer(today) });
        elements.dailyButtonLabel.textContent = text("dailyDoneButton");
        elements.dailyButton.disabled = true;
    } else {
        elements.dailyStatus.textContent = text("dailyReady");
        elements.dailyButtonLabel.textContent = text("dailyStart");
        elements.dailyButton.disabled = false;
    }

    const milestones = [
        { count: 3, key: "dailyBadge3" },
        { count: 7, key: "dailyBadge7" },
        { count: 14, key: "dailyBadge14" },
        { count: 30, key: "dailyBadge30" }
    ];
    const nextMilestone = milestones.find((milestone) => stats.daily.bestStreak < milestone.count);
    if (nextMilestone) {
        elements.dailyBadge.textContent = text("dailyBadgeProgress", {
            count: nextMilestone.count - stats.daily.bestStreak,
            badge: text(nextMilestone.key)
        });
    } else {
        elements.dailyBadge.textContent = text("dailyBadgeEarned", {
            badge: text(milestones[milestones.length - 1].key)
        });
    }
}

elements.language.addEventListener("click", () => {
    language = language === "zh" ? "en" : "zh";
    updateLanguage();
});

initializeDropdown(dropdowns[0]);
initializeDropdown(dropdowns[1]);
elements.mode.addEventListener("change", () => {
    updateSetupVisibility();
    syncDropdown(dropdowns[0]);
});
elements.difficulty.addEventListener("change", () => {
    updateSetupVisibility();
    syncDropdown(dropdowns[1]);
});
elements.timerEnabled.addEventListener("change", updateSetupVisibility);
elements.setupForm.addEventListener("submit", startRound);
elements.guessForm.addEventListener("submit", submitGuess);
elements.hintButton.addEventListener("click", useHint);
elements.dailyButton.addEventListener("click", startDailyChallenge);

document.addEventListener("pointerdown", (event) => {
    if (!event.target.closest("[data-dropdown]")) {
        dropdowns.forEach((dropdown) => closeDropdown(dropdown));
    }
});

updateLanguage();
updateSetupVisibility();
renderStats();
renderLeaderboard();
renderDailyChallenge();

if (storageWarning) {
    setFeedback(storageWarning, {}, "error");
} else if (!("localStorage" in window)) {
    setFeedback("unavailableStorage", {}, "error");
}

if ("serviceWorker" in navigator && window.isSecureContext && location.protocol !== "file:") {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./service-worker.js").catch((error) => {
            console.error("Service worker registration failed:", error);
        });
    });
}
