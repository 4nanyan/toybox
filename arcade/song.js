// The song of a stage (ARC.song): every stage is its own club track, made here from the stage's id alone, so the
// same stage is the same track on every device and nothing has to be stored or downloaded. Pure: no page, no
// sound, no storage, no dates, no Math.random; it also runs in Node (tools/check_charts.js).
// The unit is the beat, counted from the track's first downbeat. A word of the stage is a GATE that lands on a
// strong beat; the track's lead line (the hook) is what the charts are cut from and what the track plays by itself.
(() => {
  'use strict';
  const ARC = window.ARC;

  // A pack's stored tempo slot (packs.js: bpm) gives its club tempo. 112-124 keeps the reading time of EASY where the
  // owner played it (a word every 8 beats: 3.9-4.3 s); the level of a pack never sets its tempo. The style is no
  // longer the pack's: each stage has its own groove (GROOVES below), so the stages of a pack are different tracks
  // (owner, 2026-11-25: "the songs are all the same")
  const CLUB_BPM = { 100: 112, 105: 116, 110: 120, 120: 118, 125: 124, 130: 122 };
  // Beats from one gate to the next, repeating: the even rhythm. HARD's 6-6-4 is the 3-3-2 of dance music at the
  // size of four bars: three words every four bars, each on beat 1 or 3
  const SLOTS = { EASY: [8], NORMAL: [8], HARD: [6, 6, 4], EXTREME: [4] };
  // THE WORD RHYTHM (owner, 2026-11-25: every track had the same frame, a word every two bars for ever, and the
  // word stopped the flow each time). Above EASY a section now has its own rhythm of words over four bars: the same
  // number of words, but two close together and then a long run of notes, or the other way round; each track draws
  // its own, a DROP mostly the ones with a long run. Every rhythm starts on the four-bar line (so a gate still lands
  // on every section's first downbeat) and puts its words on beat 1 or 3. No gap is under four beats: with the
  // answers staying on the pads from word to word (packs.js, the hand) there is one meaning and one new answer to
  // read, in the time EXTREME gives for four. EASY keeps the owner's pace (8 beats a word, 2026-11-14), and so do
  // packs whose answers cannot stay (kana, tones, the review box): `phrased` is false for them
  const RHYTHMS = {
    EASY:    [[8, 8]],
    NORMAL:  [[8, 8], [4, 12], [12, 4], [6, 10], [10, 6]],
    HARD:    [[6, 6, 4], [4, 4, 8], [8, 4, 4], [4, 8, 4], [4, 6, 6], [6, 4, 6]],
    EXTREME: [[4, 4, 4, 4]]
  };
  // (3: word rhythms, forms and build figures a track, a tune from the stage's own few shapes, 2026-11-25; 2:
  // grooves, modes, kits and generated hooks. Every stage's tune and chart change once with each)
  const V = 3;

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
  // How many words a 1-minute mix has: as many gates as fit its 30 word-bars with the END bar still inside them
  // (15 / 15 / 22 / 30). The first gate uses no slot of the pattern
  function mixWords(diff) {
    const pat = SLOTS[diff] || SLOTS.EASY;
    let n = 1, at = 0;
    while (at + pat[(n - 1) % pat.length] <= 116) { at += pat[(n - 1) % pat.length]; n++; }
    return n;
  }
  // The forms a track can take after its intro: the first cycle, then the cycle that repeats. Every length is a
  // multiple of four bars, so every section starts on the four-bar line of the word rhythm; a track always ends in a
  // DROP. A stage takes the next form of its pack's order, so two stages next to each other are built differently
  const FORMS = [
    { first: [['verse', 4], ['build', 4], ['drop', 16]], next: [['break', 4], ['verse', 4], ['build', 4], ['drop', 16]] },   // the classic
    { first: [['verse', 4], ['build', 4], ['drop', 8]], next: [['break', 4], ['build', 4], ['drop', 8], ['verse', 4], ['build', 4], ['drop', 8]] },   // short drops, twice as often
    { first: [['verse', 8], ['build', 4], ['drop', 12]], next: [['break', 4], ['verse', 4], ['build', 4], ['drop', 12]] },   // a long verse
    { first: [['drop', 8], ['break', 4], ['build', 4], ['drop', 16]], next: [['verse', 4], ['build', 4], ['drop', 16]] },   // straight in
    { first: [['verse', 4], ['build', 8], ['drop', 12]], next: [['break', 4], ['verse', 4], ['build', 4], ['drop', 16]] },   // a long build
    // (owner, 2026-11-25: the order "build, then drop" was the same in every track)
    { first: [['verse', 8], ['drop', 16]], next: [['break', 4], ['drop', 16]] },   // no build: the drop comes straight out of the verse, later out of each break
    // (a third entry: this section stands by itself even after one of its kind)
    { first: [['verse', 4], ['build', 4], ['drop', 8], ['drop', 8, true]], next: [['break', 4], ['build', 4], ['drop', 8], ['drop', 8, true]] }   // the double drop: it lands a second time
  ];
  // Sections after the intro, for W bars from the first gate's bar to the END bar, in form v
  function formOf(W, v) {
    const F = FORMS[v] || FORMS[0], out = [], len = c => c.reduce((n, x) => n + x[1], 0);
    const push = (kind, bars, apart) => {
      if (bars <= 0) return;
      const l = out[out.length - 1];
      if (l && l.kind === kind && !apart) l.bars += bars; else out.push({ kind, bars });
    };
    let r = W;
    if (r >= len(F.first)) {
      F.first.forEach(x => push(x[0], x[1], x[2])); r -= len(F.first);
      while (r >= len(F.next)) { F.next.forEach(x => push(x[0], x[1], x[2])); r -= len(F.next); }
    }
    // What is left when no whole cycle fits: it always ends in a DROP
    const begun = out.length > 0;
    if (r < (begun ? 12 : 8)) push('drop', r);
    else if (r < (begun ? 16 : 12)) { push('build', 4); push('drop', r - 4); }
    else if (!begun || r < 20) { push('verse', 4); push('build', 4); push('drop', r - 8); }
    else { push('break', 4); push('verse', 4); push('build', 4); push('drop', r - 12); }
    return out;
  }
  // The place of a stage in its pack's turn of forms (as grooveOrder does for the grooves)
  function formOrder(trackId) {
    const r = ARC.rng(ARC.hash32('form|' + trackId)), a = FORMS.map((_, i) => i);
    for (let i = a.length - 1; i > 0; i--) { const k = Math.floor(r() * (i + 1)); [a[i], a[k]] = [a[k], a[i]]; }
    return a;
  }
  // How much a section likes a word rhythm: a DROP the ones with a long run of notes, a BUILD the ones that end on
  // close words (they run into the drop), a BREAK the even one
  function rhythmWeight(kind, pat, i) {
    const longest = Math.max(...pat), last = pat[pat.length - 1];
    if (kind === 'drop') return longest >= 8 && i > 0 ? 3 : 1;
    if (kind === 'build') return last <= 4 ? 3 : 1;
    if (kind === 'break') return i === 0 ? 4 : 0.5;
    return 2;
  }
  // Gates, END bar and form of a track. o: { words, diff, introBars, phrased, form: its form's number, tag: the
  // track's own text for the lots }. The words fall on a grid of four bars from the first gate; the rhythm of each
  // four bars is its section's
  function layout(o) {
    const diff = o.diff, even = gatesOf(o.words, diff, o.introBars), list = RHYTHMS[diff] || RHYTHMS.EASY;
    const sections = endBeat => {
      const form = [{ kind: 'intro', bar: 0, bars: o.introBars }];
      let at = o.introBars;
      formOf(endBeat / 4 - o.introBars, o.form).forEach(x => { form.push({ kind: x.kind, bar: at, bars: x.bars }); at += x.bars; });
      return form;
    };
    if (!o.phrased || list.length < 2 || o.words < 2) return { gates: even.gates, endBeat: even.endBeat, form: sections(even.endBeat), rhythms: [] };
    // The rhythm of each section, by lot: never the one the section before had
    const draft = sections(even.endBeat), rnd = ARC.rng(ARC.hash32(o.tag + '|words'));
    let prev = -1;
    const picks = draft.map(sec => {
      if (sec.kind === 'intro') return -1;
      const w = list.map((pat, i) => (i === prev ? 0 : rhythmWeight(sec.kind, pat, i)));
      let roll = rnd() * w.reduce((a, b) => a + b, 0), i = 0;
      while (i < list.length - 1 && (roll -= w[i]) > 0) i++;
      prev = i;
      return i;
    });
    const at = bar => { for (let i = draft.length - 1; i > 0; i--) if (bar >= draft[i].bar) return i; return 1; };
    const gates = [];
    let beat = o.introBars * 4, last = beat;
    for (let unit = 0; gates.length < o.words; unit++) {
      const pat = list[picks[Math.min(at(o.introBars + unit * 4), draft.length - 1)]];
      let off = 0;
      for (let j = 0; j < pat.length && gates.length < o.words; j++) {
        const b = beat + off;
        gates.push({ k: gates.length + 1, beat: b, slot: gates.length ? b - last : b, drop: false });
        last = b; off += pat[j];
      }
      beat += 16;
    }
    const endBeat = Math.ceil((last + 4) / 4) * 4;
    return { gates, endBeat, form: sections(endBeat), rhythms: picks.filter(i => i >= 0).map(i => list[i]) };
  }
  // The END beat of a stage without building its song (the lobby tells how long a stage plays)
  function endBeatOf(o) {
    const trackId = String(o.trackId || ''), mix = !!o.mix, stage = mix ? 0 : Math.floor(o.stage) || 0;
    return layout({ words: Math.max(0, Math.floor(o.words) || 0), diff: SLOTS[o.diff] ? o.diff : 'EASY', introBars: o.intro === 4 ? 4 : introOf(trackId, turnOf(trackId, stage, mix, o.date), mix), phrased: !!o.phrased,
      form: formTurn(trackId, stage, mix, o.date), tag: tagOf(trackId, stage, mix, o.date) }).endBeat;
  }
  // How long a track runs before its first word: four bars, or two (about two stages in five; a mix always two), by
  // the stage's place in its pack. Every stage used to bring its first word on beat 16
  const introOf = (trackId, turn, mix) => (mix || ARC.hash32('intro|' + trackId + '|' + turn) % 5 < 2 ? 2 : 4);
  // A stage's own tempo: its pack's, give or take up to TEMPO_SWING BPM by the stage's place in its pack, inside the
  // range the packs themselves span (112 to 124: a word every 8 beats on EASY then takes 3.9 to 4.3 s, the pace
  // the owner played). Until 2026-11-25 every stage of a pack had its pack's tempo; the owner chose to let it move.
  // Two stages next to each other never share a tempo
  const TEMPO_MIN = 112, TEMPO_MAX = 124, TEMPO_SWING = 5;
  function bpmOf(slot, trackId, turn) {
    const base = CLUB_BPM[slot] || 120, list = [];
    for (let b = Math.max(TEMPO_MIN, base - TEMPO_SWING); b <= Math.min(TEMPO_MAX, base + TEMPO_SWING); b++) list.push(b);
    const r = ARC.rng(ARC.hash32('tempo|' + trackId));
    for (let i = list.length - 1; i > 0; i--) { const k = Math.floor(r() * (i + 1)); [list[i], list[k]] = [list[k], list[i]]; }
    return list[(Math.max(0, turn) % list.length + list.length) % list.length];
  }
  const tagOf = (trackId, stage, mix, date) => 'toybox-arcade|c' + V + '|' + trackId + '|' + (mix ? 'mix|' + (date || '') : stage);
  const turnOf = (trackId, stage, mix, date) => (mix ? ARC.hash32('mix|' + trackId + '|' + (date || '')) : Math.max(0, stage - 1));
  const formTurn = (trackId, stage, mix, date) => { const o = formOrder(trackId); return o[turnOf(trackId, stage, mix, date) % o.length]; };

  // ---------- Harmony ----------
  // Tonics low enough for a bass and high enough for a phone speaker's harmonics (A1 to G2)
  const ROOTS = [33, 35, 36, 38, 40, 41, 43], NAMES = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
  // Six modes, each with the chords it is known by ([semitones above the tonic, third]) and four-bar loops (one
  // chord a bar) that sit well under a dance beat. `w`: how often a stage draws the mode (minor stays the most
  // common: it is the club's home; the others are what makes two stages of a pack different songs)
  const MODES = {
    minor:    { name: 'min', w: 28, ch: { i: [0, 3], III: [3, 4], iv: [5, 3], v: [7, 3], VI: [8, 4], VII: [10, 4] },
      loops: [['i', 'VI', 'III', 'VII'], ['i', 'VII', 'VI', 'VII'], ['i', 'iv', 'VI', 'v'], ['VI', 'VII', 'i', 'i'], ['i', 'III', 'VII', 'iv'], ['i', 'VI', 'iv', 'v'], ['VI', 'III', 'VII', 'i'], ['i', 'v', 'VI', 'VII']] },
    major:    { name: 'maj', w: 24, ch: { I: [0, 4], ii: [2, 3], iii: [4, 3], IV: [5, 4], V: [7, 4], vi: [9, 3] },
      loops: [['I', 'V', 'vi', 'IV'], ['vi', 'IV', 'I', 'V'], ['I', 'vi', 'IV', 'V'], ['I', 'IV', 'vi', 'V'], ['IV', 'V', 'vi', 'I'], ['I', 'iii', 'IV', 'V'], ['I', 'IV', 'ii', 'V']] },
    dorian:   { name: 'dor', w: 16, ch: { i: [0, 3], ii: [2, 3], III: [3, 4], IV: [5, 4], v: [7, 3], VII: [10, 4] },
      loops: [['i', 'IV', 'i', 'IV'], ['i', 'VII', 'IV', 'i'], ['i', 'III', 'IV', 'VII'], ['i', 'ii', 'IV', 'VII'], ['i', 'IV', 'VII', 'III']] },
    harmonic: { name: 'h.min', w: 12, ch: { i: [0, 3], III: [3, 4], iv: [5, 3], V: [7, 4], VI: [8, 4] },
      loops: [['i', 'VI', 'iv', 'V'], ['i', 'iv', 'V', 'V'], ['VI', 'V', 'i', 'i'], ['i', 'V', 'VI', 'V'], ['i', 'III', 'iv', 'V']] },
    mixo:     { name: 'mix', w: 11, ch: { I: [0, 4], IV: [5, 4], v: [7, 3], vi: [9, 3], bVII: [10, 4] },
      loops: [['I', 'bVII', 'IV', 'I'], ['I', 'IV', 'bVII', 'IV'], ['I', 'v', 'bVII', 'IV'], ['I', 'bVII', 'vi', 'IV']] },
    phrygian: { name: 'phr', w: 9, ch: { i: [0, 3], bII: [1, 4], iv: [5, 3], VI: [8, 4], bvii: [10, 3] },
      loops: [['i', 'bII', 'i', 'bvii'], ['i', 'bII', 'VI', 'bII'], ['i', 'iv', 'bII', 'i'], ['i', 'bvii', 'bII', 'i']] }
  };
  const MODE_IDS = Object.keys(MODES);
  // The four lanes play the chord's root, third, fifth and top. `sev`: the top is the seventh instead of the octave
  // (minor seventh on a minor chord and on V, major seventh on the other major chords): disco, funk, garage
  function chordOf(key, mode, name, sev) {
    const [d, third] = MODES[mode].ch[name];
    // Bass root within an octave above the tonic's own low register; lead tones from middle C up
    const root = 33 + ((key.root + d - 33) % 12 + 12) % 12;
    const r = 60 + (key.root + d) % 12;
    const top = !sev ? 12 : third === 3 || d === 7 ? 10 : 11;
    return { root, tones: [r, r + third, r + 7, r + top], name, third, tonic: d === 0 };
  }

  // ---------- The hook ----------
  // The tune is made, not picked from a list: a motif is two bars on a sixteenth grid, { s: step 0..31, l: length
  // in sixteenths, t: tone 0..3 (the lane) }. Its rhythm is drawn slot by slot from one of a few accent shapes,
  // its melody from one of a few contours, so two stages rarely share a tune (the first version had four
  // templates a section). What the charts need is kept by construction:
  //   - notes start on eighths; a sixteenth only as the second half of a pair, and the pair crosses the middle
  //     (lanes of different thumbs), so a chart can keep both;
  //   - a long note (a beat or more, on a beat) has nothing after it until it ends: charts turn these into HOLDs;
  //   - beat 4 of the second bar is left open in most motifs: the phrase breathes before it repeats.
  const rankOf = step => (step % 4 !== 0 ? (step % 2 !== 0 ? 4 : 3) : (step % 8 === 0 ? 1 : 2));
  // How likely each eighth of a bar carries a note, by accent shape (eight weights: beats 1, 1+, 2, 2+ ...)
  const SHAPES = [
    [9, 5, 7, 5, 8, 5, 7, 4],   // straight: the beats first
    [8, 7, 3, 7, 4, 7, 3, 7],   // offbeat: pushed between the beats
    [9, 3, 3, 8, 3, 3, 8, 3],   // 3 + 3 + 2 at the size of a bar
    [9, 6, 8, 2, 2, 6, 8, 6],   // front and back, a hole in the middle
    [4, 8, 8, 4, 8, 4, 4, 8],   // syncopated
    [9, 8, 8, 8, 3, 2, 7, 5]    // a run, then air
  ];
  const CONTOURS = ['walk', 'up', 'down', 'pedal', 'leap', 'wave'];
  // The figures a stage's tune is built on: where the weight of a bar lies, as places among its eight eighths (0 is
  // the downbeat, 1 the eighth after it ...). A stage draws three and every phrase of it sets one in each of its two
  // bars, so a stage has a rhythm of its own that comes back, and two stages rarely share one. (Measured before, on
  // NORMAL: where the notes of a DROP fell was 0.94 alike from stage to stage, 1 being the same: every chart kept
  // the strong beats first.) The names are only for reading this list
  const CELLS = [
    [0, 2, 4, 6],      // four to the bar
    [0, 3, 6],         // 3 + 3 + 2
    [1, 3, 5, 7],      // every offbeat
    [0, 3, 4, 7],      // push and pull
    [0, 2, 3, 6],      // the and of two
    [0, 1, 4, 5],      // pairs on one and three
    [0, 4, 5, 6],      // a run at the end
    [0, 2, 5, 7],      // a syncopated tail
    [0, 1, 2, 4],      // a run at the front
    [2, 3, 6, 7],      // pairs on two and four
    [0, 3, 5, 6],      // late and leaning
    [0, 2, 4, 5, 7]    // five in the bar
  ];
  // How the phrases of eight bars follow each other: which of a section's three motifs each two bars play. Where the
  // second pair repeats the first, one of its notes changes lane (A A' ...). Every section used to be A A' A B
  const PHRASES = [[0, 0, 0, 1], [0, 1, 0, 1], [0, 0, 1, 1], [0, 1, 0, 2], [0, 0, 1, 0]];
  // Notes per two bars by section [from, to], long notes, sixteenth pairs. A harder difficulty plays a busier
  // arrangement of its stage (BUSY): its tune has more notes to cut a chart from, and breathes less often
  const MOTIF = [
    { verse: { n: [6, 9], long: [1, 2], pairs: [0, 0] },   drop: { n: [11, 15], long: [1, 2], pairs: [0, 1] }, break: { n: [3, 4], long: [3, 4], pairs: [0, 0] }, open: 0.7 },
    { verse: { n: [8, 11], long: [1, 2], pairs: [0, 0] },  drop: { n: [12, 15], long: [1, 2], pairs: [0, 1] }, break: { n: [4, 5], long: [3, 4], pairs: [0, 0] }, open: 0.6 },
    { verse: { n: [10, 13], long: [1, 2], pairs: [0, 1] }, drop: { n: [13, 16], long: [1, 1], pairs: [1, 2] }, break: { n: [5, 7], long: [2, 3], pairs: [0, 0] }, open: 0.4 },
    { verse: { n: [12, 15], long: [0, 1], pairs: [2, 3] }, drop: { n: [15, 16], long: [0, 1], pairs: [3, 5] }, break: { n: [6, 9], long: [2, 3], pairs: [0, 1] }, open: 0.25 }
  ];
  const BUSY = { EASY: 0, NORMAL: 1, HARD: 2, EXTREME: 3 };
  // voc: the stage's own few shapes and contours ({ shapes, contours }), so its phrases belong together and two
  // stages do not move alike
  function motifOf(kind, rnd, busy, voc) {
    const set = MOTIF[busy || 0], M = set[kind] || set.verse, int = (a, b) => a + Math.floor(rnd() * (b - a + 1));
    const shapes = voc ? voc.shapes : SHAPES, contours = voc ? voc.contours : CONTOURS;
    const shape = shapes[Math.floor(rnd() * shapes.length)], open = rnd() < set.open;
    // 1. The rhythm. The stage's FIGURE comes first: two of its cells (CELLS), one a bar; then more eighths by the
    //    accent shape's lot until the section has its number of notes. Every note keeps its place in that order
    //    (p): a chart thins a tune from the end of the order, so what the hands play is the figure, the same in
    //    every repeat, and not the strong beats of the bar as in every stage until 2026-11-25. EASY plays whole
    //    beats only: its figure is the cells' beats, and the other beats come before any eighth between
    const order = [], pick = l => l[Math.floor(rnd() * l.length)];
    if (voc && voc.cells) {
      let fig = pick(voc.cells).concat(pick(voc.cells).map(e => e + 8));
      if (!busy) fig = fig.filter(e => e % 2 === 0);
      // (the figure's notes in a lot's order, its first downbeat ahead of the rest)
      fig = draw(rnd, fig, fig.length).sort((x, y) => (y === 0) - (x === 0));
      fig.forEach(e => order.push(e));
    }
    const w = [];
    for (let e = 0; e < 16; e++) w.push(order.includes(e) ? 0 : (open && e >= 14 ? 0 : shape[e % 8]) * (e === 0 ? 3 : 1) * (!busy && e % 2 === 0 ? 4 : 1) + 0.01);
    const want = Math.min(int(M.n[0], M.n[1]), open ? 14 : 16);
    while (order.length < want) {
      let r = rnd() * w.reduce((a, b) => a + b, 0), e = 0;
      while (e < 15 && (r -= w[e]) > 0) e++;
      if (order.includes(e)) { e = w.findIndex((x, k) => x > 0 && !order.includes(k)); if (e < 0) break; }
      order.push(e); w[e] = 0;
    }
    const notes = order.slice(0, want).map((e, k) => ({ s: e * 2, l: 2, t: 0, p: k })).sort((a, b) => a.s - b.s);
    // 2. Long notes: on a beat, a beat long (a break: two), and what would sound under them is taken out
    let longs = int(M.long[0], M.long[1]);
    const beats = notes.filter(n => n.s % 4 === 0 && n.s <= 24);
    for (let k = 0; k < longs && beats.length; k++) {
      const n = beats.splice(Math.floor(rnd() * beats.length), 1)[0], len = kind === 'break' || rnd() < 0.25 ? 8 : 4;
      n.l = Math.min(len, 32 - n.s);
      for (let i = notes.length - 1; i >= 0; i--) if (notes[i] !== n && notes[i].s > n.s && notes[i].s < n.s + n.l) notes.splice(i, 1);
    }
    // 3. Sixteenth pairs: an eighth splits in two where the next eighth is free
    let pairs = int(M.pairs[0], M.pairs[1]);
    const short = notes.filter(n => n.l === 2 && !notes.some(x => x.s === n.s + 2 && x.l !== 2));
    for (let k = 0; k < pairs && short.length; k++) {
      const n = short.splice(Math.floor(rnd() * short.length), 1)[0];
      n.l = 1; notes.push({ s: n.s + 1, l: 1, t: 0, second: n, p: n.p + 0.5 });
    }
    notes.sort((a, b) => a.s - b.s);
    // 4. The melody: a contour over the four lanes
    const contour = contours[Math.floor(rnd() * contours.length)], home = Math.floor(rnd() * 4);
    let t = home, dir = rnd() < 0.5 ? 1 : -1, i = 0;
    for (const n of notes) {
      if (n.second) { n.t = (n.second.t + 2) % 4; t = n.t; continue; }
      if (i++ > 0) {
        if (contour === 'up' || contour === 'down') { t += contour === 'up' ? 1 : -1; if (t > 3) t = 0; if (t < 0) t = 3; }
        else if (contour === 'pedal') t = i % 2 ? home : (home + 1 + Math.floor(rnd() * 3)) % 4;
        else if (contour === 'leap') t = (t + (rnd() < 0.6 ? 2 : 1) * dir + 4) % 4;
        else if (contour === 'wave') { if (t + dir > 3 || t + dir < 0) dir = -dir; t += dir; }
        else { const r = rnd(); t += r < 0.42 ? 1 : r < 0.84 ? -1 : 0; if (t > 3) t = 2; if (t < 0) t = 1; }
      }
      n.t = t;
    }
    return notes.map(n => ({ s: n.s, l: n.l, t: n.t, p: n.p }));
  }

  // How a BUILD climbs: the lane of its note at `pos` (0..1 through the build), the i-th note of it
  const BUILDS = {
    climb: pos => Math.min(3, Math.floor(pos * 4.2)),                       // lane by lane to the right
    fall: pos => 3 - Math.min(3, Math.floor(pos * 4.2)),                    // lane by lane to the left
    ping: (pos, i) => (pos < 0.5 ? [1, 2] : [0, 3])[i % 2],                 // thumb to thumb, inside then outside
    wedge: (pos, i) => [0, 3, 1, 2][i % 4],                                 // from the edges to the middle
    swing: (pos, i) => [0, 1, 2, 3, 2, 1][i % 6]                            // across and back
  };
  const BUILD_IDS = Object.keys(BUILDS);
  const draw = (rnd, list, n) => { const a = list.slice(), out = []; while (out.length < n && a.length) out.push(a.splice(Math.floor(rnd() * a.length), 1)[0]); return out; };
  function composeHook(song, rnd) {
    const hook = [];
    // The stage's own vocabulary: two accent shapes and two contours of the six (see motifOf)
    const voc = { shapes: draw(rnd, SHAPES, 2), contours: draw(rnd, CONTOURS, 2), cells: draw(rnd, CELLS, 3) };
    // (pri: a note's place in its motif's order, see motifOf; a note without one is thinned by its beat's rank)
    const add = (beat, lenS, tone, pri) => {
      const bar = Math.floor(beat / 4), n = { beat, len: lenS / 4, tone, midi: 0, rank: rankOf(Math.round(beat * 4) % 16), bar };
      if (pri != null) n.pri = pri;
      hook.push(n);
    };
    for (const sec of song.form) {
      if (sec.kind === 'intro') {
        // The intro announces the stage's own tune: the opening of a phrase in the stage's shapes, over the last
        // bars before the first word (two in a stage; one in a mix, whose intro is two bars and whose notes need
        // their way down the road first). Until 2026-11-25 every track opened on the same two notes, and on EASY
        // every stage began with the same presses. Drawn by its own lot, so the rest of the tune is as it was
        const bars = Math.min(2, Math.max(1, sec.bars - 2)), b = (sec.bar + sec.bars - bars) * 4;
        motifOf('verse', ARC.rng(ARC.hash32('intro|' + song.seed)), BUSY[song.diff], voc).forEach(n => { if (n.s < bars * 16) add(b + n.s / 4, Math.min(n.l, bars * 16 - n.s), n.t, n.p); });
        continue;
      }
      if (sec.kind === 'build') {
        // Quarter notes, then eighths, in the build's own figure; the last beat stays silent
        const fig = BUILDS[BUILD_IDS[Math.floor(rnd() * BUILD_IDS.length)]];
        let k = 0;
        for (let i = 0; i < sec.bars; i++) {
          const b = (sec.bar + i) * 4, late = i >= sec.bars - 2, last = i === sec.bars - 1;
          for (let s = 0; s < 16; s += late ? 2 : 4) {
            if (last && s >= 12) break;
            const pos = (i * 16 + s) / (sec.bars * 16);
            add(b + s / 4, late ? 2 : 4, fig(pos, k++));
          }
        }
        continue;
      }
      // Three motifs in the stage's figure, laid out in one of the phrase forms, again for longer sections
      const M = [0, 1, 2].map(() => motifOf(sec.kind, rnd, BUSY[song.diff], voc)), ph = PHRASES[Math.floor(rnd() * PHRASES.length)];
      const twist = Math.floor(rnd() * M[0].length), turn = rnd() < 0.5 ? 1 : 3;
      for (let u = 0; u * 2 < sec.bars; u++) {
        const k = u % 4, m = M[ph[k]], again = k === 1 && ph[1] === ph[0], b = (sec.bar + u * 2) * 4;
        // A phrase that would run past the section's end is cut at its bar line
        const room = Math.min(2, sec.bars - u * 2) * 16;
        m.forEach((n, i) => {
          if (n.s >= room) return;
          add(b + n.s / 4, Math.min(n.l, room - n.s), again && i === twist ? (n.t + turn) % 4 : n.t, n.p);
        });
      }
    }
    return hook;
  }

  // ---------- The backing, bar by bar ----------
  // A groove is the beat of a stage: where the kick, the backbeat, the hats and the percussion fall, how the bass
  // and the chords move, and which sounds play them. Steps are sixteenths of a bar.
  //   kick                 its steps (four on the floor, or broken: breaks, garage, half-time, funk)
  //   back: [part, steps]  the backbeat: a clap or a snare
  //   ghost: [part, steps] soft strokes around it, from a warm floor (zone 2) on
  //   hat / fine / open    closed hats (zone 1 on), softer ones between them and open hats (a drop from zone 2 on)
  //   perc: { part: steps } rim shots, shakers, congas, a cowbell (a drop from zone 1 on, a verse from zone 2 on)
  //   bass: [[step, semitones above the chord's root, length in sixteenths]]
  //   stab / stabLen       the chord rhythm of a drop and how long each chord rings (beats)
  //   arp                  the arpeggio of a hot drop (zone 3): its steps
  //   kit                  the sounds (synth.js): one kick, clap and hat; the bass and the chords are drawn per stage
  //   sev                  seventh chords;  modes: the modes its stages draw from
  //   vbass: the bass of a VERSE where every other note of `bass` would not make a line (default: every other note)
  //   mix: { kick, bass }  a trim of their velocity, so every groove's drop comes out near the same loudness
  //                        (measured on offline renders: -18 dBFS RMS within 1.5 dB; a groove with two kicks a bar
  //                        is quieter than one with four, a deep kick under a busy bass louder)
  // The numbers are patterns each style is known by, written down here; nobody has listened to them (tools/listen.html)
  const E8 = [0, 2, 4, 6, 8, 10, 12, 14], OFF = [2, 6, 10, 14], FOUR = [0, 4, 8, 12], S16 = [1, 3, 5, 7, 9, 11, 13, 15];
  const GROOVES = {
    house:       { kick: FOUR, back: ['clap', [4, 12]], hat: OFF, fine: [3, 11], bass: OFF.map(x => [x, 0, 1.5]), stab: [3, 6, 11, 14], stabLen: 0.5,
      kit: { kick: 'club', clap: 'clap', hat: 'tight', bass: ['saw', 'sub'], stab: ['saw', 'organ'] }, modes: MODE_IDS },
    disco:       { kick: FOUR, back: ['clap', [4, 12]], hat: E8, open: OFF, fine: S16, bass: E8.map((x, k) => [x, k % 2 ? 12 : 0, 1.5]), stab: [0, 6, 12], stabLen: 0.5, sev: true,
      kit: { kick: 'club', clap: 'clap', hat: 'tight', bass: ['pick', 'saw'], stab: ['clav', 'organ', 'saw'] }, modes: ['major', 'dorian', 'minor', 'mixo'] },
    progressive: { kick: FOUR, back: ['clap', [4, 12]], hat: OFF, fine: [], bass: [[0, 0, 7], [8, 0, 7]], stab: [0, 10], stabLen: 0.75,
      kit: { kick: 'club', clap: 'clap', hat: 'tight', bass: ['sub', 'reese'], stab: ['pluck', 'saw'] }, modes: ['minor', 'dorian', 'major'] },
    future:      { kick: FOUR, back: ['clap', [4, 12]], hat: OFF, fine: [7, 15], bass: [0, 3, 6, 10, 12].map(x => [x, 0, 2]), stab: [0, 3, 6, 12], stabLen: 0.5, sev: true,
      kit: { kick: 'punch', clap: 'snap', hat: 'tight', bass: ['square', 'sub'], stab: ['saw', 'bell'] }, modes: ['major', 'minor', 'mixo'] },
    electro:     { kick: FOUR, back: ['clap', [4, 12]], hat: OFF, fine: [], bass: [[0, 0, 1.5], [2, 0, 1.5], [3, 12, 1], [6, 0, 1.5], [8, 0, 1.5], [10, 0, 1.5], [11, 12, 1], [14, 0, 1.5]], stab: OFF, stabLen: 0.4,
      kit: { kick: 'punch', clap: 'snap', hat: 'tight', bass: ['acid', 'square'], stab: ['clav', 'saw'] }, modes: ['minor', 'phrygian', 'dorian'] },
    trance:      { kick: FOUR, back: ['clap', [4, 12]], hat: OFF, fine: [1, 5, 9, 13], bass: [1, 2, 3, 5, 6, 7, 9, 10, 11, 13, 14, 15].map(x => [x, 0, 1]), vbass: OFF.map(x => [x, 0, 1.5]), stab: [0, 6, 12], stabLen: 0.5, arp: E8.concat(S16).sort((a, b) => a - b),
      kit: { kick: 'club', clap: 'clap', hat: 'tight', bass: ['saw', 'reese'], stab: ['saw', 'pluck'] }, modes: ['minor', 'harmonic', 'phrygian'] },
    breaks:      { kick: [0, 10], back: ['snare', [4, 12]], ghost: ['kick', [7]], hat: E8, fine: [3, 11], bass: [[0, 0, 3], [6, 0, 2], [10, 0, 4]], stab: [0, 7], stabLen: 0.5,
      kit: { kick: 'punch', clap: 'clap', hat: 'tight', bass: ['reese', 'square'], stab: ['saw', 'clav'] }, modes: ['minor', 'dorian', 'phrygian'], mix: { kick: 1, bass: 1.25 } },
    garage:      { kick: [0, 10], back: ['clap', [4, 12]], ghost: ['rimshot', [7, 15]], hat: OFF, fine: [5, 13], bass: [[0, 0, 2], [3, 12, 1], [6, 0, 2], [10, 0, 2], [11, 7, 1]], stab: [3, 8, 11], stabLen: 0.4, sev: true,
      kit: { kick: 'punch', clap: 'snap', hat: 'tight', bass: ['sub', 'square'], stab: ['organ', 'bell'] }, modes: ['minor', 'major', 'dorian'], mix: { kick: 1, bass: 1.25 } },
    dembow:      { kick: FOUR, back: ['clap', [6, 14]], hat: OFF, fine: [], perc: { rimshot: [3, 11] }, bass: [[0, 0, 3], [3, 0, 2], [6, 0, 2], [8, 0, 3], [11, 0, 2], [14, 0, 2]], stab: [0, 6], stabLen: 0.5,
      kit: { kick: 'deep', clap: 'snap', hat: 'shaker', bass: ['sub', 'pick'], stab: ['pluck', 'bell', 'brass'] }, modes: ['minor', 'harmonic', 'phrygian', 'major'], mix: { kick: 0.85, bass: 0.7 } },
    halftime:    { kick: [0, 10], back: ['clap', [8]], ghost: ['kick', [3]], hat: E8, fine: [5, 13, 15], open: [14], bass: [[0, 0, 7], [10, 0, 5]], stab: [0], stabLen: 1.5,
      kit: { kick: 'deep', clap: 'big', hat: 'tight', bass: ['sub'], stab: ['bell', 'pluck', 'brass'] }, modes: ['minor', 'phrygian', 'harmonic', 'dorian'] },
    synthwave:   { kick: FOUR, back: ['snare', [4, 12]], hat: E8, fine: [], bass: E8.map((x, k) => [x, k === 3 || k === 7 ? 12 : 0, 1.5]), stab: [0, 8], stabLen: 1.75, arp: E8.concat(S16).sort((a, b) => a - b),
      kit: { kick: 'club', clap: 'big', hat: 'tight', bass: ['saw', 'pick'], stab: ['brass', 'saw'], arp: 'bell' }, modes: ['minor', 'major', 'dorian'] },
    latin:       { kick: FOUR, back: ['clap', [4, 12]], hat: OFF, fine: [], perc: { rimshot: [0, 3, 6, 10, 12], conga: [2, 7, 11, 15], shaker: E8 }, bass: [[0, 0, 2], [6, 7, 2], [12, 12, 3]], stab: [0, 3, 6, 10, 12], stabLen: 0.4,
      kit: { kick: 'club', clap: 'clap', hat: 'shaker', bass: ['pick', 'sub'], stab: ['organ', 'bell', 'pluck'] }, modes: ['harmonic', 'major', 'minor', 'dorian'] },
    funk:        { kick: [0, 6, 8], back: ['snare', [4, 12]], ghost: ['rimshot', [15]], hat: E8, fine: S16, perc: { cow: [2, 10] }, bass: [[0, 0, 2], [3, 0, 1], [6, 12, 1], [7, 0, 1], [10, 0, 2], [14, 12, 1]], stab: [2, 5, 10, 13], stabLen: 0.3, sev: true,
      kit: { kick: 'punch', clap: 'clap', hat: 'tight', bass: ['pick', 'square'], stab: ['clav', 'organ'] }, modes: ['dorian', 'mixo', 'minor', 'major'], mix: { kick: 1, bass: 1.25 } }
  };
  const GROOVE_IDS = Object.keys(GROOVES);
  // What the lobby calls each groove (the names the styles go by, the same in every language)
  const GROOVE_NAMES = { house: 'House', disco: 'Disco', progressive: 'Progressive', future: 'Future house', electro: 'Electro', trance: 'Trance', breaks: 'Breaks',
    garage: 'Garage', dembow: 'Dembow', halftime: 'Half-time', synthwave: 'Synthwave', latin: 'Latin house', funk: 'Funk' };
  // The grooves in the order a pack plays them: stage n takes the n-th (then round again), so two stages next to
  // each other never share a groove and the first thirteen stages of a pack are thirteen different beats
  function grooveOrder(trackId) {
    const r = ARC.rng(ARC.hash32('groove|' + trackId)), a = GROOVE_IDS.slice();
    for (let i = a.length - 1; i > 0; i--) { const k = Math.floor(r() * (i + 1)); [a[i], a[k]] = [a[k], a[i]]; }
    return a;
  }

  // How a section is played, by kind. A stage takes the next of each list in its pack's own order, so two stages
  // next to each other open differently, and the second BUILD or BREAK of a track takes the one after its first.
  //   intro: beat   the groove's kick and hats (what every track opened on until 2026-11-25)
  //          hats   hats and percussion alone, the kick from half way, a snare fill into the first word
  //          pad    held chords, an arpeggio from half way, the kick only in the last bar
  //          bass   the groove's bass line by itself, hats after a bar, the kick from half way
  //          stabs  the groove's chord rhythm over hats, a kick on every bar line, the full kick in the last bar
  //          claps  a kick on the bar line and the backbeat, hats from half way, four on the floor in the last bar
  //          arp    the arpeggio alone, bass and a half-time kick from half way, hats in the last bar
  //   build: snare (the roll), kick (the kick rolls), clap (claps close in), hat (no kick, hats grow), stomp (half time)
  //   break: pad (a held chord), arp (the arpeggio), half (a half-time beat), stab (the chord rhythm), pulse (hats and a bass step)
  //   drop:  hit (a silent beat, then the drop lands), through (the build rolls on through that beat, no silence),
  //          late (a silent beat, then one bar of bass and chords alone: the drums come in on the second bar)
  const STYLES = {
    intro: ['beat', 'hats', 'pad', 'bass', 'stabs', 'claps', 'arp'],
    build: ['snare', 'kick', 'clap', 'hat', 'stomp'],
    break: ['pad', 'arp', 'half', 'stab', 'pulse'],
    drop: ['hit', 'through', 'late']
  };
  // The chords of a four-bar loop, as the bars play them: [which chord each bar, how often a stage draws it]
  const HARMONY = [[[0, 1, 2, 3], 8], [[0, 0, 1, 1, 2, 2, 3, 3], 5], [[0, 0, 2, 3], 4], [[0, 1, 0, 3], 3]];
  // (the leads of synth.js, named here so that a song can be built without the synth: the charts' checker does)
  const LEAD_IDS = ['plain', 'pluck', 'soft', 'bright', 'wide', 'sub'];
  function styleTurn(kind, trackId, n) {
    const r = ARC.rng(ARC.hash32('style|' + kind + '|' + trackId)), a = Array.from({ length: n }, (_, i) => i);
    for (let i = a.length - 1; i > 0; i--) { const k = Math.floor(r() * (i + 1)); [a[i], a[k]] = [a[k], a[i]]; }
    return a;
  }
  function backing(song, bar, zone) {
    const out = [];
    if (bar < 0 || bar >= song.bars) return out;
    const sec = song.sectionAt(bar), kind = sec.kind, st = GROOVES[song.groove] || GROOVES.house;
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

    const style = sec.style || '', half = inSec * 2 >= sec.bars, last = left === 0;
    // (how the DROP after this build comes in: `through` keeps the build going to the bar line; a drop that comes
    // in `late` holds its drums back for its first bar)
    const through = build && song.sectionAt(sec.bar + sec.bars).style === 'through', stop = through ? 16 : 12;
    const held = drop && style === 'late' && inSec === 0 && sec.bars > 4;
    const kv = (st.mix && st.mix.kick) || 1, back = st.back[0];
    const kicks = (steps, vel) => steps.forEach(x => { if (!(breath(x) && !tight)) ev(x, 'kick', { vel: vel * kv }); });
    const hats = (steps, vel) => steps.forEach(x => ev(x, 'hat', { vel }));
    // (a roll that grows: `n` hits of `part` on `steps`, from soft to loud through the bar)
    const roll = (part, steps, from, to) => steps.forEach((x, k) => ev(x, part, { vel: from + (to - from) * (steps.length > 1 ? k / (steps.length - 1) : 1) }));
    // (the steps of a build's last bar: up to its silent last beat, or to the bar line where the drop comes `through`)
    const upTo = step => { const a = []; for (let x = 0; x < stop; x += step) a.push(x); return a; };

    // Drums. A groove's own kick in a drop and a verse. The intro, the build and the break are played in the way
    // their section drew (STYLES): until 2026-11-25 every track opened on its kick and hats alone, every build was
    // the same snare roll and every break the same held chord (owner: "the start is the same in all of them")
    if ((drop && !held) || verse) kicks(st.kick, drop ? 1 : 0.85);
    else if (intro) {
      if (style === 'beat' || (half && (style === 'hats' || style === 'bass')) || (last && (style === 'pad' || style === 'stabs'))) kicks(st.kick, 0.7);
      else if (style === 'claps') kicks(last ? FOUR : [0], 0.7);
      else if (style === 'stabs') kicks([0], 0.7);
      else if (style === 'arp' && half) kicks([0, 8], 0.7);
      if (style === 'claps') st.back[1].forEach(x => ev(x, back, { vel: 0.55 }));
      if (style === 'hats' && last) roll('snare', [8, 10, 11], 0.4, 0.65);
      if (style === 'hats' && st.perc) for (const part in st.perc) st.perc[part].forEach((x, k) => ev(x, part, { vel: 0.5, midi: k % 2 }));
    } else if (build) {
      if (style === 'kick') {
        // The kick itself rolls: every beat, then eighths, then sixteenths; claps on the backbeat until the last bar
        if (left >= 2) kicks(FOUR, 0.85); else if (left === 1) E8.forEach(x => ev(x, 'kick', { vel: 0.8 * kv })); else roll('kick', upTo(1), 0.5 * kv, 0.9 * kv);
        if (left >= 1) [4, 12].forEach(x => ev(x, 'clap', { vel: 0.6 }));
      } else if (style === 'clap') {
        // Claps close in: the backbeat, then every beat, then eighths; the kick leaves after the first bars
        if (left >= 2) { kicks([0, 8], 0.85); [4, 12].forEach(x => ev(x, 'clap', { vel: 0.6 })); }
        else if (left === 1) roll('clap', FOUR, 0.55, 0.7);
        else roll('clap', upTo(2), 0.6, 0.9);
      } else if (style === 'hat') {
        // No kick at all: the hats run from eighths to sixteenths and grow, a snare marks each bar
        ev(0, 'snare', { vel: 0.6 });
        if (left >= 2) roll('hat', E8, 0.4, 0.45); else if (left === 1) roll('hat', E8.concat(S16).sort((p, q) => p - q), 0.4, 0.65); else roll('hat', upTo(1), 0.5, 0.85);
      } else if (style === 'stomp') {
        // Half time: kick on one, snare on three; then both twice as often; the last bar trades them in eighths
        if (left >= 2) { kicks([0], 0.9); ev(8, 'snare', { vel: 0.7 }); }
        else if (left === 1) { kicks([0, 8], 0.9); [4, 12].forEach(x => ev(x, 'snare', { vel: 0.7 })); }
        else { (through ? FOUR : [0, 4, 8]).forEach(x => ev(x, 'kick', { vel: 0.9 * kv })); roll('snare', through ? [2, 6, 10, 11, 14, 15] : [2, 6, 10, 11], 0.6, 0.9); }
      } else {
        // 'snare': the kick thins out and stops (every beat, then beats 1 and 3, then nothing in the last bar) under
        // a snare roll: eighths, then sixteenths that grow
        if (left >= 2) FOUR.forEach(x => ev(x, 'kick', { vel: 0.85 }));
        else if (left === 1) [0, 8].forEach(x => ev(x, 'kick', { vel: 0.8 }));
        const from = left === 0 ? 0 : left === 1 ? 0 : 16;
        for (let x = from; x < (left === 0 ? stop : 16); x += left === 0 ? 1 : 2) {
          ev(x, 'snare', { vel: 0.35 + 0.5 * ((sec.bars - 1 - left) * 16 + x) / (sec.bars * 16) });
        }
      }
    } else if (brk) {
      if (style === 'half') { ev(0, 'kick', { vel: 0.7 }); ev(8, back, { vel: 0.5 }); }
      else if (style === 'pulse') hats(OFF, 0.5);
      else if (style !== 'arp' && style !== 'stab' && inSec === 0) ev(0, 'kick', { vel: 0.7 });
    }
    if ((drop && !held) || (verse && zone >= 1)) st.back[1].forEach(x => ev(x, st.back[0], { vel: drop ? 0.9 : 0.6 }));
    if (drop && !held && zone >= 2 && st.ghost) st.ghost[1].forEach(x => { if (!(st.ghost[0] === 'kick' && breath(x))) ev(x, st.ghost[0], { vel: 0.45 }); });
    // (the beat before a build's drop is silent in every way a build is played, so the drop has room to land)
    const introHats = intro && (style === 'beat' || style === 'hats' || style === 'stabs' || (style === 'bass' && inSec >= 1) || (half && (style === 'pad' || style === 'claps')) || (last && style === 'arp'));
    if ((introHats || verse || (drop && !held)) && zone >= 1) {
      // (no step sounds two hats: the open ones and the soft ones give way to the closed ones' places)
      const open = drop && zone >= 2 ? (st.open || (zone >= 3 ? st.hat : [])) : [];
      st.hat.forEach(x => { if (!open.includes(x)) ev(x, 'hat', { vel: 0.7 }); });
      open.forEach(x => ev(x, 'ohat', { vel: 0.7 }));
      if ((drop && zone >= 2) || (intro && style === 'hats')) st.fine.forEach(x => { if (!st.hat.includes(x) && !open.includes(x)) ev(x, 'hat', { vel: 0.4 }); });
      if (drop && zone >= 3) FOUR.forEach(x => { if (!st.hat.includes(x) && !open.includes(x) && !st.fine.includes(x)) ev(x, 'hat', { vel: 0.35 }); });
    }
    if (st.perc && ((drop && !held && zone >= 1) || (verse && zone >= 2))) {
      for (const part in st.perc) st.perc[part].forEach((x, k) => ev(x, part, { vel: drop ? 0.8 : 0.55, midi: k % 2 }));
    }
    if (drop && inSec === 0) { ev(0, 'crash', { len: 2, vel: 0.9 }); ev(0, 'impact', { len: 1, vel: 0.9 }); }
    else if (drop && ((inSec % 8 === 0 && zone >= 2) || (inSec === 1 && style === 'late' && sec.bars > 4))) ev(0, 'crash', { len: 2, vel: inSec === 1 ? 0.8 : 0.5 });

    // Bass: a COLD floor still has one (duller, see `vel`), so a player who misses often still hears a song
    const bv = (zone === 0 ? 0.55 : 1) * ((st.mix && st.mix.bass) || 1);
    const line = (notes, vel) => notes.forEach(([x, up, len]) => ev(x, 'bass', { midi: ch.root + up, len: len / 4, vel: bv * vel * (x % 4 === 0 ? 1 : 0.85) }));
    if (drop) line(st.bass, 1);
    // (a verse plays the groove's own bass line thinned to every other note, so a verse has its groove's step and
    // not the one "one and three" every verse had)
    else if (verse) line(st.vbass || st.bass.filter((_, k) => k % 2 === 0), 0.9);
    else if (brk) {
      if (style === 'pulse') [0, 10].forEach(x => ev(x, 'bass', { midi: ch.root, len: 0.5, vel: bv * 0.6 }));
      else ev(0, 'bass', { midi: ch.root, len: 3.5, vel: bv * (style === 'arp' ? 0.45 : 0.6) });
    } else if (build && style === 'hat') {
      // (the build without a kick keeps a floor under its hats: the root in eighths, growing; silent in the last beat)
      (left === 0 ? upTo(2) : E8).forEach((x, k, a) => ev(x, 'bass', { midi: ch.root, len: 0.4, vel: bv * (0.4 + 0.4 * ((sec.bars - 1 - left) + k / a.length) / sec.bars) }));
    } else if (intro) {
      if (style === 'bass') line(st.bass, 0.75);
      else if (style === 'arp' && half) ev(0, 'bass', { midi: ch.root, len: 3.5, vel: bv * 0.6 });
      else if (style === 'beat' && last) [8, 12].forEach(x => ev(x, 'bass', { midi: ch.root, len: 0.75, vel: bv * 0.8 }));
    }

    // Chords
    const ci = song.chordIndex(bar);
    const arps = vel => (st.arp || E8).forEach((x, k) => { if (!breath(x)) ev(x, 'arp', { midi: ch.tones[[0, 2, 1, 3][k % 4]] + 12, len: 0.25, vel }); });
    if ((drop && zone >= 2) || (intro && style === 'stabs') || (brk && style === 'stab')) st.stab.forEach(x => { if (!breath(x)) ev(x, 'stab', { midi: ch.tones[0], chord: ci, len: st.stabLen, vel: (x === 0 ? 1 : 0.8) * (drop ? 1 : 0.6) }); });
    if ((verse && zone >= 2) || (brk && style !== 'stab') || build) ev(0, 'pad', { midi: ch.tones[0], chord: ci, len: build && left === 0 && !through ? 3 : 4, vel: build ? 0.5 + 0.4 * (inSec / sec.bars) : 0.7 });
    if (intro && style === 'pad') ev(0, 'pad', { midi: ch.tones[0], chord: ci, len: 4, vel: 0.6 + 0.2 * (inSec / sec.bars) });
    if (drop && zone >= 3) arps(0.5);
    else if ((intro && (style === 'arp' || (style === 'pad' && half))) || (brk && style === 'arp')) arps(brk ? 0.55 : 0.42);

    // A drop that is followed by another drop stops for its last beat, so the second one can land (not where that
    // one comes in `through`): only the sweep into the word sounds there
    const again = drop && last && song.sectionAt(bar + 1).kind === 'drop' && song.sectionAt(bar + 1) !== sec && song.sectionAt(bar + 1).style !== 'through';
    if (again) for (let i = out.length - 1; i >= 0; i--) if (out[i].beat >= b0 + 3 - 1e-6) out.splice(i, 1);
    // Rises and falls
    if (build && left === 1) ev(0, 'riser', { len: through ? 8 : 7, vel: 0.8 });
    if (!build && !tight) {
      for (let q = 0; q < 4; q++) if (gateAt.has(b0 + q + 1) && !(drop && inSec === 0 && q === 0)) ev(q * 4, 'sweep', { len: 1, vel: 0.5 });
    }
    return out;
  }

  // ---------- A song ----------
  function build(o) {
    const diff = SLOTS[o.diff] ? o.diff : 'EASY', mix = !!o.mix, words = Math.max(0, Math.floor(o.words) || 0);
    const trackId = String(o.trackId || ''), stage = mix ? 0 : Math.floor(o.stage) || 0;
    const tag = tagOf(trackId, stage, mix, o.date);
    const seed = ARC.hash32(tag), rnd = ARC.rng(seed);
    // (o.bpm: an exact tempo, for the coach's plain beat)
    const bpm = o.bpm > 0 ? o.bpm : bpmOf(o.bpmSlot, trackId, turnOf(trackId, stage, mix, o.date));
    // (o.intro: 4 asks for the long intro whatever the stage drew: game.js, when a hint has to be read first)
    const introBars = o.intro === 4 && !mix ? 4 : introOf(trackId, turnOf(trackId, stage, mix, o.date), mix);
    const formNo = Number.isInteger(o.form) && FORMS[o.form] ? o.form : formTurn(trackId, stage, mix, o.date);
    const { gates, endBeat, form, rhythms } = layout({ words, diff, introBars, phrased: !!o.phrased, form: formNo, tag });
    const endBar = endBeat / 4, bars = endBar + 1;

    // The sound of the stage, drawn apart from its tune (so a change here never moves a note of a chart): the
    // groove by the stage's place in its pack, then the mode, the key and the voices of the bass and the chords
    const snd = ARC.rng(ARC.hash32(tag + '|sound'));
    const order = grooveOrder(trackId), turn = turnOf(trackId, stage, mix, o.date);
    const groove = GROOVES[o.groove] ? o.groove : order[turn % order.length], G = GROOVES[groove];
    const pool = G.modes.map(m => [m, MODES[m].w]);
    let roll = snd() * pool.reduce((t, x) => t + x[1], 0), mode = pool[0][0];
    for (const [m, w] of pool) { mode = m; if ((roll -= w) <= 0) break; }
    if (MODES[o.mode]) mode = o.mode;
    // The key moves a fourth from one stage of a pack to the next, so seven stages in a row are in seven keys
    const ki = (ARC.hash32('key|' + trackId) + turn * 3) % ROOTS.length;
    const key = { root: ROOTS[ki], name: NAMES[ki] + ' ' + MODES[mode].name, mode };
    const one = a => a[Math.floor(snd() * a.length)];
    const kit = { kick: G.kit.kick, clap: G.kit.clap, hat: G.kit.hat, bass: one(G.kit.bass), stab: one(G.kit.stab), arp: G.kit.arp || 'saw' };
    // The voice of the lead, the notes the player plays (synth.js LEADS, over the theme's own colour): the next of
    // the pack's turn, so two stages next to each other are not played on the same instrument
    kit.lead = LEAD_IDS[styleTurn('lead', trackId, LEAD_IDS.length)[turn % LEAD_IDS.length]];
    // How fast the chords move (HARMONY): one a bar, one every two bars, the first held for two, or back to the first
    let hr = snd() * HARMONY.reduce((t, x) => t + x[1], 0), harm = HARMONY[0][0];
    for (const [pat, wt] of HARMONY) { harm = pat; if ((hr -= wt) <= 0) break; }
    const LOOPS = MODES[mode].loops;
    const la = Math.floor(rnd() * LOOPS.length), lb = (la + 1 + Math.floor(rnd() * (LOOPS.length - 1))) % LOOPS.length;
    const loops = [LOOPS[la].map(n => chordOf(key, mode, n, G.sev)), LOOPS[lb].map(n => chordOf(key, mode, n, G.sev))];
    const chords = loops[0].concat(loops[1]);

    // How each section is played (backing, below): the intro, every BUILD and every BREAK take a way of their own,
    // by the stage's place in its pack, and the builds and breaks of one track differ from each other
    const nth = {};
    form.forEach(sec => {
      const list = STYLES[sec.kind];
      if (!list) return;
      const k = nth[sec.kind] = (nth[sec.kind] || 0) + 1;
      sec.style = list[(styleTurn(sec.kind, trackId, list.length)[turn % list.length] + k - 1) % list.length];
    });
    // The END bar belongs to the last section (a track that is all intro has no other)
    form[form.length - 1].bars += 1;

    const song = {
      v: V, seed, trackId, stage, diff, mix, bpm, key, groove, mode, kit, style: groove,
      introBars, bars, beats: bars * 4, slotPattern: SLOTS[diff].slice(), phrased: !!o.phrased, formNo, rhythms,
      gates, endBeat, form, chords, hook: null, loop: null, homeBar: 0
    };
    song.sectionAt = bar => {
      for (let i = form.length - 1; i >= 0; i--) if (bar >= form[i].bar) return form[i];
      return form[0];
    };
    // One chord a bar; a DROP plays the second loop. The count restarts with each section, so every section opens
    // on its loop's first chord
    song.chordIndex = bar => { const s = song.sectionAt(bar), L = harm.length; return (s.kind === 'drop' ? 4 : 0) + harm[((bar - s.bar) % L + L) % L]; };
    song.harmony = harm;
    song.chordAt = bar => chords[song.chordIndex(bar)];
    // A bar whose chord is the tonic's, for the END chord
    song.homeBar = (() => { for (let b = 0; b < bars; b++) if (song.chordAt(b).tonic) return b; return 0; })();

    const firstBeat = {};
    form.forEach(s => { if (s.kind === 'drop') firstBeat[s.bar * 4] = true; });
    gates.forEach(g => { g.drop = !!firstBeat[g.beat]; });
    song.gateBeats = new Set(gates.map(g => g.beat));

    // The tune, then a breath around every word: no note of the hook starts within half a beat of a gate (the
    // gate is the word's own chord, and the tune runs into it), nor from the beat before the END bar on
    const hook = composeHook(song, rnd).filter(n => {
      if (n.beat > endBeat - 1 - 1e-6) return false;
      for (const g of gates) { if (g.beat > n.beat + 1.5) break; if (n.beat > g.beat - 0.5 + 1e-6 && n.beat < g.beat + 0.5 - 1e-6) return false; }
      return true;
    });
    // Above EASY the tune runs into every word: two eighths lead to the gate (the beat before it and the eighth
    // between), so the answer is the note the phrase lands on and not a stop after it. Not before the first gate
    // of a DROP (that beat is silent), nor where a long note of the tune is still sounding
    if (diff !== 'EASY') {
      const lr = ARC.rng(ARC.hash32(tag + '|lead')), RUNS = [[1, 2], [2, 1], [0, 3], [3, 0], [1, 3], [2, 0]];
      gates.forEach(g => {
        const run = RUNS[Math.floor(lr() * RUNS.length)];
        if (g.drop || g.beat < 1) return;
        [1, 0.5].forEach((d, j) => {
          const beat = g.beat - d, at = hook.find(n => Math.abs(n.beat - beat) < 1e-6);
          if (at) { at.lead = true; return; }
          if (hook.some(n => n.beat < beat && n.beat + n.len > beat + 1e-6)) return;
          hook.push({ beat, len: 0.5, tone: run[j], midi: 0, rank: rankOf(Math.round(beat * 4) % 16), bar: Math.floor(beat / 4), lead: true });
        });
      });
    }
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
    const song = build({ trackId: 'coach', stage: 0, words: 0, diff: diff || 'EASY', bpmSlot: 110, bpm: 120, groove: 'house', mode: 'minor' });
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

  // The groove of a stage of a pack, as build() draws it (the lobby names it before any song is built)
  const grooveOf = (trackId, stage) => { const o = grooveOrder(String(trackId || '')); return o[Math.max(0, (Math.floor(stage) || 1) - 1) % o.length]; };
  ARC.song = { V, CLUB_BPM, SLOTS, RHYTHMS, FORMS, STYLES, CELLS, PHRASES, HARMONY, LEAD_IDS, introOf, bpmOf, turnOf, GROOVES, GROOVE_NAMES, MODES, build, plain, formOf, gatesOf, layout, endBeatOf, mixWords, grooveOrder, grooveOf, formOrder };
})();
