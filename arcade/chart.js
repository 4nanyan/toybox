// The chart of a stage at a difficulty (ARC.chart): which notes fall, cut from the song's own lead line, so every
// note the player hits is a note of the track. Pure, like song.js, and the same for the same stage every time:
// the hands can learn a stage; the words and the lane of the right answer are shuffled every run, so the answers
// cannot be learned by position.
// The rules here were learned on a phone held upright with two thumbs (owner's play tests, 2026-11-10 to 14):
// never more than two contacts at once (a held long note counts as one), a full beat of air around a long note for
// the thumb that holds it, and room to read before and after every word. Since 2026-11-17 (owner) the other thumb
// may play under a long note (HARD, EXTREME): single taps in the lanes it reaches without crossing the held note,
// half a beat clear of the head and of the end. check() states them all and must find nothing.
(() => {
  'use strict';
  const ARC = window.ARC;
  const V = 1;

  // Beats a note is on the road at note speed x1: EASY 8 (at 118 BPM 4.1 s, the pace the owner played and asked to
  // be no faster), above it the demo's RUSH_FALL (5, 5, 4). Timing windows either side of the beat in ms: PERFECT,
  // GREAT, GOOD; EASY the demo's, each other difficulty the demo's of the difficulty above it, EXTREME D4DJ's
  const TRAVEL = { EASY: 8, NORMAL: 5, HARD: 5, EXTREME: 4 };
  const WINDOWS = { EASY: [110, 180, 260], NORMAL: [75, 125, 200], HARD: [60, 105, 170], EXTREME: [50, 100, 150] };
  // Room around a word, in beats: no note earlier than FIRST after a gate (the question is being read; on EASY
  // these are two whole beats) and none later than LAST before the next (above EASY: one beat of air).
  // EASY's answer zone is the last ANSWER_ZONE beats before a gate: any tap there chooses an answer, so the last
  // note lies a whole beat before the zone opens and its timing window is over when the zone begins
  const FIRST = { EASY: 2, NORMAL: 1.5, HARD: 1, EXTREME: 1 };
  const LAST = { EASY: 3, NORMAL: 1, HARD: 1, EXTREME: 1 };
  const ANSWER_ZONE = 2;
  // Beats the answer stays up after a word before the next word comes on (game.js reads them): half a beat when
  // right, longer when wrong, so the right word can be read (two beats on EASY, one above; the demo showed it for
  // half a second). A word is on screen for its slot less these (tools/check_charts.js measures it)
  const HOLD_OK = 0.5, HOLD_MISS = { EASY: 2, NORMAL: 1, HARD: 1, EXTREME: 1 };
  // Finest step a difficulty plays, in sixteenths: EASY whole beats, NORMAL and HARD eighths, EXTREME sixteenths
  // (only as pairs that alternate thumbs)
  const GRID = { EASY: 4, NORMAL: 2, HARD: 2, EXTREME: 1 };
  // THE table to thin or thicken a difficulty: notes per four beats of free room, by section. Tuned with
  // tools/check_charts.js against presses per second, answers included (medians over every stage; TARGET there):
  // EASY about 0.6 (no busier than the demo the owner played), NORMAL 1.4, HARD 2.1, EXTREME 2.9 (EXTREME takes
  // every note of the tune)
  const DENSITY = {
    EASY:    { intro: 1,   verse: 1.2, build: 1.4, drop: 1.6, break: 0.9 },
    NORMAL:  { intro: 2,   verse: 2.9, build: 3.3, drop: 3.9, break: 1.8 },
    HARD:    { intro: 4,   verse: 4.5, build: 5,   drop: 6,   break: 3 },
    EXTREME: { intro: 4,   verse: 8,   build: 9,   drop: 10,  break: 4 }
  };
  // Long notes and two-thumb notes, as chances per slot (DOUBLE: per tap on a whole beat, HARD in a DROP, EXTREME
  // everywhere; PAIR: per HOLD). Tuned with tools/check_charts.js against TARGET, as DENSITY is (no standard exists)
  const LONG = {
    EASY:    { hold: 0,    fade: 0,    pair: 0,   double: 0 },
    NORMAL:  { hold: 0.3,  fade: 0,    pair: 0,   double: 0 },
    HARD:    { hold: 0.25, fade: 0.35, pair: 0,   double: 0.18 },
    EXTREME: { hold: 0.1,  fade: 0.75, pair: 0.3, double: 0.6 }
  };
  const deckOf = lane => (lane < 2 ? 0 : 1);
  // Lane of each chord tone. EXTREME deals the tones to the thumbs in turn (even tones left, odd right; tones 0 and
  // 3 in the inner lanes, 2 and 1 in the outer): a step to the next chord tone up or down changes thumbs and jumps
  // two lanes or more (91% of the tune's steps, measured over every stage)
  const LANE_OF = { NORMAL: [0, 1, 2, 3], HARD: [0, 1, 2, 3], EXTREME: [1, 3, 0, 2] };
  // The chord tone a lane sounds (LANE_OF turned round; EASY and the coach: the lane itself). A note added in a lane
  // (the twin of a DOUBLE, the other half of a HOLD pair, a tap of the fill) sounds it, and a FADE glides to it
  // (deck.js bend): on EXTREME as on HARD, where a lane is its tone, a DOUBLE is two chord tones and a FADE's pitch
  // follows its lanes
  const TONE_OF = {};
  Object.keys(LANE_OF).forEach(d => { TONE_OF[d] = [0, 1, 2, 3].map(l => LANE_OF[d].indexOf(l)); });
  const toneOf = (diff, lane) => (TONE_OF[diff] ? TONE_OF[diff][lane] : lane);
  // Under a long note the other thumb plays single taps no finer than this (beats): eighths, the finest step HARD
  // plays (GRID); sixteenths come only as pairs that alternate thumbs (rule 3), and under a long note one thumb is free
  const UNDER = { HARD: 0.5, EXTREME: 0.5 };
  // Beats the other thumb keeps clear either side of a long note's head and of its end (HARD, EXTREME): half a beat,
  // the shortest gap one thumb ever gets (rule 3)
  const AIR = 0.5;
  // EXTREME: the free thumb fills every UNDER step under a long note with a chord tone
  const FILL = { EXTREME: true };
  // The tune passed to the other thumb under a long note keeps its notes on whole beats only (a choice, no standard:
  // the tune keeps its strong beats when it moves to the other thumb)
  const PASS_STEP = 1;
  // The other thumb's lanes while L is held: its own deck, outside every lane L covers (no crossing)
  const reachOf = L => { const c = L.path || [L.lane], lo = Math.min.apply(null, c), hi = Math.max.apply(null, c);
    return L.deck === 0 ? [2, 3].filter(l => l > hi) : [0, 1].filter(l => l < lo); };
  const near = (a, b) => Math.abs(a - b) < 1e-6;
  const judgementsOf = n => (n.type === 'hold' || n.type === 'fade' ? 2 : 1);

  function build(song, opts) {
    const o = opts || {}, diff = song.diff;
    const tag = 'toybox-arcade|c' + V + '|' + song.trackId + '|' + (song.mix ? 'mix' : song.stage) + '|' + diff
      + (o.seedMode === 'run' ? '|run' + (o.runSeed || 0) : '');
    const rnd = ARC.rng(ARC.hash32(tag));
    const grid = GRID[diff], long = LONG[diff], dens = DENSITY[diff];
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
      // The strongest beats first; the rest by lot, so two stages of a pack never thin the same way
      cand.sort((a, b) => a.h.rank - b.h.rank || a.r - b.r);
      let n = Math.floor(want) + (rnd() < want - Math.floor(want) ? 1 : 0);
      n = Math.min(n, cand.length);
      const take = cand.slice(0, n);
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

    // From hook notes to notes: lane = chord tone (EXTREME: LANE_OF, the thumbs in turn); EASY: the deck alone (a
    // WIDE note, either lane of that thumb)
    let notes = plan.map(p => {
      const h = p.c.h;
      const ln = diff === 'EASY' ? deckOf(h.tone) * 2 : LANE_OF[diff][h.tone];
      return { id: 0, beat: h.beat, type: diff === 'EASY' ? 'wide' : 'tap', lane: ln, deck: deckOf(ln),
        len: 0, path: null, pair: -1, midi: h.midi, tone: h.tone, hook: p.c.idx, hlen: h.len, sec: p.sec.kind, slot: p.sl };
    });

    // Long notes: one per slot at most (NORMAL where the tune itself holds a note a beat or longer, above it on any
    // note of the tune on a whole beat)
    if (long.hold || long.fade) {
      const bySlot = new Map();
      notes.forEach(n => { if (!bySlot.has(n.slot)) bySlot.set(n.slot, []); bySlot.get(n.slot).push(n); });
      bySlot.forEach((list, sl) => {
        const roll = rnd(), kind = roll < long.fade ? 'fade' : roll < long.fade + long.hold ? 'hold' : '';
        if (!kind) return;
        const lastBeat = sl.to - LAST[diff];
        // (NORMAL: where the tune itself holds a note a beat or longer; above: any note of the tune on a beat, held
        // as a pedal; only where the kind fits before the next word)
        const longs = list.filter(n => near(n.beat, Math.round(n.beat)) && (diff !== 'NORMAL' || n.hlen >= 1) && n.beat + (kind === 'fade' ? 2 : 1) <= lastBeat + 1e-6);
        if (!longs.length) return;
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
        if (n.type === 'tap') {
          const len = diff !== 'NORMAL' && rnd() < 0.4 ? 2 : 1;
          if (n.beat + len <= lastBeat + 1e-6) { n.type = 'hold'; n.len = len; }
          else if (n.beat + 1 <= lastBeat + 1e-6) { n.type = 'hold'; n.len = 1; }
        }
      });
    }

    // Two thumbs at once, on whole beats: the other deck plays its own chord tone (HARD: the mirror lane, in a DROP
    // only; EXTREME: two lanes over, in every section)
    if (long.double) {
      const extra = [];
      notes.forEach(n => {
        const rate = n.sec === 'drop' || diff === 'EXTREME' ? long.double : 0;
        if (n.type !== 'tap' || !near(n.beat, Math.round(n.beat)) || rnd() >= rate) return;
        const lane = diff === 'EXTREME' ? (n.lane + 2) % 4 : 3 - n.lane, tone = toneOf(diff, lane);
        extra.push({ id: 0, beat: n.beat, type: 'tap', lane, deck: deckOf(lane), len: 0, path: null, pair: -2, midi: song.chordAt(Math.floor(n.beat / 4)).tones[tone],
          tone, hook: -1, hlen: 0, sec: n.sec, slot: n.slot, twin: n });
      });
      extra.forEach(e => { e.twin.pair = -2; e.twin.twin = e; notes.push(e); });
    }
    // A pair of long notes, one per thumb: the same start and the same end (EXTREME)
    if (long.pair) {
      const extra = [];
      notes.forEach(n => {
        if (n.type !== 'hold' || rnd() >= long.pair) return;
        const lane = 3 - n.lane, tone = toneOf(diff, lane);
        extra.push({ id: 0, beat: n.beat, type: 'hold', lane, deck: deckOf(lane), len: n.len, path: null, pair: -2, midi: song.chordAt(Math.floor(n.beat / 4)).tones[tone],
          tone, hook: -1, hlen: n.len, sec: n.sec, slot: n.slot, twin: n });
      });
      extra.forEach(e => { e.twin.pair = -2; e.twin.twin = e; notes.push(e); });
    }
    notes.sort((a, b) => a.beat - b.beat || a.lane - b.lane);

    // ---------- The rules, enforced by taking notes out (never by moving a gate) ----------
    const endOf = n => n.beat + n.len;
    const isLong = n => n.type === 'hold' || n.type === 'fade';
    const drop = n => { n.out = true; if (n.twin && !n.twin.out) { n.twin.pair = -1; n.twin.twin = null; } };
    // 1. Around a long note. NORMAL: a full beat of air in every lane and nothing during it. HARD, EXTREME: the
    //    holding thumb's deck (and every lane the note covers) keeps a beat of air before the head and after the end;
    //    the other thumb keeps AIR clear either side of the head and of the end and may play single taps under it,
    //    in the lanes it reaches without crossing (reachOf), on the UNDER step; nothing under a pair. Two long
    //    notes (but a pair) never overlap with their air: the earlier stays
    const longs = notes.filter(isLong);
    longs.forEach(L => {
      if (L.out) return;
      const a = L.beat, b = endOf(L), cover = L.path || [L.lane], free = L.twin && !L.twin.out ? [] : reachOf(L);
      notes.forEach(n => {
        if (n === L || n.out || n === L.twin) return;
        if (isLong(n)) { if (n.beat >= a - 1e-6 && n.beat < b + 1 - 1e-6) drop(n); return; }
        if (!(n.beat > a - 1 - 1e-6 && n.beat < b + 1 - 1e-6)) return;
        if (!UNDER[diff]) { drop(n); return; }
        if (n.deck === L.deck || cover.includes(n.lane)) {
          // (under the long note the tune passes to the other thumb: the note moves to its mirror lane, or the
          // nearest lane that thumb reaches, on the UNDER step; in the air around the long note it is dropped)
          const s16 = Math.round(n.beat * 4);
          if (n.beat > a + 1e-6 && n.beat < b - 1e-6 && free.length && !n.twin && s16 % (PASS_STEP * 4) === 0) {
            const m = 3 - n.lane;
            n.lane = free.includes(m) ? m : free[0]; n.deck = deckOf(n.lane); n.moved = true;
          } else { drop(n); return; }
        }
        if (Math.abs(n.beat - a) < AIR - 1e-6 || Math.abs(n.beat - b) < AIR - 1e-6) { drop(n); return; }
        if (n.beat > a && n.beat < b) {
          const s16 = Math.round(n.beat * 4);
          if (!free.includes(n.lane) || s16 % Math.round(UNDER[diff] * 4) !== 0 || n.twin) drop(n);
        }
      });
    });
    // 2. A long note needs its own room: a beat clear of the gates on both sides (the END bar counts as one; a gate
    //    exactly a beat away is clear, so a 4-beat slot can hold one)
    const walls = gates.map(g => g.beat).concat([endBeat]);
    notes.forEach(n => {
      if (n.out || !isLong(n)) return;
      if (walls.some(w => w > n.beat - 1 + 1e-6 && w < endOf(n) + 1 - 1e-6)) { n.type = 'tap'; n.len = 0; n.path = null; if (n.twin) drop(n.twin); }
    });
    // 2b. Hold + taps: under a long note (not a pair) the free thumb plays the bar's chord tones on every UNDER step
    //     from AIR after the head to AIR before the end where nothing falls yet, its lanes in turn, outer lane first
    if (FILL[diff]) {
      notes.filter(n => !n.out && isLong(n) && !(n.twin && !n.twin.out)).forEach(L => {
        const free = reachOf(L).slice().sort((x, y) => Math.abs(y - 1.5) - Math.abs(x - 1.5));
        if (!free.length) return;
        let k = 0;
        for (let t = L.beat + AIR; t <= endOf(L) - AIR + 1e-6; t += UNDER[diff]) {
          if (notes.some(n => !n.out && near(n.beat, t))) { k++; continue; }
          const lane = free[k++ % free.length], tone = toneOf(diff, lane);
          notes.push({ id: 0, beat: t, type: 'tap', lane, deck: deckOf(lane), len: 0, path: null, pair: -1, midi: song.chordAt(Math.floor(t / 4)).tones[tone], tone, hook: -1, hlen: 0, sec: L.sec, slot: L.slot });
        }
      });
      notes.sort((a, b) => a.beat - b.beat || a.lane - b.lane);
    }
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
      weight, judgements, presses, stats: { perSecond: presses / song.duration(), byType, bySection } };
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
      const ok = { EASY: ['wide'], NORMAL: ['tap', 'hold'], HARD: ['tap', 'hold', 'fade'], EXTREME: ['tap', 'hold', 'fade'] }[diff];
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
        // 2 and 3: around and under a long note (see build, rule 1)
        for (const [L, x] of [[n, m], [m, n]]) {
          if (!isLong(L) || x === L) continue;
          const a = L.beat, b = endOf(L);
          if (!(x.beat > a - 1 - 1e-6 && x.beat < b + 1 - 1e-6)) continue;
          if (isLong(x)) { say(3, x, 'two long notes in each other\'s air'); continue; }
          const cover = L.path || [L.lane];
          // (the owner's rule, not the generator's tables: NORMAL keeps its long notes alone)
          if (diff !== 'HARD' && diff !== 'EXTREME') say(3, x, 'inside the air of a long note');
          else if (x.deck === L.deck || cover.includes(x.lane)) say(3, x, 'the holding thumb has a beat of air');
          else if (Math.abs(x.beat - a) < AIR - 1e-6 || Math.abs(x.beat - b) < AIR - 1e-6) say(3, x, 'the head and the end are read alone');
          else if (x.beat > a && x.beat < b) {
            if (L.pair >= 0) say(1, x, 'under a pair of long notes');
            if (!reachOf(L).includes(x.lane)) say(3, x, 'under a long note: a lane the other thumb reaches');
            if (Math.round(x.beat * 4) % Math.round(UNDER[diff] * 4) !== 0) say(3, x, 'under a long note: too fine');
            if (x.pair >= 0) say(1, x, 'under a long note: more than two contacts');
          }
        }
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
      gates.forEach(g => { if (g.beat > n.beat - 1 + 1e-6 && g.beat < endOf(n) + 1 - 1e-6) say(3, n, 'a gate inside the air of a long note'); });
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

  ARC.chart = { V, LANE_OF, toneOf, UNDER, AIR, FILL, TRAVEL, WINDOWS, FIRST, LAST, ANSWER_ZONE, HOLD_OK, HOLD_MISS, GRID, DENSITY, LONG, build, check, coach };
})();
