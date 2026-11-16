// The arcade's base (arcade/index.html loads it first of the arcade's own files): it creates the one global,
// window.ARC, with the helpers, the language, the texts and the settings every other arcade file uses.
// Loading it changes nothing: it reads storage and the browser's languages and writes only when asked to.
(() => {
  'use strict';
  const I18N = window.ARCADE_I18N || { langs: [], ui: {} };
  // Pure parts of the arcade also run in Node (tests), where there is no page
  const doc = typeof document !== 'undefined' ? document : null;
  const nav = typeof navigator !== 'undefined' ? navigator : {};
  const media = q => !!(window.matchMedia && window.matchMedia(q).matches);

  // Build id: every arcade file is loaded with the same ?v=, so the one on this script names the build
  const V = (() => {
    const m = /[?&]v=([^&#]+)/.exec((doc && doc.currentScript && doc.currentScript.src) || '');
    return m ? m[1] : '?';
  })();

  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // (&amp; last, so "&amp;lt;" comes back as "&lt;" and not as "<")
  const unesc = h => String(h).replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
  // Storage can be missing or refuse (private mode, a full disk): the arcade then plays without saving
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
    raw(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  };
  const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
  // Fisher-Yates, in place
  const shuffle = (a, rnd = Math.random) => {
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  // FNV-1a, 32 bits. No standard says how to feed it a JavaScript string: this takes the UTF-16 code units, the
  // common practice (the same as hashing bytes for ASCII text such as dates and ids)
  const hash32 = str => {
    let h = 2166136261;
    const s = String(str);
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    return h >>> 0;
  };
  // mulberry32: a small seeded generator, the same numbers for the same seed in every browser
  const rng = seed => {
    let a = seed >>> 0;
    return () => {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), a | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };

  // A tiny synchronous event bus between the arcade's files. Adding the same listener twice keeps one (as
  // addEventListener does); one listener that throws must not stop the game or the others
  const listeners = new Map();
  const on = (name, fn) => {
    if (typeof fn !== 'function') return;
    if (!listeners.has(name)) listeners.set(name, []);
    if (!listeners.get(name).includes(fn)) listeners.get(name).push(fn);
  };
  const off = (name, fn) => {
    const l = listeners.get(name), i = l ? l.indexOf(fn) : -1;
    if (i >= 0) l.splice(i, 1);
  };
  const emit = (name, data) => {
    // (a copy: a listener may take itself off while it runs)
    for (const fn of (listeners.get(name) || []).slice()) {
      try { fn(data); } catch (e) { console.error(e); }
    }
  };

  // ---------- Language ----------
  // The arcade has no picker of its own: the language is chosen under Me and saved for every page (a raw string,
  // not JSON). A language marked hidden in i18n.js is neither offered nor detected
  const LANG_IDS = (I18N.langs || []).filter(l => !l.hidden).map(l => l.id);
  function detectLang() {
    const stored = store.raw('toybox-lang');
    if (stored && LANG_IDS.includes(stored)) return stored;
    for (const l of nav.languages || [nav.language || 'en']) {
      const x = String(l).toLowerCase();
      const id = x.startsWith('zh') ? (/^zh-(hant|tw|hk|mo)\b/.test(x) ? 'zh-Hant' : 'zh-Hans') : x.split('-')[0];
      if (LANG_IDS.includes(id)) return id;
    }
    return 'en';
  }
  // page: the page language (<html lang>, the tab bar). data: the language whose texts and data columns are read:
  // zh-Hant has no texts of its own, it reads the zh-Hans ones and shared/hant.js converts them on the page
  const page = detectLang();
  const lang = { page, data: page === 'zh-Hant' ? 'zh-Hans' : page };
  const ui = I18N.ui || {};
  // A text missing in one language reads English rather than "undefined"
  const T = Object.assign({}, ui.en, ui[lang.data]);
  const pick = names => (names && (names[lang.data] || names.en)) || '';
  // The loader every page copies: the page stays hidden until the converter is there (or 4 s), so Simplified text
  // never flashes on a Traditional page
  function loadHant() {
    if (lang.page !== 'zh-Hant' || window.ToyboxHant || document.getElementById('hant-js')) return;
    const de = document.documentElement, show = () => { de.style.visibility = ''; };
    de.style.visibility = 'hidden';
    const s = document.createElement('script');
    s.id = 'hant-js';
    s.src = '../shared/hant.js?v=2026-11-12.63';
    s.onload = s.onerror = show;
    setTimeout(show, 4000);
    document.head.appendChild(s);
  }

  // ---------- Settings ----------
  // One flat object under one key; fields this file does not know (from later files, or from an older arcade) are
  // kept as they are. A bad value is corrected in memory only: the stored one is rewritten when the player next
  // changes a setting. The difficulty names are part of the saved record keys
  const PREFS_KEY = 'arcade-prefs';
  const DIFF_IDS = ['EASY', 'NORMAL', 'HARD', 'EXTREME'];
  const MOTION = '(prefers-reduced-motion: reduce)';
  const reducedMotion = media(MOTION);
  const saved = store.get(PREFS_KEY);
  const prefs = Object.assign({ sound: true, music: true, calm: reducedMotion, diff: 'EASY', life: 'go' },
    saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {});
  if (!DIFF_IDS.includes(prefs.diff)) prefs.diff = 'EASY';
  if (prefs.life !== 'go' && prefs.life !== 'stop') prefs.life = 'go';
  // Timing offset in whole ms, note speed in tenths: always numbers here, so no reader has to check
  prefs.offset = Number.isFinite(prefs.offset) ? clamp(Math.round(prefs.offset), -200, 200) : 0;
  prefs.speed = Number.isFinite(prefs.speed) ? clamp(Math.round(prefs.speed * 10) / 10, 0.5, 2) : 1;
  // Volume steps of the music and of the play sounds: 0 low, 1 mid, 2 high (the two switches stay separate)
  prefs.volM = [0, 1, 2].includes(prefs.volM) ? prefs.volM : 1;
  prefs.volS = [0, 1, 2].includes(prefs.volS) ? prefs.volS : 1;
  prefs.phones = prefs.phones === true;
  const savePrefs = () => store.set(PREFS_KEY, prefs);
  // Calm mode: effects off, by the player's choice or by the system setting as it is now
  const quiet = () => !!(prefs.calm || media(MOTION));

  // One screen at a time: the lobby (the only one with the shared tab bar), a round, its result.
  // The bar is hidden by its `hidden` attribute alone (a :has() rule left it missing for a moment in Safari)
  const SCREENS = ['lobby', 'round', 'result'];
  const screen = name => {
    if (!doc || !SCREENS.includes(name)) return;
    SCREENS.forEach(id => { const el = $(id); if (el) el.hidden = id !== name; });
    const bar = $('tabbar');
    if (bar) bar.hidden = name !== 'lobby';
    doc.body.dataset.screen = name;
    emit('screen', name);
  };

  window.ARC = {
    V, $, esc, unesc, store, clamp, shuffle, hash32, rng, on, off, emit,
    I18N, LANG_IDS, lang, T, pick, loadHant,
    PREFS_KEY, prefs, savePrefs, reducedMotion, quiet, DIFF_IDS, screen
  };
})();
