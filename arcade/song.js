// The song of a stage (ARC.song): every stage is its own club track, made here from the stage's id alone, so the
// same stage is the same track on every device and nothing has to be stored or downloaded. Pure: no page, no
// sound, no storage, no dates, no Math.random; it also runs in Node (tools/check_charts.js).
// The unit is the beat, counted from the track's first downbeat. A word of the stage is a GATE that lands on a
// strong beat; the track's lead line (the hook) is what the charts are cut from and what the track plays by itself.
(() => {
  'use strict';
  const ARC = window.ARC;

  // A pack's stored tempo slot (packs.js: bpm) names its style and its club tempo. 112-124 keeps the reading time
  // of EASY where the owner played it (a word every 8 beats: 3.9-4.3 s); the level of a pack never sets its tempo
  const CLUB_BPM = { 100: 112, 105: 116, 110: 120, 120: 118, 125: 124, 130: 122 };
  const STYLE_OF = { 100: 'house', 105: 'disco', 110: 'progressive', 120: 'future', 125: 'electro', 130: 'trance' };
  // Beats from one gate to the next, repeating. 6-6-4 (NORMAL, HARD) is the 3-3-2 of dance music at the size of four
  // bars: three words every four bars, each on beat 1 or 3 (about the demo's 5 beats a word, on the 16-beat form)
  const SLOTS = { EASY: [8], NORMAL: [6, 6, 4], HARD: [6, 6, 4], EXTREME: [4] };
  // The demo's tempo factor per difficulty (arcade.js DIFFS.bpm: NORMAL x1, HARD x1.15, EXTREME x1.3); EASY x1, not
  // the demo's x0.8: EASY keeps the club tempo the owner played
  const TEMPO = { EASY: 1, NORMAL: 1, HARD: 1.15, EXTREME: 1.3 };
  // A stage's tempo: EASY the club tempo (the owner's pace); above, the higher of the club tempo and the demo's
  // pack tempo (the slot), times the demo's factor: never slower than before 2026-11-17 nor than the demo
  const tempoOf = (slot, diff) => { const club = CLUB_BPM[slot] || 120;
    return diff === 'EASY' || !TEMPO[diff] ? club : Math.round(Math.max(club, slot || 0) * TEMPO[diff]); };
  const V = 1;

  // ---------- Gates and form ----------
  function gatesOf(words, diff, introBars) {
    const pat = SLOTS[diff] || SLOTS.EASY, gates = [];
    let beat = introBars * 4;
    for (let k = 1; k <= words; k++) {
      const slot = k === 1 ? beat : pat[(k - 2) % pat.length];
      if (k > 1) beat += slot;
      gates.push({ k, beat, slot, drop: false });
    }
    // The END bar: the next downbeat at least a bar after the last word
    const endBeat = Math.ceil((beat + 4) / 4) * 4;
    return { gates, endBeat };
  }
  // How many words a 1-minute mix has: as many gates as fit its 30 word-bars (times the tempo factor, so a mix stays
  // about a minute) with the END bar still inside them (15 / 22 / 25 / 38). The first gate uses no slot of the pattern
  function mixWords(diff) {
    const pat = SLOTS[diff] || SLOTS.EASY;
    let n = 1, at = 0;
    while (at + pat[(n - 1) % pat.length] <= Math.floor(116 * (TEMPO[diff] || 1))) { at += pat[(n - 1) % pat.length]; n++; }
    return n;
  }
  // Sections after the intro, for W bars from the first gate's bar to the END bar. Every boundary is a multiple of
  // four bars from the first gate, so a gate lands on every section's first downbeat; a track always ends in a DROP
  function formOf(W) {
    const out = [];
    const push = (kind, bars) => {
      if (bars <= 0) return;
      const l = out[out.length - 1];
      if (l && l.kind === kind) l.bars += bars; else out.push({ kind, bars });
    };
    if (W < 8) push('drop', W);
    else if (W < 12) { push('build', 4); push('drop', W - 4); }
    else if (W < 24) { push('verse', 4); push('build', 4); push('drop', W - 8); }
    else {
      push('verse', 4); push('build', 4); push('drop', 16);
      let r = W - 24;
      while (r >= 28) { push('break', 4); push('verse', 4); push('build', 4); push('drop', 16); r -= 28; }
      if (r < 12) push('drop', r);
      else if (r < 16) { push('build', 4); push('drop', r - 4); }
      else if (r < 20) { push('verse', 4); push('build', 4); push('drop', r - 8); }
      else { push('break', 4); push('verse', 4); push('build', 4); push('drop', r - 12); }
    }
    return out;
  }

  // ---------- Harmony ----------
  // Natural minor. Tonics low enough for a bass and high enough for a phone speaker's harmonics (A1 to G2)
  const SCALE = [0, 2, 3, 5, 7, 8, 10];
  const ROOTS = [33, 35, 36, 38, 40, 41, 43], NAMES = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
  // Chords of the key by their distance from the tonic: [semitones, third]
  const CH = { i: [0, 3], III: [3, 4], iv: [5, 3], v: [7, 3], VI: [8, 4], VII: [10, 4] };
  // Four-bar loops (one chord a bar). Curated: each sits well under a four-on-the-floor kick
  const LOOPS = [
    ['i', 'VI', 'III', 'VII'], ['i', 'VII', 'VI', 'VII'], ['i', 'iv', 'VI', 'v'], ['VI', 'VII', 'i', 'i'],
    ['i', 'III', 'VII', 'iv'], ['i', 'VI', 'iv', 'v'], ['VI', 'III', 'VII', 'i'], ['i', 'v', 'VI', 'VII']
  ];
  function chordOf(key, name) {
    const [d, third] = CH[name];
    // Bass root within an octave above the tonic's own low register; lead tones from middle C up
    const root = 33 + ((key.root + d - 33) % 12 + 12) % 12;
    const r = 60 + (key.root + d) % 12;
    return { root, tones: [r, r + third, r + 7, r + 12], name, third };
  }

  // ---------- The hook ----------
  // A motif is two bars on a sixteenth grid: [step 0..31, length in sixteenths, move]. `move` walks over the four
  // chord tones (lane = tone): the first note of a motif starts from the seed, every other note steps by `move`.
  // Templates by section: a verse is sparse, a drop runs in eighths with a few sixteenth pairs, a build climbs,
  // a break holds long notes. Long notes (4 sixteenths and more, with air around them) are what charts turn into
  // HOLDs and FADEs. Beat 4 of the second bar is left open in most: the phrase breathes before it repeats.
  const MOTIFS = {
    verse: [
      [[0, 2, 0], [6, 2, 1], [8, 4, 1], [16, 2, -1], [20, 2, 0], [22, 2, 1], [24, 4, -1]],
      [[0, 4, 0], [8, 2, 1], [10, 2, 0], [12, 2, -1], [16, 4, 1], [24, 2, 1], [26, 2, -1]],
      [[0, 2, 0], [4, 2, 1], [8, 2, 1], [14, 2, -1], [16, 2, -1], [20, 4, 1], [28, 2, 0]],
      [[2, 2, 0], [4, 2, 1], [8, 4, -1], [16, 2, 1], [18, 2, 1], [20, 2, -1], [24, 4, 0]]
    ],
    drop: [
      [[0, 2, 0], [2, 2, 1], [4, 2, 1], [6, 2, -1], [8, 2, 1], [10, 2, -1], [12, 4, -1], [16, 2, 1], [18, 2, 1], [20, 2, -1], [22, 1, 1], [23, 1, -1], [24, 2, 1], [26, 2, -1]],
      [[0, 2, 0], [4, 2, 1], [6, 2, 1], [8, 2, -1], [10, 1, 1], [11, 1, -1], [12, 2, -1], [16, 4, 1], [20, 2, 1], [22, 2, -1], [24, 2, 1], [26, 2, -1], [28, 2, 0]],
      [[0, 2, 0], [2, 2, 1], [4, 4, 1], [8, 2, -1], [10, 2, -1], [12, 2, 1], [14, 1, 1], [15, 1, -1], [16, 2, 1], [18, 2, -1], [20, 2, 1], [24, 4, -1]],
      [[0, 2, 0], [2, 2, -1], [4, 2, 1], [6, 2, 1], [8, 4, 1], [16, 2, -1], [18, 2, 1], [20, 2, -1], [22, 2, 1], [24, 2, 1], [26, 1, -1], [27, 1, 1], [28, 2, -1]]
    ],
    // (a build is written per bar below: it climbs from the lowest tone to the highest and tightens)
    break: [
      [[0, 8, 0], [8, 8, 1], [16, 8, 1], [24, 4, -1]],
      [[0, 8, 0], [12, 4, 1], [16, 8, -1], [24, 8, 1]]
    ]
  };
  const rankOf = step => (step % 4 !== 0 ? (step % 2 !== 0 ? 4 : 3) : (step % 8 === 0 ? 1 : 2));

  function composeHook(song, rnd) {
    const hook = [];
    const pick = a => a[Math.floor(rnd() * a.length)];
    const add = (beat, lenS, tone) => {
      const bar = Math.floor(beat / 4);
      hook.push({ beat, len: lenS / 4, tone, midi: 0, rank: rankOf(Math.round(beat * 4) % 16), bar });
    };
    for (const sec of song.form) {
      if (sec.kind === 'intro') {
        // The last intro bar announces the tune: two notes into the first gate (a breath before it is cut below)
        const b = (sec.bar + sec.bars - 1) * 4;
        add(b, 4, 1); add(b + 1, 4, 2);
        continue;
      }
      if (sec.kind === 'build') {
        // Quarter notes, then eighths, climbing lane by lane; the last beat stays silent
        for (let i = 0; i < sec.bars; i++) {
          const b = (sec.bar + i) * 4, late = i >= sec.bars - 2, last = i === sec.bars - 1;
          for (let s = 0; s < 16; s += late ? 2 : 4) {
            if (last && s >= 12) break;
            const pos = (i * 16 + s) / (sec.bars * 16);
            add(b + s / 4, late ? 2 : 4, Math.min(3, Math.floor(pos * 4.2)));
          }
        }
        continue;
      }
      // A A' A B over eight bars, again for longer sections; A' changes one note, B is another template
      const bank = MOTIFS[sec.kind] || MOTIFS.verse;
      const A = pick(bank);
      let B = pick(bank);
      if (bank.length > 1) while (B === A) B = pick(bank);
      const start = Math.floor(rnd() * 3), twist = Math.floor(rnd() * A.length), turn = rnd() < 0.5 ? 1 : -1;
      for (let u = 0; u * 2 < sec.bars; u++) {
        const kind = u % 4, m = kind === 3 ? B : A, b = (sec.bar + u * 2) * 4;
        // A phrase that would run past the section's end is cut at its bar line
        const room = Math.min(2, sec.bars - u * 2) * 16;
        let tone = start;
        m.forEach(([s, l, mv], i) => {
          if (s >= room) return;
          let step = mv;
          if (kind === 1 && i === twist) step = mv === 0 ? turn : -mv;
          tone += step;
          // Bounce off the outer lanes instead of sticking to them
          if (tone > 3) tone = 2; if (tone < 0) tone = 1;
          add(b + s / 4, Math.min(l, room - s), tone);
        });
      }
    }
    return hook;
  }

  // ---------- The backing, bar by bar ----------
  // Steps are sixteenths of a bar. Each style has its own hats, bass and stab rhythm in a drop; the kick is four
  // on the floor in every drop: that is the club
  const STYLES = {
    house:       { hat: [2, 6, 10, 14], shuffle: [3, 11],          bass: [2, 6, 10, 14],                  stab: [3, 6, 11, 14], bassLen: 1.5 },
    disco:       { hat: [2, 6, 10, 14], shuffle: [],               bass: [0, 2, 4, 6, 8, 10, 12, 14],     stab: [0, 6, 12],     bassLen: 1.5, octave: true },
    progressive: { hat: [2, 6, 10, 14], shuffle: [],               bass: [0, 8],                          stab: [0, 10],        bassLen: 7 },
    future:      { hat: [2, 6, 10, 14], shuffle: [7, 15],          bass: [0, 3, 6, 10, 12],               stab: [0, 3, 6, 12],  bassLen: 2 },
    electro:     { hat: [2, 6, 10, 14], shuffle: [],               bass: [0, 2, 3, 6, 8, 10, 11, 14],     stab: [2, 6, 10, 14], bassLen: 1.5 },
    trance:      { hat: [2, 6, 10, 14], shuffle: [1, 5, 9, 13],    bass: [1, 2, 3, 5, 6, 7, 9, 10, 11, 13, 14, 15], stab: [0, 6, 12], bassLen: 1 }
  };
  const KICK = [0, 4, 8, 12];

  function backing(song, bar, zone) {
    const out = [];
    if (bar < 0 || bar >= song.bars) return out;
    const sec = song.sectionAt(bar), kind = sec.kind, st = STYLES[song.style];
    const b0 = bar * 4, ch = song.chordAt(bar), inSec = bar - sec.bar, left = sec.bar + sec.bars - 1 - bar;
    const ev = (step, part, o) => out.push(Object.assign({ beat: b0 + step / 4, part, midi: 0, len: 0.25, vel: 1 }, o));
    if (bar === song.endBeat / 4) {
      // The END bar: one long chord of the tonic and a crash; the player's tap is its last sound
      const home = song.chordAt(song.homeBar);
      ev(0, 'stab', { midi: home.tones[0], chord: song.chordIndex(song.homeBar), len: 4, vel: 1 });
      ev(0, 'bass', { midi: home.root, len: 4, vel: 0.9 });
      ev(0, 'crash', { len: 4, vel: 0.9 });
      return out;
    }
    const drop = kind === 'drop', verse = kind === 'verse', build = kind === 'build', brk = kind === 'break', intro = kind === 'intro';
    // The pick-up: the last beat before a gate has air: the chords and the arpeggio leave, and where words are
    // more than a bar apart the kick drops out too while a short sweep rises into the word. The hats, the clap and
    // the bass carry on, so the beat never stops (a whole beat of silence every two bars sounded like a stutter
    // in the render's picture; nobody has listened to either version)
    const gateAt = song.gateBeats, breath = step => gateAt.has(b0 + (step - step % 4) / 4 + 1);
    const tight = song.slotPattern.length === 1 && song.slotPattern[0] <= 4;

    // Drums
    if (drop || verse || intro) {
      KICK.forEach(s => { if (!(breath(s) && !tight)) ev(s, 'kick', { vel: drop ? 1 : intro ? 0.7 : 0.85 }); });
    } else if (build) {
      // The kick thins out and stops: every beat, then beats 1 and 3, then nothing in the last bar
      if (left >= 2) KICK.forEach(s => ev(s, 'kick', { vel: 0.85 }));
      else if (left === 1) [0, 8].forEach(s => ev(s, 'kick', { vel: 0.8 }));
    } else if (brk && inSec === 0) ev(0, 'kick', { vel: 0.7 });
    if (drop || (verse && zone >= 1)) [4, 12].forEach(s => ev(s, 'clap', { vel: drop ? 0.9 : 0.6 }));
    if (build) {
      // Snare roll: eighths, then sixteenths that grow; the last beat is silent, so the drop has room to land
      const from = left === 0 ? 0 : left === 1 ? 0 : 16;
      for (let s = from; s < (left === 0 ? 12 : 16); s += left === 0 ? 1 : 2) {
        ev(s, 'snare', { vel: 0.35 + 0.5 * ((sec.bars - 1 - left) * 16 + s) / (sec.bars * 16) });
      }
    }
    if ((intro || verse || drop) && zone >= 1) {
      st.hat.forEach(s => ev(s, drop && zone >= 3 ? 'ohat' : 'hat', { vel: 0.7 }));
      if (drop && zone >= 2) st.shuffle.forEach(s => ev(s, 'hat', { vel: 0.4 }));
      if (drop && zone >= 3) [0, 4, 8, 12].forEach(s => ev(s, 'hat', { vel: 0.35 }));
    }
    if (drop && inSec === 0) { ev(0, 'crash', { len: 2, vel: 0.9 }); ev(0, 'impact', { len: 1, vel: 0.9 }); }
    else if (drop && inSec % 8 === 0 && zone >= 2) ev(0, 'crash', { len: 2, vel: 0.5 });

    // Bass: a COLD floor still has one (duller, see `vel`), so a player who misses often still hears a song
    const bv = zone === 0 ? 0.55 : 1;
    if (drop) {
      st.bass.forEach((s, i) => {
        const up = st.octave && i % 2 === 1 ? 12 : 0;
        ev(s, 'bass', { midi: ch.root + up, len: st.bassLen / 4, vel: bv * (s % 4 === 0 ? 1 : 0.85) });
      });
    } else if (verse) {
      [0, 8].forEach(s => ev(s, 'bass', { midi: ch.root, len: 1.75, vel: bv * 0.9 }));
    } else if (brk) {
      ev(0, 'bass', { midi: ch.root, len: 3.5, vel: bv * 0.6 });
    } else if (intro && left === 0) {
      [8, 12].forEach(s => ev(s, 'bass', { midi: ch.root, len: 0.75, vel: bv * 0.8 }));
    }

    // Chords
    const ci = song.chordIndex(bar);
    if (drop && zone >= 2) st.stab.forEach(s => { if (!breath(s)) ev(s, 'stab', { midi: ch.tones[0], chord: ci, len: 0.5, vel: s === 0 ? 1 : 0.8 }); });
    if ((verse && zone >= 2) || brk || build) ev(0, 'pad', { midi: ch.tones[0], chord: ci, len: build && left === 0 ? 3 : 4, vel: build ? 0.5 + 0.4 * (inSec / sec.bars) : 0.7 });
    if (drop && zone >= 3) [0, 2, 4, 6, 8, 10, 12, 14].forEach((s, i) => { if (!breath(s)) ev(s, 'arp', { midi: ch.tones[[0, 2, 1, 3][i % 4]] + 12, len: 0.25, vel: 0.5 }); });

    // Rises and falls
    if (build && left === 1) ev(0, 'riser', { len: 7, vel: 0.8 });
    if (!build && !tight) {
      for (let q = 0; q < 4; q++) if (gateAt.has(b0 + q + 1) && !(drop && inSec === 0 && q === 0)) ev(q * 4, 'sweep', { len: 1, vel: 0.5 });
    }
    return out;
  }

  // ---------- A song ----------
  function build(o) {
    const diff = SLOTS[o.diff] ? o.diff : 'EASY', mix = !!o.mix, words = Math.max(0, Math.floor(o.words) || 0);
    const trackId = String(o.trackId || ''), stage = mix ? 0 : Math.floor(o.stage) || 0;
    const tag = 'toybox-arcade|c' + V + '|' + trackId + '|' + (mix ? 'mix|' + (o.date || '') : stage);
    const seed = ARC.hash32(tag), rnd = ARC.rng(seed);
    const bpm = tempoOf(o.bpmSlot, diff), style = STYLE_OF[o.bpmSlot] || 'progressive';
    const introBars = mix ? 2 : 4;
    const { gates, endBeat } = gatesOf(words, diff, introBars);
    const endBar = endBeat / 4, bars = endBar + 1;

    // The key belongs to the pack (neighbouring packs differ), the chord loops and the tune to the stage
    const ki = ARC.hash32('key|' + trackId) % ROOTS.length;
    const key = { root: ROOTS[ki], name: NAMES[ki] + ' min', scale: SCALE.slice() };
    const la = Math.floor(rnd() * LOOPS.length), lb = (la + 1 + Math.floor(rnd() * (LOOPS.length - 1))) % LOOPS.length;
    const loops = [LOOPS[la].map(n => chordOf(key, n)), LOOPS[lb].map(n => chordOf(key, n))];
    const chords = loops[0].concat(loops[1]);

    const form = [{ kind: 'intro', bar: 0, bars: introBars }];
    let at = introBars;
    formOf(endBar - introBars).forEach(s => { form.push({ kind: s.kind, bar: at, bars: s.bars }); at += s.bars; });
    // The END bar belongs to the last section (a track that is all intro has no other)
    form[form.length - 1].bars += 1;

    const song = {
      v: V, seed, trackId, stage, diff, mix, bpm, key, style,
      introBars, bars, beats: bars * 4, slotPattern: SLOTS[diff].slice(),
      gates, endBeat, form, chords, hook: null, loop: null, homeBar: 0
    };
    song.sectionAt = bar => {
      for (let i = form.length - 1; i >= 0; i--) if (bar >= form[i].bar) return form[i];
      return form[0];
    };
    // One chord a bar; a DROP plays the second loop. The count restarts with each section, so every section opens
    // on its loop's first chord
    song.chordIndex = bar => { const s = song.sectionAt(bar); return (s.kind === 'drop' ? 4 : 0) + ((bar - s.bar) % 4 + 4) % 4; };
    song.chordAt = bar => chords[song.chordIndex(bar)];
    // A bar whose chord is the tonic's, for the END chord
    song.homeBar = (() => { for (let b = 0; b < bars; b++) if (song.chordAt(b).name === 'i') return b; return 0; })();

    const firstBeat = {};
    form.forEach(s => { if (s.kind === 'drop') firstBeat[s.bar * 4] = true; });
    gates.forEach(g => { g.drop = !!firstBeat[g.beat]; });
    song.gateBeats = new Set(gates.map(g => g.beat));

    // The tune, then air around every word: no note of the hook starts inside the beat before a gate (the
    // pick-up) nor on the gate itself (the word's own chord), nor from the beat before the END bar on
    const hook = composeHook(song, rnd).filter(n => {
      if (n.beat > endBeat - 1 - 1e-6) return false;
      for (const g of gates) { if (g.beat > n.beat + 1.5) break; if (n.beat > g.beat - 1 + 1e-6 && n.beat < g.beat + 0.5 - 1e-6) return false; }
      return true;
    });
    hook.forEach(n => { n.midi = song.chordAt(n.bar).tones[n.tone]; });
    hook.sort((a, b) => a.beat - b.beat);
    song.hook = hook;

    song.backing = (bar, zone) => backing(song, bar, Math.max(0, Math.min(3, zone | 0)));
    // What the lobby hears through the wall: the first eight bars of the first DROP (a short track: all of it)
    const d = form.find(s => s.kind === 'drop');
    song.loop = d && d.bars >= 8 ? { bar: d.bar, bars: 8 } : { bar: 0, bars: Math.max(1, endBar) };
    song.duration = (step = 0) => song.beats * 60 / (bpm * (1 + 0.04 * step));
    return song;
  }

  // A plain beat for the coach's steps: no tune of its own, gates and notes as the coach gives them
  function plain({ bars, gateBeats, diff }) {
    const song = build({ trackId: 'coach', stage: 0, words: 0, diff: diff || 'EASY', bpmSlot: 110 });
    const gates = (gateBeats || []).map((beat, i) => ({ k: i + 1, beat, slot: i ? beat - gateBeats[i - 1] : beat, drop: false }));
    const endBeat = bars * 4, form = [{ kind: 'verse', bar: 0, bars: bars + 1 }];
    Object.assign(song, { gates, endBeat, bars: bars + 1, beats: (bars + 1) * 4, form, hook: [], introBars: 0, coach: true,
      gateBeats: new Set(gateBeats || []), loop: { bar: 0, bars } });
    song.sectionAt = () => form[0];
    song.chordIndex = bar => ((bar % 4) + 4) % 4;
    song.chordAt = bar => song.chords[song.chordIndex(bar)];
    song.homeBar = 0;
    song.backing = (bar, zone) => backing(song, bar, Math.min(1, Math.max(0, zone | 0)));
    song.duration = () => song.beats * 60 / song.bpm;
    return song;
  }

  ARC.song = { V, TEMPO, tempoOf, CLUB_BPM, STYLE_OF, SLOTS, build, plain, formOf, gatesOf, mixWords };
})();
