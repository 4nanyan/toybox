// ACCA exam prep: what every ACCA page shares. The bank (the syllabus in acca/bt/data/outcomes.js and every part
// file listed in its meta.content), progress per part, the review filter and the mock history. Everything stays in
// this browser (localStorage), like the rest of Toybox.
(() => {
  'use strict';
  const E = window.AccaEngine;
  // The version of the ACCA data files: bump it with every change to acca/bt/data/ (the service worker keeps a
  // versioned file for good)
  const DATA_V = '2026-11-19.1';
  const GROUP = 'acca-bt';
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
    BT.areas.forEach(a => a.parts.forEach(p => {
      part[p.id] = Object.assign({ area: a.id, has: !!D[p.id] }, p);
      p.outcomes.forEach(o => { outcome[o.id] = Object.assign({ area: a.id, part: p.id }, o); });
    }));
    const questions = [], mtq = [];
    Object.keys(D).forEach(pid => {
      if (!part[pid]) return;
      (D[pid].questions || []).filter(q => !q.off && E.live(q)).forEach(q => questions.push({ q, area: part[pid].area, part: pid }));
      (D[pid].mtq || []).filter(m => !m.off && E.live(m) && m.items.every(E.live)).forEach(m => mtq.push({ m, area: part[pid].area, part: pid }));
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
  // are, with as many marks and minutes as their share of the outcomes (the exam's 1 mark a 1.2 minutes)
  function mockPlan(b) {
    const X = b.BT.meta.exam, w = mockWeight(b), areas = Object.keys(w);
    const all = b.BT.areas.reduce((s, a) => s + a.parts.reduce((t, p) => t + p.outcomes.length, 0), 0) || 1;
    if (areas.length === b.BT.areas.length) return { full: true, otq2: X.otq2, otq1: X.otq1, mtq: X.mtq, minutes: X.minutes, weight: w };
    const share = areas.reduce((s, a) => s + w[a], 0) / all;
    const otq2 = Math.max(1, Math.round(X.otq2 * share)), otq1 = Math.max(1, Math.round(X.otq1 * share)), mtq = areas.length;
    const marks = otq2 * 2 + otq1 + mtq * X.mtqMarks;
    return { full: false, otq2, otq1, mtq, minutes: Math.round(X.minutes * marks / 100), weight: w };
  }
  const MOCKS = 'acca-bt-mocks-v1', RUN = 'acca-bt-mock-v1';
  const mocks = () => { const v = get(MOCKS); return Array.isArray(v) ? v : []; };
  function addMock(rec) { const a = mocks(); a.push(rec); put(MOCKS, a.slice(-50)); }

  window.Acca = { DATA_V, GROUP, isBt, get, put, progress, saveProgress, bank, mockWeight, mockPlan, mocks, addMock, MOCKS, RUN };
})();
