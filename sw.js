/* Twenty Club offline shell. Network-first so updates arrive immediately when online. */
const CACHE = 'twenty-club-shell-v3';
const CORE = ['./', './index.html', './manifest.webmanifest', './favicon.svg', './icons/icon-192.png', './icons/icon-512.png'];
// Replaced at build time with every hashed JS/CSS/font/icon emitted by Vite so the app works offline after the very first visit.
const PRECACHE_ASSETS = [
  "./assets/ClubhouseScreen-Di5pCrSW.js",
  "./assets/CompareScreen-W-kpmnjR.js",
  "./assets/CompetitionDetailScreen-BzIgBxUl.js",
  "./assets/CompetitionsScreen-B1Cxd9aO.js",
  "./assets/GameLeaderboardScreen-CO0VknMf.js",
  "./assets/GameScreen-BzO__3ZD.js",
  "./assets/HelpSheet-CK6CQpfg.js",
  "./assets/LiveSpectatorScreen-Dw2jCvMJ.js",
  "./assets/MatchScreen-CfN3m1Ld.js",
  "./assets/MatchesScreen-DKaI1LLS.js",
  "./assets/MoreScreen-DUfBr4oI.js",
  "./assets/PlayHistoryScreen-BfMpllcr.js",
  "./assets/PlayHubScreen-BZLKOCe9.js",
  "./assets/PlayerDetailScreen-DgiraPZm.js",
  "./assets/PlayerPickerSheet-9uvXoXas.js",
  "./assets/RangeFilter-BR_OUL4j.js",
  "./assets/RecapScreen-BBf6rHDD.js",
  "./assets/RoundEntryScreen-CXiIEfXA.js",
  "./assets/RulesScreen-DGLOH5Tg.js",
  "./assets/SetupScreen-Bn2J7GT0.js",
  "./assets/SummaryScreen-RNQJan80.js",
  "./assets/TableScoreboard-CYl_P1US.js",
  "./assets/TableScreen-DED2mTne.js",
  "./assets/TrashScreen-ztxeARV-.js",
  "./assets/achievements-CYHm6nAR.js",
  "./assets/archive-arrow-up-D82BdxC4.js",
  "./assets/calendar-clock-erKl07WS.js",
  "./assets/chevron-down-D4wUxEFX.js",
  "./assets/crosshair-NIZz6z5w.js",
  "./assets/crown-DJO43fgO.js",
  "./assets/external-link-BcDBwOWI.js",
  "./assets/flame-CFWAHGho.js",
  "./assets/gameMatch-CoZiHYXI.js",
  "./assets/index-BO9k2mjh.js",
  "./assets/index-C0TL7KNI.css",
  "./assets/instrument-serif-latin-400-italic-DKMiL14s.woff2",
  "./assets/instrument-serif-latin-400-italic-u__WvvIK.woff",
  "./assets/instrument-serif-latin-400-normal-BVbkICAY.woff",
  "./assets/instrument-serif-latin-400-normal-DnYpCC2O.woff2",
  "./assets/instrument-serif-latin-ext-400-italic-C9HzH3YL.woff2",
  "./assets/instrument-serif-latin-ext-400-italic-D7-lnxEk.woff",
  "./assets/instrument-serif-latin-ext-400-normal-C2je3j2s.woff2",
  "./assets/instrument-serif-latin-ext-400-normal-CFCUzsTy.woff",
  "./assets/leaderboard-Dz1usrVS.js",
  "./assets/live-NDUOBN8k.js",
  "./assets/lock-C5mFNw09.js",
  "./assets/log-out-OwdGu8wy.js",
  "./assets/manrope-cyrillic-wght-normal-DfGDO6bq.woff2",
  "./assets/manrope-greek-wght-normal-DYTlBpHj.woff2",
  "./assets/manrope-latin-ext-wght-normal-C-cYlMBm.woff2",
  "./assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2",
  "./assets/manrope-vietnamese-wght-normal-CYN2vEce.woff2",
  "./assets/moon-DSwdHz7D.js",
  "./assets/pencil-b6UfE0f1.js",
  "./assets/ratings-CVxrZMbc.js",
  "./assets/rotate-ccw-BJy8v1NI.js",
  "./assets/runtime-yKovF1Gl.js",
  "./assets/search-lGOMdjgC.js",
  "./assets/settings-2-DEIFnU0W.js",
  "./assets/share-2-bsg440H6.js",
  "./assets/swords-UlwAZjqv.js",
  "./assets/target-DhdoT3RJ.js",
  "./assets/users-B-hsENiF.js",
  "./assets/vibrate-k0asrEEn.js",
  "./assets/web-B9J2EIOx.js",
  "./assets/web-C5qfjw50.js",
  "./assets/web-CGsaMmvO.js",
  "./assets/web-i6BsvSXF.js",
  "./assets/web-te3ujO6P.js",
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
