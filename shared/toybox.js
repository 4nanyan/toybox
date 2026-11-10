// Catalog and rendering for the Toybox home and course pages.
// To add a step, add it to a course's `steps`; give it `href`, `storageKey` and `total` once it exists.
// To add a course, add an entry to COURSES and a page at <id>/index.html (copy japanese/index.html).
// `paused: true` takes a course off the home page (and PAUSED in arcade/index.html off the arcade) without deleting anything.
(() => {
  // Offline: keep the visited pages and files on the device (sw.js); nothing is sent anywhere
  try {
    if ('serviceWorker' in navigator && location.pathname.startsWith('/toybox/')) navigator.serviceWorker.register('/toybox/sw.js', { scope: '/toybox/' }).catch(() => {});
  } catch (e) {}

  const LANGS = [
    { id: 'en', name: 'English' },
    { id: 'fr', name: 'Français' },
    { id: 'zh-Hans', name: '中文（简体）' },
    { id: 'ja', name: '日本語' },
    { id: 'ko', name: '한국어' }
  ];

  const TEXT = {
    en: {
      tagline: 'Small things to play with and use.',
      learn: 'Learn a language',
      ready: (r, t) => `${r} of ${t} steps ready`,
      overall: p => `${p}% overall`,
      readyShort: (r, t) => `${r}/${t} steps`,
      items: n => `${n} items`,
      lessonCards: n => `Lesson (${n} cards)`,
      mastered: (d, t) => `${d}/${t} mastered`,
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
      groups: { base: 'Foundations', level: 'Levels', real: 'Real-life language' },
      kinds: { talk: 'Conversation', words: 'Words', chars: 'Characters', grammar: 'Grammar', tones: 'Tones', initials: 'Initials', finals: 'Finals', meet: 'Meeting people', daily: 'Daily life', out: 'Out and about', past: 'The past', plans: 'Plans and invitations', health: 'Health and services', opinions: 'Opinions and feelings', work: 'Work and studies', stories: 'Telling stories', debate: 'Making a case', society: 'Society and the world', tact: 'Tact and polite requests', idioms: 'Idioms (chengyu)', phrases: 'Sayings and slang', feelings: 'Feelings and people', effort: 'Work, effort and money', chatter: 'Conversation and daily life', sayings: 'Sayings and proverbs', linking: 'Linking ideas', essays: 'Essays and arguments', emails: 'Emails and letters', reports: 'Reports and summaries', examples: 'Example sentences', typing: 'Typing practice', reading: 'Reading and listening', kanji: 'Kanji', expressions: 'Spoken expressions', address: 'Forms of address', screen: 'Words for dramas and films', meetings: 'Meetings', calls: 'Phone calls', fourchar: 'Four-character idioms', alphabet: 'The alphabet', sounds: 'Sounds', spelling: 'Spelling', phrasal: 'Phrasal verbs', idiomatic: 'Idiomatic expressions', hiragana: 'Hiragana', hiraganaPlus: 'Hiragana: voiced sounds and combinations', katakana: 'Katakana', katakanaPlus: 'Katakana: voiced sounds and combinations', jamo: 'Letters and syllables', batchim: 'Batchim (final consonants)' },
      part: n => `Part ${n}`,
      backup: 'Back up or restore progress',
      backupSub: 'Save or load on this device',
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
      readyShort: (r, t) => `${r}/${t} étapes`,
      items: n => `${n} éléments`,
      lessonCards: n => `Leçon (${n} fiches)`,
      mastered: (d, t) => `${d}/${t} maîtrisés`,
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
      groups: { base: 'Les bases', level: 'Niveaux', real: 'La langue au quotidien' },
      kinds: { talk: 'Conversation', words: 'Vocabulaire', chars: 'Caractères', grammar: 'Grammaire', tones: 'Tons', initials: 'Initiales', finals: 'Finales', meet: 'Faire connaissance', daily: 'La vie quotidienne', out: 'En ville', past: 'Le passé', plans: 'Projets et invitations', health: 'Santé et services', opinions: 'Opinions et sentiments', work: 'Travail et études', stories: 'Raconter', debate: 'Argumenter', society: 'La société et le monde', tact: 'Tact et politesse', idioms: 'Expressions (chengyu)', phrases: 'Dictons et argot', feelings: 'Sentiments et relations', effort: 'Travail, effort et argent', chatter: 'Conversation et vie quotidienne', sayings: 'Dictons et proverbes', linking: 'Relier les idées', essays: 'Dissertations et arguments', emails: 'E-mails et lettres', reports: 'Rapports et synthèses', examples: 'Phrases d’exemple', typing: 'Saisie au clavier', reading: 'Lecture et écoute', kanji: 'Kanji', expressions: 'Expressions orales', address: 'Formes d’adresse', screen: 'Mots des séries et des films', meetings: 'Réunions', calls: 'Appels téléphoniques', fourchar: 'Expressions en quatre caractères', alphabet: 'L’alphabet', sounds: 'Les sons', spelling: 'L’orthographe', phrasal: 'Verbes à particule', idiomatic: 'Expressions idiomatiques', hiragana: 'Hiragana', hiraganaPlus: 'Hiragana : sons voisés et combinaisons', katakana: 'Katakana', katakanaPlus: 'Katakana : sons voisés et combinaisons', jamo: 'Lettres et syllabes', batchim: 'Batchim (consonnes finales)' },
      part: n => `Partie ${n}`,
      backup: 'Sauvegarder ou restaurer la progression',
      backupSub: 'Enregistrer ou recharger ici',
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
      readyShort: (r, t) => `${r}/${t} 个阶段`,
      items: n => `${n} 项`,
      lessonCards: n => `讲解 ${n} 张`,
      mastered: (d, t) => `已掌握 ${d}/${t}`,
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
      groups: { base: '基础', level: '等级', real: '实战表达' },
      kinds: { talk: '情景会话', words: '词汇', chars: '汉字', grammar: '语法', tones: '声调', initials: '声母', finals: '韵母', meet: '认识新朋友', daily: '日常生活', out: '出门在外', past: '过去的事', plans: '计划和邀请', health: '健康和服务', opinions: '观点和感受', work: '工作和学习', stories: '讲故事', debate: '阐述观点', society: '社会与世界', tact: '委婉与礼貌', idioms: '成语', phrases: '俗语和口语', feelings: '情感与人际', effort: '工作、努力和金钱', chatter: '聊天与日常', sayings: '俗语和谚语', linking: '连接观点', essays: '议论文', emails: '邮件和书信', reports: '报告和总结', examples: '例句', typing: '打字练习', reading: '阅读与听力', kanji: '日语汉字', expressions: '口语表达', address: '称呼', screen: '影视剧词汇', meetings: '会议', calls: '电话', fourchar: '四字成语', alphabet: '字母', sounds: '发音', spelling: '拼写', phrasal: '短语动词', idiomatic: '惯用语', hiragana: '平假名', hiraganaPlus: '平假名：浊音和拗音', katakana: '片假名', katakanaPlus: '片假名：浊音和拗音', jamo: '字母和音节', batchim: '收音' },
      part: n => `第 ${n} 部分`,
      backup: '备份或恢复进度',
      backupSub: '在本设备保存和读取',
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
      readyShort: (r, t) => `${r}/${t}ステップ`,
      items: n => `${n}項目`,
      lessonCards: n => `レッスン ${n}枚`,
      mastered: (d, t) => `${d}/${t} 覚えた`,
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
      groups: { base: '基礎', level: 'レベル', real: '実践表現' },
      kinds: { talk: '場面別会話', words: '語彙', chars: '漢字', grammar: '文法', tones: '声調', initials: '声母', finals: '韻母', meet: '人と知り合う', daily: '毎日の生活', out: '外出先で', past: '過去のこと', plans: '予定と誘い', health: '健康とサービス', opinions: '意見と気持ち', work: '仕事と勉強', stories: '話を語る', debate: '主張する', society: '社会と世界', tact: '丁寧な頼み方', idioms: '成語', phrases: 'ことわざと口語', feelings: '気持ちと人間関係', effort: '仕事・努力・お金', chatter: '会話と日常', sayings: 'ことわざと決まり文句', linking: '考えをつなぐ', essays: '小論文と論証', emails: 'メールと手紙', reports: 'レポートと要約', examples: '例文', typing: 'タイピング練習', reading: '読解と聴解', kanji: '漢字', expressions: '話し言葉', address: '呼び方', screen: 'ドラマ・映画の言葉', meetings: '会議', calls: '電話', fourchar: '四字熟語', alphabet: 'アルファベット', sounds: '音', spelling: 'つづり', phrasal: '句動詞', idiomatic: '慣用句', hiragana: 'ひらがな', hiraganaPlus: 'ひらがな：濁音・半濁音・拗音', katakana: 'カタカナ', katakanaPlus: 'カタカナ：濁音・半濁音・拗音', jamo: '字母と音節', batchim: 'パッチム' },
      part: n => `パート${n}`,
      backup: '進み具合のバックアップ・復元',
      backupSub: '学習データの保存・読み込み',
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
      readyShort: (r, t) => `${r}/${t}단계`,
      items: n => `${n}개`,
      lessonCards: n => `강의 ${n}장`,
      mastered: (d, t) => `${d}/${t} 외움`,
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
      groups: { base: '기초', level: '레벨', real: '실전 표현' },
      kinds: { talk: '상황 회화', words: '어휘', chars: '한자', grammar: '문법', tones: '성조', initials: '성모', finals: '운모', meet: '사람 만나기', daily: '일상생활', out: '밖에서', past: '지난 일', plans: '계획과 초대', health: '건강과 서비스', opinions: '의견과 감정', work: '일과 공부', stories: '이야기하기', debate: '논리적으로 말하기', society: '사회와 세계', tact: '정중하게 말하기', idioms: '성어', phrases: '속담과 구어', feelings: '감정과 인간관계', effort: '일, 노력, 돈', chatter: '대화와 일상', sayings: '속담과 관용구', linking: '생각 잇기', essays: '에세이와 논증', emails: '이메일과 편지', reports: '보고서와 요약', examples: '예문', typing: '타이핑 연습', reading: '읽기와 듣기', kanji: '한자', expressions: '구어 표현', address: '호칭', screen: '드라마·영화 어휘', meetings: '회의', calls: '전화', fourchar: '사자성어', alphabet: '알파벳', sounds: '소리', spelling: '철자', phrasal: '구동사', idiomatic: '관용 표현', hiragana: '히라가나', hiraganaPlus: '히라가나 탁음·요음', katakana: '가타카나', katakanaPlus: '가타카나 탁음·요음', jamo: '자모와 음절', batchim: '받침' },
      part: n => `파트 ${n}`,
      backup: '진행 기록 백업·복원',
      backupSub: '학습 기록 저장·불러오기',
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
    }
  };

  // Text fields are keyed by language id; English is the fallback
  // A level step made of small parts (about 50 items each) that share one study app.
  // counts: { words: [49, 49], chars: [50], grammar: [44] }
  // titles (optional): { kind: [name in every language, …] }, a short name for each part saying what is in it
  // BEGIN PART_TITLES
  // Part names, written by chinese/tools/build_level.py and build_chengyu.py (don't edit by hand): set → kind → [names]
  const PART_TITLES = {
    'zh-hsk1': {"words":[{"en":"Who, what, where","fr":"Qui, quoi, où","zh-Hans":"谁、什么、哪儿","ja":"だれ・なに・どこ","ko":"누가, 무엇을, 어디서"},{"en":"Small words, big jobs","fr":"Petits mots, grands rôles","zh-Hans":"小词大用","ja":"小さな言葉、大きな役割","ko":"작지만 꼭 필요한 말"},{"en":"Numbers, time and weather","fr":"Nombres, heures et météo","zh-Hans":"数字、时间和天气","ja":"数字・時間・天気","ko":"숫자, 시간, 날씨"},{"en":"Family, friends and school","fr":"Famille, amis et école","zh-Hans":"家人、朋友和学校","ja":"家族・友だち・学校","ko":"가족, 친구, 학교"},{"en":"Work, home and getting around","fr":"Travail, maison et transports","zh-Hans":"工作、家里和出行","ja":"仕事・家・移動","ko":"일, 집, 이동"},{"en":"Food, shopping and good manners","fr":"Repas, achats et politesse","zh-Hans":"吃饭、购物和礼貌用语","ja":"食事・買い物・あいさつ","ko":"음식, 쇼핑, 예의 표현"}],"examples":[{"en":"Who, what, where","fr":"Qui, quoi, où","zh-Hans":"谁、什么、哪儿","ja":"だれ・なに・どこ","ko":"누가, 무엇을, 어디서"},{"en":"Small words, big jobs","fr":"Petits mots, grands rôles","zh-Hans":"小词大用","ja":"小さな言葉、大きな役割","ko":"작지만 꼭 필요한 말"},{"en":"Numbers, time and weather","fr":"Nombres, heures et météo","zh-Hans":"数字、时间和天气","ja":"数字・時間・天気","ko":"숫자, 시간, 날씨"},{"en":"Family, friends and school","fr":"Famille, amis et école","zh-Hans":"家人、朋友和学校","ja":"家族・友だち・学校","ko":"가족, 친구, 학교"},{"en":"Work, home and getting around","fr":"Travail, maison et transports","zh-Hans":"工作、家里和出行","ja":"仕事・家・移動","ko":"일, 집, 이동"},{"en":"Food, shopping and good manners","fr":"Repas, achats et politesse","zh-Hans":"吃饭、购物和礼貌用语","ja":"食事・買い物・あいさつ","ko":"음식, 쇼핑, 예의 표현"}],"grammar":[{"en":"First sentence patterns","fr":"Premières structures","zh-Hans":"最基础的句型","ja":"はじめての文型","ko":"첫 문장 패턴"}],"talk":[{"en":"Meeting, eating, shopping","fr":"Rencontres, repas, achats","zh-Hans":"认识、吃饭、买东西","ja":"出会い・食事・買い物","ko":"만남, 식사, 쇼핑"},{"en":"Directions, weather and plans","fr":"Chemin, météo et projets","zh-Hans":"问路、天气和约会","ja":"道案内・天気・約束","ko":"길 찾기, 날씨, 약속"}]},
    'zh-hsk2': {"words":[{"en":"Family, body and everyday things","fr":"Famille, corps et quotidien","zh-Hans":"家人、身体和日常","ja":"家族・体・日常","ko":"가족, 몸, 일상"},{"en":"Directions, travel and time","fr":"Directions, voyages et temps","zh-Hans":"方位、出行和时间","ja":"方向・移動・時間","ko":"방향, 이동, 시간"},{"en":"Coming, going and colours","fr":"Aller, venir et couleurs","zh-Hans":"来去动作和颜色","ja":"行き来する動作と色","ko":"오가는 동작과 색깔"},{"en":"Prepositions and particles","fr":"Prépositions et particules","zh-Hans":"介词与助词","ja":"前置詞と助詞","ko":"전치사와 조사"}],"grammar":[{"en":"Core patterns","fr":"Structures essentielles","zh-Hans":"核心句型","ja":"基本の文型","ko":"핵심 문형"},{"en":"More patterns and nuance","fr":"Plus de structures et de nuances","zh-Hans":"更多句型与语气","ja":"文型とニュアンス","ko":"더 많은 문형과 뉘앙스"}],"talk":[{"en":"Getting around, doctors and birthdays","fr":"Transports, médecin et anniversaires","zh-Hans":"出行、看病和生日","ja":"移動・病院・誕生日","ko":"이동, 병원, 생일"},{"en":"Home, work and days out","fr":"Maison, travail et sorties","zh-Hans":"家里、公司和休闲","ja":"家・会社・お出かけ","ko":"집, 회사, 나들이"}]},
    'zh-hsk3': {"words":[{"en":"People, body and health","fr":"Les gens, le corps et la santé","zh-Hans":"人、身体和健康","ja":"人・体・健康","ko":"사람, 몸, 건강"},{"en":"Food, home and clothes","fr":"Cuisine, maison et vêtements","zh-Hans":"饮食、家居和衣服","ja":"食べ物・家・服","ko":"음식, 집, 옷"},{"en":"Office and school","fr":"Bureau et école","zh-Hans":"办公室和学校","ja":"オフィスと学校","ko":"사무실과 학교"},{"en":"Places, travel and transport","fr":"Lieux, voyages et transports","zh-Hans":"地点、旅行与交通","ja":"場所・旅行・交通","ko":"장소, 여행, 교통"},{"en":"Nature, seasons and time","fr":"Nature, saisons et temps","zh-Hans":"自然、季节和时间","ja":"自然・季節・時間","ko":"자연, 계절, 시간"},{"en":"Festivals, hobbies and news","fr":"Fêtes, loisirs et actualités","zh-Hans":"节日、爱好和新闻","ja":"祝日・趣味・ニュース","ko":"명절, 취미, 뉴스"},{"en":"Choosing, meeting and doing","fr":"Choisir, rencontrer, agir","zh-Hans":"选择、见面和做事","ja":"選ぶ・会う・する","ko":"고르고 만나고 해내기"},{"en":"Describing words and adverbs","fr":"Décrire et nuancer","zh-Hans":"描述与副词","ja":"形容と副詞","ko":"묘사하는 말과 부사"},{"en":"Linking words and prepositions","fr":"Liaisons et prépositions","zh-Hans":"关联词和介词","ja":"接続詞と前置詞","ko":"연결어와 전치사"}],"grammar":[{"en":"Core patterns","fr":"Structures essentielles","zh-Hans":"核心句型","ja":"基本の文型","ko":"핵심 문형"},{"en":"More patterns and nuance","fr":"Plus de structures et de nuances","zh-Hans":"更多句型与语气","ja":"文型とニュアンス","ko":"더 많은 문형과 뉘앙스"}],"talk":[{"en":"Banks, moving house and repairs","fr":"Banque, déménagement et réparations","zh-Hans":"银行、搬家和修理","ja":"銀行・引っ越し・修理","ko":"은행, 이사, 수리"},{"en":"Neighbours, health and phones","fr":"Voisins, santé et téléphones","zh-Hans":"邻居、健康和手机","ja":"近所・健康・スマホ","ko":"이웃, 건강, 휴대폰"}]},
    'zh-hsk4': {"words":[{"en":"People and relationships","fr":"Les gens et les relations","zh-Hans":"人与关系","ja":"人と人間関係","ko":"사람과 관계"},{"en":"Body and health","fr":"Corps et santé","zh-Hans":"身体与健康","ja":"体と健康","ko":"몸과 건강"},{"en":"Feelings and character","fr":"Sentiments et caractère","zh-Hans":"情感与性格","ja":"気持ちと性格","ko":"감정과 성격"},{"en":"Food and drink","fr":"Nourriture et boissons","zh-Hans":"饮食","ja":"食べ物と飲み物","ko":"음식과 음료"},{"en":"Home and everyday things","fr":"Maison et objets du quotidien","zh-Hans":"家居与日常用品","ja":"家と日用品","ko":"집과 생활용품"},{"en":"Shopping and money","fr":"Achats et argent","zh-Hans":"购物与金钱","ja":"買い物とお金","ko":"쇼핑과 돈"},{"en":"Work and business","fr":"Travail et affaires","zh-Hans":"工作与商业","ja":"仕事とビジネス","ko":"일과 비즈니스"},{"en":"School and learning","fr":"École et études","zh-Hans":"学习与教育","ja":"学校と勉強","ko":"학교와 공부"},{"en":"Places, travel and transport · Basics","fr":"Lieux, voyages et transports · Les bases","zh-Hans":"地点、旅行与交通 · 基础","ja":"場所・旅行・交通 · 基本","ko":"장소, 여행, 교통 · 기본"},{"en":"Places, travel and transport · Going further","fr":"Lieux, voyages et transports · Pour aller plus loin","zh-Hans":"地点、旅行与交通 · 进阶","ja":"場所・旅行・交通 · 発展","ko":"장소, 여행, 교통 · 심화"},{"en":"Nature, weather and animals","fr":"Nature, météo et animaux","zh-Hans":"自然、天气和动物","ja":"自然・天気・動物","ko":"자연, 날씨, 동물"},{"en":"Time, numbers and amounts","fr":"Temps, nombres et quantités","zh-Hans":"时间、数字和数量","ja":"時間・数・量","ko":"시간, 숫자, 수량"},{"en":"Society, arts and contests","fr":"Société, arts et compétitions","zh-Hans":"社会、艺术和比赛","ja":"社会・芸術・競争","ko":"사회, 예술, 경쟁"},{"en":"Media, tech and talking things over","fr":"Médias, technologie et discussions","zh-Hans":"媒体、科技和交流","ja":"メディア・技術・話し合い","ko":"미디어, 기술, 의견 나누기"},{"en":"Thinking and getting along","fr":"Penser et vivre avec les autres","zh-Hans":"思考与相处","ja":"考えることと人付き合い","ko":"생각과 어울리기"},{"en":"Moving and handling things","fr":"Bouger et manier","zh-Hans":"动作与操作","ja":"体を動かす・物を扱う","ko":"움직이고 다루기"},{"en":"Getting things done","fr":"Mener à bien","zh-Hans":"办事与完成","ja":"物事を進める","ko":"일을 해내기"},{"en":"Change, cause and effect","fr":"Changement, cause et effet","zh-Hans":"变化与因果","ja":"変化と因果","ko":"변화, 원인과 결과"},{"en":"Good, bad and how things are","fr":"Bon, mauvais et états","zh-Hans":"好坏与状态","ja":"良し悪しと様子","ko":"좋고 나쁨, 상태"},{"en":"Ways, aims and strengths","fr":"Méthodes, buts et points forts","zh-Hans":"方式、目标和优缺点","ja":"方法・目的・長所短所","ko":"방식, 목표, 장단점"},{"en":"Adverbs of time and degree","fr":"Adverbes de temps et de degré","zh-Hans":"时间与程度副词","ja":"時間と程度の副詞","ko":"시간과 정도의 부사"},{"en":"Linking words and prepositions","fr":"Liaisons et prépositions","zh-Hans":"关联词和介词","ja":"接続詞と前置詞","ko":"연결어와 전치사"}],"grammar":[{"en":"Core patterns","fr":"Structures essentielles","zh-Hans":"核心句型","ja":"基本の文型","ko":"핵심 문형"},{"en":"More patterns and nuance","fr":"Plus de structures et de nuances","zh-Hans":"更多句型与语气","ja":"文型とニュアンス","ko":"더 많은 문형과 뉘앙스"}],"talk":[{"en":"Interviews, flats and complaints","fr":"Entretiens, logement et réclamations","zh-Hans":"面试、租房和投诉","ja":"面接・部屋探し・苦情","ko":"면접, 집 구하기, 불만"},{"en":"Dating, tech and advice","fr":"Amour, technologie et conseils","zh-Hans":"恋爱、科技和建议","ja":"恋愛・テクノロジー・アドバイス","ko":"연애, 기술, 조언"}]},
    'zh-hsk5': {"words":[{"en":"People and relationships","fr":"Les gens et les relations","zh-Hans":"人与关系","ja":"人と人間関係","ko":"사람과 관계"},{"en":"Body and health · Basics","fr":"Corps et santé · Les bases","zh-Hans":"身体与健康 · 基础","ja":"体と健康 · 基本","ko":"몸과 건강 · 기본"},{"en":"Body and health · Going further","fr":"Corps et santé · Pour aller plus loin","zh-Hans":"身体与健康 · 进阶","ja":"体と健康 · 発展","ko":"몸과 건강 · 심화"},{"en":"Feelings and character","fr":"Sentiments et caractère","zh-Hans":"情感与性格","ja":"気持ちと性格","ko":"감정과 성격"},{"en":"Food and drink","fr":"Nourriture et boissons","zh-Hans":"饮食","ja":"食べ物と飲み物","ko":"음식과 음료"},{"en":"Home and everyday things","fr":"Maison et objets du quotidien","zh-Hans":"家居与日常用品","ja":"家と日用品","ko":"집과 생활용품"},{"en":"Shopping and money","fr":"Achats et argent","zh-Hans":"购物与金钱","ja":"買い物とお金","ko":"쇼핑과 돈"},{"en":"Work and business · Basics","fr":"Travail et affaires · Les bases","zh-Hans":"工作与商业 · 基础","ja":"仕事とビジネス · 基本","ko":"일과 비즈니스 · 기본"},{"en":"Work and business · Going further","fr":"Travail et affaires · Pour aller plus loin","zh-Hans":"工作与商业 · 进阶","ja":"仕事とビジネス · 発展","ko":"일과 비즈니스 · 심화"},{"en":"School and learning","fr":"École et études","zh-Hans":"学习与教育","ja":"学校と勉強","ko":"학교와 공부"},{"en":"Places, travel and transport · Basics","fr":"Lieux, voyages et transports · Les bases","zh-Hans":"地点、旅行与交通 · 基础","ja":"場所・旅行・交通 · 基本","ko":"장소, 여행, 교통 · 기본"},{"en":"Places, travel and transport · Going further","fr":"Lieux, voyages et transports · Pour aller plus loin","zh-Hans":"地点、旅行与交通 · 进阶","ja":"場所・旅行・交通 · 発展","ko":"장소, 여행, 교통 · 심화"},{"en":"Nature, weather and animals","fr":"Nature, météo et animaux","zh-Hans":"自然、天气和动物","ja":"自然・天気・動物","ko":"자연, 날씨, 동물"},{"en":"Time, numbers and amounts · Basics","fr":"Temps, nombres et quantités · Les bases","zh-Hans":"时间、数字和数量 · 基础","ja":"時間・数・量 · 基本","ko":"시간, 숫자, 수량 · 기본"},{"en":"Time, numbers and amounts · Going further","fr":"Temps, nombres et quantités · Pour aller plus loin","zh-Hans":"时间、数字和数量 · 进阶","ja":"時間・数・量 · 発展","ko":"시간, 숫자, 수량 · 심화"},{"en":"Society, law and government","fr":"Société, loi et État","zh-Hans":"社会、法律与政府","ja":"社会・法律・政治","ko":"사회, 법, 정치"},{"en":"Arts, culture and leisure · Basics","fr":"Arts, culture et loisirs · Les bases","zh-Hans":"文化、艺术与休闲 · 基础","ja":"文化・芸術・余暇 · 基本","ko":"문화, 예술, 여가 · 기본"},{"en":"Arts, culture and leisure · Going further","fr":"Arts, culture et loisirs · Pour aller plus loin","zh-Hans":"文化、艺术与休闲 · 进阶","ja":"文化・芸術・余暇 · 発展","ko":"문화, 예술, 여가 · 심화"},{"en":"Science, technology and media","fr":"Sciences, technologie et médias","zh-Hans":"科技与媒体","ja":"科学技術とメディア","ko":"과학, 기술, 미디어"},{"en":"Speaking and thinking","fr":"Parler et penser","zh-Hans":"说话与思考","ja":"話す・考える","ko":"말하기와 생각"},{"en":"Thinking and deciding","fr":"Penser et décider","zh-Hans":"思考与决定","ja":"考える・決める","ko":"생각하고 결정하기"},{"en":"Getting along with people","fr":"Vivre avec les autres","zh-Hans":"与人相处","ja":"人と関わる","ko":"사람과 어울리기"},{"en":"Moving and handling things · Basics","fr":"Bouger et manier · Les bases","zh-Hans":"动作与操作 · 基础","ja":"体を動かす・物を扱う · 基本","ko":"움직이고 다루기 · 기본"},{"en":"Moving and handling things · Going further","fr":"Bouger et manier · Pour aller plus loin","zh-Hans":"动作与操作 · 进阶","ja":"体を動かす・物を扱う · 発展","ko":"움직이고 다루기 · 심화"},{"en":"Getting things done · Basics","fr":"Mener à bien · Les bases","zh-Hans":"办事与完成 · 基础","ja":"物事を進める · 基本","ko":"일을 해내기 · 기본"},{"en":"Getting things done · Going further","fr":"Mener à bien · Pour aller plus loin","zh-Hans":"办事与完成 · 进阶","ja":"物事を進める · 発展","ko":"일을 해내기 · 심화"},{"en":"Having, giving and receiving","fr":"Avoir, donner, recevoir","zh-Hans":"拥有、给予与接受","ja":"持つ・与える・受け取る","ko":"갖고 주고받기"},{"en":"Change, cause and effect","fr":"Changement, cause et effet","zh-Hans":"变化与因果","ja":"変化と因果","ko":"변화, 원인과 결과"},{"en":"Doing and moving","fr":"Agir et bouger","zh-Hans":"动作与行动","ja":"動作と行動","ko":"움직임과 행동"},{"en":"Colour, shape and quality","fr":"Couleur, forme et qualité","zh-Hans":"颜色、形状和品质","ja":"色・形・品質","ko":"색, 모양, 품질"},{"en":"How things are and happen · Basics","fr":"Comment sont les choses · Les bases","zh-Hans":"状态与方式 · 基础","ja":"様子と状態 · 基本","ko":"상태와 방식 · 기본"},{"en":"How things are and happen · Going further","fr":"Comment sont les choses · Pour aller plus loin","zh-Hans":"状态与方式 · 进阶","ja":"様子と状態 · 発展","ko":"상태와 방식 · 심화"},{"en":"Viewpoints, roles and facts","fr":"Points de vue, rôles et faits","zh-Hans":"观点、角色和事实","ja":"観点・役割・事実","ko":"관점, 역할, 사실"},{"en":"Adverbs of time and degree · Basics","fr":"Adverbes de temps et de degré · Les bases","zh-Hans":"时间与程度副词 · 基础","ja":"時間と程度の副詞 · 基本","ko":"시간과 정도의 부사 · 기본"},{"en":"Adverbs of time and degree · Going further","fr":"Adverbes de temps et de degré · Pour aller plus loin","zh-Hans":"时间与程度副词 · 进阶","ja":"時間と程度の副詞 · 発展","ko":"시간과 정도의 부사 · 심화"},{"en":"Linking words and prepositions","fr":"Liaisons et prépositions","zh-Hans":"关联词和介词","ja":"接続詞と前置詞","ko":"연결어와 전치사"}],"grammar":[{"en":"Core patterns","fr":"Structures essentielles","zh-Hans":"核心句型","ja":"基本の文型","ko":"핵심 문형"},{"en":"More patterns and nuance","fr":"Plus de structures et de nuances","zh-Hans":"更多句型与语气","ja":"文型とニュアンス","ko":"더 많은 문형과 뉘앙스"}],"talk":[{"en":"Deals, deadlines and careers","fr":"Négociations, échéances et carrière","zh-Hans":"谈判、截止日期和职业","ja":"商談・締め切り・キャリア","ko":"협상, 마감, 커리어"},{"en":"Kids, news and settling disputes","fr":"Enfants, actualité et conflits","zh-Hans":"孩子、新闻和化解矛盾","ja":"子育て・ニュース・もめごと","ko":"육아, 뉴스, 갈등 풀기"}]},
    'zh-hsk6': {"words":[{"en":"People and relationships","fr":"Les gens et les relations","zh-Hans":"人与关系","ja":"人と人間関係","ko":"사람과 관계"},{"en":"Body and health · Basics","fr":"Corps et santé · Les bases","zh-Hans":"身体与健康 · 基础","ja":"体と健康 · 基本","ko":"몸과 건강 · 기본"},{"en":"Body and health · Going further","fr":"Corps et santé · Pour aller plus loin","zh-Hans":"身体与健康 · 进阶","ja":"体と健康 · 発展","ko":"몸과 건강 · 심화"},{"en":"Feelings and character","fr":"Sentiments et caractère","zh-Hans":"情感与性格","ja":"気持ちと性格","ko":"감정과 성격"},{"en":"Food and drink","fr":"Nourriture et boissons","zh-Hans":"饮食","ja":"食べ物と飲み物","ko":"음식과 음료"},{"en":"Home and everyday things","fr":"Maison et objets du quotidien","zh-Hans":"家居与日常用品","ja":"家と日用品","ko":"집과 생활용품"},{"en":"Shopping and money","fr":"Achats et argent","zh-Hans":"购物与金钱","ja":"買い物とお金","ko":"쇼핑과 돈"},{"en":"Work and business","fr":"Travail et affaires","zh-Hans":"工作与商业","ja":"仕事とビジネス","ko":"일과 비즈니스"},{"en":"School and learning","fr":"École et études","zh-Hans":"学习与教育","ja":"学校と勉強","ko":"학교와 공부"},{"en":"Places, travel and transport · Basics","fr":"Lieux, voyages et transports · Les bases","zh-Hans":"地点、旅行与交通 · 基础","ja":"場所・旅行・交通 · 基本","ko":"장소, 여행, 교통 · 기본"},{"en":"Places, travel and transport · Going further","fr":"Lieux, voyages et transports · Pour aller plus loin","zh-Hans":"地点、旅行与交通 · 进阶","ja":"場所・旅行・交通 · 発展","ko":"장소, 여행, 교통 · 심화"},{"en":"Nature, weather and animals · Basics","fr":"Nature, météo et animaux · Les bases","zh-Hans":"自然、天气和动物 · 基础","ja":"自然・天気・動物 · 基本","ko":"자연, 날씨, 동물 · 기본"},{"en":"Nature, weather and animals · Going further","fr":"Nature, météo et animaux · Pour aller plus loin","zh-Hans":"自然、天气和动物 · 进阶","ja":"自然・天気・動物 · 発展","ko":"자연, 날씨, 동물 · 심화"},{"en":"Time, numbers and amounts · Basics","fr":"Temps, nombres et quantités · Les bases","zh-Hans":"时间、数字和数量 · 基础","ja":"時間・数・量 · 基本","ko":"시간, 숫자, 수량 · 기본"},{"en":"Time, numbers and amounts · Going further","fr":"Temps, nombres et quantités · Pour aller plus loin","zh-Hans":"时间、数字和数量 · 进阶","ja":"時間・数・量 · 発展","ko":"시간, 숫자, 수량 · 심화"},{"en":"Society, law and government · Basics","fr":"Société, loi et État · Les bases","zh-Hans":"社会、法律与政府 · 基础","ja":"社会・法律・政治 · 基本","ko":"사회, 법, 정치 · 기본"},{"en":"Society, law and government · Going further","fr":"Société, loi et État · Pour aller plus loin","zh-Hans":"社会、法律与政府 · 进阶","ja":"社会・法律・政治 · 発展","ko":"사회, 법, 정치 · 심화"},{"en":"Arts, culture and leisure · Basics","fr":"Arts, culture et loisirs · Les bases","zh-Hans":"文化、艺术与休闲 · 基础","ja":"文化・芸術・余暇 · 基本","ko":"문화, 예술, 여가 · 기본"},{"en":"Arts, culture and leisure · Going further","fr":"Arts, culture et loisirs · Pour aller plus loin","zh-Hans":"文化、艺术与休闲 · 进阶","ja":"文化・芸術・余暇 · 発展","ko":"문화, 예술, 여가 · 심화"},{"en":"Science, technology and media","fr":"Sciences, technologie et médias","zh-Hans":"科技与媒体","ja":"科学技術とメディア","ko":"과학, 기술, 미디어"},{"en":"Speaking and thinking · Basics","fr":"Parler et penser · Les bases","zh-Hans":"说话与思考 · 基础","ja":"話す・考える · 基本","ko":"말하기와 생각 · 기본"},{"en":"Speaking and thinking · Going further","fr":"Parler et penser · Pour aller plus loin","zh-Hans":"说话与思考 · 进阶","ja":"話す・考える · 発展","ko":"말하기와 생각 · 심화"},{"en":"Thinking and deciding","fr":"Penser et décider","zh-Hans":"思考与决定","ja":"考える・決める","ko":"생각하고 결정하기"},{"en":"Getting along with people","fr":"Vivre avec les autres","zh-Hans":"与人相处","ja":"人と関わる","ko":"사람과 어울리기"},{"en":"Moving and handling things · Basics","fr":"Bouger et manier · Les bases","zh-Hans":"动作与操作 · 基础","ja":"体を動かす・物を扱う · 基本","ko":"움직이고 다루기 · 기본"},{"en":"Moving and handling things · Going further","fr":"Bouger et manier · Pour aller plus loin","zh-Hans":"动作与操作 · 进阶","ja":"体を動かす・物を扱う · 発展","ko":"움직이고 다루기 · 심화"},{"en":"Getting things done · Basics","fr":"Mener à bien · Les bases","zh-Hans":"办事与完成 · 基础","ja":"物事を進める · 基本","ko":"일을 해내기 · 기본"},{"en":"Getting things done · Going further","fr":"Mener à bien · Pour aller plus loin","zh-Hans":"办事与完成 · 进阶","ja":"物事を進める · 発展","ko":"일을 해내기 · 심화"},{"en":"Gaining, losing and turning points","fr":"Gagner, perdre et tournants","zh-Hans":"得失与转变","ja":"得るもの失うもの、転機","ko":"얻고 잃고 바뀌기"},{"en":"Doing and moving · Basics","fr":"Agir et bouger · Les bases","zh-Hans":"动作与行动 · 基础","ja":"動作と行動 · 基本","ko":"움직임과 행동 · 기본"},{"en":"Doing and moving · Going further","fr":"Agir et bouger · Pour aller plus loin","zh-Hans":"动作与行动 · 进阶","ja":"動作と行動 · 発展","ko":"움직임과 행동 · 심화"},{"en":"Colour, shape and quality","fr":"Couleur, forme et qualité","zh-Hans":"颜色、形状和品质","ja":"色・形・品質","ko":"색, 모양, 품질"},{"en":"How things are and happen · Basics","fr":"Comment sont les choses · Les bases","zh-Hans":"状态与方式 · 基础","ja":"様子と状態 · 基本","ko":"상태와 방식 · 기본"},{"en":"How things are and happen · Going further","fr":"Comment sont les choses · Pour aller plus loin","zh-Hans":"状态与方式 · 进阶","ja":"様子と状態 · 発展","ko":"상태와 방식 · 심화"},{"en":"How things are and happen · More","fr":"Comment sont les choses · Encore plus","zh-Hans":"状态与方式 · 拓展","ja":"様子と状態 · さらに","ko":"상태와 방식 · 더 나아가기"},{"en":"Plans, ways and stages","fr":"Plans, méthodes et étapes","zh-Hans":"计划、方法与阶段","ja":"計画・方法・段階","ko":"계획, 방법, 단계"},{"en":"Ideas and abstract words · Basics","fr":"Idées et notions abstraites · Les bases","zh-Hans":"抽象概念 · 基础","ja":"抽象的な言葉 · 基本","ko":"추상적인 말 · 기본"},{"en":"Ideas and abstract words · Going further","fr":"Idées et notions abstraites · Pour aller plus loin","zh-Hans":"抽象概念 · 进阶","ja":"抽象的な言葉 · 発展","ko":"추상적인 말 · 심화"},{"en":"Adverbs of time and degree","fr":"Adverbes de temps et de degré","zh-Hans":"时间与程度副词","ja":"時間と程度の副詞","ko":"시간과 정도의 부사"},{"en":"Linking words and prepositions","fr":"Liaisons et prépositions","zh-Hans":"关联词和介词","ja":"接続詞と前置詞","ko":"연결어와 전치사"}],"grammar":[{"en":"Core patterns","fr":"Structures essentielles","zh-Hans":"核心句型","ja":"基本の文型","ko":"핵심 문형"},{"en":"More patterns and nuance","fr":"Plus de structures et de nuances","zh-Hans":"更多句型与语气","ja":"文型とニュアンス","ko":"더 많은 문형과 뉘앙스"}],"talk":[{"en":"Strategy, crises and tact","fr":"Stratégie, crises et diplomatie","zh-Hans":"战略、危机和委婉表达","ja":"戦略・危機・婉曲表現","ko":"전략, 위기, 돌려 말하기"},{"en":"Art, law and life choices","fr":"Art, droit et choix de vie","zh-Hans":"艺术、法律和人生选择","ja":"芸術・法律・人生の選択","ko":"예술, 법, 인생의 선택"}]},
    'zh-chengyu': {"idioms":[{"en":"Effort, study and success","fr":"Effort, étude et réussite","zh-Hans":"努力、学习与成功","ja":"努力・学び・成功","ko":"노력, 공부, 성공"},{"en":"People, feelings and relationships","fr":"Gens, sentiments et relations","zh-Hans":"人、情感与关系","ja":"人・気持ち・人間関係","ko":"사람, 감정, 관계"},{"en":"Situations and wisdom","fr":"Situations et sagesse","zh-Hans":"处境与智慧","ja":"状況と知恵","ko":"상황과 지혜"}],"phrases":[{"en":"Everyday sayings and slang","fr":"Dictons et argot du quotidien","zh-Hans":"日常俗语和口语","ja":"日常のことわざと口語","ko":"일상 속담과 구어"}]},
  };
  // END PART_TITLES
  // Typing parts practise the words of the word part with the same number and share its name
  Object.values(PART_TITLES).forEach(t => { if (t.words) t.typing = t.words; });
  // BEGIN READING_TITLES (written by chinese/tools/build_reading.py; do not edit by hand)
  const READING_TITLES = {
    'zh-hsk1': [{"en":"Family, shopping and daily life","fr":"Famille, courses et vie quotidienne","zh-Hans":"家人、购物和日常","ja":"家族・買い物・毎日の生活","ko":"가족, 쇼핑, 일상"}],
    'zh-hsk2': [{"en":"Travel, health and everyday life","fr":"Voyages, santé et vie quotidienne","zh-Hans":"旅游、看病和日常生活","ja":"旅行・病院・毎日の生活","ko":"여행, 병원, 일상생활"}],
  };
  // END READING_TITLES
  Object.entries(READING_TITLES).forEach(([k, t]) => { if (PART_TITLES[k]) PART_TITLES[k].reading = t; });
  // Part names and goals of the sentence levels (English and French share one set: sentences/src/<level>.txt)
  // BEGIN SENT_PARTS (written by sentences/tools/build.py from the @title and @goal lines; do not edit by hand)
  const SENT_PARTS = {
    'c2': {"sizes":{"grammar":[40,40],"examples":[40],"talk":[30,30],"reading":[24]},"titles":{"grammar":[{"en":"Inversion and emphasis","fr":"Inversion et mise en relief","zh-Hans":"倒装与强调","ja":"倒置と強調","ko":"도치와 강조"},{"en":"Subjunctive, conditionals and nuance","fr":"Subjonctif, conditions et nuances","zh-Hans":"虚拟、条件与语气","ja":"仮定法・条件・ニュアンス","ko":"가정법, 조건, 뉘앙스"}],"examples":[{"en":"Precise words in context","fr":"Le mot juste en contexte","zh-Hans":"语境中的精准用词","ja":"文脈で覚える的確な語彙","ko":"문맥 속 정확한 어휘"}],"talk":[{"en":"Debate, persuasion and diplomacy","fr":"Débat, persuasion et diplomatie","zh-Hans":"辩论、说服与外交辞令","ja":"議論・説得・駆け引き","ko":"토론, 설득, 외교적 화법"},{"en":"Irony, understatement and banter","fr":"Ironie, litote et taquineries","zh-Hans":"反讽、含蓄与调侃","ja":"皮肉・控えめ表現・軽口","ko":"반어, 절제된 표현, 농담"}],"reading":[{"en":"Ideas, cities and work","fr":"Idées, villes et travail","zh-Hans":"思想、城市与工作","ja":"考え方・都市・働き方","ko":"생각, 도시, 일"}]},"goals":{"grammar":[{"ex":{"en":"Never have I seen such a mess.","fr":"Jamais je n'ai vu un tel désordre."},"why":{"en":"To add weight, native speakers turn the sentence around: “{ex}” Miss it, and you miss what they are stressing.","fr":"Pour donner du poids, les natifs retournent la phrase : « {ex} » Sans ça, on passe à côté de ce qu'ils soulignent.","zh-Hans":"母语者想加重语气时，会把句子倒过来说：“{ex}” 看不出这一点，就会错过对方真正想强调的东西。","ja":"ネイティブは文に重みを持たせたいとき、語順をひっくり返します。「{ex}」 これに気づかないと、相手が強調したいことを聞き逃してしまいます。","ko":"원어민은 힘을 주고 싶을 때 문장을 뒤집어 말해요. “{ex}” 이걸 모르면 상대가 힘줘 말한 부분을 놓쳐요."},"can":{"en":"Catch the emphasis in speeches, news and novels, and give your own sentences real punch.","fr":"Repérer l'insistance dans un discours, un article ou un roman, et donner du relief à vos propres phrases.","zh-Hans":"在演讲、新闻和小说里一下子听出重点，也能让自己的话更有分量。","ja":"スピーチやニュース、小説で強調されている所をすぐにつかみ、自分の文にも力を込められます。","ko":"연설, 뉴스, 소설에서 강조점을 바로 잡아내고, 내 문장에도 힘을 실을 수 있어요."}},{"ex":{"en":"Had I known, I would have come earlier.","fr":"Si j'avais su, je serais venu plus tôt."},"why":{"en":"Regret, tact, a polite but firm no: at this level, how you say it matters as much as what you say. “{ex}”","fr":"Regret, tact, refus poli mais ferme : à ce niveau, la manière compte autant que le fond. « {ex} »","zh-Hans":"遗憾、委婉、礼貌而坚定地拒绝——到了这个水平，怎么说和说什么同样重要。“{ex}”","ja":"後悔、気づかい、丁寧だけどはっきりした断り。このレベルでは、何を言うかと同じくらい、どう言うかが大切です。「{ex}」","ko":"아쉬움, 배려, 정중하지만 단호한 거절. 이 수준에선 무엇을 말하느냐만큼 어떻게 말하느냐가 중요해요. “{ex}”"},"can":{"en":"Talk about what might have been, make requests that are polite but firm, and weigh up a decision with nuance.","fr":"Parler de ce qui aurait pu être, faire des demandes polies mais fermes, et peser une décision avec nuance.","zh-Hans":"能谈论“本可以怎样”，提出礼貌又坚定的要求，并有分寸地权衡一个决定。","ja":"「もし〜だったら」を語り、丁寧だけど押しの強いお願いをし、物事を細やかなニュアンスで比べられます。","ko":"'그랬더라면'을 말하고, 정중하지만 단호하게 부탁하고, 결정을 섬세하게 저울질할 수 있어요."}}],"examples":[{"ex":{"en":"Smartphones have become ubiquitous in daily life.","fr":"Les smartphones sont devenus omniprésents dans la vie quotidienne."},"why":{"en":"At this level the difference is the precise word: “{ex}” One exact word says more than three vague ones.","fr":"À ce niveau, tout se joue sur le mot juste : « {ex} » Un mot précis en dit plus que trois mots vagues.","zh-Hans":"到了这个水平，差别就在于用词是否精准：“{ex}” 一个准确的词胜过三个模糊的词。","ja":"このレベルで差がつくのは、言葉の正確さです。「{ex}」 的確な一語は、あいまいな三語よりも多くを語ります。","ko":"이 수준에서 차이를 만드는 건 딱 맞는 단어예요. “{ex}” 정확한 한 단어가 막연한 세 단어보다 많은 걸 말해요."},"can":{"en":"Read opinion pieces and reports without stumbling, and say exactly what you mean in a single word.","fr":"Lire éditoriaux et rapports sans buter sur les mots, et dire exactement ce que vous pensez, en un seul mot.","zh-Hans":"读评论文章和报告不再卡壳，也能用一个词准确说出你的意思。","ja":"論説やレポートをつまずかずに読み、言いたいことを一語でぴたりと言えます。","ko":"칼럼이나 보고서를 막힘없이 읽고, 하고 싶은 말을 단어 하나로 정확하게 할 수 있어요."}}],"talk":[{"ex":{"en":"With all due respect, we haven't looked at every option.","fr":"Sauf votre respect, nous n'avons pas examiné toutes les options."},"why":{"en":"In meetings and negotiations, being right isn't enough: you have to disagree without making enemies. “{ex}”","fr":"En réunion ou en négociation, avoir raison ne suffit pas : il faut savoir contredire sans se faire d'ennemis. « {ex} »","zh-Hans":"在会议和谈判中，光有道理还不够，还要会在不得罪人的情况下表达反对。“{ex}”","ja":"会議や交渉では、正しいだけでは足りません。角を立てずに反対する力が必要です。「{ex}」","ko":"회의나 협상에선 옳은 말만으론 부족해요. 적을 만들지 않고 반대할 줄 알아야 하죠. “{ex}”"},"can":{"en":"Push back in a meeting, concede a point gracefully and steer a discussion towards a decision.","fr":"Contredire en réunion, concéder un point avec élégance et mener la discussion vers une décision.","zh-Hans":"能在会上提出异议，体面地让步，并把讨论引向结论。","ja":"会議で反論し、上手に譲歩し、話し合いを結論へと導けます。","ko":"회의에서 반론을 펴고, 품위 있게 한발 물러서고, 논의를 결론으로 이끌 수 있어요."}},{"ex":{"en":"That's putting it mildly.","fr":"C'est un euphémisme."},"why":{"en":"Native speakers often mean more than they say, or the opposite. Take “{ex}” literally, and you miss the joke.","fr":"Les natifs disent souvent plus, ou l'inverse, de ce qu'ils pensent. Prendre « {ex} » au pied de la lettre, c'est rater la blague.","zh-Hans":"母语者常常话里有话，甚至正话反说。把“{ex}”当真，就会错过笑点。","ja":"ネイティブは言葉以上のこと、時には逆のことを言います。「{ex}」を文字どおりに受け取ると、冗談を聞き逃します。","ko":"원어민은 말보다 더 많은 뜻, 때로는 정반대 뜻을 담아 말해요. “{ex}”를 곧이곧대로 들으면 농담을 놓쳐요."},"can":{"en":"Get the jokes in films and at the dinner table, and answer with the same light touch.","fr":"Comprendre l'humour des films et des dîners entre amis, et répondre avec la même légèreté.","zh-Hans":"看电影、聚餐时能听懂玩笑，也能用同样轻松的语气接话。","ja":"映画や食事の席での冗談がわかり、同じ軽いノリで返せます。","ko":"영화나 식사 자리의 농담을 알아듣고, 같은 가벼운 말투로 받아칠 수 있어요."}}],"reading":[{"ex":{"en":"","fr":""},"why":{"en":"Real texts don't spell everything out: the point often hides in a single turn of phrase. These six short texts train you to read between the lines.","fr":"Un vrai texte ne dit pas tout : l'essentiel se cache souvent dans une seule tournure. Ces six textes courts vous apprennent à lire entre les lignes.","zh-Hans":"真正的文章不会把话说透，重点常常藏在一个说法里。这六篇短文帮你练习读出字里行间的意思。","ja":"本物の文章はすべてを説明してくれません。要点は一つの言い回しに隠れていることも多いのです。この6つの短い文章で、行間を読む力をつけます。","ko":"진짜 글은 모든 걸 친절하게 설명하지 않아요. 핵심은 표현 하나에 숨어 있곤 하죠. 이 짧은 글 여섯 편으로 행간을 읽는 힘을 길러요."},"can":{"en":"Read an opinion piece and say what the writer really thinks, and follow it when it is read aloud.","fr":"Lire une tribune et dire ce que l'auteur pense vraiment, et la suivre quand on vous la lit à voix haute.","zh-Hans":"读一篇评论文章，能说出作者真正的观点；别人朗读时也能跟上。","ja":"論説文を読んで筆者の本音を言い当て、読み上げられても内容についていけます。","ko":"칼럼을 읽고 글쓴이의 진짜 생각을 짚어 내고, 소리 내어 읽어 줘도 따라갈 수 있어요."}}]}},
    'es-a1': {"sizes":{"grammar":[40,40],"talk":[30,30],"words":[50,53,51,50,50,50],"reading":[24]},"titles":{"grammar":[{"en":"Basic sentences: ser, estar, tener","fr":"Les bases : ser, estar, tener","zh-Hans":"基础句型：ser、estar、tener","ja":"基本の文：ser・estar・tener","ko":"기본 문장: ser, estar, tener"},{"en":"Irregular verbs, plans and daily routine","fr":"Verbes irréguliers, projets et quotidien","zh-Hans":"不规则动词、计划和日常","ja":"不規則動詞・予定・毎日の習慣","ko":"불규칙 동사, 계획, 일과"}],"talk":[{"en":"Greetings, cafés, shops and directions","fr":"Salutations, cafés, magasins et chemin","zh-Hans":"问候、咖啡馆、购物和问路","ja":"あいさつ・カフェ・買い物・道案内","ko":"인사, 카페, 쇼핑, 길 찾기"},{"en":"Restaurants, hotels, health and travel","fr":"Restaurant, hôtel, santé et transports","zh-Hans":"餐厅、酒店、看病和出行","ja":"レストラン・ホテル・病院・交通","ko":"식당, 호텔, 병원, 교통"}],"words":[{"en":"People and family","fr":"Les gens et la famille","zh-Hans":"人和家庭","ja":"人と家族","ko":"사람과 가족"},{"en":"Food and drink","fr":"Manger et boire","zh-Hans":"食物和饮料","ja":"食べ物と飲み物","ko":"음식과 음료"},{"en":"Home, clothes and things","fr":"La maison, les vêtements et les objets","zh-Hans":"家、衣服和日常用品","ja":"家・服・身の回りの物","ko":"집, 옷, 물건"},{"en":"Town, transport and directions","fr":"La ville, les transports et le chemin","zh-Hans":"城市、交通和方向","ja":"町・交通・道順","ko":"도시, 교통, 방향"},{"en":"Days, months and weather","fr":"Jours, mois et météo","zh-Hans":"星期、月份和天气","ja":"曜日・月・天気","ko":"요일, 달, 날씨"},{"en":"Numbers, colours and common verbs","fr":"Nombres, couleurs et verbes courants","zh-Hans":"数字、颜色和常用动词","ja":"数・色・よく使う動詞","ko":"숫자, 색깔, 자주 쓰는 동사"}],"reading":[{"en":"Everyday life in short texts","fr":"La vie de tous les jours en textes courts","zh-Hans":"短文里的日常生活","ja":"短い文で読む毎日の生活","ko":"짧은 글로 읽는 일상"}]},"goals":{"grammar":[{"ex":{"es":"Estoy cansado, pero soy feliz."},"why":{"en":"Spanish has two verbs for \"to be\": ser for what something is, estar for where it is and how it feels right now. “{ex}” These 40 sentences build almost everything you say on day one.","fr":"L'espagnol a deux verbes « être » : ser pour ce qu'une chose est, estar pour où elle se trouve et comment elle va en ce moment. « {ex} » Ces 40 phrases construisent presque tout ce qu'on dit le premier jour.","zh-Hans":"西班牙语有两个“是”：ser 说事物是什么，estar 说在哪儿、此刻状态如何。“{ex}” 这40个句子几乎涵盖了第一天要说的所有话。","ja":"スペイン語には「〜だ・いる」が二つあります。ser は「何であるか」、estar は「どこにいるか・今どんな状態か」。「{ex}」 この40文で、初日に話すことのほとんどが言えます。","ko":"스페인어에는 \"~이다/있다\"가 둘이에요. ser는 무엇인지, estar는 어디 있는지와 지금 어떤 상태인지를 말해요. “{ex}” 이 40문장으로 첫날 하는 말 대부분을 만들 수 있어요."},"can":{"en":"Say who you are, where things are and how you feel, what you have and like, and ask simple questions.","fr":"Dire qui vous êtes, où sont les choses et comment vous allez, ce que vous avez et aimez, et poser des questions simples.","zh-Hans":"说出自己是谁、东西在哪儿、心情如何、有什么和喜欢什么，并提简单的问题。","ja":"自分がだれか、物がどこにあるか、今の気分、持っているものや好きなものを言い、簡単な質問ができます。","ko":"내가 누구인지, 물건이 어디 있는지, 지금 기분이 어떤지, 가진 것과 좋아하는 것을 말하고 간단한 질문을 할 수 있어요."}},{"ex":{"es":"Mañana voy a estudiar."},"why":{"en":"A handful of irregular verbs, ir a for plans and reflexive verbs for your routine let you talk about your day and your week. “{ex}”","fr":"Quelques verbes irréguliers, ir a pour les projets et les verbes pronominaux pour le quotidien suffisent pour parler de votre journée et de votre semaine. « {ex} »","zh-Hans":"几个不规则动词、表示计划的 ir a，再加上描述日常的自反动词，就能谈论你的一天和一周。“{ex}”","ja":"いくつかの不規則動詞、予定を表す ir a、毎日の習慣を表す再帰動詞があれば、一日や一週間のことが話せます。「{ex}」","ko":"불규칙 동사 몇 개, 계획을 말하는 ir a, 일과를 말하는 재귀 동사만 있으면 하루와 한 주 이야기를 할 수 있어요. “{ex}”"},"can":{"en":"Understand and build sentences with common irregular verbs, plans and obligations, your daily routine and what is happening now; point to things, compare them, say where they are and tell the time.","fr":"Comprendre et construire des phrases avec des verbes irréguliers courants, des projets et des obligations, votre quotidien et ce qui se passe maintenant ; montrer des choses, les comparer, dire où elles sont et dire l'heure.","zh-Hans":"能听懂并组成句子：常用不规则动词、计划和必须做的事、日常作息、正在发生的事；指认和比较事物，说出位置和时间。","ja":"よく使う不規則動詞、予定やしなければならないこと、毎日の習慣、今していることについて、文を理解し組み立てられます。物を指し、比べ、場所と時刻を言えます。","ko":"자주 쓰는 불규칙 동사, 계획과 해야 할 일, 일과, 지금 하고 있는 일에 관한 문장을 이해하고 만들 수 있어요. 물건을 가리키고 비교하고, 위치와 시간을 말할 수 있어요."}}],"talk":[{"ex":{"es":"¿Puedo pagar con tarjeta?"},"why":{"en":"Most of your first days in a Spanish-speaking place are short exchanges: hello, a coffee, a price, the way. “{ex}”","fr":"Vos premiers jours dans un pays hispanophone, ce sont surtout de courts échanges : bonjour, un café, un prix, le chemin. « {ex} »","zh-Hans":"在西班牙语国家的头几天，大多是简短的对话：打招呼、点咖啡、问价格、问路。“{ex}”","ja":"スペイン語圏での最初の数日は、短いやりとりばかりです。あいさつ、コーヒー、値段、道。「{ex}」","ko":"스페인어권에서 보내는 첫 며칠은 대부분 짧은 대화예요. 인사, 커피, 가격, 길. “{ex}”"},"can":{"en":"Understand and answer common lines when you greet people, order at a café, shop, ask the way, talk about the time and weather, and make plans.","fr":"Comprendre et répondre à des phrases courantes pour saluer, commander au café, faire des achats, demander son chemin, parler de l'heure et du temps, et fixer un rendez-vous.","zh-Hans":"在打招呼、在咖啡馆点单、购物、问路、谈时间和天气、约时间时，能听懂并回答常用的话。","ja":"あいさつ、カフェでの注文、買い物、道をたずねる、時間や天気の話、約束をするときに、よく使う言葉を聞き取って答えられます。","ko":"인사할 때, 카페에서 주문할 때, 쇼핑할 때, 길을 물을 때, 시간과 날씨 이야기, 약속을 정할 때 자주 쓰는 말을 알아듣고 대답할 수 있어요."}},{"ex":{"es":"Me duele la cabeza."},"why":{"en":"Away from home, the moments that matter are practical: a table for two, a room for the night, a pharmacy, a train ticket. “{ex}”","fr":"Loin de chez soi, les moments importants sont pratiques : une table pour deux, une chambre pour la nuit, une pharmacie, un billet de train. « {ex} »","zh-Hans":"出门在外，最要紧的都是实际的事：两个人的座位、一晚的房间、药店、一张火车票。“{ex}”","ja":"旅先で大事なのは実用的な場面です。二人分の席、一泊の部屋、薬局、電車の切符。「{ex}」","ko":"집을 떠나면 중요한 건 실제 상황이에요. 두 사람 자리, 하룻밤 묵을 방, 약국, 기차표. “{ex}”"},"can":{"en":"Understand and answer common lines at a restaurant, a hotel, the doctor's or the pharmacy, on public transport and on the phone, and when chatting about free time and family.","fr":"Comprendre et répondre à des phrases courantes au restaurant, à l'hôtel, chez le médecin ou à la pharmacie, dans les transports et au téléphone, et quand on parle de loisirs et de famille.","zh-Hans":"在餐厅、酒店、医院或药店、公共交通上和打电话时，以及聊爱好和家庭时，能听懂并回答常用的话。","ja":"レストラン、ホテル、病院や薬局、公共交通、電話で、また趣味や家族の話をするときに、よく使う言葉を聞き取って答えられます。","ko":"식당, 호텔, 병원이나 약국, 대중교통, 전화에서, 그리고 취미와 가족 이야기를 할 때 자주 쓰는 말을 알아듣고 대답할 수 있어요."}}],"words":[{"ex":{"es":"el hermano, la hermana"},"why":{"en":"Spanish nouns are masculine or feminine, and family words show it best: {ex}. Learn each word with its article and the gender comes with it.","fr":"Les noms espagnols sont masculins ou féminins, et les mots de la famille le montrent bien : {ex}. Apprenez chaque mot avec son article, et le genre vient avec.","zh-Hans":"西班牙语名词分阳性和阴性，家庭称谓最能说明这一点：{ex}。每个词连同冠词一起记，词性也就记住了。","ja":"スペイン語の名詞には男性と女性があり、家族の言葉を見るとよくわかります。{ex}。単語を冠詞といっしょに覚えれば、性も一緒に身につきます。","ko":"스페인어 명사는 남성과 여성으로 나뉘는데, 가족 단어가 그걸 잘 보여 줘요. {ex}. 단어를 관사와 함께 외우면 성도 같이 익혀져요."},"can":{"en":"Recognise and type 50 words for family members, people, jobs and what people are like.","fr":"Reconnaître et écrire 50 mots pour la famille, les gens, les métiers et le caractère.","zh-Hans":"认出并拼写50个关于家人、人物、职业和外貌性格的词。","ja":"家族、人、職業、見た目や性格を表す50語を見分け、入力できます。","ko":"가족, 사람, 직업, 외모와 성격을 나타내는 단어 50개를 알아보고 입력할 수 있어요."}},{"ex":{"es":"el pan, el queso, el agua"},"why":{"en":"Food words are the ones you need first and use most: on menus, at the market, at the table. {ex}","fr":"Les mots de la cuisine sont ceux dont on a besoin en premier et le plus souvent : au menu, au marché, à table. {ex}","zh-Hans":"食物的词最先用得上，也用得最多：菜单上、市场里、饭桌上。{ex}","ja":"食べ物の言葉は、最初に必要で、いちばんよく使う言葉です。メニュー、市場、食卓で。{ex}","ko":"음식 단어는 가장 먼저 필요하고 가장 자주 써요. 메뉴판, 시장, 식탁에서. {ex}"},"can":{"en":"Recognise and type 53 words for food, drinks, meals and the table, enough to read a simple menu.","fr":"Reconnaître et écrire 53 mots pour les aliments, les boissons, les repas et la table, de quoi lire un menu simple.","zh-Hans":"认出并拼写53个关于食物、饮料、三餐和餐具的词，足以看懂简单的菜单。","ja":"食べ物、飲み物、食事、食器の53語を見分けて入力でき、簡単なメニューが読めます。","ko":"음식, 음료, 식사, 식기에 관한 단어 53개를 알아보고 입력할 수 있어서, 간단한 메뉴판을 읽을 수 있어요."}},{"ex":{"es":"el ordenador, el móvil"},"why":{"en":"These are the things around you every day. Spain and Latin America sometimes use different words: {ex} are la computadora and el celular in much of Latin America.","fr":"Ce sont les objets qui vous entourent chaque jour. L'Espagne et l'Amérique latine ont parfois des mots différents : {ex} se disent la computadora et el celular dans une grande partie de l'Amérique latine.","zh-Hans":"这些都是你每天身边的东西。西班牙和拉丁美洲有时用词不同：{ex} 在拉丁美洲很多地方说 la computadora 和 el celular。","ja":"毎日身の回りにある物の言葉です。スペインと中南米では言葉が違うこともあります。{ex} は、中南米の多くの国では la computadora、el celular と言います。","ko":"매일 주변에 있는 물건들이에요. 스페인과 중남미는 가끔 다른 단어를 써요. {ex}는 중남미 많은 곳에서 la computadora, el celular라고 해요."},"can":{"en":"Recognise and type 51 words for rooms, furniture, clothes and everyday objects.","fr":"Reconnaître et écrire 51 mots pour les pièces, les meubles, les vêtements et les objets de tous les jours.","zh-Hans":"认出并拼写51个关于房间、家具、衣服和日常用品的词。","ja":"部屋、家具、服、身の回りの物の51語を見分け、入力できます。","ko":"방, 가구, 옷, 일상 물건에 관한 단어 51개를 알아보고 입력할 수 있어요."}},{"ex":{"es":"el metro, el autobús, el tren"},"why":{"en":"To get around a town you need its places and the ways to reach them: {ex}. Add left, right and straight on, and you can follow directions.","fr":"Pour vous déplacer en ville, il vous faut ses lieux et les moyens d'y aller : {ex}. Ajoutez gauche, droite et tout droit, et vous pouvez suivre un itinéraire.","zh-Hans":"在城市里出行，需要知道地方和交通方式：{ex}。再加上左、右和直走，就能听懂指路了。","ja":"町を移動するには、場所と交通手段の言葉が必要です。{ex}。左・右・まっすぐを覚えれば、道案内についていけます。","ko":"도시를 다니려면 장소와 교통수단 단어가 필요해요. {ex}. 왼쪽, 오른쪽, 직진까지 알면 길 안내를 따라갈 수 있어요."},"can":{"en":"Recognise and type 50 words for places in town, transport and directions.","fr":"Reconnaître et écrire 50 mots pour les lieux de la ville, les transports et les directions.","zh-Hans":"认出并拼写50个关于城市地点、交通工具和方向的词。","ja":"町の場所、交通、方向の50語を見分け、入力できます。","ko":"도시의 장소, 교통, 방향에 관한 단어 50개를 알아보고 입력할 수 있어요."}},{"ex":{"es":"el lunes, el martes"},"why":{"en":"Spanish writes days and months with small letters: {ex}. With them, the seasons and the weather, you can read a timetable or a forecast.","fr":"L'espagnol écrit les jours et les mois sans majuscule : {ex}. Avec eux, les saisons et la météo, vous pouvez lire un horaire ou un bulletin météo.","zh-Hans":"西班牙语的星期和月份用小写字母：{ex}。学会它们以及季节和天气，就能看懂时间表和天气预报。","ja":"スペイン語では曜日と月を小文字で書きます。{ex}。季節や天気と合わせて覚えれば、時刻表や天気予報が読めます。","ko":"스페인어는 요일과 달을 소문자로 써요. {ex}. 계절과 날씨까지 알면 시간표나 일기 예보를 읽을 수 있어요."},"can":{"en":"Recognise and type the days, the months, the seasons, times of day and common weather phrases.","fr":"Reconnaître et écrire les jours, les mois, les saisons, les moments de la journée et les expressions courantes de la météo.","zh-Hans":"认出并拼写星期、月份、季节、一天中的时段和常用的天气说法。","ja":"曜日、月、季節、一日の時間帯、よく使う天気の表現を見分け、入力できます。","ko":"요일, 달, 계절, 하루의 때, 자주 쓰는 날씨 표현을 알아보고 입력할 수 있어요."}},{"ex":{"es":"tres, cuatro, cinco"},"why":{"en":"Numbers are everywhere: prices, times, ages, phone numbers. {ex} Add colours and the verbs you use most, and you have what your first sentences are made of.","fr":"Les nombres sont partout : prix, heures, âges, numéros de téléphone. {ex} Ajoutez les couleurs et les verbes les plus courants, et vous avez de quoi faire vos premières phrases.","zh-Hans":"数字无处不在：价格、时间、年龄、电话号码。{ex} 再加上颜色和最常用的动词，就有了造第一批句子的材料。","ja":"数はどこにでも出てきます。値段、時刻、年齢、電話番号。{ex} 色とよく使う動詞を加えれば、最初の文を作る材料がそろいます。","ko":"숫자는 어디에나 나와요. 가격, 시간, 나이, 전화번호. {ex} 색깔과 가장 자주 쓰는 동사까지 더하면 첫 문장을 만들 재료가 갖춰져요."},"can":{"en":"Recognise and type key numbers from zero to a thousand, nine colours and 23 of the most common verbs.","fr":"Reconnaître et écrire les nombres clés de zéro à mille, neuf couleurs et 23 des verbes les plus courants.","zh-Hans":"认出并拼写从零到一千的常用数字、九种颜色和23个最常用的动词。","ja":"ゼロから千までの基本の数、九つの色、よく使う動詞23語を見分け、入力できます。","ko":"0부터 1000까지의 기본 숫자, 색깔 아홉 가지, 가장 자주 쓰는 동사 23개를 알아보고 입력할 수 있어요."}}],"reading":[{"ex":{"es":"Me llamo Lucía y vivo en Madrid."},"why":{"en":"Short texts bring the A1 words and grammar together: a self-introduction, a family, a day, plans, a message, the market. “{ex}”","fr":"Les textes courts réunissent le vocabulaire et la grammaire du niveau A1 : une présentation, une famille, une journée, des projets, un message, le marché. « {ex} »","zh-Hans":"短文把A1的词汇和语法串在一起：自我介绍、家庭、一天、计划、一条消息、逛市场。“{ex}”","ja":"短い文章で、A1の単語と文法がつながります。自己紹介、家族、一日、予定、メッセージ、市場。「{ex}」","ko":"짧은 글에서 A1 단어와 문법이 하나로 이어져요. 자기소개, 가족, 하루, 계획, 메시지, 시장. “{ex}”"},"can":{"en":"Read short, simple texts about everyday life and answer questions about the main facts.","fr":"Lire des textes courts et simples sur la vie quotidienne et répondre à des questions sur les faits principaux.","zh-Hans":"读懂关于日常生活的简短文章，并回答有关主要信息的问题。","ja":"日常生活についての短くやさしい文章を読み、大事な点についての質問に答えられます。","ko":"일상생활에 관한 짧고 쉬운 글을 읽고 주요 내용에 관한 질문에 답할 수 있어요."}}]}},
    'ko-topik1': {"sizes":{"words":[50,51,50,50,52,50],"grammar":[40,40],"talk":[30,30],"reading":[24]},"titles":{"words":[{"en":"People, family and jobs","fr":"Les gens, la famille et les métiers","zh-Hans":"人、家庭和职业","ja":"人・家族・職業"},{"en":"Food and drink","fr":"Nourriture et boissons","zh-Hans":"饮食","ja":"食べ物と飲み物"},{"en":"Home, things and where they are","fr":"La maison, les objets et où ils sont","zh-Hans":"家、物品和方位","ja":"家・物・位置"},{"en":"Places and transport","fr":"Lieux et transports","zh-Hans":"地点和交通","ja":"場所と交通"},{"en":"Numbers, days, time and weather","fr":"Nombres, jours, heure et météo","zh-Hans":"数字、星期、时间和天气","ja":"数字・曜日・時間・天気"},{"en":"Everyday verbs and adjectives","fr":"Verbes et adjectifs courants","zh-Hans":"常用动词和形容词","ja":"よく使う動詞と形容詞"}],"grammar":[{"en":"Particles and the polite present","fr":"Les particules et le présent poli","zh-Hans":"助词和礼貌体现在时","ja":"助詞と丁寧な現在形"},{"en":"Past, plans, wishes and linking","fr":"Passé, projets, envies et liaisons","zh-Hans":"过去、计划、愿望和连接","ja":"過去・予定・希望・文をつなぐ"}],"talk":[{"en":"Greetings, cafés, shops and weather","fr":"Salutations, cafés, magasins et météo","zh-Hans":"问候、咖啡馆、购物和天气","ja":"あいさつ・カフェ・買い物・天気"},{"en":"Directions, phone, plans and the doctor","fr":"Chemin, téléphone, rendez-vous et médecin","zh-Hans":"问路、电话、约会和看病","ja":"道案内・電話・約束・病院"}],"reading":[{"en":"Short everyday texts","fr":"Textes courts du quotidien","zh-Hans":"日常短文","ja":"身近な短い文章"}]},"goals":{"words":[{"ex":{"ko":"우리 가족은 네 명이에요."},"why":{"en":"Family words come up in every first conversation, and Korean has a twist: an older brother is 형 or 오빠 depending on who is speaking. “{ex}”","fr":"Les mots de la famille reviennent dans chaque première conversation, avec une particularité : un grand frère se dit 형 ou 오빠 selon qui parle. « {ex} »","zh-Hans":"家人的说法在每次初次交谈中都会出现，而且韩语有个特点：哥哥叫“형”还是“오빠”，要看说话人是男是女。“{ex}”","ja":"家族の言葉は最初の会話に必ず出てきます。韓国語では、兄を「형」と呼ぶか「오빠」と呼ぶかが話し手によって変わります。「{ex}」"},"can":{"en":"Recognise and type about 50 words for people, family members and jobs, and choose the right word for an older brother or sister.","fr":"Reconnaître et taper une cinquantaine de mots pour les gens, la famille et les métiers, et choisir le bon mot pour un grand frère ou une grande sœur.","zh-Hans":"认识并能打出约50个关于人、家人和职业的词，并能选对“哥哥”“姐姐”的说法。","ja":"人・家族・職業を表す約50語を見分けて入力でき、兄や姉を表す正しい言葉を選べます。"}},{"ex":{"ko":"김치가 맛있어요."},"why":{"en":"Food is where Korean is easiest to practise: menus, markets and every meal. “{ex}”","fr":"C'est à table que le coréen se pratique le plus facilement : menus, marchés et chaque repas. « {ex} »","zh-Hans":"吃饭是练习韩语最容易的场合：菜单、市场和每一顿饭。“{ex}”","ja":"食べ物は韓国語をいちばん練習しやすい分野です。メニュー、市場、毎日の食事。「{ex}」"},"can":{"en":"Recognise and type about 50 words for food, drinks, tableware and tastes, and understand them on a menu.","fr":"Reconnaître et taper une cinquantaine de mots pour les plats, les boissons, la vaisselle et les goûts, et les comprendre sur une carte.","zh-Hans":"认识并能打出约50个关于食物、饮料、餐具和味道的词，并能在菜单上看懂。","ja":"食べ物・飲み物・食器・味を表す約50語を見分けて入力でき、メニューで理解できます。"}},{"ex":{"ko":"가방이 의자 위에 있어요."},"why":{"en":"The things around you, and the words for where they are, are what you point at all day. “{ex}”","fr":"Les objets autour de vous, et les mots pour dire où ils sont, c'est ce que vous montrez du doigt toute la journée. « {ex} »","zh-Hans":"身边的东西以及表示位置的词，是你每天都会指着说的。“{ex}”","ja":"身の回りの物と、それがどこにあるかを表す言葉は、一日中使います。「{ex}」"},"can":{"en":"Recognise and type about 50 words for rooms, everyday objects and clothes, plus this, that, here, there and positions such as on, under and next to.","fr":"Reconnaître et taper une cinquantaine de mots pour les pièces, les objets du quotidien et les vêtements, ainsi que ceci, cela, ici, là et des positions comme sur, sous et à côté.","zh-Hans":"认识并能打出约50个关于房间、日用品和衣服的词，以及这个、那个、这里、那里和上、下、旁边等方位词。","ja":"部屋・日用品・服の言葉と、これ・それ・ここ・そこ、上・下・横などの位置の言葉、約50語を見分けて入力できます。"}},{"ex":{"ko":"지하철역이 어디예요?"},"why":{"en":"Getting around is the first real test of any trip: the station, the bus stop, the pharmacy. “{ex}”","fr":"Se déplacer, c'est la première vraie épreuve de tout voyage : la gare, l'arrêt de bus, la pharmacie. « {ex} »","zh-Hans":"出行是每次旅行的第一个考验：车站、公交站、药店。“{ex}”","ja":"移動は旅の最初の試練です。駅、バス停、薬局。「{ex}」"},"can":{"en":"Recognise and type about 50 words for places in town, transport, left and right, and understand them on signs and maps.","fr":"Reconnaître et taper une cinquantaine de mots pour les lieux en ville, les transports, la gauche et la droite, et les comprendre sur les panneaux et les plans.","zh-Hans":"认识并能打出约50个关于城市地点、交通和左右方向的词，并能在指示牌和地图上看懂。","ja":"町の場所・交通・左右を表す約50語を見分けて入力でき、案内表示や地図で理解できます。"}},{"ex":{"ko":"사과 세 개 주세요."},"why":{"en":"Korean counts with two sets of numbers, one native and one from Chinese, and you need both to buy, tell the time or say your age. “{ex}”","fr":"Le coréen compte avec deux séries de nombres, l'une coréenne, l'autre venue du chinois, et il faut les deux pour acheter, dire l'heure ou son âge. « {ex} »","zh-Hans":"韩语有两套数字，一套是固有词，一套来自汉语。买东西、说时间、说年龄，两套都要用。“{ex}”","ja":"韓国語には固有語と漢字語の二つの数字があり、買い物・時刻・年齢にはその両方が必要です。「{ex}」"},"can":{"en":"Recognise and type both sets of numbers from one to ten, hundreds to ten thousands, the days of the week, times of day, seasons and weather words.","fr":"Reconnaître et taper les deux séries de nombres de un à dix, les centaines jusqu'aux dizaines de milliers, les jours de la semaine, les moments de la journée, les saisons et la météo.","zh-Hans":"认识并能打出两套一到十的数字、百到万、星期、一天中的时段、四季和天气词。","ja":"二種類の数字（一から十）、百から万、曜日、一日の時間帯、季節、天気の言葉を見分けて入力できます。"}},{"ex":{"ko":"한국어는 어렵지만 재미있어요."},"why":{"en":"Verbs and adjectives are the end of every Korean sentence, so these 50 carry most of what you will say. “{ex}”","fr":"Verbes et adjectifs terminent chaque phrase coréenne : ces 50 mots portent l'essentiel de ce que vous direz. « {ex} »","zh-Hans":"韩语句子总是以动词或形容词结尾，这50个词承载了你要说的大部分内容。“{ex}”","ja":"韓国語の文は必ず動詞か形容詞で終わります。この50語が言いたいことの大部分を支えます。「{ex}」"},"can":{"en":"Recognise and type about 50 common verbs and adjectives in their dictionary form, ready to be put into the polite present.","fr":"Reconnaître et taper une cinquantaine de verbes et d'adjectifs courants à la forme du dictionnaire, prêts à passer au présent poli.","zh-Hans":"认识并能打出约50个常用动词和形容词的原形，为变成礼貌体做准备。","ja":"よく使う動詞と形容詞約50語を辞書形で見分けて入力でき、丁寧な現在形にする準備ができます。"}}],"grammar":[{"ex":{"ko":"저는 학생이에요."},"why":{"en":"Korean grammar lives in small endings stuck to words: a particle shows who does what, and the verb ending shows how polite you are. “{ex}” These 40 sentences give you the core of every simple sentence.","fr":"La grammaire coréenne tient dans de petites terminaisons collées aux mots : une particule montre qui fait quoi, la fin du verbe montre votre degré de politesse. « {ex} » Ces 40 phrases donnent le cœur de toute phrase simple.","zh-Hans":"韩语语法靠粘在词后面的小词尾：助词说明谁做什么，动词词尾表示礼貌程度。“{ex}” 这40个句子就是所有简单句的核心。","ja":"韓国語の文法は語に付く小さな語尾にあります。助詞がだれが何をするかを示し、動詞の語尾が丁寧さを表します。「{ex}」 この40文が、簡単な文の土台になります。"},"can":{"en":"Recognise and choose the right particle after a consonant or a vowel (은/는, 이/가, 을/를, 에, 에서, 도, 하고, 와/과), understand 이에요/예요, 있어요/없어요 and 안, and type polite present forms such as 가요, 와요 and 마셔요.","fr":"Reconnaître et choisir la bonne particule après une consonne ou une voyelle (은/는, 이/가, 을/를, 에, 에서, 도, 하고, 와/과), comprendre 이에요/예요, 있어요/없어요 et 안, et taper des formes du présent poli comme 가요, 와요 et 마셔요.","zh-Hans":"能根据辅音或元音结尾选对助词（은/는、이/가、을/를、에、에서、도、하고、와/과），看懂이에요/예요、있어요/없어요和안，并能打出가요、와요、마셔요等礼貌体现在时。","ja":"子音・母音のどちらで終わるかに合わせて助詞（은/는、이/가、을/를、에、에서、도、하고、와/과）を選び、이에요/예요・있어요/없어요・안を理解し、가요・와요・마셔요などの丁寧な現在形を入力できます。"}},{"ex":{"ko":"배고파서 라면을 먹었어요."},"why":{"en":"With the past, a few wishes and plans, and endings that join two ideas, short sentences turn into small stories. “{ex}”","fr":"Avec le passé, quelques envies et projets, et des terminaisons qui relient deux idées, les phrases courtes deviennent de petites histoires. « {ex} »","zh-Hans":"有了过去时、愿望和计划，以及连接两个意思的词尾，短句就能变成小故事。“{ex}”","ja":"過去形、希望や予定、二つの考えをつなぐ語尾があれば、短い文が小さな物語になります。「{ex}」"},"can":{"en":"Recognise and type the past (-았/었어요), -지 않아요, -고 싶어요, -(으)ㄹ 거예요, -(으)세요, -고, -지만, -아서/어서, -(으)러, -(으)ㄹ 수 있어요, 만 and 부터/까지, and choose native or Sino-Korean numbers with counters.","fr":"Reconnaître et taper le passé (-았/었어요), -지 않아요, -고 싶어요, -(으)ㄹ 거예요, -(으)세요, -고, -지만, -아서/어서, -(으)러, -(으)ㄹ 수 있어요, 만 et 부터/까지, et choisir les nombres coréens ou sino-coréens avec les classificateurs.","zh-Hans":"认识并能打出过去时（-았/었어요）、-지 않아요、-고 싶어요、-(으)ㄹ 거예요、-(으)세요、-고、-지만、-아서/어서、-(으)러、-(으)ㄹ 수 있어요、만和부터/까지，并能为量词选对固有词或汉字词数字。","ja":"過去形（-았/었어요）、-지 않아요、-고 싶어요、-(으)ㄹ 거예요、-(으)세요、-고、-지만、-아서/어서、-(으)러、-(으)ㄹ 수 있어요、만、부터/까지を見分けて入力でき、助数詞に合わせて固有語と漢字語の数字を選べます。"}}],"talk":[{"ex":{"ko":"아메리카노 한 잔 주세요."},"why":{"en":"Your first days in Korea are mostly short exchanges: hello, a coffee, a price, the weather. “{ex}”","fr":"Vos premiers jours en Corée, ce sont surtout de courts échanges : bonjour, un café, un prix, la météo. « {ex} »","zh-Hans":"在韩国的头几天，大多是简短的对话：打招呼、点咖啡、问价格、聊天气。“{ex}”","ja":"韓国での最初の数日は、短いやりとりばかりです。あいさつ、コーヒー、値段、天気。「{ex}」"},"can":{"en":"Understand and choose the right reply when people greet you, introduce themselves, take your order, tell you a price or talk about the weather, and recognise when friends switch to 반말.","fr":"Comprendre et choisir la bonne réponse quand on vous salue, se présente, prend votre commande, vous donne un prix ou parle de la météo, et reconnaître le passage au 반말 entre amis.","zh-Hans":"在别人打招呼、自我介绍、点单、报价格或谈天气时，能听懂并选出合适的回答，也能认出朋友之间改用的반말。","ja":"あいさつ、自己紹介、注文、値段、天気の話のときに相手の言葉を理解して正しい返事を選べ、友だち同士の반말にも気づけます。"}},{"ex":{"ko":"다음 역에서 내리세요."},"why":{"en":"Once you can order and greet, the next steps are finding your way, phone calls, plans with friends and, one day, a pharmacy. “{ex}”","fr":"Une fois qu'on sait saluer et commander, il reste à trouver son chemin, téléphoner, fixer un rendez-vous et, un jour, aller à la pharmacie. « {ex} »","zh-Hans":"会打招呼和点单之后，接下来就是问路、打电话、和朋友约时间，还有总有一天要去的药店。“{ex}”","ja":"あいさつと注文ができたら、次は道を探すこと、電話、友だちとの約束、そしていつか行く薬局です。「{ex}」"},"can":{"en":"Understand and choose the right reply when you ask the way, take the bus or subway, answer the phone, make or decline plans, talk about hobbies and explain where it hurts.","fr":"Comprendre et choisir la bonne réponse pour demander son chemin, prendre le bus ou le métro, répondre au téléphone, fixer ou refuser un rendez-vous, parler de ses loisirs et dire où l'on a mal.","zh-Hans":"在问路、坐公交或地铁、接电话、约定或推掉约会、谈爱好以及说明哪里疼时，能听懂并选出合适的回答。","ja":"道をたずねる、バスや地下鉄に乗る、電話に出る、約束をする・断る、趣味を話す、どこが痛いか説明するときに、相手の言葉を理解して正しい返事を選べます。"}}],"reading":[{"ex":{"ko":"저는 요리를 좋아해요."},"why":{"en":"The TOPIK I reading paper is made of short, practical texts: a self-introduction, a notice, a text message. Reading a whole paragraph shows how particles and endings work together. “{ex}”","fr":"L'épreuve de lecture du TOPIK I se compose de textes courts et pratiques : une présentation, un avis, un SMS. Lire un paragraphe entier montre comment particules et terminaisons fonctionnent ensemble. « {ex} »","zh-Hans":"TOPIK I 的阅读题都是简短实用的文章：自我介绍、通知、短信。读完整的一段话，能看出助词和词尾是怎样配合的。“{ex}”","ja":"TOPIK I の読解は、自己紹介、お知らせ、メッセージなど、短く実用的な文章で構成されています。段落を通して読むと、助詞と語尾がどう組み合わさるかが見えてきます。「{ex}」"},"can":{"en":"Read six short texts on everyday topics and answer questions in Korean about who, when, where, how much and what the text says.","fr":"Lire six textes courts sur la vie quotidienne et répondre à des questions en coréen : qui, quand, où, combien et ce que dit le texte.","zh-Hans":"读懂六篇日常话题的短文，并用韩语回答关于谁、什么时候、在哪儿、多少钱以及文章内容的问题。","ja":"日常的な話題の短い文章を六つ読み、だれ・いつ・どこ・いくら・内容について韓国語の質問に答えられます。"}}]}},
    'ko-hangul': {"sizes":{"batchim":[50]},"titles":{"batchim":[{"en":"Final consonants and linking","fr":"Consonnes finales et liaison","zh-Hans":"收音与连音","ja":"パッチムと連音化"}]},"goals":{"batchim":[{"ex":{"ko":"꽃 [꼳], 꽃이 [꼬치]"},"why":{"en":"Korean writes many consonants at the bottom of a syllable but pronounces only seven sounds there, and the hidden letter comes back as soon as a vowel follows. “{ex}” Once you know this, written and spoken Korean finally match.","fr":"Le coréen écrit de nombreuses consonnes en bas d'une syllabe, mais n'y prononce que sept sons, et la lettre cachée revient dès qu'une voyelle suit. « {ex} » Une fois ce principe compris, l'écrit et l'oral se rejoignent enfin.","zh-Hans":"韩语音节下面可以写很多种辅音，但只发七种音；一旦后面接元音，藏起来的字母又会出现。“{ex}” 掌握了这一点，书写和发音就能对应起来了。","ja":"韓国語は音節の下にいろいろな子音を書きますが、発音されるのは七つの音だけです。そして母音が続くと、隠れていた文字がまた現れます。「{ex}」 これがわかれば、書き方と発音がつながります。"},"can":{"en":"Recognise the seven final sounds (ㄱ ㄴ ㄷ ㄹ ㅁ ㅂ ㅇ), know which letters share each sound, read common double finals, hear how a final consonant links to a following vowel, and type 50 everyday words that show them.","fr":"Reconnaître les sept sons finals (ㄱ ㄴ ㄷ ㄹ ㅁ ㅂ ㅇ), savoir quelles lettres partagent chaque son, lire les doubles consonnes finales courantes, entendre comment une consonne finale se lie à la voyelle suivante, et taper 50 mots courants qui les montrent.","zh-Hans":"认识七种收音（ㄱ ㄴ ㄷ ㄹ ㅁ ㅂ ㅇ），知道哪些字母发同一个音，会读常见的双收音，听出收音与后面元音的连读，并能打出体现这些规则的50个常用词。","ja":"七つの終声（ㄱ ㄴ ㄷ ㄹ ㅁ ㅂ ㅇ）を聞き分け、どの文字が同じ音になるかを知り、よく使う二重パッチムを読み、パッチムが次の母音につながる連音化を聞き取り、それを示す日常語50語を入力できます。"}}]}},
    'es-sounds': {"sizes":{"sounds":[51],"spelling":[41]},"titles":{"sounds":[{"en":"Letters and sounds","fr":"Lettres et sons","zh-Hans":"字母和发音","ja":"文字と音","ko":"글자와 소리"}],"spelling":[{"en":"Stress and written accents","fr":"L'accent tonique et les accents écrits","zh-Hans":"重音和重音符号","ja":"アクセントとアクセント記号","ko":"강세와 강세 부호"}]},"goals":{"sounds":[{"ex":{"es":"el perro, pero"},"why":{"en":"Spanish is spelled almost exactly as it sounds: learn about a dozen letters and sounds and you can read any word. {ex}: one r or two changes the word.","fr":"L'espagnol s'écrit presque exactement comme il se prononce : apprenez une douzaine de lettres et de sons, et vous pouvez lire n'importe quel mot. {ex} : un r ou deux, et le mot change.","zh-Hans":"西班牙语几乎怎么写就怎么读：掌握十几个字母和发音，就能读出任何单词。{ex}：一个 r 还是两个 r，意思就不一样。","ja":"スペイン語はほぼ書いたとおりに読みます。十数個の文字と音を覚えれば、どんな単語も読めます。{ex}：r が一つか二つかで、別の単語になります。","ko":"스페인어는 거의 쓰인 그대로 읽어요. 열두어 개의 글자와 소리만 익히면 어떤 단어든 읽을 수 있어요. {ex}: r이 하나냐 둘이냐에 따라 다른 단어가 돼요."},"can":{"en":"Know how each Spanish letter sounds, including ll, ñ, j, g, c, z, qu, h, r and rr, and recognise and type 51 words that show them.","fr":"Savoir comment se prononce chaque lettre espagnole, dont ll, ñ, j, g, c, z, qu, h, r et rr, et reconnaître et écrire 51 mots qui les montrent.","zh-Hans":"知道每个西班牙语字母的发音，包括 ll、ñ、j、g、c、z、qu、h、r 和 rr，并认出、拼写体现这些发音的51个词。","ja":"ll、ñ、j、g、c、z、qu、h、r、rr を含め、スペイン語の各文字の音を知り、それを示す51語を見分けて入力できます。","ko":"ll, ñ, j, g, c, z, qu, h, r, rr를 포함해 스페인어 각 글자의 소리를 알고, 그 소리가 담긴 단어 51개를 알아보고 입력할 수 있어요."}}],"spelling":[{"ex":{"es":"tú, tu"},"why":{"en":"A small written accent shows where the stress falls, and sometimes which word it is: {ex} are “you” and “your”. A few simple rules tell you when to write one.","fr":"Un petit accent écrit montre où tombe l'accent tonique, et parfois de quel mot il s'agit : {ex}, c'est « toi » et « ton ». Quelques règles simples disent quand l'écrire.","zh-Hans":"一个小小的重音符号能表明重音在哪儿，有时还能区分不同的词：{ex} 分别是“你”和“你的”。几条简单的规则就能告诉你什么时候要写。","ja":"小さなアクセント記号は、強く読む位置を示し、ときには別の単語を区別します。{ex} は「君」と「君の」。いつ書くかは、いくつかの簡単なルールでわかります。","ko":"작은 강세 부호는 어디를 강하게 읽는지 알려 주고, 때로는 다른 단어를 구별해 줘요. {ex}는 \"너\"와 \"너의\"예요. 언제 쓰는지는 몇 가지 간단한 규칙으로 알 수 있어요."},"can":{"en":"Know where the stress falls in a Spanish word and when it takes a written accent, tell apart pairs like tú and tu, and type words with accents, ¿? and ¡! correctly.","fr":"Savoir où tombe l'accent tonique d'un mot espagnol et quand il prend un accent écrit, distinguer des paires comme tú et tu, et écrire correctement les accents, ¿? et ¡!.","zh-Hans":"知道西班牙语单词的重音在哪儿、什么时候要写重音符号，区分 tú 和 tu 这样的词，并正确输入重音符号以及 ¿? 和 ¡!。","ja":"スペイン語の単語のどこを強く読むか、いつアクセント記号を書くかを知り、tú と tu のようなペアを区別し、アクセント記号や ¿? ¡! を正しく入力できます。","ko":"스페인어 단어에서 어디에 강세가 오는지, 언제 강세 부호를 쓰는지 알고, tú와 tu 같은 짝을 구별하며, 강세 부호와 ¿? ¡!를 바르게 입력할 수 있어요."}}]}},
    'en-a1': {"sizes":{"grammar":[40,40],"talk":[30,30],"words":[50,51,50,50,51,50],"reading":[24]},"titles":{"grammar":[{"fr":"Les bases : be, have, do et can","zh-Hans":"基础句型：be、have、do 和 can","ja":"基本の文：be・have・do・can","ko":"기본 문장: be, have, do, can"},{"fr":"Maintenant, projets et passé","zh-Hans":"现在、计划和过去","ja":"今のこと・予定・過去","ko":"지금, 계획, 과거"}],"talk":[{"fr":"Salutations, cafés, magasins et chemin","zh-Hans":"问候、咖啡馆、购物和问路","ja":"あいさつ・カフェ・買い物・道案内","ko":"인사, 카페, 쇼핑, 길 찾기"},{"fr":"Restaurant, hôtel, santé et transports","zh-Hans":"餐厅、酒店、看病和出行","ja":"レストラン・ホテル・病院・交通","ko":"식당, 호텔, 병원, 교통"}],"words":[{"fr":"Les gens et la famille","zh-Hans":"人和家庭","ja":"人と家族","ko":"사람과 가족"},{"fr":"Manger et boire","zh-Hans":"食物和饮料","ja":"食べ物と飲み物","ko":"음식과 음료"},{"fr":"La maison, les vêtements et les objets","zh-Hans":"家、衣服和日常用品","ja":"家・服・身の回りの物","ko":"집, 옷, 물건"},{"fr":"La ville, les transports et le chemin","zh-Hans":"城市、交通和方向","ja":"町・交通・道順","ko":"도시, 교통, 방향"},{"fr":"Jours, heures, nombres et météo","zh-Hans":"星期、时间、数字和天气","ja":"曜日・時刻・数・天気","ko":"요일, 시간, 숫자, 날씨"},{"fr":"Verbes et adjectifs courants","zh-Hans":"常用动词和形容词","ja":"よく使う動詞と形容詞","ko":"자주 쓰는 동사와 형용사"}],"reading":[{"fr":"La vie de tous les jours en textes courts","zh-Hans":"短文里的日常生活","ja":"短い文で読む毎日の生活","ko":"짧은 글로 읽는 일상"}]},"goals":{"grammar":[{"ex":{"en":"She's a doctor and she doesn't drive."},"why":{"fr":"L'anglais a peu de terminaisons, mais il ne pardonne pas les petits mots : a, the, do, does, le -s de la 3e personne. « {ex} » Ces 40 phrases posent les bases de tout ce que vous direz ensuite.","zh-Hans":"英语词形变化不多，却很讲究小词：a、the、do、does，还有第三人称的 -s。“{ex}” 这40个句子打好的基础，以后说的每句话都用得上。","ja":"英語は語形の変化が少ないぶん、小さな言葉が大事です。a、the、do、does、三人称の -s。「{ex}」 この40文が、これから話すすべての文の土台になります。","ko":"영어는 형태 변화가 적은 대신 작은 단어가 중요해요. a, the, do, does, 3인칭 -s. “{ex}” 이 40문장이 앞으로 하는 모든 말의 바탕이 돼요."},"can":{"fr":"Comprendre et construire des phrases pour dire qui vous êtes, ce que vous avez, ce qu'il y a quelque part et ce que vous faites d'habitude ; choisir a, an ou the ; poser des questions et dire non.","zh-Hans":"能理解并组成句子：说出自己是谁、有什么、哪里有什么、平时做什么；选对 a、an 或 the；提问和否定。","ja":"自分がだれか、何を持っているか、どこに何があるか、ふだん何をするかを言う文を理解し、組み立てられます。a・an・the を選び、質問と否定ができます。","ko":"내가 누구인지, 무엇을 가졌는지, 어디에 무엇이 있는지, 평소에 무엇을 하는지 말하는 문장을 이해하고 만들 수 있어요. a, an, the를 고르고, 질문과 부정을 할 수 있어요."}},{"ex":{"en":"I'm going to visit my grandparents."},"why":{"fr":"Le présent en -ing pour ce qui se passe maintenant, going to pour les projets et le prétérit pour hier : avec eux, vous racontez votre journée, votre semaine et votre week-end. « {ex} »","zh-Hans":"-ing 进行时说正在发生的事，going to 说计划，一般过去时说昨天：有了它们，就能讲你的一天、一周和周末。“{ex}”","ja":"今していることには -ing、予定には going to、昨日のことには過去形。これで一日、一週間、週末のことが話せます。「{ex}」","ko":"지금 하는 일은 -ing, 계획은 going to, 어제 일은 과거형. 이것만 있으면 하루, 한 주, 주말 이야기를 할 수 있어요. “{ex}”"},"can":{"fr":"Comprendre et construire des phrases sur ce qui se passe maintenant, vos goûts, vos projets et ce que vous avez fait ; choisir some ou any, much ou many, et la bonne préposition de lieu et de temps.","zh-Hans":"能理解并组成句子：说正在发生的事、喜好、计划和做过的事；选对 some 和 any、much 和 many，以及表示地点和时间的介词。","ja":"今していること、好きなこと、予定、したことについての文を理解し、組み立てられます。some と any、much と many、場所と時の前置詞を選べます。","ko":"지금 하는 일, 좋아하는 것, 계획, 한 일에 관한 문장을 이해하고 만들 수 있어요. some과 any, much와 many, 장소와 시간의 전치사를 고를 수 있어요."}}],"talk":[{"ex":{"en":"Can I pay by card?"},"why":{"fr":"Vos premiers jours dans un pays anglophone, ce sont surtout de courts échanges : bonjour, un café, un prix, le chemin. « {ex} »","zh-Hans":"在英语国家的头几天，大多是简短的对话：打招呼、点咖啡、问价格、问路。“{ex}”","ja":"英語圏での最初の数日は、短いやりとりばかりです。あいさつ、コーヒー、値段、道。「{ex}」","ko":"영어권에서 보내는 첫 며칠은 대부분 짧은 대화예요. 인사, 커피, 가격, 길. “{ex}”"},"can":{"fr":"Comprendre et choisir la bonne réponse pour saluer, commander au café, faire des achats, demander son chemin, parler de l'heure et du temps, et fixer un rendez-vous.","zh-Hans":"在打招呼、在咖啡馆点单、购物、问路、谈时间和天气、约时间时，能听懂并选出合适的回答。","ja":"あいさつ、カフェでの注文、買い物、道をたずねる、時間や天気の話、約束をするときに、よく使う言葉を理解し、合う答えを選べます。","ko":"인사할 때, 카페에서 주문할 때, 쇼핑할 때, 길을 물을 때, 시간과 날씨 이야기, 약속을 정할 때 자주 쓰는 말을 이해하고 알맞은 대답을 고를 수 있어요."}},{"ex":{"en":"I've got a headache."},"why":{"fr":"Loin de chez soi, les moments importants sont pratiques : une table pour deux, une chambre pour la nuit, une pharmacie, un billet de train. « {ex} »","zh-Hans":"出门在外，最要紧的都是实际的事：两个人的座位、一晚的房间、药店、一张火车票。“{ex}”","ja":"旅先で大事なのは実用的な場面です。二人分の席、一泊の部屋、薬局、電車の切符。「{ex}」","ko":"집을 떠나면 중요한 건 실제 상황이에요. 두 사람 자리, 하룻밤 묵을 방, 약국, 기차표. “{ex}”"},"can":{"fr":"Comprendre et choisir la bonne réponse au restaurant, à l'hôtel, chez le médecin ou à la pharmacie, à la gare, au téléphone, et quand on parle de loisirs.","zh-Hans":"在餐厅、酒店、医院或药店、车站、打电话时，以及聊业余爱好时，能听懂并选出合适的回答。","ja":"レストラン、ホテル、病院や薬局、駅、電話で、また趣味の話をするときに、よく使う言葉を理解し、合う答えを選べます。","ko":"식당, 호텔, 병원이나 약국, 역, 전화에서, 그리고 취미 이야기를 할 때 자주 쓰는 말을 이해하고 알맞은 대답을 고를 수 있어요."}}],"words":[{"ex":{"en":"mother, daughter, brother"},"why":{"fr":"Les mots de la famille sont les premiers qu'on dit et ceux qui se prononcent le plus mal : {ex} ont tous le son « eu » bref de « bus », pas un o. Apprenez-les avec leur son.","zh-Hans":"家庭称谓是最先要说的词，也最容易读错：{ex} 里的 o 都读成短促的 /ʌ/，像 bus 里的 u。连同发音一起记。","ja":"家族の言葉は最初に使う言葉で、発音をいちばん間違えやすい言葉でもあります。{ex} の o はどれも bus の u と同じ短い /ʌ/ です。音といっしょに覚えましょう。","ko":"가족 단어는 가장 먼저 쓰는 말이고, 발음을 가장 많이 틀리는 말이기도 해요. {ex}의 o는 모두 bus의 u처럼 짧은 /ʌ/ 소리예요. 소리와 함께 외우세요."},"can":{"fr":"Reconnaître et écrire 50 mots pour la famille, les gens, les métiers et le caractère.","zh-Hans":"认出并拼写50个关于家人、人物、职业和外貌性格的词。","ja":"家族、人、職業、見た目や性格を表す50語を見分け、入力できます。","ko":"가족, 사람, 직업, 외모와 성격을 나타내는 단어 50개를 알아보고 입력할 수 있어요."}},{"ex":{"en":"chips, crisps"},"why":{"fr":"Les mots de la cuisine sont ceux dont on a besoin en premier, et l'anglais britannique a les siens : {ex}, ce sont les frites et les chips. Le menu d'un pub n'aura plus de secret.","zh-Hans":"食物的词最先用得上，英式英语还有自己的说法：{ex} 分别是薯条和薯片。学会了，英国酒吧的菜单就看得懂了。","ja":"食べ物の言葉は最初に必要で、イギリス英語には独自の言い方があります。{ex} はフライドポテトとポテトチップス。これでパブのメニューも読めます。","ko":"음식 단어는 가장 먼저 필요하고, 영국 영어에는 고유한 말이 있어요. {ex}는 감자튀김과 감자칩이에요. 이제 펍 메뉴판도 읽을 수 있어요."},"can":{"fr":"Reconnaître et écrire 51 mots pour les aliments, les boissons, les repas et la table, de quoi lire un menu simple.","zh-Hans":"认出并拼写51个关于食物、饮料、三餐和餐具的词，足以看懂简单的菜单。","ja":"食べ物、飲み物、食事、食器の51語を見分けて入力でき、簡単なメニューが読めます。","ko":"음식, 음료, 식사, 식기에 관한 단어 51개를 알아보고 입력할 수 있어서, 간단한 메뉴판을 읽을 수 있어요."}},{"ex":{"en":"flat, lift, trousers"},"why":{"fr":"Ce sont les objets qui vous entourent chaque jour. Le Royaume-Uni et les États-Unis ont parfois des mots différents : {ex} se disent apartment, elevator et pants aux États-Unis.","zh-Hans":"这些都是你每天身边的东西。英国和美国有时用词不同：{ex} 在美国说 apartment、elevator 和 pants。","ja":"毎日身の回りにある物の言葉です。イギリスとアメリカでは言葉が違うこともあります。{ex} は、アメリカでは apartment、elevator、pants と言います。","ko":"매일 주변에 있는 물건들이에요. 영국과 미국은 가끔 다른 단어를 써요. {ex}는 미국에서 apartment, elevator, pants라고 해요."},"can":{"fr":"Reconnaître et écrire 50 mots pour les pièces, les meubles, les vêtements et les objets de tous les jours.","zh-Hans":"认出并拼写50个关于房间、家具、衣服和日常用品的词。","ja":"部屋、家具、服、身の回りの物の50語を見分け、入力できます。","ko":"방, 가구, 옷, 일상 물건에 관한 단어 50개를 알아보고 입력할 수 있어요."}},{"ex":{"en":"left, right, straight on"},"why":{"fr":"Pour vous déplacer en ville, il vous faut ses lieux et les moyens d'y aller. Ajoutez {ex}, et vous pouvez suivre un itinéraire.","zh-Hans":"在城市里出行，需要知道地方和交通方式。再加上 {ex}，就能听懂指路了。","ja":"町を移動するには、場所と交通手段の言葉が必要です。{ex} を覚えれば、道案内についていけます。","ko":"도시를 다니려면 장소와 교통수단 단어가 필요해요. {ex}까지 알면 길 안내를 따라갈 수 있어요."},"can":{"fr":"Reconnaître et écrire 50 mots pour les lieux de la ville, les transports et les directions.","zh-Hans":"认出并拼写50个关于城市地点、交通工具和方向的词。","ja":"町の場所、交通、方向の50語を見分け、入力できます。","ko":"도시의 장소, 교통, 방향에 관한 단어 50개를 알아보고 입력할 수 있어요."}},{"ex":{"en":"thirteen, thirty"},"why":{"fr":"L'anglais écrit les jours avec une majuscule, et certains nombres se ressemblent beaucoup : {ex}. Avec les heures, les saisons et la météo, vous pouvez lire un horaire ou un bulletin météo.","zh-Hans":"英语的星期要大写，有些数字听起来很像：{ex}。再学会时间、季节和天气，就能看懂时刻表和天气预报。","ja":"英語では曜日を大文字で書き、よく似た数もあります。{ex}。時刻、季節、天気と合わせて覚えれば、時刻表や天気予報が読めます。","ko":"영어는 요일을 대문자로 쓰고, 아주 비슷하게 들리는 숫자도 있어요. {ex}. 시간, 계절, 날씨까지 알면 시간표나 일기 예보를 읽을 수 있어요."},"can":{"fr":"Reconnaître et écrire les jours, les moments de la journée, l'heure, des nombres clés, les saisons et les mots courants de la météo.","zh-Hans":"认出并拼写星期、一天中的时段、钟点、常用数字、季节和常用的天气词。","ja":"曜日、一日の時間帯、時刻、基本の数、季節、よく使う天気の言葉を見分け、入力できます。","ko":"요일, 하루의 때, 시각, 기본 숫자, 계절, 자주 쓰는 날씨 단어를 알아보고 입력할 수 있어요."}},{"ex":{"en":"go, went"},"why":{"fr":"Une poignée de verbes et d'adjectifs fait l'essentiel de toutes les phrases. Beaucoup de verbes courants sont irréguliers au passé, comme {ex} : apprenez-les tôt.","zh-Hans":"少数几个动词和形容词撑起了绝大多数句子。很多常用动词的过去式不规则，比如 {ex}，要早点记住。","ja":"ほんの一握りの動詞と形容詞が、ほとんどの文を支えています。よく使う動詞の多くは過去形が不規則です。{ex} のように。早めに覚えましょう。","ko":"소수의 동사와 형용사가 대부분의 문장을 이끌어요. 자주 쓰는 동사는 과거형이 불규칙한 경우가 많아요. {ex}처럼요. 일찍 익혀 두세요."},"can":{"fr":"Reconnaître et écrire 30 des verbes les plus courants et 20 adjectifs de tous les jours.","zh-Hans":"认出并拼写30个最常用的动词和20个日常形容词。","ja":"よく使う動詞30語と、日常の形容詞20語を見分け、入力できます。","ko":"가장 자주 쓰는 동사 30개와 일상 형용사 20개를 알아보고 입력할 수 있어요."}}],"reading":[{"ex":{"en":"My name is Anna and I live in London."},"why":{"fr":"Les textes courts réunissent le vocabulaire et la grammaire du niveau A1 : une présentation, une famille, une journée, des projets, un message, la carte d'un café. « {ex} »","zh-Hans":"短文把A1的词汇和语法串在一起：自我介绍、家庭、一天、计划、一条消息、咖啡馆的菜单。“{ex}”","ja":"短い文章で、A1の単語と文法がつながります。自己紹介、家族、一日、予定、メッセージ、カフェのメニュー。「{ex}」","ko":"짧은 글에서 A1 단어와 문법이 하나로 이어져요. 자기소개, 가족, 하루, 계획, 메시지, 카페 메뉴. “{ex}”"},"can":{"fr":"Lire des textes courts et simples sur la vie quotidienne et choisir la bonne réponse à des questions sur les faits principaux.","zh-Hans":"读懂关于日常生活的简短文章，并选出有关主要信息的正确答案。","ja":"日常生活についての短くやさしい文章を読み、大事な点についての質問に正しい答えを選べます。","ko":"일상생활에 관한 짧고 쉬운 글을 읽고, 주요 내용에 관한 질문에 알맞은 답을 고를 수 있어요."}}]}},
    'en-sounds': {"sizes":{"sounds":[50],"spelling":[41]},"titles":{"sounds":[{"fr":"Les sons difficiles","zh-Hans":"难发的音","ja":"難しい音","ko":"어려운 소리"}],"spelling":[{"fr":"Les régularités de l'orthographe","zh-Hans":"拼写规律","ja":"つづりのパターン","ko":"철자 규칙"}]},"goals":{"sounds":[{"ex":{"en":"ship, sheep"},"why":{"fr":"L'anglais a une vingtaine de voyelles et des consonnes que le français n'a pas, et un seul son peut changer le mot : {ex}, c'est un navire et un mouton. Entraînez votre oreille aux paires qui comptent.","zh-Hans":"英语有二十来个元音，还有中文没有的辅音，一个音就能改变意思：{ex} 分别是“轮船”和“羊”。先练好最关键的几对音。","ja":"英語には母音が二十ほどあり、日本語にない子音もあります。音が一つ違うだけで別の単語になります。{ex} は「船」と「羊」。大事なペアから耳を慣らしましょう。","ko":"영어에는 모음이 스무 개쯤 있고, 한국어에 없는 자음도 있어요. 소리 하나로 단어가 바뀌어요. {ex}는 '배'와 '양'이에요. 중요한 짝부터 귀에 익히세요."},"can":{"fr":"Reconnaître et distinguer les sons anglais difficiles (th, r et l, v, b et w, voyelles longues et brèves, schwa, h, lettres muettes) et écrire 50 mots qui les montrent.","zh-Hans":"认出并区分英语里难发的音（th、r 和 l、v、b 和 w、长短元音、弱读的 schwa、h、不发音的字母），并拼写体现这些音的50个词。","ja":"英語の難しい音（th、r と l、v・b・w、長い母音と短い母音、あいまい母音、h、発音しない文字）を聞き分け、それを示す50語を入力できます。","ko":"영어의 어려운 소리(th, r과 l, v·b·w, 긴 모음과 짧은 모음, 약한 모음 schwa, h, 소리 나지 않는 글자)를 구별하고, 그 소리가 담긴 단어 50개를 입력할 수 있어요."}}],"spelling":[{"ex":{"en":"not, note"},"why":{"fr":"L'orthographe anglaise semble chaotique, mais elle suit des régularités : un e final change la voyelle, et {ex} ne se prononcent pas pareil. Une dizaine de règles suffisent pour lire la plupart des mots.","zh-Hans":"英语拼写看起来很乱，其实有规律：词尾加一个 e，元音就变了，{ex} 读音不同。掌握十来条规律，大多数单词就能读出来。","ja":"英語のつづりはでたらめに見えますが、パターンがあります。最後に e を付けると母音の読み方が変わり、{ex} は発音が違います。十ほどのルールで、たいていの単語が読めます。","ko":"영어 철자는 엉망처럼 보이지만 규칙이 있어요. 끝에 e를 붙이면 모음 소리가 바뀌어서 {ex}는 발음이 달라요. 열 가지 정도의 규칙만 알면 대부분의 단어를 읽을 수 있어요."},"can":{"fr":"Reconnaître les régularités les plus utiles (e final, ee et ea, oo, -ight, ph, kn et wr, -tion, consonne doublée) et écrire 41 mots qui les suivent.","zh-Hans":"认出最有用的拼写规律（词尾 e、ee 和 ea、oo、-ight、ph、kn 和 wr、-tion、双写辅音），并拼写符合这些规律的41个词。","ja":"いちばん役に立つつづりのパターン（語末の e、ee と ea、oo、-ight、ph、kn と wr、-tion、子音の重ね書き）を見分け、それに従う41語を入力できます。","ko":"가장 유용한 철자 규칙(끝의 e, ee와 ea, oo, -ight, ph, kn과 wr, -tion, 자음 겹치기)을 알아보고, 그 규칙을 따르는 단어 41개를 입력할 수 있어요."}}]}},
  };
  // END SENT_PARTS
  // Why each Chinese part is worth learning and what you can do after it (chinese/data/src/part-goals.txt)
  // BEGIN PART_GOALS (written by chinese/tools/build_goals.py from chinese/data/src/part-goals.txt; do not edit by hand)
  const PART_GOALS = {
    'zh-pinyin': {"tones":[{"ex":"妈 麻 马 骂","why":{"en":"In Chinese the tone changes the word: {ex} (mā má mǎ mà) mean mother, hemp, horse and scold. Get the tone wrong and you say something else.","fr":"En chinois, le ton change le mot : {ex} (mā má mǎ mà) veulent dire mère, chanvre, cheval et gronder. Un mauvais ton, et vous dites autre chose.","ja":"中国語では声調で単語が変わります。{ex}（mā má mǎ mà）は「母・麻・馬・叱る」。声調を間違えると別の言葉になります。","ko":"중국어는 성조가 바뀌면 단어가 바뀌어요. {ex}(mā má mǎ mà)는 '엄마, 삼, 말, 꾸짖다'예요. 성조를 틀리면 다른 말이 돼요."},"can":{"en":"Read the tone marks in pinyin and tell the four tones and the neutral tone apart, by ear when your device has a Chinese voice.","fr":"Lire les accents de ton en pinyin et distinguer les quatre tons et le ton neutre, à l'oreille si votre appareil a une voix chinoise.","ja":"ピンインの声調記号を読み、四声と軽声を区別できます（端末に中国語の音声があれば耳でも）。","ko":"병음의 성조 부호를 읽고 네 성조와 경성을 구별할 수 있어요(기기에 중국어 음성이 있으면 귀로도)."}}],"initials":[{"ex":"b p","why":{"en":"Pinyin letters don't sound like English or French ones: in {ex}, b is close to the p in \"spin\" and p has a puff of air. Learn them once and every word list becomes readable.","fr":"Les lettres du pinyin ne se prononcent pas comme en français : dans {ex}, b ressemble à notre p, et p est suivi d'un souffle. Apprenez-les une fois, et toutes les listes de mots deviennent lisibles.","ja":"ピンインの文字は英語のようには読みません。{ex} の b は息を出さない「パ」に近く、p は息を強く出します。一度覚えれば、どの単語リストも読めるようになります。","ko":"병음 글자는 영어처럼 읽지 않아요. {ex}에서 b는 'ㅃ'에 가깝고, p는 바람을 내뱉는 'ㅍ'이에요. 한 번 익히면 어떤 단어 목록도 읽을 수 있어요."},"can":{"en":"Know how each of the 23 initials sounds and read them in pinyin, including the tricky j, q, x, zh, ch, sh and r.","fr":"Savoir comment sonne chacune des 23 initiales et les lire en pinyin, y compris les difficiles j, q, x, zh, ch, sh et r.","ja":"23の声母がどんな音かを知り、ピンインで読めます。間違えやすい j・q・x・zh・ch・sh・r も含みます。","ko":"23개 성모가 어떤 소리인지 알고 병음으로 읽을 수 있어요. 헷갈리는 j, q, x, zh, ch, sh, r도 포함해요."}}],"finals":[{"ex":"ü","why":{"en":"The second half of every syllable is a final, and some have no English match, such as {ex}. With the initials and tones, they are all you need to read any pinyin.","fr":"La seconde moitié de chaque syllabe est une finale, et certaines n'existent pas en anglais, comme {ex} (proche du u français). Avec les initiales et les tons, elles suffisent pour lire tout le pinyin.","ja":"音節の後ろ半分が韻母です。{ex} のように日本語にない音もあります。声母と声調と合わせれば、どんなピンインも読めます。","ko":"음절의 뒷부분이 운모예요. {ex}처럼 한국어에 딱 맞는 소리가 없는 것도 있어요. 성모, 성조와 합치면 어떤 병음이든 읽을 수 있어요."},"can":{"en":"Know how each of the 38 finals sounds and, with the initials and tones, read any syllable written in pinyin.","fr":"Savoir comment sonne chacune des 38 finales et, avec les initiales et les tons, lire n'importe quelle syllabe écrite en pinyin.","ja":"38の韻母の音を知り、声母・声調と合わせてピンインで書かれたどの音節も読めます。","ko":"38개 운모의 소리를 알고, 성모·성조와 함께 병음으로 쓴 어떤 음절이든 읽을 수 있어요."}}]},
    'zh-hsk1': {"grammar":[{"ex":"你是老师吗？","why":{"en":"These 48 patterns build almost every HSK 1 sentence. One small word can change a sentence: add 吗 and it becomes a question: “{ex}”","fr":"Ces 48 structures construisent presque toutes les phrases du HSK 1. Un petit mot suffit à changer une phrase : avec 吗, elle devient une question : « {ex} »","ja":"この48の文型で、HSK 1 のほとんどの文が作れます。小さな一語で文が変わります。吗を付けるだけで疑問文に：「{ex}」","ko":"이 48개 문형으로 HSK 1의 거의 모든 문장을 만들 수 있어요. 작은 한 글자로 문장이 바뀌어요. 吗만 붙이면 질문이 돼요. “{ex}”"},"can":{"en":"Make simple statements, negatives and questions (who, what, where, how many), and say what you have, want and can do.","fr":"Faire des phrases simples, des négations et des questions (qui, quoi, où, combien), et dire ce que vous avez, voulez et savez faire.","ja":"簡単な肯定文・否定文・疑問文（だれ・なに・どこ・いくつ）を作り、持っているもの、したいこと、できることを言えます。","ko":"간단한 평서문, 부정문, 의문문(누구, 무엇, 어디, 몇)을 만들고, 가진 것, 하고 싶은 것, 할 수 있는 것을 말할 수 있어요."}}],"talk":[{"ex":"你好！你叫什么名字？","why":{"en":"These are the first things people will ask you, and the short replies that answer them: “{ex}”","fr":"Voici les premières questions qu'on vous posera, et les réponses courtes qui vont avec : « {ex} »","ja":"最初に聞かれることと、それに答える短い返事です。「{ex}」","ko":"가장 먼저 듣게 될 질문과, 거기에 답하는 짧은 대답이에요. “{ex}”"},"can":{"en":"Understand and answer simple lines when you meet someone, talk about family, time and dates, eat out and go shopping.","fr":"Comprendre et répondre à des phrases simples pour faire connaissance, parler de la famille, de l'heure et des dates, au restaurant et en faisant des achats.","ja":"初対面のあいさつ、家族、時間と日付、レストラン、買い物で、簡単な言葉を聞き取って答えられます。","ko":"처음 만났을 때, 가족, 시간과 날짜, 식당, 쇼핑에서 간단한 말을 알아듣고 대답할 수 있어요."}},{"ex":"请问，书店在哪儿？","why":{"en":"One polite 请问 opens almost any question to a stranger: “{ex}”","fr":"Un 请问 poli suffit pour poser presque n'importe quelle question à un inconnu : « {ex} »","ja":"知らない人に何かを聞くときは、丁寧な 请问 ひとつで始められます。「{ex}」","ko":"모르는 사람에게 뭔가 물을 땐 공손한 请问 하나로 시작하면 돼요. “{ex}”"},"can":{"en":"Understand and answer simple lines when you ask the way, at school, about the weather, on the phone and when you make plans with a friend.","fr":"Comprendre et répondre à des phrases simples pour demander votre chemin, à l'école, sur la météo, au téléphone et pour donner rendez-vous à un ami.","ja":"道をたずねるとき、学校、天気、電話、友だちとの約束で、簡単な言葉を聞き取って答えられます。","ko":"길을 물을 때, 학교, 날씨, 전화, 친구와 약속할 때 간단한 말을 알아듣고 대답할 수 있어요."}}],"typing":[{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}}],"reading":[{"ex":"你家有几口人？","why":{"en":"A real conversation or text doesn't stop after one sentence. These six short texts use only HSK 1 words, so you can follow a whole story: “{ex}”","fr":"Une vraie conversation ou un vrai texte ne s'arrête pas après une phrase. Ces six textes courts n'utilisent que des mots du HSK 1 : vous pouvez suivre toute l'histoire. « {ex} »","ja":"本物の会話や文章は一文では終わりません。この6つの短い文章は HSK 1 の単語だけで書かれているので、話の最後までついていけます。「{ex}」","ko":"진짜 대화나 글은 한 문장으로 끝나지 않아요. 이 짧은 글 여섯 편은 HSK 1 단어만 써서, 이야기를 끝까지 따라갈 수 있어요. “{ex}”"},"can":{"en":"Read or listen to a short text about family, shopping, plans, health or a school day written with HSK 1 words, and answer questions about who, what, where and when.","fr":"Lire ou écouter un court texte en mots du HSK 1 sur la famille, les courses, les projets, la santé ou une journée d'école, et répondre aux questions qui, quoi, où et quand.","ja":"HSK 1 の単語で書かれた、家族・買い物・予定・体調・学校の一日についての短い文章を読んだり聞いたりして、だれ・何・どこ・いつの質問に答えられます。","ko":"HSK 1 단어로 쓴 가족, 쇼핑, 계획, 건강, 학교생활에 관한 짧은 글을 읽거나 듣고, 누가·무엇을·어디서·언제 질문에 답할 수 있어요."}}]},
    'zh-hsk2': {"grammar":[{"ex":"今天比昨天冷。","why":{"en":"Comparing, giving reasons and saying what you have done fill much of everyday talk: “{ex}”","fr":"Comparer, donner des raisons et dire ce qu'on a déjà fait : c'est une grande partie des conversations de tous les jours. « {ex} »","ja":"比べる、理由を言う、経験を話す。これだけで日常会話の多くをカバーできます。「{ex}」","ko":"비교하고, 이유를 말하고, 해 본 일을 말하기. 일상 대화의 상당 부분이 이거예요. “{ex}”"},"can":{"en":"Compare things (比), give reasons (因为…所以…), say what you have done before (过) and how well something is done (得).","fr":"Comparer (比), donner une raison (因为…所以…), dire ce que vous avez déjà fait (过) et comment une chose est faite (得).","ja":"物を比べ（比）、理由を言い（因为…所以…）、したことがあること（过）や、どのくらい上手にするか（得）を言えます。","ko":"비교하고(比), 이유를 말하고(因为…所以…), 해 본 일(过)과 얼마나 잘하는지(得)를 말할 수 있어요."}},{"ex":"你是什么时候来的？","why":{"en":"To ask when, where or how something happened, Chinese wraps it in 是…的: “{ex}”","fr":"Pour demander quand, où ou comment une chose s'est passée, le chinois l'encadre de 是…的 : « {ex} »","ja":"いつ・どこで・どうやって起きたかを聞くとき、中国語は 是…的 で包みます。「{ex}」","ko":"언제, 어디서, 어떻게 일어난 일인지 물을 때 중국어는 是…的로 감싸요. “{ex}”"},"can":{"en":"Ask when, where and how something happened, say how often and in what order, and whether you can or can't manage something (听得懂 / 听不懂).","fr":"Demander quand, où et comment une chose s'est passée, dire à quelle fréquence et dans quel ordre, et si vous y arrivez ou non (听得懂 / 听不懂).","ja":"いつ・どこで・どうやって起きたかを聞き、頻度や順番、できるかできないか（听得懂／听不懂）を言えます。","ko":"언제, 어디서, 어떻게 일어났는지 묻고, 얼마나 자주, 어떤 순서로, 할 수 있는지 없는지(听得懂 / 听不懂)를 말할 수 있어요."}}],"talk":[{"ex":"去机场坐地铁还是打车？","why":{"en":"With 还是 you offer a choice, and the reply says which and why: “{ex}”","fr":"Avec 还是, on propose un choix, et la réponse dit lequel et pourquoi : « {ex} »","ja":"还是 で選択肢を示すと、返事でどちらか、なぜかを答えます。「{ex}」","ko":"还是로 선택지를 내밀면, 대답에서 어느 쪽인지, 왜인지를 말해요. “{ex}”"},"can":{"en":"Understand and answer common lines when getting around, at the doctor's, about hobbies, at a hotel and on birthdays.","fr":"Comprendre et répondre à des phrases courantes dans les transports, chez le médecin, sur les loisirs, à l'hôtel et pour un anniversaire.","ja":"移動、病院、趣味、ホテル、誕生日で、よく使う言葉を聞き取って答えられます。","ko":"이동할 때, 병원, 취미, 호텔, 생일에 자주 쓰는 말을 알아듣고 대답할 수 있어요."}},{"ex":"你看见我的手机了吗？","why":{"en":"Everyday life at home and at work runs on short questions like this: “{ex}”","fr":"La vie de tous les jours, à la maison comme au travail, tient dans des questions courtes comme celle-ci : « {ex} »","ja":"家や職場の毎日は、こんな短い質問でできています。「{ex}」","ko":"집과 회사의 일상은 이런 짧은 질문으로 돌아가요. “{ex}”"},"can":{"en":"Understand and answer common lines at home, at the office, about travel plans and sport, and at a café.","fr":"Comprendre et répondre à des phrases courantes à la maison, au bureau, sur les projets de voyage et le sport, et au café.","ja":"家、職場、旅行の計画、スポーツ、カフェで、よく使う言葉を聞き取って答えられます。","ko":"집, 회사, 여행 계획, 운동, 카페에서 자주 쓰는 말을 알아듣고 대답할 수 있어요."}}],"typing":[{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}}],"reading":[{"ex":"王小月是跟谁一起去的？","why":{"en":"Real texts tell a story across several sentences. These six short texts use only HSK 1–2 words: a first trip, being ill, a birthday, sport, a new colleague, an afternoon at a café. “{ex}”","fr":"Un vrai texte raconte une histoire en plusieurs phrases. Ces six textes courts n'emploient que des mots du HSK 1–2 : un premier voyage, une maladie, un anniversaire, le sport, un nouveau collègue, un après-midi au café. « {ex} »","ja":"本物の文章は、いくつもの文で話を進めます。この6つの短い文章は HSK 1–2 の単語だけで書かれています。初めての旅行、病気、誕生日、スポーツ、新しい同僚、カフェでの午後。「{ex}」","ko":"진짜 글은 여러 문장에 걸쳐 이야기를 이어 가요. 이 짧은 글 여섯 편은 HSK 1–2 단어만 써요. 첫 여행, 병, 생일, 운동, 새 동료, 카페에서의 오후. “{ex}”"},"can":{"en":"Read or listen to a short text written with HSK 1–2 words about travel, health, family, sport or work, and answer questions about what happened, when and why.","fr":"Lire ou écouter un court texte en mots du HSK 1–2 sur les voyages, la santé, la famille, le sport ou le travail, et répondre aux questions sur ce qui s'est passé, quand et pourquoi.","ja":"HSK 1–2 の単語で書かれた、旅行・健康・家族・スポーツ・仕事についての短い文章を読んだり聞いたりして、何が・いつ・なぜ起きたかの質問に答えられます。","ko":"HSK 1–2 단어로 쓴 여행, 건강, 가족, 운동, 일에 관한 짧은 글을 읽거나 듣고, 무슨 일이 언제 왜 있었는지 질문에 답할 수 있어요."}}]},
    'zh-hsk3': {"grammar":[{"ex":"请把门关上。","why":{"en":"把 and 被 are the patterns learners put off longest, yet you hear them every day: “{ex}”","fr":"把 et 被 sont les structures que l'on repousse le plus longtemps, pourtant on les entend tous les jours : « {ex} »","ja":"把 と 被 は学習者が後回しにしがちな文型ですが、毎日のように耳にします。「{ex}」","ko":"把와 被는 학습자가 가장 오래 미루는 문형이지만, 매일 들려요. “{ex}”"},"can":{"en":"Say what you do to something (把) and what happened to someone (被), and link ideas with if, only if, not only… but also, and apart from.","fr":"Dire ce que vous faites à une chose (把) et ce qui est arrivé à quelqu'un (被), et relier vos idées : si, seulement si, non seulement… mais aussi, à part.","ja":"物に何をするか（把）、だれが何をされたか（被）を言い、「もし」「〜さえすれば」「〜だけでなく」「〜以外」で考えをつなげます。","ko":"무엇을 어떻게 하는지(把), 누가 무엇을 당했는지(被) 말하고, '만약', '~해야만', '~뿐만 아니라', '~외에'로 생각을 이을 수 있어요."}},{"ex":"天气越来越冷了。","why":{"en":"Change, timing and attitude live in small words such as 越来越, 其实 and 突然: “{ex}”","fr":"Le changement, le moment et l'attitude tiennent dans de petits mots comme 越来越, 其实 et 突然 : « {ex} »","ja":"変化、タイミング、気持ちは 越来越・其实・突然 のような小さな言葉に表れます。「{ex}」","ko":"변화, 때, 말하는 사람의 태도는 越来越, 其实, 突然 같은 작은 말에 담겨요. “{ex}”"},"can":{"en":"Describe how things change, say when something happened (just now, suddenly, until), and give an example or what you have heard (比如, 听说).","fr":"Décrire un changement, dire quand une chose s'est passée (tout à l'heure, soudain, jusqu'à), et donner un exemple ou ce que vous avez entendu dire (比如, 听说).","ja":"変化を言い表し、いつ起きたか（さっき・突然・〜まで）を言い、例や聞いた話（比如・听说）を伝えられます。","ko":"변화를 말하고, 언제 일어났는지(방금, 갑자기, ~까지) 말하고, 예나 들은 이야기(比如, 听说)를 전할 수 있어요."}}],"talk":[{"ex":"我想换一些人民币。","why":{"en":"Banks, airports and repairs: the errands where a misunderstanding costs time or money. “{ex}”","fr":"Banque, aéroport, réparations : les démarches où un malentendu coûte du temps ou de l'argent. « {ex} »","ja":"銀行、空港、修理。誤解すると時間やお金を失う用事ばかりです。「{ex}」","ko":"은행, 공항, 수리. 잘못 알아들으면 시간이나 돈을 잃는 일들이에요. “{ex}”"},"can":{"en":"Understand and answer common lines at the bank, when moving house, at the library, when getting something fixed and at the airport.","fr":"Comprendre et répondre à des phrases courantes à la banque, lors d'un déménagement, à la bibliothèque, pour une réparation et à l'aéroport.","ja":"銀行、引っ越し、図書館、修理、空港で、よく使う言葉を聞き取って答えられます。","ko":"은행, 이사, 도서관, 수리, 공항에서 자주 쓰는 말을 알아듣고 대답할 수 있어요."}},{"ex":"您好，我是新搬来的，住在三楼。","why":{"en":"Neighbours, health and exams: the small talk of daily life, from the first hello: “{ex}”","fr":"Voisins, santé, examens : les petites conversations du quotidien, dès le premier bonjour. « {ex} »","ja":"近所づきあい、健康、試験。最初のあいさつから始まる、日々のちょっとした会話です。「{ex}」","ko":"이웃, 건강, 시험. 첫인사부터 시작되는 일상의 소소한 대화예요. “{ex}”"},"can":{"en":"Understand and answer common lines with neighbours, about cooking, health, exams and studying, and phones and the internet.","fr":"Comprendre et répondre à des phrases courantes avec les voisins, sur la cuisine, la santé, les examens et les études, et le téléphone et Internet.","ja":"近所の人との会話、料理、健康、試験と勉強、スマホとインターネットについて、よく使う言葉を聞き取って答えられます。","ko":"이웃과의 대화, 요리, 건강, 시험과 공부, 휴대폰과 인터넷에 대해 자주 쓰는 말을 알아듣고 대답할 수 있어요."}}],"typing":[{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}}]},
    'zh-hsk4': {"grammar":[{"ex":"他忙得连饭都没吃。","why":{"en":"At HSK 4, sentences start to carry emphasis and contrast: “{ex}”","fr":"Au HSK 4, les phrases commencent à porter l'insistance et le contraste : « {ex} »","ja":"HSK 4 から、文が強調や対比を表すようになります。「{ex}」","ko":"HSK 4부터 문장에 강조와 대비가 실려요. “{ex}”"},"can":{"en":"Stress a point (连…都…, 甚至), concede something (即使, 尽管, 无论), and say what you had to do or nearly did (不得不, 差点儿).","fr":"Insister sur un point (连…都…, 甚至), faire une concession (即使, 尽管, 无论), et dire ce que vous avez dû faire ou failli faire (不得不, 差点儿).","ja":"強調し（连…都…・甚至）、譲歩し（即使・尽管・无论）、仕方なくしたことや、もう少しでそうなったこと（不得不・差点儿）を言えます。","ko":"강조하고(连…都…, 甚至), 양보하고(即使, 尽管, 无论), 어쩔 수 없이 한 일이나 하마터면 그럴 뻔한 일(不得不, 差点儿)을 말할 수 있어요."}},{"ex":"要是明天下雨，我们就不去了。","why":{"en":"Linking words turn single sentences into a line of thought: if, first, however, therefore. “{ex}”","fr":"Les mots de liaison transforment des phrases isolées en raisonnement : si, d'abord, cependant, donc. « {ex} »","ja":"つなぎの言葉で、ばらばらの文が一つの話になります。「もし」「まず」「しかし」「だから」。「{ex}」","ko":"연결어가 있으면 따로 놀던 문장이 하나의 이야기가 돼요. '만약', '먼저', '그러나', '그래서'. “{ex}”"},"can":{"en":"Put what you say in order (首先, 另外, 然而, 因此), compare (A 不如 B), and say how sure you are (肯定, 也许, 估计).","fr":"Organiser ce que vous dites (首先, 另外, 然而, 因此), comparer (A 不如 B), et dire à quel point vous êtes sûr (肯定, 也许, 估计).","ja":"話を順序立て（首先・另外・然而・因此）、比べ（A 不如 B）、どのくらい確かか（肯定・也许・估计）を言えます。","ko":"말을 순서 있게 정리하고(首先, 另外, 然而, 因此), 비교하고(A 不如 B), 얼마나 확실한지(肯定, 也许, 估计) 말할 수 있어요."}}],"talk":[{"ex":"请你简单介绍一下自己。","why":{"en":"Interviews, flats and complaints: the conversations where you need to explain yourself clearly. “{ex}”","fr":"Entretiens, logement, réclamations : les conversations où il faut s'expliquer clairement. « {ex} »","ja":"面接、部屋探し、苦情。自分のことをはっきり説明しなければならない場面です。「{ex}」","ko":"면접, 집 구하기, 불만 제기. 내 입장을 분명히 설명해야 하는 대화예요. “{ex}”"},"can":{"en":"Understand and answer common lines in a job interview, when renting a flat, returning something or complaining, in meetings, and when apologising or clearing up a misunderstanding.","fr":"Comprendre et répondre à des phrases courantes en entretien d'embauche, pour louer un logement, rendre un article ou se plaindre, en réunion, et pour s'excuser ou dissiper un malentendu.","ja":"面接、部屋探し、返品や苦情、会議、謝罪や誤解を解く場面で、よく使う言葉を聞き取って答えられます。","ko":"면접, 집 구하기, 반품이나 불만, 회의, 사과하거나 오해를 풀 때 자주 쓰는 말을 알아듣고 대답할 수 있어요."}},{"ex":"现在很多超市不提供塑料袋了。","why":{"en":"At this level, conversations move from errands to opinions: “{ex}”","fr":"À ce niveau, la conversation passe des démarches aux opinions : « {ex} »","ja":"このレベルでは、会話が用事から意見へと移ります。「{ex}」","ko":"이 수준에선 대화가 볼일에서 의견으로 넘어가요. “{ex}”"},"can":{"en":"Understand and answer common lines about the environment, relationships and technology in daily life, when changing a booking and when giving advice.","fr":"Comprendre et répondre à des phrases courantes sur l'environnement, les relations et la technologie au quotidien, pour modifier une réservation et pour donner un conseil.","ja":"環境、人間関係、身近なテクノロジー、予約の変更、アドバイスについて、よく使う言葉を聞き取って答えられます。","ko":"환경, 인간관계, 일상 속 기술, 예약 변경, 조언에 대해 자주 쓰는 말을 알아듣고 대답할 수 있어요."}}],"typing":[{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}}]},
    'zh-hsk5': {"grammar":[{"ex":"与其在家等，不如出去找。","why":{"en":"Formal Chinese weighs choices and reasons in fixed pairs of words: “{ex}”","fr":"Le chinois soutenu pèse les choix et les raisons avec des paires de mots fixes : « {ex} »","ja":"かたい中国語では、選択や理由を決まった組み合わせで表します。「{ex}」","ko":"격식 있는 중국어는 선택과 이유를 정해진 짝으로 말해요. “{ex}”"},"can":{"en":"Weigh options (宁可, 与其…不如), give reasons and results (之所以…是因为, 从而), and set conditions (万一, 除非…否则).","fr":"Peser des options (宁可, 与其…不如), donner causes et conséquences (之所以…是因为, 从而), et poser des conditions (万一, 除非…否则).","ja":"選択肢を比べ（宁可・与其…不如）、理由と結果を言い（之所以…是因为・从而）、条件をつけられます（万一・除非…否则）。","ko":"선택지를 따지고(宁可, 与其…不如), 이유와 결과를 말하고(之所以…是因为, 从而), 조건을 걸 수 있어요(万一, 除非…否则)."}},{"ex":"一旦出了问题，就马上告诉我。","why":{"en":"Reports, news and work emails rely on these words for cause, timing and sources: “{ex}”","fr":"Rapports, actualités et e-mails de travail s'appuient sur ces mots pour la cause, le moment et la source : « {ex} »","ja":"レポートやニュース、仕事のメールは、原因・タイミング・情報源をこうした言葉で表します。「{ex}」","ko":"보고서, 뉴스, 업무 메일은 원인, 시점, 출처를 이런 말로 나타내요. “{ex}”"},"can":{"en":"Talk about cause and effect (导致, 使得, 意味着), timing (一旦, 立刻, 自从, 至今) and where information comes from (据说).","fr":"Parler de cause et d'effet (导致, 使得, 意味着), de moment (一旦, 立刻, 自从, 至今) et de la source d'une information (据说).","ja":"原因と結果（导致・使得・意味着）、タイミング（一旦・立刻・自从・至今）、情報の出どころ（据说）を言えます。","ko":"원인과 결과(导致, 使得, 意味着), 시점(一旦, 立刻, 自从, 至今), 정보의 출처(据说)를 말할 수 있어요."}}],"talk":[{"ex":"你们的价格比别家高了不少。","why":{"en":"At work, a good answer turns an objection into an argument: “{ex}”","fr":"Au travail, une bonne réponse transforme une objection en argument : « {ex} »","ja":"仕事では、うまい返事が相手の反論を説得材料に変えます。「{ex}」","ko":"일할 땐 좋은 대답 하나가 상대의 반론을 설득의 기회로 바꿔요. “{ex}”"},"can":{"en":"Understand and answer common lines in business talks, customer service, projects and deadlines, insurance and paperwork, and career moves.","fr":"Comprendre et répondre à des phrases courantes en négociation, au service client, sur les projets et les délais, les assurances et les formalités, et les changements de carrière.","ja":"商談、顧客対応、プロジェクトと締め切り、保険や手続き、転職について、よく使う言葉を聞き取って答えられます。","ko":"비즈니스 협상, 고객 응대, 프로젝트와 마감, 보험과 서류, 이직에 대해 자주 쓰는 말을 알아듣고 대답할 수 있어요."}},{"ex":"孩子不爱写作业，怎么办？","why":{"en":"Family, money and the news: topics where people ask for your view, not just facts. “{ex}”","fr":"Famille, argent, actualité : des sujets où l'on vous demande votre avis, pas seulement des faits. « {ex} »","ja":"家族、お金、ニュース。事実だけでなく、あなたの考えを聞かれる話題です。「{ex}」","ko":"가족, 돈, 뉴스. 사실만이 아니라 내 생각을 묻는 주제들이에요. “{ex}”"},"can":{"en":"Understand and answer common lines about raising children, the news, cultural differences, managing money and sorting out conflicts.","fr":"Comprendre et répondre à des phrases courantes sur l'éducation des enfants, l'actualité, les différences culturelles, la gestion de l'argent et la résolution des conflits.","ja":"子育て、ニュース、文化の違い、お金の管理、もめごとの解決について、よく使う言葉を聞き取って答えられます。","ko":"육아, 뉴스, 문화 차이, 돈 관리, 갈등 해결에 대해 자주 쓰는 말을 알아듣고 대답할 수 있어요."}}],"typing":[{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}}]},
    'zh-hsk6': {"grammar":[{"ex":"钱固然重要，但健康更重要。","why":{"en":"Formal Chinese often grants a point before it disagrees: “{ex}” These patterns appear mostly in writing and formal speech.","fr":"Le chinois soutenu concède souvent avant de contredire : « {ex} » Ces structures se trouvent surtout à l'écrit et dans les discours.","ja":"かたい中国語は、まず相手の言い分を認めてから反論します。「{ex}」 こうした文型は主に書き言葉や改まった場で使われます。","ko":"격식 있는 중국어는 먼저 인정하고 나서 반박해요. “{ex}” 이런 문형은 주로 글이나 격식 있는 말에서 써요."},"can":{"en":"Grant a point and then disagree (固然…但), draw a conclusion (由此可见), and understand the rhetorical questions of formal Chinese (岂不, 何尝).","fr":"Concéder puis contredire (固然…但), tirer une conclusion (由此可见), et comprendre les questions rhétoriques du chinois soutenu (岂不, 何尝).","ja":"一度認めてから反論し（固然…但）、結論を導き（由此可见）、かたい中国語の反語（岂不・何尝）がわかります。","ko":"인정한 뒤 반박하고(固然…但), 결론을 내리고(由此可见), 격식 있는 중국어의 반어 의문(岂不, 何尝)을 이해할 수 있어요."}},{"ex":"他明明知道，却说不知道。","why":{"en":"Much of what people feel sits in small spoken words: “{ex}”","fr":"Une bonne part de ce que l'on ressent tient dans de petits mots de l'oral : « {ex} »","ja":"気持ちの多くは、話し言葉の小さな一語に表れます。「{ex}」","ko":"사람의 감정은 입말의 작은 한마디에 담기곤 해요. “{ex}”"},"can":{"en":"Hear the attitude in spoken words such as 明明, 干脆, 算了 and 无所谓, and use formal verbs such as 给予, 遭到 and 试图.","fr":"Entendre l'attitude dans des mots de l'oral comme 明明, 干脆, 算了 et 无所谓, et employer des verbes soutenus comme 给予, 遭到 et 试图.","ja":"明明・干脆・算了・无所谓 のような話し言葉に込められた気持ちがわかり、给予・遭到・试图 のようなかたい動詞が使えます。","ko":"明明, 干脆, 算了, 无所谓 같은 입말에 담긴 태도를 알아듣고, 给予, 遭到, 试图 같은 격식 있는 동사를 쓸 수 있어요."}}],"talk":[{"ex":"竞争对手突然降价，我们要不要跟进？","why":{"en":"At the top level, the right reply weighs options and keeps the tone: “{ex}”","fr":"Au plus haut niveau, la bonne réponse pèse les options et garde le ton juste : « {ex} »","ja":"最上級では、選択肢を比べながら、言い方にも気を配った返事が求められます。「{ex}」","ko":"최고급에선 선택지를 따지면서 말투까지 챙긴 대답이 필요해요. “{ex}”"},"can":{"en":"Understand and answer common lines about business strategy, public issues, handling a crisis and academic exchange, and say things tactfully.","fr":"Comprendre et répondre à des phrases courantes sur la stratégie d'entreprise, les questions de société, la gestion de crise et les échanges universitaires, et dire les choses avec tact.","ja":"経営戦略、社会問題、危機対応、学術交流について、よく使う言葉を聞き取って答え、角を立てずに言えます。","ko":"경영 전략, 사회 문제, 위기 대응, 학술 교류에 대해 자주 쓰는 말을 알아듣고 대답하며, 기분 상하지 않게 말할 수 있어요."}},{"ex":"这部电影的结尾你看懂了吗？","why":{"en":"Art, medicine and the law: conversations where precise words matter. “{ex}”","fr":"Art, médecine, droit : des conversations où le mot précis compte. « {ex} »","ja":"芸術、医療、法律。正確な言葉が大切な会話です。「{ex}」","ko":"예술, 의료, 법률. 정확한 말이 중요한 대화예요. “{ex}”"},"can":{"en":"Understand and answer common lines about the arts, at a medical consultation, about legal matters, life choices and a changing society.","fr":"Comprendre et répondre à des phrases courantes sur l'art, lors d'une consultation médicale, sur les questions juridiques, les choix de vie et une société qui change.","ja":"芸術、診察、法律の問題、人生の選択、変わりゆく社会について、よく使う言葉を聞き取って答えられます。","ko":"예술, 진료, 법률 문제, 인생의 선택, 변하는 사회에 대해 자주 쓰는 말을 알아듣고 대답할 수 있어요."}}],"typing":[{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}},{"ex":"你好","why":{"en":"On phones, computers and the HSK computer test, Chinese is written by typing pinyin and picking the characters: {ex} is typed nihao. Knowing a word's pinyin by heart is what lets you write it.","fr":"Sur un téléphone, un ordinateur ou au HSK sur ordinateur, on écrit le chinois en tapant le pinyin puis en choisissant les caractères : {ex} se tape nihao. Connaître le pinyin d'un mot par cœur, c'est pouvoir l'écrire.","ja":"スマホやパソコン、HSK のコンピューター試験では、ピンインを打って漢字を選んで中国語を書きます。{ex} は nihao と打ちます。ピンインを覚えていれば、その言葉が書けるということです。","ko":"휴대폰, 컴퓨터, HSK 컴퓨터 시험에서는 병음을 치고 한자를 골라 중국어를 써요. {ex}는 nihao로 쳐요. 단어의 병음을 외우고 있으면 그 단어를 쓸 수 있다는 뜻이에요."},"can":{"en":"Type the pinyin of every word in this part from memory, the way you would on a phone.","fr":"Taper de mémoire le pinyin de chaque mot de cette partie, comme sur un téléphone.","ja":"このパートの単語すべてのピンインを、スマホと同じように何も見ずに入力できます。","ko":"이 파트의 모든 단어의 병음을 휴대폰에서처럼 보지 않고 입력할 수 있어요."}}]},
    'zh-chengyu': {"idioms":[{"ex":"一举两得","why":{"en":"Chengyu pack a whole idea into four characters, and people use them in speech, writing and the news: “{ex}” (kill two birds with one stone).","fr":"Les chengyu tiennent une idée entière en quatre caractères, et on les emploie à l'oral, à l'écrit et dans la presse : « {ex} » (faire d'une pierre deux coups).","ja":"成語は四文字に一つの考えを詰め込んだもので、会話でも文章でもニュースでも使われます。「{ex}」（一挙両得）","ko":"성어는 네 글자에 생각 하나를 통째로 담은 말로, 대화, 글, 뉴스에서 두루 써요. “{ex}”(일거양득)"},"can":{"en":"Recognise 50 common idioms about effort, study and success, and know what each one means.","fr":"Reconnaître 50 chengyu courants sur l'effort, l'étude et la réussite, et savoir ce que chacun veut dire.","ja":"努力・学び・成功についてのよく使う成語50個を見て、意味がわかります。","ko":"노력, 공부, 성공에 관한 자주 쓰는 성어 50개를 알아보고 뜻을 알 수 있어요."}},{"ex":"卧虎藏龙","why":{"en":"A chengyu can sum up a person or a relationship in four characters: “{ex}” (hidden talents, literally a crouching tiger and a hidden dragon).","fr":"Un chengyu peut résumer une personne ou une relation en quatre caractères : « {ex} » (des talents cachés, littéralement tigre tapi, dragon caché).","ja":"成語は人や人間関係を四文字で言い表せます。「{ex}」（隠れた逸材。文字どおりには、伏せた虎と潜む竜）","ko":"성어는 사람이나 관계를 네 글자로 요약해요. “{ex}”(숨은 인재. 글자 그대로는 엎드린 호랑이와 숨은 용)"},"can":{"en":"Recognise 50 common idioms about people, feelings and relationships, and know what each one means.","fr":"Reconnaître 50 chengyu courants sur les gens, les sentiments et les relations, et savoir ce que chacun veut dire.","ja":"人・気持ち・人間関係についてのよく使う成語50個を見て、意味がわかります。","ko":"사람, 감정, 관계에 관한 자주 쓰는 성어 50개를 알아보고 뜻을 알 수 있어요."}},{"ex":"自相矛盾","why":{"en":"Many chengyu carry a short old story: “{ex}” comes from a man who sold a spear that could pierce anything and a shield nothing could pierce.","fr":"Beaucoup de chengyu portent une vieille histoire : « {ex} » vient d'un homme qui vendait une lance capable de tout percer et un bouclier que rien ne perçait.","ja":"多くの成語には短い昔話があります。「{ex}」は、何でも突き通す矛と、何にも突き通されない盾を売った男の話から来ています。","ko":"많은 성어에는 짧은 옛이야기가 담겨 있어요. “{ex}”는 무엇이든 뚫는 창과 무엇도 못 뚫는 방패를 함께 판 사람의 이야기에서 나왔어요."},"can":{"en":"Recognise 50 common idioms about situations and wisdom, and know what each one means.","fr":"Reconnaître 50 chengyu courants sur les situations et la sagesse, et savoir ce que chacun veut dire.","ja":"状況と知恵についてのよく使う成語50個を見て、意味がわかります。","ko":"상황과 지혜에 관한 자주 쓰는 성어 50개를 알아보고 뜻을 알 수 있어요."}}],"phrases":[{"ex":"百闻不如一见","why":{"en":"Everyday speech is full of sayings and slang that exam word lists leave out: “{ex}” (seeing is believing).","fr":"La langue de tous les jours regorge de dictons et d'argot absents des listes d'examen : « {ex} » (il faut le voir pour le croire).","ja":"日常の会話は、試験の単語リストにない、ことわざや口語であふれています。「{ex}」（百聞は一見にしかず）","ko":"일상 대화에는 시험 단어 목록에 없는 속담과 구어가 가득해요. “{ex}”(백문이 불여일견)"},"can":{"en":"Understand 50 everyday sayings and slang words, such as 靠谱, 吐槽 and 炒鱿鱼.","fr":"Comprendre 50 dictons et mots d'argot du quotidien, comme 靠谱, 吐槽 et 炒鱿鱼.","ja":"靠谱・吐槽・炒鱿鱼 など、日常のことわざや口語50個の意味がわかります。","ko":"靠谱, 吐槽, 炒鱿鱼 같은 일상 속담과 구어 50개의 뜻을 알 수 있어요."}}]},
    'zh-spoken': {"expressions":[{"ex":"没事儿","why":{"en":"Native speakers react with short set phrases, and most of them are not in exam word lists: “{ex}” (no worries).","fr":"Les natifs réagissent avec de courtes expressions toutes faites, et la plupart ne figurent pas dans les listes d'examen : « {ex} » (pas de souci).","ja":"ネイティブは短い決まり文句で反応しますが、その多くは試験の単語リストにありません。「{ex}」（大丈夫、気にしないで）","ko":"원어민은 짧은 관용 표현으로 반응하는데, 대부분 시험 단어 목록에 없어요. “{ex}”(괜찮아, 별일 아니야)"},"can":{"en":"Understand 50 common spoken reactions, from praise and surprise to teasing and brushing something off.","fr":"Comprendre 50 réactions courantes de l'oral, des compliments et de la surprise aux taquineries et aux refus.","ja":"ほめる、驚く、からかう、受け流すなど、よく使う話し言葉の反応50個の意味がわかります。","ko":"칭찬, 놀람, 놀림, 대충 넘기기까지, 자주 쓰는 입말 반응 50개의 뜻을 알 수 있어요."}}],"address":[{"ex":"表哥 / 堂哥","why":{"en":"How you address someone shows respect and closeness, and family words depend on which side a relative is on: “{ex}” are both an older male cousin.","fr":"La façon d'appeler quelqu'un marque le respect et la proximité, et les mots de la famille dépendent du côté du parent : « {ex} » désignent tous deux un cousin plus âgé.","ja":"呼び方で敬意や親しさが伝わり、親族の呼び名は父方か母方かで変わります。「{ex}」はどちらも年上の男のいとこです。","ko":"부르는 말로 존중과 친밀함이 드러나고, 친척 호칭은 어느 쪽 친척인지에 따라 달라요. “{ex}”는 둘 다 손위 남자 사촌이에요."},"can":{"en":"Understand how people are addressed in shops, at work and among friends, and name relatives and in-laws on both sides.","fr":"Comprendre comment on s'adresse aux gens dans les commerces, au travail et entre amis, et nommer les membres de la famille et de la belle-famille des deux côtés.","ja":"店や職場、友だちの間での呼び方がわかり、父方・母方の親族や義理の家族を正しく呼び分けられます。","ko":"가게, 직장, 친구 사이에서 어떻게 부르는지 알고, 양쪽 친척과 사돈·처가·시댁 식구를 구별해 부를 수 있어요."}}],"screen":[{"ex":"剧透","why":{"en":"Chinese dramas and the comments around them have their own words: “{ex}” (spoiler).","fr":"Les séries chinoises et les commentaires qui les accompagnent ont leur propre vocabulaire : « {ex} » (spoiler).","ja":"中国ドラマとそのコメント欄には、独自の言葉があります。「{ex}」（ネタバレ）","ko":"중국 드라마와 그 댓글에는 그들만의 말이 있어요. “{ex}”(스포일러)"},"can":{"en":"Understand 50 words used when people talk about dramas and films, from 剧透 to 大结局, and the stock characters of costume and romance dramas.","fr":"Comprendre 50 mots employés pour parler de séries et de films, de 剧透 à 大结局, et les personnages types des séries historiques et romantiques.","ja":"剧透 から 大结局 まで、ドラマや映画の話でよく使う言葉50個と、時代劇や恋愛ドラマのお決まりのキャラクターがわかります。","ko":"剧透부터 大结局까지 드라마와 영화 이야기에 쓰는 말 50개와, 사극과 로맨스 드라마의 단골 캐릭터를 알 수 있어요."}}]},
  };
  // END PART_GOALS
  // Each part has a short name saying what is in it: PART_TITLES[level][kind][i], unless titles are given
  // A part may also carry a goal: { why, can } (why it is worth learning, what you can do after it)
  // Every level lists its parts in the same order (the course template): script and sounds, words, grammar,
  // conversation, example sentences, reading, typing; kinds not listed keep their own order after these
  const KIND_ORDER = ['tones', 'initials', 'finals', 'sounds', 'spelling', 'hiraganaPlus', 'katakana', 'katakanaPlus', 'batchim',
    'words', 'grammar', 'talk', 'examples', 'reading', 'typing'];
  const kindRank = k => (KIND_ORDER.includes(k) ? KIND_ORDER.indexOf(k) : KIND_ORDER.length);
  function makeParts(app, level, counts, titles = PART_TITLES[level], goals = PART_GOALS[level]) {
    return Object.entries(counts).sort((a, b) => kindRank(a[0]) - kindRank(b[0])).flatMap(([kind, sizes]) => sizes.map((total, i) => ({
      kind,
      n: i + 1,
      title: (titles && titles[kind] && titles[kind][i]) || null,
      goal: (goals && goals[kind] && goals[kind][i]) || null,
      total,
      storageKey: `${level}-${kind}-${i + 1}-v1`,
      href: `${app}?set=${level}-${kind}-${i + 1}`
    })));
  }

  // Language of each course glyph, so serif fonts are matched per script
  const GLYPH_LANG = { japanese: 'ja', chinese: 'zh-Hans', korean: 'ko', english: 'en', french: 'fr', spanish: 'es' };

  const COURSES = [
    {
      id: 'japanese',
      paused: true, // off the home page and the arcade for now; its pages, progress and review keep working
      glyph: 'あ',
      glyphClass: 'glyph-ja',
      color: '#d9452b',
      name: { en: 'Japanese', fr: 'Japonais', 'zh-Hans': '日语', ja: '日本語', ko: '일본어' },
      goal: { en: 'From the first kana to the art of the unsaid', fr: 'Du premier kana à l’art du non-dit', 'zh-Hans': '从第一个假名，到言外之意的艺术', ja: 'はじめの一文字から、行間を読む日本語へ', ko: '첫 가나에서, 말하지 않아도 통하는 일본어까지' },
      steps: [
        {
          id: 'kana', href: 'japanese/kana/',
          parts: [{ kind: 'hiragana', n: 1, total: 55, storageKey: 'hiragana-studio-v1', href: 'hiragana/' }],
          soon: ['hiraganaPlus', 'katakana', 'katakanaPlus'],
          name: { en: 'Hiragana and katakana', fr: 'Hiragana et katakana', 'zh-Hans': '平假名和片假名', ja: 'ひらがな・カタカナ', ko: '히라가나와 가타카나' },
          desc: { en: 'The two kana scripts and their sounds', fr: 'Les deux syllabaires et leurs sons', 'zh-Hans': '两套假名及其发音', ja: '二つのかなとその音', ko: '두 가지 가나와 그 소리' }
        },
        {
          id: 'jlpt-n5',
          soon: ['words', 'kanji', 'grammar', 'talk', 'examples', 'reading'],
          name: { en: 'JLPT N5', fr: 'JLPT N5', 'zh-Hans': 'JLPT N5', ja: 'JLPT N5', ko: 'JLPT N5' },
          desc: { en: 'Beginner · greetings, numbers, shopping, family', fr: 'Débutant · salutations, nombres, achats, famille', 'zh-Hans': '入门 · 问候、数字、购物、家人', ja: '入門 · あいさつ、数字、買い物、家族', ko: '입문 · 인사, 숫자, 쇼핑, 가족' }
        },
        {
          id: 'jlpt-n4',
          soon: ['words', 'kanji', 'grammar', 'talk', 'examples', 'reading'],
          name: { en: 'JLPT N4', fr: 'JLPT N4', 'zh-Hans': 'JLPT N4', ja: 'JLPT N4', ko: 'JLPT N4' },
          desc: { en: 'Elementary · the past, plans, transport, health', fr: 'Élémentaire · le passé, les projets, les transports, la santé', 'zh-Hans': '初级 · 过去、计划、交通、健康', ja: '初級 · 過去、予定、交通、健康', ko: '초급 · 지난 일, 계획, 교통, 건강' }
        },
        {
          id: 'jlpt-n3',
          soon: ['words', 'kanji', 'grammar', 'talk', 'examples', 'reading'],
          name: { en: 'JLPT N3', fr: 'JLPT N3', 'zh-Hans': 'JLPT N3', ja: 'JLPT N3', ko: 'JLPT N3' },
          desc: { en: 'Intermediate · opinions, work and study, travel', fr: 'Intermédiaire · opinions, travail et études, voyages', 'zh-Hans': '中级 · 观点、工作与学习、旅行', ja: '中級 · 意見、仕事と勉強、旅行', ko: '중급 · 의견, 일과 공부, 여행' }
        },
        {
          id: 'jlpt-n2',
          soon: ['words', 'kanji', 'grammar', 'talk', 'examples', 'reading'],
          name: { en: 'JLPT N2', fr: 'JLPT N2', 'zh-Hans': 'JLPT N2', ja: 'JLPT N2', ko: 'JLPT N2' },
          desc: { en: 'Upper intermediate · news, society, formal speech', fr: 'Intermédiaire avancé · actualité, société, registre soutenu', 'zh-Hans': '中高级 · 新闻、社会、正式表达', ja: '中上級 · ニュース、社会、改まった表現', ko: '중상급 · 뉴스, 사회, 격식 있는 표현' }
        },
        {
          id: 'jlpt-n1',
          soon: ['words', 'kanji', 'grammar', 'talk', 'examples', 'reading'],
          name: { en: 'JLPT N1', fr: 'JLPT N1', 'zh-Hans': 'JLPT N1', ja: 'JLPT N1', ko: 'JLPT N1' },
          desc: { en: 'Advanced · debate, abstract topics, long texts', fr: 'Avancé · débats, sujets abstraits, textes longs', 'zh-Hans': '高级 · 辩论、抽象话题、长文', ja: '上級 · 議論、抽象的な話題、長文', ko: '고급 · 토론, 추상적 주제, 긴 글' }
        },
        {
          id: 'ja-idioms',
          soon: ['fourchar', 'sayings'],
          name: { en: 'Idioms and sayings', fr: 'Expressions et proverbes', 'zh-Hans': '成语和谚语', ja: '四字熟語・ことわざ', ko: '사자성어·속담' },
          desc: { en: 'What native speakers say without thinking', fr: 'Ce que les natifs disent sans y penser', 'zh-Hans': '母语者脱口而出的说法', ja: 'ネイティブが自然に口にする表現', ko: '원어민이 입에 붙이고 사는 말' }
        },
        {
          id: 'ja-spoken',
          soon: ['expressions', 'address', 'screen'],
          name: { en: 'Everyday and screen', fr: 'Quotidien et écrans', 'zh-Hans': '日常与影视', ja: '日常とドラマ', ko: '일상과 드라마' },
          desc: { en: 'Talk the way people really talk, on screen and off', fr: 'Parler comme on parle vraiment, à l’écran comme ailleurs', 'zh-Hans': '像真实生活和影视剧里那样说话', ja: 'ドラマでも日常でも、本当に使われる話し方', ko: '드라마 속에서도, 현실에서도 진짜 쓰는 말' }
        },
        {
          id: 'ja-work',
          soon: ['emails', 'meetings', 'calls'],
          name: { en: 'At work', fr: 'Au travail', 'zh-Hans': '职场', ja: '仕事で', ko: '직장에서' },
          desc: { en: 'The words that get things done at work', fr: 'Les mots qui font avancer le travail', 'zh-Hans': '让工作顺利推进的表达', ja: '仕事を前に進める言葉', ko: '일이 술술 풀리는 직장의 말' }
        }
      ]
    },
    {
      id: 'chinese',
      glyph: '中',
      glyphClass: 'glyph-zh',
      color: '#0f8b6c',
      name: { en: 'Chinese', fr: 'Chinois', 'zh-Hans': '中文', ja: '中国語', ko: '중국어' },
      goal: { en: 'From four tones to the poetry between the lines', fr: 'Des quatre tons à la poésie entre les lignes', 'zh-Hans': '从四个声调，到字里行间的诗意', ja: '四つの声調から、行間に息づく詩情へ', ko: '네 개의 성조에서, 글자 사이에 숨은 시까지' },
      steps: [
        {
          id: 'pinyin', href: 'chinese/pinyin/',
          parts: makeParts('chinese/study/', 'zh-pinyin', { tones: [45], initials: [23], finals: [38] }),
          // Each part opens on a short lesson (chinese/study/lessons.js); the level page lists what it covers
          lessons: {
            tones: { cards: 10, topics: { en: 'Pitch chart · four tones and the light tone · where the mark goes · tones that change', fr: 'Schéma des hauteurs · quatre tons et ton léger · place du signe · tons qui changent', 'zh-Hans': '音高图 · 四个声调和轻声 · 标调位置 · 变调', ja: '声の高さの図・4つの声調と軽声・記号の位置・変わる声調', ko: '음높이 그림 · 1~4성과 경성 · 부호 위치 · 바뀌는 성조' } },
            initials: { cards: 8, topics: { en: 'The puff of air (b/p) · j q x · curled tongue zh ch sh r · z c s · the buzzing i', fr: 'Le souffle (b/p) · j q x · langue retroussée zh ch sh r · z c s · le i qui bourdonne', 'zh-Hans': '送气与不送气 (b/p) · j q x · 卷舌音 zh ch sh r · z c s · 舌尖元音 i', ja: '息の強さ (b/p)・j q x・そり舌 zh ch sh r・z c s・「イ」と読まない i', ko: '바람 세기 (b/p) · j q x · 혀를 마는 zh ch sh r · z c s · "이"가 아닌 i' } },
            finals: { cards: 6, topics: { en: 'Six vowels and ü · ai ei ao ou · -n or -ng · spelling shortcuts · the faces of e', fr: 'Six voyelles et ü · ai ei ao ou · -n ou -ng · raccourcis d’écriture · les visages du e', 'zh-Hans': '六个单元音和 ü · ai ei ao ou · 前鼻音与后鼻音 · 拼写省略 · e 的不同读音', ja: '6つの母音と ü・ai ei ao ou・-n と -ng・綴りの省略・e のいろいろな音', ko: '단모음과 ü · ai ei ao ou · -n과 -ng · 줄여 쓰는 규칙 · e의 여러 소리' } }
          },
          name: { en: 'Pinyin and tones', fr: 'Pinyin et tons', 'zh-Hans': '拼音和声调', ja: 'ピンインと声調', ko: '병음과 성조' },
          desc: { en: 'Sounds and the four tones', fr: 'Les sons et les quatre tons', 'zh-Hans': '声母、韵母和四个声调', ja: '音と4つの声調', ko: '소리와 네 가지 성조' }
        },
        {
          id: 'hsk1', href: 'chinese/hsk1/',
          parts: makeParts('chinese/study/', 'zh-hsk1', { words: [51, 50, 50, 48, 50, 45], grammar: [48], examples: [51, 50, 50, 48, 50, 45], talk: [30, 30], typing: [51, 50, 50, 48, 50, 45], reading: [24] }),
          name: { en: 'HSK 1', fr: 'HSK 1', 'zh-Hans': 'HSK 1级', ja: 'HSK 1級', ko: 'HSK 1급' },
          desc: { en: 'Beginner · greetings, numbers, shopping, family', fr: 'Débutant · salutations, nombres, achats, famille', 'zh-Hans': '入门 · 问候、数字、购物、家人', ja: '入門 · あいさつ、数字、買い物、家族', ko: '입문 · 인사, 숫자, 쇼핑, 가족' }
        },
        {
          id: 'hsk2', href: 'chinese/hsk2/',
          soon: ['examples'],
          parts: makeParts('chinese/study/', 'zh-hsk2', { words: [55, 66, 63, 13], grammar: [32, 49], talk: [30, 30], typing: [55, 66, 63, 13], reading: [24] }),
          name: { en: 'HSK 2', fr: 'HSK 2', 'zh-Hans': 'HSK 2级', ja: 'HSK 2級', ko: 'HSK 2급' },
          desc: { en: 'Elementary · the past, plans, transport, health', fr: 'Élémentaire · le passé, les projets, les transports, la santé', 'zh-Hans': '初级 · 过去、计划、交通、健康', ja: '初級 · 過去、予定、交通、健康', ko: '초급 · 지난 일, 계획, 교통, 건강' }
        },
        {
          id: 'hsk3', href: 'chinese/hsk3/',
          soon: ['examples', 'reading'],
          parts: makeParts('chinese/study/', 'zh-hsk3', { words: [64, 56, 41, 48, 62, 59, 66, 64, 27], grammar: [33, 50], talk: [30, 30], typing: [64, 56, 41, 48, 62, 59, 66, 64, 27] }),
          name: { en: 'HSK 3', fr: 'HSK 3', 'zh-Hans': 'HSK 3级', ja: 'HSK 3級', ko: 'HSK 3급' },
          desc: { en: 'Intermediate · opinions, work and study, travel', fr: 'Intermédiaire · opinions, travail et études, voyages', 'zh-Hans': '中级 · 观点、工作与学习、旅行', ja: '中級 · 意見、仕事と勉強、旅行', ko: '중급 · 의견, 일과 공부, 여행' }
        },
        {
          id: 'hsk4', href: 'chinese/hsk4/',
          soon: ['examples', 'reading'],
          parts: makeParts('chinese/study/', 'zh-hsk4', { words: [34, 40, 45, 37, 37, 36, 34, 38, 33, 32, 40, 62, 56, 55, 43, 25, 64, 62, 62, 24, 61, 52], grammar: [31, 45], talk: [30, 30], typing: [34, 40, 45, 37, 37, 36, 34, 38, 33, 32, 40, 62, 56, 55, 43, 25, 64, 62, 62, 24, 61, 52] }),
          name: { en: 'HSK 4', fr: 'HSK 4', 'zh-Hans': 'HSK 4级', ja: 'HSK 4級', ko: 'HSK 4급' },
          desc: { en: 'Intermediate · news, society, formal speech', fr: 'Intermédiaire · actualité, société, registre soutenu', 'zh-Hans': '中级 · 新闻、社会、正式表达', ja: '中級 · ニュース、社会、改まった表現', ko: '중급 · 뉴스, 사회, 격식 있는 표현' }
        },
        {
          id: 'hsk5', href: 'chinese/hsk5/',
          soon: ['examples', 'reading'],
          parts: makeParts('chinese/study/', 'zh-hsk5', { words: [51, 40, 39, 35, 37, 52, 60, 35, 34, 55, 33, 33, 62, 36, 36, 31, 33, 32, 52, 50, 42, 30, 32, 31, 52, 51, 25, 46, 51, 64, 58, 57, 65, 37, 36, 34], grammar: [30, 41], talk: [30, 30], typing: [51, 40, 39, 35, 37, 52, 60, 35, 34, 55, 33, 33, 62, 36, 36, 31, 33, 32, 52, 50, 42, 30, 32, 31, 52, 51, 25, 46, 51, 64, 58, 57, 65, 37, 36, 34] }),
          name: { en: 'HSK 5', fr: 'HSK 5', 'zh-Hans': 'HSK 5级', ja: 'HSK 5級', ko: 'HSK 5급' },
          desc: { en: 'Upper intermediate · debate, abstract topics, long texts', fr: 'Intermédiaire avancé · débats, sujets abstraits, textes longs', 'zh-Hans': '中高级 · 辩论、抽象话题、长文', ja: '中上級 · 議論、抽象的な話題、長文', ko: '중상급 · 토론, 추상적 주제, 긴 글' }
        },
        {
          id: 'hsk6', href: 'chinese/hsk6/',
          soon: ['examples', 'reading'],
          parts: makeParts('chinese/study/', 'zh-hsk6', { words: [49, 51, 51, 44, 35, 49, 54, 56, 50, 36, 35, 47, 47, 40, 40, 38, 37, 37, 36, 42, 33, 32, 39, 53, 37, 37, 50, 50, 66, 33, 33, 34, 46, 45, 45, 13, 40, 39, 58, 27], grammar: [30, 37], talk: [30, 30], typing: [49, 51, 51, 44, 35, 49, 54, 56, 50, 36, 35, 47, 47, 40, 40, 38, 37, 37, 36, 42, 33, 32, 39, 53, 37, 37, 50, 50, 66, 33, 33, 34, 46, 45, 45, 13, 40, 39, 58, 27] }),
          name: { en: 'HSK 6', fr: 'HSK 6', 'zh-Hans': 'HSK 6级', ja: 'HSK 6級', ko: 'HSK 6급' },
          desc: { en: 'Upper intermediate · nuance, academic and professional texts, literature', fr: 'Intermédiaire avancé · nuances, textes universitaires et professionnels, littérature', 'zh-Hans': '中高级 · 细微差别、学术与专业文章、文学', ja: '中上級 · ニュアンス、学術・専門の文章、文学', ko: '중상급 · 뉘앙스, 학술·전문 글, 문학' }
        },
        {
          id: 'hsk7-9',
          soon: ['words', 'grammar', 'talk', 'examples', 'reading'],
          name: { en: 'HSK 7–9', fr: 'HSK 7–9', 'zh-Hans': 'HSK 7–9级', ja: 'HSK 7–9級', ko: 'HSK 7–9급' },
          desc: { en: 'Advanced · about 5,600 words and 150 grammar points', fr: 'Avancé · environ 5 600 mots et 150 points de grammaire', 'zh-Hans': '高级 · 约 5600 个词和 150 个语法点', ja: '上級 · 約5,600語と文法150項目', ko: '고급 · 단어 약 5,600개, 문법 약 150개' }
        },
        {
          id: 'chengyu', href: 'chinese/chengyu/',
          parts: makeParts('chinese/study/', 'zh-chengyu', { idioms: [50, 50, 50], phrases: [50] }),
          name: { en: 'Idioms and sayings', fr: 'Expressions et dictons', 'zh-Hans': '成语和俗语', ja: '成語とことわざ', ko: '성어와 속담' },
          desc: { en: '150 chengyu, 50 sayings and slang', fr: '150 chengyu, 50 dictons et mots d\'argot', 'zh-Hans': '150个成语，50个俗语和口语', ja: '成語150、ことわざと口語50', ko: '성어 150개, 속담과 구어 50개' }
        },
        {
          id: 'zh-spoken', href: 'chinese/spoken/',
          parts: makeParts('chinese/study/', 'zh-spoken', { expressions: [50], address: [50], screen: [50] }),
          name: { en: 'Everyday and screen', fr: 'Quotidien et écrans', 'zh-Hans': '日常与影视', ja: '日常とドラマ', ko: '일상과 드라마' },
          desc: { en: 'Talk the way people really talk, on screen and off', fr: 'Parler comme on parle vraiment, à l’écran comme ailleurs', 'zh-Hans': '像真实生活和影视剧里那样说话', ja: 'ドラマでも日常でも、本当に使われる話し方', ko: '드라마 속에서도, 현실에서도 진짜 쓰는 말' }
        },
        {
          id: 'zh-work',
          soon: ['emails', 'meetings', 'calls'],
          name: { en: 'At work', fr: 'Au travail', 'zh-Hans': '职场', ja: '仕事で', ko: '직장에서' },
          desc: { en: 'The words that get things done at work', fr: 'Les mots qui font avancer le travail', 'zh-Hans': '让工作顺利推进的表达', ja: '仕事を前に進める言葉', ko: '일이 술술 풀리는 직장의 말' }
        }
      ]
    },
    {
      id: 'korean',
      glyph: '한',
      glyphClass: 'glyph-ko',
      color: '#2f5bd3',
      name: { en: 'Korean', fr: 'Coréen', 'zh-Hans': '韩语', ja: '韓国語', ko: '한국어' },
      goal: { en: 'An alphabet for a morning, a language for a lifetime', fr: 'Un alphabet en une matinée, une langue pour la vie', 'zh-Hans': '一个上午学会的字母，一生相伴的语言', ja: '半日で覚える文字、一生付き合える言葉', ko: '한나절에 익히는 글자, 평생 함께할 언어' },
      steps: [
        {
          id: 'hangul', href: 'korean/hangul/',
          // Letters and syllables in Hangul Studio; final consonants in the sentences app (sentences/src/ko-hangul.txt)
          parts: [{ kind: 'jamo', n: 1, total: 54, storageKey: 'hangul-studio-v1', href: 'hangul/' },
            ...makeParts('sentences/', 'ko-hangul', SENT_PARTS['ko-hangul'].sizes, SENT_PARTS['ko-hangul'].titles, SENT_PARTS['ko-hangul'].goals)],
          name: { en: 'Hangul', fr: 'Hangul', 'zh-Hans': '韩文字母', ja: 'ハングル', ko: '한글' },
          desc: { en: 'Every letter, the syllables they build and final consonants', fr: 'Toutes les lettres, les syllabes et les consonnes finales', 'zh-Hans': '全部字母、音节和收音', ja: 'すべての字母、音節、パッチム', ko: '모든 자모, 음절, 받침' }
        },
        {
          id: 'topik1', href: 'korean/topik1/',
          // The sentences app teaches it: sentences/src/ko-topik1.txt (with -reading and -lessons)
          parts: makeParts('sentences/', 'ko-topik1', SENT_PARTS['ko-topik1'].sizes, SENT_PARTS['ko-topik1'].titles, SENT_PARTS['ko-topik1'].goals),
          name: { en: 'TOPIK 1', fr: 'TOPIK 1', 'zh-Hans': 'TOPIK 1级', ja: 'TOPIK 1級', ko: 'TOPIK 1급' },
          desc: { en: 'Beginner · greetings, numbers, shopping, family', fr: 'Débutant · salutations, nombres, achats, famille', 'zh-Hans': '入门 · 问候、数字、购物、家人', ja: '入門 · あいさつ、数字、買い物、家族', ko: '입문 · 인사, 숫자, 쇼핑, 가족' }
        },
        {
          id: 'topik2',
          soon: ['words', 'grammar', 'talk', 'examples', 'reading'],
          name: { en: 'TOPIK 2', fr: 'TOPIK 2', 'zh-Hans': 'TOPIK 2级', ja: 'TOPIK 2級', ko: 'TOPIK 2급' },
          desc: { en: 'Elementary · the past, plans, transport, health', fr: 'Élémentaire · le passé, les projets, les transports, la santé', 'zh-Hans': '初级 · 过去、计划、交通、健康', ja: '初級 · 過去、予定、交通、健康', ko: '초급 · 지난 일, 계획, 교통, 건강' }
        },
        {
          id: 'topik3',
          soon: ['words', 'grammar', 'talk', 'examples', 'reading'],
          name: { en: 'TOPIK 3', fr: 'TOPIK 3', 'zh-Hans': 'TOPIK 3级', ja: 'TOPIK 3級', ko: 'TOPIK 3급' },
          desc: { en: 'Intermediate · opinions, work and study, travel', fr: 'Intermédiaire · opinions, travail et études, voyages', 'zh-Hans': '中级 · 观点、工作与学习、旅行', ja: '中級 · 意見、仕事と勉強、旅行', ko: '중급 · 의견, 일과 공부, 여행' }
        },
        {
          id: 'topik4',
          soon: ['words', 'grammar', 'talk', 'examples', 'reading'],
          name: { en: 'TOPIK 4', fr: 'TOPIK 4', 'zh-Hans': 'TOPIK 4级', ja: 'TOPIK 4級', ko: 'TOPIK 4급' },
          desc: { en: 'Upper intermediate · news, society, formal speech', fr: 'Intermédiaire avancé · actualité, société, registre soutenu', 'zh-Hans': '中高级 · 新闻、社会、正式表达', ja: '中上級 · ニュース、社会、改まった表現', ko: '중상급 · 뉴스, 사회, 격식 있는 표현' }
        },
        {
          id: 'topik5',
          soon: ['words', 'grammar', 'talk', 'examples', 'reading'],
          name: { en: 'TOPIK 5', fr: 'TOPIK 5', 'zh-Hans': 'TOPIK 5级', ja: 'TOPIK 5級', ko: 'TOPIK 5급' },
          desc: { en: 'Advanced · debate, abstract topics, long texts', fr: 'Avancé · débats, sujets abstraits, textes longs', 'zh-Hans': '高级 · 辩论、抽象话题、长文', ja: '上級 · 議論、抽象的な話題、長文', ko: '고급 · 토론, 추상적 주제, 긴 글' }
        },
        {
          id: 'topik6',
          soon: ['words', 'grammar', 'talk', 'examples', 'reading'],
          name: { en: 'TOPIK 6', fr: 'TOPIK 6', 'zh-Hans': 'TOPIK 6级', ja: 'TOPIK 6級', ko: 'TOPIK 6급' },
          desc: { en: 'Advanced · nuance, academic and professional texts, literature', fr: 'Avancé · nuances, textes universitaires et professionnels, littérature', 'zh-Hans': '高级 · 细微差别、学术与专业文章、文学', ja: '上級 · ニュアンス、学術・専門の文章、文学', ko: '고급 · 뉘앙스, 학술·전문 글, 문학' }
        },
        {
          id: 'ko-idioms',
          soon: ['fourchar', 'sayings'],
          name: { en: 'Idioms and sayings', fr: 'Expressions et proverbes', 'zh-Hans': '成语和谚语', ja: '四字熟語・ことわざ', ko: '사자성어·속담' },
          desc: { en: 'What native speakers say without thinking', fr: 'Ce que les natifs disent sans y penser', 'zh-Hans': '母语者脱口而出的说法', ja: 'ネイティブが自然に口にする表現', ko: '원어민이 입에 붙이고 사는 말' }
        },
        {
          id: 'ko-spoken',
          soon: ['expressions', 'address', 'screen'],
          name: { en: 'Everyday and screen', fr: 'Quotidien et écrans', 'zh-Hans': '日常与影视', ja: '日常とドラマ', ko: '일상과 드라마' },
          desc: { en: 'Talk the way people really talk, on screen and off', fr: 'Parler comme on parle vraiment, à l’écran comme ailleurs', 'zh-Hans': '像真实生活和影视剧里那样说话', ja: 'ドラマでも日常でも、本当に使われる話し方', ko: '드라마 속에서도, 현실에서도 진짜 쓰는 말' }
        },
        {
          id: 'ko-work',
          soon: ['emails', 'meetings', 'calls'],
          name: { en: 'At work', fr: 'Au travail', 'zh-Hans': '职场', ja: '仕事で', ko: '직장에서' },
          desc: { en: 'The words that get things done at work', fr: 'Les mots qui font avancer le travail', 'zh-Hans': '让工作顺利推进的表达', ja: '仕事を前に進める言葉', ko: '일이 술술 풀리는 직장의 말' }
        }
      ]
    },
    {
      id: 'english',
      noArcade: true, // the arcade plays words and characters; English has no packs there yet
      glyph: 'Aa',
      glyphClass: 'glyph-latin',
      color: '#6d4bd8',
      name: { en: 'English', fr: 'Anglais', 'zh-Hans': '英语', ja: '英語', ko: '영어' },
      goal: { en: 'The language the world meets in, from hello to the perfect phrase', fr: 'La langue où le monde se retrouve, du premier bonjour à la phrase juste', 'zh-Hans': '世界相遇的语言，从一声问候到恰到好处的一句话', ja: '世界が出会う言葉。最初のあいさつから、ぴたりと決まる一文まで', ko: '세상이 만나는 언어, 첫인사부터 꼭 맞는 한 문장까지' },
      steps: [
        {
          id: 'en-sounds', href: 'english/sounds/',
          parts: makeParts('sentences/', 'en-sounds', SENT_PARTS['en-sounds'].sizes, SENT_PARTS['en-sounds'].titles, SENT_PARTS['en-sounds'].goals),
          name: { en: 'Sounds and spelling', fr: 'Sons et orthographe', 'zh-Hans': '发音与拼写', ja: '発音とつづり', ko: '발음과 철자' },
          desc: { en: 'Hear it, say it, spell it', fr: 'L’entendre, le dire, l’écrire', 'zh-Hans': '听得出、说得出、写得对', ja: '聞いて、言って、つづる', ko: '듣고, 말하고, 쓰기' }
        },
        {
          id: 'en-a1', href: 'english/a1/',
          parts: makeParts('sentences/', 'en-a1', SENT_PARTS['en-a1'].sizes, SENT_PARTS['en-a1'].titles, SENT_PARTS['en-a1'].goals),
          name: { en: 'A1', fr: 'A1', 'zh-Hans': 'A1', ja: 'A1', ko: 'A1' },
          desc: { en: 'Beginner · greetings, numbers, shopping, family', fr: 'Débutant · salutations, nombres, achats, famille', 'zh-Hans': '入门 · 问候、数字、购物、家人', ja: '入門 · あいさつ、数字、買い物、家族', ko: '입문 · 인사, 숫자, 쇼핑, 가족' }
        },
        {
          id: 'en-a2',
          soon: ['words', 'grammar', 'talk', 'examples', 'reading'],
          name: { en: 'A2', fr: 'A2', 'zh-Hans': 'A2', ja: 'A2', ko: 'A2' },
          desc: { en: 'Elementary · the past, plans, transport, health', fr: 'Élémentaire · le passé, les projets, les transports, la santé', 'zh-Hans': '初级 · 过去、计划、交通、健康', ja: '初級 · 過去、予定、交通、健康', ko: '초급 · 지난 일, 계획, 교통, 건강' }
        },
        {
          id: 'en-b1',
          soon: ['words', 'grammar', 'talk', 'examples', 'reading'],
          name: { en: 'B1', fr: 'B1', 'zh-Hans': 'B1', ja: 'B1', ko: 'B1' },
          desc: { en: 'Intermediate · opinions, work and study, travel', fr: 'Intermédiaire · opinions, travail et études, voyages', 'zh-Hans': '中级 · 观点、工作与学习、旅行', ja: '中級 · 意見、仕事と勉強、旅行', ko: '중급 · 의견, 일과 공부, 여행' }
        },
        {
          id: 'en-b2',
          soon: ['words', 'grammar', 'talk', 'examples', 'reading'],
          name: { en: 'B2', fr: 'B2', 'zh-Hans': 'B2', ja: 'B2', ko: 'B2' },
          desc: { en: 'Upper intermediate · news, society, formal speech', fr: 'Intermédiaire avancé · actualité, société, registre soutenu', 'zh-Hans': '中高级 · 新闻、社会、正式表达', ja: '中上級 · ニュース、社会、改まった表現', ko: '중상급 · 뉴스, 사회, 격식 있는 표현' }
        },
        {
          id: 'en-c1',
          soon: ['words', 'grammar', 'talk', 'examples', 'reading'],
          name: { en: 'C1', fr: 'C1', 'zh-Hans': 'C1', ja: 'C1', ko: 'C1' },
          desc: { en: 'Advanced · debate, abstract topics, long texts', fr: 'Avancé · débats, sujets abstraits, textes longs', 'zh-Hans': '高级 · 辩论、抽象话题、长文', ja: '上級 · 議論、抽象的な話題、長文', ko: '고급 · 토론, 추상적 주제, 긴 글' }
        },
        {
          id: 'en-c2', href: 'english/c2/',
          soon: ['words'],
          parts: makeParts('sentences/', 'en-c2', { grammar: [40, 40], examples: [40], talk: [30, 30], reading: [24] }, SENT_PARTS.c2.titles, SENT_PARTS.c2.goals),
          name: { en: 'C2', fr: 'C2', 'zh-Hans': 'C2', ja: 'C2', ko: 'C2' },
          desc: { en: 'Proficient · nuance, academic and professional texts, literature', fr: 'Maîtrise · nuances, textes universitaires et professionnels, littérature', 'zh-Hans': '精通 · 细微差别、学术与专业文章、文学', ja: '最上級 · ニュアンス、学術・専門の文章、文学', ko: '최고급 · 뉘앙스, 학술·전문 글, 문학' }
        },
        {
          id: 'en-idioms',
          soon: ['phrasal', 'idiomatic', 'sayings'],
          name: { en: 'Idioms and sayings', fr: 'Expressions et proverbes', 'zh-Hans': '惯用语和谚语', ja: '慣用句・ことわざ', ko: '관용 표현·속담' },
          desc: { en: 'What native speakers say without thinking', fr: 'Ce que les natifs disent sans y penser', 'zh-Hans': '母语者脱口而出的说法', ja: 'ネイティブが自然に口にする表現', ko: '원어민이 입에 붙이고 사는 말' }
        },
        {
          id: 'en-spoken',
          soon: ['expressions', 'address', 'screen'],
          name: { en: 'Everyday and screen', fr: 'Quotidien et écrans', 'zh-Hans': '日常与影视', ja: '日常とドラマ', ko: '일상과 드라마' },
          desc: { en: 'Talk the way people really talk, on screen and off', fr: 'Parler comme on parle vraiment, à l’écran comme ailleurs', 'zh-Hans': '像真实生活和影视剧里那样说话', ja: 'ドラマでも日常でも、本当に使われる話し方', ko: '드라마 속에서도, 현실에서도 진짜 쓰는 말' }
        },
        {
          id: 'en-work',
          soon: ['emails', 'meetings', 'calls'],
          name: { en: 'At work', fr: 'Au travail', 'zh-Hans': '职场', ja: '仕事で', ko: '직장에서' },
          desc: { en: 'The words that get things done at work', fr: 'Les mots qui font avancer le travail', 'zh-Hans': '让工作顺利推进的表达', ja: '仕事を前に進める言葉', ko: '일이 술술 풀리는 직장의 말' }
        }
      ]
    },
    {
      id: 'french',
      paused: true, // off the home page and the arcade for now; its pages, progress and review keep working
      glyph: 'Éé',
      glyphClass: 'glyph-latin',
      color: '#1f7a8c',
      name: { en: 'French', fr: 'Français', 'zh-Hans': '法语', ja: 'フランス語', ko: '프랑스어' },
      goal: { en: 'From your first bonjour to the well-turned phrase', fr: 'Du premier bonjour à l’élégance de la phrase bien tournée', 'zh-Hans': '从第一声 bonjour，到字斟句酌的优雅', ja: '最初の bonjour から、洗練された言い回しへ', ko: '첫 봉주르에서, 잘 다듬은 문장의 우아함까지' },
      steps: [
        {
          id: 'fr-sounds',
          soon: ['alphabet', 'sounds', 'spelling'],
          name: { en: 'Sounds and spelling', fr: 'Sons et orthographe', 'zh-Hans': '发音与拼写', ja: '発音とつづり', ko: '발음과 철자' },
          desc: { en: 'Hear it, say it, spell it', fr: 'L’entendre, le dire, l’écrire', 'zh-Hans': '听得出、说得出、写得对', ja: '聞いて、言って、つづる', ko: '듣고, 말하고, 쓰기' }
        },
        {
          id: 'fr-a1',
          soon: ['words', 'grammar', 'talk', 'examples', 'reading'],
          name: { en: 'A1', fr: 'A1', 'zh-Hans': 'A1', ja: 'A1', ko: 'A1' },
          desc: { en: 'Beginner · greetings, numbers, shopping, family', fr: 'Débutant · salutations, nombres, achats, famille', 'zh-Hans': '入门 · 问候、数字、购物、家人', ja: '入門 · あいさつ、数字、買い物、家族', ko: '입문 · 인사, 숫자, 쇼핑, 가족' }
        },
        {
          id: 'fr-a2',
          soon: ['words', 'grammar', 'talk', 'examples', 'reading'],
          name: { en: 'A2', fr: 'A2', 'zh-Hans': 'A2', ja: 'A2', ko: 'A2' },
          desc: { en: 'Elementary · the past, plans, transport, health', fr: 'Élémentaire · le passé, les projets, les transports, la santé', 'zh-Hans': '初级 · 过去、计划、交通、健康', ja: '初級 · 過去、予定、交通、健康', ko: '초급 · 지난 일, 계획, 교통, 건강' }
        },
        {
          id: 'fr-b1',
          soon: ['words', 'grammar', 'talk', 'examples', 'reading'],
          name: { en: 'B1', fr: 'B1', 'zh-Hans': 'B1', ja: 'B1', ko: 'B1' },
          desc: { en: 'Intermediate · opinions, work and study, travel', fr: 'Intermédiaire · opinions, travail et études, voyages', 'zh-Hans': '中级 · 观点、工作与学习、旅行', ja: '中級 · 意見、仕事と勉強、旅行', ko: '중급 · 의견, 일과 공부, 여행' }
        },
        {
          id: 'fr-b2',
          soon: ['words', 'grammar', 'talk', 'examples', 'reading'],
          name: { en: 'B2', fr: 'B2', 'zh-Hans': 'B2', ja: 'B2', ko: 'B2' },
          desc: { en: 'Upper intermediate · news, society, formal speech', fr: 'Intermédiaire avancé · actualité, société, registre soutenu', 'zh-Hans': '中高级 · 新闻、社会、正式表达', ja: '中上級 · ニュース、社会、改まった表現', ko: '중상급 · 뉴스, 사회, 격식 있는 표현' }
        },
        {
          id: 'fr-c1',
          soon: ['words', 'grammar', 'talk', 'examples', 'reading'],
          name: { en: 'C1', fr: 'C1', 'zh-Hans': 'C1', ja: 'C1', ko: 'C1' },
          desc: { en: 'Advanced · debate, abstract topics, long texts', fr: 'Avancé · débats, sujets abstraits, textes longs', 'zh-Hans': '高级 · 辩论、抽象话题、长文', ja: '上級 · 議論、抽象的な話題、長文', ko: '고급 · 토론, 추상적 주제, 긴 글' }
        },
        {
          id: 'fr-c2', href: 'french/c2/',
          soon: ['words'],
          parts: makeParts('sentences/', 'fr-c2', { grammar: [40, 40], examples: [40], talk: [30, 30], reading: [24] }, SENT_PARTS.c2.titles, SENT_PARTS.c2.goals),
          name: { en: 'C2', fr: 'C2', 'zh-Hans': 'C2', ja: 'C2', ko: 'C2' },
          desc: { en: 'Proficient · nuance, academic and professional texts, literature', fr: 'Maîtrise · nuances, textes universitaires et professionnels, littérature', 'zh-Hans': '精通 · 细微差别、学术与专业文章、文学', ja: '最上級 · ニュアンス、学術・専門の文章、文学', ko: '최고급 · 뉘앙스, 학술·전문 글, 문학' }
        },
        {
          id: 'fr-idioms',
          soon: ['idiomatic', 'sayings'],
          name: { en: 'Idioms and sayings', fr: 'Expressions et proverbes', 'zh-Hans': '惯用语和谚语', ja: '慣用句・ことわざ', ko: '관용 표현·속담' },
          desc: { en: 'What native speakers say without thinking', fr: 'Ce que les natifs disent sans y penser', 'zh-Hans': '母语者脱口而出的说法', ja: 'ネイティブが自然に口にする表現', ko: '원어민이 입에 붙이고 사는 말' }
        },
        {
          id: 'fr-spoken',
          soon: ['expressions', 'address', 'screen'],
          name: { en: 'Everyday and screen', fr: 'Quotidien et écrans', 'zh-Hans': '日常与影视', ja: '日常とドラマ', ko: '일상과 드라마' },
          desc: { en: 'Talk the way people really talk, on screen and off', fr: 'Parler comme on parle vraiment, à l’écran comme ailleurs', 'zh-Hans': '像真实生活和影视剧里那样说话', ja: 'ドラマでも日常でも、本当に使われる話し方', ko: '드라마 속에서도, 현실에서도 진짜 쓰는 말' }
        },
        {
          id: 'fr-work',
          soon: ['emails', 'meetings', 'calls'],
          name: { en: 'At work', fr: 'Au travail', 'zh-Hans': '职场', ja: '仕事で', ko: '직장에서' },
          desc: { en: 'The words that get things done at work', fr: 'Les mots qui font avancer le travail', 'zh-Hans': '让工作顺利推进的表达', ja: '仕事を前に進める言葉', ko: '일이 술술 풀리는 직장의 말' }
        }
      ]
    },
    {
      id: 'spanish',
      noArcade: true, // the arcade plays words and characters; Spanish has none there yet
      glyph: 'Ññ',
      glyphClass: 'glyph-latin',
      color: '#c2410c',
      name: { en: 'Spanish', fr: 'Espagnol', 'zh-Hans': '西班牙语', ja: 'スペイン語', ko: '스페인어' },
      goal: { en: 'From your first hola to talking with ease', fr: 'Du premier hola à la conversation facile', 'zh-Hans': '从第一声 hola，到自如地交谈', ja: '最初の hola から、気軽な会話まで', ko: '첫 hola부터 편안한 대화까지' },
      // Spain's Spanish (es-ES) is the base; Latin American words and usage are noted in the lessons
      steps: [
        {
          id: 'es-sounds', href: 'spanish/sounds/',
          // The sentences app teaches it as word parts: sentences/src/es-sounds.txt (with -lessons)
          parts: makeParts('sentences/', 'es-sounds', SENT_PARTS['es-sounds'].sizes, SENT_PARTS['es-sounds'].titles, SENT_PARTS['es-sounds'].goals),
          name: { en: 'Sounds and spelling', fr: 'Sons et orthographe', 'zh-Hans': '发音与拼写', ja: '発音とつづり', ko: '발음과 철자' },
          desc: { en: 'Hear it, say it, spell it', fr: 'L’entendre, le dire, l’écrire', 'zh-Hans': '听得出、说得出、写得对', ja: '聞いて、言って、つづる', ko: '듣고, 말하고, 쓰기' }
        },
        {
          id: 'es-a1', href: 'spanish/a1/',
          parts: makeParts('sentences/', 'es-a1', SENT_PARTS['es-a1'].sizes, SENT_PARTS['es-a1'].titles, SENT_PARTS['es-a1'].goals),
          name: { en: 'A1', fr: 'A1', 'zh-Hans': 'A1', ja: 'A1', ko: 'A1' },
          desc: { en: 'Beginner · greetings, numbers, shopping, family', fr: 'Débutant · salutations, nombres, achats, famille', 'zh-Hans': '入门 · 问候、数字、购物、家人', ja: '入門 · あいさつ、数字、買い物、家族', ko: '입문 · 인사, 숫자, 쇼핑, 가족' }
        },
        {
          id: 'es-a2',
          soon: ['words', 'grammar', 'talk', 'examples', 'reading'],
          name: { en: 'A2', fr: 'A2', 'zh-Hans': 'A2', ja: 'A2', ko: 'A2' },
          desc: { en: 'Elementary · the past, plans, transport, health', fr: 'Élémentaire · le passé, les projets, les transports, la santé', 'zh-Hans': '初级 · 过去、计划、交通、健康', ja: '初級 · 過去、予定、交通、健康', ko: '초급 · 과거, 계획, 교통, 건강' }
        },
        {
          id: 'es-b1',
          soon: ['words', 'grammar', 'talk', 'examples', 'reading'],
          name: { en: 'B1', fr: 'B1', 'zh-Hans': 'B1', ja: 'B1', ko: 'B1' },
          desc: { en: 'Intermediate · opinions, work and study, travel', fr: 'Intermédiaire · opinions, travail et études, voyages', 'zh-Hans': '中级 · 观点、工作与学习、旅行', ja: '中級 · 意見、仕事と勉強、旅行', ko: '중급 · 의견, 일과 공부, 여행' }
        },
        {
          id: 'es-b2',
          soon: ['words', 'grammar', 'talk', 'examples', 'reading'],
          name: { en: 'B2', fr: 'B2', 'zh-Hans': 'B2', ja: 'B2', ko: 'B2' },
          desc: { en: 'Upper intermediate · news, society, formal speech', fr: 'Intermédiaire avancé · actualité, société, registre soutenu', 'zh-Hans': '中高级 · 新闻、社会、正式表达', ja: '中上級 · ニュース、社会、改まった表現', ko: '중상급 · 뉴스, 사회, 격식 있는 말' }
        },
        {
          id: 'es-c1',
          soon: ['words', 'grammar', 'talk', 'examples', 'reading'],
          name: { en: 'C1', fr: 'C1', 'zh-Hans': 'C1', ja: 'C1', ko: 'C1' },
          desc: { en: 'Advanced · debate, abstract topics, long texts', fr: 'Avancé · débats, sujets abstraits, textes longs', 'zh-Hans': '高级 · 辩论、抽象话题、长文', ja: '上級 · 議論、抽象的な話題、長文', ko: '고급 · 토론, 추상적인 주제, 긴 글' }
        },
        {
          id: 'es-c2',
          soon: ['words', 'grammar', 'talk', 'examples', 'reading'],
          name: { en: 'C2', fr: 'C2', 'zh-Hans': 'C2', ja: 'C2', ko: 'C2' },
          desc: { en: 'Proficient · nuance, academic and professional texts, literature', fr: 'Maîtrise · nuances, textes universitaires et professionnels, littérature', 'zh-Hans': '精通 · 细微差别、学术与专业文章、文学', ja: '最上級 · ニュアンス、学術・専門の文章、文学', ko: '최고급 · 뉘앙스, 학술·전문 글, 문학' }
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

  const page = document.body.dataset.page;
  const root = document.body.dataset.root || '';
  const course = COURSES.find(c => c.id === document.body.dataset.course);

  function detectLang() {
    try {
      const stored = (localStorage.getItem(LANG_KEY) || '').replace(/^zh-Hant.*/, 'zh-Hans');
      if (stored && TEXT[stored]) return stored;
    } catch (e) {}
    for (const l of navigator.languages || [navigator.language || 'en']) {
      const x = l.toLowerCase();
      const id = x.startsWith('zh') ? 'zh-Hans' : x.split('-')[0];
      if (TEXT[id]) return id;
    }
    return 'en';
  }

  let lang = detectLang();
  const pick = field => field[lang] || field.en;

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
  const units = step => step.parts || (step.storageKey ? [step] : []);
  const allUnits = () => COURSES.flatMap(c => c.steps).flatMap(units);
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
    try {
      const best = JSON.parse(localStorage.getItem(ARCADE_BEST));
      if (best && typeof best === 'object' && Object.keys(best).length) data[ARCADE_BEST] = best;
    } catch (e) {}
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
    // Arcade records: keep the better of each (higher score, best rank, longest combo)
    if (data[ARCADE_BEST] && typeof data[ARCADE_BEST] === 'object') {
      try {
        const RANKS = ['F', 'D', 'C', 'B', 'A', 'S', 'SS', 'SSS'];
        const local = JSON.parse(localStorage.getItem(ARCADE_BEST)) || {};
        Object.entries(data[ARCADE_BEST]).forEach(([k, r]) => {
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
        localStorage.setItem(ARCADE_BEST, JSON.stringify(local));
      } catch (e) {}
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
    return { found, arcade };
  }

  function restoredMessage(found, arcade) {
    const T = TEXT[lang];
    const parts = found.map(([step, n]) => `${unitName(step)} ${n}`);
    if (arcade) parts.push(T.arcadeRecords(arcade));
    return T.restoredList(parts.join(' · '));
  }

  // Opening a backup link restores it after asking once
  function restoreFromLink() {
    if (page !== 'home' || !location.hash.startsWith('#restore=')) return;
    const link = location.hash;
    history.replaceState(null, '', location.pathname + location.search);
    if (!window.confirm(TEXT[lang].confirmRestore)) return;
    const { found, arcade, error } = restoreCode(link);
    backupMessage = error ? `${TEXT[lang].invalid} (${error})` : found.length || arcade ? restoredMessage(found, arcade) : TEXT[lang].emptyCode;
    backupOpen = true;
  }

  // iPhone and iPad in Safari (iPads may report as a Mac with touch), not when opened from the Home Screen
  const isIOS = (/iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1)) && !navigator.standalone;
  let backupMessage = '';
  let backupOpen = false;

  // Progress is read from each app's own saved data on this device
  function progressOf(step) {
    if (step.parts) {
      const done = step.parts.reduce((n, part) => n + progressOf(part).done, 0);
      return { done, total: step.total };
    }
    if (!step.storageKey) return null;
    let count = 0;
    try {
      const saved = JSON.parse(localStorage.getItem(step.storageKey)) || {};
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

  function topBar() {
    // Home: the logo mark alone (the page title says Toybox). Inner pages: a quiet back link named after
    // where it goes, without the logo
    const back = page === 'level'
      ? `<a class="home-link back-link" href="${root}${course.id}/">${ICON_BACK}<span>${pick(course.name)}</span></a>`
      : page === 'course'
      ? `<a class="home-link top-wordmark" href="${root}">${WORDMARK}</a>`
      : `<span class="home-link top-wordmark">${WORDMARK}</span>`;
    return `
      <header class="top">
        ${back}
        <span class="top-tools">
        <button type="button" class="cafe-btn" id="cafe-btn" aria-pressed="false" aria-label="Music"></button>
        <label class="lang">
          ${ICON_GLOBE}
          <select id="lang" aria-label="${TEXT[lang].language}">
            ${LANGS.map(l => `<option value="${l.id}" ${l.id === lang ? 'selected' : ''}>${l.name}</option>`).join('')}
          </select>
        </label>
        </span>
      </header>`;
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

  // ---------- Spaced review (shared/review.js, loaded after the first render) ----------
  // Every saved part of every course takes part, except sound drills; a new course needs nothing here
  const pendingReview = [];
  const NO_REVIEW_KINDS = ['tones', 'initials', 'finals'];
  const reviewUnits = c => c.steps.filter(s => s.href).flatMap(units).filter(u => u.storageKey && !NO_REVIEW_KINDS.includes(u.kind));
  const REVIEW_COURSE = {}; // part key -> course id
  COURSES.forEach(c => reviewUnits(c).forEach(u => { REVIEW_COURSE[u.storageKey] = c.id; }));
  const reviewParts = () => Object.keys(REVIEW_COURSE);
  const inCourse = cid => id => REVIEW_COURSE[id.slice(0, id.indexOf('|'))] === cid;
  function masteredOf(k) {
    try {
      const v = JSON.parse(localStorage.getItem(k));
      return v && Array.isArray(v.mastered) ? v.mastered.filter(x => typeof x === 'string') : [];
    } catch (e) { return []; }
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
    const parts = reviewParts();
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
      return `<a class="review-bar" href="${root}review/?course=${c.id}" style="${colorVars(zh)}">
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
    if (document.body && document.body.dataset.page === 'home') render();
  });
  window.addEventListener('appinstalled', () => { installPrompt = null; try { localStorage.setItem(INSTALL_KEY, '1'); } catch (e) {} if (document.body && document.body.dataset.page === 'home') render(); });
  function iosCard() {
    if (runningAsApp()) return '';
    if (!isIOS) return installCard();
    try { if (localStorage.getItem(IOS_KEY)) return ''; } catch (e) { return ''; }
    const T = TEXT[lang];
    return `<section class="ios-keep" aria-labelledby="ios-keep-title">
      <span class="ios-keep-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M8 7l4-4 4 4"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg></span>
      <span class="ios-keep-text"><b id="ios-keep-title">${T.iosKeepTitle}</b><span>${T.iosTip}</span><span class="ios-keep-how">${T.iosKeepHow}</span></span>
      <button type="button" class="intro-close" data-ios="close" aria-label="${T.introClose}">×</button>
    </section>`;
  }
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
      if (btn.dataset.intro === 'again') { introAgain = true; render(); const c = document.querySelector('.intro'); if (c) c.scrollIntoView({ block: 'center' }); return; }
      try { localStorage.setItem(INTRO_KEY, '1'); } catch (e) {}
      introAgain = false;
      const go = btn.dataset.intro === 'go';
      render();
      if (go) { const t = document.querySelector('.course-grid'); if (t) t.scrollIntoView({ block: 'start' }); }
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
    if (!R.ids().some(id => REVIEW_COURSE[id.slice(0, id.indexOf('|'))])) return '';
    const due = COURSES.map(c => [c, R.todayCount(inCourse(c.id), c.id)]).filter(([, n]) => n);
    const done = COURSES.filter(c => !due.some(([d]) => d === c) && R.doneToday(c.id));
    const tomorrow = COURSES.reduce((n, c) => n + R.tomorrowCount(inCourse(c.id), c.id), 0);
    const grad = R.distribution(id => !!REVIEW_COURSE[id.slice(0, id.indexOf('|'))])[R.GRADUATED];
    const mood = due.length ? 'due' : done.length ? 'done' : 'rest';
    const cheer = T.cheer[mood][R.today() % T.cheer[mood].length];
    const minutes = n => Math.max(1, Math.round((n * 8) / 60));
    return `<section class="review-card" aria-label="${T.reviewTitle}">
      ${head}
      ${due.length ? `<div class="review-pills">${due.map(([c, n]) => `<a class="review-pill" href="${root}review/?course=${c.id}" style="${colorVars(c)}" aria-label="${pick(c.name)}: ${T.reviewToday(n, minutes(n))}">${pick(c.name)} <b>${n}</b> <span aria-hidden="true">→</span></a>`).join('')}</div>` : ''}
      ${done.length ? `<p class="review-state">${ICON_CHECK} ${T.done} · ${done.map(c => pick(c.name)).join(', ')}</p>` : ''}
      ${!due.length && !done.length ? `<p class="review-state">${T.reviewNone}</p>` : ''}
      ${(extra => (extra.length ? `<p class="review-ahead">${due.length ? `${T.reviewEnough} ${T.reviewMax}` : T.reviewMax} · ${extra.map(([c, n]) => `<a href="${root}review/?course=${c.id}&amp;more=1" style="${colorVars(c)}">${pick(c.name)} ${n}</a>`).join(' · ')}</p>` : ''))(
        // When more is due than today's set (after a break, say), all of it may be done, 20 at a time;
        // dates are never moved forward
        COURSES.map(c => [c, R.moreCount(inCourse(c.id)), R.todayCount(inCourse(c.id), c.id)]).filter(([, max, n]) => max > n).map(([c, max]) => [c, max]))}
      <p class="review-foot">${[tomorrow ? T.reviewTomorrow(tomorrow) : '', grad ? T.reviewGrad(grad) : ''].filter(Boolean).join(' · ')}${tomorrow || grad ? ' — ' : ''}${cheer}</p>
    </section>`;
  }
  // A folded explanation of how the boxes move
  function reviewHow() {
    const T = TEXT[lang];
    return `<details class="review-how"><summary>${T.reviewHowTitle}</summary><ul>${T.reviewHow.map(x => `<li>${x}</li>`).join('')}</ul></details>`;
  }
  function reviewDist(c) {
    const R = window.ToyboxReview;
    if (!R) return '';
    const d = R.distribution(inCourse(c.id));
    const T = TEXT[lang], max = Math.max(...d.slice(1), 1);
    // Empty boxes are shown too, so the review is visible from the first visit
    const empty = !d.slice(1).some(Boolean);
    const name = i => (i === 8 ? T.gradLabel : T.boxLabel(i));
    return `<div class="review-dist" role="img" aria-label="${T.reviewBoxes}: ${d.slice(1).map((v, i) => `${name(i + 1)} ${v}`).join(', ')}">
      <span class="review-dist-title">${T.reviewBoxes}${(t => (t ? ` · ${T.reviewTomorrow(t)}` : ''))(R.tomorrowCount(inCourse(c.id), c.id))}</span>
      <span class="review-dist-bars" aria-hidden="true">${d.slice(1).map((v, i) => `<span class="${i === 7 ? 'g' : ''}" style="--i:${i};height:${v ? Math.max(8, Math.round((v / max) * 100)) : 4}%"></span>`).join('')}</span>
      <span class="review-dist-nums" aria-hidden="true">${d.slice(1).map((v, i) => `<span>${i === 7 ? '★' : i + 1}<b>${v}</b></span>`).join('')}</span>
      ${empty ? `<span class="review-dist-empty">${T.reviewEmptyBoxes}</span>` : ''}
    </div>${reviewHow()}`;
  }

  function renderHome() {
    const T = TEXT[lang];
    document.title = 'Toybox';
    return `
      ${topBar()}
      <main>
        <section class="hero">
          <h1 class="hero-title" lang="en">${BRAND_SVG}</h1>
        </section>
        ${iosCard()}
        ${introCard()}
        ${homeReview()}
        <div class="hero-row">
        <a class="arcade-card" href="${root}arcade/">
          <span class="arcade-title">${T.arcade}</span>
          <span class="arcade-sub">${T.arcadeSub}</span>
          <span class="arcade-cta">${T.arcadeGo} →</span>
        </a></div>
        <h2 class="section-title">${T.learn}</h2>
        <div class="course-grid">
          ${COURSES.filter(c => !c.paused).map(c => {
            const st = liveStats(c);
            return `
              <a class="course-card" href="${root}${c.id}/" style="${colorVars(c)}">
                <span class="tile ${c.glyphClass}" lang="${GLYPH_LANG[c.id] || 'en'}" aria-hidden="true">${c.glyph}</span>
                <span class="course-card-text">
                  <span class="course-card-title">${pick(c.name)}</span>
                  <span class="course-card-sub">${pick(c.goal)}</span>
                  <span class="course-card-bar">${segMeter(c)}<span class="course-card-meta">${!st.live.length ? T.soon : overallPct(c) ? T.overall(overallPct(c)) : `${T.start} →`}</span></span>
                </span>
              </a>`;
          }).join('')}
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
              <textarea id="backup-out" rows="3" readonly spellcheck="false" autocapitalize="off" autocorrect="off"></textarea>
              ${navigator.share ? `<button type="button" class="btn" data-act="share">${T.share}</button>` : ''}
            </div>
            <div class="backup-panel" data-panel="in" hidden>
              <textarea id="backup-code" rows="3" spellcheck="false" autocapitalize="off" autocorrect="off" autocomplete="off" placeholder="${T.paste}"></textarea>
              <button type="button" class="btn" data-act="apply">${T.apply}</button>
            </div>
            <p class="backup-msg" role="status">${backupMessage}</p>
          </div>
        </details>
        </div>
        <footer class="more">${T.more}<br><button type="button" class="intro-again" data-intro="again">${T.introTitle}</button>
          <p class="legal" lang="en">© 2026 Toybox · All rights reserved · <a href="${root}privacy/">Privacy</a> · <a href="${root}credits/">Credits</a></p></footer>
      </main>`;
  }

  // The step standard, the same in every course: Foundations (one script and sounds step), Levels (each exam's
  // own levels, so only their number differs) and Real-life language (idioms and sayings, everyday and screen, at work)
  const groupOf = (c, s) => (c.steps.indexOf(s) === 0 ? 'base' : /(idioms|chengyu|spoken|work)$/.test(s.id) ? 'real' : 'level');
  function stepRow(step, i) {
    const T = TEXT[lang];
    const p = progressOf(step);
    const finished = p && p.done === p.total;
    const state = !step.href ? 'soon' : finished ? 'done' : 'live';
    const status = !step.href ? `<span class="pill">${T.soon}</span>`
      : finished ? `<span class="pill go">${T.done}</span>`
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
        <span class="step-num" aria-label="${T.step(i + 1)}">${finished ? ICON_CHECK : i + 1}</span>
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
          <span class="banner-glyph ${course.glyphClass}" aria-hidden="true">${course.glyph}</span>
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
        </div>
        <div class="split-main">
        ${['base', 'level', 'real'].map(g => `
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
    const open = step.parts.filter(part => { const pp = progressOf(part); return pp.done < pp.total; });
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
    const p = progressOf(step);
    document.title = `${pick(step.name)} · ${pick(course.name)} · Toybox`;
    const kinds = [...new Set(step.parts.map(part => part.kind))];
    const single = kinds.every(k => step.parts.filter(part => part.kind === k).length === 1);
    const lessonOf = part => (step.lessons && step.lessons[part.kind]) || null;
    const row = part => {
      const pp = progressOf(part);
      const finished = pp.done === pp.total;
      return `
        <li class="step ${finished ? 'done' : 'live'}">
          <span class="step-num" aria-hidden="true">${finished ? ICON_CHECK : part.n}</span>
          <a class="step-row" href="${root}${part.href}">
            <span class="step-text">
              <span class="step-name">${single ? T.kinds[part.kind] : part.title ? pick(part.title) : T.part(part.n)}</span>
              <span class="step-desc">${!single && part.title ? `${T.part(part.n)} · ` : ''}${lessonOf(part) ? `${T.lessonCards(lessonOf(part).cards)} · ` : ''}${pp.done ? T.mastered(pp.done, pp.total) : T.items(pp.total)}</span>
              ${lessonOf(part) ? `<span class="step-topics">${pick(lessonOf(part).topics)}</span>` : ''}
              ${part.goal ? `<span class="step-topics step-goal">${pick(part.goal.can)}</span>` : ''}
            </span>
            ${finished ? `<span class="pill go">${T.done}</span>` : pp.done ? `<span class="step-pct">${Math.max(1, pct(pp.done, pp.total))}%</span>` : `<span class="pill go">${T.start}</span>`}
            ${ICON_CHEVRON}
          </a>
        </li>`;
    };
    return `
      ${topBar()}
      <main class="split" style="${colorVars(course)}">
        <div class="split-side">
        <section class="banner">
          <span class="banner-glyph ${course.glyphClass}" aria-hidden="true">${course.glyph}</span>
          <h1>${pick(step.name)}</h1>
          <p>${pick(step.desc)}</p>
          <div class="banner-progress">
            <span class="meter"><span class="meter-fill" style="width:${pct(p.done, p.total)}%"></span></span>
            <span>${T.mastered(p.done, p.total)}</span>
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

  function render() {
    document.documentElement.lang = lang;
    const app = document.getElementById('app');
    setTimeout(() => { if (window.ToyboxCafe) ToyboxCafe.sync(); });
    app.innerHTML = page === 'level' ? renderLevel() : page === 'course' ? renderCourse() : renderHome();
    app.querySelector('#lang').addEventListener('change', e => {
      lang = e.target.value;
      try {
        localStorage.setItem(LANG_KEY, lang);
      } catch (err) {}
      render();
    });
    if (page === 'home') { bindBackup(app); bindIntro(app); }
    if (page === 'level') bindJump(app);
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
        const { found, arcade } = restoreData(obj.data);
        if (!found.length && !arcade) return say(T.emptyCode, true);
        backupMessage = restoredMessage(found, arcade);
        render();
      }, () => say(T.fileBad, true));
    });

    app.querySelector('[data-act="apply"]').addEventListener('click', () => {
      const { found, arcade, error } = restoreCode(box.value);
      if (error) return say(`${T.invalid} (${error})`, true);
      if (!found.length && !arcade) return say(T.emptyCode, true);
      backupMessage = restoredMessage(found, arcade);
      render();
    });
  }

  restoreFromLink();
  render();
  // The spaced review engine; once loaded, older mastered items join it and the banner appears
  if (!window.ToyboxReview) {
    const rv = document.createElement('script');
    rv.src = `${root}shared/review.js?v=2026-11-02.6`;
    rv.onload = () => {
      pendingReview.splice(0).forEach(([k, m, p]) => ToyboxReview.unpack(k, m, p));
      seedReview();
      render();
    };
    document.head.appendChild(rv);
  }
  // The same lo-fi cafe music as the study apps (one shared on/off setting); the arcade has its own
  if (!window.ToyboxCafe) {
    const sc = document.createElement('script');
    sc.src = `${root}shared/cafe.js?v=2026-11-02.2`;
    document.head.appendChild(sc);
  }
  // Coming back with the browser's back button can show a cached page; refresh the progress
  window.addEventListener('pageshow', e => { if (e.persisted) render(); });
})();
