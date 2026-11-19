# ACCA BT content format

One file per part: `acca/bt/data/<part>.js` (e.g. `a1.js`), one statement:

```js
(window.ACCA_BT_DATA = window.ACCA_BT_DATA || {}).a1 = { lessons: { ... }, questions: [ ... ], mtq: [ ... ] };
```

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

Writing: company and people names are made up; no "all of the above" / "none of the above"; options about the same
length (the key must not be the longest by habit); British English, as the exam.

## Multi-task questions: `mtq[]`

```js
{ id: 'mtq-a1-01', area: 'a', o: ['a1a', 'a1c'], scenario: 'A case of 60-150 words.', items: [ question, ... ], rev: [] }
```
Items are questions as above (ids `mtq-a1-01-1` ...), with marks adding up to 4. The exam's drop-down and gap-fill
items are `mc`; drag and drop is `match`; hot spot is `mr` or `mc`.

## The exam's shapes and styles (from ACCA's BT specimen exam and examiner's reports, read 2026-11-19)

`check_bt.js` enforces the shapes; the style mix is checked per part as warnings.

| Section A | 1 mark | 2 marks |
|---|---|---|
| `mc` | 3 options, or 2 as True/False or Yes/No | 4 options |
| `mr` | TWO of 3 | TWO of 4-5 (never THREE in Section A) |
| `match` | a grid of 2-3 rows | a grid of 2-4 rows: True/False, Yes/No, or each row to a category |

Multi-task questions: two tasks of 2 marks (a grid of 4 rows at half a mark each, TWO of 5-7, up to FOUR of 8, or a
two-column table drawn as a grid); within one area; scenario from none (a short list of quotes or statements) to
about 200 words; some built on a diagram described in words. Section B gives part marks (engine `partial`).

Styles to use in every part: gap fill (a stem with `________` and "Which word(s) correctly complete this
sentence?", about 30% of 1-mark items), True/False or Yes/No grids (about 20% of 2-mark items), numbered statement
pairs ("1 only / 2 only / Both 1 and 2 / Neither 1 nor 2", about 10%; such options keep their order), NOT / FALSE /
LEAST / MOST in capitals (about 5%; never a negative inside a statement), named-person scenarios of 40-90 words
(about a quarter), "According to <author> ..." when a model is tested. Options are short and parallel (terms from
one family). Every item has at least one distractor that differs from the key by a single qualifier (all, only,
any, must) or names the neighbouring term of the same model. The exam needs no calculator: number entry only in
economics, at most one per outcome, simple (a % change, a basic elasticity, an inflation rate).

A question taken out keeps its id with `off: true` (never deleted: ids.lock). An item whose stem, options or key
change loses its review stamps (`rev: []`) and is checked again.

## Lessons as a deck (2026-11-20)

The study app shows a lesson as a deck of cards: big idea, key points (two per card), the picture, terms (flip
cards), the worked example (one step per tap), watch out, and a quick check. Fields of `lessons[<outcome>]`:

- `tldr` (required): the whole outcome in one sentence of at most 140 characters.
- `cap` (required): the caption on the first card, at most 4 words and 22 characters (the caption style fails on long text).
- `icon` (required): one of `building people stakeholders scale law shield globe chart coins factory leaf cpu target
  layers arrows handshake search cycle flag lock book bulb warning money growth`.
- `points` (3-8): each `{ h, t }`: a heading of 1-5 words and a text of at most 40 words (`**bold**` allowed); one
  idea per point.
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
    `mrdown` (marginal revenue below demand, monopoly).
- `terms`, `example` as before.
- `traps`: each `{ wrong, right }`: the wrong idea in a few words, then what is right.
- `check` (required): `{ q, options: [3], answer, why }`: one easy question on the outcome, never one of its bank
  questions.
