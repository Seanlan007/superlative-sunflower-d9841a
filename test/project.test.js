const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const vm = require("node:vm");

// 測試檔位於 test/ 子目錄；所有專案資源都以專案根目錄作為相對基準讀取。
const projectDir = path.resolve(__dirname, "..");

// 瀏覽器程式與 Service Worker 不適合直接載入 Node，因此以 Node 的語法檢查器
// 分別解析目前 repo 內存在的入口。Netlify repo 不包含本機 CLI 版本，
// 所以 CLI 檔案只在完整專案副本存在時一併檢查。
test("all JavaScript entry points pass node syntax checks", () => {
    for (const fileName of ["app.js", "service-worker.js", "猜數字.js"]) {
        if (!fs.existsSync(path.join(projectDir, fileName))) {
            continue;
        }
        const result = spawnSync(process.execPath, ["--check", path.join(projectDir, fileName)], {
            encoding: "utf8"
        });
        assert.equal(result.status, 0, `${fileName}: ${result.stderr}`);
    }
});

// HTML 中的 ID 是 app.js 取得控制項的主要依據；重複 ID 會令選取器只找到
// 第一個元素，造成後續 DOM 更新落在錯誤的控制項上。
test("HTML element IDs are unique", () => {
    const html = fs.readFileSync(path.join(projectDir, "index.html"), "utf8");
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
    assert.equal(new Set(ids).size, ids.length);
});

// 圖示測試同時檢查設計線索、PNG 檔案格式及安裝平台所需尺寸，
// 並確認 Web App Manifest 確實引用 192px 和 512px 的圖示。
test("PWA and Apple icons contain the redesigned number-guess artwork", () => {
    const svg = fs.readFileSync(path.join(projectDir, "icons", "icon.svg"), "utf8");
    const html = fs.readFileSync(path.join(projectDir, "index.html"), "utf8");
    const manifest = JSON.parse(fs.readFileSync(path.join(projectDir, "manifest.webmanifest"), "utf8"));
    const worker = fs.readFileSync(path.join(projectDir, "service-worker.js"), "utf8");
    const iconSizes = [
        ["icon-192.png", 192],
        ["icon-512.png", 512],
        ["apple-touch-icon.png", 180]
    ];

    assert.match(svg, />1<\/text>/);
    assert.match(svg, />2<\/text>/);
    assert.match(svg, />3<\/text>/);
    assert.match(svg, /<circle cx="256" cy="292" r="156"/);
    for (const [fileName, size] of iconSizes) {
        const png = fs.readFileSync(path.join(projectDir, "icons", fileName));
        assert.equal(png.toString("hex", 0, 8), "89504e470d0a1a0a", `${fileName} must be a PNG`);
        assert.equal(png.readUInt32BE(16), size, `${fileName} width`);
        assert.equal(png.readUInt32BE(20), size, `${fileName} height`);
    }

    assert.ok(manifest.icons.some((icon) => icon.src === "./icons/icon-192.png?v=2" && icon.sizes === "192x192"));
    assert.ok(manifest.icons.some((icon) => icon.src === "./icons/icon-512.png?v=2" && icon.sizes === "512x512"));
    assert.match(html, /href="\.\/manifest\.webmanifest\?v=2"/);
    assert.match(html, /href="\.\/icons\/icon\.svg\?v=2"/);
    assert.match(html, /href="\.\/icons\/apple-touch-icon\.png\?v=2"/);
    assert.match(html, /<img class="brand-mark" src="\.\/icons\/icon\.svg\?v=2" alt=""/);
    assert.match(worker, /number-guess-app-v7/);
    assert.match(worker, /"\.\/manifest\.webmanifest\?v=2"/);
    assert.match(worker, /"\.\/icons\/icon\.svg\?v=2"/);
    assert.match(worker, /"\.\/icons\/apple-touch-icon\.png\?v=2"/);
});

// 保留對送出猜測時「時間已歸零」保護條件的檢查，避免逾時與使用者送出
// 剛好同時發生時，錯誤地接受已逾期的猜測。
test("browser timer rejects a guess after time reaches zero", () => {
    const app = fs.readFileSync(path.join(projectDir, "app.js"), "utf8");
    assert.match(app, /round\.rules\.timerSeconds && round\.remainingSeconds <= 0/);
});

// 以可控的時間來源執行實際計時函式，不依賴真實等待秒數。
// 先模擬正常經過 4 秒，再一次跳過截止時間，確認延遲更新仍會立刻結算超時。
test("timer time is derived from its deadline after delayed browser updates", () => {
    const app = fs.readFileSync(path.join(projectDir, "app.js"), "utf8");
    const helper = app.match(/function getRemainingSeconds\(deadline, now = Date\.now\(\)\) \{[\s\S]*?\n\}/);
    assert.ok(helper, "timer should calculate remaining time from a wall-clock deadline");
    const refresh = app.match(/function refreshTimer\(\) \{[\s\S]*?\n\}/);
    assert.ok(refresh, "browser timer should refresh from its deadline");
    const timerState = {
        now: 0,
        // 以最小回合狀態滿足 refreshTimer 的讀取需求，避免建立完整瀏覽器 DOM。
        round: {
            active: true,
            rules: { timerSeconds: 15 },
            timerDeadline: 15000,
            remainingSeconds: 15
        },
        clock: 1,
        renders: 0,
        timeouts: 0
    };
    // 從 app.js 取出原函式並注入假的 Date、DOM 更新與回合結算，
    // 讓測試可精確推進時間並觀察函式的副作用。
    const getRemainingSeconds = vm.runInNewContext(
        `${helper[0]}\ngetRemainingSeconds`,
        { Date: { now: () => timerState.now } }
    );
    const refreshTimer = vm.runInNewContext(
        `${helper[0]}\n${refresh[0]}\nrefreshTimer`,
        {
            Date: { now: () => timerState.now },
            round: timerState.round,
            renderTimer: () => { timerState.renders++; },
            stopClock: () => {
                timerState.clock = null;
                timerState.round.timerDeadline = null;
            },
            handleTimeout: () => { timerState.timeouts++; }
        }
    );

    assert.equal(getRemainingSeconds(15000, 0), 15);
    assert.equal(getRemainingSeconds(15000, 4000), 11);
    assert.equal(getRemainingSeconds(15000, 16000), 0);

    // 延遲更新但尚未到期時只更新剩餘時間，不應結束回合。
    timerState.now = 4000;
    assert.equal(refreshTimer(), false);
    assert.equal(timerState.round.remainingSeconds, 11);

    // 若背景分頁使更新延遲到截止時間之後，應停止計時器並只結算一次逾時。
    timerState.now = 20000;
    assert.equal(refreshTimer(), true);
    assert.equal(timerState.timeouts, 1);
    assert.equal(timerState.round.remainingSeconds, 0);
    assert.equal(timerState.clock, null);
    assert.match(app, /round\.remainingSeconds = getRemainingSeconds\(round\.timerDeadline\)/);
    assert.match(app, /addEventListener\("visibilitychange"/);
});

// 無瀏覽器 DOM 的情況下用簡單假元素執行 app.js 的標籤更新函式，
// 並另外確認 HTML 的地標元素都已提供對應的翻譯鍵。
test("accessible landmark labels follow the selected interface language", () => {
    const app = fs.readFileSync(path.join(projectDir, "app.js"), "utf8");
    const html = fs.readFileSync(path.join(projectDir, "index.html"), "utf8");
    const helper = app.match(/function updateAccessibleLabels\(root, translate\) \{[\s\S]*?\n\}/);
    assert.ok(helper, "language updates should localize accessible labels");

    const updateAccessibleLabels = vm.runInNewContext(`${helper[0]}\nupdateAccessibleLabels`);
    const labels = [
        { key: "brandAriaLabel", value: "" },
        { key: "playAreaAriaLabel", value: "" },
        { key: "sidePanelAriaLabel", value: "" }
    ].map(({ key }) => ({
        dataset: { i18nAriaLabel: key },
        setAttribute(name, value) {
            // 模擬 DOM 的 setAttribute，並檢查 helper 寫入的是輔助技術使用的屬性。
            assert.equal(name, "aria-label");
            this.value = value;
        }
    }));
    const englishLabels = {
        brandAriaLabel: "Number Guess home",
        playAreaAriaLabel: "Game area",
        sidePanelAriaLabel: "Game information"
    };

    updateAccessibleLabels({ querySelectorAll: () => labels }, (key) => englishLabels[key]);
    assert.deepEqual(labels.map((label) => label.value), Object.values(englishLabels));
    assert.match(app, /updateAccessibleLabels\(document, text\)/);
    assert.deepEqual(
        [...html.matchAll(/data-i18n-aria-label="([^"]+)"/g)].map((match) => match[1]),
        Object.keys(englishLabels)
    );
});

// 語言切換只應翻譯仍等於舊語言預設值的欄位；使用者自行輸入的名稱
// 必須保留。這裡執行 app.js 的字典與更新函式，以測試中英往返情境。
test("language changes translate only untouched default player names", () => {
    const app = fs.readFileSync(path.join(projectDir, "app.js"), "utf8");
    const copy = app.match(/const COPY = \{[\s\S]*?\n\};/);
    const helper = app.match(/function updateDefaultPlayerNames\(previousLanguage, nextLanguage\) \{[\s\S]*?\n\}/);
    assert.ok(helper, "language changes should update localized default player names");
    assert.ok(copy);

    const context = {
        elements: {
            playerOne: { value: "玩家一" },
            playerTwo: { value: "玩家二" }
        }
    };
    vm.runInNewContext(
        `${copy[0]}\n${helper[0]}\n` +
        `updateDefaultPlayerNames("zh", "en");\n` +
        `globalThis.englishNames = [elements.playerOne.value, elements.playerTwo.value];\n` +
        `elements.playerOne.value = "Alice";\n` +
        `updateDefaultPlayerNames("en", "zh");\n` +
        `globalThis.chineseNames = [elements.playerOne.value, elements.playerTwo.value];`,
        context
    );

    // 兩個欄位都從中文預設轉為英文；再切回中文時，只有未自訂的玩家二轉回預設值。
    assert.deepEqual(Array.from(context.englishNames), ["Player One", "Player Two"]);
    assert.deepEqual(Array.from(context.chineseNames), ["Alice", "玩家二"]);
    assert.match(app, /updateDefaultPlayerNames\(previousLanguage, language\)/);
});

// 確認每日挑戰還原仍支援舊版與新版的歷史排序，避免資料格式升級後
// 使用者重新開啟頁面時丟失尚未完成的挑戰進度。
test("daily round restoration validates chronological or legacy history", () => {
    const app = fs.readFileSync(path.join(projectDir, "app.js"), "utf8");
    assert.match(app, /historyMatchesRange\(value\.history\)/);
    assert.match(app, /chronologicalHistory/);
});

// 超時紀錄沒有數值猜測，但仍消耗一次機會；還原時必須接受此紀錄，
// 同時不得讓它改變由高低猜測推導出的目前答案區間。
test("daily timeout attempts are persisted and accepted during restoration", () => {
    const app = fs.readFileSync(path.join(projectDir, "app.js"), "utf8");
    const timeoutHandler = app.match(/function handleTimeout\(\) \{([\s\S]*?)\n\}/);
    assert.ok(timeoutHandler);
    assert.match(timeoutHandler[1], /persistDailyRound\(\);[\s\S]*moveToNextTurn\(\);/);

    const helpersStart = app.indexOf("function isNonNegativeInteger");
    const helpersEnd = app.indexOf("\nfunction loadStats()");
    const validationHelpers = app.slice(helpersStart, helpersEnd);
    const isValidActiveDailyRound = vm.runInNewContext(
        `${validationHelpers}\nisValidActiveDailyRound`
    );
    const savedRound = {
        date: "2026-12-12",
        player: "Player",
        attempts: 3,
        currentMin: 26,
        currentMax: 79,
        history: [
            { value: 25, resultKey: "low" },
            { value: "", resultKey: "timeout" },
            { value: 80, resultKey: "high" }
        ]
    };

    // 合法歷史包含一次超時且範圍只由兩筆數值猜測縮小，應可繼續還原。
    assert.equal(isValidActiveDailyRound(savedRound), true);
    // 超時項目若帶有數字值，表示儲存資料格式錯誤，必須拒絕還原。
    assert.equal(isValidActiveDailyRound({
        ...savedRound,
        history: savedRound.history.map((entry) =>
            entry.resultKey === "timeout" ? { ...entry, value: 0 } : entry
        )
    }), false);
});

// 大範圍候選數只依上下界及奇偶條件計算，不建立可能多達一百萬筆的陣列。
// 邊界案例也涵蓋單一值區間中不存在指定奇偶數的情況。
test("candidate counts stay exact without materializing the answer range", () => {
    const app = fs.readFileSync(path.join(projectDir, "app.js"), "utf8");
    const helperStart = app.indexOf("function countPossibleAnswers(");
    const helperEnd = app.indexOf("\nfunction renderRange()", helperStart);
    const countPossibleAnswers = vm.runInNewContext(
        `${app.slice(helperStart, helperEnd)}\ncountPossibleAnswers`
    );

    assert.equal(countPossibleAnswers(1, 1000000, null), 1000000);
    assert.equal(countPossibleAnswers(1, 1000000, 0), 500000);
    assert.equal(countPossibleAnswers(2, 7, 0), 3);
    assert.equal(countPossibleAnswers(1, 1, 0), 0);
    assert.doesNotMatch(app, /possibleAnswers/);
});

// 離線時若首頁與資源都未命中快取，Service Worker 需回傳明確的 503，
// 不可讓使用者得到看似成功但內容空白的回應。
test("service worker has an explicit offline fallback", () => {
    const worker = fs.readFileSync(path.join(projectDir, "service-worker.js"), "utf8");
    assert.match(worker, /status:\s*503/);
    assert.match(worker, /目前離線/);
});
