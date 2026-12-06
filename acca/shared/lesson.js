// ACCA exam prep: a lesson as a deck of cards (acca/tools/FORMAT.md, "Lessons as a deck"). One idea per card, swiped
// or stepped with Next: the big idea, the key points, the picture (a model, a comparison, a process or a curve drawn
// in the page), the terms as flip cards (recall first, then read), the worked example one step per tap (the learner
// says the next step first), the traps as wrong -> right, the key points again from memory (their headings, each
// opening to its text: retrieval after the other cards have come between, the testing effect, Roediger and Karpicke
// 2006), and a quick check. An unfinished lesson opens at the card it was left on. Everything is drawn here: no
// images, no requests.
(() => {
  'use strict';
  const E = window.AccaEngine;
  const esc = E.esc, rich = E.rich;

  // ---------- Icons (24 x 24, stroke) ----------
  const P = {
    building: '<path d="M4 21V5l8-3 8 3v16"/><path d="M9 21v-5h6v5M8 8h.01M12 8h.01M16 8h.01M8 12h.01M12 12h.01M16 12h.01"/>',
    people: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.2c2.8.4 5 2.8 5 5.8"/>',
    stakeholders: '<circle cx="12" cy="12" r="2.5"/><circle cx="12" cy="4" r="1.8"/><circle cx="19" cy="15" r="1.8"/><circle cx="5" cy="15" r="1.8"/><path d="M12 6v3.5M17.4 14l-3.2-1.2M6.6 14l3.2-1.2"/>',
    scale: '<path d="M12 3v18M7 21h10M5 7h14"/><path d="M5 7l-3 6a3 3 0 0 0 6 0zM19 7l-3 6a3 3 0 0 0 6 0z"/>',
    law: '<path d="M14 4l6 6M12 6l6 6M10 8l4 4-6 6-4-4z"/><path d="M3 21h9"/>',
    shield: '<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/>',
    chart: '<path d="M4 20V4M4 20h16"/><path d="M7 15l4-4 3 3 5-6"/>',
    coins: '<ellipse cx="9" cy="7" rx="6" ry="3"/><path d="M3 7v4c0 1.7 2.7 3 6 3s6-1.3 6-3V7"/><path d="M9 14v3c0 1.7 2.7 3 6 3s6-1.3 6-3v-4c0-1.6-2.4-2.9-5.5-3"/>',
    factory: '<path d="M3 21V10l6 3V10l6 3V6l6-3v18z"/><path d="M7 17h2M12 17h2M17 17h2"/>',
    leaf: '<path d="M5 19c0-9 6-14 15-15-1 9-6 15-15 15z"/><path d="M5 19l8-8"/>',
    cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
    arrows: '<path d="M4 7h13l-3-3M20 17H7l3 3"/>',
    handshake: '<path d="M2 11l4-4 4 2 4-2 4 2 4 4"/><path d="M6 7v6l5 5c.8.8 2 .8 2.8 0l4.2-4.2V9"/><path d="M10 13l2 2"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/>',
    cycle: '<path d="M20 12a8 8 0 0 1-13.7 5.7M4 12a8 8 0 0 1 13.7-5.7"/><path d="M18 3v4h-4M6 21v-4h4"/>',
    flag: '<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>',
    bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 1 3.5 10.9c-.6.5-1 1.2-1 2V16h-5v-.1c0-.8-.4-1.5-1-2A6 6 0 0 1 12 3z"/>',
    warning: '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/>',
    money: '<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M6 9v.01M18 15v.01"/>',
    growth: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>'
  };
  const icon = (name, cls) => `<svg class="${cls || 'ic'}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name] || P.book}</svg>`;
  const ht = x => (typeof x === 'string' ? { h: '', t: x } : x || { h: '', t: '' });
  const hBlock = (x, cls) => { const v = ht(x); return `<div class="vx${cls ? ' ' + cls : ''}">${v.h ? `<b>${esc(v.h)}</b>` : ''}${v.t ? `<span>${rich(v.t)}</span>` : ''}</div>`; };

  // ---------- The pictures ----------
  const VIS = {
    matrix(v) {
      const c = v.cells;
      return `<div class="vis-matrix">
        <div class="vm-y"><span>${esc(v.y.high || 'High')}</span><b>${esc(v.y.label)}</b><span>${esc(v.y.low || 'Low')}</span></div>
        <div class="vm-grid">
          ${hBlock(c.tl, 'vm-cell tl')}${hBlock(c.tr, 'vm-cell tr')}${hBlock(c.bl, 'vm-cell bl')}${hBlock(c.br, 'vm-cell br')}
        </div>
        <div class="vm-x"><span>${esc(v.x.low || 'Low')}</span><b>${esc(v.x.label)}</b><span>${esc(v.x.high || 'High')}</span></div>
      </div>`;
    },
    forces(v) {
      // The force pressing in from above, the two from the sides onto the rivalry in the middle, the one from below
      const [top, left, right, bottom] = v.around;
      return `<div class="vis-forces">
        ${hBlock(top, 'vf')}<span class="vf-arrow" aria-hidden="true">↓</span>
        <div class="vf-mid">${hBlock(left, 'vf')}<span class="vf-arrow" aria-hidden="true">→</span>${hBlock(v.centre, 'vf centre')}<span class="vf-arrow" aria-hidden="true">←</span>${hBlock(right, 'vf')}</div>
        <span class="vf-arrow" aria-hidden="true">↑</span>${hBlock(bottom, 'vf')}
      </div>`;
    },
    chain(v) {
      return `<div class="vis-chain">
        <div class="vc-main">
          <div class="vc-support"><p class="vc-tag">Support activities</p>${v.support.map(s => hBlock(s, 'vc-s')).join('')}</div>
          <div class="vc-primary"><p class="vc-tag">Primary activities</p><div class="vc-row">${v.primary.map(s => hBlock(s, 'vc-p')).join('')}</div></div>
        </div>
        <div class="vc-end"><span>${esc(v.end || 'Margin')}</span></div>
      </div>`;
    },
    cycle(v) {
      const n = v.steps.length, R = 38;
      const nodes = v.steps.map((s, i) => {
        const a = -Math.PI / 2 + 2 * Math.PI * i / n;
        return `<span class="vy-node" style="left:${50 + R * Math.cos(a)}%;top:${50 + R * Math.sin(a)}%"><i>${i + 1}</i>${esc(ht(s).h)}</span>`;
      }).join('');
      return `<div class="vis-cycle"><div class="vy-ring">
        <svg viewBox="0 0 100 100" aria-hidden="true"><defs><marker id="vyh" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>
        <circle cx="50" cy="50" r="${R}" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3 3"/>
        ${v.steps.map((_, i) => { const a = -Math.PI / 2 + 2 * Math.PI * (i + 0.5) / n; const x = 50 + R * Math.cos(a), y = 50 + R * Math.sin(a), dx = -Math.sin(a), dy = Math.cos(a);
          return `<path d="M${(x - dx * 2).toFixed(1)} ${(y - dy * 2).toFixed(1)}L${(x + dx * 2).toFixed(1)} ${(y + dy * 2).toFixed(1)}" stroke="currentColor" stroke-width="1.2" marker-end="url(#vyh)"/>`; }).join('')}
        </svg>${nodes}</div>
        <ol class="vy-legend">${v.steps.map(s => `<li>${hBlock(s, 'vx')}</li>`).join('')}</ol></div>`;
    },
    flow(v) {
      return `<ol class="vis-flow">${v.steps.map((s, i) => `<li>${hBlock(s, 'vw-step')}${i < v.steps.length - 1 ? '<span class="vw-arrow" aria-hidden="true">↓</span>' : ''}</li>`).join('')}</ol>`;
    },
    compare(v) {
      // Three or more columns do not fit a phone as a table: each column becomes a card of its own
      if (v.cols.length >= 3) return `<div class="vis-cards">${v.cols.map((c, k) => `<section class="vk"><h3>${esc(c)}</h3><dl>${v.rows.map(r =>
        `<div><dt>${esc(r.h)}</dt><dd>${rich(r.cells[k])}</dd></div>`).join('')}</dl></section>`).join('')}</div>`;
      return `<div class="vis-compare"><table><thead><tr><th scope="col"></th>${v.cols.map(c => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead>
        <tbody>${v.rows.map(r => `<tr><th scope="row">${esc(r.h)}</th>${r.cells.map(c => `<td>${rich(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    },
    scale(v) {
      return `<div class="vis-scale">
        <div class="vs-bar">${(v.marks || []).map(m => `<span class="vs-mark${m.at < 25 ? ' at-l' : m.at > 75 ? ' at-r' : ''}" style="left:${Math.max(4, Math.min(96, m.at))}%"><i></i><em>${esc(m.h)}</em></span>`).join('')}</div>
        <div class="vs-ends">${hBlock(v.left, 'vs-end left')}${hBlock(v.right, 'vs-end right')}</div>
      </div>`;
    },
    curve(v) {
      // A 300 x 210 plot: axes from (40, 180) to (290, 20). Each shape is a fixed, recognisable curve
      const SH = {
        down: 'M60 40 C 120 90, 190 140, 280 165', up: 'M60 165 C 140 140, 210 90, 280 40', flat: 'M50 100 L 285 100',
        steepdown: 'M140 25 C 150 80, 160 130, 175 175', flatdown: 'M55 95 C 120 110, 200 125, 285 135',
        u: 'M60 50 C 110 160, 210 160, 280 50', mc: 'M60 120 C 100 175, 140 150, 170 132 S 240 40, 262 22', mrdown: 'M60 40 C 100 90, 140 140, 190 178',
        // (how a cost behaves as activity rises: fixed, variable from nothing, semi-variable from a fixed part, stepped)
        fixed: 'M40 112 L 285 112', variable: 'M40 180 L 280 40', semi: 'M40 132 L 280 52', stepped: 'M40 152 L 102 152 L 102 120 L 164 120 L 164 88 L 226 88 L 226 56 L 285 56'
      };
      const END = { down: [280, 165], up: [280, 40], flat: [285, 100], steepdown: [175, 175], flatdown: [285, 135], u: [280, 50], mc: [262, 22], mrdown: [190, 178],
        fixed: [285, 112], variable: [280, 40], semi: [280, 52], stepped: [285, 56] };
      const COL = ['var(--c)', '#c2410c', '#7c3aed', '#1f8a5b'];
      return `<figure class="vis-curve"><svg viewBox="0 0 300 210" role="img" aria-label="${esc(v.title)}">
        <path d="M40 15 L40 180 L292 180" fill="none" stroke="currentColor" stroke-width="1.5"/>
        <text x="12" y="20" class="vv-axis">${esc(v.y)}</text><text x="292" y="200" text-anchor="end" class="vv-axis">${esc(v.x)}</text>
        ${v.lines.map((l, i) => { const e = END[l.shape]; const lx = Math.min(e[0], 286), ly = Math.max(14, e[1] - 6);
          return `<path d="${SH[l.shape]}" fill="none" stroke="${COL[i % 4]}" stroke-width="3" stroke-linecap="round"/>
          <text x="${lx}" y="${ly}" text-anchor="end" fill="${COL[i % 4]}" class="vv-label">${esc(l.label)}</text>`; }).join('')}
      </svg>${v.note ? `<figcaption>${rich(v.note)}</figcaption>` : ''}</figure>`;
    },
    // A chart drawn from data (acca/shared/engine.js chartSvg), e.g. a scatter graph or a time series: its own kind
    // (line, scatter, bar) is in type
    chart(v) {
      const E = window.AccaEngine;
      return `<div class="vis-curve">${E && E.chartSvg ? E.chartSvg(Object.assign({}, v, { kind: v.type, title: '' })) : ''}${v.note ? `<p class="vis-note">${rich(v.note)}</p>` : ''}</div>`;
    }
  };
  const visualHtml = v => (v && VIS[v.kind] ? `<p class="lc-kicker">${icon('search', 'ic sm')} Picture it</p><h2 class="lc-title">${esc(v.title)}</h2>${VIS[v.kind](v)}` : '');

  // ---------- The deck ----------
  // render(box, { o (outcome), L (lesson), start ('visual' to open on the picture), action: { label, go } })
  function render(box, opts) {
    const o = opts.o, L = opts.L || {};
    const points = (L.points || []).map(ht);
    const cards = [];
    // (the first card: the outcome in a few words (cap), then in one sentence, then as the syllabus words it)
    cards.push({ k: 'idea', html: `<div class="lc-idea"><span class="lc-badge">${icon(L.icon || 'book', 'ic lg')}</span><p class="lc-ref">${esc(o.ref)}</p>
      ${L.cap ? `<h2 class="lc-head">${esc(L.cap)}</h2>` : ''}<p class="lc-tldr">${rich(L.tldr || o.text)}</p>
      <p class="lc-goal"><span>Syllabus</span>${esc(o.text)}</p></div>` });
    // Two points to a card on a phone; a tablet's card has room for more, by its height (4 upright, 3 lying down), so
    // it is not left half empty (a card that still runs over scrolls inside itself)
    // A lesson whose points carry a plain-English explanation (e: from zero, an everyday example, every term
    // explained; owner 2026-12-06) shows one point to a card on a phone, two on a tablet
    const W = window.innerWidth, H = window.innerHeight;
    const plain = points.some(p => p.e);
    const per = plain ? (W >= 600 && H >= 1000 ? 2 : 1) : W >= 600 && H >= 1000 ? 4 : W >= 600 && H >= 760 ? 3 : 2;
    for (let i = 0; i < points.length; i += per) {
      cards.push({ k: 'points', html: `<p class="lc-kicker">${icon('bulb', 'ic sm')} Key points</p><ol class="lc-points" start="${i + 1}">${points.slice(i, i + per).map((p, k) =>
        p.e
          // With its plain words (owner, 2026-12-06: easier to understand, now laid out cleanly): the idea told from an
          // everyday case first, full width, then the point itself to keep, in a tinted box
          ? `<li class="lc-pt-plain"><div class="lc-pt-head"><span class="lc-num">${i + k + 1}</span>${p.h ? `<h3>${esc(p.h)}</h3>` : ''}</div>
            <div class="lc-story">${String(p.e).split('\n').map(x => `<p>${rich(x)}</p>`).join('')}</div>
            <div class="lc-keep"><p class="lc-keep-k">${icon('bulb', 'ic sm')} In short</p><p>${rich(p.t)}</p></div></li>`
          : `<li><span class="lc-num">${i + k + 1}</span><div>${p.h ? `<h3>${esc(p.h)}</h3>` : ''}<p>${rich(p.t)}</p></div></li>`).join('')}</ol>` });
    }
    if (L.visual && VIS[L.visual.kind]) cards.push({ k: 'visual', html: visualHtml(L.visual) });
    if (L.terms && L.terms.length) cards.push({ k: 'terms', html: `<p class="lc-kicker">${icon('book', 'ic sm')} Terms</p><p class="lc-hint">Say what each means, then tap to check.</p>
      <div class="lc-terms">${L.terms.map(t => `<button type="button" class="lc-term" aria-expanded="false"><span class="ft">${esc(t.t)}</span><span class="bk">${esc(t.d)}</span></button>`).join('')}</div>` });
    if (L.example) cards.push({ k: 'example', html: `<p class="lc-kicker">${icon('search', 'ic sm')} Worked example</p><div class="lc-case">${esc(L.example.scenario)}</div>
      <ol class="lc-steps">${L.example.steps.map((s, i) => `<li${i ? ' hidden' : ''}>${esc(s)}</li>`).join('')}</ol>
      <p class="lc-answer" hidden>${icon('flag', 'ic sm')} ${esc(L.example.answer)}</p>
      <p class="lc-hint lc-predict">Say what the next step should be, then tap.</p>
      <button type="button" class="btn-soft lc-more">Next step</button>` });
    if (L.traps && L.traps.length) cards.push({ k: 'traps', html: `<p class="lc-kicker">${icon('warning', 'ic sm')} Watch out</p><ul class="lc-traps">${L.traps.map(t => typeof t === 'string'
      ? `<li><p class="lc-right">${rich(t)}</p></li>` : `<li><p class="lc-wrong"><span>Trap</span>${rich(t.wrong)}</p><p class="lc-right"><span>In fact</span>${rich(t.right)}</p></li>`).join('')}</ul>` });
    // From memory: the key points' headings, each opening to its text (said first, then checked); only points with
    // a heading can be asked this way, and at least two of them
    const cued = points.map((p, i) => ({ p, n: i + 1 })).filter(x => x.p.h && x.p.t);
    if (cued.length >= 2) cards.push({ k: 'recall', html: `<p class="lc-kicker">${icon('cycle', 'ic sm')} From memory</p><p class="lc-hint">Say each key point without looking, then tap to check.</p>
      <div class="lc-recall">${cued.map(x => `<button type="button" class="lc-rc" aria-expanded="false"><span class="lc-num">${x.n}</span><span class="rc-h">${esc(x.p.h)}</span><span class="rc-t">${rich(x.p.t)}</span></button>`).join('')}</div>` });
    const c = L.check;
    cards.push({ k: 'check', html: `${c ? `<p class="lc-kicker">${icon('target', 'ic sm')} Quick check</p><p class="lc-q">${esc(c.q)}</p>
      <div class="lc-opts">${c.options.map((x, i) => `<button type="button" class="ac-opt" data-i="${i}"><span class="ac-key" aria-hidden="true">${'ABC'[i]}</span><span class="ac-txt">${esc(x)}</span></button>`).join('')}</div>
      <p class="lc-why" hidden></p>` : `<p class="lc-kicker">${icon('target', 'ic sm')} Ready</p>`}
      <div class="lc-go">${opts.action ? `<button type="button" class="btn-solid" id="lc-action">${esc(opts.action.label)}</button>` : ''}</div>` });

    box.innerHTML = `<div class="deck" aria-roledescription="carousel" aria-label="Lesson ${esc(o.ref)}">
      <div class="deck-dots" role="tablist">${cards.map((_, i) => `<button type="button" role="tab" aria-label="Card ${i + 1} of ${cards.length}" data-to="${i}"></button>`).join('')}</div>
      <div class="deck-track" tabindex="0"><div class="deck-rail">${cards.map((x, i) => `<section class="lc card-${x.k}" aria-roledescription="slide" aria-label="${i + 1} of ${cards.length}"><div class="lc-in"><div class="lc-body">${x.html}</div></div></section>`).join('')}</div></div>
      <div class="deck-nav"><button type="button" class="btn-soft" id="deck-back">Back</button><button type="button" class="btn-solid" id="deck-next">Next</button></div>
      <p class="sr" aria-live="polite" id="deck-say"></p>
    </div>`;
    const track = box.querySelector('.deck-track'), dots = Array.from(box.querySelectorAll('.deck-dots button')), back = box.querySelector('#deck-back'), next = box.querySelector('#deck-next');
    const say = box.querySelector('#deck-say');
    // The cards sit on a rail moved by transform, not scrolled: the same in every browser (Safari's scroll snapping
    // ignored or undid the buttons' scrolling). No swipe (owner, 2026-11-20): selecting a word to look it up moved the
    // card; cards change by Next, Back, the dots and the arrow keys
    const rail = box.querySelector('.deck-rail'), secs = Array.from(rail.children);
    let cur = -1;
    // An unfinished lesson opens at the card it was left on (kept on this device, per paper: { outcome: [card,
    // cards] }); one read through to its last card starts from the top the next time. Not when the lesson is opened
    // at a named card (a look back from a question)
    const KEY = window.Acca && o.id && !opts.start ? `acca-${Acca.PAPER}-lesson-v1` : null;
    const kept = () => { const m = KEY && Acca.get(KEY); return m && typeof m === 'object' && !Array.isArray(m) ? m : {}; };
    const keep = i => { if (!KEY) return; const m = kept(); if (i > 0 && i < cards.length - 1) m[o.id] = [i, cards.length]; else delete m[o.id]; Acca.put(KEY, m); };
    const still = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    const place = (i, dx, anim) => {
      rail.style.transition = anim && !still() ? 'transform .32s cubic-bezier(.2,.8,.2,1)' : 'none';
      rail.style.transform = `translate3d(calc(${-i * 100}% + ${dx || 0}px), 0, 0)`;
    };
    const go = (i, smooth) => {
      i = Math.max(0, Math.min(cards.length - 1, i));
      place(i, 0, smooth !== false);
      mark(i);
    };
    function mark(i) {
      if (i === cur) return;
      // (a sound for each card turned, not for the first one shown)
      if (cur >= 0 && window.Acca && Acca.sound) Acca.sound.page();
      cur = i; keep(i);
      secs.forEach((sec, k) => { sec.setAttribute('aria-hidden', String(k !== i)); if (k === i) sec.removeAttribute('inert'); else sec.setAttribute('inert', ''); });
      dots.forEach((d, k) => { d.classList.toggle('on', k === i); d.classList.toggle('done', k < i); d.setAttribute('aria-selected', String(k === i)); });
      back.disabled = i === 0;
      next.hidden = i === cards.length - 1;
      say.textContent = `Card ${i + 1} of ${cards.length}`;
    }
    // Each card's height in pixels, from the room the track has: Safari does not always carry a height in % down a
    // chain of flex boxes, and then a card grows to its contents, is cut at the bottom and cannot scroll (owner's
    // iPhone, 2026-11-20). A pixel height holds in every browser
    const size = () => {
      const h = track.clientHeight; if (!h) return;
      rail.style.height = h + 'px';
      secs.forEach(sec => { const inn = sec.firstElementChild, b = inn.firstElementChild; inn.style.height = h + 'px'; b.style.height = (h - 2) + 'px'; });
    };
    new ResizeObserver(size).observe(track);
    window.addEventListener('resize', () => { size(); place(cur, 0, false); bodies.forEach(edges); });
    // (an edge fades only where more of the card is hidden behind it)
    const bodies = Array.from(box.querySelectorAll('.lc-body'));
    const edges = b => { const more = b.scrollHeight - b.clientHeight > 2; b.classList.toggle('more-up', more && b.scrollTop > 2); b.classList.toggle('more-down', more && b.scrollTop < b.scrollHeight - b.clientHeight - 2); };
    bodies.forEach(b => { b.addEventListener('scroll', () => edges(b), { passive: true }); new ResizeObserver(() => edges(b)).observe(b); });
    // (a step shown, a term flipped or a check answered can make a card longer)
    box.addEventListener('click', () => requestAnimationFrame(() => bodies.forEach(edges)));
    // (a browser that still scrolls the box sideways, e.g. to show a text selection, is put back at once)
    track.addEventListener('scroll', () => { if (track.scrollLeft) track.scrollLeft = 0; }, { passive: true });
    back.onclick = () => go(cur - 1); next.onclick = () => go(cur + 1);
    dots.forEach(d => { d.onclick = () => go(Number(d.dataset.to)); });
    // Keys (the page that shows the deck passes them on: key(e) returns true for a key used). → and ← turn a card,
    // Enter or Space does the next thing on it (the example's next step, then the next card, on the last card its
    // action), ↓ and ↑ scroll a long card, 1 to 9 open the terms or points of a card in turn, and A to C (or 1 to 3)
    // answer the quick check
    const K = window.Acca && Acca.keys;
    const key = e => {
      if (!box.isConnected || !K || !K.free(e, box)) return false;
      const sec = secs[cur], body = sec && sec.querySelector('.lc-body'), kind = cards[cur] && cards[cur].k;
      const press = el => { if (!el || el.disabled || el.hidden) return false; el.click(); return true; };
      if (e.key === 'ArrowRight' || e.key === 'PageDown') { go(cur + 1); return true; }
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') { go(cur - 1); return true; }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { if (body) body.scrollBy({ top: (e.key === 'ArrowDown' ? 1 : -1) * 80, behavior: still() ? 'auto' : 'smooth' }); return true; }
      if ((e.key === 'Enter' || e.key === ' ') && !e.shiftKey && !K.onControl()) {
        if (kind === 'example') { const m = sec.querySelector('.lc-more'); if (m && !m.hidden) return press(m); }
        if (cur < cards.length - 1) { go(cur + 1); return true; }
        return press(box.querySelector('#lc-action'));
      }
      const n = K.pick(e);
      if (n < 0) return false;
      if (kind === 'check') return press(sec.querySelectorAll('.lc-opts .ac-opt')[n]);
      if (kind === 'terms' || kind === 'recall') return /^(Digit|Numpad)/.test(e.code) && press(sec.querySelectorAll('.lc-term, .lc-rc')[n]);
      return false;
    };
    back.innerHTML = `Back${K ? K.hint('←') : ''}`; next.innerHTML = `Next${K ? K.hint('→') : ''}`;
    back.setAttribute('aria-keyshortcuts', 'ArrowLeft'); next.setAttribute('aria-keyshortcuts', 'ArrowRight');
    box.querySelectorAll('.lc-term, .lc-rc').forEach(b => { b.onclick = () => { const on = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', String(on)); if ((window.Acca && Acca.sound)) Acca.sound.flip(); }; });
    const more = box.querySelector('.lc-more');
    if (more) more.onclick = () => {
      const hid = box.querySelector('.lc-steps li[hidden]');
      if (hid) { hid.hidden = false; if ((window.Acca && Acca.sound)) Acca.sound.step(); if (!box.querySelector('.lc-steps li[hidden]')) more.textContent = 'Show the answer'; return; }
      box.querySelector('.lc-answer').hidden = false; more.hidden = true; box.querySelector('.lc-predict').hidden = true; if ((window.Acca && Acca.sound)) Acca.sound.reveal();
    };
    if (c) {
      const why = box.querySelector('.lc-why');
      box.querySelectorAll('.lc-opts .ac-opt').forEach(b => { b.onclick = () => {
        if (b.disabled) return;
        const i = Number(b.dataset.i), ok = i === c.answer;
        box.querySelectorAll('.lc-opts .ac-opt').forEach(x => { x.disabled = true; const k = Number(x.dataset.i); if (k === c.answer) x.classList.add('right'); else if (k === i) x.classList.add('wrong'); });
        if (window.Acca && Acca.sound) { if (ok) Acca.sound.correct(); else Acca.sound.wrong(); }
        why.hidden = false; why.className = 'lc-why ' + (ok ? 'good' : 'bad');
        why.innerHTML = `<b>${ok ? 'Right.' : 'Not quite.'}</b> ${esc(c.why)}`;
        dots[dots.length - 1].classList.add('done');
      }; });
    }
    const act = box.querySelector('#lc-action');
    if (act) act.onclick = opts.action.go;
    const was = kept()[o.id];
    const startAt = opts.start === 'visual' ? cards.findIndex(x => x.k === 'visual') : Array.isArray(was) && was[1] === cards.length && was[0] > 0 && was[0] < cards.length ? was[0] : 0;
    size();
    requestAnimationFrame(() => go(startAt > 0 ? startAt : 0, false));
    return { go, key };
  }

  window.AccaLesson = { render, icon, ICONS: Object.keys(P) };
})();
