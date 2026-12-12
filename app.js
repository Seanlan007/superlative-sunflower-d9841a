// localStorage 使用固定鍵名保存玩家統計；更新資料結構時可藉由版本名稱區分舊資料。
const STORAGE_KEY = "number-guess-web-stats-v1";

// 自訂模式限制最大總數量，避免產生過大的可能答案陣列並耗用大量記憑體。
const MAX_RANGE_SIZE = 1000000;

// COPY 集中保存中英文介面文字。各處都透過 text() 取得內容，
// 不直接在 DOM 中寫死文字，切換語言時才能一次更新整個介面。
const COPY = {
    zh: {
        brandName: "猜數字",
        brandCaption: "猜數字遊戲",
        brandAriaLabel: "猜數字首頁",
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
        defaultPlayerOne: "玩家一",
        defaultPlayerTwo: "玩家二",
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
        milestoneTitle: "里程碑達成",
        milestoneMessage: "你解鎖了新徽章。",
        dismissMilestone: "關閉里程碑提示",
        rangeLabel: "答案範圍",
        remainingRange: "剩餘範圍",
        remainingCount: "還有 {count} 個可能答案",
        attemptsLabel: "已猜次數",
        timerLabel: "剩餘時間",
        makeGuess: "輸入一個數字開始猜測。",
        playAreaAriaLabel: "遊戲區",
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
        languageButton: "English",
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
        sidePanelAriaLabel: "遊戲資訊",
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
        brandAriaLabel: "Number Guess home",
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
        defaultPlayerOne: "Player One",
        defaultPlayerTwo: "Player Two",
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
        milestoneTitle: "Milestone reached",
        milestoneMessage: "You unlocked a new badge.",
        dismissMilestone: "Dismiss milestone notification",
        rangeLabel: "Number range",
        remainingRange: "Remaining range",
        remainingCount: "{count} possible answers left",
        attemptsLabel: "Guesses used",
        timerLabel: "Time left",
        makeGuess: "Enter a number to make your first guess.",
        playAreaAriaLabel: "Game area",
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
        sidePanelAriaLabel: "Game information",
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

// 預設難度：每個設定包含初始範圍、猜測上限與分數倍率。
const presets = {
    easy: { min: 1, max: 50, attempts: 10, multiplier: 1 },
    normal: { min: 1, max: 100, attempts: 7, multiplier: 1.5 },
    hard: { min: 1, max: 200, attempts: 6, multiplier: 2 }
};

// 每日連勝里程碑。達成新最高連勝時，只會由這份清單觸發一次提示。
const DAILY_MILESTONES = [
    { count: 3, key: "dailyBadge3" },
    { count: 7, key: "dailyBadge7" },
    { count: 14, key: "dailyBadge14" },
    { count: 30, key: "dailyBadge30" }
];

// $ 是簡短的單一元素選擇器；只負責取得第一個符合條件的元素。
const $ = (selector) => document.querySelector(selector);

// elements 集中保存頁面會使用的 DOM 節點，後續程式只需維護這份參照，
// 不必在每個函式內重複呼叫 document.querySelector。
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
    milestoneToast: $("#milestone-toast"),
    milestoneName: $("#milestone-name"),
    milestoneDismiss: $("#milestone-dismiss"),
    dailyButton: $("#daily-button"),
    dailyButtonLabel: $("#daily-button-label"),
    remainingCount: $("#remaining-count"),
    rangeMeterFill: $("#range-meter-fill")
};

// dropdowns 描述自訂下拉選單：原生 select 保存實際值，
// 自訂按鈕與選項清單負責顯示畫面和鍵盤操作。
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

let language = "zh"; // 目前介面語言；初始化時預設為繁體中文。
let clock = null; // 目前回合的計時器識別碼；沒有計時時為 null。
let round = null; // 目前進行中的回合資料，尚未開始時為 null。
let currentPlayers = []; // 統計區正在顯示連勝資訊的玩家名稱。
let currentFeedback = null; // 儲存目前提示內容，以便語言切換時重新翻譯。
let currentNote = null; // 儲存目前附註內容，用於切換語言後更新文字。
let currentSetupError = null; // 儲存目前設定錯誤，以便切換語言時保留訊息。
let storageWarning = null; // localStorage 載入或驗證失敗時的通用提示鍵。
let milestoneKey = null; // 目前顯示中的里程碑文字鍵。
let milestoneToastTimer = null; // 自動隱藏里程碑提示的計時器。
let milestoneHideTimer = null; // 提示淡出動畫結束後真正隱藏元素的計時器。

function updateAccessibleLabels(root, translate) {
    root.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
        element.setAttribute("aria-label", translate(element.dataset.i18nAriaLabel));
    });
}

function updateDefaultPlayerNames(previousLanguage, nextLanguage) {
    for (const [input, key] of [
        [elements.playerOne, "defaultPlayerOne"],
        [elements.playerTwo, "defaultPlayerTwo"]
    ]) {
        if (input.value === COPY[previousLanguage][key]) {
            input.value = COPY[nextLanguage][key];
        }
    }
}

// 建立一份全新統計資料；每次讀不到紀錄或舊資料格式無效時使用。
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
            bestStreak: 0,
            activeRound: null
        }
    };
}

function isNonNegativeInteger(value) {
    // localStorage 可能保存任意資料，因此這裡以型別與範圍驗證統計數字。
    return Number.isInteger(value) && value >= 0;
}

function isDateKey(value) {
    return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value);
}

function isValidActiveDailyRound(value) {
    // 只允許正在進行且符合每日規則的回合被還原；
    // 歷史紀錄數量必須與已猜次數一致，可避免損壞資料被繼續使用。
    if (
        !value ||
        typeof value !== "object" ||
        Array.isArray(value) ||
        !isDateKey(value.date) ||
        typeof value.player !== "string" ||
        value.player.trim() === "" ||
        !isNonNegativeInteger(value.attempts) ||
        value.attempts >= 7 ||
        !Number.isInteger(value.currentMin) ||
        !Number.isInteger(value.currentMax) ||
        value.currentMin < 1 ||
        value.currentMax > 100 ||
        value.currentMax < value.currentMin ||
        !Array.isArray(value.history) ||
        value.history.length !== value.attempts
    ) {
        return false;
    }

    // 逐筆重算猜測後的上下界，確保儲存的範圍與歷史線索一致。
    // 同時接受舊版最新優先格式與新版時間順序格式，避免升級時遺失進度。
    const historyMatchesRange = (entries) => {
        let currentMin = 1;
        let currentMax = 100;
        for (const entry of entries) {
            if (
                !entry ||
                typeof entry !== "object" ||
                (entry.resultKey !== "timeout" &&
                    (!Number.isInteger(entry.value) ||
                        entry.value < currentMin ||
                        entry.value > currentMax ||
                        (entry.resultKey !== "low" && entry.resultKey !== "high"))) ||
                (entry.resultKey === "timeout" && entry.value !== "")
            ) {
                return false;
            }
            if (entry.resultKey === "timeout") {
                continue;
            }
            if (entry.resultKey === "low") {
                currentMin = entry.value + 1;
            } else {
                currentMax = entry.value - 1;
            }
        }
        return currentMin === value.currentMin && currentMax === value.currentMax;
    };

    return historyMatchesRange(value.history) ||
        historyMatchesRange([...value.history].reverse());
}

function loadStats() {
    // 所有讀取與解析都可能失敗；呼叫端會捕捉例外並改用空白統計。
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
        return emptyStats();
    }

    const data = JSON.parse(raw);
    if (
        !data ||
        !isNonNegativeInteger(data.rounds) ||
        !isNonNegativeInteger(data.wins) ||
        data.wins > data.rounds ||
        !isNonNegativeInteger(data.totalGuesses) ||
        !isNonNegativeInteger(data.bestScore) ||
        (data.bestName !== undefined && typeof data.bestName !== "string") ||
        !Array.isArray(data.leaderboard) ||
        !data.leaderboard.every((entry) =>
            entry &&
            typeof entry === "object" &&
            typeof entry.name === "string" &&
            entry.name.trim() !== "" &&
            isNonNegativeInteger(entry.score) &&
            isNonNegativeInteger(entry.attempts) &&
            entry.attempts > 0 &&
            (entry.mode === "solo" || entry.mode === "versus") &&
            typeof entry.date === "string"
        ) ||
        !Array.isArray(data.streaks) ||
        !data.streaks.every((entry) =>
            entry &&
            typeof entry === "object" &&
            typeof entry.name === "string" &&
            entry.name.trim() !== "" &&
            isNonNegativeInteger(entry.count)
        )
    ) {
        throw new Error("Invalid saved game data.");
    }
    if (
        data.daily !== undefined &&
        (!data.daily || typeof data.daily !== "object" || Array.isArray(data.daily))
    ) {
        throw new Error("Invalid saved daily challenge data.");
    }
    const savedDaily = data.daily || {};
    const activeDailyRound = savedDaily.activeRound === undefined ? null : savedDaily.activeRound;
    if (
        (savedDaily.lastAttemptDate !== undefined &&
            savedDaily.lastAttemptDate !== "" &&
            !isDateKey(savedDaily.lastAttemptDate)) ||
        (savedDaily.lastCompletedDate !== undefined &&
            savedDaily.lastCompletedDate !== "" &&
            !isDateKey(savedDaily.lastCompletedDate)) ||
        (savedDaily.streak !== undefined && !isNonNegativeInteger(savedDaily.streak)) ||
        (savedDaily.bestStreak !== undefined && !isNonNegativeInteger(savedDaily.bestStreak)) ||
        (activeDailyRound !== null &&
            (!isValidActiveDailyRound(activeDailyRound) ||
                activeDailyRound.date !== savedDaily.lastAttemptDate))
    ) {
        throw new Error("Invalid saved daily challenge data.");
    }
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
                : 0,
            activeRound: activeDailyRound
        }
    };
    return restored;
}

let stats;
try {
    stats = loadStats();
} catch (error) {
    // 儲存資料損毀時不阻擋遊戲啟動，僅記錄錯誤並在介面提示。
    console.error(error);
    stats = emptyStats();
    storageWarning = "loadError";
}

function text(key, values = {}) {
    // 從目前語言取得模板，再逐一把 {名稱} 佔位符替換為實際值。
    let result = COPY[language][key];
    for (const [name, value] of Object.entries(values)) {
        result = result.split(`{${name}}`).join(String(value));
    }
    return result;
}

function showMilestoneToast(key) {
    // 顯示里程碑時先清除舊計時，避免前一個提示提早或延後隱藏。
    milestoneKey = key;
    elements.milestoneName.textContent = text(key);
    elements.milestoneToast.hidden = false;
    window.clearTimeout(milestoneHideTimer);
    elements.milestoneToast.classList.remove("is-visible");
    window.requestAnimationFrame(() => {
        if (!elements.milestoneToast.hidden) {
            elements.milestoneToast.classList.add("is-visible");
        }
    });
    window.clearTimeout(milestoneToastTimer);
    milestoneToastTimer = window.setTimeout(hideMilestoneToast, 6000);
}

function hideMilestoneToast() {
    window.clearTimeout(milestoneToastTimer);
    window.clearTimeout(milestoneHideTimer);
    milestoneToastTimer = null;
    milestoneKey = null;
    elements.milestoneToast.classList.remove("is-visible");
    milestoneHideTimer = window.setTimeout(() => {
        if (!elements.milestoneToast.classList.contains("is-visible")) {
            elements.milestoneToast.hidden = true;
        }
    }, 240);
}

function setFeedback(key, values = {}, kind = "") {
    // feedback 不只更新畫面，也保存資料供 updateLanguage() 切換語言時重譯。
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
    // 回合開始後暫時鎖定設定欄位，避免遊戲進行中改變規則。
    for (const control of elements.setupForm.querySelectorAll("input, select, button")) {
        control.disabled = locked;
    }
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
    updateAccessibleLabels(document, text);
    syncDropdowns();

    elements.language.textContent = text("languageButton");
    elements.language.setAttribute("aria-label", text("languageToggle"));
    elements.milestoneDismiss.setAttribute("aria-label", text("dismissMilestone"));
    if (milestoneKey) {
        elements.milestoneName.textContent = text(milestoneKey);
    }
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
    // 雙人模式、自訂難度與計時模式只在相關選項啟用時顯示對應欄位。
    elements.playerTwoField.hidden = elements.mode.value !== "versus";
    elements.customFields.hidden = elements.difficulty.value !== "custom";
    elements.timerSecondsField.hidden = !elements.timerEnabled.checked;
}

function syncDropdown(dropdown) {
    // 將隱藏的原生 select 目前值同步到畫面上的自訂下拉文字，
    // 同時更新每個選項的 aria-selected 狀態供輔助工具使用。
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
    // 關閉時同時設定視覺狀態、無障礙屬性與 inert，
    // 可確保選項不再接收滑鼠或鍵盤操作。
    dropdown.trigger.setAttribute("aria-expanded", "false");
    dropdown.menu.setAttribute("aria-hidden", "true");
    dropdown.menu.dataset.open = "false";
    dropdown.menu.inert = true;
    if (returnFocus) {
        dropdown.trigger.focus();
    }
}

function openDropdown(dropdown, focusIndex = null) {
    // 開啟前先關閉其他下拉選單，確保頁面一次只會展開一個選項清單。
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
    // 分別處理觸發按鈕與選項兩種焦點：
    // 前者負責展開清單，後者負責移動、選取與關閉。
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
    // 為自訂下拉綁定滑鼠與鍵盤操作；原生 select 仍保留以同步實際設定值。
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
    // 玩家名稱驗證會直接移動焦點並顯示對應錯誤，方便使用者立即修正。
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
    // 規則來源有預設難度與自訂難度兩種；
    // 無論來源為何，都會最後統一附加計時設定。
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
    // 使用本地年月日而非 toISOString()，避免時區讓午夜附近的日期提前一天。
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

function getPreviousDateKey(dateKey) {
    // 從安全格式的日期字串建立前一天；使用本地時間可正確處理日光節約等情況。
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
    persistDailyRound();
}

function beginRound(rules, players, dailyDate = null) {
    // 開始新回合前先停止舊計時器，並重建答案、範圍、猜測紀錄與回合狀態。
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
        timerDeadline: null,
        currentMin: rules.min,
        currentMax: rules.max,
        requiredParity: null,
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
    elements.timerReadout.hidden = !rules.timerSeconds;
    elements.timerReadout.classList.remove("is-low");
    elements.attemptsNote.textContent = "";
    elements.guessInput.value = "";
    elements.startLabel.textContent = text("startGame");
    elements.startButton.hidden = true;
    setSetupLocked(true);
    setFeedback("makeGuess");
    renderRange();
    renderHistory();
    beginTurn();
}

function beginTurn(preserveTimer = false) {
    // 每位輪流玩家開始一回合時重置輸入與計時，但可以保留提示操作後的剩餘時間。
    if (!round || !round.active) {
        return;
    }
    renderTurn();
    elements.guessInput.value = "";
    elements.guessInput.disabled = false;
    elements.guessButton.disabled = false;

    if (round.rules.timerSeconds) {
        if (!preserveTimer) {
            round.remainingSeconds = round.rules.timerSeconds;
        }
        round.timerDeadline = Date.now() + round.remainingSeconds * 1000;
        renderTimer();
        clock = window.setInterval(refreshTimer, 1000);
    } else {
        elements.timerReadout.hidden = true;
    }
}

function persistDailyRound() {
    // 每次有效猜測後保存每日回合的必要狀態；
    // 完成或達到猜測上限時不再保存，以免重新整理後誤以為回合仍可繼續。
    if (!round || !round.dailyDate || round.attempts >= round.rules.attempts) {
        return;
    }

    stats.daily.activeRound = {
        date: round.dailyDate,
        player: round.players[0],
        attempts: round.attempts,
        currentMin: round.currentMin,
        currentMax: round.currentMax,
        // 儲存猜測順序時使用時間順序，還原時再反轉給畫面用的最新優先清單。
        history: [...round.history].reverse().map(({ value, resultKey }) => ({ value, resultKey }))
    };
    saveStats();
}

function restoreDailyRound() {
    // 頁面重新載入時還原今天未完成的每日挑戰。
    // 若本機紀錄是過去日期，則清除進度並依情況重置連勝。
    const activeDailyRound = stats.daily.activeRound;
    if (!activeDailyRound) {
        return;
    }

    const today = getLocalDateKey();
    if (activeDailyRound.date !== today) {
        stats.daily.activeRound = null;
        if (activeDailyRound.date < today) {
            stats.daily.streak = 0;
        }
        saveStats();
        renderStats();
        renderDailyChallenge();
        return;
    }

    beginRound(
        { min: 1, max: 100, attempts: 7, multiplier: 2, timerSeconds: 0 },
        [activeDailyRound.player],
        activeDailyRound.date
    );
    // 舊版紀錄以最新優先保存；新版以時間順序保存。
    // 先重算哪種順序能對應目前上下界，再轉回畫面使用的最新優先格式。
    const historyMatchesRange = (entries) => {
        let currentMin = 1;
        let currentMax = 100;
        for (const entry of entries) {
            if (entry.resultKey === "timeout") {
                continue;
            }
            if (entry.resultKey === "low") {
                currentMin = entry.value + 1;
            } else {
                currentMax = entry.value - 1;
            }
        }
        return currentMin === activeDailyRound.currentMin &&
            currentMax === activeDailyRound.currentMax;
    };
    const chronologicalHistory = historyMatchesRange(activeDailyRound.history)
        ? activeDailyRound.history
        : [...activeDailyRound.history].reverse();
    round.attempts = activeDailyRound.attempts;
    round.turns = activeDailyRound.attempts;
    round.currentMin = activeDailyRound.currentMin;
    round.currentMax = activeDailyRound.currentMax;
    round.history = chronologicalHistory.map((entry) => ({ ...entry })).reverse();
    elements.attemptsValue.textContent = `${round.attempts} / ${round.rules.attempts}`;
    setFeedback("makeGuess");
    renderRange();
    renderHistory();
    renderTurn();
}

function renderTurn() {
    // 依 turns 取餘數決定輪到哪位玩家；單人模式永遠只會取得唯一玩家。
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

function countPossibleAnswers(min, max, requiredParity) {
    if (requiredParity === null) {
        return max - min + 1;
    }

    const firstMatch = min + (min % 2 === requiredParity ? 0 : 1);
    return firstMatch > max ? 0 : Math.floor((max - firstMatch) / 2) + 1;
}

function renderRange() {
    if (!round) {
        return;
    }

    const total = round.rules.max - round.rules.min + 1;
    const remaining = countPossibleAnswers(
        round.currentMin,
        round.currentMax,
        round.requiredParity
    );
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
    const seconds = round ? Math.ceil(round.remainingSeconds) : 0;
    elements.timerValue.textContent = `${seconds}s`;
    elements.timerReadout.classList.toggle("is-low", seconds <= 5);
}

function getRemainingSeconds(deadline, now = Date.now()) {
    return Math.max(0, (deadline - now) / 1000);
}

function refreshTimer() {
    if (!round || !round.active || !round.rules.timerSeconds || round.timerDeadline === null) {
        return false;
    }

    round.remainingSeconds = getRemainingSeconds(round.timerDeadline);
    renderTimer();
    if (round.remainingSeconds <= 0) {
        stopClock();
        handleTimeout();
        return true;
    }
    return false;
}

function stopClock() {
    // 送出猜測、使用提示或結束回合前都會呼叫此函式，避免舊計時器持續觸發。
    if (clock !== null) {
        window.clearInterval(clock);
        clock = null;
    }
    if (round) {
        round.timerDeadline = null;
    }
}

function addHistory(value, resultKey) {
    // 新紀錄放到陣列最前方，再限制最多保留八筆，畫面呈現最近事件優先。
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
        result.textContent = text(`history${entry.resultKey[0].toUpperCase()}${entry.resultKey.slice(1)}`);
        item.append(guess, result);
        elements.history.append(item);
    }
}

function submitGuess(event) {
    // 驗證後才計入次數；任何空值、非整數或超出目前範圍的輸入都視為無效。
    event.preventDefault();
    if (!round || !round.active) {
        return;
    }
    if (round.rules.timerSeconds && refreshTimer()) {
        return;
    }
    // 計時零秒時不得搶在計時區間處理函式前送出有效猜測。
    if (round.rules.timerSeconds && round.remainingSeconds <= 0) {
        stopClock();
        handleTimeout();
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
    // 猜對時先記錄結果再結算分數；猜錯時縮小下界或上界並進入下一位玩家。
    addHistory(guess, guess === round.answer ? "correct" : guess < round.answer ? "low" : "high");
    elements.attemptsValue.textContent = `${round.attempts} / ${round.rules.attempts}`;

    if (guess === round.answer) {
        finishRound(player, Math.floor(round.remainingSeconds));
        return;
    }

    setFeedback(guess < round.answer ? "tooLow" : "tooHigh");
    if (guess < round.answer) {
        round.currentMin = guess + 1;
    } else {
        round.currentMax = guess - 1;
    }
    renderRange();
    persistDailyRound();
    moveToNextTurn();
}

function handleTimeout() {
    // 計時結束會消耗一次猜測，但不變更目前可猜範圍。
    if (!round || !round.active) {
        return;
    }
    round.attempts++;
    addHistory("", "timeout");
    elements.attemptsValue.textContent = `${round.attempts} / ${round.rules.attempts}`;
    setFeedback("timeout", {}, "error");
    persistDailyRound();
    moveToNextTurn();
}

function moveToNextTurn() {
    // 猜測次數到上限會結束回合，否則輪轉到下一位玩家並重新啟動計時。
    if (round.attempts >= round.rules.attempts) {
        finishRound(null, 0);
        return;
    }
    round.turns++;
    beginTurn();
}

function useHint() {
    // 提示不消耗猜測次數，但可能會縮小候選範圍。
    // 每局最多兩次：第一次提示奇偶，第二次提示中點左右區間。
    if (!round || !round.active) {
        return;
    }
    if (round.rules.timerSeconds && refreshTimer()) {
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
        round.requiredParity = round.answer % 2;
    } else {
        hintKey = round.answer <= midpoint ? "hintBelow" : "hintAbove";
        values = { midpoint };
        if (hintKey === "hintBelow") {
            round.currentMax = midpoint;
        } else {
            round.currentMin = midpoint + 1;
        }
    }
    renderRange();
    setFeedback(hintKey, values);
    elements.hintCount.textContent = String(round.hintsLeft);
    elements.hintButton.disabled = round.hintsLeft === 0;
    setNote("hintsRemaining", { count: round.hintsLeft });

    const preserveTimer = round.players.length === 1;
    if (!preserveTimer) {
        round.turns++;
    }
    beginTurn(preserveTimer);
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
    // 結算時先停止計時、更新完成局數，再處理每日連勝、分數與排行榜。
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
    let unlockedMilestone = null;
    if (round.dailyDate) {
        // 每日挑戰每天只領一次獎勵；連勝只會在連續兩天完成時累加。
        stats.daily.lastAttemptDate = round.dailyDate;
        stats.daily.activeRound = null;
        if (winner) {
            const alreadyCompleted = stats.daily.lastCompletedDate === round.dailyDate;
            if (!alreadyCompleted) {
                // 只有前一天完成的挑戰才延續連勝，跳過日期後會重新從一天計算。
                stats.daily.streak = stats.daily.lastCompletedDate === getPreviousDateKey(round.dailyDate)
                    ? stats.daily.streak + 1
                    : 1;
                stats.daily.lastCompletedDate = round.dailyDate;
                const previousBestStreak = stats.daily.bestStreak;
                stats.daily.bestStreak = Math.max(stats.daily.bestStreak, stats.daily.streak);
                unlockedMilestone = DAILY_MILESTONES.find((milestone) =>
                    previousBestStreak < milestone.count &&
                    stats.daily.bestStreak >= milestone.count
                ) || null;
                dailyBonus = 250;
            }
        } else {
            stats.daily.streak = 0;
        }
    }

    if (winner) {
        // 分數由剩餘猜測、難度倍率、連勝倍率與剩餘秒數綜合計算。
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
    if (unlockedMilestone) {
        showMilestoneToast(unlockedMilestone.key);
    }
}

function saveStats() {
    // 儲存失敗不應中斷遊戲流程，因此捕捉例外並在畫面顯示錯誤。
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
    // 每日卡片會依目前回合、今日是否已完成及今天是否已嘗試來決定狀態。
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

    const nextMilestone = DAILY_MILESTONES.find((milestone) => stats.daily.bestStreak < milestone.count);
    if (nextMilestone) {
        elements.dailyBadge.textContent = text("dailyBadgeProgress", {
            count: nextMilestone.count - stats.daily.bestStreak,
            badge: text(nextMilestone.key)
        });
    } else {
        elements.dailyBadge.textContent = text("dailyBadgeEarned", {
            badge: text(DAILY_MILESTONES[DAILY_MILESTONES.length - 1].key)
        });
    }
}

// 語言切換只改變目前語言旗標；updateLanguage() 負責更新所有會顯示文字的節點。
elements.language.addEventListener("click", () => {
    const previousLanguage = language;
    language = language === "zh" ? "en" : "zh";
    updateDefaultPlayerNames(previousLanguage, language);
    updateLanguage();
});

initializeDropdown(dropdowns[0]);
initializeDropdown(dropdowns[1]);
// 設定欄位變更時同步顯示相關欄位與自訂下拉文字。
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
elements.milestoneDismiss.addEventListener("click", hideMilestoneToast);

document.addEventListener("pointerdown", (event) => {
    // 點擊下拉選單以外的區域時關閉所有選單，提供常見的外部點擊行為。
    if (!event.target.closest("[data-dropdown]")) {
        dropdowns.forEach((dropdown) => closeDropdown(dropdown));
    }
});

document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
        refreshTimer();
    }
});

updateLanguage();
updateSetupVisibility();
renderStats();
renderLeaderboard();
renderDailyChallenge();

// 儲存資料載入失敗時優先顯示載入錯誤；瀏覽器不支援儲存時顯示替代提示。
if (storageWarning) {
    setFeedback(storageWarning, {}, "error");
} else if (!("localStorage" in window)) {
    setFeedback("unavailableStorage", {}, "error");
}

restoreDailyRound();

// Service Worker 只在安全且非本機檔案協定的環境註冊。
// 註冊失敗不影響一般遊戲操作，僅記錄錯誤供除錯。
if ("serviceWorker" in navigator && window.isSecureContext && location.protocol !== "file:") {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./service-worker.js").catch((error) => {
            console.error("Service worker registration failed:", error);
        });
    });
}
