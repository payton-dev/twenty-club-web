/* Twenty Club offline shell. Network-first so updates arrive immediately when online. */
const CACHE = 'twenty-club-shell-v3';
const CORE = ['./', './index.html', './manifest.webmanifest', './favicon.svg', './icons/icon-192.png', './icons/icon-512.png'];
// Replaced at build time with every hashed JS/CSS/font/icon emitted by Vite so the app works offline after the very first visit.
const PRECACHE_ASSETS = [
  "./assets/BoardHeatmap-BDAj5CMf.js",
  "./assets/ClubhouseScreen-BwSwHMtK.js",
  "./assets/CoachLineupScreen-BRE0_xBk.js",
  "./assets/CoachScoutScreen-B1asfGLB.js",
  "./assets/CoachScreen-CvW887Km.js",
  "./assets/CompareScreen-vDl-HfR-.js",
  "./assets/CompetitionDetailScreen-CrJzUmB3.js",
  "./assets/CompetitionsScreen-PQto1BwL.js",
  "./assets/DailyScreen-w4CmBlKG.js",
  "./assets/DuelScreen-sCQX0m9f.js",
  "./assets/GameCanvas-BhFtAhXU.js",
  "./assets/GameLeaderboardScreen-Cl7uXhXw.js",
  "./assets/GameScreen-gZWdH1Dd.js",
  "./assets/HelpSheet-BRTRIaYW.js",
  "./assets/LiveCoScorerScreen-CL5u81DE.js",
  "./assets/LiveSpectatorScreen-Bdufx52i.js",
  "./assets/MatchScreen-CcNwn2iB.js",
  "./assets/MatchesScreen-DYzi_EaR.js",
  "./assets/MoreScreen-Dz901qyS.js",
  "./assets/NightHostScreen-bxXFzsSF.js",
  "./assets/NightLobbyScreen-c9PVZvtu.js",
  "./assets/NightTableScreen-Cl80WVSn.js",
  "./assets/PlayHistoryScreen-Cr_64SHk.js",
  "./assets/PlayHubScreen-C4NpCawH.js",
  "./assets/PlayerDetailScreen-ChCNCv_7.js",
  "./assets/PlayerPickerSheet-ChDiK_Qr.js",
  "./assets/PracticeDrillScreen-abfzIN6p.js",
  "./assets/PracticeScreen-CfhK5UVR.js",
  "./assets/QrCode-CYl6uiDR.js",
  "./assets/RangeFilter-D0yuxcy7.js",
  "./assets/RecapScreen-D4mXZJ6l.js",
  "./assets/RemoteGameScreen-tjdvD_uS.js",
  "./assets/RoundEntryScreen-DKlDuQ8Q.js",
  "./assets/RulesScreen-YdUNIZqB.js",
  "./assets/ScoreboardInsights-CN1m63s6.js",
  "./assets/SetupScreen-CMCZ0bGr.js",
  "./assets/SoloBoard-CKYyvdKs.js",
  "./assets/StatsScreen-uG38qwux.js",
  "./assets/SummaryScreen-BjIBKG4b.js",
  "./assets/TableScoreboard-DhQziUpF.js",
  "./assets/TableScreen-DnjugRMo.js",
  "./assets/TallyPanel-Bafq7A2t.js",
  "./assets/TeamDetailScreen-CY1_hExY.js",
  "./assets/TeamsScreen-CLtP1pG5.js",
  "./assets/TransferScreen-e9uGGkD5.js",
  "./assets/TrashScreen-BH5NhlNC.js",
  "./assets/VenueDetailScreen-DuYjrlUG.js",
  "./assets/VenuesScreen-BQzYS6WQ.js",
  "./assets/WrappedScreen-pzvLxFsl.js",
  "./assets/achievements-6orG_S5F.js",
  "./assets/analytics-BoTWycCK.js",
  "./assets/archive-BqQ5a_J3.js",
  "./assets/archive-arrow-up-aKxxCZ_g.js",
  "./assets/audio-DCBqhk6_.js",
  "./assets/boardRuntime-hmz8c1My.js",
  "./assets/calendar-clock-BhP9tJIC.js",
  "./assets/calendar-days-EnN9kUef.js",
  "./assets/chevron-down-BzwFv_o2.js",
  "./assets/coach-BJIW-mXK.js",
  "./assets/compare-CMOPisK_.js",
  "./assets/copy-BvnI8lsB.js",
  "./assets/crosshair-DbOK_lj_.js",
  "./assets/crown-DabrWBKt.js",
  "./assets/crypto-CJXoe1sS.js",
  "./assets/download-DH13LpH0.js",
  "./assets/external-link-UfxDRAc_.js",
  "./assets/flame-Bn8_rcVb.js",
  "./assets/gameMatch-l5qdZ6MR.js",
  "./assets/index-B6Zbs6Hy.js",
  "./assets/index-BvoSIGsI.css",
  "./assets/instrument-serif-latin-400-italic-DKMiL14s.woff2",
  "./assets/instrument-serif-latin-400-italic-u__WvvIK.woff",
  "./assets/instrument-serif-latin-400-normal-BVbkICAY.woff",
  "./assets/instrument-serif-latin-400-normal-DnYpCC2O.woff2",
  "./assets/instrument-serif-latin-ext-400-italic-C9HzH3YL.woff2",
  "./assets/instrument-serif-latin-ext-400-italic-D7-lnxEk.woff",
  "./assets/instrument-serif-latin-ext-400-normal-C2je3j2s.woff2",
  "./assets/instrument-serif-latin-ext-400-normal-CFCUzsTy.woff",
  "./assets/labels-ByORqq72.js",
  "./assets/layout-grid-ioImx-Hh.js",
  "./assets/leaderboard-SXlrl2Zx.js",
  "./assets/lightbulb--vl-m-WI.js",
  "./assets/live-BmX8GQ8I.js",
  "./assets/liveShare-DJwgOdP1.js",
  "./assets/lock-SzsibW01.js",
  "./assets/log-out-iKs-10zH.js",
  "./assets/manrope-cyrillic-wght-normal-DfGDO6bq.woff2",
  "./assets/manrope-greek-wght-normal-DYTlBpHj.woff2",
  "./assets/manrope-latin-ext-wght-normal-C-cYlMBm.woff2",
  "./assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2",
  "./assets/manrope-vietnamese-wght-normal-CYN2vEce.woff2",
  "./assets/map-pin-D2K8b09P.js",
  "./assets/medal-Cdox2JWV.js",
  "./assets/megaphone-C4TJ8RGu.js",
  "./assets/moon-B0qyPHMR.js",
  "./assets/pen-line-BvaN5eq0.js",
  "./assets/pencil-BkxzrDBq.js",
  "./assets/physics-BmbLfaaj.js",
  "./assets/practice-BOrrIm8B.js",
  "./assets/qr-code-EmLppqJx.js",
  "./assets/refresh-cw-B9jkrxLZ.js",
  "./assets/rotate-ccw-B87in2DN.js",
  "./assets/runtime-C9600gyM.js",
  "./assets/search-BBmTjdG6.js",
  "./assets/send-C_x5-oyH.js",
  "./assets/settings-2-CvwaG8sg.js",
  "./assets/share-2-KFlLbWo4.js",
  "./assets/shield-exclamation-point-KCz7-LwU.js",
  "./assets/spectatorHost-CC-4xg1y.js",
  "./assets/square-AuHtAZer.js",
  "./assets/swords-BuC2p1TA.js",
  "./assets/target-H25CQC7b.js",
  "./assets/teamRatings-CMn2JM5F.js",
  "./assets/trending-up-DzNUkWa5.js",
  "./assets/tv-SvSzUdkT.js",
  "./assets/useNightLobby-CUKEcUz-.js",
  "./assets/users-Datxr1yW.js",
  "./assets/venues-C0U1Jbm-.js",
  "./assets/vibrate-BT3LFsh8.js",
  "./assets/volume-x-8ZP3QIFp.js",
  "./assets/wakeLock-B2MkXQQ_.js",
  "./assets/web-BIz-JcCf.js",
  "./assets/web-CPMYf55c.js",
  "./assets/web-CndJOdHn.js",
  "./assets/web-bjAxPAH7.js",
  "./assets/web-v_7fuIhM.js",
  "./assets/wifi-off-DHmTMsaD.js",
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
