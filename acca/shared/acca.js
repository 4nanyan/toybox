// ACCA exam prep: what every ACCA page shares. The papers, the bank of a paper (its syllabus in
// acca/<paper>/data/outcomes.js and every part file listed in its meta.content), progress per part, the review
// filter and the mock history. Everything stays in this browser (localStorage), like the rest of Toybox.
// A page names its paper in <body data-paper="bt">; the data of paper xx sets window.ACCA_XX (the syllabus) and
// window.ACCA_XX_DATA (the parts).
(() => {
  'use strict';
  const E = window.AccaEngine;
  // The version of the ACCA data files: bump it with every change to acca/<paper>/data/ (the service worker keeps a
  // versioned file for good)
  const DATA_V = '2026-12-01.1';
  // (the course id: shared/toybox.js counts the day's reviews per course)
  const GROUP = 'acca';
  // The papers in the app, in ACCA's order (path: the paper's folder under acca/)
  const PAPERS = [
    { id: 'bt', code: 'BT', name: 'Business and Technology', path: 'bt/' },
    { id: 'ma', code: 'MA', name: 'Management Accounting', path: 'ma/' },
    { id: 'fa', code: 'FA', name: 'Financial Accounting', path: 'fa/' },
    { id: 'lw', code: 'LW', name: 'Corporate and Business Law', path: 'lw/' },
    { id: 'fr', code: 'FR', name: 'Financial Reporting', path: 'fr/' },
    { id: 'aa', code: 'AA', name: 'Audit and Assurance', path: 'aa/' },
    { id: 'pm', code: 'PM', name: 'Performance Management', path: 'pm/' },
    { id: 'fm', code: 'FM', name: 'Financial Management', path: 'fm/' },
    { id: 'tx', code: 'TX', name: 'Taxation (UK)', path: 'tx/' }
  ];
  const PAPER = (document.body && document.body.dataset.paper) || 'bt';
  // Review items of a paper: its parts' storage keys are acca-<paper>-<part>-v1
  const isPaper = p => id => typeof id === 'string' && id.startsWith(`acca-${p}-`);
  const isBt = isPaper('bt'), isMine = isPaper(PAPER);
  const get = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

  // Progress of a part, saved under its storage key: { mastered: [outcome ids], st: { outcome: [right, wrong] },
  // last: { outcome: question id last asked }, pre: { outcome: 1 once its try before the lesson was shown } }.
  // mastered is the form every Toybox part saves (shared/toybox.js and the backup read it)
  function progress(key) {
    const v = get(key);
    const o = v && typeof v === 'object' ? v : {};
    return { mastered: Array.isArray(o.mastered) ? o.mastered.filter(x => typeof x === 'string') : [], st: o.st && typeof o.st === 'object' ? o.st : {}, last: o.last && typeof o.last === 'object' ? o.last : {},
      pre: o.pre && typeof o.pre === 'object' ? o.pre : {} };
  }
  const saveProgress = (key, p) => put(key, p);

  // The bank: the syllabus plus every part file with content. dataPath: the path to acca/<paper>/data/ from the
  // page; paper: the page's own unless named
  const bankP = {};
  function bank(dataPath, only, paper) {
    const pp = paper || PAPER, U = pp.toUpperCase();
    if (bankP[pp] && !only) return bankP[pp];
    const p = E.load(`${dataPath}outcomes.js?v=${DATA_V}`).then(() => {
      const P = window[`ACCA_${U}`], files = (P.meta.content || []).filter(id => !only || only.includes(id));
      return Promise.all(files.map(id => E.load(`${dataPath}${id}.js?v=${DATA_V}`))).then(() => make(P, window[`ACCA_${U}_DATA`] || {}, pp));
    });
    if (!only) bankP[pp] = p;
    return p;
  }
  function make(BT, D, paper) {
    const outcome = {}, part = {};
    // Outcomes outside the current syllabus (off) are left out everywhere; parts follow the order of their codes
    BT.areas.forEach(a => {
      a.parts.forEach(p => { p.outcomes = p.outcomes.filter(o => !o.off); });
      a.parts.sort((x, y) => (x.code || x.id).localeCompare(y.code || y.id, 'en', { numeric: true }));
    });
    BT.areas.forEach(a => a.parts.forEach(p => {
      part[p.id] = Object.assign({ area: a.id, has: !!D[p.id] }, p);
      p.outcomes.forEach(o => { outcome[o.id] = Object.assign({ area: a.id, part: p.id }, o); });
    }));
    const questions = [], mtq = [], cr = [];
    Object.keys(D).forEach(pid => {
      if (!part[pid]) return;
      (D[pid].questions || []).filter(q => !q.off && outcome[q.o] && E.live(q)).forEach(q => questions.push({ q, area: part[pid].area, part: pid }));
      (D[pid].mtq || []).filter(m => !m.off && (m.o || []).every(o => outcome[o]) && E.live(m) && m.items.every(E.live)).forEach(m => mtq.push({ m, area: part[pid].area, part: pid }));
      // (Section C: constructed-response questions, the same shape as a multi-task question)
      (D[pid].cr || []).filter(m => !m.off && (m.o || []).every(o => outcome[o]) && E.live(m) && m.items.every(E.live)).forEach(m => cr.push({ m, area: part[pid].area, part: pid }));
    });
    const lessons = {};
    Object.keys(D).forEach(pid => Object.assign(lessons, (D[pid] && D[pid].lessons) || {}));
    // (P: the paper's syllabus; BT is its older name, kept for the pages written before there was a second paper)
    return { P: BT, BT, paper, outcome, part, questions, mtq, cr, lessons };
  }
  // The syllabus alone (acca/<paper>/data/outcomes.js, already on the page): the same shape as the bank with no
  // questions in it; a part counts as having content when the syllabus lists its file. Enough for a paper's page
  // (acca/shared/panel.js), which then needs none of the part files
  function syllabus(paper) {
    const pp = paper || PAPER, P = window[`ACCA_${pp.toUpperCase()}`];
    if (!P || !Array.isArray(P.areas)) return null;
    return make(P, Object.fromEntries((P.meta.content || []).map(id => [id, {}])), pp);
  }
  // Areas whose parts all have content count for a mock; the weight of an area is its number of outcomes
  function mockWeight(b) {
    const w = {};
    b.P.areas.forEach(a => { if (a.parts.length && a.parts.every(p => b.part[p.id].has)) w[a.id] = a.parts.reduce((s, p) => s + p.outcomes.length, 0); });
    return w;
  }
  // The marks of each constructed-response question the exam sets, and the exam's total; the name ACCA gives each of
  // the engine's sections (AA calls its cases Section A and its constructed-response questions Section B: exam.sections)
  const crMarksOf = X => (Array.isArray(X.crMarksList) ? X.crMarksList.slice() : Array.from({ length: X.cr || 0 }, () => X.crMarks || 0));
  const examMarksOf = X => X.otq2 * 2 + X.otq1 + X.mtq * X.mtqMarks + crMarksOf(X).reduce((s, m) => s + m, 0);
  const secName = (X, s) => (X.sections && X.sections[s]) || s;
  // The plan of a mock: the exam itself once every area is in; before that a smaller paper over the areas that
  // are, each area counting for an equal share (the outcomes of the areas not yet written are not known here), at
  // the exam's pace (minutes per mark). Section B: one multi-task question per area that has them in the exam
  // (exam.mtqAreas; every area when not named: BT)
  function mockPlan(b) {
    const P = b.P, X = P.meta.exam, w = mockWeight(b), areas = Object.keys(w), mtqAreas = X.mtqAreas || P.areas.map(a => a.id);
    // (Section C, Applied Skills: exam.cr constructed-response questions of exam.crMarks, one from each entry of exam.crAreas
    // (an entry such as 'cd' names several areas: one question from any of them);
    // or of the marks in exam.crMarksList when they differ, as AA's 30 + 20 + 20)
    const crAreas = X.crAreas || [], crList = crMarksOf(X);
    const examMarks = X.otq2 * 2 + X.otq1 + X.mtq * X.mtqMarks + crList.reduce((s, m) => s + m, 0);
    if (areas.length === P.areas.length) return { full: true, otq2: X.otq2, otq1: X.otq1, mtq: X.mtq, cr: X.cr || 0, crMarksList: crList, minutes: X.minutes, weight: w, mtqAreas, crAreas, caseShare: X.caseShare || 0 };
    const share = areas.length / P.areas.length;
    const otq2 = X.otq2 ? Math.max(1, Math.round(X.otq2 * share)) : 0, otq1 = X.otq1 ? Math.max(1, Math.round(X.otq1 * share)) : 0;
    const mtq = Math.min(X.mtq, areas.filter(a => mtqAreas.includes(a)).length), cr = Math.min(X.cr || 0, crAreas.filter(g => areas.some(a => g.includes(a))).length);
    const crPart = crList.slice(0, cr), marks = otq2 * 2 + otq1 + mtq * X.mtqMarks + crPart.reduce((s, m) => s + m, 0);
    return { full: false, otq2, otq1, mtq, cr, crMarksList: crPart, minutes: Math.round(X.minutes * marks / examMarks), weight: w, mtqAreas, crAreas, caseShare: X.caseShare || 0 };
  }
  // (the keys of BT keep the names they had before there was a second paper)
  const MOCKS = `acca-${PAPER}-mocks-v1`, RUN = `acca-${PAPER}-mock-v1`;
  const mocks = () => { const v = get(MOCKS); return Array.isArray(v) ? v : []; };
  function addMock(rec) { const a = mocks(); a.push(rec); put(MOCKS, a.slice(-50)); }
  // (a written answer marked after the paper was saved: the last result is replaced by the marked one)
  function replaceLastMock(rec) { const a = mocks(); if (a.length) { a[a.length - 1] = rec; put(MOCKS, a); } }

  // Sound: the study apps' acoustic marimba voice (shared/cafe.js), the same notes as chinese/study; on unless the
  // learner turns it off (saved per device). Haptics: a short tap on phones that have them, with the sound
  const PREFS = 'acca-prefs';
  const prefs = Object.assign({ sound: true }, get(PREFS) || {});
  const tone = (freqs, gap, vol) => { if (!prefs.sound || !window.ToyboxCafe) return; try { ToyboxCafe.marimba(freqs, gap, vol); } catch (e) {} };
  const buzz = ms => { if (prefs.sound && navigator.vibrate) { try { navigator.vibrate(ms); } catch (e) {} } };
  // The sounds (owner, 2026-11-20: addictive, with weight; nothing on the browsing pages). Every move (a lesson
  // card turned, the next question, a lesson or the questions opened) is one soft woodblock tap (the Chinese app's
  // tap), the same every time (reading takes long, so each card needs no tune of its own). The reward is in the
  // answers: each right answer in a run climbs a step (a combo), a miss is a soft falling pair, an outcome learnt
  // rings out (a marimba run, then a bell sparkle), a part finished rings fuller still.
  // Levels are measured, not guessed: each sound is rendered through shared/cafe.js and read as LAFmax (the
  // A-weighted level with the Fast time weighting, IEC 61672), also behind a model of a phone's speaker (a 4th-order
  // high-pass at 493 Hz: the owner's phone plays a 620 Hz tap and not a 392 Hz note, and 493 Hz is their geometric
  // mean; no standard exists). On the phone figure: moves -32 to -28 dB, a right answer about -20, rewards -19 to -16.
  // The miss took two tries. First it was two notes at 196 and 147 Hz, then G4 to E4 (392 to 330 Hz), judged
  // audible by a measure that overrates low notes (BS.1770 loudness behind an assumed 300 Hz speaker): on the
  // phone neither was heard. A marimba note here is a pure tone, so a note under the speaker's range leaves almost
  // nothing. It keeps G4 to E4 (a falling minor third, low against the rising right answer) and sounds the same
  // two notes an octave up with it (their second harmonic, 784 to 659 Hz, where the right answer and the tap are
  // heard): the level of that layer is the one that puts the miss 4.5 dB under a right answer on the phone figure
  // (the gap the Chinese app has between its two), found by trying every level from 0.02 to 0.32
  const CLIMB = [[659.25, 880], [698.46, 932.33], [739.99, 987.77], [783.99, 1046.5], [830.61, 1108.73], [880, 1174.66]];
  const bell = (freqs, gap, vol, delay) => { if (!prefs.sound || !window.ToyboxCafe || !ToyboxCafe.bell) return; setTimeout(() => { try { ToyboxCafe.bell(freqs, gap, vol); } catch (e) {} }, delay || 0); };
  const sound = {
    on: () => prefs.sound,
    toggle() { prefs.sound = !prefs.sound; put(PREFS, prefs); holdAwake(); if (prefs.sound) tone([660, 880], 0.06, 0.18); return prefs.sound; },
    pick(n) { if (prefs.sound && window.ToyboxCafe) { try { ToyboxCafe.tap(n || 1); } catch (e) {} } },
    // run: how many right in a row with this one (1, 2, ...): the pair climbs with it
    correct(run) { const k = Math.max(0, Math.min(CLIMB.length - 1, (run || 1) - 1)); tone(CLIMB[k], 0.08, 0.26); if (run >= 2) bell([CLIMB[k][1] * 2], 0, 0.06, 160); buzz(8); },
    wrong() { tone([392, 329.63], 0.09, 0.22); tone([783.99, 659.25], 0.09, 0.16); buzz(14); },
    learnt() { tone([523.25, 659.25, 783.99, 1046.5], 0.075, 0.27); bell([2093, 2637, 3136, 4186], 0.06, 0.08, 330); buzz(25); },
    partDone() { tone([392, 523.25, 659.25, 783.99, 1046.5], 0.08, 0.28); bell([1046.5, 1318.5, 1568, 2093], 0.05, 0.14, 420); bell([2637, 3136, 4186], 0.07, 0.07, 800); buzz(35); },
    done(pass) { if (pass === false) { tone([523.25, 659.25], 0.12, 0.2); return; } tone([523.25, 659.25, 783.99, 1046.5], 0.11, 0.26); bell([2093, 3136], 0.08, 0.08, 420); },
    page() { const now = Date.now(); if (now - lastPage < 90) return; lastPage = now; tone([620], 0, 0.12); },
    flip() { tone([880, 1174.66], 0.05, 0.12); },
    step() { tone([783.99], 0, 0.14); },
    // (shown, not earned: kept under a right answer)
    reveal() { bell([1046.5, 1568], 0.07, 0.07); },
    ui() { tone([659.25], 0, 0.12); }
  };
  let lastPage = 0;
  // Reading here takes long between taps: while the sound is on, the audio output is held awake (shared/cafe.js
  // hold), else it falls asleep after a minute and the next sound comes late
  const holdAwake = () => { if (window.ToyboxCafe && ToyboxCafe.hold) { try { ToyboxCafe.hold(prefs.sound); } catch (e) {} } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', holdAwake); else holdAwake();
  // The paper's glossary (acca/<paper>/data/glossary.js) for the tap-to-define help; null when it cannot be had
  const gloss = dataPath => E.load(`${dataPath}glossary.js?v=${DATA_V}`).then(() => window[`ACCA_${PAPER.toUpperCase()}_GLOSS`] || null, () => null);
  // A paper passed: its outcomes leave the spaced review (no need to keep them fresh), and its page says so. Kept on
  // this device; undone by the same switch (the review then takes the paper's learnt outcomes back from box 1)
  const SKIP = 'toybox-review-skip-v1', PASSED = 'acca-passed-v1';
  const passedList = () => { const v = get(PASSED); return v && typeof v === 'object' ? v : {}; };
  const passed = (paper = PAPER) => passedList()[paper] || null;
  function setPassed(on, paper = PAPER) {
    const p = passedList(), prefix = `acca-${paper}-`;
    let skip = get(SKIP); if (!Array.isArray(skip)) skip = [];
    if (on) { p[paper] = new Date().toISOString().slice(0, 10); if (!skip.includes(prefix)) skip.push(prefix); if (window.ToyboxReview) { const R = window.ToyboxReview; R.remove(R.ids().filter(id => id.startsWith(prefix))); } }
    else { delete p[paper]; skip = skip.filter(x => x !== prefix); }
    put(PASSED, p); put(SKIP, skip);
  }
  // Questions to come back to, kept on this device: { question id: [day, flag] }. flag 2: wrong although the learner
  // said "Sure" (asked first: an error made with confidence is the one most worth correcting, the hypercorrection
  // effect, Butterfield and Metcalfe 2001), 1: wrong (not sure, not known, or in a mock), 0: right but not sure. A
  // question leaves the list when it is answered right and sure on a later day than the one written here (a gap of
  // a day or more between the miss and the second success: spaced retrieval, Dunlosky et al. 2013). At most 400
  // are kept, the oldest dropped first
  const MISSED = `acca-${PAPER}-missed-v1`, CONF = `acca-${PAPER}-conf-v1`;
  const today = () => { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); };
  const missed = () => { const v = get(MISSED); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; };
  function miss(qid, flag) {
    const m = missed(), was = Array.isArray(m[qid]) ? m[qid][1] || 0 : 0;
    m[qid] = [today(), Math.max(flag, was)];
    const ids = Object.keys(m);
    if (ids.length > 400) ids.sort((x, y) => (m[x][0] < m[y][0] ? -1 : 1)).slice(0, ids.length - 400).forEach(id => delete m[id]);
    put(MISSED, m);
  }
  function unmiss(qid) { const m = missed(); if (Array.isArray(m[qid]) && m[qid][0] < today()) { delete m[qid]; put(MISSED, m); return true; } return false; }
  function dropMissed(ids) { const m = missed(); ids.forEach(id => delete m[id]); put(MISSED, m); }
  // How sure, how right: [sure and right, sure and wrong, not sure and right, not sure and wrong], for the learner's
  // own calibration shown on the paper's page
  const conf = () => { const v = get(CONF); return Array.isArray(v) && v.length === 4 && v.every(n => Number.isFinite(n)) ? v : [0, 0, 0, 0]; };
  function addConf(sure, ok) { const c = conf(); c[(sure ? 0 : 2) + (ok ? 0 : 1)]++; put(CONF, c); }
  // Keys on a computer (owner, 2026-12-04: fewer trips to the trackpad). A page's keys work while nothing else has
  // the focus or the focus is inside what they act on; never while a field is typed in, a dialog, the formulae sheet
  // or a definition is open, or Command, Control or Option is held (the browser's own shortcuts stay). Letters and
  // digits are read from the key's place (KeyboardEvent.code), so they work whatever input source is set
  const keys = {
    free(e, root) {
      if (e.defaultPrevented || e.isComposing || e.metaKey || e.ctrlKey || e.altKey) return false;
      if (document.querySelector('dialog[open], .gl-pop:not([hidden])') || document.body.classList.contains('fx-open')) return false;
      const a = document.activeElement;
      if (!a || a === document.body || a === document.documentElement) return true;
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) || a.isContentEditable) return false;
      return !root || root.contains(a);
    },
    // (a focused button or link answers Enter and Space by itself)
    onControl() { const a = document.activeElement; return !!(a && a.closest && a.closest('button, a[href], [role="button"], summary')); },
    // An answer's place from its key: 1 to 9, or A to H (the letters shown on the answers); -1 for any other key
    pick(e) {
      const d = /^(?:Digit|Numpad)([1-9])$/.exec(e.code || ''); if (d) return Number(d[1]) - 1;
      const l = /^Key([A-H])$/.exec(e.code || ''); return l ? l[1].charCodeAt(0) - 65 : -1;
    },
    // A key's sign drawn on a button, only where there is a keyboard and a mouse or trackpad (acca.css .kh)
    hint: t => `<kbd class="kh" aria-hidden="true">${t}</kbd>`
  };
  window.Acca = { keys, today, missed, miss, unmiss, dropMissed, conf, addConf, crMarksOf, examMarksOf, secName, passed, setPassed, gloss, sound, DATA_V, GROUP, PAPERS, PAPER, isPaper, isMine, isBt, get, put, progress, saveProgress, bank, syllabus, mockWeight, mockPlan, mocks, addMock, replaceLastMock, MOCKS, RUN };
})();
