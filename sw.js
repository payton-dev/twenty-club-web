/* Twenty Club offline shell. Network-first so updates arrive immediately when online. */
const CACHE = 'twenty-club-shell-v3';
const CORE = ['./', './index.html', './manifest.webmanifest', './favicon.svg', './icons/icon-192.png', './icons/icon-512.png'];
// Replaced at build time with every hashed JS/CSS/font/icon emitted by Vite so the app works offline after the very first visit.
const PRECACHE_ASSETS = [
  "./assets/BoardHeatmap-BBRNwohi.js",
  "./assets/ClubhouseScreen-Byzbu253.js",
  "./assets/CompareScreen-CUmJF5jx.js",
  "./assets/CompetitionDetailScreen-Bbpe5Nx1.js",
  "./assets/CompetitionsScreen-muRsyiI0.js",
  "./assets/GameLeaderboardScreen-IMdH3lzk.js",
  "./assets/GameScreen-CENLE1Te.js",
  "./assets/HelpSheet-D25mDTCQ.js",
  "./assets/LiveSpectatorScreen-QSwB0smq.js",
  "./assets/MatchScreen-jvYg0ssx.js",
  "./assets/MatchesScreen-__2CB_Ze.js",
  "./assets/MoreScreen-B4l2dUgy.js",
  "./assets/PlayHistoryScreen-DAfPVtmK.js",
  "./assets/PlayHubScreen-CWtDM9Ew.js",
  "./assets/PlayerDetailScreen-BuCm1BIY.js",
  "./assets/PlayerPickerSheet-BH6Oj-dV.js",
  "./assets/RangeFilter-CUovZzDb.js",
  "./assets/RecapScreen-B-E01-dW.js",
  "./assets/RoundEntryScreen-Bz6tWwY7.js",
  "./assets/RulesScreen-BRIPwrQL.js",
  "./assets/ScoreboardInsights-DC4A4pVO.js",
  "./assets/SetupScreen-Bsw3siaT.js",
  "./assets/StatsScreen-lv2zFvsC.js",
  "./assets/SummaryScreen-DvLAaLsU.js",
  "./assets/TableScoreboard-lK1p8msF.js",
  "./assets/TableScreen-C2IZvJk_.js",
  "./assets/TrashScreen-DRlZUYT5.js",
  "./assets/achievements-D3jwAL0q.js",
  "./assets/analytics-GEbdDDyH.js",
  "./assets/archive-arrow-up-B9hm-fRw.js",
  "./assets/calendar-clock-jpKkmjOo.js",
  "./assets/chevron-down-uWih_IHb.js",
  "./assets/crosshair-C6e_ASuw.js",
  "./assets/crown-DG3ouNTG.js",
  "./assets/download-D5kGWYuB.js",
  "./assets/external-link-DBSWq2T2.js",
  "./assets/flame-1RQx1t2N.js",
  "./assets/gameMatch-Dn-xOTH4.js",
  "./assets/index-CdtLEePO.js",
  "./assets/index-DQ5l8Nzq.css",
  "./assets/instrument-serif-latin-400-italic-DKMiL14s.woff2",
  "./assets/instrument-serif-latin-400-italic-u__WvvIK.woff",
  "./assets/instrument-serif-latin-400-normal-BVbkICAY.woff",
  "./assets/instrument-serif-latin-400-normal-DnYpCC2O.woff2",
  "./assets/instrument-serif-latin-ext-400-italic-C9HzH3YL.woff2",
  "./assets/instrument-serif-latin-ext-400-italic-D7-lnxEk.woff",
  "./assets/instrument-serif-latin-ext-400-normal-C2je3j2s.woff2",
  "./assets/instrument-serif-latin-ext-400-normal-CFCUzsTy.woff",
  "./assets/layout-grid-fk_lJ4Ok.js",
  "./assets/leaderboard-CXV2hgYM.js",
  "./assets/live-CnqGKuvh.js",
  "./assets/lock-BIDHnJvf.js",
  "./assets/log-out-CjBdH8sb.js",
  "./assets/manrope-cyrillic-wght-normal-DfGDO6bq.woff2",
  "./assets/manrope-greek-wght-normal-DYTlBpHj.woff2",
  "./assets/manrope-latin-ext-wght-normal-C-cYlMBm.woff2",
  "./assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2",
  "./assets/manrope-vietnamese-wght-normal-CYN2vEce.woff2",
  "./assets/medal-BjYSbOIL.js",
  "./assets/moon-cYq3O36k.js",
  "./assets/pencil-Cc5j3WVb.js",
  "./assets/ratings-D0FZd4KU.js",
  "./assets/rotate-ccw-DSgSIQHJ.js",
  "./assets/runtime-D-Bs2Oba.js",
  "./assets/search-BpULGG8E.js",
  "./assets/settings-2-CeR86nKL.js",
  "./assets/share-2-BuWBBQgy.js",
  "./assets/swords-B5Fbrx-6.js",
  "./assets/target-BVcUN7SI.js",
  "./assets/trending-up-DNjOTmfU.js",
  "./assets/users-BxOTmcO1.js",
  "./assets/vibrate-B1TXXk98.js",
  "./assets/volume-x-BTRNCULh.js",
  "./assets/web-B7xhEZdX.js",
  "./assets/web-C0nFsssy.js",
  "./assets/web-CtLsR0IF.js",
  "./assets/web-DJXd7vgj.js",
  "./assets/web-PcS1BO96.js",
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
