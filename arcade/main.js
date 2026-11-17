// The arcade's start (arcade/index.html loads it last): every other file only defines its part; this one puts
// them together: saved data, theme, language, sound, the lobby, the shared tab bar, and what happens when a
// round ends.
(() => {
  'use strict';
  const ARC = window.ARC;
  const { prefs, save, packs } = ARC;

  // Timing offsets saved by the earlier arcade were measured without the output latency taken off first; with
  // it taken off they would count twice. They start from 0 once; the first run measures again and asks.
  if (prefs.offv !== 2) { prefs.offset = 0; prefs.offv = 2; if (ARC.store.get(ARC.PREFS_KEY)) ARC.savePrefs(); }

  save.init();
  document.documentElement.lang = ARC.lang.page;
  document.body.dataset.theme = save.theme();
  document.body.classList.toggle('calm', ARC.quiet());
  ARC.loadHant();
  if (ARC.audio) ARC.audio.init();

  // A round ended (finished, failed or stopped): keep what counts, then show the result
  ARC.on('round:finish', run => {
    // (the review-box pack has one "stage" and keeps no stage records: no ladder for it)
    const staged = run.mode === 'stage' && run.stage > 0 && run.kind !== 'mine';
    const ladderBefore = staged ? save.ladder(run.trackId, run.stage) : null;
    const record = save.record(run);
    const award = save.award(run, run.words);
    // Words are judged on every difficulty, stopped and failed runs included: a word missed is a word to learn,
    // one answered right comes off the list (a coach step never reaches here)
    const noted = run.pack && run.asked && run.asked.length
      ? packs.noteWords({ pack: run.pack, diff: run.diff, asked: run.asked }) : null;
    if (record.counted && run.kind !== 'mine') {
      const stages = packs.stages(run.c, run.t);
      if (stages) save.notePackCleared(run.trackId, stages.length);
    }
    const ladderAfter = staged ? save.ladder(run.trackId, run.stage) : null;
    // (whatever goes wrong in drawing the result, the player is never left on an empty round screen)
    try { ARC.result.show(run, { record, award, noted, ladderBefore, ladderAfter }); } catch (e) { console.error(e); ARC.lobby.show(null); }
  });

  // The shared tab bar (Today, Learn, Review, Arcade, Me): on the lobby only; ARC.screen hides it in a round.
  // Mounted before the lobby is drawn, so a fault in the drawing never leaves a page without a way out
  if (window.ToyboxApp && ToyboxApp.mountTabs) ToyboxApp.mountTabs('arcade', { dark: true, lang: ARC.lang.page });
  ARC.lobby.show(save.readHash(location.hash));
  document.documentElement.classList.add('arc-ready');

  // For tests and for looking at a round from the console: read-only views of the game
  window.toyboxArcade = {
    build: ARC.V,
    state: () => (ARC.game && ARC.game.state ? ARC.game.state() : null),
    test: () => (ARC.game ? ARC.game._test : null),
    field: ARC.field || null,
    audio: () => (ARC.audio && ARC.audio.ctx ? ARC.audio.ctx.state : 'none')
  };
})();
