// ACCA exam prep: a paper's own panel on its level page (acca/<paper>/), around the list of parts drawn by
// shared/toybox.js. The page names its paper in <body data-paper>; it loads review.js, engine.js and acca.js before
// this file, and app.js and toybox.js after it.
(() => {
  'use strict';
  // The paper's own panel on the level page drawn by shared/toybox.js: review, mixed practice, the mock exam,
  // readiness for the exam and the mock results. English only, like the rest of the ACCA content
  const A = window.Acca, E = window.AccaEngine, R = window.ToyboxReview, esc = E.esc;
  let bank = null;
  A.bank('data/').then(b => { bank = b; place(); }, e => console.error(e));
  document.addEventListener('toybox:drawn', () => place());
  // On a phone the list of parts comes straight after the three buttons, and what is read once in a while (ready
  // for the exam, the mock results, the exam's facts) goes under the list; on a wide screen all of it sits in the
  // side column (shared/toybox.css splits the page from 1024 px)
  const wide = window.matchMedia('(min-width: 1024px)');
  if (wide.addEventListener) wide.addEventListener('change', () => place());
  function place() {
    const side = document.querySelector('#app .split-side'), main = document.querySelector('#app .split-main');
    if (!side || !bank) return;
    document.querySelectorAll('#app .acca-panel, #app .acca-info').forEach(x => x.remove());
    side.insertAdjacentHTML('beforeend', actions(bank));
    // (the exam date and the pace to it sit right under the practice buttons: it is read every day)
    side.insertAdjacentHTML('beforeend', `<div class="acca-panel">${planCard(bank, ...learnt(bank))}</div>`);
    (wide.matches || !main ? side : main).insertAdjacentHTML('beforeend', info(bank));
    if (main) { group(main, bank); chips(main, bank); }
    map(bank); nextName(bank);
    bindPlan();
  }
  // How many of a part's outcomes are learnt
  const got = p => A.progress(p.storageKey).mastered.filter(id => p.outcomes.some(o => o.id === id)).length;
  // The whole paper in one line, in place of the banner's single bar: a cell for each part, grouped under its
  // area's letter (learnt: full colour, begun: half, not begun: faint). It is a picture only (its cells are too
  // small to tap); the count beside it stays as drawn by shared/toybox.js
  function map(b) {
    const banner = document.querySelector('#app .banner'), bar = banner && banner.querySelector('.banner-progress');
    if (!bar) return;
    banner.querySelectorAll('.ap-map').forEach(x => x.remove());
    const areas = b.P.areas.filter(a => a.parts.length), said = [];
    const html = areas.map(a => {
      let fin = 0;
      const cells = a.parts.map(p => { const n = got(p), all = p.outcomes.length; if (all && n >= all) fin++; return `<i class="${!b.part[p.id].has ? 'off' : all && n >= all ? 'done' : n ? 'on' : ''}"></i>`; }).join('');
      said.push(`${a.id.toUpperCase()} ${fin} of ${a.parts.length}`);
      return `<span class="ap-map-g" style="flex-grow:${a.parts.length}"><b>${esc(a.id.toUpperCase())}</b><span>${cells}</span></span>`;
    }).join('');
    bar.insertAdjacentHTML('beforebegin', `<div class="ap-map" lang="en" role="img" aria-label="Parts learnt by area: ${esc(said.join(', '))}">${html}</div>`);
    banner.classList.add('has-map');
  }
  // A chip for each area above the list, staying at the top while the list scrolls: its letter and how many of its
  // parts are learnt; a tap goes to the area, and the area being read is marked
  let onScroll = null;
  function chips(main, b) {
    main.querySelectorAll('.ap-jump').forEach(x => x.remove());
    if (onScroll) { window.removeEventListener('scroll', onScroll); onScroll = null; }
    const list = main.querySelector('ol.steps'), heads = Array.from(main.querySelectorAll('.ap-area'));
    if (!list || heads.length < 2) return;
    const nav = document.createElement('nav'); nav.className = 'jump ap-jump'; nav.lang = 'en'; nav.setAttribute('aria-label', 'Syllabus areas');
    nav.innerHTML = heads.map(h => `<a class="jump-chip${h.classList.contains('all') ? ' all' : ''}" href="#${h.id}" data-area="${h.id}" aria-label="Area ${esc(h.dataset.letter)}, ${h.dataset.n ? `${esc(h.dataset.n.replace('/', ' of '))} parts learnt` : 'coming soon'}">${esc(h.dataset.letter)}${h.dataset.n ? ` <b>${esc(h.dataset.n)}</b>` : ''}</a>`).join('');
    list.insertAdjacentElement('beforebegin', nav);
    const all = Array.from(nav.children);
    const mark = id => all.forEach(c => { const on = c.dataset.area === id; if (on && c.getAttribute('aria-current') !== 'true') nav.scrollTo({ left: c.offsetLeft - nav.clientWidth / 2 + c.offsetWidth / 2 }); c.setAttribute('aria-current', String(on)); });
    mark(heads[0].id);
    // (a tapped chip is marked at once; scrolling takes over after: the area whose heading last passed the top
    // third of the screen is the one being read)
    let hold = 0, tick = 0;
    // (no hash in the address: a tap leaves nothing behind for the Back button)
    all.forEach(c => c.addEventListener('click', e => { e.preventDefault(); mark(c.dataset.area); hold = Date.now() + 1200; document.getElementById(c.dataset.area).scrollIntoView({ block: 'start' }); }));
    onScroll = () => {
      if (tick) return;
      tick = requestAnimationFrame(() => {
        tick = 0; if (Date.now() < hold || !nav.isConnected) return;
        const line = window.innerHeight * 0.3, past = heads.filter(h => !h.hidden && h.getBoundingClientRect().top < line);
        mark((past[past.length - 1] || heads[0]).id);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
  }
  // The card that goes on with the next part names the part alone ("A2 · Recognition and measurement"): every part
  // of a paper is a syllabus area, so the kind before it says nothing
  function nextName(b) {
    const a = document.querySelector('#app a.next-part'), name = a && a.querySelector('.next-part-name');
    const id = a && (/[?&]set=([a-z0-9]+)/.exec(a.getAttribute('href')) || [])[1], part = id && b.part[id];
    if (name && part && part.code) { name.lang = 'en'; name.textContent = `${part.code} · ${part.title}`; }
  }
  // The exam date the learner aims at (kept on this device only): new outcomes are to be learnt by a cut-off before
  // it, the rest left for mock exams and review. The cut-off is 14 days before the exam (a third of the time when
  // less than six weeks are left): a common practice for exam revision, not a measured optimum. The pace is the
  // outcomes still to learn over the days to the cut-off; on track means at or above a straight line from the day
  // the date was set to the cut-off
  const PLAN = `acca-${A.PAPER}-plan-v1`, DAY = 864e5;
  const iso = d => new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  const dayOf = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const cutOff = (from, exam) => { const left = Math.round((exam - from) / DAY); return new Date(exam.getTime() - (left >= 42 ? 14 : Math.floor(left / 3)) * DAY); };
  const passBtn = b => `<button type="button" class="btn-text ap-pass" id="ap-pass">I passed ${esc(b.P.meta.paper)}</button>`;
  function planCard(b, done, all) {
    // (a paper passed: no plan, no review; one switch back)
    const won = A.passed();
    if (won) return `<div class="ap-card ap-plan ok"><h2>Passed <span class="ap-met all">${esc(won)}</span></h2><p class="ap-plan-line">${esc(b.P.meta.paper)} is off your review list, so its outcomes no longer come back.</p><button type="button" class="btn-text" id="ap-unpass">Put it back in the review</button></div>`;
    const plan = A.get(PLAN), today = dayOf(iso(new Date()));
    const form = (v) => `<form class="ap-plan-form" id="ap-plan-form"><label for="ap-plan-date">Exam date</label><input type="date" id="ap-plan-date" min="${iso(new Date(today.getTime() + DAY))}" value="${v || ''}" required><button type="submit" class="btn-solid">Set</button></form>`;
    // (no date yet: one row that opens to the form, so the list of parts stays near the top)
    if (!plan || !plan.date) return `<details class="ap-card ap-plan ap-plan-new"><summary><span><b>Exam date</b><em>Set it for a daily target</em></span><i aria-hidden="true">Set</i></summary><p class="ap-plan-line">Pick the day you will sit ${esc(b.P.meta.paper)}: the app works out how many outcomes to learn a day, with two weeks left over for mock exams.</p>${form('')}${passBtn(b)}</details>`;
    const exam = dayOf(plan.date), cut = cutOff(dayOf(plan.set), exam), left = all - done;
    const toCut = Math.round((cut - today) / DAY), toExam = Math.round((exam - today) / DAY);
    let line, state = '', today_ = '';
    if (toExam < 0) { line = `The date (${esc(plan.date)}) has passed. Set the next one.`; state = 'past'; }
    else if (left <= 0) { line = `Every outcome is learnt. Until ${esc(plan.date)}: full mock exams and review.`; state = 'ok'; }
    else if (toCut <= 0) { line = `${left} outcome${left > 1 ? 's' : ''} still to learn, and the two weeks for mocks have begun: learn ${Math.ceil(left / Math.max(1, toExam))} a day and sit mocks alongside.`; state = 'behind'; }
    else {
      // Today's share is fixed at the first look of the day (outcomes learnt today count against it, so it never
      // shrinks under the learner): kept in the plan as { date, start, quota }
      const todayIso = iso(today);
      if (!plan.day || plan.day.date !== todayIso) { plan.day = { date: todayIso, start: done, quota: Math.ceil(left / toCut) }; A.put(PLAN, plan); }
      const got = Math.max(0, done - plan.day.start), quota = plan.day.quota, togo = Math.max(0, quota - got);
      const span = Math.max(1, Math.round((cut - dayOf(plan.set)) / DAY)), gone = Math.min(span, Math.max(0, Math.round((today - dayOf(plan.set)) / DAY)));
      const target = Math.round((plan.done0 || 0) + (all - (plan.done0 || 0)) * gone / span);
      state = done >= target ? 'ok' : 'behind';
      line = `Learn <b>${quota} outcome${quota > 1 ? 's' : ''} a day</b> to finish by ${esc(iso(cut))}, then mock exams. ${state === 'ok' ? `On track (${done} of ${all} learnt).` : `Behind the plan: ${target - done} to catch up (${done} of ${all} learnt).`}`;
      today_ = `<div class="ap-today${togo ? '' : ' done'}"><div class="ap-today-top"><b>Today</b><span>${togo ? `${togo} to go` : 'Done ✓'}</span></div>
        <div class="ap-today-bar" role="progressbar" aria-label="Outcomes learnt today" aria-valuemin="0" aria-valuemax="${quota}" aria-valuenow="${Math.min(got, quota)}"><i style="width:${Math.min(100, Math.round(100 * got / quota))}%"></i></div>
        <em>${got} of ${quota} learnt today</em></div>`;
    }
    return `<div class="ap-card ap-plan ${state}"><h2>Exam on ${esc(plan.date)} <span class="ap-met${state === 'ok' ? ' all' : ''}">${toExam >= 0 ? `${toExam} day${toExam === 1 ? '' : 's'}` : 'passed'}</span></h2>
      ${today_}<p class="ap-plan-line">${line}</p>
      <details class="ap-plan-edit"><summary>Change the date</summary>${form(plan.date)}<button type="button" class="btn-text" id="ap-plan-clear">Remove the date</button></details>
      ${passBtn(b)}</div>`;
  }
  function bindPlan() {
    const f = document.getElementById('ap-plan-form');
    if (f) f.onsubmit = e => {
      e.preventDefault(); const v = document.getElementById('ap-plan-date').value; if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return;
      A.put(PLAN, { date: v, set: iso(new Date()), done0: learnt(bank)[0] }); place();
    };
    const c = document.getElementById('ap-plan-clear'); if (c) c.onclick = () => { A.put(PLAN, null); place(); };
    const ps = document.getElementById('ap-pass');
    if (ps) ps.onclick = () => { if (confirm(`Mark ${bank.P.meta.paper} as passed? Its outcomes leave your review. You can undo this.`)) { A.setPassed(true); A.put(PLAN, null); place(); } };
    const up = document.getElementById('ap-unpass'); if (up) up.onclick = () => { A.setPassed(false); location.reload(); };
  }
  const icon = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  function actions(b) {
    const X = b.P.meta.exam, due = R ? R.todayCount(A.isMine, A.GROUP) : 0, more = R ? R.moreCount(A.isMine) : 0;
    const plan = A.mockPlan(b), marks = plan.otq2 * 2 + plan.otq1 + plan.mtq * X.mtqMarks + (plan.crMarksList || []).reduce((s, m) => s + m, 0);
    const act = (href, pic, name, line, hot) => `<a class="ap-act${hot ? ' hot' : ''}" href="${href}"><i>${icon(pic)}</i><b>${name}</b><em>${line}</em></a>`;
    // Mistakes to fix (acca.js, missed): the questions missed or right without being sure; due from the day after
    const m = A.missed(), ids = Object.keys(m), day = A.today(), waiting = ids.filter(id => Array.isArray(m[id]) && m[id][0] < day).length;
    return `<nav class="acca-panel ap-actions" lang="en" aria-label="Practice">
      ${act(`study/?mode=review${due ? '' : '&amp;more=1'}`, '<path d="M20 12a8 8 0 1 1-3-6.2"/><path d="M20 4v5h-5"/>', 'Review', due ? `${due} due today` : more ? `${more} more` : 'Nothing due', due > 0)}
      ${act('study/?mode=mixed', '<path d="M4 7h11l-3-3M20 17H9l3 3"/>', 'Mixed practice', 'Weak spots first')}
      ${act('mock/', '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>', plan.full ? 'Mock exam' : 'Mini mock', `${marks} marks · ${plan.minutes} min`)}
    </nav>${ids.length ? `<a class="acca-panel ap-fix${waiting ? ' hot' : ''}" lang="en" href="study/?mode=missed"><u>${ids.length}</u><b>Mistakes to fix</b><em>${waiting ? `${waiting} due today` : 'from tomorrow'}</em></a>` : ''}`;
  }
  // How sure, how right (acca.js, conf): shown once 20 answers were given as "Sure". Knowing how far one's own
  // "sure" can be trusted is what tells a learner where to spend the time left
  function calibration() {
    const [sr, sw, ur, uw] = A.conf(), sure = sr + sw, not = ur + uw;
    if (sure < 20) return '';
    const p = Math.round(100 * sr / sure);
    return `<div class="ap-card"><h2>How sure, how right <span class="ap-met${p >= 85 ? ' all' : ''}">${p}%</span></h2>
      <p class="ap-plan-line">When you answer <b>Sure</b>, you are right ${p}% of the time (${sure} answers)${not >= 5 ? `; when <b>Not sure</b>, ${Math.round(100 * ur / not)}% (${not})` : ''}. ${sw ? 'The ones you were sure of and missed come first in Mistakes to fix.' : ''}</p></div>`;
  }
  // Outcomes learnt and in all
  function learnt(b) { let done = 0, all = 0; b.P.areas.forEach(a => a.parts.forEach(p => { all += p.outcomes.length; done += A.progress(p.storageKey).mastered.filter(id => p.outcomes.some(o => o.id === id)).length; })); return [done, all]; }
  function info(b) {
    const P = b.P, X = P.meta.exam, mocks = A.mocks().filter(m => !m.kind);
    let done = 0, all = 0, kept = 0;
    // (kept: learnt and then recalled right on a later day: its review box is past the first. A run of right answers
    // straight after a lesson shows it was understood; only a recall days later shows it stayed. Rawson and Dunlosky
    // 2011: an outcome is durable after relearning sessions, not after the first one)
    const boxOf = R ? Object.fromEntries(R.boxes(id => id.startsWith(`acca-${A.PAPER}-`))) : {};
    P.areas.forEach(a => a.parts.forEach(p => { all += p.outcomes.length; A.progress(p.storageKey).mastered.filter(id => p.outcomes.some(o => o.id === id)).forEach(id => { done++; if ((boxOf[`${p.storageKey}|${id}`] || 0) >= 2) kept++; }); }));
    // Ready to sit the exam: the whole syllabus learnt, the last three full mocks at READY % or more (a margin
    // chosen above the 50% pass mark; no standard exists), and no area under the pass mark in the last one
    const READY = 65;
    const full = mocks.filter(m => m.full), last3 = full.slice(-3), last = full[full.length - 1];
    const syllabusIn = P.areas.every(a => a.parts.length && a.parts.every(p => b.part[p.id].has));
    const checks = [
      [syllabusIn, `The whole syllabus is in the app (areas ${P.areas[0].letter} to ${P.areas[P.areas.length - 1].letter})`],
      [syllabusIn && done === all, `Every outcome learnt (${done}/${all})`],
      [syllabusIn && kept === all, `Every outcome recalled again on a later day (${kept}/${all})`],
      [last3.length === 3 && last3.every(m => m.pct >= READY), `The last 3 full mock exams at ${READY}% or more`],
      [!!last && Object.values(last.area || {}).every(([g, mx]) => !mx || 100 * g / mx >= X.passMark), `No area under ${X.passMark}% in the last mock`]
    ];
    const met = checks.filter(c => c[0]).length;
    return `<section class="acca-info" lang="en">
      <div class="ap-card">
        <h2>Ready for the exam? <span class="ap-met${met === checks.length ? ' all' : ''}">${met} of ${checks.length}</span></h2>
        <ul class="ap-ready">${checks.map(([ok, t]) => `<li class="${ok ? 'ok' : ''}"><span aria-hidden="true">${ok ? '✓' : ''}</span>${esc(t)}</li>`).join('')}</ul>
      </div>
      ${calibration()}
      ${mocks.length ? `<div class="ap-card"><h2>Mock exams</h2><ol class="ap-mocks">${mocks.slice(-6).reverse().map(m => `<li><span>${esc(m.date)} · ${m.full ? 'Full' : 'Mini'}</span><i aria-hidden="true"><u class="${m.pct >= X.passMark ? 'pass' : ''}" style="width:${Math.max(0, Math.min(100, m.pct))}%"></u></i><b class="${m.pct >= X.passMark ? 'pass' : 'fail'}">${m.pct}%</b></li>`).join('')}</ol></div>` : ''}
      <p class="ap-note">The exam: ${X.minutes} minutes, ${A.examMarksOf(X)} marks, pass mark ${X.passMark}%. ${X.otq2 + X.otq1 ? `Section A: ${X.otq2 + X.otq1} objective test questions (${X.otq1 ? `${X.otq2} of 2 marks, ${X.otq1} of 1` : '2 marks each'}); ` : ''}Section ${A.secName(X, 'B')}: ${X.mtq} ${X.cr ? 'case' : 'multi-task question'}s of ${X.mtqMarks} marks, ${X.mtqAreas ? `one each from area ${X.mtqAreas.map(a => a.toUpperCase()).join(', ')}` : X.cr ? 'from any area' : 'one per area'}.${X.cr ? ` Section ${A.secName(X, 'C')}: ${X.cr} constructed-response questions of ${[...new Set(A.crMarksOf(X))].length > 1 ? A.crMarksOf(X).join(', ') : X.crMarks} marks.` : ''} The syllabus follows ACCA's study guide for ${esc(P.meta.syllabus.replace('/', ' to '))}; every question is written for this app.</p>
    </section>`;
  }
  // The list of parts drawn by shared/toybox.js is one long run of rows (its rows follow the syllabus' parts in
  // code order, as ACCA_<PAPER>_PARTS in shared/toybox.js does): here each syllabus area gets its heading, and an area with nothing in
  // the app yet folds into its heading (a tap shows its parts)
  function group(main, b) {
    const list = main.querySelector('ol.steps'); if (!list) return;
    list.querySelectorAll('.ap-area').forEach(x => x.remove());
    const rows = Array.from(list.querySelectorAll(':scope > li.step'));
    rows.forEach(r => { r.hidden = false; r.classList.remove('ap-last'); });
    // (a row's number is already in its circle: "Part 2 · 4 items" reads "4 items")
    rows.forEach(r => { const d = r.querySelector('.step-desc'); if (d && !d.dataset.cut && d.textContent.includes(' · ')) { d.dataset.cut = '1'; d.textContent = d.textContent.split(' · ').slice(1).join(' · '); } });
    if (rows.length !== b.P.areas.reduce((n, a) => n + a.parts.length, 0)) return;
    let k = 0;
    b.P.areas.forEach(a => {
      const mine = rows.slice(k, k + a.parts.length); k += a.parts.length;
      if (!mine.length) return;
      const soon = a.parts.every(p => !b.part[p.id].has), n = `${a.parts.length} part${a.parts.length > 1 ? 's' : ''}`;
      const fin = a.parts.filter(p => p.outcomes.length && got(p) >= p.outcomes.length).length, all = fin === a.parts.length;
      const head = document.createElement('li'); head.className = 'ap-area' + (soon ? ' soon' : '') + (all ? ' all' : ''); head.lang = 'en'; head.id = `ap-area-${a.id}`; head.dataset.letter = a.id.toUpperCase(); if (!soon) head.dataset.n = `${fin}/${a.parts.length}`;
      const inner = `<span class="ap-letter" aria-hidden="true">${esc(a.id.toUpperCase())}</span><span class="ap-area-text"><b>${esc(a.title)}</b><em>${soon ? `${n} · coming soon` : n}</em></span>${soon ? '' : `<span class="ap-area-n${all ? ' all' : ''}">${fin}/${a.parts.length}</span>`}`;
      head.innerHTML = soon ? `<button type="button" aria-expanded="false">${inner}${icon('<path d="m9 5 7 7-7 7"/>')}</button>` : `<div>${inner}</div>`;
      list.insertBefore(head, mine[0]);
      mine[mine.length - 1].classList.add('ap-last');
      if (soon) {
        mine.forEach(r => { r.hidden = true; });
        head.firstChild.onclick = () => { const open = head.firstChild.getAttribute('aria-expanded') !== 'true'; head.firstChild.setAttribute('aria-expanded', String(open)); mine.forEach(r => { r.hidden = !open; }); };
      }
    });
  }
})();
