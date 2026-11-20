// ACCA exam prep: what every ACCA page shares. The bank (the syllabus in acca/bt/data/outcomes.js and every part
// file listed in its meta.content), progress per part, the review filter and the mock history. Everything stays in
// this browser (localStorage), like the rest of Toybox.
(() => {
  'use strict';
  const E = window.AccaEngine;
  // The version of the ACCA data files: bump it with every change to acca/bt/data/ (the service worker keeps a
  // versioned file for good)
  const DATA_V = '2026-11-20.19';
  // (the course id: shared/toybox.js counts the day's reviews per course)
  const GROUP = 'acca';
  const isBt = id => typeof id === 'string' && id.startsWith('acca-bt-');
  const get = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

  // Progress of a part, saved under its storage key: { mastered: [outcome ids], st: { outcome: [right, wrong] },
  // last: { outcome: question id last asked } }. mastered is the form every Toybox part saves (shared/toybox.js
  // and the backup read it)
  function progress(key) {
    const v = get(key);
    const o = v && typeof v === 'object' ? v : {};
    return { mastered: Array.isArray(o.mastered) ? o.mastered.filter(x => typeof x === 'string') : [], st: o.st && typeof o.st === 'object' ? o.st : {}, last: o.last && typeof o.last === 'object' ? o.last : {} };
  }
  const saveProgress = (key, p) => put(key, p);

  // The bank: the syllabus plus every part file with content. dataPath: the path to acca/bt/data/ from the page
  let bankP = null;
  function bank(dataPath, only) {
    if (bankP && !only) return bankP;
    const p = E.load(`${dataPath}outcomes.js?v=${DATA_V}`).then(() => {
      const BT = window.ACCA_BT, files = (BT.meta.content || []).filter(id => !only || only.includes(id));
      return Promise.all(files.map(id => E.load(`${dataPath}${id}.js?v=${DATA_V}`))).then(() => make(BT));
    });
    if (!only) bankP = p;
    return p;
  }
  function make(BT) {
    const D = window.ACCA_BT_DATA || {}, outcome = {}, part = {};
    // Outcomes outside the current syllabus (off) are left out everywhere; parts follow the order of their codes
    BT.areas.forEach(a => {
      a.parts.forEach(p => { p.outcomes = p.outcomes.filter(o => !o.off); });
      a.parts.sort((x, y) => (x.code || x.id).localeCompare(y.code || y.id, 'en', { numeric: true }));
    });
    BT.areas.forEach(a => a.parts.forEach(p => {
      part[p.id] = Object.assign({ area: a.id, has: !!D[p.id] }, p);
      p.outcomes.forEach(o => { outcome[o.id] = Object.assign({ area: a.id, part: p.id }, o); });
    }));
    const questions = [], mtq = [];
    Object.keys(D).forEach(pid => {
      if (!part[pid]) return;
      (D[pid].questions || []).filter(q => !q.off && outcome[q.o] && E.live(q)).forEach(q => questions.push({ q, area: part[pid].area, part: pid }));
      (D[pid].mtq || []).filter(m => !m.off && (m.o || []).every(o => outcome[o]) && E.live(m) && m.items.every(E.live)).forEach(m => mtq.push({ m, area: part[pid].area, part: pid }));
    });
    const lessons = {};
    Object.keys(D).forEach(pid => Object.assign(lessons, (D[pid] && D[pid].lessons) || {}));
    return { BT, outcome, part, questions, mtq, lessons };
  }
  // Areas whose parts all have content count for a mock; the weight of an area is its number of outcomes
  function mockWeight(b) {
    const w = {};
    b.BT.areas.forEach(a => { if (a.parts.length && a.parts.every(p => b.part[p.id].has)) w[a.id] = a.parts.reduce((s, p) => s + p.outcomes.length, 0); });
    return w;
  }
  // The plan of a mock: the exam itself once all six areas are in; before that a smaller paper over the areas that
  // are, each area counting for a sixth (the exam gives every area one multi-task question; the outcomes of the
  // areas not yet written are not known here), at the exam's pace (1 mark every 1.2 minutes)
  function mockPlan(b) {
    const X = b.BT.meta.exam, w = mockWeight(b), areas = Object.keys(w);
    if (areas.length === b.BT.areas.length) return { full: true, otq2: X.otq2, otq1: X.otq1, mtq: X.mtq, minutes: X.minutes, weight: w };
    const share = areas.length / b.BT.areas.length;
    const otq2 = Math.max(1, Math.round(X.otq2 * share)), otq1 = Math.max(1, Math.round(X.otq1 * share)), mtq = areas.length;
    const marks = otq2 * 2 + otq1 + mtq * X.mtqMarks;
    return { full: false, otq2, otq1, mtq, minutes: Math.round(X.minutes * marks / 100), weight: w };
  }
  const MOCKS = 'acca-bt-mocks-v1', RUN = 'acca-bt-mock-v1';
  const mocks = () => { const v = get(MOCKS); return Array.isArray(v) ? v : []; };
  function addMock(rec) { const a = mocks(); a.push(rec); put(MOCKS, a.slice(-50)); }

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
  window.Acca = { sound, DATA_V, GROUP, isBt, get, put, progress, saveProgress, bank, mockWeight, mockPlan, mocks, addMock, MOCKS, RUN };
})();
