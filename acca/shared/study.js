// ACCA exam prep: the study page of a paper (acca/<paper>/study/): learning a part outcome by outcome, mixed
// practice and the spaced review. The page names its paper in <body data-paper>; it loads review.js, engine.js,
// acca.js, cafe.js, lesson.js and app.js before this file.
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
  // Four ways in: ?set=<part> learns a part outcome by outcome (the lesson, then questions
  // until three different ones are right and sure in a row, one of them worth 2 marks); ?mode=mixed[&areas=a,b]
  // mixes questions over everything learnt (or the areas named), weak outcomes more often; ?mode=review asks the
  // outcomes the spaced review has due (shared/review.js), each with a question it did not ask last time;
  // ?mode=missed asks the questions missed (or right without being sure) on an earlier day (acca.js, missed).
  // How it teaches follows what the research on learning supports best (Dunlosky et al. 2013: practice testing and
  // distributed practice rated high, interleaving moderate): every answer is a retrieval, a miss comes back after
  // two other questions and again another day, a try comes before the lesson (the pretesting effect: Richland,
  // Kornell and Kao 2009), and each answer is given with how sure the learner is (sure, not sure, don't know), so a
  // lucky guess never passes for knowing and an error made with confidence is met again first
  const A = window.Acca, E = window.AccaEngine, R = window.ToyboxReview;
  const NEED = E.RUN, MIXED = 20;
  const page = document.getElementById('page'), title = document.getElementById('title'), sub = document.getElementById('subtitle'), lessonBtn = document.getElementById('lesson-btn');
  const qs = new URLSearchParams(location.search), esc = E.esc;
  const mode = qs.get('mode') === 'mixed' ? 'mixed' : qs.get('mode') === 'review' ? 'review' : qs.get('mode') === 'missed' ? 'missed' : 'set';
  let b = null;
  // Keys (acca.js keys; owner, 2026-12-04): one listener, and each screen says what its keys do. Everywhere Esc is
  // the arrow in the bar; on a page with a main button (Continue, a result's way on) Enter presses it
  const K = A.keys;
  const escBack = () => { document.querySelector('.bar .icon-btn').click(); return true; };
  const plain = e => {
    if (!K.free(e, page)) return false;
    if (e.key === 'Escape') return escBack();
    if (e.key !== 'Enter' || e.shiftKey || K.onControl()) return false;
    const p = page.querySelector('#po-next, .btn-row .btn-solid');
    if (p) { p.click(); return true; }
    return false;
  };
  let onKey = plain;
  // (on the window, before the page's other keys: a definition or the formulae sheet closes on Esc by itself)
  window.addEventListener('keydown', e => { if (onKey && onKey(e)) { e.preventDefault(); e.stopPropagation(); } }, true);

  // Tap-to-define (acca/shared/gloss.js): the terms in whatever the page draws become buttons with a definition
  const G = window.AccaGloss;
  const glossReady = G ? A.gloss('../data/').then(list => G.init(list) && (G.watch(page), true)) : Promise.resolve(false);
  // OpenTuition's lectures for the outcomes (acca/shared/lecture.js): a line on each outcome's row and on the lesson's
  // first card; nothing is drawn until the paper's list has come, and nothing plays until a video is tapped
  const LX = window.AccaLecture, lectureReady = LX ? LX.init('../data/') : Promise.resolve(false);
  // (pull down at the top of the part's page or a lesson for the newest version; practice, body.fit, is left alone)
  if (window.ToyboxApp && ToyboxApp.pull) ToyboxApp.pull();
  function lectureLine(box, o, at) {
    lectureReady.then(ok => {
      if (!ok || !LX.has(o.id) || !box.isConnected || box.querySelector('.lx-open')) return;
      box.insertAdjacentHTML(at || 'afterbegin', LX.row(o.id));
      box.querySelector('.lx-open').onclick = () => { A.sound.page(); LX.open(o.id, `${o.ref} · ${capOf(o) || o.text}`); };
    });
  }
  // (a part is learnt from its own file alone: the paper's other parts are not fetched or parsed for it)
  A.bank('../data/', mode === 'set' && qs.get('set') ? [qs.get('set')] : undefined).then(x => { b = x; start(); }, e => { console.error(e); page.innerHTML = empty('warn', 'The questions could not be loaded', 'Check the connection and reload the page.', '<button type="button" class="btn-solid" onclick="location.reload()">Reload</button>'); });

  const fit = on => document.body.classList.toggle('fit', on);
  // A screen that does not scroll (a question, a lesson) can be left shifted up by iOS after the keyboard has
  // gone: once nothing is being typed any more, and the keyboard has had its slide (0.25 s in UIKit), it is put
  // back at the top
  document.addEventListener('focusout', () => setTimeout(() => {
    const a = document.activeElement;
    if (document.body.classList.contains('fit') && !(a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))) window.scrollTo(0, 0);
  }, 350));
  // Small pictures (16 or 24 px, stroke)
  const svg = (d, w) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w || 2}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const PIC = { tick: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', cross: '<path d="M7 7l10 10M17 7L7 17"/>', go: '<path d="M5 12h14M13 6l6 6-6 6"/>', chev: '<path d="m9 5 7 7-7 7"/>',
    star: '<path d="M12 3.2l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.7l-5.4 3 1.2-6-4.5-4.2 6.1-.7z"/>', calm: '<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5c1 1.2 2.2 1.8 3.5 1.8s2.5-.6 3.5-1.8M9 10h.01M15 10h.01"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>', warn: '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/>' };
  // A closing or empty state: a picture, a line, a way on
  function empty(pic, head, text, actions) {
    return `<section class="empty"><span class="empty-ic">${svg(PIC[pic] || PIC.book)}</span><h2>${head}</h2><p>${text}</p>${actions ? `<div class="btn-row">${actions}</div>` : ''}</section>`;
  }
  const poolOf = o => b.questions.filter(x => x.q.o === o).map(x => x.q);
  const keyOfOutcome = o => b.part[b.outcome[o].part].storageKey;
  // One celebration at a time. The app's daily-goal moment (shared/app.js) rings the same rising run as this
  // page's own rewards: 650 ms after the answer that reaches the goal comes its card, 300 ms later its chime
  // (four notes 110 ms apart, each ringing about 450 ms), so it is over about 1.9 s after that answer. Until
  // then the end of a list stays silent (the chime is the celebration), and an answer that also learns an
  // outcome keeps its own fuller sound while the goal card comes without its chime
  const GOAL_MS = 650 + 300 + 4 * 110 + 450;
  let goalUntil = 0;
  // Counts per outcome (right, wrong at the first try), kept in the part's progress
  function note(o, ok, qid, celebrating) {
    const key = keyOfOutcome(o), p = A.progress(key);
    const s = p.st[o] = Array.isArray(p.st[o]) ? p.st[o] : [0, 0];
    s[ok ? 0 : 1]++; p.last[o] = qid;
    A.saveProgress(key, p);
    // (the daily goal, the streak and Continue, as in every Toybox study app)
    if (window.ToyboxApp) { const g = ToyboxApp.answered(key, { sound: A.sound.on() && !celebrating }); if (g && g.crossed && !celebrating) goalUntil = Date.now() + GOAL_MS; }
  }

  function start() {
    if (mode === 'set') return startSet();
    if (mode === 'mixed') return startMixed();
    if (mode === 'missed') return startMissed();
    return startReview();
  }

  // ---------- Learning a part ----------
  // The part's own page lists its outcomes: each can be opened on its own (its lesson, or its questions), and one
  // button goes on with the next outcome not learnt yet. ?set=<part>&o=<outcome> opens one outcome's lesson
  let part = null, cur = null, streak = [], asked = new Set(), opened = '', again = [], count = 0;
  const back = document.querySelector('.bar .icon-btn');
  function startSet() {
    part = b.part[qs.get('set')];
    if (!part || !part.has) { page.innerHTML = empty('book', 'This part is not in the app yet', 'It is on the way. The parts that are ready are on the paper\'s page.', '<a class="btn-solid" href="../">All parts</a>'); return; }
    if (window.ToyboxApp) { ToyboxApp.opened(part.storageKey, part.outcomes.length); ToyboxApp.named(part.storageKey, { en: `${part.code} · ${part.title}` }); }
    // (the arrow in the bar leads back to the part's page from a lesson or a question, and from there to the paper)
    back.addEventListener('click', e => { if (!onOverview) { e.preventDefault(); overview(); } });
    const o = part.outcomes.find(x => x.id === qs.get('o'));
    if (o) { begin(o); showLesson(o, true); } else overview();
  }
  let onOverview = false;
  const capOf = o => (b.lessons[o.id] && b.lessons[o.id].cap) || '';
  const learnt = () => A.progress(part.storageKey).mastered.filter(id => part.outcomes.some(x => x.id === id));
  function overview() {
    onOverview = true; fit(false); lessonBtn.hidden = true; onKey = plain;
    const p = A.progress(part.storageKey), done = learnt(), next = part.outcomes.find(x => !done.includes(x.id));
    // (the part's name and count are in the page itself here; the bar says where the page belongs)
    title.textContent = b.P.meta.name; sub.textContent = `ACCA ${b.P.meta.paper}`;
    const box = id => { if (!R) return 0; const hit = R.boxes(x => x === `${part.storageKey}|${id}`)[0]; return hit ? hit[1] : 0; };
    const row = (o, i) => {
      const isDone = done.includes(o.id), st = p.st[o.id], tried = Array.isArray(st) && st[0] + st[1] > 0;
      // (a row that says nothing about its state has not been started: only what is begun or learnt is marked)
      const state = isDone ? `<span class="po-state done">Learnt${box(o.id) ? ` · review box ${Math.min(7, box(o.id))}` : ''}</span>`
        : tried ? `<span class="po-state on">In progress · ${st[0]} right, ${st[1]} wrong</span>` : '<span class="po-state none">Not started</span>';
      // The lesson's short name is the row's headline, the syllabus' own sentence the line under it (two lines until
      // the row is opened)
      const cap = capOf(o);
      return `<li class="po-row${isDone ? ' done' : tried ? ' doing' : ''}${o.id === opened ? ' open' : ''}" data-o="${o.id}">
        <button type="button" class="po-head" aria-expanded="${o.id === opened}">
          <span class="po-num" aria-hidden="true">${isDone ? svg(PIC.tick, 3) : i + 1}</span>
          <span class="po-text"><span class="po-ref">${esc(o.ref)}</span>${cap ? `<span class="po-name">${esc(cap)}</span><span class="po-what">${esc(o.text)}</span>` : `<span class="po-name long">${esc(o.text)}</span>`}${state}</span>
          <span class="po-chev">${svg(PIC.chev, 2.4)}</span>
        </button>
        <div class="po-go"${o.id === opened ? '' : ' hidden'}>
          <button type="button" class="btn-soft" data-act="lesson">Lesson</button>
          <button type="button" class="btn-solid" data-act="questions">${isDone ? 'Practise again' : 'Questions'}</button>
        </div></li>`;
    };
    page.innerHTML = `<section class="po-hero">
        <p class="po-code">${esc(part.code)}</p><h1 class="po-title">${esc(part.title)}</h1>
        <div class="po-meter" aria-hidden="true">${part.outcomes.map(o => `<i class="${done.includes(o.id) ? 'on' : ''}"></i>`).join('')}</div>
        <p class="po-count">${done.length} of ${part.outcomes.length} outcomes learnt</p>
        ${next ? `<button type="button" class="btn-solid po-next" id="po-next"><span>${done.length ? 'Continue' : 'Start'}</span><small>${esc(next.ref)} · ${esc(capOf(next) || next.text)}</small><i aria-hidden="true">${svg(PIC.go, 2.4)}</i></button>`
          : `<p class="po-all">Every outcome learnt. They come back in the review.</p><div class="btn-row"><a class="btn-solid" href="./?mode=mixed&amp;areas=${part.area}">Mixed practice on area ${part.area.toUpperCase()}</a></div>`}
      </section>
      <div id="po-terms"></div>
      <h2 class="sec-h">Outcomes</h2>
      <ol class="po-list">${part.outcomes.map(row).join('')}</ol>`;
    // The terms this part teaches, with their plain-English definitions: a warm-up before its lessons
    glossReady.then(ok => {
      const at = document.getElementById('po-terms'), list = ok ? G.partList(part.id) : [];
      if (!at || !list.length) return;
      at.innerHTML = `<details class="po-terms"><summary>Key terms <span>${list.length}</span></summary>
        <dl>${list.map(e => `<div><dt>${esc(e.t)}</dt><dd>${esc(e.d)}</dd></div>`).join('')}</dl></details>`;
    });
    window.scrollTo(0, 0);
    const nb = document.getElementById('po-next');
    if (nb) nb.onclick = () => { A.sound.page(); begin(next); pretest(next); };
    page.querySelectorAll('.po-row').forEach(li => {
      const o = part.outcomes.find(x => x.id === li.dataset.o);
      li.querySelector('.po-head').onclick = () => {
        const open = li.querySelector('.po-go').hidden;
        page.querySelectorAll('.po-row').forEach(x => { x.querySelector('.po-go').hidden = true; x.querySelector('.po-head').setAttribute('aria-expanded', 'false'); x.classList.remove('open'); });
        li.querySelector('.po-go').hidden = !open; li.querySelector('.po-head').setAttribute('aria-expanded', String(open)); li.classList.toggle('open', open);
        opened = open ? o.id : '';
      };
      li.querySelector('[data-act="lesson"]').onclick = () => { A.sound.page(); begin(o); if (done.includes(o.id)) showLesson(o, false); else pretest(o); };
      li.querySelector('[data-act="questions"]').onclick = () => { A.sound.page(); begin(o); ask(); };
      lectureLine(li.querySelector('.po-go'), o);
    });
  }
  function begin(o) { onOverview = false; opened = o.id; cur = o; streak = []; asked = new Set(); again = []; count = 0; title.textContent = `${part.code || part.id.toUpperCase()} · ${part.title}`; }
  // A try before the lesson: one easy question on what the lesson is about to teach, once per outcome and never
  // counted (no run, no counts, no list of misses). Trying first, right or wrong, makes what is then read stay
  // longer than reading alone (the pretesting effect). Only its verdict, the answer and the reason a chosen option
  // is wrong are shown: the lesson is the explanation
  // Off (owner, 2026-12-06: a question on what has not been taught yet, with no explanation, stops a learner who
  // starts from nothing): every outcome opens on its lesson. PRETEST = true brings the try back
  const PRETEST = false;
  function pretest(o) {
    if (!PRETEST) return showLesson(o, true);
    const p = A.progress(part.storageKey), st = p.st[o.id], pool = poolOf(o.id).filter(q => q.type === 'mc');
    if (p.pre[o.id] || (Array.isArray(st) && st[0] + st[1] > 0) || p.mastered.includes(o.id) || !pool.length) return showLesson(o, true);
    const low = Math.min(...pool.map(q => q.diff || 2)), easy = pool.filter(q => (q.diff || 2) === low), q = easy[Math.floor(Math.random() * easy.length)];
    p.pre[o.id] = 1; A.saveProgress(part.storageKey, p);
    asked.add(q.id);
    onOverview = false; lessonBtn.hidden = true;
    sub.textContent = `${o.ref} · Before the lesson`;
    question(q, () => ({ next: 'To the lesson', go: () => showLesson(o, true), note: 'Does not count' }), o.ref, { pre: true });
  }
  // A lesson as a deck of cards (acca/shared/lesson.js); its last card leads to the questions
  function showLesson(o, first, start) {
    onOverview = false; fit(true); lessonBtn.hidden = true;
    sub.textContent = `${o.ref} · Lesson`;
    const L = b.lessons[o.id] || { points: [] }, pool = poolOf(o.id);
    const ready = pool.length >= NEED && pool.some(q => q.marks === 2);
    page.innerHTML = '<div class="fit-fill" id="deck-box"></div>';
    window.scrollTo(0, 0);
    const dk = AccaLesson.render(document.getElementById('deck-box'), { o, L, start,
      action: ready ? { label: first ? 'Start the questions' : 'Back to the questions', go: () => { A.sound.page(); ask(); } } : null });
    onKey = e => (e.key === 'Escape' ? K.free(e) && escBack() : dk.key(e));
    const idea = document.querySelector('#deck-box .lc-idea'); if (idea) lectureLine(idea, o, 'beforeend');
  }
  // The next question of the outcome: one not in the current run of right answers and not the last one asked.
  // In a part, the run of three must also hold a 2-mark question and, where the exam has them, a case: each place
  // goes to a question that leaves room for what is still missing and for the missed questions waiting for their
  // second try (acca/shared/engine.js, runPick), so three right in a row always finish the outcome (owner,
  // 2026-11-25: a run stood at "3 of 3" and went on to a fourth question without saying why)
  function pickFor(o, avoid) {
    const pool = poolOf(o), last = A.progress(keyOfOutcome(o)).last[o];
    let c = pool.filter(q => !avoid.has(q.id) && q.id !== last);
    if (!c.length) c = pool.filter(q => q.id !== last);
    if (!c.length) c = pool;
    const fresh = c.filter(q => !asked.has(q.id));
    if (fresh.length) c = fresh;
    if (mode === 'set') {
      const fit = E.runPick(pool, streak, c, cases(), again.map(a => a.q.id));
      if (fit.length) c = fit;
    }
    return c[Math.floor(Math.random() * c.length)];
  }
  // (whether the paper's exam opens a share of its questions with a case: exam.caseShare)
  const cases = () => !!b.P.meta.exam.caseShare;
  // Questions on the outcome until three different ones are right and sure in a row (one worth 2 marks, one a case
  // where the exam has cases; the questions are chosen so that the third always completes it). A right answer given
  // as "not sure" leaves the run where it is; a miss starts it again and comes back for a second try after two
  // other questions. An outcome learnt before is practised the same way and stays learnt
  function ask() {
    onOverview = false;
    sub.textContent = `${cur.ref} · Questions`;
    // (a missed question comes back when it is due and the run has room for it; pickFor keeps it a place, so it waits
    // only where two misses are waiting and the run cannot hold both)
    const pool = poolOf(cur.id), k = again.findIndex(a => count >= a.at && !streak.includes(a.q.id) && E.runFits(pool, streak, a.q, cases())), second = k >= 0;
    const q = second ? again[k].q : pickFor(cur.id, new Set(streak)), was = learnt().includes(cur.id);
    again = again.filter(a => a.q.id !== q.id);
    asked.add(q.id); count++;
    question(q, (ok, how) => {
      if (!ok) { streak = []; again.push({ q, at: count + 2 }); } else if (how === 'sure') streak.push(q.id);
      const done = streak.length >= NEED && !E.runLacks(pool, streak, cases()).length;
      if (done && !was) {
        const p = A.progress(part.storageKey);
        if (!p.mastered.includes(cur.id)) p.mastered.push(cur.id);
        A.saveProgress(part.storageKey, p);
        if (R && !A.passed()) R.enroll(`${part.storageKey}|${cur.id}`);
      }
      note(cur.id, ok, q.id, done && !was);
      const all = done && !was && part.outcomes.every(x => A.progress(part.storageKey).mastered.includes(x.id));
      return done ? { next: 'Back to the part', go: overview, learnt: !was, partDone: all, full: true, note: was ? 'Three in a row again.' : 'Outcome learnt: it now comes back in the review.' }
        : { next: 'Next question', go: ask, run: streak.length, note: !ok ? 'The run starts again' : how === 'sure' ? `${streak.length} of ${NEED} in a row` : 'Not sure: the run stays' };
    }, cur.ref, { run: streak.length, need: NEED, again: second });
    lessonBtn.hidden = false;
    lessonBtn.onclick = () => { A.sound.page(); showLesson(cur, false, 'visual'); };
  }

  // ---------- Mixed practice ----------
  function startMixed() {
    const areas = (qs.get('areas') || '').split(',').filter(Boolean);
    title.textContent = 'Mixed practice'; sub.textContent = areas.length ? `Area ${areas.map(x => x.toUpperCase()).join(', ')}` : 'Everything learnt';
    const learnt = new Set();
    Object.values(b.part).forEach(p => A.progress(p.storageKey).mastered.forEach(o => learnt.add(o)));
    let pool = b.questions.filter(x => (!areas.length || areas.includes(x.area)) && (areas.length || learnt.has(x.q.o)));
    if (!pool.length) { page.innerHTML = empty('book', 'Nothing to mix yet', 'Mixed practice asks about the outcomes you have learnt. Learn one first.', '<a class="btn-solid" href="../">All parts</a>'); return; }
    // Weak outcomes more often: weight 1 + 2 x their share of wrong first answers
    const w = x => { const s = A.progress(keyOfOutcome(x.q.o)).st[x.q.o] || [0, 0]; return 1 + 2 * (s[1] / Math.max(1, s[0] + s[1])); };
    const list = [];
    while (list.length < Math.min(MIXED, pool.length)) {
      const sum = pool.reduce((s, x) => s + w(x), 0); let r = Math.random() * sum, k = 0;
      while (k < pool.length - 1 && (r -= w(pool[k])) > 0) k++;
      list.push(pool[k].q); pool = pool.filter((_, i) => i !== k);
    }
    run(list, 'Mixed practice done');
  }

  // ---------- Review ----------
  function startReview() {
    title.textContent = 'Review';
    const ids = R ? R.session(A.isMine, qs.get('more') === '1', A.GROUP) : [];
    const items = ids.map(id => { const o = id.slice(id.indexOf('|') + 1); return b.outcome[o] ? { id, o } : null; }).filter(Boolean).filter(x => poolOf(x.o).length);
    if (!items.length) { page.innerHTML = empty('calm', 'Nothing is due today', 'Each outcome you learn comes back on its day, at growing gaps. Until then, learn a new one.', `<a class="btn-solid" href="../">Back to ${esc(b.P.meta.paper)}</a>`); return; }
    // (right but not sure moves nothing: the outcome stays due and comes back at the next review)
    run(items.map(x => pickFor(x.o, new Set())), 'Review done', (q, ok, how) => { if (!ok || how !== 'unsure') R.grade(`${keyOfOutcome(q.o)}|${q.o}`, ok, A.GROUP); });
  }

  // ---------- Mistakes ----------
  // The questions missed, or right without being sure, on an earlier day (acca.js, missed): those answered wrong
  // while sure first, then the oldest. One answered right and sure here leaves the list
  function startMissed() {
    title.textContent = 'Mistakes';
    const m = A.missed(), by = {}, day = A.today(), now = qs.get('now') === '1';
    b.questions.forEach(x => { by[x.q.id] = x.q; });
    // (a question taken out of the bank since leaves the list)
    const gone = Object.keys(m).filter(id => !by[id]); if (gone.length) A.dropMissed(gone);
    const all = Object.keys(m).filter(id => by[id]);
    const due = all.filter(id => now || m[id][0] < day).sort((x, y) => (m[y][1] - m[x][1]) || (m[x][0] < m[y][0] ? -1 : m[x][0] > m[y][0] ? 1 : 0)).slice(0, MIXED);
    const home = `<a class="btn-solid" href="../">Back to ${esc(b.P.meta.paper)}</a>`;
    if (!due.length) {
      page.innerHTML = all.length
        ? empty('calm', `${all.length} question${all.length > 1 ? 's' : ''} wait${all.length > 1 ? '' : 's'} for tomorrow`, 'A question you missed today comes back from tomorrow, once the answer is no longer fresh in your mind. That gap is what makes it stay.', `<a class="btn-soft" href="./?mode=missed&amp;now=1">Try them now</a>${home}`)
        : empty('calm', 'No mistakes waiting', 'Questions you miss, or get right without being sure, are kept here and come back the next day.', home);
      return;
    }
    run(due.map(id => by[id]), 'Mistakes done');
  }

  // A list of questions one after another, with a summary at the end. The ones missed come back once more at the
  // end of the list (a second try, which does not change the result or the review)
  function run(list, doneTitle, after) {
    let i = 0, right = 0, second = false, fixed = 0;
    const first = list.length, retry = [];
    const one = () => {
      if (i >= list.length && !second && retry.length) { second = true; list = retry.slice(); i = 0; }
      if (i >= list.length) {
        // (green from the exam's pass mark up)
        const pct = Math.round(100 * right / first), ok = pct >= b.P.meta.exam.passMark;
        fit(false); if (Date.now() >= goalUntil) A.sound.done(ok); sub.textContent = ''; onKey = plain;
        page.innerHTML = `<section class="res-card ${ok ? 'pass' : ''}">${E.ringHtml(pct, `${pct}<small>%</small>`)}
          <p class="res-verdict">${esc(doneTitle)}</p><p class="res-line">${right} of ${first} right at the first try${retry.length ? ` · ${fixed} of ${retry.length} at the second` : ''}</p></section>
          <div class="btn-row">${mode === 'mixed' ? `<a class="btn-soft" href="./${esc(location.search)}">Again</a>` : ''}<a class="btn-solid" href="../">Back to ${esc(b.P.meta.paper)}</a></div>`;
        window.scrollTo(0, 0);
        return;
      }
      const q = list[i];
      sub.textContent = second ? `Second try · ${i + 1} of ${list.length}` : `${i + 1} of ${list.length}`;
      question(q, (ok, how) => {
        note(q.o, ok, q.id);
        if (second) { if (ok) fixed++; } else { if (ok) right++; else retry.push(q); if (after) after(q, ok, how); }
        i++;
        const end = i >= list.length && (second || !retry.length);
        return { next: end ? 'See the result' : i >= list.length ? 'Second tries' : 'Next question', go: one, quiet: end };
      }, b.outcome[q.o] ? b.outcome[q.o].ref : '', { n: i + 1, of: list.length, again: second });
      lessonBtn.hidden = false;
      lessonBtn.onclick = () => { const o = b.outcome[q.o]; if (o) { A.sound.page(); showLessonOnly(o, () => { A.sound.page(); one(); }); } };
    };
    one();
  }
  function showLessonOnly(o, back) {
    fit(true); lessonBtn.hidden = true;
    page.innerHTML = '<div class="fit-fill" id="deck-box"></div>';
    const dk = AccaLesson.render(document.getElementById('deck-box'), { o, L: b.lessons[o.id] || { points: [] }, start: 'visual', action: { label: 'Back to the questions', go: back } });
    onKey = e => (e.key === 'Escape' ? K.free(e) && escBack() : dk.key(e));
    const idea = document.querySelector('#deck-box .lc-idea'); if (idea) lectureLine(idea, o, 'beforeend');
  }

  // ---------- One question ----------
  // decide(ok, how) returns { next (label), go (what Next does), note (a line beside the verdict), learnt, partDone,
  // run (the run after this answer) }; how: 'sure', 'unsure' or 'idk'.
  // ctx: { run, need } in a part (the dots of the run of right answers), { n, of } in a list, again (a second try),
  // pre (the try before a lesson: nothing is kept and no explanation is shown)
  // What an answer leaves behind besides the counts: the learner's calibration, and the list of questions to come
  // back to (acca.js)
  function record(q, ok, how) {
    if (how !== 'idk') A.addConf(how === 'sure', ok);
    if (!ok) A.miss(q.id, how === 'sure' ? 2 : 1); else if (how === 'unsure') A.miss(q.id, 0); else A.unmiss(q.id);
  }
  const dotsHtml = (run, need) => `<span class="aq-run" aria-label="${run} of ${need} in a row">${Array.from({ length: need }, (_, k) => `<i class="${k < run ? 'on' : ''}"></i>`).join('')}</span>`;
  // Right answers in a row on this page, whatever the question (the climbing reward)
  let combo = 0;
  function question(q, decide, ref, ctx) {
    fit(true);
    const c = ctx || {};
    page.innerHTML = `<div class="quiz aq">
      <div class="q-card ac-q">
        <div class="aq-top"><span class="chip ref">${esc(ref)}</span>${c.pre ? '<span class="chip pre">Before the lesson</span>' : `<span class="chip">${q.marks} mark${q.marks > 1 ? 's' : ''}</span>`}${c.again ? '<span class="chip again">Second try</span>' : ''}
          ${c.need ? dotsHtml(c.run, c.need) : c.of ? `<span class="aq-of">${c.n} / ${c.of}</span>` : ''}</div>
        ${c.pre ? '<p class="aq-pre">Have a go before the lesson. A try first helps the lesson stay, right or wrong, and it does not count.</p>' : ''}
        ${E.stemHtml(q)}
        ${c.pre ? '' : `<p class="aq-prov">An original question on syllabus area ${esc(ref)}, solved blind and fact-checked.</p>`}
        <p class="aq-task">${esc(E.task(q))}${q.type === 'mr' ? ` <span class="aq-count" id="aq-count">0 of ${q.answer.length} chosen</span>` : ''}</p>
        <div id="ans"></div>
      </div>
      <div class="aq-acts" id="acts" role="group" aria-labelledby="aq-how"><p class="aq-how" id="aq-how">How sure are you?</p>
        <button type="button" class="btn-text aq-idk" id="idk" aria-keyshortcuts="?">I don't know${K.hint('?')}</button>
        <button type="button" class="btn-soft aq-unsure" id="unsure" aria-keyshortcuts="Shift+Enter" disabled>Not sure${K.hint('⇧⏎')}</button>
        <button type="button" class="btn-solid check-btn" id="check" aria-keyshortcuts="Enter" disabled>Sure${K.hint('⏎')}</button></div>
      <div class="answer-sheet" id="sheet" aria-live="polite"></div>
    </div>`;
    const box = document.getElementById('ans'), check = document.getElementById('check'), unsure = document.getElementById('unsure'), acts = document.getElementById('acts'), sheet = document.getElementById('sheet'), count = document.getElementById('aq-count');
    let answered = false;
    const ctl = E.render(q, box, {
      order: q.type === 'mc' || q.type === 'mr',
      onChange: r => {
        // (a tap for each pick, climbing with the picks)
        if (q.type === 'mc') A.sound.pick(1); else if (q.type === 'mr' || q.type === 'match') A.sound.pick(r.filter(x => x != null).length);
        check.disabled = unsure.disabled = !E.ready(q, r);
        if (count) { count.textContent = `${r.length} of ${q.answer.length} chosen`; count.classList.toggle('full', r.length === q.answer.length); }
      }
    });
    // Three ways to answer, one row: "Sure" and "Not sure" both check the answer chosen; "I don't know" counts as
    // wrong at once and shows the answer. So a guess never passes for knowing: right but not sure does not build a
    // run and comes back another day (practice only: the mock has no such row, as the exam takes no marks off a
    // wrong answer and asks nobody how sure they are)
    const idk = document.getElementById('idk');
    check.onclick = () => finish('sure'); unsure.onclick = () => finish('unsure'); idk.onclick = () => finish('idk');
    // Keys: A to H or 1 to 9 choose an answer (the letters on them), Enter gives it as Sure, Shift+Enter as Not sure,
    // ? is I don't know; then Enter, Space or → goes on. In a box for a figure Enter gives the answer once every box
    // is filled (else it goes to the next empty one); in a written answer, Command+Enter. L opens the lesson
    onKey = e => {
      const a = document.activeElement;
      if (!answered && a && box.contains(a) && /^(INPUT|TEXTAREA)$/.test(a.tagName)) {
        if (e.key !== 'Enter' || e.isComposing || (a.tagName === 'TEXTAREA' && !(e.metaKey || e.ctrlKey))) return false;
        if (!check.disabled) { finish(e.shiftKey ? 'unsure' : 'sure'); return true; }
        const gap = a.tagName === 'INPUT' && Array.from(box.querySelectorAll('input')).find(x => x !== a && !x.value.trim());
        if (gap) { gap.focus(); return true; }
        return false;
      }
      if (!K.free(e, page)) return false;
      if (e.key === 'Escape') return escBack();
      if (e.code === 'KeyL' && !e.shiftKey && !lessonBtn.hidden) { lessonBtn.click(); return true; }
      const nx = document.getElementById('next');
      if (answered) {
        if (nx && (e.key === 'ArrowRight' || ((e.key === 'Enter' || e.key === ' ') && !K.onControl()))) { nx.click(); return true; }
        return false;
      }
      if (e.key === 'Enter' && !K.onControl()) { const w = e.shiftKey ? unsure : check; if (!w.disabled) w.click(); return true; }
      if (e.code === 'Slash') { idk.click(); return true; }
      const opt = box.querySelectorAll('.ac-opt')[K.pick(e)];
      if (opt && !opt.disabled) { opt.click(); return true; }
      return false;
    };
    function finish(how) {
      if (answered) return; answered = true;
      const gaveUp = how === 'idk', ok = !gaveUp && E.right(q, ctl.value());
      if (!c.pre) record(q, ok, how);
      // (the sound first, then the drawing)
      const d = decide(ok, how);
      combo = !ok ? 0 : how === 'sure' ? combo + 1 : combo;
      if (d.partDone) A.sound.partDone(); else if (d.learnt) A.sound.learnt(); else if (ok) A.sound.correct(combo); else A.sound.wrong();
      ctl.show();
      acts.hidden = true;
      const run = page.querySelector('.aq-run');
      if (run && c.need) run.outerHTML = dotsHtml(d.full ? c.need : d.run != null ? d.run : ok ? Math.min(c.need, c.run + 1) : 0, c.need);
      // What happens to this question next, in a line (nothing is said when it is simply right)
      const back = c.pre ? 'The lesson explains why.'
        : !ok ? (how === 'sure' ? 'You were sure of this one, so read why closely. It comes back for another try.' : 'It comes back for another try.')
          : how === 'unsure' ? 'Right, though not sure: it comes back another day.' : '';
      const key = q.type === 'match' || q.type === 'fill' ? '' : `<p class="aq-key"><span>Answer</span> ${esc(E.keyText(q))}</p>`;
      sheet.innerHTML = `${d.learnt ? `<div class="aq-learnt"><span class="aq-medal">${d.partDone ? svg(PIC.star, 2.2) : svg(PIC.tick, 3)}</span><div><b>${d.partDone ? `${esc(part.code)} complete` : 'Outcome learnt'}</b>
          <em>${d.partDone ? 'Every outcome of this part is in your review' : esc(cur ? `${cur.ref} · in your review from tomorrow` : '')}</em></div></div>` : ''}
        <button type="button" class="aq-grip" id="grip" aria-expanded="true" aria-label="Hide the explanation"><i></i></button>
        <div class="aq-verdict ${ok ? 'good' : 'bad'}"><span class="aq-icon">${svg(ok ? PIC.tick : PIC.cross, 3)}</span><b>${ok ? 'Right' : gaveUp ? 'Here is the answer' : 'Not quite'}</b>${d.note && !d.learnt ? `<em>${esc(d.note)}</em>` : ''}</div>
        ${ok ? '' : key}${c.pre ? '' : E.whyHtml(q)}${back ? `<p class="aq-back${!c.pre && !ok && how === 'sure' ? ' hot' : ''}">${back}</p>` : ''}
        <button type="button" class="next-btn btn-solid" id="next" aria-keyshortcuts="Enter ArrowRight">${esc(d.next)}${K.hint('⏎')}</button>`;
      sheet.classList.add('up'); sheet.parentNode.classList.add('answered');
      // Terms in the question are marked only now (before an answer, a definition could give the answer away)
      if (G) G.mark(page.querySelector('.aq-stem'));
      // The sheet folds down to its verdict and Next, so the answers under it can be seen (a tap on its grip or
      // verdict, or a swipe down on it), and opens again the same way
      const grip = document.getElementById('grip');
      const fold = low => { sheet.classList.toggle('low', low); sheet.parentNode.classList.toggle('sheet-low', low); grip.setAttribute('aria-expanded', String(!low)); grip.setAttribute('aria-label', low ? 'Show the explanation' : 'Hide the explanation'); if (low) sheet.scrollTop = 0; };
      grip.onclick = () => fold(!sheet.classList.contains('low'));
      sheet.querySelector('.aq-verdict').onclick = grip.onclick;
      let ty = null;
      sheet.ontouchstart = e => { ty = sheet.scrollTop <= 0 || sheet.classList.contains('low') ? e.touches[0].clientY : null; };
      sheet.ontouchend = e => { if (ty == null) return; const dy = e.changedTouches[0].clientY - ty; ty = null; if (dy > 40) fold(true); else if (dy < -40) fold(false); };
      const nx = document.getElementById('next');
      // (moving on is a tap, like a lesson card turned; not into a result, which has its own sound)
      nx.onclick = () => { if (!d.quiet) A.sound.page(); d.go(); }; nx.focus({ preventScroll: true });
    }
  }
})();
