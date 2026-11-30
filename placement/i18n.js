// Level test (placement/): interface text (English).
window.PLACE_I18N = {
  names: { en: 'English' },
  ui: {
    en: {
      title: 'Level test',
      back: 'Back to the course',
      heading: c => `${c}: where should you start?`,
      points: ['Choose what each word means. Each level asks up to 6 words.',
        'Get 5 right and you move up a level; 2 wrong and the test stops there.',
        'Levels you pass are marked "Skipped" and count as done. Their words join your review only once you practise them.'],
      minutes: 'About 3 minutes · nothing is saved until you choose',
      start: 'Start the test',
      now: n => `Current result: skipped up to ${n}`,
      clear: 'Clear the result',
      cleared: 'Result cleared. Every step is back as it was.',
      ask: 'What does it mean?',
      idk: "I don't know",
      count: (i, n) => `${i} / ${n}`,
      startAt: n => `Start at ${n}`,
      allPassed: 'You passed every level available so far',
      none: 'Start from the beginning',
      noneSub: 'The first steps will build up exactly what this test asks.',
      passed: 'Passed',
      notPassed: 'Not yet',
      score: (r, n) => `${r} of ${n} right`,
      skipList: 'Skipped steps',
      apply: 'Skip these and start',
      keep: "Don't skip anything",
      toCourse: 'Back to the course',
      loadFailed: 'Could not load the words. Check the connection and try again.',
      noTest: 'This course has no level test yet.'
    }
  }
};
