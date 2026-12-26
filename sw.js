/* Twenty Club offline shell. Network-first so updates arrive immediately when online. */
const CACHE = 'twenty-club-shell-v3';
const CORE = ['./', './index.html', './manifest.webmanifest', './favicon.svg', './icons/icon-192.png', './icons/icon-512.png'];
// Replaced at build time with every hashed JS/CSS/font/icon emitted by Vite so the app works offline after the very first visit.
const PRECACHE_ASSETS = [
  "./assets/BoardHeatmap-CCeX_3Iv.js",
  "./assets/ClubhouseScreen-BRQhntFf.js",
  "./assets/CoachLineupScreen-ZxXUufww.js",
  "./assets/CoachScoutScreen-CZkCcdWm.js",
  "./assets/CoachScreen-fucQ9wwP.js",
  "./assets/CompareScreen-B_sJOzWl.js",
  "./assets/CompetitionDetailScreen-IjtYQHPv.js",
  "./assets/CompetitionsScreen-yTMSw8yp.js",
  "./assets/DailyScreen-BYUIQAhm.js",
  "./assets/DuelScreen-Dql-ynjp.js",
  "./assets/GameCanvas-B5mMeqAu.js",
  "./assets/GameLeaderboardScreen-tM60lSaS.js",
  "./assets/GameScreen-6CWFMx3H.js",
  "./assets/HelpSheet-CGMAmbml.js",
  "./assets/LiveCoScorerScreen-C3kpQWdH.js",
  "./assets/LiveSpectatorScreen-Cea9UtdQ.js",
  "./assets/MatchScreen-M__mtoqu.js",
  "./assets/MatchesScreen-CcdBKqRC.js",
  "./assets/MoreScreen-hy7xM_P1.js",
  "./assets/NightHostScreen-D_CBmX0f.js",
  "./assets/NightLobbyScreen-BT3IrEmx.js",
  "./assets/NightTableScreen-BwlsLUL5.js",
  "./assets/PlayHistoryScreen-BzbIsDT5.js",
  "./assets/PlayHubScreen-BUig50bR.js",
  "./assets/PlayerDetailScreen-CZXjnf2Z.js",
  "./assets/PlayerPickerSheet-Zi6YIwMM.js",
  "./assets/PracticeDrillScreen-LsXfxg0s.js",
  "./assets/PracticeScreen-Bha5f3H-.js",
  "./assets/QrCode-CtHEuLDW.js",
  "./assets/RangeFilter-CY6yBM1S.js",
  "./assets/RecapScreen-Dn_T0-XY.js",
  "./assets/RemoteGameScreen-xmQSGqcx.js",
  "./assets/RoundEntryScreen-D91GlYfy.js",
  "./assets/RulesScreen-o5Bqf7k3.js",
  "./assets/ScoreboardInsights-BzkCWL1M.js",
  "./assets/SetupScreen-BR4aiJpn.js",
  "./assets/SoloBoard-B1cZMZtu.js",
  "./assets/StatsScreen-DtAJx2ie.js",
  "./assets/SummaryScreen-B7LLD2cs.js",
  "./assets/TableScoreboard-DJK4Ato6.js",
  "./assets/TableScreen-BxZ5mHuq.js",
  "./assets/TallyPanel-DOaCz7Gu.js",
  "./assets/TeamDetailScreen-Dc3F4Bo5.js",
  "./assets/TeamsScreen-DZdqc3Te.js",
  "./assets/TransferScreen-ClUj6MNA.js",
  "./assets/TrashScreen-BDlMgKJl.js",
  "./assets/VenueDetailScreen--RLuqrp8.js",
  "./assets/VenuesScreen-CpQ4DbIz.js",
  "./assets/WrappedScreen-DSM1b12f.js",
  "./assets/achievements-YDNVsq9N.js",
  "./assets/analytics-KiQYuMe4.js",
  "./assets/archive-CrmDBhye.js",
  "./assets/archive-arrow-up-pz3KluJV.js",
  "./assets/audio-DCBqhk6_.js",
  "./assets/boardRuntime-DnKhr_ns.js",
  "./assets/calendar-clock-XKa8Z5IF.js",
  "./assets/calendar-days-CmdnlmAz.js",
  "./assets/chevron-down-Dgy-Ve3a.js",
  "./assets/coach-DuTyYLRo.js",
  "./assets/compare-B1Wbt4ru.js",
  "./assets/copy-Dit4TIyy.js",
  "./assets/crosshair-F_V2knPH.js",
  "./assets/crown-DxGEdyUF.js",
  "./assets/crypto-Bwc__AJd.js",
  "./assets/download-D5lXWJSM.js",
  "./assets/external-link-FM8wrMvI.js",
  "./assets/flame-j_w6w3vF.js",
  "./assets/gameMatch-BbMHWof1.js",
  "./assets/index-BvoSIGsI.css",
  "./assets/index-D9X_j2Mc.js",
  "./assets/instrument-serif-latin-400-italic-DKMiL14s.woff2",
  "./assets/instrument-serif-latin-400-italic-u__WvvIK.woff",
  "./assets/instrument-serif-latin-400-normal-BVbkICAY.woff",
  "./assets/instrument-serif-latin-400-normal-DnYpCC2O.woff2",
  "./assets/instrument-serif-latin-ext-400-italic-C9HzH3YL.woff2",
  "./assets/instrument-serif-latin-ext-400-italic-D7-lnxEk.woff",
  "./assets/instrument-serif-latin-ext-400-normal-C2je3j2s.woff2",
  "./assets/instrument-serif-latin-ext-400-normal-CFCUzsTy.woff",
  "./assets/labels-B1rlRxjB.js",
  "./assets/layout-grid-CZl6erQW.js",
  "./assets/leaderboard-C7RgUzVU.js",
  "./assets/lightbulb-DHtGBFET.js",
  "./assets/live-aow6zoPy.js",
  "./assets/liveShare-CN_EdTMn.js",
  "./assets/lock-C5V_XXvG.js",
  "./assets/log-out-DgOWoqPb.js",
  "./assets/manrope-cyrillic-wght-normal-DfGDO6bq.woff2",
  "./assets/manrope-greek-wght-normal-DYTlBpHj.woff2",
  "./assets/manrope-latin-ext-wght-normal-C-cYlMBm.woff2",
  "./assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2",
  "./assets/manrope-vietnamese-wght-normal-CYN2vEce.woff2",
  "./assets/map-pin-Cu7-__gO.js",
  "./assets/medal-ByJNxuuy.js",
  "./assets/megaphone-D-T35PPA.js",
  "./assets/moon-BnKxK-yV.js",
  "./assets/pen-line-Diza1twu.js",
  "./assets/pencil-VndgqFf9.js",
  "./assets/physics-CWv2BwCN.js",
  "./assets/practice-BvIJoE_i.js",
  "./assets/qr-code-B21vzlFX.js",
  "./assets/refresh-cw-BVmKKpmj.js",
  "./assets/rotate-ccw-SB_1dquP.js",
  "./assets/runtime-B5OLoYJ3.js",
  "./assets/search-Dp-ExAcz.js",
  "./assets/send-CqE1ybFh.js",
  "./assets/settings-2-CWxbn0W0.js",
  "./assets/share-2-BNGgsdge.js",
  "./assets/shield-exclamation-point-DGBU3z_4.js",
  "./assets/spectatorHost-CD4Lw2i9.js",
  "./assets/square-WL8K1sk5.js",
  "./assets/swords-vzVhDLoV.js",
  "./assets/target-ailC4aWt.js",
  "./assets/teamRatings-CHB2yGAE.js",
  "./assets/trending-up-X8ERHRNt.js",
  "./assets/tv-Dsl0f5ha.js",
  "./assets/useNightLobby-DtMIdhtS.js",
  "./assets/users-Bajov3YS.js",
  "./assets/venues-Dx78tkim.js",
  "./assets/vibrate-CQgx5-Rg.js",
  "./assets/volume-x-BL1-T01G.js",
  "./assets/wakeLock-B2MkXQQ_.js",
  "./assets/web-C49ObLm-.js",
  "./assets/web-CBwIyqg5.js",
  "./assets/web-CdXA0GDM.js",
  "./assets/web-CsrjHijM.js",
  "./assets/web-DJKtKccn.js",
  "./assets/wifi-off-DkV-TCCZ.js",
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
