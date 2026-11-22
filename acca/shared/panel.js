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
    (wide.matches || !main ? side : main).insertAdjacentHTML('beforeend', info(bank));
    if (main) group(main, bank);
  }
  const icon = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  function actions(b) {
    const X = b.P.meta.exam, due = R ? R.todayCount(A.isMine, A.GROUP) : 0, more = R ? R.moreCount(A.isMine) : 0;
    const plan = A.mockPlan(b), marks = plan.otq2 * 2 + plan.otq1 + plan.mtq * X.mtqMarks;
    const act = (href, pic, name, line, hot) => `<a class="ap-act${hot ? ' hot' : ''}" href="${href}"><i>${icon(pic)}</i><b>${name}</b><em>${line}</em></a>`;
    return `<nav class="acca-panel ap-actions" lang="en" aria-label="Practice">
      ${act(`study/?mode=review${due ? '' : '&amp;more=1'}`, '<path d="M20 12a8 8 0 1 1-3-6.2"/><path d="M20 4v5h-5"/>', 'Review', due ? `${due} due today` : more ? `${more} more` : 'Nothing due', due > 0)}
      ${act('study/?mode=mixed', '<path d="M4 7h11l-3-3M20 17H9l3 3"/>', 'Mixed practice', 'Weak spots first')}
      ${act('mock/', '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>', plan.full ? 'Mock exam' : 'Mini mock', `${marks} marks · ${plan.minutes} min`)}
    </nav>`;
  }
  function info(b) {
    const P = b.P, X = P.meta.exam, mocks = A.mocks().filter(m => m.kind !== 'B');
    let done = 0, all = 0;
    P.areas.forEach(a => a.parts.forEach(p => { all += p.outcomes.length; done += A.progress(p.storageKey).mastered.filter(id => p.outcomes.some(o => o.id === id)).length; }));
    // Ready to sit the exam: the whole syllabus learnt, the last three full mocks at READY % or more (a margin
    // chosen above the 50% pass mark; no standard exists), and no area under the pass mark in the last one
    const READY = 65;
    const full = mocks.filter(m => m.full), last3 = full.slice(-3), last = full[full.length - 1];
    const syllabusIn = P.areas.every(a => a.parts.length && a.parts.every(p => b.part[p.id].has));
    const checks = [
      [syllabusIn, `The whole syllabus is in the app (areas ${P.areas[0].letter} to ${P.areas[P.areas.length - 1].letter})`],
      [syllabusIn && done === all, `Every outcome learnt (${done}/${all})`],
      [last3.length === 3 && last3.every(m => m.pct >= READY), `The last 3 full mock exams at ${READY}% or more`],
      [!!last && Object.values(last.area || {}).every(([g, mx]) => !mx || 100 * g / mx >= X.passMark), `No area under ${X.passMark}% in the last mock`]
    ];
    const met = checks.filter(c => c[0]).length;
    return `<section class="acca-info" lang="en">
      <div class="ap-card">
        <h2>Ready for the exam? <span class="ap-met${met === checks.length ? ' all' : ''}">${met} of ${checks.length}</span></h2>
        <ul class="ap-ready">${checks.map(([ok, t]) => `<li class="${ok ? 'ok' : ''}"><span aria-hidden="true">${ok ? '✓' : ''}</span>${esc(t)}</li>`).join('')}</ul>
      </div>
      ${mocks.length ? `<div class="ap-card"><h2>Mock exams</h2><ol class="ap-mocks">${mocks.slice(-6).reverse().map(m => `<li><span>${esc(m.date)} · ${m.full ? 'Full' : 'Mini'}</span><i aria-hidden="true"><u class="${m.pct >= X.passMark ? 'pass' : ''}" style="width:${Math.max(0, Math.min(100, m.pct))}%"></u></i><b class="${m.pct >= X.passMark ? 'pass' : 'fail'}">${m.pct}%</b></li>`).join('')}</ol></div>` : ''}
      <p class="ap-note">The exam: ${X.minutes} minutes, ${X.otq2 * 2 + X.otq1 + X.mtq * X.mtqMarks} marks, pass mark ${X.passMark}%. Section A: ${X.otq2 + X.otq1} objective test questions (${X.otq1 ? `${X.otq2} of 2 marks, ${X.otq1} of 1` : '2 marks each'}); Section B: ${X.mtq} multi-task questions of ${X.mtqMarks} marks, ${X.mtqAreas ? `one each from area ${X.mtqAreas.map(a => a.toUpperCase()).join(', ')}` : 'one per area'}. The syllabus follows ACCA's study guide for ${esc(P.meta.syllabus.replace('/', ' to '))}; every question is written for this app.</p>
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
    if (rows.length !== b.P.areas.reduce((n, a) => n + a.parts.length, 0)) return;
    let k = 0;
    b.P.areas.forEach(a => {
      const mine = rows.slice(k, k + a.parts.length); k += a.parts.length;
      if (!mine.length) return;
      const soon = a.parts.every(p => !b.part[p.id].has), n = `${a.parts.length} part${a.parts.length > 1 ? 's' : ''}`;
      const head = document.createElement('li'); head.className = 'ap-area' + (soon ? ' soon' : ''); head.lang = 'en';
      const inner = `<span class="ap-letter" aria-hidden="true">${esc(a.id.toUpperCase())}</span><span class="ap-area-text"><b>${esc(a.title)}</b><em>${soon ? `${n} · coming soon` : n}</em></span>`;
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
