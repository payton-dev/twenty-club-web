/* Twenty Club offline shell. Network-first so updates arrive immediately when online. */
const CACHE = 'twenty-club-shell-v3';
const CORE = ['./', './index.html', './manifest.webmanifest', './favicon.svg', './icons/icon-192.png', './icons/icon-512.png'];
// Replaced at build time with every hashed JS/CSS/font/icon emitted by Vite so the app works offline after the very first visit.
const PRECACHE_ASSETS = [
  "./assets/BoardHeatmap-BZStG31b.js",
  "./assets/ClubhouseScreen-DgjLuVvN.js",
  "./assets/CoachLineupScreen-VAYJm-fT.js",
  "./assets/CoachScoutScreen-CZBRGcep.js",
  "./assets/CoachScreen-BiHaeky1.js",
  "./assets/CompareScreen-B8K0Wreg.js",
  "./assets/CompetitionDetailScreen-C6mf8DPP.js",
  "./assets/CompetitionsScreen-NhIYhe0P.js",
  "./assets/DailyScreen-BnovFZBf.js",
  "./assets/DuelScreen-BnI6v0Hu.js",
  "./assets/GameCanvas-DsYEiK8R.js",
  "./assets/GameLeaderboardScreen-vMl7wIu3.js",
  "./assets/GameScreen-eQy7zlus.js",
  "./assets/HelpSheet-C7XEiXZx.js",
  "./assets/LiveCoScorerScreen-BJqqgS8g.js",
  "./assets/LiveSpectatorScreen-CdzswdNC.js",
  "./assets/MatchScreen-Djy3ON_U.js",
  "./assets/MatchesScreen-XQIDOi1m.js",
  "./assets/MoreScreen-CFih-ybk.js",
  "./assets/NightHostScreen-CEuCwc9Y.js",
  "./assets/NightLobbyScreen-Bxm0BgWf.js",
  "./assets/NightTableScreen-OCTqOhZh.js",
  "./assets/PlayHistoryScreen-iwtdaObf.js",
  "./assets/PlayHubScreen-l9yx_ZK7.js",
  "./assets/PlayerDetailScreen-x2fWb8qz.js",
  "./assets/PlayerPickerSheet-CTcm3X12.js",
  "./assets/PracticeDrillScreen-D2hlCvPe.js",
  "./assets/PracticeScreen-Bh1TSxP6.js",
  "./assets/QrCode-Z1pUMB3c.js",
  "./assets/RangeFilter-BMjY4kQL.js",
  "./assets/RecapScreen-CaQ__rLW.js",
  "./assets/RemoteGameScreen-DAqVxa9O.js",
  "./assets/RoundEntryScreen-DKSNY8Qq.js",
  "./assets/RulesScreen-CDMLf7H0.js",
  "./assets/ScoreboardInsights-zI4avEmP.js",
  "./assets/SetupScreen-B-4RSeTj.js",
  "./assets/SoloBoard-BSCZaeFV.js",
  "./assets/StatsScreen-BpoPUtdS.js",
  "./assets/SummaryScreen-qL2HLMz2.js",
  "./assets/TableScoreboard-DGB8MYmP.js",
  "./assets/TableScreen-CW3BKtjA.js",
  "./assets/TallyPanel-B5uXYAR-.js",
  "./assets/TeamDetailScreen-BJykeTZo.js",
  "./assets/TeamsScreen-DwwLCMQY.js",
  "./assets/TransferScreen-CMyqoYor.js",
  "./assets/TrashScreen-CuJuTCNL.js",
  "./assets/VenueDetailScreen-C1pj8lmw.js",
  "./assets/VenuesScreen-CTkbyq94.js",
  "./assets/WrappedScreen-Ccl9lPJm.js",
  "./assets/achievements-CqD_gTbY.js",
  "./assets/analytics-kATa7Ga1.js",
  "./assets/archive-BF6YTfPR.js",
  "./assets/archive-arrow-up-BEZB2i6_.js",
  "./assets/audio-DCBqhk6_.js",
  "./assets/boardRuntime-DRaFFAsG.js",
  "./assets/calendar-clock-CSWT0v5q.js",
  "./assets/calendar-days-Bn_S09eY.js",
  "./assets/chevron-down-8qvO-pvM.js",
  "./assets/coach-DfaVQVSs.js",
  "./assets/compare-DaGGA40v.js",
  "./assets/copy-CHqcrT6S.js",
  "./assets/crosshair-CsYEom1a.js",
  "./assets/crown-C6ecSJoy.js",
  "./assets/crypto-PpelTvBU.js",
  "./assets/download-C3jwtatd.js",
  "./assets/external-link-CL9uYhZj.js",
  "./assets/flame-CsE7Mj6T.js",
  "./assets/gameMatch-BpOvWUaX.js",
  "./assets/index-BEPjAhWS.css",
  "./assets/index-d2qrD98Z.js",
  "./assets/instrument-serif-latin-400-italic-DKMiL14s.woff2",
  "./assets/instrument-serif-latin-400-italic-u__WvvIK.woff",
  "./assets/instrument-serif-latin-400-normal-BVbkICAY.woff",
  "./assets/instrument-serif-latin-400-normal-DnYpCC2O.woff2",
  "./assets/instrument-serif-latin-ext-400-italic-C9HzH3YL.woff2",
  "./assets/instrument-serif-latin-ext-400-italic-D7-lnxEk.woff",
  "./assets/instrument-serif-latin-ext-400-normal-C2je3j2s.woff2",
  "./assets/instrument-serif-latin-ext-400-normal-CFCUzsTy.woff",
  "./assets/labels-BZhQe-l2.js",
  "./assets/layout-grid-BesrvZ49.js",
  "./assets/leaderboard-BdWf8gdk.js",
  "./assets/lightbulb-CzaEBAym.js",
  "./assets/live-BHIV9MPu.js",
  "./assets/liveShare-8n3YMdBQ.js",
  "./assets/lock-CrpGpPaA.js",
  "./assets/log-out-wwJsmHy5.js",
  "./assets/manrope-cyrillic-wght-normal-DfGDO6bq.woff2",
  "./assets/manrope-greek-wght-normal-DYTlBpHj.woff2",
  "./assets/manrope-latin-ext-wght-normal-C-cYlMBm.woff2",
  "./assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2",
  "./assets/manrope-vietnamese-wght-normal-CYN2vEce.woff2",
  "./assets/map-pin-DweO9tVs.js",
  "./assets/medal-D9IGUe-X.js",
  "./assets/megaphone-CgfwFJpg.js",
  "./assets/moon-pwj_zvJC.js",
  "./assets/pen-line-BywAoUax.js",
  "./assets/pencil-DTc3gsn1.js",
  "./assets/physics-DcSM-nnl.js",
  "./assets/practice-JkxPAxnQ.js",
  "./assets/qr-code-D5o0KmiU.js",
  "./assets/refresh-cw-BLYr3iFb.js",
  "./assets/rotate-ccw-PLFTxlbV.js",
  "./assets/runtime-uxR5Dr8p.js",
  "./assets/search-C_UgpFu7.js",
  "./assets/send-lWR6HVTZ.js",
  "./assets/settings-2-DglmudDQ.js",
  "./assets/share-2-CxHJu_O5.js",
  "./assets/shield-exclamation-point-BBadhFJ8.js",
  "./assets/spectatorHost-Daz97tGX.js",
  "./assets/square-BOHccwI_.js",
  "./assets/swords-DmHJXlQz.js",
  "./assets/target-eaL4iicU.js",
  "./assets/teamRatings-BbZjWTrh.js",
  "./assets/trending-up-DS5Kvd_W.js",
  "./assets/tv-g65TE6LZ.js",
  "./assets/useNightLobby-Dptkceru.js",
  "./assets/users-CmM5GywF.js",
  "./assets/venues-E3i2IhPU.js",
  "./assets/vibrate-BcEJzMWC.js",
  "./assets/volume-x-fCNkmX1q.js",
  "./assets/wakeLock-B2MkXQQ_.js",
  "./assets/web-Bhu_y6TQ.js",
  "./assets/web-Bxq37xeE.js",
  "./assets/web-O8s0KiBa.js",
  "./assets/web-gohlWBRr.js",
  "./assets/web-yEpKW6zm.js",
  "./assets/wifi-off-BR5KZVrU.js",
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
