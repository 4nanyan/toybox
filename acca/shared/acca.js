// ACCA exam prep: what every ACCA page shares. The bank (the syllabus in acca/bt/data/outcomes.js and every part
// file listed in its meta.content), progress per part, the review filter and the mock history. Everything stays in
// this browser (localStorage), like the rest of Toybox.
(() => {
  'use strict';
  const E = window.AccaEngine;
  // The version of the ACCA data files: bump it with every change to acca/bt/data/ (the service worker keeps a
  // versioned file for good)
  const DATA_V = '2026-11-20.7';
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
  // C major pentatonic from C5 upwards (Hz), the notes the page sounds climb through
  const PENTA = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51, 1567.98, 1760, 2093];
  const sound = {
    on: () => prefs.sound,
    toggle() { prefs.sound = !prefs.sound; put(PREFS, prefs); if (prefs.sound) tone([660, 880], 0.06, 0.12); return prefs.sound; },
    pick(n) { if (prefs.sound && window.ToyboxCafe) { try { ToyboxCafe.tap(n || 1); } catch (e) {} } },
    correct() { tone([660, 880], 0.09, 0.245); },
    wrong() { tone([220], 0.07, 0.21); buzz(12); },
    learnt() { tone([660, 880, 1175], 0.09, 0.245); buzz(20); },
    done() { tone([523, 659, 784, 1047], 0.12, 0.245); },
    // The small things, all soft. A card of a lesson: one note of a major pentatonic scale that climbs as the deck
    // goes on (the learner hears the way through), a step lower when going back
    page(i, forward) {
      const now = Date.now(); if (now - lastPage < 70) return; lastPage = now;
      const k = Math.max(0, Math.min(PENTA.length - 1, i));
      tone([PENTA[k] * (forward === false ? 0.9439 : 1)], 0.05, 0.13);
    },
    flip(open) { tone(open ? [880, 1175] : [1175, 880], 0.045, 0.15); },
    step(k) { tone([PENTA[Math.min(PENTA.length - 1, 2 + k)]], 0.05, 0.15); },
    reveal() { tone([784, 988, 1175], 0.07, 0.2); },
    ui() { tone([660], 0.05, 0.13); },
    pressed() { tone([523], 0.05, 0.08); }
  };
  let lastPage = 0;
  window.Acca = { sound, DATA_V, GROUP, isBt, get, put, progress, saveProgress, bank, mockWeight, mockPlan, mocks, addMock, MOCKS, RUN };
})();
