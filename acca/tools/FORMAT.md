# ACCA content format

Every paper has a folder `acca/<paper>/` (`bt`, `ma`) with the same pages (level page, `study/`, `mock/`, shells that
load acca/shared/) and `data/`. One file per part: `acca/<paper>/data/<part>.js` (e.g. `acca/bt/data/a1.js`), one
statement:

```js
(window.ACCA_BT_DATA = window.ACCA_BT_DATA || {}).a1 = { lessons: { ... }, questions: [ ... ], mtq: [ ... ] };
(window.ACCA_MA_DATA = window.ACCA_MA_DATA || {}).a1 = { ... };
```

`node acca/tools/check_paper.js` checks every paper (`--paper ma` one; `--lock` writes the paper's lock file). The rules
below are BT's unless a paper's own section (MA: at the end) says otherwise.

The structure (areas, parts, outcome ids and texts) is in `outcomes.js`; a part file holds only what teaches and
tests its outcomes. All text is original: never copy or closely paraphrase ACCA questions, study texts or study
guide wording. Plain text everywhere (no HTML); `**bold**` is allowed in lesson points.

## Lessons: `lessons[<outcome id>]`, one per outcome

```js
a1a: {
  points: ['Short teaching points, one idea each, enough to answer every question on the outcome (4-10).'],
  terms: [{ t: 'Term', d: 'Definition in one sentence.' }],
  example: { scenario: 'A short made-up case.', steps: ['Step 1 ...', 'Step 2 ...'], answer: 'What follows.' },
  traps: ['A common wrong idea, and why it is wrong.']
}
```

## Questions: `questions[]`

Common fields: `id` (`<outcome>-NN`, never reused), `o` (outcome id), `type`, `marks` (1 or 2), `diff` (1 easy, 2,
3 hard), `stem`, `why` (at most 60 words: why the key is right, naming the theory or rule), `rev` (review stamps,
start `[]`; reviewers add `'solve'` and `'fact'`; the app only uses items with both).

| type | fields | rules |
|---|---|---|
| `mc` | `options` (3-4 strings), `answer` (index), `wrong` `{ index: reason }` for every other option | one key |
| `mr` | `options` (4-6), `answer` (indexes, sorted), `wrong` for every other option | at least 2 keys, not all; the stem says how many ("Which TWO ..."); all or nothing |
| `match` | `rows` (2-5 strings), `cols` (2-4 strings), `answer` (a col index per row), `wrong` optional | every row has one key |
| `num` | `answer` `{ value, dp, unit }` (dp: decimal places to round to; unit shown after the box, e.g. '%', '$') , `steps` (the working, in order) | value is the exact rounded answer |

Any question (and a multi-task question's scenario) may carry `table: { caption, head: [labels], rows: [[cells]] }`
(1-6 columns, 1-14 rows; the first cell of a row is its label; numbers as numbers or as strings such as '$12,500' or
'(3,000)') and `chart: { kind: 'line' | 'scatter' | 'bar', title, x, y, series: [{ label, points: [[x, y], ...] }] }`
(1-4 series of 2-24 points; a bar chart's x is a label). The page draws them between the case and the ask of a long
stem, under a short one.

Writing: company and people names are made up; no "all of the above" / "none of the above"; options about the same
length (the key must not be the longest by habit); British English, as the exam.

## Multi-task questions: `mtq[]`

```js
{ id: 'mtq-a1-01', area: 'a', o: ['a1a', 'a1c'], scenario: 'A case of 60-150 words.', items: [ question, ... ], rev: [] }
```
Items are questions as above (ids `mtq-a1-01-1` ...), with marks adding up to 4. The exam's drop-down and gap-fill
items are `mc`; drag and drop is `match`; hot spot is `mr` or `mc`.

## The exam's shapes and styles (from ACCA's BT specimen exam and examiner's reports, read 2026-11-19)

`check_paper.js` enforces the shapes; the style mix is checked per part as warnings.

| Section A | 1 mark | 2 marks |
|---|---|---|
| `mc` | 3 options, or 2 as True/False or Yes/No | 4 options |
| `mr` | TWO of 3 | TWO of 4-5 (never THREE in Section A; FA also FOUR of 8, as its 2025 reports show) |
| `match` | a grid of 2-3 rows | a grid of 2-4 rows: True/False, Yes/No, or each row to a category |

Multi-task questions: two tasks of 2 marks (a grid of 4 rows at half a mark each, TWO of 5-7, up to FOUR of 8, or a
two-column table drawn as a grid); within one area; scenario from none (a short list of quotes or statements) to
about 200 words; some built on a diagram described in words. Section B gives part marks (engine `partial`).

Styles to use in every part: gap fill (a stem with `________` and "Which word(s) correctly complete this
sentence?", about 30% of 1-mark items), True/False or Yes/No grids (about 20% of 2-mark items), numbered statement
pairs ("1 only / 2 only / Both 1 and 2 / Neither 1 nor 2", about 10%; such options keep their order), NOT / FALSE /
LEAST / MOST in capitals (about 5%; never a negative inside a statement), named-person scenarios of 40-90 words
(about a quarter), "According to <author> ..." when a model is tested. Options are short and parallel (terms from
one family). A True/False, Yes/No or category grid may have the same answer in every row (about one in ten), so that learners
judge each row and never expect a mix. Every item has at least one distractor that differs from the key by a single qualifier (all, only,
any, must) or names the neighbouring term of the same model. The exam needs no calculator: number entry only in
economics, at most one per outcome, simple (a % change, a basic elasticity, an inflation rate).

A paper whose exam opens a share of Section A with a case names it in `exam.caseShare` (BT: 0.28, 13 of the
specimen's 46 over 40 words; every paper's figure and source is in its outcomes.js; `{ 2: x, 1: y }` where the share
differs by mark size, as in LW): the mock draws that share, and a run that learns an outcome holds one case question
when the outcome has any (acca/shared/engine.js `isCase`). Each outcome where a case suits should have some.

A question taken out keeps its id with `off: true` (never deleted: ids.lock). An item whose stem, options or key
change loses its review stamps (`rev: []`) and is checked again.

## Lessons as a deck (2026-11-20)

The study app shows a lesson as a deck of cards: big idea, key points (two per card), the picture, terms (flip
cards), the worked example (one step per tap, the learner saying the next step first), watch out, the key points
again from memory (their headings `h`, each opening to its text: drawn from `points`, no field of its own), and a
quick check. An unfinished lesson opens at the card it was left on. Fields of `lessons[<outcome>]`:

- `tldr` (required): the whole outcome in one sentence of at most 140 characters.
- `cap` (required): the outcome in a few words, the headline of the first card and of the outcome's row on its
  part's page: at most 4 words and 22 characters.
- `icon` (required): one of `building people stakeholders scale law shield globe chart coins factory leaf cpu target
  layers arrows handshake search cycle flag lock book bulb warning money growth`.
- `points` (3-8): each `{ h, t }`: a heading of 1-5 words and a text of at most 40 words (`**bold**` allowed); one
  idea per point.
  A point may also carry `e` (owner, 2026-12-06: the points alone are too terse for a learner with no background):
  the same idea in plain words, 60-110 words (40-130 accepted), for someone who has never studied the subject. It
  starts from an everyday situation (a bakery, a phone shop, a household), explains every technical word the first
  time it is used, walks through the idea with small numbers where it helps, and ends by tying the example back to
  the exam's words. No new facts beyond the point and the lesson; `**bold**` allowed for the exam's terms; `\n`
  starts a new paragraph. A lesson with `e` shows one point to a card on a phone: the heading, the plain words
  first at full width, then `t` in a tinted box headed "In short" (the point to keep). Reviewed like questions: a fact
  check, then a second reader with no background who flags any sentence they could not follow.
- No unexplained abbreviations anywhere a learner reads (owner, 2026-12-06): Qd, Qs, MC, AC and the like are
  written in full; a short form the exam itself uses (PED, GDP, SWOT, PESTEL, CSR, CPD) comes with its full name in
  brackets at its first use in each point, stem or answer text.
- `visual` (optional, give one whenever the topic has a model, a classification, a process or a curve):
  - `matrix`: `{ kind, title, x: { label, low, high }, y: { label, low, high }, cells: { tl, tr, bl, br } }`, each cell
    `{ h, t }` (t at most 12 words). tl is high y / low x, tr high y / high x, bl low y / low x, br low y / high x.
  - `forces`: `{ kind, title, centre: { h, t }, around: [top, left, right, bottom] }`, each `{ h, t }`.
  - `chain`: `{ kind, title, primary: [{ h, t }] (3-6), support: [{ h, t }] (2-5), end: 'Margin' }`.
  - `cycle`: `{ kind, title, steps: [{ h, t }] (3-6) }` (drawn as a loop).
  - `flow`: `{ kind, title, steps: [{ h, t }] (2-6) }` (drawn as arrows, cause to effect or stage to stage).
  - `compare`: `{ kind, title, cols: [2-4 headers], rows: [{ h, cells: [one per col, at most 8 words] }] (2-7) }`.
  - `scale`: `{ kind, title, left: { h, t }, right: { h, t }, marks: [{ at: 0-100, h }] (0-5) }`.
  - `curve`: `{ kind, title, x, y, lines: [{ label, shape }] (1-4), note }`, shape one of `down` (demand), `up`
    (supply), `flat` (perfect competition AR = MR), `steepdown` (inelastic demand), `flatdown` (elastic demand),
    `u` (an average cost curve), `mc` (marginal cost: falls then rises steeply through the lowest point of `u`),
    `mrdown` (marginal revenue below demand, monopoly), and for cost behaviour `fixed`, `variable` (from nothing),
    `semi` (semi-variable: from a fixed part) and `stepped` (stepped fixed).
  - `chart`: a chart drawn from data, as with questions, its kind in `type`: `{ kind: 'chart', type: 'line' | 'scatter' |
    'bar', title, x, y, series, note }`.
- `terms`, `example` as before.
- `traps`: each `{ wrong, right }`: the wrong idea in a few words, then what is right.
- `check` (required): `{ q, options: [3], answer, why }`: one easy question on the outcome, never one of its bank
  questions.

## MA (Management Accounting)

The exam (ACCA's MA study guide, 2025-26, unchanged for 2026-27; read 2026-11-21, UTC): 120 minutes, pass mark 50%.
Section A: 35 objective test questions of 2 marks. Section B: 3 multi-task questions of 10 marks, one each on budgeting
(D), standard costing (E) and performance measurement (F); a budgeting one may use forecasting (B2), and any may use
spreadsheets (B4). The exam gives a formulae sheet and present value, annuity and normal distribution tables (the
app's own copy: acca/shared/formulae.js, the button in the bar of the MA pages); candidates bring a calculator.

What differs from BT (`check_paper.js` enforces the first three):

- Every question in `questions[]` is worth 2 marks. Shapes: `mc` with 4 options, `mr` TWO of
  4-5, `match` a grid of 2-4 rows, `num` a number typed in. The shapes are the same in multi-task tasks, whose marks
  are 1-4 and add up to 10 (most often five tasks of 2 marks).
- Multi-task questions only in parts of areas D, E and F; the scenario usually gives a table.
- Numbers may be asked anywhere (no limit per outcome): about half the questions of a calculation outcome are `num`
  or an `mc` whose options are numbers. The key of a number `mc` is worked out exactly; each wrong option is the
  answer a common mistake gives (wrong formula, a step left out, fixed and variable mixed up, the wrong period),
  and `wrong` names that mistake. A `num` gives every step of the working in `steps` and says in its stem what to
  round to ("to the nearest $", "to two decimal places") and its `dp` matches.
- Use the exam's terms and layouts: cost card, variance names with (F) and (A) for favourable and adverse (a
  variance asked as a number is its size; its direction is asked in an `mc` or a grid), statement of profit or loss.
  Money in $ (the exam's currency); figures round enough to work with a calculator in under 2.4 minutes a question.
- Data a question needs goes in `table` (not a long list in the stem); a graph to read goes in `chart`.
- Lessons: an `example` (a worked calculation, one step per line) for every calculation outcome; `visual` a `chart`
  or a cost-behaviour `curve` where a graph helps.

## FA (Financial Accounting)

The exam (ACCA's FA/FFA syllabus and study guide, September 2026 to June 2027, unchanged from the year before; read
2026-11-21, UTC): 120 minutes, pass mark 50%. Section A: 35 objective test questions of 2 marks. Section B: two
multi-task questions of 15 marks, one on consolidation (area H; it may include a little interpretation, area I) and
one on preparing financial statements (area G; for a sole trader or a limited company). No formulae sheet.

The MA rules above apply (2-mark questions in its shapes, numbers anywhere, every number mistake named, a worked
`example` for every calculation outcome, data in `table`), with these differences:

- Multi-task questions only in parts of areas G and H; their tasks are worth 1-4 marks and add up to 15 (for example
  five tasks of 3 marks, or a mix of 2-, 3- and 4-mark tasks). The scenario gives a trial balance, extracts of
  statements or group data in a `table`.
- Double entry uses the shapes the exam's computer-based questions use, no new kinds: a journal is asked as a `match`
  grid (each row an account, columns Debit / Credit / No entry), as an `mc` whose options are whole journals ("Dr
  Receivables $1,200, Cr Sales $1,200"), or as a `num` for one amount; a ledger account is a `table` with Debit and
  Credit columns and its balance asked as a `num` or an `mc` ("$4,300 debit"). A balance asked as a number is its
  size, and its side (debit or credit) is asked in an `mc` or a grid, as variances are in MA.
- IFRS terms as the exam uses them: statement of financial position, statement of profit or loss (and other
  comprehensive income), receivables, payables, inventory, non-current assets, retained earnings, allowance for
  receivables (irrecoverable debts), revaluation surplus; sole traders have capital and drawings. Sales tax at a
  stated rate; money in $.
- Lessons: a `visual` a `table`-like `compare` or `flow` where a layout helps (a T account, a statement); a worked
  `example` for every calculation outcome, one step per line.

## Fill (a statement or working with gaps; MA and FA multi-task questions)

The specimens' large tasks: a statement of profit or loss, a consolidated statement, a cash-flow statement, an
operating statement or a working to complete, several gaps at part marks each. `type: 'fill'`, in a multi-task
question of MA or FA only, marks 1 to (the question's marks − 4), whole marks:

```js
{ id: 'mtq-g5-03-2', type: 'fill', marks: 6, diff: 2, unit: "$'000",
  stem: 'Complete the net cash from operating activities.',
  lines: [
    { t: 'Profit before tax', v: 1240 },                       // a figure given
    { t: 'Adjustments', head: true },                          // a heading line, no figure
    { t: 'Depreciation', gap: { value: 310, dp: 0 } },         // a number to type
    { t: 'Increase in inventories', gap: { choose: ['Add', 'Deduct'], answer: 1 } },  // a choice
    { t: 'Cash generated from operations', gap: { value: 1388, dp: 0 }, total: true }  // ruled above
  ],
  steps: ['working, one line a step'], why: '...', rev: [] }
```

- Each gap earns an equal share of the marks (Section B gives part marks); in practice the task is right only when
  every gap is. Answers are independent: a later gap never takes an earlier gap's answer as given (ACCA's rule).
- A number gap is right within half a unit of its last place, typed with or without a minus sign or brackets: the
  label says which way a line goes. `signed: true` when the sign is what is tested (a decrease in cash).
- Amounts in `$'000` where the specimen would use them (`unit`).
- The blind solver answers a fill task with an array, one entry per gap in order (a number, or the choice's index).
- MA and FA multi-task questions may also use Yes/No grids of up to 16 rows.

## Write (a written answer; Section C of the Applied Skills papers)

Section C of an Applied Skills paper is constructed-response questions: a scenario with data and tasks to complete
(figures) and to write (discuss, explain, assess). A question is an object in the part file's `cr` array, shaped like
a multi-task question: `{ id: 'cr-<part>-NN', area, o: [...], scenario, table?, items: [tasks], rev }`, task ids
`cr-<part>-NN-k`, tasks adding up to the exam's `crMarks`. Figures use `fill` (see "Fill") or `num`; writing uses:

```js
{ id: 'cr-c2-01-3', type: 'write', marks: 13, diff: 2,
  stem: 'Assess the performance and position of Lumen Co for the year, using the ratios above.',
  guide: [ { p: 'Gross margin fell from 34% to 28%: lower selling prices to win the new contract', m: 1 },
           { p: '...', m: 1 } ],          // the marking guide: points worth 1-4 marks; more points than marks is normal
  model: 'A model answer in full sentences, the length a good candidate writes in the time (about 1.8 minutes a mark).',
  rev: [] }
```

- The learner writes in a box, then compares with the model and ticks the guide's points the answer makes; the task
  scores the ticked marks, up to its marks. (AI marking, when the learner turns it on, will tick the same guide.)
- A guide's points are specific to the scenario (figures, causes, consequences), as ACCA's marking schemes are, and
  credit each valid point once; the points add up to at least the task's marks.
- Section C questions come from `exam.crAreas`; the mock and "Section C only" draw one per area.

## Glossary (tap-to-define)

Each paper has `data/glossary.js` (`window.ACCA_<PAPER>_GLOSS = [ { t, d, p, tap?, plain } ]`), written by
`node acca/tools/build_glossary.js [paper]` from the `terms` of the live lessons: one entry per term, `p` the part that
first teaches it. The study pages (not the mock, which stays like the exam) mark the first time a term appears in a
lesson card, a question or an answer sheet; a tap shows `d` in a card at the foot of the screen. A part's page lists
the terms it teaches ("Key terms") as a warm-up before its lessons.

- `d`: plain English for learners who study in a second language: only very common words (the Longman Defining
  Vocabulary of about 2,000 words is the model), no word harder than the term, at most 30 words; exactly right as
  ACCA teaches it for that paper, keeping any condition that matters. Original wording.
- `tap: 0`: an everyday word whose ordinary meaning is all a reader needs (not marked in the text, still listed).
- `plain: 1` once `d` has been rewritten and reviewed; `check_paper.js` warns while any is 0 and fails on a missing
  entry, a definition over 30 words or a bad `tap`.
- After lessons gain or lose terms, run `build_glossary.js`: it keeps the definitions already written and adds new
  terms with their lesson definition and `plain: 0`.

## LW (Corporate and Business Law, Global variant LW-GLO)

The exam (ACCA's LW-GLO syllabus and study guide, September 2026 to June 2027, unchanged from the year before; read
2026-11-22, UTC): 120 minutes, pass mark 50%. Section A: 25 objective test questions of 2 marks and 20 of 1 mark.
Section B: 5 multi-task questions of 6 marks, not tied to areas. LW has country variants; the app teaches the Global
one (owner's choice, 2026-11-22).

BT's shapes and marks apply (1- and 2-mark questions, the shape table above), with these differences:

- No number entry (`check_paper.js` fails on `num`): the law exam asks no calculations.
- Multi-task questions in any area: a short scenario (a contract, a company, a director's conduct) and tasks of 1 or 2
  marks adding up to 6 (most often three of 2 marks); ids `mtq-<part>-NN`, `area` the part's area.
- Law as ACCA's LW-GLO exam tests it (revised 2026-11-22 after reading ACCA's LW-GLO specimen, its answers and the
  examiner's reports for 2020-21 to 2023-24): general principles of common law, the three legal systems (common, civil
  and Sharia law come up in every exam), the CISG, Incoterms and UNCITRAL as the guide names them, and company and
  insolvency law on the English model, which ACCA's own GLO items use by default. So, as ACCA's items do: name the
  UK statute and section where the exam does (Insolvency Act 1986 s.122, s.213 fraudulent trading, s.214 wrongful
  trading; the Company Directors Disqualification Act 1986; the Bribery Act 2010; the Money Laundering Regulations
  2017; the Economic Crime and Corporate Transparency Act 2023 and its failure-to-prevent-fraud offence), the
  Registrar of Companies and the Secretary of State, and the exact figures the examiners test (a statutory demand for a debt of(
  )more than £750; 14 and 21 days' notice; ordinary, special and written resolutions and their majorities, votes cast
  against votes entitled to be cast; 100% of members to re-register as unlimited; a compulsory winding-up starts at
  the petition). Law as it now stands; a contested point is not tested. Cases the guide names may be used (a case
  name and its point are facts); no case report, textbook or ACCA wording is copied.
- Shapes as ACCA's LW-GLO specimen sets them: a 1-mark question is one answer of 3 (no True/False pair, no TWO of 3:
  `check_paper.js` warns on both); 2-mark questions as BT's; NOT questions are common in the exam (about a third of
  the specimen; aim for a fifth); numbered statements ("1 and 3 only") are welcome. A multi-task question's tasks are
  of 1, 2 or 4 marks (a 4-mark task is a grid of 2-4 rows), adding up to 6.
- Lessons: a `visual` where a structure helps (the elements of a contract, a company's organs, the order of
  creditors in a liquidation); an `example` that applies a rule to facts step by step, for the outcomes that ask for
  application.

## FR (Financial Reporting)

The exam (ACCA's FR syllabus and study guide, September 2026 to June 2027, unchanged from the year before; read
2026-11-23, UTC): 180 minutes, 100 marks, pass mark 50%. Section A: 15 objective test questions of 2 marks. Section B:
3 cases, each five objective test questions of 2 marks on one scenario (a multi-task question of 10 marks, tasks of 2
marks: `check_paper.js` enforces it). Section C: 2 constructed-response questions of 20 marks, one on interpreting
financial statements (area C) and one on preparing them, for a single entity or a group (area D). IFRS as examined
(the standards ACCA lists as examinable for the session; IFRS 18 is examinable in FR from September 2025, per ACCA's
technical article, so statements use its categories and subtotals and IAS 7 as amended with it); MA and FA's calculation rules apply (2-mark Section A
questions, `num` and number-option `mc`, tables in `table`).

## AA (Audit and Assurance)

The exam (ACCA's AA syllabus and study guide, September 2026 to June 2027, unchanged from the year before; read
2026-11-23, UTC; AA has one version, set on the International Standards on Auditing): 180 minutes, 100 marks, pass
mark 50%. ACCA's Section A: 3 objective test cases of 10 marks, each five 2-mark questions on one scenario (the engine's
`mtq`, shown as Section A: `exam.sections`). ACCA's Section B: one constructed-response question of 30 marks and two of
20 (`cr`, `crMarksList: [30, 20, 20]`), mostly on planning and risk, internal control and evidence, and also ethics,
going concern and reporting. No standalone single questions in the real exam; the app's per-outcome questions are for
practice (2 marks, BT's word shapes, a few calculations: materiality, sample sizes, ratios used in analytical review).
- Section B tasks are mostly `write` (explain audit risks and the auditor's responses; identify control deficiencies,
  their implications and recommendations, and tests of controls; describe substantive procedures; ethical threats and
  safeguards; going concern indicators; the auditor's report and its modifications), with marking guides that credit
  points as ACCA's do (e.g. 1 mark a well-described procedure; half for the risk and half for the response).
- ISAs as ACCA examines them; no ISA paragraph numbers needed; current IESBA Code for ethics.

## PM (Performance Management)

The exam (ACCA's PM syllabus and study guide, September 2026 to June 2027; read 2026-11-24, UTC): 180 minutes, 100
marks, pass mark 50%. Section A: 15 objective test questions of 2 marks. Section B: 3 objective test cases of 10
marks, each five 2-mark questions on one scenario. Sections A and B may come from any area. Section C: 2
constructed-response questions of 20 marks: one from performance measurement and control (area E), the other from
decision-making techniques and/or budgeting and control (areas C and D), either possibly touching area A or B5
(`crAreas: ['e', 'cd']`: one question from each entry; an entry may name several areas). The exam gives a formulae
sheet (regression, the learning curve, the demand curve) and no tables: acca/shared/formulae.js shows PM's sheet on
PM's pages (`<body data-paper="pm">`). MA and FR's calculation rules apply (2-mark Section A questions, `num` and
number-option `mc`, data in `table`).
- Section C questions mix calculations (`fill` for a statement or schedule to complete, `num`) and discussion
  (`write`: explain, evaluate, advise, with a marking guide of 1-mark points, more points than marks, and a full model
  answer specific to the scenario). Typical shapes: a divisional performance appraisal (ROI, RI, ratios, then
  comment), transfer pricing between divisions, a balanced scorecard or non-financial measures, variance
  reconciliation with planning and operational variances, mix and yield, budgeting methods, CVP with several
  products, limiting factors and linear programming, pricing with the demand curve, relevant costing, decisions under
  risk (expected values, maximin, maximax, minimax regret).

## FM (Financial Management)

The exam (ACCA's FM syllabus and study guide, September 2026 to June 2027, unchanged from the year before; read
2026-11-24, UTC): 180 minutes, 100 marks, pass mark 50%. Section A: 15 objective test questions of 2 marks. Section B:
3 objective test cases of 10 marks (five 2-mark questions on one scenario). Sections A and B may come from any area.
Section C: 2 constructed-response questions of 20 marks, mainly from working capital management, investment appraisal
and business finance (areas C, D and E: `crAreas: ['cde', 'cde']`; the mock never sets the same question twice and
takes two different areas when it can). The exam gives ACCA's FM formulae sheet (EOQ, Miller-Orr, CAPM, the asset beta,
the growth model, Gordon's growth approximation, WACC, Fisher, purchasing power and interest rate parity) and the
present value and annuity tables: acca/shared/formulae.js shows them on FM's pages. Discount factors in questions are
the tables' 3-decimal factors (or are given). MA and FR's calculation rules apply.
- Section C questions mix calculations (`fill` for an NPV or working capital schedule to complete, `num`) and
  discussion (`write`: explain, evaluate, advise, with a marking guide of 1-mark points, more points than marks, and a
  full model answer specific to the scenario). Typical shapes: NPV with inflation, tax and working capital, then
  discussion; WACC with CAPM and the dividend growth model; receivables or inventory policy (EOQ, discounts, factoring);
  cash management (Miller-Orr, cash budgets); financing choices (rights issue, debt, gearing, EPS effects); lease or
  buy; capital rationing; sensitivity analysis.

## TX (Taxation, UK variant)

The exam (ACCA's TX-UK syllabus and study guide, June 2026 to June 2027; examinable documents and tax tables for
exams from 1 June 2026 to 31 March 2027 and June 2027: Finance Act 2025, tax year 2025/26; read 2026-11-24, UTC): 180
minutes, 100 marks, pass mark 50%. Section A: 15 objective test questions of 2 marks. Section B: 3 objective test
cases of 10 marks. Section C: one constructed-response question of 10 marks (any area) and two of 15 marks, one on
income tax (area B) and one on corporation tax (area E): `crMarksList: [10, 15, 15]`, `crAreas: ['abcdef', 'b', 'e']`
(one entry per size: entry i names the areas of question i; check_paper.js enforces it). The exam gives the tax rates
and allowances in acca/tx/data/rates.js (facts from ACCA's TX-UK tax tables), shown by acca/shared/formulae.js on
TX's pages; content uses exactly those figures, and anything not in the table (e.g. the trading allowance, class 2
NIC, which are outside the syllabus) is not used. Money in £, workings to the nearest £ (the table's first
supplementary instruction), apportionments to the nearest month, the tax year 2025/26 and company accounting periods
ending in the financial year 2025 unless an item says otherwise. MA and FR's calculation rules apply.
- Section C questions mix `fill` computations (an income tax, corporation tax, CGT, IHT or VAT computation to
  complete, every total adding up) and short `write` explanations where TX asks for them (e.g. advice, the reason for
  a treatment), with marking guides of 1-mark points; most marks are for computations, as in TX.
