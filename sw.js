/* Twenty Club offline shell. Network-first so updates arrive immediately when online. */
const CACHE = 'twenty-club-shell-v3';
const CORE = ['./', './index.html', './manifest.webmanifest', './favicon.svg', './icons/icon-192.png', './icons/icon-512.png'];
// Replaced at build time with every hashed JS/CSS/font/icon emitted by Vite so the app works offline after the very first visit.
const PRECACHE_ASSETS = [
  "./assets/BoardHeatmap-BYQJRSpx.js",
  "./assets/ClubhouseScreen-Brr0BQT0.js",
  "./assets/CoachLineupScreen-DmTsWPr9.js",
  "./assets/CoachScoutScreen-BbaD5aYO.js",
  "./assets/CoachScreen-M0Ndw4Lt.js",
  "./assets/CompareScreen-CM3KH_vb.js",
  "./assets/CompetitionDetailScreen-Duks9yil.js",
  "./assets/CompetitionsScreen-DPlIULCn.js",
  "./assets/DailyScreen-BAPHWW3b.js",
  "./assets/DuelScreen-DFtpe85E.js",
  "./assets/GameCanvas-J8d9KrgW.js",
  "./assets/GameLeaderboardScreen-OwPYmCSE.js",
  "./assets/GameScreen-oBc3LDdo.js",
  "./assets/HelpSheet-ByflbUhi.js",
  "./assets/LiveCoScorerScreen-BL36Iwec.js",
  "./assets/LiveSpectatorScreen-CH03s0vc.js",
  "./assets/MatchScreen-BGx8t8aC.js",
  "./assets/MatchesScreen-Cq_UBhvj.js",
  "./assets/MoreScreen-WY4wog6p.js",
  "./assets/NightHostScreen-D__-uw3Y.js",
  "./assets/NightLobbyScreen-DgJYz8_0.js",
  "./assets/NightTableScreen-DCzHbdd4.js",
  "./assets/PlayHistoryScreen-TabxZp8K.js",
  "./assets/PlayHubScreen-sqbD7r0F.js",
  "./assets/PlayerDetailScreen-js-j6Q1O.js",
  "./assets/PlayerPickerSheet-CyKNN2aC.js",
  "./assets/PracticeDrillScreen-BGk_lMrm.js",
  "./assets/PracticeScreen-CQNlW0Ke.js",
  "./assets/QrCode-ChFarFZM.js",
  "./assets/RangeFilter-EzlbrelR.js",
  "./assets/RecapScreen-1H53IrC9.js",
  "./assets/RemoteGameScreen-CHzUPaWa.js",
  "./assets/RoundEntryScreen-DnPiKpmM.js",
  "./assets/RulesScreen-DWQlWdbt.js",
  "./assets/ScoreboardInsights-C9aiyzIu.js",
  "./assets/SetupScreen-Bx58XDr-.js",
  "./assets/SoloBoard-CapAen7l.js",
  "./assets/StatsScreen-DlgDqyYG.js",
  "./assets/SummaryScreen-BNA8bNdu.js",
  "./assets/TableScoreboard-BxAjfPKO.js",
  "./assets/TableScreen-0fdCTMPK.js",
  "./assets/TallyPanel-BQPmXXKf.js",
  "./assets/TeamDetailScreen-DwBjF4UG.js",
  "./assets/TeamsScreen-CoSwXowZ.js",
  "./assets/TransferScreen-D2McnsYY.js",
  "./assets/TrashScreen-C2siFGAT.js",
  "./assets/VenueDetailScreen-B1xqCDAN.js",
  "./assets/VenuesScreen-n2EimbMh.js",
  "./assets/WrappedScreen-C9GOlDR3.js",
  "./assets/achievements-NTfyzv_r.js",
  "./assets/analytics-BpYGm6jZ.js",
  "./assets/archive-DDc5Dr2-.js",
  "./assets/archive-arrow-up-E_snPyNo.js",
  "./assets/audio-DCBqhk6_.js",
  "./assets/boardRuntime-Z7BThNpt.js",
  "./assets/calendar-clock-Cj2_3zdu.js",
  "./assets/calendar-days-Chgey6Vb.js",
  "./assets/chevron-down-BlVM8kSl.js",
  "./assets/coach-B8kOlr3x.js",
  "./assets/compare-BDPjKml-.js",
  "./assets/copy-CyMNFRYu.js",
  "./assets/crosshair-sebK1lv1.js",
  "./assets/crown-BphDK81l.js",
  "./assets/crypto-BjMOGsMN.js",
  "./assets/download-BH9UMJYM.js",
  "./assets/external-link-BfDtd8HN.js",
  "./assets/flame-eAI2EsXP.js",
  "./assets/gameMatch-V_vZenJx.js",
  "./assets/index-C5NlhLai.css",
  "./assets/index-Dwt4MYnQ.js",
  "./assets/instrument-serif-latin-400-italic-DKMiL14s.woff2",
  "./assets/instrument-serif-latin-400-italic-u__WvvIK.woff",
  "./assets/instrument-serif-latin-400-normal-BVbkICAY.woff",
  "./assets/instrument-serif-latin-400-normal-DnYpCC2O.woff2",
  "./assets/instrument-serif-latin-ext-400-italic-C9HzH3YL.woff2",
  "./assets/instrument-serif-latin-ext-400-italic-D7-lnxEk.woff",
  "./assets/instrument-serif-latin-ext-400-normal-C2je3j2s.woff2",
  "./assets/instrument-serif-latin-ext-400-normal-CFCUzsTy.woff",
  "./assets/labels-27N6g9N5.js",
  "./assets/layout-grid-CrbkVyRy.js",
  "./assets/leaderboard-DmuIQbgG.js",
  "./assets/lightbulb-Cn7TpOEE.js",
  "./assets/live-BhyevzPN.js",
  "./assets/liveShare-DQclyCpN.js",
  "./assets/lock-CQ1vqIhT.js",
  "./assets/log-out-BYrf42Lq.js",
  "./assets/manrope-cyrillic-wght-normal-DfGDO6bq.woff2",
  "./assets/manrope-greek-wght-normal-DYTlBpHj.woff2",
  "./assets/manrope-latin-ext-wght-normal-C-cYlMBm.woff2",
  "./assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2",
  "./assets/manrope-vietnamese-wght-normal-CYN2vEce.woff2",
  "./assets/map-pin-DUFYwiEO.js",
  "./assets/medal-YwKfjam5.js",
  "./assets/megaphone-C1k8cFRu.js",
  "./assets/moon-DgSr-Erq.js",
  "./assets/pen-line-Cue4kwBE.js",
  "./assets/pencil-M6kosmhl.js",
  "./assets/physics-Dc0CFkYH.js",
  "./assets/practice-CpQEpWEt.js",
  "./assets/qr-code-DdJA8Nsz.js",
  "./assets/refresh-cw-Bx9RIrme.js",
  "./assets/rotate-ccw-NXw8tfVt.js",
  "./assets/runtime-DlsFB2Pi.js",
  "./assets/search-BeH5mTEp.js",
  "./assets/send-PgcaaXtn.js",
  "./assets/settings-2-j3656O4p.js",
  "./assets/share-2-CJz6pSSZ.js",
  "./assets/shield-exclamation-point-CrNPcZt2.js",
  "./assets/spectatorHost-DfZVHtC8.js",
  "./assets/square-qCDVgMJv.js",
  "./assets/swords-cWMPVD82.js",
  "./assets/target-CN1kfHbG.js",
  "./assets/teamRatings-BFxaSfx_.js",
  "./assets/trending-up-CqLbp_Ks.js",
  "./assets/tv-DlJ931WP.js",
  "./assets/useNightLobby-gzvHXwdB.js",
  "./assets/users-1DUaWh3d.js",
  "./assets/venues-CncHRwmJ.js",
  "./assets/vibrate-BB8T9Eqq.js",
  "./assets/volume-x-CPF2xx4D.js",
  "./assets/wakeLock-B2MkXQQ_.js",
  "./assets/web-CzeZV2EV.js",
  "./assets/web-DDaD1fCL.js",
  "./assets/web-HChymsPc.js",
  "./assets/web-dPRMYEMa.js",
  "./assets/web-xgBM51Yr.js",
  "./assets/wifi-off-CrWBJFRH.js",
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
