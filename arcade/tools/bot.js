// A bot plays the arcade on the real page: node arcade/tools/bot.js [pack] [--shots <dir>]
// For each difficulty it starts the pack's 1-minute mix and plays every word and every note on its beat through the
// game's own test hooks (window.toyboxArcade.test()): taps, wide notes, holds held to their end, fades followed lane
// by lane, doubles, flicks (the lane pressed, then the slide). A perfect run must end with no MISS and 1,000,000.
// Then, on NORMAL: flicks that are only tapped must be misses and nothing else; and one flick is played with a real
// pointer (pressed on its pad and moved up), to check the path a thumb takes.
// Then the hand (packs.js: the four answers stay from word to word): every word of a stage dealt exactly once,
// four different words on the pads, three of them unchanged from one card to the next, the place asked not to be
// foreseen; and the sorting of a press where a note runs into a word (game.js, sortTap).
// And the picture of a flick: drawn just before the line, it must show the same white bar as a tap in the same rows
// (the bar is what tells the moment; a flick drawn without one was pressed late, 2026-11-25).
// The four rounds run side by side, in real time (the game follows the audio clock): about 80 seconds.
// Needs Playwright; no server (acca/tools/tests/site.js serves the repository to the browser).
'use strict';
const path = require('path');
const { open, ORIGIN } = require(path.join(__dirname, '..', '..', 'acca', 'tools', 'tests', 'site.js'));
const PACK = process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : 'hsk1';
const SHOTS = process.argv.includes('--shots') ? process.argv[process.argv.indexOf('--shots') + 1] : '';
let fails = 0;
const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };

// In the page: start the mix and play it. how: 'perfect' | 'tapflicks' (flicks only tapped) | 'pointer' (the first
// flick is left to the test's own pointer, the rest played by the hooks)
async function play(page, diff, how) {
  return page.evaluate(([pack, diff, how]) => new Promise((resolve, reject) => {
    const ARC = window.ARC, T = () => window.toyboxArcade.test();
    let c = null, t = null;
    ARC.packs.COURSES.forEach(x => x.tracks.forEach(y => { if (y.id === pack) { c = x; t = y; } }));
    if (!t) return reject(new Error('no pack ' + pack));
    const seen = {}, held = [], last = { state: null };
    let ni = 0, started = false, first = how === 'pointer' ? -1 : -2, t0 = performance.now();
    window.__flickAt = null;
    Promise.resolve(ARC.game.start({ c, t, diff, mode: 'mix' })).catch(reject);
    const tick = () => {
      const st = window.toyboxArcade.state(), h = T();
      if (!st || !st.on) { if (started) return resolve(last.state); if (performance.now() - t0 > 30000) return reject(new Error('the round never started')); return requestAnimationFrame(tick); }
      if (!st.live) return requestAnimationFrame(tick);
      started = true; last.state = Object.assign({}, st, { types: seen });
      const chart = h.chart(), now = h.now();
      // The word at the line: its lane, on its beat (EASY: the choice is made the same way, on the beat)
      const card = h.card();
      if (card && card.shown && now >= h.timeOf(card.beat) - 0.004 && !card.done) h.tap(card.lane, 0, card.beat);
      for (; ni < chart.notes.length; ni++) {
        const n = chart.notes[ni], at = h.timeOf(n.beat);
        if (now < at - 0.004) break;
        seen[n.type] = (seen[n.type] || 0) + 1;
        const lane = n.type === 'wide' ? n.deck * 2 : n.lane;
        if (n.type === 'flick') {
          if (first === -1) { first = ni; window.__flickAt = { lane, at, id: ni }; continue; }   // left to the pointer
          if (how === 'tapflicks') h.tap(lane, 0, n.beat); else h.flick(lane, 0, n.beat);
        } else if (n.len > 0) {
          h.down(lane, at);
          const path = n.path || [n.lane];
          held.push({ n, path, seg: 0, lane: path[0] });
        } else h.tap(lane, 0, n.beat);
      }
      // Long notes in the hand: a fade moves to its next lane just before the bend; everything is let go at its end
      for (let i = held.length - 1; i >= 0; i--) {
        const x = held[i], n = x.n, end = h.timeOf(n.beat + n.len);
        if (x.seg + 1 < x.path.length && now >= h.timeOf(n.beat + x.seg + 1) - 0.05) { const to = x.path[x.seg + 1]; h.down(to, now); h.up(x.lane, now); x.lane = to; x.seg++; }
        if (now >= end + 0.004) { h.up(x.lane, end + 0.004); held.splice(i, 1); }
      }
      if (st.over) { last.state = Object.assign({}, window.toyboxArcade.state(), { types: seen }); return setTimeout(() => resolve(last.state), 300); }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }), [PACK, diff, how]);
}

async function session() {
  // (the coach's two steps are done; the one-line hints are still to come, so they are drawn once here)
  const s = await open({ storage: { 'toybox-lang': 'en', 'arcade-coach-v1': { tap: 1, word: 1 } }, context: { viewport: { width: 390, height: 844 }, hasTouch: false } });
  await s.page.goto(ORIGIN + '/toybox/arcade/'); await s.page.waitForFunction(() => window.toyboxArcade && window.ARC && window.ARC.game, null, { timeout: 30000 });
  // (a gesture, so the page may make sound)
  await s.page.mouse.click(5, 5);
  return s;
}

(async () => {
  const DIFFS = ['EASY', 'NORMAL', 'HARD', 'EXTREME'];
  // 1. A perfect run of each difficulty, side by side
  const runs = await Promise.all(DIFFS.map(async diff => {
    const s = await session();
    try {
      const st = await play(s.page, diff, 'perfect');
      if (SHOTS) await s.page.screenshot({ path: path.join(SHOTS, `bot-${diff}.png`) });
      return { diff, st, errors: s.errors.slice() };
    } catch (e) { return { diff, st: null, errors: [String(e && e.message || e)].concat(s.errors) }; } finally { await s.browser.close(); }
  }));
  for (const { diff, st, errors } of runs) {
    if (!st) { ok(false, `${diff}: ${errors.slice(0, 2).join(' | ')}`); continue; }
    const kinds = Object.entries(st.types).map(([k, v]) => `${k} ${v}`).join(', ');
    ok(st.counts.MISS === 0 && st.score === 1000000 && st.wRight === st.words && !st.failed, `${diff}: a perfect run, ${st.words} words, ${st.judged} judgements, score ${st.score}, ${st.counts.MISS} misses (${kinds})`);
    ok(errors.length === 0, `${diff}: no errors ${errors.slice(0, 2).join(' | ')}`);
    if (diff !== 'EASY') ok((st.types.flick || 0) > 0, `${diff}: the mix has flicks (${st.types.flick || 0})`);
  }
  // 2. Flicks only tapped are misses, and the only ones; 3. a flick by a real pointer
  const [a, b] = await Promise.all([
    (async () => { const s = await session(); try { return { st: await play(s.page, 'NORMAL', 'tapflicks'), errors: s.errors.slice() }; } finally { await s.browser.close(); } })(),
    (async () => {
      const s = await session();
      try {
        const done = play(s.page, 'NORMAL', 'pointer');
        // The first flick: press its pad a moment before its beat, move up, let go
        await s.page.waitForFunction(() => window.__flickAt, null, { timeout: 70000, polling: 'raf' });
        const f = await s.page.evaluate(() => { const x = window.__flickAt, pad = document.querySelector(`.rd-pad[data-lane="${x.lane}"]`).getBoundingClientRect(); return { x: pad.left + pad.width / 2, y: pad.top + pad.height / 2, id: x.id }; });
        await s.page.mouse.move(f.x, f.y); await s.page.mouse.down(); await s.page.mouse.move(f.x, f.y - 20, { steps: 2 });
        const before = await s.page.evaluate(i => window.toyboxArcade.test().session().v.ns[i], f.id);
        await s.page.mouse.move(f.x, f.y - 44, { steps: 2 }); await s.page.mouse.up();
        const after = await s.page.evaluate(i => window.toyboxArcade.test().session().v.ns[i], f.id);
        return { st: await done, before, after, errors: s.errors.slice() };
      } finally { await s.browser.close(); }
    })()
  ]);
  ok(a.st.counts.MISS === (a.st.types.flick || 0) && a.st.counts.MISS > 0 && a.st.wRight === a.st.words, `NORMAL, flicks only tapped: ${a.st.counts.MISS} misses for ${a.st.types.flick || 0} flicks, every word still right`);
  ok(b.before === 0 && b.after === 1, `NORMAL, a flick by pointer: not hit after 20 px (state ${b.before}), hit once the pointer is 44 px up (state ${b.after})`);
  ok(b.st.counts.MISS === 0, `NORMAL, the rest of that run: ${b.st.counts.MISS} misses`);
  ok(a.errors.length + b.errors.length === 0, 'no errors in those runs ' + a.errors.concat(b.errors).slice(0, 2).join(' | '));
  // 4. The hand: a stage of the pack dealt 60 times
  {
    const s = await session();
    try {
      const h = await s.page.evaluate(async pack => {
        const ARC = window.ARC, P = ARC.packs;
        let c = null, t = null;
        P.COURSES.forEach(x => x.tracks.forEach(y => { if (y.id === pack) { c = x; t = y; } }));
        const pk = await P.load(c, t), sg = pk.stages[0], out = { hand: false, runs: 0, total: sg.size, once: true, four: true, three: true, fresh: true, clash: false, lanes: [0, 0, 0, 0], oldest: 0, cards: 0, decoys: 0 };
        for (let run = 0; run < 60; run++) {
          const d = P.deck(pk, { mode: 'stage', stage: sg.n }), seen = new Set(), born = [0, 0, 0, 0];
          out.hand = d.hand; out.runs++;
          // (a pack whose answers cannot stay, kana or tones: its deck is the plain one)
          if (!d.hand) { out.kind = t.kind; break; }
          let prev = null, k = 0;
          for (let card = d.next(); card; card = d.next(), k++) {
            if (seen.has(card.idx) || card.opts[card.lane] !== card.right) out.once = false;
            seen.add(card.idx);
            if (new Set(card.opts).size !== 4 || card.opts.some(o => !o)) out.four = false;
            if (prev) {
              const same = card.opts.filter((o, i) => o === prev.opts[i]).length;
              if (same !== 3 || card.opts[prev.lane] === prev.opts[prev.lane]) out.three = false;
              if (card.fresh.length !== 1 || card.fresh[0] !== prev.lane) out.fresh = false;
              born[prev.lane] = k;
            }
            // (how often the place asked is the one that has waited longest: by lot it is about one time in four)
            if (k >= 4 && born[card.lane] === Math.min(...born) && born.filter(b => b === born[card.lane]).length === 1) out.oldest++;
            if (k >= 4) out.cards++;
            out.lanes[card.lane]++;
            prev = card;
          }
          if (seen.size !== sg.size) out.once = false;
        }
        return out;
      }, PACK);
      const n = h.lanes.reduce((a, b) => a + b, 0), share = h.lanes.map(x => x / n);
      if (!h.hand) ok(!['words', 'zh'].includes(h.kind), `${PACK} (${h.kind}): not a word pack, so no hand: four new answers with every card`);
      else {
      ok(h.hand, `${PACK}: a word pack deals a hand`);
      ok(h.once, `the hand: every one of the stage's ${h.total} words asked exactly once, the word asked is on the pad named (${h.runs} runs)`);
      ok(h.four && h.three && h.fresh, 'the hand: four different words on the pads, three stay from one card to the next, the place asked takes a new word');
      ok(share.every(x => x > 0.2 && x < 0.3), `the hand: each lane is asked about a quarter of the time (${share.map(x => (100 * x).toFixed(1) + '%').join(' ')})`);
      ok(h.oldest / h.cards < 0.4, `the hand: the word that has waited longest is asked ${(100 * h.oldest / h.cards).toFixed(0)}% of the time (by lot: a quarter; always: 100%)`);
      }
      ok(s.errors.length === 0, 'the hand: no errors ' + s.errors.slice(0, 2).join(' | '));
    } finally { await s.browser.close(); }
  }
  // 5. A note half a beat before a word: a press between the two goes to the nearer one. Played on the first stage
  // of the pack whose first word has such a note (most have: the tune leads into every word; a long note there
  // takes its place), with every hint seen, so the first word is on the pads from the start
  {
    const s = await open({ storage: { 'toybox-lang': 'en', 'arcade-coach-v1': { tap: 1, word: 1, lane: 1, hold: 1, double: 1, fade: 1, flick: 1 } }, context: { viewport: { width: 390, height: 844 }, hasTouch: false } });
    try {
      await s.page.goto(ORIGIN + '/toybox/arcade/'); await s.page.waitForFunction(() => window.toyboxArcade && window.ARC && window.ARC.game, null, { timeout: 30000 });
      await s.page.mouse.click(5, 5);
      const r = await s.page.evaluate(([pack]) => new Promise((resolve, reject) => {
        const ARC = window.ARC, T = () => window.toyboxArcade.test();
        let c = null, t = null;
        ARC.packs.COURSES.forEach(x => x.tracks.forEach(y => { if (y.id === pack) { c = x; t = y; } }));
        const sg = ARC.packs.stages(c, t).find(x => {
          const song = ARC.song.build({ trackId: t.id, stage: x.n, words: x.size, diff: 'NORMAL', bpmSlot: t.bpm, phrased: ARC.packs.handKind(t.kind) }), g = song.gates[0];
          return !!g && ARC.chart.build(song).notes.some(n => Math.abs(n.beat - (g.beat - 0.5)) < 1e-6);
        });
        if (!sg) return resolve({ none: true });
        Promise.resolve(ARC.game.start({ c, t, diff: 'NORMAL', stage: sg.n })).catch(reject);
        const t0 = performance.now();
        const tick = () => {
          const st = window.toyboxArcade.state();
          if (!st || !st.on || !st.live) { if (performance.now() - t0 > 30000) return reject(new Error('the round never started')); return requestAnimationFrame(tick); }
          const h = T(), ch = h.chart(), card = h.card();
          const g = ch.gates[0], lead = ch.notes.find(n => Math.abs(n.beat - (g.beat - 0.5)) < 1e-6);
          if (!lead || !card) return resolve({ none: true });
          const gt = h.timeOf(g.beat), nt = h.timeOf(lead.beat), other = (lead.lane + 2) % 4, win = ch.win[2] / 1000;
          resolve({ half: gt - nt, win,
            nearNote: h.sort(lead.lane, nt + 0.04).kind, nearGate: h.sort(lead.lane, gt - 0.04).kind, otherLane: h.sort(other, gt - win + 0.01).kind,
            onNote: h.sort(lead.lane, nt).kind, afterGate: h.sort(lead.lane, gt + 0.03).kind, type: lead.type });
        };
        requestAnimationFrame(tick);
      }), [PACK]);
      if (r.none) ok(false, 'no stage of the pack has a note half a beat before its first word on NORMAL');
      else {
        const note = r.type === 'flick' ? 'flick' : 'hit';
        ok(r.onNote === note && r.nearNote === note, `a press on the note before a word, or just after it, is the note's (${r.onNote}, ${r.nearNote}; half a beat is ${Math.round(r.half * 1000)} ms, the window ${Math.round(r.win * 1000)} ms)`);
        ok(r.nearGate === 'answer' && r.afterGate === 'answer', `a press nearer to the word, or after its beat, is the answer (${r.nearGate}, ${r.afterGate})`);
        ok(r.otherLane === 'answer', `an early press in another lane is the answer (${r.otherLane})`);
      }
    } finally { await s.browser.close(); }
  }
  // 6. The bar that tells the moment: a tap and a flick drawn just before the line, read row by row in the note's
  // own width (white: the tube's core). Lengths in CSS px at the note's size on the line, from the note's place
  {
    const s = await open({ storage: { 'toybox-lang': 'en', 'arcade-coach-v1': { tap: 1, word: 1 } }, context: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: false } });
    try {
      await s.page.goto(ORIGIN + '/toybox/arcade/'); await s.page.waitForFunction(() => window.toyboxArcade && window.ARC && window.ARC.game, null, { timeout: 30000 });
      await s.page.mouse.click(5, 5);
      await s.page.evaluate(pack => { const ARC = window.ARC; let c, t; ARC.packs.COURSES.forEach(x => x.tracks.forEach(y => { if (y.id === pack) { c = x; t = y; } })); ARC.game.start({ c, t, diff: 'NORMAL', mode: 'mix' }); }, PACK);
      await s.page.waitForFunction(() => { const st = window.toyboxArcade.state(); return st && st.on && st.live; }, null, { timeout: 30000 });
      const bar = {};
      for (const type of ['tap', 'flick']) {
        bar[type] = await s.page.evaluate(type => {
          const ARC = window.ARC, h = window.toyboxArcade.test(), R = h.session(), notes = R.chart.notes, U = 0.12;
          h.manual(true);
          const n = notes.find((x, k) => x.type === type && k > 4 && notes.every((m, j) => j === k || m.lane !== x.lane || Math.abs(m.beat - x.beat) > 1.5) && R.chart.gates.every(g => Math.abs(g.beat - x.beat) > 1.5));
          if (!n) return null;
          R.v.beat = n.beat - U * R.chart.travel; R.v.now = performance.now(); ARC.field.frame(R.v);
          const c = document.getElementById('rd-fx'), k0 = c.width / c.clientWidth, P = ARC.field.project(n.lane + 0.5, U), A = ARC.field.project(n.lane, U), B = ARC.field.project(n.lane + 1, U);
          const sc = P.s, k = k0 * sc, nw = (B.x - A.x) / sc - 10, x0 = Math.round((P.x - nw * sc / 2) * k0), x1 = Math.round((P.x + nw * sc / 2) * k0), y0 = Math.round((P.y - 70 * sc) * k0), y1 = Math.round((P.y + 30 * sc) * k0);
          const d = c.getContext('2d').getImageData(x0, y0, x1 - x0, y1 - y0).data, W = x1 - x0, H = y1 - y0, rows = [];
          for (let y = 0; y < H; y++) { let white = 0; for (let x = 0; x < W; x++) { const o = (y * W + x) * 4; if (d[o + 3] > 200 && d[o] > 215 && d[o + 1] > 215 && d[o + 2] > 215) white++; } rows.push(white / W); }
          const band = rows.map((f, y) => (f >= 0.8 ? (y0 + y) / k - P.y / sc : null)).filter(v => v !== null);
          return band.length ? [band[0], band[band.length - 1]] : [];
        }, type);
      }
      const t = bar.tap, f = bar.flick, px = v => v.toFixed(1);
      if (!t || !f) ok(false, 'no tap or no flick standing alone in the NORMAL mix to read');
      else {
        ok(t.length === 2 && Math.abs((t[0] + t[1]) / 2) <= 1, `a tap's bar lies on its place (white across 80% of the note from ${t.length ? px(t[0]) + ' to ' + px(t[1]) : 'nowhere'} px)`);
        ok(f.length === 2 && t.length === 2 && Math.abs(f[0] - t[0]) <= 1 && Math.abs(f[1] - t[1]) <= 1, `a flick shows the same bar in the same rows (${f.length ? px(f[0]) + ' to ' + px(f[1]) : 'nowhere'} px)`);
      }
      ok(s.errors.length === 0, 'the bar: no errors ' + s.errors.slice(0, 2).join(' | '));
    } finally { await s.browser.close(); }
  }
  console.log(fails ? `${fails} FAILED` : 'all passed');
  process.exit(fails ? 1 : 0);
})();
