# Toybox roadmap and handoff

> 2026-12-06 (owner): no sound anywhere and the arcade hidden (`SOUND_OFF`, `ARCADE_OFF` in shared/app.js; nothing
> deleted). The site must not interrupt music on the phone. The arcade plans below are on hold.

Read CLAUDE.md first; its rules always apply. This file says what exists, how apps are built,
and what to build next, so any new session can continue without the earlier conversation.


## Direction (2026-11-25, UTC): subjects with a fixed scope and fixed marking criteria

Owner's decision, after ACCA and the arcade were in place: the platform is a collection of subjects whose scope and
marking criteria are fixed outside this project (an exam's published syllabus, an official word list). It is not a
place to learn anything at all, and not a tutor marketplace. Nothing was built for this decision; it sets what may
be added from here on (the rule is in CLAUDE.md, "What the platform is").

A subject is added only when (a) its scope is published, (b) its answers can be marked by code or against a written
marking guide (AI marking where the learner turns it on; the rule on requests to other sites stands), and (c) its
content is written here, original, and reviewed twice before it is used. Subjects without a fixed scope or criteria
(open writing, practical work) stay out. One subject at a time, when it will really be studied: a subject nobody
here studies cannot be corrected by use, only by the review steps.

Where the platform stands against this aim (2026-11-25):
- *In place*: nine ACCA papers, each with 1,384 to 2,000 questions, every item reviewed twice, `check_paper.js`
  without an error; the frame (syllabus, lesson decks, questions, mock, review) and the way content is written,
  reviewed and released (acca/tools/PIPELINE.md, FORMAT.md). An exam's shape (time, pass mark, kinds and numbers
  of questions) is data of the paper, not code.
- *Not yet*: (1) one family of exams only: the frame lives under `acca/` with ACCA's names, storage keys and kinds
  of question; a second family needs those made general first. That is done when a second exam is chosen, not
  before. (2) Nobody has checked the app's mock against a real result: whether passing it foretells passing the
  exam is unknown (the comparison with ACCA's specimen is listed below as not done). (3) Written answers are marked
  by the learner against the marking guide; AI marking is not built. (4) Of the language courses only Chinese
  rests on an official list (HSK); the other five are selections and say so on their pages.
- The words-first and arcade rules below are the rules of the language courses; they are unchanged.

**Still to do on the language courses (2026-11-27, UTC).** The entry below went live on 2026-11-27 as it is (the
parts hidden), at the owner's word, together with the Editorial look. Two decisions of the owner are not done yet:
(1) the switched-off parts are to be deleted, not hidden; (2) the Chinese course is to follow the HSK exam's own format
(HSK 3 to 6 have a writing section; speaking is the separate HSKK). Check the HSK format against the official
syllabus first.

**The language courses trimmed to their exam (2026-11-25, UTC; live 2026-11-27).** Owner: the exam papers are efficient because
they serve the exam and nothing else, while the language side had been built to be complete; trim it to exam
preparation (tones need not be dug that deep, business and the like are not needed, a tutor is there for the rest).
- Switched off, the way grammar and the others were on 2026-11-14 (`OFF_KINDS` in shared/app.js: hidden, nothing
  deleted, saved progress and review boxes stay, emptying the list brings everything back): the tone drill on every
  Chinese word part (117 parts; the written HSK does not mark spoken tones, the speaking test is a separate
  exam), the step "Idioms and sayings" and the step "Everyday and screen". The pinyin step with its tones,
  initials and finals stays: words cannot be read without it.
- A step left without a part is left out of the catalogue, and its page leads to the course's page. The arcade no
  longer lists the two packs (`OFF_TRACKS` in arcade/packs.js); a link to one falls back to a pack that is there.
- Found on the way and fixed: the review page asked items of switched-off kinds that were already in the boxes
  (typing, since 2026-11-14), while Today counted without them. It now skips them, as the arcade's own-boxes pack
  does; the items stay in their boxes.
- What this does not do: an exam asks more than words (listening and reading; writing at some levels), and none of
  that is here in the exam's format; the reading and grammar parts that exist are off and are not exam-shaped. A
  language course is so far the word part of its exam. Only Chinese rests on an official list.
- Tested (a learner with saved progress and review items in the hidden parts): the course and level pages, the two
  pages that lead away, a hidden part opened by its own link with its progress, Today's count, the review session
  (1 of 4 due items asked, the 3 hidden ones kept), the arcade's packs and a link to a hidden pack.


## Lectures: Watch on OpenTuition, with the times (2026-12-04, UTC)

Owner: ads in the lecture player here, none on OpenTuition. Tested the same video in the same player
(youtube-nocookie) with our settings and with OpenTuition's exact ones, on a page at this site's address and at
opentuition.com: ads on this site every time, none on theirs, whatever the settings; without a referrer the video does
not play, and OpenTuition's pages cannot be framed (X-Frame-Options: SAMEORIGIN). So YouTube decides by the site and
nothing here can change it. Each video in the lecture sheet now has "Watch on OpenTuition" (their chapter page, at the
video's section where the data has its anchor) with the times to play written out: "Play from 10:40 to 14:00" for a
section, "The whole video, 15:33" otherwise (acca/shared/lecture.js, lecture.css). The player here stays.


## Backup on Today, with ACCA's records (2026-12-04, UTC)

Owner: progress between the Mac and the iPhone through iCloud Drive. Safari keeps each site's storage per device and
a page cannot reach iCloud by itself (Apple's CloudKit would cost a developer membership and load Apple's code), so
the backup file is the way: Today has a Backup line with Save (a dated backup file; the browser asks where, iCloud
Drive) and Load (adds a file's progress to this device's), saying when this device last saved. The file now also
carries ACCA's own records (`accaData`, `accaRestore` in shared/toybox.js): counts per outcome, tries before a lesson,
questions to come back to, calibration, mock results, a lesson's place and the papers passed, merged on load (the
higher count, both devices' misses and mocks once each); a mock being sat stays on its device. The code and link
backups under Me stay as they were. Test: shared/tools/tests/backup.js (two devices, back and forth).


## ACCA keys on a computer (2026-12-04, UTC)

Owner: on a Mac, less of the trackpad. The study, lesson and mock pages take keys (acca/shared/acca.js `keys`, read
by the key's place so any input source works; never while a field is typed in, a dialog is open or Command is held):
a question's answers by A to H or 1 to 9 (the letters on them), Enter gives the answer as Sure, Shift+Enter as Not
sure, ? is I don't know, then Enter, Space or → goes on; in a box for a figure Enter gives the answer once every box is
filled, in a written answer Command+Enter. A lesson turns with → and ←, Enter does the next thing on a card (the
example's next step, the next card, the last card's action), ↓ and ↑ scroll a long card, 1 to 9 open its terms or
points, A to C answer its quick check. L opens the lesson, Esc is the bar's arrow, Enter presses a page's main button
(Continue, a result's way on). The mock: ← and → between questions, F flags, a letter answers in Section A; no key
submits. The buttons show their keys only where there is a mouse or trackpad (`.kh`, acca.css). Matching rows and
Section B and C parts are still by pointer or Tab. Test: acca/tools/tests/keys.js. The same day the answer letters
went up to H (FA has questions with eight answers, whose last two showed "undefined" in place of a letter).


## ACCA and the FIA route (2026-12-02, UTC)

Owner: the ACCA course is taken by ACCA's FIA route. BT, MA and FA are the same syllabus and exam as FIA's FBT, FMA
and FFA (ACCA publishes one BT/FBT, MA/FMA and FA/FFA syllabus and study guide), so no content changes: the three
papers carry both names (`meta.fia` in their outcomes.js; "BT/FBT" in the catalogue, the paper's page, its sources
line and the mock), and the Applied Knowledge group on the course page says that passing FBT, FMA and FFA exempts
BT, MA and FA on transfer and that FIA also asks for Foundations in Professionalism (FiP), ACCA's free online module
of about three hours on ACCA's own site. FiP is not a subject here (ACCA runs and marks it). Not checked: ACCA's
dates for the FIA suite's replacement (its transition pages name mid-July 2027 for FIA diplomas; check there).


## UI language (2026-12-01, UTC): English only

Owner: the site is for personal use, so English is the only UI language. Every other UI language (German, French,
Chinese, Japanese, Korean) was deleted, not hidden: the pickers and language detection, the Traditional Chinese
converter (`shared/hant.js`, its build tool and OpenCC's notice), every text table, catalogue label, part name and
goal, the studios' readings in other spellings, the privacy page's translations, and the other meaning columns of the
sentence and Chinese data. The build scripts write English only. The English course was deleted the same day
(`english/`, its sentence data, its review, arcade and placement entries; a returning learner's English progress
is cleared by `dropEnglish` in shared/toybox.js). Taught text stays. The sections below that describe other UI
languages, German or zh-Hant are history.


## Status (2026-11-10, UTC)

All six courses are open and every one has a complete first level on the same template (script and sounds,
words, grammar with a lesson and notes, conversation with a lesson and notes, reading and listening, typing and
dictation, goals, spaced review):

| Course | Live | Writing now |
|---|---|---|
| Chinese | Pinyin; HSK 1 (all parts, word notes); HSK 2-6 (+ lessons, reading); typing for HSK 1-6; example sentences for HSK 1-6 | HSK 7-9 later |
| Korean | Hangul + batchim; TOPIK 1; TOPIK 2; TOPIK 3; TOPIK 4; TOPIK 5; TOPIK 6 (top level) | Idioms and sayings, everyday and screen (coming soon) |
| Spanish | Sounds and spelling; A1; A2; B1; B2; C1; C2 (complete) | – |
| English | Sounds and spelling; A1; A2; B1; B2; C1; C2 (complete) | – |
| French | Sounds and spelling; A1; A2; B1; B2; C1; C2 (complete) | – |
| Japanese | Hiragana Studio + voiced sounds, combinations, katakana; JLPT N5; JLPT N4; JLPT N3; JLPT N2; JLPT N1 (top level) | Idioms, everyday and work steps (coming soon) |

Content is written in parallel per level and proofread once in a separate pass before or right after it goes
live; none of it has been reviewed by native speakers yet. Next: the remaining levels in order (A2-C2, HSK 4 and 6 examples,
TOPIK 4-6, N4-N1) and a placement check per course. Arcade word packs exist for every live word level (2026-11-12).

## What exists (live on GitHub Pages)

| Path | What | Notes |
|---|---|---|
| `/` | Today (home) | Streak chip, daily goal (ring and this week), Continue (the part opened last) or Start, review and arcade tiles, My courses; brand line and install hint only as described under App shell |
| `learn/` | Learn tab | Course cards with the level now and progress, Edit (show or hide courses), the level test chooser (`learn/#level-test`) |
| `me/` | Me tab | Streak, freezes and totals, daily goal, appearance, install (where the browser offers it), backup (code, link and file), how Toybox works, privacy, credits |
| `review/` | Review tab | Without `?course=`: today's sets of every course shown and each course's boxes (drawn by shared/toybox.js); with `?course=`: the session, full screen |
| `shared/app.js`, `shared/app.css` | App shell | Tab bar, daily goal and streak (`toybox-daily-v1`), part to continue (`toybox-last-v1`), goal moment, page transitions |
| `japanese/` | Course page | Kana and JLPT N5-N1 live (`japanese/n5/`, `japanese/n4/`, `japanese/n3/`, `japanese/n2/`, `japanese/n1/`) |
| `chinese/` | Course page | Pinyin, HSK 1-6 and Idioms and sayings, all live |
| `chinese/pinyin/` | Pinyin level page | Tones (45: 10 syllables x 4 tones + 5 neutral), initials (23), finals (38), each with hints in English |
| `chinese/hsk1/` | HSK 1 level page | 6 word parts (294), 1 grammar part (48, the full official count), 2 conversation parts (60 exchanges); characters are practiced inside the words; data in `data.js` |
| `chinese/hsk2/` | HSK 2 level page | 4 word parts (197), 2 grammar parts (81 = 32 + 49, the full official count), 2 conversation parts (60 exchanges) |
| `chinese/hsk3/` | HSK 3 level page | 10 word parts (487), 2 grammar parts (83 = 33 + 50), 2 conversation parts (60 exchanges) |
| `chinese/hsk4/` | HSK 4 level page | 20 word parts (972), 2 grammar parts (76 = 31 + 45, lessons of 12 + 12 sections), 2 conversation parts (60 exchanges, lessons of 5 + 5 sections), reading and listening (6 texts, 24 questions) |
| `chinese/hsk5/` | HSK 5 level page | 36 word parts (1,547), 36 example-sentence parts (the same words), 2 grammar parts (71 = 30 + 41), 2 conversation parts (60 exchanges), a lesson for every grammar part (11 + 12 sections) and conversation part (5 + 5), reading and listening (6 texts, 24 questions) |
| `chinese/hsk6/` | HSK 6 level page | 34 word parts (1,684), 2 grammar parts (67 = 30 + 37), 2 conversation parts (60 exchanges), a lesson for every grammar part (11 + 12 sections) and conversation part (5 + 5), reading and listening (6 texts, 24 questions) |
| `chinese/chengyu/` | Idioms and sayings | 3 parts of chengyu (150), 1 part of sayings and colloquial words (50); not in the HSK 1-6 lists |
| `chinese/spoken/` | Everyday and screen | 1 part each of spoken expressions, forms of address and words for dramas and films (150); not in the HSK 1-6 lists or the idioms step |
| `chinese/study/` | Shared study app | `?set=zh-hsk1-words-1` etc.; list + mastery practice; UI in English; grammar alternates fill-in and word order (tiles built by `build_level.py`); conversation (`zh-hsk<N>-talk-<n>`) mixes pick-the-reply, word order, meaning and listening; optional traditional characters |
| `korean/` | Course page | Hangul (letters, syllables, batchim) and TOPIK 1-6 live |
| `hiragana/` | Hiragana Studio | 55 cards, UI in English |
| `hangul/` | Hangul Studio | 54 cards (40 jamo + 14 syllables), UI in English |
| `french/`, `spanish/` | Course pages | French and Spanish, Sounds and A1-C2 (the English course was deleted on 2026-12-01) |
| `sentences/` | Shared sentence app | `?set=fr-a1-words-1`, `ja-n5-words-1` etc.; data in `sentences/data/<level>.js` |
| `shared/` | Catalog, home/course rendering, shared CSS | Courses, steps and part sizes live in `shared/toybox.js`; part names in `shared/part-names.js` and the goals' can lines in `shared/part-goals.js` (generated; only the level pages load them); the web fonts in `shared/fonts/` with `shared/fonts.css` (see Fonts) |
| `arcade/` | Arcade | A club rhythm game for every live track: each stage a composed track, each word a gate that lands on the beat; four difficulties, the 1-minute mix, tonight's set; level |

## Interface upgrade (started 2026-11-25, UTC): one design system, now the "Editorial" look

**Editorial (live 2026-11-27).** Owner: the interface could look more premium, curated and expert. Two directions
were laid over the real pages (Today, the FR paper's page, an FR question; light and dark; German at 320 px) as
mock-ups beside the Slate pages: A "Editorial" (paper ground, serif headlines) and B "Precision" (white page, one sans
family, ruled strips). The owner chose A, and asked that the content show where it comes from and how it was checked.
- *Tokens* (shared/ui.css): a warm paper ground (#f6f3ed; dark #13120f), ink #1b1917, hairlines, corners 6/4/4/3,
  shadows reduced to a hairline ring; course colours muted toward the ink (about half the colour; all still 4.5:1 or
  more: contrast.js, 102 pairs); `--solid` and `--on-solid` for the ink button; `--ff-display`; `--label-size` and
  `--label-track` for labels in spaced capitals. The browser bar and the app manifest take the new ground.
- *The serif*: Newsreader (SIL OFL 1.1), latin subset, upright 400-600 (39 KB) and italic 400 (25 KB), built by
  shared/tools/build_fonts.py like the other fonts and listed in LICENSE. Headlines in Chinese, Japanese and Korean
  use the device's own serif (a serif for those scripts is several megabytes).
- *Pages*: figures in ruled strips with serif numbers (Today, a paper's page, the mock); the continue card, the next
  part and the question under a heavy rule; lists without boxes; course, level, part, lesson and Me titles in the
  serif; the case and the question of an ACCA item in the serif; ink buttons everywhere outside the arcade.
- *Sources*: a paper's page names the syllabus period and what the app asks (for FR: 1,449 questions, 34 multi-task
  and 14 written-answer questions, each solved blind and fact-checked); the counts are `meta.counts` in each
  outcomes.js, written by `node acca/tools/counts.js` and compared by check_paper.js, so the page still needs nothing
  but outcomes.js. Each practice question says it is original and checked; a language level page sets its word-list
  note as the same line ("Sources").
- Tested: contrast.js, theme.js (browser bar colours), ui.js (684 page loads: every kind of page, six languages, four
  widths, both themes: nothing off the side, no errors), ACCA smoke (BT, FR), deck (FR, 94 lessons), run (BT),
  mock (FR), ovf (FR at 320 x 568), check_paper and test_score, the fonts' build check. Not tested: a real phone, and
  how the devices' own serifs look in Chinese, Japanese and Korean headlines (they differ by device).

- *No wordmark, no streak chip (2026-11-28).* Owner, with a picture of Today: take the toybox wordmark and the flame
  off the top. Today has no visible header (its heading is kept for screen readers and the focus of a tab switch,
  and the page starts under the status bar); the streak chip is gone from every page's header. The streak itself is
  still on Today's figures and on Me. Tested: ui.js (684 page loads), theme.js, ACCA smoke (BT).

- *No arcade card on Today (2026-11-28).* Owner: the arcade does not belong in Today's feed; it is played from its
  own tab. The card, its code and its four texts are gone.

- *The tab bar floats again (2026-11-28).* Owner, with a picture of the old bar: the floating capsule looked better
  than the docked bar. It is back on the learning pages (shared/app.css), in the Editorial colours, with the highlight
  that glides to the open tab. In the arcade it floats too, in the docked bar's design (the owner, with a picture of
  the lobby, liked its dark and its white open tab): the same capsule, its own dark, a hairline of white round it,
  the open tab in white, no highlight. Tested: ui.js (684 page loads).

**Slate (2026-11-25), as it was first built:**

The pages so far were a prototype (owner, 2026-11-25). The whole interface but the arcade is being rebuilt as one
design system, ACCA first in care, then the browsing pages. The owner chose the direction from two mock-ups of three
screens (Today, an ACCA paper's page, an ACCA question): **B "Slate"**, a cool neutral ground, white surfaces with a
hairline edge, navy ink, small corners, numbers up front; over A "Paper" (the warm look, evolved). A dark theme comes
with it (follows the device, with Light / Dark / Auto on Me).

Standards used: WCAG 2.2 AA for contrast (text 4.5:1, shapes 3:1), 44 pt touch targets (Apple HIG). The 4 px spacing
step is only a convention. The course colours' mixes are measured, not picked: the weakest mix that keeps all seven
colours at 4.5:1 (white on a fill 96% colour, text on the light ground 90%, text on the dark surfaces 68%).

Steps:

1. **Tokens in one file (live 2026-11-25).** `shared/ui.css` names every colour, corner, shadow and font; every page
   but the arcade links it first. `shared/tools/set_head.js` writes that link and the theme script into each page's
   head (89 pages; run again after adding a page), `shared/tools/bump.js` raises a file's `?v=` wherever it is
   loaded. Checked by pictures of 59 pages and states taken before and after: identical pixel for pixel (two studio
   pictures differ in a part that also differs between two runs of the old site).
2. **The Slate skin (live 2026-11-25).** The token values, the course colour by role (`--c-fill`, `--c-bar`,
   `--c-ink`, `--c-soft`), corners by token (card 14, control 10, small 8, chip 6), the old theme's literal colours
   turned into tokens in the stylesheets, the four pages with their own style blocks and the shell's scripts, the two
   script studios and the credits and privacy pages on the shared tokens, and the tab bar docked to the bottom edge
   (the arcade keeps its floating capsule: its lobby's picture is unchanged). The dark values are in place but shown
   only with a stored `toybox-theme=dark`. `shared/tools/tests/contrast.js` checks 92 pairs in both themes.
3. **ACCA (live 2026-11-25).**
   - *A paper's page is a dashboard* (acca/shared/panel.js, panel.css): the paper's level and name; three figures
     (outcomes learnt, days to the exam, the last mock); the syllabus as a strip of cells; the next part with its
     progress, today's share of the plan and one button; four ways to practise with what waits in each (Review,
     Mistakes, Mixed practice, Mock exam); the exam date as one row that opens; the syllabus as areas that fold, only
     the next part's area open; readiness (the five checks, the mock results as bars over the pass mark, how far
     "Sure" can be trusted). It is drawn from data/outcomes.js alone, which the page now loads itself
     (`Acca.syllabus()`), so it comes with the first paint instead of after about 2 MB of part files; those are
     fetched a moment later, only if the service worker has not kept them, so the study pages still open without the
     network. `node acca/tools/bump_data.js` raises the data version in both places; check_paper.js compares them.
   - *The question screen* (acca.css): the bar as a surface with a hairline; the case beside a rule, the question in
     bold; a round key for one answer and a square one for several; chosen, right and wrong marked by a tick or a
     cross as well as colour (WCAG 1.4.1); I don't know, Not sure and Sure as three buttons of one height; the answer
     sheet white with the verdict as a tinted band; tables in a hairline frame with banded rows.
   - *A part's page, the lesson and the reward* in the same flat surfaces (no gradient heroes, no coloured glow).
   - *The mock exam* (mock.js): before the paper goes in, the page's own dialog shows every question as a numbered
     square (answered, not answered, flagged; a tap goes back to one) in place of the browser's confirm box; on a
     screen 1024 px wide or more a case and its questions sit side by side, the case staying in view, as in the
     exam itself.
   Tests updated with it (smoke, ovf, mock); all nine papers pass.
4. **Browsing pages (live 2026-11-25).** Today leads with the next thing to do: the part opened last as a card with
   its progress and one button in its course's colour (before anything is begun: the level test). Under it the day
   in three figures (cards against the goal, the streak, the week as seven marks; the one-time question about the
   goal sits here until it is answered), the review as one row with what is due by course, the arcade as one dark
   strip, and the courses as a list with each level and its progress. No new texts were needed. Learn, Me, Review and
   the course and level pages keep their structure in the new tokens. 39 rules of 17 classes that no script or page
   uses any more left shared/toybox.css (the pictures of every other page are identical before and after).
5. **Language apps and the rest (live 2026-11-25).** The study pages (chinese/study, review, sentences), the level
   test and the two script studios take the new shapes: the bar as a surface with a hairline, plain icon buttons,
   tabs and buttons with the control corner instead of pills; a course's fill is used wherever white text sits on
   its colour. *Not done:* moving the rules the three study pages share (108 are identical) into one stylesheet.
   It changes nothing a learner sees, and putting them ahead of each page's own rules can change which rule wins in
   states no picture here covers; it waits for a check of every state.
6. **Dark theme on (live 2026-11-25).** Every page but the arcade follows the device (Auto), and Me has Appearance:
   Auto, Light, Dark (kept in this browser as `toybox-theme`; nothing stored means Auto). The script in each page's
   head sets the theme before the first paint, keeps the browser bar's colour with it, follows the device when its
   setting changes while a page is open, and gives Me `window.toyboxTheme` to apply a choice at once. A browser
   without `color-mix` stays light (the course colours' dark roles need it). New tests:
   `node shared/tools/tests/theme.js` (the choice, on every kind of page) and `node shared/tools/tests/ui.js` (39
   pages in every UI language at 320 px and in English at 390, 768 and 1280 px, both themes: nothing off the side,
   no errors; `--all` for every combination).

7. **One tab bar (live 2026-11-25, owner's request after the release).** The arcade's floating capsule is gone: the
   bar is docked in the arcade too, in its dark, at the same place and size as on every other page (measured at
   320, 390 and 1280 px), so a tab does not move when the arcade is opened.

Kept throughout: storage keys, ids and URLs (one new key, `toybox-theme`); the arcade's files (its lobby's picture was
identical before and after every step up to 6; step 7 changes its tab bar only); the selectors the scripts use (the tests changed with the pages they test).
Not checked here: a real iPhone in Safari, and the colour of the installed app's status bar in each theme.

## App shell (2026-11-13): tab bar, Today, Learn, Me

The site feels like an app on a phone (the owner likes Douyin's interface: immersive, minimal chrome, big tap
targets, instant feedback). One shared file draws the shell: `shared/app.js` (`window.ToyboxApp`) with
`shared/app.css`.

- **Tab bar** (Today · Learn · Review · Arcade · Me, icons and labels, fixed, safe-area aware, current tab
  highlighted with `aria-current`): on Today, Learn, Me, the Review tab, course and level pages (both part of
  Learn) and the arcade lobby (dark). Not in practice, lessons, a review session, the level test, a running
  arcade round or its result. Review shows a badge: the items in today's review sets of the courses shown
  (`ToyboxApp.dueToday`, the same count as the Today tile). `ToyboxApp.mountTabs(tab, { dark, lang })` puts it
  at the end of <body>; pages load `shared/app.css`, `shared/review.js` and `shared/app.js` before `shared/toybox.js`
  (level pages also `shared/part-names.js` and `shared/part-goals.js`).
- **Tabs in place** (2026-11-13): Today, Learn, Me and the Review overview are all drawn by shared/toybox.js, so a
  tap on one of their tabs (or any link to them, e.g. the streak chip or the Start card) draws the page in the open
  document instead of loading it: content, tab highlight, title and address (`history.pushState` to the real URL)
  change in the same frame, with no transition. It works from every document toybox.js draws (the four tab pages,
  course and level pages; review/ without `?course=` switches its session styles off to be one of them). Back and
  forward draw the right page (`popstate`), reload and direct loads work as before, each page keeps its scroll
  position while the document lives (top on first show; the open tab tapped again goes to the top), focus moves
  to the new page's heading, and what a fresh load would reset is reset (edit mode in Learn, the open backup). The
  switch happens on the click (finger up), not on pointerdown: a touch starting on the bar can still become a
  swipe (the iPhone Home gesture) or a long press; pointerdown only presses the icon in. Everything else (the
  arcade, a course, a part, a review session) is a page load. A document can opt out with
  `<body data-inplace="off">`.
- **Swiping between tabs** (2026-11-13, `swipeTabs` in shared/app.js): a horizontal drag on Today, Learn, Review,
  Me or the arcade lobby moves to the tab beside it in the order of the bar. The page follows the finger (only
  `transform`, one write per frame), the neighbour slides in beside it, and on release it settles in 240 ms on
  the neighbour when the drag passed 33 % of the width or was a flick (over 0.4 px/ms), else back; the first and
  last tab give 28 % of the finger and spring back; the highlight shows the tab that fills most of the screen.
  For Today, Learn, Review and Me the neighbour is its real page (`.tb-peek`: the page's markup without ids, inert,
  at the scroll position it was left at, drawn when idle after every drawing and at the latest when a drag
  starts) and the switch is the same as a tap (pushState, scroll, focus). The arcade and the tabs beside it load
  a page: a stand-in (background, the tab's name, quiet blocks) slides in and the page loads on release. Only a
  horizontal start counts (after 10 px, |dx| > 1.2 |dy|); `touch-action: pan-y pinch-zoom` on the page keeps up
  and down the browser's own scrolling and every listener passive. No swipe from the 20 px at either screen edge
  (the browser's back and forward swipes), the tab bar, a row that scrolls sideways (My courses, the arcade's
  course tabs), an element with `touch-action: none` (the arcade's wheel), a text field, `[data-noswipe]`, Learn
  while courses are edited, course and level pages, or anywhere without the tab bar. Reduced motion: nothing
  follows the finger and a swipe past the threshold switches at once.
- **Page loads between tab pages** (the arcade, and to tabs from it): no transition. The pages' <head> still has
  the inline `<style>@view-transition { navigation: auto; }</style>` from the earlier crossfade; shared/app.js skips
  every transition (`pageswap` and `pagereveal`) and shared/app.css gives it no animation, so the line is inert and
  can be removed from the pages. The tab bar keeps every tab page, and the files a first visit loaded before the
  service worker took over, in the cache, so every tab address opens offline after a reload. Speculation Rules
  (prerender on pointerdown) were tried for these loads and left out: see the progress log.
- **Speed** (2026-11-13): a tab page runs about 0.25 MB of script instead of 1.3 MB. shared/toybox.js keeps the
  courses, steps, names and part sizes (`SENT_SIZES` for the sentence levels); the part names (`PART_TITLES`,
  `READING_TITLES`, `SENT_TITLES`) are in shared/part-names.js and the goals (`PART_GOALS`, `SENT_GOALS`) in
  shared/part-goals.js, generated by the build scripts and loaded only by the level pages, before shared/toybox.js
  (`nameParts()` fills `part.title` and `part.goal`; without them they stay null). Today's Continue card shows the
  name the study app saved with the part (`ToyboxApp.named`). shared/review.js loads before shared/toybox.js, so
  each page draws once with its review (it used to draw again when the engine arrived). sw.js serves a file with
  `?v=` from the device without fetching it again (it used to fetch every file again after each page, 1.3 MB for
  shared/toybox.js, which also made Chromium rebuild its code cache every time). The tab bar warms only the tab
  pages not kept yet, a second after load. Tab links have `touch-action: manipulation`. The Review tab hides the
  session's top bar from the first frame (it used to show for a moment).
- **Daily goal** (decided by the owner on behavioural-science grounds): cards answered in any study practice
  (sentences, chinese/study), the review and the Hiragana and Hangul studios (`ToyboxApp.answered(key)` or
  `count(1)` in each app's answer function; arcade notes do not count). 10 / 20 / 40 / 60, default 20, picked once on
  Today at first use (a self-chosen goal raises commitment; goal-setting theory, Locke and Latham) and changed
  under Me. Today shows "8 more" and a ring that fills toward the goal (goal-gradient effect). The first time the
  goal is met on a day the study app shows a calm moment once (a ring closing with a check, a soft rising chime
  where the app's sound is on, a short vibration; no confetti; still with reduced motion).
- **Streak**: a day counts when its goal is met (each day keeps the goal it had). Every 7 days met in a run earn a
  streak freeze (at most 2 held); a missed day uses one by itself and keeps the streak (fewer "what-the-hell" quits).
  Worked out again from the days on every read. Me shows the streak, best, freezes and totals (cards practised,
  mastered, days practised); this week on Today (Monday first, ISO 8601) fills days met, shows a day kept by a
  freeze in ice blue and outlines today.
- **Storage**: `toybox-daily-v1` `{ v, goal, chosen, days: { "YYYY-MM-DD": [cards, goal that day] }, shown, carry }`
  (local calendar days; days older than 400 fold into `carry`: streak, run, freezes, best and totals up to then, so
  the key stays under about 10 kB). It travels in the backup code and file (the higher count of each day wins).
  `toybox-last-v1` `{ v, key, url, course, total, at, title }`: the part opened last, written by each study app when
  a part opens and on every answer; `title` is the part's name in every language (`{}` for none), saved by the
  sentences and Chinese apps once their data has loaded (`ToyboxApp.named`). Today reads level and progress from
  the catalog and the name from `title`, so all are in the page language; a record without `title` (from before
  2026-11-13) gets it once: Today loads shared/part-names.js after the first paint, adds the name and saves it. The
  older `toybox-recent` key still works. `toybox-shell-v1` counts visits (an opening of Today
  30 minutes or more after the last) for the install hint.
- **Today** (`index.html`): streak chip (opens Me), goal card (or the goal choice), Continue in the course colour
  (level · part, part name and done/total, opens exactly that URL), or before anything is started a Start card
  (the level test of the only course shown, else Learn's level test chooser), a tile with today's review (one course
  due: straight into its session) and one with the best arcade rank and its pack, then My courses (a row to swipe,
  with the level now). The brand line only until something is started; the install hint only on iPhone and iPad
  in Safari, not from the Home Screen, from the third visit, until closed. Backup links (`#restore=`) go on to Me.
- **Learn** is its own page (`learn/`) so the tab has a URL of its own; course and level pages link back to it.
- **Me** (`me/`): the language picker lives here (Today, Learn, Review, course and level pages and the arcade lobby
  no longer have one; the study apps keep theirs), plus everything that was at the bottom of the home page.
- **Arcade lobby** (rebuilt 2026-11-16, see "Arcade (`arcade/`): the club game"): the neon ARCADE logo, the level
  chip and the settings button; the six course signs; **tonight's set** (the daily challenge: one a day, the same
  rule for everyone, on a pack the player has played, a rank or accuracy goal in the 1-minute mix just above the
  player's best there, +600 XP, kept in `arcade-challenge-v1`, CLEARED with a countdown to local midnight) and the
  nights in a row (`arcade-days-v1`); the deck card (the cued stage, the ladder of four difficulties as the
  difficulty picker, its words to learn, PLAY, the 1-minute mix); the set list of the pack's stages. The packs of a
  course are in a sheet ("the crate"), the settings in another. The lobby scrolls; the shared tab bar stays.

**Pull to refresh (owner, 2026-11-20).** On every page with the tab bar (Today, Learn, Review, Me, course and level
pages, the arcade lobby), pulling down at the top shows a circle that turns, then the page is fetched afresh past
the service worker's kept copy, kept, and reloaded, so a new version shows without closing the app (shared/app.js
`bindPull`, touch only; never on practice screens, `body.fit`). Me shows the build under the copyright line: `BUILD`
in shared/app.js, raised with every push by `node shared/tools/bump_build.js` (with the `?v=` of shared/app.js in
every page), so one number changes whatever part of the site changed.

## Fonts (2026-11-13): served by the site

No page asks another site for a font (before, every page fetched a 12-240 kB stylesheet and font files from Google
Fonts: a third-party request with the visitor's IP on every page, blocked in mainland China). The three families
are cut down to what the pages show and live in `shared/fonts/` (93 kB in 8 woff2 files), declared in
`shared/fonts.css`; every page that uses them has two lines in its <head>:
`<link rel="preload" href="…/shared/fonts/inter-latin.woff2?v=<hash>" as="font" type="font/woff2" crossorigin>` and
`<link rel="stylesheet" href="…/shared/fonts.css?v=YYYY-MM-DD.N">` (the arcade, privacy and credits pages use device
fonts, as before). `font-display: swap`, the same system fallbacks as before; the service worker keeps the files like
any other, so they also show offline.

- **Inter** (interface): one variable file per Google Fonts subset the texts need, with that subset's
  unicode-range and order: latin whole (38 kB, the one file preloaded; German, French and Spanish need nothing
  else), latin-ext (18 kB: pinyin, Hepburn and IPA letters, fetched only where one shows), greek and vietnamese
  (2 kB each: θ, π and two combining marks). The light half of the weight axis is dropped; weights 400-800 as before.
  `'Inter Studio'` is the same files with weights 400-700 for the Hiragana and Hangul Studio, which had always
  loaded four weights (their 800 text shows as 700; to give them 800 like every other page, name `'Inter'` in their
  `--ff-ui` and drop `STUDIO_FAMILY` in the build script).
- **Klee One** SemiBold and **Gowun Dodum** Regular: a 1 kB file with the course glyph (あ, 한: Today's Continue
  card, the level test chips) and a 16 kB file with what the Hiragana or Hangul Studio shows in it (the kana or
  hangul found in the studio's two files, plus the whole hiragana block or the modern jamo).
- **Build**: `python3 shared/tools/build_fonts.py <scratch>` (fonttools, brotli) from the pinned npm packages
  @fontsource-variable/inter 5.3.0, @fontsource/klee-one 5.3.1 and @fontsource/gowun-dodum 5.3.0 (the Google Fonts
  builds; their files are checked by SHA-256), reproducible byte for byte; `--check` fails if a rebuild would
  change a file or a page's preload link is out of date. Run it when text may need a new character (a new
  accented or tone-marked letter, an IPA symbol, a new example word in a studio): a character missing from the
  files shows in the device's font. Each font file's `?v=` in fonts.css is the start of its SHA-256; when
  fonts.css changes, bump its `?v=` in every page (and the preload link when inter-latin.woff2 changes).
- **Licences**: all three SIL OFL 1.1; copyright lines and the licence text in `shared/fonts/LICENSE-OFL.txt`,
  listed in LICENSE and credits/.
- **Checked**: 28 page states in Korean and German (Today, Learn, Me, course and level pages, sentence and Chinese
  parts with lesson, list, practice and the coach sheet, pinyin and IPA pages, both studios with a card and
  practice, review, level test) are pixel-identical to the Google Fonts version in Chromium, with no box moved.

## Spaced review (`shared/review.js`, `review/`) — every course

Leitner boxes for everything mastered in any course: Chinese words, grammar, conversation and idioms;
English and French sentences; Hiragana and Hangul characters (sound drills such as pinyin tones are left
out). A mastered item enters box 1, due the next day. Right: up one box (intervals 1, 3, 7, 14, 30, 60,
120 days); right in box 7: graduated. Wrong: down two boxes (never below 1), due the next day, and asked
again at the end of the session without moving further.

- Days start at 04:00 local time; dates are stored as ISO 8601 (`YYYY-MM-DD`) in localStorage
  `toybox-review-v1` `{ v, items: { "<part key>|<item key>": [box, due, last review] }, log: { day: { course: n } } }`.
- Dates are never moved forward: only items whose day has come are asked. 20 a day per course as today's
  set, least settled first (lowest box, then most overdue), shuffled within the session. When more is due
  (after a break), "20 more" sessions take the rest, 20 at a time, as often as wanted; the Review tab and the
  end screen show how many are due in all.
- One app for all courses: `review/?course=chinese|english|french|japanese|korean` (`chinese/review/`
  forwards there). Its UI languages leave out the language the course teaches. Question makers per kind
  of data (`SOURCES` in `review/index.html`): Chinese (meaning, word, blank, reply), sentences (which
  sentence, what it means, which phrase fits), scripts (reading, character; Hepburn and Revised Romanization).
- Never mixed into normal practice. The Review tab (`review/`, until 2026-11-13 the home page) always has one review card
  (for new visitors it explains the review in two lines): a button per course with items due today, a "done" line or "nothing today",
  "today's set is plenty" with everything due per course (more "20" sets), linking to those sessions,
  then tomorrow's estimate, graduated items and a short encouragement that changes by day. Each course
  page shows its own banner and box distribution (boxes 1-7 and graduated, with tomorrow's estimate), also when
  still empty (with a one-line note), so the review is visible from the first visit.
- A folded "How do the boxes work?" under the box distribution (course pages) and in the review app explains
  box 1, the intervals, graduation, the two-box drop after a miss and the daily amount, in all five languages.
- Items mastered before the review existed join gradually (spread over two weeks) when the home or a
  course page loads. Resetting a part (or characters in the script studios) deletes their review schedule
  too, and the confirmation says so.
- Backups: the code carries the schedule per part as `<box><due day in base 36>` aligned with the
  mastered list (days counted from 2026-01-01; older versions ignore it, older codes still restore);
  the home page also saves and loads `YYYY-MM-DD_toybox-backup.json` files (on the device only).

**Arcade: My review boxes** (pack 00 of each language; written for the demo: since the rebuild of 2026-11-16 a run
is at most 50 words drawn from the boxes that are on, the 60 seconds are the 1-minute mix, there is no all-cards
mode, and the records rule below still holds). Plays only what is in that language's review: pick
boxes 1-7 and graduated (empty boxes cannot be picked), 60 seconds or all cards with the estimated time.
Cards are asked the way their own packs ask them (Chinese words and idioms, grammar blanks, sentence gaps,
Hiragana and Hangul); conversation lines are left out (too long for the lanes). Records count only
60-second runs with every box (time-bound, so scores stay comparable as the word count grows); playing
never moves words between review boxes. A course opens on pack 00 when it holds words, else on pack 01.
A run quit early shows STOPPED instead of a rank, in every pack.
Each pack's 60-second and all-cards buttons show the best run at the chosen difficulty (records are kept per
difficulty; resetting a study part does not touch them). The review-box pack saves only the boxes turned off,
so a box that fills up later is played by default.

**Arcade feel (the demo, until 2026-11-16; replaced by "Arcade (`arcade/`): the club game" below; kept because
the reasons still explain later choices: themes reachable by anyone, ranks from accuracy, WCAG notes).** 60-second runs race a ghost: the best run's 5-second score curve (saved with the record; an even
pace for older records) shows ahead/behind under the time bar, and passing the best shows NEW BEST PACE. A live
rank (from accuracy so far) sits left of the stage; combo milestones (25, 50, 100, …) get a banner and a fanfare.
The result screen counts the score up, stamps the rank with a sound, shows the PERFECT/GREAT/GOOD/MISS breakdown,
the difference to the best and confetti for a new record. Fever climbs in levels (10 FEVER, 20 x2, 40 SUPER,
80 MAX) with a banner and a rising sweep, a "to the next level" count, a background that breathes every two beats,
flowing colours at MAX, and points popping from the lane; a miss in fever shows FEVER BREAK with a falling sound.
Scoring is unchanged, so records stay comparable. Themes unlock with arcade achievements in any pack and at any
difficulty, and each chip says how it was won or what is left (word counts
could leave some players unable to unlock anything): sunset for an S rank, aurora for a 100 combo, gold for SSS, ocean for clearing every stage of a pack
with 3+ stages (difficulties may be mixed), volt for finishing a run on every difficulty. Themes are meant to be
reachable by anyone; harder goals belong in a later achievements list. Bright themes use dark button text (WCAG AA).
Music and hit sounds are synthesized (no audio files): the theme picks the style (neon synthwave, sunset city pop,
aurora ambient, ocean chill, volt electro, gold disco), the pack picks the key and one of two chord loops (neighbouring
packs always differ), and the difficulty adds layers to the same song (EASY sparse, NORMAL full, HARD bass fills and a
drum fill every 4 bars, EXTREME sixteenth hats, busier arpeggio and a crash every 8 bars). Judging, scoring, the miss
sound and the kick on every beat are the same in every theme; levels were balanced by rendering offline (music within
about 3 dB, hits within about 1.5 dB).
Themes show a collection count (e.g. 3/6), each chip names its music style and colours, and the hint says a theme
changes the colours, music and hit sound together.
Ranks: SSS (full combo, 95%+), SS 95%+, S 90%+, A 80%+, B 70%+, C 60%+, D below; F only when life runs out. Stored
records are re-ranked from their accuracy on load, so old records follow the same scale.
Life (common rhythm-game practice): a gauge in green, orange and red with a danger line at 25%; misses drop it fast
with a white trail that drains after, right answers refill it smoothly (PERFECT 5, GREAT 4, GOOD 3). It drains while a
card falls (EASY 2 … EXTREME 3 per full fall, never more than a GOOD wins back), so answering every card right, even
at the last moment, always lasts; a miss costs 7/10/12/15 by difficulty. When life runs out the player chooses
"keep playing" (default: the run goes on but is not recorded) or "end the run" (classic game over). A run where
life never ran out is recorded as usual. The life gauge is the only bar in the HUD; time left (m:ss) or cards done is a small number beside it
(highlighted in the last 5 seconds).
Calm mode and reduced-motion turn the motion off;
nothing flashes more than three times a second (WCAG 2.3.1).

**Adding review to a new app or language:** (1) the app saves `{ mastered: [...] }` under a
`storageKey` listed in `shared/toybox.js` (already required); the home and course pages then keep the
review in step with that list by themselves (new items join, items no longer mastered leave) and include
the parts in banners, distribution and backups; (2) on mastery call
`ToyboxReview.enroll(\`${storageKey}|${itemKey}\`)` and on reset `ToyboxReview.removePrefix(storageKey)` (load
`shared/review.js`); (3) in `review/index.html` add the course to `COURSES` and, if its data is a new
kind, a `SOURCES` entry (key pattern, data file, items, questions).

## Chinese situational conversation

Every HSK level has a third kind next to words and grammar: `talk`, 2 parts of 30 everyday exchanges
(10 situations of 6 each, e.g. HSK 1 greetings and shopping, HSK 6 crisis handling and legal matters).
An exchange is A says something, B replies; the learner practices B. Questions: pick the reply that fits A
(wrong replies come from other situations first), put B's words in order, B's meaning, and listening.

- Source: `chinese/data/src/hsk<N>-talk.txt`, one exchange per line
  `situation|A|B|A en|B en|A fr|B fr|A ja|B ja|A ko|B ko`, situations as `@id|Chinese|en|fr|ja|ko`,
  `=== part 2` starts the second part. Write all four translations together; lines are original.
- Build: `python3 chinese/tools/build_level.py <N> <word parts>` adds `talk` and `situations` to
  `chinese/hsk<N>/data.js` (pinyin with tone changes, word tiles of at most 12). Words outside the HSK
  lists get fixed readings in `OVR` so they are read as words, not one character at a time.
- Check: `python3 chinese/tools/check_talk.py <N>` lists words above the level or outside the lists.
- Saved progress: `zh-hsk<N>-talk-<n>-v1`, keyed by the B sentence, so reordering lines keeps progress.
- The arcade still uses only the word parts.

## How a studio app works (copy `hangul/` for a new one)

- One `index.html` per app plus `i18n.js` (translations) and `og.png` (link preview, 1200x630).
- Data array of cards: `{ char, romaji, say, cat, mnemonic, example: { word, romaji, meaning } }`.
  `say` is what speech synthesis reads. `cat` is the group id listed in `CATEGORIES`.
- Look-alike pairs: `CONFUSABLE = [[a, b, 'English tip'], ...]`; translated tips in `i18n.js`
  in the same order.
- Pronunciation shown per UI language: `I18N.sound[lang][char]`; English uses `romaji`.
- Practice: a card is mastered after 2 correct in a row (3 after a miss); 5 cards rotate.
  Finished groups offer a 10-question review that leaves saved progress alone.
- Progress is saved in `localStorage` under a unique key (`<app>-studio-v1`) and must be listed
  with `storageKey` and `total` in `shared/toybox.js` so home, course pages and backups see it.
- Speech: `Sound.utterance()` sets the language tag (`ja-JP`, `ko-KR`; Chinese uses `zh-CN`).
- After changing `shared/*` or an `i18n.js`, bump `?v=YYYY-MM-DD.N` everywhere it is loaded.
- Fonts are the site's own files (`shared/fonts.css`, see Fonts; no page asks another site for one, so they also
  work where font services are blocked); color tints use `rgba(var(--c-rgb))`.
- Test locally: `python3 -m http.server 8765` in the repo root, ## English and French courses (sentence based)

Words alone are too easy for these learners (many basic words are known or shared between English
and French), so these courses teach everyday sentences. Steps carry plain names instead of level
codes; internally (ids, folders, data files, saved progress) they keep the CEFR codes:
a1 First steps, a2 Everyday life, b1 Sharing your views, b2 Arguing your case. Then two advanced
(around C1) steps: `idioms` (160: each English idiom paired with a French idiom of the same meaning,
e.g. raining cats and dogs / il pleut des cordes) and `writing` (160 long sentences: linking words,
essays, emails, reports). The first four follow the CEFR (the international framework); parts are
grouped by situation. No exam names are used.

- One sentence set serves both courses: each line of `sentences/src/<level>.txt` is
  `part|English|French|Chinese|Japanese|Korean`, with the key phrase in [brackets] in English and
  French. The English course shows the other four as translations; the French course likewise.
  Write all five together; sentences are original (never from textbooks or exams).
- Build with `python3 sentences/tools/build.py <levels>` (checks brackets and duplicates), add the level step with `href` and
  `makeParts('sentences/', 'en-<level>', {...})` (and `fr-`) in `shared/toybox.js`, copy
  `english/a1/` and `french/a1/` to the new level, add the level id to the `set` pattern in `sentences/index.html`, and add the part names to `kinds` in
  `shared/toybox.js` and `sentences/i18n.js` in every language.
- Practice: each sentence goes through 4 steps (choose it from the meaning or by ear, fill in the
  key phrase, put the words in order, type it). A mistake goes back one step; the dots show the
  step. Typing ignores case and punctuation, accepts English contractions both ways, accepts French
  answers without accents (with a reminder) and either gender ending (fatigué/fatiguée).
- Review is the same as in the other apps (a 10-question review of the part that keeps progress).
- Speech: en-GB for English (British spelling, e.g. favourite), fr-FR for French.
- Long sentences (more than 12 words, `LONG_WORDS` in the app and `LONG` in build.py): the typing
  step asks only for the key phrase, and the ordering step keeps the key phrase as one tile and
  groups the other words (at most about 12 tiles). build.py checks that brackets sit on word boundaries there.
- Step names live in `shared/toybox.js` (steps) and `sentences/i18n.js` (`levels`, used in the app title).
- The rebuilt levels use the same app: a part written `kind.N` in the source (`grammar.1`) is part N of that kind,
  `@title kind.N|en|fr|zh|ja|ko` names it (the app shows it in the title; `C2_TITLES` in shared/toybox.js shows it
  on the course pages), and a conversation line has ten columns (what A says in five languages, then B's reply
  with the brackets). The reply is the card studied; A's line (`ctx` in the data) stands above every question, the
  first step asks for the best reply to it, and apps that know nothing of `ctx` (review) use the replies alone.
  C2 (`sentences/src/c2.txt`): grammar 2 x 40 (inversion, clefts and emphasis; subjunctive, conditionals, modal
  perfects, participle clauses and concessive patterns), conversation 2 x 30 (debate and diplomacy; irony,
  understatement and banter), example sentences 1 x 40 (one precise C2 word in brackets per sentence, until the
  word parts exist), reading 1 x 24. English C2 words and French C2 words (2026-11-12) are sets of their own
  (`en-c2`, `fr-c2`), see the progress log. `fr-c2` also declares `@shared c2`: its -lessons and -notes files explain
  the shared grammar and conversation parts for the French course (in en, de, zh-Hans, ja, ko), stored in data/fr-c2.js;
  the sentences app adds them to the shared data when the French course opens a shared part (the English course is
  unchanged and has no lessons or notes for them yet).
- Every part says why it is worth learning and what you can do after it: `@goal part|example en|example fr|why x5|can
  x5` in the source (`{ex}` in "why" becomes the example in the language taught, so one line serves both courses).
  A source that declares `@cols`/`@taught` writes its `@title` and `@goal` lines in its UI languages only (the columns
  but the taught one); `@names` after them lists more. The English course sources (en-a1, en-a1-reading, en-sounds)
  have `@names en fr zh-Hans ja ko` (2026-11-11): its pages offer no English, but the home and course pages do, and
  without `en` their part names showed "undefined", then French. Every part name and goal of the English course
  now has English, Chinese, Japanese and Korean (and French). From A2 on, English levels write German instead of
  French (`@cols en de zh-Hans ja ko`, `@names en de zh-Hans ja ko`). Sounds and A1, written before German, got a
  `de` column next to `fr` on 2026-11-12 (`@cols en fr de zh-Hans ja ko`, `@names en fr de zh-Hans ja ko`), and so
  did the C2 shared with the French course (`sentences/src/c2.txt` now declares `@cols en fr de zh-Hans ja ko`,
  `@taught en fr`, `@names en fr de zh-Hans ja ko`; the data gained `cols`, which every reader of it already uses).
  The French course's sounds and A1 (`@cols fr en zh-Hans ja ko`) got their `de` column right after `en` on
  2026-11-12 (`@cols fr en de zh-Hans ja ko`), so the live French course has German throughout.
  The app shows "Why learn this / When you finish, you can" on top of the list and "Now you can" on the finish
  screen; the level page shows the can-do line under each part (`SENT_GOALS` in shared/part-goals.js, a block
  build.py writes, like the part names in `SENT_TITLES` of shared/part-names.js and the sizes in `SENT_SIZES` of
  shared/toybox.js). C2 has goals for all six parts. Chinese has goals for pinyin, every grammar and conversation part of HSK 1-6,
  idioms and everyday and screen Chinese (33 parts): `chinese/data/src/part-goals.txt` (`<set> <kind> <n>|example|why x4|can x4`,
  en, fr, ja, ko), built by `chinese/tools/build_goals.py` into `chinese/<level>/goals.js`, one file per level
  (study app: on top of the list and the lesson, and on the finish screen; a part loads only its level's file) and
  the PART_GOALS block in shared/part-goals.js (level pages; only the "can" line of each part goes there, like
  SENT_GOALS, since that is all a level page shows). "Can" lines
  only claim what the part trains (recognising, understanding, choosing a reply), never fluent speech. Next: the word
  and example-sentence parts (123).
- Word notes: under a word (list cards and the answer sheet of word and typing parts) the study app shows how its
  characters are built (meaning part + sound part, two meanings combined, or a picture), its measure word, and how it
  differs from words it is easily confused with (二/两, 会/能/可以, 看/看见, 点/小时…). Source:
  `chinese/data/src/word-notes.txt` (only analyses found in standard textbooks; disputed or simplified-away origins
  are left out), built by `chinese/tools/build_word_notes.py` into `chinese/data/word-notes.js`. HSK 1: 70 characters,
  49 measure words, 19 notes (163 of 294 words have at least one).
- Conversation lessons: HSK 1's two conversation parts open on a Lesson tab too
  (`chinese/study/lessons/hsk1-talk.js`, listed in `TALK_LESSONS`): one section per situation with how people really
  use the exchanges (你好吗 is rare as an opener, answering with the verb instead of "yes", 几位, 喂 wéi, 1 read yāo…).
- Tones in words: with a Chinese voice, word parts also ask "which tones do you hear?" for words of two or more
  syllables (options are the word's pinyin with one syllable's tone changed).
- Typing like a phone: typing parts alternate between typing the pinyin of the characters shown and, from the
  meaning alone, typing the pinyin and then picking the characters among words that sound alike (never one with the
  same meaning).
- Grammar lessons: a grammar part can have a "Lesson" tab like the pinyin parts (`chinese/study/lessons/<level>-grammar.js`,
  listed in `GRAMMAR_LESSONS` in chinese/study/index.html). Sections group the patterns by use (questions, 不 and 没, place
  before the verb, measure words…), explain word order, contrasts and common mistakes in en, fr, ja and ko, and show
  each pattern's example sentence from the level data (tap to hear). Every pattern of a part appears in exactly one
  section. Done: HSK 1 (11 sections, 48 patterns). Next: HSK 2-6 (10 parts).
- Reading (`sentences/src/<level>-reading.txt`, built into the same data file): each text has a title and body in
  the five languages and four questions in English and French (gist, detail, inference, a phrase in context), the
  right answer first in the source. A card is one question: it shows the question, then the text with a play button
  (the system voice reads it) and its translation folded underneath; two right answers master it. The list shows
  the texts. The review asks the same question with the text.
- Done: A1 meet/daily/out, A2 past/plans/health, B1 opinions/work/stories, B2 debate/society/tact,
  idioms feelings/effort/chatter/sayings, writing linking/essays/emails/reports.
  Next ideas: a listening-only review, or more advanced parts (abstract topics, hedging and nuance), 40 per part.

then Playwright (Chromium is
  preinstalled) at mobile (390x844) and desktop widths, light and dark; no page may ask another host for anything.
  Report anything not tested (e.g. real Safari) instead of claiming it works.

## Guiding principle (all five languages)

Learning should feel fresh and quick, not like exam drill: keep the tempo fast, vary the question
types, and keep bringing in something new that wakes the brain up. Exams (HSK, JLPT, TOPIK, CEFR)
set the scope, but every new step should also pass this check: is it short, varied and fun?
- Right answers move on by themselves (after the word or sentence is spoken); a wrong answer waits
  for Next so the learner can read the correction. All four practice apps do this, with an "Auto next"
  switch in settings (on by default, saved per app).
- Fit-to-screen practice (all study apps: Chinese, sentences, review, Hiragana, Hangul): `shared/study.css`.
  While practising, the page fills the screen and never scrolls; the answers sit at the bottom (thumb zone,
  always in the same place) and the question stands centred above them without a box, a little larger when
  there is room (a long question starts at the top and scrolls inside, "safe" centring) (Hiragana and Hangul, whose card holds its answers, use `.holds-answers`), and the answer, the explanation and Next rise in a bottom sheet
  (`.answer-sheet.up`). `shared/study.js` turns long answers (over 16
  characters: conversation replies, sentences) into a row of large cards to swipe, one at a time, with numbered
  circles 1-4 under it; tap the one you want (keys 1-4 still work). Choosing by swiping a card up was taken out (2026-11-11): it was
  easy to set off while scrolling. In "put the words in order" questions the build area
  and the tiles fold away under one button ("단어 조각 펼치기 / 접기"): a question starts with its tiles out unless it does not fit beside them,
  and once opened they stay open while the same question is on screen. Answers in the 2x2 grid all have one height (76 px, 64 px on short
  screens, room for two lines), so a long meaning never makes its box or row taller, and a note in brackets at the
  end of a meaning ("아기, 자기 (애칭)") is set smaller and paler. A kind with a single part shows no part number in
  the study app's title. Sentence typing questions keep the normal page, since phone keyboards cover a fixed
  screen. On iPhone Safari (`@supports (-webkit-touch-callout: none)`) the page and the sheet keep room for the
  toolbar drawn over the bottom. Checked in Chromium at 402x874, 390x664, 375x560 and 1280x800.
- Pinyin lessons: the tones, initials and finals parts open on a Lesson tab (before List and Practice) until
  something is mastered: short sections in en/fr/ja/ko with examples to tap and hear, a pitch chart on Chao's
  five-level scale (55, 35, 214, 51) where tapping a tone plays 搭/答/打/大 (dā dá dǎ dà) while a dot runs along its line, mark placement, tone changes (3+3, 不, 一), aspiration (b/p), the j q x and
  retroflex groups, the buzzing i, simple, compound and nasal finals, and spelling shortcuts (iu, ui, un, ü → u).
  The pinyin level page shows each part's lesson size and topics (`lessons` in the catalog).
  Content: `chinese/study/lessons.js`, loaded only by pinyin parts. A lesson tab can be added to other parts the
  same way.
- Part names and themes (all of Chinese): every part has a short name in every UI language, shown on the level
  page (with "Part n" under it), in the next-part card, in the study app's title and under each arcade stage.
  Names live in data.js (`titles`) and in the generated `PART_TITLES` block of shared/part-names.js (one line per set,
  written by the build scripts; don't edit by hand). Words are grouped by theme: `chinese/tools/group_words.py <N>`
  sorts a level's words with `themes.classify` (English keywords, then characters, then part of speech) into
  parts of about 50 and writes "=== part: <themes>" lines into `hsk<N>-words.txt`; a theme with more than about
  60 words fills parts of its own in frequency order (몸과 건강 · 기본, · 심화), small themes share a part.
  `chinese/data/src/themes-override.txt` holds hand-picked themes for words the keywords miss, and
  `chinese/data/src/part-names.txt` hand-written names for mixed parts and conversation parts (part numbers follow
  the source, so check it after regrouping). HSK 1 is grouped by hand. Grammar parts are "Core patterns" and "More
  patterns and nuance", conversation parts have hand-written names, idioms come in three
  themed parts (effort and success, people and feelings, situations and wisdom). Theme names: `themes.py`.
- Both moods are addictive by design: learning is clean but every interaction has weight and a satisfying
  finish (cards that lift, snap ready and launch); the arcade adds dopamine on top (neon, fanfare, combos).
- Two moods, kept apart: learning pages are calm and quiet (paper colours, hairlines, no neon or glow; the course
  page's way to the arcade is a hairline text link), and the arcade alone goes loud (neon, motion, fanfare).
- Learning pages are light only (no dark mode): calm paper colours suit study. Every page declares
  `color-scheme: only light` so browsers don't darken it by themselves. The arcade keeps its neon dark look.
- No music on learning pages (taken out 2026-11-11: it did not help learning). Study apps play acoustic marimba /
  woodblock effects (`shared/cafe.js`, effects only; an old page's music button is removed); the arcade keeps its own
  neon synth sounds. iOS itself lowers other audio while the system voice speaks; a web page cannot change that.
  Every tap, click or key press (re)starts the audio (Safari keeps it "suspended" or "interrupted", e.g. after the
  spoken words), an effect asked for while it is starting plays once it runs, and the silent-switch override
  (`audioSession` "playback") is set on touch devices only.
  On phones and tablets (coarse pointer) the effects path of the study apps and the arcade cuts below 160 Hz:
  the speaker cannot play that bass, but it makes the speaker protection turn the whole output down. Desktops keep
  the full sound.
- Keys follow the physical position (`event.code`), so AZERTY and QWERTZ work: number keys in all study
  apps (1-4 choices, 1-9/0 word chips, Backspace takes the last chip back); in the arcade 1-4, numpad,
  QWER and arrows (left, up, down, right). Word order checks itself when the last chip is placed.
- Design (editorial, see the "Editorial refresh" block at the end of `shared/toybox.css`): layered
  surfaces via `--shadow-1` / `--shadow-2` / `--shadow-press` (hairline ring, two soft drops, top
  highlight); warm espresso dark mode; language tiles in warm stone with serif glyphs (`--ff-serif`);
  course colours only in progress bars and a deep, desaturated Continue card; the arcade card is matte
  onyx with corner aurora and a hairline gradient border; headlines at -0.025em, tabular numbers.
  Nothing started shows "N steps · Start →" (no bar) or a Start badge; anything started shows at
  least 1%. CJK tiles carry `lang` and a per-script serif stack (Mincho / Song / Myeongjo, system
  fonts only); card text uses `word-break: keep-all`. The backup card sits in the course grid and
  grows when opened.
- Desktop layout (1024px and wider; phones and tablets keep the single column): pages widen to
  1120px; the home page shows three course cards per row; course and level pages split into a
  sticky left column (header and Continue card) and the step list on the right; the word and
  sentence lists in the study apps spread out, while practice stays a focused 720px column.
- Word order questions (Chinese study app and sentence app) start with the first word placed when there
  are 4 or more tiles, since other valid orders mostly differ in how the sentence starts
  (认识你我也很高兴 / 我也很高兴认识你); single words around 和 / and / et / or / ou may also swap.
  A wrong order shows the right sentence.
- Auto next (a right answer moves on by itself) is off by default in every study app and remembered
  once turned on (stored as `autoNext`; the older `auto` field is ignored).
- Readability for every age (checked with axe-core, WCAG 2.1 AA): the third grey passes 4.5:1 in both modes,
  labels are at least 13 px, touch targets at least 44 px (WCAG 2.5.5), course colours used as small text or under
  white text use a deeper shade. The look stays the same otherwise.
- Level pages: a "continue / start" button for the next part (the first started but unfinished one), and section
  chips (words, grammar, conversation with finished/total parts) that stay at the top and follow the scroll.
- Guidance: "How Toybox works" in three steps (learn, review, play) opens from Me (it was a link at the bottom of
  the home page until 2026-11-13). Each study app shows "How practice works" once on its first practice (dots, or the four
  sentence steps; again from Settings), and mastering an item shows "Into review box 1 · back tomorrow"
  (shared/review.js: `toast`, `mastered`, `coach`).
- Help for any visitor: on iPhone and iPad in Safari (not from the Home Screen) Today shows, from the third visit,
  a small line on adding Toybox to the Home Screen (closed for good with ×); the backup under Me says Safari may
  clear saved progress after a week without a visit. Study
  apps and the review say once per language when the device has no voice for it. Pages ask the browser to keep
  the site's data (`navigator.storage.persist`).
- Prefer new question types made from existing content (e.g. putting a grammar sentence's words in
  order) over more of the same.

## ACCA exam prep (`acca/`, started 2026-11-19, UTC)

Owner, 2026-11-19: the arcade's release waits; the language part is kept up; an ACCA exam-prep app is built in
`acca/`, Business and Technology (BT) first, with the aim that studying only this is enough to pass. Rules in
CLAUDE.md ("ACCA exam prep"); format of the content in `acca/tools/FORMAT.md`.

Owner, 2026-11-29: PM and FM are switched off (`OFF_STEPS` in shared/toybox.js: hidden, not deleted; their pages,
data and saved progress stay, and their own pages still open; the course's page lists them, closed, under "Later"). The
course lists BT, MA, FA, LW, FR, TX, AA, in that order.

Owner, 2026-11-29: OpenTuition's free lectures are offered on the seven papers' study pages: a line on each outcome's
row and on its lesson's first card opens a sheet of the videos matched to it, played in YouTube's player
(youtube-nocookie) only when tapped; offline or blocked, the chapter's page on OpenTuition is left. Only video ids
and links are kept (OpenTuition's licence forbids copying its notes). Data: acca/<paper>/data/lectures.js, built by
acca/tools/lectures/ (fetch.js collects the chapters, sections and video ids; one agent per paper matches them to the
outcomes and a second checks every match, match.md; build.js writes the file). Rerun fetch.js and the matching when
OpenTuition changes its videos. LW: OpenTuition teaches the English variant, the app the global one, so its
international trade and dispute outcomes have only a chapter link.
Timed sections (2026-11-30): BT's chapter-long videos are split into sections found in their captions
(raw/segments/bt.json), and 72 BT outcomes play from their own section ("from 12:30 · 4 min"; match.md); 48 AA
outcomes likewise (11 of its 16 long videos so far). The player keeps to the section (lecture.js). The other papers'
long videos wait for their captions: acca/tools/lectures/TODO.md.

**The exam it aims at** (ACCA pages found by search; accaglobal.com could not be opened from the build machine, so
medium-high certainty; check there before sitting it): on-demand computer-based exam, 2 hours, 100 marks, pass
50%. Section A: 46 objective test questions (30 x 2 marks, 16 x 1 mark); Section B: 6 multi-task questions of 4
marks, one per area A-F. Question types: multiple choice, multiple response (no part marks), matching, number entry;
in multi-task questions also drop-down, drag and drop, gap fill and hot spot (drawn here as the four kinds).
Other sources say BT may be replaced in ACCA's new qualification from 2027 (low-medium certainty).

**How it teaches.** Each outcome of the syllabus: a short lesson (points, terms, a worked example, common traps),
then exam-style questions until three different ones are right at the first try in a row, one of them worth 2
marks (the outcome is then learnt and enters the spaced review, shared/review.js, group `acca-bt`); every answer
explains why the key is right and why the chosen wrong option is wrong. Mixed practice interleaves what is learnt,
weak outcomes more often (practice testing, spaced and interleaved practice: Dunlosky et al. 2013, high certainty
for the first two, medium-high for interleaving). Timed mock exams like the real one (no feedback until submit,
saved as you go, submitted when time runs out), with marks by section and area and the outcomes to go over; until
all six areas are in, a mini mock covers the areas that are, at the exam's pace. A readiness panel asks for the
whole syllabus learnt and the last three full mocks at 65% or more (a margin chosen above the pass mark; no standard).

**Files.** `acca/index.html` (papers), `acca/bt/index.html` (areas, parts, review, mock, readiness),
`acca/bt/study/` (`?set=<part>`, `?mode=mixed`, `?mode=review`), `acca/bt/mock/`, `acca/shared/engine.js` (the
four question kinds; marking, mock building and marking also run in Node), `acca/shared/acca.js` (bank, progress,
mock history), `acca/shared/acca.css`, `acca/bt/data/outcomes.js` (areas, parts, outcomes; `meta.content` lists the
parts with content) and one file per part (`a1.js` ...). Tools: `acca/tools/check_bt.js` (format, keys, a reason for
every wrong option, coverage, near-duplicate stems, key positions and lengths, `ids.lock`), `acca/tools/test_score.js`.
Saved: `acca-bt-<part>-v1` (`{ mastered, st, last }`), `acca-bt-mock-v1` (the paper in progress), `acca-bt-mocks-v1`
(results). The Learn page links to it; the backup carries the parts and their review schedules.

**Content and checks.** All original. The syllabus (`outcomes.js`) follows ACCA's syllabus and study guide for exams
from September 2026 to June 2027 (read on accaglobal.com 2026-11-19; ACCA lists no changes from 2025-26): its area,
subject-area and outcome codes, with every outcome in this app's own words and a few close outcomes taught together.
Checking it against the guide changed area A: nine subject areas (A8 Environmental and sustainability factors is
new, Competitive factors is A9), 11 outcomes added (how organisations differ, the agency relationship, legal duties
for data protection, cost behaviour, government responses to demographic change, the accountant's changing role,
the value network, the activities that make an organisation competitive, and the three of A8), and three outcomes
taught before are outside the syllabus (employment law, consumer protection, maximum and minimum prices): they keep
their ids and content with `off: true` and are never asked. Part ids never change, so part `a8` is code A9 and part
`a9` code A8; the pages show and sort by the code. Areas B to F are listed outcome by outcome, without content yet.
Target per outcome: about 12 questions (about 60% multiple choice, 20% multiple response, 10% matching, number entry
where numbers come up), and one multi-task question per part; an item is used only once a second session has solved
it blind (`solve`) and a third has checked facts and wording (`fact`).

**Phases.** 1: the app, the tools and area A (8 parts, 32 outcomes). 2-6: areas B to F, then the full mock and the
readiness panel count.

**Phases 4-6, live 2026-11-20: BT complete.** Areas D Leadership and management (D1-D6), E Personal effectiveness and
communication (E1-E5) and F Professional ethics (F1-F4): 34 outcomes, 34 lessons, 504 questions and 30 multi-task
questions. Same pipeline. Blind solvers agreed with every key (564 of 564 items); four items they found arguable were
reworded (mtq-d6-02-1, f1b-07, e4a-14, d1c-10). Fact checks found no wrong key; fixed: Belbin items and IESBA
public-interest sentences that followed the published wording too closely (rewritten in scenarios and our own words),
a whistleblowing item keyed on "good faith" (a test some countries have dropped; now "an honest belief that it is
true"), integrity's "recklessly", self-review covering the work of others in the same firm, and a lesson that said
every body merges its codes. With all six areas in, the whole syllabus is in the app: 116 outcomes, 116 lessons, 1805
questions and 64 multi-task questions; the mock exam is now the real paper (46 objective test questions and 6
multi-task questions, 100 marks, 120 minutes), and the readiness panel ticks "the whole syllabus is in the app".
Not yet checked: difficulty against the real exam (next: the owner sits ACCA's own specimen exam and compares).

**Phase 3, live 2026-11-20.** Area C: C1 Accounting and other business functions, C2 Accounting and finance
functions, C3 Regulation and financial crime, C4 Financial information, C5 Financial systems and technology, C6 Internal
controls, C7 Advances in technology; 26 outcomes, 26 lessons, 398 questions and 14 multi-task questions. Same pipeline
as area B. Two blind solvers agreed with 425 of 426 keys (the one miss, c5a-15, was the solver's: paying suppliers
sooner lengthens the cash cycle); one arguable row was replaced (c1c-15). Fact checks of every question and of all 26
lessons found no wrong key; fixed: definitions of internal control and internal check that followed the textbook
wording too closely (reworded throughout c6), a record-keeping point that echoed one country's law, "external audit is
required for most companies" (now: above a size limit), "expensed" for depreciated machinery, and a four-part picture
titled as the fraud triangle.

**Phase 2, live 2026-11-20.** Area B: B1 Formal and informal organisation, B2 Organisational structure, B3
Organisational culture, B4 Committees and corporate governance, B5 Sustainable business practices; 17 outcomes,
17 lessons, 265 questions and 10 multi-task questions. Written one part per agent from FORMAT.md; then two blind
solvers (no keys) agreed with every key (285 of 285 items, multi-task parts included), one row they found arguable
was reworded (b2d-08); a fact check of every item and a second one of all 17 lessons found one wrong syllabus
reference (b4e: A2(a)), a study wrongly put to Mayo himself (the bank wiring room was run by his colleagues) and an
unclear stem (mtq-b5-02-1), all fixed; nothing looked copied. The mini mock now covers areas A and B. Scale pictures
let long labels wrap and lean inwards at the ends.

**Phase 1, live 2026-11-19.** Area A in the 2026-27 syllabus: 9 subject areas, 37 outcomes taught (3 more kept off),
lessons for each, about 600 questions and 9 multi-task questions. Written by twelve sessions; then calibrated
against ACCA's own BT specimen exam, its three latest examiner's reports and its technical articles (read privately,
nothing copied): the exam's shapes are enforced by `check_bt.js` (1 mark: one of 3, True/False, or TWO of 3; 2 marks:
one of 4, TWO of 4-5, grids of up to 4 rows; multi-task questions as two 2-mark tasks with part marks in Section B;
almost no calculations) and its styles checked per part (gap fill, True/False grids, statement pairs, NOT/FALSE,
named-person cases, distractors one qualifier from the key); topics the examiners stress were added (marginal
revenue and MC = MR, aggregate demand, stewardship theory, who gains from inflation, applying data protection
principles strictly to the facts, AI's part in accounting). Every item was solved blind by a separate session (all
keys agreed, 529 of 529 in the last round) and checked for facts and wording by another, against ICO guidance and
ACCA's material where it applies; an item whose key or stem changed was solved blind again. Answer options keep
their order where it matters (True/False, "1 only / Both"); matching rows are shown in an order of their own per
question. Tests (headless Chromium, Linux): the BT page, a lesson, wrong and right answers, an outcome learnt and in
the review, mixed practice, a mini mock answered with the keys (100%), a reload that resumes it, the time running
out (submitted), no request outside the site, no page errors; `test_score.js` 26/26, `check_bt.js` 0 errors and 0
warnings. Not tested: a real phone, Safari/iOS, Firefox, the backup link carrying ACCA progress, a screen reader.

**In the course list, and lessons as decks (owner, 2026-11-20).** ACCA is now a course in `COURSES` like the
languages: a card in the Learn grid (tile "ACCA", its own blue, the edit toggle), Today "My courses", Continue, the
daily goal and the streak (the study page calls `ToyboxApp.opened/named/answered`). acca/index.html is its course
page and acca/bt/ its level page, both drawn by shared/toybox.js; the BT page adds its own panel (review, mixed
practice, the mock, readiness, mock results) when toybox.js signals `toybox:drawn`. The 36 subject areas are its
parts in code order, the ones without content shown as "soon"; course-wide review links go to the app's own review
(`reviewHref`), and its review group is the course id `acca`. A lesson is now a deck of cards that fills the screen
and swipes: the big idea (one sentence and an icon), the key points two to a card with headings, a picture drawn in
the page (a 2x2 matrix, Porter's five forces, the value chain, a cycle, a cause-and-effect flow, a comparison table,
a scale, or economics curves in SVG), the terms as flip cards, the worked example one step per tap, the traps as
wrong -> right, and a quick check (the cards sit on a rail moved by transform, since 2026-11-20: Safari's scroll snapping
ignored or undid the Next button and let the dots fall behind; no swipe, by the owner's choice the same day, because
selecting a word to look it up moved the card: Next, Back, the dots and the arrow keys); every area A lesson was rewritten for it (`tldr`, `icon`, points as `{ h, t }`,
`visual`, traps as `{ wrong, right }`, `check`; FORMAT.md, checked by `check_bt.js`).

**A part's own page, and questions with care (owner, 2026-11-20).** A part (`study/?set=a1`) opens on its own
page: a header with the part's meter and "Continue" to the next outcome not learnt, then every outcome with its
state (learnt with its review box, in progress, not started); tapping one offers its lesson or its questions (or
"Practise again" once learnt, which never undoes mastery), and `&o=<outcome>` opens one lesson directly. The bar's
arrow leads back to the part's page. The question screen got the deck's look: chips for the outcome and the marks,
three dots for the run of right answers that learns the outcome, a long stem split into the case (in a box) and the
ask (in bold), gaps drawn as gaps, the task in words ("Choose TWO" with a count, "Answer each row", "Type the
number"), grids as rows of tap buttons instead of drop-downs (the mock exam too), and a sheet with a coloured
verdict, the right answer in words when missed, the explanation, and "Outcome learnt" with a check on the third
right answer. Sound (redone 2026-11-20 after the owner's play: no sound on the browsing pages, sound once inside,
addictive, and no tune per lesson card since reading takes long): turning a lesson card or a mock question is one
soft woodblock tap, the same every time (the Chinese app's tap; a noise brush tried first sounded wrong); the reward is in the answers: each right answer in a run
climbs a step (a marimba pair that rises like a combo, with a bell glint from the second on), a miss is a soft low
wood note, an outcome learnt rings out (a marimba run, then a bell sparkle, `bell`), the last outcome of a part
rings fuller, the end of a list and a mock exam sound by the result; a term card flips with a brush and a tick, each
step of the worked example taps and its answer rings a bell. A sound switch sits in the bar of the study and mock
pages (`acca-prefs`); the daily-goal chime comes through `ToyboxApp.answered`.
Sound review (2026-11-20, by measurement: every sound rendered offline through shared/cafe.js and read by ITU-R
BS.1770 momentary loudness, also behind a 300 Hz high-pass standing in for a phone's speaker; no listening test).
Found and changed: (1) the miss (196 and 147 Hz) had 99% of its energy under 300 Hz, so a phone played it 17 dB
under a right answer, next to nothing: it is now G4 to E4, a falling minor third a phone can play, as far under a
right answer as the Chinese app's miss is under its right answer (about 4.5 dB); (2) a one-tap answer sounded its
pick tap and its verdict at once, which blurred both and made a miss on a phone sound like a page turn: the tap is
gone there (several picks before Check still tap, climbing); (3) moves that had no sound get the page tap (the next
question, a lesson or the questions opened; not the step into a result, which has its own sound), and a pick in the
mock taps as in practice; (4) the worked example's answer bell rang as loud as a right answer: lowered (shown, not
earned); (5) the app's daily-goal chime is the same rising run as this page's rewards and could land on them: one
celebration at a time (the end of a list stays silent while the chime is due or sounding; an answer that also
learns an outcome keeps its own sound and the goal card comes without its chime). Levels now, phone figure: moves
-33 to -28 LUFS, the example's answer -26, a miss -27, a right answer -23 to -21, rewards -19 to -16.
Correction the same day (the owner: a wrong answer makes no sound on the phone). That reading overrated low notes:
BS.1770 is made for programme loudness at normal level and is nearly flat down to 100 Hz, and the 300 Hz speaker
was assumed. A marimba note here is a pure tone, so the G4 to E4 miss left almost nothing on the phone, and with
the pick tap gone from one-tap answers nothing audible was left at all. The yardstick is now LAFmax (A-weighting
and the Fast time weighting, IEC 61672) behind a speaker model set from the owner's phone (it plays a 620 Hz tap
and not a 392 Hz note: a 4th-order high-pass at their geometric mean, 493 Hz; no standard exists). On it the old
miss was the quietest sound of all, 14 dB under a right answer. The miss keeps G4 to E4 and now sounds the same
two notes an octave up with it (784 to 659 Hz, where the right answer and the tap are heard); that layer's level
(0.16) is the one, of every level from 0.02 to 0.32, that puts the miss 4.5 dB under a right answer on the phone
figure. Phone figures now: moves -32 to -28 dB, a miss -25, a right answer about -20, rewards -19 to -16. Still not
heard by anyone but the owner: the measure is a model. The language apps' wrong notes (220 Hz; 220 to 185 Hz in the
kana and Hangul apps) are low pure tones too and read about -43 dB on the same figure; left as they are until the
owner asks.
The answer sheet folds (owner, 2026-11-20: it covered the answers and could not be put away): a tap on its grip or
its verdict, or a swipe down on it, leaves the verdict and Next only, so the marked answers show; the same opens it
again. In a home-screen app the sheet no longer keeps room under Next for a browser toolbar that is not there.
Slow sounds (owner, 2026-11-20: slower than the Chinese app): shared/cafe.js keeps the audio output awake only a
minute after the last tap; the Chinese app is tapped every few seconds, ACCA is read for minutes, so its output
fell asleep and the next sound came late. ACCA pages now hold it awake while their sound is on (`ToyboxCafe.hold`;
a hidden page still lets it go). Each answer's sound also plays before the screen is drawn.
Lesson cards (owner, 2026-11-20: a scrolled card looked open at top and bottom, framed only at the sides): the card is
a frame with one edge all round, its contents scroll inside (`.lc-body`), and an edge fades only where more is hidden.
sw.js keeps a page once under its path, whatever its query: each query (?set=a1, ?set=a1&o=a1c) used to be kept as a
page of its own, so a new version reached one address while the others kept showing the old one.
The tab bar in mid-screen (owner's iPhone, home-screen app, 2026-11-20): after scrolling and moving between pages
the bar rode up with the page and the cover of the status bar was gone, so everything `position: fixed` had come
loose from the screen. Nothing in the pages moves it (no transform on any ancestor); it fits a known iOS 26 fault
(the visual viewport's offset is not put back after the keyboard goes: Apple Developer Forums thread 800125, WebKit
bug 297779). Not reproduced here (Chromium only). Two measures: shared/app.js `bindPin` moves the bar and the cover
by `visualViewport.offsetTop` whenever that stays above 0 with no zoom and nothing being typed (it sets nothing
while all is well); and the ACCA number field gives up its focus before it is switched off or its page is drawn
again, and a screen that does not scroll is put back at the top once its keyboard has gone. If it shows again: the
iOS version and what was done just before (a number typed, a swipe back, a pull to refresh) are what is needed.
Look (design pass, 2026-11-20; the short-video caption style tried that day was taken out again: the owner found it
reads as news, not as this app). One language on every ACCA screen: white cards on the page's warm ground, the
course blue as the only accent, green and red for right and wrong only. A lesson's first card is the outcome in a
few words (`cap`: at most 4 words, checked by check_bt.js) as a large headline, the one-sentence idea under it, then
the syllabus' own wording; traps are "Trap" / "In fact" pairs without strike-through (they have to be read). A
question is a card for the stem (the case in a tinted box, the ask in bold), a label saying what to do, then the
answers as cards (`E.stemHtml`, shared by practice and the mock); grid answers sit side by side while their labels
are short and stack when they are long (`seg-1/2/3` in engine.js); options that play no part step back once the
answer shows. An outcome learnt is a green banner with a medal that pops ("Outcome learnt", "<part> complete"). A
result (a practice list, a mock) is a score ring with a tick at the pass mark (`E.ringHtml`), then a bar per section
and area, then the outcomes to go over, each linking to its lesson. The mock opens on a card with its three numbers
(questions, marks, minutes) and its rules as a list; its question numbers are one strip that scrolls, with
Previous / Flag / Next fixed at the foot. Empty states are a card with a picture, a line and a way on. On the
paper's page (acca/bt/) the three ways to practise are three tiles under Continue; on a phone the list of parts
follows at once and "Ready for the exam?", the mock results and the exam's facts go under it (in the side column
from 1024 px); the list gets a heading per syllabus area, and an area not in the app yet folds into its heading
(27 "coming soon" rows became 5 lines; a tap opens one). On a wide screen practice keeps a 720 px column.

**Management Accounting (MA), the second paper (owner, 2026-11-21, UTC).** After BT the owner chose to go on with MA
(FA after it: its double entry needs new kinds of question). The data comes from ACCA's site: the MA syllabus and
study guide for September 2025 to August 2026, which ACCA's table of syllabus changes for 2025/26 to 2026/27 keeps
unchanged (Applied Knowledge exams are on demand, syllabus year September to August); the exam's format from the
study guide (120 minutes; 35 objective test questions of 2 marks; 3 multi-task questions of 10 marks, one each on
budgeting, standard costing and performance measurement; pass mark 50%); the formulae sheet and tables the exam
gives. ACCA publishes no weights per area (as for BT, the mock weights areas by their outcomes). The syllabus is
taught as 117 outcomes in 27 parts (C1 split along its own headings into materials, labour and overheads).
- The platform now takes any paper: each paper is a folder (`acca/bt/`, `acca/ma/`) of thin pages naming the paper in
  `<body data-paper>`; the logic that was written into BT's pages is in acca/shared/panel.js, study.js and mock.js;
  acca.js loads `ACCA_<PAPER>` and keeps progress and mock history per paper (BT's keys unchanged); the mock takes
  Section B only from the areas the exam names (`exam.mtqAreas`) and allows a paper with no 1-mark questions;
  check_bt.js became check_paper.js (every paper; BT's ids.lock, ids-ma.lock). The course's review button goes to
  acca/review/, which opens the paper with items due (or lists them when more than one has).
- For calculation papers: questions and multi-task scenarios may carry a table and a chart drawn from data (line,
  scatter, bar; engine.js `tableHtml`, `chartSvg`); lessons get the same chart and cost-behaviour curves (fixed,
  variable, semi-variable, stepped). The MA pages have a button for the exam's formulae and tables
  (acca/shared/formulae.js): the formulae in the app's own notation, every table value worked out in code (present
  value and annuity 1-20% over 1-15 periods to 3 places, the normal distribution to 4; checked against standard
  values: 0.621 and 3.791 at 10% over 5 periods, 0.3413 at z = 1).
- Area A live (A1-A4: 14 outcomes, 14 lessons, 213 questions, all of 2 marks: 128 mc, 37 grids, 26 TWO-of, 22
  numbers). Same pipeline as BT: written per part, solved blind by separate agents (213 of 213 agreed with the keys;
  7 flags of wording or one item giving another away), fact-checked with every figure worked again (5 items changed,
  solved blind again: 5 of 5), then stamped. A typed number is now right within half a unit of the last place asked
  for (a value on a rounding boundary such as 15.75 failed through binary floating point before).
- Tested: BT unchanged after the move (smoke test, full mock 100 of 100 with 52 questions, readiness, integration,
  pages, 320 px, 116 lessons); MA: the smoke test (learning an outcome, the review, mixed practice, a mini mock of 6
  questions marked 100% with the keys), 14 lessons at 390 and 320 px, every MA screen at 320 and 390 px without
  sideways scroll (a table's headings and text cells wrap), the formulae sheet, the review page. Not tested: a real
  phone, Safari/iOS. Next: area B (statistics and forecasting), then C to F; the mock becomes the real exam (35 + 3
  multi-task questions) once D, E and F are in.
- Area B live (2026-11-21: B1-B4, 17 outcomes, 17 lessons, 258 questions: 148 mc, 27 grids, 23 TWO-of, 60
  numbers). Solved blind 258 of 258 in agreement with the keys; fact-checked with every figure worked again; the
  items the fact check changed (B3: 2, B2: 1, a seasonal-index item whose adjustment method is now stated) solved
  blind again, all in agreement; then stamped. The lessons' maths symbols (×, −, ÷, Σ) needed new characters in
  the Latin-extended Inter subset (fonts rebuilt). Tested: smoke and mock tests for MA and BT, 31 MA lessons at 390
  and 320 px, every MA and BT screen at 320 and 390 px without sideways scroll (B4's spreadsheet tables scroll
  inside their own box at 320 px; ovf.js now reports this apart from failures, and skips outcomes outside the
  syllabus). Not tested: a real phone, Safari/iOS.
- Area C live (2026-11-21: C1(a), C1(b), C1(c), C2, C3, C4: 32 outcomes, 32 lessons, 486 questions: 278 mc, 58
  grids, 40 TWO-of, 110 numbers). C1(a) and C3 were each written by two writers and merged. Solved blind 485 of 486 in
  agreement with the keys (the other, a TWO-of item with three true options, was fixed); fact-checked with every
  figure worked again; 7 items changed (a replaced near-duplicate, flags of ambiguity or a giveaway) and solved blind
  again, all in agreement; then stamped. Under- or over-absorption asked as a number asks for its size only, as
  variances do. Tested: smoke and mock tests for MA and BT, 63 MA lessons at 390 and 320 px, MA screens at 320 and
  390 px without sideways scroll. Not tested: a real phone, Safari/iOS.
- Area D live (2026-11-21: D1-D6, 24 outcomes, 24 lessons, 363 questions: 195 mc, 49 grids, 39 TWO-of, 80 numbers;
  and the paper's first 12 multi-task questions, two per part, 10 marks each in five tasks). D4 was written by two
  writers and merged. Solved blind 393 of 393 items (questions and tasks) in agreement with the keys; fact-checked
  with every figure worked again (factors as the exam's 3-place tables); 7 items changed (two options too close, two
  equal options, an answer on a rounding edge, wording that allowed a second answer) and solved blind again, all in
  agreement; then stamped. With area D the mock's Section B has budgeting multi-task questions (a mini mock of 56
  marks, one multi-task question, scored 100% with the keys). Tested: smoke and mock tests for MA and BT, 87 MA
  lessons at 390 and 320 px, MA screens at 320 and 390 px without sideways scroll. Not tested: a real phone,
  Safari/iOS.
- Areas E and F live (2026-11-21): MA is complete. E1-E3 (standard costing, variances, operating statements) and
  F1-F4 (performance measurement): 30 outcomes, 30 lessons, 451 questions (233 mc, 79 grids, 48 TWO-of, 91 numbers)
  and 14 multi-task questions. E2 and F2 were each written by two writers and merged. Solved blind 466 of 466 items
  in agreement with the keys; fact-checked with every figure worked again (one lesson on working back from variances
  had two signs reversed, fixed; ambiguous grid rows, a premise that an option contradicted, near-duplicate items and
  repeated company names fixed); 9 items changed and solved blind again, all in agreement; then stamped. With D, E
  and F live the mock is the real exam by itself: 38 questions (35 objective test questions of 2 marks and 3
  multi-task questions of 10, one each on budgeting, standard costing and performance measurement), 100 marks,
  scored 100% with the keys. ovf.js now answers questions in every part (it took the first eight). Tested: smoke and
  mock tests for MA and BT, 117 MA lessons at 390 and 320 px, every MA screen at 320 and 390 px without sideways
  scroll. Not tested: a real phone, Safari/iOS, and difficulty against ACCA's own specimen exam.
  MA totals: 117 outcomes, 117 lessons, 1,771 questions, 26 multi-task questions.

**Financial Accounting (FA), the third paper (2026-11-21, UTC).** The data comes from ACCA's site: the FA/FFA
syllabus and study guide for September 2026 to June 2027 (it states no changes from the year before); the exam's format
from its section 8 (120 minutes; 35 objective test questions of 2 marks; 2 multi-task questions of 15 marks, one on
consolidation, which may include a little interpretation, and one on preparing financial statements for a sole trader
or a limited company; pass mark 50%; no formulae sheet). The syllabus is taught as 117 outcomes in 35 parts over areas
A-I (every one of the guide's 154 learning outcomes in some outcome, checked by script). Double entry uses the exam's
own computer-based shapes, no new kind of question: journals as Debit / Credit / No entry grids or as whole-journal
options, ledger accounts as tables, a balance's size as a number and its side asked apart (FORMAT.md, FA section).
- The platform takes FA as it took MA: pages acca/fa/ (level, study, mock; no formulae button), the paper in
  acca/shared/acca.js, the step in shared/toybox.js (catalogue text in every UI language), check_paper.js accepting
  areas up to I and two-digit parts (D10).
- Areas A-C live (A1-A5, B1-B2, C1-C2: 21 outcomes, 21 lessons, 316 questions: 197 mc, 61 grids, 40 TWO-of, 18
  numbers). Solved blind 316 of 316 in agreement with the keys; fact-checked; 9 items changed (loose wording, a point
  of partnership law that differs by country, overlaps, a syllabus phrase reworded) and solved blind again, all in
  agreement; then stamped. The zh-Hant conversion turned the course level "应用知识" (Applied Knowledge) into "app
  knowledge" for every ACCA paper; build_hant.py now keeps it, and writes 記帳 for bookkeeping. Tested: FA smoke and
  mock tests, 21 lessons at 390 and 320 px, every FA screen at 320 and 390 px without sideways scroll, BT and MA
  smoke and mock tests, the Learn, ACCA and arcade pages in zh-Hant. Not tested: a real phone, Safari/iOS.
- Area D live (D1-D10, recording transactions and events: 49 outcomes, 49 lessons, 726 questions: 402 mc, 118
  grids, 59 TWO-of, 147 numbers). Solved blind 726 of 726 in agreement with the keys (two answers the solver got wrong
  were checked: the keys stand); fact-checked with every figure worked again; 13 items changed (data reused from
  another question or a lesson, an IAS 37 item where two measures gave the same figure, rows that could be argued) and
  solved blind again, all in agreement; then stamped. Tested: FA smoke and mock tests, 70 lessons at 390 and 320 px,
  every FA screen at 320 and 390 px without sideways scroll, BT and MA smoke tests. Not tested: a real phone,
  Safari/iOS.
- Areas E and F live (E1-E2 reconciliations, F1-F3 trial balance, errors and suspense accounts: 15 outcomes, 15
  lessons, 255 questions). Solved blind 255 of 255 in agreement with the keys (one answer the solver got wrong was
  checked: the key stands); fact-checked; one item whose options were rewritten solved blind again, in agreement; then
  stamped. check_paper.js and the smoke test read part files only for areas A-F: both now read A-I (FA has G, H, I).
  Tested: FA smoke and mock tests, every FA lesson at 390 and 320 px, every FA screen at 320 and 390 px without
  sideways scroll, BT and MA smoke tests. Not tested: a real phone, Safari/iOS.
- Areas G-I live (2026-11-21): FA is complete. G1-G6 preparing financial statements (statements of financial
  position, profit or loss and changes in equity, notes, events after the reporting period, cash flows, incomplete
  records), H1-H2 consolidation (subsidiaries, associates), I1-I3 interpretation: 32 outcomes, 32 lessons, 481
  questions and the paper's 7 multi-task questions of 15 marks (four on accounts preparation for a limited company or
  a sole trader, three on consolidation, one with a gross-margin interpretation task). Solved blind 565 of 565 items in
  agreement with the keys; fact-checked, each multi-task question rebuilt in full from its trial balance or group data
  (every statement balances); 4 items changed and solved blind again, all in agreement; then stamped. Where IAS 7
  allows a choice, each cash-flow question names the classification it uses. With G and H live the mock is the real
  exam by itself: 37 questions (35 objective test questions of 2 marks and 2 multi-task questions of 15, one on
  accounts preparation and one on consolidation), 100 marks, scored 100% with the keys. Tested: smoke and mock tests
  for FA, MA and BT, 117 FA lessons at 390 and 320 px, every FA screen at 320 and 390 px without sideways scroll.
  Not tested: a real phone, Safari/iOS, and difficulty against ACCA's own specimen exam.
  FA totals: 117 outcomes, 117 lessons, 1,748 questions, 7 multi-task questions.

**Tap-to-define on the study pages (all papers, 2026-11-21, UTC).** Asked by the owner: learners studying in a second
language were stopped by terms and left the page for a dictionary. The study pages now mark the paper's terms the
first time each appears in a lesson card, a question or an answer sheet (never inside an answer choice); a tap shows
a plain-English definition in a card at the foot of the screen. Each part's page lists the terms it teaches ("Key
terms") as a warm-up. The mock has no such help, like the exam. The owner chose English-only definitions (the exam is
in English) over translations. The glossaries (acca/<paper>/data/glossary.js: BT 648, MA 517, FA 429 terms) are
built from the lessons' terms by acca/tools/build_glossary.js; every definition was rewritten in plain English (the
Longman Defining Vocabulary of about 2,000 words as the model, at most 30 words) and reviewed by a second agent against
the lesson's definition (43 definitions corrected: e.g. IAS 28's 20% for significant influence as a presumption,
"foreseeable future" kept for going concern); 39 everyday words are not marked (`tap: 0`) but stay in the lists.
check_paper.js checks the glossary; acca/tools/tests/gloss.js tests the feature (key terms, marking, the card,
nothing in answer choices or the mock). Tested in headless Chromium for BT, MA and FA. Not tested: a real phone,
Safari/iOS.
- Same day, owner's asks: a question marks no terms until it has been answered (a definition could give the answer
  away); the answer sheet and, after the answer, the question itself are marked. Practice questions (learning,
  mixed, review) have an "I don't know" button: it counts as a wrong answer at once and shows the answer, so a lucky
  guess never passes for knowing an outcome. The mock has no such button: the exam takes no marks off a wrong answer,
  so there a guess is always worth making.
- 2026-11-23, owner's report: a grid question's rows (part of the question) showed term marks before it was answered.
  Terms are now never marked inside the answers (grid rows, options, fill lines, number boxes); gloss.js tests every
  kind in the first questions of a part.
- 2026-11-23, owner: the glossary keeps the plain-English definitions only (an extra-language line tried for a day
  was removed from the files, pages, checks and tests).
- Exam date (2026-11-23, owner's ask): each paper's page has a card under the practice buttons where the learner
  picks the day they will sit the exam (kept on this device only, `acca-<paper>-plan-v1`). It shows how many outcomes
  to learn a day to finish 14 days before the exam (a third of the time when less than six weeks are left), the rest
  left for mock exams and review; and whether progress is on or behind a straight line from the day the date was set.
  The 14 days are common revision practice, not a measured optimum. Tested in headless Chromium (set, behind, clear).
  Owner's ask: the card also shows today's share (fixed at the first look of the day, so learning never shrinks it),
  with a bar and "n to go" until it reads "Done".
- Passed papers leave the review (2026-11-24, owner's ask): "I passed <paper>" on the paper's page takes its outcomes
  out of the spaced review and keeps them out (the prefix goes on `toybox-review-skip-v1`, which shared/toybox.js's
  seeding honours; the date on `acca-passed-v1`). "Put it back in the review" undoes it. Kept on this device.
- 2026-11-23, owner's report: on a filled colour block with white text (the last step of a flow picture, a revealed
  answer) the term's blue underline vanished. There it is now white; acca/tools/tests/underline.js checks every
  marked term in every lesson of a paper (BT had 97 hidden before; 0 in all four papers after).

**Corporate and Business Law (LW), the fourth paper, Global variant (2026-11-22, UTC).** The owner chose LW-GLO.
Source: ACCA's LW syllabus and study guide for September 2026 to June 2027 (no changes from the year before); the
exam's format from its section 7 (120 minutes; Section A 25 objective test questions of 2 marks and 20 of 1 mark;
Section B 5 multi-task questions of 6 marks; pass mark 50%). Taught as 103 outcomes in 18 parts over areas A-H:
legal systems, international business transactions (CISG, Incoterms, transport documents and payment, arbitration
under the UNCITRAL Model Law and the ICC Rules), agency, partnership, corporations and legal personality, capital and
financing, management and administration, insolvency, corporate fraudulent and criminal behaviour. Company law
follows the guide's UK model (FORMAT.md, LW section): no statute sections, current law, and a one-country detail
the guide does not name is either stated in the stem or left out. Instruments not in force everywhere are taught as
such (the UNCITRAL Credit Transfers Model Law applies only where adopted; the UN Bills and Notes Convention has
never entered into force); English common-law rules are named as such where civil-law systems differ.
- All 18 parts live at once: 103 lessons, 1,525 questions (1,073 mc, 279 grids, 231 TWO-of; no numbers), 18
  multi-task questions of 6 marks. Solved blind, all in agreement with the keys; fact-checked part by part; 50 items
  the fact checks changed (current UK rules such as the ordinary resolution for an off-market buy-back since 2013,
  the rule of law named in the stem, keys that gave themselves away by length) solved blind again, all in
  agreement; then stamped. Every part's key is the longest option in at most 25% of its mc questions (20% overall).
  The mock is the real exam: 45 objective test questions and 5 multi-task questions, 100 marks.
- Glossary: 459 terms (2 not marked: `tap: 0`), every definition rewritten in plain English and reviewed (16
  corrected: a condition put back, a detail the lessons do not teach taken out).
- Tested in headless Chromium: LW smoke, mock, gloss, every lesson at 390 and 320 px and at tablet size, every LW
  screen at 320 px without sideways scroll; smoke tests for BT, MA and FA; gloss tests for all four papers (the test
  now taps a term on the card in view, or the first term of the deck when the first card names none). Not tested: a
  real phone, Safari/iOS, and difficulty against ACCA's own specimen exam.
- Still open: across the paper the key is option D in only 15% of mc questions (166 of 1,073); practice shuffles the
  options but the mock shows them as stored, so a fix pass is due with the length check on BT and FA.

**Calibration against ACCA's own material (MA, FA, LW; 2026-11-22, UTC).** Asked by the owner: the app should be enough
to pass without a course. Three agents read ACCA's specimen exams and answers, extra multi-task questions and the
examiner's reports (MA 2021-25, FA 2020-24, LW-GLO 2020-24; the specimen question papers of MA and FA could not be
opened, only their answers) and compared them with the bank (findings in their words; nothing copied). Verdicts
(moderate confidence): Section A about as hard as the exam (FA a little easier); Section B clearly lighter and
differently shaped in MA and FA; LW as hard on applying law but easier on exact UK detail. What changed:
- A fifth kind of question, `fill` (engine.js; FORMAT.md "Fill"): a statement or working with gaps to type or choose,
  part marks gap by gap, as the specimens' big tasks are. MA and FA multi-task questions may use it and Yes/No grids
  of up to 16 rows. The mock page offers "Section B only" (the exam's number of multi-task questions at its pace),
  kept out of the readiness count.
- FA: 22 new 15-mark multi-task questions (5 statements of cash flows, 6 consolidated statements of financial position
  or profit or loss, accounts from a trial balance for a company and a sole trader, incomplete records, associates)
  and 12 harder cash-flow items; mtq-g2-02 no longer leans on an earlier task.
- MA: 7 multi-task questions in the specimen's uneven shape (operating statements reconciling budgeted to actual
  profit, ratio sets with days figures, relevant cash flows to NPV) and 70 Section A items (residual income and ROI,
  ratios, reconciliation and working backwards, spreadsheet grids with cell references, the examiners' traps).
- LW: the format now follows ACCA's LW-GLO items: company and insolvency law on the English model with UK statute
  names, sections and figures (lessons updated); a 1-mark question is one answer of 3 (244 True/False and TWO-of-3
  items rewritten); NOT questions raised to about a sixth; 15 more case studies (some with 4-mark grids); new items on
  the 11 Incoterms 2020 rules, letters of credit (confirmed, standby, revolving), LLPs, the presumptions of
  statutory interpretation and the UK statutes the reports name (about 150 new items in all).
- Review as always: every new or changed item solved blind (all keys agreed; flags on tasks that gave away or
  repeated another task's figure, ambiguous labels, a buy-back of partly paid shares, a contested point on enforcing
  articles), fact-checked with every figure recomputed and every statute checked, changed items solved blind again,
  then stamped. Tested in headless Chromium: smoke, mock (the keys score 100%) and gloss tests for all four papers,
  no sideways scroll at 320 px for MA, FA and LW, every LW lesson at 390, 320 px and tablet size, fill tasks drawn
  at 320 px. Not tested: a real phone, Safari/iOS. Still open: difficulty against ACCA's specimen exam taken by the
  owner; MA and FA mocks draw Section B from a larger, harder pool now, so earlier mock scores are not comparable.

- Option lengths (2026-11-22): 13 parts of BT, MA and FA had the key as the longest option in 31-64% of their mc
  questions; 77 items were reworded (wrong options lengthened or keys shortened, keys unchanged) and solved blind
  again, all in agreement. Every part of every paper is now at 25% or less; check_paper.js shows no warnings.

**Financial Reporting (FR), the fifth paper and the first Applied Skills one (2026-11-24, UTC).** Source: ACCA's FR
syllabus and study guide for September 2026 to June 2027 (no changes from the year before) and the September/December
2025 examiner's report for the exam's shape; the specimen exam itself is behind ACCA's login. The exam: 180 minutes,
pass mark 50%; Section A 15 objective test questions of 2 marks; Section B 3 cases of five 2-mark questions; Section C 2
constructed-response questions of 20 marks (interpretation, area C; preparation, area D). IFRS 18 is examinable in FR
from September 2025 (ACCA's technical article), so statements use its categories and subtotals, and IAS 7 as amended.
- A new kind of task, `write` (FORMAT.md "Write"): Section C's written parts are answered in a box and marked by the
  learner against a marking guide of points under a model answer; the mock's result updates as points are ticked, and
  the mock page offers "Section C only". Figures in Section C use `fill`. The engine, check_paper.js and the review
  tools take `cr` questions; AI marking (the learner's own key) can later tick the same guide.
- Content: 22 parts, 94 outcomes, 94 lessons, 1,362 questions (882 mc, 148 TWO-of, 179 grids, 293 numbers), 28
  Section B cases, 10 Section C questions (4 interpretation, 3 single entity, 3 group) with 18 fill and 6 write tasks.
  Written by nine agents, solved blind part by part (keys agreed except for a handful of items, each examined: e.g. a
  plant figure taken off twice, a loan note with no nominal value, items readable two ways), fact-checked with every
  figure recomputed (rounded effective rates made exact, tasks made independent, a standard misnumbered, IAS 37's own
  example rewritten, real place names replaced), changed items solved blind again (all agreed), then stamped.
  Glossary: 349 terms in plain English, reviewed (25 definitions corrected).
- Tested in headless Chromium: FR smoke and mock (the keys and a fully ticked guide score 100%; Section C counted),
  gloss and underline tests, every lesson at 390 and 320 px and tablet size, every FR screen at 320 px without
  sideways scroll, a written task drawn and marked at 390 px; smoke tests for BT, MA, FA, LW and mock tests for MA and
  FA after the engine change. Not tested: a real phone, Safari/iOS, difficulty against ACCA's own specimen exam.

**How ACCA practice teaches (2026-11-24, UTC; owner: build on what research on learning supports).** Basis:
Dunlosky et al. 2013 (practice testing and distributed practice rated high; interleaving moderate), the pretesting
effect (Richland, Kornell and Kao 2009) and the hypercorrection effect (Butterfield and Metcalfe 2001). Already there:
retrieval after each lesson, the spaced review, mixed practice weighted to weak outcomes. Added in acca/shared/study.js:
- A try before the lesson: one easy question, once per outcome, never counted; only the verdict and answer are
  shown, the lesson is the explanation (`pre` in the part's progress).
  Switched off 2026-12-06 (owner: a learner starting from nothing must never meet something before its
  explanation): `PRETEST = false` in study.js; the outcome opens on its lesson.
- One row to answer with: "I don't know", "Not sure", "Sure" (the last two check the answer; a tap on an option now
  only chooses it). Right but not sure does not build the run of three and comes back another day; wrong while sure
  is met again first. The paper's page shows "How sure, how right" once 20 answers were given as Sure
  (`acca-<paper>-conf-v1`).
- Misses come back: in a part after two other questions ("Second try"), in a list at its end, and from the next day
  in "Mistakes to fix" on the paper's page (`study/?mode=missed`, `acca-<paper>-missed-v1`; the mock's missed single
  questions join it). A question leaves the list when answered right and sure on a later day.
- A part is learnt from its own data file alone (`Acca.bank(path, [part])`): TX's part B3 is 148 kB against 2.0 MB
  for the whole paper.
- In the lesson (acca/shared/lesson.js): the key points come back from memory on a card before the quick check
  (their headings, each opening to its text: the testing effect, Roediger and Karpicke 2006; placed after the terms,
  example and traps so that something has come between reading and recalling); the worked example asks the learner
  to say the next step before each tap (self-explanation, rated moderate by Dunlosky et al.); an unfinished lesson
  opens at the card it was left on (`acca-<paper>-lesson-v1`; a convenience, no learning claim).
- Not built, as the evidence is against them: learning-style matching (Pashler et al. 2008), highlighting and
  rereading aids (rated low by Dunlosky et al.), decorative animation (Mayer's coherence principle).
- Tested in headless Chromium: the nine papers' smoke tests with the new steps (the try before the lesson keeps
  nothing; a sure miss is kept and comes back as a second try; not sure but right is kept and counted; mistakes wait
  a day, then the sure-and-wrong one comes first and leaves once right), gloss, 320 px overflow (every answer still
  reachable), lessons at 390/320 px and tablet. Not tested: a real phone, Safari/iOS; whether learners find the extra
  tap on single-answer questions worth it (the owner's own use will tell).

**Every paper against ACCA's own material (2026-11-24, UTC; owner: the other papers the same way as BT).** Sources per
paper: the 2026-27 study guide, the latest specimen (BT, MA, FA, LW: the CBE specimen's exam.xml at
specimen.accaglobal.com; PM, TX, AA: the latest specimen PDF; FR and FM: no public specimen, so ACCA's mock exams and
the questions printed in its 2025-26 examiner's reports), and the two latest examiner's reports. Read for comparison
only; nothing copied. Every exam's shape already matched. Found and done (659 questions, 43 cases and 28 written
questions added; each objective item solved blind and fact-checked, changed items solved again; written questions
fact-checked with their marking guides):
- Errors fixed: FM annualised money-market returns by simple interest (the reports require compounding); FR's ROCE
  used operating profit (ACCA: profit before finance costs and income taxes); TX said every appeal goes to HMRC first
  (VAT appeals go to the Tribunal); AA taught outsourcing drawbacks the examiner gives no marks for, and its
  three-column answer named the wrong columns; PM's big data pyramid put patterns at knowledge (ACCA: information);
  a TX written question rested on a wrong holdover premise (rewritten); an AA case whose statement had no right
  option; an AA bonus accrual worked from the wrong profit.
- Gaps filled, by paper: AA (ISA 450, IAS 2 cost approximations, part exchange, insurance and rebate receivables,
  Section B task types: three columns, governance, outsourcing, ISA 240, documentation, subsequent events), PM
  (production budget, activity-based budget and balanced scorecard Section C, 14-15 mark requirements, exam
  technique), FM (noise traders, PPP over part of a year, share count from nominal value, EPS from yields, gearing
  measures, capital rationing, asset replacement, dividend policy, small-business finance), TX (transition profits,
  39.35% dividends, death estate items, wasting assets, normal expenditure out of income, cross-tax 10-mark
  question), FR (associate bought mid-year, IFRS 5 revaluation first, intra-group asset sale, lease definition,
  Section C task types), MA (working back to standard profit, spreadsheet variances, pie angles), FA (statement
  titles, intangibles note, FOUR-of-8 items), LW (apparent authority after revocation, single-member public company,
  share classes, CISG mitigation, presenting bills).
- Every bank: grids whose rows all share one answer (none existed, so the bank trained learners to expect a mix,
  which ACCA's reports say costs marks), TWO-of-4 items as ACCA sets them, longer Section B cases with tables.
- The mock draws each exam's measured share of case questions in Section A (`exam.caseShare`; LW by mark size):
  in 200 mocks per paper every mock hits it (BT 12 of 46, MA 12 of 35, FA 15 of 35, LW 9 of 45, PM 9 of 15, TX 11,
  FR 11, FM 10 of 15; before, the mean was 3 to 8). FM's share comes from the reports' questions, which ACCA picks
  for being hard, so it may run high.
- Not done: MA's "choose a graph" format (the engine cannot show graphs as options); AA has no Section A of single
  questions, so no case share.

**BT against ACCA's specimen (2026-11-24, UTC; owner: make BT match the real exam).** Source: ACCA's BT specimen exam
(2025 CBE: 46 Section A questions, 6 multi-task questions; read for comparison only, nothing copied), its answers, the
examiner's report for September 2022 to August 2023 and the 2026-27 study guide. Found: the exam's shape was right
(30 x 2 + 16 x 1 marks, 6 x 4, 120 minutes); 53 of the specimen's 56 concepts were in the bank; missing were the
appraisal interview approaches (tell and sell, tell and listen, problem solving: D6(b)) and the types of information
system (TPS, MIS, DSS, EIS: A7(b)); 13 of the specimen's 46 Section A questions open with a case of over 40 words
against about 10% of the bank; the examiner warns that candidates confuse the management theorists, and only 4 of 244
area D questions set theorists against each other. Done:
- 145 questions (each solved blind and fact-checked; 3 changed and solved again): case-based questions in every area
  (the bank's share of cases is now 12-19% by area), 8 on appraisal interviews (d6a), 8 on information systems (a7a),
  12 that tell theorists apart; lesson points on both gaps and traps naming the theorist most often confused.
- The mock draws the specimen's share of cases in Section A (`exam.caseShare: 0.28`, acca/shared/engine.js): 12 of
  46 in every mock built in a run of 200 (before: 3 to 14, mean 8).
- Learning an outcome (acca/shared/study.js): the run of three right and sure answers keeps its length (Rawson and
  Dunlosky 2011: three correct recalls at first, then relearning sessions; more at first adds little) and now must
  hold a case question where the paper's exam has cases and the outcome has one, as well as a 2-mark question. In the
  review a right answer given as "Not sure" moves nothing (the outcome stays due). The paper's readiness list adds
  "every outcome recalled again on a later day" (review box 2 or higher): learnt in one sitting is not yet kept.
- Not done: the exam's "click on the words" format (the bank asks the same with mr); a learner's score on the
  specimen against the app's mock (the owner can sit it at specimen.accaglobal.com).
- Found during the work: acca/bt/data/b1-b3.js had been overwritten with TX-UK content in the working copy (cause not
  found); restored from git before anything reached main.

**Three in a row always finish an outcome (2026-11-25, UTC; live).** Owner, with a screenshot of BT A4(d): after
three right the page went on to a fourth question, and a miss there emptied the run. Cause: since the BT calibration
a run must hold a 2-mark question and a case as well as its length, the page steered only its own picks, and a missed
question coming back for its second try could take the third place; the page then said "3 of 3 in a row" with three
full dots and asked on without a word. Now each place of a run goes to a question that leaves room for what is still
missing and for the missed questions waiting for their second try (acca/shared/engine.js: `runLacks`, `runNeeds`,
`runFits`, `runPick`; study.js `pickFor`, `ask`), so the third right answer always completes the run and a miss still
comes back after two other questions, before the outcome is learnt. The rule (three right and sure, one of 2 marks,
one a case) is unchanged. Tested: `node acca/tools/test_score.js` builds runs for all 972 outcomes of the nine papers
(every kind of question at every place, with and without a miss waiting, and 2,916 runs answered at random: no full
run that is not finished, no second try left over); `node acca/tools/tests/run.js <paper>` plays six answer patterns
on the real page for each paper (it fails on the code before the change: 5 of 18 plays on BT). Not tested: a phone.

**ACCA pages read at a glance (2026-11-24, UTC; owner: easier to take in, without calling the pages bad).** Basis:
common interface-design practice, not a measured result in this app: show state by colour and shape before text
(pre-attentive attributes; Ware, Information Visualization), one short headline per row with detail under it
(visual hierarchy), and what is used rarely folded away (progressive disclosure, Nielsen Norman Group).
- A paper's page (acca/shared/panel.js): the banner's single bar became a line of cells, one per part, under its
  area's letter (learnt, begun, not begun); the faint "ACCA" behind the title is gone (it ran into long names); a chip
  for each area above the list stays at the top while it scrolls, shows parts learnt and jumps to the area; each area
  heading shows its count; the exam date, before one is set, is one row that opens; the card to go on names the part
  alone; a row no longer repeats its number as "Part 2".
- A part's page (study.js): each outcome is headed by its lesson's short name (`cap`, at most 22 characters), the
  syllabus' sentence under it in two lines until the row is opened; only begun and learnt rows carry a state line.
- The course's page: the papers under their exam level ("Applied Knowledge", "Applied Skills": groups `knowledge` and
  `skills` in shared/toybox.js), the level no longer repeated in every description.
- The mock's page: "One section only" as two rows (name, size, time) in place of two long buttons.
- English "1 item" (was "1 items") everywhere a count of one is shown.
- Tested in headless Chromium: the nine papers' pages at 320, 390, 768 and 1280 px (cells equal parts, chips equal
  areas, nothing sticking out), the smoke tests with the new checks. Not tested: a real phone, Safari/iOS. A test
  helper that failed now and then on questions with a table (it compared the table's text too) was fixed.

**Taxation (TX-UK), the ninth paper (2026-11-24, UTC).** Source: ACCA's TX-UK syllabus and study guide for June 2026 to
June 2027, its examinable documents and tax tables (Finance Act 2025, tax year 2025/26). The exam: 180 minutes, pass mark
50%; Sections A and B as FM; Section C one 10-mark question (any area) and two 15-mark questions, on income tax and on
corporation tax (`crMarksList: [10, 15, 15]`, `crAreas: ['abcdef', 'b', 'e']`: when crAreas has one entry per size the
engine and check_paper.js take entry i as the areas of question i). TX's pages show the exam's tax rates and allowances
(acca/tx/data/rates.js, facts from ACCA's tax tables) through acca/shared/formulae.js.
- Content: 32 parts, 104 outcomes, 104 lessons, 1,497 questions (844 mc, 120 TWO-of, 149 grids, 384 numbers), 37
  Section B cases, 12 Section C questions (5 of 10 marks, 7 of 15) with 24 fill, 2 number and 10 write tasks. Written
  by seven agents, solved blind (every key agreed on first solve), fact-checked against the 2025/26 rules, then
  checked as a whole against the 2026-27 study guide's exclusions (the property finance cost reducer's cap and carry
  forward, double tax relief and foreign income, IHT for people who are not long-term UK resident, the accrued income
  scheme: items replaced; private school fees now standard-rated for VAT), changed items solved blind again, then
  stamped. Company and person names that were real places, firms or one region's names were replaced throughout.
  Glossary: 338 terms in plain English, reviewed against the tax table.
- Tested in headless Chromium: TX smoke and mock, the tax rates sheet at 390 px, gloss and underline tests, every lesson
  at 390 and 320 px and tablet size, every TX screen at 320 px; smoke tests for the other papers. Not tested: a real
  phone, Safari/iOS, difficulty against ACCA's own specimen exam.

**Financial Management (FM), the eighth paper (2026-11-24, UTC).** Source: ACCA's FM syllabus and study guide for
September 2026 to June 2027 (unchanged from the year before) and ACCA's FM formulae sheet. The exam: 180 minutes, pass
mark 50%; Sections A and B as PM; Section C 2 constructed-response questions of 20 marks mainly from working capital,
investment appraisal and business finance (`crAreas: ['cde', 'cde']`; the mock never sets one question twice and takes
two different areas when it can). FM's pages show ACCA's FM formulae and the present value and annuity tables.
- Content: 27 parts, 88 outcomes, 88 lessons, 1,306 questions (784 mc, 129 TWO-of, 157 grids, 236 numbers), 29
  Section B cases, 12 Section C questions with 17 fill, 4 number and 22 write tasks. Written by nine agents, solved
  blind part by part (three keys in dispute, each settled: an option with two right answers, an interpolated cost of
  debt on a rounding boundary, discounting by summed factors against the annuity factor), fact-checked with every
  figure recomputed (items that shared data or gave away each other's answers given their own figures; every
  discounting answer made method-proof by giving the factors; a lease-or-buy break-even corrected; company names that
  were real places or firms, and a run of names from one country, replaced across the paper), changed items solved
  blind again (all agreed), then stamped. Glossary: 368 terms in plain English, reviewed.
- Tested in headless Chromium: FM smoke and mock (100 marks, the keys and a fully ticked guide score 100%), gloss and
  underline tests, the formulae sheet (FM's formulae and two tables, no normal table; PM's and MA's unchanged), every
  lesson at 390 and 320 px and tablet size, every FM screen at 320 px; smoke tests for every other paper after the
  engine change. Not tested: a real phone, Safari/iOS, difficulty against ACCA's own specimen exam.

**Performance Management (PM), the seventh paper (2026-11-24, UTC).** Source: ACCA's PM syllabus and study guide for
September 2026 to June 2027. The exam: 180 minutes, pass mark 50%; Section A 15 objective test questions of 2 marks;
Section B 3 cases of five 2-mark questions; Section C 2 constructed-response questions of 20 marks, one from
performance measurement and control (area E) and one from decision-making or budgeting and control (C or D). An entry
of `exam.crAreas` may now name several areas ('cd': one question from any of them). The formulae sheet PM gives
(regression, learning curve, demand curve; no tables) is shown on PM's pages (acca/shared/formulae.js).
- Content: 24 parts, 111 outcomes, 111 lessons, 1,607 questions (937 mc, 184 TWO-of, 206 grids, 280 numbers), 29
  Section B cases, 14 Section C questions with 19 fill, 4 number and 27 write tasks. Written by nine agents, solved
  blind part by part (one key wrong and corrected: a linear programming statement), fact-checked with every figure
  recomputed (items that shared one data set and gave each other's answers away were given their own figures; case
  tasks made independent; written tasks credit the learner's own earlier figures, as ACCA's markers do), changed items
  solved blind again (all agreed), then stamped. Glossary: 419 terms in plain English, reviewed.
- Tested in headless Chromium: PM smoke and mock (the keys and a fully ticked guide score 100%, 100 marks), gloss and
  underline tests, every lesson at 390 and 320 px and tablet size, every PM screen at 320 px without sideways scroll;
  smoke tests for the other papers after the engine change. Not tested: a real phone, Safari/iOS, difficulty against
  ACCA's own specimen exam.

**Audit and Assurance (AA), the sixth paper (2026-11-24, UTC).** Source: ACCA's AA syllabus and study guide for
September 2026 to June 2027, under the ISAs, ISQM 1 and 2 and the IESBA Code as ACCA examines them now. The exam: 180
minutes, pass mark 50%; Section A 3 cases of five 2-mark questions; Section B one 30-mark and two 20-mark
constructed-response questions. ACCA calls these Sections A and B, so the engine's B and C are named by
`exam.sections`, and `exam.crMarksList` (30, 20, 20) gives the mock one question of each size from different areas;
the mock now prefers areas Section A has not used, so a paper reaches all five areas.
- Content: 28 parts, 119 outcomes, 119 lessons, 1,782 questions (1,256 mc, 253 TWO-of, 239 grids, 34 numbers), 35
  Section A cases, 13 Section B questions (4 of 30 marks, 9 of 20) with 43 written tasks and 2 fill tasks. Written by
  eight agents, solved blind part by part (one key in dispute, the row reworded), fact-checked (rules brought to the
  current IESBA Code: fee dependence and its public disclosure, key partner cooling-off; ISA 330's rotation of
  controls testing; repeated points between questions and cases replaced; marking guides widened to credit every
  valid point the solver made), changed items solved blind again (all agreed), then stamped. Glossary: 400 terms in
  plain English, reviewed (26 definitions corrected).
- Tested in headless Chromium: AA smoke and mock (the keys and a fully ticked guide score 100%, 100 marks; all five
  areas in six mocks out of six), gloss and underline tests, every lesson at 390 and 320 px and tablet size, every AA
  screen at 320 px without sideways scroll; smoke tests for BT, MA, FA, LW, FR and mock tests for BT and FR after the
  engine change. Not tested: a real phone, Safari/iOS, difficulty against ACCA's own specimen exam.

## Arcade (`arcade/`): the club game (rebuilt 2026-11-16, UTC)

Owner, 2026-11-16: what had been built so far showed the idea and was a demo; rebuild all of it on that idea,
gameplay, music and UI, the arcade only. The demo (one file, `arcade/arcade.js`) is gone; what it was and every
decision made on it stay below under "Arcade: the demo" because the reasons still hold. A file of that name is
still in the tree, a few lines long: a page kept by the service worker from before the rebuild asks for it, and it
sends that page to the new one (one reload per visit, and the tab bar if that fails). Remove it in 2027-01 or later.

**The idea, unchanged.** A known word comes back fast, on the beat. Two grades: a rank for the hands (S to D) and,
on EASY only, a mark for the words (+ / −); words missed on EASY go on the list of words to learn. The player is
the DJ of a club track made in code. The arcade is the way in, and it is loud where the learning pages are calm.

**The game now.** Every stage is its own composed track and every word of the stage is a GATE: a bar across the
four lanes that lands on a strong beat. The meaning and its four answers stand still under the judgement line (the
order the owner played: meaning, answers, pads); the lane of the right word is tapped as the gate lands; a right
answer is the chord stab of that bar, and the gate on the first downbeat of a DROP brings the drop in (gold gate).
Between gates the player plays notes of the track's own lead line.

| | EASY | NORMAL | HARD | EXTREME |
|---|---|---|---|---|
| Beats from one word to the next | 8 | 8 | 6, 6, 4 (three words in four bars) | 4 |
| Time per word at 118 BPM | 4.07 s | 4.07 s | 3.05 / 3.05 / 2.03 s | 2.03 s |
| Meaning and answers on screen (beats; after a wrong answer) | 7.5 (6) | 7.5 (7) | 5.5, 5.5, 3.5 (5, 5, 3) | 3.5 (3) |
| Notes | WIDE (a bar two lanes wide: left or right thumb) | TAP, HOLD, FLICK | + DOUBLE, FADE | + sixteenth pairs, HOLD pairs |
| Presses per second, answers included (median over all stages; until 2026-11-25: 0.58 / 1.38 / 1.77 / 2.32) | 0.58 | 1.74 | 2.33 | 2.71 |
| Words in the 1-minute mix | 15 | 15 | 22 | 30 |
| Note travel at speed x1 (beats) | 8 | 6 | 5 | 4 |
| Timing windows ± ms, PERFECT / GREAT / GOOD (the demo's, kept) | 110 / 180 / 260 | 90 / 150 / 230 | 75 / 125 / 200 | 60 / 105 / 170 |

- One tempo per pack for all four difficulties: the stored `bpm` slot maps to a club tempo (`CLUB_BPM` in song.js:
  100 → 112, 105 → 116, 110 → 120, 120 → 118, 125 → 124, 130 → 122), so EASY keeps the reading time the owner played
  (3.6 s for meaning and answers at the fastest pack) and a pack's level never sets its tempo. The demo's tempo
  factor per difficulty (x0.8 to x1.3) is gone: harder means the word comes sooner and the hands do more.
- EASY, the answer zone: in the last two beats before a gate nothing else falls and any tap chooses an answer
  (a ring on its cell; a later tap moves the choice; nothing is revealed before the beat). On the beat the choice is
  judged, so a known word is never lost to timing and mashing every lane still loses. Above EASY the answer is the
  first tap inside the GOOD window, as in the demo.
- After a wrong answer the meaning stays with the right word lit in gold and its reading (pinyin, kana) for two
  beats on EASY, one above (the demo showed it for half a second). Every word once per run, as before.
- EASY cannot fail: the meter stops at zero and the track stays thin, so the whole stage is always played and its
  missed words reach the list. Above EASY an empty floor is FAILED (no record; "keep playing" or "end the run").
  A stopped EASY run still notes the words it asked (a change: the demo noted nothing for a stopped run).
- One meter, the crowd (0 to 100, starts at 50), replaces life, fever and the music's layers: right words and hits
  raise it, misses lower it, and its zone, read once per bar, sets how much of the track plays and how bright the
  room is. No drain over time.
- Accuracy now weighs a word as four notes, at every difficulty, so no rank above B is reachable with the words
  ignored; the rank lines (S 90, A 80, B 70, C 60) and the mark rule (+ all right, − under 80%) are unchanged.
- Score out of 1,000,000 (900,000 by weighted timing, 100,000 by the longest combo), no multipliers; gold cards,
  the FINAL stretch, fever multipliers, the ghost pace, the flick note, the all-cards mode and the three daily
  missions are cut. Kept: the 1-minute mix per pack, tonight's set (the demo's daily challenge, rank or accuracy
  goals, +600 XP, played at its own difficulty without changing the saved one), level and XP, the six themes and
  their unlock rules, note speed, timing offset, calm mode, the review-box pack (a run of at most 50 words).
- The tempo still follows the player (owner, 2026-11-14): one 4% step at a section's start, at most 8% either way,
  up after a clean section, down after a rough one; never up on EASY; never in the mix.
- The coach replaces the rules card: before the very first run two short played steps (wide notes; three gates
  with digit questions), skippable, and a one-line hint the first time a new kind of note appears. The tap step
  measures the mean tap offset and offers it; it is never set silently. Offsets saved by the demo are reset to 0
  once (`prefs.offv`), because the output latency is now taken off before the offset.

**Music.** Made from the stage's id alone (`song.js`): a form of INTRO, VERSE, BUILD and DROP (and a BREAK in later
cycles) sized to the stage's words, the first drop on word 5 on EASY (about 24 s), the pack's key and style (house,
disco, progressive, future, electro, trance by the stored tempo slot), the stage's own chord loops and lead line.
Charts are cut from that lead line (`chart.js`), the same for a stage every time, so the hands can learn a stage;
the words and the lane of the right answer are shuffled every run. Sound (`audio.js`, `synth.js`, `deck.js`): the
audio clock is the one clock (picture and judging use the time the player hears, output latency taken off, with
defaults where the browser reports none); one-shots are rendered once into buffers (about 0.9 s for a first song on
the test machine) and played from there; drums, a side-chain pump, a deck filter (the brake, the door), a tempo
echo, a baked room; everything is scheduled on the grid from a tempo map; the lead is scheduled on the grid too and
the player's bus opens and closes with hits and misses, so it is in time at any latency; a tap itself is one very
soft tick. Levels sit in one table (`ARC.synth.MIX`). Nothing under 110 Hz reaches a touch device unless
"Headphones" is on. The lobby hears the cued stage's drop through the wall; PLAY opens the door.

**Look.** Light on black: the owner's neon ARCADE logo and course signs (kept as drawn, written in light with
their notes), flat black surfaces with one hairline, two deck colours everywhere (left thumb, right thumb), gold
for PERFECT, S, the + and the drop. The lobby is one deck card (the cued stage, the ladder of four difficulties as
the difficulty picker, the words to learn of that stage with their link, PLAY) over the set list, with tonight's
set above and the packs in a sheet. The round's field is the highway in perspective on two canvases; a frame
writes nothing to the DOM. The result puts the grade first, then the words to learn with "Learn these N".

**Three readings of earlier rules, each with a way back.** (1) Composed songs and fixed charts were an idea on
hold "until the owner says so" (2026-11-14); the request to rebuild gameplay and music is read as that word.
Way back: `seedMode: 'run'` in `ARC.chart.build` gives a new chart every run. (2) "The round's song shares
nothing with the lobby's loop" (2026-11-16) was said of a round that still had the lobby loop under it; there is
no lobby loop any more, the lobby previews the round's own track. Way back: `ARC.deck.LOBBY_PREVIEW = false`.
(3) The flick note is cut (a swipe up at the bottom of an iPhone is the system's gesture, and it was the one note
asking for a second kind of movement). Way back: none in the code; it would be built again. (It was built again
on 2026-11-25, at the owner's word: see "Tracks that differ, the flick back, harder above EASY" below.)

**Tracks that differ, the flick back, harder above EASY (2026-11-25, UTC; live).** Owner, after playing the
rebuild: the speed and the whole are liked, but the songs are all the same, the note that is slid upward is gone,
the game is much easier than before and has no variety. Measured before anything was changed: 314 stages shared 4
drum patterns, 6 bass lines, 5 chord rhythms, one set of sounds and 4 hook rhythms; in all 41 packs every stage
had the same groove, key and tempo; six stages of HSK 1 rendered to sound differed by 5 % in brightness; 94 to 98 %
of the notes above EASY were plain taps.
- *Each stage is its own track* (`song.js`, V 2). Thirteen grooves (`GROOVES`: house, disco, progressive, future
  house, electro, trance, breaks, garage, dembow, half-time, synthwave, Latin house, funk), each with its own kick,
  backbeat, hats, percussion, bass line and chord rhythm; a pack plays them in its own order, one a stage, so two
  stages next to each other never share one. Six modes (`MODES`: minor, major, Dorian, harmonic minor, Mixolydian,
  Phrygian) with their own chord loops; the key moves a fourth from stage to stage; seventh chords in disco, funk,
  garage and future house. A kit a stage (`synth.js`): three kicks, three claps, two hats, six basses, six chord
  sounds, two arpeggios, and four new percussion voices (rim shot, shaker, conga, cowbell). The tune is generated,
  not picked from four templates: its rhythm from six accent shapes, its melody from six contours. The tempo stays
  the pack's (the owner likes the speed). The lobby names the cued stage's groove beside its length.
  Measured after: 12 drum patterns, 13 bass lines, 11 chord rhythms, 47 kits, 277 hook rhythms, 137 chord
  progressions, 41 keys; thirteen stages of one pack rendered to sound: the drop at -19.6 to -17.3 dBFS RMS (the
  target is -18; grooves with two kicks a bar and the deep kick are trimmed in `GROOVES[..].mix`), peaks at most
  0.57, brightness from 651 to 2578 crossings a second (before: 2064 to 2277). Every stage's tune changed once with
  this; records stay (a best score from the old chart is not compared apart).
- *The FLICK is back* (`chart.js` V 2, `game.js`, `field.js`): a tap with two gold arrows over it; the lane is
  pressed and the thumb slides up 30 px (the demo's distance; no standard exists) before the note's window closes,
  graded on the press; only tapped, it is a MISS. On a keyboard: the lane key, then Shift (or Shift up to 100 ms
  before). A pad pressed without a pointer (a screen reader, a switch) counts as the flick. Its share is the
  demo's: 14 % of single taps on NORMAL and HARD, 18 % on EXTREME, none on EASY. Its room: its lane free a beat
  either side, no other note of its thumb a sixteenth away, never one of two notes at once, two flicks a beat apart
  or more. The reason it was cut (a swipe up from the bottom edge of an iPhone is the Home gesture) stands as a
  risk: the pads sit above the safe area, and the slide is short; not tried on a phone.
- *Harder above EASY* (`DENSITY` and `LONG` in chart.js; a busier tune for a harder difficulty, `MOTIF` in
  song.js): presses per second 1.38 to 1.74 on NORMAL, 1.77 to 2.33 on HARD, 2.32 to 2.71 on EXTREME (about as
  much as the room around a word every four beats holds). EASY is unchanged at 0.58: it is where the words are
  marked. More kinds of notes: on NORMAL 13 % flicks and 5 % holds, on HARD 9 % flicks, 2 % holds, 1.3 % fades and
  doubles in verses too, on EXTREME 11 % flicks with more doubles and sixteenth pairs. No standard exists for these
  numbers; they are about a third more than what the owner found too easy.
- Tools: `check_charts.js` knows the flick's rules and the new targets (1,700 charts, no violation);
  `tools/bot.js` (new) plays each difficulty's 1-minute mix on the real page through the game's test hooks (every
  run 1,000,000 with no miss; flicks only tapped are misses and the only ones; one flick by a real pointer: not
  hit at 20 px, hit at 44 px). Not tested: a real phone, the Home gesture, and how any of it sounds (nobody has
  listened; `tools/listen.html` renders a stage to a WAV).

**The word inside the rhythm, a frame a track, the flick redrawn (2026-11-25, UTC; live).** Owner, after playing
the above: the flick works but looks worse than the old one, made too roughly; the tracks sound different but their
basic frame is the same, and so is what the hands do; and the question stops the flow each time, which is a big
thing in a rhythm game, so a way to blend the two has to be found. Measured first (every stage, `flow.js` in the
session's scratch folder; a "stop" is the time from the last press before a word to the first press after it): on
NORMAL 3.5 beats of nothing around every word and the longest run of presses in a stage 6 beats; on HARD 2.5 and
20; on EXTREME 2 and 30. Every stage had one form (verse 4, build 4, drop 16, break 4 ...), one word rhythm (a word
every 8 beats, 6-6-4, or 4) and one build figure. The three complaints had one root: the fixed cycle of "a few
notes, stop, word".
- *The hand* (`packs.js`, `handDeck`; `game.js`; `round.css`). In a word pack the four answers no longer change all
  at once with every word: they stay on the pads, one of the four is asked, and only its place takes a new word
  (it comes in with a short move, the other three hold still; each word keeps its own type size). One meaning and
  one new answer to read per word where there were five things. Every word of the run is still asked exactly once;
  which of the four is asked is drawn by lot (a place that has waited eight words goes first), so neither the lane
  nor the turn can be foreseen; two words that share a text or a meaning are never on the pads together; when the
  run's words are used up, a free place takes a word of the pack the run does not ask. A wrongly tapped word stays
  on its pad and is asked later. Not for kana and script packs (they ask both ways round), tones (a row brings its
  own four) and the review box (mixed kinds): those keep four new answers a word. Way back: `HAND = false`.
- *The notes run into the word* (`chart.js` `FIRST`, `LAST`; `song.js`; `game.js` `sortTap`). Above EASY the last
  note may fall half a beat before a gate (was a whole beat) and the first one a beat after it (NORMAL: was a beat
  and a half), and the tune itself leads into every word with two eighths, so the answer is the note the phrase
  lands on. Where a note and a gate are that close their timing windows overlap: a press before the gate's beat
  goes to the nearer of the two, from the beat on the word comes first. A flick keeps a beat before a word.
- *A word rhythm a section* (`song.js` `RHYTHMS`, `layout`). Above EASY, in packs with a hand, the words no longer
  come at one fixed distance. Over four bars NORMAL has five rhythms (8-8, 4-12, 12-4, 6-10, 10-6) and HARD six
  (6-6-4, 4-4-8, 8-4-4, 4-8-4, 4-6-6, 6-4-6): the same number of words, but two close together and then a long
  run of notes. A section draws its own (never the one before it; a DROP mostly those with a long run, a BUILD
  those that end on close words). The shortest gap is four beats, the time EXTREME has always given for four new
  answers. EXTREME keeps a word a bar; EASY keeps 8 beats (the owner's pace, 2026-11-14).
- *A form a stage* (`FORMS`): five ways to lay a track out (the classic; short drops twice as often; a long
  verse; straight into a drop; a long build), taken in the pack's own order so that two stages next to each
  other are built differently. Five build figures (`BUILDS`: climb, fall, thumb to thumb, edges to the middle,
  across and back; there was one). A stage's tune is drawn from its own two accent shapes and two contours of
  the six, so its phrases belong together. A character a stage (`chart.js` `CHARACTERS`: even, long notes,
  flicks, doubles, plain taps) scales the chances of the note kinds. A long note for every eight beats of a slot.
- *The flick* (`field.js` `flickTube`): a tap's own bar with an arrow of the same neon tube (the deck's colour
  outside, white inside) standing clear above it, a faint beam over the arrow and a small echo that rises off it
  twice a beat; the two thin gold chevrons are gone. The first redraw of the day was one tube bent upward in its
  middle; the owner found it pretty but could not tell when to hit it. Measured on the page (the note drawn just
  before the line, read row by row): a tap is white across 80 % of its width for 9 px around its place; the bent
  tube nowhere (58 % at most, 5 px above its place), and its ink sat 12 px above its place. At the speed a note has
  on the line (2.5 road lengths per travel: 443, 531 and 664 px/s on NORMAL, HARD and EXTREME on a 390 x 844
  screen) a player who sets it on the line by its middle presses 23 to 34 ms late, by its tip 45 to 68 ms; EXTREME's
  PERFECT is 60 ms. So the bar came back, painted by the function that paints a tap (`pill`), and the measure now
  reads the same rows for a flick as for a tap. The rule this leaves: the bar tells the moment on every note;
  whatever marks a note's kind stands above the bar and never replaces it.
- Measured after (every stage): the stop around a word 3.5 to 2 beats on NORMAL, 2.5 to 1.5 on HARD, 2 to 1.5 on
  EXTREME; 70 to 78 % of the words have the run into them; the longest run of presses in a stage 6 to 16 beats on
  NORMAL, 20 to 28 on HARD, 30 to 52 on EXTREME; time spent in rests longer than a beat 55 to 39 %, 33 to 25 %,
  20 to 11 %; 39 distinct forms of all stages to 113. Presses per second were kept near where they were (the
  density table was lowered with the larger room): 1.74 to 1.80, 2.33 to 2.44, 2.71 to 2.89.
- *EASY is not changed* except for the hand: 8 beats a word, two beats to read, the answer zone, about 0.58
  presses a second. It is where the words are marked, and its sparseness (about one note in four beats) is its
  pace, not an effect of the gates. Whether EASY should carry more notes is the owner's call.
- Tested: `check_charts.js` (1,980 charts with and without word rhythms, no violation); `bot.js` on a Chinese, a
  Korean and a kana pack (every difficulty 1,000,000 with no miss; the hand dealt 60 times: every word once, three
  answers staying, each lane a quarter of the time; a press between a note and a word sorted to the nearer); the
  lobby in six languages; six stages rendered to sound (drop -19.3 to -18.0 dBFS, peaks at most 0.59). Not tested:
  a real phone, a real player (whether one meaning can be read in four beats on NORMAL is argued above, not
  played), and how it sounds.

**Every track opens its own way; builds, breaks and verses too (2026-11-25, UTC; live).** Owner, after the above:
the music differs from track to track, but at the start and in certain parts the rhythm is the same, and at the
start it is the same in all of them. Measured over all 314 stages (which sound falls on which sixteenth of a bar,
pitches left out; `sections.js` in the session's scratch folder): the intro had 5 different rhythms and 56 % of the
stages shared one (a kick on every beat and a hat between); every BUILD was the same snare roll (1 rhythm); the
bass of every VERSE fell on beats 1 and 3 (1 rhythm); every track announced its tune with the same two notes, so on
EASY the presses before the first word had 3 patterns and 56 % of the stages shared one. Only the DROP was the
groove's own (52 rhythms). Cause: `backing` in song.js gave a groove's patterns to the drop and fixed ones to
everything else.
- *Seven ways to open* (`STYLES.intro`): the groove's kick and hats (what there was); hats and percussion alone
  with the kick from half way and a snare fill into the first word; held chords, then the arpeggio, the kick only
  in the last bar; the groove's bass line by itself; the groove's chord rhythm over hats; a kick on the bar line
  with the backbeat; the arpeggio alone.
- *Five builds* (`STYLES.build`): the snare roll; the kick itself rolling (beats, eighths, sixteenths); claps
  closing in; no kick at all, hats growing over the root in eighths; half time. The beat before the drop is silent
  in all five (check_charts.js states it).
- *Five breaks* (`STYLES.break`): a held chord; the arpeggio; a half-time beat; the groove's chord rhythm; hats and
  a bass step.
- A stage takes the next of each list in its pack's own order (`styleTurn`), so two stages next to each other
  never open alike, and the second build or break of a track takes the one after its first.
- *The verse has its groove's bass*: every other note of the groove's own bass line (`vbass` where that would not
  make a line: trance).
- *The intro announces the stage's own tune*: the opening of a phrase in the stage's own shapes over the last bars
  before the first word (two in a stage, one in a mix), drawn by its own lot, so the rest of the tune and every
  chart after the first word are as they were.
- Measured after: intro 57 rhythms (the commonest in 9 % of the stages), build 8 (21 %; the builds of one track
  differ besides), break 60, verse bass 10 (17 %), the tune in the intro 314 of 314, the presses before the first
  word on EASY 61 patterns (8 %).
- Tested: `check_charts.js` (1,980 charts, no violation, the silent beat before every drop); `bot.js` on a Chinese
  and a Korean pack (every check passed); ten stages rendered to sound: peaks at most 0.51, intros -31 to -24 dBFS,
  builds -27 to -22, breaks -29 to -23, drops -19.6 to -18.0 as before. Not tested: how any of it sounds (nobody has
  listened; `tools/listen.html` renders a stage to a WAV), a real phone.

**The pattern under the highlights and the starts (2026-11-25, UTC; live).** Owner, after the above: much better,
they sound like different songs, yet something is alike underneath, in the highlight and at the start. Measured
(`identity.js` in the session's scratch folder; NORMAL, every stage with a drop of eight bars or more): where the
notes the hands play in a DROP fall among the sixteen eighths of two bars was 0.94 alike from one stage to another
(cosine; 1 is the same), and a stage was 0.97 like itself, so a stage had almost no rhythm of its own: every chart
kept the strong beats first and drew the rest by lot. Besides: every phrase was laid out A A' A B; every track moved
one chord a bar; every drop came in the same way (a silent beat, then crash and impact); every stage ran four bars
before its first word, which so landed on beat 16 in all of them.
- *A figure a stage* (`song.js` `CELLS`, `motifOf`; `chart.js` `first`). Twelve one-bar figures (four to the bar,
  3 + 3 + 2, every offbeat, pairs, runs ...); a stage draws three, and each of its motifs sets one in each of its
  two bars. A note keeps its place in its motif's order (`pri`), the figure's notes first, and a chart thins a tune
  from the end of that order: the hands play the figure, and play it again in every repeat. EASY, which plays
  whole beats, takes the figure's beats.
- *Streams stay streams*: on HARD and EXTREME no two presses of a slot lie more than a beat apart where the tune
  has a note for the hole (NORMAL: a beat and a half, so a 3 + 3 + 2 stays what it is). Without it the longest run
  of presses in a stage fell from 28 beats to 17 on HARD and from 52 to 20 on EXTREME (measured while building).
- *Five ways to lay out eight bars* (`PHRASES`: AAAB, ABAB, AABB, ABAC, AABA over three motifs).
- *Four ways the chords move* (`HARMONY`: one a bar, one every two bars, the first held for two, back to the first).
- *Three ways a drop comes in* (`STYLES.drop`): the silent beat and the hit; the build rolling on through that beat;
  the hit and then a bar of bass and chords alone before the drums. The drops of one track take them in turn.
  check_charts.js asks for the silent beat only where the drop does not come in `through`.
- *Two lengths of intro* (`introOf`): two bars for about two stages in five, else four, so the first word lands on
  beat 8 or 16. A stage that drew two bars is built with four for the one run in which a hint for a new kind of
  note has to be read (`intro: 4`; the lobby's length is then 8 beats short for that run).
- Measured after: where the notes of a drop fall, stage to stage, 0.94 to 0.87 on NORMAL (a stage against itself
  0.96) and 0.94 to 0.91 on HARD (0.95): what is left is the frame all stages share on purpose, a word on beat 1
  or 3 with a beat's rest after it and a run into it. The four busiest places of a drop: 40 different sets among
  314 stages to 151 on NORMAL. Presses per second 1.80 to 1.87, 2.44 to 2.54, 2.89 to 2.96; the stop around a word
  and the longest runs as before (17, 30 and 52 beats).
- Not changed, and alike in every track by design: the tempo of a pack, the sound of the lead (the theme's), the
  order build then drop, the word on a strong beat.
- Tested: `check_charts.js` (1,980 charts, no violation); `bot.js` on a Chinese, a Japanese and a kana pack (every
  check; its press-sorting test now picks a stage instead of the day's mix, whose first word need not have the note
  it reads); the short-intro stage with and without a hint to show; eight stages rendered: peaks at most 0.59,
  drops -19.7 to -18 dBFS. Not tested: how it sounds, a real phone.

**The lead's voice, the tempo and the order of build and drop, a stage each (2026-11-25, UTC; live).** The owner
asked why the four things listed above as "alike by design" had been left, and chose three of them to change (the
fourth, the word on beat 1 or 3, stays: it is what makes a word land on the beat as its chord). Before: every stage
of a pack had its pack's tempo (273 of 273 neighbouring stages the same); the notes the player plays were one
instrument in all 314 stages (the theme's); 5 % of all drops did not follow a build (the first drop of the
"straight in" form only), and two drops never followed each other.
- *The lead's voice* (`synth.js` `LEADS`, `song.kit.lead`): six voices laid over the theme's own colour (the theme
  keeps its wave): plain (what there was), pluck (struck, soon gone), soft (dark, a slower start), bright (open,
  with its octave above), wide (three of it, spread), sub (with its octave below). A stage takes the next of its
  pack's turn. Levels (`LEAD_GAIN`): all 36 of theme and voice rendered at four pitches and set to the plain
  voice's RMS over the first 250 ms (the rule the lead's level already follows); measured after: soft, bright and
  sub within 0.04 dB. A gain is held where the peak would pass 1.25 times the plain voice's (a choice for headroom,
  no standard): the pluck stays 1.6 to 2.2 dB under by RMS, the wide voice up to 0.45 dB.
- *The tempo* (`song.js` `bpmOf`): a stage plays at its pack's tempo give or take up to 5 BPM, inside 112 to 124,
  the range the packs already spanned, so a word every 8 beats on EASY still takes 3.9 to 4.3 s. Two stages next
  to each other never share a tempo; the mix draws its own by the day. The lobby shows the cued stage's tempo and
  counts its length with it. The tempo still follows the player by 4 % steps from there. CLAUDE.md said "the tempo
  stays the pack's": changed at the owner's word.
- *Drops without a build, and the double drop* (`FORMS`, seven now): one form goes from the verse straight into
  the drop and later from each break; one lands its drop a second time after eight bars (a drop followed by a drop
  stops for its last beat, the second takes the next way of coming in). `formOf` keeps such a section apart.
- Measured after: tempos within a pack 1 to a median of 6, no two neighbouring stages at the same tempo; the six
  lead voices on 50 to 55 stages each; 26 % of the drops do not follow a build.
- Tested: the 36 lead levels (above); `check_charts.js` (1,980 charts, no violation; presses per second 1.86, 2.55
  and 3.01, inside the targets); `bot.js` on a Chinese, a Korean and a kana pack (every check); six stages
  rendered (peaks at most 0.58, drops -19.6 to -18.4 dBFS); the lobby in six languages and its tempo against the
  song's for three stages. Not tested: how the six voices sound (levels are matched by number only), a real phone.

**Files** (all loaded by `arcade/index.html` with ONE `?v=`: bump every one together): `core.js` (the global
`ARC`: language, texts, settings, one screen at a time), `packs.js` (packs, stages, cards, learn ids: the demo's
content plumbing, carried over and checked equal against a dump of the demo for all 15,018 rows in six languages),
`save.js` (records, grades, XP, tonight's set, play days, themes, hashes), `song.js`, `chart.js`, `audio.js`,
`synth.js`, `deck.js`, `field.js`, `game.js`, `lobby.js`, `result.js`, `main.js`; styles `arcade.css` (tokens and
shared parts), `lobby.css`, `round.css`, `result.css`; texts `i18n.js`. The track list is in `packs.js`
(`ALL_COURSES`); `V_SENT`, `V_ZH` and the `PACK_SIZES` block stay in the page. Tools: `tools/build_packs.js`
(as before, now reading packs.js), `tools/check_charts.js` (every stage at every difficulty and every mix: 1,700
charts; the two-thumb rules, the form, the densities, a digest; run it when song.js or chart.js changes),
`tools/listen.html` (renders any stage's track to a WAV: the page for ears).

**Saved data.** Same keys and formats. Runs of this game are written under new modes in `arcade-best-v2` (stage n
`s<n>d`, the mix `rushd`): a new score scale gets its own keys, as on 2026-11-11. The ladder, cleared counts,
themes, stats, tonight's candidates and the Today tile read the demo's `s<n>r`, `s<n>`, `rush`, `allr` and v1 as
well, so a + or an S won in the demo stays; best scores compare this game's records only. New keys, arcade only:
`arcade-last-v1` (the last cue), `arcade-coach-v1`, `arcade-grades-v1` (a copy of each record's grade, so a +
survives the home page's backup merge, which drops `gr` and `gm`). `arcade-daily-v1` and `arcade-rush-intro-v3`
are no longer written. Known and left as it is: both generations of records travel in the backup link, so it grows
for long-time players; the list of words to learn is still not in the backup.

**Agreed earlier, built here.** A stage without a + offers its words to learn from the lobby (the deck card and
the set list), and coming back from the study app with the list empty says so.

**Tested, and not.** Everything below ran in headless Chromium (Playwright, Linux) on the real page, with no
server and every request outside the site blocked. The content plumbing equals a dump of the demo (15,018 rows, six
languages); the saved data replays the demo's golden cases (3,727 equal, the rest deliberate and listed); all 1,700
charts keep the two-thumb rules (`check_charts.js`); a bot plays every difficulty to 1,000,000 by touch, by keys
and through the test hooks, and a model of the rules predicts every judgement of mixed play; kick onsets sit within
0.25 ms of the grid; the field keeps up on a 4x slowed CPU (it lowers its own resolution when frames come late) and
a round writes nothing to the DOM between words; the lobby and the result were looked at in five written languages at 320 and 390 px; an old page kept by the
service worker, a missing file and a pack that never loads all leave a way out. Not tested: a real phone, Safari
and iOS, Firefox, Bluetooth latency, a screen reader, a restore from the back-forward cache, and how any of it
sounds: nobody has listened to the tracks yet (`tools/listen.html` writes them to WAV files for that).

**Next.** The encore (missed words asked once more after the last drop, outside the count); a "words only" way to
play for screen readers and switches; more than one kit; the list of words to learn on Today and in the backup;
response time per word. Found outside the arcade in the last check (2026-11-16) and left for now: the home page's
backup merge keeps a record's score and rank but not its `gr` / `gm`, so a + won on one device is lost on a device
that already has a record of that stage (shared/toybox.js, restoreData); the Today tile shows the best rank and
never the +; a study app opened with `?learn=1` counts the part's other words as mastered on its done screen
("All 13 mastered" after 3 words), and a word mastered there without `?learn=1` stays on the list of words to learn
(the arcade leaves such words out since this check).

## Arcade: the demo (one file, `arcade/arcade.js`, until 2026-11-16; replaced, kept as history)

Everything from here to "Arcade as the centre" describes the demo as it was built and changed. The demo's code is
gone (the last commit that has it is the one before the rebuild; the file of that name is now the small stand-in
described above); the owner's reactions and the play-test rules in these
sections are the reasons behind the rules the rebuilt game keeps.

A rhythm-game mode on top of the same content, linked from the home page and each course page
(`arcade/#chinese`, `arcade/#hsk3`). Lobby: course tabs by endonym, an angled track wheel (drag,
mouse wheel or arrows; a click sound per step) with each track's level (Lv.1 at 90 BPM to Lv.7 at 150).
The player picks EASY / NORMAL / HARD / EXTREME (saved): tempo x0.8 / 1 / 1.15 / 1.3, fall time
x1.5 / 1 / 0.8 / 0.62, PERFECT and GREAT windows 45-75% / 35-65% / 30-60% / 25-50% of the fall.
Music: a synthesized Am-F-C-G loop at the shown BPM, soft in the lobby and a full beat in the game
(more layers in Fever); it has its own switch next to sound effects and starts off on every load
(other settings are remembered). Game: a card falls to the
line over a few beats (6 for characters, 8 for words, 14 for sentences); 4 lanes answer it. Cards
(150 px) and lanes (76 px) have fixed heights and long text shrinks to fit, so the hit line never moves. Faster right answers score PERFECT / GREAT / GOOD; a wrong answer or a card reaching the
line is MISS and shows the right lane. Web Audio only (kick and hi-hat on the beat, a hit that climbs
C4-D4-E4… with the combo, a scratch on a miss). Combo 10 and 20 start Fever. Result:
SSS (full combo and 95%+), S 90%+, A 80%+, B 60%+, F; max combo, accuracy, FULL COMBO.
- Packs and stages: each track is a pack; opening it lists stages (the study apps' parts: 50 HSK words,
  40 sentences, 50 chengyu), about 2-4 minutes each, played to the end like a song. Hash `#hsk1/3`
  opens stage 3. The result offers NEXT STAGE (Enter); packs show CLEAR n/N. Stage records use mode
  `s<n>`. Sentence stage topics come from `sentences/i18n.js` (bump its `?v` in the arcade too).
- Extra modes on the pack: 60 seconds (every card once to the end; progress n/N; quitting shows the result
  so far; the button shows a rough playing time: per card half a beat + 45% of the fall + 0.26 s,
  plus 10% for misses). Cards come from a shuffled deck: no repeats until it runs out (60 s reshuffles), and a missed
  card comes back once, 3-6 cards later (retrieval practice).
- Score: PERFECT 1000, GREAT 700, GOOD 400, times +10% per 10 combo (up to x2).
- Best records per track, difficulty and mode in `arcade-best-v2` (score, best rank, accuracy, max
  combo, full combo, ISO date); only finished runs count. Records from before beat timing stay in
  `arcade-best-v1`: not compared with new ones, but they still mark stages cleared and keep won themes. Both,
  and the arcade XP (`arcade-xp-v1`), travel in the home page backup code (restoring keeps the better of each).
  Leaving the tab pauses a round.
- 2026-11-10 update (game feel):
  - One-screen lobby: tabs and the die on one row, the wheel fills what is left (card spacing follows its
    height), a compact detail panel (difficulty, PLAY, 60 s / all cards / lane rush). Music, sound, calm mode,
    life, themes and how to play moved to a settings sheet (`<dialog>`); the top bar shows the player chip.
  - Classic modes (stage, 60 s, all cards) judge how soon the right answer comes, as before (PERFECT / GREAT /
    GOOD zones on the highway). A first try at beat timing there (2026-11-10) felt wrong and was taken back.
  - Lane rush judges timing at the line: PERFECT / GREAT / GOOD within ±110/180/260, 90/150/230, 75/125/200,
    60/105/170 ms (EASY to EXTREME), EARLY / LATE tags; a note may run past the line until the GOOD window ends.
    A timing offset (settings, ±10 ms steps, ±200 ms) shifts the judgement; after a lane rush with 5+ hits the
    result shows the average tap offset (rounded to 5 ms) and can apply it. Beat lines (every 4th brighter)
    flow down at the notes' speed and cross the hit line on each beat.
  - 2026-11-11: the lane rush is the only way to play; stages, 60 s and all cards all run as lane rushes
    (records `s<n>r`, `rush`, `allr`). Classic records stay saved and still mark stages cleared; the classic
    card engine (spawn / judge, speed zones) is still in the file but no longer reached. The "finish a lane
    rush" mission became "hold 10 long notes to the end".
  - Lane rush (mode `rush`, 60 s; on each stage as `s<n>r`, which also clears the stage). Two rules, as in any
    rhythm game (2026-11-10, after the first version with falling answers and decoys proved confusing): every
    note that falls is hit as it reaches the line, long notes held to their end; a question bar across all four
    lanes is answered as it reaches the line by tapping the pad that shows the right answer (the pads show the
    answers of the next bar to land). A one-time rules card (three drawn examples) opens the first lane rush.
    Question bars fall 6 / 5 / 5 / 4 beats (EASY to EXTREME) and the next starts as one lands. Around them the
    chart carries tap notes on and off the beat, holds and two-lane chords (per beat, on / off the beat, hold,
    chord: EASY 25% / 0 / 0 / 0, NORMAL 40% / 10% / 8% / 0, HARD 50% / 25% / 12% / 10%, EXTREME 60% / 40% / 15% /
    20%; tuned by feel, no standard exists), never within 0.6 beat of a question landing.
    Playable with two thumbs: never more than two notes to press at once; while a long note is held only
    single taps come (no chord, no second long note). Checked on HSK 2-1 and 3-2 (EXTREME) and 1-1 (HARD):
    at most 2 at once. Chart notes score
    300 / 200 / 100 with half the life swing and a small judgement over their lane; questions score as before.
    Fever and combo calls use 4x thresholds there. Timing windows: ±110/180/260, 90/150/230, 75/125/200,
    60/105/170 ms with EARLY / LATE; a timing offset in settings (±10 ms steps), and after a rush with 5+ hits
    the result shows the average offset and can apply it. No text moves (moving text smears on phone screens):
    the question stays in a box on top and its four answers in a strip just under the hit line, one per lane
    (fingers on the pads cover the pads' own labels); the falling question bar is a timing marker ("?", "★" for
    gold). Moving notes land on whole device pixels. Smoothness: the bar pulse on the
    highway is an opacity-only glow layer (animating the rails' border and shadow repainted the masked highway
    for a beat, and dropped about 1 frame in 10 with the CPU slowed 4x; now 5-7 in 15 s), the stage height is
    cached, and notes are created before any are moved in a frame. Bot runs on HSK 2 stage 1: NORMAL 99 taps, 9 holds,
    55 questions; EXTREME 142 taps, 14 holds, 25 chords, 55 questions; no misses.
  - 2026-11-11: flick and slide notes in the lane rush chart (never in question bars, which stay as they are).
    Flick: a tap note with an up chevron (hot colour). Touch or mouse: press its lane and move up 30 px or more
    before its GOOD window closes (graded on the press time); keyboard: the lane key, then Space before the window
    closes (or Space up to 100 ms before the key; holding Space down does not count). A plain tap on a flick is a
    MISS. A burst, a whoosh (Web Audio, softer in calm mode) and a streak up the lane (not in calm mode or with
    reduced motion). Slide: a long note drawn as a ribbon (one SVG per note) whose path moves to the next lane
    over 2 beats, or on EXTREME sometimes two steps the same way over 2 beats. Press the head as for a hold, then
    keep a finger (by the column it is over, anywhere up or down) or a held key on the lane the path is in: during a
    lane change both lanes count, plus 120 ms grace on either side; off the path longer, or let go before the end
    (beyond the GREAT window), it breaks (MISS) as holds do. It glows with a puck on the line while followed, dims in
    the grace, and ticks and sparks on each caught lane; it counts for the hold mission. Per difficulty (tuned by
    feel): EASY none; NORMAL 14% of single taps are flicks, no slides; HARD flicks 14%, slides 8% of notes when one
    fits; EXTREME flicks 18%, slides 30% (40% of them two steps). Fairness: a flick is never in a chord, never while
    a long note is held, its lane is free a beat either side and no two flicks come within a beat; nothing else
    falls during a slide (from 0.4 beat before to 0.4 beat after), and neither comes near a question landing.
    Keyboard and touch need a comparable extra action and share the same timing windows. The rules card (now
    `arcade-rush-intro-v2`, so players who saw v1 see it once more) and the how-to-play text explain both. Bot runs
    on HSK 1 60 s (iPhone 13 emulation, CDP touch): EASY 0 / 0 flicks / slides, NORMAL 4 / 0, HARD 4-7 / 1-6,
    EXTREME 8-15 / 2-5; no misses when played right (touch, keyboard); plain taps on flicks and unfollowed slides
    are MISS; frame time unchanged (16.9 ms average with the CPU slowed 4x, before and after).
  - Gold cards (about 1 in 12, x2) and a FINAL stretch (last 10 s or last 5 cards, x1.5, red sky).
  - Hit bursts at the line, hotter combo numbers (25+, 100+), rails that pulse on the beat, Android vibration.
  - Level and daily missions: XP = score / 100 per run, +300 per mission; level L needs 500 x L more. Three
    missions a day (local calendar day, the same three all day) from: finish 3 runs, 30 combo, 20 PERFECT
    in one run, finish a lane rush, S rank or better, 3 gold cards, full combo a stage.
  - The result screen fits one phone screen (compact under 820 px height) with an XP bar and LEVEL UP.
- 2026-11-14 update (the field: a highway in perspective, drawn on canvas; `Field` in arcade/arcade.js):
  - Look (an homage to arcade rhythm games, in this game's own neon themes): the four lanes run from a far end at the
    top of the stage (0.4 of the near width, `FAR`; tuned by eye, no standard exists) down to a bright judgement line
    150 px above the pads. Rails and lane dividers meet in one vanishing point; a slot on the line marks where each
    lane's notes land. Under the line, as before, sit the question box, the answer strip (one answer per lane) and the
    four pads: the near end of the lanes (a light on each pad's top edge, a glow with every hit on its lane). The
    question and the answers stay between the line and the pads (the 2026-11-10/11 decisions: eyes at the line,
    answers not under the fingers), so the pads are not directly under the line; pad row, strip and question box
    keep their place and size.
  - One projection for everything (`Field.project`, also `window.toyboxArcadeField` for tests): u = time left to the
    line / fall time (1 as a note appears, 0 on the line); scale s = 1 / (1 + 1.5 u); x = centre + (lane position - 2)
    x lane width x s; y = vanishing y + (line y - vanishing y) x s. That is a thing approaching at steady speed: small
    and slow far away, full size and fast at the line (the last half of the way takes 29% of the fall). Beat lines,
    taps, flicks, question bars (a bar across all four lanes), long notes, slides (ribbons whose corners are
    projected; a held one is eaten at the line), broken long notes and every hit effect use it. Judging is untouched:
    same clock, windows, chart, scores, life and penalties.
  - Hits: a beam up the lane, the slot flashes, a ring on the line (two for an answer), sparks (a pool of 48), the
    note bursts, the pad glows. Misses: the lane (the whole line for a question) goes red and the note falls on
    grey; a long note let go or never pressed falls on as a grey ghost. The small lane judgement and the points of
    an answer are drawn on the canvas; the big judgement word (DOM, `role="status"`) sits high on the field, the
    live rank in the top left corner and the combo opposite it in the top right corner (same size, label over value). Calm mode or
    prefers-reduced-motion: notes travel as usual; a hit is one soft flash of its slot, a still lane judgement and a
    soft pad glow; no beams, rings, sparks, streaks or beat pulses.
  - Where the time went and what was done (numbers in the progress log): the page header stayed under the game with
    its logo animating (now not rendered during a round and its result: `body.playing`); notes were elements moved
    one by one, long notes changed height and slides rebuilt an SVG path every frame, the clock text was rewritten
    every frame (now two canvases: the road drawn once, moving things each frame from pre-drawn sprites; a frame
    writes nothing to the DOM); every hit and every beat restarted CSS animations by reading the layout (now the Web
    Animations API, `kick`); a new question cost one layout per box (now one). The canvases end 12 px under the line
    and follow the screen's pixel density up to 2; if frames keep coming late they step down to 3/4 and 1/2 of that
    (never under 1), judged against the fastest frame of the same two seconds so a steady 30 fps is left alone.
  - The classic single-card mode (unreachable since 2026-11-11) was left flat and untouched, apart from its hit-line
    flash, which went with the element.
  - Later the same day (owner: presses were hard to land, the number under LIFE read as the life and only rose in
    round hundreds):
    - Presses: a press counts on a pad and anywhere from the judgement line down (question box, answer strip, the
      gaps between pads, the screen edges); its column is its lane (`laneAtX`). Above the line and on the header
      nothing is pressed.
    - Score: moved into the header under the left end of the life bar with its own SCORE label, seven digits with
      dimmed leading zeros (a common arcade form; no standard), rolling up to its value (half of what is left per
      step, 30 steps a second; at once in calm mode).
    - Points: a timing bonus of up to +10% for a press exactly on the beat, falling evenly to nothing at the edge of
      the GOOD window (`pointsFor`; +10% is the size of one combo step, a choice: no standard exists). Grades,
      ranks, accuracy, combo and life are unchanged. Scores can now be up to 10% higher than records made before, so
      an old best is slightly easier to beat; nothing saved was changed.
    - Tests (Chromium): presses at 26 points (each column of the strip, the question box, just under the line, the
      pads, pad gaps, both edges; above the line and the header do nothing) at 320x568, 390x664 and 820x1180; four
      full bot rounds and the six-language UI run without errors. Frame times with and without the change, two runs
      each (GPU process, CPU 4x): 0.31% and 0.39% of frames late against 0.78% and 0.57%: no difference beyond the
      run-to-run spread. Not tried on a real phone.
- Calm mode (on by default with prefers-reduced-motion) turns off glow pulses, shaking and sparks.
- Wrong options never include another answer that is also right (sentences sharing a frame, words
  sharing a meaning). Chengyu show only the explanation, as in the study app.
- Track list and BPM live in `arcade/index.html` (`COURSES`); add a track there when a step goes live.
  It loads the study apps' data files with `V_SENT` and `V_ZH` (in arcade/index.html, next to PACK_SIZES; the game
  itself is arcade/arcade.js since 2026-11-14): bump them with those apps' versions.
  The lobby does not fetch a pack's data: stages, cards and cleared counts come from `PACK_SIZES` in
  arcade/index.html, written by `node arcade/tools/build_packs.js` (run it when a pack's data changes or a pack
  is added; `--check` fails if it is out of date). The data is fetched when a stage list opens (the stage names
  come with it), for the review boxes (their count does) and when a run starts; the dice fetch only the pack
  they land on.
  Hiragana and Hangul cards come from the apps via `node arcade/tools/build_scripts.js`.
- Word packs from the sentences app (2026-11-12): English A1-C2, Español A1-C2, Français A1-C1 (C2 stays
  `soon` until its word parts exist), JLPT N5-N1, TOPIK 1-6 (`kind: 'words'`, `file: '<set>'`) read the `words`
  rows of `sentences/data/<set>.js` through the file's `cols`; one stage per word part (about 50 words), named with
  the part's title. A question shows the meaning in the box and four words of the language taught on the pads (the
  lane rush direction of the Chinese words; Japanese shows the written form without the ruby readings). Meaning:
  the UI language, or where that is the language taught or a cell is empty, the first of en, de, zh-Hans, ja, ko
  with text (the English packs in the English UI read German, the picker's first other language); zh-Hant reads zh-Hans and is
  tagged `zh-Hant` so shared/hant.js converts it, the words keep their own lang. Words sharing a meaning are never
  wrong options for each other. Katakana (`kind: 'kana'`) plays the `katakana` and `katakanaPlus` rows of
  `ja-kana.js` (3 stages: 46, 25, 45) like Hiragana, readings without notes such as "(rare)", ジ/ヂ never options
  for each other. The sentences files all set `window.SENTENCES`, so they load one at a time (`loadSent`).
  My review boxes plays mastered word and katakana parts of these sets too (`MINE_PART`), for English, Español and
  Français as well. Course tabs: English, Español, Français, 中文, 日本語, 한국어; the course pages link to the arcade
  (`noArcade` removed from English, French and Spanish in shared/toybox.js).

### The round as a song (2026-11-14, UTC; live)
Built on the synthesized music that was there (no files, nothing composed by hand):
- A hit plays a note: a tone of the chord sounding at the note's moment, one chord tone per lane from low to high
  (`Audio.hit(combo, lane, at)`, `Music.tonesAt`), so a pattern of notes is heard as a melody that fits the music.
  The same with the music switched off.
- Layers follow the play (`LAYER_RUN`, `Music.layer`): drums alone at first, then the bass, then chords and the lead,
  one layer for every 4 hits in a row. A miss takes the top layer away; the bass, once in, stays.
- Song form (`SEC_BARS`, `sectionOf`, `densityAt`): sections of 4 bars in the cycle verse, build, chorus. The chart is
  30% thinner in a verse, grows evenly through a build and is 30% denser in a chorus (doubles too), so the average
  over a cycle is unchanged; the music plays a drum roll through the last half bar of a build, a crash on the first
  beat of a chorus and a busier lead through it. A round that goes on after a pause keeps its place in the song.
- 4 bars, 4 hits and 30% are choices made by design, not heard on a device: no standard exists. Tuning by ear is open.
- Tests (Chromium, sound and music on): every hit's pitch is the chord tone of its lane and bar; the music stays
  within 0.02 bar of the game clock, also after a pause; layers rise and fall as described; four full bot rounds and
  the six-language UI run without errors. Nobody has listened to it: how it sounds is not tested.

### Tempo no longer rises with the level (2026-11-14, UTC; live)
Owner: the tempo climbed with every level, so late packs were too hard to play and early ones too easy. A pack's
tempo now only gives it its own feel: 100, 120, 110, 130, 105, 125 BPM in turn through a course (100 to 130 is the
usual range of pop songs; the order is a choice), times the difficulty's factor as before. The level decides how
hard the words are, the difficulty how hard the playing is. Records made at the old tempos are kept as they are.
An AUTO difficulty (a pack's level moving between runs) was drafted and dropped by the owner the same day.

### Course glyphs everywhere: EN, ES, FR, 汉, 日, ᄒᆞᆫ (2026-11-14, UTC; live)
Owner: the learning pages still showed the old glyphs (Aa, Ññ, Éé, 中, あ, 한) while the arcade's signs had changed.
The six courses now carry the same glyphs everywhere, each the way its own speakers name the language (`glyph` in
shared/toybox.js): language tiles on Learn and Today, the big faint glyph of course and level banners and of the
Continue card, the level-test chips and the placement result. Learning pages keep their own look (not the arcade's
neon): the glyphs are set in a serif of their script (Mincho, Song, a Latin serif), and ᄒᆞᆫ is drawn (`GLYPH_HON`, an
SVG with thin horizontals and thick verticals like a Myeongjo; fonts seldom compose old Hangul) and takes the size
and colour of the text around it. Two capitals are set smaller than one character so they take the same room. 汉
keeps `lang="zh-Hans"`, so the Traditional Chinese page language does not convert it. The 1 kB font files with あ
(Klee One) and 한 (Gowun Dodum) are no longer used for course glyphs (the studios still use those families); they
are only fetched when their character is shown, so they cost nothing, and can be dropped from build_fonts.py later.
Checked in Chromium: Today, Learn, four course pages, Continue card, 390 and 320 px, ko / de / ja / zh-Hant: no
errors, nothing wider than the screen. Device serif fonts differ (iPhone, Android, Windows), so 汉, 日, EN, ES, FR
look a little different per device, as the old glyphs did; not seen on a real phone.

### Build shown in the arcade settings (2026-11-14, UTC; live)
The foot of the arcade's settings sheet shows "BUILD" and the version arcade/arcade.js was loaded with (its `?v=`),
so on a phone one can tell the newest build from a copy the service worker still keeps.

### Course chips as neon signs (2026-11-14, UTC; live)
Owner's choice after mock-ups and two rounds of changes the same day: each course is one neon sign named the way its
own speakers name it: EN, ES, FR (their two-letter names, also ISO 639-1), 汉 (汉语), 日 (日本語) and ᄒᆞᆫ (한 as
Hunminjeongeum wrote it, with arae-a). All six are drawn by hand from centre lines (`SIGNS` in arcade/arcade.js, no font,
nothing to license): ᄒᆞᆫ as one bent tube, the other five as hollow tubes (owner: as single tubes they looked odd; a
wide stroke with a narrow one masked out) and take the theme's colour, the same for every course, like the rest of
the arcade. No box around them (the owner found the tall boxes distracting): unlit glass when not picked; picked, a
near-white tube with the theme's glow and a soft pool of light behind it. Picking one (redesigned from scratch the
same day, at the owner's request, after seven versions of a flicker and its sound): the sign is written in light.
The light runs along each stroke, one stroke starting 45 ms after another, with one soft glass note per stroke
climbing the minor pentatonic scale in the pack's key (so each sign has its own run); then the sign swells once while
the pool of light comes up, on an open fifth that rings out; the sign left behind fades like an afterglow. Pure
tones only. Calm mode and reduced motion: it simply comes on, with the closing fifth alone. Two other sounds were
rendered for the owner to compare (a glide up; a soft switch and shimmer) and are not in the code. No flags: a language is not a country
(W3C internationalisation guidance). The dice button beside them has no box either; it glows behind while it rolls. Checked in Chromium in all six themes at 390 px and at 320 px (no overflow;
course names kept as labels for screen readers); the sound is not heard by anyone yet, Safari not tested.

### Long notes for two thumbs on an upright phone (2026-11-14, UTC; live)
Owner's play test on a phone: with the phone upright there is no room for fingers to cross, and a tap arriving
while a long note is held broke the hold far too often. Chart rules now (`chartFill`):
- While a long note or a slide is held nothing else comes: no tap, no flick, no chord, no question bar.
  Later the same day (owner: other notes still seemed to come with a long note): the half beat before and the half
  beat after a long note are empty too, in every lane, so the nearest other note or question bar is a full beat
  away; a long note that would have a note half a beat before it starts half a beat later instead.
- Two long notes may come as a pair: same start, same end, one in lanes 1-2 and one in lanes 3-4 (`hold2`: a
  quarter of long notes on HARD, 0.4 on EXTREME; tuned by feel).
- A slide moves one lane at a time, a beat per lane; a share of them (`slide2`, now on HARD too) go on for two or
  three steps and may turn back (zigzag, e.g. lanes 2-1-2-1). On EXTREME a longer path may be swept in two beats.
- Tests (Chromium): five 60-second rounds (NORMAL, HARD, EXTREME; three seeds): no note inside any long note or
  slide except its pair, every slide step to a neighbouring lane, a perfect bot holds pairs and four-lane zigzags
  without a miss; two mixed-play rounds without errors. Not tried by a person on a phone since the change.

### No zoom, selection or Look Up in a round (2026-11-14, UTC; live)
Owner (iPhone): a double tap zoomed the page mid-round and words under a finger were selected (Look Up). The whole
round (`.game` and everything in it) has `touch-action: none`, `user-select: none` and no touch callout; gesturestart,
selectstart, contextmenu and dblclick are cancelled while a round is on; the rest of the arcade has
`touch-action: manipulation` (no double-tap zoom; scrolling and pinching work). Checked in Chromium (styles applied,
events cancelled, a double tap leaves the scale at 1); Safari on an iPhone, where it was seen, is not tested here.

### Tempo that moves like a DJ's set (2026-11-14, UTC; live)
Owner: the tempo should follow the player inside a round, feel deserved when it changes, never get too hard, and
build up.
- The round has a tempo map (`G.tempo`, `timeOf`, `beatOf` in arcade/arcade.js). Notes, question bars (one every
  `G.fallBeats` beats), long notes, sections, the beat lines and the music all read it, so they stay on one grid
  whatever the tempo does. The time a note is on the road (the fall) keeps its length.
- The tempo can change where a section starts (every 4 bars): one step of 4% at a time, never more than 8% from the
  pack's tempo either way (8% is the usual pitch range of a DJ deck, half of it per step: conventions, no standard).
  A clean stretch (no miss, accuracy 95 or more) goes up; a rough one (under 80) or a run whose life ran out comes
  down; anything else stays. The chart is laid out a fall or more ahead, so a change answers the play of about one
  section earlier.
- The music announces it through the last half bar (a riser going up, a falling sweep coming down) and lands with
  a crash or a low boom; a banner shows the new tempo ("144 BPM ▲").
- Scores of two runs are now made at somewhat different tempos; ranks (accuracy) compare as before.
- Tests (Chromium, sound and music on): a perfect bot goes 138, 144, 149 BPM with no miss; no play and mixed play
  come down two steps; every note lands on the half-beat grid (0.0000 off), question bars every fall; the music
  stays within 0.11 beat of the game clock (the measuring itself is that coarse), also after a pause; note speeds
  x0.5, x1, x1.5; six-language UI run (one miss in it came from the test pausing on the moment of a note). Nobody
  has listened to the transitions: how they sound is not tested.

### Note speed and pause (2026-11-14, UTC; live)
- Note speed (`prefs.speed`, `speedOf`, `viewMs`): x0.5 to x2 in steps of 0.1 (a choice; games differ, no standard;
  the owner asked for slower than the default, from x0.1: at x0.1 ten times as many notes would be in sight, so the
  range stops at x0.5, twice as many). Only the picture changes: a note lands at the same moment; faster, it appears
  later and moves faster; slower, it is on the road for longer, so notes and question bars are made that much
  earlier (`chartFill`, `rushFrame`; `nearQuestion` knows that a bar lands every fall time). The chart, the time to
  read a question and the judging are the same at every speed. Set in the settings sheet or on the pause panel.
- Pause: a button in the header (and, as before, leaving the page or turning the phone). The pause panel shows the
  note speed, changeable mid-round; a tap anywhere else on it (or any key but Tab) goes on.
- Tests (Chromium): at x0.5 the farthest note is two falls away (three question bars in sight), at x1.5 two thirds
  of a fall; a perfect bot misses nothing at x0.5, x1 and x1.5 (one miss in a few runs came from the test pausing at
  the very moment a question landed, with the bot's press dropped); pause from the header, speed changed
  twice, resume, no missed note by the bot; the settings row in ja; six-language UI run. Not tried on a real phone.

### The round's music as a club track, the play sounds as a DJ's kit (2026-11-16, UTC; live)

Owner: the music should feel like EDM, like a club; then, after hearing the first version: the track still had the
old loop's frame under it (take that out), the hits had become too loud, and every play sound should be as if the
player were the DJ.

Music (`Music.voices`, game branch). The lobby keeps the themes' soft loops (`STYLES`); a round has its own song
and shares nothing with them: its own chord loops per theme (`CLUB`), bass, hook (`HOOK_V`, `HOOK_C`) and voices.
The layers that follow the play, the song form and the tempo map are unchanged.

- Four on the floor with a hard kick (`Audio.clubKick`), a clap on 2 and 4, an off-beat hat.
- Pump: everything but the drums goes through one gain (`Audio.pump`) that dips on each kick and swells back, the
  sound of side-chain compression.
- Verse: one long bass note per half bar, breathing with the pump, and a sparse pluck hook with an echo.
- Build: the kick thins out and stops, the bass leaves, chord stabs come twice as often with each bar under a
  snare roll and a rising noise sweep (`Audio.riser`), then one beat of silence.
- Drop (the chorus): a crash and a sub boom, a rolling bass on the three sixteenths between the kicks, detuned-saw
  chord stabs (`Audio.supersaw`, `CLUB_STAB`) and the hook an octave up.

Play sounds (`Audio`, "a DJ's kit"; the per-theme hit sounds `HITS` are gone, `PADS` gives each theme its colour):

- Hit: a pad of the sampler, a short pluck with a click, still one chord tone per lane. No thump under it.
- A long note held to its end: the same note higher and softer.
- A word answered: the cue, the whole chord as a stab with a clap, thrown into an echo (two repeats a dotted
  eighth apart).
- Miss: the record braked (a falling tone, no noise) and the fader cut: a low-pass on the music (`Audio.deck`,
  `Audio.cut`) closes and opens again over 0.35 s.
- Slide caught in its next lane: one short scratch, forward to the right and back to the left (`Audio.wick`).
- Flick: a longer scratch forward. Combo call: the home chord as a stab in an echo. Fever up: a sweep, a clap and
  a stab. Fever break: the turntable switched off, with a longer cut.

Levels (measured on offline renders through the game's own paths, `Audio.wire`): a tap is about 7 dB quieter than
the hit before the club change (root mean square 0.035 against 0.079; peak 0.3 to 0.45 against 0.57), the same in
all six themes. The music path has its own compressor and a trim (0.6), and both paths end in a soft clip
(straight to 0.7, bending toward 1), so the sum never passes full scale. The volumes, the trim, the clip's knee
and the cut's length are choices, not measured optima.

Checked (Chromium): renders of all six themes with a played chart on top, at 120 and 150 BPM (no sample over full
scale; build quieter than verse, chorus louder; silence in the gap); three full bot rounds, the UI checks and the
tempo sync test without errors. Not checked: how it sounds (rendered WAVs go to the owner), a real phone's
speaker, the audio thread's load on a real phone, Safari.

### Songs and fixed charts (idea of 2026-11-14, UTC; built in the rebuild of 2026-11-16)
Steps 1 to 3 below were built with the rebuild (the owner's request to transform gameplay and music is read as
the go-ahead; the way back is one constant, see "Three readings" in the club game's section). The text of the
idea, as it stood: kept as an idea until the arcade's note rules settle; not to be built before the owner says so. Like a classic rhythm
game, a stage would play the same pattern every time, so practice pays off:
1. Fixed chart: the note generator seeded by the stage id, so a stage always lays out the same notes (no data stored).
   The words on question bars stay shuffled, so the hands learn the pattern, not the answers. 60-second mode stays random.
2. Songs: melody, bass and sections (intro, build, chorus) composed in code, as the beat is now (no audio files).
3. Charts from the song: taps on drums, slides on melody runs, holds on long notes, chords on the chorus.
Risk: changing the generator changes every stage's chart, so the generator gets a version number and records are kept
per version (or published stages keep the old rules). Licensed audio tracks with hand-made charts: maybe later for a
few showcase songs (licence cost, about 1 MB per minute at 128 kbps, hand charting).

## Course design (same for all three languages)

Every course has the same shape, so they stay consistent:

1. **Script and sound steps** first, each about 50 cards: Japanese Hiragana, Hiragana 2, Katakana,
   Katakana 2; Chinese Pinyin and tones; Korean Hangul, Batchim.
2. **One step per official exam level**, up to the top of that exam: JLPT N5-N1, HSK 1-6,
   TOPIK 1-6. Each level step opens a level page with parts of about 50 items: words first, then
   kanji (Japanese only; Chinese practices characters inside words), then grammar patterns with original example sentences.
3. One shared word app per language takes the level and part from the URL (see the Chinese plan
   below); the same app and level page serve Japanese and Korean.
4. Readings: Hepburn, Hanyu Pinyin and Revised Romanization, plus a notation switch in each app
   that shows the reading in the learner's own system (both script apps already have it; new
   users start with their own notation).
5. Meanings are written in every UI language together; never copy dictionary definitions.

Word list sources (check licenses before copying any file):

| Exam | Official list? | Plan |
|---|---|---|
| HSK 1-6 | Yes (2025 syllabus) | `chinese/data/hsk<N>.tsv`, already in the repo |
| JLPT N5-N1 | No official list since 2010 | Use the widely used pre-2010 lists by level (common estimates: about 800 / 1,500 / 3,700 / 6,000 / 10,000 words and 100 / 300 / 650 / 1,000 / 2,000 kanji, cumulative); note the source |
| TOPIK 1-6 | No official list | Use the National Institute of Korean Language standard curriculum vocabulary (10,635 words in grades 1-6; grade 1: 735, 2: 1,100, 3: 1,655); note the source |

Hiragana today has 55 cards: 46 basic, 5 voiced (が ざ だ ば ぱ) and 4 combinations. Hiragana 2
covers the remaining 20 voiced sounds and 29 combinations (49 cards). Katakana follows the same split.

## Next: Chinese course (`chinese/`), following the HSK standard

The course follows HSK, the international Chinese proficiency standard, using the 2025 syllabus
for levels 1-6 (regular exams from December 2026). No textbook is followed.
UI languages: English, Français, 日本語, 한국어 (no 中文, since the course teaches Chinese).
Course color #0f8b6c, glyph 汉 (中 until 2026-11-14) with system Chinese fonts. Speech uses `zh-CN`.

Course steps (listed in `shared/toybox.js`; all live):

| Step | Content | Data |
|---|---|---|
| Pinyin and tones (`chinese/pinyin/`) | Live: tones, initials, finals | `chinese/pinyin/data.js` |
| HSK 1 (`hsk1`) | 294 words, 6 parts | `chinese/data/hsk1.tsv` |
| HSK 2 (`hsk2`) | 197 words, 4 parts | `chinese/data/hsk2.tsv` |
| HSK 3 (`hsk3`) | 487 words, 10 parts | `chinese/data/hsk3.tsv` |
| HSK 4 (`hsk4`) | 972 words, 20 parts | `chinese/data/hsk4.tsv` |
| HSK 5 (`hsk5`) | 1,547 words, 31 parts | `chinese/data/hsk5.tsv` |
| HSK 6 (`hsk6`) | 1,684 words, 34 parts | `chinese/data/hsk6.tsv` |
| Idioms and sayings (`chengyu`) | 150 chengyu, 50 sayings and slang | `chinese/data/src/chengyu.txt` |
| Everyday and screen (`zh-spoken`) | 50 spoken expressions, 50 forms of address, 50 drama and film words | `chinese/data/src/spoken.txt` |

How to build it:

1. **Pinyin** (done): tones by ear (or by name when no Chinese voice exists), initials and finals by
   ear or by description.
2. **Done for HSK 1-6 (repeat for levels 7-9):** write `chinese/data/src/hsk<N>-words.txt` (one line per
   word of `chinese/data/hsk<N>.tsv`, same order) and `hsk<N>-grammar.txt`, copy `chinese/hsk4/index.html`
   to `chinese/hsk<N>/` (change the step and titles), then run
   `python3 chinese/tools/build_level.py <N> <parts>` (parts of about 50 words). It writes `data.js`
   with sentence pinyin and option glosses, fixes the TSV readings and adds the step to `shared/toybox.js`.
   Check the printed sentence pinyin (tone changes of 一/不, names) and bump the `?v=` versions.
   - Words: meanings in en, fr, ja and ko written together; never copy dictionary definitions
     (CC-CEDICT is CC BY-SA). Check words that list other readings and fix the TSV.
   - Characters: no separate parts for Chinese (they repeated the word parts). Word practice includes
     "fill in the missing character" for words of two or more characters.
   - Grammar: after answering, the app shows the sentence pinyin, the note and every option with
     its pinyin and meaning.
   - Grammar: never use a pattern whose answer would still show in the sentence (越…越…, 一边…一边…).
   - Grammar: the level's patterns as fill-in-the-blank cards with original sentences, wrong
     options that are clearly wrong, a translation and a one-line note in every UI language.
3. The study app (`chinese/study/`) handles every kind: list view, then practice (dots under each question show the correct answers still needed) with
   character to meaning, meaning to character, audio to character (when a Chinese voice
   exists) and the missing character of a word. Progress per part is saved as `zh-hsk<N>-<kind>-<part>-v1`; home, course, level page
   and backups read it through the step's `parts`.

Idioms and sayings (`chinese/chengyu/`): HSK 1-6 list hardly any chengyu, so this step adds them.
`chinese/data/src/chengyu.txt` is `part|hanzi|pinyin|en|fr|ja|ko` (parts `idioms` and `phrases`); Japanese
and Korean give the same-character idiom where one exists (一石二鳥, 일석이조), always followed by a plain
explanation; Korean leaves out hanja so the Chinese characters don't give the answer away. While a
question is open the app shows only the explanation (the part after the colon); the list and the answer
show the whole meaning. Build with
`python3 chinese/tools/build_chengyu.py` (checks duplicates, punctuation and overlap with HSK 1-6). The study
app treats `idioms` and `phrases` like words. Avoid short-lived internet slang; sayings use 普通话.

Everyday and screen (`chinese/spoken/`): `chinese/data/src/spoken.txt`, the same columns as the idioms
(parts `expressions`, `address`, `screen`), built with `python3 chinese/tools/build_spoken.py`, which also rejects
overlap with the idioms step and hanzi in the Korean meanings. Where the Japanese word uses the same characters
it leads the meaning before a colon (岳父：妻の父) and quizzes show only the explanation, as with the idioms.
Study, review and the arcade (pack "Everyday and screen", one stage per part) treat the three parts like words.
Widely used colloquial words are in; short-lived internet slang is left out.

Grammar sentence pinyin: words outside the HSK lists are split syllable by syllable by pypinyin, so add
them to `OVR` in `build_level.py` and check the output (done for HSK 5 and 6).

## Master plan: every course to the Chinese standard

Every language gets the same depth as Chinese. Steps not built yet are listed in `shared/toybox.js` without
an `href`, so course pages show them as "Coming soon" and count them in "N of M steps live".

**Step standard (every course):** three groups in a fixed order, shown as sections on the course page:
Foundations (exactly one script and sounds step, with parts), Levels (each exam's own levels: HSK 1-6 and 7-9,
JLPT N5-N1, TOPIK 1-6, CEFR A1-C2; only their number differs), Real-life language (Idioms and sayings, Everyday
and screen, At work). `groupOf` in shared/toybox.js sorts steps by position and id.

The template for each course, in this order:
1. **Script and sounds**, one step per course with parts, like Pinyin: Japanese "Hiragana and katakana"
   (`japanese/kana/`: hiragana live; voiced sounds and combinations, katakana and its voiced sounds coming),
   Korean "Hangul" (`korean/hangul/`: letters and syllables live; batchim coming), English and French "Sounds and
   spelling". The Hiragana and Hangul apps keep their storage keys, so progress stays.
2. **One step per exam level**, each with words (about 50 per part), grammar to the official count,
   situational conversation (2 parts of 30), and an example sentence for every word.
   - Chinese: HSK 1-6 live; HSK 7-9 coming soon.
   - Japanese: JLPT N5-N1 (no official lists since 2010: use the most common lists and note it), with kanji.
   - Korean: TOPIK 1-6 (NIKL vocabulary and grammar lists for learners).
   - English and French: CEFR A1-C2 (A1-B2 live as sentence steps; C1 and C2 coming soon; add word parts
     per level with example sentences, like HSK, then grammar and conversation to the same template).
3. **Recall by typing** (pinyin, kana, Hangul, spelling), not only choosing.
4. **Reading and listening**: short passages and longer dialogues per level, with questions.
5. **Idioms and sayings**: chengyu (live), yojijukugo and proverbs, Korean proverbs and sajaseong-eo,
   English and French idioms (live), each 200 to about 500.
6. **Everyday and screen** (`<lang>-spoken`): spoken expressions, forms of address, topic packs for dramas
   and films; no short-lived internet slang.
7. **At work** (`<lang>-work`): emails, meetings, phone calls.
Overall progress (home cards and course banner): "N% overall" (home cards say "Start" until something is learned) (the segments show which steps are open). Each step weighs the same;
a step's score is the mastered share of its live parts times the share of the step that is live (live kinds
against live plus `soon`), so parts still to come count as not done. Home cards also show one segment per step,
filled by that score; a course with nothing open says "Coming soon".
Each step lists what it will still add in `soon` (kind names from `TEXT[lang].kinds`, e.g. examples, typing,
reading, kanji); course pages show them under the step and level pages in a "Coming soon" section. When a
kind goes live, move it from `soon` to `parts`.
Step names and descriptions share one format: the name is the level (HSK 3, JLPT N3, TOPIK 3, A1-C2),
the description is "band · topics". Bands follow each scale, roughly lined up with CEFR (estimates, not official
equivalences): HSK 1 Beginner, 2 Elementary, 3-4 Intermediate, 5-6 Upper intermediate, 7-9 Advanced; JLPT N5
Beginner to N1 Advanced; TOPIK 1 Beginner to 5-6 Advanced; CEFR A1 Beginner to C2 Proficient. Built steps keep
the topics they really cover; coming-soon steps use the shared topic ladder (greetings and shopping, then the
past and plans, opinions and travel, news and society, debate and long texts, nuance and literature).
Arcade random stage: the 🎲 button beside the wheel arrows opens a random stage of the current language (packs
that can be played, not coming soon or the review pack), uncleared stages at the chosen difficulty first. The roll plays like a slot machine (about 2.5 s: the wheel
flicks through stages, slowing down, ticks, a fanfare, the landed card pops and a banner names it); calm mode and
reduced motion show the result at once.
Arcade judging: PERFECT and GREAT are answer times, not shares of the fall (those made EXTREME impossible):
EASY 2.2 / 3.8 s, NORMAL 1.6 / 2.8 s, HARD 1.3 / 2.2 s, EXTREME 1.0 / 1.7 s, capped at 60% / 85% of the fall; a
minimum fall (5 / 3.5 / 2.6 / 2 s) keeps fast packs readable. Records from before 2026-11-02 (UTC) were judged the
old way.
In-game signals are English in every language (COMBO, n COMBO!, FEVER, NEW BEST PACE!, AHEAD/BEHIND, NEXT IN n,
LIFE, FAILED, NO RECORD, STOPPED); card questions, the answer under MISS, notes and settings stay localized.
Arcade standard (every language): cards are characters, words, idioms and short set sayings, never sentences
(grammar blanks, conversation lines and sentence packs stay in the study apps). Packs not built yet are listed
with `kind: 'soon'` and show a "warming up backstage" card (now only HSK 7-9 and French C2 words). Gap questions (sentences app and review) show every option in one letter case.
Deploy: .github/workflows/pages.yml publishes only the site (no *.md, *.py, *.tsv, *.txt, tools or source
folders) and adds robots.txt (Disallow: /) while the site is shared with testers only. It takes over once
Settings > Pages > Source is set to GitHub Actions (with the repository private on GitHub Pro). A new folder
with internal files must be added to the excludes.
Legal: LICENSE (all rights reserved, no owner name) in the repository; Me ends with "© 2026 Toybox ·
All rights reserved" under its Privacy and Credits links", and credits/ lists third-party material with the full MIT notice for the HSK
word lists. Add anything new to both.
Brand: the drawn toybox wordmark sits top left on Today; course pages show a back link to Learn and level
pages one to their course; the arcade header shows the neon ARCADE logo. The brand line is one English line in
every language ("Small things to play with and use."), like the wordmark, shown on Today only until the learner
has started anything; everything else is localized.
The brand line is drawn as SVG from Nunito ExtraBold outlines (Google Fonts, SIL Open Font Licence; only the
outlines of this one sentence are used, no font file ships), to match the wordmark's rounded strokes.
The arcade's music is on by default and starts on the first tap or key press, since browsers allow no sound before
one; turning it off is remembered (the arcade's prefs). Learning pages have no music.
Finish screen (2026-11-11): under the can-do line, three phrases to keep, each a tap to hear (sentences app and
Chinese app): the ones missed on the way first ("worth another look"), else three spread through the part.
Practice finish (2026-11-11, shared/study.css): answers press down under the finger; after an answer the chosen and the
right card carry a check or cross mark and the others fade back; the answer sheet has a handle, a light green or red
tint and a round icon before its title; the finish card opens with a seal in the course colour; conversation lines in
the question sit in a raised card with larger type.
Study apps share one mastered moment: when a card is just mastered, the Next button reads "✓ Mastered! →" (soft
green, `.mastered-next`, `masteredNext` text) in Hiragana, Hangul, Chinese and sentences; otherwise it is plain Next.
Study app top bars keep only Back, the mode tabs (where an app has them) and Settings; music and sound are
the first row of the settings panel, each button showing its localized label. In every study app the settings drop down from the top bar as one card
over the page (the Chinese, sentence and review apps now match the kana apps), so nothing on the page shrinks when it
opens, and the tabs and the progress line keep the same width in the list and in practice.
Every new app follows CLAUDE.md: spaced review, all five UI languages together (minus the one taught),
endonym pickers, ?v= cache versions, about 50 cards per part.

**English and French to the same structure** (decided 2026-11-02 (UTC)): the old sentence steps (A1-B2,
Idioms, Writing well) are taken down and both courses are rebuilt from scratch like Chinese: Sounds and spelling,
A1-C2 (words, grammar, conversation, example sentences, reading and listening), Idioms and sayings, Everyday and
screen, At work, all coming soon (C2 grammar and conversation went live on 2026-11-05 (UTC), see below). The old step addresses (`english/a1/` etc.) redirect to the course page; the
sentence data and app stay in the repo and can be reused for the conversation parts. Saved progress, review
items and arcade records of the old steps are deleted from the browser on the next visit (`dropOldSentences`). Earlier plan for reference:
**English and French to the same structure** (A1-C2): each level page gets three kinds, like HSK:
   - **Phrases** (the existing 3 parts of 40 situational sentences per level, kept as they are so saved progress
     and reviews stay; storage keys `en-a1-meet-1-v1` etc. never change).
   - **Words**: parts of about 50 from a CEFR-graded word list, each word with its own example sentence and
     meanings in the other UI languages. Rough targets per level (they vary by list): A1 about 600, A2 about 600
     more, B1 about 1,000 more, B2 about 1,500 more, C1-C2 about 2,000 more; the part count follows the list.
     Lists to check before use (licence and attribution): CEFR-J Wordlist (English), FLELex (French); if a
     licence doesn't allow it, build our own graded list from open frequency data and note the choice.
     Dictionary definitions are never copied; meanings are written for this repo.
   - **Grammar**: fill-in and word-order cards with original sentences, following published CEFR grammar
     inventories as a checklist (for English the British Council / EAQUALS Core Inventory; for French the CEFR
     reference level descriptions), about 40-60 points per level.
   - One shared app for English and French words and grammar (`?set=en-a1-words-1`), built like
     `chinese/study/`, taking part in the spaced review; the existing sentences app keeps the phrases.
Sound effects on iPhone (2026-11-11, shared/cafe.js): without background music nothing kept the audio going, so it
now starts only on a finished tap (touchend, pointerup, click, key), not on a finger going down, and a context still
stuck a second after a tap (iOS "interrupted") is rebuilt at the next tap. Phones put the audio output to sleep after
silence and short effects ended before it woke (the music used to keep it awake): a 20 Hz tone at -50 dBFS (below the
threshold of hearing, ISO 226) keeps it awake from a tap until a minute without one, or until the page is hidden; on
iPhone and iPad a silent looping media element also plays, as in the arcade, so Bluetooth earphones stay connected. Hover styles on answers apply only with a
mouse (`@media (hover: hover)`), so no outline stays on the next card under the finger.

Course page review boxes (2026-11-11): folded into one line ("Review boxes · 20 items · about 2 tomorrow" and a
small strip of the eight boxes); a tap opens the chart and how it works, and the open state is remembered
(`toybox-dist-open`). Nothing is shown until something is in review; the due-today banner is unchanged.

List tab as a deck of cards (2026-11-11, shared/study.js `ToyboxStudy.deck`, sentences and Chinese study apps): one
card at a time, the language taught on the front, tap (or Space) to turn it over and hear it, then "Again" (back at
the end of the set) or "Got it" (or swipe left / right, ← / →; "Got it" sits on the left). Sets of at most 8, of even size, with numbered set
circles (seen, all mastered) and a summary at the end of each ("6 of 7 known the first time", next set, practise).
Turning cards is not mastery: the cards marked "Got it" are kept per part on the device (`toybox-deck-v1`:
`{ setId: [card keys] }`, in backups, merged on restore) until "Start the cards over" (or "Go through it again" for one
set); the chosen view is `toybox-list-view` (cards or the full list). A card is answered only once turned (no pushing it away unseen); "Back one card" (push an unturned card right, ↶, Backspace
or Z) undoes the last answers of the set, also from its summary.
Reading parts keep their list of texts. Grammar and example-sentence cards are gap cards: the key phrase is a blank
and the meaning the clue ("Show the answer"), so the form is recalled, not just read. The card fits the phone screen
and a long back scrolls inside it.

8. **Level test (live 2026-11-11, `placement/?c=<course>`)**: a link on every course page with a words part
   ("Not sure where to start?"). Multistage: each level step with words parts asks up to 6 word meanings (4
   options and "I don't know"); 5 right passes and moves up, 2 wrong stops. Passed levels and the script step
   before them are saved as skipped (`toybox-placed-v1`: `{ course: { skip: [stepIds], date } }`, only when the
   learner chooses "Skip these and start"); skipped steps count as done and say "Skipped", but nothing is added to
   `mastered`, so their items join the review only once practised. The course page link then shows the result and
   "Retake"; the test page can clear it. Backups carry and merge it. Sounds as in practice (shared/cafe.js: right, wrong, a level
   passed, the result), following that course's study-app sound setting. Covers only the levels live so far.

Order of work: Chinese example sentences, then the Chinese level test, then the rest of Chinese (typing,
reading and listening, work, everyday and screen, HSK 7-9); then Japanese and Korean; then English and French.

## Arcade as the centre: two grades, the word mark (2026-11-15, UTC; step 1 live)
Carried into the rebuilt game of 2026-11-16 with these changes: a word weighs four notes in the accuracy at every
difficulty; EASY cannot fail; a stopped EASY run notes the words it asked; records of the new game use the modes
`s<n>d` and `rushd`; "Next" below is partly built (words to learn offered from the lobby).
Owner's direction: the arcade is what this app has that others do not, so it becomes the main way in. Words known
there count; only words missed there go to the learning mode; a stage not beaten should make one want to learn its
words. Later, with many users, a community.
- **Step 1, live: two grades.** The rank (S, A, B, C, D; SS and SSS are gone) says how the hands did: timing
  accuracy over every note, as before. The mark says how the words did, from the question bars alone: "+" every
  word right, "−" fewer than 80% right (the rank scale's own line between A and B), nothing in between. Shown
  together like school grades (S+, A, B−), live during a round and on the result, with "words right 47/50". The
  mark outranks the rank (B+ is above a plain A): a stage keeps the best grade of one run, mark first, so a "+" once
  won stays (`gr`, `gm` in the record; `gradeOf`, `gradeNum`, `markOf`, since the rebuild in arcade/save.js). Stages and all-cards
  runs keep their mark; a 60-second run shows it and keeps only its rank (its words differ every time).
- A missed word no longer comes back in the same run: every word once, so a stage has a fixed length (no dragging a
  run out on the rhythm notes) and the mark is an honest count.
- The Gold theme, once won with SSS, stays won; it is now won with S+ on a stage. Old SS and SSS records read as S.
- Tests (Chromium, bot): a perfect stage gives S+, 51/51, each word once, the record and the stage list show S+; a
  mixed run with 41/50 gives A with no mark and does not replace an earlier B+; a run whose life ran out is FAILED
  and keeps nothing; a record from the SSS days shows S. Not played by a person since the change.
- **Step 2, live: words to learn.** After a run on EASY or NORMAL (owner: on HARD and EXTREME one misses words one
  knows, so nothing is noted there) the arcade notes its words on a list kept on the device (`toybox-learn-v1`,
  `ToyboxApp.learn` in shared/app.js): a word missed goes on it, unless its part already holds it as mastered; a word
  answered right comes off it. Words answered right are not sent to the review (far too much to review). The
  result screen lists the words to learn (word, meaning, × to take a word off: "I know this one", the miss was a
  slip of rhythm) with "Learn these N", which opens the part's study app on just those words (`?learn=1`, with
  `back=` for the way back to the stage). In the study apps (chinese/study, sentences) the other words of the part
  count as known for that visit only and are never saved as mastered, so real progress and the review are
  untouched and wrong answers still come from the whole part; a word mastered there comes off the list, joins the
  review as always, and the finished screen offers "Back to the stage". An arcade word is the same item as in its
  part (`learnIdOf`: Chinese words, idioms and expressions; the word packs of the other courses; not kana, Hangul,
  tones or the review-box pack).
- Tests for step 2 (Chromium, bot): NORMAL stages of HSK 1 and English A1 list exactly the words missed (9 and 8),
  × takes one off the list and the count, the button opens the study app with "N words you missed in the arcade"
  and the right progress, nothing saved on opening; practising the listed words to the end saves only them as
  mastered, clears them from the list, puts them in the review and shows the way back to the stage (both study
  apps); a HARD run notes nothing. Not tried by a person or on a real phone.
- **Step 3, live: EASY is where the words are judged** (owner, 2026-11-15: "record on EASY only, so everyone plays
  EASY; get the + there first, then stack the others if one wants"). The word mark (+ / −) is given on EASY only,
  and so are the words to learn (`MARK_DIFF`, `LEARN_DIFFS`): there the rhythm asks least, so a miss is a word not
  known. NORMAL, HARD and EXTREME give their rank alone. The stage list shows each stage's ladder: its best at
  EASY (with the mark), NORMAL, HARD, EXTREME side by side, the chosen difficulty underlined (in place of the
  stage's time estimate, which the panel under the list still shows). New players start on EASY (the default
  difficulty was NORMAL); a saved choice is kept. Marks won on other difficulties in the one day before this stay
  in their records. Checked in Chromium: ladder "S+ A H B" / "B− N H X" at 390 and 320 px without overflow; a mixed
  60-second run on EASY shows its mark live and lists its 2 missed words, the same on NORMAL shows a rank alone and
  notes nothing.
- **Next (agreed, not built):** a stage without a "+" offers its words to learn from the stage list too; a stage's
  "+" marks its part as known in the learning mode; the list of words to learn shown on Today and Learn; the list
  in the backup file.

## Words only, arcade first (decided and live, 2026-11-14, UTC)
**The core (owner, 2026-11-15):** learn words as fast as possible, and use them in the arcade. Everything else is
secondary, research included (followed where it can be; speed of learning words wins where they differ). Every
idea is measured against these two before it is built.

Owner's decision after the day's discussion: as a full course the app cannot match the large learning apps
(grammar, conversation, speech), and what it does better than they do is the arcade: bringing a known word back
fast. So the app is about words: learn many, fast, and make them come fast.
- Research behind it: deliberate learning of words on their own is efficient and carries over to use (Nation 2001;
  Elgort 2011: high certainty). Fluency practice, getting known items back quickly, is one of Nation's four strands
  and the one most apps leave out; timed repetition speeds up word retrieval (automatisation research: medium to
  high certainty). That a rhythm game in particular does this is a reasonable guess, not a finding.
- Live now: every course shows its word parts, the script and sound parts that words need (kana, Hangul, pinyin and
  tones, sounds and spelling), the spaced review and the arcade. Grammar, conversation, example-sentence practice,
  reading and typing parts are switched off with one list (`OFF_KINDS` in shared/app.js): the catalog leaves those
  kinds out, so they are gone from course and level pages, progress, Continue and the review counts, and the two
  study apps no longer lead on to them after the last word part. Nothing is deleted: the pages still open by their
  address, saved progress and review boxes stay, and emptying the list brings everything back. Level progress is
  now counted over words only, so percentages changed.
- All six languages stay (words are cheap to keep; grammar and conversation were the cost). Chinese goes deepest
  (HSK 7-9 words next). Exam names stay as the names of word sets: people look for them.
- Next ideas, not built: sets by word frequency (top 1,000 / 2,000 / 3,000) beside the exam sets; response time per
  word measured on the device only, shown as progress ("1.8 s to 0.9 s") and used to bring slow words back more
  often; words missed in the arcade sent to the review.
- Checked in Chromium: 18 page types in ko (Today, Learn, Me, Review, level test, course and level pages of every
  course): only word and script parts are listed, no errors, nothing wider than the screen; progress saved for a
  grammar part stays in storage and its review items are kept but not counted; the last word part of a level does
  not lead on to grammar (Chinese study app and sentences app). Not seen on a real phone.
- Decided 2026-11-15 (owner, after weighing Chinese only, and HSK words translated into the other languages):
  **Chinese in full, the others kept with less weight.** Chinese rests on the official HSK list and gets the new
  work. The other five keep their word sets, which were written for this app (300-410 words a level): no large new
  content for them for now, and each level page now says where its words come from, in one quiet line under the
  description: "Words from the official HSK list (2025 syllabus)" on HSK levels, "A selection of N core words for
  this level, not an official word list" elsewhere (`basisNote`, every UI language; script and idiom steps carry no
  line). Considered and not done: translating the HSK list into the other languages (cheap, since every HSK word
  already has en / de / ja / ko meanings, 71-94% of them one clean word, but of little worth to someone learning
  only that language: not their exam's list, and off their language's frequency beyond the basics). If a second
  course is ever done in full, it should rest on its own list: Korean on the National Institute of Korean Language
  curriculum vocabulary, Japanese on the pre-2010 test lists (licences to be checked first).
  Checked in Chromium: the line in en, de, ja, ko and zh-Hant on HSK 1, JLPT N5 and English A1, none on pinyin,
  idioms and Hangul; no errors, nothing wider than the screen.
- The plan below (nine frequency levels up to reading, without exam names) is on hold: its research table and its
  design for getting through many words still apply; its full-course scope and the removal of exam names do not.

## Every course to reading level, without exam names (on hold since the decision above; planned 2026-11-14, UTC)
Owner: exam names (HSK, JLPT, TOPIK, CEFR letters) will be taken out of the app later; every course should go as
far as Chinese with HSK 7-9 can, up to reading books and newspapers comfortably. Plan only; nothing built yet.

**Target, from vocabulary research (word families: play, plays, played, player count as one)**
| Can do | Word families | Source, certainty |
|---|---|---|
| Follow most everyday speech (95% of words known) | 2,000-3,000 | Adolphs & Schmitt 2003; medium-high |
| Follow films and TV with ease (98%) | 6,000-7,000 | Nation 2006; high |
| Read books and newspapers with ease (98%) | 8,000-9,000 | Nation 2006; high |
| Educated adult native speaker | 15,000-20,000 | Goulden, Nation & Read 1990; medium |
Chinese follows the HSK syllabus (chinese/data/README.md: the 2025 syllabus, cumulative about 300 / 500 / 1,000 /
2,000 / 3,600 / 5,400 words for levels 1-6; levels 7-9 add several thousand more; the earlier HSK 3.0 of 2021 lists
11,092 words for 1-9), counted as words, not families (学, 学习, 学生 are three): with 7-9 it reaches about the
reading band. Other courses now hold about 1,800 words (Japanese about 2,100): the everyday-speech
band. So the goal is the reading band for all six, about 8,000-9,000 families each (more single words).

**One level scale of our own, the same for every course** (names in every UI language, no exam names)
1. Nine levels by cumulative coverage, e.g. 1: about 500, 2: 1,000, 3: 2,000, 4: 3,000 (everyday speech),
   5: 4,500, 6: 6,000, 7: 7,000 (films and TV), 8: 8,000, 9: 9,000+ (books and newspapers). Steps are a choice
   (no standard for this); Chinese keeps its HSK levels underneath (one to one onto the nine), with the syllabus
   counts above, so its lists stay the official ones.
2. Each level says what one can do (the "can" lines in shared/part-goals.js), not which exam it matches. Exam
   equivalences may stay in a help page for people who sit exams; the main pages drop them.
3. Internal ids, storage keys and record keys stay as they are (hsk1, ja-n5 ...), so saved progress and review
   boxes keep working when only the names change. Rename only what is shown.

**Word lists for the other courses** (each licence must allow this proprietary use and be listed in LICENSE;
not checked yet, so every source below is a candidate only)
- Ranked by frequency of lemmas in large corpora (subtitles for speech, news and books for reading), then grouped
  by theme into parts of about 50 (chinese/tools/group_words.py and themes.py as the model).
- Japanese: candidates are the NINJAL corpus frequency lists (BCCWJ, CSJ) and older JLPT lists; Korean: the
  National Institute of Korean Language learner vocabulary list (about 6,000 words) and corpus frequency;
  English, Spanish, French: subtitle and news frequency lists, cross-checked with the CEFR-graded lists the
  courses use now. Share-alike licences (e.g. CC BY-SA) need a decision before use: they may not fit an
  all-rights-reserved app.
- Keep what each level already has; add the missing frequency bands above it, never shuffle words learners have
  mastered into other parts (their review boxes point at them).

**Size of the work (estimate)**
- About 7,000 new words per course for five courses (35,000 words), each with meanings in every UI language
  (German included), examples and, for the higher levels, notes; about 140 new parts of 50 per course. Chinese
  HSK 7-9 adds about 5,600 words and about 150 grammar points.
- Order by value: finish the bands learners reach first (levels 4-6 for every course), then 7-9.
- Checks: missing_de.py-style gap reports for every language column, the review and arcade packs built from the
  parts as now (build_packs.js), the level test extended to the new levels, fonts checked with build_fonts.py.

**How learners get through thousands of words (owner agreed 2026-11-14; design, evidence per point)**
Lining up 50-word parts (about 140 more per course) shows no end in sight. Instead:
1. Show only the level, its theme units (6-8 per level) and "the next 10 minutes"; the 50-word parts stay as the
   stored unit underneath (storage and review keys unchanged). A session mixes about 10-20 new words with the
   reviews that are due (spacing effect: Cepeda et al. 2006 meta-analysis, high certainty; 20 new a day is Anki's
   default, a convention, not a finding).
2. Skip what is known: a unit opens with a quick check, and words answered right go straight to "known" (retrieval
   practice helps on its own; testing effect, high certainty). Saves most time at higher levels.
3. Most frequent first inside a level, and progress shown as what one can do ("you follow 92% of everyday speech"),
   not as parts done (coverage research, Nation; high certainty).
4. Word families together (学, 学习, 学生, 学校; play, player, replay): fewer chunks to hold, and new derived words can
   be guessed (morphological awareness; medium certainty).
5. Levels 7-9: flash cards for the core 2,000-3,000 only; the rarer words met in short texts, a tap shows the
   meaning and sends the word to review (learning vocabulary from reading: medium certainty; thousands of rare words
   by cards alone loses learners, common view).

**Current steps measured against this (2026-11-14 review)**
- Idioms and sayings (a step in all six courses; live in Chinese only): idioms and proverbs are rare in real text,
  so a 200-item step of them gives little coverage for the effort. Fold them into levels 7-9 by frequency; for
  Chinese, where four-character idioms are common in writing, keep them in 7-9 and remove the overlap with the HSK
  lists.
- At work (planned in all six): domain words lie outside the general high-frequency vocabulary; useful to some
  learners only. Make it an optional add-on outside the main path, not a step everyone sees.
- Everyday and screen (live in Chinese): exam lists lean to written language, and spoken vocabulary differs, so
  this is worth keeping; spread it as theme units through levels 3-6 instead of one step at the end.
- Sounds and spelling: keep for English and French (spelling far from sound, a deep orthography); for Spanish,
  whose spelling is close to one letter one sound (a shallow orthography), make it short or part of level 1
  (orthographic depth: high certainty).
- Exam-sized levels: JLPT has five levels, the others six, and level sizes vary (HSK 2 adds about 200 words, HSK 6
  about 1,700); the nine coverage levels make the steps even. No level is dropped: its words move to the level
  their frequency puts them in. Japanese also needs kanji (about 2,000 jōyō kanji) as its own track, not yet planned.
- Script and sounds steps (kana, Hangul, pinyin and tones) and the level test stay as they are.

**Decided (owner, 2026-11-14): frequency, not exams.** Words go to the level their frequency puts them in; the
app does not aim to help with exams; whatever learners and research show to be of little use is filtered out first,
before new content is made. Done the same day: the 13 planned, unbuilt steps "Idioms and sayings", "Everyday and
screen" and "At work" in Japanese, Korean, English and French, and "At work" in Chinese, are taken out of the
catalog (shared/toybox.js; they held no content, and their "coming soon" cards are gone). Spoken words come back as
theme units inside levels 3-6, work words as an optional add-on later. Chinese "Idioms and sayings" and "Everyday
and screen" are live and keep learners' progress: they stay until their words move into the frequency levels.

**Steps**
1. Decide the level scale and its names in every UI language (owner).
2. Choose and licence-check word sources per language (owner approves licences).
3. Build each course's level 4-6 lists, then 7-9; Chinese HSK 7-9 in the same pass.
4. Take exam names out of the pages (one change across shared/toybox.js, part names and goals, arcade track names),
   keeping ids and keys.

## Stress, pitch and intonation (planned, 2026-11-12, UTC)

Every course teaches where the voice rises, falls or gets stronger, since in most of these languages it changes the
meaning or decides whether a speaker is understood. Same pattern everywhere: a short lesson section in the sounds step
or in the level where it first matters, a mark on the cards, and practice that asks "which one did you hear?".

| Course | What it teaches | Already | To build |
|---|---|---|---|
| Japanese | Tokyo pitch accent (高低アクセント): 箸 / 橋 / 端, 雨 / 飴, the drop after the accented mora, how particles show it; note that Kansai differs | nothing | a pitch line over the kana on word cards (N5 up), a kana-step lesson, "which word did you hear" pairs |
| English | word stress (PHO-to, REcord / reCORD), weak forms (schwa), sentence stress on new or contrasted words, rising and falling questions | word stress and schwa in Sounds and spelling | stress marks on word cards, a sentence-stress and intonation part in Sounds and spelling, contrast drills (I didn't say HE took it) |
| Chinese | four tones, the light tone, tone changes (Pinyin step); intonation on top of tones, 吗 and question words, emphasis with 是…的 and stress | tones in Pinyin | a sentence-intonation section, tone-pair drills |
| Spanish | stress rules and the written accent (papa / papá), rising questions | rules in Sounds | minimal pairs as listening practice |
| French | no word stress; the last syllable of each phrase is stronger; rising voice makes a question | rising questions in A1 lessons | a phrase-stress section in Sounds and spelling |
| Korean | no meaning-changing stress in the standard language; sentence-final intonation separates statement, question and suggestion (가요. / 가요?) | one line in TOPIK 1 lessons | an intonation section in Hangul or TOPIK 1 with audio |

Also missing (same plan: lesson section, card note, practice): Korean sound changes beyond linking (nasalization
국물 → [궁물], tensing 학교 → [학꾜], ㅎ dropping and aspiration 좋아 → [조아], 축하 → [추카], palatalization
같이 → [가치]); Japanese vowel devoicing (です → [des], すき → [ski]), mora timing (long vowels, っ and ん each take
a beat) and は, へ, を read as particles; Chinese erhua (一点儿, 哪儿). These three come first: every standard textbook
teaches them. Then: politeness levels used the same way at every level (존댓말, 敬語, du/Sie, tú/usted, tu/vous),
written and spoken registers (书面语 / 口语, だ / です), simplified and traditional character shapes, stroke order
(only once there is a writing mode).

Kept apart from word study: pronunciation practice (tones, stress, pitch accent, intonation, sound changes) is its
own part and its own practice mode, never mixed into word, grammar or conversation questions, so a learner who only
wants to learn words quickly is never slowed down. Word cards may show the marks (tone, stress, pitch line) as quiet
information, but no question asks about them outside the pronunciation parts. Pronunciation parts count toward a
level like any part but are not required to finish its words, and the spaced review keeps them as their own kind of
item, so they can be skipped without breaking progress.
How the separation shows: on the level page pronunciation parts sit in their own section after words, grammar,
conversation and reading, never inside the "next part" path; the level's progress counts only the main parts (the
pronunciation section has its own count); "Next part" and the finish screen never send a learner into pronunciation;
the level test and the arcade do not ask about it; one setting ("Show pronunciation marks") hides tone, stress and
pitch marks on cards for those who only want the words; the review asks pronunciation items only when the learner has
started a pronunciation part.

Data (check each licence before use and list it in LICENSE and credits/): Japanese accents from UniDic (its `aType`
field; UniDic is offered under BSD 3-clause, GPL or LGPL), checked against the NHK accent dictionary as the reference
(not copied; it is a commercial book); English stress from the CMU Pronouncing Dictionary (BSD-style licence, US
pronunciation, so mark where southern British differs). Wiktionary is CC BY-SA (share-alike), so it is not used.
Audio: the browser's speech voices do not reliably follow pitch accent or contrastive stress, so listening drills
need recorded or carefully checked audio; until then only the marks and lessons ship.

## Chinese tone mode (booked 2026-11-24, UTC; first step live the same day)

**Live: the tone drill (`tonedrill` parts).** Owner: tones only and fast, on any word (the owner skipped HSK 1-3 as
known and still gets the tones wrong). Each HSK level page has a "Tone drill" part for each word part (the same words,
names shared; open whether or not the words were learnt; storage `zh-hsk<N>-tonedrill-<n>-v1`, joins the review).
chinese/study: the characters and the meaning, a slot per syllable; the learner types each tone (keys 1-4, 0 for the
light tone, ⌫; or the number keys); with a voice, 4 in 10 questions are by ear alone. A right answer moves on by itself.
The tone as written and the tone as said both count (3-3 said 2-3; 一 and 不 by what follows), and the answer says
which applies. Pinyin is cut into syllables by a pattern checked against all 5,181 HSK words (every one lines up with
its characters). The review asks it as "Which tones?" with the pinyin among one-syllable changes.
Tested in headless Chromium: the level page in six languages, a right answer by tapping, a wrong one by keyboard with
a take-back, no scrolling at 390 and 320 px, the review item. Not tested: a real phone, Safari, any device voice
(headless Chromium has none, so the by-ear questions were not run).

**Live too (same day): mix-ups and the pitch line.** Every tone typed is counted on this device (`zh-tone-errors-v1`:
per tone as written, how often asked and what it was taken for); a part draws its words weighted by the miss rate of
their tones (1 plus each tone's (misses + 1) / (asked + 4): a prior of one miss in four until a tone is known, chosen,
not measured), and once a tone was asked 10 times and taken for another 3 times, the screen names the pair ("You often
type 2 for tone 3"). After an answer, "Say it and see" opens the microphone (on a tap only; the sound is read in the
page and neither kept nor sent), finds the pitch frame by frame (autocorrelation, 70-500 Hz), scales it to the
speaker's own range and draws it over the tone shapes as said (Chao's numbers 55, 35, 214, 51; 3-3 drawn 2-3).
Tested in headless Chromium with a synthetic rising voice given as the microphone (the line rises over a 4th tone's
falling shape) and a stored record of 3 taken for 2 (the pair is named). Not tested: a real microphone, a phone,
Safari; after a right answer the drill moves on by itself, so the microphone is mostly used after a miss.
Fix (same day, after "it does not work" on the owner's iPhone home-screen app; cause not seen on the device): the
audio context is now made and woken inside the tap (iOS keeps one started later suspended, so it hears silence), the
word read aloud is stopped before the microphone opens, quieter microphones count (level 0.004, correlation 0.5), and a
failure says why (refused, no microphone, silence) with the browser's error name. Once the learner has used the
microphone, the drill no longer moves on by itself after a right answer.


Why: the owner knows many words but reads them by their pinyin letters without the tones, and is corrected for it
in class. A step that drills tones only, on words the learner already knows, so that the tone becomes part of the
word. Words-first rule: it makes known words come out right, so it belongs to the core.
Basis: high-variability perception training (Wang, Spence, Jongman and Sereno 1999; Wang et al. 2003: tone
identification up by about 20 points after two weeks, carried over to new words and to production; well replicated);
practice on two-syllable words, since most words are two syllables and the common errors are tone 2 against tone 3,
third-tone sandhi and 一 / 不; visual pitch feedback for one's own voice (moderate evidence).
Plan:
- Hear and tell: a known word is played (every zh-CN voice the device has, turn by turn); the learner picks its tone
  pattern (e.g. 2-3); errors weighted to the pairs the learner confuses; sandhi shown as written and as said.
- Say and see: the learner records the word; its pitch line is drawn over the voice's (Web Audio, on the device only:
  nothing is sent or kept beyond the attempt).
- Its own spaced review per word (tones only), drawn from the words mastered in the HSK steps and from ?learn=1.
- Limits to state: only the device's built-in voices (fewer speakers than the studies used); a pitch line from a
  phone microphone is rough.

## Completing Chinese (in progress)

Goal: cover the HSK exam and everyday and work use. Order, one level at a time:

1. **Grammar to the official count (done).** HSK 3.0 lists about 424 grammar points for levels 1-6, cumulative
   48 / 129 / 210 / 286 / 357 / 424 (per level 48, 81, 81, 76, 71, 67; secondary sources, they differ by a
   few). Done for HSK 1-6: 48, 81, 83, 76, 71, 67 (426 in all). New patterns go at the end of
   `hsk<N>-grammar.txt` after a `=== part` line (cards are saved by position, g1, g2, …), using only words of
   that level or lower; a pattern whose answer would show in the sentence (看看) can't be a blank card.
2. **An example sentence for every word** (about 5,200), shown in the list and asked as a cloze.
   HSK 1 done (294): `chinese/data/src/hsk1-examples.txt` is `word|sentence|en|fr|ja|ko`, one line per word in
   word order, the word exactly once in its sentence. `build_level.py` builds the blank, pinyin, word tiles and
   three wrong options from the same word part (same part of speech first), lists words outside the level's lists
   for a check, and adds `examples` parts (same sizes as the word parts) to the catalog. The study app shows the
   sentence under each word in the words list and asks the examples parts like grammar (fill in the word, now and
   then word order); the review asks them the same way. HSK 2 done (197, 4 parts of 55, 66, 63, 13; written, checked
   with check_examples.py and proofread once in a second pass, not yet by native speakers). HSK 3 done (487, 9 parts
   of 64, 56, 41, 48, 62, 59, 66, 64, 27; same checks and proofread). Paired words (越…越…, 一边…一边…) keep both
   halves in the sentence and the first is the blank (`PAIRED` in build_level.py and check_examples.py). HSK 4 done
   (972, 22 examples parts mirroring the 22 word parts; same checks, proofread once, and every card's wrong options read
   for ones that would also fit: sentences rewritten, and near-synonyms that fit the same blank (无论/不论/不管, 互相/相互,
   正确/准确, 价格/价钱, 底/末, 将来/今后, 意见/看法, the 东部/南部/西部/北部 set...) kept apart by `SYN` in build_level.py,
   mirrored in `ZH_SYNONYMS` of shared/tools/check_content.py). 
   HSK 5 done (1,547, 36 parts mirroring the word parts; written in 6 chunks with check_examples.py, a near-copy check
   against the HSK 5 grammar and conversation lines and the HSK 1-4 examples (no sentence 70% alike or more), a check
   that a one-character word is not just part of a longer word, the sentences kept to HSK 1-5 words, then proofread
   once in a second pass; 5 groups of near-synonyms in one part are kept apart as wrong options, `SYN` in
   build_level.py). 
   HSK 6 done (1,684, 40 examples parts mirroring the
   40 word parts; written in 7 chunks, checked with check_examples.py and for copies of HSK 6 grammar and conversation
   lines and of lower-level examples and for a word hidden in a longer one, every line read in all four translation
   languages and every card's wrong options read: about 100 sentences rewritten, and 81 near-synonym sets that
   fit the same blank (家属/亲属, 孤独/寂寞, 职位/岗位/职务, 凌晨/清晨/深夜, 惩罚/处罚, 时机/机遇, 描写/描绘/叙述, 创建/创办/创立,
   特意/特地, 就算/即便...) added at the end of `SYN` and `ZH_SYNONYMS`). Examples for HSK 1-6 are done.
3. **Typing pinyin**: recall practice where the learner types the pinyin (how the HSK computer test and
   phones write Chinese); no handwriting.
   HSK 1 live: `typing` parts mirror the word parts (same words, sizes and names; `?set=zh-hsk1-typing-n`). The card
   shows the characters and meaning; the learner types the pinyin without tones, spaces or apostrophes, ü as v
   (as on pinyin keyboards). Mastered words join the review under the typing part and are asked there like words.
4. **Reading and listening**: a few short passages and longer dialogues per level with questions.
   HSK 1 live: `chinese/data/src/hsk1-reading.txt` (6 texts, 24 questions, HSK 1 words only, checked by
   `chinese/tools/build_reading.py`, which also writes the part name into READING_TITLES in shared/part-names.js) builds
   `chinese/hsk1/reading.js`. Questions and answers are in Chinese with the question's translation; the text has
   pinyin (when on), a play button and its translation folded. With a voice, half the questions start with the text
   folded and read aloud (listening). Two right answers master a question; the review asks it with its text.
5. **Work Chinese**: a separate step like idioms (email, meetings, phone calls), beyond the HSK lists.
6. **Everyday and screen Chinese** (first 150 live in `chinese/spoken/`; next: more topic packs), beyond the HSK lists (no internet slang): spoken expressions
   (interjections, reactions, fillers such as 哎呀, 算了, 得了, 嘛, 呗), forms of address (师傅, 阿姨, 小X, in-laws),
   topic packs for dramas and films (feelings and arguments, family and dating, work, crime and law, hospital,
   period-drama basics), and idioms from 200 to about 500.
Later: HSK 7-9 (advanced band, about 5,600 more words and about 150 more grammar points).

**German in the Chinese course (2026-11-12; German still switched off).** German (de) is a new position at the END of
every row, never French's place, so files without German keep their exact shape and card keys: built rows are words
`[hz, py, en, fr, ja, ko, traditional, de]`, grammar `[..., py, tiles, de, note de]`, examples `[..., py, tiles, de]`,
talk `[..., A py, B py, B tiles, A de, B de]`, situations `[zh, en, fr, ja, ko, de]`, gloss `[py, en, fr, ja, ko, de]`,
pinyin initials and finals `[label, py, hz, en, fr, ja, ko, de]`, pinyin gloss `[en, fr, ja, ko, de]`, idioms and spoken
words `[hz, py, en, fr, ja, ko, de]`, reading questions `[en, fr, ja, ko, de]`; titles, goals, notes, texts and lessons
take a `de` key. Every reader (chinese/study `tx()` and `ZR`, review `zt()`, placement, arcade `zcol`) shows English
where a German entry is missing or empty. Done: pinyin (`chinese/pinyin/data.js` is its own source; lessons.js) and HSK 1
(words, examples, grammar, conversation, reading, goals, part names, all character notes, grammar and conversation
lessons), written for German speakers (du, Duden spelling, nouns with article; mistakes: tones vs German intonation,
b/d/g without voice, z = ds but c = German z, s always sharp, ch/j/w/ei/ie not read the German way, measure words like
„eine Tasse Tee“, time and place before the verb, „halb neun“ = 八点半, „kein“, questions that keep the verb in place) and proofread once.
HSK 2 and HSK 3 done the same way (2026-11-12): words, examples, grammar, conversation, reading, goals, part names and
grammar and conversation lessons (mistakes for German speakers: 了 vs the Perfekt, the verb-final order of German
subordinate clauses after 因为 / 虽然 / 如果, 等我 without „auf“, 不用 vs 不能 for „nicht müssen / nicht dürfen“,
不是…而是… as „nicht …, sondern …“, 又 / 再 both „wieder“, 以后 / 后来 both „später“, 来 / 去 as „her-“ / „hin-“,
Chinese floors counted from the ground floor); proofread once. The character notes cover HSK 1 characters only, so
HSK 2-3 needed none.
HSK 4 has German too (words, examples, grammar, conversation, reading, goals, its hand-written part names, grammar and
conversation lessons; mistakes such as „nicht einmal“ after the verb, the verb kept in place after 所以 where German
says „deshalb lerne ich“, 和 never between clauses, the time word before 之前 / 之后, 互相 before the verb, 不必 vs 不要
like „nicht müssen“ vs „nicht dürfen“, 一楼 = Erdgeschoss); its theme part names and 13 grammar-option glosses from
HSK 2-3 words got German when HSK 4 was rebuilt after the HSK 2-3 merge.
HSK 5 has German the same way (words, examples, grammar, conversation, reading, goals, its own part names, grammar and
conversation lessons; proofread once, 49 fixes); theme part names and grammar-option glosses from HSK 2-4 filled in on a rebuild.
HSK 6, the idioms step and everyday and screen Chinese done the same way (2026-11-12): HSK 6 words (1,684), examples
(1,684), grammar (67, sentence and note), conversation (60 exchanges, 10 situations), reading (6 texts, 24 questions,
part name), goals (45), the hand-written part names (words 29, 32, 40, talk 1-2) and the 23 grammar and 10
conversation lesson sections (mistakes written for German speakers: 固然 is no sentence-initial „zwar“, 以至于 sits like
„sodass“ in the second half, 就 / 也 / 下 that German leaves unsaid, 毫无 + noun vs 毫不 + verb, 出于 is never an outer
cause); chengyu (200; a German equivalent saying follows in brackets, marked „dt. Redensart“ / „dt. Sprichwort“, never
with a colon, so quizzes show the whole meaning) and spoken (150) rows `[…, ko, de]`; German step names for both in
build_chengyu.py / build_spoken.py. Proofread once (29 fixes). Theme part names (including the idiom themes) and grammar-option glosses from HSK 2-5 got German on the rebuild after merging.
**To add German to further Chinese steps (HSK 7-9):** in `chinese/data/src/` add one last column `|de` to every line of
`hsk<N>-words.txt` (a level gets German positions only when its words file has the column; then add it everywhere in
the level), `hsk<N>-examples.txt` (`|de`), `hsk<N>-grammar.txt` (`|de|note de`), `hsk<N>-talk.txt` (lines `|A de|B de`,
situations `@id|…|ko|de`), `hsk<N>-reading.txt` (`@part`, `@text`, `@tr` and question lines `|de`), `part-names.txt`
(`|de`), `part-goals.txt` (`|why de|can de`), and the level's themes in `chinese/tools/themes.py` (a sixth name in
NAMES, SHORT and STAGE: every theme in NAMES, SHORT and STAGE, `g-core` and `g-more` have one since HSK 2-3; they are shared by every level that
uses them, so a theme with German shows German in every level that uses it); lessons get a `de: { h, p }` after each
`ko` block of `chinese/study/lessons/hsk<N>-grammar.js` and `-talk.js`. Then run `python3 chinese/tools/build_level.py
<N> <parts>`, `build_reading.py <N>` and `build_goals.py`, compare the old and new data in node (every old field, row,
part size and key unchanged), run `python3 shared/tools/missing_de.py`, and bump `data.js?v=` (chinese/study, review,
placement, arcade `V_ZH`), `reading.js?v=`, `goals.js?v=`, the lessons `?v=` in chinese/study and `shared/toybox.js?v=`.
The gloss of grammar options takes German from lower levels' words too once the level itself has German.
Not planned for now: full mock exams, faster speech playback.
Not built (the app and the web can't do them well): speaking practice and pronunciation scoring, free conversation,
correction of essays or free writing, handwriting. Courses only teach what can be checked by choosing, ordering or typing.

## Standards checks

- WCAG 2.1 AA and 2.2 AA: checked with axe-core (test only, not shipped) on the home, course, level, study (lesson,
  list, practice) and review pages at 390 px; no violations except the arcade's tracks while they fade in. Small
  coloured text uses `--c-ink` (the course colour darkened, 4.5:1); study apps have an h1 and h2 section titles;
  lesson examples carry `lang` (3.1.2). Not yet checked: screen readers on real devices.
- Typing: Chinese pinyin needs only a Latin keyboard; Spanish accepts missing accents as "almost"; Korean says a
  Korean keyboard is needed and does not grade an answer typed in Latin letters.
- Content proofread once per course by a separate pass (Chinese 20 fixes, Korean 5 for TOPIK 1 and 16 for TOPIK 3, Spanish see git log); not
  yet reviewed by native speakers.

## Finding content errors without paid review

**Mistake reports (learners).** The study apps (sentences/, chinese/study/, review/, and any app on shared/study.js)
show a small "Report a mistake" link on the back of a card in the card deck and in the answer sheet once a practice
card is answered. It opens a short sheet (what is wrong: the translation, the word or sentence taught, the
explanation, the answer choices, something else; an optional comment) and builds a plain-text report: set id, card
key, the texts on screen, the choice, the comment, the page language, the page address and the `?v=` versions of
shared/study.js and the data loaded. Nothing about the device, the learner or their saved progress goes in, and
nothing is sent by the page: the learner copies the report (clipboard, or a box to select by hand) or opens it in
their own mail app. The sheet's texts are in `RP` in shared/study.js (en, de, zh-Hans, ja, ko; zh-Hant converts).
- **Where the address is set:** `REPORT_TO` at the top of the "Report a mistake" block in `shared/study.js` (one
  constant, empty in the repo). While it is empty only "Copy report" is shown. To receive reports by email, create a
  dedicated mailbox that names no one (not a personal address: this repository is public), put it there, and bump
  `study.js?v=` in every page that loads it. Never put a personal address in the repo.
- Tested with Playwright (390x844): the link on a card back and after an answer in sentences/, chinese/study/ and
  review/; the sheet in ko, ja, zh-Hans, zh-Hant and en; Copy (clipboard and the fallback box); the mail link hidden
  while `REPORT_TO` is empty and its body equal to the report when set; axe-core clean on the sheet; keyboard (Enter
  on the link does not also go to the next card or turn the card; Escape closes and focus returns to the link).

**Content checker (machine).** `python3 shared/tools/check_content.py [level ...] [--out <folder>]` reads every live
level's built data (the makeParts levels in shared/toybox.js, only the kinds listed there) and reports per level:
(a) answer options that could also be right, (b) the same card twice in a level, (c) translations that are empty,
the same as the source, far shorter or longer than usual, or left untranslated, (d) word cards repeated from a lower
level, (e) Chinese pinyin against the characters and tone marks, (f) Japanese kanji without a reading. It prints a
summary and writes the details outside the repo (default: toybox-check in the system temporary folder). Findings
are hints: several need a person to judge. Run it before a level goes live and after a proofreading pass.
- First run (2026-11-12, UTC), 218 findings: no pinyin, reading or word-level errors. Fixed: three HSK 1 example
  cards offered a synonym of the answer as a wrong option (星期天 for 星期日, 汉语 for 中文 and back);
  `chinese/tools/build_level.py` now leaves out wrong options with the same English meaning or in a short synonym
  list. To judge (not changed): 161 gap cards where another card's key phrase also makes a real sentence (the
  translation shown decides; mostly short replies such as はい、＿。 in ja-n5 and TOPIK conversation); 32 HSK 1-2
  sentences used both as a grammar and an example card; same meaning for two cards of one part in a UI language
  (en-a2 arrival/arrive and es-b1 la inversión/invertir in zh-Hans 到达, 投资; 右/右边, 西/西方 and similar
  pairs in HSK 2-6 English, Japanese and Korean meanings, which differ only by an article, so the apps' exact-match
  filter lets both through); Latin-script cognates the same in English (six, legal, viral, biodegradable); fr-a1 tu
  quoted in Japanese; one short casual Korean translation in en-a1. The sentences app and the review do not yet
  leave out an option whose meaning equals the answer's (the Chinese apps do): doing so would settle the first group.

## Korean course (`korean/`)

TOPIK 1-3 and the Hangul step's final consonants use the shared sentences app (`@cols ko en fr de zh-Hans ja`,
`@taught ko`; names, goals, notes and lessons in en, fr, de, zh-Hans and ja; German added 2026-11-12, French kept as
it was). TOPIK 4-6 are written with German in place of French (`@cols ko en de zh-Hans ja`). Polite 해요 style, 반말 only between friends and then
consistently; the one notice uses 합니다 as TOPIK notices do. Typing ignores spacing.
- Hangul: letters and syllables in Hangul Studio (`hangul/`), then `batchim.1` (50 words: the seven final sounds,
  which letters share them, double finals, linking), with a lesson (`sentences/src/ko-hangul*.txt`).
- TOPIK 1 (`korean/topik1/`, `sentences/src/ko-topik1*.txt`): words 6 parts (people, food, home, places, numbers and
  time, verbs and adjectives), grammar 2 x 40 (particles and the polite present; past, plans, wishes, linking),
  conversation 2 x 30, reading and listening (6 texts, 24 questions), lessons for grammar and conversation, a goal
  for every part.
- TOPIK 2 (`korean/topik2/`, `sentences/src/ko-topik2*.txt`): words 6 parts, grammar 2 x 40, conversation 2 x 30,
  reading (6 texts, 24 questions), lessons for every part, notes for every grammar and conversation row.
- TOPIK 3 (`korean/topik3/`, `sentences/src/ko-topik3*.txt`, live 2026-11-11): words 6 x 50 (work and the economy;
  society, news and the environment; culture, media and technology; health and lifestyle; emotions, personality and
  relationships; useful verbs, adjectives and adverbs), none repeated from TOPIK 1-2; grammar 2 x 40 (the written
  -는다 style, reported speech, guesses, -는 동안, -(으)ㄴ 지, -기로 하다, -게 되다, -아/어지다, -아/어하다; -(으)ㄹ 수밖에
  없다, -는 바람에, 덕분에 / 탓에, -는데도, -더라도, -(으)ㄹ 정도로, -(으)ㄹ수록, -거나, -든지, -자마자, -는 대로,
  -(으)ㄹ 뻔하다, passive and causative), conversation 2 x 30 (meetings, complaints, opinions, advice; excuses, news,
  planning, polite refusals), reading (6 texts in the plain written style, 24 questions with main idea and inference),
  lessons for every part (words 3-4 sections each), notes for every grammar and conversation row, a goal for every
  part. Proofread once (16 fixes).
- TOPIK 4 (`korean/topik4/`, `sentences/src/ko-topik4*.txt`, live 2026-11-11): the first Korean level with German in
  place of French (`@cols ko en de zh-Hans ja`; names, goals, notes and lessons in en, de, zh-Hans and ja). Words 6 x 50
  (economy, business and work; politics, law and administration; science, technology and the environment; culture,
  history and traditions; society, education and media; abstract verbs, adjectives, adverbs and -적 words), none
  repeated from TOPIK 1-3; grammar 2 x 40 (-(으)ㄴ/는 반면에, -는 한, -(으)ㄹ 뿐만 아니라, -는 데다가, -(으)ㄴ/는 셈이다,
  -기 마련이다, -(으)ㄹ 리가 없다, -(으)ㄹ 만하다, -는 탓에, -(으)ㄴ/는 김에; -다 보면, -더니 / -았/었더니, -(으)ㄹ 텐데,
  -(으)ㄹ걸요, -던데, -도록 하다, -고 말다, -(으)ㄴ 채로, -에 따라, -(으)로 인해, written connectors), conversation
  2 x 30 (meetings and reports, negotiation, formal complaints and apologies, interviews; announcements, news and
  social issues, advice, polite disagreement), reading (6 texts: a column, a notice, a news report, an explanatory
  text, an essay and an interview, 24 questions with main idea, purpose, attitude and inference), lessons for every
  part but reading (grammar 10 sections each with tables and common mistakes per reader's language, talk 5, words 3),
  notes for every grammar and conversation row, a goal for every part. Proofread once (15 fixes).
- TOPIK 5 (`korean/topik5/`, `sentences/src/ko-topik5*.txt`, live 2026-11-12): `@cols ko en de zh-Hans ja` like TOPIK 4.
  Words 6 x 50 (economics, finance and industry; law, politics and public administration; science, medicine and
  technology; history, philosophy and culture; society, media and the environment; formal nouns, verbs, adjectives
  and adverbs with ten 사자성어 and ten 관용구), none repeated from TOPIK 1-4; grammar 2 x 40 (-(으)ㄴ/는 데 반해,
  -(으)ㄴ/는 마당에, -는 한편, -(으)ㄹ지언정, -거니와, -기에, -노라면, -(으)ㄹ뿐더러, -(으)ㄴ/는 이상, -(으)ㄹ세라;
  -다시피, -는바 / 바, -(으)ㄹ 따름이다, -기 십상이다, -(으)ㄴ/는 듯싶다, -(으)ㄹ망정, -느니 차라리, -건대, -(으)ㄹ진대, -되,
  하게체 and 하오체 for recognition, -음 / -기 in writing, layered quotations), conversation 2 x 30 (debates, academic
  presentations, negotiation, press briefings; counselling and mediation, polite criticism, persuasion, interviews),
  reading (6 texts of 155-163 words: an opinion column, a science text, an economics feature, a history text on the
  Annals, a press release, an essay; 24 questions on main idea, purpose, detail, attitude and inference), lessons for
  every part but reading (grammar 10 sections each with tables and common mistakes per reader's language, talk 5,
  words 3), notes for every grammar and conversation row, a goal for every part. Proofread once (10 fixes).
- TOPIK 6 (`korean/topik6/`, `sentences/src/ko-topik6*.txt`, live 2026-11-12), the top level: `@cols ko en de zh-Hans ja`.
  Words 6 x 50 (academic and scholarly vocabulary; law, policy and international affairs; economy, industry and
  technology in depth; philosophy, religion, arts and literature; society, population and the environment; 16
  사자성어, 12 관용구, 10 속담 and 12 words of official writing), none repeated from TOPIK 1-5 (newer terms such as
  블록체인, 젠트리피케이션, 탈탄소, 비혼 come from 우리말샘); grammar 2 x 40 (-건마는 / -건만, -(으)ㄴ들, -기로서니, -고서야,
  -(으)ㄹ라치면, -답시고, -는 통에, -(으)ㄴ/는 터에, -는 양, -거늘 contrasted with -(으)ㄹ진대; the noun 바 contrasted with
  level 5's -는바, -(으)ㄹ 법하다, -기 나름이다, -(으)ㄹ 소지가 있다, -에 즈음하여, -에 힘입어, -을/를 막론하고, -(으)로
  말미암아, -노라 / -도다 / -(으)리라 / -(으)ㄹ지어다 for recognition, -(으)ㄹ세라 with the spelling rule (not -ㄹ새라),
  citing, summing up and rebutting in academic writing), conversation 2 x 30 (academic debate and rebuttal, policy
  discussion, a press conference after an accident, high-level negotiation; ceremonial speeches, condolences,
  mediation, expert interviews, lectures with questions), reading (6 texts of 182-196 어절: an editorial, Kuhn's
  paradigms, blank space in painting, platform monopolies, the plastics treaty talks, self-driving cars and the trolley
  problem; 24 questions on main idea, purpose, detail, attitude and inference, three of them fill-in-the-blank),
  lessons for every part but reading (grammar 10 sections each with tables and common mistakes per reader's language,
  talk 5 each, words 3 or 4), notes for every grammar and conversation row, a goal for every part. Proofread once
  (16 fixes). In the zh-Hans lessons the "common mistakes" label is plain text, not <b>: shared/study.js gives every
  <b> in a lesson the taught language's lang, so a bold Chinese label is not converted for zh-Hant (still the case in
  the TOPIK 4 and 5 lessons and possibly others; worth fixing once in shared/study.js).

## Spanish course (`spanish/`)

Spain's Spanish (es-ES) is the base (most textbooks and the DELE exam used in East Asia follow it); Latin American
words and ustedes/vosotros are to be noted in lessons. Course color #c2410c, glyph ES (Ññ until 2026-11-14), speech `es-ES`. Its pages
offer all five UI languages (Spanish is not a UI language). The sentences app teaches it: Spanish sources
(`sentences/src/es-<level>.txt`) start with `@cols es en fr zh-Hans ja ko` (from B2 on `@cols es en de zh-Hans ja ko`)
and `@taught es`; `build.py` stores the
column order in the data (`cols`), and the app and the review read columns through it. Typing ignores ¿ ¡ and accepts
o/a endings (cansado/cansada). In the arcade since 2026-11-12: A1-C2 word packs (see the Arcade section).
Live (complete first level):
- Sounds and spelling (`spanish/sounds/`, `sentences/src/es-sounds*.txt`): letters and sounds (51 words) and stress
  and written accents (41 words), word parts with lessons that compare each sound with the reader's own language.
- A1 (`spanish/a1/`, `sentences/src/es-a1*.txt`): words 6 parts (people and family, food, home and things, town and
  transport, days and weather, numbers, colours and verbs), grammar 2 x 40 (ser, estar, tener…; irregular verbs, ir a,
  reflexives, routine), conversation 2 x 30, reading and listening (6 texts, 24 questions), lessons for every part
  (present-tense tables, ser/estar, tú/usted/vosotros vs ustedes, gustar, Spain vs Latin America words), a goal for
  every part.
- A2 (`spanish/a2/`, `sentences/src/es-a2*.txt`): same template (words 6 parts, grammar 2 x 40, conversation 2 x 30,
  reading, lessons, notes, goals).
- B1 (`spanish/b1/`, `sentences/src/es-b1*.txt`, live 2026-11-11): words 6 x 50 (work and the economy; media and the
  internet; society, politics and the environment; culture and free time; health, emotions and growth; connectors,
  set expressions and useful verbs), grammar 2 x 40 (present subjunctive: wishes, aims, cuando, para que, negative
  commands; pluperfect, guessing with the future and conditional, si + imperfect subjunctive, reported speech,
  relatives, se, por and para, ser/estar adjectives, connectors), conversation 2 x 30 (opinions, complaints,
  meetings and emails, the doctor; travel problems, anecdotes, feelings, suggestions), reading and listening (6
  texts, 24 questions: column, story, formal email, report, interview, review), lessons for every part, a note for
  every grammar and conversation row, a goal for every part. No word of the A1-A2 word parts repeats. Proofread
  once (12 fixes) before going live.
- B2 (`spanish/b2/`, `sentences/src/es-b2*.txt`, live 2026-11-11): the first level written with German in place of
  French (`@cols es en de zh-Hans ja ko`; its part names, goals, lessons and notes are in en, de, zh-Hans, ja, ko).
  Words 6 x 50 (work, business and the economy; science, technology and the environment; politics, law and society;
  media, culture and the arts; health, psychology and relationships; formal connectors, abstract verbs and set
  expressions), grammar 2 x 40 (imperfect subjunctive in -ra and -se, irregular stems, sequence of tenses, ojalá,
  como si, quisiera, pluperfect subjunctive, third and mixed conditionals, de haberlo sabido; subjunctive in
  relative, time, condition and concession clauses, aunque + indicative or subjunctive, por mucho que, causal links,
  reported speech in full, passive with ser and estar, periphrases llevar + gerund, acabar de, ponerse a, dejar de,
  volver a, lo + adjective, nominalisation), conversation 2 x 30 (nuanced opinion, negotiating, formal complaints,
  job interviews; presentations, conflict and diplomacy, passing on and reacting to news, guesses and hypotheses),
  reading and listening (6 texts of 230-250 words, 24 questions with inference and attitude: opinion column, science
  report, short story, interview, letter to the editor, film review), lessons for every part (grammar 10 and 9
  sections with tables and common mistakes, talk 5 and 6, words 3 each, with Latin American notes), a note for every
  grammar and conversation row, a goal for every part. No word of the A1-B1 word parts repeats. Proofread once (16
  fixes) before going live.
- C1 (`spanish/c1/`, `sentences/src/es-c1*.txt`, live 2026-11-12): German column as B2. Words 6 x 50 (academic
  and professional language; economy, finance and law; science, health and the environment; politics, history and
  society; arts, culture and media; abstract verbs, nuanced adjectives, connectors and set phrases), grammar 2 x 40
  (aunque + indicative or subjunctive, el hecho de que, no es que… sino que, subjunctive formulas, perfect subjunctive,
  politeness with the conditional, hypotheses without si, the reporter's conditional, probability with the future and
  conditional (simple and perfect), impersonal se and absolute participles, relatives with prepositions, cuyo, lo
  cual; por muy… que, aun cuando, si bien, de modo que, de ahí que, a fin de que, con tal de que, so pena de, no fuera
  que, lo que pasa es que, clefts (fue por eso por lo que) and fronting, periphrases venir/andar + gerund, llevar sin,
  acabar por, tener + participle, venir a, ser and estar beyond the basics, verbs with fixed prepositions, discourse
  markers), conversation 2 x 30 (formal debate, negotiation, academic presentations, persuading; tactful criticism,
  disagreement, irony and understatement, formal requests), reading and listening (6 texts of 290-320 words, 24
  questions with inference, attitude and purpose: essay on attention, analysis of housing and leaving home, antibiotic
  resistance, the Transition debate, an exhibition review, an ironic short story), lessons for every part (grammar 10
  and 9 sections with tables of at most 3 columns and common mistakes per reader's language, talk 6 and 6, words 3
  each), a note for every grammar and conversation row, a goal for every part. No word of the A1-B2 word parts
  repeats. Proofread once (12 fixes) before going live.
- C2 (`spanish/c2/`, `sentences/src/es-c2*.txt`, live 2026-11-12), the last CEFR level: German column as B2. Words 6 x 50
  (legal, administrative and institutional language; academic and scientific discourse; economics and business in
  depth; literature, arts and criticism; colloquial Spain and Latin America, each word labelled with its region and
  register; idioms, proverbs and set phrases), grammar 2 x 40 (the mood changing the meaning of como, de manera que,
  mientras, entender, sentir, no negar; el que + subjunctive; por más que, sea cual sea, lo diga quien lo diga; the
  future subjunctive in laws and proverbs (abonare, incumplieren, fueres, sea como fuere) and a quien corresponda;
  de + infinitive and the gerund as conditions, aun + gerund, con lo… que, así + subjunctive, a poco que, en el
  supuesto de que, bien sea… bien, ¡ni que fuera!; the impersonal formulas of notices and reports (quedan prohibidas,
  se ruega, se hace saber, dícese, hay quien, uno, cabe, es de suponer, huelga decir); nominal style, el cual and cuyo
  after prepositions, quien, cosa que, fronting and focus, clitic doubling with leísmo, laísmo and the RAE position,
  academic signposts and markers (en lo sucesivo, véase, este último, dicho, con todo, antes bien, a saber), letter
  formulas, periphrases romper a, dar por, llevar + participle, estar por, haber de), conversation 2 x 30 (rebuttal,
  conceding, high-level negotiation, questions after a paper, mediation; irony and understatement, informal Spain,
  Mexico, Río de la Plata, Chile and Colombia, condolences and delicate news, official speeches), reading and listening
  (6 texts of 325-341 words, 24 questions on detail, inference, attitude, purpose and style: an essay on pluricentric
  Spanish, a literary short story, plain legal language, tourism economics, a mixed novel review, the replication
  crisis), lessons for every part (grammar 9 and 9 sections with tables of at most 3 columns and common mistakes per
  reader's language, talk 6 and 6, words 3 each), a note for every grammar and conversation row, a goal for every part.
  No word of the A1-C1 word parts repeats. Proofread once (7 fixes) before going live. The Spanish course is complete
  from Sounds to C2; what remains is native-speaker review.
- German for sounds, A1, A2 and B1 (2026-11-12): these four levels, written before German, now have a `de` column
  next to `fr` (`@cols es en fr de zh-Hans ja ko`) and German part names, goals, lessons (with comparisons and common
  mistakes for German speakers), notes and reading texts; card keys and order unchanged. Proofread once (17 fixes).
  The whole Spanish course now has German (`python3 shared/tools/missing_de.py`: Spanish 0).

## French course (`french/`)

Same template as Spanish (`@taught fr`); standard metropolitan French (fr-FR) with Belgian, Swiss and Québec notes in
lessons and notes where useful. French is not a UI language: from A2 on the sources write German in its column
(`@cols fr en de zh-Hans ja ko`; titles, goals, lessons and notes in en, de, zh-Hans, ja, ko).
- Sounds and spelling, A1 (`french/a1/`, `sentences/src/fr-a1*.txt`, `@cols fr en zh-Hans ja ko`): live; its separate
  proofread pass is still to do.
- A2 (`french/a2/`, `sentences/src/fr-a2*.txt`, live 2026-11-12): words 6 x 50 (travel and transport; health and the
  body; shopping, money and services; work and school; home, town and nature; useful verbs, adjectives, adverbs and
  linking words; no word of the A1 or sounds word parts repeats), grammar 2 x 40 (passé composé with avoir and être,
  agreement with être and with a preceding direct object, imparfait forms and uses, passé composé or imparfait,
  reflexive verbs in the past, ne… plus / jamais / rien / personne; futur proche and futur simple, si + present,
  comparatives and superlatives, le/la/les, lui/leur, y, en and their order, qui/que/où, il faut, devoir, pouvoir,
  vouloir, adverbs of time and frequency), talk 2 x 30 (directions, delays and lost luggage, theft and hotel problems,
  the doctor's, shopping and returns; invitations, meeting up, phone calls, at work, a new job, small talk), reading
  (6 texts of 131-160 words with 4 questions in French each: travel story, email, notice, blog post, advice article,
  complaint), lessons for every part (grammar 9 and 10 sections with tables of at most 3 columns and common mistakes
  per reader's language, talk 5 and 6, words 3 each), a note for every grammar and talk row, a goal for every part.
  Proofread once (10 fixes) before going live; check_content: 24 gap hints of the usual kind (short replies such as
  Oui, [...] where another key phrase also fits; the A line and translation decide) and les yeux quoted in three
  CJK glosses (on purpose).
- B1 (`french/b1/`, `sentences/src/fr-b1*.txt`, live 2026-11-12): words 6 x 50 (work and careers; media, technology and
  the internet; society, politics and the environment; culture, the arts and free time; health, feelings and
  relationships; B1 verbs, linking words and expressions; no word of the A1 or A2 word parts repeats), grammar 2 x 40
  (present subjunctive forms, il faut que, vouloir / préférer que, feelings, doubt and importance, pour que, bien que,
  avant que; conditional forms, polite requests, wishes, advice and suggestions, si + imparfait -> conditionnel, et si
  on…?; plus-que-parfait, reported speech in the present and the past with the tense shifts, dont / ce qui / ce que /
  ce dont, lequel after a preposition, celui and le mien, gérondif, passive, futur antérieur, pourtant / cependant /
  donc / puisque / alors que), talk 2 x 30 (opinions, agreeing and disagreeing, complaints and claims, booking and
  seeing the doctor, travel problems; meetings, work emails, anecdotes, feelings and wishes, suggestions), reading (6
  texts of 192-211 words with 4 questions in French each, the last one an inference question: opinion column, short
  story, work email, local news, film review, advice column), lessons for every part (grammar 9 and 10 sections with
  tables of at most 3 columns and common mistakes per reader's language, talk 5 each, words 3 each), a note for every
  grammar and talk row, a goal for every part. Step description: the subjunctive, complaints, work, society.
  Proofread once (21 fixes) before going live; check_content: 6 hints, all Madame, Monsieur and Cordialement quoted in
  the CJK translations of two email replies (on purpose). Rows of the ordering exercise must not contain « »: the
  guillemets become word tiles of their own.
- B2 (`french/b2/`, `sentences/src/fr-b2*.txt`, live 2026-11-12): words 6 x 50 (work, business and the economy;
  science, technology and the environment; politics, law and society; media, culture and the arts; health, psychology
  and relationships; connectors, abstract verbs and expressions; the same part names as Spanish B2; no word of the
  sounds, A1, A2 or B1 word parts repeats), grammar 2 x 40 (subjunctive after à condition que, pourvu que, à moins que
  and de peur que with the ne explétif, sans que, jusqu'à ce que, en attendant que, quoique, afin que, de sorte que;
  subjunctive in relative clauses after le seul, a superlative, a negative or a search; subjonctif passé; where the
  indicative stays (espérer que, il est probable que, après que, il me semble que); conditionnel passé for regrets,
  reproaches and advice, the journalistic conditional, il aurait fallu, sans + noun; si + plus-que-parfait, mixed
  conditions, au cas où + conditional; reported speech with every shift of tense and time word, questions and
  orders; the passé simple for reading; participe présent, ayant + participle, gérondif and tout en, adjectif verbal
  (fatigant / fatiguant, convaincant / convainquant); c'est… qui / que, ce qui / ce que / ce dont…, c'est; pronoun
  order with en and y and in commands; avoir beau, certes… mais, contrairement à, néanmoins, étant donné que, faute
  de, si bien que, tellement… que, d'où), talk 2 x 30 (disagreeing and conceding, evidence and holding your ground,
  negotiating a price, a deadline and a contract, a formal complaint and escalating it; running a meeting, tasks and
  deadlines, hedging, qualifying and guessing, tactful feedback, news and rumours), reading (6 texts of 252-273
  words with 4 questions in French each, the last one on what is implied or the writer's attitude: opinion column on
  the four-day week, science report on trees and urban heat, a short story in the passé simple, an interview about a
  career change, a letter to the editor, a mixed novel review), lessons for every part (grammar 10 and 10 sections
  with tables of at most 3 columns and common mistakes per reader's language, talk 6 and 6, words 3 each), a note for
  every grammar and talk row, a goal for every part. Step description: the past conditional, debates, meetings, the
  news. Proofread once (15 fixes) before going live; check_content: 0 findings.
- C1 (`french/c1/`, `sentences/src/fr-c1*.txt`, live 2026-11-12): words 6 x 50 (academic and professional language;
  economy, finance and law; science, health and the environment; politics, history and society; arts, culture and
  media; abstract verbs, nuanced adjectives and set phrases; the same part names as Spanish and English C1; no word of
  the sounds, A1, A2, B1 or B2 word parts repeats, nor any within C1), grammar 2 x 40 (il se peut que, il n'est pas
  exclu que, aurait dû / aurait pu / devait être, il y a fort à parier que, force est de constater que, être
  susceptible de, il est à craindre que, il semblerait que; the imparfait and plus-que-parfait of the subjunctive for
  reading (partît, vînt, eût terminé), eût-il su, qui l'eût cru; quand bien même, pour peu que, si tant est que, à
  supposer que, en admettant que, pour autant que je sache, dans l'hypothèse où; si riche soit-il, aussi… que, pour…
  que, dût-il, quel que, où que, qui que, quoi qu'il en soit, que… ou que, encore que; the literary ne (je ne saurais,
  n'a cessé de, je n'ose, je ne puis, si je ne m'abuse) and the ne explétif after comparisons and avant que; inversion
  after peut-être, sans doute, aussi, à peine, ainsi, encore, du moins, toujours est-il que, rares sont, tel est and
  after a quotation; nominalisation (la hausse des prix, l'annonce de, dès réception, après vérification, sous réserve
  de); absolute and participial constructions (le travail terminé, une fois la décision prise, compte tenu de,
  n'ayant pas reçu, ceci étant dit); formal and informal register (je vous saurais gré de, il convient de, j'en ai ras
  le bol, se planter); il n'empêche que, qui plus est, au demeurant, à plus forte raison, somme toute, quitte à, loin
  de, d'autant plus que, sans compter que, non seulement… mais), talk 2 x 30 (structuring a presentation, taking
  questions, building an argument, sources, method and limits, pushing back, concluding; diplomatic disagreement,
  refusals and bad news, defusing a conflict, formal requests and letters, casual French with friends, understatement,
  irony and switching from vous to tu), reading (6 texts of 307-333 words, 326-354 with elisions and hyphens
  counted apart, with 4 questions in French each, the last one on what is implied or the writer's attitude: an essay on
  boredom, an analysis of medium-sized towns, a science report on sleep and memory, the history of the Canal du Midi, a
  theatre review with an ironic sting, a short story in the passé simple), lessons for every part (grammar 11 and 11
  sections with tables of at most 3 columns and common mistakes per reader's language, German included, talk 6 and 6,
  words 3 each), a note for every grammar and talk row, a goal for every part. Step description: hypotheses,
  inversion, presentations, diplomacy. Proofread once (8 fixes) before going live; check_content: 0 findings.
- C2 (`french/c2/`, `sentences/src/fr-c2*.txt` plus the shared `c2.txt`, words live 2026-11-12): the French course is
  complete from Sounds to C2. Words 6 x 50 (academic and formal register; law, politics and institutions; economics,
  finance and business; science, medicine and technology; literature, arts and criticism; idioms, colloquial French
  and nuanced expressions, each labelled formal, literary, neutral, informal, Belgium or Quebec in every column; the
  same part names as English C2 for parts 1-5; no word of the sounds, A1, A2, B1, B2 or C1 word parts repeats, nor the
  key word of a C2 examples row, nor any within C2). Grammar 2 x 40, talk 2 x 30, examples 1 x 40 and reading 1 x 24
  are the set shared with English (`c2.txt`); the French course now has its own lessons for them (grammar 7 and 7
  sections: inversion after à peine / rares sont, a negative word in front, ce n'est que… que, clefts, tellement / tel
  / non seulement, concession (avoir beau, aussi… que, tout… que, ce n'est pas que), the speaker's emphasis; si and its
  relatives, the subjunctive of will and need, modal verbs about the past, quoi que / quel que / que… ou non,
  participles and causes, on / se faire / faire faire, discourse frames; talk 4 and 4: agreeing in part, disagreeing,
  conceding, steering and closing; understatement, irony, teasing, warmth) and a note for all 140 grammar and talk
  rows, with common mistakes per reader's language, German included. Word lessons 3 sections per part (4 for part 6).
  Tables of at most 3 columns, `<b>` only on French. Step description: rhetoric, French institutions, literature,
  idioms. The only French row of the ordering exercise with guillemets (talk.2 row 12) was reworded. Next for French:
  native-speaker review; if wanted, the idioms and everyday steps (coming soon).

## Resuming in a new session

Attach the `toybox` repository and say: "Read CLAUDE.md and ROADMAP.md in the toybox repo and
continue the next unfinished step." Update the tables above when a step goes live.

### Progress log (newest first; read this before the handoff below)
- 2026-11-14 (UTC), arcade field in perspective and frame rate (owner: the field should feel like an arcade rhythm
  game; slight frame drops on an iPhone). The lane rush (the only way to play: stages, 60 s, all cards, challenge,
  review boxes) now runs on a highway drawn in perspective on canvas; see "2026-11-14 update (the field)" in the
  Arcade section. Measured in Chromium 153 (Playwright, headless), iPhone 13 profile (390x664, 3x), CPU slowed 4x,
  HSK 1 60 s HARD, a seeded chart played by a bot (89 notes: 22 questions, 38 taps, 5 flicks, 8 holds, 4 slides);
  one run each, and runs differ by about a percentage point of late frames, so small differences mean nothing:

  | renderer | code | frames | p50 / p95 / p99 / max (ms) | over 16.7 ms | over 33 ms | main thread (ms/s) | GPU or compositor (ms/s) | layouts | tasks over 50 ms |
  |---|---|---|---|---|---|---|---|---|---|
  | GPU process (SwiftShader) | before | 2679 | 16.7 / 66.7 / 100 / 183 | 13.2% | 8.1% | 585 | 438 | 3622 | 3 |
  | GPU process (SwiftShader) | before, header hidden only | 3383 | 16.7 / 16.8 / 33.4 / 200 | 3.7% | 0.83% | 627 | 138 | 4322 | 5 |
  | GPU process (SwiftShader) | after | 3550 | 16.7 / 16.8 / 16.8 / 50 | 0.82% | 0.08% | 357 | 80 | 547 | 0 |
  | software only | before | 3551 | 16.7 / 16.8 / 16.8 / 50 | 0.84% (1.3% in another run) | 0.03% (0.26%) | 511 | 380 | 4472 | 0 |
  | software only | after | 3557 | 16.7 / 16.8 / 16.8 / 50 | 0.67% (1.2-2.1% in other runs) | 0.03% (0.1-0.2%) | 668 | 169 | 549 | 0 |

  ("Over 16.7 ms" counts frames over 17.7 ms, 1 ms of slack for timer noise. Layers: 39-56 before, 22-31 after.
  EXTREME, software only: 1.1% / 0.08% before, 1.6% / 0.06% after. CPU not slowed: no late frame before or after.)
  The first renderer puts canvas, raster and compositing in the GPU process as phones do, but the graphics chip is
  emulated on the CPU here, so its times are inflated; the second is headless Chromium's default, where a 2D canvas
  is copied to the screen on the main thread (500 of the 668 ms/s; the copy grows with the pixel count, 4 times the
  pixels took 4 times as long), which no phone browser is known to do. Causes found, largest first: the page header
  under the game (its logo's two drop-shadows animate on the beat, sparkles and speed lines animate inside the SVG,
  all behind the opaque game); 40-56 layers, most of them notes with shadows, re-laid-out and repainted while long
  notes changed height and slides rebuilt their path; the clock text rewritten every frame (a layout per frame, 74
  a second); CSS animations restarted with a layout read on every hit and beat; one layout per box for a new
  question. Canvas was chosen over moving elements because perspective long notes and slides would need a new
  shape every frame in the DOM, and it measured better where a GPU process exists (main thread 627 to 357 ms/s and
  GPU process 138 to 80 ms/s beyond hiding the header); in software-only rendering it is neutral for late frames
  and costs main-thread time, which is why the canvases are cropped, capped at 2x and step down by themselves.
  Tests: 29 seeded rounds (hsk1, en-a1-words, jlpt-n5, topik1, katakana, pinyin; EASY to EXTREME; perfect play and
  a fixed mix of late, early, skipped, wrong and empty presses, dropped holds and slides; 60 s and whole stages) give
  the same chart, judgements, score, combo and counts on the old and the new code; projection checks (lanes straight
  to one vanishing point, on the line over the pad at hit time; 12,000 canvas samples of taps, flicks, bars, holds,
  slides and ghosts where the projection says, at 390 and 320 px); de, en, zh-Hans, zh-Hant, ja, ko rounds with
  pause, landscape pause, result and the way back, calm mode and reduced motion, 320 / 375 / 390 px: no
  "undefined", nothing wider than the screen, answers fit, no console errors; 16 lobby, stage-list and settings
  screenshots byte-identical to before. Not tried on a real iPhone: Safari's canvas and compositor are not measured
  here. Known and not fixable in code: Low Power Mode holds Safari to 30 frames a second, and Safari gives pages
  60 frames a second on 120 Hz iPhones unless its "prefer page rendering updates near 60fps" feature flag is off
  (the second from WebKit's notes, not verified here).
- 2026-11-14 (UTC), arcade lobby look (owner): the neon ARCADE logo is hand-set and larger (a tall first A, letters
  stepping off the baseline, a dropped C, an E with unequal arms, the word climbing 5 degrees over a double underline;
  52-64 px high in the top bar), and the course row no longer scrolls: six chips with each course's glyph (Aa, Ññ, Éé,
  中, あ, 한; `glyph` in ALL_COURSES), the chosen one opened out to its name from 370 px of screen width (six equal
  glyphs below that); names stay as aria-label and title. Chromium at 320, 375, 390 and 1280 px: no overflow, no name
  cut, a 60-second round still runs. Not tried on a real iPhone.
- 2026-11-14 (UTC), the arcade opens in one step: its 170 KB script moved out of the page into arcade/arcade.js
  (versioned, so the browser keeps the compiled code between visits; an inline script is compiled on every load).
  `V_SENT`, `V_ZH` and the PACK_SIZES block stay in arcade/index.html as top-level consts (build_packs.js reads both
  files and writes the page). The page is dark from the first frame and its content stays hidden until arcade.js has
  drawn the lobby (`html.arc-ready`; shown anyway after 1.5 s if the script fails), so there are no empty boxes
  first. Chromium, iPhone 13 profile, CPU 4x, cached: tap to full lobby about 410 ms (was about 460 ms with empty
  boxes from about 360 ms); the old page stays until then except one dark frame. A real zero-wait switch would need
  the arcade drawn inside the same page as the other tabs (a large rewrite); not done.
- 2026-11-14 (UTC), tab bar start-up fixes (owner, Safari on macOS: the pill sat to one side or had an odd size when
  a page opened, and the bar was missing for a moment in the arcade): the pill is placed by CSS alone (equal tabs,
  `--i` = the open tab's index), no measuring and no ResizeObserver; it glides on a page load only when a tab tap
  loaded that page within the last 4 s; the icon pops only when the open tab changes; the unused
  `@view-transition` opt-in is removed from every page head (Safari runs cross-document transitions its own way);
  the arcade hides the bar by the `hidden` attribute only (no `:has()` rule). Chromium: pill on the open tab from
  the first frame on six pages at phone and desktop sizes. Safari itself could not be tested here.
- 2026-11-14 (UTC), the tab bar is a floating capsule (the common look of current phone apps: clear of the screen
  edges and the home indicator, frosted glass, max 520 px wide): one highlight pill (`.tab-pill`, placed by
  shared/app.js) glides under the tabs to the open one and lands with a small bounce (0.34 s), the open tab's icon is
  filled in and pops once; the page itself still changes at once, with no sideways slide. A tab that loads a page
  (the arcade) moves the pill the same way: the last tab is kept in sessionStorage (`toybox-tab`). Reduced motion: no
  glide, no pop. Page bottom padding 86 px. Chromium tests (iPhone 13 profile); not tried on a real iPhone.
- 2026-11-13 (UTC), the tab slide is off too (owner: no sideways motion wanted): a tab tap opens the tab at once, as
  measured before (31-85 ms in place). The slide code stays behind `SLIDE_TABS = false` in shared/app.js and the
  neighbour pictures are no longer prepared.
- 2026-11-13 (UTC), finger swipe between tabs removed (owner: it fought scrolling on a real iPhone even after two
  rounds of tuning; on the web the gesture competes with the browser's own scroll and back swipe). Instead a tap on a
  tab slides the page out and the tapped tab's page in from its side (220 ms, shared/app.js `slide`; the picture
  layers `.tb-peek` and the arcade stand-in are reused); the highlight changes as the slide starts; reduced motion
  and keyboard: no slide. Entries below that describe the swipe are history. Chromium tests: slides between all five
  tabs end clean, a sideways drag does nothing, vertical scroll works; not tried on a real iPhone.
- 2026-11-13 (UTC), easier tab swipes (owner: swipes sprang back too often): a swipe now switches past a fifth of the
  width (was a third), on a flick of 0.2 px/ms over at least 16 px, or when its speed would carry the page past 45 %
  within 200 ms; the distance counts from where the finger came down (none lost to the first 8 px); a touch the
  browser cancels mid-swipe is judged by the same rules instead of springing back. Steep drags still only scroll.
  Chromium CDP touch tests pass; not tried on a real iPhone.
- 2026-11-13 (UTC), swipe vs scroll: the tab swipe now reads touch events and decides the direction on the first
  8 px (within 45 degrees of level is sideways, as common swipe libraries do); a sideways drag then holds the page's
  scroll back (non-passive touchmove), so a slanted swipe no longer turns into a scroll that cancels it. A flick needs
  0.3 px/ms (was 0.4) and its speed is taken from at least two samples, so a quick flick right after a page opens
  counts. Pen input keeps pointer events. Tested in Chromium with CDP touch (level, 30 and 40 degree drags switch;
  60 and 70 degree drags scroll; the My courses row scrolls without switching); not tried on a real iPhone.
- 2026-11-13 (UTC), instant tabs and swiping: (1) Today, Learn, Review and Me switch in place (see Tabs in
  place): a tab tap, or any link to one of them, draws the page in the open document with `history.pushState`
  to its real address, no transition, the highlight in the same frame (its 0.2 s background fade is gone); from
  every page shared/toybox.js draws, review/ without `?course=` included (it switches its session styles off).
  (2) Page loads between tab pages (the arcade) have no crossfade any more: app.js skips the view transition
  (the opt-in line in the pages' <head> is left in place, inert). (3) Swiping between tabs (see Swiping between
  tabs). (4) The tab bar keeps every tab page and a first visit's own files in the cache (a reload on an address
  reached in place opens offline, also right after the first visit); it is updated in place (compared with what
  was written last, so a label converted for zh-Hant is not rewritten under the finger, which left the tab looking
  pressed). `?v=2026-11-13.6` for shared/app.js, shared/app.css and shared/toybox.js in every page that loads them.
  Measured in Chromium (Playwright, iPhone 13 profile, service worker on, everything cached, CPU slowed 4x through
  CDP), median of 7, from pointerup to the first frame with the tab's content, before -> after (in brackets: until
  the page is whole, i.e. the end of the crossfade before, the end of that frame's painting after):
  Today -> Learn 164 -> 40 ms (311 -> 50), Today -> Review 183 -> 39 (283 -> 47), Today -> Me 160 -> 42 (309 -> 50),
  Learn -> Today 154 -> 53 (300 -> 62), Learn -> Review 169 -> 37 (261 -> 44), Learn -> Me 163 -> 56 (310 -> 62),
  Review -> Today 212 -> 85 (341 -> 116), Review -> Learn 180 -> 58 (314 -> 69), Review -> Me 184 -> 54 (328 -> 66),
  Me -> Today 157 -> 54 (316 -> 71), Me -> Learn 168 -> 43 (326 -> 51), Me -> Review 172 -> 31 (315 -> 39), all in
  place (the Review rows start from review/ loaded directly, the heaviest document); page loads:
  Today -> Arcade 154 -> 136 (297 -> 202), Learn -> Arcade 178 -> 157 (297 -> 239), Review -> Arcade 182 -> 178
  (330 -> 240), Me -> Arcade 189 -> 160 (356 -> 255), Arcade -> Today 194 -> 147 (344 -> 184), Arcade -> Learn
  178 -> 134 (330 -> 171), Arcade -> Review 312 -> 150 (347 -> 220), Arcade -> Me 179 -> 128 (328 -> 170).
  Swipe, same profile and slowdown, touches through CDP: every frame of the steady drag 16.7 ms (max 16.8, about 90
  frames each for Today -> Learn, Learn -> Review, Review -> Learn and Me -> Arcade), no long task; one frame of
  33-67 ms right after the settle animation, when the page is drawn under the identical picture (not visible).
  Tested: each of the four pages reached in place from Today, Learn, Me, review/, a course page and a level page
  has the same markup, text, tab bar, title and settings as a direct load in de, en, zh-Hans, zh-Hant, ja and ko
  (600 comparisons, seeded and first visit) and the same pixels (en and zh-Hant); back and forward, reload on
  every address, `learn/#level-test`, language, goal and course changes carried to the other tabs, Continue and
  back, the review badge, a session from the overview and back, backup link and code, the install hint and visit
  count, offline (also after one visit), pressed state, focus on the heading (ring only after a key), reduced
  motion; swipe thresholds (36 % commits, 30 % springs back, a 70 px flick commits), edges, vertical and slanted
  drags scroll, the My courses row, the arcade's wheel and course tabs, text fields, edit mode, course pages,
  practice and an arcade round do not swipe; practice, a review session, the level test and an arcade round
  work as before; no console errors. Left out: Speculation Rules prerender for the arcade (prerendering is
  switched off under the test browser's debugging connection; with a raw connection a prerender started on
  pointerdown was not ready after an 80 ms press at 4x slowdown and some activations took seconds in the harness,
  so nothing could be shown to be gained; Safari has no support). Not tried on a real iPhone: check there the
  swipe against Safari's own edge swipes and rubber band, scroll against swipe on slanted drags, the heading
  focus with VoiceOver, sticky headers during a drag, and the Home Screen app.

- 2026-11-13 (UTC), lighter loading: (1) fonts served by the site, cut to what the pages show (see Fonts): no
  request to Google Fonts or any other host from any page; privacy (all languages, dated 2026-11-13), credits,
  LICENSE and the sw.js comment say so. (2) The arcade lobby no longer fetches a pack's data on opening (see
  Arcade: `PACK_SIZES`, arcade/tools/build_packs.js); its texts for all 48 packs, the stage lists and the first
  screen are the same as before. (3) Chinese goals: `chinese/<level>/goals.js` (5-78 kB) instead of
  chinese/data/goals.js (262 kB for every part). (4) shared/part-goals.js keeps only the "can" line of each part,
  all a level page shows: 0.97 MB to 0.41 MB (`?v=2026-11-13.5`); both builders write it that way and rebuilding
  six sentence levels and the Chinese goals gave the same bytes. Measured in Chromium (Playwright, iPhone 13
  profile, service worker blocked, English, bodies uncompressed, first visit), requests and bytes before → after:
  Today, Learn, Me and course pages 8 → 8, 528 → 341 kB; level pages 10 → 10, 1609 → 872 kB; a sentences part
  (en-a1-words-1) 12 → 12, 871 → 786 kB; a Chinese part (HSK 1 words 1) 14 → 14, 896 → 572 kB, (HSK 6 words 1)
  14 → 13, 1875 → 1593 kB; Hiragana 11 → 11, 607 → 321 kB; Hangul 19 → 10, 507 → 317 kB; review session 12 → 12,
  569 → 488 kB; level test 8 → 8, 369 → 351 kB; arcade lobby 6 → 5, 790 → 358 kB. Requests to other hosts: 2-12
  per page (60-343 kB) → 0. Tested: 100 page types in de, en, zh-Hans, zh-Hant, ja and ko (600 loads) show the
  same text as before except privacy and credits, with no console error, no request to another host, no
  "undefined", nothing wider than the screen; 210 of them again with the service worker on; lesson, list and
  practice screens of ten study parts the same as before with a seeded bot; practice in four sentence parts, five
  Chinese parts and both studios counts toward the daily goal, a review session of 12 completes, the level test
  reaches its result, a 60-second arcade round loads its pack on start and ends on the result screen; offline
  after a visit the pages show the same fonts (screenshots identical). Not tried on a real iPhone or in Safari.
  Level data left as it is: with the CPU slowed 4x a level file takes 8-11 ms (sentence levels, 0.35-0.7 MB) to
  35 ms (HSK 5 and 6, 1.0-1.2 MB) to load as a script, 15-77 ms when parsed on the main thread, so parsing is not
  what costs. The bytes are: a part downloads its whole level once (160-260 kB gzipped for a sentence level,
  450-535 kB for HSK 5 and 6) and keeps it. Next if wanted: Chinese `examples` (45-71% of a level file, read only
  by word and example parts) in a file of their own, so grammar, conversation and reading parts, the arcade, the
  level test and the review fetch a third of HSK 4-6; the sentence levels' `lessons` (48-62%) per kind likewise;
  per-course goal files for the level pages; the Review tab loads the study scripts it only needs in a session
  (about 95 kB); chinese/data/word-notes.js (23 kB) is loaded by parts that show no word notes.

- 2026-11-13 (UTC), lighter tab pages: shared/toybox.js went from 1.28 MB to 0.19 MB. The part names and goals
  (1.1 MB of generated blocks, 0.96 MB of it goals) moved to shared/part-names.js (0.14 MB: `PART_TITLES`,
  `READING_TITLES`, `SENT_TITLES`) and shared/part-goals.js (0.96 MB: `PART_GOALS`, `SENT_GOALS`), which only the 43
  level pages load; the sentence levels' sizes stay in shared/toybox.js (`SENT_SIZES`). The build scripts write the
  new places (sentences/tools/build.py and golive.py, chinese/tools/themes.py, build_level.py through it,
  build_reading.py, build_goals.py; check_content.py and missing_de.py read the new makeParts form). Rebuilt every
  sentence level, HSK 1-6 (words, reading), chengyu, spoken and the goals: byte-identical, except ko-topik1,
  ko-topik3 and ko-hangul, whose catalog blocks had been left without the German names and goals their data already
  had (rebuilt in a commit of their own). Today's Continue card shows the part name the study app saves with the
  part opened last (`ToyboxApp.named`, `toybox-last-v1.title`); an older record gets it once from
  shared/part-names.js after the first paint. Also: shared/review.js before shared/toybox.js on the pages that draw
  with it (one drawing instead of two, the review tile and badge no longer change after the first paint); each part's
  saved data read once per drawing; sw.js no longer fetches a `?v=` file again once kept (it fetched every file
  again after every page, 1.3 MB each time, and Chromium rebuilt its code cache for shared/toybox.js every time);
  the tab bar warms only tab pages not kept yet, after load; `touch-action: manipulation` on tab links; the tab
  transition is a 120 ms crossfade of the new page over the old one (no fade-out), the groups 120 ms too (they were
  250 ms by default, and a page takes no taps during a transition), the tab bar swapped at once; the Review tab no
  longer shows the session's top bar for a moment before its overview. `?v=2026-11-13.3` for shared/app.js and
  shared/app.css, `?v=2026-11-13.4` for shared/toybox.js and the two new files, in every page that loads them. Measured in Chromium
  (Playwright, iPhone 13 profile, service worker on and every page cached, CPU slowed 4x through CDP), median of 7
  taps, from pointerdown to the first frame showing the tab's content (to the end of the transition):
  Today → Learn 213 → 155 ms (395 → 298), Learn → Review 258 → 165 ms (416 → 266), Review → Arcade 192 → 192 ms
  (474 → 352), Arcade → Me 270 → 211 ms (463 → 344), Me → Today 236 → 136 ms (401 → 282). Script run by a tab
  page: Today, Learn and Me 1.34 MB → 0.24 MB, Review 1.43 → 0.34 MB, arcade lobby 0.72 MB (unchanged: its inline
  script and the word pack it shows). Every course page, level page, tab page and a sample of study parts in de,
  en, zh-Hans, zh-Hant, ja and ko show the same text as before (408 page loads compared). Not tried on a real iPhone.
  Next if still slow: the arcade lobby (0.17 MB inline script, a 0.45 MB word pack parsed right after the first
  paint), Google Fonts (the stylesheet is applied after the first paint, so text may reflow once; not measured
  here, the lab has no outside network), per-course goal files for the level pages.

- 2026-11-13 (UTC), faster tab switches: sw.js serves pages from the device and refreshes them in the background
  (was network first; a new version now shows from the next visit), the tab bar lights the tapped tab on pointerdown
  and keeps the other tab pages cached once the service worker controls the page, and the tab transition is shorter
  (90 ms out, 180 ms in). Measured in Chromium (iPhone 13 profile): a cached tab page answers in about 5 ms and paints
  in 80-130 ms, also with 600 ms network latency. Not tried on a real iPhone. Next if still slow: split the 1.3 MB
  shared/toybox.js so tab pages do not load every course's part titles and goals.

- 2026-11-13 (UTC), app feel: bottom tab bar (Today, Learn, Review with a badge, Arcade, Me), Today as the home page,
  learn/ and me/, the Review tab at review/, a daily goal with a calm goal moment, a streak with automatic freezes,
  Continue to the part opened last, Today's challenge and stat tiles in the arcade lobby, page transitions between
  tab pages (see App shell). New: shared/app.js, shared/app.css, learn/index.html, me/index.html; changed:
  shared/toybox.js (Today, Learn, Me, the review overview, back links, streak chip, backups carry the daily record),
  shared/toybox.css, review/index.html (overview without ?course=, counting), sentences, chinese/study, hiragana,
  hangul (counting and the part opened last), arcade/index.html and arcade/i18n.js (header, challenge, stats, tab
  bar). `?v=2026-11-13.1` for shared/toybox.js, shared/toybox.css, shared/app.js, shared/app.css and arcade/i18n.js
  in every page that loads them; shared/hant.js regenerated with OpenCC 1.4.2 (unchanged: every new zh-Hans character
  and phrase was already in it). Tested in Chromium (iPhone 13 emulation and 390 x 844, also 360 x 640 and
  1280 x 800): first visit (brand line, goal choice, Start) and returning visits (install hint from the third visit on
  iPhone Safari, closed for good, never from the Home Screen); goal counting from sentences practice, Chinese
  practice, a review session and Hiragana Studio; the goal moment once a day (also converted on zh-Hant); streaks
  over simulated days with a freeze used, two freezes at most, three missed days ending it, 400-day trimming with
  the same streak and totals; backup code and file round trip with the daily record; Continue opening exactly the
  last part (and from the older toybox-recent key); the tab bar on the right pages with the right tab and badge
  (hidden courses left out) and absent in practice, review sessions, the studios, the level test and an arcade
  round; today's challenge for six dates the same in two browsers and as the rule says, its one-tap start,
  completion with +600 XP, the countdown, the fourth star; a stage and a 60-second round still play; course edit,
  level test, language and goal under Me; every tab page in de, en, zh-Hans, zh-Hant, ja and ko with no
  "undefined", no Simplified text on zh-Hant, nothing wider than the screen and no console errors; taps between
  tab pages with transitions, out to practice and plain pages and back, with and without reduced motion.

- 2026-11-12 (UTC), arcade word packs for every live word level: English A1-C2, Español A1-C2 (a new course tab),
  Français A1-C2 (C2 added with its words, 2026-11-12), JLPT N5-N1, TOPIK 1-6 and Katakana are playable (they were `soon`; HSK 7-9 stays `soon`
  until its content exists). Packs read `sentences/data/<set>.js` (`V_SENT` bumped) through its `cols`, one stage per
  word part with the part's name; the meaning shows in the UI language (German included, English or the next language
  with text otherwise, zh-Hant converted by shared/hant.js) and the pads show the words of the language taught. Twelve
  Spanish C2 proverbs longer than 32 characters are left out (they did not fit a pad at the smallest size). My review
  boxes plays mastered word and katakana parts of these sets. `noArcade` removed from English, French and Spanish in
  shared/toybox.js, so their course pages link to the arcade (`shared/toybox.js?v=` bumped in every page). Tested in
  Chromium (390 x 844 and iPhone 13 emulation, a bot playing with pointer events): every new pack's 60-second round to
  the result screen (SSS with right answers, 0 misses; three empty taps each broke the combo and cost 2.5 life without
  points), full stages to the end (Katakana 2, Spanish C2 6, and Hiragana 1, Hangul 1, HSK 2 1 as before), 1,067
  questions checked against the data (meaning in the expected language and lang tag, no wrong option sharing the
  meaning), peeks in de, en, zh-Hans, zh-Hant (no Simplified text left), ja and ko, the review boxes of all five
  non-Chinese courses with seeded items, the first-run rules card, the landscape pause on a phone, the existing Chinese
  packs (pinyin, HSK 1-6, chengyu, spoken) and the course pages' arcade links; no console errors, no "undefined",
  nothing wider than the screen.
- 2026-11-12 (UTC), French C2 words live, with French lessons and notes for the shared C2 parts: the French course is
  complete from Sounds to C2 (see the French section). Words 6 x 50 (`sentences/src/fr-c2.txt`, `fr-c2-lessons.txt`;
  `@cols fr en de zh-Hans ja ko`, `@taught fr`), a title and goal for every word part in en, de, zh-Hans, ja, ko. No word
  of fr-sounds or the A1-C1 word parts repeats, nor the key word of a C2 examples row, nor any within C2 (checked with a
  script on the sources, articles and notes in brackets ignored; check_content agrees: 0 findings for fr-c2 and en-c2,
  and the whole site still has the base commit's 292). **How it is built:** like English C2, the words are a set of
  their own (data/fr-c2.js, SENT_PARTS['fr-c2']) and the fr-c2 step lists two makeParts calls (its words, then the
  shared kinds); card keys of the shared parts are unchanged. New: `@shared c2` in fr-c2.txt lets `fr-c2-lessons.txt`
  and `fr-c2-notes.txt` explain the shared grammar and talk parts for the French course (build.py checks them against
  the parts of data/c2.js and stores them in data/fr-c2.js); the sentences app loads data/fr-c2.js after data/c2.js
  for a French C2 shared part (`OVERLAY`, only fr-c2) and adds that part's lessons and notes. The English course is
  untouched (it still loads only data/c2.js; no lesson or note for those parts). Lessons: words 3 sections each (4 for
  part 6), grammar 7 + 7, talk 4 + 4, each with a fold whose last paragraph is written for the reader's language
  (English, German, Chinese, Japanese, Korean: false friends such as pamphlet, plus-value, plan social, Euthanasie,
  Treppenwitz, Rohrkrepierer, 火中取栗, 火中の栗, パンフレット), tables of at most 3 columns, `<b>` only on French (checked:
  no CJK, English or German inside <b>); 140 notes. One shared French row (talk.2 row 12) had guillemets in the ordering
  exercise and now reads « Douillet, c'est un mot comme un autre » without them (data/c2.js `?v=` bumped). Proofread once
  (6 fixes: the dates of the bouclier fiscal in five languages, a wrong claim that le 49.3 became a verb, a table gloss of
  passer sous les fourches caudines, the German gloss of la partie civile, a German aside on the Untersuchungsrichter, a
  German word for a carrier). missing_de: nothing missing for fr-c2 (all live levels 0). DATA_V knows fr-c2 and c2
  2026-11-12.3, SENT_V knows fr-c2 (and the c2 file version), the level test's sentences data `?v=` bumped,
  shared/hant.js regenerated with OpenCC 1.4.2, shared/toybox.js and shared/hant.js `?v=` bumped everywhere except
  arcade/index.html (another session was working in arcade/; its hant.js `?v=` still needs the bump). Step description:
  rhetoric, French institutions, literature, idioms. Tested in Chromium (390 x 844, de, en, zh-Hans, zh-Hant, ja, ko):
  french/, french/c2/ (all 12 parts listed, no coming-soon note) and the home page; every C2 part (lesson with the
  expected number of sections and folds open, card deck with meaning and, for grammar and talk, the note, three practice
  answers from the data: all right); review with seeded C2 word, grammar and talk items; the level test through C2 (A1-C2
  passed); the English course's shared C2 parts load only data/c2.js and have no lesson or notes, as before; no console
  errors, nothing wider than the screen, no simplified text on zh-Hant pages.

- 2026-11-12 (UTC), French C1 written, proofread (8 fixes) and live (`french/c1/`; see the French section):
  `@cols fr en de zh-Hans ja ko`, `<b>` in lessons and notes for French only (6 bold runs around CJK grammar terms
  unwrapped before the proofread), the step's description rewritten in every UI language, DATA_V / SENT_V know fr-c1,
  the level test's sentences data `?v=` bumped, shared/hant.js regenerated with OpenCC 1.4.2, shared/toybox.js and
  shared/hant.js `?v=` bumped everywhere (the hant.js URL in shared/toybox.js too). No word card repeats one of sounds,
  A1, A2, B1 or B2, or another C1 card (checked with a script on the sources; check_content agrees: 0 findings, after
  "tu" quoted in the CJK translations of the tutoyer exchange was replaced by 你 / 말 놓다 / 敬語をやめる). missing_de:
  nothing missing for fr-c1. Fixes: a French reply that said the opposite of what it meant (ils votent moins, pas du
  tout), an ambiguous "délais de vente records" in a reading text, the English of à plus forte raison, la mer à boire
  and pas mal du tout, the German of pour ce dossier, two Chinese glosses (qui plus est no longer the same 更何况 as
  d'autant plus que; il semblerait que without a double hedge). Tested in Chromium (390 x 844, de, en, zh-Hans,
  zh-Hant, ja, ko): home, course and level pages (no coming-soon note), every part (lesson with folds open, card deck,
  practice answered from the data: 40 answers per part in English with typing and ordering, 16 in the other
  languages), review with 10 seeded C1 items, the level test through C1 (A1-C1 passed); no console errors, nothing
  wider than the screen, no simplified text on zh-Hant pages.
- 2026-11-12 (UTC), French B2 written, proofread (15 fixes) and live (`french/b2/`; see the French section):
  `@cols fr en de zh-Hans ja ko`, `<b>` in lessons and notes for French only (9 bold runs around CJK words unwrapped
  before the proofread), the step's description rewritten in every UI language, DATA_V / SENT_V know fr-b2, the level
  test's sentences data `?v=` bumped, shared/hant.js regenerated with OpenCC 1.4.2, shared/toybox.js and
  shared/hant.js `?v=` bumped everywhere. No word card repeats one of sounds, A1, A2 or B1 (checked with a script on
  the sources; check_content agrees). Fixes: two awkward Korean replies (je suis partagé, c'est un peu exagéré), an
  English number (sixteen hundred euros), a Japanese 辞める for partir, the Chinese gloss of vexé, the English and
  German glosses of à force de and l'échéance, a reading question whose answer did not fit its question word, and
  in the lessons four unclear or wrong mistake notes (audience, répétition, quoique, espérer), a German false-friend
  note (bénéfice), the PACS figure and Alsace-Moselle as the exception to la laïcité in German. Tested in Chromium
  (390 x 844, en, zh-Hans, zh-Hant, ja, ko): home, course and level pages (11 parts, no coming-soon note), every part
  (lesson with folds open, card deck, practice answered from the data: 40 answers per part in English with typing
  and ordering, 16 in the other languages), review with 10 seeded B2 items, the level test through B2 (A1, A2, B1 and
  B2 passed); no console errors, nothing wider than the screen, no simplified text on zh-Hant pages.
- 2026-11-12 (UTC), German for Chinese HSK 4 (still hidden), the HSK 1 way: a last `|de` column in
  `hsk4-words.txt` and `hsk4-examples.txt` (972 each), `|de|note de` in `hsk4-grammar.txt` (76 cards), `|A de|B de` and
  situation names in `hsk4-talk.txt` (60 exchanges, 10 situations), `hsk4-reading.txt` (6 texts, 24 questions, part
  name), the 10 hand-written HSK 4 part names, 27 goals, and `de` sections in `lessons/hsk4-grammar.js` (24) and
  `hsk4-talk.js` (10), with common mistakes written for German speakers (du; Sie for staff and interviews; Duden
  spelling; nouns with article). Proofread once (17 fixes). Node comparison against the base: every old field, row,
  part size and card key unchanged. `missing_de.py`: HSK 4 2,495 → 43 (30 part names from shared themes, 13 glosses of
  HSK 2-3 words; both fill in when themes.py and HSK 2-3 have German and HSK 4 is rebuilt).

- 2026-11-12 (UTC), German for Chinese HSK 2 and HSK 3 (still hidden), as for HSK 1: a last `de` column in
  `hsk2-*.txt` and `hsk3-*.txt` (words, examples, grammar translation and note, conversation lines and situations,
  reading part names, titles, texts and questions), German part names and goals (the typing goals reuse HSK 1's), a
  German name for every HSK 2-6 theme (NAMES, SHORT and STAGE: Grundlagen, Vertiefung, Noch mehr; HSK 4-6 not rebuilt here) and for `g-core` / `g-more`, and a `de` block for all 23 + 21 grammar and 10 + 10
  conversation lesson sections, with common mistakes written for German speakers. HSK 2 (197 words, 81 grammar
  cards, 60 exchanges, 6 texts with 24 questions) and HSK 3 (487 words, 83 grammar cards, 60 exchanges, 6 texts with
  24 questions) rebuilt; node comparison against the base: no existing field, row, part size or card key changed, only
  German added at the end of rows and as `de` keys. `missing_de.py`: HSK 2 877 → 0, HSK 3 1,494 → 0. Proofread once.
  Data, lesson, reading and goals `?v=` (chinese/study, review, placement, arcade `V_ZH`) and `shared/toybox.js?v=` bumped.
- 2026-11-12 (UTC), German for HSK 5 (still hidden), the same way as HSK 1: a last `|de` column in
  `chinese/data/src/hsk5-words.txt` (1,547 words, nouns with article), `hsk5-examples.txt` (1,547 sentences),
  `hsk5-grammar.txt` (71 translations and notes), `hsk5-talk.txt` (60 exchanges, 10 situations), `hsk5-reading.txt`
  (part name, 6 titles and translations, 24 questions), the five HSK 5 lines of `part-names.txt` and all 41 HSK 5 goals;
  `de` blocks in all 23 grammar and 10 conversation lesson sections of `chinese/study/lessons/hsk5-*.js`, with a
  „Häufige Fehler deutschsprachiger Lernender“ part in every grammar section (lieber B als A vs 与其 A 不如 B, damit at
  the start vs 以便, falls vs 万一, „erst“ = 才 in 直到 … 才, schließlich = 毕竟 only as a reason, tatsächlich vs 果然 /
  竟然, one German „nie“ for 从不 and 从没, „sondern“ = 不是 … 而是, „führen zu“ neutral but 导致 negative). Register du,
  Sie for staff, notices and business partners; Duden spelling, no regional words. Character notes needed nothing (all
  65 already had German). Node comparison against the base: every existing field, row order, part size and card key
  unchanged; only German appended. Proofread once (49 fixes). `missing_de.py` for HSK 5: 3,687 → 100; left are 68 part
  names that come from the shared themes in `themes.py` (33 word parts, the same 33 example parts and the grammar
  names `g-core`/`g-more`) and 32 grammar-option glosses from HSK 2-4 words, which fill in when those levels have
  German and HSK 5 is rebuilt.
- 2026-11-12 (UTC), German for HSK 6, the idioms step and everyday and screen Chinese (still hidden): the HSK 6
  sources, `chengyu.txt` and `spoken.txt` have the last `de` column, with German goals, part names, reading texts and
  grammar and conversation lessons written for German speakers (see **German in the Chinese course**). Node
  comparison against the base: no existing field, row, part size, row order or card key changed; HSK 1-5 rebuild byte
  for byte. `missing_de.py`: HSK 6 3,945 → 96 (76 part names made from themes.py, 20 glosses from HSK 2-5 words),
  idioms 213 → 4 (the theme-made part names), spoken 157 → 0. Proofread once (29 fixes). Data, reading, goals and
  lesson `?v=` (chinese/study, review, placement, arcade `V_ZH`) and `shared/toybox.js?v=` bumped.

- 2026-11-12 (UTC), a German position for the Chinese course, and German for pinyin and HSK 1 (still hidden): German
  sits at the end of every Chinese data row (`LI` de: 4, never French's place; see **German in the Chinese course**
  under "Completing Chinese"), the build tools (`build_level.py`, `build_reading.py`, `build_goals.py`,
  `build_word_notes.py`, `build_chengyu.py`, `build_spoken.py`, `check_examples.py`, `themes.py`) take sources with or
  without the de column, and every reader (chinese/study, review, placement, arcade, shared/tools/check_content.py,
  missing_de.py) falls back to English where German is missing. Pinyin (hints, example glosses, lessons, goals) and
  HSK 1 (294 words and examples, 48 grammar cards, 60 exchanges, 6 reading texts with 24 questions, part names, goals,
  11 grammar and 10 conversation lesson sections) and all 65 character notes have German, written for German speakers.
  Node comparison against the base: no existing field, row, part size or card key changed; HSK 2-6, chengyu and spoken
  rebuild byte for byte. `missing_de.py`: pinyin 189 → 0, HSK 1 960 → 0, character notes 65 → 0. Proofread once.

- 2026-11-12 (UTC), French B1 written, proofread (21 fixes) and live (`french/b1/`; see the French section):
  `@cols fr en de zh-Hans ja ko`, `<b>` in lessons for French only (66 bold runs around English, German or CJK words
  unwrapped before the proofread), step description in every UI language, DATA_V / SENT_V know fr-b1, the level
  test's sentences data `?v=` bumped, shared/hant.js regenerated with OpenCC 1.4.2, shared/toybox.js and
  shared/hant.js `?v=` bumped everywhere. Fixes: a Japanese translation that said "needn't" for "mustn't", a doubled
  にとって, word glosses that two cards shared (alors que / tandis que, en revanche / par contre, d'ailleurs / au
  fait, se rendre compte / s'apercevoir, le spectacle / la séance in German), 尊敬 for le respect, a German Konjunktiv
  and a Korean tense, an overclaim on the Journées du patrimoine in five languages, and zh-Hans rewordings for the
  Taiwan step (视频会议, 网上买, 电脑文件 / 这个文件). Found by the browser test and fixed: two email replies whose
  guillemets « » became separate tiles in the ordering exercise (now Commencez par Madame, Monsieur / Terminez par
  Cordialement). Tested in Chromium (390 x 844, en, zh-Hans, zh-Hant, ja, ko): home, course and level pages (11 parts,
  no coming-soon note), every part (lesson with folds open, card deck, practice answered from the data: 40 answers per
  part in English with typing and ordering, 16 in the other languages), review with 10 seeded B1 items, the level
  test through B1 (A1, A2 and B1 passed); no console errors, nothing wider than the screen, no simplified text on
  zh-Hant pages.
- 2026-11-12 (UTC), German for the French course's sounds and A1 (still hidden): `sentences/src/fr-sounds*.txt` and
  `sentences/src/fr-a1*.txt`, written before German, have a `de` column right after `en` (`@cols fr en de zh-Hans ja
  ko`; French is the taught column and stays the source), German part names, goals, notes, lesson sections and reading
  texts. Lessons are written for German speakers: the French u is the German ü and ou the German u, eu is ö, ai/ei/au/
  eau/oi are never read the German way, nasal vowels without „ng“, the r stays a consonant at the end of a syllable,
  no glottal stop before liaison, voiced and voiceless s, gender mismatches (la table / der Tisch, le soleil / die
  Sonne, no neuter), the partitive where German has no article, passé composé built like the Perfekt but with the
  participle right after the helper, être vs sein (j'ai été, j'ai couru), halb vier = trois heures et demie, jouer
  à / de. Register du (Sie where the scene is formal), Duden spelling, word glosses with their German article and the
  French gender of l' nouns as (m.) / (f.). Row order, card keys, part sizes and every other column unchanged (node
  comparison against the base). Proofread once (16 fixes). `missing_de.py`: French 878 (A1 764, sounds 114) → 0, so
  every live level outside Chinese has German; German stays switched off.
- 2026-11-12 (UTC): Japanese N1 live, the top JLPT level; the Japanese course now runs from kana to N1 (`japanese/n1/`,
  `sentences/src/ja-n1*.txt`, `@cols ja en de zh-Hans ko`): words 8 x 50 (economy, finance and industry; politics, law and
  administration; science, medicine and technology; philosophy, history and culture; literature, the arts and the media;
  society, education and the environment; abstract and formal Sino-Japanese words; verbs, adjectives, adverbs, yojijukugo
  and the set phrases of formal letters; no word of the N5-N2 word parts repeated), grammar 2 x 40 (をもって, をよそに,
  をものともせず, にひきかえ, にもまして, ならでは, ともなると, たるもの, とあれば, ないまでも, までもない, いかん, とはいえ,
  といえども, であれ, ものを, ばそれまでだ, までだ; に足る, に堪えない, を禁じ得ない, てやまない, 極まりない, が早いか, や否や,
  そばから, なり, が最後, ずにはおかない, ずじまい, んばかりに, とばかりに, きらいがある, しまつだ, the written style である / ず /
  べく / つつある, formal keigo 賜る / 拝察する / 存じ上げる / ご～申し上げる), talk 2 x 30 (formal negotiation, board meetings,
  academic discussion, press conferences; wedding and anniversary speeches, condolences at a wake, consulting and
  mediation, job and media interviews, graceful refusals), reading (6 texts of 483-582 characters: an editorial, two
  essays, an academic text, a short story and an opinion column; 24 questions on the main point, the writer's intent,
  inference, what a phrase refers to and style), lessons for every part (grammar 9 + 8 sections, talk 5 + 5, words 2-3
  each; tables of at most 3 columns, common mistakes per reader's language), notes for all 140 grammar and talk rows, a
  goal for every part. The step's description names editorials, law and economics, literature, ceremonies and formal
  keigo. Proofread once (15 fixes: 懲役 replaced by 執行猶予, since 懲役 was merged into 拘禁刑 in 2025; an overclaim on the
  verb form before が早いか in the lesson and its note; okurigana of 振るわない; an unnatural table example (症状が発症する);
  three nonsense or misleading asides in the Chinese and Korean word lessons; two Korean translations (今期 as 분기, a
  causative); a German word order (nicht sein sollen); a German noun-adjective mix; a softened claim in a note; a Korean
  aside on 解明; an odd aside on 推移). zh-Hant: checked with the real shared/hant.js over every zh-Hans text as rendered;
  multi-kanji Japanese quoted in notes is written as one reading in the source (失礼極{しつれいきわ}まりない,
  ご案内申{あんないもう}し上{あ}げます) so the whole run is a JA word; Japanese words that would convert and stand alone in
  Chinese notes and goals were reworded away (来期, 狭義, 懇親会, 着想, 抗体, 文体, 脱炭素); one gloss avoided 应用 (the Taiwan
  step makes it 應用程式). check_content.py: 0 findings. Next for Japanese: the idioms, everyday and work steps (coming soon).
  Tested in Chromium (390 x 844, en, zh-Hans, zh-Hant, ko): see the report of this step.

- 2026-11-12 (UTC), German for the Japanese course: the kana step (`sentences/src/ja-kana*.txt`) and JLPT N5
  (`sentences/src/ja-n5*.txt`) have a `de` column (`@cols ja en fr de zh-Hans ko`; French kept), German part names,
  goals, notes, lesson sections (common mistakes written for German speakers: Hepburn z is a voiced s, not German z;
  j is „dsch“, y is German j; German loanwords such as アルバイト; verb-final order, no articles, 半 = „halb“ after
  the hour) and reading texts, translated from the English and checked against the Japanese (du in lessons, Sie for
  polite Japanese, Duden spelling, nouns with article in the word parts). The kana step's readings stay Hepburn in
  every column, as in en, fr, zh-Hans and ko (Hiragana Studio keeps its own German spelling). Japanese text, every
  other column, row order and card keys unchanged. Proofread once (18 fixes). `missing_de.py`: Japanese 1,075 → 0, so
  the whole Japanese course has German; German stays switched off. Hiragana Studio's German was already complete
  (UI, 55 mnemonics and examples, readings, 30 look-alike tips).
- 2026-11-12 (UTC), English C2 words live: the English course is complete from Sounds to C2. Words 6 x 50
  (`sentences/src/en-c2.txt`, `en-c2-lessons.txt`; `@cols en de zh-Hans ja ko`): academic and formal register;
  law, politics and institutions; economics, finance and business; science, medicine and technology; literature,
  arts and criticism; idioms, phrasal verbs and nuanced expressions, each labelled with its register (formal,
  neutral, informal, British, British informal) in every column. British spelling with US notes in the lessons
  (aetiology/etiology, by-election/special election, flotation/IPO, on the cards/in the cards, a moot point UK/US).
  No word of the A1-C1 word parts repeats, nor a word of the C2 examples part. Lessons 3 sections per part (4 for
  part 6), tables of at most 3 columns, `<b>` for English only; a title and goal for every part in en, de, zh-Hans,
  ja, ko. **How it is built (the shared C2 untouched):** the rest of C2 is the set shared with the French course
  (`c2.txt`, `@taught en fr`, data/c2.js); English words have no French column, so they are a set of their own,
  built by build.py into data/en-c2.js and SENT_PARTS['en-c2']. The en-c2 catalog step lists two makeParts calls
  (words from SENT_PARTS['en-c2'], then the shared kinds from SENT_PARTS.c2). The storage and set ids stay
  `en-c2-<kind>-<n>`, so every existing card key is unchanged; a word part's key is new (`en-c2-words-N-v1`).
  The sentences app and the review read a shared set's word parts from the course's own file (`data/<lang>-<set>.js`,
  rule "word parts are never shared"); after the last word part the app goes on to grammar 1 of the shared set.
  check_content.py checks both files of a step (`sentence_files`); missing_de.py already counts en-c2. A future
  French C2 word set would work the same way (`fr-c2.txt`). Proofread once (16 fixes: Korean and Chinese glosses of
  inter alia, putative, obsolescence, palliative care and pastiche; a moot point given its US sense; a storm in a
  teacup labelled British; a German gloss of bandy about; six German lesson sentences (a wrong pronunciation aside,
  grammar, an article, an overclaim on balance, a heading, weigh in); a Korean lesson aside; and 设备 reworded to
  机器 so the Taiwan step does not turn equipment into 裝置). Content checker: 0 findings. Step description: law,
  finance, literature, idioms. Tested in Chromium (390 x 844, zh-Hans, zh-Hant, ja, ko, the level page also en):
  english/c2/ lists the 6 word parts and no coming-soon note; every word part (lesson with folds open, card deck,
  three practice answers); the shared C2 parts of English and French load data/c2.js and show the same text and
  counts as the base commit, as do french/ and french/c2/; review with seeded C2 word items; the level test
  through C2 (all six levels passed); no console errors, nothing wider than the screen, no simplified text on
  zh-Hant pages.

- 2026-11-12 (UTC), English C1 live (`english/c1/`, `sentences/src/en-c1*.txt`): words 6 x 50 (academic and professional
  language; economy, finance and law; science, health and the environment; politics, history and society; arts,
  culture and media; C1 abstract verbs, nuanced adjectives, collocations and idioms; no word of the A1-B2 word parts
  repeats, nor a word of the C2 examples part), grammar 2 x 40 (inversion after no sooner / hardly / little / under no
  circumstances / not until / only when / at no time / nor, the subjunctive after essential / recommend / request,
  were it not for / should you / had + participle, be it, far be it from me, mixed and implied conditionals with but
  for / without / otherwise / supposing / assuming / in the event of, the reporting passive (is alleged to have),
  has yet to be, nominalisation, needn't have vs didn't need to, be bound to, be to, may well, might have as a
  reproach; ellipsis and substitution with so / not / do so / one / bare to, fronting, clefts, whereby / in which case
  / all of whom / the findings of which / which is why, participle and absolute clauses, hedging (it would appear,
  seem to suggest, arguably, there is some evidence), admittedly / that said / by and large, be due to / be on the
  verge of / be set to / be poised to / was going to / future in the past), talk 2 x 30 (formal debate, negotiation,
  academic presentations and questions, persuading; tactful criticism, handling disagreement, irony and
  understatement, formal requests), reading (6 texts of 313-331 words, 24 questions on details, implication,
  attitude, purpose and tone: an opinion essay on the four-day week, a science feature on the gut microbiome, an
  ironic short story, an exhibition review, a history of London coffee houses, an interview on rewilding), lessons
  for every part (grammar 10 + 9 sections with tables of at most 3 columns and common mistakes per reader's language
  including German, talk 6 + 5, words 3 each), a note for all 140 grammar and talk rows, a goal for every part.
  Proofread once (19 fixes: six lesson claims made accurate (recommend + object + to, advocate for, what … is / are,
  leading article, notorisch, wanted to vs were going to); two lesson asides rewritten (one turned into nonsense by
  the Taiwan step's 项目 -> 專案, one Japanese aside off the point); a Chinese gloss list that the Taiwan step turned
  into 資料、資料; litotes in Chinese (曲言法); five translations (two Japanese, one German, two Chinese) and a German
  grammar slip; a hedging table whose two columns did not match; and, from the content checker, three ", then."
  replies that made each other's gap sentences and a German gloss equal to the English). Content checker: 0 findings. The step's
  description now names academic English, negotiation, law and the arts. Tested in Chromium (390 x 844, zh-Hans,
  zh-Hant, ja, ko): level and course pages, every part (lesson with folds open, card deck, three practice answers),
  review with seeded C1 items, the level test through C1; no console errors, nothing wider than the screen, no
  simplified text left on zh-Hant pages. Next for English: C2 words (the C2 grammar, talk, examples and reading are
  live from before).

- 2026-11-12 (UTC), German for the Korean course: the Hangul step's batchim part and TOPIK 1-3 have a `de` column
  (`@cols ko en fr de zh-Hans ja`; French kept), German part names, goals, notes, lesson sections (with common mistakes
  written for German speakers) and reading texts, translated from the English and checked against the Korean (informal
  du, Duden spelling, nouns with article in the word parts). Every existing column, row and card key is unchanged.
  Proofread once (27 fixes). `missing_de.py`: Korean 2,326 → 0, so the whole Korean course has German; German stays
  switched off. Hangul Studio's German was already complete.
- 2026-11-12 (UTC), German for English sounds, A1 and C2 (still hidden): the three levels written before German now
  have a `de` column right after `fr` (French kept) and German part names, goals, lessons (with comparisons and
  typical mistakes for German speakers: th, w and v, s and z, -tion, half past = halb + next hour, become/bekommen,
  word order, the article with jobs), notes and reading texts; C2 is shared with the French course, so French C2 has
  German too. Register du (Sie where the scene is formal), Duden spelling, word glosses with their article, grammar
  terms as in A2 (present simple, present continuous, past simple). Card keys, order and every other column
  unchanged (node comparison against the base). Proofread once (20 fixes). `missing_de.py`: English 874 and C2 300
  before, 0 after; it no longer counts a goal's example (`ex`, in the languages taught) as missing German.
- 2026-11-12 (UTC): Japanese N2 live (`japanese/n2/`, `sentences/src/ja-n2*.txt`, `@cols ja en de zh-Hans ko`): words 8 x 50
  (business and economics; politics, law and society; science, technology and the environment; health, medicine and
  welfare; education and culture; media and communication; abstract nouns and Sino-Japanese words; N2 verbs, adjectives,
  adverbs, sound words and set phrases; no N5-N3 word repeated), grammar 2 x 40 (にかかわらず/にもかかわらず, にしては/わりに,
  ものの, にしろ/にせよ, ばかりか/ばかりでなく, 上で/上は, 以上(は), からには, おかげで/せいで, につれて/に伴って, にわたって,
  をめぐって, に基づいて, に沿って, をきっかけに; ことだ/ことはない, ものだ/ものではない, わけにはいかない, ざるを得ない,
  かねない/かねる, っこない, ようがない, がたい, ずにはいられない, てならない, 次第, とたん, かと思うと, ばかりに, だけあって,
  business keigo お～いたす, でございます, ていただけますか), talk 2 x 30 (meetings and negotiation, client calls, emails read
  aloud, complaints, job interviews; presentations, office counters (immigration, job centre, day care, tax, bank, city
  office, counselling), the news and social issues, polite disagreement), reading (6 texts of 385-421 characters: a company
  notice, a news article, an explanatory text, three essays or columns; 24 questions with main-idea, intent and
  inference questions), lessons for every part (grammar 9 + 8 sections, talk 5 + 5, words 2 each; tables of at most 3
  columns, common mistakes per reader's language), notes for all 140 grammar and talk rows, a goal for every part. The
  step's description names business, society, science, media and keigo at work. Proofread once (11 fixes); 6 zh-Hans
  rewordings for the zh-Hant step, checked with the real shared/hant.js over every zh-Hans text: a Japanese phrase that
  only phrase-level conversion would change (注文 -> 註文) is not protected by JA_WORDS, which lists only words whose
  characters convert, so such words stay out of the Chinese notes or sit in a lesson `<b>`; company names and counted
  nouns in notes are written as one reading in the source (緑商会{みどりしょうかい}, 写真一枚{しゃしんいちまい}) so the whole run is a
  JA word. check_content.py: 0 findings. sentences/tools/golive.py now replaces any `soon: [...]` list of the step
  (Japanese steps list 'kanji'). To fix in N5, N4 and N3 (not touched here): their Chinese lessons put the heading
  `<b>中文母语者的常见错误。</b>` in bold, which takes lang="ja" in the Japanese course and stays Simplified on 中文（繁體）
  pages; N2 writes it without `<b>`. Also seen, not N2-specific (N3 the same): the review app shows reading questions
  of the Japanese course with raw tile spaces and 漢字{かな} (review/index.html does not run the `ja` helpers on them).
  Tested in Chromium (390 x 844, en, zh-Hans, zh-Hant, ko): course and level pages, every part (lesson with folds open,
  card deck, practice; in English 40 answers per word part with typing accepted every time, and the grammar, talk and
  reading parts), review with 18 seeded N2 items, the level test through N2; Japanese text the same on zh-Hans and
  zh-Hant pages; no console errors, nothing wider than the screen. Next for Japanese: N1.

- 2026-11-12 (UTC), English B2 live (`english/b2/`, `sentences/src/en-b2*.txt`): words 6 x 50 (business, work and money;
  science, technology and the environment; politics, law and society; media, arts and culture; psychology, health and
  relationships; B2 abstract verbs, collocations, phrasal verbs and connectors; no word of the A1-B1 word parts repeats),
  grammar 2 x 40 (narrative tenses, future continuous and perfect, third and mixed conditionals, wish / if only / would
  rather, the passive in every tense, it is said that / he is thought to, have / get something done; reported speech
  with reporting verbs, relative clauses with prepositions and reduced relatives, must / can't / might / should /
  needn't have, participle clauses, inversion, clefts, stop / remember / try + to or -ing, whereas / nevertheless /
  provided that / even if), talk 2 x 30 (debates, negotiating, job interviews, formal complaints; presentations,
  disagreeing politely, news, speculating), reading (6 texts of 285-320 words, 24 questions on details, implication,
  attitude and purpose: opinion column, science report, short story, interview, letter to the editor, book review),
  lessons for every part (grammar 10 + 10 sections with tables of at most 3 columns and common mistakes per reader's
  language including German, talk 5 + 5, words 3 each), a note for all 140 grammar and talk rows, a goal for every part.
  Proofread once (12 fixes), then 2 zh-Hans rewordings for Taiwan conversion (信息, 联系). Content checker: 0 findings.
  In lessons and notes, `<b>` holds only English: the app gives `<b>` the taught language's lang, so Chinese inside it
  is not converted to zh-Hant (en-b1-lessons.txt still has 21 such `<b>` with Chinese inside; to fix). The step's
  description now names debate, business, science and society. Next for English: C1.
- 2026-11-12 (UTC): Japanese N3 live (`japanese/n3/`, `sentences/src/ja-n3*.txt`, `@cols ja en de zh-Hans ko`): words 8 x 50
  (work and business; society and news; nature, weather and the environment; health and the body; feelings and
  personality; daily life and housing; travel, culture and leisure; verbs, adjectives, adverbs and set phrases; no N5 or
  N4 word repeated), grammar 2 x 40 (ようにする/ようになる, ことにする/ことになる, ばかり, ところ, はず, わけ/わけではない,
  べき, ながら(も), ついでに, うちに, 最中に; によって/によると, として, について/に対して/にとって, っぽい/がち/気味,
  さえ…ば, ても/としても, とか/やら, the passive-causative, honorific and humble verbs, させていただく), talk 2 x 30
  (meetings, requests and refusals at work, business phone calls, complaints and apologies; the city office and the bank,
  advice, making and changing plans, small talk with neighbours), reading (6 texts of 256-361 characters, 24 questions,
  the last of each a main-idea or inference question), lessons for every part (grammar 9 + 10 sections with tables of at
  most 3 columns and common mistakes per reader's language, talk 5 + 5, words 3 each), notes for all 140 grammar and talk
  rows, a goal for every part. Japanese in the Chinese lessons is wrapped in <b> (lang="ja"), purely Japanese table cells
  included; notes keep Japanese next to kana so the converter leaves it. Proofread once (18 fixes). check_content.py: 16
  gap cards where the translation shown decides (short replies after はい, as in N4), no other findings.
  Next for Japanese: N2.

- 2026-11-12 (UTC), latest: Chinese HSK 6 example sentences live: `chinese/data/src/hsk6-examples.txt` (1,684, one per
  word; names 王小月 and 李明 only), built into chinese/hsk6/data.js with 40 examples parts (same sizes and names as the
  word parts), no longer coming soon; checks and proofread as in "Completing Chinese" item 2; check_content.py on
  zh-hsk6 leaves only two word-list findings (讲解/解说 share a ja and ko gloss in words-22). Chinese data.js and
  shared/toybox.js `?v=` bumped; shared/hant.js regenerated with no change. Tested in Chromium (390 x 844; en, ja, ko):
  chinese/hsk6/ lists 40 examples parts and no coming-soon note, every part opens (card deck gap sentence, practice
  fill-in and word order), the words list shows each example (49 of 49 in words-1), the review asks a seeded examples
  item; no console errors. Next for Chinese: HSK 5 examples (being written in parallel).
- 2026-11-12 (UTC): Korean TOPIK 6 live, the last TOPIK level (see the Korean section): words, grammar, conversation,
  reading, notes and lessons; a separate proofread pass (16 fixes: a reading option that could also be right, a poem
  wrongly cited for -리라, a Chinese typo, an escaped ampersand, a -거늘 example and its note completed, Chinese glosses
  of 아전인수 and 조삼모사 (whose modern Chinese meaning differs), 한술 더 뜨다 given its negative sense, an overclaim on
  Korea's birth rate, a level claim on 기후 변화, two talk cards whose gap options fitted each other, a Latin word in a
  Japanese column, Chinese rewordings so the Taiwan step does not turn 保存 or 联系 into the computer or contact sense);
  check_content.py: 0 findings. Built with golive.py (`korean/topik6/` from topik5, step linked with a new description),
  sentences/ and review/ data versions, shared/hant.js regenerated, shared/toybox.js and shared/hant.js `?v=` bumped.
  Tested in Chromium (390 x 844, en, zh-Hans, zh-Hant, ja): level and course pages, every part (lesson with folds open,
  card deck, practice answered with its note), review with seeded TOPIK 6 items, the level test through TOPIK 6; no
  console errors, nothing wider than the screen, no unconverted zh-Hant text.
- 2026-11-12 (UTC), French A2 written, proofread (10 fixes) and live (`french/a2/`; see the French section): German
  column in place of French, step description "the past, travel, health, work", sentences/ and review/ data versions,
  shared/hant.js regenerated, shared/toybox.js and shared/hant.js `?v=` bumped. Tested in Chromium (390 x 844, en,
  zh-Hans, zh-Hant, ja, ko): level and course pages, every part (lesson with folds open, card deck, practice answered
  from the data up to ordering and typing), review with seeded A2 items, the level test through A2.
- 2026-11-12 (UTC): Japanese N4 live (`japanese/n4/`, `sentences/src/ja-n4*.txt`): words 8 parts (406, no N5 word repeated),
  grammar 2 x 40, talk 2 x 30, reading 6 texts / 24 questions, lessons for every part (grammar 9 + 10 sections, talk
  6 + 6, words 3-4), notes for all 140 grammar and talk rows. First level written with German in place of French
  (`@cols ja en de zh-Hans ko`). Proofread pass done. Japanese inside the Chinese lessons is wrapped in <b> (lang="ja")
  where zh-Hant conversion would change it. This replaces the Japanese N4 draft on `claude/pensive-mendel-rslwwy`.
  Next for Japanese: N3.
- 2026-11-12 (UTC), English B1 live (`english/b1/`, `sentences/src/en-b1*.txt`): words 6 x 50 (work and careers; media,
  technology and the internet; society and the environment; culture, arts and free time; health, feelings and
  relationships; B1 verbs, phrasal verbs and linking words; no word of the A1 or A2 word parts repeats), grammar 2 x 40
  (present perfect continuous, past perfect, used to / would / be used to, zero and first conditional with unless and
  as soon as, second conditional, wish + past, too / enough, so / such; passive in the present, past and present
  perfect, reported statements, commands and questions, defining and non-defining relative clauses with who / which /
  that / where / whose, must / might / may / could / can't for deduction, -ing or to after a verb, phrasal verbs and
  where the pronoun goes, although / despite / however / in order to), talk 2 x 30 (opinions, agreeing and disagreeing,
  complaints and refunds, the doctor's, travel problems; meetings, emails, telling a story, feelings and wishes,
  suggestions), reading (6 texts of 206-222 words, 24 questions with an inference question per text: opinion column,
  short story, work email, local news, series review, advice column), lessons for every part (grammar 8 and 9 sections
  with tables and common mistakes per reader's language, talk 5 each, words 3 each), a note for every grammar and talk
  row, a goal for every part; `@cols en de zh-Hans ja ko`. Proofread once (16 fixes) before going live. The step's
  description now names opinions, work, media and feelings.

- 2026-11-12 (UTC), Spanish C2 written, proofread (7 fixes) and live (`spanish/c2/`; see the Spanish section): the
  Spanish course now runs from Sounds to C2. Step description: law, literature, regional Spanish, idioms. Tested in
  Chromium (390 x 844, en, zh-Hans, zh-Hant, ja, ko): level and course pages, every part (lesson, cards, practice),
  review with seeded C2 items, the level test through C2, no console errors.
- 2026-11-12 (UTC), Spanish C1 written, proofread (12 fixes) and live (`spanish/c1/`; see the Spanish section). Tested
  in Chromium (390 x 844, en, zh-Hans, zh-Hant, ja, ko): level and course pages, every part (lesson, cards, practice),
  review with seeded C1 items, the level test through C1, no console errors. Next for Spanish: C2.
- 2026-11-11 (UTC), English A2 live (`english/a2/`, `sentences/src/en-a2*.txt`): words 6 x 50 (travel and transport;
  health and the body; shopping, money and services; work and school; home, town and nature; useful verbs, adjectives
  and linking words; no word of the A1 word parts repeats), grammar 2 x 40 (past simple regular and irregular, past
  continuous with when/while, present perfect with ever/never/just/already/yet, present perfect or past simple,
  countable and uncountable with some/any/much/many/a lot of/a few/a little; going to, will, present continuous for
  arrangements, comparatives and superlatives, can/could, must/have to/mustn't/don't have to, should, adverbs of
  frequency, first conditional, -ing or to after a verb), talk 2 x 30 (directions, delays and lost luggage, the
  doctor's, shopping and returns; invitations, plans, phone calls, work, small talk), reading (6 texts of 135-157
  words, 24 questions: travel story, email, notice, blog post, advice article, complaint), lessons for every part
  (grammar 10 sections each with tables and common mistakes per reader's language, talk 5 and 6, words 3 each), a note
  for every grammar and talk row, a goal for every part. It is the first level with German instead of French:
  `@cols en de zh-Hans ja ko`, `@names en de zh-Hans ja ko`; titles, goals, lessons and notes in de, zh-Hans, ja, ko
  (sentences/tools/build.py now knows the name "German"). Proofread once (10 fixes) before going live.
- 2026-11-11 (UTC), last: Spanish B2 written (German column in place of French), proofread (16 fixes) and live
  (`spanish/b2/`). Next for Spanish: C1.
- 2026-11-12 (UTC), TOPIK 5 live: words, grammar, conversation, reading, notes and lessons written (German column);
  a separate proofread pass (10 fixes: -(으)ㄴ바 and -는바 written together as connective endings per the
  표준국어대사전 in two grammar rows, their notes, the lesson and the goals; a Japanese translation (関の山), a Chinese
  translation, a lesson claim on spacing 빅데이터, a Chinese gloss of 민원); built with golive.py (`korean/topik5/` from
  topik4, step linked with a new description in every UI language), sentences/ and review/ data versions, shared/hant.js
  regenerated (four TOPIK 5 Taiwan entries in `TW_WORDS`: 个人信息, 虚假信息, 大数据, 分别保存; a few zh-Hans words chosen so
  the Taiwan step reads right), shared/toybox.js and shared/hant.js `?v=` bumped. Tested in Chromium (390 x 844, en,
  zh-Hans, zh-Hant, ja): level and course pages, every part (lesson with folds open, card deck, practice answered with
  its note), review with seeded TOPIK 5 items, the level test through TOPIK 5; no console errors, nothing wider than
  the screen. Next for Korean: TOPIK 6.
- 2026-11-11 (UTC), TOPIK 4 live: written with German in place of French (sentences/tools/build.py names the `de`
  column), words, grammar, conversation, reading, notes and lessons; a separate proofread pass (15 fixes: lesson
  claims on -는 한 and on 탓에 at level 3, 잊혀지다 called a double passive rather than non-standard, 행정복지센터
  spacing, a -냬요 example, a reading sentence, a German translation, two unhelpful asides in lessons); built with
  golive.py (`korean/topik4/` from topik3, step linked with a new description in every UI language), sentences/
  and review/ data versions, shared/hant.js regenerated, shared/toybox.js and shared/hant.js `?v=` bumped. Tested in
  Chromium (390 x 844, en, zh-Hans, zh-Hant, ja): level page, every part (lesson, cards, practice), review with seeded
  TOPIK 4 items, the level test through TOPIK 4; no console errors. Next for Korean: TOPIK 5.
- 2026-11-11 (UTC), later still: Spanish B1 proofread (12 fixes) and live (`spanish/b1/`). Next for Spanish: B2.
- 2026-11-11 (UTC), TOPIK 3 live: lessons for words.1-6 written (3-4 sections each, with verb and particle tables);
  a separate proofread pass over words, grammar, conversation, reading, notes and lessons (16 fixes: translations,
  표준국어대사전 spacing 쓰레기봉투 and 전해, and grammar claims in notes on 낫다, -는 대로 vs -자마자, 읽히다, -(으)ㄴ데);
  built with the catalog, `korean/topik3/` copied from topik2, step linked with a new description, sentences/ and
  review/ data versions, shared/toybox.js and shared/hant.js `?v=` bumped, hant.js regenerated. Tested in Chromium
  (390 x 844, en, zh-Hans, zh-Hant, ja): course and level pages, every part (lesson, cards, practice), review with
  seeded TOPIK 3 items, the level test up to TOPIK 3. Next for Korean: TOPIK 4. The arcade still lists TOPIK 1-6 as
  coming soon (no Korean TOPIK word packs yet).

- 2026-11-11 (UTC), latest: Chinese HSK 4 finished and live: `chinese/study/lessons/hsk4-grammar.js` (every pattern in
  one section; 12 + 12 sections; en, fr, ja, ko; tables under the fold, common mistakes per language),
  `hsk4-talk.js` (one section per situation, 5 + 5), `chinese/data/src/hsk4-reading.txt` (6 texts of 158-188
  characters, HSK 1-4 words, 24 questions with a main-idea and an inference question per text), the
  `zh-hsk4 reading 1` goal line; proofread once by the writer, not yet by native speakers. Next: HSK 5, then 6.
- 2026-11-11 (UTC), later: the owner asked to pause Spanish and Korean and finish Chinese first.
  - On main, not linked yet: `sentences/src/es-b1-notes.txt` (all 140 notes, so Spanish B1 is complete and only
    needs its proofread and go-live); the B1 and TOPIK 3 drafts (TOPIK 3 still lacks lessons for words.1-6).
  - Chinese HSK 5 complete and live: `chinese/study/lessons/hsk5-grammar.js` (23 sections, the cut-off draft repaired),
    `hsk5-talk.js` (10 sections, one per situation), `chinese/data/src/hsk5-reading.txt` (6 texts of 208-223
    characters, main-idea and inference questions), proofread once, reading goal in part-goals.txt.
  - Chinese HSK 6 complete and live: `chinese/study/lessons/hsk6-grammar.js` (11 + 12 sections, every pattern in
    one section; en, fr, ja, ko; tables of at most 3 columns under the fold; common mistakes per reader's language;
    the few words above HSK 6 in explanations are labelled HSK 7–9), `hsk6-talk.js` (10 sections, one per situation,
    with hedged usage and culture notes), `chinese/data/src/hsk6-reading.txt` (6 texts of 253-269 characters in
    HSK 1-6 words: working from home, an old street, sleeping badly, Peking opera, a product recall, a grandmother
    with a smartphone; questions for the details, main idea, inference and attitude), the `zh-hsk6 reading 1` goal
    line; bold examples checked word by word against the HSK 1-6 lists; proofread once by the writer, not yet by
    native speakers. HSK 1-6 lessons and reading are now all live.
  - Tools: `chinese/tools/build_reading.py <N> --no-catalog` checks a reading draft without touching
    shared/toybox.js; `sentences/tools/golive.py <level> <step id> <folder> <previous folder>` takes a sentences
    level live (build with catalog, copy the previous level page, link the step), e.g.
    `python3 sentences/tools/golive.py es-b1 es-b1 spanish/b1 spanish/a2`; then bump `shared/toybox.js?v=` everywhere.
  - Example sentences for HSK 2-6 are being written in chunks of about 240 words: `chinese/data/src/hsk<N>-examples.<k>.txt`
    (HSK 2-4: done, joined into hsk2-, hsk3- and hsk4-examples.txt; HSK 5: done, joined into hsk5-examples.txt; HSK 6: done, joined into hsk6-examples.txt). Check a chunk with `python3 chinese/tools/check_examples.py <N> <file>
    <first> <last>`; when a level's chunks are all complete, join them in order (with the hsk1-examples.txt header)
    into `hsk<N>-examples.txt`, run `python3 chinese/tools/build_level.py <N> <parts>` (it adds the examples parts to
    the catalog), bump data.js / toybox.js `?v=`, test, commit. Then delete the chunk files.
  - After Chinese HSK 4-6: resume Spanish (B2-C2; B1 is live)
    and Korean (TOPIK 3 word lessons, proofread, go live, TOPIK 4-6).

### Drafts saved 2026-11-12 (UTC)

Work stopped mid-way (usage limit) and saved, not linked and not proofread, on branch `claude/pensive-mendel-rslwwy`
(one commit on top of main): Spanish C1 (superseded: C1 is live), English B1
(superseded: B1 is live), Japanese N4 (superseded: N4 is live), TOPIK 5
(superseded: TOPIK 5 is live). (Its HSK 3 example chunk and build_level.py fix are superseded:
HSK 3 examples are live and build_level.py drops an empty `soon: []`.) Get them with
`git fetch origin claude/pensive-mendel-rslwwy && git checkout origin/claude/pensive-mendel-rslwwy -- <paths>`, finish
each level as in the handoff below (complete, proofread, go live with golive.py, rebuild shared/hant.js, bump `?v=`).
Lesson bold text: shared/study.js `paras` gives a `<b>` the taught language's `lang` unless it is only Chinese characters in a
course that does not teach Chinese or Japanese (then it is the reader's own gloss and converts on 中文（繁體） pages).

Live so far: Spanish to C2 (complete), English to C2 (complete), French to C2 (complete), Japanese to N1 (complete), Korean to TOPIK 6 (complete), Chinese HSK 1-6 (lessons, reading; examples HSK 1-6).

### Language plan (2026-11-11, UTC): what earns the most

Chosen by where learners spend on apps (Sensor Tower 2025: United States, China, Japan, Korea, then the United
Kingdom, Germany, Taiwan, France) and what they learn there (Duolingo Language Report 2024). Competition is not a
factor.
- **UI languages:** English, 中文（简体）, 中文（繁體）, 日本語, 한국어 now. French was taken out of every picker (its texts
  and columns stay, unused; a saved or browser French falls back to English).
  - **中文（繁體） (zh-Hant, Taiwan and Hong Kong): live 2026-11-11.** It has no texts of its own: every page reads the
    zh-Hans texts and data, sets `<html lang="zh-Hant">`, and shared/hant.js converts the page's text nodes and
    aria-label/title/placeholder/alt attributes whose nearest `[lang]` is zh-Hant (a MutationObserver; switching back
    restores the zh-Hans text). The conversion is OpenCC 1.4.2 s2tw (Taiwan standard characters, words left as they
    are, so it reads naturally in Hong Kong too); shared/hant.js keeps only the mappings the site's zh-Hans text needs
    (about 770 characters and 250 phrases, then about 100 Taiwan words: 19 KB) and matches OpenCC on every scanned text. Pages load it only when
    the page language is zh-Hant (the page stays hidden until it has loaded). Taught text carries its own lang (ja,
    zh-CN, ko, es, en, fr) and is never converted, nor is anything inside `translate="no"`; Japanese kanji words quoted
    in the Chinese notes (学生です) stay as written when they sit next to kana. Detection: zh-TW, zh-HK, zh-MO and
    zh-Hant browsers get zh-Hant, other zh get zh-Hans; the choice is saved as `zh-Hant` under `toybox-lang`. The
    Chinese course (chinese/study, review and placement for Chinese) offers neither Chinese script.
    **When zh-Hans text changes** (UI i18n files, shared/*.js, sentences/data, part titles): in a scratch folder
    outside the repo `npm pack opencc@1.4.2 && tar xzf opencc-1.4.2.tgz`, then from the repo root
    `python3 shared/tools/build_hant.py <scratch>/package/data/dictionary` and bump `shared/hant.js?v=` where it is
    loaded (shared/toybox.js, sentences/, review/, hangul/, hiragana/, arcade/, placement/, privacy/). A new page with
    a picker copies the `loadHant` lines of one of those pages.
    **Taiwan words (2026-11-11):** s2tw converts characters only, so after it shared/hant.js replaces mainland words
    with Taiwan usage, from a short table in shared/tools/build_hant.py (`TW_WORDS`, 105 entries; zh-Hans stays as
    it is). Where OpenCC's own Taiwan phrase data (TWPhrases, used by its s2twp) has the word, its value is taken:
    出租车 計程車, 软件 軟體, 屏幕 螢幕, 网络 網路, 视频 影片, 设置 設定, 鼠标 滑鼠, 默认 預設, 打印 列印 (打印机 印表機),
    互联网 網際網路, 人工智能 人工智慧, 笔记本电脑 筆記型電腦, 演示文稿 簡報, 意大利 義大利, 文件夹 資料夾, 服务器 伺服器,
    用户(名) 使用者(名稱), 博客 部落格, 咖喱 咖哩, 在线 線上, 塑料 塑膠, 奶酪 乳酪, 字符 字元, 字体 字型, 存储 儲存,
    搜索 搜尋, 加载 載入, 登录 登入, 发送 傳送, 短信 簡訊, 粘贴 貼上, 缓存 快取, 链接 連結, 点击 點選, 复印 影印,
    全角 全形, 信号 訊號, 设备 裝置, 项目 專案, 元音 母音, 辅音 子音, 保存 儲存, 添加 新增, 数据 資料, 信息 資訊
    (确认信息 確認訊息), 联系 聯絡 (之间的联系 and 联系在一起 keep 聯繫). Our own: 公交(车) 公車, 打车 搭計程車,
    土豆 馬鈴薯, 西红柿 番茄, 质量 品質, 空调 冷氣, 外卖 外送, 大巴 客運, 服务员 服務生, 方便面 泡麵, 扑热息痛 乙醯胺酚,
    智能手机 智慧型手機, 连字符 連字號, 发布 發布, 远程办公 遠距辦公, 访问 造訪, 应用 應用程式, 网上 網路 (在网上
    在網路上), 充值 加值, 换乘 轉乘, 便利店 便利商店, 读卡器 讀卡機, 工资 薪資 (领/发工资 領/發薪水), 账单/结账/账户 帳;
    消息 訊息 and 文件 檔案 only in the phrases where they mean a message or a computer file (发消息 傳訊息, 备份文件
    備份檔案...), since elsewhere they mean news or a paper document. 手机 and 下载 need only characters (手機, 下載).
    Left out after checking every context: 地铁 (the texts are about Seoul, Paris, London and Madrid, where Taiwan
    also says 地鐵; 捷運 is for its own systems), 自行车 (自行車道, 公共自行車 are Taiwan terms), 前缀/后缀, 菜单, 支持,
    打开, 对象, 扩展, 数字, 连接, 类型, 社区, 程序, 窗口, 查看, 地址, 声明, 水平, 卫生间, 快递 (right or usual in Taiwan
    as they are). **To add a word:** add `'<zh-Hans word>': None` (TWPhrases value) or `'<word>': '<Taiwan word>'` to
    `TW_WORDS`, run the build with `--contexts` and read every listed context (add a longer key for a context that
    needs another word, or a key equal to its value to keep it), then bump `shared/hant.js?v=`. The build warns
    when an entry is unused or a key is split by the conversion. Kanji words of the Japanese course (JA_WORDS) that
    only the Taiwan step would change are kept next to kana like the others.
    Still to do: a read-through by a Taiwan reader (verbs like 坐 vs 搭 are left as they are). A few Japanese words in the Japanese course's Chinese notes that are not next to kana
    (学生 读 がくせい, 一万 读 いちまん) are converted; wrapping them in `<b>` in the notes would keep them. A separate Hong
    Kong version (zh-Hant-HK, s2hk) only if Hong Kong users grow.
  To add next:
  1. **Deutsch (de):** the UI strings first, then the content translations level by level. New sentence levels
     write a `de` column in place of `fr` (`@cols <taught> en de zh-Hans ja ko`; the app reads columns by name).
     The Chinese data reads meanings by position: German got its own position on 2026-11-12 (`LI = { en: 0, fr: 1,
     ja: 2, ko: 3, de: 4 }`, never French's), stored at the END of each data row, so data without German keeps its
     exact shape; see **German in the Chinese course** under "Completing Chinese". Until a level has German, the
     page shows English for it.
     **UI prepared 2026-11-11, not shown yet.** Every UI text has German (du, Duden spelling): shared/toybox.js
     (TEXT, the catalog's course and step names, descriptions and lesson topics), shared/study.js, shared/review.js,
     the i18n.js of sentences/, chinese/study/, review/, hangul/, hiragana/, arcade/ and placement/, and a German
     section in privacy/. Hangul Studio and Hiragana Studio have German mnemonics, example meanings, look-alike tips
     and readings in German spelling (ㅅ ss, ㅈ tsch/dsch, ㅐ ä, ㅡ ü (flach); し schi, ち tschi, や ja, わ ua).
     Content that has no German shows English (sentence columns, Chinese meanings by position, notes, lessons,
     goals, part titles, reading texts); the English course, which has no English column, shows its first other
     language (French) for sentences, notes and lessons (its part titles and goals have English), and the lang
     attribute of a translation names the language actually shown.
     **The switch (German on since 2026-11-12, UTC):** German sits first in every language list. A language can be
     hidden again with `hidden: true` on its entry in shared/toybox.js (LANGS) and in sentences/, chinese/study/,
     review/, hangul/, hiragana/ and arcade/ i18n.js, its id in `hidden` in placement/i18n.js and `data-hidden` on
     its option in privacy/index.html (all at once, then bump `?v=`). Shown, the order is Deutsch, English, 中文（简体）, 中文（繁體）, 日本語, 한국어; English stays the default (pages that fall
     back to the first language pick English, or 中文（简体） in the English course, never Deutsch). Every live level has its German
     content since 2026-11-12 (missing_de.py lists only unused old sets); German was turned on the same day.
     **German still missing** (`python3 shared/tools/missing_de.py`, per level; `--total` per course): texts of
     the live levels without German on 2026-11-11, counting a sentence, word or reading question row once, and every
     conversation line, note, lesson section, goal (why and can), part title and reading text once:
     Chinese 0 on 2026-11-12 (was 12,868: HSK 2 877, HSK 3 1,494, HSK 4 2,495, HSK 5 3,687, HSK 6 3,945, chengyu 213,
     spoken 157; pinyin, HSK 1 and character notes done first), Spanish 0, Korean 0,
     English 0, Japanese 0 and French 0 (their older levels, and
     the C2 file shared by English and French, got German on 2026-11-12; French columns kept; French sounds and A1 had
     878: A1 764, sounds 114); levels from English A2, Spanish B2, TOPIK 4 and Japanese N4 on were written with German. Chinese counts
     every meaning, translation, note, hint and gloss whose German position is missing or empty (`ZH_DE_AT` in
     missing_de.py), so its numbers are higher than the old count of 8,867, which counted rows rather than texts.
- **Courses, by value:** English, Spanish, Japanese, Korean, French, Chinese (all kept). After the drafts in progress
  (Spanish B1, TOPIK 3, HSK 4), the next levels go in that order: English A2 and up, Spanish B2 and up, Japanese N4
  and up, Korean TOPIK 4 and up, French A2 and up, then the rest of Chinese.

### Handoff (2026-11-11, UTC): Spanish, Korean and Chinese to the top level

The owner asked to finish Spanish, Korean and Chinese to the end. Work was paused on purpose; nothing unfinished is on
main. Status table above is partly stale: Spanish A2, TOPIK 2 and HSK 3 lessons and reading are live.

**Drafts on branch `claude/pensive-mendel-rslwwy`** (one commit on top of main; not linked, not proofread). Get them with
`git fetch origin claude/pensive-mendel-rslwwy && git checkout origin/claude/pensive-mendel-rslwwy -- sentences/src sentences/data`.
- Spanish B1 (now live, see the Spanish section) (`sentences/src/es-b1*.txt`): words 6 x 50, grammar 2 x 40, talk 2 x 30, reading (6 texts, 24 questions),
  lessons for every part; builds. Missing: `es-b1-notes.txt` (a note for each of the 140 grammar and talk rows, as in
  `es-a2-notes.txt`).
- Korean TOPIK 3: done and live 2026-11-11 (word lessons written, proofread, `korean/topik3/`).
- Chinese HSK 4 lessons and reading: live (2026-11-11).

**To finish a sentences level** (Spanish, Korean): complete the missing file; check with
`python3 sentences/tools/build.py <level> --no-catalog`; a separate proofread pass (fix in place, report the count);
then build without `--no-catalog` (writes the catalog blocks: sizes in shared/toybox.js, names in shared/part-names.js,
goals in shared/part-goals.js), copy the previous level page (`spanish/a2/` -> `spanish/b1/`, `korean/topik2/` ->
`korean/topik3/`) and adjust it, in shared/toybox.js replace the level's `soon` with `href` and
`parts: makeParts('sentences/', '<level>', SENT_SIZES['<level>'])` as for es-a2 / ko-topik2 (`sentences/tools/golive.py`
does both), bump `shared/toybox.js?v=`, `shared/part-names.js?v=` and `shared/part-goals.js?v=` in every page that loads them, test the level page and a few parts (lesson, list, practice), update this file,
commit and push to main.

**To finish a Chinese level** (HSK 4, 5, 6): write `chinese/study/lessons/hsk<N>-grammar.js` and `hsk<N>-talk.js`
(format and the coverage check as in hsk3: every pattern / exchange in exactly one section; en, fr, ja, ko; tables under
`---`; common mistakes) and `chinese/data/src/hsk<N>-reading.txt` (6 texts, 4 questions each, HSK 1-N words only,
`python3 chinese/tools/build_reading.py <N>`); proofread pass; then add `'hsk<N>'` to `GRAMMAR_LESSONS` and
`TALK_LESSONS` in chinese/study/index.html and bump its lessons / reading `?v=`; in shared/toybox.js drop `'reading'`
from the level's `soon` and add `reading: [24]` to its parts; a `zh-hsk<N> reading 1` line in
`chinese/data/src/part-goals.txt`, then `python3 chinese/tools/build_goals.py` and bump `goals.js?v=`; bump
`shared/toybox.js?v=` everywhere; test; commit and push.

**Queue after that**, each level modelled on the one before, no word overlap with lower levels:
- Spanish B2, C1, C2 (CEFR; Spain's Spanish with Latin American notes).
- Korean: the TOPIK levels are complete (TOPIK 6 live 2026-11-12); next, if wanted, the Korean idioms and everyday steps.
- Chinese: example sentences for HSK 1-6 are done; later HSK 7-9.
- Paused for the other courses: French A1 proofread (the French CEFR levels are complete to C2; the Japanese JLPT levels are complete).

Level briefs used so far (B1 and TOPIK 3 drafts followed them): words 6 parts of about 50 on the level's themes;
grammar 2 x 40 on the level's official points; talk 2 x 30 on everyday and work situations; reading 6 texts with 4
questions each (main idea and inference from B1 / TOPIK 3); lessons for every part (grammar 8-10 sections with tables
under the fold, talk 5-6, words 2-4); notes for every grammar and talk row; `@title` and `@goal` for every part, can-do
lines only claim recognising, understanding, choosing or typing.

Recent app changes (all live): the list tab is a deck of cards (shared/study.js `ToyboxStudy.deck`), grammar and example
cards are gap cards, swipes work on touch screens; level test (`placement/`); iPhone sound keep-awake in shared/cafe.js
(not yet confirmed on a real iPhone).
