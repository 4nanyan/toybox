// Shared practice screen helper for every Toybox study app (with shared/study.css).
// Long answers (whole replies or sentences) don't fit four to a screen, so while practising (body.fit) they become
// a row of large cards to swipe through, with numbered circles 1-4 under them; tap the one you want. The answer
// buttons stay the app's own (same data and keys), so every app gets this without changes of its own.
// A card can also be swiped up (finger or mouse) to choose it.
// In "put the words in order" questions the word tiles fold away with one button, to read the question in full.
(function () {
  const LONG = 16; // characters: an answer longer than this makes the row of cards
  const SWIPE = { en: 'Swipe a card up or tap it to choose', fr: 'Glissez une carte vers le haut ou touchez-la pour choisir', 'zh-Hans': '向上滑动或点按卡片来选择',
    ja: 'カードを上にスワイプするかタップして選ぶ', ko: '카드를 위로 밀거나 눌러서 고르세요' };
  let t = 0;
  // A card that was swiped up stays docked under the question until the next question
  let docked = null;
  function dock() {
    if (!docked) return;
    const card = document.querySelector('.quiz .q-card');
    if (!document.body.classList.contains('fit') || !card || card.textContent !== docked.key) { docked.g.remove(); docked = null; return; }
    const b = document.querySelectorAll('.quiz > .options > button')[docked.index];
    // The card now lives in its docked copy, so its place in the row stays empty
    if (b) { b.style.visibility = 'hidden'; docked.g.classList.toggle('is-right', b.classList.contains('right')); docked.g.classList.toggle('is-wrong', b.classList.contains('wrong')); }
  }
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
    // Swipe a card up to choose it, like sending a message: a copy of the card follows the finger or the mouse
    // one to one (so the row itself never moves or clips), "clicks" ready past a short threshold (course-coloured
    // edge, a short buzz on phones that can), and on release shoots up under the question and docks there, then
    // turns green or red and stays until the next question. Let go before the threshold and it springs back.
    // Sideways swipes keep scrolling the row natively
    if (!opts.some(b => b.disabled)) {
      const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const buzz = p => { try { if (navigator.vibrate) navigator.vibrate(p); } catch (err) {} };
      const limit = () => 64;
      let drag = null, swallow = false;
      const ghostOf = b => {
        const r = b.getBoundingClientRect(), g = b.cloneNode(true);
        g.classList.add('card-ghost'); g.removeAttribute('data-opt'); g.setAttribute('aria-hidden', 'true'); g.tabIndex = -1;
        Object.assign(g.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
        document.body.appendChild(g);
        return { g, r };
      };
      box.addEventListener('pointerdown', e => {
        const b = e.target.closest('button'); if (!b || b.disabled || (e.pointerType === 'mouse' && e.button !== 0)) return;
        drag = { b, x: e.clientX, y: e.clientY, id: e.pointerId, up: false, armed: false, ghost: null };
      });
      box.addEventListener('pointermove', e => {
        if (!drag || e.pointerId !== drag.id) return;
        const dx = e.clientX - drag.x, dy = drag.y - e.clientY;
        if (!drag.up && dy > 8 && dy > Math.abs(dx) * 1.2) {
          drag.up = true; drag.ghost = ghostOf(drag.b); drag.b.style.visibility = 'hidden';
          try { box.setPointerCapture(e.pointerId); } catch (err) {}
        }
        if (!drag.up) return;
        e.preventDefault();
        follow(drag, dx, dy);
      });
      const follow = (d, dx, dy) => {
        const lift = Math.max(0, dy);
        d.ghost.g.style.transform = `translate(${dx * 0.5}px, ${-lift}px) rotate(${dx * 0.03}deg) scale(${1 + Math.min(1, lift / limit()) * 0.04})`;
        const armed = lift > limit();
        if (armed !== d.armed) { d.armed = armed; d.ghost.g.classList.toggle('armed', armed); if (armed) buzz(8); }
      };
      const end = e => {
        if (!drag || e.pointerId !== drag.id) return;
        const d = drag; drag = null;
        if (!d.up) return;
        release(d, e.type === 'pointerup' && d.armed);
      };
      const release = (d, send) => {
        swallow = true; setTimeout(() => { swallow = false; }, 450);
        const { g, r } = d.ghost;
        if (send) {
          buzz([10, 30, 14]);
          // Dock just under the question, above the row of cards
          const card = document.querySelector('.quiz .q-card');
          const top = card ? Math.max(70, card.getBoundingClientRect().bottom - r.height * 0.55) : r.top - 140;
          g.style.transition = calm ? 'none' : 'transform 0.24s cubic-bezier(0.2, 0.9, 0.3, 1.2)';
          g.style.transform = `translate(0, ${Math.round(top - r.top)}px) scale(0.94)`;
          g.classList.add('sent');
          docked = { g, key: card ? card.textContent : '', index: opts.indexOf(d.b) };
          setTimeout(() => { swallow = false; d.b.click(); }, calm ? 0 : 200);
        } else {
          g.style.transition = calm ? 'none' : 'transform 0.3s cubic-bezier(0.2, 1.5, 0.4, 1)';
          g.style.transform = 'none';
          setTimeout(() => { g.remove(); d.b.style.visibility = ''; }, calm ? 0 : 300);
        }
      };
      box.addEventListener('pointerup', end);
      box.addEventListener('pointercancel', end);
      // Two-finger swipe up on a trackpad (no click) does the same, with natural scrolling on or off (a web page cannot
      // tell which, so the direction the gesture starts in counts as up, and going back lowers the card): the wheel deltas move the copy, and the card is
      // sent once the gesture stops past the threshold. Sideways gestures keep scrolling the row; inertia that
      // follows a sent or cancelled card is ignored until the trackpad goes quiet. The listener is passive (the page
      // never scrolls in practice anyway), so it never slows down sideways scrolling of the row
      let wheel = null, quietAt = 0, quiet = 0;
      box.addEventListener('wheel', e => {
        if (drag || e.ctrlKey) return;
        const now = performance.now();
        if (!wheel) {
          if (now < quietAt) { quietAt = now + 160; return; }
          if (e.deltaMode !== 0 || !e.deltaY || Math.abs(e.deltaY) < Math.abs(e.deltaX) * 1.2) return;
          const b = e.target.closest('button') || opts[[...dots.children].findIndex(d => d.classList.contains('on'))];
          if (!b || b.disabled) return;
          wheel = { b, sign: Math.sign(e.deltaY), dx: 0, dy: 0, armed: false, ghost: ghostOf(b) };
          b.style.visibility = 'hidden';
        }
        wheel.dx -= e.deltaX * 0.3; wheel.dy += e.deltaY * wheel.sign;
        follow(wheel, wheel.dx, wheel.dy);
        clearTimeout(quiet);
        // Sent as soon as it is well past the threshold, or when the fingers stop
        const go = () => { const d = wheel; wheel = null; quietAt = performance.now() + 160; release(d, d.armed); };
        if (wheel.dy > limit() * 1.6) go(); else quiet = setTimeout(go, 140);
      }, { passive: true });
      // A drag that lifted a card is not also a tap
      box.addEventListener('click', e => { if (swallow) { e.stopPropagation(); e.preventDefault(); } }, true);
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
  const later = () => { cancelAnimationFrame(t); t = requestAnimationFrame(() => { setup(); drawer(); dock(); notes(); }); };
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
