// Shared practice screen helper for every Toybox study app (with shared/study.css).
// While practising (body.fit), a long question or long answers would make the question card scroll. This
// shrinks the card's content and the answers step by step (CSS zoom) until everything fits, and resets the
// size for the next question. Browsers without zoom keep the inside scroll as a fallback.
(function () {
  const STEPS = [1, 0.92, 0.85, 0.78, 0.72, 0.66];
  let busy = false, queued = false;
  function fit() {
    if (busy) { queued = true; return; }
    if (!document.body.classList.contains('fit')) return;
    const card = document.querySelector('.quiz .q-card:not(.holds-answers)');
    if (!card) return;
    busy = true;
    const els = [...card.children, ...document.querySelectorAll('.quiz > .options, .quiz > .build, .quiz > .tiles')];
    const over = () => card.scrollHeight > card.clientHeight + 2;
    for (const z of STEPS) {
      els.forEach(el => { el.style.zoom = z === 1 ? '' : String(z); });
      if (!over()) break;
    }
    busy = false;
    if (queued) { queued = false; fit(); }
  }
  let t = 0;
  const later = () => { cancelAnimationFrame(t); t = requestAnimationFrame(fit); };
  // Apps render by replacing the page's content: refit after each change, on resize and once fonts load
  new MutationObserver(later).observe(document.documentElement, { childList: true, subtree: true });
  window.addEventListener('resize', later);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(later);
  window.ToyboxFit = { fit };
})();
