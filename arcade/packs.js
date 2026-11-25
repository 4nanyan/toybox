// The arcade's content (ARC.packs): which packs exist, how their data is fetched, cut into stages and turned into
// question cards, and what a run tells the learning mode (the words to learn). No game, music or screen code here.
// V_SENT, V_ZH and PACK_SIZES come from the page's inline script (classic scripts share top-level consts).
// arcade/tools/build_packs.js reads this file as text: the track list (one track per line, closed by "  ];"), the
// lines marked "mirrored" and the one-line constants PAD_MAX, ZH_SETS and SENT_KINDS. Change the two together.
(() => {
  'use strict';
  const ARC = window.ARC;
  const { esc, unesc, shuffle, pick } = ARC;
  // The page language is read once per visit (core.js): lang names the texts and data columns, pageLang the page
  const lang = ARC.lang.data, pageLang = ARC.lang.page;
  const arr = v => (Array.isArray(v) ? v : []);
  const isText = v => typeof v === 'string' && v.trim() !== '';

  // ---------- Courses and tracks ----------
  // Courses are listed by each language's own name: Latin script first (alphabetical), then other scripts in
  // Unicode order. Track ids are part of saved record keys and of links from other pages: they never change.
  // bpm is the pack's own musical slot (it does not rise with the level: the level decides how hard the words
  // are, the difficulty how hard the playing is).
  // German names, by the English one (names that are the same in German, such as HSK 1, are not listed)
  const DE_NAMES = { 'A1 words': 'A1-Wörter', 'A2 words': 'A2-Wörter', 'B1 words': 'B1-Wörter', 'B2 words': 'B2-Wörter',
    'C1 words': 'C1-Wörter', 'C2 words': 'C2-Wörter', 'Everyday and screen': 'Alltag und Bildschirm', 'Idioms and sayings': 'Redewendungen und Sprichwörter',
    'My review boxes': 'Meine Boxen', 'Pinyin tones': 'Pinyin-Töne' };
  // (French names stay in the list, unused: French is no longer a UI language)
  const N = (en, fr, zh, ja, ko) => ({ en, fr, 'zh-Hans': zh, ja, ko, de: DE_NAMES[en] || en });
  const ALL_COURSES = [
    // English, Spanish and French: the word parts of each level (sentences/data/<file>.js), like the other languages
    { id: 'english', name: 'English', lang: 'en', study: '../english/', tracks: [
      { id: 'en-a1-words', file: 'en-a1', bpm: 100, kind: 'words', name: N('A1 words', 'Mots A1', 'A1 词汇', 'A1 単語', 'A1 단어') },
      { id: 'en-a2-words', file: 'en-a2', bpm: 120, kind: 'words', name: N('A2 words', 'Mots A2', 'A2 词汇', 'A2 単語', 'A2 단어') },
      { id: 'en-b1-words', file: 'en-b1', bpm: 110, kind: 'words', name: N('B1 words', 'Mots B1', 'B1 词汇', 'B1 単語', 'B1 단어') },
      { id: 'en-b2-words', file: 'en-b2', bpm: 130, kind: 'words', name: N('B2 words', 'Mots B2', 'B2 词汇', 'B2 単語', 'B2 단어') },
      { id: 'en-c1-words', file: 'en-c1', bpm: 105, kind: 'words', name: N('C1 words', 'Mots C1', 'C1 词汇', 'C1 単語', 'C1 단어') },
      { id: 'en-c2-words', file: 'en-c2', bpm: 125, kind: 'words', name: N('C2 words', 'Mots C2', 'C2 词汇', 'C2 単語', 'C2 단어') }
    ] },
    { id: 'spanish', name: 'Español', lang: 'es', study: '../spanish/', tracks: [
      { id: 'es-a1-words', file: 'es-a1', bpm: 100, kind: 'words', name: N('A1 words', 'Mots A1', 'A1 词汇', 'A1 単語', 'A1 단어') },
      { id: 'es-a2-words', file: 'es-a2', bpm: 120, kind: 'words', name: N('A2 words', 'Mots A2', 'A2 词汇', 'A2 単語', 'A2 단어') },
      { id: 'es-b1-words', file: 'es-b1', bpm: 110, kind: 'words', name: N('B1 words', 'Mots B1', 'B1 词汇', 'B1 単語', 'B1 단어') },
      { id: 'es-b2-words', file: 'es-b2', bpm: 130, kind: 'words', name: N('B2 words', 'Mots B2', 'B2 词汇', 'B2 単語', 'B2 단어') },
      { id: 'es-c1-words', file: 'es-c1', bpm: 105, kind: 'words', name: N('C1 words', 'Mots C1', 'C1 词汇', 'C1 単語', 'C1 단어') },
      { id: 'es-c2-words', file: 'es-c2', bpm: 125, kind: 'words', name: N('C2 words', 'Mots C2', 'C2 词汇', 'C2 単語', 'C2 단어') }
    ] },
    { id: 'french', name: 'Français', lang: 'fr', study: '../french/', tracks: [
      { id: 'fr-a1-words', file: 'fr-a1', bpm: 100, kind: 'words', name: N('A1 words', 'Mots A1', 'A1 词汇', 'A1 単語', 'A1 단어') },
      { id: 'fr-a2-words', file: 'fr-a2', bpm: 120, kind: 'words', name: N('A2 words', 'Mots A2', 'A2 词汇', 'A2 単語', 'A2 단어') },
      { id: 'fr-b1-words', file: 'fr-b1', bpm: 110, kind: 'words', name: N('B1 words', 'Mots B1', 'B1 词汇', 'B1 単語', 'B1 단어') },
      { id: 'fr-b2-words', file: 'fr-b2', bpm: 130, kind: 'words', name: N('B2 words', 'Mots B2', 'B2 词汇', 'B2 単語', 'B2 단어') },
      { id: 'fr-c1-words', file: 'fr-c1', bpm: 105, kind: 'words', name: N('C1 words', 'Mots C1', 'C1 词汇', 'C1 単語', 'C1 단어') },
      { id: 'fr-c2-words', file: 'fr-c2', bpm: 125, kind: 'words', name: N('C2 words', 'Mots C2', 'C2 词汇', 'C2 単語', 'C2 단어') }
    ] },
    { id: 'chinese', name: '中文', lang: 'zh', study: '../chinese/', tracks: [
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
    { id: 'japanese', name: '日本語', lang: 'ja', study: '../japanese/', tracks: [
      { id: 'hiragana', bpm: 100, kind: 'script', file: 'hiragana', name: N('Hiragana', 'Hiragana', '平假名', 'ひらがな', '히라가나') },
      { id: 'katakana', bpm: 120, kind: 'kana', file: 'ja-kana', name: N('Katakana', 'Katakana', '片假名', 'カタカナ', '가타카나') },
      { id: 'jlpt-n5', file: 'ja-n5', bpm: 110, kind: 'words', name: N('JLPT N5', 'JLPT N5', 'JLPT N5', 'JLPT N5', 'JLPT N5') },
      { id: 'jlpt-n4', file: 'ja-n4', bpm: 130, kind: 'words', name: N('JLPT N4', 'JLPT N4', 'JLPT N4', 'JLPT N4', 'JLPT N4') },
      { id: 'jlpt-n3', file: 'ja-n3', bpm: 105, kind: 'words', name: N('JLPT N3', 'JLPT N3', 'JLPT N3', 'JLPT N3', 'JLPT N3') },
      { id: 'jlpt-n2', file: 'ja-n2', bpm: 125, kind: 'words', name: N('JLPT N2', 'JLPT N2', 'JLPT N2', 'JLPT N2', 'JLPT N2') },
      { id: 'jlpt-n1', file: 'ja-n1', bpm: 100, kind: 'words', name: N('JLPT N1', 'JLPT N1', 'JLPT N1', 'JLPT N1', 'JLPT N1') }
    ] },
    { id: 'korean', name: '한국어', lang: 'ko', study: '../korean/', tracks: [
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
  // Packs not shown (owner, 2026-11-25: the language courses are trimmed to what their exam asks; the idioms and
  // sayings and the everyday and screen expressions are off in shared/app.js, OFF_KINDS, too). Their records stay
  // saved; a link or a saved view that names one falls back to the course's first pack
  const OFF_TRACKS = ['chengyu', 'spoken'];
  ALL_COURSES.forEach(c => { c.tracks = c.tracks.filter(t => !OFF_TRACKS.includes(t.id)); });
  const COURSES = ALL_COURSES.filter(c => !PAUSED.includes(c.id));
  const playable = t => !!t && t.kind !== 'soon';
  // My review boxes: one extra pack in front of every course with only what the learner has mastered in the study
  // apps (shared/review.js). Playing it never moves words between review boxes
  COURSES.filter(c => c.tracks.some(playable)).forEach(c => c.tracks.unshift({ id: `mine-${c.id}`, bpm: 110, kind: 'mine',
    name: N('My review boxes', 'Mes boîtes de révision', '我的复习盒', '私の復習ボックス', '내 복습 상자') }));

  const course = id => COURSES.find(c => c.id === id) || null;
  // (track ids are unique over all courses)
  const find = trackId => {
    for (let ci = 0; ci < COURSES.length; ci++) {
      const c = COURSES[ci], ti = c.tracks.findIndex(t => t.id === trackId);
      if (ti >= 0) return { c, t: c.tracks[ti], ci, ti };
    }
    return null;
  };
  // English, Spanish and French packs have the same names (A1 words …): outside its course a pack is named with it
  const trackName = (c, t, withCourse) => (withCourse && /^(english|french|spanish)$/.test(c.id) && c.tracks.some(x => x.kind === 'words')
    ? `${c.name} ${pick(t.name)}` : pick(t.name));

  // ---------- My review boxes: which saved parts can be played here ----------
  // The arcade standard, the same in every language: cards are characters, words, idioms and short set sayings,
  // never sentences (grammar blanks, conversation lines and sentence packs stay in the study apps)
  const MINE_PART = [
    // (the idioms and the everyday expressions are off, OFF_TRACKS: their items stay in the boxes, unplayed)
    [/^zh-(hsk[1-6])-(words)-(\d{1,2})-v1$/, 'chinese', 'zh'],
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
    for (const [re, courseId, kind] of MINE_PART) { const m = re.exec(pk); if (m) { const cid = courseId || courseOfFile(m[1]); return cid ? { m, course: cid, kind } : null; } }
    return null;
  };
  // Review items of a course, [[id, box]], in the store's order. An id is "<part's storage key>|<item key>"
  function mineList(courseId) {
    if (!window.ToyboxReview) return [];
    // (a damaged review store must not take the lobby down with it)
    try { return ToyboxReview.boxes(id => { const cut = String(id).indexOf('|'), f = cut > 0 ? minePart(id.slice(0, cut)) : null; return !!f && f.course === courseId; }); } catch (e) { return []; }
  }
  const ALL_BOXES = [1, 2, 3, 4, 5, 6, 7, 8];
  // Only the boxes the player turned off are saved, so a box that fills up later is played by default
  const mineBoxes = () => { const off = new Set(arr(ARC.prefs.mineOff)); return new Set(ALL_BOXES.filter(b => !off.has(b))); };
  // A course opens on its review boxes (pack 00) when they hold words, otherwise on pack 01
  const firstTrack = c => (c.tracks[0].kind === 'mine' && !mineList(c.id).length ? 1 : 0);
  // Records only for runs with every box that has words in it
  const allBoxesOn = courseId => { const sel = mineBoxes(); return mineList(courseId).every(([, b]) => sel.has(b)); };

  // ---------- Loading data files ----------
  // The data files belong to the study apps and announce themselves through a global each (SENTENCES, ZH_LEVEL,
  // ARCADE_SCRIPTS), each file setting it whole in one statement. A file's global is read in its own load event,
  // which the browser fires right after that file ran, before any other script runs: so files may load side by side
  // and a request that never answers holds up only its own pack (they used to wait in one line, where it held up
  // every other pack until a reload). Promises are kept by URL; a failed load is forgotten so it can be tried again
  const vOf = v => (typeof v === 'string' && v ? `?v=${v}` : '');
  const sentUrl = file => `../sentences/data/${file}.js${vOf(typeof V_SENT === 'undefined' ? '' : V_SENT)}`;
  const zhUrl = file => `../chinese/${file}/data.js${vOf(typeof V_ZH === 'undefined' ? '' : V_ZH)}`;
  // Hiragana and Hangul cards: the one address of this file, the same one review/index.html uses
  const SCRIPTS_URL = 'data/scripts.js?v=2026-10-31.1';
  function loadScript(src, global) {
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src;
      s.onload = () => { const data = window[global]; window[global] = null; resolve(data); };
      s.onerror = () => { s.remove(); reject(new Error('load failed')); };
      document.head.appendChild(s);
    });
  }
  const FILES = {};
  function loadFile(url, global) {
    if (!FILES[url]) {
      const p = FILES[url] = loadScript(url, global)
        .then(data => { if (!data || typeof data !== 'object') throw new Error('no data'); return data; });
      p.catch(() => { if (FILES[url] === p) delete FILES[url]; });
    }
    return FILES[url];
  }

  // ---------- Rows and questions ----------
  // Chinese rows: words [hanzi, pinyin, en, fr, ja, ko, traditional, de]; idioms and spoken words
  // [hanzi, pinyin, en, fr, ja, ko, de]: German sits at the end of the row, and a row without it reads English.
  // There is no Chinese meaning column: a Chinese page reads English
  const ZCOL = { en: 2, fr: 3, ja: 4, ko: 5 };
  const zcol = (r, chengyu) => (lang === 'de' ? (chengyu ? 6 : 7) : ZCOL[lang] || 2);
  const plain = s => s.replace(/[[\]]/g, '');   // mirrored
  const meanLang = (r, chengyu) => (ZCOL[lang] || (lang === 'de' && r && r[zcol(r, chengyu)]) ? lang : 'en');
  // Packs made of several kinds of words (idioms, spoken words), in stage order
  const ZH_SETS = { chengyu: ['idioms', 'phrases'], spoken: ['expressions', 'address', 'screen'] };
  // Packs from the sentences app's files: the kinds of rows they play, in stage order
  const SENT_KINDS = { words: ['words'], kana: ['katakana', 'katakanaPlus'] };
  // Sentences-app rows: [brackets] mark the key phrase; Japanese gives readings after kanji (漢字{かんじ}) and spaces
  // between word tiles. The arcade shows the plain written form (the same rule as ToyboxStudy.ja.text)
  const KANJI_READ = /([\u3400-\u9fff\uf900-\ufaff々〆ヶ]+)\{([^}]+)\}/g;   // mirrored
  const sentText = (s, taught) => (taught === 'ja' ? plain(s).replace(KANJI_READ, '$1').replace(/\s+/g, '') : plain(s).trim());   // mirrored
  // The same cell read aloud: every kanji run replaced by its reading
  const sentRead = s => plain(s).replace(KANJI_READ, '$2').replace(/\s+/g, '');
  // Meanings: the UI language, else (the language taught, or a cell not written yet) the next of these with text
  const MEAN_ORDER = ['en', 'de', 'zh-Hans', 'ja', 'ko'];
  // Longer words do not fit an answer pad even at the smallest size: left out of the arcade (a few C2 proverbs).
  // Changing it shifts stage sizes: run arcade/tools/build_packs.js
  const PAD_MAX = 32;
  const sentWordOf = (c, data) => { const wc = Math.max(0, (data.cols || []).indexOf(c.lang)); return r => sentText(r[wc], c.lang); };   // mirrored
  const padFits = (c, t, data) => { const w = sentWordOf(c, data); return r => t.kind !== 'words' || w(r).length <= PAD_MAX; };   // mirrored
  // Chengyu meanings start with the same-character idiom ("一挙両得：…"); questions show only the explanation
  const zhMean = (r, chengyu) => { const m = r[zcol(r, chengyu)] || r[2]; return chengyu ? m.replace(/^[^:：]{1,20}[:：]\s*/, '') : m; };

  // A pack's rows in stage order: one stage per part of the study app, with the part's name, so "stage n" is
  // "part n" there. A row that cannot be asked (not a row, a missing text, a word too long for a pad) is left out
  // instead of breaking the pack, and a part left with no rows gives no stage
  function partsOf(data, kinds, rowsOf, keep, topics) {
    const rows = [], parts = [];
    for (const k of kinds) {
      const all = arr(rowsOf(k)), titles = data.titles && data.titles[k];
      let at = 0;
      arr(data.parts && data.parts[k]).forEach((size, i) => {
        const n = Math.max(0, Math.floor(Number(size)) || 0), part = all.slice(at, at + n).filter(keep);
        at += n;
        if (!part.length) return;
        for (const r of part) rows.push(r);
        parts.push({ size: part.length, topic: topics ? k : '', title: (titles && titles[i]) || null });
      });
    }
    return { rows, parts };
  }
  // A word or katakana pack of the sentences app
  function sentParts(c, t, data) {
    const cols = arr(data.cols), wc = Math.max(0, cols.indexOf(c.lang)), rc = Math.max(1, cols.indexOf('en'));
    const fits = padFits(c, t, data);
    const sound = t.kind === 'kana' ? r => Array.isArray(r) && isText(r[0]) && isText(r[rc]) : r => Array.isArray(r) && typeof r[wc] === 'string' && sentText(r[wc], c.lang) !== '';
    return partsOf(data, arr(SENT_KINDS[t.kind]), k => data.rows && data.rows[k], r => sound(r) && fits(r), false);
  }
  // Wrong options: distinct, and never another answer that would also be right (banned)
  function others(pool, right, n, banned) {
    const out = [], seen = new Set([right]);
    for (const v of shuffle(pool.slice())) { if (out.length === n) break; if (v && !seen.has(v) && !(banned && banned.has(v))) { seen.add(v); out.push(v); } }
    return out;
  }
  const groupBy = (rows, key, val) => { const m = new Map(); rows.forEach(r => { const k = key(r); if (!m.has(k)) m.set(k, new Set()); m.get(k).add(val(r)); }); return m; };

  // The pool of a pack: { rows, make, parts }. rows = every playable row of the whole pack in stage order;
  // make(row) = a fresh card for it (new wrong options each time, drawn from the whole pack, not from the stage).
  // Card: label (the small prompt, UI language), html (the question, already escaped), cls (a length hint: 'big',
  // 'long' or ''), sub, right, opts (four plain texts, shuffled), lang (of the question), optLang (of the answers;
  // absent: the same as lang), read + readLang (the reading of the right answer, to show after a miss; '' if none)
  function buildPool(c, t, data) {
    const T = ARC.T;
    data = data && typeof data === 'object' ? data : {};
    if (t.kind === 'words') {
      // A word pack: the meaning is asked, the words of the language taught are the answers (short, read at a
      // glance). The question and the answer are that way round for every pack with words to learn: noteWords
      // saves the answer as the word and the question as its meaning
      const cols = arr(data.cols), { rows, parts } = sentParts(c, t, data);
      const order = [lang, ...MEAN_ORDER].filter((l, i, a) => l !== c.lang && a.indexOf(l) === i && cols.includes(l));
      const meanOf = r => { for (const l of order) { const v = r[cols.indexOf(l)]; if (isText(v)) return [plain(v).trim(), l]; } return ['', 'en']; };
      const wordOf = sentWordOf(c, data), wc = Math.max(0, cols.indexOf(c.lang));
      const words = rows.map(wordOf);
      // Words that share a meaning must not be wrong options for each other
      const byMean = groupBy(rows, r => meanOf(r)[0], wordOf);
      // Japanese words written with kanji: their reading in kana, from the furigana of the cell
      // (男{おとこ}の人{ひと} is おとこのひと); a word already all in kana has none
      const readOf = c.lang === 'ja' ? r => { const k = sentRead(r[wc]); return k === wordOf(r) ? '' : k; } : () => '';
      return { rows, parts, make: r => {
        const [m, ml] = meanOf(r), w = wordOf(r), read = readOf(r);
        // zh-Hant reads the zh-Hans column: tagged with the page language so shared/hant.js converts it
        return { label: T.qWord, html: esc(m), cls: m.length > 40 ? 'long' : '', sub: '', right: w, opts: shuffle([w, ...others(words, w, 3, byMean.get(m))]),
          lang: ml === lang ? pageLang : ml, optLang: c.lang, read, readLang: read ? 'ja' : '' };
      } };
    }
    if (t.kind === 'kana') {
      // Katakana, asked as Hiragana is: the character and its reading (romaji, without notes such as "(rare)")
      const cols = arr(data.cols), rc = Math.max(1, cols.indexOf('en'));
      const { rows, parts } = sentParts(c, t, data);
      const ch = r => plain(r[0]), rd = r => r[rc].replace(/\s*\(.*\)\s*$/, '').trim();
      const chars = rows.map(ch), reads = rows.map(rd);
      // ジ and ヂ are both ji: never wrong options for each other
      const byRead = groupBy(rows, rd, ch);
      return { rows, parts, make: r => (Math.random() < 0.6
        ? { label: T.qReading, html: esc(ch(r)), cls: 'big', sub: '', right: rd(r), opts: shuffle([rd(r), ...others(reads, rd(r), 3)]), lang: 'ja', optLang: 'en', read: '', readLang: '' }
        : { label: T.qChar, html: esc(rd(r)), cls: 'big', sub: '', right: ch(r), opts: shuffle([ch(r), ...others(chars, ch(r), 3, byRead.get(rd(r)))]), lang: 'en', optLang: 'ja', read: '', readLang: '' }) };
    }
    if (t.kind === 'tones') {
      // Row: [pinyin with its tone, character, tone number, the four options]: the options are the row's own
      const rows = arr(data.tones).filter(r => Array.isArray(r) && isText(r[0]) && isText(r[1]) && Array.isArray(r[3]) && r[3].includes(r[0]));
      return { rows, parts: [{ size: rows.length }],
        make: r => ({ label: T.qTone, html: esc(r[1]), cls: 'big', sub: '', right: r[0], opts: shuffle(r[3].slice()), lang: 'zh-CN', read: '', readLang: '' }) };
    }
    if (t.kind === 'script') {
      // Hiragana and Hangul: rows [character, reading]
      const rows = arr(data[t.file]).filter(r => Array.isArray(r) && isText(r[0]) && isText(r[1]));
      const readings = rows.map(r => r[1]), chars = rows.map(r => r[0]);
      const charLang = t.file === 'hangul' ? 'ko' : 'ja';
      // ㅏ and 아 are both a: never wrong options for each other
      const byRead = groupBy(rows, r => r[1], r => r[0]);
      return { rows, parts: [{ size: rows.length }], make: r => (Math.random() < 0.6
        ? { label: T.qReading, html: esc(r[0]), cls: 'big', sub: '', right: r[1], opts: shuffle([r[1], ...others(readings, r[1], 3)]), lang: charLang, optLang: 'en', read: '', readLang: '' }
        : { label: T.qChar, html: esc(r[1]), cls: 'big', sub: '', right: r[0], opts: shuffle([r[0], ...others(chars, r[0], 3, byRead.get(r[1]))]), lang: 'en', optLang: charLang, read: '', readLang: '' }) };
    }
    if (t.kind === 'zh') {
      // Chinese words, idioms and spoken words: always the meaning asked and the word answered (see words above)
      const chengyu = !!ZH_SETS[t.file];
      const sound = r => { if (!Array.isArray(r) || !isText(r[0]) || !isText(r[2])) return false; const v = r[zcol(r, chengyu)]; return !v || typeof v === 'string'; };
      const { rows, parts } = partsOf(data, ZH_SETS[t.file] || ['words'], k => data[k], sound, chengyu);
      const hz = rows.map(r => r[0]);
      // Words that share a meaning must not be wrong options for each other
      const byMean = groupBy(rows, r => zhMean(r, chengyu), r => r[0]);
      return { rows, parts, make: r => {
        const m = zhMean(r, chengyu), read = isText(r[1]) ? r[1] : '';
        return { label: T.qWord, html: esc(m), cls: m.length > 40 ? 'long' : '', sub: '', right: r[0], opts: shuffle([r[0], ...others(hz, r[0], 3, byMean.get(m))]),
          lang: meanLang(r, chengyu), optLang: 'zh-CN', read, readLang: read ? 'zh-Latn-pinyin' : '' };
      } };
    }
    return { rows: [], parts: [], make: () => null };
  }

  // ---------- Stages ----------
  // A pack is split into stages like songs on an album: the same parts as the study apps.
  // Stage: { n (from 1), start (index of its first row in pool.rows), size, title (names by language, or null),
  // topic (the kind of rows it holds where a pack mixes kinds, else '') }
  const stagesOf = parts => {
    let start = 0;
    return parts.map((x, i) => { const sg = { n: i + 1, start, size: x.size, title: x.title || null, topic: x.topic || '' }; start += x.size; return sg; });
  };
  // Before a pack's data is loaded its stages are known from PACK_SIZES (written into the page by
  // arcade/tools/build_packs.js): number and size, no names yet, so the lobby never fetches data just to count
  const PREVIEW = {};
  function previewOf(c, t) {
    if (PREVIEW[t.id] === undefined) {
      const sizes = playable(t) && t.kind !== 'mine' && t.file && typeof PACK_SIZES !== 'undefined' && PACK_SIZES ? PACK_SIZES[t.file] : null;
      PREVIEW[t.id] = Array.isArray(sizes) && sizes.length && sizes.every(n => Number.isFinite(n) && n >= 0) ? stagesOf(sizes.map(size => ({ size }))) : null;
    }
    return PREVIEW[t.id];
  }
  const PACKS = {};
  const loaded = t => (t && PACKS[t.id]) || null;
  const stages = (c, t) => (PACKS[t.id] ? PACKS[t.id].stages : previewOf(c, t));
  const count = (c, t) => { if (PACKS[t.id]) return PACKS[t.id].pool.rows.length; const p = previewOf(c, t); return p ? p.reduce((n, sg) => n + sg.size, 0) : null; };
  // Names of mixed-kind stages whose data carries no title (the three stages of "Everyday and screen")
  function topicName(t, topic) {
    const T = ARC.T;
    if (!topic) return '';
    if (topic === 'idioms') return T.cyIdioms || '';
    if (topic === 'phrases') return T.cyPhrases || '';
    return (T.zhTopics && T.zhTopics[topic]) || '';
  }
  // Titles lack the language taught (and often French): pick falls back to English
  const stageName = (t, sg) => (sg ? pick(sg.title) || topicName(t, sg.topic) : '') || '';

  // ---------- Packs ----------
  // pack = { c, t, data, pool: { rows, make }, stages }
  const fileOf = (kind, file) => (SENT_KINDS[kind] ? [sentUrl(file), 'SENTENCES'] : kind === 'script' ? [SCRIPTS_URL, 'ARCADE_SCRIPTS'] : [zhUrl(file), 'ZH_LEVEL']);
  function makePack(c, t, data) {
    const pool = buildPool(c, t, data);
    return { c, t, data, pool, stages: stagesOf(pool.parts) };
  }
  // My review boxes: the items of the boxes turned on, in the store's order, each asked the way its own pack asks
  // it, with wrong options from that whole pack (not only from mastered items). One stage; no words to learn
  // come from it. Built again on every load: the boxes and their items change between visits to the lobby
  const MINE_SEQ = {};
  async function loadMine(c, t) {
    const seq = MINE_SEQ[t.id] = (MINE_SEQ[t.id] || 0) + 1;
    const sel = mineBoxes(), src = {}, rows = [];
    const items = mineList(c.id).filter(([, b]) => sel.has(b)).map(([id]) => {
      const cut = id.indexOf('|'), f = minePart(id.slice(0, cut)), [url, global] = fileOf(f.kind, f.m[1]);
      // (scripts.js holds two scripts: one pool for each)
      return { f, url, global, key: id.slice(cut + 1), sk: f.kind === 'script' ? `${url} ${f.m[1]}` : url };
    });
    // Every file an item needs (a failed one fails the pack: half a review pack would pass for a whole one)
    const datas = {};
    for (const x of items) if (!datas[x.url]) datas[x.url] = loadFile(x.url, x.global);
    for (const url of Object.keys(datas)) datas[url] = await datas[url];
    for (const x of items) {
      const data = datas[x.url], f = x.f;
      if (!src[x.sk]) {
        const pool = buildPool(c, { kind: f.kind, file: f.m[1] }, data);
        // Chinese words and script characters are saved by their own text
        src[x.sk] = { pool, has: new Set(pool.rows), byKey: new Map(SENT_KINDS[f.kind] ? [] : pool.rows.slice().reverse().map(r => [r[0], r])) };
      }
      const s = src[x.sk];
      // Sentences-app rows are saved by their number within the kind (s1, s2 …), whatever the part
      const row = SENT_KINDS[f.kind] ? arr(data.rows && data.rows[f.m[2]])[Number(x.key.slice(1)) - 1] : s.byKey.get(x.key);
      // An item whose row is gone, or is not played here (too long for a pad), is skipped silently
      if (row && s.has.has(row)) rows.push({ pool: s.pool, row });
    }
    const pack = { c, t, data: null, pool: { rows, parts: [{ size: rows.length }], make: x => x.pool.make(x.row) }, stages: stagesOf([{ size: rows.length }]) };
    // (two loads at once: the one asked for last is the one kept)
    if (MINE_SEQ[t.id] === seq) PACKS[t.id] = pack;
    return pack;
  }
  const LOADING = {};
  function load(c, t) {
    if (!c || !t || !playable(t)) return Promise.reject(new Error('no data'));
    if (t.kind === 'mine') return loadMine(c, t);
    if (!t.file) return Promise.reject(new Error('no data'));
    if (!LOADING[t.id]) {
      const p = LOADING[t.id] = loadFile(...fileOf(t.kind, t.file)).then(data => (PACKS[t.id] = makePack(c, t, data)));
      p.catch(() => { if (LOADING[t.id] === p) delete LOADING[t.id]; });
    }
    return LOADING[t.id];
  }

  // ---------- Words to learn: what the arcade tells the learning mode (shared/app.js: ToyboxApp.learn) ----------
  // A word of a word pack is the same item as in its part of a study app: learnIdOf gives that part and the item's
  // key there (Chinese: the word itself; the sentences app: s<n>, counted through the kind, rows left out of the
  // arcade included). Only for packs a study app can open with ?learn=1 (Chinese words, idioms and expressions;
  // the word packs of the other courses), and only on EASY (owner: at the faster difficulties one misses words
  // one knows): the word mark of a run and the words to learn both belong to that difficulty
  const MARK_DIFF = 'EASY', LEARN_DIFFS = [MARK_DIFF];
  function learnIdOf(t, data, row) {
    if (!data || !Array.isArray(row)) return null;
    const at = (kinds, rowsOf, name, keyOf) => {
      for (const k of kinds) {
        const rows = arr(rowsOf(k)), i = rows.indexOf(row);
        if (i < 0) continue;
        let from = 0; const sizes = arr(data.parts && data.parts[k]);
        for (let n = 0; n < sizes.length; n++) { if (i < from + sizes[n]) return { part: name(k, n + 1), key: keyOf(i) }; from += sizes[n]; }
      }
      return null;
    };
    if (t.kind === 'zh') return at(ZH_SETS[t.file] || ['words'], k => data[k], (k, n) => `zh-${t.file}-${k}-${n}`, () => row[0]);
    if (t.kind === 'words') return at(SENT_KINDS[t.kind], k => data.rows && data.rows[k], (k, n) => `${t.file}-${k}-${n}`, i => `s${i + 1}`);
    return null;
  }
  // The full id of a row for ToyboxApp.learn, "<part>-v1|<key>" (the part's storage key, then the item's key)
  const IDS = new WeakMap();
  function learnIdAt(pack, idx) {
    let ids = IDS.get(pack);
    if (!ids) IDS.set(pack, ids = []);
    if (ids[idx] === undefined) {
      const row = pack.pool.rows[idx], at = row ? learnIdOf(pack.t, pack.data, row) : null;
      ids[idx] = at ? `${at.part}-v1|${at.key}` : null;
    }
    return ids[idx];
  }
  // The study part a stage is made of (every row of a stage comes from one part)
  function partOfStage(pack, n) {
    const sg = pack && arr(pack.stages).find(s => s.n === n), id = sg && sg.size ? learnIdAt(pack, sg.start) : null;
    return id ? id.slice(0, id.indexOf('|') - 3) : null;
  }
  // The study apps show "Back to the stage" for back = "<trackId>" or "<trackId>/<stage>"
  const studyHref = (t, part, back) => `${t.kind === 'zh' ? '../chinese/study/' : '../sentences/'}?set=${part}&learn=1${back ? `&back=${encodeURIComponent(back)}` : ''}`;
  const learnApi = () => (window.ToyboxApp && ToyboxApp.learn) || null;
  // After a run: right answers come off the list, misses go on it. asked = the questions judged, in order,
  // [{ idx, ok, right, mean }]; a word asked twice counts by its last answer. Returns the ids of the misses now on
  // the list (a word its part already holds as mastered is not listed) and of the words that came off it
  function noteWords(run) {
    const { pack, diff, asked } = run || {};
    const out = { added: [], removed: [] }, L = learnApi();
    if (!L || !pack || !LEARN_DIFFS.includes(diff)) return out;
    const seen = new Set(), list = arr(asked);
    for (let i = list.length - 1; i >= 0; i--) {
      const a = list[i], id = a && Number.isInteger(a.idx) ? learnIdAt(pack, a.idx) : null;
      if (!id || seen.has(id)) continue;
      seen.add(id);
      if (a.ok) { if (L.remove(id)) out.removed.push(id); continue; }
      // (the question is the meaning and the answer the word; a caller that kept neither gets them from the row)
      const q = typeof a.right === 'string' && typeof a.mean === 'string' ? null : pack.pool.make(pack.pool.rows[a.idx]);
      if (L.add(id, { w: q ? q.right : a.right, m: q ? unesc(q.html) : a.mean })) out.added.push(id);
    }
    out.added.reverse(); out.removed.reverse();
    return out;
  }
  // Ids on the list that belong to a track, told by their form alone, so the lobby can count without the data
  const reEsc = s => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const learnRe = t => (!t || !t.file ? null
    : t.kind === 'zh' ? new RegExp(`^zh-${reEsc(t.file)}-(?:${(ZH_SETS[t.file] || ['words']).join('|')})-\\d{1,2}-v1\\|`)
    : t.kind === 'words' ? new RegExp(`^${reEsc(t.file)}-words-\\d{1,2}-v1\\|`) : null);
  const learnIds = t => {
    const L = learnApi(), re = learnRe(t);
    if (!L || !re) return [];
    let all = null;
    try { all = L.all(); } catch (e) {}
    if (!all || typeof all !== 'object') return [];
    // (a word the player has since mastered in its part, through the course and not through ?learn=1, is no longer
    // a word to learn: the rule ToyboxApp.learn.add follows; an id saved before that is left out here)
    const held = {};
    const known = id => {
      const cut = id.indexOf('|'), part = id.slice(0, cut);
      if (!(part in held)) { const v = ARC.store.get(part); held[part] = new Set(v && Array.isArray(v.mastered) ? v.mastered : []); }
      return held[part].has(id.slice(cut + 1));
    };
    return Object.keys(all).filter(id => re.test(id) && !known(id)).map(id => [id, all[id]]);
  };
  const learnCount = t => learnIds(t).length;
  // The words now on the list for a pack (n given: for stage n), in the pack's order: { id, part, key, w, m },
  // w and m as they were saved at the miss
  function learnList(pack, n) {
    if (!pack) return [];
    const only = n === undefined ? null : partOfStage(pack, n);
    if (n !== undefined && !only) return [];
    const at = new Map(pack.pool.rows.map((r, i) => [learnIdAt(pack, i), i]));
    const pos = x => (at.has(x.id) ? at.get(x.id) : Infinity);
    return learnIds(pack.t).map(([id, it]) => {
      const cut = id.indexOf('|');
      return { id, part: id.slice(0, cut - 3), key: id.slice(cut + 1), w: String((it && it.w) || ''), m: String((it && it.m) || '') };
    }).filter(x => !only || x.part === only).sort((a, b) => pos(a) - pos(b) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  }

  // The kinds of pack whose answers are the words themselves and so can stay on the pads from one word to the next
  // (the hand, below): word packs. Kana and script packs ask both ways round, a tone row brings its own four
  // options, and the review box mixes kinds
  const handKind = kind => kind === 'words' || kind === 'zh';

  // ---------- Decks ----------
  // The cards of one run, in a shuffled order, each row once. Modes: 'stage' (opts.stage: a stage object or its
  // number; every word of the stage), 'mix' (opts.limit words drawn from the whole pack; all if it holds fewer),
  // 'all' (every word of the pack). opts.rnd orders the deck (default Math.random); the wrong options of a card
  // are always drawn by chance, fresh on every next().
  // A card is pool.make(row) plus: idx (its row in pool.rows), lane (where the right answer sits), learnId (its
  // id for the words to learn, or null), mean (the question as plain text)
  function cardAt(pack, idx) {
    const q = pack.pool.make(pack.pool.rows[idx]);
    return Object.assign(q, { idx, lane: q.opts.indexOf(q.right), learnId: learnIdAt(pack, idx), mean: unesc(q.html) });
  }
  function deck(pack, opts) {
    opts = opts || {};
    const n = pack.pool.rows.length;
    let from = 0, to = n;
    if (opts.mode === 'stage') {
      // (a stage that is not there gives an empty deck, never silently the whole pack)
      const sg = typeof opts.stage === 'number' ? arr(pack.stages).find(s => s.n === opts.stage) : opts.stage;
      from = sg ? ARC.clamp(Math.floor(sg.start) || 0, 0, n) : 0;
      to = sg ? ARC.clamp(from + (Math.floor(sg.size) || 0), from, n) : 0;
    }
    const order = shuffle(Array.from({ length: to - from }, (_, k) => from + k), typeof opts.rnd === 'function' ? opts.rnd : Math.random);
    if (opts.mode === 'mix' && Number.isFinite(opts.limit) && opts.limit >= 1) order.length = Math.min(order.length, Math.floor(opts.limit));
    if (HAND && opts.hand !== false && pack.t && handKind(pack.t.kind) && n >= 4 && order.length > 1) return handDeck(pack, order);
    const d = { total: order.length, done: 0, hand: false, left: () => order.length - d.done, next: () => (d.done < order.length ? cardAt(pack, order[d.done++]) : null) };
    return d;
  }
  // THE HAND (owner, 2026-11-25: every word stopped the flow of the round). In a word pack the four answers no
  // longer change all at once with every word. They stay on the pads: one of the four is asked, and only its place
  // takes a new word. So a word brings one meaning and one new answer to read where it brought five things, the row
  // of answers holds still, and the eye can stay on the road. Every word of the run still comes exactly once, and
  // which of the four is asked is drawn by lot, so neither the lane nor the turn can be foreseen (a place that has
  // waited eight words is taken first). A place never takes a word that shares its text or its meaning with one of
  // the other three. When all the run's words are asked or on the pads, a free place takes a word of the pack that
  // this run does not ask (a decoy), so there are always four words to choose from.
  // A card is what cardAt gives, with opts: the four words on the pads, lane: the place asked, hand: true and
  // fresh: the places whose word is new since the card before (game.js shows them coming in)
  // (HAND: false deals four new answers with every word again, as until 2026-11-25; the songs then keep the even
  // word rhythm, because game.js asks for the word rhythms only for a hand)
  const HAND = true, HAND_WAIT = 8;
  function handDeck(pack, order) {
    const rows = pack.pool.rows.length, asked = new Set(order), queue = order.slice();
    const cells = [null, null, null, null];
    const clash = (a, b) => !!a && !!b && (a.right === b.right || a.html === b.html);
    const free = (card, i) => cells.every((c, k) => k === i || !c || !clash(c.card, card));
    // A new word for place i: the next of the run that fits beside the other three, else a decoy
    function fill(i) {
      cells[i] = null;
      for (let k = 0; k < queue.length; k++) {
        const card = cardAt(pack, queue[k]);
        if (free(card, i)) { queue.splice(k, 1); cells[i] = { card, ask: true, age: 0 }; return; }
      }
      const on = new Set(cells.filter(Boolean).map(c => c.card.idx));
      // (first a word this run does not ask; a pack with nothing else left gives one it has asked)
      for (const own of [false, true]) {
        const start = Math.floor(Math.random() * rows);
        for (let k = 0; k < rows; k++) {
          const idx = (start + k) % rows;
          if (on.has(idx) || asked.has(idx) !== own || queue.includes(idx)) continue;
          const card = cardAt(pack, idx);
          if (free(card, i)) { cells[i] = { card, ask: false, age: 0 }; return; }
        }
      }
    }
    for (let i = 0; i < 4; i++) fill(i);
    let fresh = [];
    const d = { total: order.length, done: 0, hand: true, left: () => order.length - d.done, next: () => {
      if (d.done >= order.length) return null;
      let can = [0, 1, 2, 3].filter(i => cells[i] && cells[i].ask);
      if (!can.length) {
        // (only where the words left all clash with what is on the pads: the next one takes a place, and whatever
        // it clashes with gives way)
        const i = Math.floor(Math.random() * 4), card = cardAt(pack, queue.shift());
        cells[i] = { card, ask: true, age: 0 };
        for (let k = 0; k < 4; k++) if (k !== i && cells[k] && clash(cells[k].card, card)) { fill(k); fresh.push(k); }
        fresh.push(i); can = [i];
      }
      const old = can.filter(i => cells[i].age >= HAND_WAIT), from = old.length ? old : can;
      const i = from[Math.floor(Math.random() * from.length)];
      const card = Object.assign({}, cells[i].card, { opts: cells.map(c => (c ? c.card.right : '')), lane: i, hand: true, fresh });
      cells.forEach(c => { if (c) c.age++; });
      d.done++;
      // (the place asked takes its next word now: it shows with the next card)
      fill(i); fresh = [i];
      return card;
    } };
    return d;
  }

  ARC.packs = {
    MARK_DIFF, LEARN_DIFFS, COURSES, course, find, playable, firstTrack, trackName, handKind,
    stages, stageName, count, load, loaded, deck,
    partOfStage, studyHref, noteWords, learnList, learnCount,
    mine: { list: mineList, boxes: mineBoxes, allOn: allBoxesOn, ALL_BOXES },
    // The old arcade's names, for the tests that compare the content with the dumps made from it
    _old: { COURSES, ALL_COURSES, PAUSED, MINE_PART, ALL_BOXES, PAD_MAX, ZH_SETS, SENT_KINDS, MEAN_ORDER, MARK_DIFF, LEARN_DIFFS, FILES, lang, pageLang, pick,
      loadTrack: (c, t) => load(c, t).then(p => (t.kind === 'mine' ? { mine: p.pool } : p.data)),
      buildPool: (c, t, data) => (t.kind === 'mine' ? data.mine : buildPool(c, t, data)),
      songsOf: stages, previewOf, topicName, learnIdOf, studyHref, findTrack: find, courseOfFile, minePart, mineList, mineBoxes, allBoxesOn, firstTrack,
      plain, sentText, sentRead, sentWordOf, padFits, sentParts, zcol, meanLang, zhMean, others, groupBy }
  };
})();
