// ACCA exam prep: tap-to-define on the study pages. Once a page has drawn a lesson, a question or its answer, the
// paper's terms in it (acca/<paper>/data/glossary.js, plain-English definitions) become small buttons; a tap shows
// the term and its definition in a card at the foot of the screen, so a learner never leaves the page for a
// dictionary. Only the first time a term appears in a card, a question or an answer sheet is it marked (in a question
// only once it has been answered: a definition could give the answer away), never in the answers themselves (a grid's
// rows, a statement's lines: they are part of the question), and never
// inside a button, a link or a form control (an answer choice stays one tap target). The mock page does not load
// this file: there the screen is the exam's, with no help. When the app's language is Korean, the card also gives the
// Korean term and a short Korean explanation under the English one (owner, 2026-11-22: Korean only; the English term
// stays the one to learn, as the exam is in English).
(() => {
  'use strict';
  let byKey = null, re = null, pop = null, openBtn = null;
  const SKIP = 'button, a, input, label, select, textarea, svg, h1, h2, h3, .aq:not(.answered) .aq-stem, .ac-match, .ac-fill, .ac-opts, .ac-num, .lc-q, .gl, .gl-pop, .lc-term, .lc-goal, .lc-ref, .ac-key, .po-terms';
  const SCOPE = '.lc, .aq-stem, .answer-sheet';
  const seen = new WeakMap();
  const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  // The forms a term is found by: its words without a bracketed part, the bracketed part itself when it is an
  // abbreviation (Net realisable value (NRV)), and the plural of each
  function forms(t) {
    const out = [], m = /^(.*?)\s*\(([^)]+)\)\s*$/.exec(t);
    const base = (m ? m[1] : t).trim(), inner = m ? m[2].trim() : '';
    const abbr = /^[A-Z0-9&-]{2,8}$/.test(inner), symbol = inner && inner.length <= 3;
    // A one-word term with a qualifier (Surplus (excess supply), Power (Mendelow)) names one sense of an everyday
    // word: the word alone is not marked (a co-operative's surplus is not excess supply), only the qualifier when it
    // is the sense in words (excess supply)
    const narrowed = m && !abbr && !symbol && !/\s/.test(base);
    if (base && !narrowed) out.push(base);
    if (abbr) out.push(inner);
    if (narrowed && /^[a-z][a-z -]+$/.test(inner) && /\s/.test(inner)) out.push(inner);
    const more = [];
    out.forEach(f => {
      if (/^[A-Z0-9&-]+$/.test(f)) { more.push(f + 's'); return; }
      const w = f.split(' '), last = w[w.length - 1];
      if (/[^aeiou]y$/i.test(last)) more.push(w.slice(0, -1).concat(last.slice(0, -1) + 'ies').join(' '));
      else if (/(s|x|z|ch|sh)$/i.test(last)) more.push(f + 'es');
      else more.push(f + 's');
    });
    return out.concat(more);
  }

  function init(list) {
    if (!Array.isArray(list) || !list.length) return false;
    byKey = {};
    const all = [];
    list.forEach((e, i) => e.tap !== 0 && forms(e.t).forEach(f => { const k = f.toLowerCase(); if (!byKey[k]) { byKey[k] = i; all.push(f); } }));
    byKey.list = list;
    all.sort((a, b) => b.length - a.length);
    // A term is a whole word or phrase: not part of a longer word, and not joined to one by a hyphen
    re = new RegExp(`(?<![A-Za-z0-9-])(${all.map(escRe).join('|')})(?![A-Za-z0-9-])`, 'gi');
    return true;
  }

  // The app's language as the other pages choose it (shared/toybox.js): the one picked on Me, else the browser's
  function korean() {
    try { const s = localStorage.getItem('toybox-lang'); if (s) return s === 'ko'; } catch (e) {}
    return (navigator.languages || [navigator.language || '']).some((l, i, all) => /^ko\b/i.test(l) && all.slice(0, i).every(x => !/^(en|de|zh|ja)\b/i.test(x)));
  }
  // The Korean line of an entry, or '' (none written, or another language)
  function ko(e) { return e && e.kt && korean() ? e : null; }

  function scopeOf(node) { const el = node.nodeType === 1 ? node : node.parentElement; return (el && el.closest(SCOPE)) || document.body; }

  // Marks the terms in the text under root (the first time each appears in its scope)
  function mark(root) {
    if (!re || !root || (root.nodeType === 1 && root.closest(SKIP))) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: n => (!n.nodeValue.trim() || !n.parentElement || n.parentElement.closest(SKIP)) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(n => {
      const scope = scopeOf(n);
      let got = seen.get(scope);
      if (!got) { got = new Set(); seen.set(scope, got); }
      const text = n.nodeValue;
      re.lastIndex = 0;
      let m, last = 0, frag = null;
      while ((m = re.exec(text))) {
        const i = byKey[m[1].toLowerCase()];
        if (i == null || got.has(i)) continue;
        got.add(i);
        frag = frag || document.createDocumentFragment();
        frag.appendChild(document.createTextNode(text.slice(last, m.index)));
        // (an inline element of its own with the button role, not a button: a phrase wraps from one line to the next like
        // the text around it; and not a span, so no rule of the page's own for spans (a label's capitals) reaches it)
        const b = document.createElement('acca-term');
        b.setAttribute('role', 'button'); b.tabIndex = 0; b.className = 'gl'; b.dataset.gi = String(i); b.textContent = m[1];
        b.setAttribute('aria-haspopup', 'dialog'); b.setAttribute('aria-expanded', 'false');
        frag.appendChild(b);
        last = m.index + m[1].length;
      }
      if (!frag) return;
      frag.appendChild(document.createTextNode(text.slice(last)));
      // One inline wrapper in place of the text: in a grid or flex parent (a numbered step) the text stays one item;
      // not a span either (see the term above)
      const run = document.createElement('acca-run');
      run.className = 'gl-run'; run.appendChild(frag);
      n.parentNode.replaceChild(run, n);
    });
  }

  function close() {
    if (!pop || pop.hidden) return;
    pop.hidden = true;
    if (openBtn) { openBtn.setAttribute('aria-expanded', 'false'); openBtn = null; }
  }
  function show(btn) {
    const e = byKey.list[Number(btn.dataset.gi)];
    if (!e) return;
    if (!pop) {
      pop = document.createElement('div');
      pop.className = 'gl-pop'; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-labelledby', 'gl-t'); pop.hidden = true;
      pop.innerHTML = '<p class="gl-t" id="gl-t"></p><p class="gl-d"></p><p class="gl-ko" lang="ko" hidden><b></b> <span></span></p><button type="button" class="gl-x" aria-label="Close">×</button>';
      pop.querySelector('.gl-x').addEventListener('click', ev => { ev.stopPropagation(); close(); if (openBtn) openBtn.focus(); });
      document.body.appendChild(pop);
    }
    if (openBtn === btn && !pop.hidden) { close(); return; }
    if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
    pop.querySelector('.gl-t').textContent = e.t;
    pop.querySelector('.gl-d').textContent = e.d;
    const k = ko(e), kl = pop.querySelector('.gl-ko');
    kl.hidden = !k;
    if (k) { kl.querySelector('b').textContent = k.kt; kl.querySelector('span').textContent = k.kd || ''; }
    pop.hidden = false; openBtn = btn; btn.setAttribute('aria-expanded', 'true');
  }

  // One listener for every term button (capture: a tap on a term never also counts as a tap on the card under it)
  document.addEventListener('click', ev => {
    const b = ev.target.closest && ev.target.closest('.gl');
    if (b) { ev.preventDefault(); ev.stopPropagation(); show(b); return; }
    if (pop && !pop.hidden && !ev.target.closest('.gl-pop')) close();
  }, true);
  document.addEventListener('keydown', ev => {
    if (ev.key === 'Escape') close();
    else if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.classList && ev.target.classList.contains('gl')) { ev.preventDefault(); show(ev.target); }
  });

  // Watches a container: whatever the page draws in it is marked once drawn
  function watch(root) {
    if (!root || !re) return;
    mark(root);
    let queued = [], raf = 0;
    const flush = () => { raf = 0; const q = queued; queued = []; q.forEach(x => x && x.isConnected && mark(x)); };
    const mo = new MutationObserver(list => {
      list.forEach(r => r.addedNodes.forEach(n => {
        if (n.nodeType === 1 && !n.classList.contains('gl') && !n.classList.contains('gl-run')) queued.push(n);
        else if (n.nodeType === 3 && n.parentElement && !n.parentElement.closest('.gl')) queued.push(n.parentElement);
      }));
      if (queued.length && !raf) raf = requestAnimationFrame(flush);
    });
    mo.observe(root, { childList: true, subtree: true });
  }

  // The terms a part's lessons teach, with their definitions: the list under a part's heading
  function partList(pid) { return byKey ? byKey.list.filter(e => e.p === pid) : []; }

  window.AccaGloss = { init, mark, watch, partList, close, ko };
})();
