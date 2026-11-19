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
