// UI text for the Chinese review app. No 中文: the app teaches Chinese.
window.I18N = {
  langs: [
    { id: 'en', name: 'English' },
    { id: 'fr', name: 'Français' },
    { id: 'ja', name: '日本語' },
    { id: 'ko', name: '한국어' }
  ],
  ui: {
    en: {
      title: 'Review', more: 'More review', back: 'Back', language: 'Language', pinyin: 'Pinyin', play: 'Listen',
      soundOn: 'Sound on', soundOff: 'Sound off', settings: 'Settings', loading: 'Loading…', loadFailed: 'Could not load the words. Check the connection and try again.',
      qMeaning: 'What does it mean?', qHanzi: 'Which word means this?', qBlank: 'Fill in the blank', qReply: 'Choose the best reply',
      correct: 'Right!', answer: 'Answer:',
      next: 'Next', of: (i, n) => `${i} / ${n}`,
      move: (a, b) => `Box ${a} → ${b}`, graduated: 'Graduated: this one is learned for good',
      nextIn: d => (d === 1 ? 'next review tomorrow' : `next review in ${d} days`), again: 'back tomorrow',
      doneTitle: 'Review done!', doneStats: (r, n) => `${r} of ${n} right the first time`,
      more20: 'Review 20 more', cont: 'Continue learning', allDone: 'Nothing else to review for now. Time for new words!',
      empty: 'Nothing to review right now. Words you master join the review the next day.',
      boxes: 'Your boxes', boxLabel: n => `Box ${n}`, gradLabel: 'Graduated', toCourse: 'Chinese course',
      hint: '<kbd>1</kbd>–<kbd>4</kbd> to answer · <kbd>Enter</kbd> for next'
    },
    fr: {
      title: 'Révision', more: 'Révision en plus', back: 'Retour', language: 'Langue', pinyin: 'Pinyin', play: 'Écouter',
      soundOn: 'Son activé', soundOff: 'Son coupé', settings: 'Réglages', loading: 'Chargement…', loadFailed: 'Impossible de charger les mots. Vérifiez la connexion et réessayez.',
      qMeaning: 'Que signifie ce mot ?', qHanzi: 'Quel mot a ce sens ?', qBlank: 'Complétez la phrase', qReply: 'Choisissez la meilleure réponse',
      correct: 'Bravo !', answer: 'Réponse :',
      next: 'Suivant', of: (i, n) => `${i} / ${n}`,
      move: (a, b) => `Boîte ${a} → ${b}`, graduated: 'Acquis : celui-ci est appris pour de bon',
      nextIn: d => (d === 1 ? 'prochaine révision demain' : `prochaine révision dans ${d} jours`), again: 'de retour demain',
      doneTitle: 'Révision terminée !', doneStats: (r, n) => `${r} sur ${n} justes du premier coup`,
      more20: 'Réviser 20 de plus', cont: 'Continuer à apprendre', allDone: 'Plus rien à réviser pour l\'instant. Place aux nouveaux mots !',
      empty: 'Rien à réviser pour l\'instant. Les mots appris rejoignent la révision le lendemain.',
      boxes: 'Vos boîtes', boxLabel: n => `Boîte ${n}`, gradLabel: 'Acquis', toCourse: 'Cours de chinois',
      hint: '<kbd>1</kbd>–<kbd>4</kbd> pour répondre · <kbd>Entrée</kbd> pour continuer'
    },
    ja: {
      title: '復習', more: '追加の復習', back: '戻る', language: '言語', pinyin: 'ピンイン', play: '聞く',
      soundOn: '音あり', soundOff: '音なし', settings: '設定', loading: '読み込み中…', loadFailed: '単語を読み込めませんでした。接続を確認して、もう一度お試しください。',
      qMeaning: '意味はどれ？', qHanzi: 'この意味の語はどれ？', qBlank: '空欄を埋めよう', qReply: 'ふさわしい返事はどれ？',
      correct: '正解！', answer: '答え：',
      next: '次へ', of: (i, n) => `${i} / ${n}`,
      move: (a, b) => `箱 ${a} → ${b}`, graduated: '卒業：これはもう身につきました',
      nextIn: d => (d === 1 ? '次の復習は明日' : `次の復習は${d}日後`), again: '明日また出ます',
      doneTitle: '復習完了！', doneStats: (r, n) => `${n}問中${r}問を一度で正解`,
      more20: 'あと20問復習する', cont: '学習を続ける', allDone: '今のところ復習はもうありません。新しい単語に進みましょう！',
      empty: '今は復習するものがありません。覚えた語は翌日から復習に入ります。',
      boxes: 'あなたの箱', boxLabel: n => `箱${n}`, gradLabel: '卒業', toCourse: '中国語コース',
      hint: '<kbd>1</kbd>–<kbd>4</kbd> で回答 · <kbd>Enter</kbd> で次へ'
    },
    ko: {
      title: '복습', more: '추가 복습', back: '뒤로', language: '언어', pinyin: '병음', play: '듣기',
      soundOn: '소리 켜짐', soundOff: '소리 꺼짐', settings: '설정', loading: '불러오는 중…', loadFailed: '단어를 불러오지 못했어요. 연결을 확인하고 다시 시도해 주세요.',
      qMeaning: '뜻이 뭘까요?', qHanzi: '이 뜻의 단어는?', qBlank: '빈칸을 채우세요', qReply: '알맞은 대답은?',
      correct: '정답!', answer: '정답:',
      next: '다음', of: (i, n) => `${i} / ${n}`,
      move: (a, b) => `상자 ${a} → ${b}`, graduated: '졸업: 이제 완전히 외웠어요',
      nextIn: d => (d === 1 ? '다음 복습은 내일' : `다음 복습은 ${d}일 뒤`), again: '내일 다시 나와요',
      doneTitle: '복습 끝!', doneStats: (r, n) => `${n}개 중 ${r}개를 한 번에 맞혔어요`,
      more20: '20개 더 복습', cont: '새 진도 이어서 하기', allDone: '지금은 더 복습할 게 없어요. 새 단어를 배워 봐요!',
      empty: '지금은 복습할 게 없어요. 외운 단어는 다음 날부터 복습에 들어가요.',
      boxes: '내 상자', boxLabel: n => `상자 ${n}`, gradLabel: '졸업', toCourse: '중국어 코스',
      hint: '<kbd>1</kbd>–<kbd>4</kbd>로 답하기 · <kbd>Enter</kbd>로 다음'
    }
  }
};
