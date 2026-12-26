/* Twenty Club offline shell. Network-first so updates arrive immediately when online. */
const CACHE = 'twenty-club-shell-v3';
const CORE = ['./', './index.html', './manifest.webmanifest', './favicon.svg', './icons/icon-192.png', './icons/icon-512.png'];
// Replaced at build time with every hashed JS/CSS/font/icon emitted by Vite so the app works offline after the very first visit.
const PRECACHE_ASSETS = [
  "./assets/BoardHeatmap-BPDGJOaw.js",
  "./assets/ClubhouseScreen-BekkJTUg.js",
  "./assets/CoachLineupScreen-CJv-wwFK.js",
  "./assets/CoachScoutScreen-Clb83ulH.js",
  "./assets/CoachScreen-ua_wlp1v.js",
  "./assets/CompareScreen-CUaQ5uX5.js",
  "./assets/CompetitionDetailScreen-C96Nv-GW.js",
  "./assets/CompetitionsScreen-D0Om1PxW.js",
  "./assets/DailyScreen-B5AVOest.js",
  "./assets/DuelScreen-BrB1DcoI.js",
  "./assets/GameCanvas-Cbo7qHMr.js",
  "./assets/GameLeaderboardScreen-D3th7KZ5.js",
  "./assets/GameScreen-D9dVnKq0.js",
  "./assets/HelpSheet-DJMfGrO-.js",
  "./assets/LiveCoScorerScreen-DC9osLmh.js",
  "./assets/LiveSpectatorScreen-C0VXvh3Z.js",
  "./assets/MatchScreen-CkSHV3qH.js",
  "./assets/MatchesScreen-Bco1IPiL.js",
  "./assets/MoreScreen-DN9kPYZ9.js",
  "./assets/NightHostScreen-Btvir9T-.js",
  "./assets/NightLobbyScreen-Bl62qb1M.js",
  "./assets/NightTableScreen-Ca3TDPWs.js",
  "./assets/PlayHistoryScreen-DUR45YBP.js",
  "./assets/PlayHubScreen-DTbFn2wk.js",
  "./assets/PlayerDetailScreen-CmBwYxZu.js",
  "./assets/PlayerPickerSheet-D6GwdZ54.js",
  "./assets/PracticeDrillScreen-DUyyyYLs.js",
  "./assets/PracticeScreen-B51fsLN8.js",
  "./assets/QrCode-B7guYOy9.js",
  "./assets/RangeFilter-Dm4fi1Wk.js",
  "./assets/RecapScreen--1Cl0JBA.js",
  "./assets/RemoteGameScreen-BPhBJlNW.js",
  "./assets/RoundEntryScreen-BUTzqUi2.js",
  "./assets/RulesScreen-CyLsuppA.js",
  "./assets/ScoreboardInsights-DZlB4X0y.js",
  "./assets/SetupScreen-CPtCYt0A.js",
  "./assets/SoloBoard-BfisiKEh.js",
  "./assets/StatsScreen-BexWpKdG.js",
  "./assets/SummaryScreen-DTQ1-G4h.js",
  "./assets/TableScoreboard-Dd6CLpg8.js",
  "./assets/TableScreen-3jlflZQF.js",
  "./assets/TallyPanel-Bzfa0wGP.js",
  "./assets/TeamDetailScreen-COwovxb3.js",
  "./assets/TeamsScreen-CraBznxa.js",
  "./assets/TransferScreen-BMRAkjYw.js",
  "./assets/TrashScreen-BUUHszBU.js",
  "./assets/VenueDetailScreen-JQaAIl0V.js",
  "./assets/VenuesScreen-CqLa2rJA.js",
  "./assets/WrappedScreen-B1Ny9hTx.js",
  "./assets/achievements-SPEMWs7W.js",
  "./assets/analytics-Dh6HeqxY.js",
  "./assets/archive-Dr8i6yNs.js",
  "./assets/archive-arrow-up-DfcSJhek.js",
  "./assets/audio-DCBqhk6_.js",
  "./assets/boardRuntime-DO1kGEYZ.js",
  "./assets/calendar-clock-BN2rW4Ba.js",
  "./assets/calendar-days-Bg5t6KcS.js",
  "./assets/chevron-down-CUxSqPW_.js",
  "./assets/coach-CXTPL2u-.js",
  "./assets/compare-BGtR-5U4.js",
  "./assets/copy-Bx5g2Uex.js",
  "./assets/crosshair-DfaBzSwW.js",
  "./assets/crown-DEqYP_rp.js",
  "./assets/crypto-oNJdLGo5.js",
  "./assets/download-D6bTYbGy.js",
  "./assets/external-link-CPHiF5vK.js",
  "./assets/flame-D5EXz0Re.js",
  "./assets/gameMatch-CG3i_P7e.js",
  "./assets/index-BQZvjJAI.css",
  "./assets/index-Wx_87tiH.js",
  "./assets/instrument-serif-latin-400-italic-DKMiL14s.woff2",
  "./assets/instrument-serif-latin-400-italic-u__WvvIK.woff",
  "./assets/instrument-serif-latin-400-normal-BVbkICAY.woff",
  "./assets/instrument-serif-latin-400-normal-DnYpCC2O.woff2",
  "./assets/instrument-serif-latin-ext-400-italic-C9HzH3YL.woff2",
  "./assets/instrument-serif-latin-ext-400-italic-D7-lnxEk.woff",
  "./assets/instrument-serif-latin-ext-400-normal-C2je3j2s.woff2",
  "./assets/instrument-serif-latin-ext-400-normal-CFCUzsTy.woff",
  "./assets/labels-BPH-PNQ_.js",
  "./assets/layout-grid-vOQHi5_O.js",
  "./assets/leaderboard-BI9r8T8a.js",
  "./assets/lightbulb-DjxppArZ.js",
  "./assets/live-CsOthLn-.js",
  "./assets/liveShare-j6Nn0Pmz.js",
  "./assets/lock-BjBxhbpo.js",
  "./assets/log-out-CJpShcXp.js",
  "./assets/manrope-cyrillic-wght-normal-DfGDO6bq.woff2",
  "./assets/manrope-greek-wght-normal-DYTlBpHj.woff2",
  "./assets/manrope-latin-ext-wght-normal-C-cYlMBm.woff2",
  "./assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2",
  "./assets/manrope-vietnamese-wght-normal-CYN2vEce.woff2",
  "./assets/map-pin-12D8_Rk4.js",
  "./assets/medal-DAPLkM1M.js",
  "./assets/megaphone-B1mUpKrD.js",
  "./assets/moon-Caz9QP01.js",
  "./assets/pen-line-DJzojCjP.js",
  "./assets/pencil-CbeakrGU.js",
  "./assets/physics-0lo7_h5a.js",
  "./assets/practice-DF2UT5fw.js",
  "./assets/qr-code-BFOMMknh.js",
  "./assets/refresh-cw-Jaydy0Pa.js",
  "./assets/rotate-ccw-CzmBKZfx.js",
  "./assets/runtime-DBBoHIie.js",
  "./assets/search-9XVcHIiy.js",
  "./assets/send-QEhui7oR.js",
  "./assets/settings-2-06FceQdS.js",
  "./assets/share-2-BAy3-k0w.js",
  "./assets/shield-exclamation-point-C8P8EffR.js",
  "./assets/spectatorHost-C_TpoB9f.js",
  "./assets/square-CpvKEXCQ.js",
  "./assets/swords-Ep4anevT.js",
  "./assets/target-C3i36P7g.js",
  "./assets/teamRatings-D_D1S6BI.js",
  "./assets/trending-up-1Or7vTs7.js",
  "./assets/tv-FqQI9S3g.js",
  "./assets/useNightLobby-NdoJvBqQ.js",
  "./assets/users-CM7WRls-.js",
  "./assets/venues-AG4x3OFu.js",
  "./assets/vibrate-BJesqXTM.js",
  "./assets/volume-x-BQrqKL2l.js",
  "./assets/wakeLock-B2MkXQQ_.js",
  "./assets/web-BfvwQCZq.js",
  "./assets/web-CXjVL2Fu.js",
  "./assets/web-D16D-QWm.js",
  "./assets/web-D4nyY6qI.js",
  "./assets/web-DKDtBefs.js",
  "./assets/wifi-off-CxQ6xZz_.js",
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
