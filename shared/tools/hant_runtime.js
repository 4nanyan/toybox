// The zh-Hant page language reuses the zh-Hans texts: this script converts, in place, every text node and the
// aria-label, title, placeholder and alt attributes whose nearest [lang] is zh-Hant, and keeps doing so as the apps
// re-render (a MutationObserver). Text that carries its own lang (the language being taught: ja, zh-CN, ko...) is
// never touched, nor is anything inside translate="no" (e.g. Traditional forms shown as taught text). Nothing runs
// unless the page itself (<html lang>) is zh-Hant. Switching the page to another language puts the original texts back.
// window.ToyboxHant.convert(text) converts one string; ToyboxHant.lang(id) maps a page language to its data language.
(() => {
  if (window.ToyboxHant) return;
  /* DATA */
  const C = new Map(), P = new Map();
  const cs = Array.from(CHARS);
  for (let i = 0; i < cs.length; i += 2) C.set(cs[i], cs[i + 1]);
  let LONGEST = 1;
  for (const pair of PHRASES ? PHRASES.split('|') : []) {
    const n = pair.length / 2;
    P.set(pair.slice(0, n), pair.slice(n));
    if (n > LONGEST) LONGEST = n;
  }
  // Same steps as OpenCC: the longest phrase first, else one character
  function plain(text) {
    let out = '', i = 0, changed = false;
    while (i < text.length) {
      let hit = false;
      for (let n = Math.min(LONGEST, text.length - i); n >= 2; n--) {
        const v = P.get(text.substr(i, n));
        if (v !== undefined) { out += v; i += n; hit = changed = true; break; }
      }
      if (hit) continue;
      const cp = text.codePointAt(i), ch = String.fromCodePoint(cp), v = C.get(ch);
      if (v !== undefined) { out += v; changed = true; } else out += ch;
      i += ch.length;
    }
    return taiwan(changed ? out : text);
  }
  // Taiwan words, after the characters (the way OpenCC's s2twp adds TWPhrases): mainland words that read oddly in
  // Taiwan take the Taiwan word (計程車, 軟體, 螢幕...), longest key first; the keys are the converted Traditional text.
  const TW = new Map(), TW_FIRST = new Set();
  let TW_LONGEST = 1;
  for (const pair of TW_WORDS ? TW_WORDS.split('|') : []) {
    const [k, v] = pair.split('>');
    TW.set(k, v);
    TW_FIRST.add(k[0]);
    if (k.length > TW_LONGEST) TW_LONGEST = k.length;
  }
  function taiwan(text) {
    let out = '', i = 0, last = 0;
    while (i < text.length) {
      if (TW_FIRST.has(text[i])) {
        let n = Math.min(TW_LONGEST, text.length - i);
        for (; n >= 2; n--) {
          const v = TW.get(text.substr(i, n));
          if (v !== undefined) { out += text.slice(last, i) + v; i += n; last = i; break; }
        }
        if (n >= 2) continue;
      }
      i++;
    }
    return last ? out + text.slice(last) : text;
  }
  // Japanese written inside Chinese text (the course notes quote 学生です): a run of Han characters right next to
  // kana stays as written when it is a kanji word of the Japanese course (JA_WORDS: 学生 会社 来 静...); Chinese words
  // next to kana (看起来像い形) still convert. Same rule as pieces() in shared/tools/build_hant.py.
  const JA_SET = new Set(JA_WORDS ? JA_WORDS.split('|') : []);
  const KANA = /[\u3041-\u30ff]/;
  const HAN_WORD = /[\u3400-\u9fff\uf900-\ufaff\u3005\u3007\u{20000}-\u{3ffff}]+/gu;
  function convert(text) {
    if (typeof text !== 'string' || !text) return text;
    if (!KANA.test(text)) return plain(text);
    let out = '', last = 0;
    for (const m of text.matchAll(HAN_WORD)) {
      const a = m.index, b = a + m[0].length;
      if (JA_SET.has(m[0]) && (KANA.test(text[a - 1] || '') || KANA.test(text[b] || ''))) {
        out += plain(text.slice(last, a)) + m[0];
        last = b;
      }
    }
    return last ? out + plain(text.slice(last)) : plain(text);
  }

  const ATTRS = ['aria-label', 'title', 'placeholder', 'alt'];
  const SKIP = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'NOSCRIPT']);
  const isHant = el => {
    const at = el && el.closest('[lang]');
    return !!at && /^zh-hant/i.test(at.getAttribute('lang')) && !el.closest('[translate="no"]');
  };
  // What was converted, so it can be put back: node -> [original, converted]
  const textDone = new Map(), attrDone = new Map();

  function doText(node) {
    const el = node.parentElement;
    if (!el || SKIP.has(el.tagName)) return;
    const was = textDone.get(node);
    if (was && node.data === was[1]) return;
    if (!isHant(el)) { if (was) textDone.delete(node); return; }
    const next = convert(node.data);
    if (next !== node.data) { textDone.set(node, [node.data, next]); node.data = next; }
  }
  function doAttrs(el) {
    if (!el.hasAttribute || !ATTRS.some(a => el.hasAttribute(a))) return;
    const hant = isHant(el);
    let done = attrDone.get(el);
    for (const a of ATTRS) {
      if (!el.hasAttribute(a)) continue;
      const cur = el.getAttribute(a), was = done && done[a];
      if (was && cur === was[1]) continue;
      if (!hant) { if (was) delete done[a]; continue; }
      const next = convert(cur);
      if (next !== cur) {
        if (!done) attrDone.set(el, done = {});
        done[a] = [cur, next];
        el.setAttribute(a, next);
      }
    }
  }
  // Text inside SKIP elements is left alone; their attributes (a textarea's placeholder) are converted
  function walk(root) {
    if (root.nodeType === 3) return doText(root);
    if (root.nodeType !== 1) return;
    doAttrs(root);
    if (SKIP.has(root.tagName)) return;
    const it = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode: n => {
        if (n.nodeType !== 1 || !SKIP.has(n.tagName)) return NodeFilter.FILTER_ACCEPT;
        doAttrs(n);
        return NodeFilter.FILTER_REJECT;
      }
    });
    for (let n = it.nextNode(); n; n = it.nextNode()) {
      if (n.nodeType === 3) doText(n); else doAttrs(n);
    }
  }
  // Puts back what was converted under root that is no longer zh-Hant
  function restore(root) {
    for (const [node, [orig, conv]] of textDone) {
      if (!node.isConnected) { textDone.delete(node); continue; }
      if (root.contains(node) && !isHant(node.parentElement)) {
        if (node.data === conv) node.data = orig;
        textDone.delete(node);
      }
    }
    for (const [el, done] of attrDone) {
      if (!el.isConnected) { attrDone.delete(el); continue; }
      if (root.contains(el) && !isHant(el)) {
        for (const a in done) if (el.getAttribute(a) === done[a][1]) el.setAttribute(a, done[a][0]);
        attrDone.delete(el);
      }
    }
  }

  // Forgets nodes that left the page (the apps re-render often)
  let limit = 4000;
  function prune() {
    for (const node of textDone.keys()) if (!node.isConnected) textDone.delete(node);
    for (const el of attrDone.keys()) if (!el.isConnected) attrDone.delete(el);
    limit = textDone.size + 4000;
  }

  const pageHant = () => /^zh-hant/i.test(document.documentElement.getAttribute('lang') || '');
  let busy = false;
  const observer = new MutationObserver(records => {
    if (busy) return;
    busy = true;
    try {
      const on = pageHant();
      for (const r of records) {
        if (r.attributeName === 'lang') { restore(r.target); if (on) walk(r.target); }
        else if (!on) continue;
        else if (r.type === 'characterData') doText(r.target);
        else if (r.type === 'childList') r.addedNodes.forEach(walk);
        else if (r.target.nodeType === 1) doAttrs(r.target);
      }
      if (textDone.size > limit) prune();
    } finally {
      observer.takeRecords();
      busy = false;
    }
  });
  observer.observe(document.documentElement, {
    subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['lang', ...ATTRS]
  });
  if (pageHant()) walk(document.documentElement);

  window.ToyboxHant = { convert, lang: id => (id === 'zh-Hant' ? 'zh-Hans' : id) };
})();
