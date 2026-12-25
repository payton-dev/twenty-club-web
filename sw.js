/* Twenty Club offline shell. Network-first so updates arrive immediately when online. */
const CACHE = 'twenty-club-shell-v3';
const CORE = ['./', './index.html', './manifest.webmanifest', './favicon.svg', './icons/icon-192.png', './icons/icon-512.png'];
// Replaced at build time with every hashed JS/CSS/font/icon emitted by Vite so the app works offline after the very first visit.
const PRECACHE_ASSETS = [
  "./assets/ClubhouseScreen-ClLREu0u.js",
  "./assets/CompareScreen-DfcFnYx9.js",
  "./assets/CompetitionDetailScreen-D8w11enV.js",
  "./assets/CompetitionsScreen-DF_fW9XG.js",
  "./assets/GameLeaderboardScreen-BHJTX6F9.js",
  "./assets/GameScreen-C3kdAd-i.js",
  "./assets/HelpSheet-BVDLrhdN.js",
  "./assets/LiveSpectatorScreen-CKC_TnDd.js",
  "./assets/MatchScreen-Tc4hkTOp.js",
  "./assets/MatchesScreen-CC0Iizrj.js",
  "./assets/MoreScreen-fFVCOnMT.js",
  "./assets/PlayHistoryScreen-BKS_NFmD.js",
  "./assets/PlayHubScreen-BNp00caU.js",
  "./assets/PlayerDetailScreen-BacfV8gK.js",
  "./assets/PlayerPickerSheet-BTW3CT6U.js",
  "./assets/RangeFilter-D-Yw_DNH.js",
  "./assets/RecapScreen-B9XQ5yzb.js",
  "./assets/RoundEntryScreen-D0JZW5GZ.js",
  "./assets/RulesScreen-CB6s7edV.js",
  "./assets/SetupScreen-i56vr-g5.js",
  "./assets/SummaryScreen-rvvxHP1W.js",
  "./assets/TableScoreboard-CO0D9sgI.js",
  "./assets/TableScreen-zobI5B2o.js",
  "./assets/TrashScreen-CYYs4-Ge.js",
  "./assets/achievements-Bl-tiNNL.js",
  "./assets/archive-arrow-up-BHDGmZDI.js",
  "./assets/calendar-clock-DGue6Tqo.js",
  "./assets/chevron-down-DvTA7mRP.js",
  "./assets/crosshair-BqARRCcu.js",
  "./assets/crown-BIAaWIj_.js",
  "./assets/external-link-ZR5y2YV5.js",
  "./assets/flame-BlVOrqq2.js",
  "./assets/gameMatch-D01Ovkri.js",
  "./assets/index-C0TL7KNI.css",
  "./assets/index-ClN05BKk.js",
  "./assets/instrument-serif-latin-400-italic-DKMiL14s.woff2",
  "./assets/instrument-serif-latin-400-italic-u__WvvIK.woff",
  "./assets/instrument-serif-latin-400-normal-BVbkICAY.woff",
  "./assets/instrument-serif-latin-400-normal-DnYpCC2O.woff2",
  "./assets/instrument-serif-latin-ext-400-italic-C9HzH3YL.woff2",
  "./assets/instrument-serif-latin-ext-400-italic-D7-lnxEk.woff",
  "./assets/instrument-serif-latin-ext-400-normal-C2je3j2s.woff2",
  "./assets/instrument-serif-latin-ext-400-normal-CFCUzsTy.woff",
  "./assets/leaderboard-C4uBf5QW.js",
  "./assets/live-C3vgBaPx.js",
  "./assets/lock-BPNhz6UU.js",
  "./assets/log-out-CDrfU4oV.js",
  "./assets/manrope-cyrillic-wght-normal-DfGDO6bq.woff2",
  "./assets/manrope-greek-wght-normal-DYTlBpHj.woff2",
  "./assets/manrope-latin-ext-wght-normal-C-cYlMBm.woff2",
  "./assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2",
  "./assets/manrope-vietnamese-wght-normal-CYN2vEce.woff2",
  "./assets/moon-DAqJ8Nps.js",
  "./assets/pencil-BeE6F9zG.js",
  "./assets/ratings-Dd9QSW-G.js",
  "./assets/rotate-ccw-DuR0bq1k.js",
  "./assets/runtime-C5R0a9gY.js",
  "./assets/search-C54npxfh.js",
  "./assets/settings-2-CUNwpSKG.js",
  "./assets/share-2-C04iUf9Z.js",
  "./assets/swords-5BJynB2A.js",
  "./assets/target-zzacnOhy.js",
  "./assets/users-9_377Pg6.js",
  "./assets/vibrate-3hfGkbM2.js",
  "./assets/web-BPLZq3nL.js",
  "./assets/web-D1o8U0p1.js",
  "./assets/web-DcETkg06.js",
  "./assets/web-NsT3kiGh.js",
  "./assets/web-gXdzaRYv.js",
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
