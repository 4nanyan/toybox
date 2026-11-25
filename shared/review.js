// Spaced review (Leitner boxes) for items mastered in the study apps. Everything stays in this browser.
// - A mastered item enters box 1 and is due the next day. A right answer moves it up one box; box 7
//   answered right graduates it. A wrong answer moves it down two boxes (never below 1), due the next day.
// - Days start at 04:00 local time, so a late-night session counts as the same day. Dates are stored
//   as ISO 8601 calendar dates (YYYY-MM-DD).
// - Dates are never moved forward: only items whose day has come are asked. When many are due (after a
//   break, say 60 or 500), DAILY of them are offered as today's set and "more" sessions take the rest,
//   DAILY at a time, for as long as the learner wants.
// Item ids are "<part storage key>|<item key>", e.g. "zh-hsk1-words-1-v1|我" or "hiragana-studio-v1|あ".
// The daily limit counts per group (a course id such as "chinese"), so each language has its own 20.
(() => {
  'use strict';
  const KEY = 'toybox-review-v1';
  const INTERVALS = [0, 1, 3, 7, 14, 30, 60, 120]; // days until the next review after entering box n
  const GRADUATED = 8;
  const DAILY = 20;
  const DAY_START_HOUR = 4;
  const EPOCH = Date.UTC(2026, 0, 1); // day numbers in backups count from 2026-01-01

  const read = () => {
    try {
      const s = JSON.parse(localStorage.getItem(KEY));
      if (s && s.v === 1 && s.items && typeof s.items === 'object') return s;
    } catch (e) {}
    return { v: 1, items: {}, log: {} };
  };
  const write = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} };

  // Day numbers: local calendar days (starting at 04:00) counted from 2026-01-01
  function dayNo(now) {
    const d = new Date((now || Date.now()) - DAY_START_HOUR * 3600000);
    return Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - EPOCH) / 86400000);
  }
  const iso = n => new Date(EPOCH + n * 86400000).toISOString().slice(0, 10);
  const fromIso = s => Math.round((Date.parse(s + 'T00:00:00Z') - EPOCH) / 86400000);
  const today = () => dayNo();

  // Items: { id: [box, due "YYYY-MM-DD", last review "YYYY-MM-DD" (once reviewed)] }
  function enroll(id, s0) {
    const s = s0 || read();
    if (!s.items[id]) s.items[id] = [1, iso(today() + 1), iso(today())]; // last seen: learned today
    if (!s0) write(s);
  }
  // Existing mastered items join gradually: spread over the next two weeks, a few per day
  function seed(ids) {
    const s = read();
    const fresh = ids.filter(id => !s.items[id]);
    if (!fresh.length) return 0;
    const t = today();
    fresh.forEach((id, i) => { s.items[id] = [1, iso(t + 1 + (i % 14))]; });
    write(s);
    return fresh.length;
  }
  function remove(ids) {
    const s = read();
    ids.forEach(id => { delete s.items[id]; });
    write(s);
  }
  function removePrefix(prefix) {
    const s = read();
    Object.keys(s.items).forEach(id => { if (id.startsWith(prefix + '|')) delete s.items[id]; });
    write(s);
  }

  // Daily counts: log { "YYYY-MM-DD": { group: n } }
  const doneToday = (s, group) => {
    const d = s.log && s.log[iso(today())];
    return d && typeof d === 'object' ? d[group || '_'] || 0 : 0;
  };
  // Due items (their day has come), the least settled first (lowest box, then the longest overdue)
  function due(prefixFilter) {
    const s = read(), now = today();
    return Object.entries(s.items)
      .filter(([id, [box, d]]) => box < GRADUATED && fromIso(d) <= now && (!prefixFilter || prefixFilter(id)))
      .sort((a, b) => a[1][0] - b[1][0] || a[1][1].localeCompare(b[1][1]))
      .map(([id]) => id);
  }
  // What today's banner offers: due items up to the daily limit
  function todayCount(prefixFilter, group) {
    const s = read();
    return Math.min(due(prefixFilter).length, Math.max(0, DAILY - doneToday(s, group)));
  }
  // A session: today's share, or with more=true the next DAILY of everything due
  function session(prefixFilter, more, group) {
    return due(prefixFilter).slice(0, more ? DAILY : todayCount(prefixFilter, group));
  }
  // Everything that may be reviewed now (all due items)
  const moreCount = prefixFilter => due(prefixFilter).length;
  // Roughly how many tomorrow offers: items due tomorrow plus what today's limit leaves over
  function tomorrowCount(prefixFilter, group) {
    const s = read(), t = today(), tIso = iso(t + 1);
    const exact = Object.entries(s.items).filter(([id, [box, d]]) => box < GRADUATED && d === tIso && (!prefixFilter || prefixFilter(id))).length;
    const leftover = Math.max(0, due(prefixFilter).length - todayCount(prefixFilter, group));
    return Math.min(DAILY, exact + leftover);
  }

  // Grades the first answer of an item in a session. Returns { from, to, next } (to = 8 means graduated)
  function grade(id, ok, group) {
    const s = read();
    const it = s.items[id];
    if (!it) return null;
    const from = it[0], t = today();
    const to = ok ? Math.min(GRADUATED, from + 1) : Math.max(1, from - 2);
    s.items[id] = [to, iso(t + (ok ? (INTERVALS[to] || 0) : 1)), iso(t)];
    s.log = s.log || {};
    const day = s.log[iso(t)] && typeof s.log[iso(t)] === 'object' ? s.log[iso(t)] : {};
    day[group || '_'] = (day[group || '_'] || 0) + 1;
    s.log[iso(t)] = day;
    // Keep only the last two weeks of daily counts
    Object.keys(s.log).forEach(d => { if (fromIso(d) < t - 14) delete s.log[d]; });
    write(s);
    return { from, to, next: ok && to < GRADUATED ? INTERVALS[to] : ok ? null : 1 };
  }

  // How many items sit in each box (index 1-7) and how many graduated (index 8)
  function distribution(prefixFilter) {
    const out = [0, 0, 0, 0, 0, 0, 0, 0, 0];
    Object.entries(read().items).forEach(([id, [box]]) => { if (!prefixFilter || prefixFilter(id)) out[box]++; });
    return out;
  }

  // Backups: per part, one entry per mastered item in the same order, "<box><due day in base 36>" or "-"
  function pack(partKey, masteredKeys) {
    const s = read();
    const parts = masteredKeys.map(k => { const it = s.items[partKey + '|' + k]; return it ? it[0] + fromIso(it[1]).toString(36) : '-'; });
    return parts.some(p => p !== '-') ? parts.join(',') : null;
  }
  // Restoring keeps the further-along schedule of each item
  function unpack(partKey, masteredKeys, packed) {
    if (typeof packed !== 'string') return 0;
    const s = read();
    let n = 0;
    packed.split(',').forEach((p, i) => {
      const m = /^([1-8])([0-9a-z]+)$/.exec(p);
      const k = masteredKeys[i];
      if (!m || typeof k !== 'string') return;
      const box = Number(m[1]), d = parseInt(m[2], 36);
      const id = partKey + '|' + k, cur = s.items[id];
      if (!cur || box > cur[0]) { s.items[id] = [box, iso(d)]; n++; }  // the last review day is not backed up
    });
    write(s);
    return n;
  }

  // ---------- Shared messages for the study apps: a toast on mastery and a one-time "how practice works" ----------
  const MSG = {
    en: { noVoice: 'No voice for this language on this device, so words may not be read aloud. Add one in your device\'s speech settings.', toast: 'Into review box 1 · back tomorrow', title: 'How practice works', ok: 'Got it',
      dots: ['Each card has dots. A right answer fills one; fill them all and the card is mastered (2 in a row, 3 after a mistake).', 'Mastered cards come back in your review from the next day, spaced out so they stick.', 'No rush: take your time, and tap the speaker to hear it.'],
      words: ['Each word has 3 steps: choose it from its meaning, choose its meaning, then type it (or write what you hear).', 'A right answer moves it on a step, a mistake back one. After the 3rd step it is mastered.', 'Mastered words come back in your review from the next day, spaced out so they stick.'],
      read: ['Read the text, or listen to it, then answer its question.', 'Two right answers master a question; a mistake takes one back.', 'Mastered questions come back in your review from the next day, with their text.'],
      steps: ['Each sentence has 4 steps: choose it, fill in the key phrase, put the words in order, then type it.', 'A right answer moves it on a step, a mistake back one. After the 4th step it is mastered.', 'Mastered sentences come back in your review from the next day, spaced out so they stick.'] },
    fr: { noVoice: 'Aucune voix pour cette langue sur cet appareil : les mots risquent de ne pas être lus. Ajoutez-en une dans les réglages de parole de l\'appareil.', toast: 'Dans la boîte 1 · de retour demain', title: 'Comment marche l\'entraînement', ok: 'Compris',
      dots: ['Chaque carte a des points. Une bonne réponse en remplit un ; quand tous sont remplis, la carte est acquise (2 de suite, 3 après une erreur).', 'Les cartes acquises reviennent en révision dès le lendemain, de plus en plus espacées pour durer.', 'Rien ne presse : prenez votre temps et touchez le haut-parleur pour écouter.'],
      words: ['Chaque mot a 3 étapes : le choisir d\'après son sens, choisir son sens, puis le taper (ou écrire ce que vous entendez).', 'Une bonne réponse fait avancer d\'une étape, une erreur fait reculer d\'une. Après la 3e étape, il est acquis.', 'Les mots acquis reviennent en révision dès le lendemain, de plus en plus espacés pour durer.'],
      read: ['Lisez le texte, ou écoutez-le, puis répondez à sa question.', 'Deux bonnes réponses et la question est acquise ; une erreur la fait reculer.', 'Les questions acquises reviennent en révision dès le lendemain, avec leur texte.'],
      steps: ['Chaque phrase a 4 étapes : la choisir, compléter l\'expression clé, remettre les mots dans l\'ordre, puis l\'écrire.', 'Une bonne réponse fait avancer d\'une étape, une erreur fait reculer d\'une. Après la 4e étape, elle est acquise.', 'Les phrases acquises reviennent en révision dès le lendemain, de plus en plus espacées pour durer.'] },
    'zh-Hans': { noVoice: '这台设备没有这种语言的语音，可能无法朗读。可以在设备的语音设置里添加。', toast: '放进复习盒 1 · 明天再见', title: '练习是怎么进行的', ok: '知道了',
      dots: ['每张卡片都有小圆点。答对就点亮一个，全部点亮就算掌握（连续 2 次，答错过则 3 次）。', '掌握的卡片第二天起会进入复习，间隔越来越长，帮你记得更久。', '不用着急，慢慢来，点喇叭按钮可以听发音。'],
      words: ['每个词有 3 步：根据意思选出这个词，选出它的意思，最后打出来（或听写）。', '答对前进一步，答错后退一步。完成第 3 步就算掌握。', '掌握的词第二天起会进入复习，间隔越来越长，帮你记得更久。'],
      read: ['先读短文或听一遍，再回答问题。', '答对两次就算掌握这个问题，答错会退回一步。', '掌握的问题第二天起会连同短文一起进入复习。'],
      steps: ['每个句子有 4 步：选择句子、填入关键表达、排列单词、最后写出来。', '答对前进一步，答错后退一步。完成第 4 步就算掌握。', '掌握的句子第二天起会进入复习，间隔越来越长，帮你记得更久。'] },
    ja: { noVoice: 'この端末にはこの言語の音声がないため、読み上げられないことがあります。端末の読み上げ設定で追加できます。', toast: '復習の箱1へ · 明日また出ます', title: '練習のしくみ', ok: 'わかった',
      dots: ['カードには点があります。正解するたびに1つ埋まり、全部埋まると「覚えた」になります（2回連続、間違えたあとは3回）。', '覚えたカードは翌日から復習に出てきます。間隔をだんだん空けて、長く覚えていられるようにします。', '急がなくて大丈夫。スピーカーで発音も聞いてみましょう。'],
      words: ['単語ごとに3ステップ：意味から単語を選ぶ、単語の意味を選ぶ、入力する（または聞いて書く）。', '正解で1つ進み、間違えると1つ戻ります。3つ目を終えると「覚えた」になります。', '覚えた単語は翌日から復習に出てきます。間隔をだんだん空けて、長く覚えていられるようにします。'],
      read: ['文章を読むか聞くかして、質問に答えましょう。', '2回正解するとその質問は「覚えた」になります。間違えると1つ戻ります。', '覚えた質問は翌日から、文章といっしょに復習に出てきます。'],
      steps: ['文ごとに4つのステップがあります：選ぶ、キーフレーズを入れる、並べ替える、書く。', '正解で1つ進み、間違えると1つ戻ります。4つ目を終えると「覚えた」になります。', '覚えた文は翌日から復習に出てきます。間隔をだんだん空けて、長く覚えていられるようにします。'] },
    ko: { noVoice: '이 기기에는 이 언어 음성이 없어서 발음이 안 나올 수 있어요. 기기의 음성(말하기) 설정에서 추가하면 들려요.', toast: '복습 상자 1로 · 내일 다시 나와요', title: '연습은 이렇게 해요', ok: '알겠어요',
      dots: ['카드마다 점이 있어요. 맞히면 하나씩 채워지고, 다 채우면 외움이 돼요 (연속 2번, 틀린 적 있으면 3번).', '외운 카드는 다음 날부터 복습에 다시 나와요. 간격을 점점 늘려서 오래 기억하게 해 줘요.', '서두를 필요 없어요. 스피커 버튼으로 발음도 들어 보세요.'],
      words: ['단어마다 3단계예요: 뜻 보고 단어 고르기 → 단어의 뜻 고르기 → 직접 입력하기(또는 듣고 쓰기).', '맞히면 한 단계 앞으로, 틀리면 한 단계 뒤로 가요. 3단계를 마치면 외움이에요.', '외운 단어는 다음 날부터 복습에 다시 나와요. 간격을 점점 늘려서 오래 기억하게 해 줘요.'],
      read: ['글을 읽거나 듣고 질문에 답하세요.', '두 번 맞히면 그 질문은 외움이에요. 틀리면 한 단계 뒤로 가요.', '외운 질문은 다음 날부터 글과 함께 복습에 다시 나와요.'],
      steps: ['문장마다 4단계예요: 고르기 → 핵심 표현 채우기 → 순서대로 놓기 → 직접 쓰기.', '맞히면 한 단계 앞으로, 틀리면 한 단계 뒤로 가요. 4단계를 마치면 외움이에요.', '외운 문장은 다음 날부터 복습에 다시 나와요. 간격을 점점 늘려서 오래 기억하게 해 줘요.'] },
    de: { noVoice: 'Auf diesem Gerät gibt es keine Stimme für diese Sprache, darum werden Wörter eventuell nicht vorgelesen. Du kannst eine in den Sprachausgabe-Einstellungen deines Geräts hinzufügen.', toast: 'In Wiederholungsbox 1 · morgen wieder da', title: 'So funktioniert das Üben', ok: 'Verstanden',
      dots: ['Jede Karte hat Punkte. Eine richtige Antwort füllt einen; sind alle gefüllt, hast du die Karte gelernt (2 hintereinander, 3 nach einem Fehler).', 'Gelernte Karten kommen ab dem nächsten Tag in deiner Wiederholung zurück, in wachsenden Abständen, damit sie hängen bleiben.', 'Keine Eile: Lass dir Zeit und tippe auf den Lautsprecher, um es zu hören.'],
      words: ['Jedes Wort hat 3 Schritte: es nach seiner Bedeutung auswählen, seine Bedeutung auswählen, dann es tippen (oder aufschreiben, was du hörst).', 'Eine richtige Antwort bringt es einen Schritt weiter, ein Fehler einen zurück. Nach dem 3. Schritt hast du es gelernt.', 'Gelernte Wörter kommen ab dem nächsten Tag in deiner Wiederholung zurück, in wachsenden Abständen, damit sie hängen bleiben.'],
      read: ['Lies den Text oder hör ihn dir an und beantworte dann seine Frage.', 'Zwei richtige Antworten, und die Frage ist gelernt; ein Fehler wirft sie einen Schritt zurück.', 'Gelernte Fragen kommen ab dem nächsten Tag mit ihrem Text in deiner Wiederholung zurück.'],
      steps: ['Jeder Satz hat 4 Schritte: ihn auswählen, die Schlüsselwendung ergänzen, die Wörter ordnen und ihn dann tippen.', 'Eine richtige Antwort bringt ihn einen Schritt weiter, ein Fehler einen zurück. Nach dem 4. Schritt hast du ihn gelernt.', 'Gelernte Sätze kommen ab dem nächsten Tag in deiner Wiederholung zurück, in wachsenden Abständen, damit sie hängen bleiben.'] }
  };
  const msg = lang => MSG[lang] || MSG.en;
  const calm = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  // A short note at the bottom of the screen
  function toast(text, ms) {
    const old = document.getElementById('tb-toast'); if (old) old.remove();
    const el = document.createElement('div');
    el.id = 'tb-toast'; el.setAttribute('role', 'status'); el.textContent = text;
    el.style.cssText = 'position:fixed;left:50%;bottom:calc(24px + env(safe-area-inset-bottom));z-index:60;transform:translate(-50%,12px);opacity:0;'
      + 'padding:10px 16px;border-radius:var(--r-ctl,999px);background:var(--toast-bg,rgba(29,27,24,0.92));color:var(--toast-ink,#fff);font:600 14px/1.3 inherit;font-family:inherit;'
      + 'box-shadow:0 8px 24px rgba(0,0,0,0.25);max-width:calc(100vw - 32px);width:max-content;text-align:center;word-break:keep-all;overflow-wrap:anywhere;pointer-events:none;transition:opacity .25s,transform .25s;';
    document.body.appendChild(el);
    requestAnimationFrame(() => { el.style.opacity = '1'; el.style.transform = 'translate(-50%,0)'; });
    setTimeout(() => { el.style.opacity = '0'; el.style.transform = calm() ? 'translate(-50%,0)' : 'translate(-50%,12px)'; setTimeout(() => el.remove(), 300); }, ms || 2400);
  }
  // Mastering a card used to show "Moved to review box 1"; it came up too often, so it stays quiet now
  const mastered = () => {};
  // "How practice works": once per kind on first practice (force shows it again), as a bottom sheet
  function coach(kind, lang, force) {
    // Once per app (each app's folder), since a learner may start in any of them
    const flag = 'toybox-coach-' + kind + '-' + (location.pathname.split('/').filter(Boolean).pop() || 'home');
    try { if (!force && localStorage.getItem(flag)) return; localStorage.setItem(flag, '1'); } catch (e) { if (!force) return; }
    const m = msg(lang), lines = m[kind] || m.dots;
    const wrap = document.createElement('div');
    wrap.setAttribute('role', 'dialog'); wrap.setAttribute('aria-modal', 'true'); wrap.setAttribute('aria-label', m.title);
    wrap.style.cssText = 'position:fixed;inset:0;z-index:70;display:flex;align-items:flex-end;justify-content:center;background:rgba(0,0,0,0.35);';
    wrap.innerHTML = `<div style="width:min(520px,100%);margin:0 0 env(safe-area-inset-bottom);padding:22px 20px 18px;border-radius:var(--r-sheet,22px) var(--r-sheet,22px) 0 0;background:var(--surface,#fffdf9);color:var(--text,#1d1b18);box-shadow:0 -10px 30px rgba(0,0,0,0.2);font-family:inherit">
      <strong style="display:block;font-size:18px;margin-bottom:10px">${m.title}</strong>
      <ul style="margin:0 0 16px;padding-left:20px;display:grid;gap:8px;font-size:15px;line-height:1.5;word-break:keep-all;overflow-wrap:anywhere">${lines.map(x => `<li>${x}</li>`).join('')}</ul>
      <button type="button" style="width:100%;min-height:48px;border:0;border-radius:var(--r-ctl,999px);background:var(--text,#1d1b18);color:var(--bg,#fff);font:700 16px inherit;font-family:inherit;cursor:pointer">${m.ok}</button></div>`;
    const close = () => { wrap.remove(); document.removeEventListener('keydown', onKey, true); };
    const onKey = e => { if (e.key === 'Escape' || e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); close(); } };
    wrap.addEventListener('click', e => { if (e.target === wrap || e.target.closest('button')) close(); });
    document.addEventListener('keydown', onKey, true);
    document.body.appendChild(wrap);
    wrap.querySelector('button').focus();
  }
  const coachTitle = lang => msg(lang).title;
  // Tells once per language when this device has no voice for it (so silent words are explained)
  function voiceCheck(target, lang) {
    const flag = 'toybox-novoice-' + target;
    try { if (localStorage.getItem(flag)) return; } catch (e) { return; }
    const has = () => (window.speechSynthesis ? speechSynthesis.getVoices() : []).some(v => v.lang.toLowerCase().replace('_', '-').startsWith(target));
    const judge = () => {
      if (!window.speechSynthesis || (speechSynthesis.getVoices().length && !has())) {
        try { localStorage.setItem(flag, '1'); } catch (e) {}
        toast(msg(lang).noVoice, 6000);
      }
    };
    // Voices load late in some browsers: decide after they arrive, or after a moment
    if (window.speechSynthesis && !speechSynthesis.getVoices().length) {
      speechSynthesis.addEventListener('voiceschanged', judge, { once: true });
    } else setTimeout(judge, 800);
  }
  // Offline: keep the visited pages and files on the device (sw.js); nothing is sent anywhere
  try {
    if ('serviceWorker' in navigator && location.pathname.startsWith('/toybox/')) navigator.serviceWorker.register('/toybox/sw.js', { scope: '/toybox/' }).catch(() => {});
  } catch (e) {}
  // Ask the browser to keep this site's data (Chrome and others grant it to sites people use)
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persisted().then(p => { if (!p) navigator.storage.persist(); }).catch(() => {}); } catch (e) {}

  window.ToyboxReview = { KEY, DAILY, GRADUATED, INTERVALS, today, iso, ids: () => Object.keys(read().items), boxes: prefixFilter => Object.entries(read().items).filter(([id]) => !prefixFilter || prefixFilter(id)).map(([id, it]) => [id, it[0]]), enroll, seed, remove, removePrefix, due, todayCount, session, moreCount, tomorrowCount, grade, distribution, pack, unpack, doneToday: group => doneToday(read(), group), toast, mastered, coach, coachTitle, voiceCheck };
})();
