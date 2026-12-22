(() => {
  'use strict';

  const TRACKS = [
    {
      id: 'classic', title: 'Classic', artist: 'CYPRESS SIAH × Flowst', type: 'Single', year: '2026',
      platform: 'Vwaza Music', url: 'https://music.vwaza.com/song/classic-__-cypress-siah_-x-_-flowst-_-prodby-djlex-p-st-rec-01-fdc75c53',
      bpm: 'Trap', key: 'Prod. DjLex-p @ ST Rec', duration: '4:18', durationSec: 258,
      art: 'https://cdn.vwaza.live/artworks/KNNFlvhLkMH415xoyHpXT3XdZWzPAlmk74Y13QpL1fS42zAFr3HzWli8oIFRoDB3.jpg', src: 'audio/classic.mp3',
      story: 'Trap single with Flowst, produced by DjLex-p at ST Rec. Released May 26, 2026 on Vwaza Music (https://music.vwaza.com/song/classic-__-cypress-siah_-x-_-flowst-_-prodby-djlex-p-st-rec-01-fdc75c53).',
      lyrics: 'Stream full song on Vwaza Music:\nhttps://music.vwaza.com/artist/cypress-siah'
    },
    {
      id: 'my-way', title: 'MY WAY', artist: 'CYPRESS SIAH & FRED-I', type: 'Single', year: '2026',
      platform: 'Vwaza Music', url: 'https://music.vwaza.com/song/my-way_-cypress-siah-fred-i-3eba6a7d',
      bpm: 'Trap', key: 'May 26, 2026', duration: '3:56', durationSec: 236,
      art: 'https://cdn.vwaza.live/artworks/JfMEGmZXhBDFNIQK168SMlGY0LqHkQjno9mhqemJ7j16hawfkGoUjrjZ155szWcq.webp', src: 'audio/my-way.mp3',
      story: 'Raw, focused energy about doing things on your own terms. Released May 26, 2026 on Vwaza Music (https://music.vwaza.com/song/my-way_-cypress-siah-fred-i-3eba6a7d).',
      lyrics: 'Stream full song on Vwaza Music:\nhttps://music.vwaza.com/song/my-way_-cypress-siah-fred-i-3eba6a7d'
    },
    {
      id: 'paranoia', title: 'PARANOIA', artist: 'CYPRESS SIAH', type: 'Single', year: '2026',
      platform: 'Audiomack', url: 'https://audiomack.com/Cypress211/song/paranoia',
      embedUrl: 'https://audiomack.com/embed/Cypress211/song/paranoia',
      bpm: 'Hip-Hop/Rap', key: 'Prod. Cypress Siah', duration: '3:20', durationSec: 200,
      art: 'data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20400%20400%22%3E%0A%20%20%3Cdefs%3E%0A%20%20%20%20%3ClinearGradient%20id=%22bg%22%20x1=%220%22%20y1=%220%22%20x2=%221%22%20y2=%221%22%3E%0A%20%20%20%20%20%20%3Cstop%20offset=%220%25%22%20stop-color=%22%232a0d14%22/%3E%3Cstop%20offset=%22100%25%22%20stop-color=%22%2309090b%22/%3E%0A%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3CradialGradient%20id=%22gl%22%20cx=%2250%25%22%20cy=%2244%25%22%20r=%2252%25%22%3E%0A%20%20%20%20%20%20%3Cstop%20offset=%220%25%22%20stop-color=%22%23fa2d48%22%20stop-opacity=%220.58%22/%3E%3Cstop%20offset=%22100%25%22%20stop-color=%22%23000%22%20stop-opacity=%220%22/%3E%0A%20%20%20%20%3C/radialGradient%3E%0A%20%20%3C/defs%3E%0A%20%20%3Crect%20width=%22400%22%20height=%22400%22%20rx=%2220%22%20fill=%22url%28%23bg%29%22/%3E%0A%20%20%3Ccircle%20cx=%22200%22%20cy=%22176%22%20r=%22148%22%20fill=%22url%28%23gl%29%22/%3E%0A%20%20%3Ccircle%20cx=%22200%22%20cy=%22176%22%20r=%22102%22%20fill=%22none%22%20stroke=%22%23fa2d48%22%20stroke-opacity=%220.34%22%20stroke-width=%222%22/%3E%0A%20%20%3Ccircle%20cx=%22200%22%20cy=%22176%22%20r=%2266%22%20fill=%22none%22%20stroke=%22%23fa2d48%22%20stroke-opacity=%220.52%22%20stroke-width=%222%22/%3E%0A%20%20%3Ccircle%20cx=%22200%22%20cy=%22176%22%20r=%2234%22%20fill=%22%23fa2d48%22%20fill-opacity=%220.22%22%20stroke=%22%23fa2d48%22%20stroke-width=%222%22/%3E%0A%20%20%3Ctext%20x=%22200%22%20y=%22338%22%20font-family=%22Inter%2CArial%2Csans-serif%22%20font-weight=%22700%22%20font-size=%2222%22%20letter-spacing=%223.2%22%20fill=%22%23ffffff%22%20text-anchor=%22middle%22%3EPARANOIA%3C/text%3E%0A%20%20%3Ctext%20x=%22200%22%20y=%22366%22%20font-family=%22Inter%2CArial%2Csans-serif%22%20font-size=%2211%22%20letter-spacing=%222.2%22%20fill=%22%23d1d5db%22%20text-anchor=%22middle%22%3ECYPRESS%20SIAH%20%C2%B7%202026%3C/text%3E%0A%3C/svg%3E', src: 'audio/paranoia.mp3',
      story: 'Released October 16, 2026 on Audiomack (Album: Download, https://audiomack.com/Cypress211/song/paranoia).',
      lyrics: 'Stream on Audiomack:\nhttps://audiomack.com/Cypress211/song/paranoia'
    },
    {
      id: 'yontamaria-fleet', title: 'Yontamaria Fleet', artist: 'CYPRESS SIAH', type: 'Single', year: '2026',
      platform: 'Audiomack', url: 'https://audiomack.com/Cypress211/song/yontamaria-fleet-beats-by-cypresssiah',
      embedUrl: 'https://audiomack.com/embed/Cypress211/song/yontamaria-fleet-beats-by-cypresssiah',
      bpm: 'Dancehall Trap', key: 'Beats_By_CypressSiah', duration: '2:50', durationSec: 170,
      art: 'https://i.audiomack.com/Cypress211/ee1ca2c6e2.webp', src: 'audio/yontamaria-fleet.mp3',
      story: 'Dancehall Trap release produced by Beats_By_CypressSiah. Released July 13, 2026 on Audiomack (https://audiomack.com/Cypress211/song/yontamaria-fleet-beats-by-cypresssiah).',
      lyrics: 'Stream on Audiomack:\nhttps://audiomack.com/Cypress211/song/yontamaria-fleet-beats-by-cypresssiah'
    },
    {
      id: 'taliban-prod', title: 'Taliban (ft. Lucid)', artist: 'Busy Brain · Prod. Jk warrior & Cypress Siah', type: 'EP', year: '2025',
      platform: 'Malawi Music', url: 'https://www.malawi-music.com/song/taliban-ft-lucid-prod-jk-warrior-cypress-siah-24791',
      bpm: 'Dancehall', key: '193 Downloads · 21 Plays', duration: '3:17', durationSec: 197,
      art: 'data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20400%20400%22%3E%0A%20%20%3Cdefs%3E%0A%20%20%20%20%3ClinearGradient%20id=%22bg%22%20x1=%220%22%20y1=%220%22%20x2=%221%22%20y2=%221%22%3E%0A%20%20%20%20%20%20%3Cstop%20offset=%220%25%22%20stop-color=%22%23092116%22/%3E%3Cstop%20offset=%22100%25%22%20stop-color=%22%23070a09%22/%3E%0A%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3CradialGradient%20id=%22gl%22%20cx=%2250%25%22%20cy=%2244%25%22%20r=%2252%25%22%3E%0A%20%20%20%20%20%20%3Cstop%20offset=%220%25%22%20stop-color=%22%2330d158%22%20stop-opacity=%220.58%22/%3E%3Cstop%20offset=%22100%25%22%20stop-color=%22%23000%22%20stop-opacity=%220%22/%3E%0A%20%20%20%20%3C/radialGradient%3E%0A%20%20%3C/defs%3E%0A%20%20%3Crect%20width=%22400%22%20height=%22400%22%20rx=%2220%22%20fill=%22url%28%23bg%29%22/%3E%0A%20%20%3Ccircle%20cx=%22200%22%20cy=%22176%22%20r=%22148%22%20fill=%22url%28%23gl%29%22/%3E%0A%20%20%3Ccircle%20cx=%22200%22%20cy=%22176%22%20r=%22102%22%20fill=%22none%22%20stroke=%22%2330d158%22%20stroke-opacity=%220.34%22%20stroke-width=%222%22/%3E%0A%20%20%3Ccircle%20cx=%22200%22%20cy=%22176%22%20r=%2266%22%20fill=%22none%22%20stroke=%22%2330d158%22%20stroke-opacity=%220.52%22%20stroke-width=%222%22/%3E%0A%20%20%3Ccircle%20cx=%22200%22%20cy=%22176%22%20r=%2234%22%20fill=%22%2330d158%22%20fill-opacity=%220.22%22%20stroke=%22%2330d158%22%20stroke-width=%222%22/%3E%0A%20%20%3Ctext%20x=%22200%22%20y=%22338%22%20font-family=%22Inter%2CArial%2Csans-serif%22%20font-weight=%22700%22%20font-size=%2222%22%20letter-spacing=%223.2%22%20fill=%22%23ffffff%22%20text-anchor=%22middle%22%3ETALIBAN%3C/text%3E%0A%20%20%3Ctext%20x=%22200%22%20y=%22366%22%20font-family=%22Inter%2CArial%2Csans-serif%22%20font-size=%2211%22%20letter-spacing=%222.2%22%20fill=%22%23d1d5db%22%20text-anchor=%22middle%22%3EPROD.%20JK%20WARRIOR%20&amp;%20CYPRESS%20SIAH%3C/text%3E%0A%3C/svg%3E', src: 'audio/taliban.mp3',
      story: 'Co-produced by Jk warrior & Cypress Siah for Busy Brain ft. Lucid. Added May 21, 2025 on Malawi Music (https://www.malawi-music.com/song/taliban-ft-lucid-prod-jk-warrior-cypress-siah-24791).',
      lyrics: 'View on Malawi Music:\nhttps://www.malawi-music.com/producer/cypress-siah-9927'
    },
    {
      id: 'december-vibez', title: 'DECEMBER VIBEZ', artist: 'CYPRESS SIAH', type: 'Single', year: '2024',
      platform: 'Audiomack', url: 'https://audiomack.com/Cypress211/song/december-vibez',
      embedUrl: 'https://audiomack.com/embed/Cypress211/song/december-vibez',
      bpm: 'Afro-Hip-Hop', key: 'Album: 6745-2301', duration: '2:25', durationSec: 145,
      art: 'https://i.audiomack.com/Cypress-51/2448226843.webp', src: 'audio/december-vibez.mp3',
      story: 'Energetic hip-hop dance track produced by Cypress Siah. Released December 18, 2024 on Audiomack (24 plays, https://audiomack.com/Cypress211/song/december-vibez).',
      lyrics: 'Stream on Audiomack:\nhttps://audiomack.com/Cypress211/song/december-vibez'
    },
    {
      id: 'sayonara', title: 'SAYONARA', artist: 'CYPRESS SIAH', type: 'Single', year: '2024',
      platform: 'Audiomack', url: 'https://audiomack.com/Cypress211/song/sayonara',
      embedUrl: 'https://audiomack.com/embed/Cypress211/song/sayonara',
      bpm: 'Single', key: 'Dec 18, 2024', duration: '2:54', durationSec: 174,
      art: 'https://i.audiomack.com/Cypress-51/cd2bb0f794.webp', src: 'audio/sayonara.mp3',
      story: 'Released December 18, 2024 on Audiomack (https://audiomack.com/Cypress211/song/sayonara).',
      lyrics: 'Stream on Audiomack:\nhttps://audiomack.com/Cypress211/song/sayonara'
    },
    {
      id: 'this-is-war', title: 'THIS IS WAR', artist: 'CYPRESS SIAH', type: 'Single', year: '2024',
      platform: 'Audiomack', url: 'https://audiomack.com/Cypress211/song/this-is-war',
      embedUrl: 'https://audiomack.com/embed/Cypress211/song/this-is-war',
      bpm: 'Hip-Hop/Rap', key: 'Album: THE MAZE', duration: '3:04', durationSec: 184,
      art: 'https://i.audiomack.com/Cypress-51/0fd6a6e66c.webp?width=640', src: 'audio/this-is-war.mp3',
      story: 'Released April 10, 2024 on Audiomack from THE MAZE (https://audiomack.com/Cypress211/song/this-is-war).',
      lyrics: 'Stream on Audiomack:\nhttps://audiomack.com/Cypress211/song/this-is-war'
    },
    {
      id: 'time-will-tell', title: 'Time Will Tell', artist: 'Cypress x Kc', type: 'Single', year: '2023',
      platform: 'Audiomack', url: 'https://audiomack.com/Cypress211/song/time-will-tellprodbyblxck-fyxh',
      embedUrl: 'https://audiomack.com/embed/Cypress211/song/time-will-tellprodbyblxck-fyxh',
      bpm: 'Hip-Hop/Rap', key: 'Prod. Blxck Fyxh', duration: '2:27', durationSec: 147,
      art: 'https://i.audiomack.com/cypress-51/c099489eee.webp', src: 'audio/time-will-tell.mp3',
      story: 'Collaboration with KC, produced by Blxck Fyxh. Released May 21, 2023 on Audiomack (https://audiomack.com/Cypress211/song/time-will-tellprodbyblxck-fyxh).',
      lyrics: 'Stream on Audiomack:\nhttps://audiomack.com/Cypress211/song/time-will-tellprodbyblxck-fyxh'
    },
    {
      id: 'pick-up-the-phone', title: 'Pick Up The Phone', artist: 'CYPRESS SIAH', type: 'Single', year: '2023',
      platform: 'Audiomack', url: 'https://audiomack.com/Cypress211/song/pick-up-the-phone',
      embedUrl: 'https://audiomack.com/embed/Cypress211/song/pick-up-the-phone',
      bpm: 'Afrosounds', key: 'Prod. Syprus', duration: '3:47', durationSec: 227,
      art: 'https://i.audiomack.com/Cypress-51/9885d783c5.webp', src: 'audio/pick-up-the-phone.mp3',
      story: 'Afrosounds single produced by Syprus. Released May 19, 2023 on Audiomack (https://audiomack.com/Cypress211/song/pick-up-the-phone).',
      lyrics: 'Stream on Audiomack:\nhttps://audiomack.com/Cypress211/song/pick-up-the-phone'
    }
  ];

  const STREAMS = [
    { name: 'Audiomack', label: '@Cypress211 · 782 Plays', url: 'https://audiomack.com/Cypress211' },
    { name: 'Vwaza Music', label: 'Artist Page', url: 'https://music.vwaza.com/artist/cypress-siah' },
    { name: 'Malawi Music', label: 'Producer Profile', url: 'https://www.malawi-music.com/producer/cypress-siah-9927' },
    { name: 'YouTube', label: '@cypress_siah', url: 'https://www.youtube.com/@cypress_siah' }
  ];

  const MERCH = [];

  const SHOWS = [];

  const RATES = [
    { id: 'mp3', name: 'MP3 Lease', price: 'From $25' },
    { id: 'wav', name: 'WAV Lease', price: 'From $45' },
    { id: 'stems', name: 'Unlimited / Stems', price: 'From $120' },
    { id: 'mix', name: 'Mixing & Mastering', price: 'From $40' },
    { id: 'book', name: 'Live Booking', price: 'Custom' }
  ];

  const ARCHIVE = [
    'A-Reece-Mashbeatz-Girls-got-dreams.mp3',
    'AKA_–_Run_Jozi__Godly__ft_K_O__39;.mp3',
    "Alan_Walker_&_Georgia_Ku_-_Don't_You_Hold_Me_Down_-_(SongsLover.com).mp3",
    'Alan_Walker_feat._Isak_-_Sorry_(CDQ)_-_(SongsLover.com).mp3',
    'Alec_Benjamin_-_Let_Me_Down_Slowly_(feat._Alessia)_-_(SongsLover.com).mp3',
    'Alessia_Cara_-_Here_(Lucian_Remix).m4a',
    'Alex_Jean_-_Walking_In_Peace_(Live_Video)(256k).mp3',
    'Alex___Sierra_-_Little_Do_You_Know__Video_.MP3',
    'All_I_Need_Is_You.mp3',
    'Amazing_Grace.mp3',
    'Andy_Mineo,_Lecrae_-_Coming_In_Hot_(Official_Music_Video)(128k).mp3',
    'Andy_Mineo_-_Priorities.MP3',
    'Another_Chance-Mixcel_(Mastered_By_Cypress_Siah).mp3',
    'Another_Chance-Mixcel_(Mastered_By_Cypress_Siah)_Mix_2.mp3',
    'Ariana_Grande,_The_Weeknd_-_Love_Me_Harder.mp3',
    'Asiah_-_History__Official_video_(128k).mp3'
  ];

  const PLAY_SVG = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
  const PAUSE_SVG = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>';
  const HEART_SVG = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>';
  const NOTES_SVG = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm2 14H8v-2h8v2zm0-4H8v-2h8v2z"/></svg>';
  const SHARE_SVG = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z"/></svg>';

  const $ = (id) => document.getElementById(id);
  const VALID_TABS = new Set(['home', 'shows', 'epk', 'archive', 'contact']);
  const THEME_HEX = { rose: '#fa2d48', emerald: '#30d158', sky: '#0a84ff' };
  const waveSeed = TRACKS.map((_, i) => Array.from({ length: 56 }, (_, j) => 0.24 + 0.72 * Math.abs(Math.sin((j + i * 4) * 0.33) * Math.cos(j * 0.16 + i))));

  let currentIndex = 0, isPlaying = false, isShuffle = false, isRepeat = false;
  let autoPlayNext = true; try { autoPlayNext = localStorage.getItem('cs_autoplay') !== 'false'; } catch (_) {}
  let usingSim = false, simElapsed = 0, simTimer = null;
  let musicFilter = 'all', archiveShown = 8, archiveQuery = '', selectedRate = RATES[0];
  let fullOpen = false, handlingPop = false;
  const overlayStack = [];
  const audio = $('audioEngine');

  const lsGet = (k, fb) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; } catch { return fb; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  const fmt = (s) => (!isFinite(s) || s < 0) ? '0:00' : `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const getLikes = () => new Set(lsGet('cs_likes', []));
  const getAccent = () => getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#fa2d48';

  const toast = (msg) => {
    const t = $('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove('show'), 2200);
  };

  // ---- Theme ----
  function applyTheme(t) {
    if (!THEME_HEX[t]) t = 'rose';
    document.documentElement.setAttribute('data-theme', t);
    $('metaThemeColor').setAttribute('content', THEME_HEX[t]);
    document.querySelectorAll('[data-theme-pick]').forEach(el => el.classList.toggle('active', el.dataset.themePick === t));
    lsSet('cs_theme', t);
  }
  document.addEventListener('click', (e) => {
    const sw = e.target.closest('[data-theme-pick]');
    if (sw) applyTheme(sw.dataset.themePick);
  });

  // ---- Overlay History Stack (Mobile Back / Browser Back) ----
  function pushOverlay(name) {
    if (overlayStack[overlayStack.length - 1] === name) return;
    overlayStack.push(name);
    try { history.pushState({ overlay: name, tab: location.hash.slice(1) || 'home' }, '', location.hash || '#home'); } catch {}
  }
  function popOverlay(name) {
    const idx = overlayStack.lastIndexOf(name);
    if (idx === -1) return;
    overlayStack.splice(idx, 1);
    if (!handlingPop && history.state && history.state.overlay === name) {
      try { history.back(); } catch {}
    }
  }

  function closeAllOverlaysLocal() {
    $('notesDrawer').classList.remove('open');
    $('backdrop').classList.remove('open');
    $('licenseModal').classList.remove('open');
    $('queuePop').classList.remove('open');
    fullOpen = false;
    $('fullSheet').classList.remove('open');
    $('fullSheet').setAttribute('aria-hidden', 'true');
  }

  // ---- Navigation ----
  function switchTab(tab, push = true) {
    if (!VALID_TABS.has(tab)) tab = 'home';
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === `tab-${tab}`));
    document.querySelectorAll('[data-tab]').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (push && location.hash !== `#${tab}`) {
      try { history.pushState({ tab }, '', `#${tab}`); } catch { location.hash = `#${tab}`; }
    }
  }
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-tab]');
    if (!btn) return;
    e.preventDefault();
    switchTab(btn.dataset.tab);
  });

  function handleHash() {
    const h = location.hash.slice(1);
    if (h.startsWith('track/')) {
      const idx = TRACKS.findIndex(t => t.id === h.split('/')[1]);
      if (idx >= 0) {
        switchTab('home', false);
        playAt(idx, false);
        openDrawer(TRACKS[idx]);
        return;
      }
    }
    switchTab(VALID_TABS.has(h) ? h : 'home', false);
  }

  window.addEventListener('popstate', () => {
    if (overlayStack.length > 0) {
      handlingPop = true;
      const top = overlayStack.pop();
      if (top === 'notes') { $('notesDrawer').classList.remove('open'); $('backdrop').classList.remove('open'); }
      else if (top === 'license') $('licenseModal').classList.remove('open');
      else if (top === 'queue') $('queuePop').classList.remove('open');
      else if (top === 'full') setFull(false, false);
      handlingPop = false;
      return;
    }
    handleHash();
  });

  // ---- Share ----
  function shareTrack(t) {
    const url = `${location.origin}${location.pathname}#track/${t.id}`;
    if (navigator.share) navigator.share({ title: `${t.title} — CYPRESS SIAH`, url }).catch(() => {});
    else if (navigator.clipboard) navigator.clipboard.writeText(url).then(() => toast('Link copied')).catch(() => toast(url));
    else toast(url);
  }

  // ---- Likes ----
  function toggleLike(id) {
    const l = getLikes();
    if (l.has(id)) { l.delete(id); toast('Removed from Liked'); }
    else { l.add(id); toast('Saved to Liked'); }
    lsSet('cs_likes', [...l]);
    renderMusic();
    syncUI();
  }

  // ---- Drawers & Modals ----
  function openDrawer(t) {
    $('drawerTitle').textContent = t.title;
    $('drawerArt').src = t.art;
    $('drawerMeta').textContent = `${t.year} · ${t.type} · ${t.bpm} · ${t.key}`;
    $('drawerStory').textContent = t.story;
    let dLink = $('drawerStreamBtn');
    if (!dLink && $('drawerStory') && $('drawerStory').parentNode) {
      dLink = document.createElement('a');
      dLink.id = 'drawerStreamBtn';
      dLink.className = 'platform-link-btn';
      dLink.target = '_blank';
      dLink.rel = 'noopener noreferrer';
      $('drawerStory').parentNode.insertBefore(dLink, $('drawerStory'));
    }
    let dEmbed = $('drawerEmbedWrap');
    if (!dEmbed && $('drawerStory') && $('drawerStory').parentNode) {
      dEmbed = document.createElement('div');
      dEmbed.id = 'drawerEmbedWrap';
      dEmbed.className = 'drawer-embed-wrap';
      $('drawerStory').parentNode.insertBefore(dEmbed, $('drawerStory'));
    }
    if (dEmbed) {
      if (t.embedUrl) {
        if (dEmbed.dataset.src !== t.embedUrl) {
          dEmbed.dataset.src = t.embedUrl;
          dEmbed.innerHTML = `<iframe src="${t.embedUrl}" scrolling="no" width="100%" height="252" frameborder="0" allow="autoplay; encrypted-media" loading="lazy" title="${t.title} on Audiomack"></iframe>`;
        }
        dEmbed.style.display = 'block';
      } else {
        dEmbed.dataset.src = '';
        dEmbed.innerHTML = '';
        dEmbed.style.display = 'none';
      }
    }
    if (dLink) {
      if (t.url) {
        dLink.href = t.url;
        dLink.textContent = `Listen on ${t.platform || 'Platform'} ↗`;
        dLink.style.display = 'inline-flex';
      } else {
        dLink.style.display = 'none';
      }
    }
    $('drawerLyrics').textContent = t.lyrics;
    $('drawerShareBtn').onclick = () => shareTrack(t);
    $('drawerLicenseBtn').onclick = () => { closeDrawer(); openModal(`License inquiry: ${t.title}`); };
    $('notesDrawer').classList.add('open');
    $('backdrop').classList.add('open');
    pushOverlay('notes');
  }
  function closeDrawer() {
    $('notesDrawer').classList.remove('open');
    $('backdrop').classList.remove('open');
    popOverlay('notes');
  }
  $('closeDrawerBtn').addEventListener('click', closeDrawer);
  $('backdrop').addEventListener('click', closeDrawer);
  $('openLyricsBtn').addEventListener('click', () => openDrawer(TRACKS[currentIndex]));
  $('fsLyricsBtn').addEventListener('click', () => openDrawer(TRACKS[currentIndex]));

  function renderRates() {
    const g = $('rateGrid');
    g.textContent = '';
    RATES.forEach(r => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'rate-card' + (r.id === selectedRate.id ? ' active' : '');
      b.innerHTML = `<strong>${r.name}</strong><span>${r.price}</span>`;
      b.addEventListener('click', () => { selectedRate = r; renderRates(); });
      g.appendChild(b);
    });
  }
  function openModal(note = '') {
    renderRates();
    $('lNotes').value = note;
    $('licenseModal').classList.add('open');
    pushOverlay('license');
  }
  function closeModal() {
    $('licenseModal').classList.remove('open');
    popOverlay('license');
  }
  ['openLicenseHeroBtn', 'openLicenseContactBtn', 'epkInquiryBtn'].forEach(id => $(id).addEventListener('click', () => openModal()));
  $('closeModalBtn').addEventListener('click', closeModal);
  $('licenseModal').addEventListener('click', (e) => { if (e.target.id === 'licenseModal') closeModal(); });
  $('licenseForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const s = encodeURIComponent(`[${selectedRate.name}] ${$('lName').value.trim()}`);
    const b = encodeURIComponent(`Package: ${selectedRate.name} (${selectedRate.price})\nFrom: ${$('lEmail').value.trim()}\n\n${$('lNotes').value.trim()}`);
    location.href = `mailto:josephkampenya212@gmail.com?subject=${s}&body=${b}`;
    toast('Opening email draft…');
    closeModal();
  });

  // ---- Player Dock & Full-Screen Sheet ----
  function setCollapsed(val, save = true) {
    $('playerDock').style.transform = '';
    $('playerDock').classList.toggle('collapsed', val);
    $('restorePill').classList.toggle('visible', val);
    $('restorePill').textContent = `▲ ${TRACKS[currentIndex].title}`;
    if (save) lsSet('cs_collapsed', val);
  }
  function setFull(open, manageHistory = true) {
    fullOpen = open;
    $('fullSheet').style.transform = '';
    $('fullSheet').classList.toggle('open', open);
    $('fullSheet').setAttribute('aria-hidden', open ? 'false' : 'true');
    if (open) setCollapsed(false);
    if (manageHistory) {
      if (open) pushOverlay('full');
      else popOverlay('full');
    }
    syncUI();
  }

  $('dockCollapseBtn').addEventListener('click', () => setCollapsed(true));
  $('restorePill').addEventListener('click', () => setCollapsed(false));
  $('dockTrackInfo').addEventListener('click', () => setFull(true));
  $('fsCloseBtn').addEventListener('click', () => setFull(false));
  $('heroArt').addEventListener('click', () => playAt(0, true));

  // Unified drag gesture on dock handle
  {
    const h = $('dockHandle'), d = $('playerDock');
    let sy = null, dy = 0, moved = false;
    h.addEventListener('pointerdown', (e) => { sy = e.clientY; dy = 0; moved = false; d.classList.add('dragging'); try { h.setPointerCapture(e.pointerId); } catch {} });
    h.addEventListener('pointermove', (e) => { if (sy === null) return; dy = e.clientY - sy; if (Math.abs(dy) > 6) moved = true; d.style.transform = dy > 0 ? `translateX(-50%) translateY(${dy}px)` : ''; });
    const end = () => {
      if (sy === null) return;
      d.classList.remove('dragging'); d.style.transform = '';
      if (dy < -32) setFull(true);
      else if (!moved || dy > 32) setCollapsed(true);
      sy = null;
    };
    h.addEventListener('pointerup', end);
    h.addEventListener('pointercancel', end);
  }

  // Drag down on full-screen sheet grabber
  {
    const g = $('sheetGrabber'), s = $('fullSheet');
    let sy = null, dy = 0;
    g.addEventListener('pointerdown', (e) => { sy = e.clientY; dy = 0; s.classList.add('dragging'); try { g.setPointerCapture(e.pointerId); } catch {} });
    g.addEventListener('pointermove', (e) => { if (sy === null) return; dy = Math.max(0, e.clientY - sy); s.style.transform = `translateY(${dy}px)`; });
    const end = () => { if (sy === null) return; s.classList.remove('dragging'); if (dy > 80) setFull(false); else s.style.transform = ''; sy = null; };
    g.addEventListener('pointerup', end);
    g.addEventListener('pointercancel', end);
  }

  // ---- Audio Playback ----
  function stopSim() { if (simTimer) { clearInterval(simTimer); simTimer = null; } }
  function startSim(dur) {
    stopSim(); usingSim = true; $('fsStatus').textContent = 'Preview Mode';
    simTimer = setInterval(() => {
      if (!isPlaying) return;
      simElapsed += 1;
      if (simElapsed >= dur) { if (isRepeat) simElapsed = 0; else if (autoPlayNext) { next(); return; } else { isPlaying = false; simElapsed = dur; syncUI(); return; } }
      $('fsCurrent').textContent = fmt(simElapsed);
      $('fsDuration').textContent = fmt(dur);
    }, 1000);
  }
  function updateMediaSession(t) {
    if (!('mediaSession' in navigator)) return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: t.title, artist: t.artist, album: 'CYPRESS SIAH',
        artwork: [{ src: 'icon.png', sizes: '512x512', type: 'image/png' }]
      });
      navigator.mediaSession.setActionHandler('play', () => { if (!isPlaying) toggle(); });
      navigator.mediaSession.setActionHandler('pause', () => { if (isPlaying) toggle(); });
      navigator.mediaSession.setActionHandler('previoustrack', prev);
      navigator.mediaSession.setActionHandler('nexttrack', next);
    } catch {}
  }

  // ---- In-App Audiomack Stream Embed ----
  function updateInlineEmbed(t) {
    let wrap = $('inAppStreamCard');
    if (!wrap) {
      const anchor = $('trackList');
      if (!anchor || !anchor.parentNode) return;
      wrap = document.createElement('div');
      wrap.id = 'inAppStreamCard';
      wrap.className = 'in-app-stream-card';
      wrap.innerHTML = `<div class="in-app-stream-head"><span id="inAppStreamLabel">Stream In App</span><a id="inAppStreamExt" target="_blank" rel="noopener noreferrer">Open ↗</a></div><div id="inAppStreamBody"></div>`;
      anchor.parentNode.insertBefore(wrap, anchor);
    }
    const label = $('inAppStreamLabel');
    const ext = $('inAppStreamExt');
    const body = $('inAppStreamBody');
    if (!t) return;
    if (t.embedUrl) {
      label.textContent = `Now Streaming · ${t.title} (${t.platform})`;
      ext.href = t.url || '#';
      ext.textContent = `Open on ${t.platform} ↗`;
      ext.style.display = 'inline';
      if (body.dataset.src !== t.embedUrl) {
        body.dataset.src = t.embedUrl;
        body.innerHTML = `<iframe src="${t.embedUrl}" scrolling="no" width="100%" height="252" frameborder="0" allow="autoplay; encrypted-media" loading="lazy" title="${t.title} on Audiomack"></iframe>`;
      }
      wrap.style.display = 'block';
    } else {
      label.textContent = `${t.title} · External Release (${t.platform})`;
      ext.href = t.url || '#';
      ext.textContent = `Listen on ${t.platform} ↗`;
      ext.style.display = 'inline';
      body.dataset.src = '';
      body.innerHTML = `<p class="in-app-stream-note">This release plays via ${t.platform} (no public embed player). Click <strong>Listen on ${t.platform} ↗</strong> or pick any Audiomack track below to stream directly inside the app.</p>`;
      wrap.style.display = 'block';
    }
  }

  function syncUI() {
    const t = TRACKS[currentIndex];
    const liked = getLikes().has(t.id);
    $('playerArt').src = $('fsArt').src = t.art;
    $('playerTitle').textContent = $('fsTitle').textContent = t.title;
    $('playerArtist').textContent = t.artist;
    $('fsArtist').textContent = `${t.artist} · ${t.bpm}`;
    updateInlineEmbed(t);
    if (typeof syncAppleDock === 'function') syncAppleDock(t);
    $('restorePill').textContent = `▲ ${t.title}`;
    $('playerPlay').innerHTML = $('fsPlayBtn').innerHTML = isPlaying ? PAUSE_SVG : PLAY_SVG;
    $('playerLikeBtn').classList.toggle('active', liked);
    $('fsLikeBtn').classList.toggle('active', liked);
    $('fsShuffleBtn').classList.toggle('active', isShuffle);
    $('fsRepeatBtn').classList.toggle('active', isRepeat);
    document.querySelectorAll('.album-card, .track-row').forEach(el => {
      el.classList.toggle('is-playing', Number(el.dataset.index) === currentIndex && isPlaying);
    });
    renderQueue();
  }
  function playAt(idx, auto = true) {
    currentIndex = (idx + TRACKS.length) % TRACKS.length;
    const t = TRACKS[currentIndex];
    stopSim(); usingSim = false; simElapsed = 0;
    $('fsCurrent').textContent = '0:00'; $('fsDuration').textContent = t.duration;
    updateMediaSession(t);
    if (!auto) { isPlaying = false; syncUI(); return; }
    isPlaying = true; setCollapsed(false); syncUI();
    audio.src = t.src;
    audio.play().then(() => { $('fsStatus').textContent = 'Now Playing'; }).catch(() => startSim(t.durationSec));
  }
  function toggle() {
    const t = TRACKS[currentIndex];
    if (!isPlaying) {
      isPlaying = true; setCollapsed(false); syncUI();
      if (usingSim) { if (!simTimer) startSim(t.durationSec); }
      else audio.play().catch(() => startSim(t.durationSec));
    } else {
      isPlaying = false; syncUI();
      if (!usingSim) audio.pause();
    }
  }
  function seekDelta(s) {
    if (usingSim) { simElapsed = Math.max(0, Math.min(TRACKS[currentIndex].durationSec, simElapsed + s)); $('fsCurrent').textContent = fmt(simElapsed); }
    else if (isFinite(audio.duration)) audio.currentTime = Math.max(0, Math.min(audio.duration, audio.currentTime + s));
  }
  function next() { playAt(isShuffle ? Math.floor(Math.random() * TRACKS.length) : currentIndex + 1, true); }
  function prev() { playAt(currentIndex - 1, true); }

  audio.addEventListener('timeupdate', () => {
    if (usingSim || !isFinite(audio.duration)) return;
    $('fsCurrent').textContent = fmt(audio.currentTime);
    $('fsDuration').textContent = fmt(audio.duration);
  });
  audio.addEventListener('ended', () => { if (isRepeat) { audio.currentTime = 0; audio.play().catch(() => {}); } else if (autoPlayNext) { next(); } else { isPlaying = false; syncUI(); } });

  $('playerPlay').addEventListener('click', toggle);
  $('fsPlayBtn').addEventListener('click', toggle);
  $('playerNext').addEventListener('click', next);
  $('fsNextBtn').addEventListener('click', next);
  $('playerPrev').addEventListener('click', prev);
  $('fsPrevBtn').addEventListener('click', prev);
  $('heroPlayBtn').addEventListener('click', () => playAt(0, true));
  $('playAllBtn').addEventListener('click', () => { isShuffle = false; playAt(0, true); toast('Playing all tracks'); });
  $('playerLikeBtn').addEventListener('click', () => toggleLike(TRACKS[currentIndex].id));
  $('fsLikeBtn').addEventListener('click', () => toggleLike(TRACKS[currentIndex].id));
  $('fsShuffleBtn').addEventListener('click', () => { isShuffle = !isShuffle; syncUI(); toast(isShuffle ? 'Shuffle on' : 'Shuffle off'); });
  $('fsRepeatBtn').addEventListener('click', () => { isRepeat = !isRepeat; syncUI(); toast(isRepeat ? 'Repeat on' : 'Repeat off'); });
  $('fsShareBtn').addEventListener('click', () => shareTrack(TRACKS[currentIndex]));
  $('fsVolume').addEventListener('input', (e) => { audio.volume = Number(e.target.value); });

  $('fsWaveCanvas').addEventListener('click', (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const pct = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    if (usingSim) { simElapsed = Math.floor(pct * TRACKS[currentIndex].durationSec); $('fsCurrent').textContent = fmt(simElapsed); }
    else if (isFinite(audio.duration)) audio.currentTime = pct * audio.duration;
  });

  // ---- Subtle Visualizer Loop ----
  let phase = 0;
  function draw() {
    phase += 0.08;
    const accent = getAccent();
    const prog = usingSim ? simElapsed / (TRACKS[currentIndex].durationSec || 180) : (isFinite(audio.duration) && audio.duration ? audio.currentTime / audio.duration : 0);

    const hv = $('heroVisualizer');
    if (hv) {
      const c = hv.getContext('2d'), w = hv.width, h = hv.height;
      c.clearRect(0, 0, w, h);
      const n = 28, step = w / n;
      for (let i = 0; i < n; i++) {
        const amp = isPlaying ? 0.25 + 0.7 * Math.abs(Math.sin(phase + i * 0.42)) : 0.16 + 0.1 * Math.abs(Math.sin(i * 0.5));
        const bh = Math.max(2, amp * h);
        c.fillStyle = accent; c.globalAlpha = isPlaying ? 0.9 : 0.45;
        c.fillRect(i * step + 1, (h - bh) / 2, Math.max(2, step - 3), bh);
      }
      c.globalAlpha = 1;
    }

    if (fullOpen) {
      const wc = $('fsWaveCanvas'), c = wc.getContext('2d'), w = wc.width, h = wc.height;
      c.clearRect(0, 0, w, h);
      const bars = waveSeed[currentIndex], g = w / bars.length;
      for (let i = 0; i < bars.length; i++) {
        const wob = isPlaying ? 0.12 * Math.sin(phase * 1.2 + i * 0.4) : 0;
        const bh = Math.max(3, (bars[i] + wob) * (h - 4));
        c.fillStyle = (i / bars.length) <= prog ? accent : 'rgba(255,255,255,0.22)';
        c.fillRect(i * g + 1, (h - bh) / 2, Math.max(2, g - 2), bh);
      }
    }
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);

  // ---- Queue ----
  function renderQueue() {
    const q = $('queueList'); q.textContent = '';
    TRACKS.forEach((t, i) => {
      const r = document.createElement('div');
      r.className = 'queue-item' + (i === currentIndex ? ' active' : '');
      const im = document.createElement('img'); im.src = t.art; im.alt = '';
      const sp = document.createElement('span'); sp.textContent = `${t.title} · ${t.duration}`;
      r.append(im, sp);
      r.addEventListener('click', () => { playAt(i, true); $('queuePop').classList.remove('open'); popOverlay('queue'); });
      q.appendChild(r);
    });
  }
  $('queueToggleBtn').addEventListener('click', () => {
    const open = $('queuePop').classList.toggle('open');
    if (open) pushOverlay('queue'); else popOverlay('queue');
  });
  document.addEventListener('click', (e) => {
    const qp = $('queuePop');
    if (qp.classList.contains('open') && !qp.contains(e.target) && !e.target.closest('#queueToggleBtn')) {
      qp.classList.remove('open'); popOverlay('queue');
    }
  });

  // ---- Render Music, Streams, Merch, Shows, Archive ----
  function renderMusic() {
    const likes = getLikes();
    const ag = $('albumGrid'); ag.textContent = '';
    const filtered = TRACKS.filter(t => musicFilter === 'all' || (musicFilter === 'liked' ? likes.has(t.id) : t.type === musicFilter));
    if (!filtered.length) {
      const p = document.createElement('p'); p.style.color = 'var(--text-2)'; p.textContent = 'No tracks match this filter yet.'; ag.appendChild(p);
    } else filtered.forEach(t => {
      const idx = TRACKS.indexOf(t);
      const card = document.createElement('article'); card.className = 'album-card'; card.dataset.index = String(idx);
      const box = document.createElement('div'); box.className = 'album-art-box';
      const im = document.createElement('img'); im.src = t.art; im.alt = t.title;
      const pb = document.createElement('button'); pb.type = 'button'; pb.className = 'album-play'; pb.innerHTML = PLAY_SVG;
      pb.addEventListener('click', (e) => { e.stopPropagation(); playAt(idx, true); });
      box.append(im, pb);
      const h = document.createElement('h3'); h.className = 'album-title'; h.textContent = t.title;
      const m = document.createElement('p'); m.className = 'album-meta'; m.textContent = `${t.year} · ${t.type} · ${t.bpm}`;
      const f = document.createElement('div'); f.className = 'album-foot';
      const lb = document.createElement('button'); lb.type = 'button'; lb.className = 'icon-btn' + (likes.has(t.id) ? ' active' : ''); lb.innerHTML = HEART_SVG;
      lb.addEventListener('click', (e) => { e.stopPropagation(); toggleLike(t.id); });
      const nb = document.createElement('button'); nb.type = 'button'; nb.className = 'icon-btn'; nb.innerHTML = NOTES_SVG;
      nb.addEventListener('click', (e) => { e.stopPropagation(); openDrawer(t); });
      const sb = document.createElement('button'); sb.type = 'button'; sb.className = 'icon-btn'; sb.innerHTML = SHARE_SVG;
      sb.addEventListener('click', (e) => { e.stopPropagation(); shareTrack(t); });
      const eb = document.createElement('a'); eb.className = 'icon-btn ext-link-btn';
      eb.href = t.url || '#'; eb.target = '_blank'; eb.rel = 'noopener noreferrer';
      eb.title = `Open on ${t.platform || 'Platform'}`; eb.textContent = '↗';
      eb.addEventListener('click', (e) => e.stopPropagation());
      f.append(lb, nb, sb, eb);
      card.append(box, h, m, f);
      card.addEventListener('click', () => playAt(idx, true));
      ag.appendChild(card);
    });

    const tl = $('trackList'); tl.textContent = '';
    TRACKS.forEach((t, idx) => {
      const r = document.createElement('div'); r.className = 'track-row'; r.dataset.index = String(idx);
      const im = document.createElement('img'); im.src = t.art; im.alt = t.title;
      const meta = document.createElement('div');
      meta.innerHTML = `<div class="track-name"></div><div class="track-sub"></div>`;
      meta.children[0].textContent = t.title;
      meta.children[1].textContent = `${t.artist} · ${t.year}`;
      const tag = document.createElement('span'); tag.className = 'track-sub hide-sm'; tag.textContent = `${t.bpm} · ${t.key}`;
      const acts = document.createElement('div'); acts.className = 'track-acts';
      const lb = document.createElement('button'); lb.type = 'button'; lb.className = 'icon-btn' + (likes.has(t.id) ? ' active' : ''); lb.innerHTML = HEART_SVG;
      lb.addEventListener('click', (e) => { e.stopPropagation(); toggleLike(t.id); });
      const nb = document.createElement('button'); nb.type = 'button'; nb.className = 'icon-btn'; nb.innerHTML = NOTES_SVG;
      nb.addEventListener('click', (e) => { e.stopPropagation(); openDrawer(t); });
      const eb = document.createElement('a'); eb.className = 'icon-btn ext-link-btn';
      eb.href = t.url || '#'; eb.target = '_blank'; eb.rel = 'noopener noreferrer';
      eb.title = `Open on ${t.platform || 'Platform'}`; eb.textContent = '↗';
      eb.addEventListener('click', (e) => e.stopPropagation());
      acts.append(lb, nb, eb);
      const dur = document.createElement('div'); dur.className = 'track-dur'; dur.textContent = t.duration;
      r.append(im, meta, tag, acts, dur);
      r.addEventListener('click', () => playAt(idx, true));
      tl.appendChild(r);
    });
  }

  function renderStatic() {
    const sg = $('streamGrid'); sg.textContent = '';
    STREAMS.forEach(s => {
      const a = document.createElement('a'); a.className = 'stream-tile'; a.href = s.url;
      if (s.url.startsWith('http')) { a.target = '_blank'; a.rel = 'noopener'; }
      a.innerHTML = `<strong>${s.name}</strong><span>${s.label} ↗</span>`;
      sg.appendChild(a);
    });
    const mg = $('merchGrid'); mg.textContent = '';
    if (!MERCH.length) {
      const card = document.createElement('div');
      card.className = 'empty-state-card';
      card.innerHTML = '<div><strong>Drops &amp; Beat Kits Coming Soon</strong><p>Need custom beats, mixing, or licensing right now? Reach out directly.</p></div><button class="btn" type="button" id="emptyMerchBtn">Inquire / Book</button>';
      mg.appendChild(card);
      const eb = $('emptyMerchBtn');
      if (eb) eb.addEventListener('click', () => openModal('Beats, Licensing & Merch Inquiry'));
    } else MERCH.forEach(m => {
      const c = document.createElement('article'); c.className = 'album-card';
      const v = document.createElement('div'); v.className = 'merch-visual'; v.style.background = m.bg; v.textContent = m.tag;
      const h = document.createElement('h3'); h.className = 'album-title'; h.textContent = `${m.name} — ${m.price}`;
      const p = document.createElement('p'); p.className = 'album-meta'; p.textContent = m.note;
      c.append(v, h, p);
      c.addEventListener('click', () => openModal(`Merch Order: ${m.name} (${m.price})`));
      mg.appendChild(c);
    });
  }

  function renderShows() {
    const saved = new Set(lsGet('cs_rsvps', []));
    const box = $('showsList'); box.textContent = '';
    if (!SHOWS.length) {
      const card = document.createElement('div');
      card.className = 'empty-state-card';
      card.innerHTML = '<div><strong>No Upcoming Shows Announced</strong><p>Available for live sets, campus shows, and studio collaborations in Lilongwe and beyond.</p></div><button class="btn" type="button" id="emptyShowsBtn">Book Cypress Siah</button>';
      box.appendChild(card);
      const eb = $('emptyShowsBtn');
      if (eb) eb.addEventListener('click', () => openModal('Live Show Booking Inquiry'));
      return;
    }
    SHOWS.forEach(s => {
      const r = document.createElement('div'); r.className = 'glass-row';
      const d = document.createElement('div'); d.className = 'date-col';
      d.innerHTML = `<span class="date-mon">${s.mon}</span><span class="date-day">${s.day}</span>`;
      const i = document.createElement('div');
      i.innerHTML = `<h3 class="row-title">${s.title}</h3><p class="row-sub">${s.venue}</p>`;
      let act;
      if (!s.live) { act = document.createElement('span'); act.className = 'row-sub'; act.textContent = 'Sold Out'; }
      else {
        act = document.createElement('button'); act.type = 'button';
        act.className = saved.has(s.id) ? 'btn sm' : 'btn glass sm';
        act.textContent = saved.has(s.id) ? 'Saved ✓' : 'Remind Me';
        act.addEventListener('click', () => {
          const n = new Set(lsGet('cs_rsvps', []));
          if (n.has(s.id)) { n.delete(s.id); toast('Reminder removed'); }
          else { n.add(s.id); toast('Reminder saved'); }
          lsSet('cs_rsvps', [...n]); renderShows();
        });
      }
      r.append(d, i, act); box.appendChild(r);
    });
  }

  function renderArchive() {
    const clean = (f) => f.replace(/\.(mp3|m4a|wav)$/i, '').replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim();
    const q = archiveQuery.toLowerCase().trim();
    const list = ARCHIVE.filter(f => !q || clean(f).toLowerCase().includes(q));
    const box = $('archiveList'); box.textContent = '';
    list.slice(0, archiveShown).forEach(f => {
      const r = document.createElement('div'); r.className = 'glass-row'; r.style.gridTemplateColumns = '44px 1fr auto';
      const im = document.createElement('img'); im.src = 'data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20400%20400%22%3E%0A%20%20%3Crect%20width=%22400%22%20height=%22400%22%20rx=%2220%22%20fill=%22%23101014%22/%3E%0A%20%20%3Cg%20fill=%22%231db954%22%3E%0A%20%20%20%20%3Crect%20x=%2282%22%20y=%22190%22%20width=%2224%22%20height=%2290%22%20rx=%2212%22%20fill-opacity=%220.45%22/%3E%0A%20%20%20%20%3Crect%20x=%22122%22%20y=%22135%22%20width=%2224%22%20height=%22145%22%20rx=%2212%22%20fill-opacity=%220.7%22/%3E%0A%20%20%20%20%3Crect%20x=%22162%22%20y=%22105%22%20width=%2224%22%20height=%22175%22%20rx=%2212%22%20fill-opacity=%220.95%22/%3E%0A%20%20%20%20%3Crect%20x=%22202%22%20y=%22150%22%20width=%2224%22%20height=%22130%22%20rx=%2212%22%20fill-opacity=%220.75%22/%3E%0A%20%20%20%20%3Crect%20x=%22242%22%20y=%22120%22%20width=%2224%22%20height=%22160%22%20rx=%2212%22%20fill-opacity=%220.85%22/%3E%0A%20%20%20%20%3Crect%20x=%22282%22%20y=%22175%22%20width=%2224%22%20height=%22105%22%20rx=%2212%22%20fill-opacity=%220.5%22/%3E%0A%20%20%3C/g%3E%0A%20%20%3Ctext%20x=%22200%22%20y=%22340%22%20font-family=%22Montserrat%2CArial%2Csans-serif%22%20font-weight=%22700%22%20font-size=%2218%22%20letter-spacing=%223.5%22%20fill=%22%23e5e7eb%22%20text-anchor=%22middle%22%3EVAULT%3C/text%3E%0A%20%20%3Ctext%20x=%22200%22%20y=%22364%22%20font-family=%22Inter%2CArial%2Csans-serif%22%20font-size=%2211%22%20letter-spacing=%222%22%20fill=%22%239ca3af%22%20text-anchor=%22middle%22%3EARCHIVE%3C/text%3E%0A%3C/svg%3E'; im.alt = ''; im.style.cssText = 'width:44px;height:44px;border-radius:8px;';
      const info = document.createElement('div'); info.innerHTML = `<div class="row-title" style="font-size:0.92rem;"></div><div class="row-sub" style="font-size:0.74rem;word-break:break-all;"></div>`;
      info.children[0].textContent = clean(f); info.children[1].textContent = f;
      const b = document.createElement('button'); b.type = 'button'; b.className = 'btn glass sm'; b.textContent = 'Preview';
      b.addEventListener('click', () => {
        $('playerTitle').textContent = $('fsTitle').textContent = clean(f);
        $('playerArtist').textContent = $('fsArtist').textContent = 'Vault Archive';
        $('playerArt').src = $('fsArt').src = 'data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20400%20400%22%3E%0A%20%20%3Crect%20width=%22400%22%20height=%22400%22%20rx=%2220%22%20fill=%22%23101014%22/%3E%0A%20%20%3Cg%20fill=%22%231db954%22%3E%0A%20%20%20%20%3Crect%20x=%2282%22%20y=%22190%22%20width=%2224%22%20height=%2290%22%20rx=%2212%22%20fill-opacity=%220.45%22/%3E%0A%20%20%20%20%3Crect%20x=%22122%22%20y=%22135%22%20width=%2224%22%20height=%22145%22%20rx=%2212%22%20fill-opacity=%220.7%22/%3E%0A%20%20%20%20%3Crect%20x=%22162%22%20y=%22105%22%20width=%2224%22%20height=%22175%22%20rx=%2212%22%20fill-opacity=%220.95%22/%3E%0A%20%20%20%20%3Crect%20x=%22202%22%20y=%22150%22%20width=%2224%22%20height=%22130%22%20rx=%2212%22%20fill-opacity=%220.75%22/%3E%0A%20%20%20%20%3Crect%20x=%22242%22%20y=%22120%22%20width=%2224%22%20height=%22160%22%20rx=%2212%22%20fill-opacity=%220.85%22/%3E%0A%20%20%20%20%3Crect%20x=%22282%22%20y=%22175%22%20width=%2224%22%20height=%22105%22%20rx=%2212%22%20fill-opacity=%220.5%22/%3E%0A%20%20%3C/g%3E%0A%20%20%3Ctext%20x=%22200%22%20y=%22340%22%20font-family=%22Montserrat%2CArial%2Csans-serif%22%20font-weight=%22700%22%20font-size=%2218%22%20letter-spacing=%223.5%22%20fill=%22%23e5e7eb%22%20text-anchor=%22middle%22%3EVAULT%3C/text%3E%0A%20%20%3Ctext%20x=%22200%22%20y=%22364%22%20font-family=%22Inter%2CArial%2Csans-serif%22%20font-size=%2211%22%20letter-spacing=%222%22%20fill=%22%239ca3af%22%20text-anchor=%22middle%22%3EARCHIVE%3C/text%3E%0A%3C/svg%3E';
        isPlaying = true; usingSim = true; simElapsed = 0; setCollapsed(false); startSim(180); syncUI();
      });
      r.append(im, info, b); box.appendChild(r);
    });
    $('archiveLoadMore').style.display = archiveShown < list.length ? 'inline-flex' : 'none';
  }

  $('musicFilters').addEventListener('click', (e) => {
    const p = e.target.closest('.filter-pill'); if (!p) return;
    musicFilter = p.dataset.filter;
    document.querySelectorAll('.filter-pill').forEach(x => x.classList.toggle('active', x === p));
    renderMusic();
  });
  $('archiveSearch').addEventListener('input', (e) => { archiveQuery = e.target.value; archiveShown = 8; renderArchive(); });
  $('archiveLoadMore').addEventListener('click', () => { archiveShown += 8; renderArchive(); });
  $('copyShortBioBtn').addEventListener('click', () => navigator.clipboard?.writeText($('shortBioText').textContent).then(() => toast('Short bio copied')));
  $('copyLongBioBtn').addEventListener('click', () => navigator.clipboard?.writeText($('longBioText').textContent).then(() => toast('Full bio copied')));
  $('copyEmailBtn').addEventListener('click', () => navigator.clipboard?.writeText('josephkampenya212@gmail.com').then(() => toast('Email copied')));
  $('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const s = encodeURIComponent(`[${$('cSubject').value}] ${$('cName').value.trim()}`);
    const b = encodeURIComponent(`${$('cMessage').value.trim()}\n\nFrom: ${$('cEmail').value.trim()}`);
    location.href = `mailto:josephkampenya212@gmail.com?subject=${s}&body=${b}`;
    toast('Opening email draft…');
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
    const k = e.key.toLowerCase();
    if (e.code === 'Space') { e.preventDefault(); toggle(); }
    else if (e.key === 'ArrowRight') { if (e.shiftKey) next(); else seekDelta(10); }
    else if (e.key === 'ArrowLeft') { if (e.shiftKey) prev(); else seekDelta(-10); }
    else if (k === 'm') { audio.muted = !audio.muted; toast(audio.muted ? 'Muted' : 'Unmuted'); }
    else if (k === 'l') openDrawer(TRACKS[currentIndex]);
    else if (k === 'f') setFull(!fullOpen);
    else if (e.key === 'Escape') { closeAllOverlaysLocal(); overlayStack.length = 0; }
  });

  // PWA Service Worker + Install Prompt
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js?v=30').catch(() => {}));
  }
  let deferredPrompt = null;
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferredPrompt = e; $('installAppBtn').hidden = false; });
  $('installAppBtn').addEventListener('click', async () => {
    if (!deferredPrompt) return;
    $('installAppBtn').hidden = true; deferredPrompt.prompt();
    try { await deferredPrompt.userChoice; } catch {}
    deferredPrompt = null;
  });

  // Init
  $('currentYear').textContent = String(new Date().getFullYear());
  applyTheme(lsGet('cs_theme', 'rose'));

  // Unified player behavior: smooth-scroll to live Audiomack stream card when hero Play is clicked
  const _heroBtn = $('heroPlayBtn');
  if (_heroBtn) {
    _heroBtn.addEventListener('click', () => {
      const idx = TRACKS.findIndex(t => t.embedUrl);
      if (idx >= 0) {
        currentIndex = idx;
        syncUI();
        const card = $('inAppStreamCard');
        if (card && card.scrollIntoView) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  }


  window.addEventListener('error', (ev) => {
    const el = ev.target;
    if (el && el.tagName === 'IMG' && !el.dataset.fb) {
      el.dataset.fb = '1';
      el.src = 'icon.png';
    }
  }, true);


  // ---- v23: Apple Music Floating Mini-Player + Full-Screen Sheet ----
  function syncAppleDock(t) {
    if (!t || !$('appleMiniDock')) return;
    $('appleMiniArt').src = t.art;
    $('appleMiniTitle').textContent = t.title;
    $('appleMiniSub').textContent = `${t.artist} · ${t.platform || t.year}`;

    $('appleSheetArt').src = t.art;
    $('appleSheetTitle').textContent = t.title;
    $('appleSheetArtist').textContent = `${t.artist} · ${t.platform || t.year}`;
    $('appleSheetBg').style.backgroundImage = `url("${t.art}")`;
    $('appleSheetLike').classList.toggle('active', typeof getLikes === 'function' ? getLikes().has(t.id) : false);

    const ext = $('appleSheetExt');
    ext.href = t.url || '#';
    ext.textContent = `Open on ${t.platform || 'Platform'} ↗`;

    const holder = $('appleSheetPlayer');
    if (holder && $('appleFullSheet').classList.contains('open')) {
      if (t.embedUrl) {
        if (holder.dataset.src !== t.embedUrl) {
          holder.dataset.src = t.embedUrl;
          holder.innerHTML = `<iframe src="${t.embedUrl}" scrolling="no" width="100%" height="252" frameborder="0" allow="autoplay; encrypted-media" title="${t.title} on Audiomack"></iframe>`;
        }
      } else {
        holder.dataset.src = '';
        holder.innerHTML = `<div class="apple-sheet-ext-msg">Tap <strong>Open on ${t.platform || 'Platform'} ↗</strong> below to listen to the full track.</div>`;
      }
    }
  }

  function openAppleSheet() {
    const sh = $('appleFullSheet');
    if (!sh) return;
    sh.classList.add('open');
    sh.setAttribute('aria-hidden', 'false');
    syncAppleDock(TRACKS[currentIndex]);

  // ---- v27: Optional Autoplay Next toggle ----
  function syncAutoplayUI() {
    const label = autoPlayNext ? 'Autoplay: On' : 'Autoplay: Off';
    const b1 = $('appleAutoplayBtn');
    const b2 = $('streamAutoplayBtn');
    [b1, b2].forEach((b) => {
      if (!b) return;
      b.textContent = label;
      b.setAttribute('aria-pressed', String(autoPlayNext));
    });
  }
  function toggleAutoplayNext() {
    autoPlayNext = !autoPlayNext;
    lsSet('cs_autoplay', autoPlayNext);
    syncAutoplayUI();

  // ---- v30: Instant Track Search & Platform Filters + Beats Grid + Link-in-Bio ----
  (function initV30Features() {
    // A. Search + Platform Filter bar injected cleanly right above #trackList
    const tl = $('trackList');
    if (tl && tl.parentNode && !$('trackSearchBar')) {
      const bar = document.createElement('div');
      bar.id = 'trackSearchBar';
      bar.className = 'track-filter-bar';
      bar.innerHTML = `
        <input class="track-search-input" id="trackSearchInput" type="search" placeholder="Search tracks, features, producers..." aria-label="Search tracks">
        <div class="track-pill-row" id="trackPlatPills">
          <button type="button" class="pill active" data-plat="all">All</button>
          <button type="button" class="pill" data-plat="Audiomack">Audiomack</button>
          <button type="button" class="pill" data-plat="Vwaza Music">Vwaza</button>
          <button type="button" class="pill" data-plat="Malawi Music">Prod.</button>
          <button type="button" class="pill" data-plat="liked">♥ Liked</button>
        </div>
      `;
      tl.parentNode.insertBefore(bar, tl);

      let q = '', plat = 'all';
      function applyTrackFilter() {
        const likedSet = typeof getLikes === 'function' ? getLikes() : new Set();
        const rows = tl.querySelectorAll('.track-row');
        if (!rows || !rows.length) return;
        rows.forEach((row) => {
          const idx = Number(row.dataset.index);
          const t = TRACKS[idx];
          if (!t) return;
          const hay = `${t.title} ${t.artist} ${t.bpm} ${t.key} ${t.platform || ''}`.toLowerCase();
          const matchQ = !q || hay.includes(q);
          const matchP = plat === 'all' || (plat === 'liked' ? likedSet.has(t.id) : (t.platform === plat));
          row.style.display = (matchQ && matchP) ? '' : 'none';
        });
      }
      const inp = $('trackSearchInput');
      if (inp) inp.addEventListener('input', () => { q = inp.value.trim().toLowerCase(); applyTrackFilter(); });
      const pills = $('trackPlatPills');
      if (pills) {
        pills.addEventListener('click', (e) => {
          const b = e.target.closest ? e.target.closest('button[data-plat]') : null;
          if (!b) return;
          plat = b.dataset.plat;
          pills.querySelectorAll('.pill').forEach((p) => p.classList.toggle('active', p === b));
          applyTrackFilter();
        });
      }
    }

    // B. Beats & Licensing showcase grid
    const bg = $('beatsGrid');
    if (bg) {
      const tiers = [
        { name: 'MP3 Lease', price: 'From $25', desc: 'Tagged/untagged MP3 · up to 50k streams' },
        { name: 'WAV Lease', price: 'From $45', desc: 'Studio-quality WAV · up to 250k streams' },
        { name: 'Unlimited / Stems', price: 'From $120', desc: 'Full tracked-out stems · commercial rights' },
        { name: 'Mixing & Mastering', price: 'From $40', desc: 'Clean vocal chain & radio-ready master' }
      ];
      bg.textContent = '';
      tiers.forEach((tier) => {
        const card = document.createElement('div');
        card.className = 'beat-tier-card';
        card.innerHTML = `<div class="beat-tier-top"><strong>${tier.name}</strong><span class="beat-tier-price">${tier.price}</span></div><p class="beat-tier-desc">${tier.desc}</p><button type="button" class="apple-pill-btn beat-inquire-btn">Inquire →</button>`;
        const btn = card.querySelector ? card.querySelector('.beat-inquire-btn') : null;
        if (btn) btn.addEventListener('click', () => openModal(`${tier.name} (${tier.price})`));
        bg.appendChild(card);
      });
    }

    // C. Link-in-Bio overlay (?bio=1)
    const bio = $('bioOverlay');
    function openBio() {
      if (!bio) return;
      bio.classList.add('open');
      bio.setAttribute('aria-hidden', 'false');
      if (typeof pushOverlay === 'function') pushOverlay('bio');
    }
    function closeBio() {
      if (!bio) return;
      bio.classList.remove('open');
      bio.setAttribute('aria-hidden', 'true');
      if (typeof popOverlay === 'function') popOverlay('bio');
    }
    if ($('openBioBtn')) $('openBioBtn').addEventListener('click', openBio);
    if ($('closeBioBtn')) $('closeBioBtn').addEventListener('click', closeBio);
    if ($('bioFullBtn')) $('bioFullBtn').addEventListener('click', closeBio);
    if ($('bioBookBtn')) $('bioBookBtn').addEventListener('click', () => { closeBio(); openModal('Beats, Mixing & Bookings'); });
    if ($('bioCopyBtn')) $('bioCopyBtn').addEventListener('click', () => {
      const link = 'https://cypress212.github.io/Spoty/?bio=1';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(link).then(() => { if (typeof toast === 'function') toast('Bio link copied!'); }).catch(() => {});
      }
    });
    window.addEventListener('popstate', () => {
      if (bio && bio.classList.contains('open')) {
        bio.classList.remove('open');
        bio.setAttribute('aria-hidden', 'true');
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && bio && bio.classList.contains('open')) closeBio();
    });
    try {
      if (String(window.location.search || '').includes('bio=1')) openBio();
    } catch (_) {}
  })();

    if (typeof toast === 'function') toast(autoPlayNext ? 'Autoplay next enabled' : 'Autoplay next off');
  }
  if ($('appleAutoplayBtn')) $('appleAutoplayBtn').addEventListener('click', toggleAutoplayNext);
  // Inject compact toggle into the inline stream card header when created
  const _origUpdateInline = updateInlineEmbed;
  updateInlineEmbed = function (t) {
    _origUpdateInline(t);
    const head = document.querySelector('#inAppStreamCard .in-app-stream-head');
    if (head && !$('streamAutoplayBtn')) {
      const btn = document.createElement('button');
      btn.id = 'streamAutoplayBtn';
      btn.type = 'button';
      btn.className = 'stream-autoplay-pill';
      btn.title = 'Automatically play the next track when playback ends (native MP3 audio)';
      btn.addEventListener('click', toggleAutoplayNext);
      head.appendChild(btn);
      syncAutoplayUI();
    }
  };
  syncAutoplayUI();


  // ---- v29: Responsive Apple Volume Slider (touch, mouse, wheel, keys, volumechange sync) ----
  (function initAppleVolume() {
    const range = $('appleVolRange');
    const pct = $('appleVolPct');
    const muteBtn = $('appleVolMute');
    const mRange = $('appleMiniRange');
    const mMute = $('appleMiniMute');
    if (!range || !pct || !muteBtn) return;

    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
    let vol = 80;
    try {
      const saved = parseInt(localStorage.getItem('cs_volume'), 10);
      if (!Number.isNaN(saved)) vol = Math.max(0, Math.min(100, saved));
    } catch (_) {}
    let lastNonZero = vol > 0 ? vol : 80;

    function paintTrack(el, v) {
      if (!el) return;
      el.style.background = `linear-gradient(to right, var(--accent, #fa2d48) 0%, var(--accent, #fa2d48) ${v}%, rgba(255,255,255,0.22) ${v}%, rgba(255,255,255,0.22) 100%)`;
    }

    function applyVolume(v, save = true, pushAudio = true) {
      vol = Math.max(0, Math.min(100, Math.round(v)));
      if (vol > 0) lastNonZero = vol;
      const icon = vol === 0 ? '🔇' : vol < 45 ? '🔉' : '🔊';
      range.value = String(vol);
      paintTrack(range, vol);
      pct.textContent = isIOS ? 'SYS' : `${vol}%`;
      pct.title = isIOS ? 'On iPhone/iPad, use your hardware volume buttons' : `Volume ${vol}%`;
      muteBtn.textContent = icon;
      if (mRange) { mRange.value = String(vol); paintTrack(mRange, vol); }
      if (mMute) mMute.textContent = icon;
      if (pushAudio && audio) {
        try {
          audio.volume = vol / 100;
          audio.muted = vol === 0;
        } catch (_) {}
      }
      if (save) {
        try { localStorage.setItem('cs_volume', String(vol)); } catch (_) {}
      }
    }

    applyVolume(vol, false, true);

    range.addEventListener('input', () => applyVolume(Number(range.value)));
    range.addEventListener('wheel', (e) => {
      e.preventDefault();
      applyVolume(vol + (e.deltaY < 0 ? 5 : -5));
    }, { passive: false });
    range.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowUp' || e.key === 'ArrowRight') { e.preventDefault(); applyVolume(vol + 5); }
      else if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') { e.preventDefault(); applyVolume(vol - 5); }
    });
    muteBtn.addEventListener('click', () => applyVolume(vol === 0 ? lastNonZero : 0));

    if (mRange) {
      mRange.addEventListener('click', (e) => e.stopPropagation());
      mRange.addEventListener('input', (e) => { e.stopPropagation(); applyVolume(Number(mRange.value)); });
      mRange.addEventListener('wheel', (e) => {
        e.preventDefault(); e.stopPropagation();
        applyVolume(vol + (e.deltaY < 0 ? 5 : -5));
      }, { passive: false });
    }
    if (mMute) {
      mMute.addEventListener('click', (e) => { e.stopPropagation(); applyVolume(vol === 0 ? lastNonZero : 0); });
    }
    if (audio) {
      audio.addEventListener('volumechange', () => {
        const synced = audio.muted ? 0 : Math.round((audio.volume || 0) * 100);
        if (synced !== vol) applyVolume(synced, false, false);
      });
    }
  })();

    if (typeof pushOverlay === 'function') pushOverlay('appleSheet');
  }
  function closeAppleSheet() {
    const sh = $('appleFullSheet');
    if (!sh) return;
    sh.classList.remove('open');
    sh.setAttribute('aria-hidden', 'true');
    if (typeof popOverlay === 'function') popOverlay('appleSheet');
  }

  if ($('appleMiniOpen')) $('appleMiniOpen').addEventListener('click', openAppleSheet);
  if ($('appleMiniExpand')) $('appleMiniExpand').addEventListener('click', (e) => { e.stopPropagation(); openAppleSheet(); });
  if ($('appleSheetClose')) $('appleSheetClose').addEventListener('click', closeAppleSheet);
  if ($('appleMiniPrev')) $('appleMiniPrev').addEventListener('click', (e) => {
    e.stopPropagation();
    currentIndex = (currentIndex - 1 + TRACKS.length) % TRACKS.length;
    syncUI(); syncAppleDock(TRACKS[currentIndex]);
  });
  if ($('appleMiniNext')) $('appleMiniNext').addEventListener('click', (e) => {
    e.stopPropagation();
    currentIndex = (currentIndex + 1) % TRACKS.length;
    syncUI(); syncAppleDock(TRACKS[currentIndex]);
  });
  if ($('appleSheetPrev')) $('appleSheetPrev').addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + TRACKS.length) % TRACKS.length;
    syncUI(); syncAppleDock(TRACKS[currentIndex]);
  });
  if ($('appleSheetNext')) $('appleSheetNext').addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % TRACKS.length;
    syncUI(); syncAppleDock(TRACKS[currentIndex]);
  });
  if ($('appleSheetLike')) $('appleSheetLike').addEventListener('click', () => {
    toggleLike(TRACKS[currentIndex].id);
    syncAppleDock(TRACKS[currentIndex]);
  });
  if ($('appleSheetNotes')) $('appleSheetNotes').addEventListener('click', () => {
    closeAppleSheet();
    openDrawer(TRACKS[currentIndex]);
  });
  if ($('appleSheetShare')) $('appleSheetShare').addEventListener('click', () => shareTrack(TRACKS[currentIndex]));

  // Hook into popstate so mobile Back closes the Apple sheet first
  window.addEventListener('popstate', () => {
    if ($('appleFullSheet') && $('appleFullSheet').classList.contains('open')) {
      $('appleFullSheet').classList.remove('open');
      $('appleFullSheet').setAttribute('aria-hidden', 'true');
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && $('appleFullSheet') && $('appleFullSheet').classList.contains('open')) {
      closeAppleSheet();
    }
  });

  renderMusic(); renderStatic(); renderShows(); renderArchive();
  syncAppleDock(TRACKS[currentIndex]);
  playAt(0, false);
  setCollapsed(Boolean(lsGet('cs_collapsed', false)), false);
  handleHash();
})();
