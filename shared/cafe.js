// Acoustic sound effects for the study apps, made with the Web Audio API (no audio files, no network).
// Effects in a marimba / woodblock voice: ToyboxCafe.marimba(freqs, gap, vol), ToyboxCafe.tap(n); a bell for rewards
// (ToyboxCafe.bell(freqs, gap, vol)) and a soft page brush (ToyboxCafe.swish(vol)).
// The study apps have no background music (taken out 2026-11-11: it did not help learning); the arcade keeps its own.
(() => {
  'use strict';
  // No sound anywhere (owner, 2026-12-06; SOUND_OFF in shared/app.js): every effect is silent, and nothing here
  // touches the phone's audio (the keep-awake tone and the silent media element paused other apps' music on iPhone)
  const SOUND_OFF = true;
  if (SOUND_OFF) {
    const none = () => {};
    window.ToyboxCafe = { init: () => false, marimba: none, tap: none, bell: none, swish: none, hold: none, awake: () => false, toggle: none, sync: none, isOn: () => false, state: () => 'none', playing: () => false, level: () => 0 };
    return;
  }
  let ctx = null, out = null, noiseBuf = null, stuckSince = 0, keep = null, keepTimer = 0;

  function init() {
    // iPhone and iPad: play even with the silent switch on (only touch devices; desktop Safari keeps its default)
    try { if (navigator.audioSession && window.matchMedia && matchMedia('(pointer: coarse)').matches) navigator.audioSession.type = 'playback'; } catch (e) {}
    if (!ctx) {
      try {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        const comp = ctx.createDynamicsCompressor();
        out = ctx.createGain(); out.gain.value = 0.9;
        // On phones and tablets the effects lose the deep bass the speaker cannot play anyway: that energy
        // makes the speaker's protection turn the whole output down
        if (window.matchMedia && matchMedia('(pointer: coarse)').matches) {
          const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 160; hp.Q.value = 0.7;
          out.connect(hp).connect(comp).connect(ctx.destination);
        } else out.connect(comp).connect(ctx.destination);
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
  // Called at the end of every tap, click and key press: Safari (iPhone, iPad) only starts audio inside one of
  // these, not on a finger going down. A silent one-sample buffer is the long-standing way to unlock it.
  // Without background music nothing keeps the audio going, so after spoken words, a call or the screen locking
  // iOS can leave it "interrupted" for good: if it is still not running at the next tap, it is built afresh there
  function unlock() {
    mediaOn();
    // (one tap fires several of these events, so only a context still stuck a second after an earlier tap is rebuilt)
    if (ctx && !running() && stuckSince && Date.now() - stuckSince > 1000) {
      try { ctx.close(); } catch (e) {}
      ctx = null; stuckSince = 0; keep = null;
    }
    if (!init()) return;
    if (running()) { stuckSince = 0; keepAwake(); return; }
    if (!stuckSince) stuckSince = Date.now();
    try { const b = ctx.createBufferSource(); b.buffer = ctx.createBuffer(1, 1, 22050); b.connect(ctx.destination); b.start(0); } catch (e) {}
    ctx.resume().then(() => { if (running()) { stuckSince = 0; keepAwake(); } }).catch(() => {});
  }

  // Keep-awake: a phone (above all with Bluetooth earphones) puts its audio output to sleep after a moment of
  // silence and needs a fraction of a second to wake, longer than a short effect lasts, so the effect is never
  // heard. The background music used to keep it awake; now a signal no one hears does, from a tap until a minute
  // without one, or until the page is hidden: a 20 Hz tone at -50 dBFS, below the threshold of hearing at that
  // pitch (ISO 226: about 78 dB SPL) even at full volume, but real sound, not near-silence that may count as none.
  // On iPhones and iPads a silent looping media element also plays (as in the arcade): it holds the audio route
  // for media playback, so Bluetooth earphones stay connected to the page
  const KEEP_MS = 60000;
  // A page read for long between taps (ACCA: a case question, a lesson card) holds it awake for as long as it is
  // shown (hold(true)), or every first sound after a minute of reading would come late; hidden pages still stop it
  let held = false;
  const IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && 'ontouchend' in document);
  let media = null;
  function silentWav() {
    const n = 4000, b = new Uint8Array(44 + n), v = new DataView(b.buffer);
    const w = (o, str) => [...str].forEach((c, i) => { b[o + i] = c.charCodeAt(0); });
    w(0, 'RIFF'); v.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, 'data'); v.setUint32(40, n, true);
    b.fill(128, 44);
    return URL.createObjectURL(new Blob([b], { type: 'audio/wav' }));
  }
  function mediaOn() {
    if (!IOS) return;
    try {
      if (!media) { media = document.createElement('audio'); media.src = silentWav(); media.loop = true; media.setAttribute('playsinline', ''); }
      if (media.paused) { const pr = media.play(); if (pr) pr.catch(() => {}); }
    } catch (e) {}
  }
  function keepAwake() {
    if (!running() || document.hidden) return;
    clearTimeout(keepTimer);
    if (!held) keepTimer = setTimeout(stopKeep, KEEP_MS);
    if (keep) return;
    try {
      const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = 20;
      const g = ctx.createGain(); g.gain.value = 0.003;
      o.connect(g).connect(ctx.destination); o.start();
      keep = o;
    } catch (e) { keep = null; }
  }
  function stopKeep() {
    clearTimeout(keepTimer);
    if (keep) { try { keep.stop(); } catch (e) {} keep = null; }
    if (media) { try { media.pause(); } catch (e) {} }
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) stopKeep(); });

  function env(node, dest, t, vol, attack, dur) {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    node.connect(g).connect(dest);
  }
  function noise(t, dur, vol, type, freq, dest) {
    const s = ctx.createBufferSource(); s.buffer = noiseBuf;
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq;
    s.connect(f); env(f, dest, t, vol, 0.004, dur); s.start(t, Math.random()); s.stop(t + dur + 0.02);
  }

  // Marimba: a sine with a soft fourth-harmonic and a woody attack click
  function marimba(freqs, gap, vol) {
    if (!init()) return;
    // Not running yet (the first tap, or Safari interrupted it): play as soon as it resumes, if that is quick
    if (running()) keepAwake();
    if (!running()) { const asked = Date.now(); ctx.resume().then(() => { if (running() && Date.now() - asked < 700) marimba(freqs, gap, vol); }).catch(() => {}); return; }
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
  // Plays fn(t0) once the context runs (the first tap, or after Safari interrupted it: if that is quick)
  function when(fn) {
    if (!init()) return;
    if (running()) { keepAwake(); fn(ctx.currentTime); return; }
    const asked = Date.now();
    ctx.resume().then(() => { if (running() && Date.now() - asked < 700) { keepAwake(); fn(ctx.currentTime); } }).catch(() => {});
  }
  // Bell (a glockenspiel-like bar): a sine with the bar's inharmonic partials, a long ring. For finishes and rewards
  function bell(freqs, gap, vol) {
    when(t0 => freqs.forEach((f, i) => {
      const t = t0 + i * (gap == null ? 0.09 : gap), v = vol || 0.2;
      [[1, 1, 1.4], [2.76, 0.32, 0.6], [5.4, 0.12, 0.25]].forEach(([m, a, d]) => {
        const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f * m;
        env(o, out, t, v * a, 0.002, d); o.start(t); o.stop(t + d + 0.05);
      });
    }));
  }
  // A page turned: a short brush of noise that rises, the same every time (soft; it marks the move, not the page)
  function swish(vol) {
    when(t => {
      const s = ctx.createBufferSource(); s.buffer = noiseBuf;
      const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 0.9;
      f.frequency.setValueAtTime(900, t); f.frequency.exponentialRampToValueAtTime(3200, t + 0.13);
      s.connect(f); env(f, out, t, vol || 0.08, 0.02, 0.16); s.start(t, Math.random()); s.stop(t + 0.2);
    });
  }
  // Woodblock tap for placing a word chip; the pitch climbs a little with each chip
  // (the app decides whether its sound effects are on)
  function tap(n) {
    marimba([620 * Math.pow(1.06, Math.min((n || 1) - 1, 10))], 0, 0.18);
  }

  ['touchend', 'pointerup', 'click', 'keydown'].forEach(ev => document.addEventListener(ev, unlock, { passive: true, capture: true }));
  // Older pages may still carry a music button: take it away
  const dropButton = () => { const b = document.getElementById('cafe-btn'); if (b) b.remove(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', dropButton); else dropButton();

  function hold(on) {
    held = !!on;
    clearTimeout(keepTimer);
    if (held) keepAwake(); else if (keep) keepTimer = setTimeout(stopKeep, KEEP_MS);
  }

  window.ToyboxCafe = { init, marimba, tap, bell, swish, hold, awake: () => !!keep, toggle() {}, sync: dropButton, isOn: () => false, state: () => (ctx ? ctx.state : 'none'), playing: () => false, level: () => 0 };
})();
