// Catalog and rendering for the Toybox home and course pages.
// To add a step, add it to a course's `steps`; give it `href`, `storageKey` and `total` once it exists.
// To add a course, add an entry to COURSES and a page at <id>/index.html (copy japanese/index.html).
// `paused: true` takes a course off the home page (and PAUSED in arcade/index.html off the arcade) without deleting anything.
(() => {
  // Offline: keep the visited pages and files on the device (sw.js); nothing is sent anywhere
  try {
    if ('serviceWorker' in navigator && location.pathname.startsWith('/toybox/')) navigator.serviceWorker.register('/toybox/sw.js', { scope: '/toybox/' }).catch(() => {});
  } catch (e) {}

  // The same list sits in every page's language list (ROADMAP.md, Language plan). `hidden: true` on an entry keeps a
  // language out of the picker and out of detection (none at present; German is on since 2026-11-12).
  const LANGS = [
    { id: 'de', name: 'Deutsch' },
    { id: 'en', name: 'English' },
    { id: 'zh-Hans', name: '中文（简体）' },
    { id: 'zh-Hant', name: '中文（繁體）' },
    { id: 'ja', name: '日本語' },
    { id: 'ko', name: '한국어' }
  ];

  const TEXT = {
    en: {
      tagline: 'Small things to play with and use.',
      learn: 'Learn a language',
      ready: (r, t) => `${r} of ${t} steps ready`,
      overall: p => `${p}% overall`,
      sources: 'Sources',
      listOfficial: 'Words from the official HSK list (2025 syllabus).',
      listSelected: n => `A selection of ${n} core words for this level, not an official word list.`,
      readyShort: (r, t) => `${r}/${t} steps`,
      items: n => `${n} ${n === 1 ? 'item' : 'items'}`,
      lessonCards: n => `Lesson (${n} cards)`,
      mastered: (d, t) => `${d}/${t} mastered`,
      skipped: 'Skipped', placeAsk: 'Not sure where to start? Take the level test', placeMeta: 'About 3 minutes · nothing is saved until you choose', placeDone: n => `Level test: ${n} skipped`, placeAgain: 'Retake',
      notStarted: 'Not started',
      done: 'Done',
      soon: 'Coming soon',
      step: n => `Step ${n}`,
      more: 'More coming soon.',
      language: 'Language',
      confirmRestore: 'Restore the progress in this link? It is added to what is already here.',
      share: 'Share',
      restoredList: list => `Restored: ${list}`,
      arcadeRecords: n => `Arcade records ${n}`,
      emptyCode: 'This code has no saved progress in it. Make a new code on the device where you practiced.',
      nothingHere: 'No progress is saved in this browser yet.',
      continue: 'Continue',
      arcade: 'Arcade',
      arcadeSub: 'Rhythm play stage by stage, plus a 60-second mode. Your best records are kept.',
      arcadeCourse: 'Play in the arcade',
      start: 'Start',
      allSteps: 'All steps',
      groups: { base: 'Foundations', level: 'Levels', real: 'Real-life language', papers: 'Exam papers', knowledge: 'Applied Knowledge', skills: 'Applied Skills' },
      kinds: { outcomes: 'Syllabus areas', tonedrill: 'Tone drill', talk: 'Conversation', words: 'Words', chars: 'Characters', grammar: 'Grammar', tones: 'Tones', initials: 'Initials', finals: 'Finals', meet: 'Meeting people', daily: 'Daily life', out: 'Out and about', past: 'The past', plans: 'Plans and invitations', health: 'Health and services', opinions: 'Opinions and feelings', work: 'Work and studies', stories: 'Telling stories', debate: 'Making a case', society: 'Society and the world', tact: 'Tact and polite requests', idioms: 'Idioms (chengyu)', phrases: 'Sayings and slang', feelings: 'Feelings and people', effort: 'Work, effort and money', chatter: 'Conversation and daily life', sayings: 'Sayings and proverbs', linking: 'Linking ideas', essays: 'Essays and arguments', emails: 'Emails and letters', reports: 'Reports and summaries', examples: 'Example sentences', typing: 'Typing practice', reading: 'Reading and listening', kanji: 'Kanji', expressions: 'Spoken expressions', address: 'Forms of address', screen: 'Words for dramas and films', meetings: 'Meetings', calls: 'Phone calls', fourchar: 'Four-character idioms', alphabet: 'The alphabet', sounds: 'Sounds', spelling: 'Spelling', phrasal: 'Phrasal verbs', idiomatic: 'Idiomatic expressions', hiragana: 'Hiragana', hiraganaPlus: 'Hiragana: voiced sounds and combinations', katakana: 'Katakana', katakanaPlus: 'Katakana: voiced sounds and combinations', jamo: 'Letters and syllables', batchim: 'Batchim (final consonants)' },
      part: n => `Part ${n}`,
      backup: 'Back up or restore progress',
      backupSub: 'Save or load on this device',
      editCourses: 'Edit', editDone: 'Done', chooseNote: 'Tap a course to show or hide it. Hidden courses keep their progress and leave the daily review until shown again.', hiddenCount: n => (n === 1 ? '1 course hidden' : `${n} courses hidden`), shown: 'Shown', hiddenLbl: 'Hidden',
      reviewToday: (n, m) => `Today's review: ${n} · about ${m} min`,
      reviewIntro: 'What you master comes back here from the next day, spaced out (1 day, 3 days, a week…) so it stays for good.', reviewIntroCheer: 'Master your first word and your review starts tomorrow.',
      reviewEnough: 'Today\'s set is plenty.', reviewMax: 'Want more? Up to',
      reviewHowTitle: "How do the boxes work?", reviewHow: ["What you master goes into box 1 and first comes back the next day.", "A right answer moves it up a box: it comes back after 1 day, 3 days, a week, 2 weeks, a month, 2 months, then 4 months.", "Right in box 7: graduated (★).", "A wrong answer moves it down two boxes and brings it back the next day.", "About 20 a day is plenty. Anything overdue can be done in extra sets of 20; nothing is pulled ahead of its day."],
      reviewEmptyBoxes: 'Empty for now: what you master lands here and comes back from the next day.',
      installTitle: "Install Toybox as an app", installText: "It opens full screen from your home screen, works offline for pages you have opened, and keeps your progress on this device.", installGo: "Install", iosKeepTitle: "Keep your progress on iPhone and iPad", iosKeepHow: "Tap Share, then “Add to Home Screen”.",
      introTitle: "How Toybox works", introSteps: [["Learn", "Pick a language and clear small parts, a few minutes each."], ["Review", "What you master comes back the next day, then less and less often, so it sticks."], ["Play", "Replay what you know in the arcade, a rhythm game."]], introGo: "Choose a language", introClose: "Close",
      reviewTitle: 'Today\'s review', reviewNone: 'Nothing to review today', reviewTomorrow: n => `Tomorrow: about ${n}`, reviewGrad: n => `${n} graduated`,
      cheer: {
        due: ['A few minutes now keeps the words for months.', 'Little and often beats long and rare.', 'Your past self did the hard part. Just a quick check.'],
        done: ['Done for today. See you tomorrow!', 'Nice work: every review makes the memory last longer.', 'That\'s today\'s set. Steady wins.'],
        rest: ['Nothing due today. A good day for new words!', 'Free day: your boxes are resting.']
      }, reviewDone: 'Today\'s review done', reviewBoxes: 'Review boxes',
      boxLabel: n => `Box ${n}`, gradLabel: 'Graduated',
      saveFile: 'Save as file', loadFile: 'Load from file', fileSaved: name => `Saved as ${name}.`, fileBad: 'That file isn\'t a Toybox backup.',
      totalSteps: n => `${n} step${n === 1 ? "" : "s"}`,
      arcadeGo: 'Play',
      backupNote: 'Progress is saved only in this browser. Copy a backup code to keep it safe or move it to another device.',
      copy: 'Copy backup code',
      restore: 'Restore from code',
      paste: 'Paste your backup code here',
      apply: 'Restore',
      copied: 'Copied. Keep it somewhere safe, like a note or a message to yourself.',
      copyFailed: 'Copy this code and keep it somewhere safe:',
      invalid: 'That code doesn\'t look right.',
      iosTip: 'On iPhone, add Toybox to your Home Screen. Safari may clear saved progress if you don\'t visit for a week.'
    },
    fr: {
      tagline: 'De petites choses pour jouer et s\'en servir.',
      learn: 'Apprendre une langue',
      ready: (r, t) => `${r} étape${r > 1 ? 's' : ''} sur ${t} disponible${r > 1 ? 's' : ''}`,
      overall: p => `${p} % au total`,
      sources: 'Sources',
      listOfficial: 'Mots de la liste officielle du HSK (programme 2025).',
      listSelected: n => `Une sélection de ${n} mots essentiels pour ce niveau, pas une liste officielle.`,
      readyShort: (r, t) => `${r}/${t} étapes`,
      items: n => `${n} éléments`,
      lessonCards: n => `Leçon (${n} fiches)`,
      mastered: (d, t) => `${d}/${t} maîtrisés`,
      skipped: 'Passé', placeAsk: 'Vous ne savez pas où commencer ? Faites le test de niveau', placeMeta: 'Environ 3 minutes · rien n’est enregistré avant votre choix', placeDone: n => `Test de niveau : ${n} passé`, placeAgain: 'Refaire',
      notStarted: 'Pas encore commencé',
      done: 'Terminé',
      soon: 'Bientôt',
      step: n => `Étape ${n}`,
      more: 'D\'autres arrivent bientôt.',
      language: 'Langue',
      confirmRestore: 'Restaurer la progression de ce lien ? Elle s\'ajoute à celle déjà présente.',
      share: 'Partager',
      restoredList: list => `Restauré : ${list}`,
      arcadeRecords: n => `Records d'arcade ${n}`,
      emptyCode: 'Ce code ne contient aucune progression. Créez un nouveau code sur l\'appareil où vous avez pratiqué.',
      nothingHere: 'Aucune progression n\'est encore enregistrée dans ce navigateur.',
      continue: 'Continuer',
      arcade: 'Arcade',
      arcadeSub: 'Jouez en rythme étape par étape, ou en 60 secondes. Vos records sont gardés.',
      arcadeCourse: 'Jouer dans l\'arcade',
      start: 'Commencer',
      allSteps: 'Toutes les étapes',
      groups: { base: 'Les bases', level: 'Niveaux', real: 'La langue au quotidien', papers: 'Épreuves', knowledge: 'Connaissances appliquées', skills: 'Compétences appliquées' },
      kinds: { outcomes: 'Domaines du programme', tonedrill: 'Exercice de tons', talk: 'Conversation', words: 'Vocabulaire', chars: 'Caractères', grammar: 'Grammaire', tones: 'Tons', initials: 'Initiales', finals: 'Finales', meet: 'Faire connaissance', daily: 'La vie quotidienne', out: 'En ville', past: 'Le passé', plans: 'Projets et invitations', health: 'Santé et services', opinions: 'Opinions et sentiments', work: 'Travail et études', stories: 'Raconter', debate: 'Argumenter', society: 'La société et le monde', tact: 'Tact et politesse', idioms: 'Expressions (chengyu)', phrases: 'Dictons et argot', feelings: 'Sentiments et relations', effort: 'Travail, effort et argent', chatter: 'Conversation et vie quotidienne', sayings: 'Dictons et proverbes', linking: 'Relier les idées', essays: 'Dissertations et arguments', emails: 'E-mails et lettres', reports: 'Rapports et synthèses', examples: 'Phrases d’exemple', typing: 'Saisie au clavier', reading: 'Lecture et écoute', kanji: 'Kanji', expressions: 'Expressions orales', address: 'Formes d’adresse', screen: 'Mots des séries et des films', meetings: 'Réunions', calls: 'Appels téléphoniques', fourchar: 'Expressions en quatre caractères', alphabet: 'L’alphabet', sounds: 'Les sons', spelling: 'L’orthographe', phrasal: 'Verbes à particule', idiomatic: 'Expressions idiomatiques', hiragana: 'Hiragana', hiraganaPlus: 'Hiragana : sons voisés et combinaisons', katakana: 'Katakana', katakanaPlus: 'Katakana : sons voisés et combinaisons', jamo: 'Lettres et syllabes', batchim: 'Batchim (consonnes finales)' },
      part: n => `Partie ${n}`,
      backup: 'Sauvegarder ou restaurer la progression',
      backupSub: 'Enregistrer ou recharger ici',
      editCourses: 'Modifier', editDone: 'Terminé', chooseNote: 'Touchez un cours pour l’afficher ou le masquer. Un cours masqué garde sa progression et sort des révisions jusqu’à ce qu’il soit de nouveau affiché.', hiddenCount: n => (n === 1 ? '1 cours masqué' : `${n} cours masqués`), shown: 'Affiché', hiddenLbl: 'Masqué',
      reviewToday: (n, m) => `Révision du jour : ${n} · env. ${m} min`,
      reviewIntro: 'Ce que vous maîtrisez revient ici dès le lendemain, à intervalles croissants (1 jour, 3 jours, une semaine…) pour rester gravé.', reviewIntroCheer: 'Maîtrisez votre premier mot : la révision commence demain.',
      reviewEnough: 'La série du jour suffit.', reviewMax: 'Envie de plus ? Jusqu\'à',
      reviewHowTitle: "Comment marchent les boîtes ?", reviewHow: ["Ce que vous maîtrisez entre dans la boîte 1 et revient pour la première fois le lendemain.", "Une bonne réponse le fait monter d'une boîte : il revient après 1 jour, 3 jours, une semaine, 2 semaines, un mois, 2 mois, puis 4 mois.", "Juste en boîte 7 : acquis (★).", "Une erreur le fait descendre de deux boîtes et il revient le lendemain.", "Environ 20 par jour suffisent. Le retard peut se faire par séries de 20 ; rien n'est avancé avant son jour."],
      reviewEmptyBoxes: 'Vide pour l\'instant : ce que vous maîtrisez arrive ici et revient dès le lendemain.',
      installTitle: "Installer Toybox comme une app", installText: "Elle s’ouvre en plein écran depuis l’écran d’accueil, fonctionne hors ligne pour les pages déjà ouvertes et garde votre progression sur cet appareil.", installGo: "Installer", iosKeepTitle: "Gardez votre progression sur iPhone et iPad", iosKeepHow: "Touchez Partager, puis « Sur l’écran d’accueil ».",
      introTitle: "Comment marche Toybox", introSteps: [["Apprendre", "Choisissez une langue et terminez de petites parties, quelques minutes chacune."], ["Réviser", "Ce que vous maîtrisez revient le lendemain, puis de moins en moins souvent, pour rester."], ["Jouer", "Rejouez ce que vous savez dans l'arcade, un jeu de rythme."]], introGo: "Choisir une langue", introClose: "Fermer",
      reviewTitle: 'Révision du jour', reviewNone: 'Rien à réviser aujourd\'hui', reviewTomorrow: n => `Demain : environ ${n}`, reviewGrad: n => `${n} acquis`,
      cheer: {
        due: ['Quelques minutes maintenant, des mois de mémoire.', 'Un peu et souvent vaut mieux que beaucoup et rarement.', 'Le plus dur est fait. Juste une petite vérification.'],
        done: ['Fini pour aujourd\'hui. À demain !', 'Bravo : chaque révision fait durer le souvenir.', 'La série du jour est faite. La régularité paie.'],
        rest: ['Rien à réviser aujourd\'hui. Parfait pour de nouveaux mots !', 'Jour de repos : vos boîtes se reposent.']
      }, reviewDone: 'Révision du jour terminée', reviewBoxes: 'Boîtes de révision',
      boxLabel: n => `Boîte ${n}`, gradLabel: 'Acquis',
      saveFile: 'Enregistrer un fichier', loadFile: 'Charger un fichier', fileSaved: name => `Enregistré : ${name}.`, fileBad: 'Ce fichier n\'est pas une sauvegarde Toybox.',
      totalSteps: n => `${n} étape${n > 1 ? 's' : ''}`,
      arcadeGo: 'Jouer',
      backupNote: 'La progression est enregistrée uniquement dans ce navigateur. Copiez un code de sauvegarde pour la garder ou la transférer sur un autre appareil.',
      copy: 'Copier le code de sauvegarde',
      restore: 'Restaurer avec un code',
      paste: 'Collez votre code de sauvegarde ici',
      apply: 'Restaurer',
      copied: 'Copié. Gardez-le en lieu sûr, par exemple dans une note.',
      copyFailed: 'Copiez ce code et gardez-le en lieu sûr :',
      invalid: 'Ce code ne semble pas valide.',
      iosTip: 'Sur iPhone, ajoutez Toybox à l\'écran d\'accueil. Safari peut effacer la progression après une semaine sans visite.'
    },
    'zh-Hans': {
      tagline: '好玩又好用的小东西。',
      learn: '学语言',
      ready: (r, t) => `${t} 个阶段中已开放 ${r} 个`,
      overall: p => `总进度 ${p}%`,
      sources: '来源',
      listOfficial: '词汇来自 HSK 官方词表（2025 年大纲）。',
      listSelected: n => `本级精选 ${n} 个核心词，并非官方词表。`,
      readyShort: (r, t) => `${r}/${t} 个阶段`,
      items: n => `${n} 项`,
      lessonCards: n => `讲解 ${n} 张`,
      mastered: (d, t) => `已掌握 ${d}/${t}`,
      skipped: '已跳过', placeAsk: '不知道从哪里开始？做个水平测试', placeMeta: '约 3 分钟 · 你选择之前不会保存任何内容', placeDone: n => `水平测试：已跳过${n}`, placeAgain: '重新测试',
      notStarted: '尚未开始',
      done: '已完成',
      soon: '即将推出',
      step: n => `第 ${n} 步`,
      more: '更多内容即将推出。',
      language: '语言',
      confirmRestore: '要恢复这个链接里的进度吗？会与这里已有的进度合并。',
      share: '分享',
      restoredList: list => `已恢复：${list}`,
      arcadeRecords: n => `街机记录 ${n}`,
      emptyCode: '这个代码里没有进度。请在练习过的设备上重新生成。',
      nothingHere: '这个浏览器里还没有保存进度。',
      continue: '继续',
      arcade: '街机',
      arcadeSub: '按关卡进行的节奏游戏，还有 60 秒模式。会保留最高记录。',
      arcadeCourse: '去街机玩',
      start: '开始',
      allSteps: '全部阶段',
      groups: { base: '基础', level: '等级', real: '实战表达', papers: '考试科目', knowledge: '应用知识', skills: '应用技能' },
      kinds: { outcomes: '考试大纲', tonedrill: '声调练习', talk: '情景会话', words: '词汇', chars: '汉字', grammar: '语法', tones: '声调', initials: '声母', finals: '韵母', meet: '认识新朋友', daily: '日常生活', out: '出门在外', past: '过去的事', plans: '计划和邀请', health: '健康和服务', opinions: '观点和感受', work: '工作和学习', stories: '讲故事', debate: '阐述观点', society: '社会与世界', tact: '委婉与礼貌', idioms: '成语', phrases: '俗语和口语', feelings: '情感与人际', effort: '工作、努力和金钱', chatter: '聊天与日常', sayings: '俗语和谚语', linking: '连接观点', essays: '议论文', emails: '邮件和书信', reports: '报告和总结', examples: '例句', typing: '打字练习', reading: '阅读与听力', kanji: '日语汉字', expressions: '口语表达', address: '称呼', screen: '影视剧词汇', meetings: '会议', calls: '电话', fourchar: '四字成语', alphabet: '字母', sounds: '发音', spelling: '拼写', phrasal: '短语动词', idiomatic: '惯用语', hiragana: '平假名', hiraganaPlus: '平假名：浊音和拗音', katakana: '片假名', katakanaPlus: '片假名：浊音和拗音', jamo: '字母和音节', batchim: '收音' },
      part: n => `第 ${n} 部分`,
      backup: '备份或恢复进度',
      backupSub: '在本设备保存和读取',
      editCourses: '编辑', editDone: '完成', chooseNote: '点按课程即可显示或隐藏。隐藏的课程会保留进度，并暂停复习，重新显示后恢复。', hiddenCount: n => `已隐藏 ${n} 门课程`, shown: '显示', hiddenLbl: '隐藏',
      reviewToday: (n, m) => `今日复习 ${n} 个 · 约 ${m} 分钟`,
      reviewIntro: '掌握的内容第二天起会在这里出现，间隔逐渐拉长（1 天、3 天、1 周……），帮你牢牢记住。', reviewIntroCheer: '掌握第一个词，明天就开始复习。',
      reviewEnough: '完成今天的量就足够了。', reviewMax: '还想多做？最多',
      reviewHowTitle: "盒子是怎么运作的？", reviewHow: ["掌握的内容会放进盒子 1，第二天第一次出现。", "答对就升一个盒子：之后分别在 1 天、3 天、1 周、2 周、1 个月、2 个月、4 个月后再出现。", "在盒子 7 答对就毕业（★）。", "答错会降两个盒子，第二天再出现。", "每天 20 个左右就足够了。逾期的可以每次再做 20 个；不会提前做还没到期的。"],
      reviewEmptyBoxes: '现在还是空的：掌握的内容会放到这里，第二天起开始复习。',
      installTitle: "把 Toybox 安装成应用", installText: "从主屏幕全屏打开，已打开过的页面离线也能用，进度保存在这台设备上。", installGo: "安装", iosKeepTitle: "在 iPhone 和 iPad 上保住进度", iosKeepHow: "点“分享”，再选“添加到主屏幕”。",
      introTitle: "Toybox 怎么用", introSteps: [["学习", "选一门语言，完成一个个小部分，每个只要几分钟。"], ["复习", "掌握的内容第二天会再出现，之后间隔越来越长，帮你记牢。"], ["玩", "在街机里用节奏游戏重温学过的内容。"]], introGo: "选择语言", introClose: "关闭",
      reviewTitle: '今日复习', reviewNone: '今天没有要复习的', reviewTomorrow: n => `明天约 ${n} 个`, reviewGrad: n => `已毕业 ${n} 个`,
      cheer: {
        due: ['现在花几分钟，能记住好几个月。', '少量多次，比一次猛学更有效。', '难的部分你已经做完了，轻松检查一下就好。'],
        done: ['今天的任务完成！明天见。', '做得好，每次复习都让记忆更持久。', '今天的份量完成了，坚持就是胜利。'],
        rest: ['今天没有要复习的，正好学点新词！', '今天盒子们也在休息。']
      }, reviewDone: '今日复习已完成', reviewBoxes: '复习盒子',
      boxLabel: n => `盒子 ${n}`, gradLabel: '已毕业',
      saveFile: '保存为文件', loadFile: '从文件读取', fileSaved: name => `已保存为 ${name}。`, fileBad: '这不是 Toybox 的备份文件。',
      totalSteps: n => `共 ${n} 个阶段`,
      arcadeGo: '开始玩',
      backupNote: '进度只保存在这个浏览器里。复制备份码，可以妥善保存或转移到其他设备。',
      copy: '复制备份码',
      restore: '用备份码恢复',
      paste: '在这里粘贴备份码',
      apply: '恢复',
      copied: '已复制。请保存在安全的地方，比如备忘录或发给自己的消息。',
      copyFailed: '请复制这段代码并妥善保存：',
      invalid: '这个代码好像不对。',
      iosTip: '在 iPhone 上，请把 Toybox 添加到主屏幕。一周没打开的话，Safari 可能会清除进度。'
    },
    ja: {
      tagline: '遊んだり使ったりできる小さなもの。',
      learn: '言語を学ぶ',
      ready: (r, t) => `${t}ステップ中 ${r}つ公開中`,
      overall: p => `全体 ${p}%`,
      sources: '出典',
      listOfficial: 'HSK公式の語彙リスト（2025年版）の単語です。',
      listSelected: n => `このレベルの基本語を${n}語選んだものです。公式の語彙リストではありません。`,
      readyShort: (r, t) => `${r}/${t}ステップ`,
      items: n => `${n}項目`,
      lessonCards: n => `レッスン ${n}枚`,
      mastered: (d, t) => `${d}/${t} 覚えた`,
      skipped: 'スキップ', placeAsk: 'どこから始めるか迷ったら、レベルテスト', placeMeta: '約3分 · 選ぶまで何も保存されません', placeDone: n => `レベルテスト：${n}をスキップ`, placeAgain: 'もう一度',
      notStarted: '未開始',
      done: '完了',
      soon: '準備中',
      step: n => `ステップ ${n}`,
      more: '今後も追加予定です。',
      language: '言語',
      confirmRestore: 'このリンクの進み具合を復元しますか？今ある進み具合に追加されます。',
      share: '共有',
      restoredList: list => `復元しました：${list}`,
      arcadeRecords: n => `アーケード記録 ${n}`,
      emptyCode: 'このコードには進み具合が入っていません。練習した端末で新しくコードを作ってください。',
      nothingHere: 'このブラウザにはまだ進み具合が保存されていません。',
      continue: '続ける',
      arcade: 'アーケード',
      arcadeSub: 'ステージごとのリズムプレイと60秒モード。ベスト記録が残ります。',
      arcadeCourse: 'アーケードで遊ぶ',
      start: '始める',
      allSteps: 'すべてのステップ',
      groups: { base: '基礎', level: 'レベル', real: '実践表現', papers: '試験科目', knowledge: '応用知識', skills: '応用スキル' },
      kinds: { outcomes: '出題範囲', tonedrill: '声調ドリル', talk: '場面別会話', words: '語彙', chars: '漢字', grammar: '文法', tones: '声調', initials: '声母', finals: '韻母', meet: '人と知り合う', daily: '毎日の生活', out: '外出先で', past: '過去のこと', plans: '予定と誘い', health: '健康とサービス', opinions: '意見と気持ち', work: '仕事と勉強', stories: '話を語る', debate: '主張する', society: '社会と世界', tact: '丁寧な頼み方', idioms: '成語', phrases: 'ことわざと口語', feelings: '気持ちと人間関係', effort: '仕事・努力・お金', chatter: '会話と日常', sayings: 'ことわざと決まり文句', linking: '考えをつなぐ', essays: '小論文と論証', emails: 'メールと手紙', reports: 'レポートと要約', examples: '例文', typing: 'タイピング練習', reading: '読解と聴解', kanji: '漢字', expressions: '話し言葉', address: '呼び方', screen: 'ドラマ・映画の言葉', meetings: '会議', calls: '電話', fourchar: '四字熟語', alphabet: 'アルファベット', sounds: '音', spelling: 'つづり', phrasal: '句動詞', idiomatic: '慣用句', hiragana: 'ひらがな', hiraganaPlus: 'ひらがな：濁音・半濁音・拗音', katakana: 'カタカナ', katakanaPlus: 'カタカナ：濁音・半濁音・拗音', jamo: '字母と音節', batchim: 'パッチム' },
      part: n => `パート${n}`,
      backup: '進み具合のバックアップ・復元',
      backupSub: '学習データの保存・読み込み',
      editCourses: '編集', editDone: '完了', chooseNote: 'タップで表示・非表示を切り替えます。非表示にしたコースは記録を残したまま、表示に戻すまで復習から外れます。', hiddenCount: n => `${n}コースを非表示中`, shown: '表示', hiddenLbl: '非表示',
      reviewToday: (n, m) => `今日の復習 ${n}問 · 約${m}分`,
      reviewIntro: '覚えたものは翌日からここに出てきます。1日、3日、1週間…と間隔をあけて、しっかり定着させます。', reviewIntroCheer: '最初の1語を覚えたら、明日から復習が始まります。',
      reviewEnough: '今日の分だけで十分です。', reviewMax: 'もっとやるなら最大',
      reviewHowTitle: "箱はどう動くの？", reviewHow: ["覚えたものは箱1に入り、翌日はじめて出てきます。", "正解すると次の箱へ：1日、3日、1週間、2週間、1か月、2か月、4か月後にまた出てきます。", "箱7で正解すると卒業（★）です。", "間違えると箱が2つ下がり、翌日また出てきます。", "1日20問ほどで十分です。期限を過ぎた分は20問ずつ追加でできます。期限前のものを前倒しすることはありません。"],
      reviewEmptyBoxes: '今はまだ空です。覚えたものがここに入り、翌日から復習に出てきます。',
      installTitle: "Toybox をアプリとしてインストール", installText: "ホーム画面から全画面で開き、一度開いたページはオフラインでも使えます。記録はこの端末に保存されます。", installGo: "インストール", iosKeepTitle: "iPhone・iPadで記録を守る", iosKeepHow: "共有ボタンをタップして「ホーム画面に追加」を選びます。",
      introTitle: "Toyboxの使い方", introSteps: [["学ぶ", "言語を選んで、数分で終わる小さなパートを進めます。"], ["復習", "覚えたものは翌日また出てきて、だんだん間隔が空いていきます。"], ["遊ぶ", "覚えたことをアーケードのリズムゲームでおさらい。"]], introGo: "言語を選ぶ", introClose: "閉じる",
      reviewTitle: '今日の復習', reviewNone: '今日の復習はありません', reviewTomorrow: n => `明日は約${n}問`, reviewGrad: n => `卒業 ${n}`,
      cheer: {
        due: ['今の数分で、何か月も覚えていられます。', '少しずつ、こまめに。それがいちばん効きます。', '大変な部分はもう済んでいます。さっと確認しましょう。'],
        done: ['今日の分は完了！また明日。', 'お見事。復習するたびに記憶が長持ちします。', '今日のセット完了。続けることが力になります。'],
        rest: ['今日は復習なし。新しい単語にぴったりの日です！', '今日は箱もお休みです。']
      }, reviewDone: '今日の復習は完了', reviewBoxes: '復習の箱',
      boxLabel: n => `箱${n}`, gradLabel: '卒業',
      saveFile: 'ファイルに保存', loadFile: 'ファイルから読み込む', fileSaved: name => `${name} として保存しました。`, fileBad: 'Toybox のバックアップファイルではありません。',
      totalSteps: n => `全${n}ステップ`,
      arcadeGo: 'プレイ',
      backupNote: '進み具合はこのブラウザにだけ保存されます。バックアップコードをコピーしておけば、安全に保管したり別の端末に移したりできます。',
      copy: 'バックアップコードをコピー',
      restore: 'コードから復元',
      paste: 'バックアップコードをここに貼り付け',
      apply: '復元',
      copied: 'コピーしました。メモや自分宛てのメッセージなど、安全な場所に保管してください。',
      copyFailed: 'このコードをコピーして保管してください：',
      invalid: 'コードが正しくないようです。',
      iosTip: 'iPhone では Toybox をホーム画面に追加してください。1週間開かないと Safari が進み具合を消すことがあります。'
    },
    ko: {
      tagline: '가지고 놀고 쓰는 작은 것들.',
      learn: '언어 배우기',
      ready: (r, t) => `${t}단계 중 ${r}단계 공개`,
      overall: p => `전체 ${p}%`,
      sources: '출처',
      listOfficial: 'HSK 공식 단어 목록(2025년 요강)의 단어예요.',
      listSelected: n => `이 레벨의 핵심 단어 ${n}개를 골라 담았어요. 공식 단어 목록은 아니에요.`,
      readyShort: (r, t) => `${r}/${t}단계`,
      items: n => `${n}개`,
      lessonCards: n => `강의 ${n}장`,
      mastered: (d, t) => `${d}/${t} 외움`,
      skipped: '건너뜀', placeAsk: '어디서 시작할지 모르겠다면 레벨 테스트', placeMeta: '약 3분 · 직접 고르기 전엔 아무것도 저장되지 않아요', placeDone: n => `레벨 테스트: ${n}까지 건너뜀`, placeAgain: '다시 하기',
      notStarted: '시작 전',
      done: '완료',
      soon: '준비 중',
      step: n => `${n}단계`,
      more: '더 추가될 예정이에요.',
      language: '언어',
      confirmRestore: '이 링크의 진행 기록을 복원할까요? 지금 있는 기록에 더해져요.',
      share: '공유',
      restoredList: list => `복원했어요: ${list}`,
      arcadeRecords: n => `아케이드 기록 ${n}`,
      emptyCode: '이 코드에는 진행 기록이 없어요. 연습했던 기기에서 코드를 새로 만들어 주세요.',
      nothingHere: '이 브라우저에는 아직 저장된 진행 기록이 없어요.',
      continue: '이어서 하기',
      arcade: '아케이드',
      arcadeSub: '스테이지별 리듬 플레이와 60초 모드. 최고 기록이 남아요.',
      arcadeCourse: '아케이드에서 플레이',
      start: '시작하기',
      allSteps: '전체 단계',
      groups: { base: '기초', level: '레벨', real: '실전 표현', papers: '시험 과목', knowledge: '응용 지식', skills: '응용 기술' },
      kinds: { outcomes: '출제 범위', tonedrill: '성조 연습', talk: '상황 회화', words: '어휘', chars: '한자', grammar: '문법', tones: '성조', initials: '성모', finals: '운모', meet: '사람 만나기', daily: '일상생활', out: '밖에서', past: '지난 일', plans: '계획과 초대', health: '건강과 서비스', opinions: '의견과 감정', work: '일과 공부', stories: '이야기하기', debate: '논리적으로 말하기', society: '사회와 세계', tact: '정중하게 말하기', idioms: '성어', phrases: '속담과 구어', feelings: '감정과 인간관계', effort: '일, 노력, 돈', chatter: '대화와 일상', sayings: '속담과 관용구', linking: '생각 잇기', essays: '에세이와 논증', emails: '이메일과 편지', reports: '보고서와 요약', examples: '예문', typing: '타이핑 연습', reading: '읽기와 듣기', kanji: '한자', expressions: '구어 표현', address: '호칭', screen: '드라마·영화 어휘', meetings: '회의', calls: '전화', fourchar: '사자성어', alphabet: '알파벳', sounds: '소리', spelling: '철자', phrasal: '구동사', idiomatic: '관용 표현', hiragana: '히라가나', hiraganaPlus: '히라가나 탁음·요음', katakana: '가타카나', katakanaPlus: '가타카나 탁음·요음', jamo: '자모와 음절', batchim: '받침' },
      part: n => `파트 ${n}`,
      backup: '진행 기록 백업·복원',
      backupSub: '학습 기록 저장·불러오기',
      editCourses: '편집', editDone: '완료', chooseNote: '코스를 눌러 보이거나 숨겨요. 숨긴 코스는 기록은 남고, 다시 표시할 때까지 복습에서 빠져요.', hiddenCount: n => `숨긴 코스 ${n}개`, shown: '표시', hiddenLbl: '숨김',
      reviewToday: (n, m) => `오늘의 복습 ${n}개 · 약 ${m}분`,
      reviewIntro: '외운 단어는 다음 날부터 여기서 다시 나와요. 1일, 3일, 1주… 간격을 늘려 가며 오래 기억하게 도와줘요.', reviewIntroCheer: '첫 단어를 외우면 내일부터 복습이 시작돼요.',
      reviewEnough: '오늘 분량만 해도 충분해요.', reviewMax: '더 하려면 최대',
      reviewHowTitle: "복습 상자는 어떻게 움직여요?", reviewHow: ["외운 건 상자 1에 들어가고 다음 날 처음 나와요.", "맞히면 한 상자 올라가요. 1일, 3일, 1주, 2주, 1달, 2달, 4달 뒤에 다시 나와요.", "상자 7에서 맞히면 졸업(★)이에요.", "틀리면 두 상자 내려가고 다음 날 다시 나와요.", "하루 20개 정도면 충분해요. 밀린 건 원하면 20개씩 더 할 수 있고, 날짜가 안 된 건 미리 당기지 않아요."],
      reviewEmptyBoxes: '아직 비어 있어요. 외운 건 여기 쌓이고 다음 날부터 복습에 나와요.',
      installTitle: "Toybox를 앱으로 설치하기", installText: "홈 화면에서 전체 화면으로 열리고, 한 번 연 페이지는 오프라인에서도 쓸 수 있으며, 기록은 이 기기에 저장돼요.", installGo: "설치", iosKeepTitle: "아이폰·아이패드에서 기록 지키기", iosKeepHow: "공유 버튼을 누르고 \"홈 화면에 추가\"를 고르세요.",
      introTitle: "Toybox는 이렇게 써요", introSteps: [["배우기", "언어를 골라 몇 분짜리 작은 파트를 하나씩 끝내요."], ["복습", "외운 건 다음 날 다시 나오고, 점점 간격을 늘려 오래 기억하게 해요."], ["놀기", "배운 걸 아케이드 리듬 게임으로 다시 즐겨요."]], introGo: "언어 고르기", introClose: "닫기",
      reviewTitle: '오늘의 복습', reviewNone: '오늘은 복습할 게 없어요', reviewTomorrow: n => `내일 약 ${n}개`, reviewGrad: n => `졸업 ${n}개`,
      cheer: {
        due: ['지금 몇 분이면 몇 달을 기억해요.', '조금씩 자주가 한 번에 몰아서보다 강해요.', '어려운 건 이미 해 뒀어요. 가볍게 확인만 해요.'],
        done: ['오늘 몫 끝! 내일 또 만나요.', '잘했어요. 복습할수록 기억이 오래가요.', '오늘 분량 완료. 꾸준함이 이겨요.'],
        rest: ['오늘은 복습이 없어요. 새 단어 배우기 좋은 날이에요!', '오늘은 상자들도 쉬는 날이에요.']
      }, reviewDone: '오늘의 복습 완료', reviewBoxes: '복습 상자',
      boxLabel: n => `상자 ${n}`, gradLabel: '졸업',
      saveFile: '파일로 저장', loadFile: '파일에서 불러오기', fileSaved: name => `${name} 파일로 저장했어요.`, fileBad: 'Toybox 백업 파일이 아니에요.',
      totalSteps: n => `총 ${n}단계`,
      arcadeGo: '플레이',
      backupNote: '진행 기록은 이 브라우저에만 저장돼요. 백업 코드를 복사해두면 안전하게 보관하거나 다른 기기로 옮길 수 있어요.',
      copy: '백업 코드 복사',
      restore: '코드로 복원',
      paste: '여기에 백업 코드를 붙여넣으세요',
      apply: '복원',
      copied: '복사했어요. 메모나 나에게 보내는 메시지처럼 안전한 곳에 보관하세요.',
      copyFailed: '이 코드를 복사해서 보관하세요:',
      invalid: '코드가 올바르지 않은 것 같아요.',
      iosTip: '아이폰에서는 Toybox를 홈 화면에 추가하세요. 일주일 동안 안 들어가면 Safari가 기록을 지울 수 있어요.'
    },
    de: {
      tagline: 'Kleine Dinge zum Spielen und Benutzen.',
      learn: 'Eine Sprache lernen',
      ready: (r, t) => `${r} von ${t} Etappen verfügbar`,
      overall: p => `${p} % insgesamt`,
      sources: 'Quellen',
      listOfficial: 'Wörter aus der offiziellen HSK-Liste (Lehrplan 2025).',
      listSelected: n => `Eine Auswahl von ${n} Kernwörtern für diese Stufe, keine offizielle Wortliste.`,
      readyShort: (r, t) => `${r}/${t} Etappen`,
      items: n => `${n} ${n === 1 ? 'Eintrag' : 'Einträge'}`,
      lessonCards: n => `Lektion (${n} ${n === 1 ? 'Karte' : 'Karten'})`,
      mastered: (d, t) => `${d}/${t} gelernt`,
      skipped: 'Übersprungen', placeAsk: 'Weißt du nicht, wo du anfangen sollst? Mach den Einstufungstest', placeMeta: 'Etwa 3 Minuten · nichts wird gespeichert, bevor du wählst', placeDone: n => `Einstufungstest: ${n} übersprungen`, placeAgain: 'Wiederholen',
      notStarted: 'Noch nicht begonnen',
      done: 'Fertig',
      soon: 'Demnächst',
      step: n => `Etappe ${n}`,
      more: 'Bald gibt es mehr.',
      language: 'Sprache',
      confirmRestore: 'Den Fortschritt aus diesem Link wiederherstellen? Er wird zu dem hinzugefügt, was schon hier ist.',
      share: 'Teilen',
      restoredList: list => `Wiederhergestellt: ${list}`,
      arcadeRecords: n => `Arcade-Rekorde ${n}`,
      emptyCode: 'In diesem Code ist kein Fortschritt gespeichert. Erstelle einen neuen Code auf dem Gerät, auf dem du geübt hast.',
      nothingHere: 'In diesem Browser ist noch kein Fortschritt gespeichert.',
      continue: 'Weiter',
      arcade: 'Arcade',
      arcadeSub: 'Rhythmusspiel Stufe für Stufe, dazu ein 60-Sekunden-Modus. Deine Bestwerte bleiben gespeichert.',
      arcadeCourse: 'In der Arcade spielen',
      start: 'Los geht’s',
      allSteps: 'Alle Etappen',
      groups: { base: 'Grundlagen', level: 'Niveaus', real: 'Sprache im Alltag', papers: 'Prüfungsfächer', knowledge: 'Angewandtes Wissen', skills: 'Angewandte Fähigkeiten' },
      kinds: { outcomes: 'Prüfungsbereiche', tonedrill: 'Töne üben', talk: 'Gespräche', words: 'Wörter', chars: 'Schriftzeichen', grammar: 'Grammatik', tones: 'Töne', initials: 'Anlaute', finals: 'Auslaute', meet: 'Leute kennenlernen', daily: 'Alltag', out: 'Unterwegs', past: 'Die Vergangenheit', plans: 'Pläne und Einladungen', health: 'Gesundheit und Dienste', opinions: 'Meinungen und Gefühle', work: 'Arbeit und Studium', stories: 'Erzählen', debate: 'Argumentieren', society: 'Gesellschaft und Welt', tact: 'Takt und höfliche Bitten', idioms: 'Redewendungen (Chengyu)', phrases: 'Sprüche und Slang', feelings: 'Gefühle und Menschen', effort: 'Arbeit, Fleiß und Geld', chatter: 'Gespräche und Alltag', sayings: 'Sprichwörter und Redensarten', linking: 'Gedanken verbinden', essays: 'Aufsätze und Argumente', emails: 'E-Mails und Briefe', reports: 'Berichte und Zusammenfassungen', examples: 'Beispielsätze', typing: 'Tippen üben', reading: 'Lesen und Hören', kanji: 'Kanji', expressions: 'Umgangssprache', address: 'Anredeformen', screen: 'Wörter aus Serien und Filmen', meetings: 'Besprechungen', calls: 'Telefonate', fourchar: 'Vier-Zeichen-Redewendungen', alphabet: 'Das Alphabet', sounds: 'Laute', spelling: 'Rechtschreibung', phrasal: 'Phrasal Verbs', idiomatic: 'Redewendungen', hiragana: 'Hiragana', hiraganaPlus: 'Hiragana: stimmhafte Laute und Kombinationen', katakana: 'Katakana', katakanaPlus: 'Katakana: stimmhafte Laute und Kombinationen', jamo: 'Buchstaben und Silben', batchim: 'Batchim (Endkonsonanten)' },
      part: n => `Teil ${n}`,
      backup: 'Fortschritt sichern oder wiederherstellen',
      backupSub: 'Auf diesem Gerät speichern oder laden',
      editCourses: 'Bearbeiten', editDone: 'Fertig', chooseNote: 'Tippe auf einen Kurs, um ihn ein- oder auszublenden. Ausgeblendete Kurse behalten ihren Fortschritt und fehlen in der täglichen Wiederholung, bis du sie wieder einblendest.', hiddenCount: n => (n === 1 ? '1 Kurs ausgeblendet' : `${n} Kurse ausgeblendet`), shown: 'Sichtbar', hiddenLbl: 'Ausgeblendet',
      reviewToday: (n, m) => `Heutige Wiederholung: ${n} · etwa ${m} Min.`,
      reviewIntro: 'Was du gelernt hast, kommt ab dem nächsten Tag hierher zurück, in wachsenden Abständen (1 Tag, 3 Tage, eine Woche …), damit es für immer bleibt.', reviewIntroCheer: 'Lerne dein erstes Wort, und morgen beginnt deine Wiederholung.',
      reviewEnough: 'Die heutige Runde reicht völlig.', reviewMax: 'Lust auf mehr? Bis zu',
      reviewHowTitle: 'Wie funktionieren die Boxen?', reviewHow: ['Was du gelernt hast, kommt in Box 1 und erscheint am nächsten Tag zum ersten Mal wieder.', 'Eine richtige Antwort schiebt es eine Box weiter: Es kommt nach 1 Tag, 3 Tagen, einer Woche, 2 Wochen, einem Monat, 2 Monaten und dann 4 Monaten wieder.', 'Richtig in Box 7: gemeistert (★).', 'Eine falsche Antwort schiebt es zwei Boxen zurück und holt es am nächsten Tag wieder.', 'Etwa 20 am Tag reichen völlig. Was überfällig ist, kannst du in zusätzlichen Runden zu je 20 erledigen; nichts wird vor seinem Tag vorgezogen.'],
      reviewEmptyBoxes: 'Noch leer: Was du lernst, landet hier und kommt ab dem nächsten Tag wieder.',
      installTitle: 'Toybox als App installieren', installText: 'Sie öffnet sich im Vollbild von deinem Home-Bildschirm, funktioniert offline für Seiten, die du schon geöffnet hast, und speichert deinen Fortschritt auf diesem Gerät.', installGo: 'Installieren', iosKeepTitle: 'Deinen Fortschritt auf iPhone und iPad behalten', iosKeepHow: 'Tippe auf „Teilen“ und dann auf „Zum Home-Bildschirm“.',
      introTitle: 'So funktioniert Toybox', introSteps: [['Lernen', 'Wähle eine Sprache und schaffe kleine Teile von je ein paar Minuten.'], ['Wiederholen', 'Was du gelernt hast, kommt am nächsten Tag wieder, dann immer seltener, damit es hängen bleibt.'], ['Spielen', 'Spiel, was du kannst, noch einmal in der Arcade, einem Rhythmusspiel.']], introGo: 'Sprache wählen', introClose: 'Schließen',
      reviewTitle: 'Heutige Wiederholung', reviewNone: 'Heute gibt es nichts zu wiederholen', reviewTomorrow: n => `Morgen: etwa ${n}`, reviewGrad: n => `${n} gemeistert`,
      cheer: {
        due: ['Ein paar Minuten jetzt halten die Wörter monatelang.', 'Wenig und oft schlägt viel und selten.', 'Das Schwierige hast du schon geschafft. Nur ein kurzer Check.'],
        done: ['Fertig für heute. Bis morgen!', 'Gut gemacht: Jede Wiederholung lässt die Erinnerung länger halten.', 'Das war die heutige Runde. Dranbleiben zahlt sich aus.'],
        rest: ['Heute ist nichts fällig. Ein guter Tag für neue Wörter!', 'Freier Tag: Deine Boxen ruhen sich aus.']
      }, reviewDone: 'Heutige Wiederholung erledigt', reviewBoxes: 'Wiederholungsboxen',
      boxLabel: n => `Box ${n}`, gradLabel: 'Gemeistert',
      saveFile: 'Als Datei speichern', loadFile: 'Aus Datei laden', fileSaved: name => `Gespeichert als ${name}.`, fileBad: 'Diese Datei ist keine Toybox-Sicherung.',
      totalSteps: n => `${n} ${n === 1 ? 'Etappe' : 'Etappen'}`,
      arcadeGo: 'Spielen',
      backupNote: 'Der Fortschritt wird nur in diesem Browser gespeichert. Kopiere einen Sicherungscode, um ihn aufzubewahren oder auf ein anderes Gerät zu übertragen.',
      copy: 'Sicherungscode kopieren',
      restore: 'Mit Code wiederherstellen',
      paste: 'Füge deinen Sicherungscode hier ein',
      apply: 'Wiederherstellen',
      copied: 'Kopiert. Bewahre ihn an einem sicheren Ort auf, etwa in einer Notiz oder einer Nachricht an dich selbst.',
      copyFailed: 'Kopiere diesen Code und bewahre ihn sicher auf:',
      invalid: 'Dieser Code sieht nicht richtig aus.',
      iosTip: 'Füge Toybox auf dem iPhone zum Home-Bildschirm hinzu. Safari löscht den gespeicherten Fortschritt sonst eventuell, wenn du eine Woche nicht vorbeischaust.'
    }
  };

  // zh-Hant (Traditional Chinese) reads the zh-Hans texts; shared/hant.js converts them on the page
  TEXT['zh-Hant'] = TEXT['zh-Hans'];

  // Text fields are keyed by language id; English is the fallback (zh-Hant falls back to zh-Hans first)
  // A level step made of small parts (about 50 items each) that share one study app.
  // counts: { words: [49, 49], chars: [50], grammar: [44] }
  // Part sizes of the sentence levels (English and French share one set: sentences/src/<level>.txt)
  // BEGIN SENT_SIZES (written by sentences/tools/build.py; do not edit by hand)
  const SENT_SIZES = {
    'c2': {"grammar":[40,40],"examples":[40],"talk":[30,30],"reading":[24]},
    'es-a1': {"grammar":[40,40],"talk":[30,30],"words":[50,53,51,50,50,50],"reading":[24]},
    'ko-topik1': {"words":[50,51,50,50,52,50],"grammar":[40,40],"talk":[30,30],"reading":[24]},
    'ko-hangul': {"batchim":[50]},
    'es-sounds': {"sounds":[51],"spelling":[41]},
    'en-a1': {"grammar":[40,40],"talk":[30,30],"words":[50,51,50,50,51,50],"reading":[24]},
    'en-sounds': {"sounds":[50],"spelling":[41]},
    'es-a2': {"grammar":[40,40],"talk":[30,30],"words":[50,50,50,51,50,50],"reading":[24]},
    'fr-a1': {"grammar":[40,40],"talk":[30,30],"words":[50,52,50,50,51,51],"reading":[24]},
    'ja-kana': {"hiraganaPlus":[25,33],"katakana":[46],"katakanaPlus":[25,45]},
    'ja-n5': {"words":[50,51,51,52,53,50,52,51],"grammar":[40,40],"talk":[30,30],"reading":[24]},
    'ko-topik2': {"words":[50,50,50,51,50,50],"grammar":[40,40],"talk":[30,30],"reading":[24]},
    'fr-sounds': {"sounds":[50],"spelling":[43]},
    'es-b1': {"grammar":[40,40],"talk":[30,30],"words":[50,50,50,50,50,50],"reading":[24]},
    'ko-topik3': {"words":[50,50,50,50,50,50],"grammar":[40,40],"talk":[30,30],"reading":[24]},
    'en-a2': {"grammar":[40,40],"talk":[30,30],"words":[50,50,50,50,50,50],"reading":[24]},
    'es-b2': {"grammar":[40,40],"talk":[30,30],"words":[50,50,50,50,50,50],"reading":[24]},
    'ko-topik4': {"words":[50,50,50,50,50,50],"grammar":[40,40],"talk":[30,30],"reading":[24]},
    'ja-n4': {"words":[50,51,53,51,50,50,51,50],"grammar":[40,40],"talk":[30,30],"reading":[24]},
    'en-b1': {"grammar":[40,40],"talk":[30,30],"words":[50,50,50,50,50,50],"reading":[24]},
    'es-c1': {"grammar":[40,40],"talk":[30,30],"words":[50,50,50,50,50,50],"reading":[24]},
    'ko-topik5': {"words":[50,50,50,50,50,50],"grammar":[40,40],"talk":[30,30],"reading":[24]},
    'es-c2': {"grammar":[40,40],"talk":[30,30],"words":[50,50,50,50,50,50],"reading":[24]},
    'en-b2': {"grammar":[40,40],"talk":[30,30],"words":[50,50,50,50,50,50],"reading":[24]},
    'ja-n3': {"words":[50,50,50,50,50,50,50,50],"grammar":[40,40],"talk":[30,30],"reading":[24]},
    'ko-topik6': {"words":[50,50,50,50,50,50],"grammar":[40,40],"talk":[30,30],"reading":[24]},
    'en-c1': {"grammar":[40,40],"talk":[30,30],"words":[50,50,50,50,50,50],"reading":[24]},
    'ja-n2': {"words":[50,50,50,50,50,50,50,50],"grammar":[40,40],"talk":[30,30],"reading":[24]},
    'en-c2': {"words":[50,50,50,50,50,50]},
    'fr-a2': {"grammar":[40,40],"talk":[30,30],"words":[50,50,50,50,50,50],"reading":[24]},
    'ja-n1': {"words":[50,50,50,50,50,50,50,50],"grammar":[40,40],"talk":[30,30],"reading":[24]},
    'fr-b1': {"grammar":[40,40],"talk":[30,30],"words":[50,50,50,50,50,50],"reading":[24]},
    'fr-b2': {"grammar":[40,40],"talk":[30,30],"words":[50,50,50,50,50,50],"reading":[24]},
    'fr-c1': {"grammar":[40,40],"talk":[30,30],"words":[50,50,50,50,50,50],"reading":[24]},
    'fr-c2': {"words":[50,50,50,50,50,50]},
  };
  // END SENT_SIZES
  // Each part has a short name saying what is in it and may carry a goal: { why, can } (why it is worth learning, what
  // you can do after it). They live in shared/part-names.js and shared/part-goals.js (generated, about 1.1 MB
  // together), which only the level pages load, before this file: the tab pages draw without them, so a part's
  // title and goal stay null until nameParts() finds them (Today shows the name the study app saved, see continueCard)
  // Every level lists its parts in the same order (the course template): script and sounds, words, grammar,
  // conversation, example sentences, reading, typing; kinds not listed keep their own order after these
  const KIND_ORDER = ['tones', 'initials', 'finals', 'sounds', 'spelling', 'hiraganaPlus', 'katakana', 'katakanaPlus', 'batchim',
    'words', 'tonedrill', 'grammar', 'talk', 'examples', 'reading', 'typing'];
  const kindRank = k => (KIND_ORDER.includes(k) ? KIND_ORDER.indexOf(k) : KIND_ORDER.length);
  // Every part with the set it takes its names and goals from (its own level, or a shared set such as 'c2')
  const NAMED = [];
  // (kinds switched off in shared/app.js, OFF_KINDS, are left out: words only)
  const OFF_KINDS = (window.ToyboxApp && ToyboxApp.offKinds) || [];
  function makeParts(app, level, counts, from = level) {
    return Object.entries(counts).filter(([kind]) => !OFF_KINDS.includes(kind)).sort((a, b) => kindRank(a[0]) - kindRank(b[0])).flatMap(([kind, sizes]) => sizes.map((total, i) => {
      const part = {
        kind,
        n: i + 1,
        title: null,
        goal: null,
        total,
        storageKey: `${level}-${kind}-${i + 1}-v1`,
        href: `${app}?set=${level}-${kind}-${i + 1}`
      };
      NAMED.push([part, from, i]);
      return part;
    }));
  }
  // Names and goals from the files that are loaded (sentence levels first, then the Chinese sets)
  function nameParts() {
    const N = window.ToyboxPartNames, G = window.ToyboxPartGoals;
    NAMED.forEach(([part, from, i]) => {
      const at = set => (set && set[part.kind] && set[part.kind][i]) || null;
      if (N) part.title = at(N.SENT_TITLES[from] || N.PART_TITLES[from]);
      if (G) part.goal = at(G.SENT_GOALS[from] || G.PART_GOALS[from]);
    });
  }

  // A course's glyph is the way its own speakers name the language, as one sign (2026-11-14; the arcade's neon signs
  // show the same six): EN, ES, FR (also ISO 639-1), 汉 (汉语), 日 (日本語) and ᄒᆞᆫ (한 as Hunminjeongeum wrote it, with
  // arae-a). ᄒᆞᆫ is drawn here: fonts seldom compose old Hangul. Thin horizontals and thick verticals, as in the
  // Myeongjo the other glyphs are set in; it takes the size and colour of the text around it (.glyph-svg)
  const GLYPH_HON = '<svg class="glyph-svg" viewBox="0 0 100 100" aria-hidden="true"><path class="k" d="M50 5V15M20 68V90"/><path class="t" d="M15 22H85M20 90H87M36 39a14 14 0 1 0 28 0a14 14 0 1 0-28 0"/><circle cx="50" cy="62" r="5.2"/></svg>';
  // Language of each course glyph, so serif fonts are matched per script
  const GLYPH_LANG = { japanese: 'ja', chinese: 'zh-Hans', korean: 'ko', english: 'en', french: 'fr', spanish: 'es' };

  // ACCA BT: [part id, syllabus code, live outcomes, title] in code order, and the parts that have content
  const ACCA_BT_PARTS = [
          ['a1', 'A1', 5, 'Purpose and types of organisation'], ['a2', 'A2', 4, 'Stakeholders'], ['a3', 'A3', 4, 'Political and legal factors'],
          ['a4', 'A4', 7, 'Macroeconomic factors'], ['a5', 'A5', 5, 'Microeconomic factors'], ['a6', 'A6', 3, 'Social and demographic factors'],
          ['a7', 'A7', 3, 'Technological factors'], ['a9', 'A8', 3, 'Environmental and sustainability factors'], ['a8', 'A9', 6, 'Competitive factors'],
          ['b1', 'B1', 2, 'Formal and informal organisation'], ['b2', 'B2', 6, 'Organisational structure'], ['b3', 'B3', 3, 'Organisational culture'],
          ['b4', 'B4', 4, 'Committees and corporate governance'], ['b5', 'B5', 2, 'Sustainable business practices'],
          ['c1', 'C1', 3, 'Accounting and other business functions'], ['c2', 'C2', 5, 'Accounting and finance functions'], ['c3', 'C3', 5, 'Regulation and financial crime'],
          ['c4', 'C4', 2, 'Financial information'], ['c5', 'C5', 3, 'Financial systems and technology'], ['c6', 'C6', 3, 'Internal controls'], ['c7', 'C7', 5, 'Advances in technology'],
          ['d1', 'D1', 5, 'Leadership, management and supervision'], ['d2', 'D2', 1, 'Individual and group behaviour'], ['d3', 'D3', 3, 'Teams'],
          ['d4', 'D4', 3, 'Motivation'], ['d5', 'D5', 3, 'Learning and training'], ['d6', 'D6', 1, 'Performance appraisal'],
          ['e1', 'E1', 1, 'Personal effectiveness'], ['e2', 'E2', 1, 'Ineffectiveness at work'], ['e3', 'E3', 3, 'Competence and personal development'],
          ['e4', 'E4', 1, 'Conflict'], ['e5', 'E5', 2, 'Communicating in business'],
          ['f1', 'F1', 3, 'Fundamental principles'], ['f2', 'F2', 3, 'Regulators and professional bodies'], ['f3', 'F3', 1, 'Corporate codes of ethics'], ['f4', 'F4', 2, 'Ethical conflicts and dilemmas']
        ];
  const ACCA_BT_LIVE = ['a1', 'a2', 'a3', 'a4', 'a5', 'a6', 'a7', 'a8', 'a9', 'b1', 'b2', 'b3', 'b4', 'b5', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'd1', 'd2', 'd3', 'd4', 'd5', 'd6', 'e1', 'e2', 'e3', 'e4', 'e5', 'f1', 'f2', 'f3', 'f4'];
  // ACCA MA, the same way (acca/ma/data/outcomes.js)
  const ACCA_MA_PARTS = [
          ['a1', 'A1', 4, 'Accounting for management'], ['a2', 'A2', 3, 'Sources of data'], ['a3', 'A3', 5, 'Cost classification'], ['a4', 'A4', 2, 'Presenting information'],
          ['b1', 'B1', 1, 'Sampling methods'], ['b2', 'B2', 9, 'Analytical techniques in budgeting and forecasting'], ['b3', 'B3', 6, 'Summarising and analysing data'], ['b4', 'B4', 1, 'Spreadsheets'],
          ['c1a', 'C1(a)', 8, 'Accounting for materials'], ['c1b', 'C1(b)', 5, 'Accounting for labour'], ['c1c', 'C1(c)', 6, 'Accounting for overheads'], ['c2', 'C2', 4, 'Absorption and marginal costing'],
          ['c3', 'C3', 8, 'Cost accounting methods'], ['c4', 'C4', 1, 'Alternative cost accounting principles'],
          ['d1', 'D1', 2, 'Nature and purpose of budgeting'], ['d2', 'D2', 6, 'Budget preparation'], ['d3', 'D3', 2, 'Flexible budgets'], ['d4', 'D4', 7, 'Asset budgeting and investment appraisal'],
          ['d5', 'D5', 4, 'Budgetary control and reporting'], ['d6', 'D6', 3, 'Behavioural aspects of budgeting'],
          ['e1', 'E1', 2, 'Standard costing system'], ['e2', 'E2', 8, 'Variance calculations and analysis'], ['e3', 'E3', 2, 'Reconciling budgeted and actual profit'],
          ['f1', 'F1', 2, 'Performance measurement: overview'], ['f2', 'F2', 9, 'Performance measurement: application'], ['f3', 'F3', 2, 'Cost reduction and value enhancement'], ['f4', 'F4', 5, 'Monitoring performance and reporting']
        ];
  const ACCA_MA_LIVE = ['a1', 'a2', 'a3', 'a4', 'b1', 'b2', 'b3', 'b4', 'c1a', 'c1b', 'c1c', 'c2', 'c3', 'c4', 'd1', 'd2', 'd3', 'd4', 'd5', 'd6', 'e1', 'e2', 'e3', 'f1', 'f2', 'f3', 'f4'];
  // ACCA FA, the same way (acca/fa/data/outcomes.js)
  const ACCA_FA_PARTS = [
          ['a1', 'A1', 3, 'The purpose of financial statements'], ['a2', 'A2', 1, 'Stakeholders’ needs'], ['a3', 'A3', 2, 'The main elements of financial statements'], ['a4', 'A4', 2, 'The regulatory framework'],
          ['a5', 'A5', 2, 'Governance and directors’ duties'], ['b1', 'B1', 2, 'Key principles and concepts'], ['b2', 'B2', 1, 'Qualities of useful financial information'], ['c1', 'C1', 5, 'Double entry and accounting records'],
          ['c2', 'C2', 3, 'Ledger accounts and journal entries'], ['d1', 'D1', 4, 'Sales and purchases'], ['d2', 'D2', 2, 'Cash'], ['d3', 'D3', 5, 'Inventories'],
          ['d4', 'D4', 7, 'Tangible non-current assets'], ['d5', 'D5', 5, 'Depreciation'], ['d6', 'D6', 4, 'Intangible assets and amortisation'], ['d7', 'D7', 4, 'Accruals, prepayments, accrued and deferred income'],
          ['d8', 'D8', 6, 'Receivables and payables'], ['d9', 'D9', 4, 'Provisions and contingencies'], ['d10', 'D10', 8, 'Capital structure and finance costs'], ['e1', 'E1', 4, 'Bank reconciliations'],
          ['e2', 'E2', 4, 'Payables account reconciliations'], ['f1', 'F1', 2, 'Trial balance'], ['f2', 'F2', 3, 'Correction of errors'], ['f3', 'F3', 2, 'Suspense accounts'],
          ['g1', 'G1', 2, 'Statement of financial position'], ['g2', 'G2', 4, 'Statement of profit or loss and other comprehensive income'], ['g3', 'G3', 2, 'Disclosure notes'], ['g4', 'G4', 2, 'Events after the reporting period'],
          ['g5', 'G5', 7, 'Statement of cash flows'], ['g6', 'G6', 2, 'Incomplete records'], ['h1', 'H1', 5, 'Subsidiaries'], ['h2', 'H2', 2, 'Associates'],
          ['i1', 'I1', 1, 'Why financial statements are analysed'], ['i2', 'I2', 3, 'Ratios'], ['i3', 'I3', 2, 'Analysis of financial statements']
        ];
  const ACCA_FA_LIVE = ['a1', 'a2', 'a3', 'a4', 'a5', 'b1', 'b2', 'c1', 'c2', 'd1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7', 'd8', 'd9', 'd10', 'e1', 'e2', 'f1', 'f2', 'f3', 'g1', 'g2', 'g3', 'g4', 'g5', 'g6', 'h1', 'h2', 'i1', 'i2', 'i3'];
  // ACCA LW (Global variant), the same way (acca/lw/data/outcomes.js)
  const ACCA_LW_PARTS = [
          ['a1', 'A1', 5, 'Business, political and legal systems'], ['a2', 'A2', 4, 'International trade and conflict of laws'], ['a3', 'A3', 6, 'Alternative dispute resolution'], ['b1', 'B1', 5, 'The CISG and ICC Incoterms'],
          ['b2', 'B2', 9, 'Obligations of seller and buyer'], ['c1', 'C1', 7, 'Transport documents and payment'], ['d1', 'D1', 4, 'Agency law'], ['d2', 'D2', 5, 'Partnerships'],
          ['d3', 'D3', 5, 'Corporations and legal personality'], ['d4', 'D4', 8, 'Forming and constituting a company'], ['e1', 'E1', 6, 'Share capital'], ['e2', 'E2', 6, 'Loan capital'],
          ['e3', 'E3', 4, 'Capital maintenance and dividends'], ['f1', 'F1', 7, 'Company directors'], ['f2', 'F2', 3, 'Other company officers'], ['f3', 'F3', 4, 'Company meetings and resolutions'],
          ['g1', 'G1', 7, 'Insolvency and administration'], ['h1', 'H1', 8, 'Fraudulent and criminal behaviour']
        ];
  // ACCA FR, the same way (acca/fr/data/outcomes.js)
  const ACCA_FR_PARTS = [
          ['a1', 'A1',5, 'The Conceptual Framework and useful information'], ['a2', 'A2',4, 'Recognition and measurement'], ['a3', 'A3',5, 'The regulatory framework'], ['a4', 'A4',7, 'Groups and consolidation: the principles'],
          ['b1', 'B1',5, 'Property, plant and equipment'], ['b2', 'B2',3, 'Intangible assets'], ['b3', 'B3',4, 'Impairment of assets'], ['b4', 'B4',2, 'Inventories and agriculture'],
          ['b5', 'B5',6, 'Financial instruments'], ['b6', 'B6',3, 'Leases'], ['b7', 'B7',6, 'Provisions and events after the reporting period'], ['b8', 'B8',3, 'Taxation'],
          ['b9', 'B9',6, 'Reporting performance'], ['b10', 'B10',6, 'Revenue'], ['b11', 'B11',1, 'Government grants'], ['b12', 'B12',2, 'Foreign currency transactions'],
          ['c1', 'C1',4, 'Limits of financial statements'], ['c2', 'C2',5, 'Ratios and interpretation'], ['c3', 'C3',4, 'Limits of interpretation'], ['c4', 'C4',1, 'Not-for-profit and public sector entities'],
          ['d1', 'D1',4, 'Single entity financial statements'], ['d2', 'D2',8, 'Consolidated financial statements']
        ];
  // ACCA AA, the same way (acca/aa/data/outcomes.js)
  const ACCA_AA_PARTS = [
          ['a1', 'A1', 6, 'Audit and other assurance work'], ['a2', 'A2', 8, 'Regulating external audit'], ['a3', 'A3', 6, 'Corporate governance and audit committees'], ['a4', 'A4', 5, 'Professional ethics'],
          ['b1', 'B1', 4, 'Taking on an audit client'], ['b2', 'B2', 2, 'Scepticism and judgement'], ['b3', 'B3', 4, 'Audit risk and materiality'], ['b4', 'B4', 3, 'Understanding the client'],
          ['b5', 'B5', 3, 'Fraud, laws and regulations'], ['b6', 'B6', 7, 'Audit planning and documentation'], ['c1', 'C1', 3, 'The five parts of internal control'], ['c2', 'C2', 3, 'Recording and evaluating controls'],
          ['c3', 'C3', 7, 'Tests of controls in each system'], ['c4', 'C4', 3, 'Reporting control weaknesses'], ['c5', 'C5', 3, 'Internal audit and external audit'], ['c6', 'C6', 5, 'What internal audit does'],
          ['d1', 'D1', 3, 'Assertions and audit evidence'], ['d2', 'D2', 5, 'Substantive procedures'], ['d3', 'D3', 4, 'Audit sampling'], ['d4', 'D4', 8, 'Auditing the figures in the accounts'],
          ['d5', 'D5', 2, 'Data analytics and audit software'], ['d6', 'D6', 4, 'Relying on the work of others'], ['d7', 'D7', 1, 'Auditing not-for-profit organisations'], ['e1', 'E1', 2, 'Events after the year end'],
          ['e2', 'E2', 6, 'Going concern'], ['e3', 'E3', 3, 'Written representations'], ['e4', 'E4', 4, 'Final review and uncorrected misstatements'], ['e5', 'E5', 5, 'The auditor’s report']
        ];
  // ACCA PM, the same way (acca/pm/data/outcomes.js)
  const ACCA_PM_PARTS = [
          ['a1', 'A1', 5, 'Information systems'], ['a2', 'A2', 4, 'Using and controlling information'], ['a3', 'A3', 5, 'Big data and analytics'],
          ['b1', 'B1', 3, 'Activity-based costing'], ['b2', 'B2', 3, 'Target costing'], ['b3', 'B3', 3, 'Life-cycle costing'], ['b4', 'B4', 4, 'Throughput accounting'],
          ['b5', 'B5', 4, 'Environmental accounting'], ['c1', 'C1', 3, 'Relevant costs'], ['c2', 'C2', 6, 'Break-even analysis'], ['c3', 'C3', 5, 'Scarce resources'],
          ['c4', 'C4', 7, 'Pricing decisions'], ['c5', 'C5', 4, 'Make or buy'], ['c6', 'C6', 5, 'Risk and uncertainty'], ['d1', 'D1', 8, 'Budget systems'],
          ['d2', 'D2', 5, 'Forecasting and learning curves'], ['d3', 'D3', 5, 'Standard costing'], ['d4', 'D4', 4, 'Mix and yield variances'], ['d5', 'D5', 2, 'Sales mix variances'],
          ['d6', 'D6', 4, 'Planning and operational variances'], ['d7', 'D7', 5, 'Variances and behaviour'], ['e1', 'E1', 7, 'Performance measures'],
          ['e2', 'E2', 6, 'Divisions and transfer prices'], ['e3', 'E3', 4, 'Public and not-for-profit']
        ];
  // ACCA FM, the same way (acca/fm/data/outcomes.js)
  const ACCA_FM_PARTS = [
          ['a1', 'A1', 2, 'What financial management is'], ['a2', 'A2', 2, 'Financial objectives and strategy'], ['a3', 'A3', 4, 'Stakeholders and their objectives'],
          ['a4', 'A4', 2, 'Objectives of not-for-profit bodies'], ['b1', 'B1', 3, 'The economy and government policy'], ['b2', 'B2', 5, 'Financial markets and institutions'],
          ['b3', 'B3', 3, 'Money markets'], ['c1', 'C1', 3, 'What working capital is'], ['c2', 'C2', 6, 'Inventory, receivables, payables and cash'],
          ['c3', 'C3', 2, 'Working capital needs and funding'], ['d1', 'D1', 6, 'Investment appraisal methods'], ['d2', 'D2', 3, 'Inflation and tax in DCF'],
          ['d3', 'D3', 4, 'Risk and uncertainty in appraisal'], ['d4', 'D4', 3, 'Lease or buy, replacement, rationing'], ['e1', 'E1', 5, 'Sources of finance and raising it'],
          ['e2', 'E2', 4, 'The cost of capital'], ['e3', 'E3', 4, 'Finance, gearing and risk'], ['e4', 'E4', 4, 'Capital structure theories'],
          ['e5', 'E5', 3, 'Finance for small businesses'], ['f1', 'F1', 2, 'Why and how businesses are valued'], ['f2', 'F2', 3, 'Valuing shares'],
          ['f3', 'F3', 1, 'Valuing debt and preference shares'], ['f4', 'F4', 3, 'Market efficiency in practice'], ['g1', 'G1', 2, 'Currency and interest rate risk'],
          ['g2', 'G2', 3, 'Why exchange and interest rates move'], ['g3', 'G3', 4, 'Hedging currency risk'], ['g4', 'G4', 2, 'Hedging interest rate risk']
        ];
  // ACCA TX-UK, the same way (acca/tx/data/outcomes.js)
  const ACCA_TX_PARTS = [
          ['a1','A1',2,'What tax is for'],['a2','A2',5,'Tax law, HMRC and ethics'],['a3','A3',2,'Self-assessment and tax returns'],['a4','A4',4,'Deadlines, payments and records'],['a5','A5',2,'Compliance checks and appeals'],['a6','A6',1,'Interest and penalties'],
          ['b1','B1',1,'Who pays UK income tax'],['b2','B2',5,'Employment income and benefits'],['b3','B3',8,'Trading profits, losses and partners'],['b4','B4',6,'Property and investment income'],['b5','B5',6,'The income tax computation'],['b6','B6',3,'National insurance contributions'],['b7','B7',3,'Pensions and income tax planning'],
          ['c1','C1',2,'What capital gains tax covers'],['c2','C2',5,'Working out gains and losses'],['c3','C3',2,'Chattels and the family home'],['c4','C4',4,'Gains on shares'],['c5','C5',2,'Capital gains tax payable'],['c6','C6',3,'Gains reliefs and planning'],
          ['d1','D1',4,'Transfers of value'],['d2','D2',4,'Tax on lifetime gifts and on death'],['d3','D3',2,'Exemptions and planning'],['d4','D4',1,'Paying inheritance tax'],
          ['e1','E1',2,'Accounting periods and residence'],['e2','E2',6,'Taxable total profits'],['e3','E3',4,'Company chargeable gains'],['e4','E4',1,'The corporation tax computation'],['e5','E5',2,'Groups of companies'],['e6','E6',1,'Corporation tax planning'],
          ['f1','F1',3,'Registering for VAT'],['f2','F2',7,'Working out VAT'],['f3','F3',1,'VAT special schemes']
        ];
  const ACCA_TX_LIVE = ['a1', 'a2', 'a3', 'a4', 'a5', 'a6', 'b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'd1', 'd2', 'd3', 'd4', 'e1', 'e2', 'e3', 'e4', 'e5', 'e6', 'f1', 'f2', 'f3'];
  const ACCA_FM_LIVE = ['a1', 'a2', 'a3', 'a4', 'b1', 'b2', 'b3', 'c1', 'c2', 'c3', 'd1', 'd2', 'd3', 'd4', 'e1', 'e2', 'e3', 'e4', 'e5', 'f1', 'f2', 'f3', 'f4', 'g1', 'g2', 'g3', 'g4'];
  const ACCA_PM_LIVE = ['a1', 'a2', 'a3', 'b1', 'b2', 'b3', 'b4', 'b5', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'd1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7', 'e1', 'e2', 'e3'];
  const ACCA_AA_LIVE = ['a1', 'a2', 'a3', 'a4', 'b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'd1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7', 'e1', 'e2', 'e3', 'e4', 'e5'];
  const ACCA_FR_LIVE = ['a1', 'a2', 'a3', 'a4', 'b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'b8', 'b9', 'b10', 'b11', 'b12', 'c1', 'c2', 'c3', 'c4', 'd1', 'd2'];
  const ACCA_LW_LIVE = ['a1', 'a2', 'a3', 'b1', 'b2', 'c1', 'd1', 'd2', 'd3', 'd4', 'e1', 'e2', 'e3', 'f1', 'f2', 'f3', 'g1', 'h1'];
  const COURSES = [
    {
      id: 'japanese',
      glyph: '日',
      glyphClass: 'glyph-ja',
      color: '#d9452b',
      name: { en: 'Japanese', fr: 'Japonais', 'zh-Hans': '日语', ja: '日本語', ko: '일본어', de: 'Japanisch' },
      goal: { en: 'From the first kana to the art of the unsaid', fr: 'Du premier kana à l’art du non-dit', 'zh-Hans': '从第一个假名，到言外之意的艺术', ja: 'はじめの一文字から、行間を読む日本語へ', ko: '첫 가나에서, 말하지 않아도 통하는 일본어까지', de: 'Vom ersten Kana bis zur Kunst des Ungesagten' },
      steps: [
        {
          id: 'kana', href: 'japanese/kana/',
          // Basic hiragana in Hiragana Studio; voiced sounds, combinations and katakana in the sentences app (ja-kana)
          parts: [{ kind: 'hiragana', n: 1, total: 55, storageKey: 'hiragana-studio-v1', href: 'hiragana/' },
            ...makeParts('sentences/', 'ja-kana', SENT_SIZES['ja-kana'])],
          name: { en: 'Hiragana and katakana', fr: 'Hiragana et katakana', 'zh-Hans': '平假名和片假名', ja: 'ひらがな・カタカナ', ko: '히라가나와 가타카나', de: 'Hiragana und Katakana' },
          desc: { en: 'The two kana scripts and their sounds', fr: 'Les deux syllabaires et leurs sons', 'zh-Hans': '两套假名及其发音', ja: '二つのかなとその音', ko: '두 가지 가나와 그 소리', de: 'Die beiden Kana-Schriften und ihre Laute' }
        },
        {
          id: 'jlpt-n5', href: 'japanese/n5/',
          parts: makeParts('sentences/', 'ja-n5', SENT_SIZES['ja-n5']),
          name: { en: 'JLPT N5', fr: 'JLPT N5', 'zh-Hans': 'JLPT N5', ja: 'JLPT N5', ko: 'JLPT N5', de: 'JLPT N5' },
          desc: { en: 'Beginner · greetings, numbers, shopping, family', fr: 'Débutant · salutations, nombres, achats, famille', 'zh-Hans': '入门 · 问候、数字、购物、家人', ja: '入門 · あいさつ、数字、買い物、家族', ko: '입문 · 인사, 숫자, 쇼핑, 가족', de: 'Anfänger · Begrüßungen, Zahlen, Einkaufen, Familie' }
        },
        {
          id: 'jlpt-n4', href: 'japanese/n4/',
          parts: makeParts('sentences/', 'ja-n4', SENT_SIZES['ja-n4']),
          name: { en: 'JLPT N4', fr: 'JLPT N4', 'zh-Hans': 'JLPT N4', ja: 'JLPT N4', ko: 'JLPT N4', de: 'JLPT N4' },
          desc: { en: 'Elementary · the past, plans, transport, health', fr: 'Élémentaire · le passé, les projets, les transports, la santé', 'zh-Hans': '初级 · 过去、计划、交通、健康', ja: '初級 · 過去、予定、交通、健康', ko: '초급 · 지난 일, 계획, 교통, 건강', de: 'Grundstufe · Vergangenheit, Pläne, Verkehr, Gesundheit' }
        },
        {
          id: 'jlpt-n3', href: 'japanese/n3/',
          parts: makeParts('sentences/', 'ja-n3', SENT_SIZES['ja-n3']),
          name: { en: 'JLPT N3', fr: 'JLPT N3', 'zh-Hans': 'JLPT N3', ja: 'JLPT N3', ko: 'JLPT N3', de: 'JLPT N3' },
          desc: { en: 'Intermediate · work, news, health, everyday paperwork, polite speech', fr: 'Intermédiaire · travail, actualité, santé, démarches, langage poli', 'zh-Hans': '中级 · 工作、新闻、健康、日常手续、敬语', ja: '中級 · 仕事、ニュース、健康、手続き、敬語', ko: '중급 · 일, 뉴스, 건강, 생활 행정, 경어', de: 'Mittelstufe · Arbeit, Nachrichten, Gesundheit, Behördengänge, Höflichkeitssprache' }
        },
        {
          id: 'jlpt-n2', href: 'japanese/n2/',
          parts: makeParts('sentences/', 'ja-n2', SENT_SIZES['ja-n2']),
          name: { en: 'JLPT N2', fr: 'JLPT N2', 'zh-Hans': 'JLPT N2', ja: 'JLPT N2', ko: 'JLPT N2', de: 'JLPT N2' },
          desc: { en: 'Upper intermediate · business, society, science, media, keigo at work', fr: 'Intermédiaire avancé · affaires, société, sciences, médias, keigo au travail', 'zh-Hans': '中高级 · 商务、社会、科学、媒体、职场敬语', ja: '中上級 · ビジネス、社会、科学、メディア、仕事の敬語', ko: '중상급 · 비즈니스, 사회, 과학, 미디어, 직장 경어', de: 'Obere Mittelstufe · Wirtschaft, Gesellschaft, Wissenschaft, Medien, Keigo im Beruf' }
        },
        {
          id: 'jlpt-n1', href: 'japanese/n1/',
          parts: makeParts('sentences/', 'ja-n1', SENT_SIZES['ja-n1']),
          name: { en: 'JLPT N1', fr: 'JLPT N1', 'zh-Hans': 'JLPT N1', ja: 'JLPT N1', ko: 'JLPT N1', de: 'JLPT N1' },
          desc: { en: 'Advanced · editorials, law and economics, literature, ceremonies, formal keigo', fr: 'Avancé · éditoriaux, droit et économie, littérature, cérémonies, keigo soutenu', 'zh-Hans': '高级 · 社论、法律与经济、文学、典礼致辞、正式敬语', ja: '上級 · 社説、法律と経済、文学、式典のあいさつ、改まった敬語', ko: '고급 · 사설, 법과 경제, 문학, 의식의 인사말, 격식 경어', de: 'Fortgeschritten · Leitartikel, Recht und Wirtschaft, Literatur, Zeremonien, förmliches Keigo' }
        }
      ]
    },
    {
      id: 'chinese',
      glyph: '汉',
      glyphClass: 'glyph-zh',
      color: '#0f8b6c',
      name: { en: 'Chinese', fr: 'Chinois', 'zh-Hans': '中文', ja: '中国語', ko: '중국어', de: 'Chinesisch' },
      goal: { en: 'From four tones to the poetry between the lines', fr: 'Des quatre tons à la poésie entre les lignes', 'zh-Hans': '从四个声调，到字里行间的诗意', ja: '四つの声調から、行間に息づく詩情へ', ko: '네 개의 성조에서, 글자 사이에 숨은 시까지', de: 'Von vier Tönen bis zur Poesie zwischen den Zeilen' },
      steps: [
        {
          id: 'pinyin', href: 'chinese/pinyin/',
          parts: makeParts('chinese/study/', 'zh-pinyin', { tones: [45], initials: [23], finals: [38] }),
          // Each part opens on a short lesson (chinese/study/lessons.js); the level page lists what it covers
          lessons: {
            tones: { cards: 10, topics: { en: 'Pitch chart · four tones and the light tone · where the mark goes · tones that change', fr: 'Schéma des hauteurs · quatre tons et ton léger · place du signe · tons qui changent', 'zh-Hans': '音高图 · 四个声调和轻声 · 标调位置 · 变调', ja: '声の高さの図・4つの声調と軽声・記号の位置・変わる声調', ko: '음높이 그림 · 1~4성과 경성 · 부호 위치 · 바뀌는 성조', de: 'Tonhöhen-Diagramm · vier Töne und der neutrale Ton · wohin das Zeichen kommt · Töne, die sich ändern' } },
            initials: { cards: 8, topics: { en: 'The puff of air (b/p) · j q x · curled tongue zh ch sh r · z c s · the buzzing i', fr: 'Le souffle (b/p) · j q x · langue retroussée zh ch sh r · z c s · le i qui bourdonne', 'zh-Hans': '送气与不送气 (b/p) · j q x · 卷舌音 zh ch sh r · z c s · 舌尖元音 i', ja: '息の強さ (b/p)・j q x・そり舌 zh ch sh r・z c s・「イ」と読まない i', ko: '바람 세기 (b/p) · j q x · 혀를 마는 zh ch sh r · z c s · "이"가 아닌 i', de: 'Der Lufthauch (b/p) · j q x · gerollte Zunge zh ch sh r · z c s · das summende i' } },
            finals: { cards: 6, topics: { en: 'Six vowels and ü · ai ei ao ou · -n or -ng · spelling shortcuts · the faces of e', fr: 'Six voyelles et ü · ai ei ao ou · -n ou -ng · raccourcis d’écriture · les visages du e', 'zh-Hans': '六个单元音和 ü · ai ei ao ou · 前鼻音与后鼻音 · 拼写省略 · e 的不同读音', ja: '6つの母音と ü・ai ei ao ou・-n と -ng・綴りの省略・e のいろいろな音', ko: '단모음과 ü · ai ei ao ou · -n과 -ng · 줄여 쓰는 규칙 · e의 여러 소리', de: 'Sechs Vokale und ü · ai ei ao ou · -n oder -ng · Schreibabkürzungen · die Gesichter des e' } }
          },
          name: { en: 'Pinyin and tones', fr: 'Pinyin et tons', 'zh-Hans': '拼音和声调', ja: 'ピンインと声調', ko: '병음과 성조', de: 'Pinyin und Töne' },
          desc: { en: 'Sounds and the four tones', fr: 'Les sons et les quatre tons', 'zh-Hans': '声母、韵母和四个声调', ja: '音と4つの声調', ko: '소리와 네 가지 성조', de: 'Laute und die vier Töne' }
        },
        {
          id: 'hsk1', href: 'chinese/hsk1/',
          parts: makeParts('chinese/study/', 'zh-hsk1', { words: [51, 50, 50, 48, 50, 45], tonedrill: [51, 50, 50, 48, 50, 45], grammar: [48], examples: [51, 50, 50, 48, 50, 45], talk: [30, 30], typing: [51, 50, 50, 48, 50, 45], reading: [24] }),
          name: { en: 'HSK 1', fr: 'HSK 1', 'zh-Hans': 'HSK 1级', ja: 'HSK 1級', ko: 'HSK 1급', de: 'HSK 1' },
          desc: { en: 'Beginner · greetings, numbers, shopping, family', fr: 'Débutant · salutations, nombres, achats, famille', 'zh-Hans': '入门 · 问候、数字、购物、家人', ja: '入門 · あいさつ、数字、買い物、家族', ko: '입문 · 인사, 숫자, 쇼핑, 가족', de: 'Anfänger · Begrüßungen, Zahlen, Einkaufen, Familie' }
        },
        {
          id: 'hsk2', href: 'chinese/hsk2/',
          parts: makeParts('chinese/study/', 'zh-hsk2', { words: [55, 66, 63, 13], tonedrill: [55, 66, 63, 13], grammar: [32, 49], examples: [55, 66, 63, 13], talk: [30, 30], typing: [55, 66, 63, 13], reading: [24] }),
          name: { en: 'HSK 2', fr: 'HSK 2', 'zh-Hans': 'HSK 2级', ja: 'HSK 2級', ko: 'HSK 2급', de: 'HSK 2' },
          desc: { en: 'Elementary · the past, plans, transport, health', fr: 'Élémentaire · le passé, les projets, les transports, la santé', 'zh-Hans': '初级 · 过去、计划、交通、健康', ja: '初級 · 過去、予定、交通、健康', ko: '초급 · 지난 일, 계획, 교통, 건강', de: 'Grundstufe · Vergangenheit, Pläne, Verkehr, Gesundheit' }
        },
        {
          id: 'hsk3', href: 'chinese/hsk3/',
          parts: makeParts('chinese/study/', 'zh-hsk3', { words: [64, 56, 41, 48, 62, 59, 66, 64, 27], tonedrill: [64, 56, 41, 48, 62, 59, 66, 64, 27], grammar: [33, 50], examples: [64, 56, 41, 48, 62, 59, 66, 64, 27], talk: [30, 30], typing: [64, 56, 41, 48, 62, 59, 66, 64, 27], reading: [24] }),
          name: { en: 'HSK 3', fr: 'HSK 3', 'zh-Hans': 'HSK 3级', ja: 'HSK 3級', ko: 'HSK 3급', de: 'HSK 3' },
          desc: { en: 'Intermediate · opinions, work and study, travel', fr: 'Intermédiaire · opinions, travail et études, voyages', 'zh-Hans': '中级 · 观点、工作与学习、旅行', ja: '中級 · 意見、仕事と勉強、旅行', ko: '중급 · 의견, 일과 공부, 여행', de: 'Mittelstufe · Meinungen, Arbeit und Studium, Reisen' }
        },
        {
          id: 'hsk4', href: 'chinese/hsk4/',
          parts: makeParts('chinese/study/', 'zh-hsk4', { words: [34, 40, 45, 37, 37, 36, 34, 38, 33, 32, 40, 62, 56, 55, 43, 25, 64, 62, 62, 24, 61, 52], tonedrill: [34, 40, 45, 37, 37, 36, 34, 38, 33, 32, 40, 62, 56, 55, 43, 25, 64, 62, 62, 24, 61, 52], grammar: [31, 45], examples: [34, 40, 45, 37, 37, 36, 34, 38, 33, 32, 40, 62, 56, 55, 43, 25, 64, 62, 62, 24, 61, 52], talk: [30, 30], typing: [34, 40, 45, 37, 37, 36, 34, 38, 33, 32, 40, 62, 56, 55, 43, 25, 64, 62, 62, 24, 61, 52], reading: [24] }),
          name: { en: 'HSK 4', fr: 'HSK 4', 'zh-Hans': 'HSK 4级', ja: 'HSK 4級', ko: 'HSK 4급', de: 'HSK 4' },
          desc: { en: 'Intermediate · news, society, formal speech', fr: 'Intermédiaire · actualité, société, registre soutenu', 'zh-Hans': '中级 · 新闻、社会、正式表达', ja: '中級 · ニュース、社会、改まった表現', ko: '중급 · 뉴스, 사회, 격식 있는 표현', de: 'Mittelstufe · Nachrichten, Gesellschaft, gehobene Sprache' }
        },
        {
          id: 'hsk5', href: 'chinese/hsk5/',
          parts: makeParts('chinese/study/', 'zh-hsk5', { words: [51, 40, 39, 35, 37, 52, 60, 35, 34, 55, 33, 33, 62, 36, 36, 31, 33, 32, 52, 50, 42, 30, 32, 31, 52, 51, 25, 46, 51, 64, 58, 57, 65, 37, 36, 34], tonedrill: [51, 40, 39, 35, 37, 52, 60, 35, 34, 55, 33, 33, 62, 36, 36, 31, 33, 32, 52, 50, 42, 30, 32, 31, 52, 51, 25, 46, 51, 64, 58, 57, 65, 37, 36, 34], grammar: [30, 41], examples: [51, 40, 39, 35, 37, 52, 60, 35, 34, 55, 33, 33, 62, 36, 36, 31, 33, 32, 52, 50, 42, 30, 32, 31, 52, 51, 25, 46, 51, 64, 58, 57, 65, 37, 36, 34], talk: [30, 30], typing: [51, 40, 39, 35, 37, 52, 60, 35, 34, 55, 33, 33, 62, 36, 36, 31, 33, 32, 52, 50, 42, 30, 32, 31, 52, 51, 25, 46, 51, 64, 58, 57, 65, 37, 36, 34], reading: [24] }),
          name: { en: 'HSK 5', fr: 'HSK 5', 'zh-Hans': 'HSK 5级', ja: 'HSK 5級', ko: 'HSK 5급', de: 'HSK 5' },
          desc: { en: 'Upper intermediate · debate, abstract topics, long texts', fr: 'Intermédiaire avancé · débats, sujets abstraits, textes longs', 'zh-Hans': '中高级 · 辩论、抽象话题、长文', ja: '中上級 · 議論、抽象的な話題、長文', ko: '중상급 · 토론, 추상적 주제, 긴 글', de: 'Obere Mittelstufe · Debatten, abstrakte Themen, lange Texte' }
        },
        {
          id: 'hsk6', href: 'chinese/hsk6/',
          parts: makeParts('chinese/study/', 'zh-hsk6', { words: [49, 51, 51, 44, 35, 49, 54, 56, 50, 36, 35, 47, 47, 40, 40, 38, 37, 37, 36, 42, 33, 32, 39, 53, 37, 37, 50, 50, 66, 33, 33, 34, 46, 45, 45, 13, 40, 39, 58, 27], tonedrill: [49, 51, 51, 44, 35, 49, 54, 56, 50, 36, 35, 47, 47, 40, 40, 38, 37, 37, 36, 42, 33, 32, 39, 53, 37, 37, 50, 50, 66, 33, 33, 34, 46, 45, 45, 13, 40, 39, 58, 27], grammar: [30, 37], examples: [49, 51, 51, 44, 35, 49, 54, 56, 50, 36, 35, 47, 47, 40, 40, 38, 37, 37, 36, 42, 33, 32, 39, 53, 37, 37, 50, 50, 66, 33, 33, 34, 46, 45, 45, 13, 40, 39, 58, 27], talk: [30, 30], typing: [49, 51, 51, 44, 35, 49, 54, 56, 50, 36, 35, 47, 47, 40, 40, 38, 37, 37, 36, 42, 33, 32, 39, 53, 37, 37, 50, 50, 66, 33, 33, 34, 46, 45, 45, 13, 40, 39, 58, 27], reading: [24] }),
          name: { en: 'HSK 6', fr: 'HSK 6', 'zh-Hans': 'HSK 6级', ja: 'HSK 6級', ko: 'HSK 6급', de: 'HSK 6' },
          desc: { en: 'Upper intermediate · nuance, academic and professional texts, literature', fr: 'Intermédiaire avancé · nuances, textes universitaires et professionnels, littérature', 'zh-Hans': '中高级 · 细微差别、学术与专业文章、文学', ja: '中上級 · ニュアンス、学術・専門の文章、文学', ko: '중상급 · 뉘앙스, 학술·전문 글, 문학', de: 'Obere Mittelstufe · Nuancen, wissenschaftliche und berufliche Texte, Literatur' }
        },
        {
          id: 'hsk7-9',
          soon: ['words', 'grammar', 'talk', 'examples', 'reading'],
          name: { en: 'HSK 7–9', fr: 'HSK 7–9', 'zh-Hans': 'HSK 7–9级', ja: 'HSK 7–9級', ko: 'HSK 7–9급', de: 'HSK 7–9' },
          desc: { en: 'Advanced · about 5,600 words', fr: 'Avancé · environ 5 600 mots', 'zh-Hans': '高级 · 约 5600 个词', ja: '上級 · 約5,600語', ko: '고급 · 단어 약 5,600개', de: 'Fortgeschritten · etwa 5600 Wörter' }
        },
        {
          id: 'chengyu', href: 'chinese/chengyu/',
          parts: makeParts('chinese/study/', 'zh-chengyu', { idioms: [50, 50, 50], phrases: [50] }),
          name: { en: 'Idioms and sayings', fr: 'Expressions et dictons', 'zh-Hans': '成语和俗语', ja: '成語とことわざ', ko: '성어와 속담', de: 'Redewendungen und Sprichwörter' },
          desc: { en: '150 chengyu, 50 sayings and slang', fr: '150 chengyu, 50 dictons et mots d\'argot', 'zh-Hans': '150个成语，50个俗语和口语', ja: '成語150、ことわざと口語50', ko: '성어 150개, 속담과 구어 50개', de: '150 Chengyu, 50 Sprüche und Slang' }
        },
        {
          id: 'zh-spoken', href: 'chinese/spoken/',
          parts: makeParts('chinese/study/', 'zh-spoken', { expressions: [50], address: [50], screen: [50] }),
          name: { en: 'Everyday and screen', fr: 'Quotidien et écrans', 'zh-Hans': '日常与影视', ja: '日常とドラマ', ko: '일상과 드라마', de: 'Alltag und Bildschirm' },
          desc: { en: 'Talk the way people really talk, on screen and off', fr: 'Parler comme on parle vraiment, à l’écran comme ailleurs', 'zh-Hans': '像真实生活和影视剧里那样说话', ja: 'ドラマでも日常でも、本当に使われる話し方', ko: '드라마 속에서도, 현실에서도 진짜 쓰는 말', de: 'So reden, wie Leute wirklich reden, in Serien und im echten Leben' }
        }
      ]
    },
    {
      id: 'korean',
      glyph: GLYPH_HON,
      glyphClass: 'glyph-ko',
      color: '#2f5bd3',
      name: { en: 'Korean', fr: 'Coréen', 'zh-Hans': '韩语', ja: '韓国語', ko: '한국어', de: 'Koreanisch' },
      goal: { en: 'An alphabet for a morning, a language for a lifetime', fr: 'Un alphabet en une matinée, une langue pour la vie', 'zh-Hans': '一个上午学会的字母，一生相伴的语言', ja: '半日で覚える文字、一生付き合える言葉', ko: '한나절에 익히는 글자, 평생 함께할 언어', de: 'Ein Alphabet für einen Vormittag, eine Sprache fürs Leben' },
      steps: [
        {
          id: 'hangul', href: 'korean/hangul/',
          // Letters and syllables in Hangul Studio; final consonants in the sentences app (sentences/src/ko-hangul.txt)
          parts: [{ kind: 'jamo', n: 1, total: 54, storageKey: 'hangul-studio-v1', href: 'hangul/' },
            ...makeParts('sentences/', 'ko-hangul', SENT_SIZES['ko-hangul'])],
          name: { en: 'Hangul', fr: 'Hangul', 'zh-Hans': '韩文字母', ja: 'ハングル', ko: '한글', de: 'Hangul' },
          desc: { en: 'Every letter, the syllables they build and final consonants', fr: 'Toutes les lettres, les syllabes et les consonnes finales', 'zh-Hans': '全部字母、音节和收音', ja: 'すべての字母、音節、パッチム', ko: '모든 자모, 음절, 받침', de: 'Alle Buchstaben, die Silben daraus und die Endkonsonanten' }
        },
        {
          id: 'topik1', href: 'korean/topik1/',
          // The sentences app teaches it: sentences/src/ko-topik1.txt (with -reading and -lessons)
          parts: makeParts('sentences/', 'ko-topik1', SENT_SIZES['ko-topik1']),
          name: { en: 'TOPIK 1', fr: 'TOPIK 1', 'zh-Hans': 'TOPIK 1级', ja: 'TOPIK 1級', ko: 'TOPIK 1급', de: 'TOPIK 1' },
          desc: { en: 'Beginner · greetings, numbers, shopping, family', fr: 'Débutant · salutations, nombres, achats, famille', 'zh-Hans': '入门 · 问候、数字、购物、家人', ja: '入門 · あいさつ、数字、買い物、家族', ko: '입문 · 인사, 숫자, 쇼핑, 가족', de: 'Anfänger · Begrüßungen, Zahlen, Einkaufen, Familie' }
        },
        {
          id: 'topik2', href: 'korean/topik2/',
          parts: makeParts('sentences/', 'ko-topik2', SENT_SIZES['ko-topik2']),
          name: { en: 'TOPIK 2', fr: 'TOPIK 2', 'zh-Hans': 'TOPIK 2级', ja: 'TOPIK 2級', ko: 'TOPIK 2급', de: 'TOPIK 2' },
          desc: { en: 'Elementary · the past, plans, transport, health', fr: 'Élémentaire · le passé, les projets, les transports, la santé', 'zh-Hans': '初级 · 过去、计划、交通、健康', ja: '初級 · 過去、予定、交通、健康', ko: '초급 · 지난 일, 계획, 교통, 건강', de: 'Grundstufe · Vergangenheit, Pläne, Verkehr, Gesundheit' }
        },
        {
          id: 'topik3', href: 'korean/topik3/',
          parts: makeParts('sentences/', 'ko-topik3', SENT_SIZES['ko-topik3']),
          name: { en: 'TOPIK 3', fr: 'TOPIK 3', 'zh-Hans': 'TOPIK 3级', ja: 'TOPIK 3級', ko: 'TOPIK 3급', de: 'TOPIK 3' },
          desc: { en: 'Intermediate · work, news and society, opinions, the written style', fr: 'Intermédiaire · travail, actualité et société, opinions, style écrit', 'zh-Hans': '中级 · 工作、新闻与社会、观点、书面体', ja: '中級 · 仕事、ニュースと社会、意見、書き言葉', ko: '중급 · 일, 뉴스와 사회, 의견, 문어체', de: 'Mittelstufe · Arbeit, Nachrichten und Gesellschaft, Meinungen, Schriftsprache' }
        },
        {
          id: 'topik4', href: 'korean/topik4/',
          parts: makeParts('sentences/', 'ko-topik4', SENT_SIZES['ko-topik4']),
          name: { en: 'TOPIK 4', fr: 'TOPIK 4', 'zh-Hans': 'TOPIK 4级', ja: 'TOPIK 4級', ko: 'TOPIK 4급', de: 'TOPIK 4' },
          desc: { en: 'Upper intermediate · economy, law, science and culture, meetings and negotiations, the written style', fr: 'Intermédiaire avancé · économie, droit, sciences et culture, réunions et négociations, style écrit', 'zh-Hans': '中高级 · 经济、法律、科学与文化、会议与谈判、书面表达', ja: '中上級 · 経済、法律、科学と文化、会議と交渉、書き言葉', ko: '중상급 · 경제, 법, 과학과 문화, 회의와 협상, 문어체', de: 'Obere Mittelstufe · Wirtschaft, Recht, Wissenschaft und Kultur, Besprechungen und Verhandlungen, Schriftsprache' }
        },
        {
          id: 'topik5', href: 'korean/topik5/',
          parts: makeParts('sentences/', 'ko-topik5', SENT_SIZES['ko-topik5']),
          name: { en: 'TOPIK 5', fr: 'TOPIK 5', 'zh-Hans': 'TOPIK 5级', ja: 'TOPIK 5級', ko: 'TOPIK 5급', de: 'TOPIK 5' },
          desc: { en: 'Advanced · finance, law, science and history, debates and presentations, formal written endings', fr: 'Avancé · finance, droit, sciences et histoire, débats et exposés, terminaisons de l’écrit soutenu', 'zh-Hans': '高级 · 金融、法律、科学与历史、辩论与学术发表、正式书面语尾', ja: '上級 · 金融、法律、科学と歴史、討論と研究発表、硬い書き言葉の語尾', ko: '고급 · 금융, 법, 과학과 역사, 토론과 발표, 격식 있는 문어 어미', de: 'Fortgeschritten · Finanzen, Recht, Wissenschaft und Geschichte, Debatten und Vorträge, gehobene schriftliche Endungen' }
        },
        {
          id: 'topik6', href: 'korean/topik6/',
          parts: makeParts('sentences/', 'ko-topik6', SENT_SIZES['ko-topik6']),
          name: { en: 'TOPIK 6', fr: 'TOPIK 6', 'zh-Hans': 'TOPIK 6级', ja: 'TOPIK 6級', ko: 'TOPIK 6급', de: 'TOPIK 6' },
          desc: { en: 'Top level · academic writing, law and diplomacy, philosophy and literature, proverbs, literary and old endings', fr: 'Niveau supérieur · écrit universitaire, droit et diplomatie, philosophie et littérature, proverbes, terminaisons littéraires et anciennes', 'zh-Hans': '最高级 · 学术写作、法律与外交、哲学与文学、俗语、文学性和古语语尾', ja: '最上級 · 学術的な文章、法律と外交、哲学と文学、ことわざ、文語と古い語尾', ko: '최고급 · 학술적 글쓰기, 법과 외교, 철학과 문학, 속담, 문어와 옛 어미', de: 'Höchste Stufe · wissenschaftliches Schreiben, Recht und Diplomatie, Philosophie und Literatur, Sprichwörter, literarische und alte Endungen' }
        }
      ]
    },
    {
      id: 'english',
      glyph: 'EN',
      glyphClass: 'glyph-latin',
      color: '#6d4bd8',
      name: { en: 'English', fr: 'Anglais', 'zh-Hans': '英语', ja: '英語', ko: '영어', de: 'Englisch' },
      goal: { en: 'The language the world meets in, from hello to the perfect phrase', fr: 'La langue où le monde se retrouve, du premier bonjour à la phrase juste', 'zh-Hans': '世界相遇的语言，从一声问候到恰到好处的一句话', ja: '世界が出会う言葉。最初のあいさつから、ぴたりと決まる一文まで', ko: '세상이 만나는 언어, 첫인사부터 꼭 맞는 한 문장까지', de: 'Die Sprache, in der sich die Welt trifft, vom ersten Hello bis zur perfekten Formulierung' },
      steps: [
        {
          id: 'en-sounds', href: 'english/sounds/',
          parts: makeParts('sentences/', 'en-sounds', SENT_SIZES['en-sounds']),
          name: { en: 'Sounds and spelling', fr: 'Sons et orthographe', 'zh-Hans': '发音与拼写', ja: '発音とつづり', ko: '발음과 철자', de: 'Laute und Rechtschreibung' },
          desc: { en: 'Hear it, say it, spell it', fr: 'L’entendre, le dire, l’écrire', 'zh-Hans': '听得出、说得出、写得对', ja: '聞いて、言って、つづる', ko: '듣고, 말하고, 쓰기', de: 'Hören, sprechen, schreiben' }
        },
        {
          id: 'en-a1', href: 'english/a1/',
          parts: makeParts('sentences/', 'en-a1', SENT_SIZES['en-a1']),
          name: { en: 'A1', fr: 'A1', 'zh-Hans': 'A1', ja: 'A1', ko: 'A1', de: 'A1' },
          desc: { en: 'Beginner · greetings, numbers, shopping, family', fr: 'Débutant · salutations, nombres, achats, famille', 'zh-Hans': '入门 · 问候、数字、购物、家人', ja: '入門 · あいさつ、数字、買い物、家族', ko: '입문 · 인사, 숫자, 쇼핑, 가족', de: 'Anfänger · Begrüßungen, Zahlen, Einkaufen, Familie' }
        },
        {
          id: 'en-a2', href: 'english/a2/',
          parts: makeParts('sentences/', 'en-a2', SENT_SIZES['en-a2']),
          name: { en: 'A2', fr: 'A2', 'zh-Hans': 'A2', ja: 'A2', ko: 'A2', de: 'A2' },
          desc: { en: 'Elementary · the past, plans, transport, health', fr: 'Élémentaire · le passé, les projets, les transports, la santé', 'zh-Hans': '初级 · 过去、计划、交通、健康', ja: '初級 · 過去、予定、交通、健康', ko: '초급 · 지난 일, 계획, 교통, 건강', de: 'Grundstufe · Vergangenheit, Pläne, Verkehr, Gesundheit' }
        },
        {
          id: 'en-b1', href: 'english/b1/',
          parts: makeParts('sentences/', 'en-b1', SENT_SIZES['en-b1']),
          name: { en: 'B1', fr: 'B1', 'zh-Hans': 'B1', ja: 'B1', ko: 'B1', de: 'B1' },
          desc: { en: 'Intermediate · opinions, work, media, feelings', fr: 'Intermédiaire · opinions, travail, médias, sentiments', 'zh-Hans': '中级 · 观点、工作、媒体、情感', ja: '中級 · 意見、仕事、メディア、気持ち', ko: '중급 · 의견, 일, 미디어, 감정', de: 'Mittelstufe · Meinungen, Arbeit, Medien, Gefühle' }
        },
        {
          id: 'en-b2', href: 'english/b2/',
          parts: makeParts('sentences/', 'en-b2', SENT_SIZES['en-b2']),
          name: { en: 'B2', fr: 'B2', 'zh-Hans': 'B2', ja: 'B2', ko: 'B2', de: 'B2' },
          desc: { en: 'Upper intermediate · debate, business, science, society', fr: 'Intermédiaire avancé · débats, affaires, sciences, société', 'zh-Hans': '中高级 · 辩论、商业、科学、社会', ja: '中上級 · 議論、ビジネス、科学、社会', ko: '중상급 · 토론, 비즈니스, 과학, 사회', de: 'Obere Mittelstufe · Debatten, Wirtschaft, Wissenschaft, Gesellschaft' }
        },
        {
          id: 'en-c1', href: 'english/c1/',
          parts: makeParts('sentences/', 'en-c1', SENT_SIZES['en-c1']),
          name: { en: 'C1', fr: 'C1', 'zh-Hans': 'C1', ja: 'C1', ko: 'C1', de: 'C1' },
          desc: { en: 'Advanced · academic English, negotiation, law, the arts', fr: 'Avancé · anglais universitaire, négociation, droit, arts', 'zh-Hans': '高级 · 学术英语、谈判、法律、艺术', ja: '上級 · 学術英語、交渉、法律、芸術', ko: '고급 · 학술 영어, 협상, 법, 예술', de: 'Fortgeschritten · Wissenschaftssprache, Verhandlungen, Recht, Kunst' }
        },
        {
          id: 'en-c2', href: 'english/c2/',
          // English-only word parts (data/en-c2.js), then the C2 set shared with the French course (data/c2.js)
          parts: [...makeParts('sentences/', 'en-c2', SENT_SIZES['en-c2']),
            ...makeParts('sentences/', 'en-c2', { grammar: [40, 40], examples: [40], talk: [30, 30], reading: [24] }, 'c2')],
          name: { en: 'C2', fr: 'C2', 'zh-Hans': 'C2', ja: 'C2', ko: 'C2', de: 'C2' },
          desc: { en: 'Proficient · nuance, law, finance, literature, idioms', fr: 'Maîtrise · nuances, droit, finance, littérature, expressions', 'zh-Hans': '精通 · 细微差别、法律、金融、文学、习语', ja: '最上級 · ニュアンス、法律、金融、文学、慣用句', ko: '최고급 · 뉘앙스, 법, 금융, 문학, 관용구', de: 'Sehr fortgeschritten · Nuancen, Recht, Finanzen, Literatur, Redewendungen' }
        }
      ]
    },
    {
      id: 'french',
      glyph: 'FR',
      glyphClass: 'glyph-latin',
      color: '#1f7a8c',
      name: { en: 'French', fr: 'Français', 'zh-Hans': '法语', ja: 'フランス語', ko: '프랑스어', de: 'Französisch' },
      goal: { en: 'From your first bonjour to the well-turned phrase', fr: 'Du premier bonjour à l’élégance de la phrase bien tournée', 'zh-Hans': '从第一声 bonjour，到字斟句酌的优雅', ja: '最初の bonjour から、洗練された言い回しへ', ko: '첫 봉주르에서, 잘 다듬은 문장의 우아함까지', de: 'Vom ersten Bonjour bis zur geschliffenen Formulierung' },
      steps: [
        {
          id: 'fr-sounds', href: 'french/sounds/',
          parts: makeParts('sentences/', 'fr-sounds', SENT_SIZES['fr-sounds']),
          name: { en: 'Sounds and spelling', fr: 'Sons et orthographe', 'zh-Hans': '发音与拼写', ja: '発音とつづり', ko: '발음과 철자', de: 'Laute und Rechtschreibung' },
          desc: { en: 'Hear it, say it, spell it', fr: 'L’entendre, le dire, l’écrire', 'zh-Hans': '听得出、说得出、写得对', ja: '聞いて、言って、つづる', ko: '듣고, 말하고, 쓰기', de: 'Hören, sprechen, schreiben' }
        },
        {
          id: 'fr-a1', href: 'french/a1/',
          parts: makeParts('sentences/', 'fr-a1', SENT_SIZES['fr-a1']),
          name: { en: 'A1', fr: 'A1', 'zh-Hans': 'A1', ja: 'A1', ko: 'A1', de: 'A1' },
          desc: { en: 'Beginner · greetings, numbers, shopping, family', fr: 'Débutant · salutations, nombres, achats, famille', 'zh-Hans': '入门 · 问候、数字、购物、家人', ja: '入門 · あいさつ、数字、買い物、家族', ko: '입문 · 인사, 숫자, 쇼핑, 가족', de: 'Anfänger · Begrüßungen, Zahlen, Einkaufen, Familie' }
        },
        {
          id: 'fr-a2', href: 'french/a2/',
          parts: makeParts('sentences/', 'fr-a2', SENT_SIZES['fr-a2']),
          name: { en: 'A2', fr: 'A2', 'zh-Hans': 'A2', ja: 'A2', ko: 'A2', de: 'A2' },
          desc: { en: 'Elementary · the past, travel, health, work', fr: 'Élémentaire · le passé, les voyages, la santé, le travail', 'zh-Hans': '初级 · 过去、旅行、健康、工作', ja: '初級 · 過去、旅行、健康、仕事', ko: '초급 · 지난 일, 여행, 건강, 일', de: 'Grundstufe · Vergangenheit, Reisen, Gesundheit, Arbeit' }
        },
        {
          id: 'fr-b1', href: 'french/b1/',
          parts: makeParts('sentences/', 'fr-b1', SENT_SIZES['fr-b1']),
          name: { en: 'B1', fr: 'B1', 'zh-Hans': 'B1', ja: 'B1', ko: 'B1', de: 'B1' },
          desc: { en: 'Intermediate · the subjunctive, complaints, work, society', fr: 'Intermédiaire · subjonctif, réclamations, travail, société', 'zh-Hans': '中级 · 虚拟式、投诉、工作、社会', ja: '中級 · 接続法、苦情、仕事、社会', ko: '중급 · 접속법, 불만 제기, 일, 사회', de: 'Mittelstufe · Subjonctif, Beschwerden, Arbeit, Gesellschaft' }
        },
        {
          id: 'fr-b2', href: 'french/b2/',
          parts: makeParts('sentences/', 'fr-b2', SENT_SIZES['fr-b2']),
          name: { en: 'B2', fr: 'B2', 'zh-Hans': 'B2', ja: 'B2', ko: 'B2', de: 'B2' },
          desc: { en: 'Upper intermediate · the past conditional, debates, meetings, the news', fr: 'Intermédiaire avancé · conditionnel passé, débats, réunions, actualité', 'zh-Hans': '中高级 · 条件式过去时、辩论、开会、新闻', ja: '中上級 · 条件法過去、議論、会議、ニュース', ko: '중상급 · 조건법 과거, 토론, 회의, 뉴스', de: 'Obere Mittelstufe · Konditional der Vergangenheit, Debatten, Besprechungen, Nachrichten' }
        },
        {
          id: 'fr-c1', href: 'french/c1/',
          parts: makeParts('sentences/', 'fr-c1', SENT_SIZES['fr-c1']),
          name: { en: 'C1', fr: 'C1', 'zh-Hans': 'C1', ja: 'C1', ko: 'C1', de: 'C1' },
          desc: { en: 'Advanced · hypotheses, inversion, presentations, diplomacy', fr: 'Avancé · hypothèses, inversion, exposés, diplomatie', 'zh-Hans': '高级 · 假设、倒装、学术报告、外交辞令', ja: '上級 · 仮定、倒置、発表、外交的な言い方', ko: '고급 · 가정, 도치, 발표, 외교적 화법', de: 'Fortgeschritten · Hypothesen, Inversion, Vorträge, Diplomatie' }
        },
        {
          id: 'fr-c2', href: 'french/c2/',
          // French-only word parts (data/fr-c2.js, which also holds the French lessons and notes of the shared parts),
          // then the C2 set shared with the English course (data/c2.js)
          parts: [...makeParts('sentences/', 'fr-c2', SENT_SIZES['fr-c2']),
            ...makeParts('sentences/', 'fr-c2', { grammar: [40, 40], examples: [40], talk: [30, 30], reading: [24] }, 'c2')],
          name: { en: 'C2', fr: 'C2', 'zh-Hans': 'C2', ja: 'C2', ko: 'C2', de: 'C2' },
          desc: { en: 'Proficient · rhetoric, French institutions, literature, idioms', fr: 'Maîtrise · rhétorique, institutions françaises, littérature, expressions', 'zh-Hans': '精通 · 修辞、法国制度、文学、习语', ja: '最上級 · 修辞、フランスの制度、文学、慣用句', ko: '최고급 · 수사법, 프랑스의 제도, 문학, 관용구', de: 'Sehr fortgeschritten · Rhetorik, französische Institutionen, Literatur, Redewendungen' }
        }
      ]
    },
    {
      id: 'spanish',
      glyph: 'ES',
      glyphClass: 'glyph-latin',
      color: '#c2410c',
      name: { en: 'Spanish', fr: 'Espagnol', 'zh-Hans': '西班牙语', ja: 'スペイン語', ko: '스페인어', de: 'Spanisch' },
      goal: { en: 'From your first hola to talking with ease', fr: 'Du premier hola à la conversation facile', 'zh-Hans': '从第一声 hola，到自如地交谈', ja: '最初の hola から、気軽な会話まで', ko: '첫 hola부터 편안한 대화까지', de: 'Vom ersten Hola bis zum mühelosen Gespräch' },
      // Spain's Spanish (es-ES) is the base; Latin American words and usage are noted in the lessons
      steps: [
        {
          id: 'es-sounds', href: 'spanish/sounds/',
          // The sentences app teaches it as word parts: sentences/src/es-sounds.txt (with -lessons)
          parts: makeParts('sentences/', 'es-sounds', SENT_SIZES['es-sounds']),
          name: { en: 'Sounds and spelling', fr: 'Sons et orthographe', 'zh-Hans': '发音与拼写', ja: '発音とつづり', ko: '발음과 철자', de: 'Laute und Rechtschreibung' },
          desc: { en: 'Hear it, say it, spell it', fr: 'L’entendre, le dire, l’écrire', 'zh-Hans': '听得出、说得出、写得对', ja: '聞いて、言って、つづる', ko: '듣고, 말하고, 쓰기', de: 'Hören, sprechen, schreiben' }
        },
        {
          id: 'es-a1', href: 'spanish/a1/',
          parts: makeParts('sentences/', 'es-a1', SENT_SIZES['es-a1']),
          name: { en: 'A1', fr: 'A1', 'zh-Hans': 'A1', ja: 'A1', ko: 'A1', de: 'A1' },
          desc: { en: 'Beginner · greetings, numbers, shopping, family', fr: 'Débutant · salutations, nombres, achats, famille', 'zh-Hans': '入门 · 问候、数字、购物、家人', ja: '入門 · あいさつ、数字、買い物、家族', ko: '입문 · 인사, 숫자, 쇼핑, 가족', de: 'Anfänger · Begrüßungen, Zahlen, Einkaufen, Familie' }
        },
        {
          id: 'es-a2', href: 'spanish/a2/',
          parts: makeParts('sentences/', 'es-a2', SENT_SIZES['es-a2']),
          name: { en: 'A2', fr: 'A2', 'zh-Hans': 'A2', ja: 'A2', ko: 'A2', de: 'A2' },
          desc: { en: 'Elementary · the past, plans, transport, health', fr: 'Élémentaire · le passé, les projets, les transports, la santé', 'zh-Hans': '初级 · 过去、计划、交通、健康', ja: '初級 · 過去、予定、交通、健康', ko: '초급 · 과거, 계획, 교통, 건강', de: 'Grundstufe · Vergangenheit, Pläne, Verkehr, Gesundheit' }
        },
        {
          id: 'es-b1', href: 'spanish/b1/',
          parts: makeParts('sentences/', 'es-b1', SENT_SIZES['es-b1']),
          name: { en: 'B1', fr: 'B1', 'zh-Hans': 'B1', ja: 'B1', ko: 'B1', de: 'B1' },
          desc: { en: 'Intermediate · opinions, work and study, travel', fr: 'Intermédiaire · opinions, travail et études, voyages', 'zh-Hans': '中级 · 观点、工作与学习、旅行', ja: '中級 · 意見、仕事と勉強、旅行', ko: '중급 · 의견, 일과 공부, 여행', de: 'Mittelstufe · Meinungen, Arbeit und Studium, Reisen' }
        },
        {
          id: 'es-b2', href: 'spanish/b2/',
          parts: makeParts('sentences/', 'es-b2', SENT_SIZES['es-b2']),
          name: { en: 'B2', fr: 'B2', 'zh-Hans': 'B2', ja: 'B2', ko: 'B2', de: 'B2' },
          desc: { en: 'Upper intermediate · news, society, formal speech', fr: 'Intermédiaire avancé · actualité, société, registre soutenu', 'zh-Hans': '中高级 · 新闻、社会、正式表达', ja: '中上級 · ニュース、社会、改まった表現', ko: '중상급 · 뉴스, 사회, 격식 있는 말', de: 'Obere Mittelstufe · Nachrichten, Gesellschaft, gehobene Sprache' }
        },
        {
          id: 'es-c1', href: 'spanish/c1/',
          parts: makeParts('sentences/', 'es-c1', SENT_SIZES['es-c1']),
          name: { en: 'C1', fr: 'C1', 'zh-Hans': 'C1', ja: 'C1', ko: 'C1', de: 'C1' },
          desc: { en: 'Advanced · debate, abstract topics, long texts', fr: 'Avancé · débats, sujets abstraits, textes longs', 'zh-Hans': '高级 · 辩论、抽象话题、长文', ja: '上級 · 議論、抽象的な話題、長文', ko: '고급 · 토론, 추상적인 주제, 긴 글', de: 'Fortgeschritten · Debatten, abstrakte Themen, lange Texte' }
        },
        {
          id: 'es-c2', href: 'spanish/c2/',
          parts: makeParts('sentences/', 'es-c2', SENT_SIZES['es-c2']),
          name: { en: 'C2', fr: 'C2', 'zh-Hans': 'C2', ja: 'C2', ko: 'C2', de: 'C2' },
          desc: { en: 'Proficient · law, literature, regional Spanish, idioms', fr: 'Maîtrise · droit, littérature, espagnol régional, expressions', 'zh-Hans': '精通 · 法律、文学、各地口语、习语', ja: '最上級 · 法律、文学、地域のことば、慣用句', ko: '최고급 · 법률, 문학, 지역 말투, 관용구', de: 'Sehr fortgeschritten · Recht, Literatur, regionales Spanisch, Redewendungen' }
        }
      ]
    },
    // ACCA exam prep (owner, 2026-11-19 and 11-20): the one course that is not a language. Its content is English
    // only (the exams are in English); the labels here follow the UI languages. Parts are the syllabus' subject areas
    // in code order, each with as many items as live outcomes (acca/<paper>/data/outcomes.js; acca/tools/check_paper.js
    // fails if they differ); a part without content yet links to the paper's page. Its review runs in the app itself
    // (reviewHref): its questions are of kinds review/ does not ask
    {
      id: 'acca',
      glyph: 'ACCA',
      glyphClass: 'glyph-latin glyph-acca',
      color: '#2f5d9b',
      noArcade: true,
      reviewHref: 'acca/review/?all=1',
      name: { en: 'ACCA', fr: 'ACCA', 'zh-Hans': 'ACCA', ja: 'ACCA', ko: 'ACCA', de: 'ACCA' },
      goal: { en: 'Pass the ACCA exams, one paper at a time', fr: 'Réussir les examens ACCA, une épreuve après l’autre', 'zh-Hans': '一科一科，通过 ACCA 考试', ja: 'ACCA の試験に一科目ずつ合格する', ko: 'ACCA 시험을 한 과목씩 합격하기', de: 'Die ACCA-Prüfungen bestehen, Fach für Fach' },
      steps: [
        {
          id: 'acca-bt', href: 'acca/bt/', group: 'knowledge',
          parts: ACCA_BT_PARTS.map(([id, code, total, title], i) => ({ kind: 'outcomes', n: i + 1, total, storageKey: `acca-bt-${id}-v1`,
            href: `acca/bt/study/?set=${id}`, soon: !ACCA_BT_LIVE.includes(id), title: { en: `${code} · ${title}` } })),
          name: { en: 'Business and Technology (BT)', fr: 'Business and Technology (BT)', 'zh-Hans': 'Business and Technology (BT)', ja: 'Business and Technology (BT)', ko: 'Business and Technology (BT)', de: 'Business and Technology (BT)' },
          desc: { en: 'Organisations, economics, management, ethics', fr: 'Organisations, économie, management, éthique', 'zh-Hans': '组织、经济、管理、职业道德', ja: '組織、経済、マネジメント、職業倫理', ko: '조직, 경제, 경영, 직업윤리', de: 'Organisationen, Wirtschaft, Management, Ethik' }
        },
        {
          id: 'acca-ma', href: 'acca/ma/', group: 'knowledge',
          parts: ACCA_MA_PARTS.map(([id, code, total, title], i) => ({ kind: 'outcomes', n: i + 1, total, storageKey: `acca-ma-${id}-v1`,
            href: `acca/ma/study/?set=${id}`, soon: !ACCA_MA_LIVE.includes(id), title: { en: `${code} · ${title}` } })),
          name: { en: 'Management Accounting (MA)', fr: 'Management Accounting (MA)', 'zh-Hans': 'Management Accounting (MA)', ja: 'Management Accounting (MA)', ko: 'Management Accounting (MA)', de: 'Management Accounting (MA)' },
          desc: { en: 'Costing, budgets, variances, performance', fr: 'Coûts, budgets, écarts, performance', 'zh-Hans': '成本、预算、差异、业绩', ja: '原価計算、予算、差異、業績', ko: '원가, 예산, 차이, 성과', de: 'Kosten, Budgets, Abweichungen, Leistung' }
        },
        {
          id: 'acca-fa', href: 'acca/fa/', group: 'knowledge',
          parts: ACCA_FA_PARTS.map(([id, code, total, title], i) => ({ kind: 'outcomes', n: i + 1, total, storageKey: `acca-fa-${id}-v1`,
            href: `acca/fa/study/?set=${id}`, soon: !ACCA_FA_LIVE.includes(id), title: { en: `${code} · ${title}` } })),
          name: { en: 'Financial Accounting (FA)', fr: 'Financial Accounting (FA)', 'zh-Hans': 'Financial Accounting (FA)', ja: 'Financial Accounting (FA)', ko: 'Financial Accounting (FA)', de: 'Financial Accounting (FA)' },
          desc: { en: 'Double entry, financial statements, groups', fr: 'Partie double, états financiers, groupes', 'zh-Hans': '复式记账、财务报表、集团', ja: '複式簿記、財務諸表、グループ', ko: '복식부기, 재무제표, 그룹', de: 'Doppelte Buchführung, Abschlüsse, Konzerne' }
        },
        {
          id: 'acca-lw', href: 'acca/lw/', group: 'skills',
          parts: ACCA_LW_PARTS.map(([id, code, total, title], i) => ({ kind: 'outcomes', n: i + 1, total, storageKey: `acca-lw-${id}-v1`,
            href: `acca/lw/study/?set=${id}`, soon: !ACCA_LW_LIVE.includes(id), title: { en: `${code} · ${title}` } })),
          name: { en: 'Corporate and Business Law (LW)', fr: 'Corporate and Business Law (LW)', 'zh-Hans': 'Corporate and Business Law (LW)', ja: 'Corporate and Business Law (LW)', ko: 'Corporate and Business Law (LW)', de: 'Corporate and Business Law (LW)' },
          desc: { en: 'Contracts, companies, directors, insolvency', fr: 'Contrats, sociétés, administrateurs, insolvabilité', 'zh-Hans': '合同、公司、董事、破产', ja: '契約、会社、取締役、倒産', ko: '계약, 회사, 이사, 도산', de: 'Verträge, Gesellschaften, Direktoren, Insolvenz' }
        },
        {
          id: 'acca-fr', href: 'acca/fr/', group: 'skills',
          parts: ACCA_FR_PARTS.map(([id, code, total, title], i) => ({ kind: 'outcomes', n: i + 1, total, storageKey: `acca-fr-${id}-v1`,
            href: `acca/fr/study/?set=${id}`, soon: !ACCA_FR_LIVE.includes(id), title: { en: `${code} · ${title}` } })),
          name: { en: 'Financial Reporting (FR)', fr: 'Financial Reporting (FR)', 'zh-Hans': 'Financial Reporting (FR)', ja: 'Financial Reporting (FR)', ko: 'Financial Reporting (FR)', de: 'Financial Reporting (FR)' },
          desc: { en: 'IFRS standards, groups, interpreting accounts', fr: 'Normes IFRS, groupes, analyse des comptes', 'zh-Hans': '国际财务报告准则、集团、报表分析', ja: 'IFRS基準、グループ、財務諸表分析', ko: 'IFRS 기준, 그룹, 재무제표 분석', de: 'IFRS-Standards, Konzerne, Abschlussanalyse' }
        },
        {
          id: 'acca-aa', href: 'acca/aa/', group: 'skills',
          parts: ACCA_AA_PARTS.map(([id, code, total, title], i) => ({ kind: 'outcomes', n: i + 1, total, storageKey: `acca-aa-${id}-v1`,
            href: `acca/aa/study/?set=${id}`, soon: !ACCA_AA_LIVE.includes(id), title: { en: `${code} · ${title}` } })),
          name: { en: 'Audit and Assurance (AA)', fr: 'Audit and Assurance (AA)', 'zh-Hans': 'Audit and Assurance (AA)', ja: 'Audit and Assurance (AA)', ko: 'Audit and Assurance (AA)', de: 'Audit and Assurance (AA)' },
          desc: { en: 'Audit planning, internal control, evidence, reporting', fr: 'Planification, contrôle interne, éléments probants, rapport', 'zh-Hans': '审计计划、内部控制、审计证据、审计报告', ja: '監査計画、内部統制、監査証拠、監査報告', ko: '감사 계획, 내부통제, 감사 증거, 감사 보고', de: 'Prüfungsplanung, internes Kontrollsystem, Prüfungsnachweise, Bestätigungsvermerk' }
        },
        {
          id: 'acca-pm', href: 'acca/pm/', group: 'skills',
          parts: ACCA_PM_PARTS.map(([id, code, total, title], i) => ({ kind: 'outcomes', n: i + 1, total, storageKey: `acca-pm-${id}-v1`,
            href: `acca/pm/study/?set=${id}`, soon: !ACCA_PM_LIVE.includes(id), title: { en: `${code} · ${title}` } })),
          name: { en: 'Performance Management (PM)', fr: 'Performance Management (PM)', 'zh-Hans': 'Performance Management (PM)', ja: 'Performance Management (PM)', ko: 'Performance Management (PM)', de: 'Performance Management (PM)' },
          desc: { en: 'Costing, decisions, budgets, performance', fr: 'Coûts, décisions, budgets, performance', 'zh-Hans': '成本核算、决策、预算、绩效', ja: '原価計算、意思決定、予算、業績', ko: '원가계산, 의사결정, 예산, 성과', de: 'Kostenrechnung, Entscheidungen, Budgets, Leistung' }
        },
        {
          id: 'acca-fm', href: 'acca/fm/', group: 'skills',
          parts: ACCA_FM_PARTS.map(([id, code, total, title], i) => ({ kind: 'outcomes', n: i + 1, total, storageKey: `acca-fm-${id}-v1`,
            href: `acca/fm/study/?set=${id}`, soon: !ACCA_FM_LIVE.includes(id), title: { en: `${code} · ${title}` } })),
          name: { en: 'Financial Management (FM)', fr: 'Financial Management (FM)', 'zh-Hans': 'Financial Management (FM)', ja: 'Financial Management (FM)', ko: 'Financial Management (FM)', de: 'Financial Management (FM)' },
          desc: { en: 'Working capital, investment appraisal, finance, risk', fr: 'Fonds de roulement, investissements, financement, risques', 'zh-Hans': '营运资本、投资评估、融资、风险', ja: '運転資本、投資評価、資金調達、リスク', ko: '운전자본, 투자 평가, 자금 조달, 위험', de: 'Working Capital, Investitionsrechnung, Finanzierung, Risiko' }
        },
        {
          id: 'acca-tx', href: 'acca/tx/', group: 'skills',
          parts: ACCA_TX_PARTS.map(([id, code, total, title], i) => ({ kind: 'outcomes', n: i + 1, total, storageKey: `acca-tx-${id}-v1`,
            href: `acca/tx/study/?set=${id}`, soon: !ACCA_TX_LIVE.includes(id), title: { en: `${code} · ${title}` } })),
          name: { en: 'Taxation (TX-UK)', fr: 'Taxation (TX-UK)', 'zh-Hans': 'Taxation (TX-UK)', ja: 'Taxation (TX-UK)', ko: 'Taxation (TX-UK)', de: 'Taxation (TX-UK)' },
          desc: { en: 'Income tax, capital gains, inheritance tax, corporation tax, VAT', fr: 'Impôt sur le revenu, plus-values, droits de succession, impôt sur les sociétés, TVA', 'zh-Hans': '个人所得税、资本利得税、遗产税、公司税、增值税', ja: '所得税、キャピタルゲイン税、相続税、法人税、付加価値税', ko: '소득세, 자본이득세, 상속세, 법인세, 부가가치세', de: 'Einkommensteuer, Veräußerungsgewinne, Erbschaftsteuer, Körperschaftsteuer, Umsatzsteuer' }
        }
      ]
    }
  ];

  // Shared with every app so the choice carries across pages
  const LANG_KEY = 'toybox-lang';

  const ICON_GLOBE = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="8" cy="8" r="6.2"/><path d="M1.8 8h12.4M8 1.8c1.8 1.7 2.6 3.8 2.6 6.2S9.8 12.5 8 14.2C6.2 12.5 5.4 10.4 5.4 8S6.2 3.5 8 1.8z"/></svg>';
  const ICON_CHEVRON = '<svg class="chevron" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 3 5 5-5 5"/></svg>';
  const ICON_BACK = '<svg class="back" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 3 5 8l5 5"/></svg>';
  const ICON_CHECK = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 8.5 3.2 3L13 4.5"/></svg>';
  const ICON_ARROW = '<svg class="arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
  // The toybox wordmark, drawn (rounded strokes, the logo's yellow and green dots as the o's) so it looks the same
  // on every device whatever fonts load
  const WORDMARK = `<svg class="wordmark" viewBox="0 0 352 132" role="img" aria-label="Toybox"><title>Toybox</title><g fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"><path d="M16 10V74Q16 92 34 92"/><path d="M4 42H32"/><path d="M106 42L128 90"/><path d="M152 42L124 112Q119 124 106 124"/><path d="M170 10V92"/><circle cx="198" cy="66" r="19"/><path d="M300 42L342 92"/><path d="M342 42L300 92"/></g><circle cx="69" cy="66" r="27" fill="#f2b33d"/><circle cx="260" cy="66" r="27" fill="#3f8f6b"/></svg>`;
  // The brand line stays the same in every language, like the wordmark (the rest of the page is localized)
  const BRAND_LINE = 'Small things to play with and use.';
  // The brand line drawn from Nunito ExtraBold (SIL Open Font Licence) outlines, so it looks the same everywhere
  const BRAND_SVG = "<svg class=\"brand-line\" viewBox=\"0 0 15983 1461\" role=\"img\" aria-label=\"Small things to play with and use.\"><title>Small things to play with and use.</title><defs><filter id=\"crayon\" x=\"-5%\" y=\"-40%\" width=\"110%\" height=\"180%\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.02\" numOctaves=\"2\" seed=\"4\" result=\"w\"/><feDisplacementMap in=\"SourceGraphic\" in2=\"w\" scale=\"40\" xChannelSelector=\"R\" yChannelSelector=\"G\" result=\"d\"/><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.028 0.05\" numOctaves=\"3\" seed=\"12\" result=\"g\"/><feColorMatrix in=\"g\" type=\"matrix\" values=\"0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -2.6 0 0 0 2.15\" result=\"mask\"/><feComposite in=\"d\" in2=\"mask\" operator=\"in\"/></filter></defs><path fill=\"currentColor\" d=\"M323 1022Q281 1022 237.5 1015.5Q194 1009 154.5 997.0Q115 985 84 967Q62 955 53.0 935.5Q44 916 46.5 896.0Q49 876 61.5 860.5Q74 845 93.5 840.5Q113 836 137 848Q178 871 226.5 882.0Q275 893 323 893Q396 893 427.0 870.5Q458 848 458 814Q458 785 436.0 768.0Q414 751 359 739L246 715Q150 695 103.5 646.5Q57 598 57 519Q57 469 78.0 428.0Q99 387 137.0 357.0Q175 327 227.5 311.0Q280 295 343 295Q399 295 453.0 308.5Q507 322 548 348Q568 360 575.5 378.5Q583 397 580.5 415.5Q578 434 565.5 448.0Q553 462 534.0 466.0Q515 470 488 457Q455 440 418.0 432.0Q381 424 342 424Q300 424 270.5 435.0Q241 446 225.5 466.0Q210 486 210 512Q210 541 231.0 559.0Q252 577 304 588L417 612Q515 633 563.0 679.5Q611 726 611 802Q611 852 591.0 892.5Q571 933 533.0 962.0Q495 991 442.0 1006.5Q389 1022 323 1022ZM767 1020Q730 1020 710.5 1000.0Q691 980 691 943V588Q691 551 710.5 531.5Q730 512 765 512Q801 512 820.0 531.5Q839 551 839 588V652L828 612Q848 566 890.0 538.0Q932 510 989 510Q1046 510 1084.0 537.0Q1122 564 1138 620H1124Q1146 569 1191.5 539.5Q1237 510 1296 510Q1353 510 1389.5 532.5Q1426 555 1444.0 600.5Q1462 646 1462 716V943Q1462 980 1442.5 1000.0Q1423 1020 1387 1020Q1350 1020 1330.5 1000.0Q1311 980 1311 943V721Q1311 672 1295.5 649.5Q1280 627 1243 627Q1200 627 1176.0 657.0Q1152 687 1152 742V943Q1152 980 1132.5 1000.0Q1113 1020 1077 1020Q1041 1020 1021.0 1000.0Q1001 980 1001 943V721Q1001 672 985.5 649.5Q970 627 933 627Q890 627 866.0 657.0Q842 687 842 742V943Q842 1020 767 1020ZM1734 1022Q1680 1022 1637.0 1001.0Q1594 980 1570.0 944.0Q1546 908 1546 863Q1546 809 1574.0 777.5Q1602 746 1665.0 732.5Q1728 719 1832 719H1885V797H1833Q1782 797 1750.5 802.5Q1719 808 1705.5 821.0Q1692 834 1692 857Q1692 885 1711.5 903.0Q1731 921 1768 921Q1797 921 1819.5 907.5Q1842 894 1855.0 870.5Q1868 847 1868 817V702Q1868 658 1848.0 639.5Q1828 621 1780 621Q1753 621 1721.5 627.5Q1690 634 1652 649Q1630 659 1613.0 653.5Q1596 648 1587.0 633.5Q1578 619 1578.0 601.5Q1578 584 1588.0 567.5Q1598 551 1621 543Q1668 524 1709.5 517.0Q1751 510 1786 510Q1863 510 1912.5 532.5Q1962 555 1987.0 601.5Q2012 648 2012 721V943Q2012 980 1994.0 1000.0Q1976 1020 1942 1020Q1908 1020 1889.5 1000.0Q1871 980 1871 943V906L1878 912Q1872 946 1852.5 970.5Q1833 995 1803.0 1008.5Q1773 1022 1734 1022ZM2292 1022Q2203 1022 2159.0 972.5Q2115 923 2115 825V374Q2115 336 2134.5 316.5Q2154 297 2191 297Q2227 297 2246.5 316.5Q2266 336 2266 374V819Q2266 860 2283.5 879.5Q2301 899 2330 899Q2338 899 2345.0 898.0Q2352 897 2360 897Q2376 895 2382.5 906.5Q2389 918 2389 952Q2389 982 2377.0 997.5Q2365 1013 2340 1018Q2330 1019 2317.0 1020.5Q2304 1022 2292 1022ZM2615 1022Q2526 1022 2482.0 972.5Q2438 923 2438 825V374Q2438 336 2457.5 316.5Q2477 297 2514 297Q2550 297 2569.5 316.5Q2589 336 2589 374V819Q2589 860 2606.5 879.5Q2624 899 2653 899Q2661 899 2668.0 898.0Q2675 897 2683 897Q2699 895 2705.5 906.5Q2712 918 2712 952Q2712 982 2700.0 997.5Q2688 1013 2663 1018Q2653 1019 2640.0 1020.5Q2627 1022 2615 1022ZM3271 1022Q3202 1022 3155.5 999.0Q3109 976 3086.5 932.0Q3064 888 3064 821V633H3022Q2994 633 2978.5 618.0Q2963 603 2963 577Q2963 549 2978.5 534.5Q2994 520 3022 520H3064V444Q3064 406 3084.0 386.5Q3104 367 3140 367Q3177 367 3196.0 386.5Q3215 406 3215 444V520H3310Q3338 520 3353.0 534.5Q3368 549 3368 577Q3368 603 3353.0 618.0Q3338 633 3310 633H3215V815Q3215 857 3234.5 878.0Q3254 899 3297 899Q3312 899 3325.0 896.0Q3338 893 3349 892Q3363 891 3372.0 900.5Q3381 910 3381 942Q3381 966 3373.0 984.0Q3365 1002 3345 1010Q3332 1015 3309.5 1018.5Q3287 1022 3271 1022ZM3515 1020Q3478 1020 3458.5 1000.0Q3439 980 3439 943V374Q3439 336 3458.5 316.5Q3478 297 3515 297Q3551 297 3570.5 316.5Q3590 336 3590 374V612H3576Q3599 563 3644.5 536.5Q3690 510 3748 510Q3807 510 3845.0 532.5Q3883 555 3902.0 600.5Q3921 646 3921 716V943Q3921 980 3901.5 1000.0Q3882 1020 3845 1020Q3809 1020 3789.5 1000.0Q3770 980 3770 943V723Q3770 672 3751.5 649.5Q3733 627 3695 627Q3647 627 3618.5 657.0Q3590 687 3590 737V943Q3590 1020 3515 1020ZM4100 1019Q4063 1019 4043.5 997.5Q4024 976 4024 937V595Q4024 555 4043.5 533.5Q4063 512 4100 512Q4136 512 4155.5 533.5Q4175 555 4175 595V937Q4175 976 4156.0 997.5Q4137 1019 4100 1019ZM4100 430Q4058 430 4035.5 410.5Q4013 391 4013 355Q4013 318 4035.5 298.5Q4058 279 4100 279Q4142 279 4164.0 298.5Q4186 318 4186 355Q4186 391 4164.0 410.5Q4142 430 4100 430ZM4358 1020Q4321 1020 4301.5 1000.0Q4282 980 4282 943V588Q4282 551 4301.5 531.5Q4321 512 4356 512Q4392 512 4411.0 531.5Q4430 551 4430 588V645L4419 612Q4442 563 4487.5 536.5Q4533 510 4591 510Q4650 510 4688.0 532.5Q4726 555 4745.0 600.5Q4764 646 4764 716V943Q4764 980 4744.5 1000.0Q4725 1020 4688 1020Q4652 1020 4632.5 1000.0Q4613 980 4613 943V723Q4613 672 4594.5 649.5Q4576 627 4538 627Q4490 627 4461.5 657.0Q4433 687 4433 737V943Q4433 1020 4358 1020ZM5103 1202Q5049 1202 4999.5 1193.0Q4950 1184 4912 1166Q4889 1156 4879.5 1140.0Q4870 1124 4871.5 1106.0Q4873 1088 4883.5 1074.0Q4894 1060 4910.0 1054.5Q4926 1049 4944 1057Q4988 1077 5025.5 1083.0Q5063 1089 5090 1089Q5154 1089 5186.0 1060.0Q5218 1031 5218 971V895H5227Q5212 941 5165.0 970.0Q5118 999 5061 999Q4995 999 4946.0 968.5Q4897 938 4870.0 882.5Q4843 827 4843 754Q4843 699 4858.5 654.0Q4874 609 4902.5 577.0Q4931 545 4971.5 527.5Q5012 510 5061 510Q5120 510 5165.5 538.5Q5211 567 5226 613L5216 645V588Q5216 551 5235.5 531.5Q5255 512 5291 512Q5327 512 5346.0 531.5Q5365 551 5365 588V954Q5365 1077 5297.5 1139.5Q5230 1202 5103 1202ZM5106 886Q5140 886 5164.5 870.0Q5189 854 5203.0 824.5Q5217 795 5217 754Q5217 692 5186.5 657.5Q5156 623 5106 623Q5072 623 5047.0 638.5Q5022 654 5008.5 683.5Q4995 713 4995 754Q4995 816 5025.0 851.0Q5055 886 5106 886ZM5660 1022Q5616 1022 5569.5 1014.0Q5523 1006 5485 987Q5465 977 5456.5 961.5Q5448 946 5449.0 930.0Q5450 914 5459.5 901.0Q5469 888 5484.5 883.5Q5500 879 5519 887Q5560 904 5594.0 911.0Q5628 918 5661 918Q5704 918 5723.5 904.5Q5743 891 5743 869Q5743 849 5730.0 839.0Q5717 829 5692 825L5587 806Q5525 795 5491.5 760.5Q5458 726 5458 672Q5458 622 5486.0 585.5Q5514 549 5563.5 529.5Q5613 510 5676 510Q5721 510 5759.0 518.0Q5797 526 5832 544Q5850 553 5857.5 568.0Q5865 583 5862.5 599.0Q5860 615 5850.0 628.0Q5840 641 5824.5 645.0Q5809 649 5789 641Q5757 626 5730.0 619.5Q5703 613 5678 613Q5633 613 5613.0 627.5Q5593 642 5593 664Q5593 681 5604.5 692.5Q5616 704 5640 708L5745 727Q5810 738 5844.0 770.5Q5878 803 5878 859Q5878 935 5818.5 978.5Q5759 1022 5660 1022ZM6464 1022Q6395 1022 6348.5 999.0Q6302 976 6279.5 932.0Q6257 888 6257 821V633H6215Q6187 633 6171.5 618.0Q6156 603 6156 577Q6156 549 6171.5 534.5Q6187 520 6215 520H6257V444Q6257 406 6277.0 386.5Q6297 367 6333 367Q6370 367 6389.0 386.5Q6408 406 6408 444V520H6503Q6531 520 6546.0 534.5Q6561 549 6561 577Q6561 603 6546.0 618.0Q6531 633 6503 633H6408V815Q6408 857 6427.5 878.0Q6447 899 6490 899Q6505 899 6518.0 896.0Q6531 893 6542 892Q6556 891 6565.0 900.5Q6574 910 6574 942Q6574 966 6566.0 984.0Q6558 1002 6538 1010Q6525 1015 6502.5 1018.5Q6480 1022 6464 1022ZM6848 1022Q6769 1022 6710.5 991.0Q6652 960 6620.0 902.0Q6588 844 6588 765Q6588 706 6606.0 659.0Q6624 612 6658.5 578.5Q6693 545 6741.0 527.5Q6789 510 6848 510Q6927 510 6985.5 541.0Q7044 572 7076.5 629.0Q7109 686 7109 765Q7109 825 7090.5 872.0Q7072 919 7038.0 953.0Q7004 987 6955.5 1004.5Q6907 1022 6848 1022ZM6848 909Q6881 909 6905.0 893.0Q6929 877 6943.0 845.5Q6957 814 6957 765Q6957 692 6927.0 657.5Q6897 623 6848 623Q6816 623 6791.5 638.0Q6767 653 6753.5 684.5Q6740 716 6740 765Q6740 838 6770.0 873.5Q6800 909 6848 909ZM9919 1020Q9889 1020 9868.0 1005.5Q9847 991 9834 959L9693 610Q9682 582 9686.0 560.5Q9690 539 9707.5 525.5Q9725 512 9756 512Q9782 512 9799.0 524.5Q9816 537 9828 572L9938 865H9915L10029 559Q10037 535 10052.5 523.5Q10068 512 10093 512Q10118 512 10133.5 524.0Q10149 536 10158 559L10270 865H10251L10360 568Q10372 536 10391.0 524.0Q10410 512 10432 512Q10460 512 10475.5 526.0Q10491 540 10493.5 562.0Q10496 584 10485 610L10345 959Q10333 990 10311.5 1005.0Q10290 1020 10260 1020Q10231 1020 10209.5 1005.0Q10188 990 10175 959L10055 647H10120L10003 958Q9991 989 9970.0 1004.5Q9949 1020 9919 1020ZM10644 1019Q10607 1019 10587.5 997.5Q10568 976 10568 937V595Q10568 555 10587.5 533.5Q10607 512 10644 512Q10680 512 10699.5 533.5Q10719 555 10719 595V937Q10719 976 10700.0 997.5Q10681 1019 10644 1019ZM10644 430Q10602 430 10579.5 410.5Q10557 391 10557 355Q10557 318 10579.5 298.5Q10602 279 10644 279Q10686 279 10708.0 298.5Q10730 318 10730 355Q10730 391 10708.0 410.5Q10686 430 10644 430ZM11067 1022Q10998 1022 10951.5 999.0Q10905 976 10882.5 932.0Q10860 888 10860 821V633H10818Q10790 633 10774.5 618.0Q10759 603 10759 577Q10759 549 10774.5 534.5Q10790 520 10818 520H10860V444Q10860 406 10880.0 386.5Q10900 367 10936 367Q10973 367 10992.0 386.5Q11011 406 11011 444V520H11106Q11134 520 11149.0 534.5Q11164 549 11164 577Q11164 603 11149.0 618.0Q11134 633 11106 633H11011V815Q11011 857 11030.5 878.0Q11050 899 11093 899Q11108 899 11121.0 896.0Q11134 893 11145 892Q11159 891 11168.0 900.5Q11177 910 11177 942Q11177 966 11169.0 984.0Q11161 1002 11141 1010Q11128 1015 11105.5 1018.5Q11083 1022 11067 1022ZM11311 1020Q11274 1020 11254.5 1000.0Q11235 980 11235 943V374Q11235 336 11254.5 316.5Q11274 297 11311 297Q11347 297 11366.5 316.5Q11386 336 11386 374V612H11372Q11395 563 11440.5 536.5Q11486 510 11544 510Q11603 510 11641.0 532.5Q11679 555 11698.0 600.5Q11717 646 11717 716V943Q11717 980 11697.5 1000.0Q11678 1020 11641 1020Q11605 1020 11585.5 1000.0Q11566 980 11566 943V723Q11566 672 11547.5 649.5Q11529 627 11491 627Q11443 627 11414.5 657.0Q11386 687 11386 737V943Q11386 1020 11311 1020ZM12255 1022Q12201 1022 12158.0 1001.0Q12115 980 12091.0 944.0Q12067 908 12067 863Q12067 809 12095.0 777.5Q12123 746 12186.0 732.5Q12249 719 12353 719H12406V797H12354Q12303 797 12271.5 802.5Q12240 808 12226.5 821.0Q12213 834 12213 857Q12213 885 12232.5 903.0Q12252 921 12289 921Q12318 921 12340.5 907.5Q12363 894 12376.0 870.5Q12389 847 12389 817V702Q12389 658 12369.0 639.5Q12349 621 12301 621Q12274 621 12242.5 627.5Q12211 634 12173 649Q12151 659 12134.0 653.5Q12117 648 12108.0 633.5Q12099 619 12099.0 601.5Q12099 584 12109.0 567.5Q12119 551 12142 543Q12189 524 12230.5 517.0Q12272 510 12307 510Q12384 510 12433.5 532.5Q12483 555 12508.0 601.5Q12533 648 12533 721V943Q12533 980 12515.0 1000.0Q12497 1020 12463 1020Q12429 1020 12410.5 1000.0Q12392 980 12392 943V906L12399 912Q12393 946 12373.5 970.5Q12354 995 12324.0 1008.5Q12294 1022 12255 1022ZM12712 1020Q12675 1020 12655.5 1000.0Q12636 980 12636 943V588Q12636 551 12655.5 531.5Q12675 512 12710 512Q12746 512 12765.0 531.5Q12784 551 12784 588V645L12773 612Q12796 563 12841.5 536.5Q12887 510 12945 510Q13004 510 13042.0 532.5Q13080 555 13099.0 600.5Q13118 646 13118 716V943Q13118 980 13098.5 1000.0Q13079 1020 13042 1020Q13006 1020 12986.5 1000.0Q12967 980 12967 943V723Q12967 672 12948.5 649.5Q12930 627 12892 627Q12844 627 12815.5 657.0Q12787 687 12787 737V943Q12787 1020 12712 1020ZM13412 1022Q13348 1022 13299.5 991.0Q13251 960 13224.0 902.0Q13197 844 13197 765Q13197 686 13224.0 629.0Q13251 572 13299.5 541.0Q13348 510 13412 510Q13470 510 13514.5 538.0Q13559 566 13575 611H13564V374Q13564 336 13583.0 316.5Q13602 297 13639 297Q13675 297 13695.0 316.5Q13715 336 13715 374V943Q13715 980 13695.5 1000.0Q13676 1020 13640 1020Q13604 1020 13584.5 1000.0Q13565 980 13565 943V875L13576 914Q13562 963 13516.5 992.5Q13471 1022 13412 1022ZM13457 909Q13490 909 13514.0 893.0Q13538 877 13552.0 845.5Q13566 814 13566 765Q13566 692 13536.0 657.5Q13506 623 13457 623Q13425 623 13400.5 638.0Q13376 653 13362.5 684.5Q13349 716 13349 765Q13349 838 13379.0 873.5Q13409 909 13457 909ZM14271 1022Q14209 1022 14168.0 999.0Q14127 976 14107.5 929.5Q14088 883 14088 814V588Q14088 550 14107.5 531.0Q14127 512 14163 512Q14199 512 14219.0 531.0Q14239 550 14239 588V818Q14239 862 14257.0 883.5Q14275 905 14314 905Q14357 905 14384.5 874.5Q14412 844 14412 794V588Q14412 550 14431.5 531.0Q14451 512 14487 512Q14524 512 14543.5 531.0Q14563 550 14563 588V943Q14563 1020 14490 1020Q14454 1020 14435.0 1000.0Q14416 980 14416 943V876L14431 915Q14409 966 14368.0 994.0Q14327 1022 14271 1022ZM14858 1022Q14814 1022 14767.5 1014.0Q14721 1006 14683 987Q14663 977 14654.5 961.5Q14646 946 14647.0 930.0Q14648 914 14657.5 901.0Q14667 888 14682.5 883.5Q14698 879 14717 887Q14758 904 14792.0 911.0Q14826 918 14859 918Q14902 918 14921.5 904.5Q14941 891 14941 869Q14941 849 14928.0 839.0Q14915 829 14890 825L14785 806Q14723 795 14689.5 760.5Q14656 726 14656 672Q14656 622 14684.0 585.5Q14712 549 14761.5 529.5Q14811 510 14874 510Q14919 510 14957.0 518.0Q14995 526 15030 544Q15048 553 15055.5 568.0Q15063 583 15060.5 599.0Q15058 615 15048.0 628.0Q15038 641 15022.5 645.0Q15007 649 14987 641Q14955 626 14928.0 619.5Q14901 613 14876 613Q14831 613 14811.0 627.5Q14791 642 14791 664Q14791 681 14802.5 692.5Q14814 704 14838 708L14943 727Q15008 738 15042.0 770.5Q15076 803 15076 859Q15076 935 15016.5 978.5Q14957 1022 14858 1022ZM15407 1022Q15320 1022 15257.5 990.5Q15195 959 15161.5 901.5Q15128 844 15128 766Q15128 690 15160.0 632.5Q15192 575 15249.5 542.5Q15307 510 15380 510Q15433 510 15476.0 527.5Q15519 545 15550.0 577.5Q15581 610 15597.0 656.5Q15613 703 15613 760Q15613 779 15601.0 788.5Q15589 798 15566 798H15252V720H15504L15488 734Q15488 693 15476.0 665.5Q15464 638 15441.5 624.0Q15419 610 15386 610Q15349 610 15323.0 627.0Q15297 644 15283.0 676.0Q15269 708 15269 753V761Q15269 837 15304.5 873.0Q15340 909 15410 909Q15434 909 15465.0 903.0Q15496 897 15523 884Q15546 873 15564.0 876.5Q15582 880 15592.0 893.0Q15602 906 15603.5 923.0Q15605 940 15596.0 956.5Q15587 973 15566 984Q15532 1003 15489.5 1012.5Q15447 1022 15407 1022Z\"/><path fill=\"#f2b33d\" d=\"M7536 1200Q7499 1200 7479.5 1180.5Q7460 1161 7460 1123V588Q7460 551 7479.5 531.5Q7499 512 7534 512Q7571 512 7590.0 531.5Q7609 551 7609 588V656L7598 617Q7613 569 7658.5 539.5Q7704 510 7763 510Q7827 510 7875.5 541.0Q7924 572 7951.0 629.0Q7978 686 7978 765Q7978 844 7951.0 902.0Q7924 960 7876.0 991.0Q7828 1022 7763 1022Q7705 1022 7660.0 993.5Q7615 965 7599 919H7611V1123Q7611 1161 7591.5 1180.5Q7572 1200 7536 1200ZM7718 909Q7750 909 7774.5 893.0Q7799 877 7812.5 845.5Q7826 814 7826 765Q7826 692 7796.0 657.5Q7766 623 7718 623Q7686 623 7661.5 638.0Q7637 653 7623.0 684.5Q7609 716 7609 765Q7609 838 7639.0 873.5Q7669 909 7718 909ZM8237 1022Q8148 1022 8104.0 972.5Q8060 923 8060 825V374Q8060 336 8079.5 316.5Q8099 297 8136 297Q8172 297 8191.5 316.5Q8211 336 8211 374V819Q8211 860 8228.5 879.5Q8246 899 8275 899Q8283 899 8290.0 898.0Q8297 897 8305 897Q8321 895 8327.5 906.5Q8334 918 8334 952Q8334 982 8322.0 997.5Q8310 1013 8285 1018Q8275 1019 8262.0 1020.5Q8249 1022 8237 1022ZM8549 1022Q8495 1022 8452.0 1001.0Q8409 980 8385.0 944.0Q8361 908 8361 863Q8361 809 8389.0 777.5Q8417 746 8480.0 732.5Q8543 719 8647 719H8700V797H8648Q8597 797 8565.5 802.5Q8534 808 8520.5 821.0Q8507 834 8507 857Q8507 885 8526.5 903.0Q8546 921 8583 921Q8612 921 8634.5 907.5Q8657 894 8670.0 870.5Q8683 847 8683 817V702Q8683 658 8663.0 639.5Q8643 621 8595 621Q8568 621 8536.5 627.5Q8505 634 8467 649Q8445 659 8428.0 653.5Q8411 648 8402.0 633.5Q8393 619 8393.0 601.5Q8393 584 8403.0 567.5Q8413 551 8436 543Q8483 524 8524.5 517.0Q8566 510 8601 510Q8678 510 8727.5 532.5Q8777 555 8802.0 601.5Q8827 648 8827 721V943Q8827 980 8809.0 1000.0Q8791 1020 8757 1020Q8723 1020 8704.5 1000.0Q8686 980 8686 943V906L8693 912Q8687 946 8667.5 970.5Q8648 995 8618.0 1008.5Q8588 1022 8549 1022ZM9059 1200Q9033 1200 9016.0 1186.0Q8999 1172 8996.0 1149.5Q8993 1127 9004 1102L9071 954V1016L8894 610Q8884 584 8887.5 561.5Q8891 539 8909.5 525.5Q8928 512 8961 512Q8988 512 9004.5 524.5Q9021 537 9035 572L9153 872H9121L9243 571Q9257 537 9274.5 524.5Q9292 512 9322 512Q9348 512 9363.5 525.5Q9379 539 9382.5 561.0Q9386 583 9374 609L9139 1142Q9124 1176 9105.5 1188.0Q9087 1200 9059 1200Z\"/><path d=\"M7258 1190 Q7258 1190 7296 1187 Q7334 1185 7367 1187 Q7400 1190 7439 1186 Q7477 1183 7511 1180 Q7544 1176 7577 1177 Q7609 1178 7648 1175 Q7686 1171 7723 1172 Q7759 1173 7791 1171 Q7823 1168 7863 1175 Q7903 1181 7937 1179 Q7972 1178 8002 1174 Q8032 1171 8070 1168 Q8109 1166 8147 1168 Q8185 1170 8215 1174 Q8245 1178 8281 1178 Q8316 1179 8353 1174 Q8390 1170 8425 1169 Q8459 1168 8494 1163 Q8528 1158 8567 1159 Q8607 1161 8642 1160 Q8676 1159 8713 1165 Q8749 1172 8783 1170 Q8817 1168 8851 1167 Q8886 1166 8918 1163 Q8951 1160 8990 1157 Q9030 1154 9065 1160 Q9101 1166 9133 1160 Q9166 1155 9201 1154 Q9237 1154 9275 1153 Q9314 1153 9343 1150 Q9373 1146 9412 1155 Q9452 1163 9485 1157 Q9519 1152 9555 1154\" fill=\"none\" stroke=\"#d9452b\" stroke-width=\"120\" stroke-linecap=\"round\" filter=\"url(#crayon)\"/><path d=\"M9517 1228 Q9517 1228 9484 1229 Q9450 1229 9413 1225 Q9376 1221 9342 1229 Q9307 1236 9272 1234 Q9237 1231 9202 1226 Q9166 1221 9130 1229 Q9093 1236 9062 1232 Q9032 1228 8996 1231 Q8960 1235 8926 1238 Q8892 1241 8854 1242 Q8816 1242 8785 1239 Q8753 1235 8717 1234 Q8682 1234 8643 1231 Q8605 1229 8573 1229 Q8541 1228 8501 1235 Q8461 1242 8430 1239 Q8399 1236 8364 1232 Q8330 1228 8291 1231 Q8252 1233 8218 1233 Q8184 1232 8147 1234 Q8110 1236 8080 1242 Q8049 1249 8013 1244 Q7977 1240 7939 1245 Q7901 1250 7868 1248 Q7834 1246 7796 1241 Q7758 1236 7728 1243 Q7697 1249 7662 1247 Q7628 1245 7590 1246 Q7552 1246 7519 1243 Q7487 1241 7450 1241 Q7413 1241 7379 1239\" fill=\"none\" stroke=\"#d9452b\" stroke-width=\"95\" stroke-linecap=\"round\" opacity=\"0.85\" filter=\"url(#crayon)\"/><circle cx=\"15818\" cy=\"886\" r=\"125\" fill=\"#3f8f6b\"/></svg>";
  const LOGO = '<span class="logo" aria-hidden="true"><span></span><span></span><span></span><span></span></span>';

  // The page shown and the way from it to the site root. A tab switched in place changes both (see Tabs in place)
  let page = document.body.dataset.page;
  let root = document.body.dataset.root || '';
  const course = COURSES.find(c => c.id === document.body.dataset.course);

  // Only the languages in LANGS are offered (French is no longer a page language: its texts stay, unused), and not
  // one marked hidden (German, until its content is ready)
  const SHOWN = LANGS.filter(l => !l.hidden);
  const OFFERED = id => SHOWN.some(l => l.id === id);
  function detectLang() {
    try {
      const stored = localStorage.getItem(LANG_KEY) || '';
      if (stored && TEXT[stored] && OFFERED(stored)) return stored;
    } catch (e) {}
    for (const l of navigator.languages || [navigator.language || 'en']) {
      const x = l.toLowerCase();
      // Traditional Chinese for zh-Hant, Taiwan, Hong Kong and Macao; Simplified for every other Chinese
      const id = x.startsWith('zh') ? (/^zh-(hant|tw|hk|mo)\b/.test(x) ? 'zh-Hant' : 'zh-Hans') : x.split('-')[0];
      if (TEXT[id] && OFFERED(id)) return id;
    }
    return 'en';
  }

  let lang = detectLang();
  // Content missing in the page language falls back to English (a course with no English, the English course, to its
  // first language), never to "undefined"
  const pick = field => field[lang] || (lang === 'zh-Hant' && field['zh-Hans']) || field.en || Object.values(field).find(v => v) || '';
  const esc = x => String(x).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  // zh-Hant: shared/hant.js converts the page's zh-Hans text; the page stays hidden until it has loaded
  function loadHant() {
    if (lang !== 'zh-Hant' || window.ToyboxHant || document.getElementById('hant-js')) return;
    const de = document.documentElement, show = () => { de.style.visibility = ''; };
    de.style.visibility = 'hidden';
    const s = document.createElement('script');
    s.id = 'hant-js';
    s.src = `${document.body.dataset.root || ''}shared/hant.js?v=2026-11-27.1`;
    s.onload = s.onerror = show;
    setTimeout(show, 4000);
    document.head.appendChild(s);
  }

  // Ask the browser not to clear saved progress when space runs low
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});

  /* ---------- Backup codes ---------- */
  // A code holds every app's saved progress, so it can be kept safe or moved to another device.
  // It travels as a link (#restore=...) or as text starting with TOYBOX2. (TOYBOX1: still works).
  // A step saves progress itself (storageKey) or through its parts
  COURSES.forEach(c => c.steps.forEach(step => {
    if (!step.parts) return;
    step.parts.forEach(part => { part.parent = step; });
    step.total = step.parts.reduce((n, part) => n + part.total, 0);
  }));
  nameParts();
  // The level test (placement/) reads the catalog and stops here: it draws its own page
  // Where a level's words come from, said on its page (owner, 2026-11-15: Chinese is the course done in full, on
  // the official HSK list; the other courses stay, with less weight, and say plainly that their words are a
  // selection written for this app, whatever exam or level name the set carries)
  function basisNote(course, step) {
    const words = (step.parts || []).filter(p => p.kind === 'words');
    if (!words.length) return '';
    const n = words.reduce((a, p) => a + p.total, 0), T = TEXT[lang];
    // (set as the line of sources, the same as on an exam paper's page: what the words are and where they come from)
    return `<p class="banner-note prov"><b>${T.sources}</b><span>${course.id === 'chinese' && /^hsk\d/.test(step.id) ? T.listOfficial : T.listSelected(n)}</span></p>`;
  }
  // What a step still plans to add: only kinds that are on
  COURSES.forEach(c => c.steps.forEach(st => { if (st.soon) st.soon = st.soon.filter(k => !OFF_KINDS.includes(k)); }));
  // A step whose kinds are all switched off has no part left: it is left out (its page sends the visitor to the
  // course's page, see renderLevel). Steps still to come (soon) and steps that are one app (no parts) stay
  COURSES.forEach(c => { c.steps = c.steps.filter(st => !(Array.isArray(st.parts) && !st.parts.length && !(st.soon && st.soon.length))); });
  window.ToyboxCatalog = { courses: COURSES };
  if (page === 'placement') return;
  const units = step => step.parts || (step.storageKey ? [step] : []);
  let UNITS = null;
  const allUnits = () => UNITS || (UNITS = COURSES.flatMap(c => c.steps).flatMap(units));
  const appKeys = () => allUnits().map(u => u.storageKey);
  const unitName = u => u.parent
    ? `${pick(u.parent.name)} ${TEXT[lang].kinds[u.kind]} ${u.n}`
    : pick(u.name);

  // URL-safe base64, done by hand so no browser quirk in atob/btoa can break a code
  const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';

  function toBase64Url(bytes) {
    let out = '';
    for (let i = 0; i < bytes.length; i += 3) {
      const n = (bytes[i] << 16) | ((bytes[i + 1] || 0) << 8) | (bytes[i + 2] || 0);
      out += B64[(n >> 18) & 63] + B64[(n >> 12) & 63];
      if (i + 1 < bytes.length) out += B64[(n >> 6) & 63];
      if (i + 2 < bytes.length) out += B64[n & 63];
    }
    return out;
  }

  // Accepts standard and URL-safe base64 and skips anything else (spaces, padding, stray marks)
  function fromBase64(text) {
    const value = ch => {
      const i = B64.indexOf(ch);
      if (i >= 0) return i;
      if (ch === '+') return 62;
      if (ch === '/') return 63;
      return -1;
    };
    const out = [];
    let buf = 0;
    let bits = 0;
    for (const ch of text) {
      const v = value(ch);
      if (v < 0) continue;
      buf = (buf << 6) | v;
      bits += 6;
      if (bits >= 8) {
        bits -= 8;
        out.push((buf >> bits) & 255);
        buf &= (1 << bits) - 1;
      }
    }
    return new Uint8Array(out);
  }

  const ARCADE_BEST = 'arcade-best-v1';
  // Arcade records since beat timing (v2) and the arcade level travel with the older records
  const ARCADE_RECS = [ARCADE_BEST, 'arcade-best-v2'], ARCADE_XP = 'arcade-xp-v1';
  const PLACED_KEY = 'toybox-placed-v1';
  const DECK_KEY = 'toybox-deck-v1';
  const readPlaced = () => { try { const v = JSON.parse(localStorage.getItem(PLACED_KEY) || '{}'); return v && typeof v === 'object' ? v : {}; } catch (e) { return {}; } };
  function savedData() {
    const data = {};
    appKeys().forEach(k => {
      try {
        const v = JSON.parse(localStorage.getItem(k));
        if (v && Array.isArray(v.mastered) && v.mastered.length) data[k] = { mastered: v.mastered };
      } catch (e) {}
    });
    // Review schedules travel packed per part (older versions ignore the extra entry)
    if (window.ToyboxReview) {
      const packed = {};
      Object.keys(data).forEach(k => { if (REVIEW_COURSE[k]) { const p = ToyboxReview.pack(k, data[k].mastered); if (p) packed[k] = p; } });
      if (Object.keys(packed).length) data[ToyboxReview.KEY] = packed;
    }
    // Arcade best records travel in the same code (older versions ignore the extra entry)
    ARCADE_RECS.forEach(key => {
      try {
        const best = JSON.parse(localStorage.getItem(key));
        if (best && typeof best === 'object' && Object.keys(best).length) data[key] = best;
      } catch (e) {}
    });
    try { const xp = JSON.parse(localStorage.getItem(ARCADE_XP)); if (xp && xp.xp > 0) data[ARCADE_XP] = { xp: xp.xp }; } catch (e) {}
    { const pl = readPlaced(); if (Object.keys(pl).length) data[PLACED_KEY] = pl; }
    // Cards marked "Got it" in the study apps' card deck (shared/study.js)
    try { const dk = JSON.parse(localStorage.getItem(DECK_KEY)); if (dk && typeof dk === 'object' && Object.keys(dk).length) data[DECK_KEY] = dk; } catch (e) {}
    // The daily goal, cards per day and the streak (shared/app.js; older versions ignore the extra entry)
    if (window.ToyboxApp) { const dl = ToyboxApp.exportData(); if (dl) data[ToyboxApp.DAILY_KEY] = dl; }
    return Object.keys(data).length ? data : null;
  }

  function payload() {
    const data = savedData();
    return data && toBase64Url(new TextEncoder().encode(JSON.stringify({ v: 1, data })));
  }

  // A link back to this home page that restores the progress when opened
  function backupLink() {
    const p = payload();
    return p && `${new URL(root || './', location.href).href.split('#')[0]}#restore=${p}`;
  }

  // Finds a code in pasted text or a link. Returns { data } or { error } with a short code to report
  function readCode(text) {
    const match = text.match(/#restore=([A-Za-z0-9_-]+)/) || text.match(/TOYBOX[12]\s*[.:：]\s*([A-Za-z0-9+/=_\-\s]+)/i);
    if (!match) return { error: 'E1' };
    let parsed;
    try {
      parsed = JSON.parse(new TextDecoder().decode(fromBase64(match[1])));
    } catch (e) {
      return { error: 'E2' };
    }
    if (!parsed || parsed.v !== 1 || !parsed.data || typeof parsed.data !== 'object') return { error: 'E3' };
    return { data: parsed.data };
  }

  // Merges into what is already here, so restoring never loses progress on this device.
  // Returns { error } for a bad code, otherwise { found: [step, count] for each app in the code }.
  function restoreCode(code) {
    const { data, error } = readCode(code);
    if (error) return { error };
    return restoreData(data);
  }
  function restoreData(data) {
    const found = [];
    let arcade = 0;
    // Cards per day and the streak: the higher count of each day
    const daily = !!(window.ToyboxApp && data['toybox-daily-v1'] && ToyboxApp.importData(data['toybox-daily-v1']));
    // Arcade records: keep the better of each (higher score, best rank, longest combo)
    ARCADE_RECS.forEach(key => {
    if (data[key] && typeof data[key] === 'object') {
      try {
        const RANKS = ['F', 'D', 'C', 'B', 'A', 'S', 'SS', 'SSS'];
        const local = JSON.parse(localStorage.getItem(key)) || {};
        Object.entries(data[key]).forEach(([k, r]) => {
          if (!r || typeof r.score !== 'number') return;
          arcade++;
          const o = local[k];
          local[k] = !o ? r : {
            score: Math.max(o.score, r.score),
            rank: RANKS.indexOf(r.rank) > RANKS.indexOf(o.rank) ? r.rank : o.rank,
            acc: Math.max(o.acc || 0, r.acc || 0), combo: Math.max(o.combo || 0, r.combo || 0),
            fc: !!(o.fc || r.fc), date: r.score > o.score ? r.date : o.date
          };
          // The 5-second score curve of the better run (the arcade's ghost pace)
          const curve = !o || r.score > o.score ? r.curve : o.curve;
          if (Array.isArray(curve)) local[k].curve = curve;
        });
        localStorage.setItem(key, JSON.stringify(local));
      } catch (e) {}
    }
    });
    // Level test results: the steps skipped on either device
    if (data[PLACED_KEY] && typeof data[PLACED_KEY] === 'object') {
      const pl = readPlaced();
      Object.entries(data[PLACED_KEY]).forEach(([cid, v]) => {
        if (!v || !Array.isArray(v.skip)) return;
        const mine = pl[cid] && Array.isArray(pl[cid].skip) ? pl[cid].skip : [];
        pl[cid] = { skip: [...new Set([...mine, ...v.skip.filter(x => typeof x === 'string')])], date: (pl[cid] && pl[cid].date) || v.date || '' };
      });
      try { localStorage.setItem(PLACED_KEY, JSON.stringify(pl)); } catch (e) {}
    }
    // Card deck "Got it" marks: those of both devices
    if (data[DECK_KEY] && typeof data[DECK_KEY] === 'object') {
      try {
        const mine = JSON.parse(localStorage.getItem(DECK_KEY)) || {};
        Object.entries(data[DECK_KEY]).forEach(([id, keys]) => {
          if (!Array.isArray(keys)) return;
          mine[id] = [...new Set([...(Array.isArray(mine[id]) ? mine[id] : []), ...keys.filter(x => typeof x === 'string')])];
        });
        localStorage.setItem(DECK_KEY, JSON.stringify(mine));
      } catch (e) {}
    }
    // The arcade level: the higher XP of the two
    if (data[ARCADE_XP] && typeof data[ARCADE_XP].xp === 'number') {
      try { const o = JSON.parse(localStorage.getItem(ARCADE_XP)) || {}; localStorage.setItem(ARCADE_XP, JSON.stringify({ xp: Math.max(o.xp || 0, data[ARCADE_XP].xp) })); } catch (e) {}
    }
    allUnits().forEach(step => {
      const k = step.storageKey;
      const incoming = data[k];
      if (!incoming || !Array.isArray(incoming.mastered) || !incoming.mastered.length) return;
      found.push([step, incoming.mastered.length]);
      let local = {};
      try {
        local = JSON.parse(localStorage.getItem(k)) || {};
      } catch (e) {}
      const mastered = [...new Set([...(local.mastered || []), ...incoming.mastered.filter(x => typeof x === 'string')])];
      try {
        localStorage.setItem(k, JSON.stringify({ ...local, mastered }));
      } catch (e) {}
      const packed = data['toybox-review-v1'];
      if (packed && typeof packed[k] === 'string') {
        // A link restore runs before review.js has loaded; those schedules are applied once it has
        if (window.ToyboxReview) ToyboxReview.unpack(k, incoming.mastered, packed[k]);
        else pendingReview.push([k, incoming.mastered, packed[k]]);
      }
    });
    seedReview();
    return { found, arcade, daily };
  }

  function restoredMessage(found, arcade, daily) {
    const T = TEXT[lang];
    const parts = found.map(([step, n]) => `${unitName(step)} ${n}`);
    if (arcade) parts.push(T.arcadeRecords(arcade));
    if (daily && window.ToyboxApp) parts.push(ToyboxApp.text(lang).goalSet);
    return T.restoredList(parts.join(' · '));
  }

  // Opening a backup link restores it after asking once
  // Backup links point at the home page (#restore=…); the backup lives under Me, so the link is handed on there
  function restoreFromLink() {
    if (!location.hash.startsWith('#restore=')) return false;
    if (page === 'home') { location.replace(`${root}me/${location.hash}`); return true; }
    if (page !== 'me') return false;
    const link = location.hash;
    history.replaceState(null, '', location.pathname + location.search);
    if (!window.confirm(TEXT[lang].confirmRestore)) return false;
    const { found, arcade, daily, error } = restoreCode(link);
    backupMessage = error ? `${TEXT[lang].invalid} (${error})` : found.length || arcade || daily ? restoredMessage(found, arcade, daily) : TEXT[lang].emptyCode;
    backupOpen = true;
    return false;
  }

  // iPhone and iPad in Safari (iPads may report as a Mac with touch), not when opened from the Home Screen
  const isIOS = (/iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1)) && !navigator.standalone;
  let backupMessage = '';
  // Courses the learner hid from the home page (ids); progress and reviews stay as they are
  const HIDE_KEY = 'toybox-home-hidden';
  let coursesOpen = false;
  const hiddenCourses = () => { try { const v = JSON.parse(localStorage.getItem(HIDE_KEY) || '[]'); return Array.isArray(v) ? v : []; } catch (e) { return []; } };
  let backupOpen = false;

  // Steps passed in the level test (placement/): { courseId: { skip: [stepIds], date } }. They count as done and
  // say "Skipped"; their items join the review only once they are practised and mastered
  let SKIP = new Set();
  const loadSkips = () => { SKIP = new Set(Object.values(readPlaced()).flatMap(x => (x && Array.isArray(x.skip) ? x.skip : []))); };
  loadSkips();
  function progressOf(step) {
    const p = savedProgress(step);
    if (p && p.done < p.total && SKIP.has((step.parent || step).id)) return { done: p.total, total: p.total, skipped: true };
    return p;
  }
  // Each part's saved data, read once per drawing (a tab page asks for the same parts many times while it draws)
  let drawing = null;
  function savedOf(k) {
    if (drawing && drawing.has(k)) return drawing.get(k);
    let v = null;
    try { v = JSON.parse(localStorage.getItem(k)); } catch (e) {}
    if (drawing) drawing.set(k, v);
    return v;
  }
  // Progress is read from each app's own saved data on this device
  function savedProgress(step) {
    if (step.parts) {
      const done = step.parts.reduce((n, part) => n + savedProgress(part).done, 0);
      return { done, total: step.total };
    }
    if (!step.storageKey) return null;
    let count = 0;
    try {
      const saved = savedOf(step.storageKey) || {};
      count = Math.min((saved.mastered || []).length, step.total);
    } catch (e) {}
    return { done: count, total: step.total };
  }

  const pct = (d, t) => (t ? Math.round((d / t) * 100) : 0);

  // CSS variables for a course color: hex for solid fills, r, g, b for rgba tints
  function colorVars(c) {
    const rgb = [1, 3, 5].map(i => parseInt(c.color.slice(i, i + 2), 16)).join(', ');
    return `--c: ${c.color}; --c-rgb: ${rgb}`;
  }

  function liveStats(c) {
    const live = c.steps.filter(s => s.href);
    const done = live.reduce((n, s) => n + progressOf(s).done, 0);
    const total = live.reduce((n, s) => n + s.total, 0);
    return { live, done, total };
  }

  // The unfinished step practiced most recently, as recorded by the apps
  function recentStep() {
    let key = null;
    try {
      key = localStorage.getItem('toybox-recent');
    } catch (e) {}
    const unit = allUnits().find(u => u.storageKey === key);
    const step = unit && (unit.parent || unit);
    return step && progressOf(step).done < step.total ? step : null;
  }

  // What to suggest next in a course: the step practiced last, then a started one, then the first unfinished one
  function nextStep(c) {
    const recent = recentStep();
    if (recent && c.steps.includes(recent)) return recent;
    const open = c.steps.filter(s => s.href && progressOf(s).done < s.total);
    return open.find(s => progressOf(s).done > 0) || open[0] || null;
  }

  function stepDots(c) {
    return `<span class="dots" aria-hidden="true">${c.steps.map(s => {
      const cls = !s.href ? '' : progressOf(s).done === s.total ? 'done' : 'live';
      return `<span class="${cls}"></span>`;
    }).join('')}</span>`;
  }

  function ring(percent) {
    return `<span class="ring" style="--p: ${percent}" aria-hidden="true"><span>${percent}%</span></span>`;
  }

  // Course and level pages: a quiet back link named after where it goes (a course goes back to Learn, a level to its
  // course). The language is chosen under Me; the tab bar takes the learner anywhere else
  function topBar() {
    const back = page === 'level'
      ? `<a class="home-link back-link" href="${root}${course.id}/">${ICON_BACK}<span>${pick(course.name)}</span></a>`
      : `<a class="home-link back-link" href="${root}learn/">${ICON_BACK}<span>${A().tabs.learn}</span></a>`;
    return `
      <header class="top">
        ${back}
        <span class="top-tools">${streakChip()}</span>
      </header>`;
  }
  // The app shell's texts (shared/app.js) in the page language
  const A = () => (window.ToyboxApp ? ToyboxApp.text(lang) : { tabs: {} });
  const ICON_FLAME = '<svg class="flame" viewBox="0 0 24 24" aria-hidden="true"><path d="M12.6 2.2c.5 3-1 4.6-2.6 6.3C8.3 10.3 6.5 12.2 6.5 15a5.5 5.5 0 0 0 11 0c0-2.4-1.2-4-2.3-5.3-.2 1.3-.8 2.3-1.8 2.8.6-3.6-.2-7.4-.8-10.3z" fill="#f08a24"/><path d="M12 21a3.2 3.2 0 0 1-3.2-3.2c0-1.9 1.6-2.9 2.4-4.6.9 1.4 4 2.6 4 4.6A3.2 3.2 0 0 1 12 21z" fill="#ffc94a"/></svg>';
  // The streak, top right on the tab pages (opens Me, where freezes and totals are)
  function streakChip() {
    if (!window.ToyboxApp) return '';
    const s = ToyboxApp.streak();
    return `<a class="streak-chip${s.days ? '' : ' zero'}${s.met ? ' lit' : ''}" href="${root}me/" aria-label="${A().streak(s.days)}">${ICON_FLAME}<b>${s.days}</b></a>`;
  }
  // The header of Today, Learn, Me and Review: the page title (Today shows the wordmark) and the streak
  function appTop(title, tools) {
    return `<header class="apptop">${page === 'home' ? `<h1 class="apptop-mark">${WORDMARK}</h1>` : `<h1>${title}</h1>`}<span class="top-tools">${tools || ''}${streakChip()}</span></header>`;
  }

  // The step to go on with, in the same light card as a level page's next part, with the step's progress
  function featureCard(c, s, label) {
    const p = progressOf(s);
    return `
      <a class="next-part next-step" href="${root}${s.href}" style="${colorVars(c)}">
        <span class="next-part-text">
          <span class="next-part-kicker">${label}</span>
          <span class="next-part-name">${pick(s.name)}</span>
          <span class="next-part-meta">${p.done ? TEXT[lang].mastered(p.done, p.total) : pick(s.desc)}</span>
          ${p.done ? `<span class="meter next-step-meter"><span class="meter-fill" style="width:${Math.max(1, pct(p.done, p.total))}%"></span></span>` : ''}
        </span>
        <span class="next-part-go" aria-hidden="true">${ICON_ARROW}</span>
      </a>`;
  }

  // ---------- Spaced review (shared/review.js, loaded by the page before this file) ----------
  // Every saved part of every course takes part, except sound drills; a new course needs nothing here
  const pendingReview = [];
  const NO_REVIEW_KINDS = ['tones', 'initials', 'finals'];
  const reviewUnits = c => c.steps.filter(s => s.href).flatMap(units).filter(u => u.storageKey && !NO_REVIEW_KINDS.includes(u.kind));
  const REVIEW_COURSE = {}; // part key -> course id
  COURSES.forEach(c => reviewUnits(c).forEach(u => { REVIEW_COURSE[u.storageKey] = c.id; }));
  const reviewParts = () => Object.keys(REVIEW_COURSE);
  const inCourse = cid => id => REVIEW_COURSE[id.slice(0, id.indexOf('|'))] === cid;
  function masteredOf(k) {
    const v = savedOf(k);
    return v && Array.isArray(v.mastered) ? v.mastered.filter(x => typeof x === 'string') : [];
  }
  // The review follows each part's mastered list: items mastered elsewhere (or before the review existed)
  // join it gradually, and items no longer mastered (a reset part) leave it. So any app that saves
  // { mastered } under a catalog storageKey takes part without extra code.
  // The old English and French sentence steps were taken down (2026-11-02); the new courses use different cards,
  // so their saved progress, review items and arcade records are deleted rather than kept unused
  // Only the retired sentence steps' own parts (their kinds), never the new per-language levels (en-a1-words-1-v1…)
  const OLD_SENT = /^(en|fr)-(a1-(meet|daily|out)|a2-(past|plans|health)|b1-(opinions|work|stories)|b2-(debate|society|tact)|idioms-(feelings|effort|chatter|sayings)|writing-(linking|essays|emails|reports))-\d{1,2}-v1$/;
  function dropOldSentences() {
    try {
      Object.keys(localStorage).filter(k => OLD_SENT.test(k)).forEach(k => localStorage.removeItem(k));
      const best = JSON.parse(localStorage.getItem(ARCADE_BEST) || 'null');
      if (best && typeof best === 'object') {
        const old = Object.keys(best).filter(k => /^(en|fr)-(a1|a2|b1|b2|idioms|writing)\||^mine-(english|french)\|/.test(k));
        if (old.length) { old.forEach(k => delete best[k]); localStorage.setItem(ARCADE_BEST, JSON.stringify(best)); }
      }
    } catch (e) {}
    const R = window.ToyboxReview;
    if (R) { const stale = R.ids().filter(id => OLD_SENT.test(id.slice(0, id.indexOf('|')))); if (stale.length) R.remove(stale); }
  }
  function seedReview() {
    const R = window.ToyboxReview;
    if (!R) return;
    dropOldSentences();
    // Parts the learner has taken out of the review (an exam passed: acca/shared/acca.js writes their key prefixes to
    // toybox-review-skip-v1): their items leave the review and are not seeded again until the prefix is taken out
    let skip = [];
    try { const v = JSON.parse(localStorage.getItem('toybox-review-skip-v1') || '[]'); if (Array.isArray(v)) skip = v.filter(x => typeof x === 'string' && x); } catch (e) {}
    const skipped = k => skip.some(p => k.startsWith(p));
    const gone = R.ids().filter(id => skipped(id.slice(0, id.indexOf('|'))));
    if (gone.length) R.remove(gone);
    const parts = reviewParts().filter(k => !skipped(k));
    const want = new Set(parts.flatMap(k => masteredOf(k).map(key => `${k}|${key}`)));
    R.seed([...want]);
    const known = new Set(parts);
    const stale = R.ids().filter(id => known.has(id.slice(0, id.indexOf('|'))) && !want.has(id));
    if (stale.length) R.remove(stale);
  }
  // Shown only when something is due today, or as a small "done" note after today's review
  function reviewBanner(c, withCourse) {
    const R = window.ToyboxReview;
    if (!R) return '';
    const T = TEXT[lang];
    const n = R.todayCount(inCourse(c.id), c.id);
    const zh = c;
    const label = withCourse ? `${pick(c.name)} · ` : '';
    if (n) {
      return `<a class="review-bar" href="${reviewHref(c)}" style="${colorVars(zh)}">
        <span class="review-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7.5 12 3l9 4.5-9 4.5z"/><path d="M3 7.5V16l9 4.5 9-4.5V7.5"/><path d="M12 12v8.5"/></svg></span>
        <span class="review-text">${label}${T.reviewToday(n, Math.max(1, Math.round((n * 8) / 60)))}</span><span class="review-go" aria-hidden="true">→</span></a>`;
    }
    return R.doneToday(c.id) ? `<p class="review-done" style="${colorVars(zh)}">${ICON_CHECK} ${label}${T.reviewDone}</p>` : '';
  }
  // Install as an app (manifest + sw.js). Browsers that can install (Chrome, Edge, Samsung Internet…) fire
  // beforeinstallprompt: the home page then offers an Install button that opens the browser's own prompt. iPhone and
  // iPad have no such event, so they get the steps instead (there Safari can also clear progress after a week without
  // a visit unless Toybox is on the Home Screen). Nothing shows once Toybox runs as an app or the card is closed.
  const IOS_KEY = 'toybox-ios-keep-v1', INSTALL_KEY = 'toybox-install-v1';
  let installPrompt = null;
  const runningAsApp = () => { try { return navigator.standalone === true || matchMedia('(display-mode: standalone)').matches; } catch (e) { return false; } };
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault(); installPrompt = e;
    if (document.body && document.body.dataset.page === 'me') render();
  });
  window.addEventListener('appinstalled', () => { installPrompt = null; try { localStorage.setItem(INSTALL_KEY, '1'); } catch (e) {} if (document.body && document.body.dataset.page === 'me') render(); });
  function installCard() {
    if (!installPrompt) return '';
    try { if (localStorage.getItem(INSTALL_KEY)) return ''; } catch (e) { return ''; }
    const T = TEXT[lang];
    return `<section class="ios-keep" aria-labelledby="install-title">
      <span class="ios-keep-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M8 11l4 4 4-4"/><path d="M5 17v2a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-2"/></svg></span>
      <span class="ios-keep-text"><b id="install-title">${T.installTitle}</b><span>${T.installText}</span>
        <button type="button" class="install-go" data-install="go">${T.installGo}</button></span>
      <button type="button" class="intro-close" data-install="close" aria-label="${T.introClose}">×</button>
    </section>`;
  }
  // How Toybox works in three steps: shown only when asked for (the link at the bottom of the home page), so the
  // first screen keeps the languages in view
  const INTRO_KEY = 'toybox-intro-v1';
  let introAgain = false;
  const showIntro = () => introAgain;
  function introCard() {
    if (!showIntro()) return '';
    const T = TEXT[lang];
    return `<section class="intro" aria-labelledby="intro-title">
      <div class="intro-head"><h2 id="intro-title">${T.introTitle}</h2><button type="button" class="intro-close" data-intro="close" aria-label="${T.introClose}">×</button></div>
      <ol class="intro-steps">${T.introSteps.map(([h, d], i) => `<li><span class="intro-num" aria-hidden="true">${i + 1}</span><span><b>${h}</b><span>${d}</span></span></li>`).join('')}</ol>
      <button type="button" class="intro-go" data-intro="go">${T.introGo} ↓</button>
    </section>`;
  }
  function bindIntro(app) {
    const ios = app.querySelector('[data-ios]');
    if (ios) ios.addEventListener('click', () => { try { localStorage.setItem(IOS_KEY, '1'); } catch (e) {} render(); });
    app.querySelectorAll('[data-install]').forEach(btn => btn.addEventListener('click', () => {
      if (btn.dataset.install === 'go' && installPrompt) {
        const p = installPrompt; installPrompt = null;
        p.prompt();
        if (p.userChoice) p.userChoice.then(() => render()).catch(() => render()); else render();
        return;
      }
      try { localStorage.setItem(INSTALL_KEY, '1'); } catch (e) {}
      render();
    }));
    app.querySelectorAll('[data-intro]').forEach(btn => btn.addEventListener('click', () => {
      if (btn.dataset.intro === 'again') { introAgain = true; render(); const c = document.querySelector('#app .intro'); if (c) c.scrollIntoView({ block: 'center' }); return; }
      try { localStorage.setItem(INTRO_KEY, '1'); } catch (e) {}
      introAgain = false;
      const go = btn.dataset.intro === 'go';
      render();
      if (go) openPage(`${root}learn/`);
    }));
  }
  // Home: one review card whenever anything is in the review. Today's courses as buttons (or done / nothing due),
  // then tomorrow's estimate, graduated items and a short encouragement that changes by day
  function homeReview() {
    const R = window.ToyboxReview;
    if (!R) return '';
    const T = TEXT[lang];
    const head = `<div class="review-head">
        <span class="review-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7.5 12 3l9 4.5-9 4.5z"/><path d="M3 7.5V16l9 4.5 9-4.5V7.5"/><path d="M12 12v8.5"/></svg></span>
        <span class="review-title">${T.reviewTitle}</span>
      </div>`;
    // Nothing in the review yet: no card, so a first visit sees the languages first (the card appears with the
    // first item mastered)
    // Hidden courses sit out of the review: their items keep their boxes and dates, and come back (whatever fell
    // due meanwhile first) once the course is shown again
    const hid = hiddenCourses(), COURSES_ON = COURSES.filter(c => !hid.includes(c.id));
    const counted = id => { const c = REVIEW_COURSE[id.slice(0, id.indexOf('|'))]; return !!c && !hid.includes(c); };
    if (!R.ids().some(counted)) return '';
    const due = COURSES_ON.map(c => [c, R.todayCount(inCourse(c.id), c.id)]).filter(([, n]) => n);
    const done = COURSES_ON.filter(c => !due.some(([d]) => d === c) && R.doneToday(c.id));
    const tomorrow = COURSES_ON.reduce((n, c) => n + R.tomorrowCount(inCourse(c.id), c.id), 0);
    const grad = R.distribution(counted)[R.GRADUATED];
    const mood = due.length ? 'due' : done.length ? 'done' : 'rest';
    const cheer = T.cheer[mood][R.today() % T.cheer[mood].length];
    const minutes = n => Math.max(1, Math.round((n * 8) / 60));
    return `<section class="review-card" aria-label="${T.reviewTitle}">
      ${head}
      ${due.length ? `<div class="review-pills">${due.map(([c, n]) => `<a class="review-pill" href="${reviewHref(c)}" style="${colorVars(c)}" aria-label="${pick(c.name)}: ${T.reviewToday(n, minutes(n))}">${pick(c.name)} <b>${n}</b> <span aria-hidden="true">→</span></a>`).join('')}</div>` : ''}
      ${done.length ? `<p class="review-state">${ICON_CHECK} ${T.done} · ${done.map(c => pick(c.name)).join(', ')}</p>` : ''}
      ${!due.length && !done.length ? `<p class="review-state">${T.reviewNone}</p>` : ''}
      ${(extra => (extra.length ? `<p class="review-ahead">${due.length ? `${T.reviewEnough} ${T.reviewMax}` : T.reviewMax} · ${extra.map(([c, n]) => `<a href="${reviewHref(c, true)}" style="${colorVars(c)}">${pick(c.name)} ${n}</a>`).join(' · ')}</p>` : ''))(
        // When more is due than today's set (after a break, say), all of it may be done, 20 at a time;
        // dates are never moved forward
        COURSES_ON.map(c => [c, R.moreCount(inCourse(c.id)), R.todayCount(inCourse(c.id), c.id)]).filter(([, max, n]) => max > n).map(([c, max]) => [c, max]))}
      <p class="review-foot">${[tomorrow ? T.reviewTomorrow(tomorrow) : '', grad ? T.reviewGrad(grad) : ''].filter(Boolean).join(' · ')}${tomorrow || grad ? ' — ' : ''}${cheer}</p>
    </section>`;
  }
  // A folded explanation of how the boxes move
  function reviewHow() {
    const T = TEXT[lang];
    return `<details class="review-how"><summary>${T.reviewHowTitle}</summary><ul>${T.reviewHow.map(x => `<li>${x}</li>`).join('')}</ul></details>`;
  }
  // The review boxes: one quiet line (how many items, how many tomorrow, a small strip of the eight boxes) that opens
  // into the full chart and how it works. Nothing at all until something is in review; the open state is remembered
  const DIST_OPEN = 'toybox-dist-open';
  function reviewDist(c) {
    const R = window.ToyboxReview;
    if (!R) return '';
    const d = R.distribution(inCourse(c.id)).slice(1);
    const total = d.reduce((a, b) => a + b, 0);
    if (!total) return '';
    const T = TEXT[lang], max = Math.max(...d, 1);
    const name = i => (i === 8 ? T.gradLabel : T.boxLabel(i));
    const tmr = R.tomorrowCount(inCourse(c.id), c.id);
    let open = false;
    try { open = localStorage.getItem(DIST_OPEN) === '1'; } catch (e) {}
    const bars = cls => `<span class="${cls}" aria-hidden="true">${d.map((v, i) => `<span class="${i === 7 ? 'g' : ''}" style="--i:${i};height:${v ? Math.max(cls === 'review-dist-bars' ? 8 : 18, Math.round((v / max) * 100)) : 4}%"></span>`).join('')}</span>`;
    return `<details class="review-dist"${open ? ' open' : ''}>
      <summary><span class="review-dist-title">${T.reviewBoxes}</span>
        <span class="review-dist-sum">${T.items(total)}${tmr ? ` · ${T.reviewTomorrow(tmr)}` : ''}</span>
        ${bars('review-dist-mini')}${ICON_CHEVRON}</summary>
      <div class="review-dist-body" role="img" aria-label="${T.reviewBoxes}: ${d.map((v, i) => `${name(i + 1)} ${v}`).join(', ')}">
        ${bars('review-dist-bars')}
        <span class="review-dist-nums" aria-hidden="true">${d.map((v, i) => `<span>${i === 7 ? '★' : i + 1}<b>${v}</b></span>`).join('')}</span>
      </div>
      ${reviewHow()}
    </details>`;
  }


  // ---------- The tab pages: Today (home), Learn, Me and the review overview ----------
  const shownCourses = () => COURSES.filter(c => !c.paused && !hiddenCourses().includes(c.id));
  const courseOfStep = s => COURSES.find(c => c.steps.includes(s));
  const unitOfKey = key => allUnits().find(u => u.storageKey === key) || null;
  // A part's place in its level: "Grammar 2" (the kind and, when the level has several, its number)
  function partLabel(u) {
    const T = TEXT[lang];
    if (!u.parent) return pick(u.name);
    const same = u.parent.parts.filter(x => x.kind === u.kind);
    return `${T.kinds[u.kind]}${same.length > 1 ? ` ${same.indexOf(u) + 1}` : ''}`;
  }
  // Whether the learner has started anything yet (until then the brand line and the Start card show)
  function started() {
    if (window.ToyboxApp && (ToyboxApp.last() || ToyboxApp.streak().total > 0)) return true;
    return allUnits().some(u => masteredOf(u.storageKey).length > 0);
  }
  // The level a learner is at in a course: the step practised last, else one started, else the first open one
  const levelNow = c => nextStep(c) || c.steps.filter(s => s.href).pop() || null;
  // Visits (for the install hint), counted once per opening of Today
  let visits = 0;
  if (page === 'home' && window.ToyboxApp) visits = ToyboxApp.visit();
  // iPhone and iPad in Safari only, from the third visit on, until closed: a small line, not a card on top
  function installBanner() {
    if (!isIOS || runningAsApp() || visits < 3) return '';
    try { if (localStorage.getItem(IOS_KEY)) return ''; } catch (e) { return ''; }
    return `<div class="install-hint" role="note">
      <span class="install-hint-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M8 7l4-4 4 4"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg></span>
      <span class="install-hint-text">${A().install}</span>
      <button type="button" class="install-hint-x" data-ios="close" aria-label="${A().close}">×</button></div>`;
  }
  // Today's goal: a ring that fills toward it (the goal-gradient effect), how many cards are left, and this week
  // (Monday first, ISO 8601): days met filled, a day kept by a streak freeze in ice blue, today outlined. On first use
  // the learner picks the goal (10, 20, 40 or 60 cards) once
  function goalCard() {
    if (!window.ToyboxApp) return '';
    const L = A(), t = ToyboxApp.todayInfo();
    if (!t.chosen) {
      return `<section class="goal-card goal-ask" aria-labelledby="goal-ask-title">
        <h2 id="goal-ask-title">${L.goalAsk}</h2><p>${L.goalAskSub}</p>
        <div class="goal-opts" role="group" aria-labelledby="goal-ask-title">${ToyboxApp.GOALS.map(g => `<button type="button" class="goal-opt${g === t.goal ? ' rec' : ''}" data-goal="${g}"><b>${g}</b><span>${L.unit}</span></button>`).join('')}</div>
      </section>`;
    }
    // The day in three figures: cards against the goal, the streak (opens Me), the week as seven marks
    const wk = ToyboxApp.week(), st = ToyboxApp.streak();
    const wd = (iso, style) => { try { return new Intl.DateTimeFormat(lang, { weekday: style, timeZone: 'UTC' }).format(new Date(iso + 'T12:00:00Z')); } catch (e) { return iso; } };
    const p = Math.min(1, t.n / t.goal);
    return `<section class="t-stats" aria-label="${L.goalTitle}">
      <div class="t-stat${t.met ? ' met' : ''}" role="img" aria-label="${L.ring(t.n, t.goal)}"><b class="num">${t.n}<small>/${t.goal}</small></b><span>${L.goalTitle}</span><i class="t-meter"><i style="width:${Math.round(p * 100)}%"></i></i></div>
      <a class="t-stat${st.days ? '' : ' zero'}" href="${root}me/" aria-label="${L.streak(st.days)}"><b class="num">${ICON_FLAME}${st.days}</b><span>${L.streakNow}</span></a>
      <div class="t-stat"><span class="week" role="list" aria-label="${L.week}">${wk.map(d => `<span role="listitem" class="wd${d.met ? ' on' : ''}${d.frozen ? ' ice' : ''}${d.today ? ' today' : ''}${d.future ? ' later' : ''}" aria-label="${wd(d.iso, 'long')}${d.today ? ` (${L.dayToday})` : ''}${d.met ? `: ${L.dayMet}` : d.frozen ? `: ${L.dayFrozen}` : ''}"></span>`).join('')}</span><span>${L.week}</span></div>
    </section>`;
  }
  // The name of the part to continue: the study app saves it with the record (shared/app.js), so Today needs no part
  // names file. A record from before that (or a part opened but never loaded) has none: Today then loads
  // shared/part-names.js after the first paint, adds the name and saves it with the record (nameLater)
  const isName = x => !!x && typeof x === 'object' && !Array.isArray(x) && Object.values(x).every(v => typeof v === 'string');
  function contName(u, rec) {
    if (u.title) return u.title;
    return rec.key === u.storageKey && isName(rec.title) && Object.keys(rec.title).length ? rec.title : null;
  }
  let namesAsked = false;
  function nameLater() {
    const rec = window.ToyboxApp ? ToyboxApp.last() : null, u = rec && unitOfKey(rec.key);
    if (!u || u.title || isName(rec.title) || namesAsked || window.ToyboxPartNames || !NAMED.some(([x]) => x === u)) return;
    namesAsked = true;
    const go = () => {
      const s = document.createElement('script');
      s.src = `${root}shared/part-names.js?v=2026-11-24.13`;
      s.onload = () => {
        nameParts();
        if (ToyboxApp.named) ToyboxApp.named(u.storageKey, u.title || {});
        const sub = document.querySelector('#app .cont-card:not(.start) .cont-sub');
        if (u.title && sub && sub.firstChild && sub.firstChild.nodeType === 1) sub.insertBefore(document.createTextNode(`${pick(u.title)} · `), sub.firstChild);
      };
      document.head.appendChild(s);
    };
    // After the first paint, when the page is idle
    requestAnimationFrame(() => setTimeout(() => (window.requestIdleCallback || (f => f()))(go, { timeout: 2000 }), 0));
  }
  // Continue: exactly the part opened last (course colour, level, part, progress); before anything is started, a
  // Start card to the level test or the first step
  function continueCard() {
    const L = A();
    const rec = window.ToyboxApp ? ToyboxApp.last() : null, u = rec && unitOfKey(rec.key);
    const step = u && (u.parent || u), c = step && courseOfStep(step);
    if (c) {
      const p = savedProgress(u), href = rec.url && /^[a-z]/.test(rec.url) ? `${root}${rec.url}` : `${root}${u.href}`;
      const name = contName(u, rec);
      return `<a class="cont-card" href="${href}" style="${colorVars(c)}">
        <span class="cont-kicker">${pick(c.name)}</span>
        <span class="cont-title">${pick(step.name)} · ${partLabel(u)}</span>
        <span class="cont-sub">${name ? `${esc(pick(name))} · ` : ''}<span class="num">${p.done}/${p.total}</span></span>
        <span class="cont-row" aria-hidden="true"><span class="cont-bar"><i style="width:${p.total ? Math.max(2, pct(p.done, p.total)) : 0}%"></i></span><span class="num">${p.total ? pct(p.done, p.total) : 0}%</span></span>
        <span class="cont-btn">${L.cont}</span>
      </a>`;
    }
    const list = shownCourses();
    const one = list.length === 1 ? list[0] : null;
    const hasTest = x => x.steps.some(s => s.href && s.parts && s.parts.some(part => part.kind === 'words'));
    const first = one && one.steps.find(s => s.href);
    const href = one ? (hasTest(one) ? `${root}placement/?c=${one.id}` : `${root}${first.href}`) : `${root}learn/#level-test`;
    return `<a class="cont-card start" href="${href}"${one ? ` style="${colorVars(one)}"` : ''}>
      <span class="cont-title">${L.startTitle}</span>
      <span class="cont-sub">${L.startSub}</span>
      <span class="cont-btn">${L.startKicker}</span>
    </a>`;
  }
  // Courses that have something in today's review, with how many
  function dueByCourse() {
    const R = window.ToyboxReview;
    if (!R) return [];
    return shownCourses().map(c => [c, R.todayCount(inCourse(c.id), c.id)]).filter(([, n]) => n);
  }
  const dueTotal = () => dueByCourse().reduce((a, [, x]) => a + x, 0);
  function reviewTile() {
    const L = A(), R = window.ToyboxReview;
    const due = dueByCourse(), n = due.reduce((a, [, x]) => a + x, 0);
    const any = R && R.ids().some(id => shownCourses().some(c => inCourse(c.id)(id)));
    const done = R && shownCourses().some(c => R.doneToday(c.id));
    const href = due.length === 1 ? reviewHref(due[0][0]) : `${root}review/`;
    return `<a class="t-line" href="${href}">
      <span class="t-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-3-6.2"/><path d="M20 4v5h-5"/></svg></span>
      <span class="t-text"><b>${L.tabs.review}</b><small>${n ? (due.length > 1 ? due.map(([c, x]) => `${pick(c.name)} ${x}`).join(' · ') : L.reviewDue) : !any ? L.reviewSoon : done ? L.reviewClear : L.reviewRest}</small></span>
      <span class="t-n num${n ? '' : ' zero'}">${n}</span>${ICON_CHEVRON}
    </a>`;
  }
  // The best arcade rank so far (any pack, difficulty or mode), with the pack it was won in
  const RANKS = ['F', 'D', 'C', 'B', 'A', 'S', 'SS', 'SSS'];
  function arcadeBest() {
    let best = null;
    ARCADE_RECS.forEach(key => {
      let all = null; try { all = JSON.parse(localStorage.getItem(key)); } catch (e) {}
      if (!all || typeof all !== 'object') return;
      Object.entries(all).forEach(([k, r]) => {
        if (!r || !RANKS.includes(r.rank)) return;
        if (!best || RANKS.indexOf(r.rank) > RANKS.indexOf(best.rank) || (r.rank === best.rank && (r.score || 0) > best.score)) best = { rank: r.rank, score: r.score || 0, track: k.split('|')[0] };
      });
    });
    return best;
  }
  // An arcade pack's name from its id (hsk2, en-a1-words, jlpt-n4, mine-korean…)
  function packName(id) {
    const T = TEXT[lang];
    const mine = /^mine-(\w+)$/.exec(id);
    if (mine) { const c = COURSES.find(x => x.id === mine[1]); return c ? `${pick(c.name)} · ${T.reviewBoxes}` : ''; }
    const sid = { hiragana: 'kana', katakana: 'kana', spoken: 'zh-spoken' }[id] || id.replace(/-words$/, '');
    for (const c of COURSES) {
      const s = c.steps.find(x => x.id === sid);
      if (s) return /^(english|french|spanish)$/.test(c.id) ? `${pick(c.name)} ${pick(s.name)}` : pick(s.name);
    }
    return '';
  }
  function arcadeTile() {
    const L = A(), b = arcadeBest(), name = b ? packName(b.track) : '';
    return `<a class="t-arc" href="${root}arcade/">
      <span class="t-arc-ic${b ? ' rank' : ''}" aria-hidden="true">${b ? b.rank : '<svg viewBox="0 0 24 24"><path d="M7 4.5v15l13-7.5z"/></svg>'}</span>
      <span class="t-text"><b>${L.tabs.arcade}</b><small>${b ? `${L.arcadeBest}${name ? ` · ${name}` : ''}` : L.arcadeNew}</small></span>
      <span class="t-arc-go">${L.arcadePlay}</span>
    </a>`;
  }
  // A course's level now and how far through that level the learner is
  function courseNow(c) {
    const s = levelNow(c);
    const p = s ? progressOf(s) : { done: 0, total: 0 };
    return { s, p, pct: s && p.total ? pct(p.done, p.total) : 0, startedAny: liveStats(c).done > 0 };
  }
  function miniCourses() {
    const L = A();
    return `<h2 class="today-h2">${L.myCourses}</h2>
      <div class="t-list">${shownCourses().map(c => {
        const n = courseNow(c);
        return `<a class="t-line t-course" href="${root}${c.id}/" style="${colorVars(c)}">
          <span class="tile ${c.glyphClass}" lang="${GLYPH_LANG[c.id] || 'en'}" aria-hidden="true">${c.glyph}</span>
          <span class="t-text"><b>${pick(c.name)}</b><small>${n.startedAny && n.s ? pick(n.s.name) : L.notStarted}</small></span>
          <span class="t-pc" aria-hidden="true"><b class="num">${n.startedAny ? n.pct : 0}%</b><i class="t-meter"><i style="width:${n.startedAny ? Math.max(3, n.pct) : 0}%"></i></i></span>${ICON_CHEVRON}
        </a>`;
      }).join('')}</div>`;
  }
  function renderToday() {
    document.title = 'Toybox';
    const fresh = !started();
    return `
      ${appTop('Toybox')}
      <main class="today">
        ${fresh ? `<section class="hero brand"><p class="hero-title" lang="en">${BRAND_SVG}</p></section>` : ''}
        ${installBanner()}
        ${continueCard()}
        ${goalCard()}
        <div class="t-list">${reviewTile()}</div>
        ${arcadeTile()}
        ${miniCourses()}
      </main>`;
  }
  // Learn: every course shown with its level now and its progress, Edit to show or hide courses, and the level test
  function renderLearn() {
    const T = TEXT[lang], L = A();
    document.title = `${L.learnTitle} · Toybox`;
    const withTest = shownCourses().filter(c => c.steps.some(s => s.href && s.parts && s.parts.some(part => part.kind === 'words')));
    return `
      ${appTop(L.learnTitle, `<button type="button" class="edit-btn${coursesOpen ? ' on' : ''}" data-choose aria-pressed="${coursesOpen}">${coursesOpen ? T.editDone : T.editCourses}</button>`)}
      <main class="learn">
        ${coursesOpen ? `<p class="edit-note">${T.chooseNote}</p>` : ''}
        <div class="course-grid${coursesOpen ? ' editing' : ''}">
          ${coursesOpen ? editCards(T) : shownCourses().map(c => {
            const st = liveStats(c), n = courseNow(c), all = overallPct(c);
            return `
              <a class="course-card" href="${root}${c.id}/" style="${colorVars(c)}">
                <span class="tile ${c.glyphClass}" lang="${GLYPH_LANG[c.id] || 'en'}" aria-hidden="true">${c.glyph}</span>
                <span class="course-card-text">
                  <span class="course-card-title">${pick(c.name)}</span>
                  <span class="course-card-sub">${n.startedAny && n.s ? `${L.now(pick(n.s.name))} · ${n.pct}%` : pick(c.goal)}</span>
                  <span class="course-card-bar">${segMeter(c)}<span class="course-card-meta">${!st.live.length ? T.soon : all ? T.overall(all) : `${T.start} →`}</span></span>
                </span>
                ${ICON_CHEVRON}
              </a>`;
          }).join('')}
          ${!coursesOpen && hiddenCourses().length ? `<button type="button" class="hidden-line" data-choose>${T.hiddenCount(hiddenCourses().filter(id => COURSES.some(c => c.id === id && !c.paused)).length)} · ${T.editCourses}</button>` : ''}
        </div>
        ${!coursesOpen && withTest.length ? `<details class="lt-card" id="level-test"${location.hash === '#level-test' ? ' open' : ''}>
          <summary><span class="tile lt-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/></svg></span>
            <span class="course-card-text"><span class="course-card-title">${L.levelTest}</span><span class="course-card-sub">${L.levelTestSub}</span></span>${ICON_CHEVRON}</summary>
          <div class="lt-body"><p>${L.levelTestPick}</p><div class="lt-chips">${withTest.map(c => `<a class="lt-chip" href="${root}placement/?c=${c.id}" style="${colorVars(c)}"><span class="${c.glyphClass}" lang="${GLYPH_LANG[c.id] || 'en'}" aria-hidden="true">${c.glyph}</span>${pick(c.name)}</a>`).join('')}</div></div>
        </details>` : ''}
      </main>`;
  }
  // Light, dark, or as the device is set (the default): kept in this browser under toybox-theme ('light' or 'dark';
  // nothing stored means auto). The script in every page's head (shared/tools/set_head.js) reads it before the first
  // paint and leaves window.toyboxTheme to apply a change at once
  const THEME_KEY = 'toybox-theme';
  const themeChoice = () => { let t = null; try { t = localStorage.getItem(THEME_KEY); } catch (e) {} return t === 'dark' || t === 'light' ? t : 'auto'; };
  // Me: streak and freezes, totals, the daily goal, language, installing, backup, and about
  function renderMe() {
    const T = TEXT[lang], L = A();
    document.title = `${L.meTitle} · Toybox`;
    const s = window.ToyboxApp ? ToyboxApp.streak() : { days: 0, best: 0, freezes: 0, max: 2, total: 0, active: 0 };
    const goal = window.ToyboxApp ? ToyboxApp.goal() : 20;
    const goals = window.ToyboxApp ? ToyboxApp.GOALS : [10, 20, 40, 60];
    const mastered = allUnits().reduce((n, u) => n + Math.min(masteredOf(u.storageKey).length, u.total || Infinity), 0);
    const num = n => n.toLocaleString(lang);
    // Browsers that can install (beforeinstallprompt) get the Install button here; iPhone gets the hint on Today
    const card = !runningAsApp() ? installCard() : '';
    const install = card ? `<section class="me-sec"><h2>${L.appTitle}</h2>${card}</section>` : '';
    return `
      ${appTop(L.meTitle)}
      <main class="me">
        <section class="me-stats" aria-label="${L.streakNow}">
          <div class="me-streak">${ICON_FLAME}<span><b>${L.days(s.days)}</b><small>${L.streakNow} · ${L.bestStreak(L.days(s.best))}</small></span></div>
          <div class="me-freeze"><span class="ice" aria-hidden="true">${Array.from({ length: s.max }, (_, i) => `<i class="${i < s.freezes ? 'on' : ''}"></i>`).join('')}</span>
            <span><b>${L.freezes} · ${L.freezeHave(s.freezes, s.max)}</b><small>${L.freezeNote}</small></span></div>
          <div class="me-totals">
            <span><b>${num(s.total)}</b><small>${L.totalCards}</small></span>
            <span><b>${num(mastered)}</b><small>${L.totalMastered}</small></span>
            <span><b>${num(s.active)}</b><small>${L.totalDays}</small></span>
          </div>
        </section>
        <section class="me-sec"><h2 id="goal-title">${L.goalSet}</h2>
          <div class="seg-pick" role="radiogroup" aria-labelledby="goal-title">${goals.map(g => `<button type="button" role="radio" aria-checked="${g === goal}" data-goal="${g}"><b>${g}</b><span>${L.unit}</span></button>`).join('')}</div>
          <p class="me-note">${L.goalSetNote}</p></section>
        <section class="me-sec"><h2 id="lang-title">${T.language}</h2>
          <div class="lang-pick" role="radiogroup" aria-labelledby="lang-title">${SHOWN.map(l => `<button type="button" role="radio" aria-checked="${l.id === lang}" data-lang="${l.id}" lang="${l.id}">${l.name}</button>`).join('')}</div></section>
        <section class="me-sec"><h2 id="theme-title">${L.themeTitle}</h2>
          <div class="lang-pick theme-pick" role="radiogroup" aria-labelledby="theme-title">${[['auto', L.themeAuto], ['light', L.themeLight], ['dark', L.themeDark]].map(([id, name]) => `<button type="button" role="radio" aria-checked="${id === themeChoice()}" data-theme-pick="${id}">${name}</button>`).join('')}</div>
          <p class="me-note">${L.themeNote}</p></section>
        ${install}
        <section class="me-sec">
        <details class="backup" ${backupMessage || backupOpen ? 'open' : ''}>
          <summary>
            <span class="tile backup-tile" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 10l5 5 5-5"/><path d="M5 17v2a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-2"/></svg></span>
            <span class="course-card-text"><span class="course-card-title">${T.backup}</span><span class="course-card-sub">${T.backupSub}</span></span>
            ${ICON_CHEVRON}
          </summary>
          <div class="backup-body">
            <p class="backup-note">${T.backupNote}</p>
            ${isIOS ? `<p class="backup-note">${T.iosTip}</p>` : ''}
            <div class="backup-actions">
              <button type="button" class="btn" data-act="copy">${T.copy}</button>
              <button type="button" class="btn btn-ghost" data-act="restore">${T.restore}</button>
              <button type="button" class="btn btn-ghost" data-act="save-file">${T.saveFile}</button>
              <label class="btn btn-ghost file-btn">${T.loadFile}<input type="file" accept=".json,application/json" data-act="load-file"></label>
            </div>
            <div class="backup-panel" data-panel="out" hidden>
              <textarea id="backup-out" rows="3" readonly spellcheck="false" autocapitalize="off" autocorrect="off" aria-label="${T.copy}"></textarea>
              ${navigator.share ? `<button type="button" class="btn" data-act="share">${T.share}</button>` : ''}
            </div>
            <div class="backup-panel" data-panel="in" hidden>
              <textarea id="backup-code" rows="3" spellcheck="false" autocapitalize="off" autocorrect="off" autocomplete="off" placeholder="${T.paste}" aria-label="${T.paste}"></textarea>
              <button type="button" class="btn" data-act="apply">${T.apply}</button>
            </div>
            <p class="backup-msg" role="status">${backupMessage}</p>
          </div>
        </details></section>
        ${introCard()}
        <section class="me-sec"><h2>${L.aboutTitle}</h2>
          <div class="me-links">
            <button type="button" class="me-link" data-intro="again">${T.introTitle}${ICON_CHEVRON}</button>
            <a class="me-link" href="${root}privacy/">${L.privacy}${ICON_CHEVRON}</a>
            <a class="me-link" href="${root}credits/">${L.credits}${ICON_CHEVRON}</a>
          </div>
          <p class="me-note">${L.deviceNote}</p>
          <p class="legal" lang="en">© 2026 Toybox · All rights reserved${window.ToyboxApp && ToyboxApp.BUILD ? ` · build ${ToyboxApp.BUILD}` : ''}</p></section>
      </main>`;
  }
  // Review: today's sets for every course shown (the card the home page had), then each course's boxes
  function renderReviewHub() {
    const T = TEXT[lang], L = A(), R = window.ToyboxReview;
    document.title = `${L.reviewTitle} · Toybox`;
    const withItems = R ? shownCourses().filter(c => R.distribution(inCourse(c.id)).some(Boolean)) : [];
    return `
      ${appTop(L.reviewTitle)}
      <main class="review-hub">
        ${!R ? '' : withItems.length ? homeReview() : `<section class="review-card"><div class="review-head"><span class="review-title">${T.reviewTitle}</span></div><p class="review-foot">${T.reviewIntro}</p><p class="review-state">${T.reviewIntroCheer}</p></section>`}
        ${withItems.map(c => `<div class="hub-course" style="${colorVars(c)}"><h2 class="section-title">${pick(c.name)}</h2>${reviewDist(c)}</div>`).join('')}
      </main>`;
  }

  // Where a course's review runs: review/ for the languages, the course's own page where it asks kinds review/ does not
  const reviewHref = (c, more) => (c.reviewHref ? `${root}${c.reviewHref}${more ? '&amp;more=1' : ''}` : `${root}review/?course=${c.id}${more ? '&amp;more=1' : ''}`);
  // The step standard, the same in every course: Foundations (one script and sounds step), Levels (each exam's
  // own levels, so only their number differs) and Real-life language (idioms and sayings, everyday and screen, at work)
  const groupOf = (c, s) => (s.group ? s.group : c.steps.indexOf(s) === 0 ? 'base' : /(idioms|chengyu|spoken|work)$/.test(s.id) ? 'real' : 'level');
  function stepRow(step, i) {
    const T = TEXT[lang];
    const p = progressOf(step);
    const finished = p && p.done === p.total;
    const state = !step.href ? 'soon' : finished ? 'done' : 'live';
    const status = !step.href ? `<span class="pill">${T.soon}</span>`
      : finished ? `<span class="pill go">${p.skipped ? T.skipped : T.done}</span>`
      : !p.done ? `<span class="pill go">${T.start}</span>`
      : `<span class="step-pct">${Math.max(1, pct(p.done, p.total))}%</span>`;
    const body = `
      <span class="step-text">
        <span class="step-name">${pick(step.name)}</span>
        <span class="step-desc">${pick(step.desc)}</span>
        ${step.soon ? `<span class="step-plan">${step.href ? T.soon + ': ' : ''}${step.soon.map(k => T.kinds[k]).join(' · ')}</span>` : ''}
      </span>
      ${status}
      ${step.href ? ICON_CHEVRON : ''}`;
    return `
      <li class="step ${state}">
        <span class="step-num" role="img" aria-label="${T.step(i + 1)}">${finished ? ICON_CHECK : i + 1}</span>
        ${step.href
          ? `<a class="step-row" href="${root}${step.href}">${body}</a>`
          : `<div class="step-row" aria-disabled="true">${body}</div>`}
      </li>`;
  }

  // How ready a step is (0-1): the kinds already live against all it will have (live kinds plus `soon`)
  function readiness(s) {
    if (!s.href) return 0;
    const live = s.parts ? new Set(s.parts.map(part => part.kind)).size : 1;
    return live / (live + (s.soon ? s.soon.length : 0));
  }
  // How far the learner is through a step as planned (0-1): mastered share of what is live, times the share of
  // the step that is live, so parts still to come count as not done yet
  function stepScore(s) {
    if (!s.href) return 0;
    const p = progressOf(s);
    return p.total ? (p.done / p.total) * readiness(s) : 0;
  }
  // Whole-course progress against everything planned, every step weighing the same; shown as at least 1% once started
  function overallPct(c) {
    const v = c.steps.reduce((a, s) => a + stepScore(s), 0) / c.steps.length;
    return v > 0 ? Math.max(1, Math.round(v * 100)) : 0;
  }
  // One segment per step, filled as far as the learner has got through it
  function segMeter(c) {
    return `<span class="seg-meter" aria-hidden="true">${c.steps.map(s => `<span class="seg"><i class="seg-done" style="width:${Math.round(stepScore(s) * 100)}%"></i></span>`).join('')}</span>`;
  }
  // The level test link, for courses with a words part in a level step
  function placeLink(c) {
    if (!c.steps.some(s => s.href && s.parts && s.parts.some(part => part.kind === 'words'))) return '';
    const T = TEXT[lang];
    const done = readPlaced()[c.id];
    const last = done && Array.isArray(done.skip) ? c.steps.filter(s => done.skip.includes(s.id)).pop() : null;
    return `<a class="place-link" href="${root}placement/?c=${c.id}">
        <span class="place-text"><span class="place-name">${last ? T.placeDone(pick(last.name)) : T.placeAsk}</span>
        <span class="place-meta">${last ? T.placeAgain : T.placeMeta}</span></span>${ICON_CHEVRON}</a>`;
  }
  function renderCourse() {
    const T = TEXT[lang];
    const st = liveStats(course);
    const next = nextStep(course);
    document.title = `${pick(course.name)} · Toybox`;
    const nextLabel = next && `${progressOf(next).done ? T.continue : T.start} · ${T.step(course.steps.indexOf(next) + 1)}`;
    return `
      ${topBar()}
      <main class="split" style="${colorVars(course)}">
        <div class="split-side">
        <section class="banner">
          <span class="banner-glyph ${course.glyphClass}" lang="${GLYPH_LANG[course.id] || 'en'}" aria-hidden="true">${course.glyph}</span>
          <h1>${pick(course.name)}</h1>
          <p>${pick(course.goal)}</p>
          <div class="banner-progress">
            <span class="meter"><span class="meter-fill" style="width:${overallPct(course)}%"></span></span>
            <span>${T.overall(overallPct(course))}</span>
          </div>
          ${course.noArcade ? '' : `<a class="arcade-mini" href="${root}arcade/#${course.id}"><span>${T.arcadeCourse}</span>${ICON_ARROW}</a>`}
        </section>
        ${reviewBanner(course, false)}${reviewDist(course)}
        ${next ? featureCard(course, next, nextLabel) : ''}
        ${placeLink(course)}
        </div>
        <div class="split-main">
        ${['base', 'level', 'real', 'papers', 'knowledge', 'skills'].filter(g => course.steps.some(st2 => groupOf(course, st2) === g)).map(g => `
        <h2 class="section-title">${T.groups[g]}</h2>
        <ol class="steps">
          ${course.steps.filter(st2 => groupOf(course, st2) === g).map(st2 => stepRow(st2, course.steps.indexOf(st2))).join('')}
        </ol>`).join('')}
        </div>
      </main>`;
  }

  // The part to do next on a level page: the first one started but not finished, else the first not finished
  function nextPartHtml(step, single) {
    const T = TEXT[lang];
    const open = step.parts.filter(part => { const pp = progressOf(part); return !part.soon && pp.done < pp.total; });
    const next = open.find(part => progressOf(part).done > 0) || open[0];
    if (!next) return '';
    const n = step.parts.filter(part => part.kind === next.kind).indexOf(next) + 1;
    const pp = progressOf(next);
    const label = single ? T.kinds[next.kind] : `${T.kinds[next.kind]} · ${next.title ? pick(next.title) : T.part(n)}`;
    return `<a class="next-part" href="${root}${next.href}">
      <span class="next-part-text"><span class="next-part-kicker">${pp.done ? T.continue : T.start}</span><span class="next-part-name">${label}</span>
      <span class="next-part-meta">${step.lessons && step.lessons[next.kind] ? `${T.lessonCards(step.lessons[next.kind].cards)} · ` : ''}${pp.done ? T.mastered(pp.done, pp.total) : T.items(pp.total)}</span></span>
      <span class="next-part-go" aria-hidden="true">${ICON_ARROW}</span></a>`;
  }
  // Section chips follow the scroll: the section in view is marked
  function bindJump(app) {
    const chips = [...app.querySelectorAll('[data-jump]')];
    if (!chips.length || !('IntersectionObserver' in window)) return;
    const mark = kind => chips.forEach(c => c.setAttribute('aria-current', String(c.dataset.jump === kind)));
    mark(chips[0].dataset.jump);
    // A tapped chip is marked at once (the last section may never reach the top); scrolling takes over after
    let hold = 0;
    chips.forEach(c => c.addEventListener('click', () => { mark(c.dataset.jump); hold = Date.now() + 1200; }));
    const io = new IntersectionObserver(entries => {
      if (Date.now() < hold) return;
      entries.filter(e => e.isIntersecting).forEach(e => mark(e.target.id.replace('sec-', '')));
    }, { rootMargin: '-20% 0px -70% 0px' });
    chips.forEach(c => { const h = app.querySelector('#sec-' + c.dataset.jump); if (h) io.observe(h); });
    // At the very bottom the last section is the one in view
    window.addEventListener('scroll', () => {
      if (Date.now() < hold || !app.contains(chips[0])) return;
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) mark(chips[chips.length - 1].dataset.jump);
    }, { passive: true });
  }
  // A level page lists the parts of one level step, grouped by kind
  function renderLevel() {
    const T = TEXT[lang];
    const step = course.steps.find(s => s.id === document.body.dataset.step);
    // (a level whose parts are all switched off is no longer in the catalog: its page leads to the course)
    if (!step) { location.replace('../'); return; }
    const p = progressOf(step);
    document.title = `${pick(step.name)} · ${pick(course.name)} · Toybox`;
    const kinds = [...new Set(step.parts.map(part => part.kind))];
    const single = kinds.every(k => step.parts.filter(part => part.kind === k).length === 1);
    const lessonOf = part => (step.lessons && step.lessons[part.kind]) || null;
    const row = part => {
      const pp = progressOf(part);
      const finished = pp.done === pp.total;
      // (a part listed before its content exists: shown, not opened)
      if (part.soon) return `
        <li class="step soon">
          <span class="step-num" aria-hidden="true">${part.n}</span>
          <div class="step-row" aria-disabled="true"><span class="step-text"><span class="step-name">${part.title ? pick(part.title) : T.part(part.n)}</span>
            <span class="step-desc">${T.items(pp.total)}</span></span><span class="pill">${T.soon}</span></div>
        </li>`;
      return `
        <li class="step ${finished ? 'done' : 'live'}">
          <span class="step-num" aria-hidden="true">${finished ? ICON_CHECK : part.n}</span>
          <a class="step-row" href="${root}${part.href}">
            <span class="step-text">
              <span class="step-name">${single ? T.kinds[part.kind] : part.title ? pick(part.title) : T.part(part.n)}</span>
              <span class="step-desc">${!single && part.title ? `${T.part(part.n)} · ` : ''}${lessonOf(part) ? `${T.lessonCards(lessonOf(part).cards)} · ` : ''}${pp.done && !pp.skipped ? T.mastered(pp.done, pp.total) : T.items(pp.total)}</span>
              ${lessonOf(part) ? `<span class="step-topics">${pick(lessonOf(part).topics)}</span>` : ''}
              ${part.goal ? `<span class="step-topics step-goal">${pick(part.goal.can)}</span>` : ''}
            </span>
            ${finished ? `<span class="pill go">${pp.skipped ? T.skipped : T.done}</span>` : pp.done ? `<span class="step-pct">${Math.max(1, pct(pp.done, pp.total))}%</span>` : `<span class="pill go">${T.start}</span>`}
            ${ICON_CHEVRON}
          </a>
        </li>`;
    };
    return `
      ${topBar()}
      <main class="split" style="${colorVars(course)}">
        <div class="split-side">
        <section class="banner">
          <span class="banner-glyph ${course.glyphClass}" lang="${GLYPH_LANG[course.id] || 'en'}" aria-hidden="true">${course.glyph}</span>
          <h1>${pick(step.name)}</h1>
          <p>${pick(step.desc)}</p>
          ${basisNote(course, step)}
          <div class="banner-progress">
            <span class="meter"><span class="meter-fill" style="width:${pct(p.done, p.total)}%"></span></span>
            <span>${p.skipped ? T.skipped : T.mastered(p.done, p.total)}</span>
          </div>
        </section>
        ${nextPartHtml(step, single)}
        </div>
        <div class="split-main">
        ${!single && kinds.length > 1 ? `<nav class="jump" aria-label="${T.allSteps}">${kinds.map(kind => {
          const ps = step.parts.filter(part => part.kind === kind);
          const fin = ps.filter(part => { const pp = progressOf(part); return pp.done === pp.total; }).length;
          return `<a class="jump-chip" href="#sec-${kind}" data-jump="${kind}">${T.kinds[kind]} <b>${fin}/${ps.length}</b></a>`;
        }).join('')}</nav>` : ''}
        ${single
          ? `<h2 class="section-title">${T.allSteps}</h2><ol class="steps">${step.parts.map((part, i) => row({ ...part, n: i + 1 })).join('')}</ol>`
          : kinds.map(kind => `
          <h2 class="section-title" id="sec-${kind}">${T.kinds[kind]}</h2>
          <ol class="steps">${step.parts.filter(part => part.kind === kind).map(row).join('')}</ol>`).join('')}
        ${step.soon ? `
          <h2 class="section-title">${T.soon}</h2>
          <ol class="steps" start="${step.parts.length + 1}">${step.soon.map((k, i) => `
            <li class="step soon">
              <span class="step-num" aria-hidden="true">${step.parts.length + i + 1}</span>
              <div class="step-row" aria-disabled="true"><span class="step-text"><span class="step-name">${T.kinds[k]}</span></span></div>
            </li>`).join('')}</ol>` : ''}
        </div>
      </main>`;
  }

  // Which tab each page belongs to (course and level pages are part of Learn)
  const TAB_OF = { home: 'today', learn: 'learn', course: 'learn', level: 'learn', review: 'review', me: 'me' };
  function render() {
    loadSkips();
    document.documentElement.lang = lang;
    loadHant();
    const app = document.getElementById('app');
    const draw = { level: renderLevel, course: renderCourse, learn: renderLearn, me: renderMe, review: renderReviewHub }[page] || renderToday;
    drawing = new Map();
    try { app.innerHTML = draw(); } finally { drawing = null; }
    // The language is chosen under Me; the choice carries to every page and app
    app.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => {
      lang = b.dataset.lang;
      try { localStorage.setItem(LANG_KEY, lang); } catch (err) {}
      render();
      const again = document.querySelector(`#app [data-lang="${lang}"]`); if (again) again.focus();
    }));
    // The theme, under Me: applied at once, to this page and every one opened after
    app.querySelectorAll('[data-theme-pick]').forEach(b => b.addEventListener('click', () => {
      const v = b.dataset.themePick;
      try { if (v === 'auto') localStorage.removeItem(THEME_KEY); else localStorage.setItem(THEME_KEY, v); } catch (err) {}
      if (window.toyboxTheme) window.toyboxTheme();
      render();
      const again = document.querySelector(`#app [data-theme-pick="${v}"]`); if (again) again.focus();
    }));
    // The daily goal: picked once on Today, changed under Me
    app.querySelectorAll('[data-goal]').forEach(b => b.addEventListener('click', () => {
      if (window.ToyboxApp) ToyboxApp.setGoal(Number(b.dataset.goal));
      render();
      const again = document.querySelector(`#app [data-goal="${b.dataset.goal}"]`) || document.querySelector('#app .goal-card');
      if (again) { if (!again.hasAttribute('tabindex') && again.tagName !== 'BUTTON') again.setAttribute('tabindex', '-1'); again.focus({ preventScroll: true }); }
    }));
    if (page === 'me') { bindBackup(app); }
    if (page === 'me' || page === 'home') bindIntro(app);
    if (page === 'learn') bindChoose(app);
    if (page === 'level') bindJump(app);
    // (a page that adds its own panels to a drawn page, e.g. acca/bt/, listens for this)
    document.dispatchEvent(new CustomEvent('toybox:drawn', { detail: { page } }));
    app.querySelectorAll('.review-dist').forEach(dist => dist.addEventListener('toggle', () => { try { localStorage.setItem(DIST_OPEN, dist.open ? '1' : '0'); } catch (e) {} }));
    if (window.ToyboxApp && TAB_OF[page]) {
      const ofPart = k => REVIEW_COURSE[k] || null;
      ToyboxApp.mountTabs(TAB_OF[page], { lang, courseOf: ofPart, due: window.ToyboxReview ? dueTotal() : 0, swipe: inPlace ? SWIPE : null });
      peeksLater();
    }
    if (page === 'home') nameLater();
  }

  // ---------- Tabs in place ----------
  // Today, Learn, Me and the Review overview are all drawn by this file from what is saved on this device, so a tap
  // on one of their tabs (or on any link to them) draws that page here, at once, instead of loading its document:
  // the content and the tab highlight change in the same frame, with no transition to wait for. The address still
  // becomes the page's real one (history.pushState), so reload, sharing, back and forward and the service worker work
  // as before, and a direct load of each address draws the same page. It works from every page this file draws
  // (course and level pages too: going back to them draws them again). Anything else (a course, a part, the arcade, a
  // review session) is an ordinary page load. review/ without a course is such a tab page too: it switches its
  // session styles off, so only the styles every tab page loads apply. A document built differently can opt out with
  // <body data-inplace="off">.
  const VIEWS = { home: '', learn: 'learn/', review: 'review/', me: 'me/' };
  const SITE = (() => { try { return new URL(window.ToyboxApp.ROOT, location.href); } catch (e) { return null; } })();
  const cleanPath = x => x.replace(/index\.html$/, '');
  // The page this document was loaded as: the only one outside VIEWS that back and forward can ask for again
  const FIRST = { page, root, path: cleanPath(location.pathname) };
  const inPlace = !!(SITE && TAB_OF[page] && window.history && history.pushState && document.body.dataset.inplace !== 'off');
  // The tab page an address stands for (none for a review session, a backup link or any other page)
  function viewOf(href) {
    let u = null; try { u = new URL(href, location.href); } catch (e) { return null; }
    if (!SITE || u.origin !== SITE.origin || u.search || u.hash.startsWith('#restore=')) return null;
    const id = Object.keys(VIEWS).find(k => SITE.pathname + VIEWS[k] === cleanPath(u.pathname));
    return id ? { page: id, url: u } : null;
  }
  // Each page keeps its scroll position while this document lives: back where it was on return, the top the first time
  const scrolls = {};
  // Whether the last thing the learner used was the keyboard (a tap or a swipe leaves no focus ring on the heading)
  let byKey = false;
  window.addEventListener('keydown', () => { byKey = true; }, true);
  window.addEventListener('pointerdown', () => { byKey = false; }, true);
  const jump = y => { try { window.scrollTo({ top: y, left: 0, behavior: 'instant' }); } catch (e) { window.scrollTo(0, y); } };
  function show(id, hash, top) {
    scrolls[page] = window.scrollY;
    // What a fresh load would not carry over: edit mode in Learn, the open backup and its message, the how-to card
    coursesOpen = false; backupOpen = false; backupMessage = ''; introAgain = false;
    page = id;
    root = id === FIRST.page ? FIRST.root : VIEWS[id] ? '../' : '';
    document.body.dataset.page = page;
    if (root) document.body.dataset.root = root; else delete document.body.dataset.root;
    if (page === 'home' && window.ToyboxApp) visits = ToyboxApp.visit();
    render();
    let at = null;
    try { at = hash && hash.length > 1 ? document.getElementById(decodeURIComponent(hash.slice(1))) : null; } catch (e) {}
    if (at) at.scrollIntoView({ block: 'start', behavior: 'instant' }); else jump(top ? 0 : scrolls[page] || 0);
    // Focus goes to the new page's heading (read once by a screen reader). The ring shows only when a key did it
    const head = document.querySelector('#app h1') || document.querySelector('#app main');
    if (head) { head.setAttribute('tabindex', '-1'); head.classList.toggle('tb-quiet', !byKey); head.focus({ preventScroll: true }); }
  }
  // Opens an address: in place when it is a tab page, else not at all (false: the caller loads it)
  function visitUrl(href) {
    const to = inPlace ? viewOf(href) : null;
    if (!to) return false;
    // The tab already open is drawn again from the top with fresh numbers, as loading it again would
    const same = to.page === page;
    if (!same || to.url.hash !== location.hash) history.pushState({ toybox: to.page }, '', to.url.href);
    show(to.page, to.url.hash, same);
    return true;
  }
  const openPage = href => { if (!visitUrl(href)) location.href = href; };
  // The page the address stands for now (after back or forward, or when the browser brings a kept page back)
  function syncPage() {
    if (!inPlace) return;
    const to = viewOf(location.href) || (cleanPath(location.pathname) === FIRST.path ? { page: FIRST.page } : null);
    if (!to) { location.reload(); return; }
    if (to.page !== page) show(to.page, location.hash);
  }
  // Swiping between tabs (shared/app.js) shows the neighbour beside the page under the finger: its picture is the
  // page's own markup, drawn here without touching the page shown (no ids, never read or tapped), kept in a layer
  // off screen and drawn again whenever the page shown is (so its numbers are current). It is prepared when the
  // page is idle, on touch screens only, and at the latest when a drag starts. Only the four tab pages swipe (not
  // course or level pages, and not Learn while its courses are edited).
  const PAGE_OF = { today: 'home', learn: 'learn', review: 'review', me: 'me' };
  const peeks = {};
  function drawOnly(id) {
    const keep = [page, root, document.title];
    page = id; root = VIEWS[id] ? '../' : '';
    drawing = new Map();
    try { return ({ learn: renderLearn, me: renderMe, review: renderReviewHub }[id] || renderToday)(); }
    finally { drawing = null; [page, root] = keep; document.title = keep[2]; }
  }
  function peekOf(tab) {
    const id = PAGE_OF[tab];
    if (!id || id === page) return null;
    let el = peeks[id];
    if (!el) {
      el = peeks[id] = document.createElement('div');
      el.className = 'tb-peek';
      el.setAttribute('aria-hidden', 'true'); el.setAttribute('inert', '');
      document.body.appendChild(el);
    }
    if (el.dataset.fresh !== '1') {
      el.innerHTML = drawOnly(id).replace(/ id="[^"]*"/g, '').replace(/ (aria-labelledby|aria-controls|for)="[^"]*"/g, '');
      el.dataset.fresh = '1';
    }
    el.scrollTop = scrolls[id] || 0;
    return el;
  }
  let peekTimer = 0;
  function peeksLater() {
    Object.values(peeks).forEach(el => { el.dataset.fresh = '0'; });
    // The pictures are only needed for a slide between tabs, which is off (shared/app.js, SLIDE_TABS)
    if (!(window.ToyboxApp && ToyboxApp.slideTabs) || !inPlace || !VIEWS.hasOwnProperty(page) || !(navigator.maxTouchPoints > 0)) return;
    clearTimeout(peekTimer);
    peekTimer = setTimeout(() => (window.requestIdleCallback || (f => f()))(() => {
      const order = Object.keys(PAGE_OF), i = order.findIndex(t => PAGE_OF[t] === page);
      // One neighbour per idle moment, so a tap never waits for both
      const next = [order[i - 1], order[i + 1]].filter(t => t && PAGE_OF[t] && (!peeks[PAGE_OF[t]] || peeks[PAGE_OF[t]].dataset.fresh !== '1'));
      if (!next.length) return;
      peekOf(next[0]);
      if (next.length > 1) peekTimer = setTimeout(() => (window.requestIdleCallback || (f => f()))(() => peekOf(next[1]), { timeout: 1500 }), 60);
    }, { timeout: 1500 }), 350);
  }
  const SWIPE = {
    view: () => document.getElementById('app'),
    active: () => (VIEWS.hasOwnProperty(page) && !coursesOpen ? TAB_OF[page] : null),
    peek: peekOf,
    go: tab => !!PAGE_OF[tab] && visitUrl(SITE.href + VIEWS[PAGE_OF[tab]])
  };
  if (inPlace) {
    document.addEventListener('click', e => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return;
      if (visitUrl(a.href)) e.preventDefault();
    });
    window.addEventListener('popstate', syncPage);
  }

  // Edit mode: every course card turns into a switch; a hidden one fades, and the last one shown cannot be hidden
  function editCards(T) {
    const hid = hiddenCourses(), list = COURSES.filter(c => !c.paused), shown = list.filter(c => !hid.includes(c.id)).length;
    return list.map(c => {
      const on = !hid.includes(c.id), locked = on && shown === 1;
      return `<button type="button" class="course-card edit-card${on ? '' : ' is-off'}" role="switch" aria-checked="${on}" data-course="${c.id}" ${locked ? 'aria-disabled="true"' : ''} style="${colorVars(c)}">
        <span class="tile ${c.glyphClass}" lang="${GLYPH_LANG[c.id] || 'en'}" aria-hidden="true">${c.glyph}</span>
        <span class="course-card-text"><span class="course-card-title">${pick(c.name)}</span><span class="course-card-sub">${on ? T.shown : T.hiddenLbl}</span></span>
        <span class="switch" aria-hidden="true"><span></span></span>
      </button>`;
    }).join('');
  }

  function bindChoose(app) {
    app.querySelectorAll('[data-choose]').forEach(btn => btn.addEventListener('click', () => {
      coursesOpen = !coursesOpen; render();
      const head = document.querySelector('#app .edit-btn'); if (head) head.focus();
    }));
    app.querySelectorAll('.edit-card').forEach(card => card.addEventListener('click', () => {
      if (card.getAttribute('aria-disabled') === 'true') { card.classList.remove('nudge'); void card.offsetWidth; card.classList.add('nudge'); return; }
      const id = card.dataset.course, hid = hiddenCourses();
      const next = hid.includes(id) ? hid.filter(x => x !== id) : [...hid, id];
      try { localStorage.setItem(HIDE_KEY, JSON.stringify(next)); } catch (e) {}
      render();
      const again = document.querySelector(`#app .edit-card[data-course="${id}"]`); if (again) again.focus();
    }));
  }

  function bindBackup(app) {
    const T = TEXT[lang];
    const out = app.querySelector('[data-panel="out"]');
    const input = app.querySelector('[data-panel="in"]');
    const outBox = app.querySelector('#backup-out');
    const box = app.querySelector('#backup-code');
    const msg = app.querySelector('.backup-msg');
    const say = (text, bad = false) => {
      backupMessage = text;
      msg.textContent = text;
      msg.classList.toggle('bad', bad);
    };

    // The code is always shown as well, since some in-app browsers report a copy that never happened
    app.querySelector('[data-act="copy"]').addEventListener('click', () => {
      const code = backupLink();
      input.hidden = true;
      if (!code) {
        out.hidden = true;
        return say(T.nothingHere, true);
      }
      out.hidden = false;
      outBox.value = code;
      outBox.select();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(() => say(T.copied), () => say(T.copyFailed));
      } else {
        say(T.copyFailed);
      }
    });

    const share = app.querySelector('[data-act="share"]');
    if (share) {
      share.addEventListener('click', () => {
        navigator.share({ title: 'Toybox', url: outBox.value }).catch(() => {});
      });
    }

    app.querySelector('[data-act="restore"]').addEventListener('click', () => {
      out.hidden = true;
      input.hidden = false;
      box.value = '';
      box.focus();
      say('');
    });

    // File backup: YYYY-MM-DD_toybox-backup.json, saved on this device only
    app.querySelector('[data-act="save-file"]').addEventListener('click', () => {
      const data = savedData();
      out.hidden = true; input.hidden = true;
      if (!data) return say(T.nothingHere, true);
      const d = new Date(), pad = n => String(n).padStart(2, '0');
      const name = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}_toybox-backup.json`;
      const url = URL.createObjectURL(new Blob([JSON.stringify({ format: 'toybox-backup', v: 1, data }, null, 1)], { type: 'application/json' }));
      const a = document.createElement('a');
      a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
      say(T.fileSaved(name));
    });
    app.querySelector('[data-act="load-file"]').addEventListener('change', e => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      f.text().then(text => {
        let obj = null;
        try { obj = JSON.parse(text); } catch (err) {}
        if (!obj || obj.format !== 'toybox-backup' || obj.v !== 1 || !obj.data || typeof obj.data !== 'object') return say(T.fileBad, true);
        const { found, arcade, daily } = restoreData(obj.data);
        if (!found.length && !arcade && !daily) return say(T.emptyCode, true);
        backupMessage = restoredMessage(found, arcade, daily);
        render();
      }, () => say(T.fileBad, true));
    });

    app.querySelector('[data-act="apply"]').addEventListener('click', () => {
      const { found, arcade, daily, error } = restoreCode(box.value);
      if (error) return say(`${T.invalid} (${error})`, true);
      if (!found.length && !arcade && !daily) return say(T.emptyCode, true);
      backupMessage = restoredMessage(found, arcade, daily);
      render();
    });
  }

  // A backup link opened while Today is already open changes only the hash
  window.addEventListener('hashchange', () => { if (page === 'home' && location.hash.startsWith('#restore=')) location.replace(`${root}me/${location.hash}`); });
  if (restoreFromLink()) return;
  // The pages load the review engine before this file, so older mastered items join it and the review shows in the
  // first drawing (no second drawing, nothing moves after the first paint)
  if (window.ToyboxReview) seedReview();
  render();
  // A page without the review engine gets it here; once loaded, older mastered items join it and the banner appears
  if (!window.ToyboxReview) {
    const rv = document.createElement('script');
    rv.src = `${root}shared/review.js?v=2026-11-25.1`;
    rv.onload = () => {
      pendingReview.splice(0).forEach(([k, m, p]) => ToyboxReview.unpack(k, m, p));
      seedReview();
      render();
    };
    document.head.appendChild(rv);
  }
  // Coming back with the browser's back button can show a cached page; refresh the progress
  window.addEventListener('pageshow', e => { if (e.persisted) { syncPage(); render(); } });
})();
