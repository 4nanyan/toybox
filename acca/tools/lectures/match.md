# Matching OpenTuition lectures to a paper's outcomes

The brief an agent follows to write `acca/tools/lectures/map/<paper>.json`, from which
`node acca/tools/lectures/build.js` makes `acca/<paper>/data/lectures.js`. A second agent then checks every match
against the same rules (`"rev": ["match", "check"]` once both have passed).

Inputs (read-only):
- `acca/tools/lectures/raw/<paper>.json` (written by fetch.js): OpenTuition's chapters for the paper. Each chapter
  has sections in page order (`{ anchor, title, level, videos: [[youtubeId, seconds], ...] }`). A video belongs to the
  section heading it sits under; videos under "(intro)" introduce the chapter. Some papers have one video per
  chapter (covering the whole chapter), others one per section.
- `acca/<paper>/data/outcomes.js`: the app's syllabus, `window.ACCA_<PAPER> = { areas: [{ id, parts: [{ id,
  outcomes: [{ id, ref, text, off? }] }] }] }`. Outcomes with `off: true` are left out.

Output: `acca/tools/lectures/map/<paper>.json`:

```
{ "o": { "<outcomeId>": { "v": ["<youtubeId>", ...], "ch": <chapter n> }, ... },
  "unused": ["<youtubeId>", ...], "notes": "<one or two sentences>" }
```

Rules:
- Every live outcome gets an entry. `v`: the videos that teach that outcome, best first, at most 4; `[]` when no
  video covers it. `ch`: the chapter whose page best covers the outcome (always set, even when `v` is empty).
- A video may serve several outcomes; an outcome may take videos from different chapters.
- Match on substance (the section title, the chapter title, the outcome text), not on shared words alone. When a
  paper has one video per chapter, that chapter's video goes to every outcome the chapter covers.
- A practice-question or worked-answer video (under "Example", "Practice questions", "Check answer", or a section
  that is a question walk-through) counts only if it works an example on that outcome's topic, after the teaching
  videos.
- `unused`: every video id given to no outcome.
- A wrong video is worse than none: when unsure, leave it out and rely on `ch`.
- Check the file before handing it back: valid JSON; every live outcome id present and no other; every id in `v`
  in the raw file.

How to read a chapter page: where a chapter has fewer videos than sections, a video sits at the start of a run of
sections and covers them up to the next section with a video (the first matchers' reading, kept by the check).

Sections of a long video (papers with one video per chapter, BT and AA): `raw/segments/<paper>.json` =
`{ "<videoId>": [{ "start": <seconds>, "title": "<a few words>" }, ...] }`, the first at 0, found in the video's
captions (fetched with youtube-transcript-api into a folder outside the repository; the captions are OpenTuition's and
are never committed: only the moments and the short titles, written in our own words). An entry of `v` may then be
`["<youtubeId>", <startSeconds>]`: the outcome plays from that moment (a section's start, or the 20-second block
where its topic begins inside one). 0, or the plain id, plays the whole video: used when the outcome covers most of
it or no single section fits. A wrong start is worse than none. One agent per group of chapters gives the starts,
a second checks each start against the captions (within about 40 s); build.js adds `[start, the section's seconds,
its title]` to the video's tuple.

The check (second agent): read every entry of `map/<paper>.json` against the raw file and the outcome text; remove
a video that does not teach the outcome, add one that clearly does and was missed, correct `ch` where another
chapter fits better, keep `unused` right, then set `"rev": ["match", "check"]` and list what was changed in
`"checked"` (one line per change). Same file checks as above.
