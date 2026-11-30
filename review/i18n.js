// UI text for the shared review app (English).
window.I18N = {
  ui: {
    en: {
      course: { chinese: 'Chinese', french: 'French', japanese: 'Japanese', korean: 'Korean', spanish: 'Spanish' },
      title: c => `${c} review`, more: c => `${c}: more review`, back: 'Back', pinyin: 'Pinyin', play: 'Listen',
      soundOn: 'Sound on', soundOff: 'Sound off', settings: 'Settings', loading: 'Loading…', loadFailed: 'Could not load the items. Check the connection and try again.',
      qTones: 'Which tones?', qMeaning: 'What does it mean?', qHanzi: 'Which word means this?', qBlank: 'Fill in the blank', qReply: 'Choose the best reply',
      qPick: 'Which sentence means this?', qMeanLine: 'What does this sentence mean?', qCloze: 'Which phrase fits?',
      qRead: 'How is it read?', qChar: 'Which character is it?',
      correct: 'Right!', answer: 'Answer:', next: 'Next', of: (i, n) => `${i} / ${n}`,
      move: (a, b) => `Box ${a} → ${b}`, graduated: 'Graduated: this one is learned for good',
      nextIn: d => (d === 1 ? 'next review tomorrow' : `next review in ${d} days`), again: 'back tomorrow',
      doneTitle: 'Review done!', doneStats: (r, n) => `${r} of ${n} right the first time`,
      more20: 'Review 20 more', left: n => `up to ${n} available`, cont: 'Continue learning', allDone: 'Nothing else to review for now. Time for something new!',
      empty: 'Nothing to review right now. What you master joins the review the next day.',
      howTitle: "How do the boxes work?", how: ["What you master goes into box 1 and first comes back the next day.", "A right answer moves it up a box: it comes back after 1 day, 3 days, a week, 2 weeks, a month, 2 months, then 4 months.", "Right in box 7: graduated (★).", "A wrong answer moves it down two boxes and brings it back the next day.", "About 20 a day is plenty. Anything overdue can be done in extra sets of 20; nothing is pulled ahead of its day."],
      boxes: 'Your boxes', boxLabel: n => `Box ${n}`, gradLabel: 'Graduated', toCourse: 'Back to the course',
      hint: '<kbd>1</kbd>–<kbd>4</kbd> to answer · <kbd>Enter</kbd> for next'
    }
  }
};
