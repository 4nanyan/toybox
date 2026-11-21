# How ACCA content is made, reviewed and released

This is the working method for every ACCA paper (BT is complete; MA is in progress). It is written so a new
session can pick the work up from the repository alone. The rules of the content are in `FORMAT.md`; the project
rules in `CLAUDE.md` (section "ACCA exam prep"); what exists and what is next in `ROADMAP.md`.

## Current state and next step (update this section whenever it changes)

As of 2026-11-21 (UTC):

- **BT**: complete and live (116 outcomes, 1,805 questions, 64 multi-task questions; full mock).
- **MA** live: area A (A1-A4, 213 questions).
- **MA area B**: all four parts written (in `acca/ma/data/`, NOT yet in `meta.content` or `ACCA_MA_LIVE`):
  - **B1, B4**: solved blind (33/33), fact-checked, every item stamped. Ready to release.
  - **B3** (90 questions): solved blind 90/90, fact-checked. Two items changed by the fact check still need a
    second blind solve: `b3b-15`, `b3c-12` (they have `rev: ['fact']`).
  - **B2** (135 questions, b2a-b2i): solved blind 135/135; the fact check was stopped before it changed anything,
    so every B2 item still has `rev: []`. Next: fact check B2 with these solver flags to resolve:
    - `b2b-08`: option 4 ("cannot cope with a stepped fixed cost") could be read as a weakness of high-low too
      (the method can be adjusted): make it unambiguously wrong.
    - `b2g-07`: the stem does not say how the seasonal indices are adjusted (pro rata x4/4.04 or subtract 0.01
      each); state the method.
    - `b2h-09`: option 3 ("each year's index compares only with the base, not with other years") is loosely
      worded; reword to the standard point (Paasche years are not comparable with each other because the weights
      change) or make the item unambiguous.

    Because the blind solve agreed with every key, items the fact check does not change get `['solve', 'fact']`
    at once; changed ones get `['fact']` and are solved blind again.
  - Then: release area B (steps under "Release").
- **After B**: MA area C (C1(a), C1(b), C1(c), C2, C3, C4), then D, E and F. D, E and F also need multi-task
  questions (10 marks each, see FORMAT.md's MA section); with D, E and F live the mock becomes the real exam
  (35 objective test questions + 3 multi-task questions) by itself.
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
3. Versions (CLAUDE.md): one new `?v=` for every acca/shared file in every acca page, and `DATA_V` in
   acca/shared/acca.js (data files); a new `?v=` for shared/toybox.js in every page that loads it, including the
   line in review/index.html that loads it from code; `node shared/tools/bump_build.js`. If new text has new
   characters (symbols in formulae), run shared/tools/build_fonts.py with `--check` (see its header).
4. Tests (Playwright is installed in cloud sessions; each prints ok/FAIL lines and exits non-zero on failure):
   - `node acca/tools/tests/smoke.js <paper>`: learning, review, mixed practice, the mock with the keys
     (it stamps copies of every part file, so it also works on drafts);
   - `node acca/tools/tests/mock.js <paper>`: the live mock answered with its keys scores 100%;
   - `node acca/tools/tests/deck.js <paper>`: every live lesson at 390 and 320 px without overflow;
   - `node acca/tools/tests/ovf.js <paper> 320 568` and `... 390 844`: no screen scrolls sideways;
   - the same smoke and mock tests for the other papers (shared code changes reach them).
5. ROADMAP.md: what went live, the review numbers, what was not tested; update "Current state" above.
6. Commit with the noreply author (`git config user.email`), check the diff for personal data, push to the working
   branch and to `main` (fast-forward).
