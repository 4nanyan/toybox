// OpenTuition's free lecture videos, matched to the paper's outcomes (acca/<paper>/data/lectures.js, made by
// acca/tools/lectures/build.js). Only the video ids and the chapter links are kept here; the videos play in
// YouTube's own player (youtube-nocookie), and nothing is asked of another site until the learner taps a video.
// Without the network, or where YouTube is blocked, the chapter's page on OpenTuition is the way left.
//   AccaLecture.init(dataPath) -> Promise (true once the paper has lectures)
//   AccaLecture.has(outcomeId), AccaLecture.row(outcomeId) (the line that opens the sheet), AccaLecture.open(outcomeId, label)
(() => {
  'use strict';
  const E = window.AccaEngine, A = window.Acca, esc = E.esc;
  let D = null;
  const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const PLAY = '<path d="M8 5.5v13l10.5-6.5z" fill="currentColor" stroke="none"/>', OUT = '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>', X = '<path d="M7 7l10 10M17 7L7 17"/>';
  const mins = s => `${Math.max(1, Math.round(s / 60))} min`;
  const clock = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  // A video: [id, seconds, chapter, anchor, title] and, when the outcome is taught in one section of it,
  // [..., start, the section's seconds, the section's title]
  const span = v => (v[5] ? v[6] : v[1]);
  function init(dataPath) {
    return E.load(`${dataPath}lectures.js?v=${A.DATA_V}`).then(() => { D = window[`ACCA_${A.PAPER.toUpperCase()}_LECTURES`] || null; return !!D; }, () => false);
  }
  const entry = id => (D && D.o[id]) || null;
  const chapter = n => D && D.chapters.find(c => c[0] === n);
  const chapterUrl = (c, anchor) => `${D.src}${c[2]}/${anchor ? '#' + anchor : ''}`;
  const has = id => !!entry(id);
  // The line under an outcome (its row on the part's page, the lesson's first card): what is there and how long
  function row(id) {
    const e = entry(id); if (!e) return '';
    const n = e.v.length, t = e.v.reduce((a, v) => a + span(v), 0);
    return `<button type="button" class="lx-open" data-lecture="${esc(id)}"><span class="lx-ic">${svg(PLAY)}</span>
      <span class="lx-txt"><b>${n ? 'Watch the lecture' : 'Read the chapter'}</b><small>${n ? `${n === 1 ? '1 video' : `${n} videos`} · ${mins(t)} · OpenTuition` : 'OpenTuition’s notes'}</small></span></button>`;
  }
  // The sheet: one row per video (its section's title and length); a tap puts YouTube's player in its place (a section
// plays from its start and stops at its end: YouTube's start and end). "Open in
// YouTube" plays it in YouTube's own app or site, where the learner's own account applies (no ads with Premium)
  let dlg = null;
  function open(id, label) {
    const e = entry(id); if (!e) return;
    const c = chapter(e.ch);
    if (!e.v.length && c) { window.open(chapterUrl(c), '_blank', 'noopener,noreferrer'); return; }
    if (!dlg) { dlg = document.createElement('dialog'); dlg.className = 'lx-sheet'; document.body.appendChild(dlg); dlg.addEventListener('close', () => { dlg.innerHTML = ''; }); dlg.addEventListener('click', ev => { if (ev.target === dlg) dlg.close(); }); }
    const o = label || '';
    dlg.innerHTML = `<div class="lx-box">
      <header class="lx-head"><div><p class="lx-kicker">Lecture</p><h2>${esc(c ? c[1] : 'OpenTuition')}</h2>${o ? `<p class="lx-for">${esc(o)}</p>` : ''}</div>
        <button type="button" class="lx-x" aria-label="Close">${svg(X)}</button></header>
      <ol class="lx-list">${e.v.map(([vid, sec, ch, anchor, title, start, len, part], i) => { const name = start ? part : title; return `<li><div class="lx-frame" data-v="${esc(vid)}" data-s="${start ? Math.floor(start) : 0}" data-e="${start ? Math.ceil(start + len) : 0}"><button type="button" class="lx-play" aria-label="Play: ${esc(name)}">${svg(PLAY)}</button></div>
        <p class="lx-title"><span>${i + 1}</span>${esc(name)} <small>${start ? `from ${clock(start)} · ${mins(len)}` : mins(sec)}${ch !== e.ch ? ` · chapter ${ch}` : ''}</small></p>
        <a class="lx-yt" href="https://www.youtube.com/watch?v=${encodeURIComponent(vid)}${start ? `&amp;t=${Math.floor(start)}s` : ''}" target="_blank" rel="noopener noreferrer">Open in YouTube ${svg(OUT)}</a></li>`; }).join('')}</ol>
      <p class="lx-src">Lectures by OpenTuition, played from YouTube. ${c ? `<a href="${esc(chapterUrl(c))}" target="_blank" rel="noopener noreferrer">Chapter ${c[0]} on OpenTuition ${svg(OUT)}</a>` : ''}</p>
      <p class="lx-off" hidden>No connection: the videos need the internet.</p>
    </div>`;
    dlg.querySelector('.lx-x').onclick = () => dlg.close();
    const off = () => { dlg.querySelector('.lx-off').hidden = navigator.onLine !== false; };
    off();
    dlg.querySelectorAll('.lx-frame').forEach(f => {
      f.querySelector('.lx-play').onclick = () => {
        // (one player at a time: the one playing before goes back to its button)
        dlg.querySelectorAll('.lx-frame iframe').forEach(fr => { const p = fr.parentNode; p.innerHTML = `<button type="button" class="lx-play" aria-label="Play">${svg(PLAY)}</button>`; p.querySelector('.lx-play').onclick = () => play(p); });
        play(f);
      };
    });
    function play(f) {
      off();
      f.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(f.dataset.v)}?autoplay=1${+f.dataset.s ? `&amp;start=${+f.dataset.s}&amp;end=${+f.dataset.e}` : ''}&amp;rel=0&amp;playsinline=1" title="Lecture video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
    }
    dlg.showModal();
  }
  window.AccaLecture = { init, has, row, open };
})();
