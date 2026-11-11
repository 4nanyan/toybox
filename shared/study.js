// Shared practice screen helper for every Toybox study app (with shared/study.css).
// Long answers (whole replies or sentences) don't fit four to a screen, so while practising (body.fit) they become
// a row of large cards to swipe through, with numbered circles 1-4 under them; tap the one you want. The answer
// buttons stay the app's own (same data and keys), so every app gets this without changes of its own.
// In "put the words in order" questions the word tiles fold away with one button, to read the question in full.
(function () {
  const LONG = 16; // characters: an answer longer than this makes the row of cards
  const SWIPE = { en: 'Swipe sideways to see them all · tap one to choose', fr: 'Glissez sur le côté pour tout voir · touchez pour choisir', 'zh-Hans': '左右滑动查看全部 · 点按选择',
    ja: '左右にスワイプして全部見る・タップで選ぶ', ko: '옆으로 밀어서 모두 보고, 눌러서 고르세요' };
  let t = 0;
  function setup() {
    if (!document.body.classList.contains('fit')) return;
    const box = document.querySelector('.quiz > .options');
    if (!box || box.dataset.carousel) return;
    const opts = [...box.querySelectorAll('button')];
    const long = opts.some(b => b.textContent.replace(/^\s*\d+/, '').trim().length > LONG);
    box.dataset.carousel = long ? 'on' : 'off';
    if (!long) return;
    box.classList.add('carousel');
    const dots = document.createElement('div');
    dots.className = 'carousel-dots';
    dots.innerHTML = opts.map((b, i) => `<button type="button" data-go="${i}" aria-label="${i + 1}">${i + 1}</button>`).join('');
    box.after(dots);
    const mark = () => {
      const w = box.clientWidth, i = Math.round(box.scrollLeft / Math.max(1, opts[0].offsetWidth + 10));
      [...dots.children].forEach((d, k) => d.classList.toggle('on', k === Math.min(i, opts.length - 1)));
    };
    box.addEventListener('scroll', mark, { passive: true });
    dots.addEventListener('click', e => {
      const d = e.target.closest('[data-go]');
      if (d) opts[Number(d.dataset.go)].scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest', inline: 'center' });
    });
    // Tap a card to choose it; the row scrolls sideways (choosing by swiping a card up was taken out: it was easy to
    // set off by accident while scrolling)
    if (!opts.some(b => b.disabled)) {
      const lang = document.documentElement.lang || 'en';
      const tip = document.createElement('p');
      tip.className = 'carousel-tip';
      tip.textContent = (SWIPE[lang] || SWIPE[lang.split('-')[0]] || SWIPE.en);
      dots.after(tip);
    }
    // After answering, keep the chosen card in the middle (red when wrong, green when right)
    const chosen = opts.findIndex(b => b.classList.contains('wrong'));
    const shown = chosen >= 0 ? chosen : opts.findIndex(b => b.classList.contains('right'));
    if (shown > 0) { const prev = box.style.scrollBehavior; box.style.scrollBehavior = 'auto'; opts[shown].scrollIntoView({ block: 'nearest', inline: 'center' }); box.style.scrollBehavior = prev; }
    mark();
  }
  // "Put the words in order": the build area and the word tiles fold away with one button, so the question can
  // be read in full, and unfold again to answer. A question starts with its tiles out unless it does not fit beside
  // them; once opened the tiles stay open while the same question is on screen
  const TILES = { en: ['Hide the words', 'Show the words'], fr: ['Masquer les mots', 'Afficher les mots'], 'zh-Hans': ['收起词块', '展开词块'],
    ja: ['単語を閉じる', '単語を開く'], ko: ['단어 조각 접기', '단어 조각 펼치기'] };
  let openFor = null;
  const folded = new Set();
  function drawer() {
    if (!document.body.classList.contains('fit')) return;
    const quiz = document.querySelector('.quiz'), build = quiz && quiz.querySelector(':scope > .build');
    if (!build || (build.previousElementSibling && build.previousElementSibling.classList.contains('tiles-btn'))) return;
    const card = quiz.querySelector('.q-card');
    const key = card ? card.textContent : '';
    if (openFor !== null && openFor !== key) openFor = null;
    const lang = document.documentElement.lang || 'en';
    const L = TILES[lang] || TILES[lang.split('-')[0]] || TILES.en;
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'tiles-btn';
    const show = () => {
      const closed = openFor !== key;
      quiz.classList.toggle('tiles-folded', closed);
      btn.textContent = L[closed ? 1 : 0];
      btn.setAttribute('aria-expanded', String(!closed));
    };
    btn.addEventListener('click', e => { e.stopPropagation(); if (openFor === key) folded.add(key); openFor = openFor === key ? null : key; show(); });
    build.before(btn);
    quiz.classList.add('has-tiles');
    // A new question opens with its tiles out when the question still reads in full beside them; only a question
    // too long for that starts folded
    if (openFor === null && !folded.has(key)) {
      openFor = key; show();
      if (card && card.scrollHeight > card.clientHeight + 2) { openFor = null; folded.add(key); }
    }
    show();
  }
  // A meaning that ends in a note in brackets ("boast (also sarcastic)") shows the note smaller
  function notes() {
    document.querySelectorAll('.quiz > .options > button:not([data-noted])').forEach(b => {
      b.dataset.noted = '1';
      const tn = [...b.childNodes].reverse().find(n => n.nodeType === 3 && n.textContent.trim());
      const m = tn && tn.textContent.match(/^([\s\S]*?\S)\s*([(（][^()（）]+[)）])\s*$/);
      if (!m) return;
      const note = document.createElement('span');
      note.className = 'opt-note'; note.textContent = ' ' + m[2];
      tn.textContent = m[1];
      tn.after(note);
    });
  }
  const later = () => { cancelAnimationFrame(t); t = requestAnimationFrame(() => { setup(); drawer(); notes(); }); };
  // A one-screen practice page must not keep an offset after a pinch zoom: once zoomed back out, iOS can leave the
  // page shifted (top bar cut, bottom out of reach) with no way to scroll it back, so put it back in place
  if (window.visualViewport) {
    let z = 0;
    const settle = () => { clearTimeout(z); z = setTimeout(() => {
      // only where the page itself never scrolls (not the landscape layout, which does)
      if (!document.body.classList.contains('fit') || visualViewport.scale > 1.01 || getComputedStyle(document.documentElement).overflowY !== 'hidden') return;
      const se = document.scrollingElement || document.documentElement;
      if (se.scrollTop || se.scrollLeft || window.scrollY || window.scrollX) { se.scrollTop = 0; se.scrollLeft = 0; window.scrollTo(0, 0); }
    }, 150); };
    visualViewport.addEventListener('resize', settle);
    visualViewport.addEventListener('scroll', settle);
    window.addEventListener('scroll', settle, { passive: true });
  }
  // Apps render by replacing the page's content: set up again after each change
  new MutationObserver(later).observe(document.documentElement, { childList: true, subtree: true });
  // Lesson paragraphs (written for the repo, <b> only): a paragraph "---" folds what follows into a "more" block,
  // and paragraphs starting with "::" are table rows, their cells split by ";;" (the first row of a table is its head)
  // bLang: the language of the bold examples (the language taught), so screen readers say them right (WCAG 3.1.2)
  function paras(list, esc, moreLabel, bLang) {
    const fmt = x => esc(x).replace(/&lt;b&gt;/g, bLang ? `<b lang="${bLang}">` : '<b>').replace(/&lt;\/b&gt;/g, '</b>');
    let out = '', rows = [], more = null;
    const flushTable = () => {
      if (!rows.length) return;
      const html = `<div class="lx-table"><table>${rows.map((r, i) => `<tr>${r.map(c => (i ? `<td>${fmt(c)}</td>` : `<th>${fmt(c)}</th>`)).join('')}</tr>`).join('')}</table></div>`;
      rows = [];
      if (more !== null) more += html; else out += html;
    };
    list.forEach(x => {
      if (x.startsWith('::')) { rows.push(x.slice(2).split(';;').map(c => c.trim())); return; }
      flushTable();
      if (x.trim() === '---') { more = ''; return; }
      if (more !== null) more += `<p>${fmt(x)}</p>`; else out += `<p>${fmt(x)}</p>`;
    });
    flushTable();
    return out + (more ? `<details class="lx-more"><summary>${esc(moreLabel)}</summary>${more}</details>` : '');
  }
  // Japanese sentence sources separate their word tiles with spaces (Japanese is written without them) and give a
  // reading after kanji as 漢字{かんじ}. text: what is shown plainly, said and compared (no spaces, no readings);
  // reading: the same in kana; html: kanji with ruby readings (escape first)
  const KANJI_READ = /([\u3400-\u9fff\uf900-\ufaff々〆ヶ]+)\{([^}]+)\}/g;
  const ja = {
    text: s => s.replace(KANJI_READ, '$1').replace(/\s+/g, ''),
    reading: s => s.replace(KANJI_READ, '$2').replace(/\s+/g, ''),
    html: escaped => escaped.replace(KANJI_READ, '<ruby>$1<rt>$2</rt></ruby>').replace(/\s+/g, ''),
    // Typing: katakana counts as its hiragana (phone keyboards type hiragana first), spaces and width ignored
    fold: s => s.normalize('NFKC').replace(/\s+/g, '').replace(/[\u30a1-\u30f6]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60))
  };
  window.ToyboxStudy = { setup, drawer, paras, ja };
})();
