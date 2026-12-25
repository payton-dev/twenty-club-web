/* Twenty Club offline shell. Network-first so updates arrive immediately when online. */
const CACHE = 'twenty-club-shell-v3';
const CORE = ['./', './index.html', './manifest.webmanifest', './favicon.svg', './icons/icon-192.png', './icons/icon-512.png'];
// Replaced at build time with every hashed JS/CSS/font/icon emitted by Vite so the app works offline after the very first visit.
const PRECACHE_ASSETS = [
  "./assets/ClubhouseScreen-oYwbgNVK.js",
  "./assets/CompareScreen-CrNfu6Wg.js",
  "./assets/CompetitionDetailScreen-CRPjglpG.js",
  "./assets/CompetitionsScreen-CE1m1Fap.js",
  "./assets/GameLeaderboardScreen-DyuxoXEL.js",
  "./assets/GameScreen-BLqYVHr_.js",
  "./assets/HelpSheet-DgnLmg6E.js",
  "./assets/LiveSpectatorScreen-2X6pFgfi.js",
  "./assets/MatchScreen-DutI-OWt.js",
  "./assets/MatchesScreen-DRZu4Z6R.js",
  "./assets/MoreScreen-AIIvtqqQ.js",
  "./assets/PlayHistoryScreen-0J3SVgHe.js",
  "./assets/PlayHubScreen-BtE_1oe1.js",
  "./assets/PlayerDetailScreen-Bpu8gDvP.js",
  "./assets/PlayerPickerSheet-C68_-JnU.js",
  "./assets/RangeFilter-CFI_wB8J.js",
  "./assets/RecapScreen-xwEVc-ZI.js",
  "./assets/RoundEntryScreen-CKpDyAOU.js",
  "./assets/RulesScreen-D0ZrEdcA.js",
  "./assets/SetupScreen-zoF9_QaX.js",
  "./assets/SummaryScreen-hphCjRzV.js",
  "./assets/TableScoreboard-9ePFnBUw.js",
  "./assets/TableScreen-CWXRLPoB.js",
  "./assets/TrashScreen-D-U897Yx.js",
  "./assets/achievements-Dj2FSXDv.js",
  "./assets/archive-arrow-up-CrQJkU4D.js",
  "./assets/calendar-clock-B1sPdyf4.js",
  "./assets/chevron-down-DhyR8d56.js",
  "./assets/crosshair-DsY3E4N0.js",
  "./assets/crown-BQVkgrke.js",
  "./assets/external-link-CV3QeR8Y.js",
  "./assets/flame-GsbpCO1q.js",
  "./assets/gameMatch-CnSIxICY.js",
  "./assets/index-C5P-1X0m.js",
  "./assets/index-pvMcKGSo.css",
  "./assets/instrument-serif-latin-400-italic-DKMiL14s.woff2",
  "./assets/instrument-serif-latin-400-italic-u__WvvIK.woff",
  "./assets/instrument-serif-latin-400-normal-BVbkICAY.woff",
  "./assets/instrument-serif-latin-400-normal-DnYpCC2O.woff2",
  "./assets/instrument-serif-latin-ext-400-italic-C9HzH3YL.woff2",
  "./assets/instrument-serif-latin-ext-400-italic-D7-lnxEk.woff",
  "./assets/instrument-serif-latin-ext-400-normal-C2je3j2s.woff2",
  "./assets/instrument-serif-latin-ext-400-normal-CFCUzsTy.woff",
  "./assets/leaderboard-BbrTpPwX.js",
  "./assets/live-B5twKpxu.js",
  "./assets/lock-DAFar6m1.js",
  "./assets/log-out-mjIEh053.js",
  "./assets/manrope-cyrillic-wght-normal-DfGDO6bq.woff2",
  "./assets/manrope-greek-wght-normal-DYTlBpHj.woff2",
  "./assets/manrope-latin-ext-wght-normal-C-cYlMBm.woff2",
  "./assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2",
  "./assets/manrope-vietnamese-wght-normal-CYN2vEce.woff2",
  "./assets/moon-B33pEM-2.js",
  "./assets/pencil-B8lF3Pns.js",
  "./assets/ratings-BaSa5Kfh.js",
  "./assets/rotate-ccw-D_yMCCOh.js",
  "./assets/runtime-DQHr-JGe.js",
  "./assets/search-x1WV8Ftm.js",
  "./assets/settings-2-C1cNH1q8.js",
  "./assets/share-2-DJEAV3ax.js",
  "./assets/swords-6DtSV96Z.js",
  "./assets/target-CI8BvUpo.js",
  "./assets/users-D5YpbiLO.js",
  "./assets/vibrate-C9J1L9Hg.js",
  "./assets/volume-x-B9bdqupy.js",
  "./assets/web-BssG2aPs.js",
  "./assets/web-Bw6maAuy.js",
  "./assets/web-C97-_FaL.js",
  "./assets/web-UZp4z1WL.js",
  "./assets/web-XKG359G5.js",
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
