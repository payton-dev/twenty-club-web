/* Twenty Club offline shell. Network-first so updates arrive immediately when online. */
const CACHE = 'twenty-club-shell-v3';
const CORE = ['./', './index.html', './manifest.webmanifest', './favicon.svg', './icons/icon-192.png', './icons/icon-512.png'];
// Replaced at build time with every hashed JS/CSS/font/icon emitted by Vite so the app works offline after the very first visit.
const PRECACHE_ASSETS = [
  "./assets/ClubhouseScreen-D1z-liHB.js",
  "./assets/CompareScreen-e4qpDJnn.js",
  "./assets/CompetitionDetailScreen-DCYuiFkN.js",
  "./assets/CompetitionsScreen-DbO7NKuk.js",
  "./assets/GameLeaderboardScreen-CMrY1Aqi.js",
  "./assets/GameScreen-BWxZFQvb.js",
  "./assets/HelpSheet-DBxxw8YJ.js",
  "./assets/LiveSpectatorScreen-Bj3Ey1Hv.js",
  "./assets/MatchScreen-x4O0fTdD.js",
  "./assets/MatchesScreen-BEpWRwEn.js",
  "./assets/MoreScreen-Dfs-I23a.js",
  "./assets/PlayHubScreen-BDJtnlt0.js",
  "./assets/PlayerDetailScreen-CgrAKW9R.js",
  "./assets/PlayerPickerSheet-CDyaS17d.js",
  "./assets/RangeFilter-Di7M9Jvh.js",
  "./assets/RecapScreen-iRoqZNbF.js",
  "./assets/RoundEntryScreen-BgFF0-lL.js",
  "./assets/RulesScreen-HPAzp3IA.js",
  "./assets/SetupScreen-D77J_VQI.js",
  "./assets/SummaryScreen-BofRe8SM.js",
  "./assets/TableScoreboard-Diq5nB7X.js",
  "./assets/TableScreen-DSV1L4ob.js",
  "./assets/TrashScreen-CM_V_phu.js",
  "./assets/achievements-BWSYzOyq.js",
  "./assets/archive-arrow-up-7298R3eW.js",
  "./assets/calendar-clock-BDerP_FW.js",
  "./assets/chevron-down-CStrTa0P.js",
  "./assets/crosshair-Be2EeKx8.js",
  "./assets/crown-CWORSFeg.js",
  "./assets/external-link-R8EAMQ5q.js",
  "./assets/flame-C1AwgtaL.js",
  "./assets/gameMatch-BhI41ADH.js",
  "./assets/index-CMKcSPKt.css",
  "./assets/index-btKXttUm.js",
  "./assets/instrument-serif-latin-400-italic-DKMiL14s.woff2",
  "./assets/instrument-serif-latin-400-italic-u__WvvIK.woff",
  "./assets/instrument-serif-latin-400-normal-BVbkICAY.woff",
  "./assets/instrument-serif-latin-400-normal-DnYpCC2O.woff2",
  "./assets/instrument-serif-latin-ext-400-italic-C9HzH3YL.woff2",
  "./assets/instrument-serif-latin-ext-400-italic-D7-lnxEk.woff",
  "./assets/instrument-serif-latin-ext-400-normal-C2je3j2s.woff2",
  "./assets/instrument-serif-latin-ext-400-normal-CFCUzsTy.woff",
  "./assets/leaderboard-D02yB8-i.js",
  "./assets/live-UZOxgj1o.js",
  "./assets/lock-BnQVEbA3.js",
  "./assets/log-out-DUWC-MCU.js",
  "./assets/manrope-cyrillic-wght-normal-DfGDO6bq.woff2",
  "./assets/manrope-greek-wght-normal-DYTlBpHj.woff2",
  "./assets/manrope-latin-ext-wght-normal-C-cYlMBm.woff2",
  "./assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2",
  "./assets/manrope-vietnamese-wght-normal-CYN2vEce.woff2",
  "./assets/moon-B-38Wi01.js",
  "./assets/pencil-DsJnKtCd.js",
  "./assets/ratings-CwUGjH5X.js",
  "./assets/rotate-ccw-BUDbDod7.js",
  "./assets/runtime-CkESPwEn.js",
  "./assets/search-ClhSYx_A.js",
  "./assets/settings-2-CasOLY96.js",
  "./assets/share-2-DtmCA9BH.js",
  "./assets/swords-xzzW7HsA.js",
  "./assets/target-ONAZT_03.js",
  "./assets/users-BcVYpBz8.js",
  "./assets/vibrate-D5GNU3xj.js",
  "./assets/web-3CW5yW1c.js",
  "./assets/web-C7TStNKd.js",
  "./assets/web-D9S2YIor.js",
  "./assets/web-DyTe3Mhg.js",
  "./assets/web-FVI0HYPz.js",
  "./favicon.svg",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-32.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./index.html",
  "./manifest.webmanifest"
];

self.addEventListener('install', (event) => {
  // cache.addAll rejects duplicate request URLs (icons/manifest appear in both lists), so dedupe first.
  const precache = Array.from(new Set([...CORE, ...PRECACHE_ASSETS]));
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(precache))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(request)
      .then((response) => {
        const copy = response.clone();
        caches.open(CACHE).then((cache) => cache.put(request, copy)).catch(() => undefined);
        return response;
      })
      .catch(async () => {
        // ignoreVary: static hosts send `Vary: Origin`, but precached requests and dynamic
        // import()/module requests do not carry identical headers. Everything cached here is
        // same-origin and URL-hashed, so matching by URL without Vary is safe and lets
        // lazy-loaded screen chunks boot offline.
        const cached = await caches.match(request, { ignoreVary: true });
        if (cached) return cached;
        if (request.mode === 'navigate') {
          const shell = await caches.match('./index.html', { ignoreVary: true });
          if (shell) return shell;
        }
        return new Response('Offline', { status: 503, statusText: 'Offline' });
      }),
  );
});
