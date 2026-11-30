# Next: timed sections for BT and AA

OpenTuition's BT and AA notes have one video per chapter (about 20 minutes each), so several outcomes open the
same video at its start. With the moments where each topic begins, every outcome can play from its own part
(YouTube's `start=`).

Run this on a computer with an ordinary home connection: from the cloud build machine YouTube is blocked. The
captions are free, and Claude reads them to find the sections (no other AI service is needed).

1. Install yt-dlp at a fixed version (`pip install yt-dlp==<version>`; note the version here when done).
2. For every video id in `raw/bt.json` and `raw/aa.json`, fetch the English captions with their times:
   `yt-dlp --skip-download --write-auto-subs --write-subs --sub-langs en --sub-format vtt -o "<tmp>/%(id)s" https://www.youtube.com/watch?v=<id>`
3. Keep the captions outside the repository (a temporary folder): they are OpenTuition's lectures and are not
   committed.
4. From the captions, write `raw/segments/<paper>.json` = `{ "<videoId>": [{ "start": <seconds>, "title": "<a few
   words>" }, ...] }`: only the moments and short titles, the first at 0.
5. Extend the map: an entry of `v` may be `["<videoId>", <startSeconds>]`. One agent matches each outcome to its
   section, a second checks every match (add the rule to match.md).
6. Code:
   - `build.js`: add the start to the end of each video's tuple.
   - `acca/shared/lecture.js`: play `embed/<id>?start=<s>`; show "from 12:30 · 4 min" (the section's length) in the
     sheet and the section's length on the outcome's line.
   - `acca/tools/check_paper.js`: 0 ≤ start < the video's length.
7. Check and release:
   - `node acca/tools/check_paper.js`, `node acca/tools/test_score.js`, `node shared/tools/tests/ui.js`
   - versions: `node acca/tools/bump_data.js`, `node shared/tools/bump.js --same acca/shared/*.css acca/shared/*.js`,
     `node shared/tools/bump_build.js`
   - check the commit author (noreply) and the diff, then push.

The other five papers already have a video per section; decide later whether they need this too.
