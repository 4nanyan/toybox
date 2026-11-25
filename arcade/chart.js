// The chart of a stage at a difficulty (ARC.chart): which notes fall, cut from the song's own lead line, so every
// note the player hits is a note of the track. Pure, like song.js, and the same for the same stage every time:
// the hands can learn a stage; the words and the lane of the right answer are shuffled every run, so the answers
// cannot be learned by position.
// The rules here were learned on a phone held upright with two thumbs (owner's play tests, 2026-11-10 to 14):
// never more than two presses at once, nothing else while a long note is held, a full beat of air around every
// long note, and room to read before and after every word. check() states them all and must find nothing.
(() => {
  'use strict';
  const ARC = window.ARC;
  // (3: the notes run into a word and out of it, a character a stage, 2026-11-25; 2: denser above EASY, the FLICK
  // note back, more long and two-thumb notes)
  const V = 3;

  // Beats a note is on the road at note speed x1 (EASY at 118 BPM: 4.1 s, the pace the owner played and asked
  // to be no faster), and the timing windows either side of the beat in ms: PERFECT, GREAT, GOOD (the demo's)
  const TRAVEL = { EASY: 8, NORMAL: 6, HARD: 5, EXTREME: 4 };
  const WINDOWS = { EASY: [110, 180, 260], NORMAL: [90, 150, 230], HARD: [75, 125, 200], EXTREME: [60, 105, 170] };
  // Room around a word, in beats: no note earlier than FIRST after a gate (the new meaning is being read; on EASY
  // these are two whole beats, above it one) and none later than LAST before the next. Above EASY the notes run
  // into the word: the last one may fall half a beat before the gate, the distance any two presses of one thumb
  // keep, and the gate is the accent the phrase ends on (owner, 2026-11-25: the word stopped the flow; until then
  // a whole beat of air stood before every gate and a beat and a half after it on NORMAL). game.js gives a press
  // between such a note and the gate to the nearer of the two.
  // EASY's answer zone is the last ANSWER_ZONE beats before a gate: any tap there chooses an answer, so the last
  // note lies a whole beat before the zone opens and its timing window is over when the zone begins
  const FIRST = { EASY: 2, NORMAL: 1, HARD: 1, EXTREME: 1 };
  const LAST = { EASY: 3, NORMAL: 0.5, HARD: 0.5, EXTREME: 0.5 };
  const ANSWER_ZONE = 2;
  // Finest step a difficulty plays, in sixteenths: EASY whole beats, NORMAL and HARD eighths, EXTREME sixteenths
  // (only as pairs that alternate thumbs)
  const GRID = { EASY: 4, NORMAL: 2, HARD: 2, EXTREME: 1 };
  // THE table to thin or thicken a difficulty: notes per four beats of free room, by section. Tuned with
  // tools/check_charts.js against presses per second, answers included (medians over every stage). EASY stays at
  // about 0.6: it is where the words are judged, and no busier than the demo the owner played. Above it the game
  // was too easy (owner, 2026-11-25): NORMAL about 1.8 (was 1.4), HARD about 2.4 (1.8), EXTREME about 2.9 (2.3).
  // No standard exists for these numbers; they are a third more than what the owner called too easy, and this
  // table is where to change them. (Lowered once on 2026-11-25 with the room: the notes now run into a word, so
  // a slot has more room and the same table would have meant more presses; and again when holes longer than a
  // beat began to be filled.)
  const DENSITY = {
    EASY:    { intro: 1,    verse: 1.2,  build: 1.4,  drop: 1.6,  break: 0.9 },
    NORMAL:  { intro: 2.1,  verse: 2.8,  build: 3.1,  drop: 3.7,  break: 1.8 },
    HARD:    { intro: 2.8,  verse: 3.3,  build: 3.6,  drop: 4.1,  break: 2.1 },
    EXTREME: { intro: 3.9,  verse: 4.4,  build: 4.6,  drop: 5.1,  break: 3.5 }
  };
  // Long notes and two-thumb notes, as chances per slot (per accent for DOUBLE, per single tap for FLICK). A long
  // note empties its slot (nothing else may fall near it), so a word every bar (EXTREME) leaves room for few.
  // FLICK (a tap with an arrow: press the lane and slide the thumb up): the shares the demo had, 14 % of single
  // taps on NORMAL and HARD and 18 % on EXTREME, none on EASY
  const LONG = {
    EASY:    { hold: 0,    fade: 0,    pair: 0,    double: 0,    flick: 0 },
    NORMAL:  { hold: 0.42, fade: 0,    pair: 0,    double: 0,    flick: 0.14 },
    HARD:    { hold: 0.3,  fade: 0.25, pair: 0,    double: 0.45, flick: 0.14 },
    EXTREME: { hold: 0.14, fade: 0.16, pair: 0.35, double: 0.65, flick: 0.18 }
  };
  // The character of a stage: what its hands do most. Each scales the chances above (a share never passes 0.9), so
  // one stage of a pack is the one with the long notes, the next the one with the flicks. A stage takes the next
  // character of its pack's turn; EASY has only WIDE notes and is not touched
  const CHARACTERS = [
    { id: 'even',   hold: 1,    fade: 1,   pair: 1,   double: 1,   flick: 1 },
    { id: 'long',   hold: 1.7,  fade: 1.7, pair: 1.4, double: 0.6, flick: 0.5 },
    { id: 'flick',  hold: 0.6,  fade: 0.6, pair: 0.7, double: 0.8, flick: 2.2 },
    { id: 'double', hold: 0.6,  fade: 0.8, pair: 1,   double: 1.7, flick: 0.6 },
    { id: 'taps',   hold: 0.35, fade: 0.4, pair: 0.5, double: 1,   flick: 1 }
  ];
  function characterOf(song) {
    const r = ARC.rng(ARC.hash32('character|' + song.trackId)), a = CHARACTERS.slice();
    for (let i = a.length - 1; i > 0; i--) { const k = Math.floor(r() * (i + 1)); [a[i], a[k]] = [a[k], a[i]]; }
    return a[(song.mix ? ARC.hash32('mix|' + song.trackId) : Math.max(0, song.stage - 1)) % a.length];
  }
  // A flick takes the thumb up and back: its lane is free a beat either side (the demo's rule), its thumb has no
  // other note a sixteenth away, it is never one of two notes at once, and two flicks are a beat apart or more
  const FLICK_LANE = 1, FLICK_DECK = 0.25, FLICK_GAP = 1;
  const deckOf = lane => (lane < 2 ? 0 : 1);
  const near = (a, b) => Math.abs(a - b) < 1e-6;
  const judgementsOf = n => (n.type === 'hold' || n.type === 'fade' ? 2 : 1);
  // Whether a note has the room a FLICK needs among the others (lane, thumb, nothing at the same time) and before
  // the next word (the answer may be in its lane: a beat, as for a note of its lane)
  function flickOk(n, notes, gates) {
    if (gates && gates.some(g => g.beat > n.beat - 1e-6 && g.beat - n.beat < FLICK_LANE - 1e-6)) return false;
    for (const m of notes) {
      if (m === n || m.out || m.type === 'end') continue;
      const d = Math.abs(m.beat - n.beat), endsAt = m.beat + (m.len || 0);
      if (d < 1e-6) return false;
      if (m.lane === n.lane && d < FLICK_LANE - 1e-6) return false;
      if (m.deck === n.deck && d < FLICK_DECK + 1e-6) return false;
      // (a long note still held when the flick comes, in any lane: the air rule keeps these apart already)
      if (m.len > 0 && m.beat < n.beat && endsAt > n.beat - 1e-6) return false;
    }
    return true;
  }

  function build(song, opts) {
    const o = opts || {}, diff = song.diff;
    const tag = 'toybox-arcade|c' + V + '|' + song.trackId + '|' + (song.mix ? 'mix' : song.stage) + '|' + diff
      + (o.seedMode === 'run' ? '|run' + (o.runSeed || 0) : '');
    const rnd = ARC.rng(ARC.hash32(tag));
    const grid = GRID[diff], dens = DENSITY[diff], ch = characterOf(song), long = {};
    Object.keys(LONG[diff]).forEach(k => { long[k] = Math.min(0.9, LONG[diff][k] * ch[k]); });
    const gates = song.gates, endBeat = song.endBeat;
    const picked = [];

    // Slot by slot: the stretch before each gate, and the tail from the last gate to the END bar
    const edges = [0].concat(gates.map(g => g.beat));
    const slots = [];
    for (let i = 1; i < edges.length; i++) slots.push({ from: i === 1 ? Math.max(0, edges[1] - 8) : edges[i - 1], to: edges[i], first: i === 1 });
    for (const sl of slots) {
      const lo = sl.first ? sl.from : sl.from + FIRST[diff], hi = sl.to - LAST[diff];
      if (hi < lo) continue;
      const sec = song.sectionAt(Math.floor(Math.max(lo, 0) / 4));
      const want = (dens[sec.kind] || dens.verse) * (hi - lo + 1) / 4;
      // Candidates: the hook's notes in the room, on this difficulty's grid
      const cand = [];
      song.hook.forEach((h, idx) => {
        if (h.beat < lo - 1e-6 || h.beat > hi + 1e-6) return;
        const s16 = Math.round(h.beat * 4);
        if (s16 % grid !== 0) return;
        cand.push({ h, idx, s16, r: rnd() });
      });
      // The tune's long notes first (they are the HOLDs), then the run into the word (song.js: lead), then the
      // notes of the stage's own figure in their order (song.js, motifOf: pri), so the hands play that figure and
      // play it again in every repeat. A note without a place in a figure (a build's) goes by its beat's strength
      const first = c => (c.h.len >= 1 && c.s16 % 4 === 0 ? 0 : c.h.lead ? 0.5 : c.h.pri != null ? 1 + c.h.pri / 64 : 1 + c.h.rank);
      cand.sort((a, b) => first(a) - first(b) || a.r - b.r);
      let n = Math.floor(want) + (rnd() < want - Math.floor(want) ? 1 : 0);
      n = Math.min(n, cand.length);
      const take = cand.slice(0, n);
      // HARD and EXTREME play streams: inside a slot no two presses lie more than a beat apart where the tune has a
      // note to put between them (the words at both ends count as presses). The figure keeps its accents; a hole
      // takes the best of the notes left out. (Without this a stage whose figure leans off the beat had holes of a
      // beat and a half, and the longest run of presses fell from 28 beats to 17 on HARD and from 52 to 20 on
      // EXTREME, measured.) NORMAL breathes with its figure: a beat and a half (a 3 + 3 + 2 stays what it is)
      const hole = { NORMAL: 1.5, HARD: 1, EXTREME: 1 }[diff];
      if (hole) {
        for (let guard = 0; guard < 64; guard++) {
          const at = take.map(c => c.h.beat).concat(sl.first ? [] : [sl.from], [sl.to]).sort((x, y) => x - y);
          let best = null;
          for (let i = 1; i < at.length && !best; i++) {
            if (at[i] - at[i - 1] <= hole + 1e-6) continue;
            for (const c of cand) {
              if (take.includes(c) || c.s16 % 2 !== 0 || c.h.beat <= at[i - 1] + 1e-6 || c.h.beat >= at[i] - 1e-6) continue;
              if (!best || first(c) < first(best)) best = c;
            }
          }
          if (!best) break;
          take.push(best);
        }
      }
      // A sixteenth off the eighth grid (EXTREME) only counts as the second of a pair: its neighbour must be in
      take.filter(c => c.s16 % 2 !== 0).forEach(c => {
        if (!take.some(x => x.s16 === c.s16 - 1)) { const nb = cand.find(x => x.s16 === c.s16 - 1); if (nb) take.push(nb); else c.cut = true; }
      });
      take.filter(c => !c.cut).forEach(c => picked.push({ c, sl, sec }));
    }
    picked.sort((a, b) => a.c.h.beat - b.c.h.beat);
    // (a neighbour pulled in for a pair may be there twice)
    const seen = new Set();
    const plan = picked.filter(p => (seen.has(p.c.idx) ? false : (seen.add(p.c.idx), true)));

    // From hook notes to notes: lane = chord tone; EASY: the deck alone (a WIDE note, either lane of that thumb)
    let notes = plan.map(p => {
      const h = p.c.h;
      return { id: 0, beat: h.beat, type: diff === 'EASY' ? 'wide' : 'tap', lane: diff === 'EASY' ? deckOf(h.tone) * 2 : h.tone, deck: deckOf(h.tone),
        len: 0, path: null, pair: -1, midi: h.midi, tone: h.tone, hook: p.c.idx, hlen: h.len, sec: p.sec.kind, slot: p.sl };
    });

    // Long notes: one for every eight beats of a slot at most (a slot is the stretch from one word to the next, 4
    // to 16 beats long), where the tune itself holds a note (a beat or longer)
    if (long.hold || long.fade) {
      const bySlot = new Map();
      notes.forEach(n => { if (!bySlot.has(n.slot)) bySlot.set(n.slot, []); bySlot.get(n.slot).push(n); });
      bySlot.forEach((list, sl) => {
        // (a long note ends a whole beat before the gate: its own air, rule 2 below)
        const lastBeat = sl.to - Math.max(1, LAST[diff]), made = [];
        for (let turn = Math.max(1, Math.round((sl.to - sl.from) / 8)); turn > 0; turn--) {
          const roll = rnd(), kind = roll < long.fade ? 'fade' : roll < long.fade + long.hold ? 'hold' : '';
          if (!kind) continue;
          // (a HOLD where the tune itself holds a note; a FADE from any note on a beat: its pitch glides on. Two
          // long notes of a slot keep three beats between their starts or more)
          const longs = list.filter(n => n.type === 'tap' && (kind === 'fade' || n.hlen >= 1) && near(n.beat, Math.round(n.beat)) && n.beat >= sl.from + 2 - 1e-6
            && !made.some(b => Math.abs(b - n.beat) < 4 - 1e-6));
          if (!longs.length) continue;
          const n = longs[Math.floor(rnd() * longs.length)];
          if (kind === 'fade') {
            // The crossfader: it starts in an inner lane (a swipe from the screen's edge is the browser's "back"),
            // moves one lane a beat; HARD one step outward, EXTREME one or two steps and may cross the middle
            const from = n.lane === 0 ? 1 : n.lane === 3 ? 2 : n.lane;
            let dir = from === 1 ? -1 : 1;
            if (diff === 'EXTREME' && rnd() < 0.5) dir = -dir;
            const path = [from, from + dir];
            if (diff === 'EXTREME' && rnd() < 0.4 && from + 2 * dir >= 0 && from + 2 * dir <= 3) path.push(from + 2 * dir);
            while (path.length > 1 && n.beat + path.length > lastBeat + 1e-6) path.pop();
            if (path.length > 1) { n.type = 'fade'; n.lane = from; n.deck = deckOf(from); n.path = path; n.len = path.length; }
          }
          if (n.type === 'tap' && n.hlen >= 1) {
            const len = diff !== 'NORMAL' && n.hlen >= 2 && rnd() < 0.4 ? 2 : 1;
            if (n.beat + len <= lastBeat + 1e-6) { n.type = 'hold'; n.len = len; }
            else if (n.beat + 1 <= lastBeat + 1e-6) { n.type = 'hold'; n.len = 1; }
          }
          if (n.len > 0) made.push(n.beat);
        }
      });
    }

    // Two thumbs at once, on the accents of a DROP: the other deck's mirror lane plays its own chord tone
    if (long.double) {
      const extra = [];
      notes.forEach(n => {
        // (in a DROP, and in a VERSE at half the rate)
        const rate = n.sec === 'drop' ? long.double : n.sec === 'verse' ? long.double / 2 : 0;
        if (n.type !== 'tap' || !near(n.beat, Math.round(n.beat)) || rnd() >= rate) return;
        const lane = 3 - n.lane;
        extra.push({ id: 0, beat: n.beat, type: 'tap', lane, deck: deckOf(lane), len: 0, path: null, pair: -2, midi: song.chordAt(Math.floor(n.beat / 4)).tones[lane],
          tone: lane, hook: -1, hlen: 0, sec: n.sec, slot: n.slot, twin: n });
      });
      extra.forEach(e => { e.twin.pair = -2; e.twin.twin = e; notes.push(e); });
    }
    // A pair of long notes, one per thumb: the same start and the same end (EXTREME)
    if (long.pair) {
      const extra = [];
      notes.forEach(n => {
        if (n.type !== 'hold' || rnd() >= long.pair) return;
        const lane = 3 - n.lane;
        extra.push({ id: 0, beat: n.beat, type: 'hold', lane, deck: deckOf(lane), len: n.len, path: null, pair: -2, midi: song.chordAt(Math.floor(n.beat / 4)).tones[lane],
          tone: lane, hook: -1, hlen: n.len, sec: n.sec, slot: n.slot, twin: n });
      });
      extra.forEach(e => { e.twin.pair = -2; e.twin.twin = e; notes.push(e); });
    }
    notes.sort((a, b) => a.beat - b.beat || a.lane - b.lane);

    // ---------- The rules, enforced by taking notes out (never by moving a gate) ----------
    const endOf = n => n.beat + n.len;
    const isLong = n => n.type === 'hold' || n.type === 'fade';
    const drop = n => { n.out = true; if (n.twin && !n.twin.out) { n.twin.pair = -1; n.twin.twin = null; } };
    // 1. Air around every long note: a full beat before and after, in every lane; only its twin may share it
    const longs = notes.filter(isLong);
    longs.forEach(L => {
      if (L.out) return;
      notes.forEach(n => {
        if (n === L || n.out || n === L.twin) return;
        if (n.beat > L.beat - 1 - 1e-6 && n.beat < endOf(L) + 1 - 1e-6 && endOf(n) > L.beat - 1 + 1e-6) {
          // Two long notes in each other's air: the earlier stays
          if (isLong(n) && n.beat < L.beat) return;
          drop(n);
        }
      });
    });
    // 2. A long note needs its own room: a beat clear of the gates on both sides (the END bar counts as one)
    const walls = gates.map(g => g.beat).concat([endBeat]);
    notes.forEach(n => {
      if (n.out || !isLong(n)) return;
      if (walls.some(w => w > n.beat - 1 - 1e-6 && w < endOf(n) + 1 - 1e-6)) { n.type = 'tap'; n.len = 0; n.path = null; if (n.twin) drop(n.twin); }
    });
    // 3. The same lane (EASY: the same deck) not twice within half a beat; sixteenth pairs alternate thumbs;
    //    never more than two presses at once
    let live = notes.filter(n => !n.out);
    for (let i = 0; i < live.length; i++) {
      const n = live[i];
      if (n.out) continue;
      for (let j = i + 1; j < live.length && live[j].beat < n.beat + 0.5 - 1e-6; j++) {
        const m = live[j];
        if (m.out) continue;
        const same = diff === 'EASY' ? m.deck === n.deck : m.lane === n.lane;
        if (near(m.beat, n.beat)) { if (m !== n.twin || same) drop(m); continue; }
        if (same || (m.beat - n.beat < 0.5 - 1e-6 && m.deck === n.deck)) drop(m);
      }
    }
    live = notes.filter(n => !n.out);
    // FLICK: the share of the single taps, taken by lot from those where the thumb has the room (flickOk states
    // the rule; check() states it again)
    if (long.flick) {
      const single = live.filter(n => n.type === 'tap' && !(n.twin && !n.twin.out));
      const pool = single.filter(n => flickOk(n, live, gates)).map(n => ({ n, r: rnd() })).sort((x, y) => x.r - y.r);
      const made = [];
      let want = Math.round(single.length * long.flick);
      for (const { n } of pool) {
        if (want <= 0) break;
        if (made.some(b => Math.abs(b - n.beat) < FLICK_GAP - 1e-6)) continue;
        n.type = 'flick'; made.push(n.beat); want--;
      }
    }
    live.push({ id: 0, beat: endBeat, type: 'end', lane: 0, deck: 0, len: 0, path: null, pair: -1, midi: song.chordAt(song.homeBar).tones[0], tone: 0, hook: -1 });
    live.forEach((n, i) => { n.id = i; });
    live.forEach(n => { if (n.twin && !n.twin.out) n.pair = n.twin.id; else n.pair = -1; });
    const hookIdx = [];
    const out = live.map(n => {
      if (n.hook >= 0) hookIdx.push(n.hook);
      return { id: n.id, beat: n.beat, type: n.type, lane: n.lane, deck: n.deck, len: n.len, path: n.path, pair: n.pair, midi: n.midi, tone: n.tone };
    });

    let weight = gates.length * 4, judgements = gates.length;
    const byType = {}, bySection = {};
    out.forEach(n => { weight += judgementsOf(n); judgements += judgementsOf(n); byType[n.type] = (byType[n.type] || 0) + 1; });
    live.forEach(n => { if (n.sec) bySection[n.sec] = (bySection[n.sec] || 0) + 1; });
    const presses = out.length + gates.length;
    return { v: V, diff, travel: TRAVEL[diff], win: WINDOWS[diff].slice(), notes: out, gates, endBeat, hookIdx,
      weight, judgements, presses, character: ch.id, stats: { perSecond: presses / song.duration(), byType, bySection } };
  }

  // Every rule of the design, stated again from the outside: [] when the chart is clean
  function check(chart, song) {
    const bad = [], diff = chart.diff, notes = chart.notes, gates = chart.gates;
    const say = (rule, n, why) => bad.push(`rule ${rule}: ${why} (note ${n ? n.id : '-'} ${n ? n.type : ''} at beat ${n ? n.beat : '-'})`);
    const endOf = n => n.beat + n.len, isLong = n => n.type === 'hold' || n.type === 'fade';
    const body = notes.filter(n => n.type !== 'end');
    const end = notes.filter(n => n.type === 'end');
    if (end.length !== 1 || !near(end[0].beat, song.endBeat) || song.endBeat % 4 !== 0) say(0, end[0], 'one END bar on a downbeat');
    body.forEach((n, i) => {
      if (i && body[i - 1].beat > n.beat + 1e-6) say(0, n, 'notes sorted by beat');
      // 7. grid
      const s16 = n.beat * 4;
      if (!near(s16, Math.round(s16)) || Math.round(s16) % GRID[diff] !== 0) say(7, n, 'off the grid');
      // types allowed
      const ok = { EASY: ['wide'], NORMAL: ['tap', 'hold', 'flick'], HARD: ['tap', 'hold', 'fade', 'flick'], EXTREME: ['tap', 'hold', 'fade', 'flick'] }[diff];
      if (!ok.includes(n.type)) say(3, n, 'type not played on ' + diff);
      if (n.lane < 0 || n.lane > 3 || n.deck !== (n.lane < 2 ? 0 : 1)) say(0, n, 'lane and deck');
      // 4. distances from gates
      const prev = gates.filter(g => g.beat <= n.beat + 1e-6).pop(), next = gates.find(g => g.beat > n.beat + 1e-6);
      if (prev && n.beat < prev.beat + FIRST[diff] - 1e-6) say(4, n, 'too soon after a gate');
      if (next && endOf(n) > next.beat - LAST[diff] + 1e-6) say(4, n, 'too close before a gate');
      if (endOf(n) > song.endBeat - 1 + 1e-6) say(4, n, 'too close to the END bar');
      // 6. fades
      if (n.type === 'fade') {
        if (!n.path || n.path.length < 2 || n.len !== n.path.length) say(6, n, 'a beat per lane');
        else {
          if (n.path[0] !== 1 && n.path[0] !== 2) say(6, n, 'starts in an inner lane');
          for (let k = 1; k < n.path.length; k++) if (Math.abs(n.path[k] - n.path[k - 1]) !== 1) say(6, n, 'one lane at a time');
          if (diff === 'HARD' && (n.path.length !== 2 || (n.path[0] === 1 ? n.path[1] !== 0 : n.path[1] !== 3))) say(6, n, 'HARD: one step outward');
          if (n.path.length > 3) say(6, n, 'at most two steps');
        }
      }
      if (n.type === 'hold' && !(n.len >= 1)) say(3, n, 'a hold is a beat or longer');
      // 8. flicks
      if (n.type === 'flick') {
        if (n.pair !== -1 || n.len) say(8, n, 'a flick is a single short note');
        if (!flickOk(n, body, gates)) say(8, n, 'a flick needs its lane free a beat either side, its thumb a sixteenth, and a beat before a word');
        const other = body.find(m => m !== n && m.type === 'flick' && Math.abs(m.beat - n.beat) < FLICK_GAP - 1e-6);
        if (other) say(8, n, 'two flicks within a beat');
      }
    });
    // 1, 2, 3, 5: against every other note
    for (let i = 0; i < body.length; i++) {
      const n = body[i];
      let together = 1;
      for (let j = i + 1; j < body.length; j++) {
        const m = body[j];
        if (m.beat > endOf(n) + 1 + 1e-6 && m.beat > n.beat + 1) break;
        const twins = n.pair === m.id && m.pair === n.id;
        if (near(m.beat, n.beat)) {
          together++;
          if (!twins) say(1, m, 'two notes at once that are not a pair');
          else if (m.deck === n.deck) say(1, m, 'a pair is one note per deck');
          else if (isLong(n) !== isLong(m) || n.len !== m.len) say(2, m, 'a pair of long notes starts and ends together');
          else if (isLong(n) && diff !== 'EXTREME') say(2, m, 'hold pairs on EXTREME only');
          else if (!isLong(n) && diff !== 'HARD' && diff !== 'EXTREME') say(1, m, 'DOUBLE from HARD');
        }
        if (together > 2) say(1, m, 'more than two presses at once');
        if (twins) continue;
        // 2 and 3: nothing inside a long note or its beat of air, in any lane
        if (isLong(n) && m.beat < endOf(n) + 1 - 1e-6) say(3, m, 'inside the air of a long note');
        if (isLong(m) && endOf(n) > m.beat - 1 + 1e-6 && n.beat < m.beat) say(3, n, 'inside the air before a long note');
        // 5: the same lane within half a beat; sixteenth pairs alternate decks
        const same = diff === 'EASY' ? m.deck === n.deck : m.lane === n.lane;
        if (m.beat - n.beat < 0.5 - 1e-6 && !near(m.beat, n.beat)) {
          if (same) say(5, m, 'the same lane within half a beat');
          if (m.deck === n.deck) say(5, m, 'a sixteenth pair on one thumb');
        }
      }
    }
    // long notes against gates (3: the gates and the END bar count)
    body.filter(isLong).forEach(n => {
      gates.forEach(g => { if (g.beat > n.beat - 1 - 1e-6 && g.beat < endOf(n) + 1 - 1e-6) say(3, n, 'a gate inside the air of a long note'); });
    });
    // weights
    let w = gates.length * 4, j = gates.length;
    notes.forEach(n => { w += judgementsOf(n); j += judgementsOf(n); });
    if (w !== chart.weight || j !== chart.judgements) say(0, null, 'weight and judgements');
    return bad;
  }

  // The coach's two played steps (and nothing else: other note kinds get a line of text in their first round):
  // a tiny plain beat with a few notes. script: the text keys the game shows in the prompt
  function coach(step) {
    const mk = (beat, type, lane) => ({ id: 0, beat, type, lane, deck: deckOf(lane), len: 0, path: null, pair: -1, midi: 60 + [0, 3, 7, 12][lane], tone: lane });
    let song, notes, script;
    if (step === 'word') {
      // Three gates with digit questions, one a bar (a digit is read at a glance): 10 s at 120 BPM
      song = ARC.song.plain({ bars: 5, gateBeats: [8, 12, 16], diff: 'EASY' });
      notes = [];
      script = [{ beat: 0, key: 'gmCoachWord' }];
    } else {
      // Six wide notes, left and right in turn, one a beat: the hands find the beat (6 s at 120 BPM)
      song = ARC.song.plain({ bars: 3, gateBeats: [], diff: 'EASY' });
      notes = [4, 5, 6, 7, 8, 9].map((b, i) => Object.assign(mk(b, 'wide', i % 2 ? 2 : 0), {}));
      script = [{ beat: 0, key: 'gmCoachTap' }];
    }
    notes.push(Object.assign(mk(song.endBeat, 'end', 0), {}));
    notes.forEach((n, i) => { n.id = i; });
    const gates = song.gates;
    const chart = { v: V, diff: 'EASY', travel: TRAVEL.EASY, win: WINDOWS.EASY.slice(), notes, gates, endBeat: song.endBeat, hookIdx: [],
      weight: gates.length * 4 + notes.length, judgements: gates.length + notes.length, presses: gates.length + notes.length,
      stats: { perSecond: 0, byType: {}, bySection: {} }, coach: step };
    return { song, chart, script };
  }

  ARC.chart = { V, TRAVEL, WINDOWS, FIRST, LAST, ANSWER_ZONE, GRID, DENSITY, LONG, CHARACTERS, characterOf, build, check, coach, flickOk };
})();
