# Timed sections for BT and AA

OpenTuition's BT and AA notes have one video per chapter (about 20 minutes each), so several outcomes opened the
same video at its start. With the moments where each topic begins, an outcome plays from its own part (YouTube's
`start=`). How it is done: match.md, "Sections of a long video".

State (2026-11-30, UTC):
- **BT: done.** 20 videos split into 139 sections (raw/segments/bt.json); 73 of the 111 outcome-video links play
  from a section (72 outcomes), the rest from the start. Matched by four agents, checked by four (one change).
- **AA: most done.** 11 of its 16 videos of 15 minutes or more are split (89 sections); 48 outcomes play from a
  section (three agents matched, two checked; one change). The other 5 long videos wait for their captions: YouTube
  refused caption requests from the build machine after about 30 in a row.
- **TX, FA, LW, MA, FR: waiting for captions.** Their videos of 15 minutes or more (TX 54, FA 43, MA 32, FR 32,
  LW 21) are queued; fetch them one at a time, 45 s apart, waiting 30 minutes when refused. Then per paper:
  sections (one agent per about 10 videos), starts (one agent per about 25 outcomes), the check, build, release.

Captions: `acca/tools/lectures/captions.py <tmp folder> aa tx fa lw ma fr` (its header says how to install
`youtube-transcript-api` into a temporary folder); it queues every long video without sections yet, and can be run
again and again. On 2026-11-30 YouTube refused this IP from about 01:30 to at least 05:00 (UTC) after about 30 quick
requests in the morning: start it on a fresh day, and never fetch fast. yt-dlp 2025.10.14, the last that runs on the Mac's Python 3.9, no longer reads
YouTube. The captions stay outside the repository: they are OpenTuition's lectures.

The player (lecture.js): a section starts at its start and stays inside it: iOS ignores YouTube's `end=`, so the page
listens to the player's time through YouTube's iframe messages (`enablejsapi=1`; no script loaded from YouTube),
jumps back to the start when moved before it, and at the end pauses and goes back to the start. Checked in Node with
a stand-in player, and by the owner on an iPhone (Safari, 2026-11-30): starts, stays inside, pauses at the end.
YouTube's ads cannot be removed in the embedded player (it never knows the viewer's account; Safari blocks the
cookies); an "Open in YouTube" link was tried and dropped at the owner's word.

The other five papers already have a video per section; decide later whether they need this too.
