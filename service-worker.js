// 此 Service Worker 負責管理離線快取；修改快取名稱可以讓瀏覽器
// 安裝新的版本，而不是繼續沿用舊快取中的檔案。
const CACHE_NAME = "number-guess-app-v7";

// APP_SHELL 是應用程式啟動所需的核心檔案清單。
// 安裝 Service Worker 時會一次下載並快取這些資源，
// 讓網路中斷時仍可開啟主要頁面與必要資源。
const APP_SHELL = [
    "./",
    "./index.html",
    // 使用查詢參數控制瀏覽器快取；樣式或程式碼更新時可提高版本。
    "./style.css?v=3",
    "./app.js?v=3",
    "./manifest.webmanifest?v=2",
    "./icons/icon.svg?v=2",
    "./icons/icon-192.png?v=2",
    "./icons/icon-512.png?v=2",
    "./icons/apple-touch-icon.png?v=2"
];

// install 事件會在瀏覽器首次註冊此 Service Worker，或偵測到版本變更時觸發。
self.addEventListener("install", (event) => {
    // waitUntil 會通知瀏覽器等待非同步安裝工作完成。
    // 若其中的快取作業失敗，這次安裝也會失敗。
    event.waitUntil(
        caches.open(CACHE_NAME)
            // cache.addAll() 會逐一取得 APP_SHELL 中的資源，
            // 並把成功取得的 Response 儲存到目前的快取中。
            .then((cache) => cache.addAll(APP_SHELL))
            // skipWaiting() 讓新版本的 Service Worker 不等待既有分頁關閉，
            // 可立即進入 active 狀態。
            .then(() => self.skipWaiting())
    );
});

// activate 事件會在新 Service Worker 成為作用中版本時觸發。
self.addEventListener("activate", (event) => {
    event.waitUntil(
        // caches.keys() 取得目前所有由此網站建立的快取名稱。
        caches.keys()
            .then((cacheNames) => Promise.all(
                cacheNames
                    // 僅刪除本應用程式先前版本的快取，
                    // 避免誤刪其他 Service Worker 或其他應用程式使用的快取。
                    .filter((cacheName) => cacheName.startsWith("number-guess-app-") && cacheName !== CACHE_NAME)
                    .map((cacheName) => caches.delete(cacheName))
            ))
            // clients.claim() 讓已經開啟、但尚未被新 Service Worker 控制的分頁
            // 立即開始使用新版本，不需要重新載入或重新開啟瀏覽器分頁。
            .then(() => self.clients.claim())
    );
});

// fetch 事件會攔截受 Service Worker 控制範圍內的所有網路資源請求。
self.addEventListener("fetch", (event) => {
    const request = event.request;
    const requestUrl = new URL(request.url);

    // 非 GET 請求不應由快取處理，例如表單送出或其他資料操作。
    // 跨來源請求（origin 不相同）不屬於本應用程式，也交回瀏覽器處理。
    if (request.method !== "GET" || requestUrl.origin !== self.location.origin) {
        return;
    }

    // respondWith() 指派自訂 Response；採用「先網路、再快取」策略：
    // 有網路時更新快取並回傳最新內容，離線時再嘗試讀取快取。
    event.respondWith(
        fetch(request).then((response) => {
            // HTTP 錯誤回應（例如 404 或 500）不應覆蓋原本的快取。
            // 此處直接回傳伺服器回應，讓瀏覽器正確處理錯誤。
            if (!response.ok) {
                return response;
            }

            // 導覽請求代表載入整個網頁；離線時統一使用快取中的 index.html。
            // 其他資源（如 CSS、JavaScript 或圖片）則以原始 Request 當作快取鍵。
            const cacheKey = request.mode === "navigate" ? "./index.html" : request;
            return caches.open(CACHE_NAME)
                // Response 只能被讀取一次，因此 clone() 會建立副本。
                // 原始 Response 回傳給瀏覽器；複製版本存入快取。
                .then((cache) => cache.put(cacheKey, response.clone()))
                .then(() => response);
        }).catch(() => {
            // fetch() 發生例外時（通常表示沒有網路或連線失敗），
            // 將導覽請求對應到離線首頁，或將資源請求對應到快取內容。
            const cacheKey = request.mode === "navigate" ? "./index.html" : request;
            return caches.match(cacheKey).then((cachedResponse) => {
                if (cachedResponse) {
                    return cachedResponse;
                }
                if (request.mode === "navigate") {
                    return new Response(
                        "<!doctype html><title>離線</title><h1>目前離線</h1><p>請連線後重新載入。</p>",
                        {
                            status: 503,
                            statusText: "Offline",
                            headers: { "Content-Type": "text/html; charset=utf-8" }
                        }
                    );
                }
                return new Response("Offline resource unavailable", {
                    status: 503,
                    statusText: "Offline",
                    headers: { "Content-Type": "text/plain; charset=utf-8" }
                });
            });
        })
    );
});
