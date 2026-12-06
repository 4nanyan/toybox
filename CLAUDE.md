# Rules for working on this repository

This repository is public (owner, 2026-12-04: made public on GitHub's free plan; the site is served by GitHub Pages at
https://4nanyan.github.io/toybox/). Never put personal or sensitive information in it:

- No names, emails, phone numbers, locations, chat IDs, account IDs, tokens, keys, watchlists,
  saved lists or message text in code, commits, commit messages, logs, issues or pull requests.
- Commit author email: GitHub's private noreply address only, never a personal one.
  Check `git config user.email` before committing. Author name 4nanyan, never a real name; commit times in UTC
  (`TZ=UTC`), never a local offset. The history was rewritten to this on 2026-12-04.
- Secrets live only in GitHub Actions secrets; personal data is stored encrypted (state.enc).
- Logs print only counts and error types, never what was looked up or who sent it.
- Code and comments are written in English.
- Keep the owner's nationality, native language and location unguessable: no local time zones, no hint of a
  native language. English is the only UI language (owner, 2026-12-01: the site is for personal use): every other UI
  language (German, French, Chinese, Japanese, Korean) was deleted, not hidden, with its texts, meaning columns,
  pickers and the Traditional Chinese converter. Do not add UI languages, translations of the interface or
  meanings in other languages. Taught text (the words and sentences of a course, kana, Hangul, pinyin, traditional
  characters as a course feature) is content and stays in its own language, marked with its lang. The English course
  was deleted the same day.
- Follow international standards and widely accepted conventions wherever one exists, e.g.
  BCP 47 language tags (en for the UI; ja, ko, zh-Hans, zh-Hant, fr, es for taught text), ISO 8601 dates, ISO 639/3166 codes,
  Unicode and UTF-8, WCAG accessibility, semantic HTML, and established romanization systems
  (Hepburn for Japanese, Revised Romanization for Korean, Hanyu Pinyin for Chinese).
  When no standard exists, use the most common practice and note the choice.
- Courses and their steps are listed in shared/toybox.js; the home page and each course page
  (japanese/, chinese/, korean/, french/, spanish/) render from it. A new app gets its own folder and an entry
  there; a series of similar parts (e.g. HSK word lists) shares one app that takes the part from the URL.
  Keep each app small (about 50 cards) so progress stays easy to finish.
- What the platform is (owner, 2026-11-25): a collection of subjects whose scope and marking criteria are fixed outside
  this project: an exam's published syllabus, an official word list. Language word courses and exam papers are both
  such subjects. A subject is added only when (a) its scope is published, (b) its answers can be marked by code or
  against a written marking guide (AI marking where the learner turns it on), and (c) its content is written here,
  original, and reviewed twice before it is used. It is not a place to learn anything at all: subjects without a
  fixed scope or criteria (open writing, practical work) stay out. Add a subject when it will really be studied, one
  at a time. State against this aim: ROADMAP.md, "Direction".
- For the language courses, the core, above everything else on this list about what to build (owner, 2026-11-15): (1) learning words as fast
  as possible, and (2) using those words in the arcade. Nothing else matters next to these two. Language-teaching
  research and papers are followed as far as they can be, but they come second: when they and speed of learning
  words pull apart, speed wins. Before building anything, ask whether it makes words go in faster or makes the
  arcade use them better; if neither, do not build it.
- Words only, arcade first (owner, 2026-11-14): the app is for learning many words fast and bringing them back fast
  in the arcade; it does not try to be a full course. Shown: word parts, the script and sound parts words need
  (kana, Hangul, pinyin and tones, sounds and spelling), the spaced review and the arcade. Grammar, conversation,
  example-sentence practice, reading and typing parts are switched off by `OFF_KINDS` in shared/app.js (hidden, not
  deleted: files, saved progress and review boxes stay). For the exam only (owner, 2026-11-25): a language course
  is trimmed to what its exam asks, and what else is wanted is a tutor's work. So the tone drill on every Chinese
  word part, the idioms and sayings and the everyday and screen expressions are off the same way (the arcade's two
  packs with them: `OFF_TRACKS` in arcade/packs.js); the pinyin step keeps the tones themselves. Do not build tone,
  pronunciation, conversation, business or culture parts; what an exam does ask beyond words (listening, reading)
  is built, when it is built, in the exam's own format. Do not build new parts of those kinds, and no idiom-only
  or work-only steps. Exam names (HSK, JLPT, TOPIK, CEFR letters) stay as names of word sets; sets by word frequency
  may be added beside them. Ids and storage keys of live steps never change. Plan and reasons in ROADMAP.md.
- Chinese is the course done in full (owner, 2026-11-15): its words are the official HSK list and it gets the new
  work (HSK 7-9 words next). The other five courses stay, with less weight: no large new content for them, and each
  level page says plainly that its words are a selection, not an official list (`basisNote` in shared/toybox.js).
  A course may carry an exam's name as "the official list" only when its words are that list.
- No sound, arcade hidden (owner, 2026-12-06): the site makes no sound at all, so it never stops music playing on
  the phone (on iPhone even a silent sound took the phone's audio). `SOUND_OFF` in shared/app.js mutes spoken words,
  Web Audio and media before any page script runs and hides the sound buttons; shared/cafe.js has its own switch.
  `ARCADE_OFF` in shared/app.js takes the Arcade tab and links away and sends arcade/ to Today. Nothing is deleted;
  the arcade rules below apply again only if the owner switches it back on. Do not add sound while these are on.
- The arcade is the way in (owner, 2026-11-15). It grades a run twice: a rank for the hands (S to D) and a mark for
  the words ("+" every word right, "−" under 80%; the mark outranks the rank, and a "+" stays on its stage). The
  mark is given on EASY only: EASY first for the words, the other difficulties stacked on top for their ranks. Words
  missed there on EASY go on the list of words to learn (`ToyboxApp.learn`, shared/app.js); only those are
  taught (a study app opened with `?learn=1`) and only what is mastered there enters the review. A new study app
  must honour `?learn=1` the way chinese/study and sentences do.
- The arcade is a club rhythm game (rebuilt 2026-11-16; design, numbers and the play-test rules it keeps are in
  ROADMAP.md under "Arcade (`arcade/`): the club game"): every stage is a track composed in code, every word a gate
  that lands on the beat, the player the DJ. It is a set of files under arcade/ (core, packs, save, song, chart,
  audio, synth, deck, field, game, lobby, result, main, four stylesheets, i18n.js), each adding one entry to the
  global `ARC`; arcade/index.html loads them all with ONE `?v=`: bump every one together. Saved keys and formats,
  hashes (`#<courseId>`, `#<trackId>`, `#<trackId>/<n>`) and track ids never change. Every stage is its own track: its groove, mode, key and sounds come from its place in its pack (`GROOVES`,
  `MODES` in song.js; kits in synth.js), so two stages next to each other never sound alike; a stage's tempo is its
  pack's give or take 5 BPM inside 112 to 124 (`bpmOf`; owner, 2026-11-25: until then the pack's own), and the notes
  the player plays have a voice a stage laid over the theme's colour (`LEADS` in synth.js; a new voice needs its
  level measured into `LEAD_GAIN`). Run
  A word must not stop the round (owner, 2026-11-25): in a word pack the four answers stay on the pads and only the
  place asked takes a new word (the hand: `handDeck` in packs.js), above EASY the notes run into a word (the last
  half a beat before it) and each section has its own rhythm of words (`RHYTHMS` in song.js), and a stage has its
  own form, build figure and character (`FORMS`, `BUILDS`; `CHARACTERS` in chart.js); EASY keeps 8 beats a word.
  No part of a track is the same in every track (owner, 2026-11-25): the intro, every build and every break are
  played in a way their stage draws (`STYLES` in song.js), a verse has its groove's bass, the intro announces the
  stage's own tune; a new kind of section gets a list of ways too, never one fixed pattern. A stage has a rhythm of
  its own as well: its tune is built on its own figures (`CELLS`), a chart keeps the figure's notes first (`pri`),
  and the phrases, the pace of the chords, the way a drop comes in and the intro's length are drawn a stage
  (`PHRASES`, `HARMONY`, `STYLES.drop`, `introOf`).
  `node arcade/tools/check_charts.js` when song.js or chart.js changes (every chart must keep the two-thumb rules:
  never more than two presses at once, nothing else while a long note is held, a beat of air around it, room to
  read after every word, a flick's lane free a beat either side and a beat before a word) and `node arcade/tools/bot.js` after a change to
  the game, the charts, the input or a note's picture (a bot plays every difficulty on the real page; a perfect run is 1,000,000; on every note the bar tells the moment, so a flick must show a tap's bar in the same rows: what marks a note's kind stands above the bar, never in its place); tools/listen.html renders a stage's track to a WAV for listening. No audio files: all
  sound is synthesised. During a round a frame writes nothing to the DOM (everything that moves is canvas).
- ACCA exam prep (`acca/`, owner 2026-11-19; a course in the list since 2026-11-20): the first exam course (others
  may follow the same frame). It prepares for the ACCA exams, one paper at a time: Business and Technology (BT, complete) and
  Management Accounting (MA, from 2026-11-21), then FA, LW and FR (the first Applied Skills paper, with Section C
  written answers marked by the learner against a marking guide: FORMAT.md "Write") and AA (sections named by
  `exam.sections`, Section B of 30 + 20 + 20 marks by `exam.crMarksList`) PM (`crAreas: ['e', 'cd']`: one
  Section C question from E, one from C or D) FM (`crAreas: ['cde', 'cde']`) and TX-UK (the
  exam's tax rates in acca/tx/data/rates.js; Section C of 10 + 15 + 15 marks, `crAreas` one entry per size). The course follows ACCA's FIA route as well (owner, 2026-12-02): BT, MA and FA are the same syllabus and exam as
  FIA's FBT, FMA and FFA, so they carry both names (`meta.fia`; BT/FBT on the pages) and the Applied Knowledge group
  says so, with Foundations in Professionalism (FiP) named as ACCA's own module (nothing to build for it). PM and FM are switched off (owner, 2026-11-29: `OFF_STEPS` in shared/toybox.js; hidden,
  not deleted, their own pages still open), and the course lists TX before AA. Its content (lessons, questions, the study, review and mock pages) is
  English only, as the exams are; the words-first and arcade rules do not apply to it (`noArcade`). It is a course in
  `COURSES` like the others (Learn grid, edit toggle, Today, Continue, the daily goal and streak through
  `ToyboxApp.opened/answered`), so its catalogue labels (goal, step text, the kind `outcomes`, the groups `knowledge` and `skills`: the exam levels)
  are in English like the rest of the UI. Each paper is a step with a folder `acca/<paper>/` (level page, `study/`, `mock/`:
  thin pages naming the paper in `<body data-paper>` and loading acca/shared/panel.js, study.js, mock.js) and
  `data/`. Its parts are the syllabus' subject areas in code order (`ACCA_<PAPER>_PARTS`, `ACCA_<PAPER>_LIVE` in
  shared/toybox.js; `node acca/tools/check_paper.js` fails if they differ from acca/<paper>/data/outcomes.js); the
  level page groups its list by syllabus area. Storage keys `acca-<paper>-<part>-v1`. Review: each paper's study page
  (`?mode=review`), group `acca`, because review/ cannot ask its kinds of question; the course's `reviewHref` is
  acca/review/, which goes to the paper with items due. Lessons are decks of cards (acca/shared/lesson.js: big idea,
  points, a picture drawn in the page, flip-card terms, a stepped example, traps, a quick check); questions may carry a
  table or a chart drawn from data; an outcome's row and its lesson's first card offer OpenTuition's lectures on it
  (data/lectures.js: video ids and chapter links only, built from acca/tools/lectures/: fetch.js, a map per paper
  matched and checked by two agents as match.md says, build.js; check_paper.js checks it); MA's, PM's and FM's pages offer the exam's formulae and tables and TX's its tax rates (acca/shared/formulae.js). Practice
  (acca/shared/study.js) follows the research on learning named in ROADMAP.md ("How ACCA practice teaches"), except
  the try before each lesson, off since 2026-12-06 (owner: nothing may come before its explanation; `PRETEST` in
  study.js; every outcome opens on its lesson, every key point has a plain-words explanation `e`, FORMAT.md); answers given as Sure / Not sure / I don't know, misses that come back (keys `acca-<paper>-missed-v1`,
  `acca-<paper>-conf-v1`), the key points recalled from memory near the end of a lesson, an unfinished lesson
  reopened where it was left (`acca-<paper>-lesson-v1`); keep these when changing the study page or the deck. An outcome is
  learnt after three different questions right and sure in a row (a 2-mark one, and a case where `exam.caseShare` is
  set; the rule is in acca/shared/engine.js, `runPick`, which gives each place to a question that lets the third
  right answer finish, so a full run never asks for more: `node acca/tools/tests/run.js <paper>`); it counts as kept for the exam only once recalled again on a later day. A paper's
  page shows its syllabus at a glance (acca/shared/panel.js: a cell per part in the banner, a chip per area above the
  list), and a part's page heads each outcome with its lesson's short name (`cap`). The study
  pages mark the paper's terms; a tap shows a plain-English definition (acca/shared/gloss.js, data/glossary.js, built
  by acca/tools/build_glossary.js; FORMAT.md "Glossary"); the mock has no such help, like the exam. All
  content is original, written from the syllabus topics: ACCA forbids reproducing its questions and materials, so
  none is copied or closely paraphrased. Format and rules: acca/tools/FORMAT.md; how content is written, reviewed and released, the
  agents' briefs, the review tools (acca/tools/review/), the browser tests (acca/tools/tests/) and the current state
  and next step: acca/tools/PIPELINE.md (read it first when continuing ACCA work). Run `node acca/tools/check_paper.js`
  and `node acca/tools/test_score.js` after any change to acca/; an item is used only once two reviews have stamped
  it (`rev: ['solve', 'fact']`). acca/ files share one `?v=`
  (`node shared/tools/bump.js --same acca/shared/*.css acca/shared/*.js`); the data files' version is `DATA_V` in
  acca/shared/acca.js, raised by `node acca/tools/bump_data.js` (it also sets it on the syllabus script tag of each
  paper's page, which check_paper.js compares). A paper's page is a dashboard drawn by acca/shared/panel.js from
  data/outcomes.js alone (loaded by the page itself, so the dashboard comes with the first paint); it must never
  need the part files.
- Every part has a short name (a few words, in English) saying what is in it, never just "Part 3":
  `PART_TITLES` in shared/part-names.js (goals: shared/part-goals.js), written by the build scripts. Group similar items into a part (Chinese words:
  chinese/tools/group_words.py and themes.py); parts that mirror others share their names.
- One shared platform for every language: a study app is built from the shared parts so any course (and any
  future language) works and looks the same. Practice uses shared/study.css and shared/study.js (body.fit, .page > .quiz > .q-card,
  answers, then an .answer-sheet that rises with the feedback, the explanation and Next), so practice fills the
  phone screen without scrolling (long answers become a row of cards to swipe, with numbered circles) and nothing moves when a card is answered; lists and lessons scroll. Keep new
  apps compatible with it and with shared/toybox.js, shared/review.js and shared/cafe.js rather than copying.
- Tab bar (shared/app.js, app.css): only on browsing pages (Today, Learn, Me, Review overview, course and level pages, arcade lobby); practice, lessons, the level test and arcade rounds stay full screen. A new study app calls `ToyboxApp.opened` on open and `ToyboxApp.answered` per answered card (daily goal, Continue). Today, Learn, Review and Me switch in place at once on a tab tap: no slide and no finger swipe (shared/toybox.js, shared/app.js); a new tab page must be drawable by toybox.js or opt out with `data-inplace="off"`.
- Feel: learning pages are clean, calm and still addictive (every action has weight and a satisfying finish);
  the arcade is dopamine and addictive. Keep the two moods apart.
- One look for every page but the arcade (owner, 2026-11-27: "Editorial", chosen from two mock-ups laid over the real
  pages; it follows "Slate" of 2026-11-25): a warm paper ground, ink, headlines and big figures in the serif
  (`--ff-display`, Newsreader, self-hosted for Latin; Chinese, Japanese and Korean headlines take the device's serif),
  labels in small spaced capitals (`--label-size`, `--label-track`), hairline rules rather than cards, muted course
  colours, ink buttons (`--solid`, `--on-solid`). Every subject shows where its content comes from and how it was
  checked: a line of sources under its name (an exam paper: `meta.counts`, written by `node acca/tools/counts.js`,
  which check_paper.js compares; a word list: `basisNote`). Colours, corners, shadows and fonts are named
  once in shared/ui.css and nowhere else; a stylesheet or a script uses the names (`var(--surface)`, `var(--r-card)`),
  never a literal colour. A course's colour is used by role (`--c-fill` behind white text, `--c-bar` for shapes,
  `--c-ink` as text, `--c-soft` as a tint), never as plain `var(--c)`; green and red likewise (`--good`/`--bad` as
  text, `--good-fill`/`--bad-fill` behind white). Every page's <head> gets the link to ui.css and the theme script
  from `node shared/tools/set_head.js` (run it after adding a page; `--check` in doubt). The dark theme is the same
  names under `:root[data-theme="dark"]`: every page follows the device unless Me's Appearance (Auto, Light, Dark;
  key `toybox-theme`) says otherwise, so anything new must read well in both (look at it with the key set to
  `dark`). `node shared/tools/tests/contrast.js` must pass after any change of colour (WCAG 2.2 AA),
  `node shared/tools/tests/theme.js` after a change to the theme script or Me, and `node shared/tools/tests/ui.js`
  after a change of layout (every kind of page, both themes: nothing off the side). The arcade keeps its own
  look; the tab bar is a floating capsule on every page (owner, 2026-11-28): with a gliding highlight on the learning pages, and in the arcade in its own dark with the open tab in white and no highlight. The shell files the
  arcade shares (shared/app.css, app.js, review.js) give their colours as `var(--name, fallback)` because the arcade
  does not load ui.css. Plan and state: ROADMAP.md
  "Interface upgrade".
- GitHub Pages caches files for about 10 minutes, so pages load shared/*.css, shared/*.js and
  each app's i18n.js with a `?v=YYYY-MM-DD.N` query. Whenever one of those files changes, bump
  the version in every page that loads it (`node shared/tools/bump.js <file> ...` does it, also inside the scripts
  that load a file later; `--same` gives several files one number, as acca/ needs): the service worker (sw.js) never fetches a versioned file again once it is
  kept, so a change without a bump never reaches returning visitors.
  Before each push that changes the site, run `node shared/tools/bump_build.js`: it raises the site's build (`BUILD` in
  shared/app.js, shown on Me) and the `?v=` of shared/app.js in every page, so one number tells whether a phone has
  the newest version.
- Requests to other sites (owner, 2026-11-21): allowed for AI features the learner turns on, such as AI marking of
  written answers. The learner enters their own API key on the page (kept in this browser only, never in code or the
  repository); an answer is sent only when the learner asks for it to be marked, and the page says where it goes.
  The ACCA study pages may also play OpenTuition's free lectures in YouTube's player (youtube-nocookie.com), loaded
  only when the learner taps a video (owner, 2026-11-29; acca/shared/lecture.js). Nothing a page needs to open or work loads from another site, and every page keeps working without the network:
  when the AI is off, blocked or fails, marking falls back to the marking guide (a checklist of points). Fonts stay
  self-hosted subsets (shared/fonts/, shared/fonts.css, built by
  shared/tools/build_fonts.py; run it with `--check` after adding text with new characters). The arcade lobby's pack
  counts are written by `node arcade/tools/build_packs.js` (run it when word parts change).
- Every learning app takes part in the spaced review (shared/review.js, review/): it saves
  `{ mastered: [...] }` under the storageKey listed in shared/toybox.js (the home and course pages then
  add and remove its items by themselves), calls `ToyboxReview.enroll` on mastery, and review/index.html
  knows how to ask about its items (`COURSES`, and a `SOURCES` entry for a new kind of data).
- ROADMAP.md tracks what exists and what to build next; keep it updated when a step goes live.
- The project is proprietary (LICENSE, all rights reserved, no owner name). Any third-party material added
  (word lists, fonts, sounds) must allow this use and be listed in LICENSE with its own licence.
- Check all of the above before every commit and push.
