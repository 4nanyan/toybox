// A bot plays the arcade on the real page: node arcade/tools/bot.js [pack] [--shots <dir>]
// For each difficulty it starts the pack's 1-minute mix and plays every word and every note on its beat through the
// game's own test hooks (window.toyboxArcade.test()): taps, wide notes, holds held to their end, fades followed lane
// by lane, doubles, flicks (the lane pressed, then the slide). A perfect run must end with no MISS and 1,000,000.
// Then, on NORMAL: flicks that are only tapped must be misses and nothing else; and one flick is played with a real
// pointer (pressed on its pad and moved up), to check the path a thumb takes.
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
  console.log(fails ? `${fails} FAILED` : 'all passed');
  process.exit(fails ? 1 : 0);
})();
