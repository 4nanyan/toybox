// ACCA exam prep: the question engine shared by the study, review and mock pages. Five kinds of question, the
// kinds a computer-based ACCA exam uses (acca/tools/FORMAT.md): mc (one answer), mr (several answers, all or
// nothing), match (a column for each row), num (a number typed in) and fill (a statement or working with gaps to
// complete: numbers typed in, or a choice such as Add / Less, part marks gap by gap; multi-task questions only), plus
// write: a written answer (Section C of the Applied Skills papers), marked by the learner against a marking guide of
// points (or later by an AI the learner turns on); its marks are the guide's points ticked, up to the task's marks. The exam's drop-down and gap-fill items
// are drawn as mc, drag and drop as match, hot spot as mr. Pure parts (score, scoreMock, buildMock, rng) also run
// in Node for the tests (acca/tools/test_score.js); render() needs a page.
(() => {
  'use strict';

  // ---------- Pure ----------
  // A small seeded random source (mulberry32), so a mock built from a seed is the same every time
  function rng(seed) {
    let a = seed >>> 0;
    return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function shuffle(list, rnd) { const a = list.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  // An item is used once two reviews have stamped it (acca/tools/FORMAT.md)
  const live = q => !!q && Array.isArray(q.rev) && q.rev.includes('solve') && q.rev.includes('fact');
  const sameList = (a, b) => Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((v, i) => v === b[i]);
  // A typed number as the learner wrote it: commas as thousands separators, a leading currency sign or a trailing
  // % are allowed; anything else is no answer
  function parseNum(s) {
    if (typeof s === 'number') return Number.isFinite(s) ? s : NaN;
    // (an amount in brackets is negative, as accounts write it)
    let t = String(s == null ? '' : s).trim();
    const br = /^\((.*)\)$/.exec(t); if (br) t = '-' + br[1].trim();
    t = t.replace(/^[\u2212\u2013]/, '-').replace(/^([-+]?)\s*[$£€]/, '$1').replace(/%$/, '').replace(/,(?=\d{3}(\D|$))/g, '').trim();
    return /^[-+]?(\d+\.?\d*|\.\d+)$/.test(t) ? Number(t) : NaN;
  }
  // The gaps of a fill question (its lines with a gap, in order) and whether one gap's response is right. A number gap
  // is right within half a unit of its last place, whatever its sign (a deduction may be typed with or without its
  // minus or brackets: the line's label says which way it goes) unless the gap is signed: true
  const gapsOf = q => (q.lines || []).map((l, i) => (l.gap ? i : -1)).filter(i => i >= 0);
  function gapRight(g, r) {
    if (r == null || r === '') return false;
    if (Array.isArray(g.choose)) return r === g.answer;
    const v = parseNum(r), tol = 0.5 * Math.pow(10, -(g.dp || 0)) + 1e-9;
    return Number.isFinite(v) && (Math.abs(v - g.value) <= tol || (!g.signed && Math.abs(Math.abs(v) - Math.abs(g.value)) <= tol));
  }
  // A written answer's marks: the guide's points the learner ticked (r.ticks, indexes into q.guide), up to q.marks
  const writeGot = (q, r) => (r && Array.isArray(r.ticks) ? Math.min(q.marks, r.ticks.reduce((s, i) => s + ((q.guide[i] || {}).m || 0), 0)) : 0);
  const fillGot = (q, r) => gapsOf(q).filter(i => gapRight(q.lines[i].gap, Array.isArray(r) ? r[i] : null)).length;
  // Is a response right? (mr: the same set, in any order; num: equal once rounded to the answer's places)
  function right(q, r) {
    if (!q || r == null) return false;
    if (q.type === 'mc') return r === q.answer;
    if (q.type === 'mr') return Array.isArray(r) && sameList(r.slice().sort((x, y) => x - y), q.answer);
    if (q.type === 'match') return sameList(r, q.answer);
    // (within half a unit of the last place asked for: a typed 15.75 is right for 15.8 at one place, whatever binary
    // floating point makes of 15.75; the tiny margin absorbs that)
    if (q.type === 'num') { const v = parseNum(r); return Number.isFinite(v) && Math.abs(v - q.answer.value) <= 0.5 * Math.pow(10, -q.answer.dp) + 1e-9; }
    if (q.type === 'fill') return fillGot(q, r) === gapsOf(q).length;
    if (q.type === 'write') return writeGot(q, r) >= q.marks;
    return false;
  }
  const score = (q, r) => (right(q, r) ? q.marks : 0);
  // Section B (multi-task questions) gives credit part by part, as the exam does: a grid row by row; a pick of
  // several options a share for each right pick, nothing if more are picked than asked for. Section A and practice
  // stay all or nothing
  function partial(q, r) {
    if (right(q, r)) return q.marks;
    if (q.type === 'match' && Array.isArray(r)) return q.marks * q.answer.filter((c, i) => r[i] === c).length / q.answer.length;
    if (q.type === 'mr' && Array.isArray(r) && r.length <= q.answer.length) return q.marks * r.filter(i => q.answer.includes(i)).length / q.answer.length;
    if (q.type === 'fill') return q.marks * fillGot(q, r) / gapsOf(q).length;
    if (q.type === 'write') return writeGot(q, r);
    return 0;
  }
  // Options shown in the order written: answers that only make sense in order (True / False, Yes / No, "1 only,
  // 2 only, Both, Neither") or an item marked fixed: true
  const ORDERED = /^(true|false|yes|no|neither|both|both 1 and 2|neither 1 nor 2|\d( and \d)?( only)?|\d, \d and \d only)$/i;
  const fixedOrder = q => !!q.fixed || (Array.isArray(q.options) && q.options.every(o => ORDERED.test(String(o).trim())));
  const blank = (q, r) => q.type === 'write' ? !(r && String(r.text || '').trim()) : r == null || (Array.isArray(r) ? (q.type === 'match' ? r.every(x => x == null) : q.type === 'fill' ? r.every(x => x == null || x === '') : !r.length) : String(r).trim() === '');

  // A mock paper. bank: { questions: [{ q, area }], mtq: [{ m, area }], weight: { area: outcome count } },
  // plan: { otq2, otq1, mtq, mtqAreas, caseShare }. Section A is shared out over the areas in proportion to their outcomes (largest
  // remainder; ACCA publishes no weights, so this is an approximation), Section B takes one multi-task question per
  // area (of plan.mtqAreas when named). Returns { seed, plan, items: [{ q, area, section: 'A' } | { m, area, section: 'B' }] } or null when the
  // bank cannot fill the plan
  function share(total, weight) {
    const keys = Object.keys(weight).filter(k => weight[k] > 0), sum = keys.reduce((s, k) => s + weight[k], 0);
    const raw = keys.map(k => ({ k, v: total * weight[k] / sum })), out = {};
    raw.forEach(x => { out[x.k] = Math.floor(x.v); });
    let left = total - raw.reduce((s, x) => s + out[x.k], 0);
    raw.slice().sort((a, b) => (b.v - Math.floor(b.v)) - (a.v - Math.floor(a.v)) || (a.k < b.k ? -1 : 1)).forEach(x => { if (left > 0) { out[x.k]++; left--; } });
    return out;
  }
  // A question that opens with a case: its stem runs over CASE_WORDS words (the line used to measure ACCA's specimen
  // exams; a measuring choice, no standard exists)
  const CASE_WORDS = 40;
  const isCase = q => String(q.stem || '').split(/\s+/).filter(Boolean).length > CASE_WORDS;
  // ---------- The run that learns an outcome (acca/shared/study.js) ----------
  // An outcome is learnt after RUN different questions right and sure in a row. The run must also hold a 2-mark
  // question and, in a paper whose exam opens a share of its questions with a case (cases), a case question, where the
  // outcome has such questions. So that RUN in a row always finish it, each place goes to a question that leaves
  // room for what is still missing (runPick, runFits): the learner never meets a full run that asks for more.
  const RUN = 3;
  // The tests the run (ids of its questions) does not pass yet
  function runLacks(pool, run, cases) {
    const got = pool.filter(q => run.includes(q.id)), two = q => q.marks === 2, out = [];
    if (!got.some(two) && pool.some(two)) out.push(two);
    if (cases && !got.some(isCase) && pool.some(isCase)) out.push(isCase);
    return out;
  }
  // How many more questions the run needs at the least: none, one (one thing is missing, or one question outside the
  // run brings both), or two
  function runNeeds(pool, run, cases) {
    const lack = runLacks(pool, run, cases);
    return lack.length < 2 ? lack.length : pool.some(q => !run.includes(q.id) && lack.every(f => f(q))) ? 1 : 2;
  }
  // Whether q may take the run's next place: with q, and with the questions a place is kept for (keep: ids of missed
  // questions waiting for their second try), what is still missing fits in the places left
  function runFits(pool, run, q, cases, keep) {
    const k = keep || [];
    return runNeeds(pool, run.concat(q.id, k), cases) <= RUN - run.length - 1 - k.length;
  }
  // The questions that may take the run's next place: of cands if any of them may, else of the whole pool. A place is
  // kept for each question waiting for its second try (wait: ids), as far as the run has places besides this one; if
  // nothing fits beside them, beside fewer. Empty only for a run that is already full
  function runPick(pool, run, cands, cases, wait) {
    const w = (wait || []).filter(id => !run.includes(id)).slice(0, Math.max(0, RUN - run.length - 1));
    for (let keep = w; ; keep = keep.slice(0, -1)) {
      const free = q => !run.includes(q.id) && !keep.includes(q.id) && runFits(pool, run, q, cases, keep);
      const a = cands.filter(free), b = a.length ? a : pool.filter(free);
      if (b.length || !keep.length) return b;
    }
  }
  function buildMock(bank, plan, seed) {
    const rnd = rng(seed), items = [];
    // (spread over outcomes: one question per outcome before any outcome gets a second)
    const spread = (pool, want) => {
      const byO = {}; pool.forEach(x => { (byO[x.q.o] = byO[x.q.o] || []).push(x); });
      const lanes = shuffle(Object.values(byO), rnd), pick = [];
      for (let round = 0; pick.length < want && lanes.some(l => l.length > round); round++) lanes.forEach(l => { if (pick.length < want && l[round]) pick.push(l[round]); });
      return pick;
    };
    for (const marks of [2, 1]) {
      const n = marks === 2 ? plan.otq2 : plan.otq1, per = share(n, bank.weight);
      // plan.caseShare: the share of Section A that opens with a case in ACCA's specimen (exam.caseShare); shared out
      // over the areas like the questions themselves. Where an area has too few cases, the rest come from its others
      // (a number for both mark sizes, or { 2: share, 1: share } where the specimen differs by size)
      const cs = plan.caseShare && typeof plan.caseShare === 'object' ? plan.caseShare[marks] || 0 : plan.caseShare || 0;
      const cases = cs ? share(Math.round(n * cs), per) : {};
      for (const area of Object.keys(per).sort()) {
        const pool = shuffle(bank.questions.filter(x => x.area === area && x.q.marks === marks), rnd);
        const first = cs ? spread(pool.filter(x => isCase(x.q)), cases[area] || 0) : [];
        let pick = first.concat(spread(pool.filter(x => !cs || !isCase(x.q)), per[area] - first.length));
        if (pick.length < per[area]) { const taken = new Set(pick); pick = pick.concat(spread(pool.filter(x => !taken.has(x)), per[area] - pick.length)); }
        if (pick.length < per[area]) return null;
        pick.forEach(x => items.push({ q: x.q, area, section: 'A' }));
      }
    }
    // (plan.mtqAreas: the areas the exam draws its multi-task questions from; every area when not named)
    const areas = Object.keys(bank.weight).filter(a => bank.weight[a] > 0 && (!plan.mtqAreas || plan.mtqAreas.includes(a))).sort();
    const mt = [];
    for (const area of shuffle(areas, rnd)) {
      if (mt.length >= plan.mtq) break;
      const pool = bank.mtq.filter(x => x.area === area);
      if (pool.length) mt.push({ m: pool[Math.floor(rnd() * pool.length)].m, area, section: 'B' });
    }
    if (mt.length < plan.mtq) return null;
    // Section C (Applied Skills): the constructed-response questions, one per area named in plan.crAreas; or, when the
    // exam sets them at different marks (plan.crMarksList, e.g. 30, 20, 20), one of each size, from different areas
    // where it can
    const cr = [], total = m => m.items.reduce((s, q) => s + q.marks, 0);
    if (Array.isArray(plan.crMarksList) && new Set(plan.crMarksList).size > 1) {
      // (areas not yet in Section B come first, so the paper reaches as much of the syllabus as it can)
      const used = new Set(), areasUsed = new Set(mt.map(x => x.area));
      // (when plan.crAreas has one entry per size, entry i names the areas of question i: TX's 15-mark questions on
      // income tax and corporation tax, 'b' and 'e'; AA's list of five areas is not one per size and is not used here)
      const perSize = Array.isArray(plan.crAreas) && plan.crAreas.length === plan.crMarksList.length ? plan.crAreas : null;
      for (const [i, want] of plan.crMarksList.slice(0, plan.cr || 0).entries()) {
        const pool = shuffle((bank.cr || []).filter(x => total(x.m) === want && !used.has(x.m.id) && (!perSize || perSize[i].includes(x.area))), rnd);
        const x = pool.find(y => !areasUsed.has(y.area)) || pool[0];
        if (!x) break;
        used.add(x.m.id); areasUsed.add(x.area); cr.push({ m: x.m, area: x.area, section: 'C' });
      }
    } else for (const g of shuffle((plan.crAreas || []).filter(g => (bank.cr || []).some(x => g.includes(x.area))), rnd)) {
      // (an entry of crAreas may name several areas, e.g. 'cd': one question from any of them, as PM's C or D)
      if (cr.length >= (plan.cr || 0)) break;
      // (never the same question twice; a different area first when two entries share areas, as FM's 'cde', 'cde')
      const all = bank.cr.filter(x => g.includes(x.area) && !cr.some(y => y.m.id === x.m.id));
      if (!all.length) continue;
      const fresh = all.filter(x => !cr.some(y => y.area === x.area)), pool = fresh.length ? fresh : all, x = pool[Math.floor(rnd() * pool.length)];
      cr.push({ m: x.m, area: x.area, section: 'C' });
    }
    if (cr.length < (plan.cr || 0)) return null;
    const a = shuffle(items, rnd);
    return { seed, plan, items: a.concat(mt.sort((x, y) => (x.area < y.area ? -1 : 1)), cr.sort((x, y) => (x.area < y.area ? -1 : 1))) };
  }
  // The marks of a paper. resps: one entry per item (an MTQ's entry is an array, one per part).
  // Returns { got, max, pct, pass, section: { A: [got, max], B: [...] }, area: { a: [got, max] }, missed: [outcome ids] }
  function scoreMock(paper, resps, passMark) {
    const out = { got: 0, max: 0, section: { A: [0, 0], B: [0, 0], C: [0, 0] }, area: {}, missed: [] };
    const add = (sec, area, got, max) => { out.got += got; out.max += max; out.section[sec][0] += got; out.section[sec][1] += max; const a = out.area[area] = out.area[area] || [0, 0]; a[0] += got; a[1] += max; };
    const missed = new Set();
    paper.items.forEach((it, i) => {
      const r = resps[i];
      if (it.section === 'A') { const g = score(it.q, r); add('A', it.area, g, it.q.marks); if (!g) missed.add(it.q.o); return; }
      it.m.items.forEach((q, k) => { const g = partial(q, Array.isArray(r) ? r[k] : null); add(it.section, it.area, g, q.marks); if (g < q.marks) (it.m.o || []).forEach(o => missed.add(o)); });
    });
    out.got = Math.round(out.got * 100) / 100;
    out.pct = out.max ? Math.round(1000 * out.got / out.max) / 10 : 0;
    out.pass = out.pct >= (passMark == null ? 50 : passMark);
    out.missed = Array.from(missed).sort();
    return out;
  }

  // What the learner has to do, in words, and how many picks a multiple-response question wants
  const TFW = /^(true|false|yes|no)$/i;
  function task(q) {
    if (q.type === 'mc') return q.options.length === 2 && q.options.every(o => TFW.test(o)) ? (/^(yes|no)$/i.test(q.options[0]) ? 'Yes or no?' : 'True or false?') : 'Choose ONE';
    if (q.type === 'mr') return `Choose ${['', 'ONE', 'TWO', 'THREE', 'FOUR', 'FIVE'][q.answer.length] || q.answer.length}`;
    if (q.type === 'match') return q.cols.length === 2 && q.cols.every(c => TFW.test(c)) ? 'Answer each row' : 'Match each row';
    if (q.type === 'fill') return 'Fill in every gap';
    if (q.type === 'write') return 'Write your answer';
    return 'Type the number';
  }
  // A response complete enough to check: every pick a multiple-response question asks for, every row of a grid
  const ready = (q, r) => (q.type === 'mr' ? Array.isArray(r) && r.length === q.answer.length : q.type === 'match' ? Array.isArray(r) && r.every(x => x != null)
    : q.type === 'fill' ? Array.isArray(r) && gapsOf(q).every(i => r[i] != null && String(r[i]).trim() !== '') : !blank(q, r));
  // (a written answer is marked by the learner: writeGot counts the ticked points)
  const gapKey = g => (Array.isArray(g.choose) ? g.choose[g.answer] : g.value.toLocaleString('en-GB', { minimumFractionDigits: g.dp || 0, maximumFractionDigits: g.dp || 0 }));
  // The right answer in words, for the feedback
  function keyText(q) {
    if (q.type === 'mc') return q.options[q.answer];
    if (q.type === 'mr') return q.answer.map(i => q.options[i]).join(' · ');
    if (q.type === 'match') return q.rows.map((r, i) => `${r} → ${q.cols[q.answer[i]]}`).join('\n');
    if (q.type === 'fill') return gapsOf(q).map(i => `${q.lines[i].t} → ${gapKey(q.lines[i].gap)}`).join('\n');
    if (q.type === 'write') return q.model;
    return q.answer.value.toFixed(q.answer.dp) + (q.answer.unit && !/^[$£€]$/.test(q.answer.unit) ? q.answer.unit : '');
  }
  const api = { isCase, RUN, runLacks, runNeeds, runFits, runPick, rng, shuffle, live, parseNum, gapsOf, gapRight, writeGot, right, score, partial, fixedOrder, blank, ready, task, keyText, share, buildMock, scoreMock };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }

  // ---------- Drawing (pages only) ----------
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const LETTER = 'ABCDEFGH';
  // Draws a question into box. opts: { order (true: shuffle the options for display), rnd, value (a response to
  // restore), onChange(resp), onPick (mc only: called at once with the choice, for instant answers) }.
  // Returns { value(), show(feedback: true) marks right and wrong and locks, lock() }. Options keep their index
  // in data-i whatever order they are shown in, so responses are always indexes into the data.
  function render(q, box, opts) {
    const o = opts || {}, rnd = o.rnd || Math.random;
    let resp = o.value != null ? JSON.parse(JSON.stringify(o.value)) : q.type === 'mr' ? [] : q.type === 'match' ? q.rows.map(() => null) : q.type === 'fill' ? q.lines.map(() => null) : q.type === 'num' ? '' : null;
    let locked = false;
    const changed = () => { if (o.onChange) o.onChange(resp); };
    box.innerHTML = '';
    if (q.type === 'mc' || q.type === 'mr') {
      const order = o.order && !fixedOrder(q) ? shuffle(q.options.map((_, i) => i), rnd) : q.options.map((_, i) => i);
      const list = document.createElement('div');
      list.className = 'ac-opts' + (q.type === 'mr' ? ' multi' : '');
      list.setAttribute('role', q.type === 'mr' ? 'group' : 'radiogroup');
      order.forEach((i, k) => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'ac-opt'; b.dataset.i = i;
        b.setAttribute(q.type === 'mr' ? 'aria-pressed' : 'aria-checked', 'false');
        if (q.type === 'mc') b.setAttribute('role', 'radio');
        b.innerHTML = `<span class="ac-key" aria-hidden="true">${LETTER[k]}</span><span class="ac-txt">${esc(q.options[i])}</span>`;
        list.appendChild(b);
      });
      const sync = () => list.querySelectorAll('.ac-opt').forEach(b => {
        const i = Number(b.dataset.i), on = q.type === 'mr' ? resp.includes(i) : resp === i;
        b.classList.toggle('on', on); b.setAttribute(q.type === 'mr' ? 'aria-pressed' : 'aria-checked', String(on));
      });
      list.addEventListener('click', e => {
        const b = e.target.closest('.ac-opt'); if (!b || locked) return;
        const i = Number(b.dataset.i);
        if (q.type === 'mc') { resp = i; sync(); changed(); if (o.onPick) o.onPick(i); return; }
        resp = resp.includes(i) ? resp.filter(x => x !== i) : resp.concat(i).sort((x, y) => x - y);
        sync(); changed();
      });
      box.appendChild(list); sync();
      return {
        value: () => resp,
        lock: () => { locked = true; list.querySelectorAll('.ac-opt').forEach(b => { b.disabled = true; }); },
        show() {
          locked = true;
          const keys = q.type === 'mr' ? q.answer : [q.answer];
          list.querySelectorAll('.ac-opt').forEach(b => {
            const i = Number(b.dataset.i), chosen = q.type === 'mr' ? resp.includes(i) : resp === i;
            b.disabled = true;
            if (keys.includes(i)) b.classList.add('right'); else if (chosen) b.classList.add('wrong');
            if (!keys.includes(i) && q.wrong && q.wrong[i] && chosen) {
              const why = document.createElement('span'); why.className = 'ac-why-wrong'; why.textContent = q.wrong[i]; b.appendChild(why);
            }
          });
        }
      };
    }
    if (q.type === 'match') {
      const t = document.createElement('div');
      t.className = 'ac-match';
      // Rows are shown in an order of their own, the same every time for a question (from its id), so the order
      // they were written in (often the order of the columns) never gives the answer away
      let h = 2166136261; for (const ch of String(q.id)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
      let rowOrder = shuffle(q.rows.map((_, i) => i), rng(h));
      if (rowOrder.every((r, k) => q.answer[r] === k)) rowOrder = rowOrder.slice(1).concat(rowOrder[0]);
      // Each row is a card with its answers as buttons to tap (the exam's grid; a phone's drop-down is slow).
      // The buttons sit side by side while their labels are short enough to read there (two lines at a phone's
      // width: about 30 characters in two columns, 18 in three), and stack one under another when they are not
      const longest = Math.max.apply(null, q.cols.map(c => String(c).length));
      const seg = q.cols.length === 3 ? (longest <= 18 ? 'seg-3' : 'seg-1') : longest <= 30 ? 'seg-2' : 'seg-1';
      rowOrder.forEach(r => {
        const line = document.createElement('div'); line.className = 'ac-mrow'; line.setAttribute('role', 'group');
        const lid = `m-${q.id}-${r}`.replace(/[^a-zA-Z0-9-]/g, '');
        line.setAttribute('aria-labelledby', lid);
        line.innerHTML = `<p class="ac-mlabel" id="${lid}">${esc(q.rows[r])}</p><div class="ac-seg ${seg}">${q.cols.map((c, k) =>
          `<button type="button" data-r="${r}" data-c="${k}" aria-pressed="false">${esc(c)}</button>`).join('')}</div>`;
        t.appendChild(line);
      });
      const sync = () => t.querySelectorAll('.ac-seg button').forEach(bt => {
        const on = resp[Number(bt.dataset.r)] === Number(bt.dataset.c); bt.classList.toggle('on', on); bt.setAttribute('aria-pressed', String(on));
      });
      t.addEventListener('click', e => {
        const bt = e.target.closest('.ac-seg button'); if (!bt || locked) return;
        resp[Number(bt.dataset.r)] = Number(bt.dataset.c); sync(); changed();
      });
      box.appendChild(t); sync();
      return {
        value: () => resp,
        lock: () => { locked = true; t.querySelectorAll('.ac-seg button').forEach(bt => { bt.disabled = true; }); },
        show() {
          locked = true;
          t.querySelectorAll('.ac-mrow').forEach(line => {
            const r = Number(line.querySelector('.ac-seg button').dataset.r), ok = resp[r] === q.answer[r];
            line.classList.add(ok ? 'right' : 'wrong');
            line.querySelectorAll('.ac-seg button').forEach(bt => {
              bt.disabled = true; const c = Number(bt.dataset.c);
              if (c === q.answer[r]) bt.classList.add('key'); else if (c === resp[r]) bt.classList.add('miss');
            });
          });
        }
      };
    }
    if (q.type === 'num') {
      const id = `n-${q.id}`.replace(/[^a-zA-Z0-9-]/g, '');
      const w = document.createElement('div'); w.className = 'ac-num';
      const unit = q.answer.unit || '', pre = unit === '$' || unit === '£' || unit === '€';
      w.innerHTML = `<label class="sr" for="${id}">Your answer</label>${pre ? `<span class="ac-unit">${esc(unit)}</span>` : ''}<input id="${id}" type="text" inputmode="decimal" autocomplete="off" spellcheck="false">${!pre && unit ? `<span class="ac-unit">${esc(unit)}</span>` : ''}<span class="ac-dp">${q.answer.dp ? `to ${q.answer.dp} decimal place${q.answer.dp > 1 ? 's' : ''}` : 'a whole number'}</span>`;
      const input = w.querySelector('input'); input.value = resp || '';
      input.addEventListener('input', () => { if (!locked) { resp = input.value; changed(); } });
      box.appendChild(w);
      return {
        value: () => resp,
        // (the field gives its focus up before it is switched off: the keyboard then leaves in the ordinary way.
        // Switching off a field that still has the keyboard is one of the ways iOS loses track of its viewport)
        lock: () => { locked = true; input.blur(); input.disabled = true; },
        show() {
          locked = true; input.blur(); input.disabled = true;
          const ok = right(q, resp);
          w.classList.add(ok ? 'right' : 'wrong');
          if (!ok) { const k = document.createElement('span'); k.className = 'ac-key-note'; k.textContent = '→ ' + q.answer.value.toFixed(q.answer.dp) + (unit && !pre ? unit : ''); w.appendChild(k); }
        }
      };
    }
    if (q.type === 'fill') {
      // A statement or working as the exam sets it out: a line's label, then its figure (given), a box to type a number
      // in, or a choice to tap (Add / Less, a heading). A heading line (head: true) has no figure; a total line (total:
      // true) is ruled above. The amounts' unit ($ or $'000) heads the figures
      const w = document.createElement('div'); w.className = 'ac-fill';
      const base = `f-${q.id}`.replace(/[^a-zA-Z0-9-]/g, '');
      w.innerHTML = `<table><thead><tr><th scope="col"><span class="sr">Line</span></th><th scope="col" class="n">${esc(q.unit || '')}</th></tr></thead><tbody>${q.lines.map((l, i) => {
        const id = `${base}-${i}`, lab = `<th scope="row"${l.head ? ' colspan="2"' : ''}>${l.gap ? `<label for="${id}">${esc(l.t)}</label>` : esc(l.t)}</th>`;
        if (l.head) return `<tr class="fl-head">${lab}</tr>`;
        let cell;
        if (!l.gap) cell = `<td class="n">${l.v == null ? '' : esc(typeof l.v === 'number' ? l.v.toLocaleString('en-GB', { maximumFractionDigits: 6 }) : l.v)}</td>`;
        else if (Array.isArray(l.gap.choose)) cell = `<td class="fl-gap"><div class="ac-seg seg-${l.gap.choose.length > 2 || l.gap.choose.some(c => c.length > 5) ? 1 : 2}" role="group" aria-label="${esc(l.t)}" id="${id}">${l.gap.choose.map((c, k) => `<button type="button" data-l="${i}" data-c="${k}" aria-pressed="false">${esc(c)}</button>`).join('')}</div></td>`;
        else cell = `<td class="fl-gap n"><input id="${id}" data-l="${i}" type="text" inputmode="decimal" autocomplete="off" spellcheck="false"></td>`;
        return `<tr class="${l.total ? 'fl-total' : ''}" data-l="${i}">${lab}${cell}</tr>`;
      }).join('')}</tbody></table>`;
      const inputs = w.querySelectorAll('input');
      inputs.forEach(inp => { const i = Number(inp.dataset.l); inp.value = resp[i] == null ? '' : resp[i]; inp.addEventListener('input', () => { if (!locked) { resp[i] = inp.value; changed(); } }); });
      const sync = () => w.querySelectorAll('.ac-seg button').forEach(bt => { const on = resp[Number(bt.dataset.l)] === Number(bt.dataset.c); bt.classList.toggle('on', on); bt.setAttribute('aria-pressed', String(on)); });
      w.addEventListener('click', e => { const bt = e.target.closest('.ac-seg button'); if (!bt || locked) return; resp[Number(bt.dataset.l)] = Number(bt.dataset.c); sync(); changed(); });
      box.appendChild(w); sync();
      const off = () => { locked = true; inputs.forEach(inp => { inp.blur(); inp.disabled = true; }); w.querySelectorAll('.ac-seg button').forEach(bt => { bt.disabled = true; }); };
      return {
        value: () => resp,
        lock: off,
        show() {
          off();
          gapsOf(q).forEach(i => {
            const g = q.lines[i].gap, ok = gapRight(g, resp[i]), tr = w.querySelector(`tr[data-l="${i}"]`);
            tr.classList.add(ok ? 'right' : 'wrong');
            if (Array.isArray(g.choose)) tr.querySelectorAll('.ac-seg button').forEach(bt => { const c = Number(bt.dataset.c); if (c === g.answer) bt.classList.add('key'); else if (c === resp[i]) bt.classList.add('miss'); });
            else if (!ok) { const k = document.createElement('span'); k.className = 'ac-key-note'; k.textContent = '→ ' + gapKey(g); tr.querySelector('.fl-gap').appendChild(k); }
          });
        }
      };
    }
    if (q.type === 'write') {
      // A box to write in (as the exam's word-processor answer area), then the model answer and the marking guide: the
      // learner ticks each point the answer makes; o.onMark(resp) is told of every tick (the mock's result page)
      const id = `w-${q.id}`.replace(/[^a-zA-Z0-9-]/g, '');
      const w = document.createElement('div'); w.className = 'ac-write';
      w.innerHTML = `<label class="sr" for="${id}">Your answer</label><textarea id="${id}" rows="9" spellcheck="true" autocapitalize="sentences"></textarea><span class="ac-wc" aria-live="off"></span>`;
      const ta = w.querySelector('textarea'), wc = w.querySelector('.ac-wc');
      if (!resp || typeof resp !== 'object') resp = { text: typeof resp === 'string' ? resp : '' };
      ta.value = resp.text || '';
      const count = () => { const n = (ta.value.trim().match(/\S+/g) || []).length; wc.textContent = `${n} word${n === 1 ? '' : 's'}`; };
      count();
      ta.addEventListener('input', () => { if (!locked) { resp = Object.assign({}, resp, { text: ta.value }); count(); changed(); } });
      box.appendChild(w);
      return {
        value: () => resp,
        lock: () => { locked = true; ta.blur(); ta.readOnly = true; },
        show() {
          locked = true; ta.blur(); ta.readOnly = true;
          const ticks = new Set(Array.isArray(resp.ticks) ? resp.ticks : []);
          const g = document.createElement('div'); g.className = 'ac-guide';
          const total = () => Math.min(q.marks, [...ticks].reduce((s, i) => s + ((q.guide[i] || {}).m || 0), 0));
          g.innerHTML = `<p class="ac-guide-h">Model answer</p><div class="ac-model">${esc(q.model).split(/\n{2,}/).map(p => `<p>${p.replace(/\n/g, '<br>')}</p>`).join('')}</div>
            <p class="ac-guide-h">Marking guide: tick each point your answer makes <b class="ac-guide-n"></b></p>
            <ul class="ac-guide-list">${q.guide.map((pt, i) => `<li><label><input type="checkbox" data-i="${i}"${ticks.has(i) ? ' checked' : ''}><span>${esc(pt.p)}</span><em>${pt.m} mark${pt.m > 1 ? 's' : ''}</em></label></li>`).join('')}</ul>`;
          const n = g.querySelector('.ac-guide-n'), sync = () => { n.textContent = `${total()} / ${q.marks}`; };
          g.addEventListener('change', e => {
            const cb = e.target.closest('input[type=checkbox]'); if (!cb) return;
            const i = Number(cb.dataset.i); if (cb.checked) ticks.add(i); else ticks.delete(i);
            resp = Object.assign({}, resp, { ticks: [...ticks].sort((a, b) => a - b) }); sync();
            if (o.onMark) o.onMark(resp);
          });
          sync(); w.appendChild(g);
        }
      };
    }
    box.textContent = 'Unknown question type';
    return { value: () => null, lock() {}, show() {} };
  }
  // The why-panel after an answer: why the key is right (and the working for a number)
  function whyHtml(q) {
    if (q.type === 'write') return `<p class="ac-why">${esc(q.why || 'Compare your answer with the model and tick the points it makes.')}</p>`;
    const steps = (q.type === 'num' || q.type === 'fill') && q.steps ? `<ol class="ac-steps">${q.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>` : '';
    return `<p class="ac-why">${esc(q.why)}</p>${steps}`;
  }
  // The stem of a question. A long one is a case and an ask: the case in its own box, the last sentence (the ask) in
  // bold. A gap in a sentence (three or more underscores) is drawn as one
  function stemHtml(q) {
    const gap = t => esc(t).replace(/_{3,}/g, '<span class="aq-gap" aria-label="blank"></span>');
    const m = q.stem.length > 140 && /^([\s\S]*[.!?])\s+([^.!?]*\?|Which[\s\S]*|What[\s\S]*|How[\s\S]*|Match[\s\S]*|Is[\s\S]*|Are[\s\S]*|For[\s\S]*)$/.exec(q.stem);
    // (a table or a chart sits between the case and the ask, as on the exam's screen; under a short stem)
    const fig = figHtml(q);
    return `<div class="aq-stem">${m ? `<p class="aq-case">${gap(m[1])}</p>${fig}<p class="aq-ask">${gap(m[2])}</p>` : `<p class="aq-ask">${gap(q.stem)}</p>${fig}`}</div>`;
  }
  // A table or a chart given with a question (or a multi-task question's scenario): x.table { caption, head, rows }
  // and x.chart (chartSvg). Numbers are set right-aligned with thousands separators as written; a wide table scrolls
  // inside its own box, never the page
  const isNumCell = c => typeof c === 'number' || /^[-−(]?[$£€]?\s?[\d,]+(\.\d+)?%?\)?$/.test(String(c).trim());
  function tableHtml(t) {
    if (!t || !Array.isArray(t.head)) return '';
    const cell = (c, tag) => `<${tag}${isNumCell(c) ? ' class="n"' : ''}>${esc(typeof c === 'number' ? c.toLocaleString('en-GB', { maximumFractionDigits: 6 }) : c)}</${tag}>`;
    return `<div class="aq-table"><table>${t.caption ? `<caption>${esc(t.caption)}</caption>` : ''}<thead><tr>${t.head.map(h => cell(h, 'th')).join('')}</tr></thead>
      <tbody>${t.rows.map(r => `<tr>${r.map((c, k) => cell(c, k ? 'td' : 'th')).join('')}</tr>`).join('')}</tbody></table></div>`;
  }
  // A chart drawn from its data: { kind: line | scatter | bar, title, x, y (axis labels), series: [{ label,
  // points: [[x, y], ...] }] }. Axes start at zero unless the data goes below it; ticks fall on round steps (1, 2 or
  // 5 times a power of ten). Up to four series, each in its own colour and, for lines, its own dash
  const SERIES = ['var(--c)', '#c2410c', '#7c3aed', '#1f8a5b'], DASH = ['', '6 4', '2 4', '10 4 2 4'];
  function niceStep(range, n) { const raw = range / n, p = Math.pow(10, Math.floor(Math.log10(raw))), f = raw / p; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * p; }
  function axis(lo, hi, n) { if (hi === lo) hi = lo + 1; const st = niceStep(hi - lo, n), a = Math.floor(lo / st) * st, b = Math.ceil(hi / st) * st, t = []; for (let v = a; v <= b + st / 2; v += st) t.push(Number(v.toPrecision(12))); return t; }
  const fmtTick = v => (Math.abs(v) >= 10000 ? (v / 1000).toLocaleString('en-GB', { maximumFractionDigits: 1 }) + 'k' : v.toLocaleString('en-GB', { maximumFractionDigits: 3 }));
  function chartSvg(c) {
    if (!c || !Array.isArray(c.series)) return '';
    const W = 320, H = 210, L = 46, R = 12, T = 14, B = 40, pw = W - L - R, ph = H - T - B;
    const pts = c.series.reduce((a, s) => a.concat(s.points), []), ys = pts.map(p => p[1]);
    const cats = c.kind === 'bar' ? Array.from(new Set(pts.map(p => String(p[0])))) : null;
    const xs = cats ? [] : pts.map(p => p[0]);
    const yt = axis(Math.min(0, ...ys), Math.max(...ys), 4), xt = cats ? null : axis(Math.min(0, ...xs), Math.max(...xs), 5);
    const Y = v => T + ph - ph * (v - yt[0]) / (yt[yt.length - 1] - yt[0]);
    const X = cats ? (k => L + pw * (k + 0.5) / cats.length) : (v => L + pw * (v - xt[0]) / (xt[xt.length - 1] - xt[0]));
    let g = yt.map(v => `<line x1="${L}" x2="${W - R}" y1="${Y(v).toFixed(1)}" y2="${Y(v).toFixed(1)}" class="ch-grid"/><text x="${L - 6}" y="${(Y(v) + 4).toFixed(1)}" text-anchor="end" class="ch-tick">${esc(fmtTick(v))}</text>`).join('');
    g += cats ? cats.map((k, i) => `<text x="${X(i).toFixed(1)}" y="${T + ph + 15}" text-anchor="middle" class="ch-tick">${esc(k)}</text>`).join('')
      : xt.map(v => `<text x="${X(v).toFixed(1)}" y="${T + ph + 15}" text-anchor="middle" class="ch-tick">${esc(fmtTick(v))}</text>`).join('');
    g += `<path d="M${L} ${T} L${L} ${T + ph} L${W - R} ${T + ph}" class="ch-axis"/>`;
    const n = c.series.length;
    c.series.forEach((s, i) => {
      const col = SERIES[i % 4];
      if (c.kind === 'bar') {
        const bw = pw / cats.length * 0.7 / n;
        s.points.forEach(p => { const k = cats.indexOf(String(p[0])), x = X(k) - pw / cats.length * 0.35 + i * bw, y0 = Y(Math.max(0, yt[0])), y1 = Y(p[1]); g += `<rect x="${x.toFixed(1)}" y="${Math.min(y0, y1).toFixed(1)}" width="${(bw - 2).toFixed(1)}" height="${Math.abs(y0 - y1).toFixed(1)}" rx="2" fill="${col}"/>`; });
      } else if (c.kind === 'line') {
        g += `<polyline points="${s.points.map(p => `${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(' ')}" fill="none" stroke="${col}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"${DASH[i % 4] ? ` stroke-dasharray="${DASH[i % 4]}"` : ''}/>`;
        s.points.forEach(p => { g += `<circle cx="${X(p[0]).toFixed(1)}" cy="${Y(p[1]).toFixed(1)}" r="2.6" fill="${col}"/>`; });
      } else s.points.forEach(p => { g += `<circle cx="${X(p[0]).toFixed(1)}" cy="${Y(p[1]).toFixed(1)}" r="3.6" fill="${col}" fill-opacity="0.85"/>`; });
    });
    g += `<text x="${L + pw / 2}" y="${H - 6}" text-anchor="middle" class="ch-label">${esc(c.x)}</text><text transform="translate(11 ${T + ph / 2}) rotate(-90)" text-anchor="middle" class="ch-label">${esc(c.y)}</text>`;
    const legend = n > 1 || c.kind === 'bar' ? `<p class="ch-legend">${c.series.map((s, i) => `<span><i style="background:${SERIES[i % 4]}"></i>${esc(s.label)}</span>`).join('')}</p>` : '';
    const sum = c.series.map(s => `${s.label}: ${s.points.map(p => `${p[0]} → ${p[1]}`).join(', ')}`).join('; ');
    return `<figure class="aq-chart">${c.title ? `<figcaption>${esc(c.title)}</figcaption>` : ''}<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(`${c.title || 'Chart'}. ${c.y} against ${c.x}. ${sum}`)}">${g}</svg>${legend}</figure>`;
  }
  const figHtml = x => (x ? tableHtml(x.table) + chartSvg(x.chart) : '');
  // A score in a ring: pct (0 to 100) as an arc, text in the middle, and a tick where the pass mark sits (mark, in %)
  function ringHtml(pct, text, mark) {
    const R = 52, C = 2 * Math.PI * R, p = Math.max(0, Math.min(100, Number(pct) || 0));
    let tick = '';
    if (mark != null) { const a = 2 * Math.PI * mark / 100, x = Math.cos(a), y = Math.sin(a); tick = `<line class="mark" x1="${(60 + 44 * x).toFixed(1)}" y1="${(60 + 44 * y).toFixed(1)}" x2="${(60 + 60 * x).toFixed(1)}" y2="${(60 + 60 * y).toFixed(1)}" stroke-width="2.5" stroke-linecap="round"/>`; }
    return `<div class="res-ring"><svg viewBox="0 0 120 120" aria-hidden="true"><circle class="track" cx="60" cy="60" r="${R}" fill="none" stroke-width="10"/>
      ${p > 0 ? `<circle class="arc" cx="60" cy="60" r="${R}" fill="none" stroke-width="10" stroke-linecap="round" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${(C * (1 - p / 100)).toFixed(1)}"/>` : ''}${tick}</svg>
      <span class="res-num"><span>${text}</span></span></div>`;
  }
  // Lesson points may use **bold**
  const rich = s => esc(s).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
  // Loads one data script (a part file); resolves when it has run
  function load(src) {
    return new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => no(new Error('load ' + src)); document.head.appendChild(s); });
  }
  window.AccaEngine = Object.assign(api, { render, whyHtml, stemHtml, ringHtml, tableHtml, chartSvg, figHtml, rich, esc, load });
})();
