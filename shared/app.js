// The app shell shared by every Toybox page: the bottom tab bar, the daily goal and streak, and the part to continue.
// Everything stays in this browser (localStorage); nothing is sent anywhere.
// - Daily goal: cards answered in practice, review and the script studios (not arcade notes), counted per local
//   calendar day (ISO 8601 dates, YYYY-MM-DD) in `toybox-daily-v1`:
//   { v: 1, goal, chosen, days: { "YYYY-MM-DD": [cards, goal that day] }, shown: day of the last goal moment, carry }
//   Days older than KEEP_DAYS are folded into `carry` (the streak, freezes and totals up to then), so the key stays small.
// - Streak: a day counts when its goal is met. Every 7 days met in a row earn one streak freeze (at most 2 held);
//   a missed day uses one by itself and keeps the streak. Worked out again from the days on every read, so nothing
//   else is stored.
// - Continue: the study apps record the part opened last in `toybox-last-v1` { v, key, url, course, total, at, title };
//   title is the part's name in every language ({} when it has none), saved once the app's data has loaded, so
//   Today shows it without loading every part's name; level and progress come from the catalog (shared/toybox.js).
// - Tab bar: Today, Learn, Review (with the number due today), Arcade, Me. Only on the browsing pages; practice,
//   lessons, the level test and a running arcade round stay full screen.
(() => {
  'use strict';
  if (window.ToyboxApp) return;
  // The site's build: raised with every change pushed to the site (node shared/tools/bump_build.js), so Me shows one
  // number that tells whether a phone has the newest version
  const BUILD = '2026-11-25.13';
  const DAILY_KEY = 'toybox-daily-v1', LAST_KEY = 'toybox-last-v1', SHELL_KEY = 'toybox-shell-v1', HIDE_KEY = 'toybox-home-hidden';
  const GOALS = [10, 20, 40, 60], DEFAULT_GOAL = 20, KEEP_DAYS = 400, FREEZE_RUN = 7, FREEZE_MAX = 2;
  // The site root (absolute), read from this script's own address, so links work from any folder
  const ROOT = (() => {
    const s = document.currentScript && document.currentScript.src;
    return s && /shared\/app\.js/.test(s) ? s.replace(/shared\/app\.js.*$/, '') : new URL('/toybox/', location.href).href;
  })();

  const T = {
    en: {
      wlTitle: n => (n === 1 ? '1 word to learn' : `${n} words to learn`), wlGo: n => (n === 1 ? 'Learn this word' : `Learn these ${n}`), wlDrop: 'I know this one (take it off)',
      wlHint: 'Missed on EASY. Tap × on words you already know.', wlFrom: n => (n === 1 ? '1 word you missed in the arcade' : `${n} words you missed in the arcade`), wlBack: 'Back to the stage',
      tabs: { today: 'Today', learn: 'Learn', review: 'Review', arcade: 'Arcade', me: 'Me' }, tabsLabel: 'Main',
      due: n => `${n} to review today`,
      streak: n => (n === 1 ? '1-day streak' : `${n}-day streak`),
      goalTitle: 'Today’s goal', goalMore: n => `${n} more`, goalMet: 'Goal reached', goalMetSub: 'Every card from here is a bonus.',
      unit: 'cards', ring: (n, g) => `${n} of ${g} cards today`, cards: n => (n === 1 ? '1 card' : `${n} cards`),
      goalAsk: 'Your daily goal', goalAskSub: 'How many cards a day? Pick one you can keep; you can change it under Me.',
      week: 'This week', dayMet: 'goal met', dayFrozen: 'streak freeze used', dayToday: 'today',
      cont: 'Continue', startKicker: 'Start', startTitle: 'Find your level', startSub: 'Take the 3-minute level test, or begin at step 1.',
      reviewDue: 'cards to review today', reviewGo: 'Start review', reviewClear: 'All reviewed today', reviewRest: 'Nothing due today', reviewSoon: 'What you master comes back here from tomorrow',
      arcadeBest: 'Best rank', arcadeAgain: 'One more round', arcadeNew: 'Your words, to the beat', arcadePlay: 'Play',
      myCourses: 'My courses', notStarted: 'Not started',
      install: 'Keep your progress: add Toybox to your Home Screen. Tap Share, then “Add to Home Screen”.', close: 'Close',
      learnTitle: 'Learn', now: s => `Now: ${s}`, levelTest: 'Level test', levelTestSub: 'Find where to start in about 3 minutes', levelTestPick: 'Choose a language',
      themeTitle: 'Appearance', themeAuto: 'Auto', themeLight: 'Light', themeDark: 'Dark', themeNote: 'Auto follows this device’s setting.',
      meTitle: 'Me', streakNow: 'Current streak', days: n => (n === 1 ? '1 day' : `${n} days`), bestStreak: s => `Best: ${s}`,
      freezes: 'Streak freezes', freezeHave: (n, m) => `${n} of ${m}`,
      freezeNote: 'You earn one for every 7 days in a row you reach your goal (you can hold 2). A missed day uses one by itself, so one off day does not reset your streak.',
      totals: 'So far', totalCards: 'cards practised', totalMastered: 'mastered', totalDays: 'days practised',
      goalSet: 'Daily goal', goalSetNote: 'Every card you answer in practice, review and the script studios counts. Arcade notes do not.',
      appTitle: 'App', aboutTitle: 'About', privacy: 'Privacy', credits: 'Credits',
      deviceNote: 'Everything you do here stays on this device; nothing is sent anywhere.',
      momentTitle: 'Daily goal reached', momentFreeze: 'You earned a streak freeze', reviewTitle: 'Review'
    },
    de: {
      wlTitle: n => (n === 1 ? '1 Wort zu lernen' : `${n} Wörter zu lernen`), wlGo: n => (n === 1 ? 'Dieses Wort lernen' : `Diese ${n} lernen`), wlDrop: 'Kenne ich (entfernen)',
      wlHint: 'Auf EASY verpasst. Tippe × bei Wörtern, die du schon kennst.', wlFrom: n => (n === 1 ? '1 Wort, das du in der Arcade verpasst hast' : `${n} Wörter, die du in der Arcade verpasst hast`), wlBack: 'Zurück zur Stage',
      tabs: { today: 'Heute', learn: 'Lernen', review: 'Wiederholen', arcade: 'Arcade', me: 'Ich' }, tabsLabel: 'Hauptmenü',
      due: n => `Heute ${n} zu wiederholen`,
      streak: n => (n === 1 ? '1 Tag in Folge' : `${n} Tage in Folge`),
      goalTitle: 'Tagesziel', goalMore: n => `Noch ${n}`, goalMet: 'Ziel erreicht', goalMetSub: 'Jede weitere Karte ist ein Bonus.',
      unit: 'Karten', ring: (n, g) => `${n} von ${g} Karten heute`, cards: n => (n === 1 ? '1 Karte' : `${n} Karten`),
      goalAsk: 'Dein Tagesziel', goalAskSub: 'Wie viele Karten am Tag? Wähle ein Ziel, das du halten kannst; ändern kannst du es unter „Ich“.',
      week: 'Diese Woche', dayMet: 'Ziel erreicht', dayFrozen: 'Serienschutz genutzt', dayToday: 'heute',
      cont: 'Weiter', startKicker: 'Start', startTitle: 'Finde dein Niveau', startSub: 'Mach den 3-Minuten-Einstufungstest oder beginne bei Etappe 1.',
      reviewDue: 'Karten heute zu wiederholen', reviewGo: 'Wiederholung starten', reviewClear: 'Heute alles wiederholt', reviewRest: 'Heute ist nichts fällig', reviewSoon: 'Was du lernst, kommt ab morgen hierher zurück',
      arcadeBest: 'Bester Rang', arcadeAgain: 'Noch eine Runde', arcadeNew: 'Deine Wörter im Takt', arcadePlay: 'Spielen',
      myCourses: 'Meine Kurse', notStarted: 'Noch nicht begonnen',
      install: 'Damit dein Fortschritt bleibt: Füge Toybox zum Home-Bildschirm hinzu. Tippe auf Teilen, dann auf „Zum Home-Bildschirm“.', close: 'Schließen',
      learnTitle: 'Lernen', now: s => `Jetzt: ${s}`, levelTest: 'Einstufungstest', levelTestSub: 'In etwa 3 Minuten herausfinden, wo du anfängst', levelTestPick: 'Wähle eine Sprache',
      themeTitle: 'Darstellung', themeAuto: 'Automatisch', themeLight: 'Hell', themeDark: 'Dunkel', themeNote: '„Automatisch“ folgt der Einstellung dieses Geräts.',
      meTitle: 'Ich', streakNow: 'Aktuelle Serie', days: n => (n === 1 ? '1 Tag' : `${n} Tage`), bestStreak: s => `Rekord: ${s}`,
      freezes: 'Serienschutz', freezeHave: (n, m) => `${n} von ${m}`,
      freezeNote: 'Für je 7 Tage in Folge mit erreichtem Ziel bekommst du einen (höchstens 2). Ein verpasster Tag verbraucht automatisch einen, so setzt ein schlechter Tag deine Serie nicht zurück.',
      totals: 'Bisher', totalCards: 'Karten geübt', totalMastered: 'gelernt', totalDays: 'Tage geübt',
      goalSet: 'Tagesziel', goalSetNote: 'Jede Karte, die du beim Üben, Wiederholen und in den Schrift-Studios beantwortest, zählt. Arcade-Noten zählen nicht.',
      appTitle: 'App', aboutTitle: 'Über Toybox', privacy: 'Datenschutz', credits: 'Quellen',
      deviceNote: 'Alles, was du hier tust, bleibt auf diesem Gerät; nichts wird irgendwohin gesendet.',
      momentTitle: 'Tagesziel erreicht', momentFreeze: 'Du hast einen Serienschutz verdient', reviewTitle: 'Wiederholen'
    },
    'zh-Hans': {
      wlTitle: n => `要学的词：${n} 个`, wlGo: n => `学这 ${n} 个`, wlDrop: '我认识（移除）',
      wlHint: '在 EASY 中答错的词。已经认识的，点 × 移除。', wlFrom: n => `街机里答错的 ${n} 个词`, wlBack: '回到关卡',
      tabs: { today: '今天', learn: '学习', review: '复习', arcade: '街机', me: '我的' }, tabsLabel: '主菜单',
      due: n => `今天要复习 ${n} 张`,
      streak: n => `连续 ${n} 天`,
      goalTitle: '今日目标', goalMore: n => `还差 ${n} 张`, goalMet: '目标达成', goalMetSub: '接下来的每一张都是额外收获。',
      unit: '张', ring: (n, g) => `今天 ${n}/${g} 张`, cards: n => `${n} 张`,
      goalAsk: '你的每日目标', goalAskSub: '每天练多少张卡片？选一个能坚持的数量，之后可以在“我的”里修改。',
      week: '本周', dayMet: '已达成', dayFrozen: '用了一张补签卡', dayToday: '今天',
      cont: '继续', startKicker: '开始', startTitle: '找到你的水平', startSub: '做 3 分钟的水平测试，或从第 1 步开始。',
      reviewDue: '今天要复习的卡片', reviewGo: '开始复习', reviewClear: '今天已复习完', reviewRest: '今天没有要复习的', reviewSoon: '掌握的内容从明天起会回到这里',
      arcadeBest: '最佳评级', arcadeAgain: '再来一局', arcadeNew: '跟着节拍玩单词', arcadePlay: '开始玩',
      myCourses: '我的课程', notStarted: '还没开始',
      install: '想保住进度，就把 Toybox 添加到主屏幕：点“分享”，再点“添加到主屏幕”。', close: '关闭',
      learnTitle: '学习', now: s => `当前：${s}`, levelTest: '水平测试', levelTestSub: '大约 3 分钟，找到适合你的起点', levelTestPick: '选择语言',
      themeTitle: '外观', themeAuto: '自动', themeLight: '浅色', themeDark: '深色', themeNote: '“自动”跟随这台设备的设置。',
      meTitle: '我的', streakNow: '当前连续', days: n => `${n} 天`, bestStreak: s => `最长：${s}`,
      freezes: '补签卡', freezeHave: (n, m) => `${n}/${m} 张`,
      freezeNote: '每连续 7 天达成目标就得到一张（最多 2 张）。漏掉一天时会自动用掉一张，所以偶尔一天没练，连续记录也不会清零。',
      totals: '累计', totalCards: '练过的卡片', totalMastered: '已掌握', totalDays: '练习天数',
      goalSet: '每日目标', goalSetNote: '在练习、复习和文字工作室里答的每张卡片都算，街机的音符不算。',
      appTitle: '应用', aboutTitle: '关于', privacy: '隐私', credits: '致谢',
      deviceNote: '你在这里的一切都只保存在这台设备上，不会发送到任何地方。',
      momentTitle: '今日目标达成', momentFreeze: '获得一张补签卡', reviewTitle: '复习'
    },
    ja: {
      wlTitle: n => `覚える単語：${n}語`, wlGo: n => `この${n}語を覚える`, wlDrop: '知っている（外す）',
      wlHint: 'EASYで間違えた単語です。知っている単語は × で外せます。', wlFrom: n => `アーケードで間違えた${n}語`, wlBack: 'ステージに戻る',
      tabs: { today: '今日', learn: '学ぶ', review: '復習', arcade: 'アーケード', me: 'マイページ' }, tabsLabel: 'メインメニュー',
      due: n => `今日の復習 ${n}枚`,
      streak: n => `${n}日連続`,
      goalTitle: '今日の目標', goalMore: n => `あと${n}枚`, goalMet: '目標達成', goalMetSub: 'ここからの1枚はボーナスです。',
      unit: '枚', ring: (n, g) => `今日 ${n}/${g}枚`, cards: n => `${n}枚`,
      goalAsk: '1日の目標', goalAskSub: '1日に何枚やりますか？続けられる数を選びましょう。マイページでいつでも変えられます。',
      week: '今週', dayMet: '達成', dayFrozen: '連続記録の保護を使用', dayToday: '今日',
      cont: '続ける', startKicker: 'スタート', startTitle: '自分のレベルを知る', startSub: '3分のレベルテストか、ステップ1から始めましょう。',
      reviewDue: '今日復習するカード', reviewGo: '復習を始める', reviewClear: '今日の復習は完了', reviewRest: '今日の復習はありません', reviewSoon: '覚えたものは明日からここに戻ってきます',
      arcadeBest: '最高ランク', arcadeAgain: 'もう1回', arcadeNew: '単語をリズムに乗せて', arcadePlay: 'プレイ',
      myCourses: 'マイコース', notStarted: 'まだ始めていません',
      install: '進み具合を残すには、Toyboxをホーム画面に追加しましょう。共有をタップして「ホーム画面に追加」を選びます。', close: '閉じる',
      learnTitle: '学ぶ', now: s => `いま：${s}`, levelTest: 'レベルテスト', levelTestSub: '約3分で、どこから始めるかがわかります', levelTestPick: '言語を選ぶ',
      themeTitle: '外観', themeAuto: '自動', themeLight: 'ライト', themeDark: 'ダーク', themeNote: '「自動」はこの端末の設定に合わせます。',
      meTitle: 'マイページ', streakNow: '連続記録', days: n => `${n}日`, bestStreak: s => `最長：${s}`,
      freezes: '連続記録の保護', freezeHave: (n, m) => `${n}/${m}枚`,
      freezeNote: '目標を7日続けて達成するごとに1枚もらえます（最大2枚）。できなかった日には自動で1枚使われるので、1日休んでも連続記録は途切れません。',
      totals: 'これまで', totalCards: '練習したカード', totalMastered: '覚えた', totalDays: '練習した日',
      goalSet: '1日の目標', goalSetNote: '練習・復習・文字スタジオで答えたカードがすべて数えられます。アーケードのノーツは数えません。',
      appTitle: 'アプリ', aboutTitle: 'Toyboxについて', privacy: 'プライバシー', credits: 'クレジット',
      deviceNote: 'ここでの記録はすべてこの端末の中だけに保存され、どこにも送られません。',
      momentTitle: '今日の目標達成', momentFreeze: '連続記録の保護を1枚もらいました', reviewTitle: '復習'
    },
    ko: {
      wlTitle: n => `배울 단어 ${n}개`, wlGo: n => `이 ${n}개만 배우기`, wlDrop: '아는 단어예요 (빼기)',
      wlHint: 'EASY에서 틀린 단어예요. 이미 아는 단어는 ×로 빼세요.', wlFrom: n => `아케이드에서 틀린 단어 ${n}개`, wlBack: '스테이지로 돌아가기',
      tabs: { today: '오늘', learn: '배우기', review: '복습', arcade: '아케이드', me: '나' }, tabsLabel: '메인 메뉴',
      due: n => `오늘 복습 ${n}개`,
      streak: n => `${n}일 연속`,
      goalTitle: '오늘의 목표', goalMore: n => `${n}장만 더!`, goalMet: '목표 달성', goalMetSub: '이제부터는 모두 보너스예요.',
      unit: '장', ring: (n, g) => `오늘 ${n}/${g}장`, cards: n => `${n}장`,
      goalAsk: '하루 목표', goalAskSub: '하루에 몇 장 할까요? 꾸준히 할 수 있는 만큼 고르세요. ‘나’에서 언제든 바꿀 수 있어요.',
      week: '이번 주', dayMet: '달성', dayFrozen: '연속 기록 보호권 사용', dayToday: '오늘',
      cont: '이어하기', startKicker: '시작', startTitle: '내 레벨 찾기', startSub: '3분 레벨 테스트를 하거나 1단계부터 시작하세요.',
      reviewDue: '오늘 복습할 카드', reviewGo: '복습 시작', reviewClear: '오늘 복습 완료', reviewRest: '오늘은 복습할 게 없어요', reviewSoon: '외운 것은 내일부터 여기로 돌아와요',
      arcadeBest: '최고 기록', arcadeAgain: '한 판 더', arcadeNew: '단어를 리듬에 맞춰', arcadePlay: '플레이',
      myCourses: '내 과정', notStarted: '아직 시작 전',
      install: '진행 기록을 지키려면 Toybox를 홈 화면에 추가하세요. 공유를 누른 뒤 ‘홈 화면에 추가’를 고르면 돼요.', close: '닫기',
      learnTitle: '배우기', now: s => `지금 ${s}`, levelTest: '레벨 테스트', levelTestSub: '3분이면 어디서 시작할지 알 수 있어요', levelTestPick: '언어 고르기',
      themeTitle: '화면 모드', themeAuto: '자동', themeLight: '밝게', themeDark: '어둡게', themeNote: '‘자동’은 이 기기의 설정을 따릅니다.',
      meTitle: '나', streakNow: '연속 기록', days: n => `${n}일`, bestStreak: s => `최고: ${s}`,
      freezes: '연속 기록 보호권', freezeHave: (n, m) => `${n}/${m}개`,
      freezeNote: '7일 연속으로 목표를 달성할 때마다 1개를 받아요(최대 2개). 못 한 날에는 자동으로 1개가 쓰여서, 하루 쉬어도 연속 기록이 끊기지 않아요.',
      totals: '지금까지', totalCards: '연습한 카드', totalMastered: '외운 것', totalDays: '연습한 날',
      goalSet: '하루 목표', goalSetNote: '연습, 복습, 글자 스튜디오에서 답한 카드가 모두 들어가요. 아케이드 노트는 빼고요.',
      appTitle: '앱', aboutTitle: 'Toybox 소개', privacy: '개인정보', credits: '출처',
      deviceNote: '여기서 한 모든 것은 이 기기에만 저장되고 어디로도 보내지지 않아요.',
      momentTitle: '오늘의 목표 달성', momentFreeze: '연속 기록 보호권을 1개 받았어요', reviewTitle: '복습'
    }
  };
  // zh-Hant reads the zh-Hans texts (shared/hant.js converts them on the page); anything else falls back to English
  const text = lang => T[lang === 'zh-Hant' ? 'zh-Hans' : lang] || T[String(lang || '').split('-')[0]] || T.en;
  const pageLang = () => document.documentElement.lang || 'en';

  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  // ---------- Days: local calendar days as ISO 8601 dates; day numbers count whole days (no DST surprises) ----------
  const pad = n => String(n).padStart(2, '0');
  const isoOf = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const today = () => isoOf(new Date());
  const numOf = iso => Math.round(Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10)) / 86400000);
  const isoFromNum = n => new Date(n * 86400000).toISOString().slice(0, 10);
  const validDay = s => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s);

  // ---------- Daily goal ----------
  function read() {
    const d = store.get(DAILY_KEY);
    const out = { v: 1, goal: DEFAULT_GOAL, chosen: false, days: {}, shown: '', carry: null };
    if (!d || typeof d !== 'object') return out;
    if (GOALS.includes(d.goal)) out.goal = d.goal;
    out.chosen = !!d.chosen;
    if (d.days && typeof d.days === 'object') Object.entries(d.days).forEach(([k, v]) => {
      if (validDay(k) && Array.isArray(v) && v[0] >= 0) out.days[k] = [Math.round(v[0]), GOALS.includes(v[1]) ? v[1] : out.goal];
    });
    if (validDay(d.shown)) out.shown = d.shown;
    if (d.carry && validDay(d.carry.day)) out.carry = d.carry;
    return out;
  }
  // The streak worked out from the days: walks every calendar day from the first one recorded (or the carry) up to
  // the day before `until`; a met day adds to the streak and the run, 7 days in a run earn a freeze, a missed day
  // uses a freeze (the streak stays) or ends the streak
  function replay(d, until) {
    const c = d.carry || {};
    let streak = c.streak || 0, run = c.run || 0, freezes = c.freezes || 0, best = c.best || 0, total = c.total || 0, active = c.active || 0;
    const frozen = [], keys = Object.keys(d.days).sort();
    const start = d.carry ? numOf(d.carry.day) + 1 : keys.length ? numOf(keys[0]) : until;
    for (let n = start; n < until; n++) {
      const day = d.days[isoFromNum(n)];
      if (day) { total += day[0]; if (day[0] > 0) active++; }
      if (day && day[0] >= day[1]) {
        streak++; run++; best = Math.max(best, streak);
        if (run % FREEZE_RUN === 0) freezes = Math.min(FREEZE_MAX, freezes + 1);
      } else if (streak > 0 && freezes > 0) { freezes--; frozen.push(isoFromNum(n)); }
      else { streak = 0; run = 0; }
    }
    return { streak, run, freezes, best, total, active, frozen };
  }
  // Days older than KEEP_DAYS fold into the carry
  function trim(d) {
    const cut = numOf(today()) - KEEP_DAYS, old = Object.keys(d.days).filter(k => numOf(k) <= cut);
    if (!old.length) return d;
    const last = old.sort().pop();
    const s = replay(d, numOf(last) + 1);
    d.carry = { day: last, streak: s.streak, run: s.run, freezes: s.freezes, best: s.best, total: s.total, active: s.active };
    Object.keys(d.days).forEach(k => { if (numOf(k) <= numOf(last)) delete d.days[k]; });
    return d;
  }
  function streakInfo(d0) {
    const d = d0 || read(), t = today(), s = replay(d, numOf(t));
    const day = d.days[t] || [0, d.goal], met = day[0] >= d.goal;
    // Today counts once its goal is met; until then the streak so far stands
    const days = s.streak + (met ? 1 : 0), run = s.run + (met ? 1 : 0);
    const earned = met && run % FREEZE_RUN === 0 && s.freezes < FREEZE_MAX;
    return { days, best: Math.max(s.best, days), freezes: earned ? s.freezes + 1 : s.freezes, max: FREEZE_MAX, frozen: s.frozen, met, earnedToday: earned,
      total: s.total + day[0], active: s.active + (day[0] > 0 ? 1 : 0) };
  }
  function todayInfo() {
    const d = read(), n = (d.days[today()] || [0])[0];
    return { n, goal: d.goal, met: n >= d.goal, left: Math.max(0, d.goal - n), chosen: d.chosen };
  }
  // The current week, Monday first (ISO 8601), with what happened on each day
  function week() {
    const d = read(), t = numOf(today()), info = streakInfo(d), frozen = new Set(info.frozen);
    const dow = (new Date().getDay() + 6) % 7; // Monday 0 … Sunday 6
    return Array.from({ length: 7 }, (_, i) => {
      const n = t - dow + i, iso = isoFromNum(n), day = d.days[iso];
      const goal = n === t ? d.goal : day ? day[1] : d.goal;
      return { iso, n: day ? day[0] : 0, met: !!day && day[0] >= goal, frozen: frozen.has(iso), today: n === t, future: n > t };
    });
  }
  function setGoal(g) {
    if (!GOALS.includes(g)) return;
    const d = read(), t = today();
    d.goal = g; d.chosen = true;
    if (d.days[t]) d.days[t][1] = g;
    store.set(DAILY_KEY, d);
  }
  // One answered card (or n). Shows the goal moment the first time today's goal is met
  function count(n, opts) {
    const d = trim(read()), t = today();
    const day = d.days[t] || [0, d.goal], before = day[0];
    day[0] = before + (n || 1); day[1] = d.goal;
    d.days[t] = day;
    const crossed = before < d.goal && day[0] >= d.goal && d.shown !== t;
    if (crossed) d.shown = t;
    store.set(DAILY_KEY, d);
    if (crossed && !(opts && opts.quiet)) setTimeout(() => moment(opts || {}), (opts && opts.delay) || 650);
    return { n: day[0], goal: d.goal, crossed };
  }

  // ---------- Continue: the part opened last ----------
  const COURSE_OF = { zh: 'chinese', ja: 'japanese', hiragana: 'japanese', ko: 'korean', hangul: 'korean', en: 'english', fr: 'french', es: 'spanish', acca: 'acca' };
  const courseOfKey = k => COURSE_OF[String(k).split('-')[0]] || null;
  const relUrl = () => (location.href.startsWith(ROOT) ? location.href.slice(ROOT.length).split('#')[0] : '');
  function opened(key, total) {
    if (!key) return;
    const was = store.get(LAST_KEY);
    const rec = { v: 1, key, url: relUrl(), course: courseOfKey(key), at: new Date().toISOString() };
    if (total > 0) rec.total = total;
    // The same part again keeps its name until the app gives it anew
    if (was && was.key === key && was.title && typeof was.title === 'object') rec.title = was.title;
    store.set(LAST_KEY, rec);
    try { localStorage.setItem('toybox-recent', key); } catch (e) {}
  }
  function last() {
    const r = store.get(LAST_KEY);
    if (r && typeof r.key === 'string') return r;
    // Before this record existed the apps kept only the key practised last
    let k = null; try { k = localStorage.getItem('toybox-recent'); } catch (e) {}
    return k ? { v: 1, key: k, url: '', course: courseOfKey(k), at: '' } : null;
  }
  // The name of the part opened last, in every language ({ en, de, … }; {} for a part without one), from the app's data
  function named(key, title) {
    const r = store.get(LAST_KEY);
    if (!r || r.key !== key || !title || typeof title !== 'object' || Array.isArray(title)) return;
    const t = {};
    Object.keys(title).forEach(k => { if (typeof title[k] === 'string') t[k] = title[k]; });
    if (JSON.stringify(r.title) === JSON.stringify(t)) return;
    r.title = t;
    store.set(LAST_KEY, r);
  }
  // A card answered in a study app: counts toward the goal and keeps its part as the one to continue
  function answered(key, opts) {
    const r = store.get(LAST_KEY);
    if (key && (!r || r.key !== key)) opened(key);
    else if (r) { r.at = new Date().toISOString(); store.set(LAST_KEY, r); }
    return count(1, opts);
  }

  // ---------- Review badge: what today's review sets hold, in the courses shown ----------
  function dueToday(courseOf) {
    const R = window.ToyboxReview;
    if (!R) return null;
    let hid = store.get(HIDE_KEY); if (!Array.isArray(hid)) hid = [];
    const of = courseOf || (id => courseOfKey(id));
    const by = {};
    R.ids().forEach(id => { const c = of(id.slice(0, id.indexOf('|'))); if (c && !hid.includes(c)) by[c] = true; });
    return Object.keys(by).reduce((sum, c) => sum + R.todayCount(id => of(id.slice(0, id.indexOf('|'))) === c, c), 0);
  }

  // ---------- Visits (for the install hint): a visit is an opening of Today after 30 minutes or more away ----------
  function visit() {
    const s = store.get(SHELL_KEY) || {}, now = Date.now();
    if (!s.last || now - s.last > 30 * 60000) s.visits = (s.visits || 0) + 1;
    s.last = now;
    store.set(SHELL_KEY, s);
    return s.visits;
  }

  // ---------- Tab bar ----------
  const ICONS = {
    today: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/>',
    learn: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20"/>',
    review: '<path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v5h-5"/>',
    arcade: '<rect x="2.5" y="7" width="19" height="11" rx="5.5"/><path d="M7.5 10.5v4M5.5 12.5h4"/><circle cx="16" cy="11.5" r="1" fill="currentColor"/><circle cx="18" cy="13.8" r="1" fill="currentColor"/>',
    me: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>'
  };
  const HREF = { today: '', learn: 'learn/', review: 'review/', arcade: 'arcade/', me: 'me/' };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  function tabsHtml(active, opts) {
    const L = text(opts.lang || pageLang()), due = opts.due;
    return Object.keys(HREF).map(k => {
      const badge = k === 'review' && due > 0 ? `<b class="tab-badge" aria-hidden="true">${due > 99 ? '99+' : due}</b>` : '';
      const label = k === 'review' && due > 0 ? `${L.tabs[k]} (${L.due(due)})` : L.tabs[k];
      return `<a class="tab${k === active ? ' on' : ''}" href="${ROOT}${HREF[k]}"${k === active ? ' aria-current="page"' : ''}${label !== L.tabs[k] ? ` aria-label="${esc(label)}"` : ''}>`
        + `<span class="tab-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k]}</svg>${badge}</span>`
        + `<span class="tab-label">${esc(L.tabs[k])}</span></a>`;
    }).join('');
  }
  // Puts the tab bar at the end of <body> (or updates it): active is today, learn, review, arcade or me
  // ---------- Pull to refresh (browsing pages, owner 2026-11-20) ----------
  // An app opened from the home screen has no browser to reload it, and the service worker serves a kept page first,
  // so a new version used to need the app closed and opened again. Pulling down at the top of a page with the tab bar
  // fetches the page afresh, keeps it, and reloads: the new version shows at once (its ?v= files come with it)
  let pullBound = false;
  function bindPull() {
    if (pullBound || !('ontouchstart' in window)) return;
    pullBound = true;
    const PULL = 70;
    let y0 = -1, dy = 0, busy = false;
    const ind = document.createElement('div');
    ind.setAttribute('aria-hidden', 'true');
    ind.style.cssText = 'position:fixed;left:50%;top:0;z-index:60;width:40px;height:40px;margin-left:-20px;border-radius:50%;background:var(--surface,#fffdf9);color:var(--text,#1d1b18);box-shadow:0 4px 14px rgba(0,0,0,.14);display:grid;place-items:center;transform:translateY(-60px);opacity:0;pointer-events:none';
    ind.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4v5h-5"/></svg>';
    document.body.appendChild(ind);
    const set = (d, t) => { const p = Math.min(1, d / PULL); ind.style.transition = t ? 'transform .2s, opacity .2s' : 'none'; ind.style.opacity = String(p); ind.style.transform = `translateY(${Math.min(d, PULL + 20) - 50}px) rotate(${p * 270}deg)`; };
    const blocked = () => document.body.classList.contains('fit') || window.scrollY > 0 || document.querySelector('dialog[open], .sheet.open');
    document.addEventListener('touchstart', e => { if (busy || blocked() || e.touches.length !== 1) { y0 = -1; return; } y0 = e.touches[0].clientY; dy = 0; }, { passive: true });
    document.addEventListener('touchmove', e => {
      if (y0 < 0 || busy) return;
      if (window.scrollY > 0) { y0 = -1; set(0, true); return; }
      dy = Math.max(0, (e.touches[0].clientY - y0) * 0.5);
      if (dy > 4) set(dy, false);
    }, { passive: true });
    document.addEventListener('touchend', () => {
      if (y0 < 0 || busy) return;
      y0 = -1;
      if (dy < PULL) { set(0, true); return; }
      busy = true; set(PULL, true);
      ind.firstChild.style.animation = 'none';
      let turn = 0; const spin = setInterval(() => { turn += 30; ind.style.transform = `translateY(${PULL - 30}px) rotate(${turn}deg)`; }, 40);
      const go = () => { clearInterval(spin); location.reload(); };
      // The page's own address afresh past the service worker's kept copy (a query it has never seen), then kept
      // under the real address so the reload gets it
      // (kept under the page's path, as sw.js keeps pages)
      const url = location.origin + location.pathname;
      const fresh = url + '?_fresh=' + Date.now();
      Promise.race([
        fetch(fresh, { cache: 'no-store' }).then(res => (res.ok && window.caches ? caches.open('toybox-v1').then(c => c.put(url, res).then(() => c.delete(fresh))) : null)),
        new Promise(r => setTimeout(r, 5000))
      ]).catch(() => {}).then(go);
    }, { passive: true });
  }
  // ---------- What is fixed stays on the screen (owner's phone, 2026-11-20: the tab bar rode up in mid-screen) ----------
  // position: fixed hangs on the layout viewport, and iOS can leave that behind the screen: on iOS 26 the visual
  // viewport's offset is not always put back after the keyboard goes (Apple Developer Forums thread 800125, WebKit
  // bug 297779), and then everything fixed rides up with the page (the tab bar in mid-screen, the cover of the
  // status bar gone). visualViewport.offsetTop is that distance. With no zoom and nothing being typed it should be
  // 0, so when it stays above 0 the bar and the cover are moved down by it (--tb-dy). It has to stay for HOLD first:
  // a little longer than the keyboard's own slide (0.25 s in UIKit), so a keyboard on its way out is not taken for
  // the fault. While all is well nothing is set at all. Not reproduced off the phone: the rule follows the geometry
  let pinBound = false;
  function bindPin() {
    const vv = window.visualViewport;
    if (pinBound || !vv) return;
    pinBound = true;
    const HOLD = 300;
    const editing = () => { const a = document.activeElement; return !!a && (a.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)); };
    const off = () => (Math.abs((vv.scale || 1) - 1) < 0.01 && !editing() ? Math.round(vv.offsetTop || 0) : 0);
    let since = 0, on = false, styled = false, last = 0, raf = 0;
    const put = dy => {
      if (dy === last) return;
      last = dy;
      if (dy && !styled) {
        styled = true;
        const st = document.createElement('style');
        st.textContent = '.tabbar, body:not(:has(.bar, .topbar))::before { translate: 0 var(--tb-dy, 0px); }';
        document.head.appendChild(st);
      }
      if (dy) document.documentElement.style.setProperty('--tb-dy', dy + 'px'); else document.documentElement.style.removeProperty('--tb-dy');
    };
    const ask = () => { if (!raf) raf = requestAnimationFrame(check); };
    function check() {
      raf = 0;
      const dy = off();
      if (dy <= 1) { since = 0; on = false; put(0); return; }
      if (!on) {
        if (!since) since = Date.now();
        if (Date.now() - since < HOLD) { setTimeout(ask, HOLD); return; }
        on = true;
      }
      put(dy);
    }
    vv.addEventListener('scroll', ask); vv.addEventListener('resize', ask);
    window.addEventListener('scroll', ask, { passive: true }); window.addEventListener('pageshow', ask);
    document.addEventListener('focusout', () => setTimeout(ask, 0)); document.addEventListener('visibilitychange', ask);
    ask();
  }
  function mountTabs(active, opts) {
    bindPull();
    bindPin();
    opts = opts || {};
    let nav = document.getElementById('tabbar');
    if (!nav) {
      nav = document.createElement('nav');
      nav.id = 'tabbar';
      document.body.appendChild(nav);
    }
    nav.className = 'tabbar' + (opts.dark ? ' dark' : '') + (nav.classList.contains('tb-live') ? ' tb-live' : '');
    nav.setAttribute('aria-label', text(opts.lang || pageLang()).tabsLabel);
    if (opts.due === undefined) opts.due = dueToday(opts.courseOf);
    // An update touches only what changed, so the tab under the finger (or the keyboard) stays the same element and
    // the highlight moves in the same frame as the page
    const html = tabsHtml(active, opts), old = nav.querySelectorAll('a.tab');
    const fresh = document.createElement('div');
    fresh.innerHTML = html;
    // Compared with what was written last time, not with the live markup: on zh-Hant shared/hant.js converts the
    // labels in place, and rewriting a label under the finger would leave the tab looking pressed
    const src = [...fresh.children].map(a => [a.outerHTML, a.innerHTML]);
    if (old.length && old.length === src.length && nav.tbSrc) {
      [...fresh.children].forEach((a, i) => {
        const was = old[i];
        was.classList.remove('press');
        if (nav.tbSrc[i][0] === src[i][0]) return;
        ['class', 'href', 'aria-current', 'aria-label'].forEach(k => { if (a.hasAttribute(k)) was.setAttribute(k, a.getAttribute(k)); else was.removeAttribute(k); });
        if (nav.tbSrc[i][1] !== src[i][1]) was.innerHTML = src[i][1];
      });
    } else nav.innerHTML = html;
    nav.tbSrc = src;
    document.body.classList.add('has-tabbar');
    // The highlight pill: under the open tab. On a fresh page it starts where the last page left it (the tab the
    // learner came from) and glides over, so a tab that loads a page moves the same way as one drawn in place
    let pill = nav.querySelector('.tab-pill');
    if (!pill) { pill = document.createElement('span'); pill.className = 'tab-pill'; pill.setAttribute('aria-hidden', 'true'); nav.appendChild(pill); }
    const at = [...nav.querySelectorAll('a.tab')].findIndex(a => a.classList.contains('on'));
    const place = i => { pill.hidden = i < 0; if (i >= 0) pill.style.setProperty('--i', i); };
    if (!nav.tbPlaced) {
      nav.tbPlaced = true;
      let from = -1;
      // Only when a tap on a tab loaded this page a moment ago (the arcade); any other way of opening a page shows
      // the pill in its place at once
      try { const m = /^(\d),(\d+)$/.exec(sessionStorage.getItem('toybox-tab') || ''); sessionStorage.removeItem('toybox-tab'); if (m && Date.now() - m[2] < 4000) from = +m[1]; } catch (err) {}
      if (!(from >= 0 && from < 5) || from === at || at < 0) from = -1;
      nav.addEventListener('click', e => {
        const a = e.target.closest && e.target.closest('a.tab');
        if (a && nav.tbAt >= 0) { try { sessionStorage.setItem('toybox-tab', nav.tbAt + ',' + Date.now()); } catch (err) {} }
      }, true);
      place(from >= 0 ? from : at);
      // Moves and pops only after the first placing, so nothing stirs just because a page was opened
      requestAnimationFrame(() => requestAnimationFrame(() => { nav.classList.add('tb-live'); if (from >= 0) place(at); }));
    } else place(at);
    // The icon pops only when the open tab changes under the learner's eyes, never because a page was opened
    const tabEls = nav.querySelectorAll('a.tab');
    tabEls.forEach((a, i) => a.classList.toggle('pop', i === at && nav.tbAt !== undefined && nav.tbAt !== at));
    nav.tbAt = at;
    if (nav.tbMark) nav.tbMark();
    if (!nav.dataset.fast) {
      nav.dataset.fast = '1';
      // Under the finger the icon only presses in; the highlight moves together with the page (one moment, not two).
      // The switch itself waits for the click (finger up, as in a native tab bar): a touch that starts on the bar may
      // still become a swipe (iPhone's Home gesture starts here) or a long press, and keyboards and screen readers
      // only send the click
      const lift = () => nav.querySelectorAll('a.tab.press').forEach(x => x.classList.remove('press'));
      nav.addEventListener('pointerdown', e => {
        const a = e.target.closest && e.target.closest('a.tab');
        lift();
        if (a && !a.classList.contains('on')) a.classList.add('press');
      });
      ['pointerup', 'pointercancel', 'pointerleave'].forEach(t => nav.addEventListener(t, () => setTimeout(lift, 120)));
      // Keeps every tab page on the device (sw.js caches what is fetched), and the files this page itself loaded
      // before the service worker took it over (the very first visit), so each tab's address opens without the
      // network, also after a reload on an address reached by switching in place. Only what is not kept yet, a
      // moment after the page has loaded, so it never competes with the first paint
      const keep = url => { try { caches.match(url).then(hit => { if (!hit) fetch(url, { credentials: 'same-origin' }).catch(() => {}); }).catch(() => {}); } catch (err) {} };
      const warm = () => {
        nav.querySelectorAll('a.tab').forEach(a => keep(a.href));
        try { performance.getEntriesByType('resource').forEach(r => { if (r.name.startsWith(ROOT) && !/\/sw\.js/.test(r.name)) keep(r.name); }); } catch (err) {}
      };
      const later = () => setTimeout(() => (window.requestIdleCallback || (f => f()))(warm, { timeout: 3000 }), 1000);
      if (navigator.serviceWorker && window.caches) {
        const ready = () => { if (document.readyState === 'complete') later(); else window.addEventListener('load', later, { once: true }); };
        // On the very first visit the service worker takes the page over a moment after it has loaded
        if (navigator.serviceWorker.controller) ready(); else navigator.serviceWorker.addEventListener('controllerchange', ready, { once: true });
      }
      // Back to the real state when the page comes back from the back/forward cache
      window.addEventListener('pageshow', ev => { if (ev.persisted) nav.querySelectorAll('a.tab').forEach(x => { x.classList.remove('press'); x.classList.toggle('on', x.hasAttribute('aria-current')); }); });
    }
    // No slide between tabs: a tap opens the tab at once (the owner tried a finger swipe and a tap slide and wanted
    // neither, 2026-11-13). SLIDE_TABS switches the slide below back on.
    if (SLIDE_TABS && !nav.tbSwipe) { nav.tbSwipe = true; swipeTabs(nav, opts.swipe || (active === 'arcade' ? { view: () => document.getElementById('lobby') } : null)); }
    return nav;
  }

  // ---------- Sliding between tabs ----------
  // A tap on a tab slides the page out and the tapped tab's page in from its side of the bar (left or right by the
  // order of the tabs), in one short move; the highlight changes as the move starts. There is no finger swipe: on the
  // web it fights the browser's own scrolling and back gesture (tried and removed 2026-11-13).
  // - The page gives: view() the element that moves, active() the tab shown (null: no slide now), peek(tab) the
  //   target's picture (a .tb-peek layer with real content; none: a plain stand-in with the tab's name) and
  //   go(tab), which draws the tab in place and returns true, or returns false to have its page loaded.
  // - Reduced motion, a key press or a second tap during the move: no slide, the tab just opens.
  const ORDER = Object.keys(HREF), SLIDE_TABS = false;
  function swipeTabs(nav, o) {
    if (!o) return;
    const MS = 220, EASE = 'cubic-bezier(0.22, 0.9, 0.28, 1)';
    const activeNow = () => {
      if (o.active) return o.active();
      const cur = nav.querySelector('a.tab[aria-current]');
      return cur ? ORDER[[...nav.children].indexOf(cur)] : null;
    };
    let g = null, busy = false;
    const stand = {};
    const shown = () => !nav.hidden && getComputedStyle(nav).display !== 'none';
    // The stand-in for a tab whose page has to be loaded: its background, its name where the heading will be, and
    // a few quiet blocks
    const standIn = tab => {
      if (stand[tab]) return stand[tab];
      const el = document.createElement('div');
      el.className = 'tb-peek tb-stand' + (tab === 'arcade' ? ' dark' : '');
      el.setAttribute('aria-hidden', 'true');
      el.innerHTML = `<div class="tb-stand-top"><b>${esc(text(pageLang()).tabs[tab])}</b></div><div class="tb-stand-body"><i></i><i></i><i></i></div>`;
      document.body.appendChild(el);
      return (stand[tab] = el);
    };
    const peekOf = tab => (o.peek && o.peek(tab)) || standIn(tab);
    const light = tab => nav.querySelectorAll('a.tab').forEach((a, i) => a.classList.toggle('on', ORDER[i] === tab));
    const put = (el, x) => { el.style.transform = `translate3d(${x}px,0,0)`; };
    const rest = () => {
      if (g && g.view) { g.view.style.transform = ''; g.view.style.transition = ''; g.view.style.willChange = ''; }
      document.querySelectorAll('.tb-peek').forEach(el => { el.style.visibility = ''; el.style.transform = ''; el.style.transition = ''; });
      g = null; busy = false;
    };
    // Slides to a tab; false when it did not (the caller opens the tab the plain way)
    const slide = to => {
      if (busy) return true;
      const view = o.view(), from = shown() && view ? activeNow() : null;
      if (!from || from === to || ORDER.indexOf(to) < 0 || calm()) return false;
      const dir = ORDER.indexOf(to) > ORDER.indexOf(from) ? 1 : -1, w = document.documentElement.clientWidth, peek = peekOf(to);
      busy = true; g = { view };
      light(to);
      put(peek, dir * w); peek.style.visibility = 'visible';
      view.style.willChange = 'transform';
      void peek.offsetWidth; // the start position is taken before the move begins
      const t = `transform ${MS}ms ${EASE}`;
      view.style.transition = t; peek.style.transition = t;
      put(view, -dir * w); put(peek, 0);
      let over = false;
      const end = ev => {
        if (over || (ev && ev.target !== view)) return;
        over = true; view.removeEventListener('transitionend', end);
        if (o.go && o.go(to)) { rest(); return; }
        // Its page is loaded now; the stand-in stays on the screen until that page shows
        busy = false; g = null;
        location.href = ROOT + HREF[to];
      };
      view.addEventListener('transitionend', end);
      setTimeout(end, MS + 80);
      return true;
    };
    nav.addEventListener('click', e => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.detail === 0) return;
      const a = e.target.closest && e.target.closest('a.tab'), i = a ? [...nav.children].indexOf(a) : -1;
      if (i >= 0 && slide(ORDER[i])) e.preventDefault();
    });
    // A page the browser brings back (back after a swipe that loaded another page) is put straight again
    window.addEventListener('pageshow', ev => {
      if (!ev.persisted) return;
      const v = o.view(); if (v) { v.style.transform = ''; v.style.transition = ''; v.style.willChange = ''; }
      g = null; rest();
      nav.querySelectorAll('a.tab').forEach(x => x.classList.toggle('on', x.hasAttribute('aria-current')));
    });
  }

  // ---------- The goal moment: once a day, calm (a ring that closes, a soft chime), no confetti ----------
  const calm = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function moment(opts) {
    const L = text(pageLang()), info = streakInfo(), t = todayInfo();
    const old = document.getElementById('tb-goal'); if (old) old.remove();
    const el = document.createElement('div');
    el.id = 'tb-goal'; el.setAttribute('role', 'status');
    const still = calm();
    el.style.cssText = 'position:fixed;left:50%;top:calc(12px + env(safe-area-inset-top));z-index:80;display:flex;align-items:center;gap:12px;'
      + 'width:max-content;max-width:calc(100vw - 32px);padding:12px 18px 12px 12px;border-radius:var(--r-card,20px);background:var(--surface,#fffdf9);color:var(--text,#1d1b18);'
      + 'box-shadow:var(--shadow-2,0 0 0 1px rgba(40,30,20,.08),0 14px 34px -12px rgba(40,30,20,.35));font-family:inherit;cursor:pointer;'
      + `transform:translate(-50%,${still ? '0' : '-16px'});opacity:0;transition:opacity .3s,transform .45s cubic-bezier(.2,.9,.3,1.2);`;
    const C = 2 * Math.PI * 20;
    el.innerHTML = `<svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true" style="flex:none">
        <circle cx="24" cy="24" r="20" fill="none" stroke="#e8e2d6" stroke-width="5" style="stroke:var(--surface-2,#e8e2d6)"/>
        <circle cx="24" cy="24" r="20" fill="none" stroke="#1f8a5b" stroke-width="5" stroke-linecap="round" transform="rotate(-90 24 24)"
          stroke-dasharray="${C}" stroke-dashoffset="${still ? 0 : C * 0.12}" style="stroke:var(--good,#1f8a5b);transition:stroke-dashoffset .7s cubic-bezier(.3,.8,.3,1) .25s"/>
        <path d="M16.5 24.5l5 5 10-11" fill="none" stroke="#1f8a5b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"
          stroke-dasharray="26" stroke-dashoffset="${still ? 0 : 26}" style="stroke:var(--good,#1f8a5b);transition:stroke-dashoffset .35s ease-out .85s"/></svg>
      <span style="display:grid;gap:2px;min-width:0"><b style="font-size:16px;font-weight:800;letter-spacing:-.01em">${esc(L.momentTitle)}</b>
      <span style="font-size:13px;color:var(--text-2,#6b665d);font-weight:600;font-variant-numeric:tabular-nums;word-break:keep-all;overflow-wrap:anywhere">${esc(L.cards(t.n))} · ${esc(L.streak(info.days))}${info.earnedToday ? ` · ${esc(L.momentFreeze)}` : ''}</span></span>`;
    document.body.appendChild(el);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      el.style.opacity = '1'; el.style.transform = 'translate(-50%,0)';
      el.querySelectorAll('circle[stroke-dasharray],path[stroke-dasharray]').forEach(x => { x.style.strokeDashoffset = '0'; });
    }));
    // A soft rising chime where the app's sound is on (shared/cafe.js)
    if (opts.sound && window.ToyboxCafe && ToyboxCafe.marimba) setTimeout(() => { try { ToyboxCafe.marimba([523.25, 659.25, 783.99, 1046.5], 0.11, 0.2); } catch (e) {} }, 300);
    if (!still && navigator.vibrate) { try { navigator.vibrate(18); } catch (e) {} }
    const close = () => { el.style.opacity = '0'; el.style.transform = `translate(-50%,${still ? '0' : '-10px'})`; setTimeout(() => el.remove(), 350); };
    el.addEventListener('click', close);
    setTimeout(close, 3600);
  }

  // ---------- No page transition ----------
  // The tab pages still carry the opt-in for cross-document view transitions in their <head>
  // (@view-transition { navigation: auto; }), from when a tab tap crossfaded. Tabs now switch in place with no fade,
  // and the taps that still load a page (the arcade, a course) should feel the same, so every transition is skipped
  // here, on the page that is left and on the one that opens: measured, the new page shows about 40 ms sooner and is
  // whole and takes taps about 150 ms sooner than with the 120 ms crossfade. The opt-in can go from the pages.
  const quiet = vt => { ['ready', 'finished', 'updateCallbackDone'].forEach(k => { if (vt[k] && vt[k].catch) vt[k].catch(() => {}); }); };
  ['pageswap', 'pagereveal'].forEach(t => window.addEventListener(t, e => {
    const vt = e.viewTransition;
    if (vt) { quiet(vt); try { vt.skipTransition(); } catch (err) {} }
  }));

  // ---------- Backups (the home page's code and file carry the daily record) ----------
  function exportData() {
    const d = read();
    return Object.keys(d.days).length || d.chosen || d.carry ? d : null;
  }
  // Merging keeps the higher count of each day; the goal chosen here stays unless none was chosen yet
  function importData(x) {
    if (!x || typeof x !== 'object' || !x.days || typeof x.days !== 'object') return false;
    const d = read();
    Object.entries(x.days).forEach(([k, v]) => {
      if (!validDay(k) || !Array.isArray(v) || !(v[0] >= 0)) return;
      const g = GOALS.includes(v[1]) ? v[1] : d.goal, mine = d.days[k];
      if (!mine || v[0] > mine[0]) d.days[k] = [Math.round(v[0]), g];
    });
    if (!d.chosen && x.chosen && GOALS.includes(x.goal)) { d.goal = x.goal; d.chosen = true; }
    if (x.carry && validDay(x.carry.day) && (!d.carry || (x.carry.best || 0) > (d.carry.best || 0))) d.carry = x.carry;
    store.set(DAILY_KEY, trim(d));
    return true;
  }

  // Words only (owner, 2026-11-14): the app is for learning many words fast and bringing them back fast in the
  // arcade; grammar, conversation, example-sentence practice, reading and typing parts are switched off. They are
  // hidden, not deleted: the catalog (shared/toybox.js) leaves these kinds of part out, so they are gone from
  // course and level pages, progress, Continue and the review counts, and the study apps do not lead on to them.
  // Their files, saved progress and review boxes stay as they are; emptying this list brings everything back.
  // Script and sound parts (kana, Hangul, pinyin and tones, sounds and spelling) are not in it: words cannot be
  // read without them.
  // For the exam only (owner, 2026-11-25): the language courses are trimmed to what their exam asks. The tone drill
  // on every word part (the written HSK does not mark spoken tones; the pinyin step keeps the tones themselves),
  // the idioms and sayings and the everyday and screen expressions are switched off the same way: hidden, nothing
  // deleted. A step left without any part is left out of the catalog (shared/toybox.js), and its page leads to the
  // course's page
  const OFF_KINDS = ['grammar', 'talk', 'examples', 'reading', 'typing', 'tonedrill', 'idioms', 'phrases', 'expressions', 'address', 'screen'];
  // Words to learn (owner, 2026-11-15): the arcade is the way in. A word missed there on EASY (at the faster
  // difficulties one misses words one knows) goes on this list, unless its part already holds it as mastered; a word
  // answered right there comes off it, and so does a word the learner takes off by hand ("I know this one": the
  // miss was a slip of rhythm) or masters in a study app. Only words on this list are taught: the study apps open
  // a part with ?learn=1 to show just its listed words, and what is mastered there joins the spaced review as
  // always. Words answered right in the arcade are not sent to the review (it would be far too much to review).
  // Kept on this device only: { v: 1, items: { '<part storageKey>|<item key>': { w: word, m: meaning, at: ISO date } } }
  const LEARN_KEY = 'toybox-learn-v1';
  const learnRead = () => { const v = store.get(LEARN_KEY); return v && v.items && typeof v.items === 'object' ? v : { v: 1, items: {} }; };
  const learn = {
    KEY: LEARN_KEY,
    all: () => learnRead().items,
    ofPart: storageKey => Object.keys(learnRead().items).filter(id => id.slice(0, id.indexOf('|')) === storageKey).map(id => id.slice(id.indexOf('|') + 1)),
    add(id, info) {
      const pk = id.slice(0, id.indexOf('|')), key = id.slice(id.indexOf('|') + 1), saved = store.get(pk);
      if (saved && Array.isArray(saved.mastered) && saved.mastered.includes(key)) return false;
      const v = learnRead(); v.items[id] = { w: String((info && info.w) || ''), m: String((info && info.m) || ''), at: new Date().toISOString().slice(0, 10) }; store.set(LEARN_KEY, v);
      return true;
    },
    remove(ids) { const v = learnRead(); let n = 0; [].concat(ids).forEach(id => { if (v.items[id]) { delete v.items[id]; n++; } }); if (n) store.set(LEARN_KEY, v); return n; }
  };
  window.ToyboxApp = {
    BUILD, offKinds: OFF_KINDS, learn,
    ROOT, DAILY_KEY, LAST_KEY, GOALS, FREEZE_MAX, text, today, numOf, isoFromNum,
    goal: () => read().goal, chosen: () => read().chosen, setGoal, count, answered, opened, named, last, courseOfKey,
    todayInfo, streak: streakInfo, week, dueToday, visit, mountTabs, moment, exportData, importData
  };
})();
