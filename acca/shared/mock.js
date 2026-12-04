// ACCA exam prep: the mock exam of a paper (acca/<paper>/mock/), timed like the exam. The page names its paper in
// <body data-paper>; it loads engine.js, acca.js and cafe.js before this file.
(() => {
  'use strict';
  // The sound switch in the bar (acca/shared/acca.js sound)
  const SND_ON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/></svg>', SND_OFF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5z"/><path d="m16 9 5 6M21 9l-5 6"/></svg>';
  const sndBtn = document.getElementById('sound-btn');
  const sndSync = () => { const on = window.Acca.sound.on(); sndBtn.innerHTML = on ? SND_ON : SND_OFF; sndBtn.setAttribute('aria-pressed', String(on)); sndBtn.setAttribute('aria-label', on ? 'Sound on' : 'Sound off'); };
  sndBtn.addEventListener('click', () => { window.Acca.sound.toggle(); sndSync(); });
  sndSync();
  // The formulae and tables the exam gives (acca/shared/formulae.js; only the papers whose exam gives them load it)
  const fxBtn = document.getElementById('fx-btn');
  if (fxBtn && window.AccaFormulae) { fxBtn.hidden = false; fxBtn.addEventListener('click', () => { window.Acca.sound.ui(); window.AccaFormulae.open(); }); }
  // A timed paper like the exam: no feedback until it is submitted; answers are saved as they are given, so a
  // reload goes on where it was; at the end of the time it is submitted by itself
  const A = window.Acca, E = window.AccaEngine;
  const page = document.getElementById('page'), timeEl = document.getElementById('time'), sub = document.getElementById('subtitle'), title = document.getElementById('title');
  const esc = E.esc;
  let b = null, run = null, paper = null, tick = 0;

  A.bank('../data/').then(x => { b = x; const saved = A.get(A.RUN); if (saved && rebuild(saved)) { run = saved; exam(); } else intro(); },
    e => { console.error(e); page.innerHTML = '<section class="empty"><h2>The questions could not be loaded</h2><p>Check the connection and reload the page.</p><div class="btn-row"><button type="button" class="btn-solid" onclick="location.reload()">Reload</button></div></section>'; });
  // Small pictures (24 px, stroke)
  const svg = (d, w) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w || 2}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const PIC = { go: '<path d="M5 12h14M13 6l6 6-6 6"/>', chev: '<path d="m9 5 7 7-7 7"/>', flag: '<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>', list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>', eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
    clock: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>', layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>' };

  const byId = {};
  function index() { if (Object.keys(byId).length) return; b.questions.forEach(x => { byId[x.q.id] = x; }); b.mtq.forEach(x => { byId[x.m.id] = x; }); (b.cr || []).forEach(x => { byId[x.m.id] = x; }); }
  // A saved run holds ids only; the paper is made again from the bank (an item no longer live ends the run)
  function rebuild(r) {
    index();
    if (!r || !Array.isArray(r.items) || !r.items.every(it => byId[it.id])) return false;
    paper = { seed: r.seed, plan: r.plan, items: r.items.map(it => (it.s === 'A' ? { q: byId[it.id].q, area: byId[it.id].area, section: 'A' } : { m: byId[it.id].m, area: byId[it.id].area, section: it.s })) };
    return true;
  }

  function intro() {
    const plan = A.mockPlan(b), X = b.P.meta.exam, marks = plan.otq2 * 2 + plan.otq1 + plan.mtq * X.mtqMarks + (plan.crMarksList || []).reduce((s, m) => s + m, 0);
    const examMarks = A.examMarksOf(X), sn = s => A.secName(X, s), crList = A.crMarksOf(X), crSum = crList.reduce((s, m) => s + m, 0);
    const crSizes = list => (new Set(list).size > 1 ? `of ${list.join(', ')} marks` : `of ${list[0]} marks`);
    const areas = Object.keys(plan.weight).map(a => a.toUpperCase()).join(', ');
    const rule = (pic, t) => `<li>${svg(PIC[pic])}<span>${t}</span></li>`;
    const nB = b.mtq.length && X.mtq ? Math.min(X.mtq, b.mtq.length) : 0, nC = (b.cr || []).length && X.cr ? Math.min(X.cr, b.cr.length) : 0;
    page.innerHTML = `<section class="po-hero">
        <p class="po-code">ACCA ${esc(b.P.meta.paper + (b.P.meta.fia ? '/' + b.P.meta.fia : ''))}</p><h1 class="po-title">${plan.full ? 'Mock exam' : 'Mini mock'}</h1>
        <div class="mk-stats"><div><b>${plan.otq2 + plan.otq1 + plan.mtq + (plan.cr || 0)}</b><span>questions</span></div><div><b>${marks}</b><span>marks</span></div><div><b>${plan.minutes}</b><span>minutes</span></div></div>
        <button type="button" class="btn-solid po-next" id="go"><span>Start</span><small>The clock starts at once</small><i aria-hidden="true">${svg(PIC.go, 2.4)}</i></button>
      </section>
      <ul class="mk-rules">
        ${rule('list', `Section A: ${plan.otq2 + plan.otq1} objective test questions (${plan.otq1 ? `${plan.otq2} of 2 marks, ${plan.otq1} of 1 mark` : '2 marks each'})`)}
        ${plan.mtq ? rule('layers', `Section ${sn('B')}: ${plan.mtq} ${X.cr ? 'case' : 'multi-task question'}${plan.mtq > 1 ? 's' : ''} of ${X.mtqMarks} marks`) : ''}
        ${plan.cr ? rule('list', `Section ${sn('C')}: ${plan.cr} constructed-response question${plan.cr > 1 ? 's' : ''} ${crSizes(plan.crMarksList)}: figures to complete and answers to write, which you mark yourself against the marking guide after you submit`) : ''}
        ${rule('target', `Pass mark ${X.passMark}%`)}
        ${rule('eye', 'No answers are shown until you submit. You can move between questions and flag them.')}
        ${rule('clock', 'Leaving the page keeps your answers, and the clock runs on.')}
      </ul>
      ${nB || nC ? `<h2 class="sec-h">One section only</h2><div class="mk-more">
        ${nB ? `<button type="button" class="mk-b" id="go-b"><span><b>Section ${sn('B')}</b><em>${nB} ${X.cr ? 'case' : 'multi-task question'}${nB > 1 ? 's' : ''} · ${Math.round(X.minutes * X.mtqMarks / examMarks) * nB} minutes</em></span>${svg(PIC.chev, 2.4)}</button>` : ''}
        ${nC ? `<button type="button" class="mk-b" id="go-c"><span><b>Section ${sn('C')}</b><em>${nC} constructed-response question${nC > 1 ? 's' : ''} · ${Math.round(X.minutes * crSum / examMarks)} minutes</em></span>${svg(PIC.chev, 2.4)}</button>` : ''}
      </div>` : ''}
      ${plan.full ? '' : `<p class="note-box">The full exam needs every area. Until they are all in, this paper covers area ${areas} at the exam's pace (${X.minutes} minutes for ${examMarks} marks)${plan.mtq < X.mtq ? `; Section B's multi-task questions come from area ${(X.mtqAreas || []).map(a => a.toUpperCase()).join(', ')}` : ''}.</p>`}`;
    document.getElementById('go').onclick = () => {
      const seed = (Date.now() ^ Math.floor(Math.random() * 1e9)) >>> 0;
      paper = E.buildMock({ questions: b.questions, mtq: b.mtq, cr: b.cr || [], weight: plan.weight }, plan, seed);
      if (!paper) { page.innerHTML = '<section class="empty"><h2>Not enough checked questions yet</h2><p>This paper needs more questions than the app has for now.</p><div class="btn-row"><a class="btn-solid" href="../">Back to ${esc(b.P.meta.paper)}</a></div></section>'; return; }
      run = { seed, plan, full: plan.full, start: Date.now(), minutes: plan.minutes, items: paper.items.map(it => ({ s: it.section, id: it.section === 'A' ? it.q.id : it.m.id })), resps: paper.items.map(() => null), flags: [], cur: 0 };
      save(); exam();
    };
    // Section B by itself: the exam's number of multi-task questions at the exam's pace (marks per minute), drawn from
    // every area that has one, so the long questions can be practised without a whole paper. Kept apart from the mocks
    // that count towards readiness (kind 'B')
    const gb = document.getElementById('go-b');
    if (gb) gb.onclick = () => {
      const seed = (Date.now() ^ Math.floor(Math.random() * 1e9)) >>> 0;
      const areas = Array.from(new Set(b.mtq.map(x => x.area))), w = {}; areas.forEach(a => { w[a] = 1; });
      const n = Math.min(X.mtq, b.mtq.length), perQ = Math.round(X.minutes * X.mtqMarks / examMarks);
      const rnd = E.rng(seed), pick = E.shuffle(b.mtq, rnd).slice(0, n);
      paper = { seed, plan: { otq2: 0, otq1: 0, mtq: n }, items: pick.map(x => ({ m: x.m, area: x.area, section: 'B' })) };
      run = { kind: 'B', seed, plan: paper.plan, full: false, start: Date.now(), minutes: perQ * n, items: paper.items.map(it => ({ s: 'B', id: it.m.id })), resps: paper.items.map(() => null), flags: [], cur: 0 };
      save(); exam();
    };
    // Section C by itself, the same way: the exam's constructed-response questions, one from each area that has one
    const gc = document.getElementById('go-c');
    if (gc) gc.onclick = () => {
      const seed = (Date.now() ^ Math.floor(Math.random() * 1e9)) >>> 0, rnd = E.rng(seed);
      // (the exam's own mix: one of each size where the sizes differ, else one per area)
      const built = E.buildMock({ questions: [], mtq: [], cr: b.cr, weight: {} }, { otq2: 0, otq1: 0, mtq: 0, cr: X.cr, crMarksList: crList, crAreas: X.crAreas }, seed);
      let pick = built ? built.items : [];
      if (!pick.length) { const seen = new Set(), p = []; E.shuffle(b.cr, rnd).forEach(x => { if (p.length < X.cr && !seen.has(x.area)) { seen.add(x.area); p.push(x); } }); pick = p.map(x => ({ m: x.m, area: x.area, section: 'C' })); }
      const marksC = pick.reduce((s, it) => s + it.m.items.reduce((t, q) => t + q.marks, 0), 0);
      paper = { seed, plan: { otq2: 0, otq1: 0, mtq: 0, cr: pick.length }, items: pick };
      run = { kind: 'C', seed, plan: paper.plan, full: false, start: Date.now(), minutes: Math.round(X.minutes * marksC / examMarks), items: paper.items.map(it => ({ s: 'C', id: it.m.id })), resps: paper.items.map(() => null), flags: [], cur: 0 };
      save(); exam();
    };
  }
  const save = () => A.put(A.RUN, run);
  const left = () => run.start + run.minutes * 60000 - Date.now();
  const mmss = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };

  // Keys (acca.js keys; owner, 2026-12-04): ← and → the previous and next question, F flags it (unless the question
  // has an answer F), and A to H or 1 to 9 choose an answer of a Section A question. Nothing submits by a key
  window.addEventListener('keydown', e => {
    const K = A.keys;
    if (!run || !paper || shown < 0 || !page.querySelector('.mock-foot') || !K.free(e, page)) return;
    const it = paper.items[shown], opts = it.section === 'A' ? page.querySelectorAll('.ac-opt') : [];
    const n = K.pick(e), opt = opts[n];
    let used = true;
    if (e.key === 'ArrowLeft' && shown > 0) show(shown - 1);
    else if (e.key === 'ArrowRight' && shown < paper.items.length - 1) show(shown + 1);
    else if (opt && !opt.disabled) opt.click();
    else if (e.code === 'KeyF' && !e.shiftKey) document.getElementById('flag').click();
    else used = false;
    if (used) { e.preventDefault(); e.stopPropagation(); }
  }, true);
  function exam() {
    title.textContent = run.kind === 'B' ? `Section ${A.secName(b.P.meta.exam, 'B')} practice` : run.kind === 'C' ? `Section ${A.secName(b.P.meta.exam, 'C')} practice` : run.full ? 'Mock exam' : 'Mini mock';
    timeEl.hidden = false;
    clearInterval(tick);
    const t = () => { const l = left(); timeEl.textContent = mmss(l); timeEl.classList.toggle('low', l < 5 * 60000); if (l <= 0) submit(true); };
    tick = setInterval(t, 1000); t();
    if (run) show(run.cur || 0);
  }
  const isDone = i => { const it = paper.items[i], r = run.resps[i]; return it.section === 'A' ? !E.blank(it.q, r) : Array.isArray(r) && it.m.items.every((q, k) => !E.blank(q, r[k])); };
  let shown = -1;
  // (a field being typed in gives its focus up before the page under it is drawn again: see engine.js)
  const blurNow = () => { const a = document.activeElement; if (a && a !== document.body && a.blur) a.blur(); };
  function show(i) {
    if (!run) return;
    blurNow();
    // (a soft note for each question turned to, a click for a flag)
    if (shown >= 0 && i !== shown) A.sound.page();
    shown = i;
    run.cur = i; save();
    const it = paper.items[i], n = paper.items.length;
    // (a case and its questions sit side by side on a wide screen, as in the exam: the page takes the room)
    page.classList.toggle('wide', it.section !== 'A');
    sub.textContent = `Question ${i + 1} of ${n} · Section ${A.secName(b.P.meta.exam, it.section)}`;
    const nav = paper.items.map((_, k) => `<button type="button" data-k="${k}" class="${k === i ? 'cur' : ''} ${isDone(k) ? 'done' : ''} ${run.flags.includes(k) ? 'flag' : ''}" aria-label="Question ${k + 1}${isDone(k) ? ', answered' : ''}${run.flags.includes(k) ? ', flagged' : ''}">${k + 1}</button>`).join('');
    const marks = it.section === 'A' ? it.q.marks : it.m.items.reduce((s, q) => s + q.marks, 0);
    const mk = m => `${m} mark${m > 1 ? 's' : ''}`, flagged = run.flags.includes(i);
    const ask = (q, k) => `${E.stemHtml(q)}<p class="aq-task">${esc(E.task(q))}</p><div id="a${k}"></div>`;
    page.innerHTML = `<nav class="mock-nav" aria-label="Questions">${nav}</nav>
      <section class="mock-q${it.section === 'A' ? '' : ' split'}"><div class="aq-top"><span class="chip ref">Section ${A.secName(b.P.meta.exam, it.section)}</span><span class="chip">${mk(marks)}</span><span class="aq-of">${i + 1} / ${n}</span></div>
      ${it.section === 'A' ? ask(it.q, 0)
        : `<div class="mock-case"><div class="aq-stem"><p class="aq-case">${esc(it.m.scenario)}</p>${E.figHtml(it.m)}</div></div>
          <div class="mock-parts">${it.m.items.map((q, k) => `<div class="mtq-part"><div class="aq-top"><span class="chip">Part ${k + 1} of ${it.m.items.length}</span><span class="chip">${mk(q.marks)}</span></div>${ask(q, k)}</div>`).join('')}</div>`}
      </section>
      ${i < n - 1 ? '<div class="mock-end"><button type="button" class="btn-text" id="end">Submit the paper</button></div>' : ''}
      <div class="mock-foot"><button type="button" class="btn-soft" id="prev" aria-keyshortcuts="ArrowLeft" ${i ? '' : 'disabled'}>Previous${A.keys.hint('←')}</button>
        <button type="button" class="btn-soft${flagged ? ' on' : ''}" id="flag" aria-keyshortcuts="F" aria-pressed="${flagged}">${svg(PIC.flag)}${flagged ? 'Flagged' : 'Flag'}${A.keys.hint('F')}</button>
        ${i < n - 1 ? `<button type="button" class="btn-solid" id="nextq" aria-keyshortcuts="ArrowRight">Next${A.keys.hint('→')}</button>` : '<button type="button" class="btn-solid" id="end">Submit</button>'}</div>`;
    // (the strip keeps the current number in view)
    const curBtn = page.querySelector('.mock-nav .cur'); if (curBtn) { const nv = curBtn.parentNode; nv.scrollLeft = curBtn.offsetLeft - nv.clientWidth / 2 + curBtn.offsetWidth / 2; }
    const qsOf = it.section === 'A' ? [it.q] : it.m.items;
    qsOf.forEach((q, k) => {
      const val = it.section === 'A' ? run.resps[i] : (run.resps[i] || [])[k];
      E.render(q, document.getElementById('a' + k), { value: val == null ? undefined : val, onChange: r => {
        if (it.section === 'A') run.resps[i] = r; else { run.resps[i] = Array.isArray(run.resps[i]) ? run.resps[i] : it.m.items.map(() => null); run.resps[i][k] = r; }
        save();
        // (a tap for each pick, as in practice)
        if (q.type !== 'num' && q.type !== 'fill' && q.type !== 'write') A.sound.pick(Array.isArray(r) ? r.filter(x => x != null).length : 1);
        const nb = page.querySelector(`.mock-nav [data-k="${i}"]`); if (nb) nb.classList.toggle('done', isDone(i));
      } });
    });
    page.querySelector('.mock-nav').onclick = e => { const x = e.target.closest('[data-k]'); if (x) show(Number(x.dataset.k)); };
    document.getElementById('prev').onclick = () => show(i - 1);
    const nx = document.getElementById('nextq'); if (nx) nx.onclick = () => show(i + 1);
    document.getElementById('flag').onclick = () => { A.sound.ui(); run.flags = run.flags.includes(i) ? run.flags.filter(k => k !== i) : run.flags.concat(i); save(); show(i); };
    document.getElementById('end').onclick = confirmEnd;
    window.scrollTo(0, 0);
  }
  // Before the paper goes in: every question as a numbered square (answered, not answered, flagged), a tap on one
  // goes back to it; then Keep working or Submit. A dialog of the page's own, where the browser has one
  function closeEnd() { const d = document.getElementById('mk-dialog'); if (d) { if (d.open && d.close) d.close(); d.remove(); } }
  function confirmEnd() {
    const n = paper.items.length, open = paper.items.filter((_, k) => !isDone(k)).length, flags = run.flags.length;
    const d = document.createElement('dialog');
    if (!d.showModal) { if (!open || confirm(`${open} question${open > 1 ? 's are' : ' is'} not answered. Submit anyway?`)) submit(false); return; }
    closeEnd();
    d.id = 'mk-dialog'; d.className = 'mk-dialog'; d.setAttribute('aria-labelledby', 'mk-d-title');
    d.innerHTML = `<h2 id="mk-d-title">Submit the paper?</h2>
      <p class="mk-d-line">${n - open} of ${n} answered${flags ? ` · ${flags} flagged` : ''}</p>
      <div class="mk-d-grid" role="group" aria-label="Questions">${paper.items.map((_, k) => `<button type="button" data-k="${k}" class="${isDone(k) ? 'done' : ''}${run.flags.includes(k) ? ' flag' : ''}" aria-label="Question ${k + 1}${isDone(k) ? ', answered' : ', not answered'}${run.flags.includes(k) ? ', flagged' : ''}">${k + 1}</button>`).join('')}</div>
      <p class="mk-d-key" aria-hidden="true"><span><i class="done"></i>Answered</span><span><i></i>Not answered</span><span><i class="flag"></i>Flagged</span></p>
      ${open ? `<p class="mk-d-warn">${open} question${open > 1 ? 's are' : ' is'} not answered. Tap a number to go back to it.</p>` : ''}
      <div class="btn-row"><button type="button" class="btn-soft" id="end-no">Keep working</button><button type="button" class="btn-solid" id="end-yes">Submit</button></div>`;
    document.body.appendChild(d);
    d.querySelector('.mk-d-grid').onclick = e => { const x = e.target.closest('[data-k]'); if (x) { closeEnd(); show(Number(x.dataset.k)); } };
    d.querySelector('#end-no').onclick = closeEnd;
    d.querySelector('#end-yes').onclick = () => { closeEnd(); submit(false); };
    d.addEventListener('cancel', e => { e.preventDefault(); closeEnd(); });
    // (a tap on the dimmed page around the dialog closes it)
    d.addEventListener('click', e => { if (e.target === d) closeEnd(); });
    d.showModal();
  }

  function submit(timeUp) {
    if (!run) return;
    blurNow(); closeEnd(); page.classList.remove('wide');
    clearInterval(tick); timeEl.hidden = true;
    const X = b.P.meta.exam, res = E.scoreMock(paper, run.resps, X.passMark);
    const rec = { date: new Date().toISOString().slice(0, 10), full: !!run.full, ...(run.kind ? { kind: run.kind } : {}), pct: res.pct, got: res.got, max: res.max, area: res.area, section: res.section, timeUp: !!timeUp };
    A.addMock(rec);
    // (the single questions missed in the paper come back in Mistakes to fix on the paper's page: acca.js, missed)
    paper.items.forEach((it, i) => { if (it.section === 'A' && !E.right(it.q, run.resps[i])) A.miss(it.q.id, 1); });
    A.sound.done(res.pass);
    const done = { paper, resps: run.resps, rec };
    run = null; A.put(A.RUN, null);
    report(res, timeUp, done);
  }
  // The head of the result: the ring, the verdict and the marks
  const head = res => `${E.ringHtml(res.pct, `${res.pct}<small>%</small>`, b.P.meta.exam.passMark)}
        <p class="res-verdict">${res.pass ? 'Pass' : 'Not yet a pass'}</p>
        <p class="res-line">${res.got} of ${res.max} marks · pass mark ${b.P.meta.exam.passMark}%</p>`;
  function report(res, timeUp, done) {
    title.textContent = 'Result'; sub.textContent = `ACCA ${b.P.meta.paper}${b.P.meta.fia ? '/' + b.P.meta.fia : ''}`;
    const X = b.P.meta.exam, pc = (g, m) => (m ? Math.round(100 * g / m) : 0);
    const missed = res.missed.map(o => b.outcome[o]).filter(Boolean);
    const areaName = {}; b.P.areas.forEach(a => { areaName[a.id] = a.title; });
    // A bar per section and per area: the share of its marks won, with a tick at the pass mark
    const bar = (label, g, m) => `<div class="res-bar"><span>${esc(label)}</span><div class="res-meter" role="img" aria-label="${pc(g, m)}%"><i class="${pc(g, m) >= X.passMark ? 'ok' : ''}" style="width:${pc(g, m)}%"></i><em style="left:${X.passMark}%"></em></div><b>${g}/${m}</b></div>`;
    // Written answers count only once marked: the learner ticks the marking guide's points under each one
    const writes = done.paper.items.some(it => it.section !== 'A' && it.m.items.some(q => q.type === 'write'));
    page.innerHTML = `${timeUp ? '<p class="note-box">Time is up: the paper was submitted.</p>' : ''}
      ${writes ? '<div class="note-box mk-mark"><p>Your written answers count once you mark them: open the answers and tick each point of the marking guide your answer makes. The score updates as you tick.</p><button type="button" class="btn-solid" id="mark-now">Mark my written answers</button></div>' : ''}
      <section class="res-card ${res.pass ? 'pass' : ''}" id="res-card">${head(res)}</section>
      <h2 class="sec-h">By section</h2>
      <div class="res-bars" id="res-sec">${['A', 'B', 'C'].filter(s => res.section[s] && res.section[s][1]).map(s => bar(`Section ${A.secName(X, s)}`, res.section[s][0], res.section[s][1])).join('')}</div>
      <h2 class="sec-h">By area</h2>
      <div class="res-bars" id="res-area">${Object.keys(res.area).sort().map(a => bar(`Area ${a.toUpperCase()}`, res.area[a][0], res.area[a][1])).join('')}</div>
      <p class="res-key">The tick on each bar is the pass mark (${X.passMark}%).</p>
      ${missed.length ? `<h2 class="sec-h">Outcomes to go over</h2><div class="res-list">${missed.map(o => `<a class="res-o" href="../study/?set=${o.part}&amp;o=${o.id}"><span><b>${esc(o.ref)}</b>${esc(o.text)}</span>${svg(PIC.chev, 2.4)}</a>`).join('')}</div>` : ''}
      <div class="btn-row"><button type="button" class="btn-soft" id="answers">See the answers</button><a class="btn-solid" href="../">Back to ${esc(b.P.meta.paper)}</a></div>
      <div id="review"></div>`;
    // A tick in the marking guide: the paper is marked again, the head and bars redrawn, the saved result updated
    const remark = () => {
      const r2 = E.scoreMock(done.paper, done.resps, X.passMark);
      const card = document.getElementById('res-card'); card.className = `res-card ${r2.pass ? 'pass' : ''}`; card.innerHTML = head(r2);
      document.getElementById('res-sec').innerHTML = ['A', 'B', 'C'].filter(s => r2.section[s] && r2.section[s][1]).map(s => bar(`Section ${A.secName(X, s)}`, r2.section[s][0], r2.section[s][1])).join('');
      document.getElementById('res-area').innerHTML = Object.keys(r2.area).sort().map(a => bar(`Area ${a.toUpperCase()}`, r2.area[a][0], r2.area[a][1])).join('');
      if (done.rec) { Object.assign(done.rec, { pct: r2.pct, got: r2.got, max: r2.max, area: r2.area, section: r2.section }); A.replaceLastMock(done.rec); }
    };
    const mn = document.getElementById('mark-now');
    if (mn) mn.onclick = () => { document.getElementById('answers').click(); const w = document.querySelector('#review .ac-write'); if (w) w.scrollIntoView({ block: 'start' }); };
    document.getElementById('answers').onclick = () => {
      const box = document.getElementById('review'); box.innerHTML = '';
      done.paper.items.forEach((it, i) => {
        const qsOf = it.section === 'A' ? [it.q] : it.m.items;
        const sec = document.createElement('section'); sec.className = 'mock-q rev-q';
        sec.innerHTML = `<h2 class="sec-h">Question ${i + 1}</h2>${it.section !== 'A' ? `<div class="aq-stem"><p class="aq-case">${esc(it.m.scenario)}</p>${E.figHtml(it.m)}</div>` : ''}`;
        qsOf.forEach((q, k) => {
          const r = it.section === 'A' ? done.resps[i] : (done.resps[i] || [])[k];
          const d = document.createElement('div'); d.className = k || it.section !== 'A' ? 'mtq-part' : 'rev-a';
          d.innerHTML = `${E.stemHtml(q)}<div></div><div class="note-box">${E.whyHtml(q)}</div>`;
          sec.appendChild(d);
          E.render(q, d.children[1], { value: r == null ? undefined : r, onMark: q.type === 'write' ? v => { done.resps[i] = Array.isArray(done.resps[i]) ? done.resps[i] : it.m.items.map(() => null); done.resps[i][k] = v; remark(); } : null }).show();
        });
        box.appendChild(sec);
      });
      document.getElementById('answers').hidden = true;
    };
    window.scrollTo(0, 0);
  }
})();
