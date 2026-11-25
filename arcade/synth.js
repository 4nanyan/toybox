// The arcade's sound, part 2 of 3: the one kit. Every voice is a function of (context, time, destination, params),
// so the live context and offline renders share the code; a "bank" pre-renders the one-shots a song needs into
// buffers, so a note in play is one buffer source and one gain instead of a dozen oscillators (the demo built
// about 135 nodes a second in a chorus; phones crackled). MIX is the one table of every level, send and filter
// setting of the whole arcade (audio.js and deck.js read it too): the owner's listening becomes edits here.
// Nobody could listen while this was built: the numbers come from offline renders and are marked as such.
(() => {
  'use strict';
  const ARC = window.ARC;

  // ---------- The one table ----------
  // "measured" = from offline renders in Chromium (the test scripts of the rebuild); "by rule" = set from a rule
  // of the owner or of the spec; "no ears" = a choice nobody has heard yet.
  const MIX = {
    master: {
      floorHz: 20,                 // by rule: nothing lower is music; also keeps any DC out (measured: 28 Hz bent the kick's wave and raised its peak)
      phoneHz: 110, phoneQ: [0.541, 1.307],   // by rule: touch devices without "Headphones" get nothing under 110 Hz (4th-order Butterworth)
      limiter: { threshold: -10, knee: 6, ratio: 4, attack: 0.005, release: 0.12 },   // by rule (spec); knee: no ears
      trim: 0.68,                  // measured: the limiter's built-in make-up gain is 1.4708 with these settings; this undoes it
      clipKnee: 0.85, clipIn: 1.5  // the soft clip is straight up to 0.85 and holds sums up to 1.5 under 0.98; measured: never reached
    },
    vol: [0.5, 1, 1.41],           // settings steps low / mid / high for music and for play sounds (-6, 0, +3 dB): no ears
    // Peak of one sound at its bus at velocity 1 (bank buffers are normalised to peak 1 and scaled by this).
    // Balanced so that a DROP at zone 3 measures about -18 dBFS RMS with peaks under -3 dBFS before the limiter.
    level: {
      kick: 0.48,                  // the loudest thing in the track; measured: with the bass under it the mix peaks at about 0.65 before the limiter
      clap: 0.2, snare: 0.15, hat: 0.055, ohat: 0.06, ride: 0.05,   // no ears
      rimshot: 0.085, shaker: 0.04, conga: 0.1, cow: 0.05,          // no ears: percussion of some grooves, each under the clap
      crash: 0.13, impact: 0.2,    // no ears; the impact is felt on headphones only (its knock stays on phones).
                                   // measured: at 0.3 the drop's first beat peaked at 0.89 before the limiter
      bass: 0.23,                  // no ears; pumped, so it never meets the kick's peak (measured: the standing high-passes raise its peak to about 0.35)
      stab: 0.17, end: 0.26, pad: 0.07, arp: 0.055,   // no ears
      hook: 0.042,                 // by rule: the tape layer, about 10 dB under the live note (measured: 13 dB under by
                                   // peak, 7 dB by RMS; it is the whole tune wherever the chart has no note: no ears)
      lead: 0.185, leadL: 0.15,    // measured: one live note alone, with its touch, is RMS 0.035 at the master over its first
                                   // 250 ms (the window in which the demo's tap measured 0.034), peak about 0.2
      riser: 0.09, sweep: 0.035, fall: 0.06,   // no ears; the sweep comes before every word, so it is the quietest thing
      brake: 0.12,                 // no ears: a wrong word must be heard without being harsh
      tick: 0.05,                  // by rule: the touch, 26 dB under full scale
      rim: 0.04, scratch: 0.03, glass: 0.07,   // no ears
      count: 0.3                   // the four kick ticks of a resume, and the plain beat with the music off
    },
    // The pitched parts of the track by section (drums keep their own velocities from the song): the drop must be
    // the loudest stretch. measured: with these a verse sits about 2 dB and a build 3 dB or more under the drop
    section: { intro: 0.8, verse: 0.55, build: 0.6, break: 0.7, drop: 1 },
    sectionDrums: { intro: 1, verse: 0.9, build: 0.9, break: 1, drop: 1 },
    phone: { bakeHz: 150, bakeQ: [0.5098, 0.6013, 0.9, 2.5629], lift: 1.6 },   // kick, bass and impact are also kept in a
                                   // version with nothing under 150 Hz (8th-order), up to 4 dB louder: what a phone can play.
                                   // measured: with 125 Hz the band under 100 Hz was only 24 dB under 100-1000 Hz
    pump: { verse: 0.5, drop: 0.3, back: 0.75 },   // the dip per kick, and the beats it takes to swell back: no ears (the demo: 0.45 / 0.22)
    deck: {
      openHz: 20000, floorHz: 10,
      doorHz: 1400, doorGain: 0.4,     // by rule: the lobby hears the club from the street (1.4 kHz, -8 dB)
      doorBars: 1,                     // by rule: PLAY opens the door over one bar
      glowHz: 3000, glowGain: 0.28,    // by rule 3 kHz; the level (-11 dB): no ears
      brakeHz: 420, brakeLen: 0.35,    // by rule (the demo's cut, kept)
      dipHz: 1500, dipLen: 0.15,       // a missed note: lighter. 1.5 kHz: no ears
      dullBars: 2,                     // by rule: a wrong DROP word, the drop opens over two bars
      pauseHz: 250, pauseLen: 0.15,    // by rule: a pause closes the music in 150 ms
      buildHz: 260,                    // the lows drain away through a build: no ears
      coldBassHz: 420                  // zone 0: the bass is filtered. no ears
    },
    echo: { beats: 0.75, feedback: 0.35, lpHz: 3000, wet: 0.7 },   // by rule: 3/16 note, 0.35, 3 kHz; wet: no ears
    send: { lead: 0.22, throw: 0.6 },  // how much of the player's lead and of a word's stab and clap goes into the echo: no ears
    room: {
      len: 0.4, wet: 0.5, player: 0.12, fx: 0.15,   // the live room (not on touch devices): no ears
      bakeLen: 1.3,                                 // the room baked into the bank's buffers
      bake: { clap: 0.16, snare: 0.08, crash: 0.3, stab: 0.24, end: 0.4, lead: 0.2, leadL: 0.2 }   // no ears
    },
    gate: { floor: 0, openTc: 0.003, closeTc: 0.008 },   // by rule: open within 10 ms of a hit, closed within 30 ms of a miss
    touch: { maxLatency: 0.06 },       // by rule: no tap-time sound when it would come late
    word: { stab: 1.15, clap: 0.6, attack: 0.015, throwBeats: 1.5, crash: 1, impact: 1 },   // a right word, relative to `level`
    end: { top: 0.6 },                 // the player's last tap on the END chord: glass tones over it
    pan: [-0.5, -0.17, 0.17, 0.5],     // the lead by lane, left to right
    // The lobby and the result play a loop of the track through the DECK filter. A phone speaker plays little of
    // the kick and bass that pass a 1.4 kHz low-pass, so the tune and the chords are lifted there (measured: with
    // the round's own balance only 9 % of the preview's energy was between 300 and 1500 Hz). Levels: no ears
    preview: { zone: 2, hook: 3, chords: 2, fade: 0.2 },     // by rule: 200 ms crossfade
    afterglow: { zone: 2, hook: 3, chords: 3, fade: 0.4 },
    fail: { fall: 0.8, thin: 0.7 },    // by rule: every voice falls an octave in 0.8 s; then the music 3 dB down
    ui: { gain: 1, air: 0.12, step: 0.07, toggle: 0.07, go: 0.08, rank: 0.12, neon: 1.36 }
    // ui.neon: measured, the sign's notes come out of this graph at the level the demo's chain gave them
  };

  // The player's live layer by theme: wave, filter and envelope of the lead, and how much of it goes into the
  // echo. Drums, bass and stabs are the one kit in every theme (a theme never changes a chart or a record)
  const TIMBRES = {
    neon:   { wave: 'sawtooth', cut: 4200, q: 2,   decay: 0.2,  sus: 0.3,  echo: 1,    gain: 1.03 },
    sunset: { wave: 'triangle', cut: 6000, q: 1,   decay: 0.26, sus: 0.36, echo: 0.9,  gain: 0.65 },
    aurora: { wave: 'triangle', cut: 3000, q: 1,   decay: 0.34, sus: 0.42, echo: 1.25, gain: 0.58 },
    gold:   { wave: 'sawtooth', cut: 2800, q: 3,   decay: 0.18, sus: 0.28, echo: 0.8,  gain: 1.08 },
    ocean:  { wave: 'triangle', cut: 2400, q: 1,   decay: 0.3,  sus: 0.4,  echo: 1.15, gain: 0.59 },
    volt:   { wave: 'square',   cut: 3600, q: 2,   decay: 0.15, sus: 0.24, echo: 0.75, gain: 0.72 }
  };
  // The voice of the lead, a stage's own (song.js: kit.lead), laid over the theme's colour: the theme keeps its wave,
  // the stage changes how the note is cut, how it dies and what it is made of. Until 2026-11-25 the player's notes
  // were the same instrument in every track.
  //   cut, decay, sus: times the theme's; q: added to it; att: the attack in seconds
  //   oscs: [frequency as a multiple of the note's, detune in cents, level] (plain: the note and a copy 9 cents up)
  const LEADS = {
    plain:  { cut: 1,    q: 0,   att: 0.004, decay: 1,    sus: 1,    oscs: [[1, 0, 0.6], [1, 9, 0.3]] },
    pluck:  { cut: 1.25, q: 0.5, att: 0.003, decay: 0.5,  sus: 0.3,  oscs: [[1, 0, 0.6], [1, 9, 0.3]] },             // struck, soon gone
    soft:   { cut: 0.55, q: 0,   att: 0.014, decay: 1.3,  sus: 1.25, oscs: [[1, 0, 0.6], [1, 7, 0.3]] },             // dark, a slower start
    bright: { cut: 1.7,  q: 1,   att: 0.004, decay: 0.9,  sus: 1,    oscs: [[1, 0, 0.55], [1, 9, 0.25], [2, 0, 0.16]] },    // open, with its octave above
    wide:   { cut: 1.1,  q: 0,   att: 0.005, decay: 1,    sus: 1,    oscs: [[1, -14, 0.34], [1, 0, 0.34], [1, 14, 0.34]] }, // three of it, spread
    sub:    { cut: 0.9,  q: 0,   att: 0.004, decay: 1,    sus: 1,    oscs: [[1, 0, 0.55], [1, 9, 0.2], [0.5, 0, 0.3]] }     // with its octave below
  };
  // (gain: measured, so that one live note is RMS 0.035 over its first 250 ms in every theme; a rounder wave
  // carries more energy under the same peak)

  // ---------- Building blocks ----------
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  const vel = p => (p && p.vel != null ? p.vel : 1);
  // Two seconds of noise per context, the same numbers everywhere (seeded), read from a different place by each
  // sound: no two hats are the same grain (the demo read one half second from its start every time)
  const NOISE = new WeakMap();
  function noiseOf(c) {
    let n = NOISE.get(c);
    if (!n) {
      const len = Math.round(c.sampleRate * 2), buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0), rnd = ARC.rng(20261116);
      for (let i = 0; i < len; i++) d[i] = rnd() * 2 - 1;
      n = { buf, k: 0 };
      NOISE.set(c, n);
    }
    return n;
  }
  function noise(c, t, dur) {
    const n = noiseOf(c), s = c.createBufferSource();
    s.buffer = n.buf; s.loop = true;
    s.start(t, (n.k++ * 0.137) % 1.9); s.stop(t + dur);
    return s;
  }
  function osc(c, type, f, t, end, cents) {
    const o = c.createOscillator();
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (cents) o.detune.setValueAtTime(cents, t);
    o.start(t); o.stop(end);
    return o;
  }
  const biq = (c, type, f, q) => { const n = c.createBiquadFilter(); n.type = type; n.frequency.value = f; n.Q.value = q == null ? 0.707 : q; return n; };
  const gain = (c, v) => { const n = c.createGain(); n.gain.value = v; return n; };
  // An envelope: straight in over `a`, held for `h`, then falling toward `s` with time constant `d` (0: stays).
  // Every sound starts from silence and ends by fading: nothing clicks
  function env(c, dest, t, a, peak, d, s, h) {
    const g = c.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(peak, t + a);
    if (d) g.gain.setTargetAtTime(s || 0, t + a + (h || 0), d);
    g.connect(dest);
    return g;
  }
  // (a later event takes over from wherever the envelope is)
  const off = (g, t, r) => g.gain.setTargetAtTime(0, t, r);
  const pan = (c, v, dest) => {
    if (!c.createStereoPanner) return dest;
    const n = c.createStereoPanner();
    n.pan.value = v; n.connect(dest);
    return n;
  };

  // The kicks by kit: [body from Hz, to Hz, sweep s, decay, hold, rings s, knock, tick]
  const KICKS = { club: [165, 52, 0.085, 0.07, 0.03, 0.45, 0.5, 0.1], punch: [205, 58, 0.05, 0.045, 0.02, 0.3, 0.7, 0.16], deep: [132, 45, 0.12, 0.15, 0.05, 0.75, 0.5, 0.06] };

  // ---------- The voices ----------
  // Each schedules nodes that stop by themselves. p = { midi, len (seconds), vel, timbre, tones }.
  // LEN: how long each rings (seconds; a function of p where the note's length sets it): the bank cuts there.
  const voices = {
    // Body: a sine falling fast to 52 Hz (headphones, a club system). Knock: a triangle that stays above 150 Hz,
    // what a phone speaker can play of a kick. Tick: a few ms of soft high noise, so the beat reads on any speaker
    kick(c, t, dest, p) {
      // By kit: [body from Hz, to Hz, sweep s, decay, hold, rings s, knock, tick]. club: the first kick; punch:
      // shorter and brighter (breaks, funk, garage); deep: lower and longer, its knock kept for phone speakers
      const K = KICKS[p.kit] || KICKS.club, v = vel(p);
      const b = osc(c, 'sine', K[0], t, t + K[5]);
      b.frequency.exponentialRampToValueAtTime(K[1], t + K[2]);
      b.connect(env(c, dest, t, 0.0015, v, K[3], 0, K[4]));
      const k = osc(c, 'triangle', 300, t, t + 0.14);
      k.frequency.exponentialRampToValueAtTime(150, t + 0.045);
      k.connect(env(c, dest, t, 0.001, v * K[6], 0.022, 0));
      const hp = biq(c, 'highpass', 3500, 0.7);
      noise(c, t, 0.03).connect(hp).connect(env(c, dest, t, 0.0005, v * K[7], 0.003, 0));
    },
    // Three quick bursts and a tail
    clap(c, t, dest, p) {
      // By kit. clap: three bursts and a tail; snap: tighter and higher (two bursts, a short tail); big: wider and
      // longer, with a body under it (the gated snare of the eighties)
      const kit = p.kit || 'clap', v = vel(p), snap = kit === 'snap', big = kit === 'big';
      const bp = biq(c, 'bandpass', snap ? 2100 : big ? 1050 : 1350, big ? 0.8 : 1.1), hp = biq(c, 'highpass', snap ? 800 : 500, 0.7);
      bp.connect(hp).connect(dest);
      (snap ? [0, 0.012] : [0, 0.01, 0.021]).forEach(d => noise(c, t + d, 0.03).connect(env(c, bp, t + d, 0.001, v * 0.75, 0.004, 0)));
      const at = snap ? 0.016 : 0.028;
      noise(c, t + at, big ? 0.55 : 0.35).connect(env(c, bp, t + at, 0.002, v, snap ? 0.022 : big ? 0.085 : 0.045, 0));
      if (big) {
        const o = osc(c, 'triangle', 210, t, t + 0.2);
        o.frequency.exponentialRampToValueAtTime(160, t + 0.06);
        o.connect(env(c, dest, t, 0.001, v * 0.4, 0.035, 0));
      }
    },
    snare(c, t, dest, p) {
      const v = vel(p), bp = biq(c, 'bandpass', 2100, 0.7);
      bp.connect(dest);
      noise(c, t, 0.25).connect(env(c, bp, t, 0.001, v, 0.035, 0));
      const o = osc(c, 'triangle', 230, t, t + 0.15);
      o.frequency.exponentialRampToValueAtTime(185, t + 0.05);
      o.connect(env(c, dest, t, 0.001, v * 0.35, 0.025, 0));
    },
    hat(c, t, dest, p) {
      // (kit 'shaker': softer at its start and a little lower, a shaken hat rather than a struck one)
      if (p.kit === 'shaker') {
        const bp = biq(c, 'bandpass', 6800, 1.4), hp = biq(c, 'highpass', 4500, 0.7);
        bp.connect(hp).connect(dest);
        noise(c, t, 0.09).connect(env(c, bp, t, 0.007, vel(p), 0.018, 0));
        return;
      }
      const a = biq(c, 'highpass', 7500, 0.9), b = biq(c, 'highpass', 6000, 0.7);
      a.connect(b).connect(dest);
      noise(c, t, 0.09).connect(env(c, a, t, 0.0005, vel(p), 0.011, 0));
    },
    ohat(c, t, dest, p) {
      const a = biq(c, 'highpass', 7000, 0.9), b = biq(c, 'highpass', 5500, 0.7);
      a.connect(b).connect(dest);
      noise(c, t, 0.4).connect(env(c, a, t, 0.001, vel(p), 0.06, 0));
    },
    ride(c, t, dest, p) {
      const v = vel(p), bp = biq(c, 'bandpass', 9000, 2.5), hp = biq(c, 'highpass', 6000, 0.7);
      bp.connect(hp).connect(dest);
      noise(c, t, 0.7).connect(env(c, bp, t, 0.001, v, 0.11, 0));
      osc(c, 'sine', 5400, t, t + 0.7).connect(env(c, dest, t, 0.002, v * 0.06, 0.14, 0));
    },
    crash(c, t, dest, p) {
      const v = vel(p), hp = biq(c, 'highpass', 3800, 0.7), lp = biq(c, 'lowpass', 11000, 0.5);
      hp.connect(lp).connect(dest);
      noise(c, t, 2.4).connect(env(c, hp, t, 0.002, v, 0.4, 0));
      const body = biq(c, 'bandpass', 1900, 0.6);
      body.connect(dest);
      noise(c, t, 0.8).connect(env(c, body, t, 0.002, v * 0.3, 0.12, 0));
    },
    // The weight sits in the second and third harmonic (a saw through a low filter, a sine an octave up), so a
    // phone speaker plays the note; the sine at the root is for everything bigger. By kit:
    //   saw     the first bass                       sub     round: a triangle and its octave, a touch of saw
    //   square  hollow (a square through a low filter)   acid    a saw through a filter that rings and closes
    //   reese   two saws a little apart, slow beating     pick    plucked: bright at the start, gone quickly
    // Every one keeps energy at twice and three times the root, for phones
    bass(c, t, dest, p) {
      const f = hz(p.midi || 36), len = Math.max(0.05, p.len || 0.4), end = t + len + 0.12, kit = p.kit || 'saw';
      const out = env(c, dest, t, 0.004, vel(p), 0, 0);
      off(out, t + len, 0.015);
      const lpTo = (from, to, tc, q) => { const lp = biq(c, 'lowpass', from, q == null ? 1.2 : q); lp.frequency.setValueAtTime(from, t); lp.frequency.setTargetAtTime(to, t + 0.005, tc); lp.connect(out); return lp; };
      if (kit === 'sub') {
        osc(c, 'triangle', f, t, end).connect(gain(c, 0.7)).connect(out);
        osc(c, 'sine', f * 2, t, end).connect(gain(c, 0.4)).connect(out);
        osc(c, 'sawtooth', f, t, end).connect(gain(c, 0.18)).connect(lpTo(Math.min(f * 6, 1200), f * 2.5, 0.09));
      } else if (kit === 'square') {
        osc(c, 'square', f, t, end).connect(gain(c, 0.42)).connect(lpTo(Math.min(f * 9, 1600), f * 4, 0.08));
        osc(c, 'sine', f * 2, t, end).connect(gain(c, 0.25)).connect(out);
        osc(c, 'sine', f, t, end).connect(gain(c, 0.4)).connect(out);
      } else if (kit === 'acid') {
        osc(c, 'sawtooth', f, t, end).connect(gain(c, 0.5)).connect(lpTo(Math.min(f * 16, 2600), f * 2.6, 0.05, 7));
        osc(c, 'sine', f, t, end).connect(gain(c, 0.45)).connect(out);
      } else if (kit === 'reese') {
        const lp = lpTo(Math.min(f * 7, 1400), f * 4.5, 0.12);
        osc(c, 'sawtooth', f, t, end, -14).connect(gain(c, 0.34)).connect(lp);
        osc(c, 'sawtooth', f, t, end, 14).connect(gain(c, 0.34)).connect(lp);
        osc(c, 'sine', f, t, end).connect(gain(c, 0.45)).connect(out);
      } else if (kit === 'pick') {
        const lp = lpTo(Math.min(f * 14, 2400), f * 2.2, 0.035, 2);
        osc(c, 'sawtooth', f, t, end).connect(gain(c, 0.45)).connect(lp);
        osc(c, 'triangle', f * 2, t, end).connect(gain(c, 0.3)).connect(lp);
        osc(c, 'sine', f, t, end).connect(gain(c, 0.5)).connect(out);
      } else {
        osc(c, 'sawtooth', f, t, end).connect(gain(c, 0.5)).connect(lpTo(Math.min(f * 10, 1800), f * 3.4, 0.07));
        osc(c, 'sine', f * 2, t, end).connect(gain(c, 0.34)).connect(out);
        osc(c, 'sine', f, t, end).connect(gain(c, 0.5)).connect(out);
      }
    },
    // A chord stab, spread left to right. By kit:
    //   saw     each tone as three saws a few cents apart through a filter that closes (the first stab)
    //   pluck   triangle and square, short, a mallet's knock          organ   three drawbars a tone, held then cut
    //   bell    a sine with a ringing partial above it (an electric piano)   brass   saws that swell in and close
    //   clav    a thin pulse, bright and very short (a funk guitar's chank)
    stab(c, t, dest, p) {
      const tones = p.tones || [60, 63, 67, 70], kit = p.kit || 'saw', v = vel(p);
      const three = dst => [pan(c, -0.6, dst), dst, pan(c, 0.6, dst)];
      if (kit === 'pluck') {
        const lp = biq(c, 'lowpass', 3600, 0.9);
        lp.frequency.setValueAtTime(3600, t); lp.frequency.setTargetAtTime(700, t, 0.045);
        lp.connect(env(c, dest, t, 0.002, v, 0.06, 0, 0.01));
        const side = three(lp);
        tones.forEach((m, i) => { osc(c, 'triangle', hz(m), t, t + 0.5).connect(gain(c, 0.4)).connect(side[i % 3]); osc(c, 'square', hz(m), t, t + 0.5).connect(gain(c, 0.12)).connect(side[(i + 1) % 3]); });
      } else if (kit === 'organ') {
        const out = env(c, dest, t, 0.004, v, 0, 0), side = three(out);
        off(out, t + 0.16, 0.03);
        tones.forEach((m, i) => [[1, 0.3], [2, 0.2], [3, 0.1]].forEach(([h, a]) => osc(c, 'sine', hz(m) * h, t, t + 0.45).connect(gain(c, a)).connect(side[(i + h) % 3])));
      } else if (kit === 'bell') {
        const side = three(env(c, dest, t, 0.002, v, 0.16, 0, 0.02)), ring = three(env(c, dest, t, 0.001, v * 0.5, 0.05, 0));
        tones.forEach((m, i) => { osc(c, 'sine', hz(m), t, t + 0.7).connect(gain(c, 0.3)).connect(side[i % 3]); osc(c, 'sine', hz(m) * 4, t, t + 0.4).connect(gain(c, 0.1)).connect(ring[(i + 1) % 3]); });
      } else if (kit === 'brass') {
        const lp = biq(c, 'lowpass', 900, 1);
        lp.frequency.setValueAtTime(900, t); lp.frequency.linearRampToValueAtTime(3800, t + 0.05); lp.frequency.setTargetAtTime(1200, t + 0.06, 0.12);
        lp.connect(env(c, dest, t, 0.03, v, 0.16, 0, 0.12));
        const side = three(lp);
        tones.forEach(m => [-9, 0, 9].forEach((cents, i) => osc(c, 'sawtooth', hz(m), t, t + 0.7, cents).connect(gain(c, 0.3)).connect(side[i])));
      } else if (kit === 'clav') {
        const hp = biq(c, 'highpass', 500, 0.8), lp = biq(c, 'lowpass', 4500, 1.5);
        hp.connect(lp).connect(env(c, dest, t, 0.001, v, 0.035, 0, 0.012));
        const side = three(hp);
        tones.forEach((m, i) => { osc(c, 'square', hz(m), t, t + 0.3).connect(gain(c, 0.3)).connect(side[i % 3]); osc(c, 'sawtooth', hz(m) * 2, t, t + 0.3).connect(gain(c, 0.1)).connect(side[(i + 2) % 3]); });
      } else {
        const lp = biq(c, 'lowpass', 5200, 1.2);
        lp.frequency.setValueAtTime(5200, t);
        lp.frequency.setTargetAtTime(1100, t, 0.08);
        lp.connect(env(c, dest, t, 0.003, v, 0.085, 0, 0.03));
        const side = three(lp);
        tones.forEach(m => [-11, 0, 11].forEach((cents, i) => osc(c, 'sawtooth', hz(m), t, t + 0.7, cents).connect(gain(c, 0.3)).connect(side[i])));
      }
    },
    // Soft and slow, triangles and sines only (fading saws rasp on a phone speaker). Returns its oscillators:
    // the brake bends them
    pad(c, t, dest, p) {
      const tones = p.tones || [60, 63, 67, 70], len = Math.max(0.3, p.len || 2), end = t + len + 0.7;
      const lp = biq(c, 'lowpass', 1500, 0.5), out = c.createGain(), oscs = [];
      out.gain.setValueAtTime(0, t);
      out.gain.linearRampToValueAtTime(vel(p), t + Math.min(0.3, len * 0.3));
      out.gain.setTargetAtTime(0, t + len - 0.05, 0.12);
      lp.connect(out).connect(dest);
      tones.forEach(m => {
        const a = osc(c, 'triangle', hz(m), t, end, -4), b = osc(c, 'sine', hz(m), t, end, 5);
        a.connect(gain(c, 0.3)).connect(lp); b.connect(gain(c, 0.3)).connect(lp);
        oscs.push(a, b);
      });
      return { oscs };
    },
    arp(c, t, dest, p) {
      const f = hz(p.midi || 72);
      // (kit 'bell': a sine and a soft partial two octaves up, for the arpeggio of an eighties track)
      if (p.kit === 'bell') {
        osc(c, 'sine', f, t, t + 0.3).connect(env(c, dest, t, 0.002, vel(p), 0.07, 0));
        osc(c, 'sine', f * 4, t, t + 0.2).connect(env(c, dest, t, 0.001, vel(p) * 0.25, 0.025, 0));
        return;
      }
      const lp = biq(c, 'lowpass', 3000, 1.5);
      lp.frequency.setValueAtTime(3000, t);
      lp.frequency.setTargetAtTime(Math.max(700, f * 1.2), t, 0.03);
      osc(c, 'sawtooth', f, t, t + 0.3).connect(lp).connect(env(c, dest, t, 0.003, vel(p), 0.04, 0));
    },
    // The tape layer of a hook note: thin and dry, so the track never loses its tune
    hook(c, t, dest, p) {
      const f = hz(p.midi || 72), len = Math.max(0.08, p.len || 0.25), lp = biq(c, 'lowpass', 1200, 0.7);
      const out = env(c, dest, t, 0.004, vel(p), 0.06, 0.3);
      off(out, t + len, 0.03);
      osc(c, 'triangle', f, t, t + len + 0.2).connect(lp).connect(out);
    },
    // The player's live layer of the same note: bright, in the theme's colour, in the stage's own voice (LEADS)
    lead(c, t, dest, p) {
      const T = TIMBRES[p.timbre] || TIMBRES.neon, K = LEADS[p.kit] || LEADS.plain, f = hz(p.midi || 72), len = Math.max(0.08, p.len || 0.2), end = t + len + 0.3;
      const cut = T.cut * K.cut, decay = T.decay * K.decay;
      const lp = biq(c, 'lowpass', cut, Math.max(0.5, T.q + K.q));
      lp.frequency.setValueAtTime(cut, t);
      lp.frequency.setTargetAtTime(Math.max(f * 1.5, cut * 0.3), t + K.att, decay * 0.6);
      const out = env(c, dest, t, K.att, vel(p), decay / 3, Math.min(0.9, T.sus * K.sus));
      off(out, t + len, 0.045);
      lp.connect(out);
      K.oscs.forEach(([ratio, cents, g]) => osc(c, T.wave, f * ratio, t, end, cents).connect(gain(c, g)).connect(lp));
    },
    // Noise swept upward, growing, cut off at its end (a build, a pitch step up)
    riser(c, t, dest, p) {
      const len = Math.max(0.2, p.len || 2), bp = biq(c, 'bandpass', 400, 2), g = c.createGain();
      bp.frequency.setValueAtTime(400, t);
      bp.frequency.exponentialRampToValueAtTime(9000, t + len);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vel(p), t + len);
      g.gain.setTargetAtTime(0, t + len, 0.008);
      noise(c, t, len + 0.06).connect(bp).connect(g).connect(dest);
    },
    // The pick-up into a word: a short swell of air, cut on the beat. timbre 'fall': the falling tone that
    // announces a pitch step down (a triangle, dulled as it falls: no low saw)
    sweep(c, t, dest, p) {
      const len = Math.max(0.1, p.len || 0.5), g = c.createGain();
      g.connect(dest);
      if (p.timbre === 'fall') {
        const o = osc(c, 'triangle', 880, t, t + len + 0.1), lp = biq(c, 'lowpass', 2600, 0.7);
        o.frequency.exponentialRampToValueAtTime(220, t + len);
        lp.frequency.setValueAtTime(2600, t);
        lp.frequency.exponentialRampToValueAtTime(700, t + len);
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(vel(p), t + 0.04);
        g.gain.setTargetAtTime(0, t + len * 0.6, len * 0.12);
        o.connect(lp).connect(g);
        return;
      }
      const hp = biq(c, 'highpass', 2500, 0.7), lp = biq(c, 'lowpass', 8000, 0.5);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vel(p), t + len);
      g.gain.setTargetAtTime(0, t + len, 0.006);
      noise(c, t, len + 0.05).connect(hp).connect(lp).connect(g);
    },
    // The drop lands: a low sine falling (headphones) and a knock above it (phones), with a soft start so that a
    // tap a few tens of ms off the beat still sounds right. No noise, no click
    impact(c, t, dest, p) {
      const v = vel(p), sub = osc(c, 'sine', 140, t, t + 1.3), mid = osc(c, 'triangle', 280, t, t + 0.6);
      sub.frequency.exponentialRampToValueAtTime(50, t + 0.3);
      sub.connect(env(c, dest, t, 0.012, v, 0.22, 0, 0.05));
      mid.frequency.exponentialRampToValueAtTime(140, t + 0.12);
      mid.connect(env(c, dest, t, 0.012, v * 0.45, 0.09, 0));
    },
    // A wrong word: the record is braked. The bar's chord falls two semitones and comes back; pure tones, no noise
    brake(c, t, dest, p) {
      const tones = (p.tones || [69, 72, 76]).slice(0, 3), lp = biq(c, 'lowpass', 2200, 0.5);
      const out = env(c, dest, t, 0.012, vel(p), 0, 0);
      off(out, t + 0.27, 0.035);
      lp.connect(out);
      tones.forEach(m => {
        const f = hz(m), o = osc(c, 'triangle', f, t, t + 0.5);
        o.frequency.setTargetAtTime(f * 0.8909, t + 0.01, 0.05);
        o.frequency.setTargetAtTime(f, t + 0.19, 0.035);
        o.connect(gain(c, 0.34)).connect(lp);
      });
    },
    // The touch at tap time: a sine falling 1100 to 900 Hz in 22 ms. timbre 'rim': an empty tap, higher and drier
    tick(c, t, dest, p) {
      const rim = p.timbre === 'rim', d = rim ? 0.016 : 0.022;
      const o = osc(c, 'sine', rim ? 1900 : 1100, t, t + d + 0.03);
      o.frequency.exponentialRampToValueAtTime(rim ? 1350 : 900, t + d);
      o.connect(env(c, dest, t, 0.002, vel(p), d / 3.5, 0));
    },
    // A soft glass note: a sine with a faint overtone above it (the voice of the neon signs)
    glass(c, t, dest, p) {
      const f = hz(p.midi || 81), len = p.len || 0.2, v = vel(p);
      [[f, v, len], [f * 2.76, v * 0.12, len * 0.45]].forEach(([fq, a, l]) => {
        const g = c.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(a, t + 0.005);
        g.gain.exponentialRampToValueAtTime(0.0001, t + l);
        osc(c, 'sine', fq, t, t + l + 0.02).connect(g).connect(dest);
      });
    },
    // The last chord: saws that leave early and sines that carry the tail (tails fade on sines)
    end(c, t, dest, p) {
      const tones = p.tones || [57, 60, 64, 69], v = vel(p), lp = biq(c, 'lowpass', 4200, 0.8);
      lp.frequency.setValueAtTime(4200, t);
      lp.frequency.setTargetAtTime(1300, t, 0.4);
      lp.connect(env(c, dest, t, 0.006, v, 0.42, 0, 0.1));
      const side = [pan(c, -0.6, lp), lp, pan(c, 0.6, lp)], sines = env(c, dest, t, 0.03, v * 0.5, 0.95, 0, 0.3);
      tones.forEach(m => {
        [-11, 0, 11].forEach((cents, i) => osc(c, 'sawtooth', hz(m), t, t + 3, cents).connect(gain(c, 0.3)).connect(side[i]));
        osc(c, 'sine', hz(m), t, t + 5).connect(gain(c, 0.25)).connect(sines);
      });
    },
    // Percussion of some grooves. rimshot: a wooden click (a triangle falling fast, a grain of noise);
    // shaker: a short breath of high noise; conga: a skin, high (midi 0) or low (1), a sine that falls a little
    // with a slap on top; cow: a cowbell, two squares a fifth-and-a-bit apart through a band
    rimshot(c, t, dest, p) {
      const v = vel(p), o = osc(c, 'triangle', 1750, t, t + 0.06), hp = biq(c, 'highpass', 2500, 0.7);
      o.frequency.exponentialRampToValueAtTime(820, t + 0.012);
      o.connect(env(c, dest, t, 0.0008, v, 0.012, 0));
      noise(c, t, 0.02).connect(hp).connect(env(c, dest, t, 0.0005, v * 0.5, 0.004, 0));
    },
    shaker(c, t, dest, p) {
      const bp = biq(c, 'bandpass', 7400, 1.2), hp = biq(c, 'highpass', 5000, 0.7);
      bp.connect(hp).connect(dest);
      noise(c, t, 0.08).connect(env(c, bp, t, 0.009, vel(p), 0.014, 0));
    },
    conga(c, t, dest, p) {
      const v = vel(p), f = p.midi ? 205 : 310, o = osc(c, 'sine', f * 1.25, t, t + 0.25), bp = biq(c, 'bandpass', 2600, 1.5);
      o.frequency.exponentialRampToValueAtTime(f, t + 0.03);
      o.connect(env(c, dest, t, 0.001, v, 0.05, 0, 0.01));
      noise(c, t, 0.02).connect(bp).connect(env(c, dest, t, 0.0005, v * 0.3, 0.005, 0));
    },
    cow(c, t, dest, p) {
      const bp = biq(c, 'bandpass', 800, 3), out = env(c, dest, t, 0.001, vel(p), 0.05, 0, 0.01);
      bp.connect(out);
      osc(c, 'square', 562, t, t + 0.3).connect(gain(c, 0.5)).connect(bp);
      osc(c, 'square', 845, t, t + 0.3).connect(gain(c, 0.5)).connect(bp);
    },
    // A fade caught in its next lane: the record nudged under the finger, short and soft
    scratch(c, t, dest, p) {
      const up = p.timbre !== 'down', bp = biq(c, 'bandpass', up ? 900 : 2400, 4);
      bp.frequency.setValueAtTime(up ? 900 : 2400, t);
      bp.frequency.exponentialRampToValueAtTime(up ? 2400 : 900, t + 0.05);
      noise(c, t, 0.1).connect(bp).connect(env(c, dest, t, 0.004, vel(p), 0.018, 0, 0.02));
    }
  };
  const LEN = {
    kick: p => (KICKS[p.kit] || KICKS.club)[5], clap: p => (p.kit === 'big' ? 0.62 : 0.4), snare: 0.26, hat: 0.09, ohat: 0.4, ride: 0.7, crash: 2.4, impact: 1.3, arp: 0.3, stab: 0.7, end: 5,
    rimshot: 0.07, shaker: 0.09, conga: 0.26, cow: 0.31,
    tick: 0.06, scratch: 0.11, brake: 0.5,
    bass: p => p.len + 0.12, hook: p => p.len + 0.2, lead: p => p.len + 0.3, pad: p => p.len + 0.7,
    riser: p => p.len + 0.07, sweep: p => p.len + 0.1, glass: p => p.len + 0.02
  };
  const lenOf = (name, p) => (typeof LEN[name] === 'function' ? LEN[name](p) : LEN[name]);
  // Peak of each voice as it comes at velocity 1 (measured offline in Chromium): a voice played live, not from a
  // buffer, is scaled by this so that `MIX.level` means the same for both
  const NATIVE = {
    kick: 1.41, clap: 0.45, snare: 0.79, hat: 1.27, ohat: 1.47, ride: 0.64, crash: 1.5, impact: 1.39, bass: 1.27, stab: 1.63,
    end: 2.25, pad: 1.64, arp: 1.03, hook: 0.95, lead: 1.06, leadL: 1.06, riser: 0.72, sweep: 1.48, fall: 0.97, brake: 0.99,
    tick: 0.96, rim: 0.96, scratch: 0.28, glass: 0.99,
    rimshot: 1.18, shaker: 0.8, conga: 1.06, cow: 0.73
  };
  // (the same for the kit variants of a voice, where they differ from its first sound)
  const NATIVE_KIT = { 'kick|punch': 1.69, 'kick|deep': 1.32, 'clap|snap': 0.56, 'clap|big': 0.57, 'hat|shaker': 0.8, 'bass|sub': 1.08, 'bass|square': 1.08, 'bass|acid': 1.12,
    'bass|reese': 0.97, 'stab|pluck': 1.3, 'stab|bell': 0.86, 'stab|brass': 1.78, 'stab|clav': 2.23, 'arp|bell': 1.22 };
  // A buffer is brought to peak 1, so a very short sound is quiet for its peak: these chords get their level back
  // (measured: at the same peak the clav carries 9 dB less energy than the saws, the pluck 4 dB less)
  const STAB_GAIN = { clav: 1.7, pluck: 1.25 };
  // Which line of MIX.level and NATIVE a voice call reads (a timbre can be its own line)
  const lineOf = (name, p) => (name === 'sweep' && p && p.timbre === 'fall' ? 'fall' : name === 'tick' && p && p.timbre === 'rim' ? 'rim' : name);

  // A voice played live at its level in the table: for the few long sounds that are not buffers (pads, risers,
  // the brake). Returns { g, end, oscs, stop(t, fade) }
  function live(name, c, t, dest, p) {
    const q = p || {}, line = q.line || lineOf(name, q), g = c.createGain();
    g.gain.value = (MIX.level[line] || 0) / (NATIVE[line] || 1) * vel(q);
    g.connect(dest);
    const r = voices[name](c, t, g, Object.assign({}, q, { vel: 1 })) || {};
    return {
      g, at: t, end: t + lenOf(name, Object.assign({ len: 0.3 }, q)), oscs: r.oscs || [],
      stop(when, fade) {
        const f = fade == null ? 0.03 : fade;
        try { g.gain.cancelScheduledValues(when); g.gain.setTargetAtTime(0, when, Math.max(0.002, f / 4)); } catch (e) {}
      }
    };
  }

  // ---------- The bank ----------
  // Buffers are kept by what they are (voice, pitch, length, theme), not by song: the stages of a pack share
  // their key, so cueing the next stage renders a few chord stabs and nothing else.
  const STORE = new Map();          // content key -> { buf, bufP, sec, used }
  const LIMIT = 260;                // seconds of buffers kept (mono counts once, stereo twice): about 50 MB
  let stamp = 0, chain = Promise.resolve();
  const WET = name => MIX.room.bake[name] || 0;
  const STEREO = { clap: 1, crash: 1, stab: 1, end: 1 };
  const LOW = { kick: 1, bass: 1, impact: 1 };
  let noOffline = false;            // (tests: as on a browser without offline rendering)
  const OAC = () => (noOffline ? null : window.OfflineAudioContext || window.webkitOfflineAudioContext || null);
  const rateNow = () => (ARC.audio && ARC.audio.ctx ? ARC.audio.ctx.sampleRate : 44100);

  // One offline context renders many sounds one after the other; each is cut out, brought to peak 1 and faded
  // at its very end. Wet sounds go through one room; "low" sounds are rendered a second time for phone speakers
  function renderSet(defs, sr, stereo) {
    const C = OAC(), ch = stereo ? 2 : 1, gap = Math.round(0.03 * sr), jobs = [];
    let frames = 0;
    const add = (d, phone) => { const n = Math.ceil(d.dur * sr); jobs.push({ d, phone, at: frames, n }); frames += n + gap; };
    defs.forEach(d => { add(d, false); if (LOW[d.voice]) add(d, true); });
    const c = new C(ch, Math.max(frames, 1), sr);
    let room = null, steep = null;
    if (jobs.some(j => j.d.wet)) {
      room = c.createConvolver();
      room.buffer = ARC.audio.impulse(c, MIX.room.bakeLen, ch, 23);
      room.connect(c.destination);
    }
    if (jobs.some(j => j.phone)) {
      const fs = MIX.phone.bakeQ.map(q => biq(c, 'highpass', MIX.phone.bakeHz, q));
      fs.forEach((f, i) => f.connect(i + 1 < fs.length ? fs[i + 1] : c.destination));
      steep = fs[0];
    }
    // (each sound is built shortly before the render reaches it: see renderSteps in audio.js)
    let next = 0;
    const step = horizon => {
      for (; next < jobs.length && jobs[next].at / sr < horizon; next++) {
        const j = jobs[next], inp = c.createGain();
        inp.connect(j.phone ? steep : c.destination);
        if (j.d.wet) inp.connect(gain(c, j.d.wet)).connect(room);
        voices[j.d.voice](c, j.at / sr, inp, Object.assign({}, j.d.p, { vel: 1 }));
      }
    };
    return ARC.audio.renderSteps(c, step).then(out => {
      const fade = Math.round(0.006 * sr), peaks = new Map();
      jobs.forEach(j => {
        const buf = c.createBuffer(ch, j.n, sr);
        let pk = 0;
        for (let k = 0; k < ch; k++) {
          const src = out.getChannelData(k).subarray(j.at, j.at + j.n);
          for (let i = 0; i < j.n; i++) { const a = Math.abs(src[i]); if (a > pk) pk = a; }
          buf.getChannelData(k).set(src);
        }
        // (the phone version keeps its level against the full one, lifted a little, never past full scale)
        let scale = pk > 1e-6 ? 1 / pk : 0;
        if (j.phone) scale = Math.min(scale, (peaks.get(j.d.key) || 0) * MIX.phone.lift);
        else peaks.set(j.d.key, scale);
        for (let k = 0; k < ch; k++) {
          const x = buf.getChannelData(k);
          for (let i = 0; i < j.n; i++) x[i] *= scale * (i >= j.n - fade ? (j.n - 1 - i) / fade : 1);
        }
        const e = STORE.get(j.d.key) || { buf: null, bufP: null, sec: 0, used: 0 };
        if (j.phone) e.bufP = buf; else e.buf = buf;
        e.sec += j.d.dur * ch; e.used = ++stamp;
        STORE.set(j.d.key, e);
      });
    });
  }
  function prune(keep) {
    let total = 0;
    STORE.forEach(e => { total += e.sec; });
    if (total <= LIMIT) return;
    const old = [...STORE.entries()].filter(([k]) => !keep.has(k)).sort((a, b) => a[1].used - b[1].used);
    for (const [k, e] of old) { if (total <= LIMIT) break; STORE.delete(k); total -= e.sec; }
  }

  // What a lead's voice needs to be as loud as the plain one of its theme (the rule of MIX.level.lead: one live note
  // alone, RMS over its first 250 ms). Measured by rendering every voice in every theme at four pitches (60, 67, 72,
  // 79). A gain is held where the voice's peak would pass 1.25 times the plain voice's: a pluck, which is soon
  // gone, would need 1.5 to match by RMS and would then peak 1.6 times as high, so it is left about 2 dB under by
  // RMS, and the wide voice 0.2 dB under. (The 1.25 is a choice for headroom; no standard exists.)
  const LEAD_GAIN = {
    pluck:  { neon: 1.21, sunset: 1.25, aurora: 1.24, gold: 1.24, ocean: 1.25, volt: 1.21 },
    soft:   { neon: 0.85, sunset: 0.86, aurora: 0.85, gold: 0.83, ocean: 0.83, volt: 0.83 },
    bright: { neon: 1.06, sunset: 1.12, aurora: 1.12, gold: 1.06, ocean: 1.13, volt: 1.13 },
    wide:   { neon: 1.12, sunset: 1.12, aurora: 1.11, gold: 1.12, ocean: 1.12, volt: 1.08 },
    sub:    { neon: 0.94, sunset: 1.07, aurora: 1.06, gold: 0.94, ocean: 1.06, volt: 1.08 }
  };
  const leadGain = (kit, theme) => (LEAD_GAIN[kit] && LEAD_GAIN[kit][theme]) || 1;

  // Everything one song needs, as { slot name -> definition }. The drums and the small sounds are the same for
  // every song; the pitched ones follow the song's chords, its bass line and its tune; a chart adds the long
  // notes of its holds and fades
  const DRUMS = ['kick', 'clap', 'snare', 'hat', 'ohat', 'ride', 'crash', 'impact', 'scratch'];
  const PERC = ['rimshot', 'shaker', 'cow'];
  function slotsOf(song, theme, chart) {
    const spb = 60 / song.bpm, slots = {}, th = TIMBRES[theme] ? theme : 'neon';
    const put = (slot, voice, key, p, line, k) => { slots[slot] = { slot, voice, line: line || voice, key, p, k: k || 1, dur: lenOf(voice, p) + (WET(line || voice) ? MIX.room.bakeLen : 0), wet: WET(line || voice) }; };
    // The stage's kit (song.js): which kick, clap and hat, which bass, chords and arpeggio. A buffer is kept by what
    // it is, so two stages with the same kick share it
    const kit = song.kit || {}, of = { kick: kit.kick, clap: kit.clap, hat: kit.hat };
    DRUMS.forEach(n => put(n, n, of[n] ? `${n}|${of[n]}` : n, of[n] ? { kit: of[n] } : {}));
    put('tick', 'tick', 'tick', {});
    put('rim', 'tick', 'rim', { timbre: 'rim' }, 'rim');
    const sec = beats => Math.round(Math.min(2.6, Math.max(0.1, beats * spb)) * 20) / 20;
    const bass = new Map(), arp = new Set(), hook = new Map();
    for (let bar = 0; bar < song.bars; bar++) {
      for (let zone = 0; zone < 4; zone++) {
        for (const e of song.backing(bar, zone)) {
          if (e.part === 'bass') bass.set(e.midi, Math.max(bass.get(e.midi) || 0, sec(e.len)));
          else if (e.part === 'arp') arp.add(e.midi);
          // (percussion only where the groove has it)
          else if (PERC.includes(e.part) && !slots[e.part]) put(e.part, e.part, e.part, {});
          else if (e.part === 'conga' && !slots['conga:0']) { put('conga:0', 'conga', 'conga|0', { midi: 0 }); put('conga:1', 'conga', 'conga|1', { midi: 1 }); }
        }
      }
    }
    (song.hook || []).forEach(n => hook.set(n.midi, Math.max(hook.get(n.midi) || 0, sec(n.len))));
    const kb = kit.bass || 'saw', ks = kit.stab || 'saw', ka = kit.arp || 'saw';
    bass.forEach((len, m) => put('bass:' + m, 'bass', `bass|${kb}|${m}|${len}`, { midi: m, len, kit: kb }));
    arp.forEach(m => put('arp:' + m, 'arp', `arp|${ka}|${m}`, { midi: m, kit: ka }));
    hook.forEach((len, m) => put('hook:' + m, 'hook', `hook|${m}|${len}`, { midi: m, len }));
    const tones = new Set();
    (song.chords || []).forEach((ch, i) => {
      put('stab:' + i, 'stab', `stab|${ks}|` + ch.tones.join('.'), { tones: ch.tones, kit: ks }, 'stab', STAB_GAIN[ks] || 1);
      ch.tones.forEach(m => tones.add(m));
    });
    const home = song.chordAt(song.homeBar || 0);
    put('end', 'end', 'end|' + home.tones.join('.'), { tones: home.tones });
    // The live layer: every chord tone as a short note; the chart's long notes at their own length
    const long = new Map();
    ((chart && chart.notes) || []).forEach(n => {
      if (n.type === 'end') return;
      tones.add(n.midi);
      if (n.len > 0) long.set(n.midi, Math.max(long.get(n.midi) || 0, sec(n.len)));
    });
    // (the lead in the stage's voice, at the level measured for that voice in that theme: LEAD_GAIN)
    const kl = LEADS[kit.lead] ? kit.lead : 'plain', lg = TIMBRES[th].gain * leadGain(kl, th);
    tones.forEach(m => put('lead:' + m, 'lead', `lead|${th}|${kl}|${m}`, { midi: m, len: 0.2, timbre: th, kit: kl }, 'lead', lg));
    long.forEach((len, m) => put('leadL:' + m, 'lead', `leadL|${th}|${kl}|${m}|${len}`, { midi: m, len, timbre: th, kit: kl }, 'leadL', lg));
    return slots;
  }

  const BANKS = [];                 // the last three songs' banks
  const CAP = 24;                   // voices sounding at once when they are built live
  function bank({ song, theme, chart, fresh }) {
    const id = [song.seed, song.bpm, theme || 'neon', chart ? chart.diff + (chart.coach || '') + chart.notes.length : '-'].join('|');
    const had = BANKS.find(b => b.id === id);
    if (had) {
      BANKS.splice(BANKS.indexOf(had), 1); BANKS.unshift(had);
      had.touch();
      // The newest call decides whether the bank is still wanted when its turn comes (a bank waiting behind
      // another render must not be judged by the cue that queued it first). A bank whose render was skipped,
      // or that has lost buffers to the store's limit since, is rendered now that it is wanted again
      had.fresh = fresh || null;
      if (!had.busy && !had.whole_()) had.fill();
      return had.ready;
    }
    let slots;
    try { slots = slotsOf(song, theme, chart); } catch (e) { console.error(e); slots = {}; }
    const keys = new Set(Object.values(slots).map(d => d.key));
    const sounding = new WeakMap();   // context -> end times of the voices built live on it
    const b = {
      id, slots, keys, live: !OAC(), complete: false, busy: false, ms: 0, rendered: 0, fresh: fresh || null,
      // Every buffer of it is in the store (a live bank has none to wait for)
      whole_: () => b.live || (b.complete && [...keys].every(k => STORE.has(k))),
      touch() { keys.forEach(k => { const e = STORE.get(k); if (e) e.used = ++stamp; }); },
      has: slot => !!slots[slot],
      // Whether a slot plays from a buffer now
      buffered: slot => !!(slots[slot] && STORE.get(slots[slot].key) && STORE.get(slots[slot].key).buf),
      // One sound: a buffer source and a gain (a panner for the lead). o: { gain, pan, rate, attack, phone }.
      // Returns a handle or null; never throws (an unknown slot, a dead context)
      play(slot, when, dest, o) {
        try {
          let def = slots[slot], rate = (o && o.rate) || 1;
          if (!def) {
            // A pitch the song did not list (a coach note): the nearest one of its kind, re-pitched
            const m = /^(lead|leadL|hook|arp|bass):(-?\d+)$/.exec(slot);
            if (!m) return null;
            let best = null;
            for (const k in slots) {
              if (k.startsWith(m[1] + ':') && (!best || Math.abs(slots[k].p.midi - m[2]) < Math.abs(best.p.midi - m[2]))) best = slots[k];
            }
            if (!best && m[1] === 'leadL') return b.play('lead:' + m[2], when, dest, o);
            if (!best) return null;
            def = best; rate *= Math.pow(2, (m[2] - best.p.midi) / 12);
          }
          const c = dest.context, opt = o || {}, e = STORE.get(def.key);
          const phone = opt.phone != null ? opt.phone : !!(ARC.audio && ARC.audio.phone);
          const level = (MIX.level[def.line] || 0) * def.k * (opt.gain == null ? 1 : opt.gain);
          const g = c.createGain(), out = opt.pan && c.createStereoPanner ? pan(c, opt.pan, dest) : dest;
          const t = Math.max(when, 0);
          if (opt.attack) { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(level, t + opt.attack); } else g.gain.value = level;
          g.connect(out);
          const h = {
            src: null, g, at: t, end: t + def.dur / rate, slot,
            stop(at, fade) {
              const f = fade == null ? 0.02 : fade;
              try {
                g.gain.cancelScheduledValues(at); g.gain.setTargetAtTime(0, at, Math.max(0.002, f / 4));
                if (h.src) h.src.stop(at + f + 0.02);
                h.end = Math.min(h.end, at + f + 0.02);
              } catch (err) {}
            },
            // The pitch glides to `ratio` times the note (a fade's bend; the turntable switched off)
            bend(ratio, at, tc) { try { if (h.src) h.src.playbackRate.setTargetAtTime(rate * ratio, at, tc || 0.03); } catch (err) {} }
          };
          const buf = e && ((phone && e.bufP) || e.buf);
          if (buf) {
            const s = c.createBufferSource();
            s.buffer = buf;
            if (rate !== 1) s.playbackRate.value = rate;
            s.connect(g); s.start(t);
            h.src = s; e.used = ++stamp;
            return h;
          }
          // Not rendered (yet): the same voice built live, with a cap so a phone never drowns in nodes
          let ring = sounding.get(c);
          if (!ring) { ring = []; sounding.set(c, ring); }
          const nowT = c.currentTime;
          for (let i = ring.length - 1; i >= 0; i--) if (ring[i] < nowT) ring.splice(i, 1);
          if (ring.length >= CAP) return null;
          ring.push(h.end);
          g.gain.cancelScheduledValues(0);
          const k = level / (NATIVE_KIT[def.voice + '|' + def.p.kit] || NATIVE[def.line] || 1), p = Object.assign({}, def.p, { vel: 1 });
          if (def.p.midi != null && rate !== 1) p.midi = def.p.midi + 12 * Math.log2(rate);
          if (opt.attack) { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(k, t + opt.attack); } else g.gain.value = k;
          voices[def.voice](c, t, g, p);
          return h;
        } catch (err) { return null; }
      }
    };
    BANKS.unshift(b);
    if (BANKS.length > 3) BANKS.length = 3;
    // The render: whatever is not in the store yet, the dry mono sounds and the wet stereo ones side by side,
    // one bank at a time. `full` resolves when its turn is over, `ready` no later than 4 s after the call (a slow
    // phone plays the missing sounds live until they arrive). fresh(): asked when the bank's turn comes; false
    // (the lobby has moved on to another stage) and nothing is rendered for it
    const ms = () => (typeof performance !== 'undefined' ? performance : Date).now();
    b.fill = () => {
      const t0 = ms();
      b.busy = true;
      b.full = (b.live ? Promise.resolve() : (chain = chain.catch(() => {}).then(() => {
        if (b.fresh && !b.fresh()) return null;
        const need = [], seen = new Set();
        Object.values(slots).forEach(d => { if (!STORE.has(d.key) && !seen.has(d.key)) { seen.add(d.key); need.push(d); } });
        b.touch();
        const sr = rateNow(), st = need.filter(d => STEREO[d.voice]), mo = need.filter(d => !STEREO[d.voice]);
        return Promise.all([mo.length ? renderSet(mo, sr, false) : null, st.length ? renderSet(st, sr, true) : null]).then(() => {
          b.rendered = need.length; b.ms = Math.round(ms() - t0); b.complete = true;
          // (what this bank and the one before it need stays; older banks may lose buffers and are filled
          // again when they are asked for: see whole_)
          const keep = new Set(keys);
          BANKS.slice(0, 2).forEach(x => x.keys.forEach(k => keep.add(k)));
          prune(keep);
        });
      }))).catch(e => { console.error(e); b.live = true; }).then(() => { b.busy = false; if (b.live) b.complete = true; return b; });
      b.ready = Promise.race([b.full, new Promise(res => setTimeout(() => res(b), 4000))]);
      return b.ready;
    };
    // The bank with every buffer rendered, however long it takes (offline renders, tests)
    b.whole = () => b.full.then(() => {
      if (b.whole_()) return b;
      b.fresh = null;
      b.fill();
      return b.full;
    });
    return b.fill();
  }

  ARC.synth = {
    MIX, TIMBRES, LEADS, LEAD_GAIN, voices, bank, live, hz, lenOf, NATIVE,
    _store: STORE, _slots: slotsOf, _banks: BANKS, _noOffline(on) { noOffline = !!on; }
  };
})();
