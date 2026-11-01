// UI text for the shared review app. Each course leaves out the language it teaches.
window.I18N = {
  langs: [
    { id: 'en', name: 'English' },
    { id: 'fr', name: 'Français' },
    { id: 'zh-Hans', name: '中文（简体）' },
    { id: 'ja', name: '日本語' },
    { id: 'ko', name: '한국어' }
  ],
  ui: {
    en: {
      course: { chinese: 'Chinese', english: 'English', french: 'French', japanese: 'Japanese', korean: 'Korean' },
      title: c => `${c} review`, more: c => `${c}: more review`, back: 'Back', language: 'Language', pinyin: 'Pinyin', play: 'Listen',
      soundOn: 'Sound on', soundOff: 'Sound off', settings: 'Settings', loading: 'Loading…', loadFailed: 'Could not load the items. Check the connection and try again.',
      qMeaning: 'What does it mean?', qHanzi: 'Which word means this?', qBlank: 'Fill in the blank', qReply: 'Choose the best reply',
      qPick: 'Which sentence means this?', qMeanLine: 'What does this sentence mean?', qCloze: 'Which phrase fits?',
      qRead: 'How is it read?', qChar: 'Which character is it?',
      correct: 'Right!', answer: 'Answer:', next: 'Next', of: (i, n) => `${i} / ${n}`,
      move: (a, b) => `Box ${a} → ${b}`, graduated: 'Graduated: this one is learned for good',
      nextIn: d => (d === 1 ? 'next review tomorrow' : `next review in ${d} days`), again: 'back tomorrow',
      doneTitle: 'Review done!', doneStats: (r, n) => `${r} of ${n} right the first time`,
      more20: 'Review 20 more', left: n => `up to ${n} available`, cont: 'Continue learning', allDone: 'Nothing else to review for now. Time for something new!',
      empty: 'Nothing to review right now. What you master joins the review the next day.',
      boxes: 'Your boxes', boxLabel: n => `Box ${n}`, gradLabel: 'Graduated', toCourse: 'Back to the course',
      hint: '<kbd>1</kbd>–<kbd>4</kbd> to answer · <kbd>Enter</kbd> for next'
    },
    fr: {
      course: { chinese: 'chinois', english: 'anglais', french: 'français', japanese: 'japonais', korean: 'coréen' },
      title: c => `Révision de ${c}`, more: c => `Révision de ${c} en plus`, back: 'Retour', language: 'Langue', pinyin: 'Pinyin', play: 'Écouter',
      soundOn: 'Son activé', soundOff: 'Son coupé', settings: 'Réglages', loading: 'Chargement…', loadFailed: 'Impossible de charger les éléments. Vérifiez la connexion et réessayez.',
      qMeaning: 'Que signifie ce mot ?', qHanzi: 'Quel mot a ce sens ?', qBlank: 'Complétez la phrase', qReply: 'Choisissez la meilleure réponse',
      qPick: 'Quelle phrase a ce sens ?', qMeanLine: 'Que signifie cette phrase ?', qCloze: 'Quelle expression convient ?',
      qRead: 'Comment se lit-il ?', qChar: 'Quel caractère est-ce ?',
      correct: 'Bravo !', answer: 'Réponse :', next: 'Suivant', of: (i, n) => `${i} / ${n}`,
      move: (a, b) => `Boîte ${a} → ${b}`, graduated: 'Acquis : celui-ci est appris pour de bon',
      nextIn: d => (d === 1 ? 'prochaine révision demain' : `prochaine révision dans ${d} jours`), again: 'de retour demain',
      doneTitle: 'Révision terminée !', doneStats: (r, n) => `${r} sur ${n} justes du premier coup`,
      more20: 'Réviser 20 de plus', left: n => `jusqu'à ${n} disponibles`, cont: 'Continuer à apprendre', allDone: 'Plus rien à réviser pour l\'instant. Place à la nouveauté !',
      empty: 'Rien à réviser pour l\'instant. Ce que vous maîtrisez rejoint la révision le lendemain.',
      boxes: 'Vos boîtes', boxLabel: n => `Boîte ${n}`, gradLabel: 'Acquis', toCourse: 'Retour au cours',
      hint: '<kbd>1</kbd>–<kbd>4</kbd> pour répondre · <kbd>Entrée</kbd> pour continuer'
    },
    'zh-Hans': {
      course: { chinese: '中文', english: '英语', french: '法语', japanese: '日语', korean: '韩语' },
      title: c => `${c}复习`, more: c => `${c}追加复习`, back: '返回', language: '语言', pinyin: '拼音', play: '听',
      soundOn: '声音开', soundOff: '声音关', settings: '设置', loading: '加载中…', loadFailed: '无法加载内容。请检查网络后重试。',
      qMeaning: '是什么意思？', qHanzi: '哪个词是这个意思？', qBlank: '填空', qReply: '选择最合适的回答',
      qPick: '哪个句子是这个意思？', qMeanLine: '这句话是什么意思？', qCloze: '哪个表达合适？',
      qRead: '怎么读？', qChar: '是哪个字？',
      correct: '答对了！', answer: '答案：', next: '下一题', of: (i, n) => `${i} / ${n}`,
      move: (a, b) => `盒子 ${a} → ${b}`, graduated: '毕业：这个已经牢牢记住了',
      nextIn: d => (d === 1 ? '明天再复习' : `${d} 天后再复习`), again: '明天再出现',
      doneTitle: '复习完成！', doneStats: (r, n) => `${n} 个中有 ${r} 个一次答对`,
      more20: '再复习 20 个', left: n => `最多还有 ${n} 个`, cont: '继续学习新内容', allDone: '现在没有要复习的了。去学点新的吧！',
      empty: '现在没有要复习的内容。掌握的内容第二天开始进入复习。',
      boxes: '我的盒子', boxLabel: n => `盒子 ${n}`, gradLabel: '已毕业', toCourse: '返回课程',
      hint: '按 <kbd>1</kbd>–<kbd>4</kbd> 作答 · <kbd>Enter</kbd> 下一题'
    },
    ja: {
      course: { chinese: '中国語', english: '英語', french: 'フランス語', japanese: '日本語', korean: '韓国語' },
      title: c => `${c}の復習`, more: c => `${c}の追加復習`, back: '戻る', language: '言語', pinyin: 'ピンイン', play: '聞く',
      soundOn: '音あり', soundOff: '音なし', settings: '設定', loading: '読み込み中…', loadFailed: '読み込めませんでした。接続を確認して、もう一度お試しください。',
      qMeaning: '意味はどれ？', qHanzi: 'この意味の語はどれ？', qBlank: '空欄を埋めよう', qReply: 'ふさわしい返事はどれ？',
      qPick: 'この意味の文はどれ？', qMeanLine: 'この文の意味は？', qCloze: '合う表現はどれ？',
      qRead: '読み方は？', qChar: 'どの文字？',
      correct: '正解！', answer: '答え：', next: '次へ', of: (i, n) => `${i} / ${n}`,
      move: (a, b) => `箱 ${a} → ${b}`, graduated: '卒業：これはもう身につきました',
      nextIn: d => (d === 1 ? '次の復習は明日' : `次の復習は${d}日後`), again: '明日また出ます',
      doneTitle: '復習完了！', doneStats: (r, n) => `${n}問中${r}問を一度で正解`,
      more20: 'あと20問復習する', left: n => `最大あと${n}問`, cont: '学習を続ける', allDone: '今のところ復習はもうありません。新しいことに進みましょう！',
      empty: '今は復習するものがありません。覚えたものは翌日から復習に入ります。',
      boxes: 'あなたの箱', boxLabel: n => `箱${n}`, gradLabel: '卒業', toCourse: 'コースに戻る',
      hint: '<kbd>1</kbd>–<kbd>4</kbd> で回答 · <kbd>Enter</kbd> で次へ'
    },
    ko: {
      course: { chinese: '중국어', english: '영어', french: '프랑스어', japanese: '일본어', korean: '한국어' },
      title: c => `${c} 복습`, more: c => `${c} 추가 복습`, back: '뒤로', language: '언어', pinyin: '병음', play: '듣기',
      soundOn: '소리 켜짐', soundOff: '소리 꺼짐', settings: '설정', loading: '불러오는 중…', loadFailed: '불러오지 못했어요. 연결을 확인하고 다시 시도해 주세요.',
      qMeaning: '뜻이 뭘까요?', qHanzi: '이 뜻의 단어는?', qBlank: '빈칸을 채우세요', qReply: '알맞은 대답은?',
      qPick: '이 뜻의 문장은?', qMeanLine: '이 문장의 뜻은?', qCloze: '알맞은 표현은?',
      qRead: '어떻게 읽을까요?', qChar: '어떤 글자일까요?',
      correct: '정답!', answer: '정답:', next: '다음', of: (i, n) => `${i} / ${n}`,
      move: (a, b) => `상자 ${a} → ${b}`, graduated: '졸업: 이제 완전히 외웠어요',
      nextIn: d => (d === 1 ? '다음 복습은 내일' : `다음 복습은 ${d}일 뒤`), again: '내일 다시 나와요',
      doneTitle: '복습 끝!', doneStats: (r, n) => `${n}개 중 ${r}개를 한 번에 맞혔어요`,
      more20: '20개 더 복습', left: n => `최대 ${n}개 더 가능`, cont: '새 진도 이어서 하기', allDone: '지금은 더 복습할 게 없어요. 새로운 걸 배워 봐요!',
      empty: '지금은 복습할 게 없어요. 외운 건 다음 날부터 복습에 들어가요.',
      boxes: '내 상자', boxLabel: n => `상자 ${n}`, gradLabel: '졸업', toCourse: '코스로 돌아가기',
      hint: '<kbd>1</kbd>–<kbd>4</kbd>로 답하기 · <kbd>Enter</kbd>로 다음'
    }
  }
};
