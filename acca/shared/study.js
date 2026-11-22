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
  // Three ways in: ?set=<part> learns a part outcome by outcome (lesson, then questions until three different
  // ones are right at the first try in a row, one of them worth 2 marks); ?mode=mixed[&areas=a,b] mixes
  // questions over everything learnt (or the areas named), weak outcomes more often; ?mode=review asks the
  // outcomes the spaced review has due (shared/review.js), each with a question it did not ask last time
  const NEED = 3, MIXED = 20;
  const A = window.Acca, E = window.AccaEngine, R = window.ToyboxReview;
  const page = document.getElementById('page'), title = document.getElementById('title'), sub = document.getElementById('subtitle'), lessonBtn = document.getElementById('lesson-btn');
  const qs = new URLSearchParams(location.search), esc = E.esc;
  const mode = qs.get('mode') === 'mixed' ? 'mixed' : qs.get('mode') === 'review' ? 'review' : 'set';
  let b = null;

  // Tap-to-define (acca/shared/gloss.js): the terms in whatever the page draws become buttons with a definition
  const G = window.AccaGloss;
  const glossReady = G ? A.gloss('../data/').then(list => G.init(list) && (G.watch(page), true)) : Promise.resolve(false);
  A.bank('../data/').then(x => { b = x; start(); }, e => { console.error(e); page.innerHTML = empty('warn', 'The questions could not be loaded', 'Check the connection and reload the page.', '<button type="button" class="btn-solid" onclick="location.reload()">Reload</button>'); });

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
    return startReview();
  }

  // ---------- Learning a part ----------
  // The part's own page lists its outcomes: each can be opened on its own (its lesson, or its questions), and one
  // button goes on with the next outcome not learnt yet. ?set=<part>&o=<outcome> opens one outcome's lesson
  let part = null, cur = null, streak = [], asked = new Set(), opened = '';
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
  const learnt = () => A.progress(part.storageKey).mastered.filter(id => part.outcomes.some(x => x.id === id));
  function overview() {
    onOverview = true; fit(false); lessonBtn.hidden = true;
    const p = A.progress(part.storageKey), done = learnt(), next = part.outcomes.find(x => !done.includes(x.id));
    // (the part's name and count are in the page itself here; the bar says where the page belongs)
    title.textContent = b.P.meta.name; sub.textContent = `ACCA ${b.P.meta.paper}`;
    const box = id => { if (!R) return 0; const hit = R.boxes(x => x === `${part.storageKey}|${id}`)[0]; return hit ? hit[1] : 0; };
    const row = (o, i) => {
      const isDone = done.includes(o.id), st = p.st[o.id], tried = Array.isArray(st) && st[0] + st[1] > 0;
      const state = isDone ? `<span class="po-state done">Learnt${box(o.id) ? ` · review box ${Math.min(7, box(o.id))}` : ''}</span>`
        : tried ? `<span class="po-state on">In progress · ${st[0]} right, ${st[1]} wrong</span>` : '<span class="po-state">Not started</span>';
      return `<li class="po-row${isDone ? ' done' : tried ? ' doing' : ''}${o.id === opened ? ' open' : ''}" data-o="${o.id}">
        <button type="button" class="po-head" aria-expanded="${o.id === opened}">
          <span class="po-num" aria-hidden="true">${isDone ? svg(PIC.tick, 3) : i + 1}</span>
          <span class="po-text"><span class="po-ref">${esc(o.ref)}</span><span class="po-name">${esc(o.text)}</span>${state}</span>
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
        ${next ? `<button type="button" class="btn-solid po-next" id="po-next"><span>${done.length ? 'Continue' : 'Start'}</span><small>${esc(next.ref)} · ${esc(next.text)}</small><i aria-hidden="true">${svg(PIC.go, 2.4)}</i></button>`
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
        <dl>${list.map(e => { const k = G.ko(e); return `<div><dt>${esc(e.t)}</dt><dd>${esc(e.d)}</dd>${k ? `<dd class="po-ko" lang="ko"><b>${esc(k.kt)}</b> ${esc(k.kd || '')}</dd>` : ''}</div>`; }).join('')}</dl></details>`;
    });
    window.scrollTo(0, 0);
    const nb = document.getElementById('po-next');
    if (nb) nb.onclick = () => { A.sound.page(); begin(next); showLesson(next, true); };
    page.querySelectorAll('.po-row').forEach(li => {
      const o = part.outcomes.find(x => x.id === li.dataset.o);
      li.querySelector('.po-head').onclick = () => {
        const open = li.querySelector('.po-go').hidden;
        page.querySelectorAll('.po-row').forEach(x => { x.querySelector('.po-go').hidden = true; x.querySelector('.po-head').setAttribute('aria-expanded', 'false'); x.classList.remove('open'); });
        li.querySelector('.po-go').hidden = !open; li.querySelector('.po-head').setAttribute('aria-expanded', String(open)); li.classList.toggle('open', open);
        opened = open ? o.id : '';
      };
      li.querySelector('[data-act="lesson"]').onclick = () => { A.sound.page(); begin(o); showLesson(o, !done.includes(o.id)); };
      li.querySelector('[data-act="questions"]').onclick = () => { A.sound.page(); begin(o); ask(); };
    });
  }
  function begin(o) { onOverview = false; opened = o.id; cur = o; streak = []; asked = new Set(); title.textContent = `${part.code || part.id.toUpperCase()} · ${part.title}`; }
  // A lesson as a deck of cards (acca/shared/lesson.js); its last card leads to the questions
  function showLesson(o, first, start) {
    onOverview = false; fit(true); lessonBtn.hidden = true;
    sub.textContent = `${o.ref} · Lesson`;
    const L = b.lessons[o.id] || { points: [] }, pool = poolOf(o.id);
    const ready = pool.length >= NEED && pool.some(q => q.marks === 2);
    page.innerHTML = '<div class="fit-fill" id="deck-box"></div>';
    window.scrollTo(0, 0);
    AccaLesson.render(document.getElementById('deck-box'), { o, L, start,
      action: ready ? { label: first ? 'Start the questions' : 'Back to the questions', go: () => { A.sound.page(); ask(); } } : null });
  }
  // The next question of the outcome: one not in the current run of right answers and not the last one asked;
  // the last place of a run goes to a 2-mark question if the run has none
  function pickFor(o, avoid) {
    const pool = poolOf(o), last = A.progress(keyOfOutcome(o)).last[o];
    let c = pool.filter(q => !avoid.has(q.id) && q.id !== last);
    if (!c.length) c = pool.filter(q => q.id !== last);
    if (!c.length) c = pool;
    const fresh = c.filter(q => !asked.has(q.id));
    if (fresh.length) c = fresh;
    if (mode === 'set' && streak.length === NEED - 1 && !streak.some(id => pool.find(q => q.id === id).marks === 2)) { const two = c.filter(q => q.marks === 2); if (two.length) c = two; }
    return c[Math.floor(Math.random() * c.length)];
  }
  // Questions on the outcome until three different ones are right at the first try in a row (one worth 2 marks).
  // An outcome learnt before is practised the same way and stays learnt
  function ask() {
    onOverview = false;
    sub.textContent = `${cur.ref} · Questions`;
    const q = pickFor(cur.id, new Set(streak)), was = learnt().includes(cur.id);
    asked.add(q.id);
    question(q, ok => {
      if (ok) streak.push(q.id); else streak = [];
      const pool = poolOf(cur.id), done = streak.length >= NEED && streak.some(id => pool.find(x => x.id === id).marks === 2);
      if (done && !was) {
        const p = A.progress(part.storageKey);
        if (!p.mastered.includes(cur.id)) p.mastered.push(cur.id);
        A.saveProgress(part.storageKey, p);
        if (R) R.enroll(`${part.storageKey}|${cur.id}`);
      }
      note(cur.id, ok, q.id, done && !was);
      const all = done && !was && part.outcomes.every(x => A.progress(part.storageKey).mastered.includes(x.id));
      return done ? { next: 'Back to the part', go: overview, learnt: !was, partDone: all, full: true, note: was ? 'Three in a row again.' : 'Outcome learnt: it now comes back in the review.' }
        : { next: 'Next question', go: ask, note: ok ? `${streak.length} of ${NEED} in a row` : 'The run starts again' };
    }, cur.ref, { run: streak.length, need: NEED });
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
    run(items.map(x => pickFor(x.o, new Set())), 'Review done', (q, ok) => R.grade(`${keyOfOutcome(q.o)}|${q.o}`, ok, A.GROUP));
  }

  // A list of questions one after another, with a summary at the end
  function run(list, doneTitle, after) {
    let i = 0, right = 0;
    const one = () => {
      if (i >= list.length) {
        // (green from the exam's pass mark up)
        const pct = Math.round(100 * right / list.length), ok = pct >= b.P.meta.exam.passMark;
        fit(false); if (Date.now() >= goalUntil) A.sound.done(ok); sub.textContent = '';
        page.innerHTML = `<section class="res-card ${ok ? 'pass' : ''}">${E.ringHtml(pct, `${pct}<small>%</small>`)}
          <p class="res-verdict">${esc(doneTitle)}</p><p class="res-line">${right} of ${list.length} right at the first try</p></section>
          <div class="btn-row">${mode === 'mixed' ? `<a class="btn-soft" href="./${esc(location.search)}">Again</a>` : ''}<a class="btn-solid" href="../">Back to ${esc(b.P.meta.paper)}</a></div>`;
        window.scrollTo(0, 0);
        return;
      }
      const q = list[i];
      sub.textContent = `${i + 1} of ${list.length}`;
      question(q, ok => { note(q.o, ok, q.id); if (ok) right++; if (after) after(q, ok); i++; return { next: i < list.length ? 'Next question' : 'See the result', go: one, quiet: i >= list.length }; }, b.outcome[q.o] ? b.outcome[q.o].ref : '', { n: i + 1, of: list.length });
      lessonBtn.hidden = false;
      lessonBtn.onclick = () => { const o = b.outcome[q.o]; if (o) { A.sound.page(); showLessonOnly(o, () => { A.sound.page(); one(); }); } };
    };
    one();
  }
  function showLessonOnly(o, back) {
    fit(true); lessonBtn.hidden = true;
    page.innerHTML = '<div class="fit-fill" id="deck-box"></div>';
    AccaLesson.render(document.getElementById('deck-box'), { o, L: b.lessons[o.id] || { points: [] }, start: 'visual', action: { label: 'Back to the questions', go: back } });
  }

  // ---------- One question ----------
  // decide(ok) returns { next (label), go (what Next does), note (a line beside the verdict), learnt, partDone }.
  // ctx: { run, need } in a part (the dots of the run of right answers), { n, of } in a list
  const dotsHtml = (run, need) => `<span class="aq-run" aria-label="${run} of ${need} in a row">${Array.from({ length: need }, (_, k) => `<i class="${k < run ? 'on' : ''}"></i>`).join('')}</span>`;
  // Right answers in a row on this page, whatever the question (the climbing reward)
  let combo = 0;
  function question(q, decide, ref, ctx) {
    fit(true);
    const c = ctx || {};
    page.innerHTML = `<div class="quiz aq">
      <div class="q-card ac-q">
        <div class="aq-top"><span class="chip ref">${esc(ref)}</span><span class="chip">${q.marks} mark${q.marks > 1 ? 's' : ''}</span>
          ${c.need ? dotsHtml(c.run, c.need) : c.of ? `<span class="aq-of">${c.n} / ${c.of}</span>` : ''}</div>
        ${E.stemHtml(q)}
        <p class="aq-task">${esc(E.task(q))}${q.type === 'mr' ? ` <span class="aq-count" id="aq-count">0 of ${q.answer.length} chosen</span>` : ''}</p>
        <div id="ans"></div>
      </div>
      <div class="aq-acts">${q.type === 'mc' ? '' : '<button type="button" class="btn-solid check-btn" id="check" disabled>Check</button>'}
        <button type="button" class="btn-text aq-idk" id="idk">I don't know</button></div>
      <div class="answer-sheet" id="sheet" aria-live="polite"></div>
    </div>`;
    const box = document.getElementById('ans'), check = document.getElementById('check'), sheet = document.getElementById('sheet'), count = document.getElementById('aq-count');
    let answered = false;
    const ctl = E.render(q, box, {
      order: q.type === 'mc' || q.type === 'mr',
      onChange: r => {
        // (a tap for each pick, climbing with the picks; not where one tap is the whole answer: there the
        // verdict's own sound follows at once, and the two together blurred it)
        if (q.type === 'mr' || q.type === 'match') A.sound.pick(r.filter(x => x != null).length);
        if (check) check.disabled = !E.ready(q, r);
        if (count) { count.textContent = `${r.length} of ${q.answer.length} chosen`; count.classList.toggle('full', r.length === q.answer.length); }
      },
      onPick: () => finish()
    });
    if (check) check.onclick = () => finish();
    // "I don't know": counts as wrong at once and shows the answer, so a lucky guess never passes for knowing it
    // (practice only: the mock has no such button, as the exam takes no marks off a wrong answer)
    const idk = document.getElementById('idk');
    idk.onclick = () => finish(true);
    function finish(gaveUp) {
      if (answered) return; answered = true;
      const ok = !gaveUp && E.right(q, ctl.value());
      // (the sound first, then the drawing)
      const d = decide(ok);
      combo = ok ? combo + 1 : 0;
      if (d.partDone) A.sound.partDone(); else if (d.learnt) A.sound.learnt(); else if (ok) A.sound.correct(combo); else A.sound.wrong();
      ctl.show();
      if (check) check.hidden = true;
      idk.hidden = true;
      const run = page.querySelector('.aq-run');
      if (run && c.need) run.outerHTML = dotsHtml(d.full ? c.need : ok ? Math.min(c.need, c.run + 1) : 0, c.need);
      const key = q.type === 'match' || q.type === 'fill' ? '' : `<p class="aq-key"><span>Answer</span> ${esc(E.keyText(q))}</p>`;
      sheet.innerHTML = `${d.learnt ? `<div class="aq-learnt"><span class="aq-medal">${d.partDone ? svg(PIC.star, 2.2) : svg(PIC.tick, 3)}</span><div><b>${d.partDone ? `${esc(part.code)} complete` : 'Outcome learnt'}</b>
          <em>${d.partDone ? 'Every outcome of this part is in your review' : esc(cur ? `${cur.ref} · in your review from tomorrow` : '')}</em></div></div>` : ''}
        <button type="button" class="aq-grip" id="grip" aria-expanded="true" aria-label="Hide the explanation"><i></i></button>
        <div class="aq-verdict ${ok ? 'good' : 'bad'}"><span class="aq-icon">${svg(ok ? PIC.tick : PIC.cross, 3)}</span><b>${ok ? 'Right' : gaveUp ? 'Here is the answer' : 'Not quite'}</b>${d.note && !d.learnt ? `<em>${esc(d.note)}</em>` : ''}</div>
        ${ok ? '' : key}${E.whyHtml(q)}
        <button type="button" class="next-btn btn-solid" id="next">${esc(d.next)}</button>`;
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
