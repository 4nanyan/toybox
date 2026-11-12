// Shared practice screen helper for every Toybox study app (with shared/study.css).
// Long answers (whole replies or sentences) don't fit four to a screen, so while practising (body.fit) they become
// a row of large cards to swipe through, with numbered circles 1-4 under them; tap the one you want. The answer
// buttons stay the app's own (same data and keys), so every app gets this without changes of its own.
// In "put the words in order" questions the word tiles fold away with one button, to read the question in full.
(function () {
  const LONG = 16; // characters: an answer longer than this makes the row of cards
  const SWIPE = { en: 'Swipe sideways to see them all · tap one to choose', fr: 'Glissez sur le côté pour tout voir · touchez pour choisir', 'zh-Hans': '左右滑动查看全部 · 点按选择',
    ja: '左右にスワイプして全部見る・タップで選ぶ', ko: '옆으로 밀어서 모두 보고, 눌러서 고르세요',
    de: 'Zur Seite wischen, um alle zu sehen · zum Auswählen antippen' };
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
      const lang = (document.documentElement.lang || 'en').replace(/^zh-Hant/, 'zh-Hans'); // zh-Hant reads zh-Hans (shared/hant.js)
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
    ja: ['単語を閉じる', '単語を開く'], ko: ['단어 조각 접기', '단어 조각 펼치기'], de: ['Wörter ausblenden', 'Wörter einblenden'] };
  let openFor = null;
  const folded = new Set();
  function drawer() {
    if (!document.body.classList.contains('fit')) return;
    const quiz = document.querySelector('.quiz'), build = quiz && quiz.querySelector(':scope > .build');
    if (!build || (build.previousElementSibling && build.previousElementSibling.classList.contains('tiles-btn'))) return;
    const card = quiz.querySelector('.q-card');
    const key = card ? card.textContent : '';
    if (openFor !== null && openFor !== key) openFor = null;
    const lang = (document.documentElement.lang || 'en').replace(/^zh-Hant/, 'zh-Hans');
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
  const later = () => { cancelAnimationFrame(t); t = requestAnimationFrame(() => { setup(); drawer(); notes(); reportLinks(); }); };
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
    // A bold run that is only Chinese characters in a course that does not teach Chinese or Japanese is the reader's
    // own Chinese (a gloss in a zh-Hans lesson): it keeps the page language, so 中文（繁體） pages convert it
    // and in a course teaching an East Asian language, a bold run with none of its script (e.g. a German label) is the
    // reader's text too
    const own = t => bLang && ((!/^(ja|zh)/.test(bLang) && /[\u3400-\u9fff]/.test(t) && !/[A-Za-z\u00c0-\u024f\u3040-\u30ff\uac00-\ud7af]/.test(t))
      || (/^(ja|zh|ko)/.test(bLang) && !/[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/.test(t)));
    const fmt = x => esc(x).replace(/&lt;b&gt;([\s\S]*?)&lt;\/b&gt;/g, (m, t) => (bLang && !own(t) ? `<b lang="${bLang}">${t}</b>` : `<b>${t}</b>`))
      .replace(/&lt;b&gt;/g, bLang ? `<b lang="${bLang}">` : '<b>').replace(/&lt;\/b&gt;/g, '</b>');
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
  // ---------- The list as a deck of cards ----------
  // The list tab shows one card at a time: the word or sentence on the front, tap to turn it over (and hear it),
  // then "Again" (it comes back at the end of the set) or "Got it" (swipe left or right on a phone). The cards come
  // in sets of at most 8 (working memory holds about 7 ± 2 items, Miller 1956; a convention, not a measured optimum),
  // and each set ends with a short summary. The full list stays one tap away. Seeing a card is not mastering it:
  // mastery still comes from practice, so the cards marked "Got it" are kept apart (KNOWN_KEY) until the learner starts them over.
  const DK = {
    en: { cards: 'Cards', all: 'Full list', show: 'Show the meaning', again: 'Again', know: 'Got it', tap: 'Tap the card to turn it over', tapBack: 'Tap the card to turn it over · push it right for the previous card',
      swipe: 'Or push the card towards the button you want', set: (i, n) => `Set ${i} of ${n}`, setShort: i => `Set ${i}`,
      done: 'Set done', first: (f, k) => `${f} of ${k} known the first time`, next: 'Next set', redo: 'Go through it again',
      undo: 'Back one card', allDone: 'Every card seen', restart: 'Back to the first set', practice: 'Start practising', left: n => `${n} to go`, mastered: 'Mastered', answer: 'Show the answer', blank: 'What goes in the gap?', reset: 'Start the cards over', resetAsk: 'Clear every “Got it” in this part?', allKnown: 'You know every card in this set' },
    fr: { cards: 'Cartes', all: 'Liste complète', show: 'Voir le sens', again: 'Encore', know: 'Je sais', tap: 'Touchez la carte pour la retourner', tapBack: 'Touchez la carte pour la retourner · poussez-la à droite pour la précédente',
      swipe: 'Ou poussez la carte vers le bouton voulu', set: (i, n) => `Série ${i} sur ${n}`, setShort: i => `Série ${i}`,
      done: 'Série terminée', first: (f, k) => `${f} sur ${k} sus du premier coup`, next: 'Série suivante', redo: 'La refaire',
      undo: 'Carte précédente', allDone: 'Toutes les cartes vues', restart: 'Revenir à la première série', practice: 'Passer à la pratique', left: n => `encore ${n}`, mastered: 'Maîtrisé', answer: 'Voir la réponse', blank: 'Que manque-t-il ?', reset: 'Recommencer les cartes', resetAsk: 'Effacer tous les « Je sais » de cette partie ?', allKnown: 'Vous savez toutes les cartes de cette série' },
    'zh-Hans': { cards: '卡片', all: '完整列表', show: '看意思', again: '再看', know: '记住了', tap: '点按卡片翻面', tapBack: '点按卡片翻面 · 向右推回到上一张',
      swipe: '也可以把卡片推向想选的按钮', set: (i, n) => `第 ${i} 组，共 ${n} 组`, setShort: i => `第 ${i} 组`,
      done: '本组完成', first: (f, k) => `${k} 张中 ${f} 张一次记住`, next: '下一组', redo: '再看一遍',
      undo: '退回上一张', allDone: '全部看完了', restart: '回到第一组', practice: '开始练习', left: n => `还有 ${n} 张`, mastered: '已掌握', answer: '看答案', blank: '空白处填什么？', reset: '卡片从头开始', resetAsk: '清除本部分所有“记住了”吗？', allKnown: '本组卡片都记住了' },
    ja: { cards: 'カード', all: '一覧', show: '意味を見る', again: 'もう一度', know: 'わかった', tap: 'カードをタップして裏返す', tapBack: 'タップで裏返す・右へ押すと前のカード',
      swipe: '選びたいボタンのほうへカードを押し出してもOK', set: (i, n) => `${n}セット中${i}セット目`, setShort: i => `セット${i}`,
      done: 'セット完了', first: (f, k) => `${k}枚中${f}枚を一回で覚えた`, next: '次のセット', redo: 'もう一度通す',
      undo: '一枚戻る', allDone: '全部見た', restart: '最初のセットへ', practice: '練習を始める', left: n => `残り${n}枚`, mastered: '覚えた', answer: '答えを見る', blank: '空欄に入るのは？', reset: 'カードを最初から', resetAsk: 'このパートの「わかった」をすべて消しますか？', allKnown: 'このセットは全部わかった' },
    ko: { cards: '카드', all: '전체 목록', show: '뜻 보기', again: '다시', know: '알아요', tap: '카드를 눌러 뒤집기', tapBack: '카드를 눌러 뒤집기 · 오른쪽으로 밀면 이전 카드',
      swipe: '고르고 싶은 버튼 쪽으로 카드를 밀어도 돼요', set: (i, n) => `${n}묶음 중 ${i}번째`, setShort: i => `${i}번 묶음`,
      done: '묶음 완료', first: (f, k) => `${k}장 중 ${f}장을 한 번에 알았어요`, next: '다음 묶음', redo: '한 번 더 보기',
      undo: '이전 카드로', allDone: '모든 카드를 봤어요', restart: '첫 묶음으로', practice: '연습 시작', left: n => `${n}장 남음`, mastered: '외움', answer: '정답 보기', blank: '빈칸에 들어갈 말은?', reset: '카드 처음부터', resetAsk: '이 파트의 \'알아요\'를 모두 지울까요?', allKnown: '이 묶음은 모두 알아요' },
    de: { cards: 'Karten', all: 'Ganze Liste', show: 'Bedeutung zeigen', again: 'Nochmal', know: 'Kann ich', tap: 'Tippe auf die Karte, um sie umzudrehen', tapBack: 'Tippe auf die Karte, um sie umzudrehen · nach rechts schieben für die vorige',
      swipe: 'Oder schieb die Karte zu dem Knopf, den du willst', set: (i, n) => `Runde ${i} von ${n}`, setShort: i => `Runde ${i}`,
      done: 'Runde geschafft', first: (f, k) => `${f} von ${k} gleich beim ersten Mal gewusst`, next: 'Nächste Runde', redo: 'Noch einmal durchgehen',
      undo: 'Eine Karte zurück', allDone: 'Alle Karten gesehen', restart: 'Zurück zur ersten Runde', practice: 'Jetzt üben', left: n => `noch ${n}`, mastered: 'Gelernt', answer: 'Antwort zeigen', blank: 'Was gehört in die Lücke?', reset: 'Karten neu beginnen', resetAsk: 'Alle „Kann ich“ in diesem Teil löschen?', allKnown: 'Du kennst alle Karten dieser Runde' }
  };
  const VIEW_KEY = 'toybox-list-view';
  // The cards marked "Got it", per part, kept on this device (and in backups, shared/toybox.js) until the learner starts
  // the cards over: { "<set id>": ["<card key>", ...] }. Separate from mastery, which only practice gives
  const KNOWN_KEY = 'toybox-deck-v1';
  const readKnown = () => { try { const v = JSON.parse(localStorage.getItem(KNOWN_KEY)); return v && typeof v === 'object' ? v : {}; } catch (e) { return {}; } };
  const knownOf = id => new Set(Array.isArray(readKnown()[id]) ? readKnown()[id] : []);
  function saveKnown(id, set) {
    try { const all = readKnown(); if (set.size) all[id] = [...set]; else delete all[id]; localStorage.setItem(KNOWN_KEY, JSON.stringify(all)); } catch (e) {}
  }
  const MAX_SET = 8;
  const decks = {};
  let D = null; // the options of the deck on screen
  const escH = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const view = () => { try { return localStorage.getItem(VIEW_KEY) === 'all' ? 'all' : 'deck'; } catch (e) { return 'deck'; } };
  const Lof = () => DK[D.lang] || DK[String(D.lang).split('-')[0]] || DK.en;
  const keysOf = () => D.items.map(D.key);
  const setCount = n => Math.max(1, Math.ceil(n / MAX_SET));
  // Sets of even size (50 cards: 7, 7, 7, 7, 7, 7, 8)
  const setKeys = (keys, g) => { const n = setCount(keys.length); return keys.slice(Math.round(g * keys.length / n), Math.round((g + 1) * keys.length / n)); };
  function startSet(s, g) {
    const keys = keysOf();
    const all = setKeys(keys, g);
    Object.assign(s, { g, queue: all.filter(k => !s.known.has(k)), missed: new Set(), firstOk: 0, answered: 0, flipped: false, enter: 'enter', hist: [] });
    s.total = all.length;
    s.finished = !s.queue.length;
  }
  function deckState() {
    const keys = keysOf();
    let s = decks[D.id];
    if (!s || s.n !== keys.length) {
      s = decks[D.id] = { n: keys.length, known: knownOf(D.id) };
      // Start at the first set with a card not yet marked "Got it"
      const n = setCount(keys.length), first = keys.findIndex(k => !s.known.has(k));
      let g = 0;
      while (first >= 0 && g < n - 1 && !setKeys(keys, g).includes(keys[first])) g++;
      startSet(s, g);
    }
    return s;
  }
  function switchHtml(L) {
    const v = view();
    return `<div class="deck-switch" role="group" aria-label="${escH(L.cards)} / ${escH(L.all)}">
      <button type="button" data-deck="view-deck" aria-pressed="${v === 'deck'}">${escH(L.cards)}</button>
      <button type="button" data-deck="view-all" aria-pressed="${v === 'all'}">${escH(L.all)}</button></div>`;
  }
  function bodyHtml(s, L) {
    const n = setCount(s.n);
    const keys = keysOf();
    const sets = n > 1 ? `<div class="deck-sets">${Array.from({ length: n }, (_, i) => {
      const full = setKeys(keys, i).every(k => D.mastered.has(k));
      const seen = setKeys(keys, i).every(k => s.known.has(k));
      return `<button type="button" data-deck="set" data-i="${i}" class="${full ? 'full' : seen ? 'seen' : ''}" aria-label="${escH(L.setShort(i + 1))}"${i === s.g ? ' aria-current="step"' : ''}>${i + 1}</button>`;
    }).join('')}</div>` : '';
    if (s.finished) {
      const last = s.g >= n - 1;
      return `${sets}<div class="done deck-done"><h2>${escH(last ? L.allDone : L.done)}</h2><p>${escH(s.answered ? L.first(s.firstOk, s.answered) : L.allKnown)}</p>
        <div class="deck-done-actions">${last
          ? `<button type="button" class="lesson-go" data-mode="practice">${escH(L.practice)}</button><button type="button" class="deck-quiet" data-deck="set" data-i="0">${escH(L.restart)}</button>`
          : `<button type="button" class="lesson-go" data-deck="next">${escH(L.next)}</button><button type="button" class="deck-quiet" data-mode="practice">${escH(L.practice)}</button>`}
        <button type="button" class="deck-quiet" data-deck="redo">${escH(L.redo)}</button></div>${s.hist.length ? `<button type="button" class="deck-back" data-deck="undo">↶ ${escH(L.undo)}</button>` : ''}</div>${resetHtml(s, L)}`;
    }
    const it = D.items.find(x => D.key(x) === s.queue[0]);
    const f = D.face(it);
    s.gap = !!f.gap;
    const done = s.total - s.queue.length;
    const segs = Array.from({ length: s.total }, (_, i) => `<span class="${i < done ? 'on' : ''}"></span>`).join('');
    return `${sets}<div class="deck-meta">${undoHtml(s, L)}<span class="deck-segs" aria-hidden="true">${segs}</span><span>${escH(n > 1 ? L.set(s.g + 1, n) : L.left(s.queue.length))}${n > 1 ? ' · ' + escH(L.left(s.queue.length)) : ''}</span></div>
      <div class="deck-stage"><div class="deck-card ${s.flipped ? 'flipped' : ''} ${calm() ? '' : s.enter}" data-deck="flip">
        <div class="deck-inner"><div class="deck-face front">${f.gap ? `<span class="dk-sub">${escH(L.blank)}</span>` : ''}${f.front}</div><div class="deck-face back" aria-hidden="${!s.flipped}">${f.back}<div class="report-row">${linkHtml('deck', s.flipped)}</div></div></div>
        ${D.mastered.has(D.key(it)) ? `<span class="deck-tick" role="img" aria-label="${escH(Lof().mastered)}">✓</span>` : ''}
        ${f.say ? `<button type="button" class="speak deck-say" data-say="${escH(f.say)}" aria-label="${escH(D.playLabel || '')}">${D.speakIcon || '▶'}</button>` : ''}
      </div></div>
      <div class="deck-actions">${actionsHtml(s, L)}</div>
      <p class="deck-hint" aria-live="polite">${escH(s.flipped ? L.swipe : s.hist && s.hist.length ? L.tapBack : L.tap)}</p>${resetHtml(s, L)}`;
  }
  // Back one card: undoes the last Got it / Again of this set (a card pushed away by mistake)
  const undoHtml = (s, L) => (s.hist && s.hist.length ? `<button type="button" class="deck-undo" data-deck="undo" aria-label="${escH(L.undo)}" title="${escH(L.undo)}">↶</button>` : '');
  const resetHtml = (s, L) => (s.known.size ? `<button type="button" class="deck-reset" data-deck="reset">${escH(L.reset)}</button>` : '');
  const actionsHtml = (s, L) => s.flipped
    ? `<button type="button" class="dk-know" data-deck="know">${escH(L.know)}</button><button type="button" class="dk-again" data-deck="again">${escH(L.again)}</button>`
    : `<button type="button" class="dk-show" data-deck="flip">${escH(s.gap ? L.answer : L.show)}</button>`;
  // The app's list tab calls this. o: { id, items, key(it), face(it) -> { front, back, say, gap (a fill-in card) }, mastered (Set), lang,
  // all() -> the full list html, after (html above the full list, not shown with the cards), update() -> the app redraws, say(text), tone(freqs), playLabel, speakIcon }
  function deck(o) {
    D = o;
    const L = Lof();
    if (view() === 'all') return `<div id="deck" class="deck view-all">${switchHtml(L)}</div>${o.after || ''}${o.all()}`;
    const s = deckState();
    // The cards stand alone: the part's goal (o.after) shows only with the full list (and on the lesson tab)
    const html = `<div id="deck" class="deck">${switchHtml(L)}${bodyHtml(s, L)}</div>`;
    s.enter = '';
    return html;
  }
  function redraw(focusSel) {
    const el = document.getElementById('deck');
    if (!el || !D) return;
    const had = el.contains(document.activeElement);
    const s = deckState();
    el.innerHTML = switchHtml(Lof()) + bodyHtml(s, Lof());
    s.enter = '';
    if (had || focusSel) { const b = el.querySelector(focusSel || '.deck-actions button, .deck-done .lesson-go'); if (b) b.focus({ preventScroll: true }); }
  }
  function flip() {
    const s = deckState(), L = Lof();
    if (s.finished) return;
    s.flipped = !s.flipped;
    const el = document.getElementById('deck'), card = el && el.querySelector('.deck-card');
    if (!card) return;
    card.classList.toggle('flipped', s.flipped);
    card.querySelector('.deck-face.back').setAttribute('aria-hidden', String(!s.flipped));
    // The report link on the back can be reached by keyboard only while the back is shown
    const rl = card.querySelector('.deck-face.back .report-link');
    if (rl) { if (s.flipped) rl.removeAttribute('tabindex'); else rl.setAttribute('tabindex', '-1'); }
    const had = el.querySelector('.deck-actions').contains(document.activeElement);
    el.querySelector('.deck-actions').innerHTML = actionsHtml(s, L);
    el.querySelector('.deck-hint').textContent = s.flipped ? L.swipe : s.hist && s.hist.length ? L.tapBack : L.tap;
    if (had) el.querySelector('.deck-actions .dk-know, .deck-actions .dk-show').focus({ preventScroll: true });
    if (s.flipped) { const say = card.querySelector('.deck-say'); if (say && D.say) D.say(say.dataset.say); }
  }
  let busy = false;
  // A card is answered only once it has been turned (its meaning seen); each answer can be undone (Back one card)
  function answer(know) {
    const s = deckState();
    if (s.finished || !s.flipped || busy) return;
    s.hist.push({ queue: s.queue.slice(), known: s.known.has(s.queue[0]), missed: s.missed.has(s.queue[0]), firstOk: s.firstOk, answered: s.answered });
    if (s.hist.length > 30) s.hist.shift();
    const k = s.queue.shift();
    if (know) { if (!s.missed.has(k)) s.firstOk++; s.answered++; s.known.add(k); } else { if (!s.missed.has(k)) s.answered++; s.missed.add(k); s.known.delete(k); s.queue.push(k); }
    saveKnown(D.id, s.known);
    s.flipped = false; s.enter = know ? 'enter' : 'enter-back';
    if (!s.queue.length) s.finished = true;
    if (D.tone) D.tone(s.finished ? [523, 659, 784, 1047] : know ? [784, 1047] : [392]);
    const card = document.querySelector('#deck .deck-card');
    const go = () => { busy = false; redraw(); };
    if (card && !calm()) {
      busy = true;
      card.style.transform = '';
      card.classList.add(know ? 'out-know' : 'out-again');
      setTimeout(go, 220);
    } else go();
  }
  function act(a, el) {
    const s = deckState();
    if (a === 'view-deck' || a === 'view-all') {
      try { localStorage.setItem(VIEW_KEY, a === 'view-all' ? 'all' : 'deck'); } catch (e) {}
      if (D.update) D.update();
      const b = document.querySelector(`[data-deck="${a}"]`); if (b) b.focus({ preventScroll: true });
      return;
    }
    if (a === 'flip') return flip();
    if (a === 'know' || a === 'again') return answer(a === 'know');
    if (a === 'next') { startSet(s, Math.min(s.g + 1, setCount(s.n) - 1)); return redraw('.deck-actions button'); }
    if (a === 'undo') {
      const h = s.hist.pop();
      if (!h) return;
      const k = h.queue[0];
      Object.assign(s, { queue: h.queue, firstOk: h.firstOk, answered: h.answered, finished: false, flipped: false, enter: 'enter-back' });
      if (h.known) s.known.add(k); else s.known.delete(k);
      if (h.missed) s.missed.add(k); else s.missed.delete(k);
      saveKnown(D.id, s.known);
      return redraw('.deck-actions button');
    }
    if (a === 'redo') { setKeys(keysOf(), s.g).forEach(k => s.known.delete(k)); saveKnown(D.id, s.known); startSet(s, s.g); return redraw('.deck-actions button'); }
    if (a === 'reset') {
      if (!confirm(Lof().resetAsk)) return;
      s.known.clear(); saveKnown(D.id, s.known); startSet(s, 0); return redraw('.deck-actions button');
    }
    if (a === 'set') { startSet(s, Number(el.dataset.i)); return redraw(); }
  }
  let swiped = false;
  document.addEventListener('click', e => {
    if (swiped) { swiped = false; e.stopPropagation(); return; }
    const b = e.target.closest && e.target.closest('#deck [data-deck]');
    if (!b || !D || e.target.closest('[data-say]')) return;
    act(b.dataset.deck, b);
  }, true);
  // Push a turned card towards a button: left = got it (its button is on the left), right = again. While it moves, only its
  // edge turns green or red (a label on the card flashed by too fast)
  let drag = null;
  document.addEventListener('pointerdown', e => {
    const c = e.target.closest && e.target.closest('#deck .deck-card');
    if (!c || busy || e.target.closest('[data-say], .report-link') || (e.pointerType === 'mouse' && e.button !== 0)) return;
    // A card not yet turned only goes back (pushed right: the previous card returns); it cannot be answered unseen
    const s = deckState();
    drag = { x: e.clientX, y: e.clientY, c, moved: false, dx: 0, turned: c.classList.contains('flipped'), canBack: !!(s.hist && s.hist.length) };
  });
  document.addEventListener('pointermove', e => {
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.moved && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.2) drag.moved = true;
    if (!drag.moved) { if (Math.abs(dy) > 12) drag = null; return; }
    // Unturned: it moves only right, and only when there is a card to go back to (otherwise it barely gives)
    const free = drag.turned ? dx : drag.canBack ? Math.max(0, dx) : dx / 6;
    drag.dx = dx;
    drag.c.style.transition = 'none';
    drag.c.style.transform = `translateX(${free}px) rotate(${free / 24}deg)`;
    drag.c.dataset.lean = drag.turned ? (dx < -40 ? 'know' : dx > 40 ? 'again' : '') : '';
  });
  const endDrag = () => {
    if (!drag) return;
    const { c, moved, dx, turned, canBack } = drag;
    drag = null;
    if (!moved) return;
    swiped = true; setTimeout(() => { swiped = false; }, 400);
    c.style.transition = ''; c.dataset.lean = '';
    const W = Math.min(110, c.offsetWidth * 0.28);
    if (!turned) { c.style.transform = ''; if (dx >= W && canBack) act('undo'); return; }
    if (Math.abs(dx) >= W) answer(dx < 0); else c.style.transform = '';
  };
  document.addEventListener('pointerup', endDrag);
  document.addEventListener('pointercancel', () => { if (drag) { drag.c.style.transition = ''; drag.c.style.transform = ''; drag.c.dataset.lean = ''; drag = null; } });
  // Keys: Space or Enter turns the card; ← got it, → again (as the swipe); Backspace or Z: back one card
  document.addEventListener('keydown', e => {
    const el = document.getElementById('deck');
    if (!el || !D || !el.querySelector('.deck-card') || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.target.closest && e.target.closest('input, select, textarea, summary')) return;
    const onBtn = e.target.closest && e.target.closest('button, a');
    const s = deckState();
    if ((e.key === ' ' || e.key === 'Enter') && !onBtn) { flip(); e.preventDefault(); }
    else if (e.key === 'ArrowLeft' && s.flipped) { answer(true); e.preventDefault(); }
    else if (e.key === 'ArrowRight' && s.flipped) { answer(false); e.preventDefault(); }
    else if ((e.key === 'Backspace' || e.key === 'z' || e.key === 'Z') && s.hist && s.hist.length && !onBtn) { act('undo'); e.preventDefault(); }
  });
  // ---------- Report a mistake ----------
  // A small link on a card's back and in the answer sheet once answered opens a short sheet: what is wrong and an
  // optional comment. Nothing is sent by the page: the learner copies a plain-text report or, when REPORT_TO is set,
  // opens it in their own mail app (mailto:). The report holds the set, the card key, the texts on screen, the choice,
  // the comment and the versions of the files loaded; nothing about the device, the learner or their saved progress.
  // REPORT_TO: the one address reports go to, a dedicated mailbox that is no one's personal address (ROADMAP.md,
  // "Mistake reports"). Empty: only "Copy report" is offered.
  const REPORT_TO = '';
  const RP = {
    en: { link: 'Report a mistake', title: 'Report a mistake', what: 'What is wrong?',
      kinds: { translation: 'The translation', taught: 'The word or sentence being learned', note: 'The explanation or note', options: 'The answer choices', other: 'Something else' },
      comment: 'Comment (optional)', holder: 'What should it say?', note: 'Nothing is sent automatically. The report holds only this card, your choice and your comment.',
      copy: 'Copy report', copied: 'Copied.', copyFail: 'Copying did not work: select the text below and copy it.', mail: 'Send by email', close: 'Close', text: 'Report' },
    de: { link: 'Fehler melden', title: 'Fehler melden', what: 'Was ist falsch?',
      kinds: { translation: 'Die Übersetzung', taught: 'Das Wort oder der Satz, der gelernt wird', note: 'Die Erklärung oder Anmerkung', options: 'Die Antwortmöglichkeiten', other: 'Etwas anderes' },
      comment: 'Kommentar (freiwillig)', holder: 'Was sollte dort stehen?', note: 'Es wird nichts automatisch gesendet. Der Bericht enthält nur diese Karte, deine Auswahl und deinen Kommentar.',
      copy: 'Bericht kopieren', copied: 'Kopiert.', copyFail: 'Kopieren hat nicht geklappt: Markiere den Text unten und kopiere ihn.', mail: 'Per E-Mail senden', close: 'Schließen', text: 'Bericht' },
    'zh-Hans': { link: '报告错误', title: '报告错误', what: '哪里有错？',
      kinds: { translation: '翻译', taught: '所学的词或句子', note: '讲解或说明', options: '答案选项', other: '其他' },
      comment: '补充说明（可不填）', holder: '应该是什么？', note: '不会自动发送任何内容。报告只包含这张卡片、你的选择和你的说明。',
      copy: '复制报告', copied: '已复制。', copyFail: '没能复制：请选中下面的文字再复制。', mail: '用邮件发送', close: '关闭', text: '报告' },
    ja: { link: '間違いを報告', title: '間違いを報告', what: 'どこが間違っていますか？',
      kinds: { translation: '訳', taught: '学んでいる単語・文', note: '説明・メモ', options: '答えの選択肢', other: 'その他' },
      comment: 'コメント（任意）', holder: '正しくはどうなりますか？', note: '自動では何も送信されません。報告に含まれるのは、このカードと選んだ項目、コメントだけです。',
      copy: '報告をコピー', copied: 'コピーしました。', copyFail: 'コピーできませんでした。下の文を選択してコピーしてください。', mail: 'メールで送る', close: '閉じる', text: '報告' },
    ko: { link: '오류 신고', title: '오류 신고', what: '무엇이 틀렸나요?',
      kinds: { translation: '번역', taught: '배우는 단어나 문장', note: '설명이나 메모', options: '답 선택지', other: '기타' },
      comment: '의견 (선택)', holder: '어떻게 되어야 하나요?', note: '자동으로 보내지는 것은 없어요. 신고에는 이 카드와 고른 항목, 의견만 들어가요.',
      copy: '신고 내용 복사', copied: '복사했어요.', copyFail: '복사하지 못했어요. 아래 글을 선택해서 복사해 주세요.', mail: '이메일로 보내기', close: '닫기', text: '신고 내용' }
  };
  const KINDS = ['translation', 'taught', 'note', 'options', 'other'];
  const pageLang = () => document.documentElement.lang || 'en';
  const RL = () => { const l = pageLang().replace(/^zh-Hant/, 'zh-Hans'); return RP[l] || RP[l.split('-')[0]] || RP.en; };
  const linkHtml = (where, focusable) => `<button type="button" class="report-link" data-report="${where}"${focusable === false ? ' tabindex="-1"' : ''}>${escH(RL().link)}</button>`;
  // The texts on screen as plain lines: a block box starts a new line, a ruby reading follows in brackets
  const SKIP = '.report-link, .report-row, .speak, .deck-say, .deck-tick, svg, .pips, .num, .boxmove, .carousel-dots, .carousel-tip, .tiles-btn, script, style';
  function textOf(el) {
    if (!el) return '';
    let out = '';
    (function walk(n) {
      for (const c of n.childNodes) {
        if (c.nodeType === 3) { out += c.textContent; continue; }
        if (c.nodeType !== 1 || c.matches(SKIP) || c.tagName === 'RP') continue;
        if (c.tagName === 'RT') { out += `(${c.textContent.trim()})`; continue; }
        if (c.tagName === 'BR') { out += '\n'; continue; }
        const d = getComputedStyle(c).display;
        if (d === 'none') continue;
        const block = !/^(inline|ruby|contents)/.test(d);
        if (block) out += '\n';
        walk(c);
        if (block) out += '\n';
      }
    })(el);
    return out.split('\n').map(s => s.replace(/\s+/g, ' ').trim()).filter(Boolean).join('\n');
  }
  // The versions of the files that hold content (this script and the data loaded), from their ?v= query
  function versions() {
    const out = [];
    document.querySelectorAll('script[src]').forEach(s => {
      const u = new URL(s.src, location.href), v = u.searchParams.get('v');
      if (v && /study\.js$|\/data\/[^/]+\.js$|\/(data|reading|lessons)\.js$|\/lessons\/[^/]+\.js$/.test(u.pathname)) out.push(`${u.pathname.split('/').slice(-2).join('/')} ${v}`);
    });
    return [...new Set(out)];
  }
  const indent = (t, n) => t.split('\n').map(l => ' '.repeat(n) + l).join('\n');
  // What a report says about the card: { set, key, where, shown: [[label, text], ...] }
  function cardContext(btn) {
    const urlSet = new URLSearchParams(location.search).get('set') || '';
    if (btn.dataset.report === 'deck' && D) {
      const s = deckState(), card = btn.closest('.deck-card');
      return { set: D.id || urlSet, key: s.queue[0] || '', where: 'card list, back of the card',
        shown: [['Front', textOf(card && card.querySelector('.deck-face.front'))], ['Back', textOf(card && card.querySelector('.deck-face.back'))]] };
    }
    const sheet = btn.closest('.answer-sheet'), quiz = btn.closest('.quiz') || document;
    const shown = [['Question', textOf(quiz.querySelector('.q-card'))]];
    const opts = [...quiz.querySelectorAll('.options > button')];
    if (opts.length) shown.push(['Options', opts.map((b, i) => `${i + 1}. ${textOf(b).replace(/\n/g, ' ')}${b.classList.contains('right') ? '  [answer]' : ''}${b.classList.contains('wrong') ? '  [chosen]' : ''}`).join('\n')]);
    const built = [...quiz.querySelectorAll('.build .wtile')].map(b => textOf(b)).filter(Boolean);
    if (built.length) shown.push(['Built', built.join(' ')]);
    const typed = quiz.querySelector('input[type="text"]');
    if (typed && typed.value) shown.push(['Typed', typed.value]);
    if (sheet) shown.push(['Result', textOf(sheet.querySelector('.feedback'))], ['Explanation', textOf(sheet.querySelector('.after'))]);
    return { set: (sheet && sheet.dataset.reportSet) || urlSet, key: (sheet && sheet.dataset.reportKey) || '', where: 'practice, after answering', shown };
  }
  function reportText(ctx, kind, comment) {
    const c = comment.trim();
    const lines = ['Toybox mistake report', `Set: ${ctx.set || '-'}`, `Card: ${ctx.key || '-'}`, `Where: ${ctx.where}`,
      `Problem: ${kind ? RP.en.kinds[kind] : '-'}`, `Comment: ${c ? '\n' + indent(c, 2) : '-'}`, 'On screen:'];
    ctx.shown.forEach(([label, text]) => { if (text) lines.push(`  ${label}:`, indent(text, 4)); });
    lines.push(`Page language: ${pageLang()}`, `Page: ${location.pathname}${location.search}`, `Versions: ${versions().join(', ') || '-'}`);
    return lines.join('\n');
  }
  let rpReturn = null;
  function openReport(btn) {
    const L = RL(), ctx = cardContext(btn);
    rpReturn = btn;
    const old = document.getElementById('report-dialog');
    if (old) old.remove();
    const dlg = document.createElement('dialog');
    dlg.id = 'report-dialog';
    dlg.className = 'report-dialog';
    dlg.setAttribute('aria-labelledby', 'report-title');
    dlg.innerHTML = `<form method="dialog" class="report-form">
      <h2 id="report-title">${escH(L.title)}</h2>
      <fieldset class="report-kinds"><legend>${escH(L.what)}</legend>
        ${KINDS.map(k => `<label><input type="radio" name="report-kind" value="${k}"><span>${escH(L.kinds[k])}</span></label>`).join('')}
      </fieldset>
      <label class="report-label" for="report-comment">${escH(L.comment)}</label>
      <textarea id="report-comment" rows="3" maxlength="1000" placeholder="${escH(L.holder)}"></textarea>
      <p class="report-note">${escH(L.note)}</p>
      <div class="report-actions">
        <button type="button" class="report-copy" data-report-do="copy">${escH(L.copy)}</button>
        ${REPORT_TO ? `<a class="report-mail" href="#">${escH(L.mail)}</a>` : ''}
      </div>
      <p class="report-status" role="status"></p>
      <textarea class="report-text" readonly hidden aria-label="${escH(L.text)}"></textarea>
      <button type="submit" class="report-close">${escH(L.close)}</button>
    </form>`;
    document.body.appendChild(dlg);
    const text = () => reportText(ctx, (dlg.querySelector('input[name="report-kind"]:checked') || {}).value, dlg.querySelector('#report-comment').value);
    const mail = dlg.querySelector('.report-mail'), box = dlg.querySelector('.report-text'), status = dlg.querySelector('.report-status');
    const sync = () => {
      if (mail) mail.href = `mailto:${REPORT_TO}?subject=${encodeURIComponent(`Toybox report: ${ctx.set || '-'} ${ctx.key || ''}`.trim())}&body=${encodeURIComponent(text())}`;
      if (!box.hidden) box.value = text();
    };
    dlg.addEventListener('input', e => { if (e.target !== box) { status.textContent = ''; sync(); } });
    dlg.addEventListener('change', sync);
    sync();
    dlg.querySelector('[data-report-do="copy"]').addEventListener('click', () => {
      const t = text();
      // No clipboard (an old browser, or a page that is not secure): show the report to select and copy by hand
      const fallback = () => {
        box.hidden = false; box.value = t; box.focus(); box.select();
        let ok = false;
        try { ok = document.execCommand('copy'); } catch (e) {}
        status.textContent = ok ? L.copied : L.copyFail;
        status.classList.toggle('fail', !ok);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(() => { status.textContent = L.copied; status.classList.remove('fail'); }, fallback);
      else fallback();
    });
    dlg.addEventListener('close', () => {
      dlg.remove();
      const back = rpReturn && rpReturn.isConnected ? rpReturn : document.getElementById('next');
      if (back) back.focus({ preventScroll: true });
      rpReturn = null;
    });
    // A tap on the dimmed page around the sheet closes it
    dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
  }
  // The link in the answer sheet, added here once a practice card is answered, so every app has it
  function reportLinks() {
    document.querySelectorAll('.quiz .answer-sheet.up').forEach(sheet => {
      if (sheet.querySelector('.report-row') || !sheet.querySelector('.feedback.good, .feedback.bad')) return;
      const row = document.createElement('div');
      row.className = 'report-row';
      row.innerHTML = linkHtml('sheet');
      const next = sheet.querySelector('#next');
      if (next) next.before(row); else sheet.append(row);
    });
  }
  // On the window, so it runs before the deck's own handlers (the link sits on the card, which turns on a tap)
  window.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('.report-link');
    if (!b) return;
    e.preventDefault(); e.stopPropagation();
    openReport(b);
  }, true);
  // Keys on the link or in the sheet belong to them, not to the app (Enter on the link must not also go to the next card)
  window.addEventListener('keydown', e => {
    if (e.target.closest && e.target.closest('.report-link, .report-dialog')) e.stopPropagation();
  }, true);
  window.ToyboxStudy = { setup, drawer, paras, ja, deck };
})();
