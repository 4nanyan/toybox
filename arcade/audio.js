// The arcade's sound, part 1 of 3 (audio.js, synth.js, deck.js): the audio context and its life on a phone, the
// one clock every other file reads, the signal graph, the quiet UI sounds and offline renders.
// Everything is synthesised with the Web Audio API: no audio files, no requests.
// Loading this file does nothing; ARC.audio.init() (main.js) only adds the listeners that start audio on a tap.
// Every level and filter setting is read from ARC.synth.MIX (synth.js) when a graph is built, never kept here.
(() => {
  'use strict';
  const ARC = window.ARC;
  const nav = typeof navigator !== 'undefined' ? navigator : {};
  const doc = typeof document !== 'undefined' ? document : null;
  const UA = nav.userAgent || '';
  // (an iPad says "Macintosh"; the touch test tells it from a Mac)
  const IOS = /iP(hone|ad|od)/.test(UA) || (/Macintosh/.test(UA) && !!doc && 'ontouchend' in doc);
  const ANDROID = /Android/i.test(UA);
  const coarse = () => !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
  const perfNow = () => (typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now());
  const AC = () => window.AudioContext || window.webkitAudioContext || null;
  const OAC = () => window.OfflineAudioContext || window.webkitOfflineAudioContext || null;
  const MIX = () => ARC.synth.MIX;

  let ctx = null, graph = null, inited = false;

  // "Running" is more than the context's word for it. A context can say 'running' while its time stands still
  // (reported for iOS Safari after the background or the lock screen; a lost output device in Chrome): nothing
  // sounds then, and a clock read from it would freeze the round for good. So the context's time is watched each
  // time anything asks: when it has not moved through STALL ms of close watching the context counts as not
  // running (the virtual clock takes over, listeners are told 'stalled', a later gesture rebuilds it).
  // A healthy context must never be caught: "close watching" means readings no more than 250 ms apart (after a
  // longer gap, a page back from the background or a clock nobody read, the watch starts again, so nothing is
  // judged by an old reading); two readings inside one audio block only see no change for a few ms; and a
  // context whose time has not started yet gets a full second (audio threads can be slow to start).
  const STALL = 300, START = 1000;
  let seenCt = -1, seenAt = 0, movedAt = 0, stalled = false;
  function running() {
    if (!ctx || ctx.state !== 'running') { seenCt = -1; stalled = false; return false; }
    const p = perfNow(), c = ctx.currentTime;
    if (c !== seenCt) {
      seenCt = c; movedAt = p;
      if (stalled) { stalled = false; later(); }
    } else if (p - seenAt > 250) movedAt = p;
    else if (!stalled && p - movedAt > (c > 0 ? STALL : START)) {
      stalled = true;
      if (!stuckSince) stuckSince = Date.now();
      later();
    }
    seenAt = p;
    return !stalled;
  }

  // ---------- The clock ----------
  // One master clock for sound, picture and judging. While the context runs it is the context's own time plus a
  // constant (`skew`); while there is no running context (no gesture yet, no Web Audio, a call or Siri on an
  // iPhone) it is a virtual clock driven by performance.now() that goes on from the last value. The skew is set
  // again each time a context starts running, so the clock never jumps and never goes backwards: a round that
  // began silently keeps its beat when the sound arrives. Because of the skew a clock value is NOT a time for a
  // node: at(t) converts (deck.js schedules everything through it).
  let real = false, skew = 0, vBase = 0, vPerf = perfNow(), last = 0;
  const virtualAt = p => vBase + (p - vPerf) / 1000;
  function now() {
    let t;
    if (running()) {
      if (!real) { skew = Math.max(last, virtualAt(perfNow())) - ctx.currentTime; real = true; anchor = null; }
      t = ctx.currentTime + skew;
    } else {
      if (real) { vBase = last; vPerf = perfNow(); real = false; }
      t = virtualAt(perfNow());
    }
    if (t > last) last = t;
    return last;
  }
  // A clock value as a time for a node. While a context exists but does not run (just built, suspended,
  // interrupted) the skew is not its own yet: its time stands where it will go on from, so "now" is that time
  // (a fade planned on it starts when it runs again, not seconds into its future)
  const at = t => {
    const n = now();
    return ctx && !real ? ctx.currentTime + Math.max(0, t - n) : t - skew;
  };

  // Output latency: what the browser reports, else a platform default (Safari reports none: measured values for
  // the built-in speaker; Bluetooth is far more and is what the timing offset in the settings is for), plus the
  // graph's own delay (the limiter looks 6 ms ahead)
  const PLATFORM_LATENCY = IOS ? 0.035 : ANDROID ? 0.09 : 0.03;
  let forced = null;
  const reported = () => {
    const l = ctx ? (ctx.outputLatency || ctx.baseLatency || 0) : 0;
    return Number.isFinite(l) && l > 0 ? l : 0;
  };
  const latency = () => (forced != null ? forced : (reported() || PLATFORM_LATENCY) + (graph ? graph.delay : 0));

  // The context time at a performance time. getOutputTimestamp() pairs a context time with a performance time
  // without the steps of currentTime (which moves a whole callback buffer at once, 3 to 20 ms). Browsers give the
  // time of the sample LEAVING the device there, i.e. they have already taken off the output latency they know
  // (Chromium: exactly ctx.outputLatency), so that much is added back and the one `latency` above is used for
  // everybody. Without it (or when it returns nonsense): a smoothed offset between the two clocks.
  let anchor = null;     // smoothed (ctx.currentTime - performance seconds)
  function smoothed(p) {
    const off = ctx.currentTime - perfNow() / 1000;
    // (a jump of more than 50 ms is a glitch or a resumed context, not jitter: start again from it)
    if (anchor == null || Math.abs(off - anchor) > 0.05) anchor = off;
    else anchor += (off - anchor) * 0.05;
    return p / 1000 + anchor;
  }
  function contextAt(p) {
    const rough = ctx.currentTime + (p - perfNow()) / 1000;
    let c = smoothed(p);
    if (ctx.getOutputTimestamp) {
      try {
        const o = ctx.getOutputTimestamp();
        if (o && o.performanceTime > 0 && o.contextTime > 0) {
          const x = o.contextTime + (p - o.performanceTime) / 1000 + (ctx.outputLatency > 0 ? ctx.outputLatency : 0);
          if (Math.abs(x - rough) < 0.12) c = x;
        }
      } catch (e) {}
    }
    return c;
  }
  // The clock value the player HEARS at a performance time (default: now). Picture and judging use this one value
  function heard(perfTs) {
    const p = Number.isFinite(perfTs) ? perfTs : perfNow();
    now();
    return (real ? contextAt(p) + skew : virtualAt(p)) - latency();
  }

  // ---------- Context life cycle (the lessons of shared/cafe.js, written again for the arcade) ----------
  const listeners = [];
  let told = '';
  // Listeners hear a state once: a context created inside a gesture can be 'running' at once, and the browser's
  // own event then says 'running' a second time (the deck would schedule its first beat twice)
  function tell(rebuilt) {
    const s = !ctx ? 'none' : stalled ? 'stalled' : ctx.state;
    if (!rebuilt && s === told) return;
    told = s;
    for (const fn of listeners.slice()) { try { fn(s, !!rebuilt); } catch (e) { console.error(e); } }
  }
  // (a stall is found while the clock is being read, often in the middle of the scheduler: told afterwards)
  const later = () => setTimeout(() => tell(false), 0);
  const resume = () => { try { const p = ctx.resume(); if (p && p.catch) p.catch(() => {}); return p; } catch (e) { return null; } };
  // "Headphones" in the settings opens the low end; a phone speaker gets nothing under 110 Hz (bass it cannot
  // play makes its protection turn the whole output down)
  const phoneOn = () => coarse() && !(ARC.prefs && ARC.prefs.phones);
  function create() {
    if (ctx) return true;
    const C = AC();
    if (!C) return false;
    try {
      ctx = new C();
      // (no real-time room on touch devices: its cost on a phone's audio thread has not been measured)
      graph = wire(ctx, { phone: phoneOn(), lite: coarse() });
      ctx.onstatechange = () => {
        now();
        // Safari leaves a context "suspended" or "interrupted" (a call, Siri, another tab): ask for it back at
        // once, and again on the next tap (unlock)
        if (ctx && ctx.state !== 'running' && ctx.state !== 'closed' && !(doc && doc.hidden)) resume();
        tell(false);
      };
    } catch (e) { ctx = null; graph = null; return false; }
    setVolumes();
    tell(true);
    return true;
  }
  function discard() {
    try { ctx.onstatechange = null; const p = ctx.close(); if (p && p.catch) p.catch(() => {}); } catch (e) {}
    now();
    ctx = null; graph = null;
    seenCt = -1; stalled = false;
    now();
  }
  // iPhones mute Web Audio with the silent switch. Where Safari has audioSession, "playback" lifts that (touch
  // devices only: desktop Safari keeps its default); older iPhones need a silent looping media element instead
  let media = null, stuckSince = 0;
  function silentWav() {
    const n = 4000, b = new Uint8Array(44 + n), v = new DataView(b.buffer);
    const w = (o, str) => { for (let i = 0; i < str.length; i++) b[o + i] = str.charCodeAt(i); };
    w(0, 'RIFF'); v.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, 'data'); v.setUint32(40, n, true);
    b.fill(128, 44);
    return URL.createObjectURL(new Blob([b], { type: 'audio/wav' }));
  }
  function mediaOn() {
    if (!IOS || nav.audioSession || !doc) return;
    try {
      if (!media) { media = doc.createElement('audio'); media.src = silentWav(); media.loop = true; media.setAttribute('playsinline', ''); }
      if (media.paused) { const p = media.play(); if (p && p.catch) p.catch(() => {}); }
    } catch (e) {}
  }
  const mediaOff = () => { try { if (media && !media.paused) media.pause(); } catch (e) {} };
  // Runs at the END of every tap, click and key press: Safari starts audio only inside a finished gesture, not on
  // a finger going down. One tap fires several of these events, so this must cost nothing once audio runs
  function unlock() {
    if (running()) { stuckSince = 0; mediaOn(); return; }
    try { if (nav.audioSession && coarse()) nav.audioSession.type = 'playback'; } catch (e) {}
    mediaOn();
    // A context still not running a second after an earlier gesture is stuck for good (iOS after a call or the
    // lock screen): build a new one inside this gesture
    if (ctx && stuckSince && Date.now() - stuckSince > 1000) { discard(); stuckSince = 0; }
    if (!create()) return;
    if (running()) { stuckSince = 0; return; }
    if (!stuckSince) stuckSince = Date.now();
    // (a silent one-sample sound is the long-standing way to unlock older iPhones)
    try { const b = ctx.createBufferSource(); b.buffer = ctx.createBuffer(1, 1, 22050); b.connect(ctx.destination); b.start(0); } catch (e) {}
    const p = resume();
    if (p && p.then) p.then(() => { if (running()) { stuckSince = 0; now(); } }, () => {});
  }
  function init() {
    if (inited || !doc) return;
    inited = true;
    // (capture: a handler further down that stops the event must not keep the sound locked)
    for (const ev of ['touchend', 'pointerup', 'click', 'keydown']) doc.addEventListener(ev, unlock, { capture: true, passive: true });
    doc.addEventListener('visibilitychange', () => {
      if (doc.hidden) mediaOff();
      else if (ctx && ctx.state !== 'running' && ctx.state !== 'closed') resume();
    });
  }

  // ---------- The graph ----------
  // drums ─────────────┐
  // music ─► PUMP ─────┴─► DECK (low-pass, high-pass, gain) ─► music volume ─┐
  // player ─► GATE ─┬───────────────────────────────────────► sound volume ─┤
  // fx ─────────────┼─┬──────────────────────────────────────► sound volume ─┤
  // ui ─────────────│─│──────────────────────────────────────► sound volume ─┤
  //                 └─┴─► ECHO (3/16 note, feedback, low-pass in the loop) ─► sound volume
  //                   └─► ROOM (short impulse; not in lite mode) ──────────► sound volume
  // sum ─► 20 Hz high-pass ─► phone high-pass (110 Hz, touch devices) ─► limiter ─► trim ─► soft clip ─► out
  // The kick does not go through the pump (it is what the pump makes room for); nor do the other drums.
  let clipCurve = null;
  function softClip(X) {
    if (clipCurve) return clipCurve;
    // A net, not an effect: exactly straight up to the knee, then bending so that sums up to clipIn stay under 1
    const N = 4097, k = X.master.clipKnee, top = 0.98 - k;
    clipCurve = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      const x = (i / (N - 1) * 2 - 1) * X.master.clipIn, a = Math.abs(x);
      clipCurve[i] = Math.sign(x) * (a <= k ? a : k + top * Math.tanh((a - k) / top));
    }
    return clipCurve;
  }
  // A room made in code: decaying noise, the same on every device (seeded), no lows in it
  function impulse(c, seconds, channels, seed) {
    const n = Math.max(1, Math.round(seconds * c.sampleRate)), buf = c.createBuffer(channels, n, c.sampleRate);
    const pre = Math.round(0.008 * c.sampleRate);
    for (let ch = 0; ch < channels; ch++) {
      const d = buf.getChannelData(ch), rnd = ARC.rng((seed || 7) + ch * 101);
      let lp = 0;
      for (let i = pre; i < n; i++) {
        const t = (i - pre) / (n - pre), w = rnd() * 2 - 1;
        lp += (w - lp) * 0.25;                       // (white minus its low-passed self: a gentle high-pass)
        d[i] = (w - lp) * Math.pow(1 - t, 2) * Math.exp(-3.2 * t);
      }
    }
    return buf;
  }
  // A parameter that is only ever moved through here, so its value at any time is known and every new move can
  // start exactly from it, also in the middle of a ramp and also for a time still ahead (cancelScheduledValues
  // alone jumps back to a ramp's start; cancelAndHoldAtTime is not in every browser and tells no value).
  // The moves kept in `segs` mirror the browser's timeline: { t, kind: 'set' | 'lin' | 'exp' | 'target', ... }
  function track(p, v0) {
    let segs = [{ t: -1, kind: 'set', v: v0 }];
    const active = x => { let a = segs[0]; for (let i = 1; i < segs.length && segs[i].t <= x; i++) a = segs[i]; return a; };
    const valueAt = x => {
      const a = active(x);
      if (a.kind === 'set') return a.v;
      if (a.kind === 'target') return a.v + (a.v0 - a.v) * Math.exp(-(x - a.t) / a.tc);
      if (x >= a.t1) return a.v;
      const k = (x - a.t) / (a.t1 - a.t);
      return a.kind === 'exp' ? a.v0 * Math.pow(a.v / a.v0, k) : a.v0 + (a.v - a.v0) * k;
    };
    // Everything from time x on is taken back and the value pinned at x
    const anchor = x => {
      const a = active(x), v = valueAt(x);
      p.cancelScheduledValues(x);
      // (a ramp is one event at its END: cancelling took it away whole, so its first part is written again)
      if ((a.kind === 'exp' || a.kind === 'lin') && a.t < x && a.t1 >= x) { if (a.kind === 'exp') p.exponentialRampToValueAtTime(v, x); else p.linearRampToValueAtTime(v, x); } else p.setValueAtTime(v, x);
      segs = segs.filter(s => s.t < x);
      if (segs.length > 40) segs = segs.slice(-20);
      segs.push({ t: x, kind: 'set', v });
      return v;
    };
    return {
      valueAt,
      ramp(v, t, len, exp) {
        const v0 = anchor(t), t1 = t + Math.max(0.005, len);
        if (exp) p.exponentialRampToValueAtTime(v, t1); else p.linearRampToValueAtTime(v, t1);
        segs.push({ t: t + 1e-9, t1, kind: exp ? 'exp' : 'lin', v0, v });
      },
      target(v, t, tc) {
        const v0 = anchor(t);
        p.setTargetAtTime(v, t, tc);
        segs.push({ t: t + 1e-9, kind: 'target', v0, v, tc });
      }
    };
  }
  function wire(c, opts = {}) {
    const X = MIX(), D = X.deck;
    const g = v => { const n = c.createGain(); n.gain.value = v; return n; };
    const biq = (type, f, q) => { const n = c.createBiquadFilter(); n.type = type; n.frequency.value = f; n.Q.value = q; return n; };
    // Master
    const sum = g(1), floor = biq('highpass', X.master.floorHz, 0.707);
    const phoneHp = X.master.phoneQ.map(q => biq('highpass', opts.phone ? X.master.phoneHz : 10, q));
    sum.connect(floor);
    let tail = floor;
    for (const f of phoneHp) { tail.connect(f); tail = f; }
    let delay = 0;
    if (opts.raw) tail.connect(c.destination);       // (tests: the mix as it reaches the limiter)
    else {
      const L = X.master.limiter, lim = c.createDynamicsCompressor();
      lim.threshold.value = L.threshold; lim.knee.value = L.knee; lim.ratio.value = L.ratio; lim.attack.value = L.attack; lim.release.value = L.release;
      const shaper = c.createWaveShaper();
      shaper.curve = softClip(X);
      tail.connect(lim).connect(g(X.master.trim)).connect(g(1 / X.master.clipIn)).connect(shaper).connect(c.destination);
      // (the compressor of every browser engine delays its signal by a fixed 6 ms look-ahead)
      delay = Math.floor(0.006 * c.sampleRate) / c.sampleRate;
    }
    // Music
    const drums = g(1), music = g(1), pumpG = g(1);
    const lp = biq('lowpass', D.openHz, 0.7), hp = biq('highpass', D.floorHz, 0.7), deckG = g(1), musicVol = g(1);
    music.connect(pumpG).connect(lp); drums.connect(lp);
    lp.connect(hp).connect(deckG).connect(musicVol).connect(sum);
    // Player, effects, UI
    const player = g(1), gateG = g(1), fx = g(1), ui = g(1), soundVol = g(1);
    player.connect(gateG).connect(soundVol); fx.connect(soundVol); ui.connect(soundVol);
    soundVol.connect(sum);
    // Echo: one real delay line. Its time is set once per round and never moved (a moving delay glides the pitch
    // of what is in it)
    const echoIn = g(1), echo = c.createDelay(1), echoLp = biq('lowpass', X.echo.lpHz, 0.5), fb = g(X.echo.feedback), echoOut = g(X.echo.wet);
    echo.delayTime.value = 0.5 * X.echo.beats;
    echoIn.connect(echo); echo.connect(echoLp).connect(fb).connect(echo); echo.connect(echoOut).connect(soundVol);
    const leadSend = g(X.send.lead), throwSend = g(0);
    gateG.connect(leadSend).connect(echoIn); fx.connect(throwSend).connect(echoIn);
    // Room
    if (!opts.lite && c.createConvolver) {
      const conv = c.createConvolver(), roomIn = g(1);
      conv.buffer = impulse(c, X.room.len, 2, 11);
      roomIn.connect(conv).connect(g(X.room.wet)).connect(soundVol);
      gateG.connect(g(X.room.player)).connect(roomIn); fx.connect(g(X.room.fx)).connect(roomIn);
    }
    const L = track(lp.frequency, D.openHz), H = track(hp.frequency, D.floorHz), G = track(deckG.gain, 1);
    // Cuts of the filter armed for a time still ahead (an answer chosen early): a move that comes before them
    // (a missed note's dip) takes the filter's timeline back from its own time on, so they are written again
    let plans = [];
    const cutAt = (time, len, hz) => {
      L.target(hz || D.brakeHz, time, 0.004);
      L.ramp(D.openHz, time + 0.02, Math.max(0.03, len - 0.02), true);
    };
    const replan = time => {
      plans = plans.filter(p => p.time > c.currentTime).sort((a, b) => a.time - b.time);
      for (const p of plans) if (p.time > time) p.apply();
    };
    const api = {
      ctx: c, bus: { drums, music, player, fx, ui }, delay, t0: 0, phone: !!opts.phone, lite: !!opts.lite, spb: 0.5,
      nodes: { sum, lp, hp, deckG, pumpG, gateG, musicVol, soundVol, echo, throwSend, leadSend },
      // The side-chain: everything but the drums dips on each kick and swells back
      pump(time, depth) {
        const p = pumpG.gain;
        p.setTargetAtTime(depth, Math.max(0, time - 0.006), 0.002);
        p.setTargetAtTime(1, time + 0.012, api.spb * X.pump.back / 3);
      },
      setTempo(spb) {
        api.spb = spb;
        echo.delayTime.setValueAtTime(ARC.clamp(spb * X.echo.beats, 0.03, 0.98), c.currentTime);
      },
      // The player's bus: open while the player is in flow, closed by a miss (the lead goes thin)
      gate(open, time) { gateG.gain.setTargetAtTime(open ? 1 : X.gate.floor, time, open ? X.gate.openTc : X.gate.closeTc); },
      // Takes back a gate() armed for a time still ahead
      ungate(time) { gateG.gain.cancelScheduledValues(Math.max(0, time - 0.002)); },
      // A sound "thrown into the echo": the effects' send opens for some beats
      throwEcho(time, beats) {
        throwSend.gain.setTargetAtTime(X.send.throw, Math.max(0, time - 0.005), 0.003);
        throwSend.gain.setTargetAtTime(0, time + beats * api.spb, 0.02);
      },
      leadEcho(k) { leadSend.gain.setTargetAtTime(X.send.lead * k, c.currentTime, 0.02); },
      // Takes back a throwEcho() armed for a time still ahead
      unthrow(time) { throwSend.gain.cancelScheduledValues(Math.max(0, time - 0.006)); },
      deck: {
        // The brake and the fader cut: the low-pass closes at once and opens again over len seconds
        cut(time, len, hz) {
          cutAt(time, len, hz);
          replan(time);
          plans.push({ time, apply: () => cutAt(time, len, hz) });
        },
        // Takes back a cut() armed for a time still ahead
        uncut(time) {
          plans = plans.filter(p => p.time !== time);
          L.target(D.openHz, Math.max(0, time - 0.002), 0.03);
          replan(time);
        },
        open(time, len) {
          const l = Math.max(0.02, len || 0);
          L.ramp(D.openHz, time, l, true); H.ramp(D.floorHz, time, l, true); G.ramp(1, time, l, false);
          replan(time);
        },
        // The lobby: the club heard from the street
        door(time, len) { api.deck.set(D.doorHz, D.doorGain, time, len); },
        // The result: the track's afterglow
        glow(time, len) { api.deck.set(D.glowHz, D.glowGain, time, len); },
        // A pause: the music closes through the filter and is gone
        close(time, len) { api.deck.set(D.pauseHz, 0, time, len); },
        set(hz, gain, time, len) {
          const l = Math.max(0.02, len || 0);
          plans = [];
          L.ramp(hz, time, l, true); G.ramp(gain, time, l, false);
        },
        // A build: the lows drain away under the snare roll and come back with the drop
        rise(time, len) { H.ramp(D.buildHz, time, len, true); H.target(D.floorHz, time + len, 0.004); },
        // (tests) the filter's cutoff and the deck's gain as planned for a time
        at: time => ({ lp: L.valueAt(time), hp: H.valueAt(time), gain: G.valueAt(time) })
      },
      volumes(music, sound) {
        musicVol.gain.setTargetAtTime(music, c.currentTime, 0.015);
        soundVol.gain.setTargetAtTime(sound, c.currentTime, 0.015);
      },
      setPhone(on) {
        api.phone = !!on;
        for (const f of phoneHp) f.frequency.setTargetAtTime(on ? X.master.phoneHz : 10, c.currentTime, 0.02);
      },
      // Pump, gate and echo send back to rest (a round or a preview starts from a known state)
      rest(time) {
        // (these three are moved with setTargetAtTime only: a new target takes over from wherever the value is)
        for (const [p, v, tc] of [[pumpG.gain, 1, 0.01], [gateG.gain, 1, 0.005], [throwSend.gain, 0, 0.01]]) { p.cancelScheduledValues(time); p.setTargetAtTime(v, time, tc); }
      }
    };
    return api;
  }

  // Music and play-sound volumes: a switch each (prefs.music, prefs.sound) and three steps each (volM, volS).
  // The context keeps running with the gains at zero when both are off, so the clock is always the same one
  function setVolumes() {
    if (!graph) return;
    const P = ARC.prefs || {}, X = MIX();
    const step = v => X.vol[Number.isFinite(v) ? ARC.clamp(Math.round(v), 0, 2) : 1];
    graph.volumes(P.music === false ? 0 : step(P.volM), P.sound === false ? 0 : step(P.volS));
    graph.setPhone(phoneOn());
  }

  // ---------- UI sounds ----------
  // Pure tones only (the owner's ear, seven sign sounds long): no clicks, no buzz, no crackle, no loud start,
  // nothing low; a sine with a faint overtone that fades on its own. All in the key of the cued track.
  const PENTA = [0, 3, 5, 7, 10];    // minor pentatonic
  const semi = n => Math.pow(2, n / 12);
  // The tonic near A4 (311 to 587 Hz) of the key given (a MIDI root) or of the cued track
  function tonic(key) {
    let root = 45;
    try {
      const q = Number.isFinite(key) ? null : ARC.deck && ARC.deck.cued && ARC.deck.cued();
      if (Number.isFinite(key)) root = key; else if (q && q.song && q.song.key) root = q.song.key.root;
    } catch (e) {}
    const pc = (((root - 69) % 12) + 12) % 12;
    return 440 * semi(pc > 5 ? pc - 12 : pc);
  }
  // The demo's voice, kept: 5 ms in, then an exponential fade over the whole note
  function tone(c, dest, f, t, dur, vol, glideTo) {
    const o = c.createOscillator(), e = c.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(f, t);
    if (glideTo) o.frequency.exponentialRampToValueAtTime(glideTo, t + dur * 0.7);
    e.gain.setValueAtTime(0.0001, t);
    e.gain.exponentialRampToValueAtTime(vol, t + 0.005);
    e.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(e).connect(dest); o.start(t); o.stop(t + dur + 0.02);
  }
  const uiOk = () => running() && !!graph && !(ARC.prefs && ARC.prefs.sound === false);
  // notes: [[semitones above the tonic, seconds after now, length, level, glide to (semitones)]]
  function uiPlay(notes) {
    if (!uiOk()) return;
    const U = MIX().ui, t = ctx.currentTime + 0.01, base = tonic();
    for (const [n, d, len, vol, to] of notes) {
      const f = base * semi(n);
      tone(ctx, graph.bus.ui, f, t + d, len, vol * U.gain, to == null ? 0 : base * semi(to));
      tone(ctx, graph.bus.ui, f * 2.76, t + d, len * 0.45, vol * U.air * U.gain);
    }
  }
  const ui = {
    // A step in a list (a stage, a pack, a setting): one glass note, its pitch from the row
    step(i) {
      const n = (((Math.round(i) || 0) % 10) + 10) % 10;
      uiPlay([[PENTA[n % 5] + 12 * Math.floor(n / 5), 0, 0.16, MIX().ui.step]]);
    },
    on() { const v = MIX().ui.toggle; uiPlay([[0, 0, 0.14, v], [7, 0.07, 0.2, v]]); },
    off() { uiPlay([[7, 0, 0.2, MIX().ui.toggle, 0]]); },
    // PLAY: the open fifth that closes a sign
    go() { const v = MIX().ui.go; uiPlay([[12, 0, 0.5, v], [19, 0, 0.5, v * 0.56]]); },
    // (down a third onto the tonic: never lower than the tonic, nothing in these sounds is low)
    back() { uiPlay([[3, 0, 0.18, MIX().ui.step, 0]]); },
    ok() { const v = MIX().ui.toggle; uiPlay([[7, 0, 0.12, v], [12, 0.06, 0.22, v]]); },
    // The result (extras): the rank lands on a chord of pure tones, brighter for a better rank, with no thump;
    // the "+" is one glass note above it
    rank(letter) {
      const v = MIX().ui.rank;
      const chord = { S: [0, 7, 12, 15, 19], A: [0, 7, 12, 15], B: [0, 7, 10], C: [0, 5, 7], D: [0, 3], F: [0] }[letter] || [0, 7];
      uiPlay(chord.map((n, i) => [n, i * 0.03, 0.9, v / Math.sqrt(chord.length)]));
    },
    plus() { uiPlay([[24, 0, 0.5, MIX().ui.toggle], [31, 0.09, 0.6, MIX().ui.toggle * 0.7]]); }
  };
  // A course sign written in light (the owner's choice after seven versions; ported from the demo note for note):
  // one soft glass note per stroke as the light starts down it, 45 ms apart, climbing the minor pentatonic in the
  // key; then, as the whole sign swells, an open fifth an octave up that rings out. Calm mode: only the closing
  // fifth, softer. opts: { key (MIDI root; default: the cued track's), calm }
  const SIGN_STEP = 0.045, SIGN_PENTA = [0, 3, 5, 7, 10, 12, 15, 17];
  function neon(strokes, opts = {}) {
    if (!uiOk()) return;
    const calm = opts.calm != null ? !!opts.calm : !!(ARC.prefs && ARC.prefs.calm);
    const U = MIX().ui, t = ctx.currentTime + 0.01, k = calm ? 0.6 : 1, base = tonic(opts.key);
    const n = calm ? 0 : Math.min(strokes || 0, SIGN_PENTA.length), dest = graph.bus.ui;
    for (let i = 0; i < n; i++) {
      const f = base * semi(SIGN_PENTA[i]), when = t + i * SIGN_STEP;
      tone(ctx, dest, f, when, 0.2, 0.1 * U.neon);
      tone(ctx, dest, f * 2.76, when, 0.09, 0.012 * U.neon);
    }
    const end = t + n * SIGN_STEP + 0.14;
    tone(ctx, dest, base * 2, end, 0.7, 0.08 * k * U.neon);
    tone(ctx, dest, base * 3, end, 0.7, 0.045 * k * U.neon);
  }

  // ---------- Offline renders ----------
  // startRendering() as a promise in every engine (old WebKit only has the event)
  const render = c => new Promise((res, rej) => {
    let done = false;
    const ok = b => { if (!done) { done = true; res(b); } };
    c.oncomplete = e => ok(e.renderedBuffer);
    try { const p = c.startRendering(); if (p && p.then) p.then(ok, rej); } catch (e) { rej(e); }
  });
  // An offline context computes every node that exists for every block, also the ones whose sound is far ahead,
  // so a long render with everything scheduled up front takes time that grows with the square of its length.
  // Where the context can be suspended, `step(horizon)` is called every quarter second of the render to schedule
  // what begins before `horizon` (context seconds): the render then works like the live scheduler does
  const STEP = 0.25;
  function renderSteps(c, step) {
    if (typeof step !== 'function') return render(c);
    if (typeof c.suspend !== 'function') { step(Infinity); return render(c); }
    const total = c.length / c.sampleRate;
    step(2 * STEP);
    for (let k = 1; k * STEP < total; k++) {
      c.suspend(k * STEP).then(() => { try { step((k + 2) * STEP); } catch (e) { console.error(e); } c.resume(); }, () => {});
    }
    return render(c);
  }
  // The limiter starts closed and needs a moment to open: renders get this much silence in front, cut off again
  // together with the limiter's own delay, so second 0 of the result is second graph.t0 of the context.
  // build(ctx, graph) schedules; it may return a step(horizon) function (see renderSteps)
  const PRE = 0.5;
  function offline(seconds, build, opts = {}) {
    const C = OAC();
    if (!C) return Promise.reject(new Error('no offline audio'));
    let c, g;
    const sr = opts.sampleRate || 44100, n = Math.ceil(seconds * sr);
    try {
      c = new C(2, n + Math.ceil((PRE + 0.05) * sr), sr);
      g = wire(c, opts);
      g.t0 = PRE;
    } catch (e) { return Promise.reject(e); }
    return Promise.resolve().then(() => build(c, g)).then(step => renderSteps(c, step)).then(buf => {
      const skip = Math.round((PRE + g.delay) * sr), out = c.createBuffer(2, n, sr);
      for (let ch = 0; ch < 2; ch++) out.getChannelData(ch).set(buf.getChannelData(ch).subarray(skip, skip + n));
      return out;
    });
  }
  // 16-bit PCM WAV (RIFF, little-endian), channels interleaved
  function wav(buffer) {
    const ch = buffer.numberOfChannels, n = buffer.length, sr = buffer.sampleRate;
    const b = new ArrayBuffer(44 + n * ch * 2), v = new DataView(b);
    const w = (o, str) => { for (let i = 0; i < str.length; i++) v.setUint8(o + i, str.charCodeAt(i)); };
    w(0, 'RIFF'); v.setUint32(4, 36 + n * ch * 2, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, ch, true);
    v.setUint32(24, sr, true); v.setUint32(28, sr * ch * 2, true); v.setUint16(32, ch * 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, n * ch * 2, true);
    const data = [];
    for (let c = 0; c < ch; c++) data.push(buffer.getChannelData(c));
    let o = 44;
    for (let i = 0; i < n; i++) {
      for (let c = 0; c < ch; c++) { const x = Math.max(-1, Math.min(1, data[c][i])); v.setInt16(o, Math.round(x * 32767), true); o += 2; }
    }
    return new Blob([b], { type: 'audio/wav' });
  }

  ARC.audio = {
    init,
    get ctx() { return ctx; },
    // Whether this browser has Web Audio at all (without it everything here is silent and nothing waits for it)
    get supported() { return !!AC(); },
    ready: running,
    onstate(fn) { if (typeof fn === 'function' && !listeners.includes(fn)) listeners.push(fn); },
    now, at, heard,
    get latency() { return latency(); },
    wire,
    get graph() { return graph; },
    get bus() { return graph ? graph.bus : null; },
    get phone() { return graph ? graph.phone : phoneOn(); },
    setVolumes, ui, neon, offline, wav,
    // For synth.js and tests
    render, renderSteps, impulse, PRE,
    _latency(x) { forced = Number.isFinite(x) ? x : null; },
    _unlock: unlock
  };
})();
