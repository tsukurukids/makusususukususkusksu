// --- 1. キャッシュ（一時保存）する名前を決めるよ ---
const CACHE_NAME = "recipe-app-cache-v1";

// --- 2. インターネットがなくても動くように保存しておくファイルのリストだよ ---
const ASSETS_TO_CACHE = [
    "./",
    "./index.html",
    "./style.css",
    "./script.js",
    "./manifest.json"
];

// --- 3. アプリをインストールしたときに動くプログラムだよ ---
self.addEventListener("install", (event) => {
    // 必要なファイルを全部保存するまで、インストールを完了させないよ
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            console.log("ファイルを一時保存（キャッシュ）したよ！");
            return cache.addAll(ASSETS_TO_CACHE);
        })
    );
});

// --- 4. 画面を開くなど、ファイルを読み込むときに動くプログラムだよ ---
self.addEventListener("fetch", (event) => {
    event.respondWith(
        // すでに保存（キャッシュ）されているファイルがあるか確認するよ
        caches.match(event.request).then((cachedResponse) => {
            // 保存されているものがあればそれを使い、なければインターネットから取ってくるよ
            return cachedResponse || fetch(event.request);
        })
    );
});
