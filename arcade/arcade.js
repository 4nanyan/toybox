// The arcade (arcade/index.html): kept as its own file so the browser keeps its compiled code between visits
// (an inline script is compiled again on every load). V_SENT, V_ZH and PACK_SIZES come from the page.
  (() => {
    'use strict';
    const I18N = window.ARCADE_I18N;
    const ROUND_MS = 60000;
    const LANG_KEY = 'toybox-lang';
    const PREFS_KEY = 'arcade-prefs';
    // Versions of the data files, kept in step with the study apps that load them

    const $ = id => document.getElementById(id);
    const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const store = {
      get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
      set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
    };

    // ---------- Courses and tracks ----------
    // Course tabs use each language's own name: Latin script first (alphabetical), then other scripts in Unicode order
    // German names, by the English one (names that are the same in German, such as HSK 1, are not listed)
    const DE_NAMES = { 'A1 words': 'A1-Wörter', 'A2 words': 'A2-Wörter', 'B1 words': 'B1-Wörter', 'B2 words': 'B2-Wörter',
      'C1 words': 'C1-Wörter', 'C2 words': 'C2-Wörter', 'Everyday and screen': 'Alltag und Bildschirm', 'Idioms and sayings': 'Redewendungen und Sprichwörter',
      'My review boxes': 'Meine Boxen', 'Pinyin tones': 'Pinyin-Töne' };
    const N = (en, fr, zh, ja, ko) => ({ en, fr, 'zh-Hans': zh, ja, ko, de: DE_NAMES[en] || en });
    const ALL_COURSES = [
      // English, Spanish and French: the word parts of each level (sentences/data/<set>.js), like the other languages
      // (the sentence packs were too long for the lanes)
      { id: 'english', glyph: 'Aa', name: 'English', lang: 'en', study: '../english/', tracks: [
        { id: 'en-a1-words', file: 'en-a1', bpm: 100, kind: 'words', name: N('A1 words', 'Mots A1', 'A1 词汇', 'A1 単語', 'A1 단어') },
        { id: 'en-a2-words', file: 'en-a2', bpm: 120, kind: 'words', name: N('A2 words', 'Mots A2', 'A2 词汇', 'A2 単語', 'A2 단어') },
        { id: 'en-b1-words', file: 'en-b1', bpm: 110, kind: 'words', name: N('B1 words', 'Mots B1', 'B1 词汇', 'B1 単語', 'B1 단어') },
        { id: 'en-b2-words', file: 'en-b2', bpm: 130, kind: 'words', name: N('B2 words', 'Mots B2', 'B2 词汇', 'B2 単語', 'B2 단어') },
        { id: 'en-c1-words', file: 'en-c1', bpm: 105, kind: 'words', name: N('C1 words', 'Mots C1', 'C1 词汇', 'C1 単語', 'C1 단어') },
        { id: 'en-c2-words', file: 'en-c2', bpm: 125, kind: 'words', name: N('C2 words', 'Mots C2', 'C2 词汇', 'C2 単語', 'C2 단어') }
      ] },
      { id: 'spanish', glyph: 'Ññ', name: 'Español', lang: 'es', study: '../spanish/', tracks: [
        { id: 'es-a1-words', file: 'es-a1', bpm: 100, kind: 'words', name: N('A1 words', 'Mots A1', 'A1 词汇', 'A1 単語', 'A1 단어') },
        { id: 'es-a2-words', file: 'es-a2', bpm: 120, kind: 'words', name: N('A2 words', 'Mots A2', 'A2 词汇', 'A2 単語', 'A2 단어') },
        { id: 'es-b1-words', file: 'es-b1', bpm: 110, kind: 'words', name: N('B1 words', 'Mots B1', 'B1 词汇', 'B1 単語', 'B1 단어') },
        { id: 'es-b2-words', file: 'es-b2', bpm: 130, kind: 'words', name: N('B2 words', 'Mots B2', 'B2 词汇', 'B2 単語', 'B2 단어') },
        { id: 'es-c1-words', file: 'es-c1', bpm: 105, kind: 'words', name: N('C1 words', 'Mots C1', 'C1 词汇', 'C1 単語', 'C1 단어') },
        { id: 'es-c2-words', file: 'es-c2', bpm: 125, kind: 'words', name: N('C2 words', 'Mots C2', 'C2 词汇', 'C2 単語', 'C2 단어') }
      ] },
      { id: 'french', glyph: 'Éé', name: 'Français', lang: 'fr', study: '../french/', tracks: [
        { id: 'fr-a1-words', file: 'fr-a1', bpm: 100, kind: 'words', name: N('A1 words', 'Mots A1', 'A1 词汇', 'A1 単語', 'A1 단어') },
        { id: 'fr-a2-words', file: 'fr-a2', bpm: 120, kind: 'words', name: N('A2 words', 'Mots A2', 'A2 词汇', 'A2 単語', 'A2 단어') },
        { id: 'fr-b1-words', file: 'fr-b1', bpm: 110, kind: 'words', name: N('B1 words', 'Mots B1', 'B1 词汇', 'B1 単語', 'B1 단어') },
        { id: 'fr-b2-words', file: 'fr-b2', bpm: 130, kind: 'words', name: N('B2 words', 'Mots B2', 'B2 词汇', 'B2 単語', 'B2 단어') },
        { id: 'fr-c1-words', file: 'fr-c1', bpm: 105, kind: 'words', name: N('C1 words', 'Mots C1', 'C1 词汇', 'C1 単語', 'C1 단어') },
        { id: 'fr-c2-words', file: 'fr-c2', bpm: 125, kind: 'words', name: N('C2 words', 'Mots C2', 'C2 词汇', 'C2 単語', 'C2 단어') }
      ] },
      { id: 'chinese', glyph: '中', name: '中文', lang: 'zh', study: '../chinese/', tracks: [
        { id: 'pinyin', bpm: 100, kind: 'tones', file: 'pinyin', name: N('Pinyin tones', 'Tons du pinyin', '拼音声调', 'ピンインの声調', '병음 성조') },
        { id: 'hsk1', bpm: 120, kind: 'zh', file: 'hsk1', name: N('HSK 1', 'HSK 1', 'HSK 1级', 'HSK 1級', 'HSK 1급') },
        { id: 'hsk2', bpm: 110, kind: 'zh', file: 'hsk2', name: N('HSK 2', 'HSK 2', 'HSK 2级', 'HSK 2級', 'HSK 2급') },
        { id: 'hsk3', bpm: 130, kind: 'zh', file: 'hsk3', name: N('HSK 3', 'HSK 3', 'HSK 3级', 'HSK 3級', 'HSK 3급') },
        { id: 'hsk4', bpm: 105, kind: 'zh', file: 'hsk4', name: N('HSK 4', 'HSK 4', 'HSK 4级', 'HSK 4級', 'HSK 4급') },
        { id: 'hsk5', bpm: 125, kind: 'zh', file: 'hsk5', name: N('HSK 5', 'HSK 5', 'HSK 5级', 'HSK 5級', 'HSK 5급') },
        { id: 'hsk6', bpm: 100, kind: 'zh', file: 'hsk6', name: N('HSK 6', 'HSK 6', 'HSK 6级', 'HSK 6級', 'HSK 6급') },
        { id: 'hsk7-9', bpm: 120, kind: 'soon', name: N('HSK 7–9', 'HSK 7–9', 'HSK 7–9级', 'HSK 7–9級', 'HSK 7–9급') },
        { id: 'chengyu', bpm: 110, kind: 'zh', file: 'chengyu', name: N('Idioms and sayings', 'Expressions et dictons', '成语和俗语', '成語とことわざ', '성어와 속담') },
        { id: 'spoken', bpm: 130, kind: 'zh', file: 'spoken', name: N('Everyday and screen', 'Quotidien et écrans', '日常与影视', '日常とドラマ', '일상과 드라마') }
      ] },
      { id: 'japanese', glyph: 'あ', name: '日本語', lang: 'ja', study: '../japanese/', tracks: [
        { id: 'hiragana', bpm: 100, kind: 'script', file: 'hiragana', name: N('Hiragana', 'Hiragana', '平假名', 'ひらがな', '히라가나') },
        { id: 'katakana', bpm: 120, kind: 'kana', file: 'ja-kana', name: N('Katakana', 'Katakana', '片假名', 'カタカナ', '가타카나') },
        { id: 'jlpt-n5', file: 'ja-n5', bpm: 110, kind: 'words', name: N('JLPT N5', 'JLPT N5', 'JLPT N5', 'JLPT N5', 'JLPT N5') },
        { id: 'jlpt-n4', file: 'ja-n4', bpm: 130, kind: 'words', name: N('JLPT N4', 'JLPT N4', 'JLPT N4', 'JLPT N4', 'JLPT N4') },
        { id: 'jlpt-n3', file: 'ja-n3', bpm: 105, kind: 'words', name: N('JLPT N3', 'JLPT N3', 'JLPT N3', 'JLPT N3', 'JLPT N3') },
        { id: 'jlpt-n2', file: 'ja-n2', bpm: 125, kind: 'words', name: N('JLPT N2', 'JLPT N2', 'JLPT N2', 'JLPT N2', 'JLPT N2') },
        { id: 'jlpt-n1', file: 'ja-n1', bpm: 100, kind: 'words', name: N('JLPT N1', 'JLPT N1', 'JLPT N1', 'JLPT N1', 'JLPT N1') }
      ] },
      { id: 'korean', glyph: '한', name: '한국어', lang: 'ko', study: '../korean/', tracks: [
        { id: 'hangul', bpm: 100, kind: 'script', file: 'hangul', name: N('Hangul', 'Hangul', '韩文字母', 'ハングル', '한글') },
        { id: 'topik1', file: 'ko-topik1', bpm: 120, kind: 'words', name: N('TOPIK 1', 'TOPIK 1', 'TOPIK 1级', 'TOPIK 1級', 'TOPIK 1급') },
        { id: 'topik2', file: 'ko-topik2', bpm: 110, kind: 'words', name: N('TOPIK 2', 'TOPIK 2', 'TOPIK 2级', 'TOPIK 2級', 'TOPIK 2급') },
        { id: 'topik3', file: 'ko-topik3', bpm: 130, kind: 'words', name: N('TOPIK 3', 'TOPIK 3', 'TOPIK 3级', 'TOPIK 3級', 'TOPIK 3급') },
        { id: 'topik4', file: 'ko-topik4', bpm: 105, kind: 'words', name: N('TOPIK 4', 'TOPIK 4', 'TOPIK 4级', 'TOPIK 4級', 'TOPIK 4급') },
        { id: 'topik5', file: 'ko-topik5', bpm: 125, kind: 'words', name: N('TOPIK 5', 'TOPIK 5', 'TOPIK 5级', 'TOPIK 5級', 'TOPIK 5급') },
        { id: 'topik6', file: 'ko-topik6', bpm: 100, kind: 'words', name: N('TOPIK 6', 'TOPIK 6', 'TOPIK 6级', 'TOPIK 6級', 'TOPIK 6급') }
      ] }
    ];
    // Courses not shown here for now (paused in shared/toybox.js, or without word packs yet); nothing is deleted
    const PAUSED = [];
    const COURSES = ALL_COURSES.filter(c => !PAUSED.includes(c.id));
    // My review boxes: one extra pack per language with only what the learner has mastered (shared/review.js).
    // Playing it never moves words between review boxes; the review in the study apps stays separate.
    const MINE_BASE = { english: 'words', spanish: 'words', french: 'words', chinese: 'zh', japanese: 'script', korean: 'script' };
    COURSES.filter(c => c.tracks.some(t => t.kind !== 'soon')).forEach(c => c.tracks.unshift({ id: `mine-${c.id}`, bpm: 110, kind: 'mine', base: MINE_BASE[c.id], course: c.id,
      name: N('My review boxes', 'Mes boîtes de révision', '我的复习盒', '私の復習ボックス', '내 복습 상자') }));
    // Saved parts that can be played here. The arcade standard, the same in every language: cards are
    // characters, words, idioms and short set sayings, never sentences (grammar blanks, conversation lines and
    // sentence packs stay in the study apps), so every card reads at a glance while it falls
    const MINE_PART = [
      [/^zh-(hsk[1-6]|chengyu|spoken)-(words|idioms|phrases|expressions|address|screen)-(\d{1,2})-v1$/, 'chinese', 'zh'],
      [/^(hiragana)-studio-v1$/, 'japanese', 'script'],
      [/^(hangul)-studio-v1$/, 'korean', 'script'],
      // Word parts of the sentences app (en-a1-words-3-v1, ja-n5-words-1-v1, ko-topik2-words-4-v1) and its katakana
      // parts (ja-kana-katakana-1-v1), for the sets that have a pack here
      [/^((?:en|es|fr)-(?:a1|a2|b1|b2|c1|c2)|ja-n[1-5]|ko-topik[1-6])-(words)-(\d{1,2})-v1$/, null, 'words'],
      [/^(ja-kana)-(katakana|katakanaPlus)-(\d{1,2})-v1$/, null, 'kana']
    ];
    // Which course plays a sentences-app set: the one with a live pack made from that file
    const courseOfFile = file => { const c = ALL_COURSES.find(x => x.tracks.some(t => t.file === file && (t.kind === 'words' || t.kind === 'kana'))); return c ? c.id : null; };
    const minePart = pk => {
      for (const [re, course, kind] of MINE_PART) { const m = re.exec(pk); if (m) { const cid = course || courseOfFile(m[1]); return cid ? { m, course: cid, kind } : null; } }
      return null;
    };
    const mineList = courseId => (window.ToyboxReview ? ToyboxReview.boxes(id => { const f = minePart(id.slice(0, id.indexOf('|'))); return !!f && f.course === courseId; }) : []);
    const ALL_BOXES = [1, 2, 3, 4, 5, 6, 7, 8];
    // Only the boxes the player turned off are saved, so a box that fills up later is played by default
    const mineBoxes = () => { const off = new Set(Array.isArray(prefs.mineOff) ? prefs.mineOff : []); return new Set(ALL_BOXES.filter(b => !off.has(b))); };
    // A course opens on its review boxes (pack 00) when they hold words, otherwise on pack 01
    const firstTrack = c => (c.tracks[0].kind === 'mine' && !mineList(c.id).length ? 1 : 0);
    // Records only for runs with every box that has words in it
    const allBoxesOn = courseId => { const sel = mineBoxes(); return mineList(courseId).every(([, b]) => sel.has(b)); };
    // Themes: unlocked by arcade achievements in any pack, read from the saved records
    // A pack counts as cleared once every stage has a record at any difficulty; it is noted when the pack's
    // stages are known (after a run or when the pack is shown), since stage counts come with the pack's data
    const FEATS_KEY = 'arcade-feats-v1';
    function notePackCleared(c, t) {
      const songs = songsOf(c, t);
      if (!songs || songs.length < 3 || t.kind === 'mine') return;
      if (songs.every(sg => DIFF_IDS.some(d => stageBest(t, d, sg)))) {
        const f = store.get(FEATS_KEY) || {};
        if (!f.pack) { f.pack = t.id; store.set(FEATS_KEY, f); }
      }
    }
    function feats() {
      const all = Object.assign({}, store.get('arcade-best-v1') || {}, store.get('arcade-best-v2') || {}), recs = Object.values(all);
      const diffs = new Set(Object.keys(all).map(k => k.split('|')[1]).filter(d => DIFF_IDS.includes(d)));
      return { s: recs.some(r => /^S/.test(r.rank || '')), sss: !!(store.get(FEATS_KEY) || {}).gold || recs.some(r => r.gr === 'S' && r.gm === '+'), combo: Math.max(0, ...recs.map(r => r.combo || 0)),
        pack: !!(store.get(FEATS_KEY) || {}).pack, diffs: diffs.size };
    }
    const THEMES = [
      ['neon', () => true, () => ''],
      ['sunset', f => f.s, () => T.unlockS],
      ['aurora', f => f.combo >= 100, f => T.unlockCombo(Math.min(f.combo, 100), 100)],
      ['gold', f => f.sss, () => T.unlockSSS],
      ['ocean', f => f.pack, () => T.unlockPack],
      ['volt', f => f.diffs >= 4, f => T.unlockDiffs(f.diffs)]
    ];
    function applyTheme() {
      const f = feats(), ok = THEMES.find(([id, open]) => id === prefs.theme && open(f));
      document.body.dataset.theme = ok ? ok[0] : 'neon';
    }
    function renderThemes() {
      if ($('sheet').open) renderSheet();
    }
    function themesHtml() {
      const f = feats();
      const got = THEMES.filter(([, open]) => open(f)).length;
      return `<div class="themes"><span class="themes-title">${esc(T.theme)} ${got}/${THEMES.length}</span>${THEMES.map(([id, open, need]) => {
        const isOpen = open(f), on = (document.body.dataset.theme || 'neon') === id;
        // Every chip says how it is won: done (✓) or still to do (🔒)
        return `<button type="button" class="theme-chip t-${id}" data-theme-pick="${id}" aria-pressed="${on}" ${isOpen ? '' : 'disabled'}><i aria-hidden="true"></i><span class="theme-text"><span>${esc(T.themeNames[id])}</span><span class="theme-desc">${esc(T.themeDesc[id])}</span><small>${isOpen ? (id === 'neon' ? '' : '✓ ') + esc(T.themeDone[id]) : '🔒 ' + esc(need(f))}</small></span></button>`;
      }).join('')}<span class="themes-hint">${esc(T.themeHint)}</span></div>`;
    }
    // The settings sheet: calm mode, what happens when life runs out, themes, how to play
    // The version of this file as the page asked for it (its ?v=), shown at the foot of the settings, so a player can
    // tell whether the phone runs the newest build or a kept copy
    const BUILD = (() => { try { return new URL(document.currentScript.src).searchParams.get('v') || '?'; } catch (e) { return '?'; } })();
    function renderSheet() {
      const y = $('sheet-body').scrollTop;
      const lv = levelOf(xpNow()), d = daily();
      const sw = (attr, on, title, sub) => `<button type="button" class="set-row" ${attr} role="switch" aria-checked="${on}"><span><b>${esc(title)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</span><i class="sw" aria-hidden="true"></i></button>`;
      $('sheet-body').innerHTML = `
        <section class="sheet-sec"><h3>${esc(T.level)} ${lv.L}</h3>
          <div class="xpbar" role="meter" aria-label="${esc(T.level)} ${lv.L}" aria-valuemin="0" aria-valuemax="${lv.need}" aria-valuenow="${lv.into}"><i style="width:${Math.round(lv.into / lv.need * 100)}%"></i></div>
          <p class="sheet-note">${lv.into.toLocaleString()} / ${lv.need.toLocaleString()} XP · ${esc(T.xpNote)}</p></section>
        <section class="sheet-sec"><h3>${esc(T.missions)}</h3>
          <ul class="missions">${d.ids.map(id => { const n = MISSIONS[id], have = Math.min(n, d.have[id] || 0), done = have >= n;
            return `<li class="${done ? 'done' : ''}"><span class="m-check" aria-hidden="true">${done ? '✓' : ''}</span><span class="m-text">${esc(missionText(id))}</span><span class="m-prog">${done ? '+300' : `${have}/${n}`}</span></li>`; }).join('')}${(ch => (ch ? `<li class="${ch.done ? 'done' : ''}"><span class="m-check" aria-hidden="true">${ch.done ? '✓' : ''}</span><span class="m-text">${esc(T.chMission)}: ${esc(chTrackName(ch))} · ${esc(chGoal(ch))}</span><span class="m-prog">${ch.done ? `+${CH_XP}` : ''}</span></li>` : ''))(challenge())}</ul></section>
        <section class="sheet-sec"><h3>${esc(T.soundTitle)}</h3>${sw('data-music', prefs.music, T.music)}${sw('data-sound', prefs.sound, T.sound)}</section>
        <section class="sheet-sec"><h3>${esc(T.offsetTitle)}</h3>
          <div class="offset-row"><button type="button" class="off-btn" data-offset="-10" aria-label="−10 ms">−</button><b class="off-val" aria-live="polite">${(prefs.offset || 0) > 0 ? '+' : ''}${prefs.offset || 0} ms</b><button type="button" class="off-btn" data-offset="10" aria-label="+10 ms">+</button></div>
          <p class="sheet-note">${esc(T.offsetHint)}</p></section>
        <section class="sheet-sec"><h3>${esc(T.speedTitle)}</h3>
          ${speedRow()}
          <p class="sheet-note">${esc(T.speedHint)}</p></section>
        <section class="sheet-sec"><h3>${esc(T.howTitle)}</h3><p>${esc(T.how)}</p>${keysHtml()}<p class="sheet-note">${esc(T.tagline)}</p></section>
        <section class="sheet-sec">${sw('data-calm', prefs.calm, T.calm, T.calmHint)}</section>
        <section class="sheet-sec"><h3>${esc(T.lifeZero)}</h3>
          <div class="lifemode" role="group" aria-label="${esc(T.lifeZero)}">${['go', 'stop'].map(m => `<button type="button" class="diff life-opt" data-life="${m}" aria-pressed="${prefs.life === m}">${esc(m === 'go' ? T.lifeGo : T.lifeStop)}</button>`).join('')}</div>
          <p class="sheet-note">${esc(prefs.life === 'go' ? T.lifeGoHint : T.lifeStopHint)}</p></section>
        <section class="sheet-sec">${themesHtml()}</section>
        <p class="build-id">BUILD ${esc(BUILD)}</p>`;
      $('sheet-body').scrollTop = y;
    }
    // A pack's tempo (bpm in COURSES) gives it its own feel and does not rise with the level (2026-11-14): the level
    // decides how hard the words are, the difficulty how hard the playing is. Tempos cycle through 100, 120, 110, 130,
    // 105, 125 in a course, so neighbours differ (100 to 130 is the usual range of pop songs; the order is a choice)
    // Difficulty chosen by the player: tempo, time for a card to fall, and the PERFECT / GREAT windows
    // PERFECT / GREAT are answer times in ms (reading, choosing and tapping take a native speaker about a second),
    // capped at a share of the fall; minFall keeps fast packs readable. Fractions of the fall alone made EXTREME
    // impossible (0.4-0.6 s for PERFECT)
    const DIFFS = {
      EASY: { bpm: 0.8, fall: 1.5, ms: [2200, 3800], minFall: 5000 },
      NORMAL: { bpm: 1, fall: 1, ms: [1600, 2800], minFall: 3500 },
      HARD: { bpm: 1.15, fall: 0.8, ms: [1300, 2200], minFall: 2600 },
      EXTREME: { bpm: 1.3, fall: 0.62, ms: [1000, 1700], minFall: 2000 }
    };
    // Classic modes judge how soon the right answer comes (PERFECT / GREAT within ms[0] / ms[1] of the fall, as
    // shares of it); the lane rush judges timing at the line, in ms either side: PERFECT, GREAT, GOOD (the last
    // also how long a note may run past the line). Rhythm games commonly allow about ±50 ms for the best grade and
    // ±130-150 ms in all; phones add touch delay, so these lean generous, and the player can shift them (offset)
    // Note speed (the player's choice, as in arcade rhythm games): how fast notes travel down the road. Only the
    // picture changes: a note still lands at the same moment, it just appears later and moves faster, so the chart,
    // the time to read a question and the judging are the same at every speed. x1 shows a note for one fall time.
    // Below x1 a note is on the road for longer than that, so notes and question bars are made that much earlier
    // (chartFill, rushFrame) and more of them are in sight at once: at x0.5 twice as many, which is why the range
    // stops there. x0.5 to x2 in steps of 0.1 is a choice (games differ: no standard)
    const SPEED_MIN = 0.5, SPEED_MAX = 2, SPEED_STEP = 0.1;
    const speedOf = () => Math.max(SPEED_MIN, Math.min(SPEED_MAX, Math.round((Number(prefs.speed) || 1) * 10) / 10));
    const viewMs = () => G.fallMs / speedOf();
    const speedRow = () => `<div class="offset-row"><button type="button" class="off-btn" data-speed="${-SPEED_STEP}" aria-label="−${SPEED_STEP}"${speedOf() <= SPEED_MIN ? ' disabled' : ''}>−</button><b class="off-val" aria-live="polite">×${speedOf().toFixed(1)}</b><button type="button" class="off-btn" data-speed="${SPEED_STEP}" aria-label="+${SPEED_STEP}"${speedOf() >= SPEED_MAX ? ' disabled' : ''}>+</button></div>`;
    const windowsFor = (D, fallMs) => [Math.min(D.ms[0] / fallMs, 0.6), Math.min(D.ms[1] / fallMs, 0.85)];
    // Lane rush pace: beats a note falls (short words read at a glance, so far fewer than a classic card) and the
    // gap between the question's four answers (half a beat on HARD and EXTREME: eighth notes)
    const RUSH_FALL = { EASY: 6, NORMAL: 5, HARD: 5, EXTREME: 4 };
    const RUSH_WIN = { EASY: [110, 180, 260], NORMAL: [90, 150, 230], HARD: [75, 125, 200], EXTREME: [60, 105, 170] };
    // Beats a card takes to reach the line: a whole number, so every card lands on a beat
    const fallBeatsOf = (D, beatMs, t) => Math.max(Math.ceil(D.minFall / beatMs), Math.round(FALL_BEATS[t.base || t.kind] * D.fall));
    const DIFF_IDS = Object.keys(DIFFS);
    // Track level from its base tempo: 90 BPM is Lv.1, 150 BPM is Lv.7
    const lvOf = t => 1 + Math.round((t.bpm - 90) / 10);
    // Stage sizes of every pack, so the lobby shows stages, cards and cleared counts without fetching a pack's data
    // Card counts per track: counted from a track's data once it is loaded, from PACK_SIZES before that
    const COUNTS = {};
    const lvCount = (c, t) => COUNTS[c.id + '/' + t.id] || (previewOf(c, t) || []).reduce((n, sg) => n + sg.size, 0);
    // Rough playing time of an all-cards run: per card, half a beat waiting for the spawn, about 45% of
    // the fall time to answer, and the short pause after a hit; plus ~10% for missed cards coming back
    function estMinutes(c, t, cards) {
      const n = cards || lvCount(c, t);
      if (!n) return 0;
      // A lane rush lands one question bar per fall (RUSH_FALL beats)
      const beat = 60000 / bpmOf(t);
      return (n * RUSH_FALL[prefs.diff] * beat) / 60000;
    }
    // How many beats a card takes to reach the line: longer prompts get more time
    const FALL_BEATS = { script: 6, kana: 6, tones: 6, zh: 8, words: 8, sent: 14 };

    // ---------- Language and prefs ----------
    // A language marked hidden (German, until its content is ready) is neither offered nor detected
    const LANGS = I18N.langs.filter(l => !l.hidden);
    const LANG_IDS = LANGS.map(l => l.id);
    function detectLang() {
      let stored = null;
      try { stored = localStorage.getItem(LANG_KEY); } catch (e) {}
      if (stored && LANG_IDS.includes(stored)) return stored;
      for (const l of navigator.languages || [navigator.language || 'en']) {
        const x = l.toLowerCase();
        const id = x.startsWith('zh') ? (/^zh-(hant|tw|hk|mo)\b/.test(x) ? 'zh-Hant' : 'zh-Hans') : x.split('-')[0];
        if (LANG_IDS.includes(id)) return id;
      }
      return 'en';
    }
    // pageLang: the page language (picker, <html lang>, saved choice); lang: the language of the texts and data read.
    // zh-Hant reads the zh-Hans texts, and shared/hant.js converts them on the page.
    const dataLang = l => (l === 'zh-Hant' ? 'zh-Hans' : l);
    let pageLang = detectLang();
    let lang = dataLang(pageLang);
    function loadHant() {
      if (pageLang !== 'zh-Hant' || window.ToyboxHant || document.getElementById('hant-js')) return;
      const de = document.documentElement, show = () => { de.style.visibility = ''; };
      de.style.visibility = 'hidden';
      const s = document.createElement('script');
      s.id = 'hant-js';
      s.src = '../shared/hant.js?v=2026-11-12.63';
      s.onload = s.onerror = show;
      setTimeout(show, 4000);
      document.head.appendChild(s);
    }
    // In-game signals stay in English in every language, as in rhythm games (combo, fever, pace, life, FAILED,
    // STOPPED); what has to be read and understood (card questions, the answer, notes and settings) is localized
    const GAME_EN = { combo: 'COMBO', comboCall: n => `${n} COMBO!`, newPace: 'NEW BEST PACE!', ahead: 'AHEAD', behind: 'BEHIND',
      toNext: n => `NEXT IN ${n}`, feverBreak: 'FEVER BREAK', stopped: 'STOPPED', failed: 'FAILED', notRecorded: 'NO RECORD', life: 'LIFE' };
    const textsFor = l => Object.assign({}, I18N.ui[l], GAME_EN);
    let T = textsFor(lang);
    const reducedMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    const prefs = Object.assign({ sound: true, music: true, calm: reducedMotion, diff: 'EASY', mode: 'time', life: 'go' }, store.get(PREFS_KEY) || {});
    // Music is on by default (it starts on the first tap or key press, since browsers allow no sound before
    // one); turning it off is remembered
    if (!['time', 'all'].includes(prefs.mode)) prefs.mode = 'time';
    if (!DIFFS[prefs.diff]) prefs.diff = 'NORMAL';
    const bpmOf = t => Math.round(t.bpm * DIFFS[prefs.diff].bpm);
    const pick = f => f[lang] || f.en;

    // ---------- Sound (Web Audio, synthesized; no files) ----------
    const SCALE = [261.63, 293.66, 329.63, 349.23, 392.0, 440.0, 493.88]; // C4 D4 E4 F4 G4 A4 B4
    const DECK_OPEN = 20000; // the deck filter's resting cutoff in Hz: everything passes
    const Audio = {
      ctx: null, out: null, noiseBuf: null, keepAlive: null,
      // Called from a tap or key press: browsers only start audio after a user gesture
      init() {
        // iPhones mute Web Audio with the silent switch; ask for "playback" audio where Safari supports it
        try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
        if (!this.ctx) {
          try {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
            this.wire();
          } catch (e) { this.ctx = null; return; }
        }
        if (this.ctx.state !== 'running') this.ctx.resume().catch(() => {});
        // A silent one-sample sound unlocks audio on older iPhones
        try { const src = this.ctx.createBufferSource(); src.buffer = this.ctx.createBuffer(1, 1, 22050); src.connect(this.ctx.destination); src.start(0); } catch (e) {}
        // Older iPhones without audioSession: a looping silent media element moves audio out of "ringer" mode
        if (!navigator.audioSession && /iP(hone|ad|od)|Macintosh/.test(navigator.userAgent) && 'ontouchend' in document) {
          try {
            if (!this.keepAlive) { this.keepAlive = document.createElement('audio'); this.keepAlive.src = silentWav(); this.keepAlive.loop = true; this.keepAlive.setAttribute('playsinline', ''); }
            const pr = this.keepAlive.play(); if (pr) pr.catch(() => {});
          } catch (e) {}
        }
      },
      rest() { try { if (this.keepAlive) this.keepAlive.pause(); } catch (e) {} },
      // The sound paths of the context (init; tests render sounds to a file through the same paths)
      wire() {
        const c = this.ctx;
        // The last stage for both paths: a soft clip, so the music and the play sounds together never go past full
        // scale (straight up to 0.7, bending toward 1 above it; the input is scaled so that sums up to 1.5 fit)
        const end = c.createWaveShaper(), N = 2049, curve = new Float32Array(N), pre = c.createGain();
        for (let i = 0; i < N; i++) { const x = (i / (N - 1) * 2 - 1) * 1.5, a = Math.abs(x); curve[i] = Math.sign(x) * (a <= 0.7 ? a : 0.7 + 0.3 * Math.tanh((a - 0.7) / 0.3)); }
        end.curve = curve; pre.gain.value = 1 / 1.5; pre.connect(end).connect(c.destination);
        // Everything goes through a compressor so loud hits don't clip and quiet ones stay audible
        const comp = c.createDynamicsCompressor();
        const master = c.createGain(); master.gain.value = 0.9;
        // On phones and tablets the effects lose the deep bass the speaker cannot play anyway: that energy
        // makes the speaker's protection turn the whole output down, which sounds like the music dipping
        if (window.matchMedia && matchMedia('(pointer: coarse)').matches) {
          const hp = c.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 160; hp.Q.value = 0.7;
          master.connect(hp).connect(comp).connect(pre);
        } else master.connect(comp).connect(pre);
        this.out = master;
        // The music has its own path, so hits and misses never push it down through a compressor: musicOut, the
        // deck filter (open; a miss closes it for a moment: see cut), its own compressor (the stacked voices of
        // a drop must not clip) and a trim (the compressor adds make-up gain; 0.6 leaves headroom for the play
        // sounds: a choice). `pump` carries everything but the drums and is ducked on each kick (Music.voices)
        this.musicOut = c.createGain(); this.musicOut.gain.value = 0.8;
        this.deck = c.createBiquadFilter(); this.deck.type = 'lowpass'; this.deck.frequency.value = DECK_OPEN; this.deck.Q.value = 0.7;
        const mc = c.createDynamicsCompressor(); mc.threshold.value = -12; mc.ratio.value = 8; mc.attack.value = 0.004; mc.release.value = 0.12;
        const trim = c.createGain(); trim.gain.value = 0.6;
        this.musicOut.connect(this.deck).connect(mc).connect(trim).connect(pre);
        this.pump = c.createGain(); this.pump.connect(this.musicOut);
        const len = c.sampleRate * 0.5;
        this.noiseBuf = c.createBuffer(1, len, c.sampleRate);
        const d = this.noiseBuf.getChannelData(0);
        for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      },
      env(node, t, vol, dur) {
        const g = this.ctx.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(vol, t + 0.005);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        node.connect(g).connect(this.out);
        return g;
      },
      noise(t, dur, vol, type, freq) {
        const s = this.ctx.createBufferSource(); s.buffer = this.noiseBuf;
        const f = this.ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq;
        s.connect(f); this.env(f, t, vol, dur); s.start(t); s.stop(t + dur + 0.02);
        return f;
      },
      ok() { return prefs.sound && this.ctx && this.ctx.state === 'running'; },
      // Kick: a falling tone plus a click, so phone speakers (which drop low notes) still hear the beat
      kick() {
        if (!this.ok()) return;
        const t = this.ctx.currentTime, o = this.ctx.createOscillator();
        o.frequency.setValueAtTime(180, t); o.frequency.exponentialRampToValueAtTime(60, t + 0.12);
        this.env(o, t, 0.5, 0.15); o.start(t); o.stop(t + 0.17);
        this.noise(t, 0.02, 0.25, 'bandpass', 1800);
      },
      hat() { if (this.ok()) this.noise(this.ctx.currentTime, 0.04, 0.12, 'highpass', 6000); },
      // ---- The play sounds are a DJ's kit (2026-11-16, owner: every sound as if the player were the DJ) ----
      // A hit is a pad of the sampler: a short pluck (PADS: the theme's colour) with a click. In a round its note is
      // a tone of the chord sounding at that moment (at: the note's time on the game clock), one per lane from low to
      // high, so a pattern of notes is heard as a melody over the music; elsewhere (theme preview) the pitch climbs
      // one scale step per combo. An octave up for small speakers. kind: 'tap' (default), 'end' (a long note held to
      // its end: the same note higher and softer, with a little air) or 'word' (a question answered: the cue of the
      // set, the whole chord as a stab with a clap, thrown into an echo of two repeats a dotted eighth apart).
      // Quieter than the hits before (owner: they were hard to listen to); no thump under the note
      hit(combo, lane, at, kind) {
        if (!this.ok()) return;
        const t = this.ctx.currentTime, P = PADS[document.body.dataset.theme] || PADS.neon, step = Math.min(combo - 1, 20);
        let freq = SCALE[step % 7] * 2 * Math.pow(2, Math.floor(step / 7) + Music.key().shift / 12), tones = null;
        if (lane != null && G && G.start) {
          tones = Music.tonesAt(barAt(at || performance.now()));
          freq = (lane < tones.length ? tones[lane] : tones[lane - tones.length] * 2) * 2;
        }
        if (kind === 'end') { this.pluck(freq * 2, t, 0.1, P.vol * 0.5, P.wave, P.cut); this.noise(t, 0.05, 0.04, 'highpass', 7000); return; }
        this.pluck(freq, t, 0.13, P.vol, P.wave, P.cut); this.noise(t, 0.012, 0.08, 'bandpass', 2600);
        if (kind === 'word' && tones) {
          const d = beatMsAt(at || performance.now()) / 1000 * 0.75;
          this.clap(t, 0.13);
          [1, 0.4, 0.16].forEach((k, i) => this.supersaw(tones, t + i * d, 0.2, 0.034 * k));
        }
      },
      // The fader cut: the deck filter closes on the music and opens again over len seconds
      cut(len) {
        if (!this.deck || !this.ctx) return;
        const f = this.deck.frequency, t = this.ctx.currentTime;
        f.cancelScheduledValues(t); f.setValueAtTime(420, t); f.exponentialRampToValueAtTime(DECK_OPEN, t + len);
      },
      // A miss: the record is braked for a moment (a tone falling away, no noise) and the music is cut and comes back
      scratch() {
        if (!this.ok()) return;
        const t = this.ctx.currentTime, o = this.ctx.createOscillator(); o.type = 'sawtooth';
        o.frequency.setValueAtTime(300, t); o.frequency.exponentialRampToValueAtTime(55, t + 0.2);
        const f = this.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900;
        o.connect(f); this.env(f, t, 0.1, 0.22); o.start(t); o.stop(t + 0.24);
        this.cut(0.35);
      },
      // A slide caught in its next lane: the record pushed (up: to the right) or pulled back (to the left) under
      // the finger, one short scratch
      wick(up) {
        if (!this.ok()) return;
        const t = this.ctx.currentTime, a = up ? 700 : 2600, b = up ? 2600 : 700;
        const f = this.noise(t, 0.07, 0.28, 'bandpass', a); f.Q.value = 5; f.frequency.exponentialRampToValueAtTime(b, t + 0.06);
        const o = this.ctx.createOscillator(); o.type = 'sawtooth';
        o.frequency.setValueAtTime(a / 2, t); o.frequency.exponentialRampToValueAtTime(b / 2, t + 0.06);
        const lp = this.ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2400;
        o.connect(lp); this.env(lp, t, 0.1, 0.07); o.start(t); o.stop(t + 0.09);
      },
      // A flick: the record spun forward, a longer scratch swept upward (softer in calm mode)
      whoosh() {
        if (!this.ok()) return;
        const t = this.ctx.currentTime, k = prefs.calm ? 0.5 : 1;
        const f = this.noise(t, 0.16, 0.26 * k, 'bandpass', 600);
        f.frequency.exponentialRampToValueAtTime(5200, t + 0.14); f.Q.value = 4;
        const o = this.ctx.createOscillator(); o.type = 'sawtooth';
        o.frequency.setValueAtTime(260, t); o.frequency.exponentialRampToValueAtTime(1500, t + 0.12);
        const lp = this.ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2800;
        o.connect(lp); this.env(lp, t, 0.08 * k, 0.14); o.start(t); o.stop(t + 0.16);
      },
      // A neon sign being written in light (see SIGNS): one soft glass note for each stroke as the light starts down
      // it, climbing the minor pentatonic scale in the pack's key, so each sign has its own little run; then, as the
      // whole sign swells, an open fifth an octave up that rings out. Pure tones only (a sine with a faint overtone
      // above it): nothing buzzes, clicks or crackles. Calm mode: only the closing fifth, softer
      neon(strokes) {
        if (!this.ok()) return;
        const t = this.ctx.currentTime + 0.01, k = prefs.calm ? 0.6 : 1, base = 440 * Math.pow(2, Music.key().shift / 12);
        const PENTA = [0, 3, 5, 7, 10, 12, 15, 17], n = prefs.calm ? 0 : Math.min(strokes || 0, PENTA.length), step = SIGN_STEP / 1000;
        for (let i = 0; i < n; i++) {
          const f = base * Math.pow(2, PENTA[i] / 12), at = t + i * step;
          this.tone(f, at, 0.2, 0.1, 'sine'); this.tone(f * 2.76, at, 0.09, 0.012, 'sine');
        }
        const end = t + n * step + 0.14;
        [2, 3].forEach((m, i) => this.tone(base * m, end, 0.7, (i ? 0.045 : 0.08) * k, 'sine'));
      },
      // A short "click" for each step of the wheel (drrrr when dragged)
      tick(high) {
        if (!this.ok()) return;
        const t = this.ctx.currentTime;
        this.noise(t, 0.018, 0.3, 'highpass', high ? 4000 : 2500);
        const o = this.ctx.createOscillator(); o.frequency.setValueAtTime(high ? 2600 : 2000, t); o.frequency.exponentialRampToValueAtTime(high ? 1700 : 1300, t + 0.03);
        this.env(o, t, 0.1, 0.035); o.start(t); o.stop(t + 0.04);
      },
      // Timed voices for the music: they play at time t on the audio clock
      tone(freq, t, dur, vol, type, lp) {
        const o = this.ctx.createOscillator(); o.type = type || 'triangle'; o.frequency.value = freq;
        let node = o;
        if (lp) { const f = this.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = lp; o.connect(f); node = f; }
        this.env(node, t, vol, dur); o.start(t); o.stop(t + dur + 0.02);
      },
      kickAt(t, vol) {
        const o = this.ctx.createOscillator();
        o.frequency.setValueAtTime(170, t); o.frequency.exponentialRampToValueAtTime(55, t + 0.12);
        this.env(o, t, vol, 0.15); o.start(t); o.stop(t + 0.17);
        this.noise(t, 0.015, vol * 0.4, 'bandpass', 1800);
      },
      // Club drums and synths for the game's music (Music.voices)
      // Kick: a sine falling fast from 160 to 45 Hz for the body, a short knock higher up (what a phone speaker can
      // play of a kick) and a click
      clubKick(t, vol) {
        const c = this.ctx, o = c.createOscillator();
        o.frequency.setValueAtTime(160, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.11);
        this.env(o, t, vol, 0.24); o.start(t); o.stop(t + 0.26);
        const k = c.createOscillator(); k.type = 'triangle';
        k.frequency.setValueAtTime(320, t); k.frequency.exponentialRampToValueAtTime(110, t + 0.04);
        this.env(k, t, vol * 0.45, 0.06); k.start(t); k.stop(t + 0.08);
        this.noise(t, 0.012, vol * 0.3, 'highpass', 3000);
      },
      // Pluck: a wave through a filter that snaps shut, the short bright note of club music
      pluck(freq, t, dur, vol, type, cutoff) {
        const o = this.ctx.createOscillator(); o.type = type || 'sawtooth'; o.frequency.value = freq;
        const f = this.ctx.createBiquadFilter(); f.type = 'lowpass'; f.Q.value = 2;
        f.frequency.setValueAtTime(cutoff || 4000, t); f.frequency.exponentialRampToValueAtTime(Math.max(300, (cutoff || 4000) / 8), t + dur);
        o.connect(f); this.env(f, t, vol, dur); o.start(t); o.stop(t + dur + 0.02);
      },
      // Clap: three quick bursts and a tail
      clap(t, vol) {
        [0, 0.011, 0.023].forEach(d => this.noise(t + d, 0.02, vol * 0.7, 'bandpass', 1300));
        this.noise(t + 0.03, 0.14, vol, 'bandpass', 1500);
      },
      // Riser: noise swept upward, growing louder, cut off at its end
      riser(t, len, vol) {
        const c = this.ctx, src = c.createBufferSource(); src.buffer = this.noiseBuf; src.loop = true;
        const f = c.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 2; f.frequency.setValueAtTime(400, t); f.frequency.exponentialRampToValueAtTime(10000, t + len);
        const g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + len); g.gain.exponentialRampToValueAtTime(0.0001, t + len + 0.03);
        src.connect(f).connect(g).connect(this.out); src.start(t); src.stop(t + len + 0.05);
      },
      // Supersaw stab: each chord tone as three saws a few cents apart, through a filter that closes as it rings
      supersaw(tones, t, dur, vol) {
        const c = this.ctx, f = c.createBiquadFilter(); f.type = 'lowpass'; f.Q.value = 1.2;
        f.frequency.setValueAtTime(5200, t); f.frequency.exponentialRampToValueAtTime(900, t + dur);
        this.env(f, t, vol, dur);
        tones.slice(0, 3).forEach(fq => [-9, 0, 9].forEach(cents => {
          const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = fq; o.detune.value = cents;
          o.connect(f); o.start(t); o.stop(t + dur + 0.02);
        }));
      },
      // Fever level-up: a short sweep of noise upward, then a clap and the home chord as a stab, an octave up from
      // the second level
      feverUp(lvl) {
        if (!this.ok()) return;
        const t = this.ctx.currentTime, tones = Music.homeTones().map(f => f * (lvl >= 2 ? 2 : 1));
        this.riser(t, 0.26, 0.14);
        this.clap(t + 0.27, 0.13); this.supersaw(tones, t + 0.27, 0.3, 0.035);
      },
      // Fever break (or the life running out): the turntable is switched off, the pitch winds down and the music is
      // cut for longer
      drop() {
        if (!this.ok()) return;
        const t = this.ctx.currentTime, o = this.ctx.createOscillator(); o.type = 'sawtooth';
        o.frequency.setValueAtTime(480, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.5);
        const f = this.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(1600, t); f.frequency.exponentialRampToValueAtTime(300, t + 0.5);
        o.connect(f); this.env(f, t, 0.1, 0.55); o.start(t); o.stop(t + 0.6);
        this.cut(0.8);
      },
      // Combo milestones, a gold word, a new best: the home chord as a stab thrown into an echo (three repeats, each
      // softer) under a short splash
      milestone() {
        if (!this.ok()) return;
        const t = this.ctx.currentTime, tones = Music.homeTones().map(f => f * 2);
        [1, 0.55, 0.3].forEach((k, i) => this.supersaw(tones, t + i * 0.13, 0.2, 0.03 * k));
        this.noise(t, 0.3, 0.06, 'highpass', 6500);
      },
      // The rank lands with a low thump and a chord that is brighter for better ranks
      stamp(rank) {
        if (!this.ok()) return;
        const t = this.ctx.currentTime, k = this.ctx.createOscillator();
        k.frequency.setValueAtTime(140, t); k.frequency.exponentialRampToValueAtTime(45, t + 0.25);
        this.env(k, t, 0.6, 0.3); k.start(t); k.stop(t + 0.32);
        const chord = { 'S+': [523.25, 659.25, 783.99, 1046.5], S: [523.25, 659.25, 783.99], A: [440, 554.37, 659.25], B: [392, 493.88], C: [349.23, 440], D: [293.66, 349.23], F: [220, 261.63] }[rank] || [];
        chord.forEach(fq => { const o = this.ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = fq; const f = this.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 2400; o.connect(f); this.env(f, t + 0.04, 0.07, 0.9); o.start(t + 0.04); o.stop(t + 1); });
      },
    };
    // ---------- Music ----------
    // Two kinds. The lobby plays the theme's soft loop (STYLES): the theme picks the style, the pack the key and
    // one of the style's two chord loops. A round plays its own club song (CLUB, PADS and Music.voices below).
    // Judging, scoring and the miss sound are the same everywhere, so records stay comparable.
    // Chords are [bass root, chord tones…] in semitones from A (A2 for the root, A4 for the tones).
    // The lead pattern has one character per sixteenth: a = arpeggio note, s = chord stab.
    const STYLES = {
      neon: { // synthwave: the original loop
        progs: [[[0, 0, 3, 7], [-4, -4, 0, 3], [3, 3, 7, 10], [-2, -2, 2, 5]], [[0, 0, 3, 7], [-2, -2, 2, 5], [-4, -4, 0, 3], [-5, -5, -1, 2]]],
        swing: 0, pad: 0,
        lead: { type: 'triangle', vol: 0.06, len: 0.9, pat: '.a.a.a.a.a.a.a.a' }
      },
      sunset: { // city pop: seventh chords, a light swing, offbeat stabs
        progs: [[[-4, -4, 0, 3, 7], [-5, -5, -2, 2, 5], [-7, -7, -4, 0, 3], [3, 3, 7, 10, 14]], [[-7, -7, -4, 0, 3], [-2, -2, 2, 5, 8], [3, 3, 7, 10, 14], [0, 0, 3, 7, 10]]],
        swing: 0.12, pad: 0,
        lead: { type: 'sine', vol: 0.08, len: 1, stab: 1.5, pat: '..a...s...a...s.' }
      },
      aurora: { // ambient: a soft pad and a bell arpeggio
        progs: [[[0, 0, 3, 7, 10], [-4, -4, 0, 3, 7], [3, 3, 7, 10, 14], [-2, -2, 2, 7, 10]], [[3, 3, 7, 10, 14], [-2, -2, 2, 7, 10], [0, 0, 3, 7, 10], [-4, -4, 0, 3, 7]]],
        swing: 0, pad: 0.045,
        lead: { type: 'sine', vol: 0.07, len: 2, pat: 'a.a.a.a.a.a.a.a.' }
      },
      ocean: { // chill: long bass notes, a lead with an echo, soft sixteenth hats
        progs: [[[0, 0, 3, 7, 10], [-7, -7, -4, 0, 3], [-4, -4, 0, 3, 7], [-5, -5, -2, 2, 5]], [[-4, -4, 0, 3, 7], [3, 3, 7, 10, 14], [-5, -5, -2, 2, 5], [0, 0, 3, 7, 10]]],
        swing: 0.08, pad: 0.035,
        lead: { type: 'triangle', vol: 0.07, len: 1, echo: true, pat: '.a....a...a.....' }
      },
      volt: { // electro: a driving octave bass, square stabs, open hats
        progs: [[[0, 0, 3, 7], [0, 0, 3, 7], [-4, -4, 0, 3], [-2, -2, 2, 5]], [[0, 0, 3, 7], [3, 3, 7, 10], [-7, -7, -3, 0], [-4, -4, 0, 3]]],
        swing: 0, pad: 0,
        lead: { type: 'square', lp: 2500, vol: 0.04, len: 0.5, stab: 0.6, pat: '...s..s...s...s.' }
      },
      gold: { // disco and funk: an octave bass, brass stabs, open hats on the offbeat
        progs: [[[0, 0, 3, 7, 10], [-7, -7, -3, 0, 3], [-4, -4, 0, 3, 7], [-5, -5, -1, 2, 5]], [[-7, -7, -4, 0, 3], [-2, -2, 2, 5, 8], [3, 3, 7, 10, 14], [0, 0, 4, 7, 10]]],
        swing: 0.06, pad: 0,
        lead: { type: 'sawtooth', lp: 2200, vol: 0.05, len: 0.8, stab: 0.9, pat: '...a..s....a..s.' }
      }
    };
    // Keys a pack can be in, in semitones from A minor: small steps keep the bass where speakers can play it
    const KEYS = [0, 2, -2, 3, -3, 5, -4];
    // The round's song (2026-11-16): its own chords, bass, hook and voices, nothing shared with the lobby loop of
    // STYLES (owner: the club track still had the old loop's frame under it). Per theme: two chord loops (the pack
    // picks one, as in the lobby) and the colour of its plucks (wave, filter cutoff in Hz, volume: the same colour
    // as the theme's pads, PADS). Chords as in STYLES: [bass root, chord tones] in semitones from A.
    // Patterns, one character per sixteenth: CLUB_STAB the chorus's chord stabs (3 + 3 + 4 + 3 + 3 sixteenths);
    // HOOK_V and HOOK_C the top line of the verse and of the chorus for even and odd bars (0 to 2: that tone of
    // the chord, 3: its lowest tone an octave up)
    const CLUB_STAB = 'x..x..x...x..x..';
    const HOOK_V = ['0.....2..1......', '0.....2..3......'], HOOK_C = ['2..2..1...0..1..', '2..2..3...2..1..'];
    const CH = { Am: [0, 0, 3, 7], C: [3, 3, 7, 10], Dm: [-7, -7, -4, 0], Em: [-5, -5, -2, 2], F: [-4, -4, 0, 3], G: [-2, -2, 2, 5] };
    const PADS = {
      neon: { wave: 'sawtooth', cut: 4200, vol: 0.3 }, sunset: { wave: 'triangle', cut: 6000, vol: 0.29 }, aurora: { wave: 'triangle', cut: 3000, vol: 0.28 },
      ocean: { wave: 'triangle', cut: 2400, vol: 0.26 }, volt: { wave: 'square', cut: 3600, vol: 0.185 }, gold: { wave: 'sawtooth', cut: 2800, vol: 0.33 }
    };
    const CLUB = {
      neon: [[CH.F, CH.G, CH.Am, CH.C], [CH.Am, CH.C, CH.G, CH.Dm]],
      sunset: [[CH.Am, CH.Em, CH.F, CH.Dm], [CH.Am, CH.G, CH.F, CH.G]],
      aurora: [[CH.Dm, CH.F, CH.Am, CH.G], [CH.F, CH.Am, CH.G, CH.Em]],
      ocean: [[CH.Am, CH.Am, CH.F, CH.G], [CH.Am, CH.C, CH.G, CH.Dm]],
      volt: [[CH.Am, CH.G, CH.F, CH.G], [CH.Am, CH.Em, CH.F, CH.Dm]],
      gold: [[CH.F, CH.Am, CH.G, CH.Em], [CH.Dm, CH.F, CH.Am, CH.G]]
    };
    const clubOf = () => CLUB[document.body.dataset.theme] || CLUB.neon;
    const styleOf = () => STYLES[document.body.dataset.theme] || STYLES.neon;
    // Song form of a round (the music and the chart both follow it): sections of SEC_BARS bars (one turn of the
    // chord loop) in the cycle verse, build, chorus. The chart is thinner in a verse, grows through a build and is
    // denser in a chorus, by SEC_SWING either way, so the average over a cycle is what it was (4 bars and 0.3 are
    // choices made by ear: no standard exists). The bar count runs on the game clock from the start of the round
    const SEC_BARS = 4, SEC_KINDS = ['verse', 'build', 'chorus'], SEC_SWING = 0.3;
    // The tempo of a round moves like a DJ's set (2026-11-14): it can change where a section starts, one step of
    // TEMPO_STEP at a time and never further than TEMPO_STEPS steps from the pack's tempo (4% and 8%: 8% is the usual
    // pitch range of a DJ deck, half of it per step; conventions, not a standard). The step follows the play since
    // the last decision: a clean stretch (no miss, accuracy at rank SS, TEMPO_UP) goes up, a rough one (under rank
    // A, TEMPO_DOWN) or a run whose life ran out comes down, anything else stays; fewer than TEMPO_MIN notes decide
    // nothing. The music announces a change through the last half bar (a riser up, a falling sweep down).
    // G.tempo is the map: segments { beat, t, ms, k } (first beat, its time, beat length, step). A section's tempo
    // is decided when something first asks for a time in it (the chart is laid out a fall or more ahead), so a
    // decision reflects the play of about one section earlier. Times ahead always come from timeOf
    const TEMPO_STEP = 0.04, TEMPO_STEPS = 2, TEMPO_UP = 95, TEMPO_DOWN = 80, TEMPO_MIN = 4;
    const segAtBeat = b => { const T = G.tempo; let i = T.length - 1; while (i > 0 && T[i].beat > b) i--; return T[i]; };
    const segAtTime = t => { const T = G.tempo; let i = T.length - 1; while (i > 0 && T[i].t > t) i--; return T[i]; };
    const beatOf = t => { const sg = segAtTime(t); return sg.beat + (t - sg.t) / sg.ms; };
    const beatMsAt = t => segAtTime(t).ms;
    function timeOf(b) {
      while (b >= G.tempoNext) {
        const last = G.tempo[G.tempo.length - 1], k = tempoDecide(last.k), at = G.tempoNext;
        if (k !== last.k) G.tempo.push({ beat: at, t: last.t + (at - last.beat) * last.ms, ms: G.beatMs / (1 + k * TEMPO_STEP), k });
        G.tempoNext += SEC_BARS * 4;
      }
      const sg = segAtBeat(b);
      return sg.t + (b - sg.beat) * sg.ms;
    }
    function tempoDecide(k) {
      const n = G.secN || 0, acc = n ? G.secPts / n : 0, miss = G.secMiss || 0;
      G.secN = G.secPts = G.secMiss = 0;
      if (n < TEMPO_MIN) return k;
      if (G.failed || acc < TEMPO_DOWN) return Math.max(-TEMPO_STEPS, k - 1);
      if (acc >= TEMPO_UP && !miss) return Math.min(TEMPO_STEPS, k + 1);
      return k;
    }
    // Every judged note counts toward the next tempo decision
    const tempoTally = grade => { G.secN = (G.secN || 0) + 1; G.secPts = (G.secPts || 0) + { PERFECT: 100, GREAT: 80, GOOD: 50, MISS: 0 }[grade]; if (grade === 'MISS') G.secMiss = (G.secMiss || 0) + 1; };
    // -1, 0 or 1: whether the tempo changes on this beat (a section's first)
    const tempoTurn = b => { const T = G && G.tempo; if (!T) return 0; for (let i = 1; i < T.length; i++) if (T[i].beat === b) return T[i].ms < T[i - 1].ms ? 1 : -1; return 0; };
    const barAt = at => (G && G.start && G.tempo ? Math.max(0, Math.floor(beatOf(at + 1) / 4)) : 0);
    const sectionOf = bar => ({ kind: SEC_KINDS[Math.floor(bar / SEC_BARS) % SEC_KINDS.length], bar: bar % SEC_BARS });
    // How dense the chart is at a moment: 1 - SEC_SWING in a verse, rising evenly through a build, 1 + SEC_SWING in a chorus
    const densityAt = at => {
      if (!G || !G.start || !G.tempo) return 1;
      const bars = Math.max(0, beatOf(at + 1) / 4), sec = sectionOf(Math.floor(bars));
      return sec.kind === 'verse' ? 1 - SEC_SWING : sec.kind === 'chorus' ? 1 + SEC_SWING : 1 - SEC_SWING + 2 * SEC_SWING * ((bars % SEC_BARS) / SEC_BARS);
    };
    // The music builds with the play: drums alone at first, then the bass, then chords and the lead, one layer for
    // every LAYER_RUN hits in a row (a bar of beats: a choice). A miss takes the top layer away; the bass, once in,
    // stays, so a player who misses often still hears a song
    const LAYER_RUN = 4, LAYER_MAX = 2;
    const Music = {
      timer: null, next: 0, step: 0, bpm: 120, mode: 'lobby', fever: 0, level: 1, layer: 2,
      playing() { return !!this.timer; },
      // The pack playing (in a run) or shown (in the lobby) sets the key and which chord loop plays;
      // neighbouring packs always differ in both
      key(game = this.mode === 'game') {
        const ci = game && G ? COURSES.indexOf(G.c) : view.course;
        const ti = game && G ? G.c.tracks.indexOf(G.t) : view.track;
        const n = Math.max(0, ti) + Math.max(0, ci) * 3;
        return { shift: KEYS[n % KEYS.length], prog: n % 2 };
      },
      // The chord tones of a bar of the round's song, low to high (for the hit sounds; the same with the music off)
      tonesAt(bar) {
        const k = this.key(true), prog = clubOf()[k.prog];
        return prog[bar % prog.length].slice(1).map(n => 440 * Math.pow(2, (n + k.shift) / 12)).sort((a, b) => a - b);
      },
      // The home chord (A minor moved to the pack's key), low to high: for sounds that belong to no bar
      homeTones() { const k = this.key(); return CH.Am.slice(1).map(n => 440 * Math.pow(2, (n + k.shift) / 12)); },
      // mode: 'lobby' (soft) or 'game' (full beat); at: audio time of the first step; step: the sixteenth it starts
      // on (a round that goes on after a pause keeps its place in the song)
      start(bpm, mode, at, step) {
        this.stop();
        if (!prefs.music || !Audio.ctx || Audio.ctx.state !== 'running') return;
        this.bpm = bpm; this.mode = mode; this.step = step || 0; this.fever = 0;
        if (Audio.pump) { Audio.pump.gain.cancelScheduledValues(0); Audio.pump.gain.setValueAtTime(1, Audio.ctx.currentTime); }
        this.next = at || Audio.ctx.currentTime + 0.06;
        this.timer = setInterval(() => this.schedule(), 25);
        this.schedule();
      },
      stop() { clearInterval(this.timer); this.timer = null; },
      // Look a little ahead and queue sixteenth-note steps on the audio clock, so timing stays tight
      schedule() {
        const ctx = Audio.ctx;
        if (!ctx || ctx.state !== 'running') return;
        // In a round a step is as long as the tempo map says for its beat
        const six = () => (this.mode === 'game' && G && G.tempo ? segAtBeat(this.step / 4).ms / 4000 : 60 / this.bpm / 4);
        if (this.next < ctx.currentTime - 0.2) this.next = ctx.currentTime + 0.02;
        while (this.next < ctx.currentTime + 0.12) { const d = six(); this.play(this.step, this.next, d); this.next += d; this.step++; }
      },
      play(i, t, six) {
        const A = Audio, fx = A.out;
        A.out = A.musicOut;
        try { this.voices(i, t, six); } finally { A.out = fx; }
      },
      voices(i, t0, six) {
        const A = Audio, pos = i % 16, bar = Math.floor(i / 16), k = this.key();
        if (this.mode !== 'game') {
          // ---- The lobby: the theme's soft loop (STYLES) ----
          const S = styleOf(), prog = S.progs[k.prog], c = prog[bar % prog.length], L = S.lead;
          const root = 110 * Math.pow(2, (c[0] + k.shift) / 12), tones = c.slice(1).map(n => 440 * Math.pow(2, (n + k.shift) / 12));
          // Swing delays the off sixteenths of melodic parts only; drums on the beat stay exactly on time
          const t = pos % 2 ? t0 + S.swing * six : t0;
          if (pos === 0) tones.forEach(f => A.tone(f / 2, t0, six * 15, S.pad || 0.035, 'sine'));
          if (pos === 0 || pos === 8) A.kickAt(t0, 0.28);
          if (pos % 4 === 2) A.noise(t0, 0.03, 0.05, 'highpass', 7000);
          if (pos % 4 === 0) A.tone(root, t0, six * 3, 0.13, 'triangle', 500);
          if (L.pat[pos] === 'a') {
            const f = tones[(i >> 1) % tones.length];
            A.tone(f, t, six * 0.8, 0.035, L.type, L.lp);
            if (L.echo) A.tone(f, t + six * 3, six * 0.8, 0.014, L.type, L.lp);
          } else if (L.pat[pos] === 's') tones.forEach(f => A.tone(f, t, six * (L.stab || 1), 0.021, L.type, L.lp));
          return;
        }
        // ---- In a round: a club track with its own song (2026-11-16, owner: EDM, the feel of a club) ----
        // Four on the floor with a hard kick. Everything but the drums goes through the pump, whose gain dips on
        // each kick and swells back (the sound of side-chain compression). A clap on 2 and 4, a hat on the
        // off-beat. The song form (SEC_BARS) is a club arrangement. Verse: one long bass note per half bar,
        // breathing with the pump, and a sparse pluck hook with an echo. Build: the kick thins out and stops, the
        // bass leaves, chord stabs come twice as often with each bar under a snare roll and a rising noise sweep,
        // then one beat of silence. Chorus, the drop: a crash and a sub boom, a rolling bass on the three
        // sixteenths between the kicks, detuned saws stabbing the chords and the hook an octave up. The layers
        // follow the play (LAYER_RUN: drums, then bass, then chords and hook). The difficulty adds detail (EASY
        // has no sixteenth hats and an off-beat bass in place of the rolling one)
        const P = PADS[document.body.dataset.theme] || PADS.neon, c = clubOf()[k.prog][bar % 4];
        const root = 110 * Math.pow(2, (c[0] + k.shift) / 12), tones = c.slice(1).map(n => 440 * Math.pow(2, (n + k.shift) / 12));
        const lv = this.level, F = this.fever, sec = sectionOf(bar), ly = this.layer;
        const chorus = sec.kind === 'chorus', build = sec.kind === 'build', last = sec.bar === SEC_BARS - 1, pre = sec.bar === SEC_BARS - 2;
        const gap = build && last && pos >= 12; // the beat of silence before the drop
        const drums = fn => { const o = A.out; A.out = A.musicOut; try { fn(); } finally { A.out = o; } };
        A.out = A.pump;
        // Kick: every beat; the build thins it out (one a bar in its third bar, none in its last)
        if (pos % 4 === 0 && !(build && last) && !(build && pre && pos !== 0)) {
          drums(() => A.clubKick(t0, chorus ? 0.95 : 0.8));
          const g = A.pump.gain;
          g.cancelScheduledValues(t0); g.setValueAtTime(chorus ? 0.22 : 0.45, t0); g.linearRampToValueAtTime(1, t0 + six * 3);
        }
        if (gap && pos === 12) { const g = A.pump.gain; g.cancelScheduledValues(t0); g.setValueAtTime(1, t0); g.linearRampToValueAtTime(0.0001, t0 + six * 0.5); g.setValueAtTime(1, t0 + six * 4); }
        // Snare: a clap on 2 and 4; through the build's last two bars a roll, eighths then sixteenths, growing
        const roll = build && ((pre && pos >= 8 && pos % 2 === 0) || (last && !gap));
        if (roll) drums(() => A.noise(t0, 0.06, 0.1 + 0.14 * ((pre ? pos - 8 : 8 + pos) / 20), 'bandpass', 1600 + 40 * pos));
        else if ((pos === 4 || pos === 12) && !(build && last)) drums(() => A.clap(t0, 0.24));
        if (build && last && pos === 0) drums(() => A.riser(t0, six * 12, 0.16));
        // The drop: a crash and a sub boom on the chorus's first beat
        if (chorus && sec.bar === 0 && pos === 0 && i > 0) drums(() => { A.noise(t0, 0.9, 0.13, 'highpass', 4500); A.tone(root, t0, six * 6, 0.3, 'sine'); A.tone(root * 2, t0, six * 4, 0.1, 'triangle'); });
        // A tempo change at the next section: a riser (up; the build has its own) or a falling sweep (down) through
        // the last half bar, and a crash or a low boom on the first beat at the new tempo
        if (last && pos === 8) {
          const turn = tempoTurn((bar + 1) * 4), len = six * 8;
          if (turn > 0 && !build) drums(() => A.riser(t0, len, 0.2));
          else if (turn < 0) drums(() => {
            const o = A.ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(880, t0); o.frequency.exponentialRampToValueAtTime(110, t0 + len);
            const f = A.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(3000, t0); f.frequency.exponentialRampToValueAtTime(300, t0 + len);
            o.connect(f); A.env(f, t0, 0.09, len); o.start(t0); o.stop(t0 + len + 0.02);
          });
        }
        if (sec.bar === 0 && pos === 0 && i > 0 && !chorus) {
          const turn = tempoTurn(bar * 4);
          if (turn > 0) drums(() => A.noise(t0, 0.8, 0.12, 'highpass', 4500));
          else if (turn < 0) drums(() => A.tone(55 * Math.pow(2, k.shift / 12), t0, six * 8, 0.2, 'sine'));
        }
        // Hats: the off-beat (open in the chorus) and sixteenth ghosts where there is drive
        if (!gap) {
          if (pos % 4 === 2) drums(() => A.noise(t0, chorus ? 0.1 : 0.05, chorus ? 0.1 : 0.08, 'highpass', chorus ? 6000 : 7000));
          else if (lv >= 1 && pos % 2 === 1 && (chorus || lv >= 3 || F)) drums(() => A.noise(t0, 0.02, 0.045, 'highpass', 8500));
        }
        // Bass. Verse and the build's first half: a long note each half bar that the pump makes breathe. Chorus:
        // the rolling bass (the three sixteenths between two kicks; the last an octave up from HARD; EASY keeps
        // to the off-beat)
        if (ly >= 1 && !gap) {
          if (chorus) {
            if (lv === 0 ? pos % 4 === 2 : pos % 4 !== 0) { const f = root * (lv >= 2 && pos % 4 === 3 ? 2 : 1); A.tone(f, t0, six * 0.9, 0.17, 'sawtooth', 600); A.tone(f * 2, t0, six * 0.8, 0.06, 'sine'); }
          } else if (!(build && (pre || last)) && pos % 8 === 0) { A.tone(root, t0, six * 7.5, 0.15, 'sawtooth', 380); A.tone(root * 2, t0, six * 7.5, 0.07, 'sine'); }
        }
        // Chords and hook
        if (ly >= 2 && !gap) {
          const note = ch => (ch === '3' ? tones[0] * 2 : tones[Number(ch) % tones.length]), odd = bar % 2;
          if (chorus) {
            if (CLUB_STAB[pos] === 'x') A.supersaw(tones, t0, six * 1.6, 0.03);
            const h = HOOK_C[odd][pos];
            if (h !== '.') A.pluck(note(h) * 2, t0, six * 1.8, P.vol * 0.2, P.wave, P.cut);
          } else if (build) {
            // stabs: off-beats for two bars, eighths in the third, sixteenths in the last, each louder
            const on = sec.bar < 2 ? pos % 4 === 2 : pre ? pos % 2 === 0 : true;
            if (on) A.supersaw(tones, t0, six * (last ? 0.8 : 1.4), 0.014 + 0.016 * (sec.bar * 16 + pos) / (SEC_BARS * 16));
          } else {
            const h = HOOK_V[odd][pos];
            if (h !== '.') { const f = note(h) * (F ? 2 : 1); A.pluck(f, t0, six * 2, P.vol * 0.23, P.wave, P.cut); A.pluck(f, t0 + six * 3, six * 2, P.vol * 0.09, P.wave, P.cut); }
          }
        }
      }
    };
    function lobbyMusic() {
      if (!prefs.music || ($('lobby').hidden && $('result').hidden)) return;
      const t = COURSES[view.course].tracks[view.track];
      if (Music.playing() && Music.mode === 'lobby') { Music.bpm = bpmOf(t); return; }
      Music.start(bpmOf(t), 'lobby');
    }

    // Half a second of silence as a WAV (8 kHz, 8-bit), made here so no file is needed
    function silentWav() {
      const n = 4000, b = new Uint8Array(44 + n), v = new DataView(b.buffer);
      const w = (o, str) => [...str].forEach((c, i) => b[o + i] = c.charCodeAt(0));
      w(0, 'RIFF'); v.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
      v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, 'data'); v.setUint32(40, n, true);
      b.fill(128, 44);
      return URL.createObjectURL(new Blob([b], { type: 'audio/wav' }));
    }
    // For tests: whether audio is running (read-only)
    window.toyboxArcadeAudio = () => (Audio.ctx ? Audio.ctx.state : 'none');
    // For tests: the beat clock and the lane of the right answer of the card falling now (read-only)
    window.toyboxArcadeBeat = () => (G && G.note && !G.note.done ? { start: G.start, beatMs: G.beatMs, born: G.note.born, fallMs: G.fallMs, lane: G.note.q.opts.indexOf(G.note.q.right) } : null);
    window.toyboxArcadeChart = () => (G && G.rush ? G.rnotes.filter(n => !n.done).map(n => ({ kind: n.kind, lane: n.kind === 'qbar' ? n.q.opts.indexOf(n.q.right) : n.lane, arrive: n.arrive, tail: n.tail || 0, holding: !!n.holding,
      flick: !!n.flick, path: n.path || null, tr: n.tr || 0 })) : null);
    window.toyboxArcadeStats = () => (G ? { counts: Object.assign({}, G.counts), score: G.score, combo: G.combo, holds: G.holds || 0, flicks: G.flicks || 0, over: G.over, start: G.start } : null);
    window.toyboxArcadeRush = () => { const n = G && G.rush && G.cur; return n ? { arrive: n.arrive, lane: n.q.opts.indexOf(n.q.right), wrong: { lane: (n.q.opts.indexOf(n.q.right) + 1) % 4, arrive: n.arrive } } : null; };

    // ---------- Loading track data ----------
    const cache = {};
    function loadScript(src, global) {
      return new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = src;
        s.onload = () => { const v = window[global]; resolve(v); };
        s.onerror = reject;
        document.head.appendChild(s);
      });
    }
    // Data files by URL (promises, kept). The sentences app's files all set window.SENTENCES, so they load one at a
    // time: two loading together (the lobby's background load and a tap) could read each other's data
    const FILES = {};
    let sentQueue = Promise.resolve();
    const sentUrl = file => `../sentences/data/${file}.js?v=${V_SENT}`;
    function loadSent(file) {
      const url = sentUrl(file);
      if (!FILES[url]) {
        FILES[url] = sentQueue = sentQueue.catch(() => {}).then(() => { window.SENTENCES = null; return loadScript(url, 'SENTENCES'); });
        FILES[url].catch(() => { delete FILES[url]; });
      }
      return FILES[url];
    }
    // My review boxes: the selected boxes' items, each asked the way its own pack asks it
    async function loadMine(c, t) {
      const key = c.id + '/' + t.id, sel = mineBoxes(), pools = {}, rows = [];
      const items = mineList(c.id).filter(([, b]) => sel.has(b)).map(([id]) => id);
      const fromSent = f => f.kind === 'sent' || f.kind === 'words' || f.kind === 'kana';
      const fileOf = f => (fromSent(f) ? sentUrl(f.m[1]) : f.kind === 'script' ? 'data/scripts.js?v=2026-10-31.1' : `../chinese/${f.m[1]}/data.js?v=${V_ZH}`);
      const globalOf = f => (f.kind === 'script' ? 'ARCADE_SCRIPTS' : 'ZH_LEVEL');
      // Grammar rows: translations en, fr, ja, ko at 4-7, German at the end (14)
      const GRAMMAR_TR = { en: 4, fr: 5, ja: 6, ko: 7, de: 14 };
      for (const id of items) {
        const pk = id.slice(0, id.indexOf('|')), itemKey = id.slice(id.indexOf('|') + 1), f = minePart(pk);
        const url = fileOf(f);
        if (fromSent(f)) loadSent(f.m[1]);
        else if (!FILES[url]) { window[globalOf(f)] = null; FILES[url] = loadScript(url, globalOf(f)); }
        const data = await FILES[url];
        if (!data) continue;
        if (f.kind === 'words' || f.kind === 'kana') {
          // Rows are numbered within their kind (s1, s2…), as the sentences app saves them
          const pool = pools[url] = pools[url] || buildPool(c, { kind: f.kind, file: f.m[1] }, data);
          const row = (data.rows[f.m[2]] || [])[Number(itemKey.slice(1)) - 1];
          if (row && padFits(c, { kind: f.kind }, data)(row)) rows.push({ pool, row });
        } else if (f.kind === 'sent') {
          const pool = pools[url] = pools[url] || buildPool(c, { kind: 'sent', file: f.m[1] }, data);
          const row = (data.rows[f.m[2]] || [])[Number(itemKey.slice(1)) - 1];
          if (row) rows.push({ pool, row });
        } else if (f.kind === 'script') {
          const pool = pools[url + f.m[1]] = pools[url + f.m[1]] || buildPool(c, { kind: 'script', file: f.m[1] }, data);
          const row = (data[f.m[1]] || []).find(r => r[0] === itemKey);
          if (row) rows.push({ pool, row });
        } else if (f.m[2] === 'grammar') {
          const g = (data.grammar || [])[Number(itemKey.slice(1)) - 1];
          if (g) rows.push({ make: () => ({ label: T.qGap, html: esc(g[1]).replace('＿', '<span class="gap">&nbsp;</span>'), cls: '', sub: g[GRAMMAR_TR[lang] || 4] || g[4],
            right: g[2], opts: shuffle([g[2], ...g[3]]), laneCls: 'big', lang: 'zh-CN', optLang: 'zh-CN' }) });
        } else {
          const file = f.m[1];
          const pool = pools[url] = pools[url] || buildPool(c, { kind: 'zh', file }, data);
          const row = pool.rows.find(r => r[0] === itemKey);
          if (row) rows.push({ pool, row });
        }
      }
      COUNTS[key] = rows.length;
      SONGS[key] = [{ n: 1, start: 0, size: rows.length, topic: '' }];
      return { mine: { rows, make: x => (x.make ? x.make() : x.pool.make(x.row)) } };
    }
    async function loadTrack(c, t) {
      if (t.kind === 'mine') return loadMine(c, t);
      const key = c.id + '/' + t.id;
      if (cache[key]) return cache[key];
      let data;
      if (t.kind === 'sent' || t.kind === 'words' || t.kind === 'kana') data = await loadSent(t.file);
      else if (t.kind === 'script') data = window.ARCADE_SCRIPTS || await loadScript('data/scripts.js?v=2026-10-31.1', 'ARCADE_SCRIPTS');
      else { window.ZH_LEVEL = null; data = await loadScript(`../chinese/${t.file}/data.js?v=${V_ZH}`, 'ZH_LEVEL'); }
      if (!data) throw new Error('no data');
      cache[key] = data;
      COUNTS[key] = buildPool(c, t, data).rows.length;
      SONGS[key] = makeSongs(c, t, data, COUNTS[key]);
      if (t.kind === 'sent' && !KIND_NAMES) await loadKindNames();
      return data;
    }
    // A pack (track) is split into stages like songs on an album: the same parts as the study apps,
    // so a stage takes about 2-4 minutes (HSK: 50 words; sentences: 40; chengyu: 50)
    const SONGS = {};
    // Before a pack's data is loaded its stages are known from PACK_SIZES: number and size, no names yet
    const PREVIEW = {};
    function previewOf(c, t) {
      const key = c.id + '/' + t.id;
      if (PREVIEW[key] === undefined) {
        const sizes = t.kind !== 'mine' && t.kind !== 'soon' && t.file ? PACK_SIZES[t.file] : null;
        let start = 0;
        PREVIEW[key] = sizes && sizes.length ? sizes.map((size, i) => { const sg = { n: i + 1, start, size, topic: '', title: null }; start += size; return sg; }) : null;
      }
      return PREVIEW[key];
    }
    const songsOf = (c, t) => SONGS[c.id + '/' + t.id] || previewOf(c, t);
    // Packs selected in this visit
    const SEEN = {};
    function makeSongs(c, t, data, total) {
      let parts;
      if (t.kind === 'sent') parts = Object.entries(data.parts).flatMap(([k, sizes]) => sizes.map(size => ({ size, topic: k })));
      // Chinese parts carry their names from the build (data.titles), shown under each stage
      else if (t.kind === 'zh' && ZH_SETS[t.file]) parts = ZH_SETS[t.file].flatMap(k => data.parts[k].map((size, i) => ({ size, topic: k, title: data.titles && data.titles[k] && data.titles[k][i] })));
      else if (t.kind === 'zh') parts = data.parts.words.map((size, i) => ({ size, title: data.titles && data.titles.words && data.titles.words[i] }));
      // Word and katakana packs: the sentences app's parts of those kinds, with their names
      else if (SENT_KINDS[t.kind]) parts = sentParts(c, t, data).parts;
      else parts = [{ size: total }];
      let start = 0;
      return parts.map((x, i) => { const song = { n: i + 1, start, size: x.size, topic: x.topic || '', title: x.title || null }; start += x.size; return song; });
    }
    // Topic names of the sentence parts come from the sentence app's own translations
    let KIND_NAMES = null;
    async function loadKindNames() {
      try { const v = window.I18N || await loadScript('../sentences/i18n.js?v=2026-11-12.2', 'I18N'); KIND_NAMES = v && v.ui; } catch (e) {}
    }
    function topicName(t, topic) {
      if (!topic) return '';
      if (topic === 'idioms') return T.cyIdioms;
      if (topic === 'phrases') return T.cyPhrases;
      if (T.zhTopics && T.zhTopics[topic]) return T.zhTopics[topic];
      const k = KIND_NAMES && (KIND_NAMES[lang] || KIND_NAMES.en);
      return (k && k.kinds[topic]) || '';
    }

    // ---------- Questions ----------
    // Meaning columns: sentences [en, fr, zh, ja, ko]; Chinese words [hanzi, pinyin, en, fr, ja, ko, traditional, de]
    // and idioms and spoken words [hanzi, pinyin, en, fr, ja, ko, de]: German sits at the end of the row, and a row
    // without it (a level without German) reads English
    const SCOL = { en: 0, fr: 1, 'zh-Hans': 2, ja: 3, ko: 4 };
    const ZCOL = { en: 2, fr: 3, ja: 4, ko: 5 };
    const zcol = (r, chengyu) => (lang === 'de' ? (chengyu ? 6 : 7) : ZCOL[lang] || 2);
    const plain = s => s.replace(/[[\]]/g, '');
    const chunkOf = s => (s.match(/\[([^\]]+)\]/) || [, ''])[1];
    // Chengyu meanings start with the same-character idiom ("一挙両得：…"); questions show only the explanation
    const meanLang = (r, chengyu) => (ZCOL[lang] || (lang === 'de' && r && r[zcol(r, chengyu)]) ? lang : 'en');
    // Packs made of several kinds of words (idioms, spoken words), in stage order
    const ZH_SETS = { chengyu: ['idioms', 'phrases'], spoken: ['expressions', 'address', 'screen'] };
    // Packs from the sentences app's files: the kinds of rows they play, in stage order
    const SENT_KINDS = { words: ['words'], kana: ['katakana', 'katakanaPlus'] };
    // Sentences-app rows: [brackets] mark the key phrase; Japanese gives readings after kanji (漢字{かんじ}) and spaces
    // between word tiles. The arcade shows the plain written form (the same rule as ToyboxStudy.ja.text)
    const KANJI_READ = /([\u3400-\u9fff\uf900-\ufaff々〆ヶ]+)\{([^}]+)\}/g;
    const sentText = (s, taught) => (taught === 'ja' ? plain(s).replace(KANJI_READ, '$1').replace(/\s+/g, '') : plain(s).trim());
    // Meanings: the UI language, else (the language taught, or a cell not written yet) the next of these with text
    const MEAN_ORDER = ['en', 'de', 'zh-Hans', 'ja', 'ko'];
    // Longer words do not fit a pad even at the smallest size: left out of the arcade (a few C2 proverbs, Spanish only)
    const PAD_MAX = 32;
    const sentWordOf = (c, data) => { const wc = Math.max(0, (data.cols || []).indexOf(c.lang)); return r => sentText(r[wc], c.lang); };
    const padFits = (c, t, data) => { const w = sentWordOf(c, data); return r => t.kind !== 'words' || w(r).length <= PAD_MAX; };
    // A word or katakana pack: its rows in stage order (one stage per part of the study app, with the part's name)
    function sentParts(c, t, data) {
      const fits = padFits(c, t, data), rows = [], parts = [];
      for (const k of SENT_KINDS[t.kind]) {
        let at = 0;
        (data.parts[k] || []).forEach((size, i) => {
          const part = (data.rows[k] || []).slice(at, at + size).filter(fits);
          at += size;
          if (!part.length) return;
          rows.push(...part);
          parts.push({ size: part.length, title: data.titles && data.titles[k] && data.titles[k][i] });
        });
      }
      return { rows, parts };
    }
    const zhMean = (r, chengyu) => { const m = r[zcol(r, chengyu)] || r[2]; return chengyu ? m.replace(/^[^:：]{1,20}[:：]\s*/, '') : m; };
    // Wrong options: distinct, and never another answer that would also be right (banned)
    function others(pool, right, n, banned) {
      const out = [], seen = new Set([right]);
      for (const v of shuffle(pool.slice())) { if (out.length === n) break; if (v && !seen.has(v) && !(banned && banned.has(v))) { seen.add(v); out.push(v); } }
      return out;
    }
    const groupBy = (rows, key, val) => { const m = new Map(); rows.forEach(r => { const k = key(r); if (!m.has(k)) m.set(k, new Set()); m.get(k).add(val(r)); }); return m; };
    function buildPool(c, t, data) {
      if (t.kind === 'mine') return data.mine;
      if (t.kind === 'sent') {
        const col = c.lang === 'en' ? 0 : 1;
        // The translation shown under the sentence: the UI language, or English when the UI is the language being played
        // (a UI language without a column, German for now, reads English)
        const ui = SCOL[lang] !== undefined ? SCOL[lang] : SCOL.en;
        const tcol = ui === col ? (col === 0 ? 1 : 0) : ui;
        const rows = Object.values(data.rows).flat();
        const chunks = rows.map(r => chunkOf(r[col]));
        // Sentences that differ only in the key phrase: those phrases must not be wrong options for each other
        const frame = r => plain(r[col].replace(/\[[^\]]+\]/, '_')).toLowerCase();
        const byFrame = groupBy(rows, frame, r => chunkOf(r[col]));
        return { rows, make: r => {
          const right = chunkOf(r[col]);
          return { label: T.qGap, html: esc(r[col]).replace(/\[[^\]]+\]/, '<span class="gap">&nbsp;</span>'), cls: 'long', sub: plain(r[tcol]),
            right, opts: shuffle([right, ...others(chunks, right, 3, byFrame.get(frame(r)))]), laneCls: 'small', lang: c.lang };
        } };
      }
      if (t.kind === 'words') {
        // A word pack: the meaning in the box, the words of the language taught on the pads (short, read at a glance;
        // the same direction as the Chinese words in the lane rush)
        const cols = data.cols || [], rows = sentParts(c, t, data).rows;
        const order = [lang, ...MEAN_ORDER].filter((l, i, a) => l !== c.lang && a.indexOf(l) === i && cols.includes(l));
        const meanOf = r => { for (const l of order) { const v = r[cols.indexOf(l)]; if (v && v.trim()) return [plain(v).trim(), l]; } return ['', 'en']; };
        const wordOf = sentWordOf(c, data);
        const words = rows.map(wordOf);
        // Words that share a meaning must not be wrong options for each other
        const byMean = groupBy(rows, r => meanOf(r)[0], wordOf);
        return { rows, make: r => {
          const [m, ml] = meanOf(r), w = wordOf(r);
          // zh-Hant reads the zh-Hans column: tagged with the page language so shared/hant.js converts it
          return { label: T.qWord, html: esc(m), cls: m.length > 40 ? 'long' : '', sub: '', right: w, opts: shuffle([w, ...others(words, w, 3, byMean.get(m))]),
            laneCls: 'small', lang: ml === lang ? pageLang : ml, optLang: c.lang };
        } };
      }
      if (t.kind === 'kana') {
        // Katakana, asked as Hiragana is: the character and its reading (romaji, without notes such as "(rare)")
        const cols = data.cols || [], rc = Math.max(1, cols.indexOf('en'));
        const rows = sentParts(c, t, data).rows;
        const ch = r => plain(r[0]), rd = r => r[rc].replace(/\s*\(.*\)\s*$/, '').trim();
        const chars = rows.map(ch), reads = rows.map(rd);
        // ジ and ヂ are both ji: never wrong options for each other
        const byRead = groupBy(rows, rd, ch);
        return { rows, make: r => Math.random() < 0.6
            ? { label: T.qReading, html: esc(ch(r)), cls: 'big', sub: '', right: rd(r), opts: shuffle([rd(r), ...others(reads, rd(r), 3)]), laneCls: 'big', lang: 'ja', optLang: 'en' }
            : { label: T.qChar, html: esc(rd(r)), cls: 'big', sub: '', right: ch(r), opts: shuffle([ch(r), ...others(chars, ch(r), 3, byRead.get(rd(r)))]), laneCls: 'big', lang: 'en', optLang: 'ja' } };
      }
      if (t.kind === 'tones') {
        const rows = data.tones;
        return { rows, make: r => ({ label: T.qTone, html: esc(r[1]), cls: 'big', sub: '', right: r[0], opts: shuffle(r[3].slice()), laneCls: 'big', lang: 'zh-CN' }) };
      }
      if (t.kind === 'script') {
        const rows = data[t.file];
        const readings = rows.map(r => r[1]), chars = rows.map(r => r[0]);
        const charLang = t.file === 'hangul' ? 'ko' : 'ja';
        return { rows, make: r => Math.random() < 0.6
            ? { label: T.qReading, html: esc(r[0]), cls: 'big', sub: '', right: r[1], opts: shuffle([r[1], ...others(readings, r[1], 3)]), laneCls: 'big', lang: charLang, optLang: 'en' }
            : { label: T.qChar, html: esc(r[1]), cls: 'big', sub: '', right: r[0], opts: shuffle([r[0], ...others(chars, r[0], 3)]), laneCls: 'big', lang: 'en', optLang: charLang } };
      }
      // Chinese words (and chengyu): character to meaning, or meaning to character
      const chengyu = !!ZH_SETS[t.file];
      const rows = chengyu ? ZH_SETS[t.file].flatMap(k => data[k]) : data.words;
      const means = rows.map(r => zhMean(r, chengyu)), hz = rows.map(r => r[0]);
      // Words that share a meaning (or a word with several meanings) must not be wrong options for each other
      const byMean = groupBy(rows, r => zhMean(r, chengyu), r => r[0]);
      const byHz = groupBy(rows, r => r[0], r => zhMean(r, chengyu));
      return { rows, make: r => {
        const m = zhMean(r, chengyu);
        return Math.random() < 0.5 && !(G && G.rush)
          ? { label: T.qMeaning, html: esc(r[0]), cls: r[0].length <= 4 ? 'big' : '', sub: r[1], right: m, opts: shuffle([m, ...others(means, m, 3, byHz.get(r[0]))]), laneCls: 'small', lang: 'zh-CN', optLang: meanLang(r, chengyu) }
          : { label: T.qWord, html: esc(m), cls: m.length > 40 ? 'long' : '', sub: '', right: r[0], opts: shuffle([r[0], ...others(hz, r[0], 3, byMean.get(m))]), laneCls: r[0].length <= 4 ? 'big' : '', lang: meanLang(r, chengyu), optLang: 'zh-CN' };
      } };
    }

    // A shuffled deck: every card once, a missed card comes back once a few cards later.
    // In the 60-second mode the deck reshuffles when it runs out; in the all-cards mode the round ends.
    // ---------- Words to learn: what the arcade tells the learning mode (shared/app.js: ToyboxApp.learn) ----------
    // A word of a word pack is the same item as in its part of a study app: learnIdOf gives that part and the item's
    // key there (Chinese: the word itself; the sentences app: s<n>, counted through the kind). Only on EASY
    // (owner: at the faster difficulties one misses words one knows), and only for packs a study app can open
    // with ?learn=1 (Chinese words, idioms and expressions; the word packs of the other courses)
    let wordSrc = null;
    const unesc = h => String(h).replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
    const MARK_DIFF = 'EASY', LEARN_DIFFS = [MARK_DIFF];
    function learnIdOf(t, data, row) {
      const find = (kinds, rowsOf, name, keyOf) => {
        for (const k of kinds) {
          const rows = rowsOf(k) || [], i = rows.indexOf(row);
          if (i < 0) continue;
          let at = 0; const sizes = (data.parts && data.parts[k]) || [];
          for (let n = 0; n < sizes.length; n++) { if (i < at + sizes[n]) return { part: name(k, n + 1), key: keyOf(i) }; at += sizes[n]; }
        }
        return null;
      };
      if (t.kind === 'zh') return find(ZH_SETS[t.file] || ['words'], k => data[k], (k, n) => `zh-${t.file}-${k}-${n}`, () => row[0]);
      if (t.kind === 'words') return find(SENT_KINDS[t.kind], k => data.rows && data.rows[k], (k, n) => `${t.file}-${k}-${n}`, i => `s${i + 1}`);
      return null;
    }
    const studyHref = (t, part, back) => `${t.kind === 'zh' ? '../chinese/study/' : '../sentences/'}?set=${part}&learn=1${back ? `&back=${encodeURIComponent(back)}` : ''}`;
    // After a run: right answers come off the list, misses go on it; returns the misses now on the list, by part
    function noteWords() {
      const L = window.ToyboxApp && ToyboxApp.learn;
      if (!L || !G || !wordSrc || !LEARN_DIFFS.includes(G.diff) || !(G.asked && G.asked.length)) return [];
      const parts = new Map(), seen = new Set();
      // (a word asked twice in a 60-second run counts by its last answer)
      G.asked.slice().reverse().forEach(a => {
        const row = wordSrc.pool.rows[a.idx], at = row && learnIdOf(G.t, wordSrc.data, row);
        if (!at) return;
        const id = `${at.part}-v1|${at.key}`;
        if (seen.has(id)) return; seen.add(id);
        if (a.ok) { L.remove(id); return; }
        if (!L.add(id, { w: a.right, m: a.mean })) return;
        if (!parts.has(at.part)) parts.set(at.part, []);
        parts.get(at.part).push({ id, w: a.right, m: a.mean });
      });
      return [...parts.entries()].map(([part, items]) => ({ part, items: items.reverse() }));
    }
    const LEARN_SHOWN = 10;
    function learnHtml(groups, back) {
      const n = groups.reduce((a, g) => a + g.items.length, 0);
      if (!n) return '';
      const A = ToyboxApp.text(lang), optLang = G.c.lang;
      let left = LEARN_SHOWN;
      return `<div class="learn-box" id="learn-box">
        <h3>${esc(A.wlTitle(n))}</h3>
        ${groups.map(g => {
          const show = g.items.slice(0, Math.max(0, left)); left -= show.length;
          return `<ul class="learn-list">${show.map(x => `<li data-learn-id="${esc(x.id)}"><b lang="${optLang}">${esc(x.w)}</b><span>${esc(x.m)}</span><button type="button" class="learn-x" data-unlearn="${esc(x.id)}" aria-label="${esc(A.wlDrop)}" title="${esc(A.wlDrop)}">×</button></li>`).join('')}${g.items.length > show.length ? `<li class="learn-more">+${g.items.length - show.length}</li>` : ''}</ul>
          <a class="learn-go" data-learn-part="${esc(g.part)}" href="${studyHref(G.t, g.part, back)}">${esc(A.wlGo(g.items.length))}</a>`;
        }).join('')}
        <p class="learn-hint">${esc(A.wlHint)}</p>
      </div>`;
    }
    function makeDeck(pool, mode, range) {
      const ids = range ? Array.from({ length: range.size }, (_, k) => range.start + k) : pool.rows.map((_, i) => i);
      const fresh = () => shuffle(ids.map(i => ({ i, retry: false })));
      const d = { order: fresh(), total: ids.length, done: 0, retried: new Set() };
      d.next = () => {
        if (!d.order.length) { if (mode === 'all') return null; d.order = fresh(); d.retried.clear(); }
        const card = d.order.shift();
        if (!card.retry) d.done++;
        return Object.assign(pool.make(pool.rows[card.i]), { idx: card.i });
      };
      d.requeue = i => {
        if (d.retried.has(i)) return;
        d.retried.add(i);
        d.order.splice(Math.min(d.order.length, 3 + Math.floor(Math.random() * 4)), 0, { i, retry: true });
      };
      d.left = () => d.order.length;
      return d;
    }

    // ---------- Records (this device only) ----------
    // v2: records since beat timing. Earlier records (v1, judged on answer speed) are not compared with them, but
    // still mark stages as cleared and keep the themes they won
    const BEST_KEY = 'arcade-best-v2', OLD_BEST_KEY = 'arcade-best-v1';
    // Two grades, side by side (owner, 2026-11-15). The rank says how the hands did: S, A, B, C, D from the timing
    // accuracy of every note (F: life ran out). The mark says how the words did, from the question bars alone: "+"
    // every word right, "-" fewer than MARK_MINUS % right (80: the rank scale's own line between A and B), nothing
    // in between. Shown together like school grades (S+, A, B-). The mark outranks the rank: B+ is above a plain A,
    // because knowing every word is the point. A stage (and an all-cards run) keeps its best grade, so a "+" once
    // won stays; a 60-second run draws different words each time, so it shows its mark and keeps only its rank
    // The mark is won on EASY only (owner, 2026-11-15): there the rhythm asks least, so a miss is a word not known.
    // Everyone has a reason to play EASY first and get the "+"; NORMAL, HARD and EXTREME are then stacked on top for
    // their ranks (the stage list shows the four as a ladder). The same goes for the words to learn (LEARN_DIFFS)
    // (MARK_DIFF itself is declared further up, beside LEARN_DIFFS)
    const RANKS = ['F', 'D', 'C', 'B', 'A', 'S'], MARKS = ['-', '', '+'], MARK_MINUS = 80;
    const rankIdx = r => RANKS.indexOf(/^S/.test(r || '') ? 'S' : r); // (records and challenges made when SS and SSS existed)
    const markOf = (right, total) => (!total ? '' : right === total ? '+' : right / total * 100 < MARK_MINUS ? '-' : '');
    const gradeOf = b => (b ? (b.gr ? { rank: b.gr, mark: b.gm || '' } : { rank: RANKS[rankIdx(b.rank)] || 'D', mark: '' }) : null);
    const gradeNum = g => (g ? MARKS.indexOf(g.mark || '') * 10 + rankIdx(g.rank) : -99);
    const markHtml = m => (m ? `<sup class="mk ${m === '+' ? 'plus' : 'minus'}">${m === '+' ? '+' : '−'}</sup>` : '');
    const gradeText = g => (g ? g.rank + (g.mark === '+' ? '+' : g.mark === '-' ? '−' : '') : '');
    // Ranks are worked out from accuracy, so older records follow the current scale. A theme won with the old SSS
    // rank stays won
    (() => {
      [BEST_KEY, OLD_BEST_KEY].forEach(key => {
        const all = store.get(key); if (!all) return;
        let changed = false;
        if (Object.values(all).some(r => r && r.rank === 'SSS')) { const f = store.get(FEATS_KEY) || {}; if (!f.gold) { f.gold = true; store.set(FEATS_KEY, f); } }
        Object.values(all).forEach(r => { if (r && typeof r.acc === 'number') { const k = rankOf(r.acc); if (r.rank !== k) { r.rank = k; changed = true; } } });
        if (changed) store.set(key, all);
      });
    })();
    const bestKey = (t, diff, mode) => `${t.id}|${diff}|${mode}`;
    const getBest = (t, diff, mode) => (store.get(BEST_KEY) || {})[bestKey(t, diff, mode)] || null;
    const cleared = (t, diff, mode) => getBest(t, diff, mode) || (store.get(OLD_BEST_KEY) || {})[bestKey(t, diff, mode)] || null;
    const songMode = song => `s${song.n}`;
    // A stage is cleared by a classic run or a lane rush of it (record mode s<n> or s<n>r); the better one shows
    const stageBest = (t, d, sg) => { const a = cleared(t, d, songMode(sg)), r = getBest(t, d, songMode(sg) + 'r'); return !a ? r : !r ? a : gradeNum(gradeOf(r)) > gradeNum(gradeOf(a)) ? r : a; };
    const clearedOf = (t, songs) => songs.filter(sg => stageBest(t, prefs.diff, sg)).length;
    function saveBest(t, diff, mode, rec) {
      const all = store.get(BEST_KEY) || {};
      const k = bestKey(t, diff, mode), old = all[k];
      const isNew = !old || rec.score > old.score;
      all[k] = {
        score: Math.max(rec.score, old ? old.score : 0),
        rank: old && rankIdx(old.rank) > rankIdx(rec.rank) ? old.rank : rec.rank,
        acc: Math.max(rec.acc, old ? old.acc : 0),
        combo: Math.max(rec.combo, old ? old.combo : 0),
        fc: rec.fc || !!(old && old.fc),
        date: isNew ? new Date().toISOString().slice(0, 10) : old.date
      };
      // The best grade (mark first, then rank) of one and the same run
      const g = [gradeOf(old), { rank: rec.rank, mark: rec.mark || '' }].sort((a, b) => gradeNum(b) - gradeNum(a))[0];
      all[k].gr = g.rank; all[k].gm = g.mark;
      const curve = isNew ? rec.curve : old && old.curve;
      if (Array.isArray(curve)) all[k].curve = curve;
      store.set(BEST_KEY, all);
      return isNew;
    }

    // ---------- Lobby ----------
    // open: inside a pack, choosing a stage; song: the selected stage (0-based)
    const PLAYABLE = Math.max(0, COURSES.findIndex(c => c.tracks.some(t => t.kind !== 'soon')));
    const view = { course: PLAYABLE, track: firstTrack(COURSES[PLAYABLE]), open: false, song: 0 };
    function applyHash() {
      const [h, sg] = location.hash.slice(1).split('/');
      COURSES.forEach((c, i) => {
        if (c.id === h) { view.course = i; view.track = firstTrack(c); view.open = false; }
        const j = c.tracks.findIndex(t => t.id === h);
        if (j >= 0) { view.course = i; view.track = j; view.open = !!sg; view.song = Math.max(0, (Number(sg) || 1) - 1); }
      });
    }
    function setHash() {
      const c = COURSES[view.course], t = c.tracks[view.track];
      history.replaceState(null, '', '#' + t.id + (view.open ? '/' + (view.song + 1) : ''));
    }
    function renderChrome() {
      document.documentElement.lang = pageLang;
      loadHant();
      document.body.classList.toggle('calm', prefs.calm);
      renderPlayer();
      $('settings-btn').innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg><span class="txt">${esc(T.settings)}</span>`;
      $('settings-btn').setAttribute('aria-label', T.settings); $('settings-btn').title = T.settings;
      $('sheet-title').textContent = T.settings;
      $('sheet-x').textContent = '✕'; $('sheet-x').setAttribute('aria-label', T.close);
      if ($('sheet').open) renderSheet();
      // The dark tab bar under the lobby (shared/app.js); the language is chosen under Me
      if (window.ToyboxApp) ToyboxApp.mountTabs('arcade', { dark: true, lang: pageLang });
      $('quit').setAttribute('aria-label', T.tracks);
      $('up').setAttribute('aria-label', T.prev);
      $('down').setAttribute('aria-label', T.next);
      $('dice').setAttribute('aria-label', T.random); $('dice').title = T.random;
    }
    const card = (i, sel, inner) => {
      const d = i - sel;
      // An angled wheel: cards tilt and slide right the further they are from the selected one
      const tf = `translate(${Math.abs(d) * 18}px, calc(${d} * var(--step, 84px))) rotateZ(${d * -3}deg) scale(${d === 0 ? 1 : 0.92})`;
      return `<button type="button" class="track ${d === 0 ? 'sel' : ''}" data-track="${i}" style="transform:${tf};opacity:${Math.abs(d) > 3 ? 0 : 1 - Math.abs(d) * 0.12}" ${Math.abs(d) > 3 ? 'tabindex="-1"' : ''} aria-current="${d === 0}">${inner}</button>`;
    };
    // Difficulty: four chips, the chosen one's meaning as their tooltip and for screen readers
    const diffBlock = () => `
        <div class="diffs" role="group" aria-label="${esc(T.difficulty)}">${DIFF_IDS.map(d => `<button type="button" class="diff ${d}" data-diff="${d}" aria-pressed="${d === prefs.diff}" title="${esc(T.diffHint[d])}" aria-description="${esc(T.diffHint[d])}">${d}</button>`).join('')}</div>`;
    // The best 60-second / all-cards run of a pack, shown on its mode button
    // Every run is a lane rush (2026-11-11): its records use their own keys (stage s<n>r, 60 s 'rush', all cards
    // 'allr'); the classic records stay saved and still mark stages cleared
    const recKey = m => (m === 'time' ? 'rush' : m === 'all' ? 'allr' : m);
    const modeBest = (t, mode) => { mode = recKey(mode); const b = getBest(t, prefs.diff, mode); return b ? `<small class="mode-best">BEST ${b.score.toLocaleString()} · ${gradeText(gradeOf(b))}</small>` : ''; };
    const bestBox = b => `<div class="best">${b ? `<span class="best-rank r-${gradeOf(b).rank}">${gradeOf(b).rank}${markHtml(gradeOf(b).mark)}</span><span class="best-text">BEST <b>${b.score.toLocaleString()}</b>${esc(T.maxCombo)} ${b.combo} · ${b.acc}%${b.fc ? ' · FULL COMBO' : ''}</span>` : `<span class="best-text">BEST — ${esc(T.noRecord)}</span>`}</div>`;
    // The detail panel's head: language and title, with the study link on the right
    const headHtml = (c, title, sub) => `<div class="d-head"><div class="d-titles"><span class="detail-lang"${sub ? '' : ` lang="${c.lang}"`}>${esc(sub || c.name)}</span><h2 class="detail-title">${esc(title)}</h2></div><a class="study-link" href="${c.study}">${esc(T.study)} →</a></div>`;
    // Packs of a course on the wheel
    function wheelHtml(c) {
      return c.tracks.map((x, i) => {
        // A card shows its stages once its pack has been looked at (or rolled over by the dice), as before
        const sg = SEEN[c.id + '/' + x.id] || SONGS[c.id + '/' + x.id] ? songsOf(c, x) : null;
        return card(i, view.track, `
          <span class="track-num">${String(c.tracks[0].kind === 'mine' ? i : i + 1).padStart(2, '0')}</span>
          <span class="track-text"><span class="track-title">${esc(pick(x.name))}</span><span class="track-sub"><span class="lv">Lv.${lvOf(x)}</span>${x.kind === 'soon' ? esc(T.soonSub) : x.kind === 'mine' ? esc(T.mineSub) : sg ? esc(T.stages(sg.length)) : esc(c.name)}</span></span>
          ${x.kind !== 'mine' && sg && clearedOf(x, sg) ? `<span class="track-clear">${clearedOf(x, sg)}/${sg.length}</span>` : ''}
          <span class="bpm">${bpmOf(x)}<small>BPM</small></span>`);
      }).join('');
    }
    // The review-box pack: box chips (empty boxes cannot be picked), modes with estimated time, the 60-second record
    function mineDetail(c, t, songs) {
      const list = mineList(c.id), sel = mineBoxes();
      const count = b => list.filter(([, x]) => x === b).length;
      const head = headHtml(c, pick(t.name));
      if (!list.length) return `${head}<p class="detail-how">${esc(T.mineEmpty)}</p>`;
      const n = songs ? lvCount(c, t) : 0, all = list.every(([, b]) => sel.has(b));
      const chip = (b, label) => `<button type="button" class="box-chip" data-box="${b}" aria-pressed="${sel.has(b)}" ${count(b) ? '' : 'disabled'}>${label}<small>${count(b)}</small></button>`;
      return `${head}
        <div class="detail-meta"><span class="lv">Lv.${lvOf(t)}</span><span class="dtag ${prefs.diff}">${prefs.diff}</span><span>${bpmOf(t)} BPM</span>${songs ? `<span>· ${esc(T.items(n))}</span>` : ''}</div>
        <div class="box-chips" role="group" aria-label="${esc(T.boxes)}"><button type="button" class="box-chip" data-box="all" aria-pressed="${all}">${esc(T.allBoxes)}<small>${list.length}</small></button>${ALL_BOXES.map(b => chip(b, b === 8 ? '★' : String(b))).join('')}</div>
        ${diffBlock()}
        <div class="extra-modes">
          <button type="button" class="mode" data-start="time" ${n ? '' : 'disabled'}>${esc(T.modeTime)}<small class="mode-est">${esc(T.mix)}</small>${modeBest(t, 'time')}</button>
          <button type="button" class="mode" data-start="all" ${n ? '' : 'disabled'}>${esc(T.modeAll)}${n ? `<small class="mode-est">${esc(T.about(estMinutes(c, t)))}</small>` : ''}</button>
        </div>
        <p class="detail-how small">${esc(T.mineNote)}</p>`;
    }
    // Course chips are neon signs (2026-11-14): each course is named the way its own speakers name it, as one sign:
    // EN, ES, FR (their own two-letter names, also ISO 639-1), 汉 (汉语), 日 (日本語) and ᄒᆞᆫ (한 as Hunminjeongeum wrote it,
    // with arae-a). Each is drawn here from centre lines, one per stroke (no font): ᄒᆞᆫ as one bent tube, the others
    // as hollow tubes (the strokes drawn wide with the same strokes drawn narrow cut out through a mask, so the
    // inside is empty and the glow follows the walls). They take the theme's colour like the rest of the arcade:
    // unlit glass when not picked; picked, a near-white tube with the theme's glow and a pool of light behind it.
    // Picking one by a tap writes it in light: the light runs along each stroke, one stroke starting just after
    // another (SIGN_STEP apart), a soft note for each (Audio.neon), then the whole sign swells once and settles;
    // the sign left behind fades out like an afterglow. Calm mode and reduced motion: it simply comes on
    let igniteCourse = -1, dyingCourse = -1;
    const SIGN_STEP = 45; // ms between the starts of two strokes
    const SIGNS = {
      english: 'M12 24V76M12 24H40M12 50H35M12 76H40M56 76V24L88 76V24',
      spanish: 'M12 24V76M12 24H40M12 50H35M12 76H40M87 32Q83 24 72 24Q57 24 57 37Q57 47 72 50Q88 53 88 64Q88 76 72 76Q60 76 55 68',
      french: 'M14 24V76M14 24H42M14 49H37M58 76V24H74Q88 24 88 37Q88 50 74 50H58M72 50L88 76',
      chinese: 'M14 20L22 27M10 44L19 51M9 84L23 62M38 24H82Q77 58 42 86M50 38Q62 68 91 85',
      japanese: 'M28 14V86M28 14H72V86M28 50H72M28 86H72',
      korean: 'M50 4V13M14 20H86M36 37a14 14 0 1 0 28 0a14 14 0 1 0-28 0M50 60.5v1M18 69V90H86'
    };
    const HOLLOW = new Set(['english', 'spanish', 'french', 'chinese', 'japanese']);
    const strokesOf = id => (SIGNS[id] || '').split(/(?=M)/);
    // lit: the tube drawn again in light on top, stroke by stroke (pathLength 1, so the same dash values draw any stroke)
    const neonGlyph = (x, lit) => {
      const d = SIGNS[x.id] || '', hollow = HOLLOW.has(x.id);
      const body = `<path class="dim" d="${d}"/>${lit ? `<g class="lit">${strokesOf(x.id).map((p, i) => `<path d="${p}" pathLength="1" style="--d:${i * SIGN_STEP}ms"/>`).join('')}</g>` : ''}`;
      return `<svg viewBox="0 0 100 100" class="sign${hollow ? ' hollow' : ''}">${hollow ? `<mask id="sign-${x.id}" maskUnits="userSpaceOnUse" x="-12" y="-12" width="124" height="124"><rect x="-12" y="-12" width="124" height="124" fill="#fff"/><path class="cut" d="${d}"/></mask><g mask="url(#sign-${x.id})">${body}</g>` : body}</svg>`;
    };
    function renderLobby() {
      { const c0 = COURSES[view.course]; notePackCleared(c0, c0.tracks[view.track]); }
      renderThemes();
      renderChallenge();
      const c = COURSES[view.course];
      const t = c.tracks[view.track];
      SEEN[c.id + '/' + t.id] = true;
      const songs = songsOf(c, t);
      // A link straight to a stage (#hsk1/3) waits for the pack to load, then opens it
      const showSongs = view.open && !!songs;
      document.documentElement.style.setProperty('--beat', `${60 / bpmOf(t)}s`);
      $('tabs').innerHTML = COURSES.map((x, i) => {
        const on = i === view.course, state = on && igniteCourse === i ? ' ignite' : !on && dyingCourse === i ? ' dying' : '';
        return `<button type="button" class="lang-tab${state}" role="tab" aria-selected="${on}" aria-label="${esc(x.name)}" title="${esc(x.name)}" data-course="${i}" lang="${x.lang}" style="--bloom:${strokesOf(x.id).length * SIGN_STEP + 140}ms"><span class="lt-g" aria-hidden="true">${neonGlyph(x, on || state === ' dying')}</span></button>`;
      }).join('');
      igniteCourse = dyingCourse = -1;
      alignTabs();
      if (t.kind === 'soon') {
        $('wheel').innerHTML = wheelHtml(c);
        $('detail').innerHTML = `
        ${headHtml(c, pick(t.name))}
        <div class="detail-meta"><span class="lv">Lv.${lvOf(t)}</span><span class="soon-tag">${esc(T.soonTag)}</span></div>
        <p class="soon-msg">${esc(T.soonMsg)}</p>`;
        sizeWheel();
        return;
      }
      if (!showSongs && t.kind === 'mine') {
        $('wheel').innerHTML = wheelHtml(c);
        $('detail').innerHTML = mineDetail(c, t, songs);
      } else if (!showSongs) {
        // Packs: each main part of a course
        $('wheel').innerHTML = wheelHtml(c);
        $('detail').innerHTML = `
        ${headHtml(c, pick(t.name))}
        <div class="detail-meta"><span class="lv">Lv.${lvOf(t)}</span><span>${bpmOf(t)} BPM</span>${songs ? `<span>· ${esc(T.stages(songs.length))} · ${esc(T.items(lvCount(c, t)))}</span><span class="clear-line">CLEAR ${clearedOf(t, songs)}/${songs.length}</span>` : ''}</div>
        ${diffBlock()}
        <button type="button" class="play-btn" id="open" ${songs ? '' : 'disabled'}>▶ ${esc(songs ? T.chooseStage : T.loading)}</button>
        <div class="extra-modes">
          <button type="button" class="mode" data-start="time">${esc(T.modeTime)}<small class="mode-est">${esc(T.mix)}</small>${modeBest(t, 'time')}</button>
          <button type="button" class="mode" data-start="all" ${songs ? '' : 'disabled'}>${esc(T.modeAll)}${estMinutes(c, t) ? `<small class="mode-est">${esc(T.about(estMinutes(c, t)))}</small>` : ''}${modeBest(t, 'all')}</button>
        </div>`;
      } else {
        // Stages of the open pack, like songs on an album
        const sel = Math.min(view.song, songs.length - 1);
        view.song = sel;
        $('wheel').innerHTML = songs.map((sg, i) => {
          // The ladder: the stage's best at each difficulty, EASY first (with its word mark), the chosen one ringed
          const lad = DIFF_IDS.map(d => { const g = gradeOf(stageBest(t, d, sg)); return `<i class="lad-p ${d}${g ? ` on r-${g.rank}` : ''}${d === prefs.diff ? ' cur' : ''}">${g ? g.rank + markHtml(g.mark) : d === 'EXTREME' ? 'X' : d[0]}</i>`; }).join('');
          const ladLabel = DIFF_IDS.map(d => `${d} ${gradeText(gradeOf(stageBest(t, d, sg))) || '—'}`).join(', ');
          const topic = sg.title ? pick(sg.title) : topicName(t, sg.topic);
          return card(i, sel, `
          <span class="track-num">${String(i + 1).padStart(2, '0')}</span>
          <span class="track-text"><span class="track-title">${esc(T.stage(sg.n))}</span><span class="track-sub">${topic ? esc(topic) + ' · ' : ''}${esc(T.items(sg.size))}</span></span>
          <span class="ladder" role="img" aria-label="${esc(ladLabel)}">${lad}</span>
          <span class="bpm song-time">${esc(T.about(estMinutes(c, t, sg.size)))}</span>`);
        }).join('');
        const sg = songs[sel], topic = sg.title ? pick(sg.title) : topicName(t, sg.topic);
        $('detail').innerHTML = `
        <div class="d-head"><button type="button" class="back-pack" id="close">← ${esc(pick(t.name))}</button><a class="study-link" href="${c.study}">${esc(T.study)} →</a></div>
        <div class="d-titles"><h2 class="detail-title">${esc(T.stage(sg.n))}${topic ? ` <span class="detail-topic">${esc(topic)}</span>` : ''}</h2></div>
        <div class="detail-meta"><span>${bpmOf(t)} BPM</span><span>· ${esc(T.items(sg.size))} · ${esc(T.about(estMinutes(c, t, sg.size)))}</span></div>
        ${diffBlock()}
        ${bestBox(getBest(t, prefs.diff, songMode(sg) + 'r'))}
        <button type="button" class="play-btn" id="play">▶ ${esc(T.play)}</button>`;
      }
      sizeWheel();
      wantPack();
    }
    // The selected pack's data is fetched only when something on screen needs it: an open stage list (the stages'
    // names come with the data), the review boxes (their count does) or a pack PACK_SIZES does not know.
    // A run fetches its pack when it starts (start). Not while the dice roll through the packs.
    const WANTED = {};
    function wantPack() {
      const c = COURSES[view.course], t = c.tracks[view.track], key = c.id + '/' + t.id;
      if (t.kind === 'soon' || SONGS[key] || WANTED[key] || rolling || $('lobby').hidden) return;
      if (!(view.open || t.kind === 'mine' || !previewOf(c, t))) return;
      WANTED[key] = true;
      loadTrack(c, t).then(() => { if (COURSES[view.course] === c && c.tracks[view.track] === t && !$('lobby').hidden) renderLobby(); }).catch(() => {}).then(() => { delete WANTED[key]; });
    }
    // The wheel fills what the screen leaves: the step between cards and their height follow its height, so the
    // lobby fits one phone screen without scrolling
    function sizeWheel() {
      const w = $('wheel'), h = w.clientHeight;
      if (!h) return;
      const step = Math.max(52, Math.min(84, Math.round(h / 5)));
      const cardH = Math.min(76, step - 8);
      w.style.setProperty('--step', step + 'px');
      w.style.setProperty('--card-h', cardH + 'px');
      // In the scrolling phone lobby the wheel starts right under the stat tiles: the first pack (or stage) sits at
      // the top instead of the middle, and later ones keep one card above them; wide screens keep the centred wheel
      const sel = w.querySelector('.track.sel'), i = sel ? Number(sel.dataset.track) || 0 : 0;
      const lift = matchMedia('(max-width: 759px)').matches ? Math.max(0, h / 2 - 12 - cardH / 2 - Math.min(i, 1) * step) : 0;
      w.style.setProperty('--lift', Math.round(lift) + 'px');
    }
    // Course tabs: the chosen tab fully in view with a small gutter on its left and no tab cut at the left edge
    // (the row starts at a tab's left edge); only when the chosen course changes or its tab is out of view
    let tabsFor = -1;
    // The course row fits the screen without scrolling (glyph chips), so nothing has to be brought into view
    function alignTabs() {}
    window.addEventListener('resize', sizeWheel);
    function moveTrack(d) {
      const c = COURSES[view.course];
      if (view.open && songsOf(c, c.tracks[view.track])) {
        const n = songsOf(c, c.tracks[view.track]).length, was = view.song;
        view.song = Math.max(0, Math.min(n - 1, view.song + d));
        if (view.song === was) return;
      } else {
        const was = view.track;
        view.track = Math.max(0, Math.min(c.tracks.length - 1, view.track + d));
        if (view.track === was) return;
        if (Music.playing() && Music.mode === 'lobby') Music.bpm = bpmOf(c.tracks[view.track]);
      }
      Audio.tick();
      setHash();
      renderLobby();
    }
    // A random stage in this language: packs that can be played (not coming soon, not the review pack), stages not
    // yet cleared at this difficulty first; the pack opens on that stage, ready to play
    let rolling = false;
    // The die: pips on a 3 x 3 grid (cells 1-9, row by row) for each face, and the turn that brings a face to the front
    const PIPS = { 1: [5], 2: [1, 9], 3: [1, 5, 9], 4: [1, 3, 7, 9], 5: [1, 3, 5, 7, 9], 6: [1, 3, 4, 6, 7, 9] };
    const FACE_TURN = { 1: [0, 0], 2: [0, -90], 3: [-90, 0], 4: [90, 0], 5: [0, 90], 6: [0, 180] };
    const TILT = 'rotateX(-24deg) rotateY(32deg)';
    const dieSpin = { x: 0, y: 0 };
    $('die').innerHTML = [1, 2, 3, 4, 5, 6].map(n =>
      `<span class="die-f f${n}">${Array.from({ length: 9 }, (_, k) => PIPS[n].includes(k + 1) ? `<i style="grid-area:${Math.floor(k / 3) + 1}/${k % 3 + 1}"></i>` : '').join('')}</span>`).join('');
    function dieTo(x, y, ms) {
      const d = $('die');
      d.style.transitionDuration = ms + 'ms';
      d.style.transform = `${TILT} rotateX(${x}deg) rotateY(${y}deg)`;
    }
    // While rolling: a random quarter-turn tumble each tick, carried on from where the die is
    function dieTumble(ms) {
      dieSpin.x += 90 * (1 + Math.floor(Math.random() * 3));
      dieSpin.y += 90 * (1 + Math.floor(Math.random() * 3));
      dieTo(dieSpin.x, dieSpin.y, ms);
    }
    // Landing: keep turning forward to the next full turn, then onto the face, with a little hop
    function dieLand(face) {
      const [fx, fy] = FACE_TURN[face];
      dieSpin.x = Math.ceil(dieSpin.x / 360) * 360 + 360 + fx;
      dieSpin.y = Math.ceil(dieSpin.y / 360) * 360 + 360 + fy;
      dieTo(dieSpin.x, dieSpin.y, prefs.calm ? 0 : 600);
      const d = $('die'); d.classList.remove('hop'); void d.offsetWidth; d.classList.add('hop');
    }
    async function randomStage() {
      if (rolling) return;
      const c = COURSES[view.course];
      const packs = c.tracks.filter(t => t.kind !== 'soon' && t.kind !== 'mine');
      if (!packs.length) return;
      rolling = true; Audio.tick(true);
      try {
        const all = [];
        for (const t of packs) {
          SEEN[c.id + '/' + t.id] = true;
          if (!songsOf(c, t)) { try { await loadTrack(c, t); } catch (e) { continue; } }
          (songsOf(c, t) || []).forEach((sg, i) => all.push({ t, i, done: !!stageBest(t, prefs.diff, sg) }));
        }
        const fresh = all.filter(x => !x.done), pool = fresh.length ? fresh : all;
        if (!pool.length || COURSES[view.course] !== c) return;
        const won = pool[Math.floor(Math.random() * pool.length)];
        // Only the pack the dice will land on is fetched (its stage names), while the wheel rolls
        const ready = loadTrack(c, won.t).catch(() => {});
        const show = x => { view.track = c.tracks.indexOf(x.t); view.open = true; view.song = x.i; renderLobby(); };
        // Slot-machine roll: the wheel flicks through random stages, fast at first, then slower and slower, and
        // lands on the pick with a fanfare. Calm mode and reduced motion skip straight to the result
        if (!prefs.calm) {
          $('dice').classList.add('rolling');
          const steps = 20;
          for (let k = 0; k < steps; k++) {
            if (COURSES[view.course] !== c || $('lobby').hidden) return;
            show(all[Math.floor(Math.random() * all.length)]);
            Audio.tick(k > steps - 6);
            const wait = 30 + Math.pow(k / steps, 3) * 340;
            if (k % 2 === 0 || wait > 90) dieTumble(Math.max(120, wait));
            await new Promise(r => setTimeout(r, wait));
          }
        }
        await ready;
        if (COURSES[view.course] !== c || $('lobby').hidden) return;
        show(won); setHash(); Audio.milestone();
        dieLand(1 + Math.floor(Math.random() * 6));
        const sel = $('wheel').querySelector('.track.sel');
        if (sel) { sel.classList.remove('win'); void sel.offsetWidth; sel.classList.add('win'); }
        rollBanner(`${pick(won.t.name)} · ${T.stage(won.i + 1)}`);
      } finally { rolling = false; $('dice').classList.remove('rolling'); }
    }
    // The landed stage, announced for a moment over the wheel
    function rollBanner(text) {
      const old = document.querySelector('.roll-banner'); if (old) old.remove();
      const b = document.createElement('div');
      b.className = 'roll-banner'; b.setAttribute('role', 'status'); b.textContent = `🎲 ${text}`;
      $('wheel').parentElement.appendChild(b);
      setTimeout(() => b.remove(), 1900);
    }
    function openPack() {
      const c = COURSES[view.course], t = c.tracks[view.track], songs = t.kind === 'soon' ? null : songsOf(c, t);
      if (!songs) return;
      // Start at the first stage without a record at this difficulty
      const first = songs.findIndex(sg => !stageBest(t, prefs.diff, sg));
      view.open = true; view.song = first < 0 ? 0 : first;
      Audio.tick(true); setHash(); renderLobby();
    }
    function closePack() { view.open = false; Audio.tick(); setHash(); renderLobby(); }

    // ---------- Level and daily missions (this device only) ----------
    // XP: a run earns its score / 100; each mission done adds 300. Level L needs 500 x L more XP than the one before
    const XP_KEY = 'arcade-xp-v1', DAILY_KEY = 'arcade-daily-v1';
    const MISSIONS = { runs: 3, combo: 30, perfect: 20, hold: 10, rankS: 1, gold: 3, fc: 1 };
    const xpNow = () => Math.max(0, Number((store.get(XP_KEY) || {}).xp) || 0);
    function levelOf(xp) { let L = 1, need = 500; while (xp >= need) { xp -= need; L++; need = 500 * L; } return { L, into: Math.round(xp), need }; }
    // Missions follow the local calendar day; three are drawn from the list, the same three all day
    const dayId = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
    function daily() {
      const day = dayId(); let d = store.get(DAILY_KEY);
      if (!d || d.date !== day || !Array.isArray(d.ids) || d.ids.some(id => !MISSIONS[id])) {
        let h = 0; for (const ch of day) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
        const ids = Object.keys(MISSIONS);
        for (let i = ids.length - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (i + 1); [ids[i], ids[j]] = [ids[j], ids[i]]; }
        d = { date: day, ids: ids.slice(0, 3), have: {} };
        store.set(DAILY_KEY, d);
      }
      return d;
    }
    const missionText = id => { const m = T.m[id]; return typeof m === 'function' ? m(MISSIONS[id]) : m; };
    function renderPlayer() {
      const ch = challenge();
      const lv = levelOf(xpNow()), d = daily(), done = d.ids.filter(id => (d.have[id] || 0) >= MISSIONS[id]).length + (ch && ch.done ? 1 : 0), all = ch ? 4 : 3;
      $('player-btn').innerHTML = `<span class="pc-lv">Lv.${lv.L}</span><i class="pc-bar" aria-hidden="true"><i style="width:${Math.round(lv.into / lv.need * 100)}%"></i></i><span class="pc-m">★ ${done}/${all}</span>`;
      $('player-btn').setAttribute('aria-label', `${T.level} ${lv.L} · ${T.missions} ${done}/${all}`);
    }
    // After a run: XP and mission progress. Returns what to show on the result screen
    function award(run) {
      const d = daily(), before = xpNow(), done = [];
      const bump = (id, v, max) => { if (!d.ids.includes(id)) return; const was = d.have[id] || 0; d.have[id] = max ? Math.max(was, v) : was + v; if (was < MISSIONS[id] && d.have[id] >= MISSIONS[id]) done.push(id); };
      if (run.finished) bump('runs', 1);
      bump('combo', run.combo, true);
      bump('perfect', run.perfect, true);
      bump('hold', run.holds);
      if (run.finished && run.rank === 'S') bump('rankS', 1);
      bump('gold', run.golds);
      if (run.finished && run.song && run.fc) bump('fc', 1);
      store.set(DAILY_KEY, d);
      notePlayDay();
      const ch = challengeMet(run);
      const gain = Math.round(run.score / 100) + done.length * 300 + (ch ? CH_XP : 0);
      store.set(XP_KEY, { xp: before + gain });
      return { gain, from: levelOf(before), to: levelOf(before + gain), done, ch };
    }

    // ---------- Today's challenge: one a day, the same rule for everyone that day (seeded by the date, no server) ----------
    // The day's seed picks the kind (combo, rank or accuracy in the 60-second mode) and which of the player's packs: the
    // packs already played (any record), or before any, the first pack of each course shown. The target sits just
    // above the player's own best 60-second run on that pack at its difficulty (hard but reachable). It is worked out
    // once a day and kept, so a new record the same day does not move it; clearing it once gives CH_XP (the fourth
    // star of the day next to the three missions)
    const CH_KEY = 'arcade-challenge-v1', DAYS_KEY = 'arcade-days-v1', CH_XP = 600, CH_TYPES = ['combo', 'rank', 'acc'];
    const daySeed = s => { let h = 2166136261; for (const ch of s) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; } return h; };
    const findTrack = id => { for (let ci = 0; ci < COURSES.length; ci++) { const ti = COURSES[ci].tracks.findIndex(t => t.id === id); if (ti >= 0) return { c: COURSES[ci], ci, t: COURSES[ci].tracks[ti], ti }; } return null; };
    function chCandidates() {
      let hid = store.get('toybox-home-hidden'); if (!Array.isArray(hid)) hid = [];
      const shown = COURSES.filter(c => !hid.includes(c.id));
      const list = [];
      (shown.length ? shown : COURSES).forEach(c => c.tracks.forEach(t => { if (t.kind !== 'soon' && t.kind !== 'mine') list.push(t); }));
      const ids = new Set([BEST_KEY, OLD_BEST_KEY].flatMap(k => Object.keys(store.get(k) || {})).map(k => k.split('|')[0]));
      const played = list.filter(t => ids.has(t.id));
      if (played.length) return played;
      const seen = new Set();
      return list.filter(t => { const c = findTrack(t.id).c.id; if (seen.has(c)) return false; seen.add(c); return true; });
    }
    function challenge() {
      const day = dayId();
      let ch = store.get(CH_KEY);
      if (ch && ch.date === day && findTrack(ch.track) && CH_TYPES.includes(ch.type) && DIFFS[ch.diff]) return ch;
      const cand = chCandidates();
      if (!cand.length) return null;
      const h = daySeed(day), type = CH_TYPES[h % CH_TYPES.length], t = cand[Math.floor(h / CH_TYPES.length) % cand.length];
      const recs = store.get(BEST_KEY) || {};
      const withRush = DIFF_IDS.filter(d => recs[bestKey(t, d, 'rush')]);
      const withAny = DIFF_IDS.filter(d => Object.keys(recs).some(k => k.startsWith(`${t.id}|${d}|`)));
      const diff = (withRush.length ? withRush : withAny).pop() || prefs.diff;
      const b = recs[bestKey(t, diff, 'rush')] || null;
      const target = type === 'combo' ? (b ? Math.max(b.combo + 5, Math.ceil((b.combo * 1.1) / 5) * 5) : 40)
        : type === 'rank' ? (b ? RANKS[Math.min(RANKS.length - 1, Math.max(RANKS.indexOf('B'), rankIdx(b.rank) + 1))] : 'B')
        : (b ? Math.min(100, Math.max(70, (b.acc || 0) + 3)) : 75);
      ch = { date: day, track: t.id, diff, type, target, best: b ? (type === 'combo' ? b.combo : type === 'rank' ? b.rank : b.acc) : null, done: false };
      store.set(CH_KEY, ch);
      return ch;
    }
    const chGoal = ch => (ch.type === 'combo' ? T.chCombo(ch.target) : ch.type === 'rank' ? T.chRank(ch.target) : T.chAcc(ch.target));
    const chTrackName = ch => { const x = findTrack(ch.track); return x ? (x.c.tracks.some(t => t.kind === 'words') && /^(english|french|spanish)$/.test(x.c.id) ? `${x.c.name} ${pick(x.t.name)}` : pick(x.t.name)) : ''; };
    // A finished 60-second run on the day's pack and difficulty that reaches the target clears it (once)
    function challengeMet(run) {
      const ch = challenge();
      if (!ch || ch.done || !run.finished || run.mode !== 'time' || run.track !== ch.track || run.diff !== ch.diff) return false;
      const ok = ch.type === 'combo' ? run.combo >= ch.target : ch.type === 'rank' ? rankIdx(run.rank) >= rankIdx(ch.target) : run.acc >= ch.target;
      if (!ok) return false;
      ch.done = true; ch.at = new Date().toISOString();
      store.set(CH_KEY, ch);
      return true;
    }
    function startChallenge() {
      const ch = challenge(), x = ch && findTrack(ch.track);
      if (!x || ch.done) return;
      view.course = x.ci; view.track = x.ti; view.open = false;
      if (prefs.diff !== ch.diff) { prefs.diff = ch.diff; store.set(PREFS_KEY, prefs); }
      setHash();
      start('time');
    }
    // Days with a run played (ISO 8601 dates), for the play-day streak; before this list existed, the dates of the
    // saved best records stand in
    function playDays() {
      let days = store.get(DAYS_KEY);
      if (!Array.isArray(days)) {
        days = [...new Set([BEST_KEY, OLD_BEST_KEY].flatMap(k => Object.values(store.get(k) || {})).map(r => r && r.date).filter(d => /^\d{4}-\d{2}-\d{2}$/.test(d || '')))].sort();
        store.set(DAYS_KEY, days);
      }
      return days;
    }
    function notePlayDay() {
      const days = playDays(), day = dayId();
      if (!days.includes(day)) { days.push(day); days.sort(); store.set(DAYS_KEY, days.slice(-400)); }
    }
    const dayNum = iso => Math.round(Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10)) / 86400000);
    function playStreak() {
      const set = new Set(playDays().map(dayNum)), t = dayNum(dayId());
      let n = set.has(t) ? t : t - 1, k = 0;
      while (set.has(n)) { k++; n--; }
      return k;
    }
    // Best rank, longest combo and the play-day streak, from the saved records
    function statsHtml() {
      let top = null, combo = 0;
      [BEST_KEY, OLD_BEST_KEY].forEach(k => Object.values(store.get(k) || {}).forEach(r => {
        if (!r) return;
        if (gradeNum(gradeOf(r)) > gradeNum(top)) top = gradeOf(r);
        combo = Math.max(combo, r.combo || 0);
      }));
      const days = playStreak();
      return `<div class="ast"><b class="${top ? `r-${top.rank}` : ''}">${top ? top.rank + markHtml(top.mark) : '—'}</b><small>${esc(T.statRank)}</small></div>
        <div class="ast"><b>${combo || '—'}</b><small>${esc(T.maxCombo)}</small></div>
        <div class="ast"><b>${days ? esc(T.statDaysVal(days)) : '—'}</b><small>${esc(T.statDays)}</small></div>`;
    }
    const hms = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60].map(n => String(n).padStart(2, '0')).join(':'); };
    const toMidnight = () => { const d = new Date(), m = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1); return m - d; };
    function renderChallenge() {
      const ch = challenge(), box = $('chal');
      $('astats').innerHTML = statsHtml();
      if (!ch) { box.hidden = true; return; }
      box.hidden = false;
      box.classList.toggle('done', !!ch.done);
      const best = ch.best === null || ch.best === undefined ? '' : ch.type === 'acc' ? `${ch.best}%` : String(ch.best);
      box.innerHTML = `<span class="chal-k" id="chal-k">${esc(T.chKicker)}</span>
        <h2 class="chal-t">${esc(chTrackName(ch))} <span class="dtag ${ch.diff}">${ch.diff}</span></h2>
        <p class="chal-s">${esc(chGoal(ch))}</p>
        <p class="chal-r">${esc(T.chReward(CH_XP))}${best && !ch.done ? `<small>${esc(T.chBest(best))}</small>` : ''}</p>
        ${ch.done ? `<span class="chal-stamp">✓ ${esc(T.chDone)}</span><p class="chal-next" id="chal-next">${esc(T.chNext('')).trim()} <b>${hms(toMidnight())}</b></p>`
          : `<button type="button" class="chal-go" id="chal-go">▶ ${esc(T.chGo)}</button>`}`;
    }
    // The countdown to the next challenge ticks while the lobby shows; at midnight the new one appears
    setInterval(() => {
      if ($('lobby').hidden) return;
      const ch = store.get(CH_KEY);
      if (ch && ch.date !== dayId()) { renderLobby(); renderPlayer(); return; }
      const el = $('chal-next'); if (el && el.querySelector('b')) el.querySelector('b').textContent = hms(toMidnight());
    }, 1000);

    // ---------- Game ----------
    let G = null;
    const SIDEWAYS = matchMedia('(orientation: landscape) and (max-height: 500px) and (pointer: coarse)');
    // Timed modes: 60 seconds, from the whole pack (the lane rush is one too)
    const timed = m => m === 'time' || m === 'rush';
    // Special cards: about one in twelve is GOLD (x2 points, never two in a row, not in the first few); the FINAL
    // stretch (the last 10 seconds, or the last 5 cards of a stage) scores x1.5 under a red sky
    function specials(q) {
      q.gold = G.total >= 4 && !G.lastGold && Math.random() < 1 / 12;
      G.lastGold = q.gold;
      if (!G.final && !timed(G.mode) && G.deck.left() < 5) goFinal();
      return q;
    }
    function goFinal() {
      if (G.final) return;
      G.final = true;
      $('game').classList.add('final');
      milestone('FINAL ×1.5', 'hot'); buzz([20, 60, 20]);
    }
    const multOf = q => (q.gold ? 2 : 1) * (G.final ? 1.5 : 1);
    // mode: 'song' (the selected stage, to the end), 'time' (60 s from the whole pack), 'all' (the whole pack)
    async function start(mode) {
      if (COURSES[view.course].tracks[view.track].kind === 'soon') return;
      Audio.init();
      mode = mode || (G && G.mode) || 'song';
      // Old names from when the lane rush was a separate mode
      mode = mode === 'songRush' ? 'song' : mode === 'rush' ? 'time' : mode;
      const c = COURSES[view.course], t = c.tracks[view.track];
      $('lobby').hidden = true; $('result').hidden = true; $('game').hidden = false;
      if ($('tabbar')) $('tabbar').hidden = true;
      // The page header (its logo glows and twinkles) lies under the game: taken out, so it is not animated and
      // painted behind every frame of a round
      document.body.classList.add('playing');
      $('notes').innerHTML = `<p class="msg">${esc(T.loading)}</p>`;
      $('lanes').innerHTML = '';
      let data;
      try { data = await loadTrack(c, t); }
      catch (e) { $('notes').innerHTML = `<p class="msg">${esc(T.loadFailed)}</p>`; return; }
      const D = DIFFS[prefs.diff], bpm = bpmOf(t);
      const beatMs = 60000 / bpm;
      document.documentElement.style.setProperty('--beat', `${beatMs / 1000}s`);
      const id = (G ? G.id : 0) + 1;
      Music.stop();
      const pool = buildPool(c, t, data);
      wordSrc = { pool, data };
      const stages = songsOf(c, t);
      const song = mode === 'song' ? stages[Math.min(view.song, stages.length - 1)] : null;
      const deck = makeDeck(pool, timed(mode) ? 'time' : 'all', song);
      const fallMs = beatMs * RUSH_FALL[prefs.diff];
      G = { id, c, t, song, bpm, diff: prefs.diff, mode, win: RUSH_WIN[prefs.diff], deck, next: deck.next, score: 0, beatMs, fallMs, start: 0, beat: -1, note: null, combo: 0, maxCombo: 0,
        counts: { PERFECT: 0, GREAT: 0, GOOD: 0, MISS: 0 }, points: 0, total: 0, over: false, raf: 0, lock: false, fever: 0,
        allBoxes: t.kind === 'mine' && allBoxesOn(c.id), curve: [], newPace: false, paceAt: 0, life: 100, failed: false, rush: true, rnotes: [], cur: null, qBeat: 0, fallBeats: RUSH_FALL[prefs.diff], chartH: null, started: false, ending: false, deckOut: false, held: [null, null, null, null], ptr: {}, ptrLane: {}, keyLane: {}, spaceAt: 0 };
      $('game').classList.toggle('rush', G.rush);
      // Lane rush: the question stays still in the box on top and its answers in the strip under the line (moving
      // text smears on phone screens); notes fall from under the box
      // The eyes stay at the line: the question box sits just under it, above the answers, and the notes fall from the
      // top (the box on top was out of sight while playing the notes). The same on every device, so no one has an edge
      G.tq = G.rush;
      $('game').classList.toggle('tq', G.tq);
      $('target').hidden = !G.rush; $('target').innerHTML = ''; $('target').className = 'note target'; $('astrip').hidden = true;
      G.top0 = G.rush && !G.tq ? 100 : 0; $('stage').style.setProperty('--top0', G.rush && !G.tq ? '100px' : '8px');
      renderLife();
      // The ghost: the best 60-second run at this difficulty (only when this run could beat it)
      G.ghost = timed(mode) && (t.kind !== 'mine' || G.allBoxes) ? getBest(t, prefs.diff, recKey(mode)) : null;
      $('pace').textContent = ''; $('pace').className = 'pace'; $('liverank').textContent = ''; $('milestone').className = 'milestone';
      kick($('milestone')); kick($('judge'));
      $('game').classList.remove('fever', 'fever2', 'fever3', 'fever4', 'final');
      $('notes').innerHTML = '';
      $('paused').hidden = true;
      document.querySelectorAll('.zone').forEach(z => { z.hidden = true; });
      renderCombo(); renderScore();
      if (G.rush) $('lanes').innerHTML = [0, 1, 2, 3].map(i => `<button type="button" class="lane pad" data-lane="${i}"><i class="pad-glow" aria-hidden="true"></i><span class="key">${i + 1}<i>${KEY_HINT[i]}</i></span><span class="pad-text"></span></button>`).join('');
      // Nodes the game writes to during play, found once
      G.pads = [...$('lanes').children]; G.glow = G.pads.map(p => ({ el: p.firstChild, bad: false }));
      Field.reset();
      $('time').textContent = !timed(G.mode) ? `0/${deck.total}` : '1:00';
      $('time').classList.remove('soon');
      // The first lane rush starts with its rules, on a card the player closes
      if (G.rush && !store.get(RUSH_INTRO)) { await rushIntro(); if (!G || G.id !== id || G.over) return; }
      // A one-bar count-in on the beat
      for (let i = 0; i < 4; i++) setTimeout(() => {
        if (!G || G.over || G.id !== id) return;
        Audio.kick();
        $('count').innerHTML = `<span>${i < 3 ? 3 - i : 'GO'}</span><small class="count-tip">${esc(T.rushTip)}</small>`;
      }, i * beatMs);
      setTimeout(() => {
        if (!G || G.over || G.id !== id) return;
        $('count').innerHTML = ''; G.start = performance.now();
        G.tempo = [{ beat: 0, t: G.start, ms: G.beatMs, k: 0 }]; G.tempoNext = SEC_BARS * 4;
        // The music follows the same beat as the cards
        Music.level = Math.max(0, DIFF_IDS.indexOf(G.diff)); Music.layer = G.layer = 0; G.layerRun = 0;
        if (prefs.music && Audio.ctx) Music.start(bpm, 'game', Audio.ctx.currentTime + 0.005);
        G.raf = requestAnimationFrame(loop);
        if (SIDEWAYS.matches) pauseGame(T.rotate);
      }, 4 * beatMs);
    }
    // The line sits at 86% of the stage; read it each frame because the stage changes size (lanes, phone toolbars)
    // The stage height is cached and refreshed on resize, so frames never read the layout after moving notes
    let stageH = 0;
    const TQ_BELOW = 150;
    let stageW = 0;
    if (window.ResizeObserver) new ResizeObserver(es => { stageH = es[0].contentRect.height; stageW = es[0].contentRect.width; Field.resize(); }).observe($('stage'));
    // Zooming changes the pixel density without changing the stage's size
    window.addEventListener('resize', () => Field.resize());
    // (in lane rush: 150px above the bottom, leaving room for the question box and the answers)
    const lineY = () => { const h = stageH || $('stage').clientHeight; return G && G.tq ? h - TQ_BELOW : h * 0.86; };
    function spawn(now, beatAt) {
      const q = G.next();
      if (!q) { finish(); return; }
      specials(q);
      const el = document.createElement('div');
      el.className = 'note' + (q.gold ? ' gold' : '');
      el.innerHTML = `${q.gold ? '<b class="gold-tag">GOLD ×2</b>' : ''}<span class="note-label">${esc(q.label)}</span><span class="note-main ${q.cls}" lang="${q.lang}">${q.html}</span>${q.sub ? `<span class="note-sub">${esc(q.sub)}</span>` : ''}`;
      $('notes').appendChild(el);
      // Born on the beat, so the card lands on the line exactly on a later beat
      G.note = { q, el, born: beatAt == null ? now : beatAt, done: false };
      G.noteH = el.offsetHeight;
      if (!prefs.calm) { el.classList.add('enter'); }
      document.querySelectorAll('.zone').forEach(z => { z.hidden = false; });
      $('lanes').innerHTML = q.opts.map((o, i) => `<button type="button" class="lane ${q.laneCls}" data-lane="${i}" ${q.optLang ? `lang="${q.optLang}"` : ''}><span class="key">${i + 1}<i>${KEY_HINT[i]}</i></span><span class="lane-text">${esc(o)}</span></button>`).join('');
      // Long text shrinks instead of growing the card or the buttons, so the stage and the hit line stay put
      fit(el.querySelector('.note-main'), () => el.scrollHeight <= el.clientHeight + 1, 14);
      document.querySelectorAll('.lane').forEach(b => fit(b, () => b.scrollHeight <= b.clientHeight + 1, 13));
    }
    function fit(node, fits, min) {
      if (!node) return;
      let size = parseFloat(getComputedStyle(node).fontSize);
      while (!fits() && size > min) { size -= 1; node.style.fontSize = size + 'px'; }
    }
    function loop(now) {
      if (!G || G.over) return;
      const el = now - G.start;
      const left = !timed(G.mode) ? 1 : Math.max(0, ROUND_MS - el);
      // The clock is written when it changes, not every frame (writing the same text again still dirties the layout)
      const tick = !timed(G.mode) ? G.deck.done : Math.ceil(left / 1000);
      if (tick !== G.tick) {
        G.tick = tick;
        setText($('time'), !timed(G.mode) ? `${G.deck.done}/${G.deck.total}` : `${Math.floor(tick / 60)}:${String(tick % 60).padStart(2, '0')}`);
        if (timed(G.mode)) $('time').classList.toggle('soon', tick <= 5);
      }
      renderScore(now);
      // Beat pulse: kick on every beat, hi-hat on the off-beat
      const b = G.rush ? Math.floor(beatOf(now)) : Math.floor(el / G.beatMs);
      // The tempo just changed: say so
      if (G.rush) { const sg = segAtTime(now); if (sg !== G.segNow) { if (G.segNow) milestone(`${Math.round(60000 / sg.ms)} BPM ${sg.ms < G.segNow.ms ? '▲' : '▼'}`, sg.ms < G.segNow.ms ? 'gold' : '', true); G.segNow = sg; } }
      if (b !== G.beat) {
        G.beat = b;
        // Without music the beat is a plain kick and hi-hat
        if (!Music.playing()) { Audio.kick(); setTimeout(() => { if (G && !G.over) Audio.hat(); }, (G.rush ? beatMsAt(now) : G.beatMs) / 2); }
        // New cards spawn on a beat (the line's pulse and the rails' glow on the beat are drawn by the field)
        if (G.rush) { rushPhrase(b); if (G.over) return; }
        else if (!G.note && !G.lock) { spawn(now, G.start + b * G.beatMs); if (G.over) return; }
      }
      // The lane rush: first the rules for this moment, then one drawing of the field
      if (G.rush) { rushFrame(now); Field.frame(now); }
      // Life drains while a card falls (scaled to its fall time), so waiting until the last moment costs life;
      // never between cards or during a pause
      if (!G.failed && ((G.note && !G.note.done) || (G.rush && G.cur))) {
        const dt = Math.min(100, now - (G.lifeT || now));
        G.life = Math.max(0, G.life - LIFE_DRAIN[G.diff] * dt / G.fallMs);
        if (G.life <= 0) lifeOut();
        if (now - (G.lifeDrawn || 0) > 200 || G.failed) { G.lifeDrawn = now; renderLife(true); }
      }
      G.lifeT = now;
      if (G.note && !G.note.done) {
        const f = (now - G.note.born) / G.fallMs;
        const h = G.noteH || G.note.el.offsetHeight, line = lineY() - h;
        const y = snap(Math.max(0, line) * Math.min(f, 1));
        // Zones follow the card's bottom edge: PERFECT until win[0] of the fall, GREAT until win[1]
        const st = $('stage').style;
        st.setProperty('--zp', `${h + line * G.win[0]}px`); st.setProperty('--zg', `${h + line * G.win[1]}px`); st.setProperty('--zl', `${lineY()}px`);
        G.note.el.style.transform = `translate(-50%, ${y}px)`;
        G.note.el.style.setProperty('--y', `${y}px`);
        if (f >= 1) judge(null);
      }
      if (timed(G.mode)) {
        while (G.curve.length < Math.min(12, Math.floor(el / 5000))) G.curve.push(G.score);
        if (G.ghost && now - G.paceAt > 250) { G.paceAt = now; renderPace(el); }
      }
      if (timed(G.mode) && left <= 10000 && !G.final) goFinal();
      if (left <= 0) return finish();
      G.raf = requestAnimationFrame(loop);
    }
    // at: when the tap happened (the input event's time, on the same clock as performance.now)
    function judge(lane, at) {
      const n = G.note;
      if (!n || n.done) return;
      n.done = true;
      const t = at && at > n.born - 1000 ? at : performance.now();
      const f = Math.max(0, (t - n.born) / G.fallMs);
      const picked = lane === null ? null : n.q.opts[lane];
      const ok = picked === n.q.right;
      // The sooner the right answer, the better: PERFECT and GREAT zones are shares of the fall
      const grade = !ok ? 'MISS' : f < G.win[0] ? 'PERFECT' : f < G.win[1] ? 'GREAT' : 'GOOD';
      const speed = 1;
      G.counts[grade]++; G.total++;
      G.points += { PERFECT: 100, GREAT: 80, GOOD: 50, MISS: 0 }[grade];
      const lanes = [...document.querySelectorAll('.lane')];
      lanes.forEach(b => { b.disabled = true; });
      if (lane !== null) beam(lane, ok);
      const rightIdx = n.q.opts.indexOf(n.q.right);
      if (ok) {
        G.combo++; G.maxCombo = Math.max(G.maxCombo, G.combo);
        // Score: the grade, times a combo bonus of +10% per 10 in a row (up to x2)
        const gain = Math.round({ PERFECT: 1000, GREAT: 700, GOOD: 400 }[grade] * (1 + Math.min(Math.floor(G.combo / 10), 10) * 0.1) * speed * multOf(n.q));
        if (n.q.gold) { Audio.milestone(); G.golds = (G.golds || 0) + 1; }
        G.score += gain;
        renderScore();
        popScore(lane, gain);
        Audio.hit(G.combo);
        n.el.classList.add('hit');
        lanes[lane].classList.add('right');
        sparks(lanes[lane]);
        burst(grade);
        if (grade === 'PERFECT') {
        }
        buzz(grade === 'PERFECT' ? 14 : 8);
      } else {
        if (G.combo >= 5) shatter(G.combo);
        G.combo = 0;
        G.deck.requeue(n.q.idx);
        Audio.scratch();
        buzz([30, 40, 30]);
        n.el.classList.add('missed');
        if (lane !== null) lanes[lane].classList.add('wrong');
        // Show the right answer for a moment: learning beats speed here
        if (rightIdx >= 0) lanes[rightIdx].classList.add('right');
      }
      setFever();
      lifeStep(grade);
      renderCombo();
      showJudge(grade, n);
      renderLiveRank();
      if (ok && isMilestone(G.combo)) milestone(T.comboCall(G.combo), G.combo >= 100 ? 'hot' : '');
      G.lock = true;
      const id = G.id;
      setTimeout(() => {
        if (!G || G.over || G.id !== id) return;
        n.el.remove(); G.note = null; G.lock = false;
      }, ok ? 260 : 700);
    }

    // ---------- Lane rush ----------
    // v2: shown again once to players who saw v1, for the flick and slide notes
    const RUSH_INTRO = 'arcade-rush-intro-v3';
    // How to play on a keyboard, row by row, each with its keys drawn (the texts in T.keys: title, then one per row)
    function keysHtml() {
      const [title, ...rows] = T.keys || [];
      if (!title) return '';
      const k = x => `<kbd>${esc(x)}</kbd>`, row = keys => `<span class="kb-line">${keys.map(k).join('')}</span>`;
      const pics = [
        row(['1', '2', '3', '4']) + row(['Q', 'W', 'E', 'R']) + row(['←', '↑', '↓', '→']),
        row(['1']),
        `<span class="kb-line">${k('1')}<i class="kb-held"></i></span>`,
        `<span class="kb-line">${k('1')}<b>+</b>${k('Space')}</span>`,
        `<span class="kb-line">${k('1')}<b>→</b>${k('2')}</span>`,
        row(['3'])
      ];
      return `<div class="kb"><h4>${esc(title)}</h4>${rows.map((t, i) => `<div class="kb-row"><span class="kb-pic" aria-hidden="true">${pics[i] || ''}</span><p>${esc(t)}</p></div>`).join('')}</div>`;
    }
    // The rules card: drawn examples (a small note, a long note, a flick, a slide, a question bar over the answer pads)
    function rushIntro() {
      return new Promise(done => {
        const [title, r1, r2, r3, go, r4, r5] = T.rushIntro;
        const box = document.createElement('div');
        box.className = 'rintro'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', title);
        box.innerHTML = `<div class="ri-card"><h2>${esc(title)}</h2>
          <div class="ri-row"><span class="ri-pic"><i class="ri-tap"></i><i class="ri-line"></i></span><p>${esc(r1)}</p></div>
          <div class="ri-row"><span class="ri-pic"><i class="ri-hold"></i><i class="ri-line"></i></span><p>${esc(r2)}</p></div>
          ${r4 ? `<div class="ri-row"><span class="ri-pic"><i class="ri-flick"></i><i class="ri-line"></i></span><p>${esc(r4)}</p></div>` : ''}
          ${r5 ? `<div class="ri-row"><span class="ri-pic"><svg class="ri-slide" viewBox="0 0 76 64" aria-hidden="true"><path d="M26 46V32L50 18V2"/><circle cx="26" cy="46" r="5"/></svg><i class="ri-line"></i></span><p>${esc(r5)}</p></div>` : ''}
          <div class="ri-row"><span class="ri-pic"><i class="ri-bar"></i><i class="ri-line"></i><i class="ri-pads"><b></b><b class="on"></b><b></b><b></b></i></span><p>${esc(r3)}</p></div>
          ${matchMedia('(hover: hover) and (pointer: fine)').matches ? keysHtml() : ''}
          <button type="button" class="ri-go">${esc(go)}</button></div>`;
        $('stage').appendChild(box);
        const btn = box.querySelector('.ri-go');
        btn.focus({ preventScroll: true });
        btn.addEventListener('click', () => { store.set(RUSH_INTRO, 1); box.remove(); done(); });
      });
    }
    // Two rules, as in any rhythm game: every note that falls is hit as it reaches the line (a long note is held to
    // its end), and a question bar across all four lanes is answered as it reaches the line by tapping the pad
    // that shows the right answer. The pads show the answers of the next question bar to land
    const ANS_H = 40, TAP_H = 26;
    // Moving things land on whole device pixels: fractional positions make edges and text shimmer as they move
    const snap = v => { const d = window.devicePixelRatio || 1; return Math.round(v * d) / d; };
    // ---------- Flick and slide notes ----------
    // A flick is a tap note pressed and then swiped up (FLICK_PX or more, before its GOOD window closes; judged on
    // the press time). On a keyboard: the lane key, then Space before the window closes (or Space up to
    // FLICK_KEY_EARLY before the key; holding Space down does not count, so the keyboard needs an extra press as
    // the finger needs an extra move). A plain tap on a flick is a MISS
    const FLICK_PX = 30, FLICK_KEY_EARLY = 100;
    // A slide is a long note whose path moves to the next lane (or two steps) while it falls. It is followed while a
    // finger (by its column, wherever it is up or down) or a held key is on the lane the path is in at that moment;
    // during a lane change both lanes count, and SLIDE_GRACE more on either side. Off the path longer than that, or
    // let go before the end (beyond the GREAT window), it breaks like a hold
    const SLIDE_GRACE = 120;
    // Path times are kept relative to the head (r = ms after the note reaches the line), so pauses need no update.
    // Lane changes are centred on equal segments of the note and take n.tr ms
    function slideX(n, r) {
      const p = n.path, seg = (n.tail - n.arrive) / p.length;
      for (let i = 1; i < p.length; i++) {
        const a = seg * i - n.tr / 2;
        if (r < a) return p[i - 1];
        if (r <= a + n.tr) return p[i - 1] + (p[i] - p[i - 1]) * (r - a) / n.tr;
      }
      return p[p.length - 1];
    }
    function slideOk(n, r, lane) {
      const p = n.path, seg = (n.tail - n.arrive) / p.length;
      for (let i = 1; i < p.length; i++) {
        const a = seg * i - n.tr / 2;
        if (r < a) return lane === p[i - 1];
        if (r <= a + n.tr) return lane === p[i - 1] || lane === p[i];
      }
      return lane === p[p.length - 1];
    }
    // Lanes pressed right now: held lane keys, and each finger or mouse button by the column it is over
    function pressedLanes() {
      const on = [false, false, false, false];
      Object.values(G.keyLane).forEach(l => { on[l] = true; });
      Object.values(G.ptrLane).forEach(l => { on[l] = true; });
      return on;
    }
    // A followed slide each frame: true once it ended (completed or broken)
    function slideFollow(n, now) {
      const on = pressedLanes(), r = now - n.arrive - (prefs.offset || 0);
      const lane = [0, 1, 2, 3].find(l => on[l] && slideOk(n, r, l));
      if (now >= n.tail) { n.done = true; G.holds = (G.holds || 0) + 1; fillerJudge('PERFECT', n, Math.round(slideX(n, n.tail - n.arrive)), true); return true; }
      if (lane !== undefined) {
        n.offSince = 0; n.lost = false;
        // Catching the next lane: a small tick and ring, so every step of the path has weight
        if (n.onLane != null && lane !== n.onLane) { Audio.wick(lane > n.onLane); Field.hit(lane, 'GREAT', 'catch'); }
        n.onLane = lane;
        return false;
      }
      // Off the path (or let go) near the end counts as held to the end, as for holds
      if (now >= n.tail - G.win[1]) { n.done = true; G.holds = (G.holds || 0) + 1; fillerJudge('PERFECT', n, n.onLane, true); return true; }
      if (!n.offSince) { n.offSince = now; n.lost = true; }
      if (now - n.offSince > SLIDE_GRACE) { breakSlide(n, now, n.onLane); return true; }
      return false;
    }
    // A slide let go or left: it turns grey and falls on past the line with the part not yet played, so the miss is
    // seen; it no longer takes input (it is done) and stays in G.ghosts until it has passed the line
    function breakSlide(n, now, lane) {
      n.g0 = n.holding ? Math.min(Math.max(0, now - n.arrive), n.tail - n.arrive) : 0;
      n.done = true; n.ghost = true; n.holding = false; n.lost = false;
      (G.ghosts = G.ghosts || []).push(n);
      fillerJudge('MISS', n, lane, true);
    }
    // A flick that swiped (or met Space) in time: graded on its press, with a whoosh and a streak up its lane
    function flickHit(n) {
      if (n.done) return;
      n.done = true;
      (G.offs = G.offs || []).push(n.fp.off + (prefs.offset || 0));
      G.flicks = (G.flicks || 0) + 1;
      Audio.whoosh();
      Field.streak(n.lane);
      fillerJudge(n.fp.grade, n, n.lane);
    }
    // A flick pressed but not swiped: MISS when the finger lifts
    function flickLift(id) {
      G.rnotes.forEach(n => { if (n.fp && n.fp.id === id && !n.done) { n.done = true; fillerJudge('MISS', n, n.lane); } });
    }
    // A question bar is born on a beat; the next one starts falling as this one lands
    // (G.qBeat: the beat the next bar lands on; one lands every G.fallBeats beats, whatever the tempo does)
    function rushQueue() {
      const q = G.next();
      if (!q) { G.deckOut = true; return null; }
      specials(q);
      const arrive = timeOf(G.qBeat);
      const n = { kind: 'qbar', q, lane: null, born: arrive - G.fallMs, arrive, done: false };
      G.rnotes.push(n);
      G.qBeat += G.fallBeats;
      // The moment a question lands stays free of other notes, in every lane
      const pad = beatMsAt(arrive) * 0.6;
      G.rnotes.forEach(x => { if (x.kind !== 'qbar' && !x.done && x.arrive < n.arrive + pad && (x.tail || x.arrive) > n.arrive - pad) x.done = true; });
      G.rnotes = G.rnotes.filter(x => !x.done);
      return n;
    }
    // Every beat: the first question bar, and the end of the run once the deck is out and nothing is left
    function rushPhrase(b) {
      if (!G.started) { G.started = true; G.qBeat = b + 1 + G.fallBeats; rushQueue(); return; }
      if (G.deckOut && !G.rnotes.some(n => n.kind === 'qbar' || n.holding) && !G.ending) {
        G.ending = true; const id = G.id; setTimeout(() => { if (G && !G.over && G.id === id) finish(); }, 600);
      }
    }
    // The pads show the answers of the nearest question bar still to answer
    function rushPads() {
      let cur = null;
      for (let i = 0, ns = G.rnotes; i < ns.length; i++) { const n = ns[i]; if (n.kind === 'qbar' && !n.done && (!cur || n.arrive < cur.arrive)) cur = n; }
      if (cur === G.cur) return;
      G.cur = cur;
      // The question, still, in the box under the line; its answers, still, in the strip, one per lane. Every write
      // comes first and the measuring after, so a new question costs one layout, not one per box
      const tg = $('target'), st = $('astrip'), q = cur && cur.q;
      tg.classList.toggle('gold', !!(q && q.gold));
      tg.innerHTML = q ? `${q.gold ? '<b class="gold-tag">GOLD ×2</b>' : ''}<span class="note-label">${esc(q.label)}</span><span class="note-main ${q.cls}" lang="${q.lang}">${q.html}</span>${q.sub ? `<span class="note-sub">${esc(q.sub)}</span>` : ''}` : '';
      st.hidden = !q;
      st.innerHTML = q ? q.opts.map(o => `<span lang="${q.optLang || q.lang}">${esc(o)}</span>`).join('') : '';
      // The pads carry the answers as text too (not shown: the strip is where they are read)
      G.pads.forEach((b, i) => {
        const t = b.lastChild;
        t.textContent = q ? q.opts[i] : '';
        t.lang = q ? (q.optLang || q.lang) : '';
        b.classList.toggle('has-ans', !!q);
      });
      if (!q) return;
      fit(tg.querySelector('.note-main'), () => tg.scrollHeight <= tg.clientHeight + 1, 14);
      st.querySelectorAll('span').forEach(o => fit(o, () => o.scrollHeight <= o.clientHeight + 1 && o.scrollWidth <= o.clientWidth + 1, 10));
    }
    // The rules of one frame: what appears, what is held to its end, what ran past the line. Nothing is drawn or
    // measured here (Field.frame draws from the same notes right after)
    function rushFrame(now) {
      const late = G.win[2] + (prefs.offset || 0);
      // (at a note speed under x1 a bar is on the road for longer than its fall: it is made that much earlier)
      // The next bar is made a beat before the one ahead of it lands
      while (!G.deckOut && G.qBeat && now >= timeOf(G.qBeat - G.fallBeats - 1) - Math.max(0, viewMs() - (timeOf(G.qBeat) - timeOf(G.qBeat - G.fallBeats)))) rushQueue();
      chartFill(now);
      let gone = false;
      for (let i = 0, ns = G.rnotes; i < ns.length; i++) {
        const n = ns[i];
        if (n.done) { gone = true; continue; }
        // A note is on the field (and can be played) from just before its fall begins
        if (!n.on) { if (now < n.arrive - viewMs() - 120) continue; n.on = true; }
        if (n.path) {
          if (n.holding) slideFollow(n, now);
          else if (now > n.arrive + late) breakSlide(n, now, null);
        } else if (n.kind === 'hold' && n.holding) {
          // While held, the head stays on the line and the body runs into it
          if (now >= n.tail) { n.done = true; G.held[n.holdLane] = null; G.holds = (G.holds || 0) + 1; fillerJudge('PERFECT', n, n.holdLane, true); }
        } else if (now > n.arrive + late) {
          n.done = true;
          if (n.kind === 'qbar') rushResolve('MISS', n, null); else fillerJudge('MISS', n, null);
        }
        if (n.done) gone = true;
      }
      if (gone) G.rnotes = G.rnotes.filter(n => !n.done);
      // Broken long notes fall on, grey, until their end has passed the line
      if (G.ghosts) for (let i = G.ghosts.length - 1; i >= 0; i--) if (G.ghosts[i].tail < now - viewMs() * 0.12) G.ghosts.splice(i, 1);
      rushPads();
    }
    // ---------- The field ----------
    // FIELD:START (the tests give the effects between these two marks their own random numbers)
    // The highway is drawn in perspective on two canvases: the road once (fieldbg), and every frame only what moves
    // or flashes (field): rails, beat lines, the judgement line, notes, long notes and hit effects. A frame writes
    // nothing to the DOM, so it costs no style recalculation, layout or layer update (the notes used to be elements
    // moved one by one; long notes changed height and slides rebuilt their SVG path every frame). The question, the
    // answers, the pads and the HUD stay real text in the DOM. Sizes are read on resize, never in a frame.
    const Field = (() => {
      const bgc = $('fieldbg'), fgc = $('field');
      const bx = bgc.getContext('2d'), cx = fgc.getContext('2d');
      // FAR: width of the far end of the highway as a share of the near end (the judgement line); tuned by eye, no
      // standard exists. The canvases follow the screen's pixel density up to DPR_MAX (a 3x phone shows no gain from
      // the extra pixels on moving glows, and pays for them every frame)
      const FAR = 0.4, U_MIN = -0.45, DPR_MAX = 2;
      // The canvases end just under the line (CUT px below it; the question box covers the rest of the stage)
      const CUT = 12;
      const g = { ok: false, W: 0, H: 0, ch: 0, dpr: 1, ly: 0, fy: 0, vy: 0, mx: 0, lw: 0, nw: 0, k: 1 / FAR - 1, far: FAR };
      const still = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
      // Calm mode, or the system asking for less motion: notes still travel, hits only glow softly
      const quiet = () => prefs.calm || still.matches;
      let C = null, GR = {}, SP = {}, FONT = {}, last = 0, lineHot = 0;
      // If frames keep coming late, the field draws fewer pixels: full density, then 3/4, then half (never under
      // one canvas pixel per CSS pixel). Where a browser shows a canvas without the graphics chip, copying it to
      // the screen is the cost and it grows with the pixel count (measured in software-rendered Chromium: 4 times
      // the pixels, 4 times the time). A steady slower rate (30 frames a second in a phone's low power mode) is
      // not late: each frame is compared with the fastest frame of the same two seconds
      let fine = 1, wN = 0, wLate = 0, wMin = 1e9;
      function watch(dt) {
        if (dt < wMin) wMin = dt;
        if (dt > wMin * 1.5 + 2) wLate++;
        if (++wN < 120) return;
        const late = wLate;
        wN = wLate = 0; wMin = 1e9;
        if (late >= 8 && fine > 0.5 && g.dpr > 1) { fine -= 0.25; resize(); }
      }

      // One projection for everything on the field (road, beat lines, notes, long notes, slides, effects).
      // u: the time left until the line as a share of the fall (1 as a note appears, 0 on the line, below 0 once
      // past it). Something approaching at a steady speed grows as 1 / distance, so its scale is 1 / (1 + k u):
      // slow and small far away, fast and full size at the line. The hit moment itself (u = 0) is the same clock
      // as ever; only where a note is drawn before and after it changed.
      const sc = u => 1 / (1 + g.k * (u < U_MIN ? U_MIN : u));
      // Screen position at scale s of lane position X (0 is the left edge of the highway, 4 the right edge; lane i
      // is centred on i + 0.5)
      const px = (X, s) => g.mx + (X - 2) * g.lw * s;
      const py = s => g.vy + (g.ly - g.vy) * s;
      const project = (X, u) => { const s = sc(u); return { x: px(X, s), y: py(s), s }; };
      // Notes fade in out of the far end
      const far = u => (u >= 1 ? 0 : u > 0.88 ? (1 - u) / 0.12 : 1);

      function theme() {
        const cs = getComputedStyle(document.body);
        const v = (n, d) => { const s = cs.getPropertyValue(n).trim(); return /^#[0-9a-f]{6}$/i.test(s) ? s : d; };
        const rgb = hex => { const n = parseInt(hex.slice(1), 16); return `${n >> 16}, ${(n >> 8) & 255}, ${n & 255}`; };
        const neon = v('--neon', '#7c5cff'), hot = v('--hot', '#ff4fa3'), cyan = v('--cyan', '#2ee6d6'), gold = v('--gold', '#ffd23f'), miss = v('--miss', '#ff5d5d');
        C = { neon, hot, cyan, gold, miss, good: '#8be36b', font: cs.fontFamily || 'sans-serif',
          rgb: { neon: rgb(neon), hot: rgb(hot), cyan: rgb(cyan), gold: rgb(gold), miss: rgb(miss), good: '139, 227, 107', final: '255, 77, 109' } };
        FONT = {};
      }
      const font = size => FONT[size] || (FONT[size] = `italic 900 ${size}px ${C.font}`);
      const rrect = (x, l, t, w, h, r) => { x.beginPath(); x.moveTo(l + r, t); x.arcTo(l + w, t, l + w, t + h, r); x.arcTo(l + w, t + h, l, t + h, r); x.arcTo(l, t + h, l, t, r); x.arcTo(l, t, l + w, t, r); x.closePath(); };
      // A piece of road between two lane positions and two depths (u0 nearer, u1 farther)
      const quad = (x, X0, X1, u0, u1) => { const s0 = sc(u0), s1 = sc(u1); x.beginPath(); x.moveTo(px(X0, s0), py(s0)); x.lineTo(px(X1, s0), py(s0)); x.lineTo(px(X1, s1), py(s1)); x.lineTo(px(X0, s1), py(s1)); x.closePath(); };
      const img = (sp, x, y, s) => cx.drawImage(sp.c, x - sp.w * s / 2, y - sp.h * s / 2, sp.w * s, sp.h * s);

      // Notes are drawn once, glow included, and then only copied and scaled each frame (a blurred shadow per note
      // per frame is the slow way)
      function sprite(w, h, pad, paint) {
        const c = document.createElement('canvas'), x = c.getContext('2d');
        c.width = Math.ceil((w + pad * 2) * g.dpr); c.height = Math.ceil((h + pad * 2) * g.dpr);
        x.scale(g.dpr, g.dpr); x.translate(pad, pad);
        paint(x, w, h);
        return { c, w: w + pad * 2, h: h + pad * 2 };
      }
      function sprites() {
        const d = g.dpr, R = C.rgb;
        const bar = (c1, c2, glow) => sprite(g.nw, TAP_H, 16, (x, w, h) => {
          if (glow) { x.shadowColor = glow; x.shadowBlur = 12 * d; }
          const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#fff'); gr.addColorStop(0.5, c1); gr.addColorStop(1, c2);
          x.fillStyle = gr; rrect(x, 0, 0, w, h, 9); x.fill();
          x.shadowColor = 'transparent'; x.save(); x.clip(); x.fillStyle = 'rgba(0, 0, 0, 0.25)'; x.fillRect(0, h - 3, w, 3); x.restore();
        });
        SP.tap = bar(C.neon, `rgba(${R.neon}, 0.85)`, `rgba(${R.neon}, 0.85)`);
        SP.tapGold = bar(C.gold, C.gold, `rgba(${R.gold}, 0.85)`);
        SP.grey = bar('#a09cb4', '#6d697c', null);
        // A flick: a hot bar with an up chevron
        SP.flick = sprite(g.nw, TAP_H, 16, (x, w, h) => {
          x.shadowColor = C.hot; x.shadowBlur = 12 * d;
          const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#fff'); gr.addColorStop(0.5, C.hot); gr.addColorStop(1, C.hot);
          x.fillStyle = gr; rrect(x, 0, 0, w, h, 9); x.fill();
          x.shadowBlur = 4 * d; x.strokeStyle = '#fff'; x.lineWidth = 4.5; x.lineCap = 'round'; x.lineJoin = 'round';
          x.beginPath(); x.moveTo(w / 2 - 12, 6); x.lineTo(w / 2, -6); x.lineTo(w / 2 + 12, 6); x.stroke();
        });
        // A slide's head, and the puck that rides the line while the slide is followed
        SP.head = sprite(g.nw, TAP_H, 16, (x, w, h) => {
          x.shadowColor = C.hot; x.shadowBlur = 6 * d; x.fillStyle = '#fff'; rrect(x, 1.5, 1.5, w - 3, h - 3, 8); x.fill();
          x.shadowColor = 'transparent'; x.strokeStyle = C.hot; x.lineWidth = 3; x.stroke();
        });
        SP.puck = sprite(TAP_H, TAP_H, 16, (x, w, h) => { x.shadowColor = C.hot; x.shadowBlur = 10 * d; x.fillStyle = '#fff'; x.beginPath(); x.arc(w / 2, h / 2, w / 2, 0, 6.2832); x.fill(); });
        // A question bar: a timing marker across all four lanes ("?", a star for gold); the question and its
        // answers stay still in the DOM
        const qbar = (edge, rgbv, mark, top) => sprite(g.W - 24, ANS_H, 14, (x, w, h) => {
          x.shadowColor = `rgba(${rgbv}, 0.45)`; x.shadowBlur = 12 * d;
          const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, top); gr.addColorStop(1, '#17152a');
          rrect(x, 0, 0, w, h, 14); x.fillStyle = gr; x.fill();
          x.shadowColor = 'transparent'; x.save(); x.clip(); x.fillStyle = edge; x.fillRect(0, h - 5, w, 5); x.restore();
          rrect(x, 0.75, 0.75, w - 1.5, h - 1.5, 13.5); x.strokeStyle = `rgba(${rgbv}, 0.7)`; x.lineWidth = 1.5; x.stroke();
          x.font = `900 22px ${C.font}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = edge;
          x.shadowColor = `rgba(${rgbv}, 0.8)`; x.shadowBlur = 8 * d; x.fillText(mark, w / 2, h / 2 - 2);
        });
        SP.qbar = qbar(C.cyan, R.cyan, '?', '#34305a');
        SP.qgold = qbar(C.gold, R.gold, '★', '#4a3a12');
        SP.qgrey = qbar('#8a8699', '138, 134, 153', '?', '#2a2838');
      }
      function gradients() {
        const v = (y0, y1, stops) => { const gr = cx.createLinearGradient(0, y0, 0, y1); stops.forEach(s => gr.addColorStop(s[0], s[1])); return gr; };
        const R = C.rgb, fade = g.fy + (g.ly - g.fy) * 0.3;
        // Rails: the theme colour, gold in fever, red in the final stretch; they fade out toward the far end
        GR.rail = [R.neon, R.gold, R.final].map(c => v(g.fy, fade, [[0, `rgba(${c}, 0)`], [1, `rgba(${c}, 1)`]]));
        GR.line = v(g.ly - 16, g.ly + 16, [[0, `rgba(${R.hot}, 0)`], [0.5, `rgba(${R.hot}, 0.65)`], [1, `rgba(${R.hot}, 0)`]]);
        GR.slide = v(g.fy, g.ly, [[0, C.hot], [1, C.neon]]);
        // Light up a lane from the line: three heights (BEAM_U) per colour
        GR.beam = {};
        Object.keys(R).forEach(c => { GR.beam[c] = BEAM_U.map(t => v(g.ly, py(sc(t)), [[0, `rgba(${R[c]}, 0.75)`], [1, `rgba(${R[c]}, 0)`]])); });
      }
      const BEAM_U = [0.16, 0.4, 0.75];
      // The road itself, drawn once per size and theme
      function road() {
        const x = bx, R = C.rgb;
        x.setTransform(g.dpr, 0, 0, g.dpr, 0, 0); x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, g.W, g.ch);
        quad(x, 0, 4, 0, 1);
        x.fillStyle = 'rgba(8, 7, 16, 0.62)'; x.fill();
        const gr = x.createLinearGradient(0, g.fy, 0, g.ly); gr.addColorStop(0, `rgba(${R.neon}, 0.04)`); gr.addColorStop(1, `rgba(${R.neon}, 0.22)`);
        x.fillStyle = gr; x.fill();
        // Every other lane a shade lighter, and the dividers that run to the vanishing point
        x.fillStyle = 'rgba(255, 255, 255, 0.035)';
        for (let i = 1; i < 4; i += 2) { quad(x, i, i + 1, 0, 1); x.fill(); }
        x.strokeStyle = 'rgba(255, 255, 255, 0.17)'; x.lineWidth = 1.5; x.beginPath();
        for (let i = 1; i < 4; i++) { x.moveTo(px(i, FAR), g.fy); x.lineTo(px(i, 1), g.ly); }
        x.stroke();
        // Where each lane's notes land: a slot on the line, over its pad
        for (let i = 0; i < 4; i++) {
          rrect(x, px(i + 0.5, 1) - g.nw / 2, g.ly - TAP_H / 2, g.nw, TAP_H, 9);
          x.fillStyle = `rgba(${R.neon}, 0.14)`; x.fill(); x.strokeStyle = 'rgba(255, 255, 255, 0.28)'; x.lineWidth = 1.5; x.stroke();
        }
        // The far end fades into the dark
        x.globalCompositeOperation = 'destination-in';
        const fd = x.createLinearGradient(0, g.fy, 0, g.fy + (g.ly - g.fy) * 0.3); fd.addColorStop(0, 'rgba(0, 0, 0, 0)'); fd.addColorStop(1, '#000');
        x.fillStyle = fd; x.fillRect(0, 0, g.W, g.ch);
        x.globalCompositeOperation = 'source-over';
      }
      function build() { if (!C) theme(); gradients(); sprites(); road(); }
      // Called when the stage changes size (and once when a round starts): the only place sizes are read
      function resize() {
        const W = stageW || $('stage').clientWidth, H = stageH || $('stage').clientHeight;
        if (!(W >= 120 && H > TQ_BELOW + 20)) return; // hidden, or far too small to play
        const dpr = Math.max(1, Math.min(DPR_MAX, window.devicePixelRatio || 1) * fine);
        if (g.ok && W === g.W && H === g.H && dpr === g.dpr) return;
        g.W = W; g.H = H; g.dpr = dpr; g.ly = H - TQ_BELOW; g.ch = g.ly + CUT; g.fy = 6; g.vy = (g.fy - g.ly * FAR) / (1 - FAR); g.mx = W / 2; g.lw = (W - 24) / 4; g.nw = g.lw - 10;
        bgc.width = fgc.width = Math.round(W * dpr); bgc.height = fgc.height = Math.round(g.ch * dpr);
        g.ok = true;
        build();
        if (G && !G.over) frame(G.pausedAt || last || performance.now());
      }
      // A new round: the theme's colours, a clean field
      function reset() {
        theme(); clear();
        if (g.ok) build();
        resize();
        if (g.ok) frame(performance.now());
      }

      // ---- Long notes (holds and slides): a ribbon of road from the part still to play to the far end ----
      const PX = new Float32Array(12), PU = new Float32Array(12);
      let pm = 0;
      const pt = (n, r, now, fall) => { PX[pm] = (n.path ? slideX(n, r) : n.lane) + 0.5; PU[pm++] = (n.arrive + r - now) / fall; };
      function longPath(n, now, fall) {
        const len = n.tail - n.arrive, p = n.path;
        // Played so far: a held note is eaten at the line, a broken one keeps what was left of it
        const r0 = n.ghost ? n.g0 : n.holding ? Math.min(Math.max(0, now - n.arrive), len) : 0;
        pm = 0; pt(n, r0, now, fall);
        if (p) {
          const seg = len / p.length;
          for (let i = 1; i < p.length; i++) { const a = seg * i - n.tr / 2, b = a + n.tr; if (a > r0 && a < len) pt(n, a, now, fall); if (b > r0 && b < len) pt(n, b, now, fall); }
        }
        pt(n, len, now, fall);
        if (PU[0] >= 1 || PU[pm - 1] < U_MIN) return false;
        // Nothing is drawn beyond the far end: the last piece is cut there (lane position is linear along a piece)
        while (pm > 2 && PU[pm - 2] >= 1) pm--;
        if (PU[pm - 1] > 1) { const a = pm - 2, t = (1 - PU[a]) / (PU[pm - 1] - PU[a]); PX[pm - 1] = PX[a] + (PX[pm - 1] - PX[a]) * t; PU[pm - 1] = 1; }
        return true;
      }
      const ribbon = hw => {
        cx.beginPath();
        for (let i = 0; i < pm; i++) { const s = sc(PU[i]); if (i) cx.lineTo(px(PX[i] - hw, s), py(s)); else cx.moveTo(px(PX[i] - hw, s), py(s)); }
        for (let i = pm - 1; i >= 0; i--) { const s = sc(PU[i]); cx.lineTo(px(PX[i] + hw, s), py(s)); }
        cx.closePath();
      };
      const spine = () => { cx.beginPath(); for (let i = 0; i < pm; i++) { const s = sc(PU[i]); if (i) cx.lineTo(px(PX[i], s), py(s)); else cx.moveTo(px(PX[i], s), py(s)); } };
      function drawLong(n, now, fall, tapSp, q) {
        if (!longPath(n, now, fall)) return;
        const x = cx, slide = !!n.path, a = far(PU[0]), s0 = sc(PU[0]), hx = px(PX[0], s0), hy = py(s0);
        x.lineJoin = 'round';
        if (n.ghost) {
          // Let go, left or never pressed: grey, falling on past the line so the miss is seen
          ribbon(slide ? 0.26 : g.nw / g.lw / 2);
          x.globalAlpha = 0.5; x.fillStyle = '#8a8699'; x.fill();
          if (slide) { spine(); x.globalAlpha = 0.5; x.strokeStyle = '#c9c5d8'; x.lineWidth = 3; x.setLineDash([6, 8]); x.stroke(); x.setLineDash([]); }
          return;
        }
        const on = n.holding && !n.lost;
        if (slide) {
          ribbon(0.26);
          if (on && !q) { x.globalAlpha = 0.4; x.strokeStyle = C.hot; x.lineWidth = 10; x.stroke(); }
          x.globalAlpha = a * (on ? 0.95 : n.holding ? 0.45 : 0.62); x.fillStyle = GR.slide; x.fill();
          spine(); x.globalAlpha = a * 0.75; x.strokeStyle = '#fff'; x.lineWidth = 3; x.stroke();
          x.globalAlpha = a;
          if (!n.holding) img(SP.head, hx, hy, s0);
          else if (on) img(SP.puck, hx, hy, q ? 1 : 1 + 0.1 * Math.sin(now / 70));
        } else {
          ribbon(g.nw / g.lw / 2);
          if (on && !q) { x.globalAlpha = 0.45; x.strokeStyle = tapSp === SP.tapGold ? C.gold : C.neon; x.lineWidth = 8; x.stroke(); }
          x.globalAlpha = a * (on ? 0.7 : 0.4); x.fillStyle = tapSp === SP.tapGold ? C.gold : C.neon; x.fill();
          x.globalAlpha = a * 0.9; x.strokeStyle = on ? '#fff' : tapSp === SP.tapGold ? C.gold : C.neon; x.lineWidth = 2; x.stroke();
          x.globalAlpha = a; img(tapSp, hx, hy, s0);
          if (on && !q) { x.globalCompositeOperation = 'lighter'; x.globalAlpha = 0.35 + 0.2 * Math.sin(now / 70); img(tapSp, hx, hy, s0 * 1.12); x.globalCompositeOperation = 'source-over'; }
        }
      }

      // ---- Effects: a short list of flashes, and a fixed pool of sparks (never more than SPARKS on screen) ----
      const fx = [], FX_MAX = 40, SPARKS = 48;
      const sk = { i: 0, x: new Float32Array(SPARKS), y: new Float32Array(SPARKS), vx: new Float32Array(SPARKS), vy: new Float32Array(SPARKS), t0: new Float64Array(SPARKS), life: new Float32Array(SPARKS), c: new Uint8Array(SPARKS) };
      const add = (t, life, o) => { if (fx.length >= FX_MAX) fx.shift(); o.t = t; o.t0 = performance.now(); o.life = life; fx.push(o); return o; };
      function sparks(X, count) {
        const t = performance.now();
        for (let j = 0; j < count; j++) {
          const i = sk.i++ % SPARKS, a = -Math.PI * (0.15 + 0.7 * Math.random()), v = 0.12 + 0.3 * Math.random();
          sk.x[i] = px(X, 1) + (Math.random() - 0.5) * g.nw * 0.6; sk.y[i] = g.ly; sk.vx[i] = Math.cos(a) * v; sk.vy[i] = Math.sin(a) * v;
          sk.t0[i] = t; sk.life[i] = 300 + 220 * Math.random(); sk.c[i] = j & 3;
        }
      }
      function clear() { fx.length = 0; sk.life.fill(0); lineHot = 0; }
      // A hit on a lane. kind: 'tap' a chart note, 'end' the end of a long note, 'catch' a slide caught on its next
      // lane, 'q' a question bar (bigger: the answer is what the game is about)
      function hit(lane, grade, kind, fever) {
        if (!g.ok || lane == null) return;
        const X = lane + 0.5, c = grade === 'PERFECT' ? 'gold' : grade === 'GREAT' ? 'cyan' : 'good', big = kind === 'q';
        if (quiet()) { add('flash', 260, { X, a: 0.4 }); return; }
        add('flash', 150, { X, a: 0.95 });
        if (kind !== 'catch') add('beam', big ? 340 : 230, { X, c: grade === 'PERFECT' ? 'gold' : 'neon', h: big ? 2 : 1 });
        add('ring', big ? 420 : 300, { X, c: C[c], r0: g.lw * 0.3, r1: g.lw * (big ? 1.3 : 0.72), flat: 0.3 });
        if (big) { add('ring', 500, { X: 2, c: C[c], r0: g.lw * 0.9, r1: g.lw * 2.4, flat: 0.11 }); if (grade === 'PERFECT') lineHot = performance.now(); }
        sparks(X, big ? (fever >= 2 ? 16 : fever ? 12 : 8) : grade === 'PERFECT' || kind === 'end' ? 3 : 0);
      }
      // A miss: no ring, no sparks; the lane (or the whole line for a question) goes red for a moment
      function miss(lane) { if (g.ok) add('tint', 340, lane == null ? { X0: 0, X1: 4, a: quiet() ? 0.5 : 0.9 } : { X0: lane, X1: lane + 1, a: quiet() ? 0.5 : 1 }); }
      // The small judgement over a lane (one at a time per lane), and the points of an answer floating up
      const GRADE_C = { PERFECT: 'gold', GREAT: 'cyan', GOOD: 'good', MISS: 'miss' };
      function text(lane, grade) {
        if (!g.ok || lane == null) return;
        for (let i = 0; i < fx.length; i++) if (fx[i].t === 'text' && fx[i].lane === lane) fx[i].life = 0;
        add('text', 420, { lane, X: lane + 0.5, s: grade, c: C[GRADE_C[grade]], size: 13, y0: 24, rise: quiet() ? 0 : 14 });
      }
      function gain(lane, points, fever) {
        if (!g.ok || lane == null || quiet()) return;
        add('text', 750, { lane: -1, X: lane + 0.5, s: `+${points.toLocaleString()}`, c: fever >= 4 ? C.hot : fever >= 3 ? C.cyan : fever ? C.gold : '#fff', size: [18, 22, 22, 25, 28][fever] || 18, y0: 30, rise: 46 });
      }
      // What is left of a note: a hit bursts where it is; a miss goes grey and falls on
      function pop(X, u, sp) { if (g.ok && !quiet()) add('pop', 160, { X, u, sp }); }
      function drop(X, arrive, sp) { if (g.ok) add('drop', 340, { X, arrive, sp }); }
      // A flick: a streak shooting up the lane
      function streak(lane) { if (g.ok && !quiet()) add('streak', 340, { X: lane + 0.5 }); }
      // The combo number breaks into pieces on a miss
      function shatter(num) {
        if (!g.ok || quiet()) return;
        const s = String(num);
        for (let i = 0; i < s.length; i++) add('shard', 620, { s: s[i], x: g.W - 24 - (s.length - 1 - i) * 17, y: 76, dx: (Math.random() - 0.5) * 120, dy: 60 + Math.random() * 80, r: (Math.random() - 0.5) * 1.6 });
      }

      function frame(now) {
        if (!g.ok || !G) return;
        const x = cx, fall = viewMs(), q = quiet(), live = G.start > 0 && !!G.tempo, beat = live ? beatMsAt(now) : G.beatMs, dt = now - last;
        last = now;
        if (live && !G.pausedAt && dt > 0 && dt < 250) watch(dt);
        const el = live ? now - G.start : -1, bNow = el >= 0 ? beatOf(now) : 0, since = el >= 0 ? (bNow % 1) * beat : 1e9, mood = G.final ? 2 : G.fever ? 1 : 0;
        x.setTransform(g.dpr, 0, 0, g.dpr, 0, 0);
        x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1;
        x.clearRect(0, 0, g.W, g.ch);
        // Rails: they breathe once a bar (every 4th beat), never faster, so nothing flickers
        const bar = !q && el >= 0 && Math.floor(bNow) % 4 === 0 ? 1 - since / beat : 0;
        x.beginPath(); x.moveTo(px(0, FAR), g.fy); x.lineTo(px(0, 1), g.ly); x.moveTo(px(4, FAR), g.fy); x.lineTo(px(4, 1), g.ly);
        x.strokeStyle = GR.rail[mood]; x.lineCap = 'butt';
        x.globalAlpha = 0.22 + 0.45 * bar; x.lineWidth = 8; x.stroke();
        x.globalAlpha = 0.9; x.lineWidth = 2; x.stroke();
        // Beat lines ride the road at the notes' own speed and cross the line exactly on each beat
        if (el >= 0) {
          for (let k = Math.ceil(bNow); ; k++) {
            const u = (timeOf(k) - now) / fall;
            if (u >= 1) break;
            const s = sc(u), four = k % 4 === 0, h = four ? 1 + 1.5 * s : 0.5 + s;
            x.globalAlpha = (four ? 0.7 : 0.2) * far(u); x.fillStyle = four ? C.neon : '#fff';
            x.fillRect(px(0, s), py(s) - h / 2, 4 * g.lw * s, h);
          }
        }
        // The judgement line: a bright bar with a glow; it thickens for a moment on each beat
        const pulse = !q && since < 180 ? 1 - since / 180 : 0, hotK = !q && now - lineHot < 280 ? 1 - (now - lineHot) / 280 : 0, th = 5 + 3 * pulse + 3 * hotK;
        x.globalAlpha = Math.min(1, 0.75 + 0.25 * pulse + hotK); x.fillStyle = GR.line; x.fillRect(12, g.ly - 16, g.W - 24, 32);
        x.globalAlpha = 1; x.fillStyle = C.hot; rrect(x, 12, g.ly - th / 2, g.W - 24, th, th / 2); x.fill();
        x.globalAlpha = 0.8 + 0.2 * hotK; x.fillStyle = '#fff'; x.fillRect(16, g.ly - 0.75 - hotK, g.W - 32, 1.5 + 2 * hotK);
        // Notes: question bars, then long notes, then taps and flicks
        const ns = G.rnotes, gh = G.ghosts, tapSp = mood === 1 ? SP.tapGold : SP.tap;
        for (let i = 0; i < ns.length; i++) {
          const n = ns[i];
          if (n.done || !n.on || n.kind !== 'qbar') continue;
          const u = (n.arrive - now) / fall;
          if (u >= 1) continue;
          const s = sc(u); x.globalAlpha = far(u); img(n.q.gold ? SP.qgold : SP.qbar, g.mx, py(s), s);
        }
        if (gh) for (let i = 0; i < gh.length; i++) drawLong(gh[i], now, fall, tapSp, q);
        for (let i = 0; i < ns.length; i++) { const n = ns[i]; if (!n.done && n.on && n.kind === 'hold') drawLong(n, now, fall, tapSp, q); }
        for (let i = 0; i < ns.length; i++) {
          const n = ns[i];
          if (n.done || !n.on || n.kind !== 'tap') continue;
          const u = (n.arrive - now) / fall;
          if (u >= 1) continue;
          const s = sc(u); x.globalAlpha = far(u); img(n.flick ? SP.flick : tapSp, px(n.lane + 0.5, s), py(s), s);
        }
        x.globalAlpha = 1;
        if (!fx.length && !sk.i) return;
        // Light: flashes, beams, rings, bursting notes and sparks add up like light
        x.globalCompositeOperation = 'lighter';
        for (let i = fx.length - 1; i >= 0; i--) {
          const e = fx[i], age = now - e.t0;
          if (age >= e.life) { fx.splice(i, 1); continue; }
          const k = age < 0 ? 0 : age / e.life, f = 1 - k;
          if (e.t === 'flash') { x.globalAlpha = e.a * f; x.fillStyle = '#fff'; rrect(x, px(e.X, 1) - g.nw / 2, g.ly - TAP_H / 2, g.nw, TAP_H, 9); x.fill(); }
          else if (e.t === 'beam') { x.globalAlpha = f; x.fillStyle = GR.beam[e.c][e.h]; quad(x, e.X - 0.47, e.X + 0.47, 0, BEAM_U[e.h]); x.fill(); }
          else if (e.t === 'tint') { x.globalAlpha = e.a * f; x.fillStyle = GR.beam.miss[0]; quad(x, e.X0, e.X1, 0, BEAM_U[0]); x.fill(); }
          else if (e.t === 'ring') {
            const rx = e.r0 + (e.r1 - e.r0) * (1 - f * f);
            x.globalAlpha = f; x.strokeStyle = e.c; x.lineWidth = 1 + 3 * f; x.beginPath(); x.ellipse(px(e.X, 1), g.ly, rx, rx * e.flat, 0, 0, 6.2832); x.stroke();
          } else if (e.t === 'pop') { const s = sc(e.u); x.globalAlpha = f; img(SP[e.sp], px(e.X, s), py(s), s * (1 + 0.45 * k)); }
          else if (e.t === 'streak') {
            const top = 0.03 + 0.6 * (1 - f * f), s1 = sc(top);
            x.globalAlpha = f * 0.55; x.fillStyle = C.hot; quad(x, e.X - 0.13, e.X + 0.13, top * 0.3, top); x.fill();
            x.globalAlpha = f; x.fillStyle = '#fff'; quad(x, e.X - 0.05, e.X + 0.05, top * 0.3, top); x.fill();
            x.beginPath(); x.arc(px(e.X, s1), py(s1), 5 * s1 + 1, 0, 6.2832); x.fill();
          }
        }
        for (let i = 0; i < SPARKS; i++) {
          const t = now - sk.t0[i], life = sk.life[i];
          if (!life || t >= life) continue;
          const f = 1 - (t < 0 ? 0 : t) / life, tt = t < 0 ? 0 : t, d = 2 + 2.5 * f;
          x.globalAlpha = f; x.fillStyle = i & 1 ? (sk.c[i] & 2 ? C.cyan : C.hot) : (sk.c[i] & 2 ? '#fff' : C.gold);
          x.fillRect(sk.x[i] + sk.vx[i] * tt - d / 2, sk.y[i] + sk.vy[i] * tt + 0.0005 * tt * tt - d / 2, d, d);
        }
        x.globalCompositeOperation = 'source-over';
        // Solid: a missed note going grey, lane judgements, points, pieces of a broken combo
        for (let i = 0; i < fx.length; i++) {
          const e = fx[i], age = now - e.t0;
          if (age >= e.life) continue;
          const k = age < 0 ? 0 : age / e.life, f = 1 - k;
          if (e.t === 'drop') { const s = sc((e.arrive - now) / fall); x.globalAlpha = 0.85 * f; img(SP[e.sp], px(e.X, s), py(s), s); }
          else if (e.t === 'text') {
            x.globalAlpha = k < 0.6 ? 1 : f / 0.4; x.font = font(e.size); x.textAlign = 'center'; x.textBaseline = 'alphabetic';
            const tx = px(e.X, 1), ty = g.ly - e.y0 - e.rise * (1 - f * f);
            x.lineWidth = 3; x.strokeStyle = 'rgba(8, 7, 16, 0.7)'; x.strokeText(e.s, tx, ty); x.fillStyle = e.c; x.fillText(e.s, tx, ty);
          } else if (e.t === 'shard') {
            x.globalAlpha = f; x.font = font(44); x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.fillStyle = C.miss;
            x.translate(e.x + e.dx * k, e.y + e.dy * k * k); x.rotate(e.r * k); x.fillText(e.s, 0, 0); x.setTransform(g.dpr, 0, 0, g.dpr, 0, 0);
          }
        }
        x.globalAlpha = 1;
      }
      return { geo: g, project, resize, reset, frame, clear, quiet, hit, miss, text, gain, pop, drop, streak, shatter };
    })();
    // FIELD:END
    // For tests: where the field draws lane position X at u falls from the line, and its geometry (read-only)
    window.toyboxArcadeField = (X, u) => (X == null ? Object.assign({}, Field.geo) : Field.project(X, u));
    // ---------- The rhythm chart around the questions ----------
    // Plain tap notes on the beat and off it, hold notes and two-lane chords, more of them on harder levels. Densities
    // are tuned by feel (no standard exists); EASY keeps to a few taps. flick: share of single taps that are flicks;
    // slide: chance that a note starts a slide (when one fits); slide2: share of slides that go on for two or three
    // steps; hold2: share of long notes that come as a pair, one for each thumb
    const FILL = { EASY: { on: 0.25, off: 0, hold: 0, hold2: 0, chord: 0, flick: 0, slide: 0, slide2: 0 },
      NORMAL: { on: 0.4, off: 0.1, hold: 0.08, hold2: 0, chord: 0, flick: 0.14, slide: 0, slide2: 0 },
      HARD: { on: 0.5, off: 0.25, hold: 0.12, hold2: 0.25, chord: 0.1, flick: 0.14, slide: 0.08, slide2: 0.25 },
      EXTREME: { on: 0.6, off: 0.4, hold: 0.15, hold2: 0.4, chord: 0.2, flick: 0.18, slide: 0.3, slide2: 0.4 } };
    const laneBusy = (lane, t0, t1) => G.rnotes.some(n => !n.done && n.lane === lane && n.arrive < t1 && (n.tail || n.arrive) > t0);
    // No chart note near the moment a question bar lands (a bar already falling, or the next one, planned)
    const nearQuestion = (t0, t1) => { const pad = beatMsAt(t0) * 0.6;
      if (G.rnotes.some(n => n.kind === 'qbar' && !n.done && n.arrive > t0 - pad && n.arrive < t1 + pad)) return true;
      // Bars not made yet: one lands every G.fallBeats beats from G.qBeat on
      if (!G.qBeat || G.deckOut) return false;
      for (let b = G.qBeat; ; b += G.fallBeats) { const x = timeOf(b); if (x >= t1 + pad) return false; if (x > t0 - pad) return true; } };
    // Long notes held at some moment in [t0, t1], and taps landing in it
    const holdsOver = (t0, t1) => G.rnotes.filter(n => !n.done && n.kind === 'hold' && n.arrive < t1 && n.tail > t0).length;
    const tapsOver = (t0, t1) => G.rnotes.filter(n => !n.done && n.kind === 'tap' && n.arrive >= t0 && n.arrive <= t1).length;
    // Any chart note at all in [t0, t1]; slides falling over it; flicks landing in it
    const notesOver = (t0, t1) => G.rnotes.some(n => !n.done && n.kind !== 'qbar' && n.arrive <= t1 && (n.tail || n.arrive) >= t0);
    const slidesOver = (t0, t1) => G.rnotes.some(n => !n.done && n.path && n.arrive < t1 && n.tail > t0);
    const flicksOver = (t0, t1) => G.rnotes.some(n => !n.done && n.flick && n.arrive >= t0 && n.arrive <= t1);
    function chartFill(now) {
      if (G.deckOut) return;
      // (G.chartH: the next half beat to fill; times come from the tempo map)
      const F = FILL[G.diff], until = now + Math.max(G.fallMs, viewMs()) + beatMsAt(now);
      if (G.chartH == null) G.chartH = Math.ceil(beatOf(now + G.fallMs) * 2);
      for (;;) {
        const hb = G.chartH / 2, t = timeOf(hb);
        if (t >= until) break;
        const bm = segAtBeat(hb).ms, pad = bm * 0.4, onBeat = G.chartH % 2 === 0;
        G.chartH++;
        const dens = densityAt(t);
        if (Math.random() >= (onBeat ? F.on : F.off) * dens || nearQuestion(t, t)) continue;
        // A slide takes one thumb across lanes: nothing else falls while it does
        if (slidesOver(t - pad, t + pad)) continue;
        const free = shuffle([0, 1, 2, 3]).filter(l => !laneBusy(l, t - pad, t + pad));
        if (!free.length) continue;
        // Playable with two thumbs on an upright phone (the owner's play test, 2026-11-14): while a long note or a
        // slide is held nothing else comes, no tap, no flick, no chord (a hand that holds cannot reach across, and a
        // tap in between broke the hold more often than not). What may come together is two long notes that start
        // and end at once, one for each thumb (one in lanes 1-2, one in lanes 3-4). A long note also keeps the half
        // beat before it and the half beat after it empty, in every lane (`clear`: the nearest other note is a full
        // beat away), so no finger has to land the moment another presses down or lets go
        const clear = bm * 0.75;
        if (holdsOver(t - clear, t + clear)) continue;
        // (a long note that finds a note half a beat before this slot starts half a beat later instead, and this
        // slot stays empty; a question bar is kept a full beat away as well)
        const room = (h0, beats) => { const a = timeOf(h0), len = timeOf(h0 + beats) - a; return !notesOver(a - clear, a + len + clear) && !nearQuestion(a - bm * 0.15, a + len + bm * 0.15) ? len : 0; };
        const place = beats => { for (const h0 of [hb, hb + 0.5]) { const len = room(h0, beats); if (len) return { a: timeOf(h0), len }; } return null; };
        if (Math.random() < F.slide) {
          // A slide: one beat in each lane, one step to a neighbouring lane at a time; a share of them (slide2) go on
          // for two or three steps and may turn back (a zigzag). If it does not fit here, a plain note is tried
          // instead. On EXTREME a longer path may be swept in two beats, as its three-lane sweep always was
          const l0 = free[0], path = [l0], steps = Math.random() < F.slide2 ? 2 + Math.floor(Math.random() * 2) : 1;
          for (let i = 0; i < steps; i++) { const at = path[path.length - 1], dirs = [-1, 1].filter(d => at + d >= 0 && at + d <= 3); path.push(at + dirs[Math.floor(Math.random() * dirs.length)]); }
          const at = place(path.length) || (G.diff === 'EXTREME' && path.length > 2 ? place(2) : null);
          if (at) {
            G.rnotes.push({ kind: 'hold', lane: l0, path, tr: at.len / path.length / 2, born: at.a - G.fallMs, arrive: at.a, tail: at.a + at.len, done: false });
            continue;
          }
        }
        if (Math.random() < F.hold) {
          const at = place(G.diff === 'EXTREME' && Math.random() < 0.5 ? 2 : 1);
          if (!at) continue;
          G.rnotes.push({ kind: 'hold', lane: free[0], born: at.a - G.fallMs, arrive: at.a, tail: at.a + at.len, flick: false, done: false });
          // The second long note of a pair: the other thumb's side
          const other = [0, 1, 2, 3].filter(l => (l < 2) !== (free[0] < 2))[Math.floor(Math.random() * 2)];
          if (Math.random() < F.hold2) G.rnotes.push({ kind: 'hold', lane: other, born: at.a - G.fallMs, arrive: at.a, tail: at.a + at.len, flick: false, done: false });
          continue;
        }
        // A flick: a single note, its lane free for a beat either side so the finger is back down in time, and never
        // two flicks within a beat
        const flick = Math.random() < F.flick && !laneBusy(free[0], t - bm, t + bm) && !flicksOver(t - bm, t + bm) && !tapsOver(t - 1, t + 1);
        G.rnotes.push({ kind: 'tap', lane: free[0], born: t - G.fallMs, arrive: t, tail: 0, flick, done: false });
        if (!flick && free[1] != null && Math.random() < F.chord * dens) G.rnotes.push({ kind: 'tap', lane: free[1], born: t - G.fallMs, arrive: t, done: false });
      }
    }
    function rushTap(lane, at, ptrId, ptrY) {
      // The player's offset moves the judgement (positive: taps tend to land late)
      const t = (at || performance.now()) - (prefs.offset || 0), late = G.win[2];
      const gradeOf = off => (Math.abs(off) <= G.win[0] ? 'PERFECT' : Math.abs(off) <= G.win[1] ? 'GREAT' : 'GOOD');
      // How exact the press was: 1 on the beat, falling evenly to 0 at the edge of the GOOD window (see pointsFor)
      const exactOf = off => Math.max(0, 1 - Math.abs(off) / late);
      // A question bar at the line takes the tap, whatever the lane: the pad's answer is the answer given
      const qb = G.rnotes.find(n => n.kind === 'qbar' && !n.done && n.on && Math.abs(t - n.arrive) <= late);
      if (qb) {
        qb.done = true;
        const off = t - qb.arrive, ok = qb.q.opts[lane] === qb.q.right, grade = ok ? gradeOf(off) : 'MISS';
        qb.exact = exactOf(off);
        if (ok) { (G.offs = G.offs || []).push(off + (prefs.offset || 0)); qb.timing = grade !== 'PERFECT' ? (off < 0 ? 'EARLY' : 'LATE') : ''; }
        rushResolve(grade, qb, lane);
        return;
      }
      let best = null;
      G.rnotes.forEach(n => { if (!n.done && !n.holding && !n.fp && n.on && n.kind !== 'qbar' && n.lane === lane && Math.abs(t - n.arrive) <= late && (!best || Math.abs(t - n.arrive) < Math.abs(t - best.arrive))) best = n; });
      // Nothing near the line in this lane: an empty press, unless it follows a slide being held (moving to its next lane)
      if (!best) { if (!G.rnotes.some(n => n.path && n.holding && !n.done)) emptyTap(lane); return; }
      const off = t - best.arrive, grade = gradeOf(off);
      best.exact = exactOf(off);
      // A flick waits for its swipe (or Space), graded now on the press
      if (best.flick) {
        best.fp = { id: ptrId == null ? 'key' : ptrId, y0: ptrY, off, grade };
        if (ptrId == null && G.spaceAt && (at || performance.now()) - G.spaceAt <= FLICK_KEY_EARLY) flickHit(best);
        return;
      }
      (G.offs = G.offs || []).push(off + (prefs.offset || 0));
      // A slide is followed by whatever is pressed on its path from now on (see slideFollow)
      if (best.path) { best.holding = true; best.onLane = lane; fillerJudge(grade, best, lane); return; }
      if (best.kind === 'hold') { best.holding = true; best.holdLane = lane; G.held[lane] = best; fillerJudge(grade, best, lane); return; }
      best.done = true;
      fillerJudge(grade, best, lane);
    }
    // Letting go of a lane: a hold let go before its end (beyond the GREAT window) breaks
    function rushRelease(lane, at) {
      const n = G.held[lane];
      if (!n) return;
      G.held[lane] = null;
      const t = (at || performance.now()) - (prefs.offset || 0);
      n.done = true;
      if (t >= n.tail - G.win[1]) G.holds = (G.holds || 0) + 1;
      fillerJudge(t >= n.tail - G.win[1] ? 'PERFECT' : 'MISS', n, lane, true);
    }
    // Points for a hit: the grade's points, a combo bonus of +10% per 10 in a row (up to x2) and a timing bonus of up
    // to +10% for a press exactly on the beat (the size of one combo step: a choice, no standard exists), so the
    // score follows the timing inside a grade too. The end of a long note has no press and no timing bonus
    const pointsFor = (base, exact, k) => Math.round(base * (1 + 0.1 * (exact || 0)) * (1 + Math.min(Math.floor(G.combo / 10), 10) * 0.1) * k);
    // A chart note judged: smaller points than a question (300 / 200 / 100), the same combo rules and half the life
    // swing; its judgement shows small over its lane
    function fillerJudge(grade, n, lane, tail) {
      const ok = grade !== 'MISS', at = lane == null ? n.lane : lane;
      G.counts[grade]++; G.total++; tempoTally(grade);
      G.points += { PERFECT: 100, GREAT: 80, GOOD: 50, MISS: 0 }[grade];
      if (ok) {
        G.combo++; G.maxCombo = Math.max(G.maxCombo, G.combo);
        const gain = pointsFor({ PERFECT: 300, GREAT: 200, GOOD: 100 }[grade], tail ? 0 : n.exact, G.final ? 1.5 : 1);
        G.score += gain; renderScore(); Audio.hit(G.combo, at, tail ? n.tail : n.arrive, tail ? 'end' : 'tap');
        Field.hit(at, grade, tail ? 'end' : 'tap'); padFx(at, true);
        buzz(6);
      } else {
        if (G.combo >= 5) shatter(G.combo);
        G.combo = 0; Audio.scratch(); buzz([20, 30, 20]);
        Field.miss(at);
      }
      // What is left of the note on the field: a hit bursts where it is; a missed tap goes grey and falls on; a
      // long note let go or never pressed turns into a grey ghost that falls on past the line
      if (n.on && !n.ghost) {
        const now = performance.now();
        if (ok) { if (n.kind === 'tap') Field.pop(n.lane + 0.5, (n.arrive - now) / viewMs(), n.flick ? 'flick' : 'tap'); else if (tail) Field.pop(at + 0.5, 0, 'tap'); }
        else if (n.kind === 'tap') Field.drop(n.lane + 0.5, n.arrive, 'grey');
        else { n.g0 = n.holding ? Math.min(Math.max(0, now - n.arrive), n.tail - n.arrive) : 0; n.ghost = true; n.holding = false; (G.ghosts = G.ghosts || []).push(n); }
      }
      setFever(); lifeStep(grade, 0.5); renderCombo();
      Field.text(at, grade);
      renderLiveRank();
      if (ok && isMilestone(G.combo)) milestone(T.comboCall(G.combo), G.combo >= 100 ? 'hot' : '');
    }
    // A press with no note near the line in its lane breaks the combo and costs half a missed note's life, so pressing
    // every lane at once (or at random) loses instead of catching every note. It is not counted as a MISS in the stats
    function emptyTap(lane) {
      if (G.combo >= 5) shatter(G.combo);
      G.combo = 0; G.empty = (G.empty || 0) + 1;
      Audio.scratch(); buzz(15);
      setFever(); lifeStep('MISS', 0.25); renderCombo();
      Field.miss(lane); Field.text(lane, 'MISS'); padFx(lane, false);
      renderLiveRank();
    }
    // A question bar judged: the full points (x2 gold, x1.5 FINAL); after a MISS the right pad lights up
    function rushResolve(grade, n, lane) {
      const ok = grade !== 'MISS', q = n.q;
      G.counts[grade]++; G.total++; tempoTally(grade);
      G.wTotal = (G.wTotal || 0) + 1; if (ok) G.wRight = (G.wRight || 0) + 1;
      (G.asked = G.asked || []).push({ idx: q.idx, ok, right: q.right, mean: unesc(q.html) });
      G.points += { PERFECT: 100, GREAT: 80, GOOD: 50, MISS: 0 }[grade];
      const pads = G.pads, pad = lane === null ? null : pads[lane];
      if (ok) {
        G.combo++; G.maxCombo = Math.max(G.maxCombo, G.combo);
        const gain = pointsFor({ PERFECT: 1000, GREAT: 700, GOOD: 400 }[grade], n.exact, multOf(q));
        G.score += gain; renderScore(); Field.gain(lane, gain, G.fever); Audio.hit(G.combo, lane, n.arrive, 'word');
        if (q.gold) { Audio.milestone(); G.golds = (G.golds || 0) + 1; }
        if (pad) { pad.classList.add('right'); setTimeout(() => pad.classList.remove('right'), 260); padFx(lane, true); }
        Field.hit(lane, grade, 'q', G.fever);
        if (grade === 'PERFECT' && !Field.quiet()) kick($('stage'), 'punch');
        buzz(grade === 'PERFECT' ? 14 : 8);
      } else {
        if (G.combo >= 5) shatter(G.combo);
        // (a missed word does not come back in the same run: every word once, so the mark is an honest count)
        G.combo = 0; Audio.scratch(); buzz([30, 40, 30]);
        if (pad) { pad.classList.add('wrong'); setTimeout(() => pad.classList.remove('wrong'), 600); padFx(lane, false); }
        Field.miss(null);
        const ri = q.opts.indexOf(q.right);
        if (pads[ri]) { pads[ri].classList.add('right'); setTimeout(() => pads[ri].classList.remove('right'), 600); }
      }
      if (n.on) { if (ok) Field.pop(2, (n.arrive - performance.now()) / viewMs(), q.gold ? 'qgold' : 'qbar'); else Field.drop(2, n.arrive, 'qgrey'); }
      setFever(); lifeStep(grade); renderCombo();
      showJudge(grade, n);
      renderLiveRank();
      if (ok && isMilestone(G.combo)) milestone(T.comboCall(G.combo), G.combo >= 100 ? 'hot' : '');
    }
    function popScore(lane, gain) {
      if (prefs.calm || lane === null) return;
      const el = document.createElement('span');
      el.className = `pop-score lv${G.fever}`;
      el.textContent = `+${gain.toLocaleString()}`;
      el.style.left = `${lane % 2 ? 75 : 25}%`; el.style.top = `${lineY() - 30}px`; // above the pressed button
      $('stage').appendChild(el);
      setTimeout(() => el.remove(), 800);
    }
    // The best run's score at this moment: its 5-second curve when saved, else an even pace
    function ghostAt(ms) {
      const g = G.ghost, c = Array.isArray(g.curve) && g.curve.length === 12 ? g.curve : null;
      if (!c) return Math.round(g.score * Math.min(ms, ROUND_MS) / ROUND_MS);
      const i = Math.min(11, Math.floor(ms / 5000)), from = i ? c[i - 1] : 0;
      return Math.round(from + (c[i] - from) * ((ms - i * 5000) / 5000));
    }
    function renderPace(ms) {
      const d = G.score - ghostAt(ms), el = $('pace'), up = d >= 0;
      if (!G.paceEl) { el.innerHTML = `<small>BEST ${G.ghost.score.toLocaleString()}</small><b></b><small></small>`; G.paceEl = [el.children[1], el.children[2]]; }
      if (up !== G.paceUp) { G.paceUp = up; el.className = 'pace ' + (up ? 'ahead' : 'behind'); G.paceEl[1].textContent = up ? T.ahead : T.behind; }
      const txt = `${up ? '+' : '−'}${Math.abs(d).toLocaleString()}`;
      if (txt !== G.paceTxt) { G.paceTxt = txt; setText(G.paceEl[0], txt); }
      if (!G.newPace && G.score > G.ghost.score) { G.newPace = true; milestone(T.newPace, 'gold'); }
    }
    // One-shot animations start through the Web Animations API. Restarting a CSS animation takes the class off,
    // reads the layout and puts the class back, and that read forced a synchronous layout on every hit
    const KF = {
      judge: [[{ transform: 'scale(0.4)', opacity: 0 }, { transform: 'scale(1.15)', opacity: 1, offset: 0.25 }, { transform: 'scale(1)', opacity: 1, offset: 0.7 }, { transform: 'translateY(-14px)', opacity: 0 }], { duration: 550, easing: 'cubic-bezier(.2,.9,.4,1)' }],
      judgeCalm: [[{ opacity: 1 }, { opacity: 1, offset: 0.7 }, { opacity: 0 }], { duration: 500 }],
      milestone: [[{ transform: 'scale(0.5) skewX(-8deg)', opacity: 0 }, { transform: 'scale(1.08) skewX(-8deg)', opacity: 1, offset: 0.18 }, { transform: 'scale(1) skewX(-8deg)', opacity: 1, offset: 0.75 }, { transform: 'translateY(-18px) skewX(-8deg)', opacity: 0 }], { duration: 1100, easing: 'cubic-bezier(.2,.9,.4,1)' }],
      milestoneCalm: [[{ opacity: 1 }, { opacity: 1, offset: 0.7 }, { opacity: 0 }], { duration: 1000 }],
      bump: [[{ transform: 'scale(1.35)' }, { transform: 'scale(1)' }], { duration: 180, easing: 'ease-out' }],
      lifeGain: [[{ filter: 'brightness(1)' }, { filter: 'brightness(1.6)', offset: 0.4 }, { filter: 'brightness(1)' }], { duration: 450, easing: 'ease-out' }],
      glow: [[{ opacity: 1 }, { opacity: 0 }], { duration: 280, easing: 'ease-out' }],
      glowCalm: [[{ opacity: 0.4 }, { opacity: 0 }], { duration: 320, easing: 'ease-out' }],
      // the whole field dips a little, like a kick, when a word is answered right on time (a shift, not a scale: the
      // field never grows wider than the screen)
      punch: [[{ transform: 'translateY(4px)' }, { transform: 'translateY(0)' }], { duration: 130, easing: 'ease-out' }]
    };
    const kicked = new WeakMap();
    // Stops the element's running one-shot animation and, with a name, starts that one
    function kick(el, name) {
      const old = kicked.get(el);
      if (old) { old.cancel(); kicked.delete(el); }
      const kf = name && KF[name];
      if (!kf) return;
      if (el.animate) { kicked.set(el, el.animate(kf[0], kf[1])); return; }
      // No Web Animations (very old browsers): shown plainly for the same time
      el.style.opacity = '1'; clearTimeout(el.kickT); el.kickT = setTimeout(() => { el.style.opacity = ''; }, kf[1].duration);
    }
    // The pad under a hit lights up with its lane: a glow drawn once whose opacity fades; red for a miss
    function padFx(lane, ok) {
      const p = G.glow && G.glow[lane];
      if (!p) return;
      if (p.bad === ok) { p.bad = !ok; p.el.classList.toggle('bad', !ok); }
      kick(p.el, Field.quiet() ? 'glowCalm' : 'glow');
    }
    // A banner for combo milestones and a new best pace
    const MILESTONES = new Set([25, 50, 100, 150, 200, 300, 500, 1000]);
    const RUSH_MILESTONES = new Set([100, 200, 300, 500, 750, 1000, 1500, 2000]);
    const isMilestone = c => (G && G.rush ? RUSH_MILESTONES : MILESTONES).has(c);
    function milestone(text, tone, silent) {
      const m = $('milestone');
      m.textContent = text;
      m.className = `milestone ${tone || ''}`;
      kick(m, prefs.calm ? 'milestoneCalm' : 'milestone');
      if (!silent) Audio.milestone();
    }
    // Life: a miss costs more on harder difficulties, right answers win some back. At zero the run either ends
    // (classic) or goes on to the end without being recorded, as the player chose
    const LIFE_LOSS = { EASY: 7, NORMAL: 10, HARD: 12, EXTREME: 15 };
    const LIFE_GAIN = { PERFECT: 5, GREAT: 4, GOOD: 3 };
    // Life lost over one card's whole fall time. It never exceeds what a GOOD wins back, so answering every card
    // right, even at the last moment, always lasts to the end; faster answers build life up, misses cost a lot
    const LIFE_DRAIN = { EASY: 2, NORMAL: 2.5, HARD: 2.8, EXTREME: 3 };
    function lifeStep(grade, k = 1) {
      if (G.failed) return;
      G.life = grade === 'MISS' ? G.life - LIFE_LOSS[G.diff] * k : Math.min(100, G.life + LIFE_GAIN[grade] * k);
      if (G.life <= 0) lifeOut();
      renderLife();
    }
    function lifeOut() {
      if (G.failed) return;
      G.life = 0; G.failed = true;
      milestone(T.failed, 'break', true); Audio.drop();
      if (prefs.life === 'stop') { const id = G.id; setTimeout(() => { if (G && !G.over && G.id === id) finish(false); }, 600); }
    }
    function renderLife(drain) {
      const el = $('lifebar'), fill = $('lifefill'), trail = $('lifetrail'), k = `scaleX(${(G.life / 100).toFixed(3)})`;
      const prev = G.lifeShown == null ? G.life : G.lifeShown, now = performance.now();
      if (drain) {
        // The slow drain moves in steps of under a pixel, five times a second, with no transition: a transition
        // restarted that often kept the bar's style recalculated on every frame. A drop or a gain still in motion
        // is left to finish, as is the white trail of a recent miss
        if (now - (G.lifeMoved || 0) > 500 && k !== G.lifeK) {
          fill.style.transitionDuration = '0s, 0.4s, 0.4s';
          fill.style.transform = k;
          if (now - (G.missAt || 0) > 1000) { trail.style.transition = 'none'; trail.style.transform = k; }
          G.lifeK = k;
        }
      } else if (G.life < prev) {
        G.missAt = now;
        // A miss: the bar drops fast, the white trail waits a moment, then drains to meet it
        fill.style.transitionDuration = '0.15s, 0.4s, 0.4s';
        trail.style.transition = 'transform 0.6s cubic-bezier(.3,0,.2,1) 0.35s';
      } else {
        // A right answer: the bar fills smoothly and glows for a moment
        fill.style.transitionDuration = G.lifeShown == null ? '0s, 0s, 0s' : '';
        trail.style.transition = 'none';
        if (G.life > prev && !prefs.calm) kick(fill, 'lifeGain');
      }
      if (!drain) { fill.style.transform = k; trail.style.transform = k; G.lifeMoved = now; G.lifeK = k; }
      G.lifeShown = G.life;
      // The colour, the tag and the meter's value are written when they change, not on every call
      const state = (G.life < 50 ? 1 : 0) + (G.life < 25 ? 2 : 0) + (G.failed ? 4 : 0), val = Math.round(G.life);
      if (state !== G.lifeState) {
        G.lifeState = state;
        el.classList.toggle('mid', G.life < 50); el.classList.toggle('low', G.life < 25); el.classList.toggle('failed', G.failed);
        el.setAttribute('aria-label', T.life);
        $('lifetag').textContent = G.failed ? `${T.failed} · ${T.notRecorded}` : T.life;
        $('lifetag').classList.toggle('on', G.failed);
      }
      if (val !== G.lifeVal) { G.lifeVal = val; el.setAttribute('aria-valuenow', String(val)); }
    }
    function renderLiveRank() {
      if (!G.total) return;
      const r = G.failed ? 'F' : rankOf(Math.round(G.points / G.total)), m = G.failed || G.diff !== MARK_DIFF ? '' : markOf(G.wRight || 0, G.wTotal || 0);
      if (r + m === G.rankShown) return;
      G.rankShown = r + m;
      const el = $('liverank');
      el.className = `live-rank r-${r}`;
      el.innerHTML = `<small>RANK</small><span>${r}${markHtml(m)}</span>`;
    }
    const FEVER_AT = [10, 20, 40, 80];
    const FEVER_NAMES = ['FEVER', 'FEVER ×2', 'SUPER FEVER', 'MAX FEVER'];
    // In a lane rush the combo climbs several times faster (chart notes count too), so its thresholds are 4x
    const comboK = () => (G && G.rush ? 4 : 1);
    function setFever() {
      const lvl = FEVER_AT.filter(n => G.combo >= n * comboK()).length;
      if (lvl > G.fever) {
        Audio.feverUp(lvl);
        if (lvl >= 2) milestone(FEVER_NAMES[lvl - 1] + '!', lvl >= 4 ? 'rainbow' : lvl >= 3 ? 'hot' : 'gold');
      } else if (lvl < G.fever) {
        milestone(T.feverBreak, 'break'); Audio.drop();
      }
      G.fever = lvl;
      Music.fever = Math.min(lvl, 2);
      // Called once per judgement: a combo back at zero is a miss (see LAYER_RUN)
      if (G.combo === 0) { G.layer = Math.max(Math.min(G.layer || 0, 1), (G.layer || 0) - 1); G.layerRun = 0; }
      else if (++G.layerRun >= LAYER_RUN && G.layer < LAYER_MAX) { G.layer++; G.layerRun = 0; }
      Music.layer = G.layer;
      ['fever', 'fever2', 'fever3', 'fever4'].forEach((c, i) => $('game').classList.toggle(c, lvl >= i + 1));
      $('fevertag').querySelector('b').textContent = FEVER_NAMES[Math.max(0, lvl - 1)];
      $('fevernext').textContent = lvl && lvl < 4 ? T.toNext(FEVER_AT[lvl] * comboK() - G.combo) : '';
    }
    // (changing the text node's own data keeps the node; setting textContent replaces it)
    const setText = (el, s) => { if (el.firstChild && el.firstChild.nodeType === 3) el.firstChild.data = s; else el.textContent = s; };
    // The score: a labelled counter of SCORE_DIGITS digits (leading zeros dimmed) that rolls up to its new value, half
    // of what is left on each step, 30 steps a second (calm mode: at once). Its box never changes size
    const SCORE_DIGITS = 7;
    function renderScore(now) {
      if (!G.scoreEl) {
        $('score').innerHTML = '<small>SCORE</small><b><i></i><span></span></b>';
        const b = $('score').lastChild; G.scoreEl = [b.firstChild, b.lastChild]; G.scoreShown = -1;
      }
      if (now === undefined) { if (G.scoreShown >= 0 && !prefs.calm) return; } // a hit: the frame loop rolls it
      else if (G.scoreShown === G.score || now - (G.scoreAt || 0) < 33) return;
      const left = G.score - G.scoreShown;
      G.scoreShown = now === undefined || prefs.calm || left < 0 ? G.score : G.score - Math.floor(left / 2);
      G.scoreAt = now || 0;
      const v = String(G.scoreShown);
      setText(G.scoreEl[0], '0'.repeat(Math.max(0, SCORE_DIGITS - v.length))); setText(G.scoreEl[1], v);
    }
    function renderCombo() {
      const el = $('combo'), c = G.combo;
      if (!G.comboB) { el.innerHTML = `<small>${esc(T.combo)}</small><b></b>`; G.comboB = el.lastChild; }
      setText(G.comboB, c >= 2 ? String(c) : '');
      el.classList.toggle('on', c >= 2);
      el.classList.toggle('hot', c >= 25 && c < 100); el.classList.toggle('blaze', c >= 100);
      if (c >= 2 && !prefs.calm) kick(G.comboB, 'bump');
    }
    function showJudge(g, n) {
      const j = $('judge');
      const tags = n && g !== 'MISS' ? `${n.timing ? `<i class="jt ${n.timing}">${n.timing}</i>` : ''}${n.fast ? '<i class="jt FAST">FAST</i>' : ''}${n.q && n.q.gold ? '<i class="jt GOLD">GOLD ×2</i>' : ''}` : '';
      j.innerHTML = g === 'MISS' ? (n && n.q ? `MISS<span class="judge-ans">${esc(T.answer)}: ${esc(n.q.right)}</span>` : 'MISS') : `${g}!${tags ? `<span class="judge-tags">${tags}</span>` : ''}`;
      j.className = `judge ${g}`;
      kick(j, prefs.calm ? 'judgeCalm' : 'judge');
    }
    // Android phones buzz on hits and misses (iPhones have no web vibration); calm mode stays still
    const buzz = p => { if (prefs.calm) return; try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) {} };
    // A ring bursts from the hit line where the card landed: gold for PERFECT, theme colours for the rest (classic
    // cards only; the lane rush draws its hits on the field)
    function burst(grade) {
      if (prefs.calm) return;
      const b = document.createElement('div');
      b.className = `burst ${grade}${G.fever ? ' fev' : ''}`;
      b.style.top = `${lineY()}px`;
      $('stage').appendChild(b);
      setTimeout(() => b.remove(), 520);
    }
    function beam(lane, ok) {
      if (prefs.calm) return;
      const b = document.createElement('div');
      b.className = 'beam ' + (ok ? 'ok' : 'bad');
      b.style.top = `${lineY() - 46}px`;
      $('stage').appendChild(b);
      setTimeout(() => b.remove(), 360);
    }
    function sparks(btn) {
      if (prefs.calm) return;
      const r = btn.getBoundingClientRect();
      const n = G.fever >= 2 ? 10 : G.fever ? 7 : 4;
      const colors = ['#ffd23f', '#ff4fa3', '#2ee6d6', '#7c5cff'];
      for (let i = 0; i < n; i++) {
        const s = document.createElement('span');
        s.className = 'spark';
        const a = Math.random() * Math.PI * 2, d = 18 + Math.random() * 30;
        s.style.left = `${r.left + r.width / 2}px`; s.style.top = `${r.top + r.height / 2}px`;
        s.style.background = colors[i % 4];
        s.style.setProperty('--dx', `${Math.cos(a) * d}px`); s.style.setProperty('--dy', `${Math.sin(a) * d * 0.6}px`);
        document.body.appendChild(s);
        setTimeout(() => s.remove(), 450);
      }
    }
    // The combo number breaks into pieces on a miss
    function shatter(num) { Field.shatter(num); }
    // Ranks from accuracy: S 90%+, A 80%+, B 70%+, C 60%+, D below (SS and SSS were dropped 2026-11-15: the word
    // mark says what they tried to); F is only for a run whose life ran out
    function rankOf(acc) {
      if (acc >= 90) return 'S';
      if (acc >= 80) return 'A';
      if (acc >= 70) return 'B';
      if (acc >= 60) return 'C';
      return 'D';
    }
    function finish(stopped) {
      if (!G || G.over) return;
      G.over = true;
      cancelAnimationFrame(G.raf);
      $('game').hidden = true;
      Music.stop();
      const acc = G.total ? Math.round(G.points / G.total) : 0;
      const fc = G.total > 0 && G.counts.MISS === 0;
      const failed = G.failed, rank = failed ? 'F' : rankOf(acc);
      const wRight = G.wRight || 0, wTotal = G.wTotal || 0, mark = failed || stopped || G.diff !== MARK_DIFF ? '' : markOf(wRight, wTotal);
      // Records count finished runs only (an all-cards run stopped early doesn't), and never a run whose life ran out
      const counted = !stopped && !failed && G.total > 0 && (G.t.kind !== 'mine' || (timed(G.mode) && G.allBoxes));
      const recMode = G.song ? songMode(G.song) + 'r' : recKey(G.mode);
      const prev = getBest(G.t, G.diff, recMode);
      if (timed(G.mode)) while (G.curve.length < 12) G.curve.push(G.score);
      const isNew = counted && saveBest(G.t, G.diff, recMode, { score: G.score, rank, mark: timed(G.mode) ? '' : mark, acc, combo: G.maxCombo, fc, curve: timed(G.mode) ? G.curve : undefined });
      const songs = songsOf(G.c, G.t);
      // After a lane rush: the average tap offset (median is steadier, but the mean of 5+ hits is what players read
      // as "late by n"), rounded to 5 ms, with a button that sets it as the offset
      const offs = G.rush && G.offs && G.offs.length >= 5 ? G.offs : null;
      const avgOff = offs ? Math.round(offs.reduce((a, b) => a + b, 0) / offs.length / 5) * 5 : 0;
      const offHtml = offs && Math.abs(avgOff - (prefs.offset || 0)) >= 15 ? `<p class="off-note">${esc(T.avgOff(avgOff))} · <button type="button" class="off-apply" data-apply-offset="${Math.max(-200, Math.min(200, avgOff))}">${esc(T.apply)} ${avgOff > 0 ? '+' : ''}${avgOff} ms</button></p>` : offs ? `<p class="off-note">${esc(T.avgOff(avgOff))}</p>` : '';
      const aw = G.total ? award({ finished: !stopped && !failed, score: G.score, combo: G.maxCombo, perfect: G.counts.PERFECT, holds: G.holds || 0, rank, golds: G.golds || 0, song: !!G.song, fc,
        track: G.t.id, diff: G.diff, mode: G.mode, acc }) : null;
      const xpHtml = aw ? `<div class="xp-box">
          <div class="xp-head"><b class="xp-lv" id="xplv">Lv.${aw.from.L}</b><span class="xp-gain">+${aw.gain.toLocaleString()} XP</span></div>
          <div class="xpbar"><i id="xpfill" style="width:${Math.round(aw.from.into / aw.from.need * 100)}%" data-to="${aw.to.L > aw.from.L ? 100 : Math.round(aw.to.into / aw.to.need * 100)}" data-after="${Math.round(aw.to.into / aw.to.need * 100)}" data-lv="${aw.to.L}" data-up="${aw.to.L > aw.from.L ? 1 : 0}"></i></div>
          ${aw.done.length ? `<ul class="m-done">${aw.done.map(id => `<li>✓ ${esc(missionText(id))} <b>+300</b></li>`).join('')}</ul>` : ''}
          ${aw.ch ? `<p class="ch-clear" role="status">CHALLENGE CLEAR! ★ +${CH_XP} XP</p>` : ''}
        </div>` : '';
      const nextSong = G.song && songs[G.song.n] ? songs[G.song.n] : null;
      // Words to learn: from finished runs and from runs that failed (the words missed are still words missed)
      const learnGroups = stopped ? [] : noteWords();
      $('result').hidden = false;
      $('result').innerHTML = `<div class="result-card">
        <span class="result-track">${esc(pick(G.t.name))} · ${esc(G.song ? T.stage(G.song.n) : G.mode === 'time' ? T.modeTime : T.modeAll)} · <span class="dtag ${G.diff}">${G.diff}</span> ${G.bpm} BPM</span>
        ${stopped ? `<div class="rank stopped">${esc(T.stopped)}</div>` : failed ? `<div class="rank stopped failed">${esc(T.failed)}</div>` : `<div class="rank ${rank}" aria-label="Rank ${gradeText({ rank, mark })}">${rank}${markHtml(mark)}</div>`}
        <div class="result-score" id="rscore" data-to="${G.score}">${G.score.toLocaleString()}</div>
        ${fc && counted ? '<span class="fc">FULL COMBO!</span>' : ''}
        ${isNew ? '<span class="newrec">NEW RECORD!</span>' : ''}
        ${counted && prev ? `<p class="vs-best ${G.score >= prev.score ? 'up' : 'down'}">${esc(T.vsBest(G.score - prev.score))} · BEST ${Math.max(prev.score, G.score).toLocaleString()}</p>` : !counted && prev ? `<p class="result-note">BEST ${prev.score.toLocaleString()} · ${gradeText(gradeOf(prev))}</p>` : ''}
        <div class="breakdown">${['PERFECT', 'GREAT', 'GOOD', 'MISS'].map(g => `<div class="bd-row ${g}"><span>${g}</span><i style="--w:${G.total ? Math.round((G.counts[g] / G.total) * 100) : 0}%"></i><b>${G.counts[g]}</b></div>`).join('')}</div>
        ${stopped ? `<p class="result-note">${esc(T.stoppedAt(G.deck.done, G.deck.total))}</p>` : failed ? `<p class="result-note">${esc(T.failedNote)}</p>` : ''}
        ${learnHtml(learnGroups, G.song ? `${G.t.id}/${G.song.n}` : G.t.id)}
        ${xpHtml}
        ${offHtml}
        <div class="stats">
          <div class="stat"><b>${G.maxCombo}</b><span>${esc(T.maxCombo)}</span></div>
          <div class="stat"><b>${acc}%</b><span>${esc(T.accuracy)}</span></div>
          <div class="stat"><b>${wRight}/${wTotal}</b><span>${esc(T.wordsStat)}</span></div>
        </div>
        ${nextSong && counted ? `<button type="button" class="again" id="next-stage">${esc(T.nextStage(nextSong.n))}<small>ENTER</small></button>` : ''}
        <button type="button" class="${nextSong && counted ? 'again-2' : 'again'}" id="again">${esc(T.playAgain)}<small>SPACE</small></button>
        <button type="button" class="to-tracks" id="back">← ${esc(G.song ? T.stagesOf(pick(G.t.name)) : T.tracks)}</button>
      </div>`;
      ($('next-stage') || $('again')).focus({ preventScroll: true });
      notePackCleared(G.c, G.t);
      resultFx(stopped ? null : rank === 'S' && mark === '+' ? 'S+' : rank, isNew);
      // Today's challenge cleared: a banner, a fanfare and confetti on top of the result
      if (aw && aw.ch) setTimeout(() => { if ($('result').hidden) return; milestoneIn($('result'), 'CHALLENGE CLEAR!'); Audio.milestone(); confetti(); }, prefs.calm ? 0 : 1300);
      lobbyMusic();
    }
    // Result effects: the score counts up, the rank lands with a sound, a new record gets confetti
    function resultFx(rank, isNew) {
      // XP bar: fills to the new total; on a level-up it fills, flashes LEVEL UP and starts again from zero
      const xf = $('xpfill');
      if (xf) setTimeout(() => {
        if (!xf.isConnected) return;
        xf.style.width = xf.dataset.to + '%';
        if (xf.dataset.up === '1') setTimeout(() => {
          if (!xf.isConnected) return;
          $('xplv').textContent = `Lv.${xf.dataset.lv}`; $('xplv').classList.add('up');
          milestoneIn($('result'), T.levelUp); Audio.milestone();
          xf.style.transition = 'none'; xf.style.width = '0%'; void xf.offsetWidth; xf.style.transition = ''; xf.style.width = xf.dataset.after + '%';
        }, prefs.calm ? 0 : 750);
      }, prefs.calm ? 0 : 500);
      renderPlayer();
      const el = $('rscore'), to = Number(el.dataset.to) || 0;
      if (!prefs.calm && to > 0) {
        const t0 = performance.now(), dur = 900;
        const step = now => {
          if (!el.isConnected) return;
          const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
          el.textContent = Math.round(to * e).toLocaleString();
          if (k < 1) requestAnimationFrame(step);
        };
        el.textContent = '0'; requestAnimationFrame(step);
      }
      if (rank) setTimeout(() => Audio.stamp(rank), prefs.calm ? 0 : 380);
      if (isNew) setTimeout(() => { Audio.milestone(); confetti(); }, prefs.calm ? 0 : 700);
    }
    // A banner over the result card (level up)
    function milestoneIn(box, text) {
      const m = document.createElement('div');
      m.className = 'lvup'; m.textContent = text;
      box.appendChild(m);
      setTimeout(() => m.remove(), 1800);
    }
    function confetti() {
      if (prefs.calm) return;
      const colors = ['#ffd23f', '#ff4fa3', '#2ee6d6', '#7c5cff', '#8be36b'];
      for (let i = 0; i < 46; i++) {
        const s = document.createElement('span');
        s.className = 'confetti';
        s.style.left = `${Math.random() * 100}vw`;
        s.style.background = colors[i % colors.length];
        s.style.setProperty('--dx', `${(Math.random() - 0.5) * 160}px`);
        s.style.setProperty('--r', `${(Math.random() - 0.5) * 720}deg`);
        s.style.animationDelay = `${Math.random() * 0.25}s`;
        s.style.animationDuration = `${1.4 + Math.random() * 0.9}s`;
        document.body.appendChild(s);
        setTimeout(() => s.remove(), 2700);
      }
    }
    function toLobby() {
      if (G && G.song) { view.open = true; view.song = G.song.n - 1; setHash(); }
      if (!prefs.music) Audio.rest();
      if (G) { G.over = true; cancelAnimationFrame(G.raf); }
      G = null;
      $('game').hidden = true; $('result').hidden = true; $('lobby').hidden = false;
      if ($('tabbar')) $('tabbar').hidden = false;
      document.body.classList.remove('playing');
      $('game').classList.remove('fever', 'fever2', 'fever3', 'fever4', 'final');
      renderLobby();
      lobbyMusic();
    }

    // Lane keys by physical position: number row, numpad, QWER and arrows (left, up, down, right)
    const LANE_CODES = {
      Digit1: 0, Digit2: 1, Digit3: 2, Digit4: 3, Numpad1: 0, Numpad2: 1, Numpad3: 2, Numpad4: 3,
      KeyQ: 0, KeyW: 1, KeyE: 2, KeyR: 3,
      ArrowLeft: 0, ArrowUp: 1, ArrowDown: 2, ArrowRight: 3
    };
    const KEY_HINT = ['Q ←', 'W ↑', 'E ↓', 'R →'];

    // ---------- Events ----------
    document.addEventListener('click', e => {
      if (e.target.closest('#chal-go')) { startChallenge(); return; }
      const tab = e.target.closest('[data-course]');
      if (tab) { const to = Number(tab.dataset.course), fresh = to !== view.course; if (fresh) { dyingCourse = view.course; igniteCourse = to; } view.course = to; if (fresh) Audio.neon(strokesOf(COURSES[to].id).length); view.track = firstTrack(COURSES[view.course]); view.open = false; history.replaceState(null, '', '#' + COURSES[view.course].id); renderLobby(); return; }
      const df = e.target.closest('[data-diff]');
      if (df) { setDiff(df.dataset.diff); return; }
      const lf = e.target.closest('[data-life]');
      if (lf) { prefs.life = lf.dataset.life; store.set(PREFS_KEY, prefs); renderSheet(); Audio.tick(true); return; }
      const ob = e.target.closest('[data-offset]');
      if (ob) { prefs.offset = Math.max(-200, Math.min(200, (prefs.offset || 0) + Number(ob.dataset.offset))); store.set(PREFS_KEY, prefs); renderSheet(); Audio.tick(true); return; }
      const un = e.target.closest('[data-unlearn]');
      if (un) {
        ToyboxApp.learn.remove(un.dataset.unlearn); Audio.tick();
        const li = un.closest('li'), ul = li.parentNode, go = ul.nextElementSibling; li.remove();
        const left = ul.querySelectorAll('li[data-learn-id]').length + (ul.querySelector('.learn-more') ? Number(ul.querySelector('.learn-more').textContent.slice(1)) : 0);
        const box = $('learn-box'), A = ToyboxApp.text(lang);
        if (!left) { ul.remove(); if (go) go.remove(); } else if (go) go.textContent = A.wlGo(left);
        const all = box.querySelectorAll('li[data-learn-id]').length + [...box.querySelectorAll('.learn-more')].reduce((a, x) => a + Number(x.textContent.slice(1)), 0);
        if (!all) box.remove(); else box.querySelector('h3').textContent = A.wlTitle(all);
        return;
      }
      const sp = e.target.closest('[data-speed]');
      if (sp) {
        prefs.speed = Math.max(SPEED_MIN, Math.min(SPEED_MAX, Math.round((speedOf() + Number(sp.dataset.speed)) * 10) / 10)); store.set(PREFS_KEY, prefs); Audio.tick(true);
        if (sp.closest('#paused')) showPaused(); else renderSheet();
        return;
      }
      if (e.target.closest('#pause')) { pauseGame(T.paused); return; }
      const ap = e.target.closest('[data-apply-offset]');
      if (ap) { prefs.offset = Number(ap.dataset.applyOffset); store.set(PREFS_KEY, prefs); ap.disabled = true; ap.textContent = `✓ ${prefs.offset > 0 ? '+' : ''}${prefs.offset} ms`; Audio.tick(true); return; }
      if (e.target.closest('[data-music]')) { toggleMusic(); return; }
      if (e.target.closest('[data-sound]')) { toggleSound(); return; }
      if (e.target.closest('[data-calm]')) { prefs.calm = !prefs.calm; store.set(PREFS_KEY, prefs); renderChrome(); Audio.tick(true); return; }
      const th = e.target.closest('[data-theme-pick]');
      if (th && !th.disabled) { prefs.theme = th.dataset.themePick; store.set(PREFS_KEY, prefs); applyTheme(); renderThemes(); Audio.hit(5); return; }
      const bx = e.target.closest('[data-box]');
      if (bx && !bx.disabled) {
        const c = COURSES[view.course], t = c.tracks[view.track];
        let sel = mineBoxes();
        if (bx.dataset.box === 'all') sel = new Set(ALL_BOXES);
        else { const b = Number(bx.dataset.box); sel.has(b) ? sel.delete(b) : sel.add(b); }
        // Nothing left that has words: back to every box
        if (!mineList(c.id).some(([, b]) => sel.has(b))) sel = new Set(ALL_BOXES);
        prefs.mineOff = ALL_BOXES.filter(b => !sel.has(b)); delete prefs.mineBoxes; store.set(PREFS_KEY, prefs);
        delete SONGS[c.id + '/' + t.id]; Audio.tick();
        renderLobby();
        return;
      }
      const tr = e.target.closest('[data-track]');
      if (tr && suppressClick) return;
      if (tr) {
        const i = Number(tr.dataset.track), sel = view.open ? view.song : view.track;
        if (i !== sel) moveTrack(i - sel); else if (view.open) start('song'); else if (COURSES[view.course].tracks[view.track].kind !== 'mine') openPack();
        return;
      }
      if (e.target.closest('#play')) { start('song'); return; }
      if (e.target.closest('#again')) { start(G ? G.mode : 'song'); return; }
      if (e.target.closest('#next-stage')) { view.song = G.song.n; start(G.mode); return; }
      if (e.target.closest('#open')) { openPack(); return; }
      if (e.target.closest('#close')) { closePack(); return; }
      const st = e.target.closest('[data-start]');
      if (st && !st.disabled) { start(st.dataset.start); return; }
      // Quitting an all-cards run shows how far it got; a 60-second round just goes back
      if (e.target.closest('#quit')) { if (G && !G.over && !timed(G.mode) && G.start) finish(true); else toLobby(); return; }
      if (e.target.closest('#back')) { toLobby(); return; }
      if (e.target.closest('.pz-speed')) return;
      if (e.target.closest('#paused')) { resume(); return; }

      if (e.target.closest('#up')) { moveTrack(-1); return; }
      if (e.target.closest('#dice')) { randomStage(); return; }
      if (e.target.closest('#down')) { moveTrack(1); return; }
    });
    // The lane under a point of the screen: the four columns of the road, the answer strip and the pads (LANE_PAD:
    // the 12px the three keep clear on each side)
    const LANE_PAD = 12;
    const laneAtX = x => { const r = G.lanesRect; return Math.max(0, Math.min(3, Math.floor((x - r.left - LANE_PAD) / ((r.width - 2 * LANE_PAD) / 4)))); };
    // Lanes answer on pointer-down for a quick response. A press counts on a pad and anywhere from the judgement
    // line down (the question box, the answers, the gaps between pads): its column is its lane
    $('game').addEventListener('pointerdown', e => {
      const b = e.target.closest('[data-lane]');
      Audio.init();
      if (G && !G.over && G.rush && G.start && !G.pausedAt && !e.target.closest('.hud, .paused, .rintro')) {
        G.lanesRect = $('lanes').getBoundingClientRect();
        if (!b && e.clientY < $('stage').getBoundingClientRect().top + lineY()) return;
        const lane = b ? Number(b.dataset.lane) : laneAtX(e.clientX), pad = G.pads[lane];
        e.preventDefault();
        if (pad) { pad.classList.add('down', 'held'); setTimeout(() => pad.classList.remove('down'), 110); }
        G.ptr[e.pointerId] = lane; G.ptrLane[e.pointerId] = lane;
        try { e.target.releasePointerCapture(e.pointerId); } catch (err) {}
        rushTap(lane, e.timeStamp, e.pointerId, e.clientY); return;
      }
      if (b && G && !G.over && G.note && !G.note.done) { e.preventDefault(); b.classList.add('down'); setTimeout(() => b.classList.remove('down'), 110); judge(Number(b.dataset.lane), e.timeStamp); }
    });
    // During a round nothing may zoom the page, select text or open the long-press menu (iPhone: Look Up); the CSS
    // says the same (touch-action, user-select), this covers browsers that ask anyway
    ['gesturestart', 'selectstart', 'contextmenu', 'dblclick'].forEach(type => document.addEventListener(type, e => { if (!$('game').hidden) e.preventDefault(); }));
    // Lifting a finger (or a key) ends a hold in that lane
    const liftLane = (lane, at) => {
      const pad = document.querySelector(`[data-lane="${lane}"]`); if (pad) pad.classList.remove('held');
      if (G && !G.over && G.rush) rushRelease(lane, at);
    };
    // A finger or mouse button moving while down: a flick swipes up from its press; a slide follows the column it is over
    const flickUp = e => G.rnotes.forEach(n => { if (n.fp && n.fp.id === e.pointerId && !n.done && n.fp.y0 - e.clientY >= FLICK_PX) flickHit(n); });
    document.addEventListener('pointermove', e => {
      if (!G || !G.rush || G.over || !G.ptrLane || G.ptrLane[e.pointerId] == null) return;
      flickUp(e);
      const r = G.lanesRect; if (!r || !r.width) return;
      const lane = laneAtX(e.clientX), old = G.ptrLane[e.pointerId];
      if (lane === old) return;
      G.ptrLane[e.pointerId] = lane;
      // The pads light under a finger that follows a slide
      if (G.rnotes.some(n => n.path && n.holding && !n.done)) {
        const pads = document.querySelectorAll('.lane.pad');
        if (pads[old] && old !== G.ptr[e.pointerId]) pads[old].classList.remove('held');
        if (pads[lane]) pads[lane].classList.add('held');
      }
    });
    ['pointerup', 'pointercancel'].forEach(type => document.addEventListener(type, e => {
      if (!G || !G.ptr || G.ptr[e.pointerId] == null) return;
      const lane = G.ptr[e.pointerId], over = G.ptrLane[e.pointerId]; delete G.ptr[e.pointerId]; delete G.ptrLane[e.pointerId];
      if (G.rush && !G.over) { if (type === 'pointerup') flickUp(e); flickLift(e.pointerId); }
      if (over != null && over !== lane) { const p = document.querySelector(`[data-lane="${over}"]`); if (p) p.classList.remove('held'); }
      liftLane(lane, e.timeStamp);
    }));
    document.addEventListener('keyup', e => { const lane = LANE_CODES[e.code]; if (G && G.keyLane) delete G.keyLane[e.code]; if (lane !== undefined && !$('game').hidden) liftLane(lane, e.timeStamp); });
    document.addEventListener('keydown', e => {
      if (e.altKey || e.ctrlKey || e.metaKey || (e.target.closest && e.target.closest('select'))) return;
      if ($('sheet').open) return; // the settings sheet has its own keys (Tab, Esc)
      const k = e.key.toLowerCase();
      // Paused: any key goes on, except Tab and the keys pressed on the speed buttons of the pause panel
      if (G && G.pausedAt) { if (e.key === 'Tab' || (e.target.closest && e.target.closest('.pz-speed'))) return; e.preventDefault(); resume(); return; }
      // In the game, lanes follow the physical key position (e.code), so AZERTY and QWERTZ keyboards work the same
      if (!$('game').hidden) {
        const lane = LANE_CODES[e.code];
        if (lane !== undefined || e.code === 'Space') e.preventDefault(); // no page scrolling from arrows or Space
        // Space: the flick key (after the lane key, or just before it)
        if (e.code === 'Space' && G && G.rush && G.start && !G.over && !e.repeat) {
          G.spaceAt = e.timeStamp;
          const n = G.rnotes.filter(x => x.fp && x.fp.id === 'key' && !x.done).sort((x, y) => x.arrive - y.arrive)[0];
          if (n) flickHit(n);
          return;
        }
        if (lane !== undefined && G && G.rush && G.start && !G.pausedAt) {
          if (e.repeat) return;
          G.keyLane[e.code] = lane;
          const b = document.querySelector(`[data-lane="${lane}"]`);
          if (b) { b.classList.add('down'); setTimeout(() => b.classList.remove('down'), 90); }
          rushTap(lane, e.timeStamp);
          return;
        }
        if (lane !== undefined && G && G.note && !G.note.done) {
          const b = document.querySelector(`[data-lane="${lane}"]`);
          if (b) { b.classList.add('down'); setTimeout(() => b.classList.remove('down'), 90); judge(lane, e.timeStamp); }
          return;
        }
      }
      if (k === 'escape' && (!$('game').hidden || !$('result').hidden)) { toLobby(); return; }
      if (k === ' ' && !$('result').hidden) { e.preventDefault(); start(G ? G.mode : 'song'); return; }
      if (k === 'enter' && !$('result').hidden && $('next-stage')) { e.preventDefault(); view.song = G.song.n; start(G.mode); return; }
      if (!$('lobby').hidden) {
        if (k === 'arrowup') { e.preventDefault(); moveTrack(-1); }
        else if (k === 'arrowleft' || k === 'arrowright') { e.preventDefault(); setDiff(DIFF_IDS[(DIFF_IDS.indexOf(prefs.diff) + (k === 'arrowright' ? 1 : DIFF_IDS.length - 1)) % DIFF_IDS.length]); }
        else if (k === 'arrowdown') { e.preventDefault(); moveTrack(1); }
        else if ((k === 'escape' || k === 'backspace') && view.open) { e.preventDefault(); closePack(); }
        else if ((k === 'enter' || k === ' ') && !(e.target.closest && e.target.closest('button, a'))) { e.preventDefault(); if (view.open) start('song'); else openPack(); }
      }
    });
    // Mouse wheel and swipe move the track wheel
    let wheelLock = 0;
    $('wheel').addEventListener('wheel', e => {
      e.preventDefault();
      const now = Date.now();
      if (now - wheelLock < 180) return;
      wheelLock = now;
      moveTrack(e.deltaY > 0 ? 1 : -1);
    }, { passive: false });
    // Dragging the wheel steps through tracks as the finger moves, with a click per step
    const STEP_PX = 44;
    let drag = null, suppressClick = false;
    $('wheel').addEventListener('pointerdown', e => {
      Audio.init(); lobbyMusic();
      drag = { y: e.clientY, last: e.clientY, moved: false, id: e.pointerId };
    });
    $('wheel').addEventListener('pointermove', e => {
      if (!drag || e.pointerId !== drag.id) return;
      if (!drag.moved && Math.abs(e.clientY - drag.y) > 8) { drag.moved = true; try { $('wheel').setPointerCapture(e.pointerId); } catch (err) {} }
      while (Math.abs(e.clientY - drag.last) >= STEP_PX) {
        const dir = e.clientY < drag.last ? 1 : -1;
        moveTrack(dir);
        drag.last += dir === 1 ? -STEP_PX : STEP_PX;
      }
    });
    const endDrag = () => {
      if (drag && drag.moved) { suppressClick = true; setTimeout(() => { suppressClick = false; }, 250); }
      drag = null;
    };
    $('wheel').addEventListener('pointerup', endDrag);
    $('wheel').addEventListener('pointercancel', endDrag);
    function setDiff(d) {
      if (!DIFFS[d] || d === prefs.diff) return;
      prefs.diff = d; store.set(PREFS_KEY, prefs);
      Audio.tick(true);
      if (Music.playing() && Music.mode === 'lobby') Music.bpm = bpmOf(COURSES[view.course].tracks[view.track]);
      renderLobby();
    }
    // The first tap or key press anywhere starts the lobby music (browsers need a gesture for sound)
    document.addEventListener('pointerdown', () => { Audio.init(); lobbyMusic(); });
    document.addEventListener('keydown', () => { Audio.init(); lobbyMusic(); });
    function toggleMusic() {
      prefs.music = !prefs.music; store.set(PREFS_KEY, prefs);
      if (prefs.music) { Audio.init(); lobbyMusic(); } else Music.stop();
      renderChrome();
    }
    function toggleSound() { prefs.sound = !prefs.sound; if (prefs.sound) { Audio.init(); setTimeout(() => Audio.hit(5), 60); } store.set(PREFS_KEY, prefs); renderChrome(); }
    $('player-btn').addEventListener('click', () => { renderSheet(); $('sheet').showModal(); $('sheet-body').scrollTop = 0; Audio.tick(); });
    $('settings-btn').addEventListener('click', () => { renderSheet(); $('sheet').showModal(); Audio.tick(); });
    $('sheet-x').addEventListener('click', () => $('sheet').close());
    // A tap on the dimmed backdrop (outside the sheet's box) closes it
    $('sheet').addEventListener('click', e => { if (e.target === $('sheet')) $('sheet').close(); });
    window.addEventListener('hashchange', () => { applyHash(); if (!$('lobby').hidden) renderLobby(); });
    // Leaving the tab pauses nothing; it simply ends the round so no stale timers run
    // Leaving the tab pauses the round; a tap continues it on the next beat
    function pauseGame(text) {
      if (G && !G.over && G.start && !G.pausedAt) {
        Music.stop();
        G.pausedAt = performance.now();
        cancelAnimationFrame(G.raf);
        // Keys let go while the page was away send no keyup: a slide must not stay followed by them
        G.keyLane = {};
      }
      if (G && G.pausedAt) { G.pausedText = text; showPaused(); $('paused').hidden = false; }
    }
    // The pause panel: why the round waits (a tap anywhere on it goes on) and the note speed, which can be changed here
    function showPaused() {
      $('paused').innerHTML = `<p class="pz-text">${esc(G.pausedText || T.paused)}</p><div class="pz-speed"><small>${esc(T.speedTitle)}</small>${speedRow()}</div>`;
    }
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) return;
      Music.stop();
      pauseGame(SIDEWAYS.matches ? T.rotate : T.paused);
    });
    // A phone on its side has no room for the lanes: the round waits until it is upright again (iPhone Safari cannot
    // lock the orientation, so the page asks)
    SIDEWAYS.addEventListener('change', () => { if ($('game').hidden) return; if (SIDEWAYS.matches) pauseGame(T.rotate); else if (G && G.pausedAt) { G.pausedText = T.paused; showPaused(); } });
    function resume() {
      if (!G || G.over || !G.pausedAt || SIDEWAYS.matches) return;
      Audio.init();
      const gap = performance.now() - G.pausedAt;
      G.start += gap;
      if (G.note) G.note.born += gap;
      // (a note can be in both lists for a frame: each is moved once)
      if (G.tempo) G.tempo.forEach(sg => { sg.t += gap; });
      if (G.rush) { new Set(G.rnotes.concat(G.ghosts || [])).forEach(n => { n.born += gap; n.arrive += gap; if (n.tail) n.tail += gap; }); }
      G.pausedAt = null;
      $('paused').hidden = true;
      if (prefs.music && Audio.ctx) {
        const now = performance.now(), nb = Math.ceil(beatOf(now));
        Music.start(G.bpm, 'game', Audio.ctx.currentTime + (timeOf(nb) - now) / 1000, nb * 4);
        Music.fever = G.fever; Music.layer = G.layer || 0;
      }
      G.raf = requestAnimationFrame(loop);
    }

    applyTheme();
    applyHash();
    renderChrome();
    renderLobby();
    document.documentElement.classList.add('arc-ready');
  })();
