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
    // Swipe a card up (or up and to the side) to choose it. It follows the finger or the mouse, grows a little and
    // casts a deeper shadow; past the threshold it "clicks" ready (course-coloured edge, a short buzz on phones
    // that can), and on release it dips, then launches up while the other cards step aside. Let go before the
    // threshold and it springs back. Sideways swipes still move between cards
    if (!opts.some(b => b.disabled)) {
      const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const buzz = p => { try { if (navigator.vibrate) navigator.vibrate(p); } catch (err) {} };
      const limit = () => Math.min(110, box.clientHeight * 0.6);
      let drag = null, swallow = false;
      const pose = (d, dx, lift) => {
        const k = Math.min(1, lift / limit());
        return `translate(${dx * 0.35}px, ${-lift}px) rotate(${dx * 0.04}deg) scale(${1 + k * 0.05})`;
      };
      box.addEventListener('pointerdown', e => {
        const b = e.target.closest('button'); if (!b || b.disabled || (e.pointerType === 'mouse' && e.button !== 0)) return;
        drag = { b, x: e.clientX, y: e.clientY, id: e.pointerId, up: false, armed: false };
      });
      box.addEventListener('pointermove', e => {
        if (!drag || e.pointerId !== drag.id) return;
        const dx = e.clientX - drag.x, dy = drag.y - e.clientY;
        if (!drag.up && dy > 10 && dy > Math.abs(dx) * 1.1) { drag.up = true; drag.b.classList.add('lifting'); try { drag.b.setPointerCapture(e.pointerId); } catch (err) {} }
        if (!drag.up) return;
        e.preventDefault();
        // A little resistance beyond the threshold, so the card feels held
        const raw = Math.max(0, dy), lim = limit();
        const lift = raw <= lim ? raw : lim + (raw - lim) * 0.45;
        drag.b.style.transition = 'none';
        drag.b.style.transform = pose(drag, dx, lift);
        const armed = raw > lim;
        if (armed !== drag.armed) { drag.armed = armed; drag.b.classList.toggle('armed', armed); if (armed) buzz(8); }
      });
      const end = e => {
        if (!drag || e.pointerId !== drag.id) return;
        const d = drag; drag = null;
        if (!d.up) return;
        swallow = true; setTimeout(() => { swallow = false; }, 450);
        const dx = e.clientX - d.x;
        if (e.type === 'pointerup' && d.armed) {
          if (calm || !d.b.animate) { d.b.click(); return; }
          buzz([10, 40, 16]);
          // The chosen card pops up once more and lands back in its place, where it then shows right or wrong;
          // the others dim a little. Nothing disappears
          const from = d.b.style.transform || 'none';
          const lift = Math.round(limit() + 18);
          d.b.style.transition = 'none';
          d.b.animate([
            { transform: from },
            { transform: `translate(0, -${lift}px) scale(1.09)`, offset: 0.3 },
            { transform: 'translate(0, 6px) scale(0.985)', offset: 0.72 },
            { transform: 'none' }
          ], { duration: 420, easing: 'cubic-bezier(0.3, 0.7, 0.4, 1)', fill: 'forwards' });
          opts.filter(o => o !== d.b).forEach(o => o.animate([{ opacity: 1 }, { opacity: 0.45 }], { duration: 200, fill: 'forwards' }));
          setTimeout(() => { swallow = false; d.b.click(); }, 400);
        } else {
          d.b.classList.remove('lifting', 'armed');
          d.b.style.transition = calm ? 'none' : 'transform 0.42s cubic-bezier(0.2, 1.7, 0.35, 1)';
          d.b.style.transform = '';
        }
      };
      box.addEventListener('pointerup', end);
      box.addEventListener('pointercancel', end);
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
  // be read in full, and unfold again to answer. The choice holds while the same question is open
  const TILES = { en: ['Hide the words', 'Show the words'], fr: ['Masquer les mots', 'Afficher les mots'], 'zh-Hans': ['收起词块', '展开词块'],
    ja: ['単語を閉じる', '単語を開く'], ko: ['단어 조각 접기', '단어 조각 펼치기'] };
  let foldedFor = null;
  function drawer() {
    if (!document.body.classList.contains('fit')) return;
    const quiz = document.querySelector('.quiz'), build = quiz && quiz.querySelector(':scope > .build');
    if (!build || (build.previousElementSibling && build.previousElementSibling.classList.contains('tiles-btn'))) return;
    const card = quiz.querySelector('.q-card');
    const key = card ? card.textContent : '';
    if (foldedFor !== null && foldedFor !== key) foldedFor = null;
    const lang = document.documentElement.lang || 'en';
    const L = TILES[lang] || TILES[lang.split('-')[0]] || TILES.en;
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'tiles-btn';
    const show = () => {
      const closed = foldedFor === key;
      quiz.classList.toggle('tiles-folded', closed);
      btn.textContent = L[closed ? 1 : 0];
      btn.setAttribute('aria-expanded', String(!closed));
    };
    btn.addEventListener('click', e => { e.stopPropagation(); foldedFor = foldedFor === key ? null : key; show(); });
    build.before(btn);
    quiz.classList.add('has-tiles');
    show();
  }
  const later = () => { cancelAnimationFrame(t); t = requestAnimationFrame(() => { setup(); drawer(); }); };
  // Apps render by replacing the page's content: set up again after each change
  new MutationObserver(later).observe(document.documentElement, { childList: true, subtree: true });
  window.ToyboxStudy = { setup, drawer };
})();
