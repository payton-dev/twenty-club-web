/* Twenty Club offline shell. Network-first so updates arrive immediately when online. */
const CACHE = 'twenty-club-shell-v3';
const CORE = ['./', './index.html', './manifest.webmanifest', './favicon.svg', './icons/icon-192.png', './icons/icon-512.png'];
// Replaced at build time with every hashed JS/CSS/font/icon emitted by Vite so the app works offline after the very first visit.
const PRECACHE_ASSETS = [
  "./assets/ClubhouseScreen-DWi2qDKK.js",
  "./assets/CompareScreen-DaWOGp4r.js",
  "./assets/CompetitionDetailScreen-BdELJUyH.js",
  "./assets/CompetitionsScreen-DnKwOwi-.js",
  "./assets/CrokinoleBoard-VRbGF9wi.js",
  "./assets/GameLeaderboardScreen-BmEqroYQ.js",
  "./assets/GameScreen-B98sn3HI.js",
  "./assets/HelpSheet-B-jwWzfB.js",
  "./assets/LiveSpectatorScreen-BN7tGZQG.js",
  "./assets/MatchScreen-C3nKyxdV.js",
  "./assets/MatchesScreen-DKfGuyw5.js",
  "./assets/MoreScreen-eKugtKSH.js",
  "./assets/PlayHistoryScreen-BEU8wxl0.js",
  "./assets/PlayHubScreen-jZ_bNwEf.js",
  "./assets/PlayerDetailScreen-L-rVort0.js",
  "./assets/PlayerPickerSheet-CWwKnF5p.js",
  "./assets/RangeFilter-DtQoO9zd.js",
  "./assets/RecapScreen-BqhuKIGx.js",
  "./assets/RoundEntryScreen-B2wlLOCf.js",
  "./assets/RulesScreen-CVUvAn2u.js",
  "./assets/SetupScreen-CPob0lI8.js",
  "./assets/SummaryScreen-Ce6ndESl.js",
  "./assets/TableScoreboard-DWo9-KND.js",
  "./assets/TableScreen-BrlMCdvV.js",
  "./assets/TrashScreen-DqaLUp4W.js",
  "./assets/achievements-B2d4F1Dn.js",
  "./assets/archive-arrow-up-Gxhnv_Kd.js",
  "./assets/calendar-clock-BibnyACl.js",
  "./assets/chevron-down-BtCUmzwH.js",
  "./assets/crosshair-D-I2Pg9O.js",
  "./assets/crown-BwYx95jx.js",
  "./assets/external-link-BYabR1z3.js",
  "./assets/flame-Cv8yTPu_.js",
  "./assets/gameMatch-BPJHMMqz.js",
  "./assets/index-BXSQHp2h.css",
  "./assets/index-O3KbZ4kS.js",
  "./assets/instrument-serif-latin-400-italic-DKMiL14s.woff2",
  "./assets/instrument-serif-latin-400-italic-u__WvvIK.woff",
  "./assets/instrument-serif-latin-400-normal-BVbkICAY.woff",
  "./assets/instrument-serif-latin-400-normal-DnYpCC2O.woff2",
  "./assets/instrument-serif-latin-ext-400-italic-C9HzH3YL.woff2",
  "./assets/instrument-serif-latin-ext-400-italic-D7-lnxEk.woff",
  "./assets/instrument-serif-latin-ext-400-normal-C2je3j2s.woff2",
  "./assets/instrument-serif-latin-ext-400-normal-CFCUzsTy.woff",
  "./assets/leaderboard-tSUIuMFe.js",
  "./assets/live-rBfi0M-t.js",
  "./assets/lock-CRVFZ5aB.js",
  "./assets/log-out-RSP4fXss.js",
  "./assets/manrope-cyrillic-wght-normal-DfGDO6bq.woff2",
  "./assets/manrope-greek-wght-normal-DYTlBpHj.woff2",
  "./assets/manrope-latin-ext-wght-normal-C-cYlMBm.woff2",
  "./assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2",
  "./assets/manrope-vietnamese-wght-normal-CYN2vEce.woff2",
  "./assets/moon-ki3uD8Uk.js",
  "./assets/pencil-CxROvx2r.js",
  "./assets/ratings-QwUK-fdn.js",
  "./assets/rotate-ccw-CL1yaqk3.js",
  "./assets/runtime-BFP71Ev_.js",
  "./assets/search-CRu9-3RR.js",
  "./assets/settings-2-BArSf2_S.js",
  "./assets/share-2-BTvopWyq.js",
  "./assets/swords-BWpl5X83.js",
  "./assets/target-6dkD7crK.js",
  "./assets/users-BCFFBMXv.js",
  "./assets/vibrate-gZ3_M7rJ.js",
  "./assets/volume-x-CGtPFp6t.js",
  "./assets/web--uO05VNy.js",
  "./assets/web-C36ODSem.js",
  "./assets/web-DKqSVy8B.js",
  "./assets/web-dajsz6hg.js",
  "./assets/web-fz1Ijikg.js",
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
