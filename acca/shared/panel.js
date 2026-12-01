// ACCA exam prep: a paper's page (acca/<paper>/) as a dashboard. shared/toybox.js draws the page's frame (top bar, tab
// bar, the two columns of main.split); this file fills the columns: where the learner stands (outcomes learnt, days to
// the exam, the last mock, the syllabus as a strip of cells), the next thing to do, the four ways to practise, the
// exam date, the syllabus by area, and how ready the learner is. English only, like the rest of the ACCA content.
// The page names its paper in <body data-paper> and loads review.js, engine.js, acca.js and the paper's
// data/outcomes.js before this file, app.js and toybox.js after it: the syllabus alone is enough to draw everything
// here, so the dashboard appears with the page (the part files, about 2 MB a paper, are not needed).
(() => {
  'use strict';
  const A = window.Acca, E = window.AccaEngine, R = window.ToyboxReview, esc = E.esc;
  // ACCA's levels: Applied Knowledge (BT, MA, FA), Applied Skills (the other six here)
  const LEVEL = ['bt', 'ma', 'fa'].includes(A.PAPER) ? 'Applied Knowledge · FIA' : 'Applied Skills';
  // (a paper also sat on ACCA's FIA route carries both names: BT/FBT)
  const codeOf = m => m.fia ? `${m.paper}/${m.fia}` : m.paper;
  let b = A.syllabus();
  // (outcomes.js did not come with the page: fetched now, the dashboard follows)
  if (!b) E.load(`data/outcomes.js?v=${A.DATA_V}`).then(() => { b = A.syllabus(); place(); }, e => console.error(e));
  document.addEventListener('toybox:drawn', e => { if (!e.detail || e.detail.page === 'level') place(); });
  // On a phone everything is one column, the syllabus before what is read once in a while (ready for the exam, the
  // exam's facts); on a wide screen those sit in the side column (shared/toybox.css splits the page from 1024 px)
  const wide = window.matchMedia('(min-width: 1024px)');
  if (wide.addEventListener) wide.addEventListener('change', () => place());

  const icon = (d, cls) => `<svg${cls ? ` class="${cls}"` : ''} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const CHEV = icon('<path d="m9 5 7 7-7 7"/>', 'ap-chev'), TICK = icon('<path d="m5 12.5 4.5 4.5L19 7.5"/>');
  const pct = (n, of) => (of ? Math.round(100 * n / of) : 0);
  const meter = (n, of, label) => `<span class="ap-meter"${label ? ` role="img" aria-label="${esc(label)}"` : ' aria-hidden="true"'}><i style="width:${n ? Math.max(3, pct(n, of)) : 0}%"></i></span>`;
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  // How many of a part's outcomes are learnt
  const got = p => A.progress(p.storageKey).mastered.filter(id => p.outcomes.some(o => o.id === id)).length;

  // Everything the page shows, read once per drawing
  function state() {
    const P = b.P, parts = [];
    let done = 0, all = 0;
    P.areas.forEach(a => a.parts.forEach(p => { const n = got(p), of = p.outcomes.length, has = b.part[p.id].has; done += n; all += of; parts.push({ p, a, n, of, has, fin: of > 0 && n >= of }); }));
    // The next part: the one begun and not finished, else the first not finished (parts with content only)
    const open = parts.filter(x => x.has && !x.fin), next = open.find(x => x.n > 0) || open[0] || null;
    const mocks = A.mocks().filter(m => !m.kind);
    return { P, X: P.meta.exam, parts, done, all, next, mocks, plan: planState(done, all) };
  }

  function place() {
    const main = document.querySelector('#app main.split'), side = main && main.querySelector('.split-side'), list = main && main.querySelector('.split-main');
    if (!b || !side || !list) return;
    const s = state();
    main.classList.add('ap');
    side.innerHTML = head(s) + stats(s) + mapCard(s) + nextCard(s) + quick(s) + planCard(s);
    list.innerHTML = syllabus(s);
    (wide.matches ? side : list).insertAdjacentHTML('beforeend', ready(s));
    bind();
    warm();
  }

  const head = s => `<header class="ap-head" lang="en"><p class="ap-kicker">${LEVEL} · ${esc(codeOf(s.P.meta))}</p><h1>${esc(s.P.meta.name)}</h1></header>${prov(s.P.meta)}`;
  // Where the content comes from and how it was checked (owner, 2026-11-27: let the page show its curation). The
  // numbers are meta.counts (acca/tools/counts.js), so the line needs nothing but outcomes.js
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthOf = ym => { const m = /^(\d{4})-(\d{2})$/.exec(ym || ''); return m ? `${MONTHS[Number(m[2]) - 1]} ${m[1]}` : ''; };
  function prov(meta) {
    const c = meta.counts, span = String(meta.syllabus || '').split('/').map(monthOf).filter(Boolean);
    if (!c || !c.questions) return '';
    const n = x => x.toLocaleString('en');
    const kinds = [`${n(c.questions)} questions`].concat(c.mtq ? [`${n(c.mtq)} multi-task questions`] : [], c.cr ? [`${n(c.cr)} written-answer questions`] : []);
    const list = kinds.length > 1 ? `${kinds.slice(0, -1).join(', ')} and ${kinds[kinds.length - 1]}` : kinds[0];
    return `<p class="ap-prov" lang="en"><b>Sources</b><span>Written for this app from ACCA’s ${esc(codeOf(meta))} syllabus${span.length === 2 ? `, ${span[0]} – ${span[1]}` : ''}. ${list}, each solved blind and fact-checked before use.</span></p>`;
  }

  // Three figures: outcomes learnt, days to the exam (a tap opens the exam date), the last mock (a tap opens the mock)
  function stats(s) {
    const won = A.passed(), last = s.mocks[s.mocks.length - 1], pl = s.plan;
    const exam = won ? `<div class="ap-stat"><b>Passed</b><span>${esc(won)}</span></div>`
      : `<button type="button" class="ap-stat" data-open="ap-plan">${pl.date && pl.toExam >= 0 ? `<b class="num">${pl.toExam}<small> ${pl.toExam === 1 ? 'day' : 'days'}</small></b><span>To the exam</span>` : `<b>${pl.date ? 'Past' : 'Set'}</b><span>Exam date</span>`}</button>`;
    return `<div class="ap-stats" lang="en">
      <div class="ap-stat"><b class="num">${s.done}<small>/${s.all}</small></b><span>Learnt</span>${meter(s.done, s.all, `${s.done} of ${s.all} outcomes learnt`)}</div>
      ${exam}
      <a class="ap-stat" href="mock/">${last ? `<b class="num ${last.pct >= s.X.passMark ? 'ok' : 'low'}">${last.pct}<small>%</small></b><span>Last mock</span>` : '<b>–</b><span>No mock yet</span>'}</a>
    </div>`;
  }

  // The whole paper in one line: a cell for each part, grouped under its area's letter (learnt: full colour, begun:
  // half, not begun: faint, not in the app yet: hollow). A picture only: its cells are too small to tap
  function mapCard(s) {
    const said = [];
    const groups = s.P.areas.filter(a => a.parts.length).map(a => {
      const mine = s.parts.filter(x => x.a === a);
      said.push(`${a.id.toUpperCase()} ${mine.filter(x => x.fin).length} of ${mine.length}`);
      return `<span class="ap-map-g" style="flex-grow:${mine.length}"><b>${esc(a.id.toUpperCase())}</b><span>${mine.map(x => `<i class="${!x.has ? 'off' : x.fin ? 'done' : x.n ? 'on' : ''}"></i>`).join('')}</span></span>`;
    }).join('');
    return `<div class="ap-card ap-mapcard" lang="en"><div class="ap-map" role="img" aria-label="Parts learnt by area: ${esc(said.join(', '))}">${groups}</div>
      <p class="ap-legend" aria-hidden="true"><span><i class="done"></i>Learnt</span><span><i class="on"></i>Started</span><span><i></i>To do</span></p></div>`;
  }

  // The next thing to do: the part to go on with, how far it is, and today's share of the plan when a date is set
  function nextCard(s) {
    const x = s.next, pl = s.plan;
    if (!x) {
      const none = !s.parts.some(y => y.has);
      return `<section class="ap-card ap-next" lang="en"><p class="ap-next-kicker">${none ? 'Coming soon' : 'Syllabus learnt'}</p><h2 class="next-part-name">${none ? 'This paper is being written' : 'Every outcome is learnt'}</h2>
        ${none ? '' : `<p class="ap-next-sub">What is left is recall: mock exams and the review keep it for the exam.</p><a class="ap-btn" href="mock/">Sit a mock exam</a>`}</section>`;
    }
    const today = pl.quota ? (pl.togo ? ` · today's target: ${pl.togo} more` : ' · today\'s target met') : '';
    return `<section class="ap-card ap-next" lang="en"><p class="ap-next-kicker">${x.n ? 'Next' : s.done ? 'Next' : 'Start here'}</p>
      <h2 class="next-part-name">${esc(x.p.code)} · ${esc(x.p.title)}</h2>
      <p class="ap-next-sub">${x.n ? `${x.n} of ${x.of} outcomes learnt` : plural(x.of, 'outcome')}${today}</p>
      <div class="ap-next-bar">${meter(x.n, x.of)}<span class="num">${pct(x.n, x.of)}%</span></div>
      <a class="ap-btn" href="study/?set=${esc(x.p.id)}">${x.n ? 'Continue' : 'Start'}</a></section>`;
  }

  // Four ways to practise, each with what waits there
  function quick(s) {
    const due = R ? R.todayCount(A.isMine, A.GROUP) : 0, more = R ? R.moreCount(A.isMine) : 0;
    const plan = A.mockPlan(b), marks = plan.otq2 * 2 + plan.otq1 + plan.mtq * s.X.mtqMarks + (plan.crMarksList || []).reduce((t, m) => t + m, 0);
    // Mistakes to fix (acca.js, missed): the questions missed or right without being sure; due from the day after
    const m = A.missed(), ids = Object.keys(m), day = A.today(), waiting = ids.filter(id => Array.isArray(m[id]) && m[id][0] < day).length;
    const q = (href, pic, name, line, hot) => `<a class="ap-q${hot ? ' hot' : ''}" href="${href}"><i>${icon(pic)}</i><b>${name}</b><em>${line}</em></a>`;
    return `<nav class="acca-panel ap-quick" lang="en" aria-label="Practice">
      ${q(`study/?mode=review${due ? '' : '&amp;more=1'}`, '<path d="M20 12a8 8 0 1 1-3-6.2"/><path d="M20 4v5h-5"/>', 'Review', due ? `${due} due today` : more ? `${more} more` : 'Nothing due', due > 0)}
      ${q('study/?mode=missed', '<path d="M5 21V4h12l-2.5 4L17 12H5"/>', 'Mistakes', !ids.length ? 'None to fix' : waiting ? `${waiting} due today` : `${ids.length} from tomorrow`, waiting > 0)}
      ${q('study/?mode=mixed', '<path d="M4 7h11l-3-3M20 17H9l3 3"/>', 'Mixed practice', 'Weak spots first')}
      ${q('mock/', '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>', plan.full ? 'Mock exam' : 'Mini mock', `${marks} marks · ${plan.minutes % 60 ? `${plan.minutes} min` : `${plan.minutes / 60} h`}`)}
    </nav>`;
  }

  // The exam date the learner aims at (kept on this device only): new outcomes are to be learnt by a cut-off before
  // it, the rest left for mock exams and review. The cut-off is 14 days before the exam (a third of the time when
  // less than six weeks are left): a common practice for exam revision, not a measured optimum. The pace is the
  // outcomes still to learn over the days to the cut-off; on track means at or above a straight line from the day
  // the date was set to the cut-off
  const PLAN = `acca-${A.PAPER}-plan-v1`, DAY = 864e5;
  const iso = d => new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  const dayOf = t => { const [y, m, d] = t.split('-').map(Number); return new Date(y, m - 1, d); };
  const cutOff = (from, exam) => { const left = Math.round((exam - from) / DAY); return new Date(exam.getTime() - (left >= 42 ? 14 : Math.floor(left / 3)) * DAY); };
  function planState(done, all) {
    const plan = A.get(PLAN), today = dayOf(iso(new Date()));
    if (!plan || !plan.date) return { today };
    const exam = dayOf(plan.date), cut = cutOff(dayOf(plan.set), exam), left = all - done;
    const o = { today, date: plan.date, cut, left, toCut: Math.round((cut - today) / DAY), toExam: Math.round((exam - today) / DAY) };
    if (o.toExam < 0) o.state = 'past';
    else if (left <= 0) o.state = 'ok';
    else if (o.toCut <= 0) o.state = 'behind';
    else {
      // Today's share is fixed at the first look of the day (outcomes learnt today count against it, so it never
      // shrinks under the learner): kept in the plan as { date, start, quota }
      const todayIso = iso(today);
      if (!plan.day || plan.day.date !== todayIso) { plan.day = { date: todayIso, start: done, quota: Math.ceil(left / o.toCut) }; A.put(PLAN, plan); }
      o.got = Math.max(0, done - plan.day.start); o.quota = plan.day.quota; o.togo = Math.max(0, o.quota - o.got);
      const span = Math.max(1, Math.round((cut - dayOf(plan.set)) / DAY)), gone = Math.min(span, Math.max(0, Math.round((today - dayOf(plan.set)) / DAY)));
      o.target = Math.round((plan.done0 || 0) + (all - (plan.done0 || 0)) * gone / span);
      o.state = done >= o.target ? 'ok' : 'behind';
    }
    return o;
  }
  function planCard(s) {
    const pl = s.plan, paper = esc(s.P.meta.paper), won = A.passed();
    // (a paper passed: no plan, no review; one switch back)
    if (won) return `<div class="ap-card ap-plan ok" id="ap-plan" lang="en"><p class="ap-plan-line"><b>Passed ${esc(won)}.</b> ${paper} is off your review list, so its outcomes no longer come back.</p><button type="button" class="ap-link" id="ap-unpass">Put it back in the review</button></div>`;
    const form = v => `<form class="ap-plan-form" id="ap-plan-form"><label for="ap-plan-date">Exam date</label><input type="date" id="ap-plan-date" min="${iso(new Date(pl.today.getTime() + DAY))}" value="${v || ''}" required><button type="submit" class="ap-btn">Set</button></form>`;
    const pass = `<button type="button" class="ap-link ap-pass" id="ap-pass">I passed ${paper}</button>`;
    // (no date yet: one closed row that opens to the form)
    if (!pl.date) return `<details class="ap-card ap-plan ap-plan-new" id="ap-plan" lang="en"><summary><span><b>Exam date</b><em>Set it for a daily target</em></span><i aria-hidden="true">Set</i></summary>
      <p class="ap-plan-line">Pick the day you will sit ${paper}: the app works out how many outcomes to learn a day, with two weeks left over for mock exams.</p>${form('')}<p class="ap-plan-links">${pass}</p></details>`;
    let line, brief, today_ = '';
    if (pl.state === 'past') { line = `The date (${esc(pl.date)}) has passed. Set the next one.`; brief = 'The date has passed'; }
    else if (pl.left <= 0) { line = `Every outcome is learnt. Until ${esc(pl.date)}: full mock exams and review.`; brief = 'Mock exams and review'; }
    else if (pl.toCut <= 0) { line = `${plural(pl.left, 'outcome')} still to learn, and the two weeks for mocks have begun: learn ${Math.ceil(pl.left / Math.max(1, pl.toExam))} a day and sit mocks alongside.`; brief = `${plural(pl.left, 'outcome')} still to learn`; }
    else {
      line = `Learn <b>${plural(pl.quota, 'outcome')} a day</b> to finish by ${esc(iso(pl.cut))}, then mock exams. ${pl.state === 'ok' ? `On track (${s.done} of ${s.all} learnt).` : `Behind the plan: ${pl.target - s.done} to catch up (${s.done} of ${s.all} learnt).`}`;
      brief = pl.state === 'ok' ? `On track · ${pl.quota} a day` : `Behind · ${pl.target - s.done} to catch up`;
      today_ = `<div class="ap-today${pl.togo ? '' : ' done'}"><div class="ap-today-top"><b>Today</b><span>${pl.togo ? `${pl.togo} to go` : 'Done'}</span></div>
        <div class="ap-today-bar" role="progressbar" aria-label="Outcomes learnt today" aria-valuemin="0" aria-valuemax="${pl.quota}" aria-valuenow="${Math.min(pl.got, pl.quota)}"><i style="width:${Math.min(100, Math.round(100 * pl.got / pl.quota))}%"></i></div>
        <em>${pl.got} of ${pl.quota} learnt today</em></div>`;
    }
    return `<details class="ap-card ap-plan ${pl.state}" id="ap-plan" lang="en"><summary><span><b>Exam on ${esc(pl.date)}</b><em>${brief}</em></span>${CHEV}</summary>
      ${today_}<p class="ap-plan-line">${line}</p>${form(pl.date)}<p class="ap-plan-links"><button type="button" class="ap-link" id="ap-plan-clear">Remove the date</button>${pass}</p></details>`;
  }

  // The syllabus by area: each area folds; the area of the next part is open, the others closed (a tap opens one).
  // A part's row says how far it is; the next part's row carries the way in
  function syllabus(s) {
    const areas = s.P.areas.filter(a => a.parts.length).map(a => {
      const mine = s.parts.filter(x => x.a === a), fin = mine.filter(x => x.fin).length, soon = mine.every(x => !x.has), all = fin === mine.length;
      const open = s.next ? s.next.a === a : false;
      const rows = mine.map((x, i) => {
        const name = `<span class="ap-part-text"><b>${esc(x.p.code || '')}${x.p.code ? ' · ' : ''}${esc(x.p.title)}</b><em>${!x.has ? `${plural(x.of, 'outcome')} · coming soon` : x.fin ? `${x.n} of ${x.of} learnt` : x.n ? `${x.n} of ${x.of} learnt` : plural(x.of, 'outcome')}</em></span>`;
        const st = x.fin ? `<span class="ap-st" aria-hidden="true">${TICK}</span>` : x.n ? `<span class="ap-st" style="--p:${pct(x.n, x.of)}" aria-hidden="true"></span>` : `<span class="ap-st" aria-hidden="true">${i + 1}</span>`;
        if (!x.has) return `<li class="ap-part soon"><div class="ap-row" aria-disabled="true">${st}${name}</div></li>`;
        const isNext = s.next === x;
        return `<li class="ap-part ${x.fin ? 'done' : 'live'}${x.n && !x.fin ? ' doing' : ''}${isNext ? ' next' : ''}"><a class="ap-row" href="study/?set=${esc(x.p.id)}">${st}${name}${isNext ? `<span class="ap-pill">${x.n ? 'Continue' : 'Start'}</span>` : ''}${CHEV}</a></li>`;
      }).join('');
      return `<details class="ap-area${all ? ' all' : ''}${soon ? ' soon' : ''}" id="ap-area-${esc(a.id)}"${open ? ' open' : ''}>
        <summary><span class="ap-letter" aria-hidden="true">${esc(a.id.toUpperCase())}</span><span class="ap-area-text"><b>${esc(a.title)}</b>${soon ? '<em>Coming soon</em>' : meter(fin, mine.length)}</span>
          <span class="ap-area-n num" aria-label="${soon ? 'coming soon' : `${fin} of ${mine.length} parts learnt`}">${soon ? mine.length : `${fin}/${mine.length}`}</span>${CHEV}</summary>
        <ol class="ap-parts">${rows}</ol></details>`;
    }).join('');
    return `<h2 class="section-title ap-sec" lang="en">Syllabus</h2><div class="ap-areas" lang="en">${areas}</div>`;
  }

  // Ready to sit the exam: the whole syllabus learnt and kept, the last three full mocks at READY % or more (a margin
  // chosen above the 50% pass mark; no standard exists), and no area under the pass mark in the last one. Then the
  // mock results as bars against the pass mark, and how far the learner's own "Sure" can be trusted
  function ready(s) {
    const P = s.P, X = s.X, mocks = s.mocks, READY = 65;
    // (kept: learnt and then recalled right on a later day: its review box is past the first. A run of right answers
    // straight after a lesson shows it was understood; only a recall days later shows it stayed. Rawson and Dunlosky
    // 2011: an outcome is durable after relearning sessions, not after the first one)
    const boxOf = R ? Object.fromEntries(R.boxes(id => id.startsWith(`acca-${A.PAPER}-`))) : {};
    let kept = 0;
    s.parts.forEach(x => A.progress(x.p.storageKey).mastered.filter(id => x.p.outcomes.some(o => o.id === id)).forEach(id => { if ((boxOf[`${x.p.storageKey}|${id}`] || 0) >= 2) kept++; }));
    const full = mocks.filter(m => m.full), last3 = full.slice(-3), last = full[full.length - 1];
    const syllabusIn = s.parts.every(x => x.has);
    const checks = [
      [syllabusIn, `The whole syllabus is in the app (areas ${P.areas[0].letter} to ${P.areas[P.areas.length - 1].letter})`, ''],
      [syllabusIn && s.done === s.all, 'Every outcome learnt', `${s.done}/${s.all}`],
      [syllabusIn && kept === s.all, 'Every outcome recalled again on a later day', `${kept}/${s.all}`],
      [last3.length === 3 && last3.every(m => m.pct >= READY), `The last 3 full mock exams at ${READY}% or more`, ''],
      [!!last && Object.values(last.area || {}).every(([g, mx]) => !mx || 100 * g / mx >= X.passMark), `No area under ${X.passMark}% in the last mock`, '']
    ];
    const met = checks.filter(c => c[0]).length;
    // The mock results, oldest first, as bars over a dashed pass mark (up to the last eight)
    const shown = mocks.slice(-8);
    const chart = shown.length ? `<div class="ap-mocks"><p><b>Mock exams</b>${shown.length > 1 ? `${shown[0].pct}% to ${shown[shown.length - 1].pct}% over the last ${shown.length}.` : `${shown[0].pct}% in the first one.`} The line is the pass mark, ${X.passMark}%.</p>
      <div class="ap-bars" style="--pass:${X.passMark}" role="img" aria-label="Mock results, oldest first: ${shown.map(m => `${m.pct}%`).join(', ')}">${shown.map(m => `<i class="${m.pct >= X.passMark ? 'pass' : ''}${m.full ? '' : ' mini'}" style="height:${Math.max(4, Math.min(100, m.pct))}%"></i>`).join('')}</div></div>` : '';
    // How sure, how right (acca.js, conf): shown once 20 answers were given as "Sure". Knowing how far one's own
    // "sure" can be trusted is what tells a learner where to spend the time left
    const [sr, sw, ur, uw] = A.conf(), sure = sr + sw, not = ur + uw, p = sure ? Math.round(100 * sr / sure) : 0;
    const calib = sure >= 20 ? `<p class="ap-calib"><b class="num">${p}%</b> right when you say <b>Sure</b> (${sure} answers)${not >= 5 ? `; ${Math.round(100 * ur / not)}% when <b>Not sure</b> (${not})` : ''}.${sw ? ' The ones you were sure of and missed come first in Mistakes.' : ''}</p>` : '';
    return `<section class="acca-info" lang="en">
      <h2 class="section-title ap-sec">Exam readiness <span class="ap-met${met === checks.length ? ' all' : ''}">${met} of ${checks.length}</span></h2>
      <div class="ap-card ap-ready-card">
        <ul class="ap-ready">${checks.map(([ok, t, n]) => `<li class="${ok ? 'ok' : ''}"><span aria-hidden="true">${ok ? TICK : ''}</span><span>${esc(t)}${n ? ` <b class="num">${n}</b>` : ''}</span></li>`).join('')}</ul>
        ${chart}${calib}
      </div>
      <p class="ap-note">The exam: ${X.minutes} minutes, ${A.examMarksOf(X)} marks, pass mark ${X.passMark}%. ${X.otq2 + X.otq1 ? `Section A: ${X.otq2 + X.otq1} objective test questions (${X.otq1 ? `${X.otq2} of 2 marks, ${X.otq1} of 1` : '2 marks each'}); ` : ''}Section ${A.secName(X, 'B')}: ${X.mtq} ${X.cr ? 'case' : 'multi-task question'}s of ${X.mtqMarks} marks, ${X.mtqAreas ? `one each from area ${X.mtqAreas.map(a => a.toUpperCase()).join(', ')}` : X.cr ? 'from any area' : 'one per area'}.${X.cr ? ` Section ${A.secName(X, 'C')}: ${X.cr} constructed-response questions of ${[...new Set(A.crMarksOf(X))].length > 1 ? A.crMarksOf(X).join(', ') : X.crMarks} marks.` : ''} The syllabus follows ACCA's study guide for ${esc(P.meta.syllabus.replace('/', ' to '))}; every question is written for this app.</p>
    </section>`;
  }

  function bind() {
    const f = document.getElementById('ap-plan-form');
    if (f) f.onsubmit = e => {
      e.preventDefault(); const v = document.getElementById('ap-plan-date').value; if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return;
      A.put(PLAN, { date: v, set: iso(new Date()), done0: state().done }); place();
    };
    const c = document.getElementById('ap-plan-clear'); if (c) c.onclick = () => { A.put(PLAN, null); place(); };
    const ps = document.getElementById('ap-pass');
    if (ps) ps.onclick = () => { if (confirm(`Mark ${b.P.meta.paper} as passed? Its outcomes leave your review. You can undo this.`)) { A.setPassed(true); A.put(PLAN, null); place(); } };
    const up = document.getElementById('ap-unpass'); if (up) up.onclick = () => { A.setPassed(false); location.reload(); };
    // (the days-to-the-exam figure opens the exam date below it)
    document.querySelectorAll('#app [data-open]').forEach(x => { x.onclick = () => { const d = document.getElementById(x.dataset.open); if (!d) return; if ('open' in d) d.open = true; d.scrollIntoView({ block: 'center' }); const i = d.querySelector('input'); if (i) i.focus({ preventScroll: true }); }; });
  }

  // The part files are not needed here, but the study pages need them without the network: a moment after the page
  // has loaded, the ones not kept yet are fetched once, so the service worker keeps them (sw.js keeps what is fetched)
  let warmed = false;
  function warm() {
    if (warmed || !navigator.serviceWorker || !window.caches) return;
    warmed = true;
    const keep = url => { try { caches.match(url).then(hit => { if (!hit) fetch(url, { credentials: 'same-origin' }).catch(() => {}); }).catch(() => {}); } catch (err) {} };
    const go = () => (b.P.meta.content || []).concat('glossary').forEach(id => keep(new URL(`data/${id}.js?v=${A.DATA_V}`, location.href).href));
    const later = () => setTimeout(() => (window.requestIdleCallback || (fn => fn()))(go, { timeout: 5000 }), 2500);
    if (document.readyState === 'complete') later(); else window.addEventListener('load', later, { once: true });
  }
})();
