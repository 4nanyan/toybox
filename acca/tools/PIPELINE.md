# How ACCA content is made, reviewed and released

This is the working method for every ACCA paper (BT is complete; MA is in progress). It is written so a new
session can pick the work up from the repository alone. The rules of the content are in `FORMAT.md`; the project
rules in `CLAUDE.md` (section "ACCA exam prep"); what exists and what is next in `ROADMAP.md`.

## Current state and next step (update this section whenever it changes)

As of 2026-11-22 (UTC):

- **BT**: complete and live (116 outcomes, 1,805 questions, 64 multi-task questions; full mock).
- **MA**: complete and live (117 outcomes, 1,771 questions, 26 multi-task questions; the mock is the real exam:
  35 objective test questions + 3 multi-task questions, 100 marks).
- **FA**: complete and live (117 outcomes, 1,748 questions, 7 multi-task questions; the mock is the real exam:
  35 objective test questions + 2 multi-task questions, 100 marks).
- **LW** (Global variant): complete and live (103 outcomes, 1,525 questions, 18 multi-task questions; the mock is
  the real exam: 45 objective test questions + 5 multi-task questions, 100 marks).
- **Calibration** (2026-11-22): MA, FA and LW compared with ACCA's specimens and examiner's reports and strengthened
  (ROADMAP.md, "Calibration"); fill tasks for MA and FA Section B; LW format follows ACCA's LW-GLO items.
- **Option lengths** (2026-11-22): every part of BT, MA, FA and LW has the key as the longest option in at most 25% of
  its mc questions (77 items reworded, solved blind again, all in agreement); check_paper.js shows no warnings.
- **FR**: complete and live (94 outcomes, 1,362 questions, 28 Section B cases, 10 Section C questions with written
  answers marked against a guide; the mock is the real exam, 100 marks).
- **AA**: complete and live (119 outcomes, 1,782 questions, 35 Section A cases, 13 Section B questions: 4 of 30 marks
  and 9 of 20, with written answers marked against a guide; the mock is the real exam, 100 marks: 3 cases, then one
  30-mark and two 20-mark questions). AA names its sections A and B (`exam.sections`), and its Section B marks differ
  (`exam.crMarksList`).
- **PM**: complete and live (111 outcomes, 1,607 questions, 29 Section B cases, 14 Section C questions with figures
  to complete and written answers marked against a guide; the mock is the real exam, 100 marks, with one Section C
  question from area E and one from C or D: `crAreas: ['e', 'cd']`). PM's pages show its own formulae sheet.
- **FM**: complete and live (88 outcomes, 1,306 questions, 29 Section B cases, 12 Section C questions; the mock is
  the real exam, 100 marks, two Section C questions from areas C, D and E, never the same one twice). FM's pages show
  ACCA's FM formulae sheet and the present value and annuity tables. Every discounting answer has one right answer
  whatever reasonable method is used (the factors are given, or the unit is coarse enough).
- **TX-UK**: complete and live (104 outcomes, 1,497 questions, 37 Section B cases, 12 Section C questions: 5 of 10
  marks, 7 of 15 on income tax and corporation tax; the mock is the real exam, 100 marks). Set on Finance Act 2025, tax
  year 2025/26, for exams from June 2026 to March 2027 and June 2027; TX's pages show the exam's tax rates and
  allowances (acca/tx/data/rates.js). A new Finance Act each year means a yearly update: rates.js, the items that use
  changed figures, and the syllabus' exclusions (checked against the 2026-27 study guide).
- **Practice** (2026-11-24): a try before each lesson, answers given as Sure / Not sure / I don't know, misses that
  come back (a second try, then "Mistakes to fix" from the next day), and a part loaded from its own file
  (ROADMAP.md, "How ACCA practice teaches"). Tests: a lesson is opened by its address (`study/?set=<part>&o=<outcome>`),
  and every part's data is on the page at `study/?mode=mixed`.
- **BT against the specimen** (2026-11-24): 145 case-based and gap questions, the mock's share of cases
  (`exam.caseShare`), a run that learns an outcome holds a case question (ROADMAP.md, "BT against ACCA's specimen").
- **Every paper against ACCA's material** (2026-11-24): the same comparison for MA, FA, LW, PM, TX, FR, AA, FM
  (ROADMAP.md, "Every paper against ACCA's own material"); the audit brief, writer task and general solve and
  fact-check briefs used are kept in the session's notes only. To repeat it (a new syllabus year): audit each paper
  against its specimen (CBE papers: exam.xml at specimen.accaglobal.com/Assignments2025/<NAME>/) and the two latest
  examiner's reports, then write, solve blind, fact-check, solve changed items again, stamp.
- **Pages at a glance** (2026-11-24): the paper's page (a cell per part, a chip per area, the exam date as one row),
  the part's page (outcomes headed by the lesson's `cap`), papers grouped by exam level (ROADMAP.md, "ACCA pages
  read at a glance"). A new paper needs nothing extra for these; a lesson without `cap` shows the syllabus' sentence.
- **Plain words** (2026-12-06, owner: the points were too terse to follow with no background): every live BT key
  point has `e`, the idea in plain words from an everyday example (FORMAT.md), and no learner-facing BT text uses an
  abbreviation without its full name. Written by six agents, then a fact check and a read by a no-background reader
  per batch; the 293 questions whose wording changed were solved blind again (all agree). Briefs kept in the
  session's notes. Next: the same for each other paper when the owner starts it (MA, FA next).
- **Next**: the Strategic Professional papers (SBL, SBR) or AI marking of written answers.
- **Not verified for any paper**: a real phone or Safari, and difficulty against the real exam (the owner sits
  ACCA's own specimen exam and compares).

## The pipeline, per area

Work files (blind exports, solver answers) go in the session's scratch folder, never in the repository. Agents run
in the background, one per part (split a part of more than about 6 outcomes between two writers: the second
writes to a scratch file in the same format under a temporary key, and the two are merged into the part file).

1. **Write** (one agent per part). Prompt: the writer brief below. Drafts may be committed to the working branch:
   a part file not in `meta.content` is never loaded by the site.
2. **Blind solve** (one agent per part, it never sees the keys or the repository):
   `node acca/tools/review/blind.js <paper> <part> > <scratch>/<part>-blind.txt`, prompt: the solver brief.
   Compare: `node acca/tools/review/cmp.js <scratch>/solve-<part>.json <paper> <part>`. Every disagreement is
   examined (the key or the item is wrong, or the item is ambiguous) and goes into the fact check.
3. **Fact check** (one agent per part, or two small parts together), prompt: the fact-check brief, with the
   solver's flags and disagreements pasted in.
4. **Second blind solve** of the items the fact check changed (they have `rev: ['fact']`):
   `node acca/tools/review/blind.js <paper> <part...> --unstamped > <scratch>/redo.txt`, solve, compare with
   cmp.js, then `node acca/tools/review/stamp.js <paper> <part> <id,id>` for those that agree.
5. **Release** (below).

### Writer brief (fill in PAPER, PART, PARTUP, AREA)

> You write exam-prep content for ACCA <paper name> (PAPER), part PART, in a static web app at the repository
> root. Read first: acca/tools/FORMAT.md (follow every rule; a paper's own section at the end overrides the BT
> rules), acca/bt/data/a2.js (a finished part file: copy its structure, tone, lesson deck fields and density), and
> the PARTUP entry in acca/PAPER/data/outcomes.js (outcome ids, refs, texts: teach each to the depth ACCA's
> syllabus expects). Write acca/PAPER/data/PART.js:
> `(window.ACCA_<PAPER>_DATA = window.ACCA_<PAPER>_DATA || {}).PART = { lessons: {...}, questions: [...], mtq: [...] };`
> Size: one lesson per outcome with every deck field (a visual whenever the topic suits one; a worked example for
> every calculation outcome); about 15 questions per outcome in the paper's shapes and marks; multi-task questions
> only where the paper's exam has them (MA: areas D, E, F, two per part, 10 marks each, ids mtq-PART-NN, area
> 'AREA'). Every item `rev: []`, ids `<outcome>-NN` from 01. All text original: never copy or closely paraphrase
> ACCA questions, study texts, study-guide wording or any publisher's wording. Accuracy over volume: every key
> unambiguously right, every wrong option with a reason in `wrong`, every number worked twice, no answer exactly on
> a rounding boundary; drop any item that could be argued two ways. Questions test understanding in short made-up
> cases. British English, $ for money, made-up names. Spread key positions; the key must not habitually be the
> longest option. For calculation areas: about half the questions of a calculation outcome are `num` or an `mc` with
> number options built from named common mistakes; data in `table`, graphs in `chart`; use the exam's formulae as
> its formulae sheet gives them (acca/shared/formulae.js). Check: `node acca/tools/check_paper.js --paper PAPER` and
> fix everything naming PART or its outcomes (ignore "not in meta.content" and other parts). Touch only PART.js.
> Report in under 100 words: counts by type, the check result.

### Solver brief (fill in FILE, OUT)

> You are an independent solver for ACCA exam-prep questions. You do not see the answer keys. Read the questions
> in FILE. For every question (id in square brackets) work out the answer yourself as a strong candidate would,
> doing every calculation exactly (node or python). Write JSON to OUT: `{ "<id>": { "a": <answer>, "flag": "..." } }`
> with every id. mc: the index of the one right option; mr: the array of indexes chosen (as many as the stem asks);
> match: an array with the column index for each row r0, r1, ... in order; num: the number (no units or commas).
> Add "flag" whenever an item is ambiguous, has two defensible answers or none, a factual error, wrong arithmetic in
> its data, a giveaway, or reads like copied ACCA or publisher material. Do not open any file of the repository.
> Report: the count written and the flags, one line each.

### Fact-check brief (fill in PAPER, PARTS, FLAGS)

> You are the fact and quality reviewer for original ACCA exam-prep content in acca/PAPER/data/ (format, shapes and
> the paper's rules: acca/tools/FORMAT.md; syllabus codes and outcome texts: outcomes.js). Your parts: PARTS. An
> independent solver has answered every question blind; its flags and disagreements: FLAGS. For every question and
> lesson of your parts: (1) facts, terms and methods correct under ACCA teaching for this paper; every number in
> data, keys, steps, wrong-option reasons and lesson examples recomputed (node or python); (2) key unambiguously
> right, each distractor unambiguously wrong: resolve every flag by rewording, or replace the item (same id, same
> outcome); no answer on a rounding boundary; (3) clear British English, no giveaways, FORMAT.md's shapes, each
> lesson teaches what its questions test; (4) nothing reads like copied ACCA or publisher material. Fix in your part
> files only, keeping ids. Stamp: an item that passed and whose stem, data, options and key you did not change gets
> `rev: ['solve', 'fact']`; one whose key, data or stem you changed substantially gets `['fact']` only and is
> listed; a wording-only fix that cannot change the answer may get `['solve', 'fact']` but is listed. Run
> `node acca/tools/check_paper.js --paper PAPER` (nothing naming your parts except "not in meta.content") and
> `node acca/tools/test_score.js`. Report in under 150 words: changes (id: change), items left without 'solve',
> unsure points.

## Release (when every item of the area's parts is stamped)

1. Add the parts to `meta.content` in `acca/<paper>/data/outcomes.js` and to `ACCA_<PAPER>_LIVE` in
   `shared/toybox.js` (the counts in `ACCA_<PAPER>_PARTS` already follow outcomes.js).
2. `node acca/tools/check_paper.js` (0 errors, 0 warnings for every paper), then
   `node acca/tools/check_paper.js --paper <paper> --lock` (the new ids into the lock file),
   `node acca/tools/test_score.js`.
3. Counts: `node acca/tools/counts.js` when live items were added or stamped (the paper's page shows them; check_paper.js
   fails while they are out of date). Versions (CLAUDE.md): `node acca/tools/bump_data.js` when a data file changed (it raises `DATA_V` in
   acca/shared/acca.js and the `?v=` of data/outcomes.js on each paper's page, which loads the syllabus itself);
   `node shared/tools/bump.js --same acca/shared/*.css acca/shared/*.js` for one new `?v=` on every acca/shared
   file; `node shared/tools/bump.js shared/toybox.js` when it changed (the tool also finds the line in
   review/index.html that loads it from code); `node shared/tools/bump_build.js`. If new text has new
   characters (symbols in formulae), run shared/tools/build_fonts.py with `--check` (see its header).
4. Tests (Playwright is installed in cloud sessions; each prints ok/FAIL lines and exits non-zero on failure):
   - `node acca/tools/tests/smoke.js <paper>`: learning, review, mixed practice, the mock with the keys
     (it stamps copies of every part file, so it also works on drafts);
   - `node acca/tools/tests/run.js <paper>`: the run that learns an outcome (three right in a row always finish it,
     a miss comes back after two other questions), after a change to the study page or to the run rule in engine.js;
   - `node acca/tools/tests/mock.js <paper>`: the live mock answered with its keys scores 100%;
   - `node acca/tools/tests/deck.js <paper>`: every live lesson at 390 and 320 px without overflow;
   - `node acca/tools/tests/keys.js <paper> <part>`: the keys on a computer (answers, Enter, Shift+Enter, ?, the
     lesson's cards, L, Esc, the mock's arrows and F), after a change to the study, lesson or mock page;
   - `node acca/tools/tests/ovf.js <paper> 320 568` and `... 390 844`: no screen scrolls sideways;
   - `node acca/tools/tests/tablet.js <paper>` and `... 1180 820`: on an iPad no key-point card runs over;
   - `node acca/tools/build_glossary.js <paper>`, then `node acca/tools/tests/gloss.js <paper>`: new lesson terms need
     plain-English definitions in the glossary (FORMAT.md, "Glossary"; check_paper.js warns while any is missing);
   - the same smoke and mock tests for the other papers (shared code changes reach them).
5. ROADMAP.md: what went live, the review numbers, what was not tested; update "Current state" above.
6. Commit with the noreply author (`git config user.email`), check the diff for personal data, push to the working
   branch and to `main` (fast-forward).
