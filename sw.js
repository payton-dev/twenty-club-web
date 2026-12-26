/* Twenty Club offline shell. Network-first so updates arrive immediately when online. */
const CACHE = 'twenty-club-shell-v3';
const CORE = ['./', './index.html', './manifest.webmanifest', './favicon.svg', './icons/icon-192.png', './icons/icon-512.png'];
// Replaced at build time with every hashed JS/CSS/font/icon emitted by Vite so the app works offline after the very first visit.
const PRECACHE_ASSETS = [
  "./assets/BoardHeatmap-C-T41L7b.js",
  "./assets/ClubhouseScreen-CeVHm3jB.js",
  "./assets/CoachLineupScreen-DvyNqQlc.js",
  "./assets/CoachScoutScreen-DA64fU9J.js",
  "./assets/CoachScreen-CmEsURKd.js",
  "./assets/CompareScreen-Iwli90w6.js",
  "./assets/CompetitionDetailScreen-D1cg7x_d.js",
  "./assets/CompetitionsScreen-DsUO4U9I.js",
  "./assets/DailyScreen-BX7V3VHF.js",
  "./assets/DuelScreen-DK6jzlQw.js",
  "./assets/GameCanvas-CEjh-eNI.js",
  "./assets/GameLeaderboardScreen-S0zfhdEs.js",
  "./assets/GameScreen-pzgUc3xx.js",
  "./assets/HelpSheet-DGSGlAov.js",
  "./assets/LiveCoScorerScreen-D4GUS244.js",
  "./assets/LiveSpectatorScreen-BXWiPfw_.js",
  "./assets/MatchScreen-CXzQphTW.js",
  "./assets/MatchesScreen-DHnJOfjg.js",
  "./assets/MoreScreen-hPipS6-C.js",
  "./assets/NightHostScreen-e3rNNEgL.js",
  "./assets/NightLobbyScreen-DCWxQMiE.js",
  "./assets/NightTableScreen-ZC6TScp6.js",
  "./assets/PlayHistoryScreen-D95X7oyH.js",
  "./assets/PlayHubScreen-DEUeziXT.js",
  "./assets/PlayerDetailScreen-B_GWLGUv.js",
  "./assets/PlayerPickerSheet-DFb-acoa.js",
  "./assets/PracticeDrillScreen-BcIQPq_T.js",
  "./assets/PracticeScreen-DJfLg4UJ.js",
  "./assets/QrCode-DN61o9R9.js",
  "./assets/RangeFilter-Ca6lAXTJ.js",
  "./assets/RecapScreen-Cp9vF-_R.js",
  "./assets/RemoteGameScreen-BSEz8yOx.js",
  "./assets/RoundEntryScreen-CQ4T9ROd.js",
  "./assets/RulesScreen-DhRP1agC.js",
  "./assets/ScoreboardInsights-CgN7e6MC.js",
  "./assets/SetupScreen-xSydJS8J.js",
  "./assets/SoloBoard-BrswdwmQ.js",
  "./assets/StatsScreen-DVcGMZe_.js",
  "./assets/SummaryScreen-DQofnZCt.js",
  "./assets/TableScoreboard-DLMkYeH2.js",
  "./assets/TableScreen-rBSj-oDP.js",
  "./assets/TallyPanel-DcCVJKDm.js",
  "./assets/TeamDetailScreen-BVAT4GlC.js",
  "./assets/TeamsScreen-DGUy1G1H.js",
  "./assets/TransferScreen-CV9u2B05.js",
  "./assets/TrashScreen-BS4JI11c.js",
  "./assets/VenueDetailScreen-Dq6FdqRP.js",
  "./assets/VenuesScreen-CBV6xSOA.js",
  "./assets/WrappedScreen-Dbl20UAM.js",
  "./assets/achievements-B5ZpiMph.js",
  "./assets/analytics-CJiP3tm6.js",
  "./assets/archive-DzWVV6Ei.js",
  "./assets/archive-arrow-up-4fvnTewf.js",
  "./assets/audio-DCBqhk6_.js",
  "./assets/boardRuntime-DNgPPZH5.js",
  "./assets/calendar-clock-D2aHa9Ns.js",
  "./assets/calendar-days-BjqnkDui.js",
  "./assets/chevron-down-CvrkbaGW.js",
  "./assets/coach-cWLqwmuB.js",
  "./assets/compare-CxTz2HD8.js",
  "./assets/copy-CXpj1je8.js",
  "./assets/crosshair-DfZ4IGHf.js",
  "./assets/crown-DIxBUx0P.js",
  "./assets/crypto-DJxbWmCA.js",
  "./assets/download-Dbav6R0Z.js",
  "./assets/external-link-pDbo66jq.js",
  "./assets/flame-Cx6OZ5h1.js",
  "./assets/gameMatch-BiM0euyM.js",
  "./assets/index-28PvtUIc.css",
  "./assets/index-WnK66Nop.js",
  "./assets/instrument-serif-latin-400-italic-DKMiL14s.woff2",
  "./assets/instrument-serif-latin-400-italic-u__WvvIK.woff",
  "./assets/instrument-serif-latin-400-normal-BVbkICAY.woff",
  "./assets/instrument-serif-latin-400-normal-DnYpCC2O.woff2",
  "./assets/instrument-serif-latin-ext-400-italic-C9HzH3YL.woff2",
  "./assets/instrument-serif-latin-ext-400-italic-D7-lnxEk.woff",
  "./assets/instrument-serif-latin-ext-400-normal-C2je3j2s.woff2",
  "./assets/instrument-serif-latin-ext-400-normal-CFCUzsTy.woff",
  "./assets/labels-JKIx2Qj7.js",
  "./assets/layout-grid-DvRoYDEA.js",
  "./assets/leaderboard-DbkSTAaN.js",
  "./assets/lightbulb-h8uMHkTv.js",
  "./assets/live-BMPfHCvr.js",
  "./assets/liveShare-PLhECYCr.js",
  "./assets/lock-DaTfbAza.js",
  "./assets/log-out-BKGB1Ptl.js",
  "./assets/manrope-cyrillic-wght-normal-DfGDO6bq.woff2",
  "./assets/manrope-greek-wght-normal-DYTlBpHj.woff2",
  "./assets/manrope-latin-ext-wght-normal-C-cYlMBm.woff2",
  "./assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2",
  "./assets/manrope-vietnamese-wght-normal-CYN2vEce.woff2",
  "./assets/map-pin-B9myEZuM.js",
  "./assets/medal-Bv3HT3HS.js",
  "./assets/megaphone-DwziS4F9.js",
  "./assets/moon-ClfnUvH2.js",
  "./assets/pen-line-BAVAkbVc.js",
  "./assets/pencil-DDNpgpht.js",
  "./assets/physics-1kwuspTY.js",
  "./assets/practice-SepoCe4c.js",
  "./assets/qr-code-4bmQoK3X.js",
  "./assets/refresh-cw-DyS9xydc.js",
  "./assets/rotate-ccw-B9kgfvpm.js",
  "./assets/runtime-C-eOmcOu.js",
  "./assets/search-Du4_dCzx.js",
  "./assets/send-D_0YahU6.js",
  "./assets/settings-2-IPvx-uMF.js",
  "./assets/share-2-D6gByvy0.js",
  "./assets/shield-exclamation-point-BHZuYmUT.js",
  "./assets/spectatorHost-CekZGAVy.js",
  "./assets/square-Cb7Tb7jm.js",
  "./assets/swords-BBYJcjPJ.js",
  "./assets/target-CBa8ELze.js",
  "./assets/teamRatings-dIAzaGnt.js",
  "./assets/trending-up-IK3WIa3M.js",
  "./assets/tv-CR5ETN_t.js",
  "./assets/useNightLobby-S5iAiKy3.js",
  "./assets/users-Cs79aO8K.js",
  "./assets/venues-BYdWst_K.js",
  "./assets/vibrate-iKgZ7wRH.js",
  "./assets/volume-x-Ch27OnSw.js",
  "./assets/wakeLock-B2MkXQQ_.js",
  "./assets/web-CGjF6MVo.js",
  "./assets/web-CZZEwk6a.js",
  "./assets/web-CgYdI71o.js",
  "./assets/web-WVt6BXZq.js",
  "./assets/web-vMaMggLJ.js",
  "./assets/wifi-off-DVPhtfDp.js",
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
