// Lo-fi cafe music and acoustic sound effects for the study apps, made with the Web Audio API
// (no audio files, no network). The music is on by default and starts on the first tap or key press
// (browsers allow no sound before one); turning it off with the music button is remembered.
// - A swung electric-piano loop at 75 BPM (Fmaj7, Em7, Dm7, Cmaj7) with soft bass, brushes and
//   record noise, at a steady level.
// - Effects in a marimba / woodblock voice: ToyboxCafe.marimba(freqs, gap, vol), ToyboxCafe.tap(n).
// A page opts in with a button: <button id="cafe-btn" class="icon-btn"></button>.
(() => {
  'use strict';
  const POS_KEY = 'toybox-cafe-pos'; // where the loop was when the last page closed (this tab only)
  const LABEL = { en: 'Music', fr: 'Musique', 'zh-Hans': '音乐', ja: '音楽', ko: '음악' };
  const MUSIC_KEY = 'toybox-cafe-music';
  let saved = null;
  try { saved = localStorage.getItem(MUSIC_KEY); } catch (e) {}
  const prefs = { music: saved !== 'off' };
  const save = () => { try { localStorage.setItem(MUSIC_KEY, prefs.music ? 'on' : 'off'); } catch (e) {} };

  let ctx = null, out = null, musicGain = null, timer = null, duckTimer = null, nextT = 0, step = 0, noiseSrc = null, noiseBuf = null;
  const BPM = 75, EIGHTH = 60 / BPM / 2;
  // Chords as frequencies (Hz): an electric-piano voicing and a bass root for each bar
  const CHORDS = [
    { bass: 87.31, notes: [220.0, 261.63, 329.63, 392.0] },   // Fmaj7: A C E G over F
    { bass: 82.41, notes: [196.0, 246.94, 293.66, 392.0] },   // Em7: G B D G over E
    { bass: 73.42, notes: [174.61, 220.0, 261.63, 349.23] },  // Dm7: F A C F over D
    { bass: 65.41, notes: [164.81, 196.0, 246.94, 329.63] }   // Cmaj7: E G B E over C
  ];

  function init() {
    // iPhone and iPad: play even with the silent switch on (only touch devices; desktop Safari keeps its default)
    try { if (navigator.audioSession && window.matchMedia && matchMedia('(pointer: coarse)').matches) navigator.audioSession.type = 'playback'; } catch (e) {}
    if (!ctx) {
      try {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        // Effects go through a compressor; the music has its own path, so taps never push it down
        const comp = ctx.createDynamicsCompressor();
        out = ctx.createGain(); out.gain.value = 0.9;
        // On phones and tablets the effects lose the deep bass the speaker cannot play anyway: that energy
        // makes the speaker's protection turn the whole output down, which sounds like the music dipping
        if (window.matchMedia && matchMedia('(pointer: coarse)').matches) {
          const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 160; hp.Q.value = 0.7;
          out.connect(hp).connect(comp).connect(ctx.destination);
        } else out.connect(comp).connect(ctx.destination);
        musicGain = ctx.createGain(); musicGain.gain.value = 0.55;
        musicGain.connect(ctx.destination);
        const len = ctx.sampleRate * 2;
        noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
        const d = noiseBuf.getChannelData(0);
        for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
        // Safari can leave the context "suspended" or "interrupted" (spoken words, another tab, sleep); try to get
        // it running again as soon as it stops, and again on the next tap (see unlock)
        ctx.onstatechange = () => { if (ctx.state !== 'running' && ctx.state !== 'closed' && !document.hidden) ctx.resume().catch(() => {}); };
      } catch (e) { ctx = null; return false; }
    }
    if (ctx.state !== 'running') ctx.resume().catch(() => {});
    return true;
  }
  const running = () => ctx && ctx.state === 'running';
  // Called on every tap, click and key press: Safari only starts (or restarts) audio inside one. A silent
  // one-sample buffer is the long-standing way to unlock older Safari
  function unlock() {
    if (!init()) return;
    if (running()) return;
    try { const b = ctx.createBufferSource(); b.buffer = ctx.createBuffer(1, 1, 22050); b.connect(ctx.destination); b.start(0); } catch (e) {}
  }

  function env(node, dest, t, vol, attack, dur) {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    node.connect(g).connect(dest);
  }
  // Electric piano: a sine with a quieter detuned partial, softened by a low-pass filter
  function ep(freq, t, dur, vol) {
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1600;
    [[1, 1], [2.0, 0.18], [1.003, 0.5]].forEach(([mul, v]) => {
      const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = freq * mul;
      env(o, f, t, vol * v, 0.012, dur); o.start(t); o.stop(t + dur + 0.05);
    });
    f.connect(musicGain);
  }
  function bass(freq, t, dur) {
    const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = freq;
    env(o, musicGain, t, 0.22, 0.02, dur); o.start(t); o.stop(t + dur + 0.05);
    const o2 = ctx.createOscillator(); o2.type = 'triangle'; o2.frequency.value = freq * 2;
    env(o2, musicGain, t, 0.05, 0.02, dur * 0.7); o2.start(t); o2.stop(t + dur);
  }
  function noise(t, dur, vol, type, freq, dest) {
    const s = ctx.createBufferSource(); s.buffer = noiseBuf;
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq;
    s.connect(f); env(f, dest || musicGain, t, vol, 0.004, dur); s.start(t, Math.random()); s.stop(t + dur + 0.02);
  }
  function kick(t) {
    const o = ctx.createOscillator();
    o.frequency.setValueAtTime(95, t); o.frequency.exponentialRampToValueAtTime(48, t + 0.15);
    env(o, musicGain, t, 0.28, 0.005, 0.2); o.start(t); o.stop(t + 0.22);
  }

  // One eighth note of the loop; the off-beats are swung late for a laid-back feel
  function play(i, t) {
    const pos = i % 8, bar = Math.floor(i / 8) % 4, ch = CHORDS[bar];
    const swing = pos % 2 ? EIGHTH * 0.18 : 0;
    t += swing;
    if (pos === 0) { ch.notes.forEach((f, k) => ep(f, t + k * 0.012, EIGHTH * 5, 0.07)); bass(ch.bass, t, EIGHTH * 2.6); kick(t); }
    if (pos === 3) ch.notes.slice(1).forEach(f => ep(f, t, EIGHTH * 2.2, 0.045));
    if (pos === 4) { bass(ch.bass * 1.5, t, EIGHTH * 1.6); kick(t); }
    if (pos === 2 || pos === 6) noise(t, 0.09, 0.05, 'bandpass', 2600);
    if (pos % 2 === 1) noise(t, 0.03, 0.018, 'highpass', 8000);
    if (pos === 7 && bar === 3) ep(ch.notes[3] * 2, t, EIGHTH * 2, 0.035);
    // Record crackle now and then
    if (Math.random() < 0.35) noise(t + Math.random() * EIGHTH, 0.006, 0.05 + Math.random() * 0.06, 'highpass', 3000);
  }
  function schedule() {
    if (!running()) return;
    if (nextT < ctx.currentTime - 0.2) nextT = ctx.currentTime + 0.05;
    while (nextT < ctx.currentTime + 0.15) { play(step, nextT); nextT += EIGHTH; step++; }
  }

  function startMusic() {
    if (timer || !prefs.music || !init()) return;
    if (!running()) { setTimeout(() => { if (prefs.music && !timer && running()) startMusic(); }, 200); return; }
    // Pick up where the previous page left off (same tab), so moving between pages feels like one song
    let resume = null;
    try { resume = JSON.parse(sessionStorage.getItem(POS_KEY)); } catch (e) {}
    const fresh = !resume || Date.now() - resume.at > 120000;
    nextT = ctx.currentTime + 0.05; step = fresh ? 0 : resume.step;
    musicGain.gain.cancelScheduledValues(ctx.currentTime);
    musicGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    musicGain.gain.exponentialRampToValueAtTime(0.55, ctx.currentTime + (fresh ? 1.5 : 0.35));
    // Soft record hiss under everything
    noiseSrc = ctx.createBufferSource(); noiseSrc.buffer = noiseBuf; noiseSrc.loop = true;
    const hp = ctx.createBiquadFilter(); hp.type = 'bandpass'; hp.frequency.value = 2200; hp.Q.value = 0.4;
    const hg = ctx.createGain(); hg.gain.value = 0.012;
    noiseSrc.connect(hp).connect(hg).connect(musicGain); noiseSrc.start();
    timer = setInterval(schedule, 30);
    schedule();
    // No ducking: the music keeps its level while words are spoken (lowering it felt stifling)
  }
  function savePos() {
    try { if (timer) sessionStorage.setItem(POS_KEY, JSON.stringify({ step, at: Date.now() })); } catch (e) {}
  }
  function stopMusic() {
    savePos();
    clearInterval(timer); clearInterval(duckTimer); timer = null; duckTimer = null;
    try { if (noiseSrc) noiseSrc.stop(); } catch (e) {}
    noiseSrc = null;
  }

  // Marimba: a sine with a soft fourth-harmonic and a woody attack click
  function marimba(freqs, gap, vol) {
    if (!init()) return;
    // Not running yet (the first tap, or Safari interrupted it): play as soon as it resumes, if that is quick
    if (!running()) { const asked = Date.now(); ctx.resume().then(() => { if (running() && Date.now() - asked < 400) marimba(freqs, gap, vol); }).catch(() => {}); return; }
    const t0 = ctx.currentTime;
    freqs.forEach((f, i) => {
      const t = t0 + i * (gap || 0.08);
      const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f;
      env(o, out, t, (vol || 0.25), 0.003, 0.45); o.start(t); o.stop(t + 0.5);
      const o2 = ctx.createOscillator(); o2.type = 'sine'; o2.frequency.value = f * 3.9;
      env(o2, out, t, (vol || 0.25) * 0.25, 0.002, 0.08); o2.start(t); o2.stop(t + 0.1);
      noise(t, 0.012, (vol || 0.25) * 0.5, 'bandpass', f * 2.5, out);
    });
  }
  // Woodblock tap for placing a word chip; the pitch climbs a little with each chip
  // (the app decides whether its sound effects are on)
  function tap(n) {
    marimba([620 * Math.pow(1.06, Math.min((n || 1) - 1, 10))], 0, 0.18);
  }

  function syncButton() {
    const b = document.getElementById('cafe-btn');
    if (!b) return;
    const lang = document.documentElement.lang;
    const label = LABEL[lang] || LABEL.en;
    b.setAttribute('aria-pressed', String(prefs.music));
    b.setAttribute('aria-label', label);
    b.title = label;
    b.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>${prefs.music ? '' : '<path d="M3 3l18 18"/>'}</svg>`;
  }
  function toggle() {
    prefs.music = !prefs.music; save();
    if (prefs.music) { init(); startMusic(); } else stopMusic();
    syncButton();
  }

  // The first gesture anywhere starts the music (browsers need one before any sound)
  const kick0 = () => { unlock(); if (prefs.music) startMusic(); };
  ['pointerdown', 'click', 'touchend', 'keydown'].forEach(ev => document.addEventListener(ev, kick0, { passive: true }));
  document.addEventListener('visibilitychange', () => { if (document.hidden) stopMusic(); });
  window.addEventListener('pagehide', savePos);

  document.addEventListener('click', e => { if (e.target.closest && e.target.closest('#cafe-btn')) toggle(); });
  // Keep the button's label in step with the page language
  new MutationObserver(syncButton).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', syncButton); else syncButton();

  window.ToyboxCafe = { init, marimba, tap, toggle, sync: syncButton, isOn: () => prefs.music, state: () => (ctx ? ctx.state : 'none'), playing: () => !!timer,
    // For tests: the current music volume (read-only)
    level: () => (musicGain ? musicGain.gain.value : 0) };
})();
