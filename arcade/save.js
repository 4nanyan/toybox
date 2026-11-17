// What the arcade keeps on this device (ARC.save): records and their grades, XP and level, tonight's set, play
// days, themes, the last view, the coach steps, and the reading and writing of hashes. No screen code here: the
// lobby and the result draw. Loading the file writes nothing; init() runs the migration when the page boots.
// The record stores are also read and merged by the home page (shared/toybox.js: the Today tile and the backup),
// so their format never changes: one object per store, "<track id>|<DIFF>|<mode>" -> { score, rank, acc, combo, fc,
// date, gr, gm }.
(() => {
  'use strict';
  const ARC = window.ARC;
  const { store, DIFF_IDS } = ARC;
  const P = ARC.packs;
  const isObj = v => !!v && typeof v === 'object' && !Array.isArray(v);

  // ---------- Keys ----------
  // v2: records since beat timing. Earlier records (v1, judged on answer speed) are never compared with them, but
  // still mark stages as cleared and keep the themes they won. v1 is only read (and its ranks brought up to date)
  const BEST_KEY = 'arcade-best-v2', OLD_BEST_KEY = 'arcade-best-v1';
  const FEATS_KEY = 'arcade-feats-v1', GRADES_KEY = 'arcade-grades-v1', XP_KEY = 'arcade-xp-v1';
  const TONIGHT_KEY = 'arcade-challenge-v1', DAYS_KEY = 'arcade-days-v1', LAST_KEY = 'arcade-last-v1', COACH_KEY = 'arcade-coach-v1';
  // Record modes. The club game writes its own (the precedent of 2026-11-11: a new engine and a new score scale
  // get new keys, so scores are only ever compared with scores of the same game): stage n = 's<n>d', the 1-minute
  // mix = 'rushd'. Older modes stay stored and are read, never written: 's<n>r' and 's<n>' (stages), 'rush', 'allr'
  const MIX_MODE = 'rushd', OLD_MIX_MODE = 'rush';
  const stageMode = n => `s${n}d`;
  const stageModes = n => [`s${n}d`, `s${n}r`, `s${n}`];
  const key = (trackId, diff, mode) => `${trackId}|${diff}|${mode}`;
  // A stage number as hashes, links and saved views carry it: a whole number from 1 to 99, else 0 (none)
  const stageNum = v => {
    const n = typeof v === 'number' ? v : typeof v === 'string' && /^\d+$/.test(v) ? Number(v) : NaN;
    return Number.isInteger(n) && n >= 1 && n <= 99 ? n : 0;
  };

  // ---------- Grades ----------
  // Two grades, side by side (owner, 2026-11-15). The rank says how the hands did: S, A, B, C, D from the timing
  // accuracy (F: the crowd is gone; never stored). The mark says how the words did: "+" every word right, "-" fewer
  // than MARK_MINUS % right, nothing in between; it is given on every difficulty, each on its own record (owner,
  // 2026-11-17; until then on EASY only), never to a mix. Shown together like school grades (S+,
  // A, B-). The mark outranks the rank: B+ is above a plain A, because knowing every word is the point.
  // These lines never move: stored ranks are worked out again from the stored accuracy (init)
  const RANKS = ['F', 'D', 'C', 'B', 'A', 'S'], MARKS = ['-', '', '+'], MARK_MINUS = 80;
  const rankOf = acc => (acc >= 90 ? 'S' : acc >= 80 ? 'A' : acc >= 70 ? 'B' : acc >= 60 ? 'C' : 'D');
  // (SS and SSS existed until 2026-11-15: old records and challenges read as S)
  const rankIdx = r => RANKS.indexOf(/^S/.test(r || '') ? 'S' : r);
  const markOf = (right, total) => (!total ? '' : right === total ? '+' : right / total * 100 < MARK_MINUS ? '-' : '');
  // The grade a record shows: gr/gm are the rank and mark of its single best run; a record from before the mark
  // existed shows its rank
  // (a grade is only ever a rank letter and a mark: anything else in a stored record, from a damaged or hand-made
  // backup, is never shown as it stands)
  const gradeOf = b => {
    if (!b) return null;
    const i = typeof b.gr === 'string' ? rankIdx(b.gr) : -1;
    return i >= 0 ? { rank: RANKS[i], mark: b.gm === '+' ? '+' : b.gm === '-' ? '-' : '' } : { rank: RANKS[rankIdx(b.rank)] || 'D', mark: '' };
  };
  const gradeNum = g => (g ? MARKS.indexOf(g.mark || '') * 10 + rankIdx(g.rank) : -99);
  // (a minus is stored as the hyphen '-' and shown as the minus sign, U+2212)
  const gradeText = g => (g ? g.rank + (g.mark === '+' ? '+' : g.mark === '-' ? '−' : '') : '');
  const betterGrade = (a, b) => (gradeNum(b) > gradeNum(a) ? b : a);

  // ---------- Reading the stores ----------
  // The lobby asks for a ladder per stage, so one drawing reads the stores hundreds of times: the parsed value is
  // kept for as long as the stored text is the same (another tab or the home page's restore changes the text).
  // What read() returns is shared: never change it; writers take their own copy with store.get
  const CACHE = {};
  function read(k) {
    const raw = store.raw(k), c = CACHE[k];
    if (c && c.raw === raw) return c.val;
    let val = null;
    if (raw !== null) { try { val = JSON.parse(raw); } catch (e) {} }
    CACHE[k] = { raw, val };
    return val;
  }
  // The shadow of the grades (arcade-grades-v1: { "<record key>": "S+" }, written with every record). The home
  // page's restore rebuilds a record that exists on both devices from score, rank, acc, combo, fc and date alone,
  // so its gr/gm (a "+" once won) would be lost: a v2 record without a grade gets it back from here
  const shadowGrade = s => {
    const m = typeof s === 'string' ? /^([SABCDF])([+\-−]?)$/.exec(s) : null;
    return m ? { rank: m[1], mark: m[2] === '+' ? '+' : m[2] ? '-' : '' } : null;
  };
  const shadowText = g => { const i = g ? rankIdx(g.rank) : -1; return i < 0 ? '' : RANKS[i] + (g.mark === '+' ? '+' : g.mark === '-' ? '-' : ''); };
  // The grade to give back. The kept grade is this device's own best run; the restore keeps the better rank of
  // the two devices. A merged rank above the kept grade's rank means a better run on the other device, whose mark
  // is not known: its rank alone is shown, unless the kept grade has a "+" (which outranks any rank). With the
  // same rank the kept grade stands, so a "-" is not lost by restoring a backup onto the device it came from
  const regrade = (r, kept) => {
    const i = rankIdx(r.rank), g = kept.mark !== '+' && i > rankIdx(kept.rank) ? { rank: RANKS[i], mark: '' } : kept;
    return Object.assign({}, r, { gr: g.rank, gm: g.mark });
  };
  // The records of one store: objects only (a null or broken entry is no record), v2 with its grades given back
  const VIEWS = {};
  function recsOf(k) {
    const src = read(k), sh = k === BEST_KEY ? read(GRADES_KEY) : null, v = VIEWS[k];
    if (v && v.src === src && v.sh === sh) return v.recs;
    // (no prototype: a key such as "__proto__" in a damaged store is then a key like any other)
    const recs = Object.create(null);
    if (isObj(src)) {
      Object.keys(src).forEach(id => {
        const r = src[id];
        if (!isObj(r)) return;
        const kept = !r.gr && isObj(sh) ? shadowGrade(sh[id]) : null;
        recs[id] = kept ? regrade(r, kept) : r;
      });
    }
    VIEWS[k] = { src, sh, recs };
    return recs;
  }
  // Both stores as one: an old record counts unless the same key has a newer one
  const merged = () => Object.assign({}, recsOf(OLD_BEST_KEY), recsOf(BEST_KEY));
  const copy = r => (r ? Object.assign({}, r) : null);
  const all = () => { const m = merged(); Object.keys(m).forEach(k => { m[k] = copy(m[k]); }); return m; };
  const best = (trackId, diff, mode) => copy(recsOf(BEST_KEY)[key(trackId, diff, mode)]);
  const mixBest = (trackId, diff) => best(trackId, diff, MIX_MODE);

  // ---------- Stages ----------
  // A stage is cleared at a difficulty by any recorded run of it, in this game or an earlier one, and its ladder
  // shows the best grade of them all: a "+" or an S won before the rebuild stays. (Scores are another matter: the
  // best score of a stage is best(trackId, diff, stageMode(n)), this game's alone.)
  function stageGrade(trackId, diff, n) {
    const v2 = recsOf(BEST_KEY), v1 = recsOf(OLD_BEST_KEY);
    return stageModes(n).reduce((top, m) => { const k = key(trackId, diff, m); return betterGrade(top, gradeOf(v2[k] || v1[k])); }, null);
  }
  const stageCleared = (trackId, diff, n) => !!stageGrade(trackId, diff, n);
  const ladder = (trackId, n) => { const out = {}; DIFF_IDS.forEach(d => { out[d] = stageGrade(trackId, d, n); }); return out; };
  const stageCount = n => Math.min(99, Math.max(0, Math.floor(Number(n)) || 0));
  function clearedCount(trackId, diff, count) {
    let k = 0;
    for (let n = 1; n <= stageCount(count); n++) if (stageCleared(trackId, diff, n)) k++;
    return k;
  }

  // ---------- Writing a record ----------
  // score, rank, acc, combo and fc are each the best ever on this key (they may come from different runs); the date
  // is that of the best score (a UTC date, as before); gr/gm are the grade of the one best run, mark first, so a
  // "+" once won stays. A tie in score is not a new record. (An old record without acc or combo turns them into
  // null for one run, as it always did; no record of this game lacks them.)
  function put(k, rec) {
    const got = store.get(BEST_KEY), list = isObj(got) ? got : {};
    const old = recsOf(BEST_KEY)[k] || null;
    const isNew = !old || rec.score > old.score;
    const out = {
      score: Math.max(rec.score, old ? old.score : 0),
      rank: old && rankIdx(old.rank) > rankIdx(rec.rank) ? old.rank : rec.rank,
      acc: Math.max(rec.acc, old ? old.acc : 0),
      combo: Math.max(rec.combo, old ? old.combo : 0),
      fc: rec.fc || !!(old && old.fc),
      date: isNew ? new Date().toISOString().slice(0, 10) : old.date
    };
    const g = betterGrade(gradeOf(old), { rank: rec.rank, mark: rec.mark || '' });
    out.gr = g.rank; out.gm = g.mark;
    list[k] = out;
    store.set(BEST_KEY, list);
    const was = store.get(GRADES_KEY), sh = isObj(was) ? was : {}, txt = shadowText(g);
    if (txt && sh[k] !== txt) { sh[k] = txt; store.set(GRADES_KEY, sh); }
    return { isNew, prev: copy(old), rec: copy(out) };
  }
  // A finished run, from the game: { trackId, kind, stage (n, or 0 for the mix), mode: 'stage' | 'mix', diff, score,
  // acc, rank, mark, combo, fc, stopped, failed, judged, allBoxes }. Recorded: a run that was not stopped and not
  // failed, with at least one judgement; My review boxes record only their mix played with every non-empty box on
  // (any other choice of boxes is an easier game). A mix draws different words every time: it keeps its rank only.
  // Returns { counted, isNew, prev, rec, grade }: prev is the record before, rec the one that stands now (prev
  // again when the run did not count), grade its grade
  function record(run) {
    run = run || {};
    const mix = run.mode === 'mix', n = stageNum(run.stage);
    const valid = typeof run.trackId === 'string' && !!run.trackId && !run.trackId.includes('|') && DIFF_IDS.includes(run.diff)
      && (mix || (run.mode === 'stage' && n > 0)) && Number.isFinite(run.score) && Number.isFinite(run.acc);
    const k = valid ? key(run.trackId, run.diff, mix ? MIX_MODE : stageMode(n)) : '';
    const mine = run.kind === 'mine' || /^mine-/.test(run.trackId || '');
    const counted = valid && !run.stopped && !run.failed && run.judged > 0 && (!mine || (mix && !!run.allBoxes));
    if (!counted) { const prev = k ? copy(recsOf(BEST_KEY)[k]) : null; return { counted: false, isNew: false, prev, rec: prev, grade: gradeOf(prev) }; }
    // (the home page's Today tile and its backup merge only know the ranks D to S on a record)
    const rank = rankIdx(run.rank) > 0 ? RANKS[rankIdx(run.rank)] : rankOf(run.acc);
    const mark = !mix && (run.mark === '+' || run.mark === '-') ? run.mark : '';
    const res = put(k, { score: run.score, rank, mark, acc: run.acc, combo: Number(run.combo) || 0, fc: !!run.fc });
    return { counted: true, isNew: res.isNew, prev: res.prev, rec: res.rec, grade: gradeOf(res.rec) };
  }

  // ---------- Migration (once per page load, from main.js) ----------
  // Ranks are worked out from accuracy, so older records follow the current scale; a theme won with the old SSS
  // rank stays won. A store with nothing to change is not written again
  const featsStore = () => { const f = store.get(FEATS_KEY); return isObj(f) ? f : {}; };
  function init() {
    [BEST_KEY, OLD_BEST_KEY].forEach(k => {
      const list = store.get(k);
      if (!isObj(list)) return;
      const recs = Object.values(list).filter(isObj);
      if (recs.some(r => r.rank === 'SSS')) { const f = featsStore(); if (!f.gold) { f.gold = true; store.set(FEATS_KEY, f); } }
      let changed = false;
      recs.forEach(r => { if (typeof r.acc === 'number') { const rank = rankOf(r.acc); if (r.rank !== rank) { r.rank = rank; changed = true; } } });
      if (changed) store.set(k, list);
    });
    // Grades: a record that has one is copied to the shadow (also those won before the shadow existed); one that
    // lost it in a restore gets it back
    const list = store.get(BEST_KEY);
    if (!isObj(list)) return;
    const was = store.get(GRADES_KEY), sh = isObj(was) ? was : {};
    let back = false, noted = false;
    Object.keys(list).forEach(k => {
      let r = list[k];
      if (!isObj(r)) return;
      if (!r.gr) {
        const kept = shadowGrade(sh[k]);
        if (!kept) return;
        r = list[k] = regrade(r, kept); back = true;
      }
      const txt = shadowText(gradeOf(r));
      if (txt && sh[k] !== txt) { sh[k] = txt; noted = true; }
    });
    if (back) store.set(BEST_KEY, list);
    if (noted) store.set(GRADES_KEY, sh);
  }

  // ---------- Themes: unlocked by arcade achievements in any pack, read from the saved records ----------
  function feats() {
    const recs = merged(), list = Object.values(recs), f = featsStore();
    const diffs = new Set(Object.keys(recs).map(k => k.split('|')[1]).filter(d => DIFF_IDS.includes(d)));
    return { s: list.some(r => /^S/.test(r.rank || '')), sss: !!f.gold || list.some(r => r.gr === 'S' && r.gm === '+'),
      combo: list.reduce((m, r) => Math.max(m, Number(r.combo) || 0), 0), pack: !!f.pack, diffs: diffs.size };
  }
  // A pack counts as cleared once every stage has a record at any difficulty (difficulties may be mixed); only
  // the first such pack is kept. It is noted when the pack's stages are known (the lobby shows it, a run ends),
  // since stage counts come with the pack. Returns true when this call noted it
  function notePackCleared(trackId, count) {
    const x = P.find(trackId), n = stageCount(count);
    if (!x || x.t.kind === 'mine' || n < 3) return false;
    for (let i = 1; i <= n; i++) if (!DIFF_IDS.some(d => stageCleared(trackId, d, i))) return false;
    const f = featsStore();
    if (f.pack) return false;
    f.pack = trackId; store.set(FEATS_KEY, f);
    return true;
  }
  const THEMES = [
    { id: 'neon', unlocked: () => true },
    { id: 'sunset', unlocked: (f = feats()) => !!f.s },
    { id: 'aurora', unlocked: (f = feats()) => f.combo >= 100 },
    { id: 'gold', unlocked: (f = feats()) => !!f.sss },
    { id: 'ocean', unlocked: (f = feats()) => !!f.pack },
    { id: 'volt', unlocked: (f = feats()) => f.diffs >= 4 }
  ];
  // The theme in use: the chosen one while it is unlocked, else the default
  const theme = () => { const f = feats(), t = THEMES.find(x => x.id === ARC.prefs.theme && x.unlocked(f)); return t ? t.id : 'neon'; };

  // ---------- Play days (ISO 8601 dates of the local calendar) ----------
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  // Before this list existed, the dates of the saved records stand in (once)
  function days() {
    let list = store.get(DAYS_KEY);
    if (!Array.isArray(list)) {
      list = [...new Set([BEST_KEY, OLD_BEST_KEY].flatMap(k => Object.values(recsOf(k))).map(r => r.date).filter(d => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d)))].sort();
      store.set(DAYS_KEY, list);
    }
    return list;
  }
  function noteDay() {
    const list = days(), day = today();
    if (!list.includes(day)) { list.push(day); list.sort(); store.set(DAYS_KEY, list.slice(-400)); }
  }
  const dayNum = iso => Math.round(Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10)) / 86400000);
  // Days in a row up to today, or up to yesterday: the streak stands until a whole day passes without a run
  function streak() {
    const set = new Set(days().filter(d => typeof d === 'string').map(dayNum)), t = dayNum(today());
    let n = set.has(t) ? t : t - 1, k = 0;
    while (set.has(n)) { k++; n--; }
    return k;
  }
  // Best grade, longest combo and the streak, from every saved record
  function stats() {
    let grade = null, combo = 0;
    [BEST_KEY, OLD_BEST_KEY].forEach(k => Object.values(recsOf(k)).forEach(r => {
      grade = betterGrade(grade, gradeOf(r));
      combo = Math.max(combo, Number(r.combo) || 0);
    }));
    return { grade, combo, streak: streak() };
  }

  // ---------- Tonight's set: one a day, the same rule for everyone that day (seeded by the date, no server) ----------
  // The day's seed picks the kind (a rank or an accuracy to reach in the 1-minute mix) and which of the player's
  // packs: the packs already played (any record), or before any, the first pack of each course shown on the home
  // page. The target sits just above the player's own best mix on that pack at its difficulty. It is worked out
  // once a day and kept, so a new record the same day does not move it. Stored as { date, track, diff, type,
  // target, best, done, at? }
  const TONIGHT_XP = 600, TONIGHT_TYPES = ['rank', 'acc'];
  function candidates() {
    const hid = store.get('toybox-home-hidden'), hidden = Array.isArray(hid) ? hid : [];
    const shown = P.COURSES.filter(c => !hidden.includes(c.id));
    const list = [];
    (shown.length ? shown : P.COURSES).forEach(c => c.tracks.forEach(t => { if (P.playable(t) && t.kind !== 'mine') list.push({ c, t }); }));
    const ids = new Set(Object.keys(merged()).map(k => k.split('|')[0]));
    const played = list.filter(x => ids.has(x.t.id));
    if (played.length) return played.map(x => x.t);
    const seen = new Set();
    return list.filter(x => { if (seen.has(x.c.id)) return false; seen.add(x.c.id); return true; }).map(x => x.t);
  }
  const tonightOk = (ch, day) => isObj(ch) && ch.date === day && !!P.find(ch.track) && DIFF_IDS.includes(ch.diff)
    && (ch.type === 'rank' ? rankIdx(ch.target) >= 0 : ch.type === 'acc' && Number.isFinite(ch.target));
  function tonight() {
    const day = today(), was = store.get(TONIGHT_KEY);
    if (tonightOk(was, day)) return was;
    const cand = candidates();
    if (!cand.length) return null;
    // The draw is the one the arcade always made (seed % 3 for the kind, the rest for the pack), so the pack of a
    // day stays the same; the first of the three kinds was a combo target, cut with the combo's role in the game:
    // those days draw a rank or an accuracy by another bit of the seed
    const h = ARC.hash32(day), slot = h % 3, t = cand[Math.floor(h / 3) % cand.length];
    const type = slot ? TONIGHT_TYPES[slot - 1] : TONIGHT_TYPES[(h >>> 12) & 1];
    // Difficulty and target come from this game's records and the mixes of the game before it (v2), not from v1
    const recs = recsOf(BEST_KEY);
    const mixOf = d => recs[key(t.id, d, MIX_MODE)] || recs[key(t.id, d, OLD_MIX_MODE)] || null;
    const withMix = DIFF_IDS.filter(mixOf);
    const withAny = DIFF_IDS.filter(d => Object.keys(recs).some(k => k.startsWith(`${t.id}|${d}|`)));
    const diff = (withMix.length ? withMix : withAny).pop() || ARC.prefs.diff;
    const b = mixOf(diff);
    // The next rank up (at least B, at most S), or three points more accuracy (at least 70)
    const target = type === 'rank' ? (b ? RANKS[Math.min(RANKS.length - 1, Math.max(RANKS.indexOf('B'), rankIdx(b.rank) + 1))] : 'B')
      : (b ? Math.min(100, Math.max(70, (Number(b.acc) || 0) + 3)) : 75);
    const had = b ? (type === 'rank' ? b.rank : b.acc) : null;
    const ch = { date: day, track: t.id, diff, type, target, best: had === undefined ? null : had, done: false };
    store.set(TONIGHT_KEY, ch);
    return ch;
  }
  // A finished mix on the day's pack and difficulty that reaches the target clears it (once)
  function tonightMet(run) {
    const ch = tonight();
    if (!ch || ch.done || !run || run.stopped || run.failed || run.mode !== 'mix' || run.trackId !== ch.track || run.diff !== ch.diff) return false;
    if (!(ch.type === 'rank' ? rankIdx(run.rank) >= rankIdx(ch.target) : run.acc >= ch.target)) return false;
    ch.done = true; ch.at = new Date().toISOString();
    store.set(TONIGHT_KEY, ch);
    return true;
  }

  // ---------- XP and level ----------
  // A run earns by its score, its length in words and its difficulty: a perfect 50-word stage on EASY is 1250 XP.
  // Stopped and failed runs earn too (they were played). Level L needs 500 x L more XP than the one before
  const XP_K = { EASY: 1, NORMAL: 1.15, HARD: 1.3, EXTREME: 1.5 }, XP_MAX = 1e9;
  const xp = () => Math.min(XP_MAX, Math.max(0, Number((store.get(XP_KEY) || {}).xp) || 0));
  function levelOf(points) {
    // (the cap keeps a damaged store from counting levels for ever)
    let x = Math.min(XP_MAX, Number(points) || 0), L = 1, need = 500;
    while (x >= need) { x -= need; L++; need = 500 * L; }
    return { L, into: Math.round(x), need };
  }
  function xpFor(run, words) {
    if (!run || !(run.judged > 0)) return 0;
    const score = ARC.clamp(Number(run.score) || 0, 0, 1e6), n = ARC.clamp(Number(words) || 0, 0, 500);
    return Math.round(score / 1e6 * n * 25 * (XP_K[run.diff] || 1));
  }
  // After a run with at least one judgement: the play day, tonight's set, the XP. Returns what the result shows
  function award(run, words) {
    const before = xp();
    if (!run || !(run.judged > 0)) return { gain: 0, from: levelOf(before), to: levelOf(before), tonight: false };
    noteDay();
    const met = tonightMet(run);
    const gain = xpFor(run, words) + (met ? TONIGHT_XP : 0);
    store.set(XP_KEY, { xp: before + gain });
    return { gain, from: levelOf(before), to: levelOf(before + gain), tonight: met };
  }

  // ---------- The last view and the coach ----------
  // arcade-last-v1 { c, t, s }: course id, track id, stage number; the lobby opens there. A track that no longer
  // exists leaves its course; a course that no longer exists leaves nothing
  function viewOf(v) {
    if (!isObj(v)) return null;
    const x = typeof v.t === 'string' ? P.find(v.t) : null;
    const c = x ? x.c : typeof v.c === 'string' ? P.course(v.c) : null;
    if (!c) return null;
    const out = { c: c.id };
    if (x) { out.t = x.t.id; const n = stageNum(v.s); if (n) out.s = n; }
    return out;
  }
  const last = () => viewOf(store.get(LAST_KEY));
  function setLast(v) {
    const out = viewOf(v);
    if (out && JSON.stringify(out) !== JSON.stringify(store.get(LAST_KEY))) store.set(LAST_KEY, out);
  }
  // arcade-coach-v1: the steps of the first-run coach, 1 once passed or skipped ('under', the taps under a long
  // note, since 2026-11-17: a flag more in the same object, old data reads as before)
  const COACH_STEPS = ['tap', 'word', 'lane', 'hold', 'double', 'fade', 'under'];
  function coach() {
    const v = store.get(COACH_KEY), out = {};
    COACH_STEPS.forEach(s => { out[s] = isObj(v) && v[s] ? 1 : 0; });
    return out;
  }
  function setCoach(step, done = true) {
    const c = coach(), val = done ? 1 : 0;
    if (!COACH_STEPS.includes(step) || c[step] === val) return;
    c[step] = val;
    store.set(COACH_KEY, c);
  }

  // ---------- Hashes ----------
  // '#<courseId>' (the course pages link here), '#<trackId>' and '#<trackId>/<n>' (the study apps come back
  // with these). Returns { course } | { course, track } | { course, track, stage } or null for anything else; a
  // stage part that is not a whole number from 1 to 99 is left out (the lobby keeps n within the pack's stages)
  function readHash(hash) {
    if (typeof hash !== 'string') return null;
    const [h, sg] = hash.replace(/^#/, '').split('/');
    if (!h) return null;
    const x = P.find(h);
    if (x) { const out = { course: x.c.id, track: x.t.id }, n = stageNum(sg); if (n) out.stage = n; return out; }
    const c = P.course(h);
    return c ? { course: c.id } : null;
  }
  // The back= value the study apps accept (/^[a-z0-9-]+(\/\d{1,2})?$/) and the hash they return with
  const back = (trackId, stage) => { const n = stageNum(stage); return `${trackId}${n ? `/${n}` : ''}`; };
  const hashOf = v => (v && v.track ? `#${back(v.track, v.stage)}` : v && v.course ? `#${v.course}` : '');

  ARC.save = {
    BEST_KEY, OLD_BEST_KEY, RANKS, MARKS, MARK_MINUS, MIX_MODE, TONIGHT_XP, COACH_STEPS,
    init, rankOf, rankIdx, markOf, gradeOf, gradeNum, gradeText, betterGrade,
    stageMode, key, best, stageGrade, stageCleared, ladder, clearedCount, mixBest, record, all,
    feats, notePackCleared, THEMES, theme,
    xp, levelOf, xpFor, award,
    today, days, noteDay, streak, stats,
    tonight, tonightMet,
    last, setLast, coach, setCoach,
    readHash, hashOf, back,
    // The old arcade's names, for the tests that replay what it did with the same stores
    _old: { saveBest: (t, diff, mode, rec) => put(key(t.id, diff, mode), rec).isNew, chCandidates: candidates }
  };
})();
