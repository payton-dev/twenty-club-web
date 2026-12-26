/* Twenty Club offline shell. Network-first so updates arrive immediately when online. */
const CACHE = 'twenty-club-shell-v3';
const CORE = ['./', './index.html', './manifest.webmanifest', './favicon.svg', './icons/icon-192.png', './icons/icon-512.png'];
// Replaced at build time with every hashed JS/CSS/font/icon emitted by Vite so the app works offline after the very first visit.
const PRECACHE_ASSETS = [
  "./assets/BoardHeatmap-De1c4O1g.js",
  "./assets/ClubhouseScreen-DBOCE8Zt.js",
  "./assets/CoachLineupScreen-BDA1FkDd.js",
  "./assets/CoachScoutScreen-Chr1z0cv.js",
  "./assets/CoachScreen-CJjQZbVX.js",
  "./assets/CompareScreen-BC5K-seP.js",
  "./assets/CompetitionDetailScreen-Cg1BUuyE.js",
  "./assets/CompetitionsScreen-x6f2Mgbc.js",
  "./assets/DailyScreen-C5syPlMt.js",
  "./assets/DuelScreen-UpSDd2uw.js",
  "./assets/GameCanvas-DEO7NrUm.js",
  "./assets/GameLeaderboardScreen-DLhmwcPj.js",
  "./assets/GameScreen-Tllxaj1G.js",
  "./assets/HelpSheet-XBxF13gK.js",
  "./assets/LiveCoScorerScreen-hG1ITOIk.js",
  "./assets/LiveSpectatorScreen-Cckw8lWC.js",
  "./assets/MatchScreen-Bh2n8vrh.js",
  "./assets/MatchesScreen-8syapMjZ.js",
  "./assets/MoreScreen-DhDythya.js",
  "./assets/NightHostScreen-qhPzdvEf.js",
  "./assets/NightLobbyScreen-BOO7w_B1.js",
  "./assets/NightTableScreen-CLP5qQZO.js",
  "./assets/PlayHistoryScreen--X7Va4hl.js",
  "./assets/PlayHubScreen-CBfXdzf2.js",
  "./assets/PlayerDetailScreen-C8BlbqLU.js",
  "./assets/PlayerPickerSheet-DgA4yWlJ.js",
  "./assets/PracticeDrillScreen-DZBZsO2N.js",
  "./assets/PracticeScreen-kfzIRWqh.js",
  "./assets/QrCode-unbwpzCx.js",
  "./assets/RangeFilter-DgTvXrph.js",
  "./assets/RecapScreen-WBKRIG1d.js",
  "./assets/RemoteGameScreen-C1mND63d.js",
  "./assets/RoundEntryScreen-CPEBdLP_.js",
  "./assets/RulesScreen-B3FD-HsX.js",
  "./assets/ScoreboardInsights-D6wWLFzx.js",
  "./assets/SetupScreen-XVyLoHo_.js",
  "./assets/SoloBoard-Dg93r5kM.js",
  "./assets/StatsScreen-BNAUyeeQ.js",
  "./assets/SummaryScreen-BvC-Cj-2.js",
  "./assets/TableScoreboard-zvqRMh5Q.js",
  "./assets/TableScreen-C54-kVbg.js",
  "./assets/TallyPanel-BzPqHneZ.js",
  "./assets/TeamDetailScreen-Bietf8Gz.js",
  "./assets/TeamsScreen-Bv88-mnq.js",
  "./assets/TransferScreen-Cx0uzBzo.js",
  "./assets/TrashScreen-ADY_H3_B.js",
  "./assets/VenueDetailScreen-CDdqRF1p.js",
  "./assets/VenuesScreen-BuVUL_dQ.js",
  "./assets/WrappedScreen-Bn5cedRp.js",
  "./assets/achievements-ByYxQM_J.js",
  "./assets/analytics-IzTszYEt.js",
  "./assets/archive-CWq2_f9N.js",
  "./assets/archive-arrow-up-YJUcM9EU.js",
  "./assets/audio-DCBqhk6_.js",
  "./assets/boardRuntime-DvY2-2GS.js",
  "./assets/calendar-clock-BPvR0r0_.js",
  "./assets/calendar-days-BWjzitpK.js",
  "./assets/chevron-down-CvfSgc_1.js",
  "./assets/coach-2MjYxwW-.js",
  "./assets/compare-BIJneXNY.js",
  "./assets/copy-BQY_EuM3.js",
  "./assets/crosshair-NMfquY0N.js",
  "./assets/crown-kRAbQCw2.js",
  "./assets/crypto-BC-YWdHh.js",
  "./assets/download-CsgxU_lK.js",
  "./assets/external-link-C49AE2he.js",
  "./assets/flame-B3Fdahva.js",
  "./assets/gameMatch-BQCVpKNN.js",
  "./assets/index-BvoSIGsI.css",
  "./assets/index-DzBpaDtZ.js",
  "./assets/instrument-serif-latin-400-italic-DKMiL14s.woff2",
  "./assets/instrument-serif-latin-400-italic-u__WvvIK.woff",
  "./assets/instrument-serif-latin-400-normal-BVbkICAY.woff",
  "./assets/instrument-serif-latin-400-normal-DnYpCC2O.woff2",
  "./assets/instrument-serif-latin-ext-400-italic-C9HzH3YL.woff2",
  "./assets/instrument-serif-latin-ext-400-italic-D7-lnxEk.woff",
  "./assets/instrument-serif-latin-ext-400-normal-C2je3j2s.woff2",
  "./assets/instrument-serif-latin-ext-400-normal-CFCUzsTy.woff",
  "./assets/labels-DXFJcwrv.js",
  "./assets/layout-grid-BoCOPtga.js",
  "./assets/leaderboard-Bdc_jhl9.js",
  "./assets/lightbulb-BJTnm3pu.js",
  "./assets/live-CQSrMYWp.js",
  "./assets/liveShare-DnpPF_sP.js",
  "./assets/lock-B9VWKAnb.js",
  "./assets/log-out-DbFXkTfD.js",
  "./assets/manrope-cyrillic-wght-normal-DfGDO6bq.woff2",
  "./assets/manrope-greek-wght-normal-DYTlBpHj.woff2",
  "./assets/manrope-latin-ext-wght-normal-C-cYlMBm.woff2",
  "./assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2",
  "./assets/manrope-vietnamese-wght-normal-CYN2vEce.woff2",
  "./assets/map-pin-BoQUUD-M.js",
  "./assets/medal-BBIb90nM.js",
  "./assets/megaphone-DaW3KBwb.js",
  "./assets/moon-C3sK1yCz.js",
  "./assets/pen-line-CgSsnXJz.js",
  "./assets/pencil-E0F8ZJlb.js",
  "./assets/physics-3voW6elr.js",
  "./assets/practice-CziQbjWw.js",
  "./assets/qr-code-DmJ9VgyM.js",
  "./assets/refresh-cw-CdeWb-3R.js",
  "./assets/rotate-ccw-Bwrdo6dp.js",
  "./assets/runtime-DsWjliGm.js",
  "./assets/search-BCzgubyR.js",
  "./assets/send-BZ9Yeuh8.js",
  "./assets/settings-2-CMuHt8N6.js",
  "./assets/share-2-BhAzbqp0.js",
  "./assets/shield-exclamation-point-BOFdRUiV.js",
  "./assets/spectatorHost-CddYJWCR.js",
  "./assets/square-BKHzJu33.js",
  "./assets/swords-CPAuc8Iz.js",
  "./assets/target-bP9bFitn.js",
  "./assets/teamRatings-D7jkIKh3.js",
  "./assets/trending-up-5bfEBFwU.js",
  "./assets/tv-s1UuHxqB.js",
  "./assets/useNightLobby-CmfVjKAl.js",
  "./assets/users-DIVRDSZO.js",
  "./assets/venues-NmqHMNVI.js",
  "./assets/vibrate-BWPVsbil.js",
  "./assets/volume-x-BjqqVIZ4.js",
  "./assets/wakeLock-B2MkXQQ_.js",
  "./assets/web-CIrqtajP.js",
  "./assets/web-CxeeWX5N.js",
  "./assets/web-DOmwx-Ns.js",
  "./assets/web-uUSs006g.js",
  "./assets/web-xOjPlHsn.js",
  "./assets/wifi-off-CxgaSOqW.js",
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
