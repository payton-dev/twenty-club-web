/* Twenty Club offline shell. Network-first so updates arrive immediately when online. */
const CACHE = 'twenty-club-shell-v3';
const CORE = ['./', './index.html', './manifest.webmanifest', './favicon.svg', './icons/icon-192.png', './icons/icon-512.png'];
// Replaced at build time with every hashed JS/CSS/font/icon emitted by Vite so the app works offline after the very first visit.
const PRECACHE_ASSETS = [
  "./assets/BoardHeatmap-Dsz0AlrN.js",
  "./assets/ClubhouseScreen-CoW7nSBJ.js",
  "./assets/CoachLineupScreen-Cu4daovD.js",
  "./assets/CoachScoutScreen-DL-obULK.js",
  "./assets/CoachScreen-CEiQedeX.js",
  "./assets/CompareScreen-Cer644y4.js",
  "./assets/CompetitionDetailScreen-FKugFqxS.js",
  "./assets/CompetitionsScreen-DSJkiFb4.js",
  "./assets/DailyScreen-aZBgjzwH.js",
  "./assets/DuelScreen-DtDPF3ML.js",
  "./assets/GameCanvas-DnCOyEhr.js",
  "./assets/GameLeaderboardScreen-BEMqn3L1.js",
  "./assets/GameScreen-CshPmmgd.js",
  "./assets/HelpSheet-BcBxp6Vn.js",
  "./assets/LiveCoScorerScreen-Cu5RP_26.js",
  "./assets/LiveSpectatorScreen-DVno8lM1.js",
  "./assets/MatchScreen-CyUT1V6q.js",
  "./assets/MatchesScreen-CftGmU3U.js",
  "./assets/MoreScreen-KUL5XlWJ.js",
  "./assets/NightHostScreen-D7PlHi-Q.js",
  "./assets/NightLobbyScreen-C0lkWpYr.js",
  "./assets/NightTableScreen-DvnIsYpA.js",
  "./assets/PlayHistoryScreen-BvzL6AEE.js",
  "./assets/PlayHubScreen-DLpZ2XuJ.js",
  "./assets/PlayerDetailScreen-rkuz-D0P.js",
  "./assets/PlayerPickerSheet-CtJwkhuw.js",
  "./assets/PracticeDrillScreen-B65FzTbb.js",
  "./assets/PracticeScreen-Bao8_B5G.js",
  "./assets/QrCode-Ca5AHIln.js",
  "./assets/RangeFilter-3taURwPs.js",
  "./assets/RecapScreen-CL_vXmtF.js",
  "./assets/RemoteGameScreen-OGZtZ54r.js",
  "./assets/RoundEntryScreen-DlAYZxaZ.js",
  "./assets/RulesScreen-C-F0XvTe.js",
  "./assets/ScoreboardInsights-Cqhb6mC8.js",
  "./assets/SetupScreen-D9P69gKK.js",
  "./assets/SoloBoard-CXYCnzrD.js",
  "./assets/StatsScreen-CtfwzTzY.js",
  "./assets/SummaryScreen-BDqII0lQ.js",
  "./assets/TableScoreboard-Cq-BB1kD.js",
  "./assets/TableScreen-BxI2AwNA.js",
  "./assets/TallyPanel-SUKvnI_Z.js",
  "./assets/TeamDetailScreen-DpCYj-ev.js",
  "./assets/TeamsScreen--Cb_YY_T.js",
  "./assets/TransferScreen-DAq1zPjq.js",
  "./assets/TrashScreen-CQp5c3zw.js",
  "./assets/VenueDetailScreen-CkLmsgYN.js",
  "./assets/VenuesScreen-jH6FlpQQ.js",
  "./assets/WrappedScreen-D0aI31Gn.js",
  "./assets/achievements-ClWQrYZL.js",
  "./assets/analytics-Cy4zDYOO.js",
  "./assets/archive-DuXp0G1f.js",
  "./assets/archive-arrow-up-Du5sADOV.js",
  "./assets/audio-DCBqhk6_.js",
  "./assets/boardRuntime-BPgV-2xU.js",
  "./assets/calendar-clock-GwuH5nPd.js",
  "./assets/calendar-days-Pqj1dKvn.js",
  "./assets/chevron-down-DpLeR7oz.js",
  "./assets/coach-CZ2YznoP.js",
  "./assets/compare-ClU26VV0.js",
  "./assets/copy-CEvnewLe.js",
  "./assets/crosshair-CYQICbuv.js",
  "./assets/crown-C9r8tOWA.js",
  "./assets/download-BSvrOtBF.js",
  "./assets/external-link-DJO9G3EX.js",
  "./assets/flame-DnFWZq-t.js",
  "./assets/gameMatch-zNwgucIY.js",
  "./assets/index-B1iNuSYh.css",
  "./assets/index-tkSV1ss5.js",
  "./assets/instrument-serif-latin-400-italic-DKMiL14s.woff2",
  "./assets/instrument-serif-latin-400-italic-u__WvvIK.woff",
  "./assets/instrument-serif-latin-400-normal-BVbkICAY.woff",
  "./assets/instrument-serif-latin-400-normal-DnYpCC2O.woff2",
  "./assets/instrument-serif-latin-ext-400-italic-C9HzH3YL.woff2",
  "./assets/instrument-serif-latin-ext-400-italic-D7-lnxEk.woff",
  "./assets/instrument-serif-latin-ext-400-normal-C2je3j2s.woff2",
  "./assets/instrument-serif-latin-ext-400-normal-CFCUzsTy.woff",
  "./assets/layout-grid-ODmb_l9G.js",
  "./assets/leaderboard-CIs3i3_V.js",
  "./assets/lightbulb-BEVV8h2O.js",
  "./assets/live-rQSyDCKl.js",
  "./assets/liveShare-EgQXn-PX.js",
  "./assets/lock-CLW1x6YJ.js",
  "./assets/log-out-DLSg-FnV.js",
  "./assets/manrope-cyrillic-wght-normal-DfGDO6bq.woff2",
  "./assets/manrope-greek-wght-normal-DYTlBpHj.woff2",
  "./assets/manrope-latin-ext-wght-normal-C-cYlMBm.woff2",
  "./assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2",
  "./assets/manrope-vietnamese-wght-normal-CYN2vEce.woff2",
  "./assets/map-pin-DvoSRtIE.js",
  "./assets/medal-LEwIEmQr.js",
  "./assets/megaphone-BBJvPcq6.js",
  "./assets/moon-0XpZR3jX.js",
  "./assets/pen-line-DOqh-6tO.js",
  "./assets/pencil-B2zmSZKo.js",
  "./assets/physics-CYTkEuqL.js",
  "./assets/practice-DDqv66v4.js",
  "./assets/qr-code-Q993cx50.js",
  "./assets/refresh-cw-DfTPaqcE.js",
  "./assets/rotate-ccw-jpJrj4A_.js",
  "./assets/runtime-B8dRIBpr.js",
  "./assets/search-CyBq6U8X.js",
  "./assets/send-CWYK69hz.js",
  "./assets/settings-2-DcDQph8P.js",
  "./assets/share-2-BXeVF_ye.js",
  "./assets/shield-exclamation-point-CVPfKMhG.js",
  "./assets/spectatorHost-CQSCiFnn.js",
  "./assets/square-iTSUYV0j.js",
  "./assets/swords-mwWi7woO.js",
  "./assets/target-CpXAT_A6.js",
  "./assets/teamRatings-DtSoxA3T.js",
  "./assets/trending-up-C5PsHbWL.js",
  "./assets/tv-CpwpimJR.js",
  "./assets/upload-Cj-EagFm.js",
  "./assets/useNightLobby-B3yY1V1N.js",
  "./assets/users-C1z9ZVnE.js",
  "./assets/venues-DrPWD6ed.js",
  "./assets/vibrate-cgTmTe-r.js",
  "./assets/volume-x-CvO2zpLj.js",
  "./assets/wakeLock-B2MkXQQ_.js",
  "./assets/web-BDL8LmLF.js",
  "./assets/web-Bg7Zg-4i.js",
  "./assets/web-DZMfZS0p.js",
  "./assets/web-NPLWy4NH.js",
  "./assets/web-rOQ34lvE.js",
  "./assets/wifi-off-C3PWRgDL.js",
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
