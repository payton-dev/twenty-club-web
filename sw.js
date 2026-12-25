/* Twenty Club offline shell. Network-first so updates arrive immediately when online. */
const CACHE = 'twenty-club-shell-v3';
const CORE = ['./', './index.html', './manifest.webmanifest', './favicon.svg', './icons/icon-192.png', './icons/icon-512.png'];
// Replaced at build time with every hashed JS/CSS/font/icon emitted by Vite so the app works offline after the very first visit.
const PRECACHE_ASSETS = [
  "./assets/ClubhouseScreen-CKjItfpy.js",
  "./assets/CompareScreen-B7v7O-Ph.js",
  "./assets/CompetitionDetailScreen-DlqXKRj-.js",
  "./assets/CompetitionsScreen-CwNmId7w.js",
  "./assets/GameLeaderboardScreen-B9DED9HE.js",
  "./assets/GameScreen-bSvnjAps.js",
  "./assets/HelpSheet-DgoWk3FZ.js",
  "./assets/LiveSpectatorScreen-BAOQvexs.js",
  "./assets/MatchScreen-bSuUf4EK.js",
  "./assets/MatchesScreen-CWhjkkYi.js",
  "./assets/MoreScreen-aeAN2C6-.js",
  "./assets/PlayHubScreen-Ba34ToRs.js",
  "./assets/PlayerDetailScreen-BLk_611n.js",
  "./assets/PlayerPickerSheet-BhQRAsJv.js",
  "./assets/RangeFilter-tAuC9IiR.js",
  "./assets/RecapScreen-Iz2Rtt64.js",
  "./assets/RoundEntryScreen-CGRKUMhB.js",
  "./assets/RulesScreen-Bv4COMqT.js",
  "./assets/SetupScreen-LIyn_9mc.js",
  "./assets/SummaryScreen-BCKSz-4L.js",
  "./assets/TableScoreboard-CoQG9Rge.js",
  "./assets/TableScreen-BSvOLEus.js",
  "./assets/TrashScreen-B8EPIGHI.js",
  "./assets/achievements-Ck4vPWu5.js",
  "./assets/archive-arrow-up-CP6MofFF.js",
  "./assets/calendar-clock-CgiicWyl.js",
  "./assets/chevron-down-DS-cs9If.js",
  "./assets/crosshair-mY4QqwwI.js",
  "./assets/crown-niymuDYb.js",
  "./assets/external-link-InnnQOmo.js",
  "./assets/flame-CncNd47B.js",
  "./assets/gameMatch-LfM96l7w.js",
  "./assets/index-DGuTYm_v.js",
  "./assets/index-DzRe7JJ-.css",
  "./assets/instrument-serif-latin-400-italic-DKMiL14s.woff2",
  "./assets/instrument-serif-latin-400-italic-u__WvvIK.woff",
  "./assets/instrument-serif-latin-400-normal-BVbkICAY.woff",
  "./assets/instrument-serif-latin-400-normal-DnYpCC2O.woff2",
  "./assets/instrument-serif-latin-ext-400-italic-C9HzH3YL.woff2",
  "./assets/instrument-serif-latin-ext-400-italic-D7-lnxEk.woff",
  "./assets/instrument-serif-latin-ext-400-normal-C2je3j2s.woff2",
  "./assets/instrument-serif-latin-ext-400-normal-CFCUzsTy.woff",
  "./assets/leaderboard-D02yB8-i.js",
  "./assets/live-DiekMTbP.js",
  "./assets/lock-XzTDxjM5.js",
  "./assets/log-out-BKdEiM0d.js",
  "./assets/manrope-cyrillic-wght-normal-DfGDO6bq.woff2",
  "./assets/manrope-greek-wght-normal-DYTlBpHj.woff2",
  "./assets/manrope-latin-ext-wght-normal-C-cYlMBm.woff2",
  "./assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2",
  "./assets/manrope-vietnamese-wght-normal-CYN2vEce.woff2",
  "./assets/moon-Ca_lEAyW.js",
  "./assets/pencil-BM8FACLR.js",
  "./assets/ratings-aW5h6Nm7.js",
  "./assets/rotate-ccw-Bw9a8o5p.js",
  "./assets/runtime-eliwfbhu.js",
  "./assets/search-DtaE1Fgi.js",
  "./assets/settings-2-DqGiZwIz.js",
  "./assets/share-2-BkZ1w_Ti.js",
  "./assets/swords-CWJC4HYf.js",
  "./assets/target-BoJ99HzO.js",
  "./assets/users-wOKbJdcF.js",
  "./assets/vibrate-D_5O4ntq.js",
  "./assets/web-B8NX6kqX.js",
  "./assets/web-BQNmqCsJ.js",
  "./assets/web-CDyb1brW.js",
  "./assets/web-Chwp2cZr.js",
  "./assets/web-D6Mli-gt.js",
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
