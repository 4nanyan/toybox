# Timed sections for BT and AA

OpenTuition's BT and AA notes have one video per chapter (about 20 minutes each), so several outcomes opened the
same video at its start. With the moments where each topic begins, an outcome plays from its own part (YouTube's
`start=`). How it is done: match.md, "Sections of a long video".

State (2026-11-30, UTC):
- **BT: done.** 20 videos split into 139 sections (raw/segments/bt.json); 73 of the 111 outcome-video links play
  from a section (72 outcomes), the rest from the start. Matched by four agents, checked by four (one change).
- **AA: waiting for captions.** YouTube refused caption requests from the build machine after about 30 in a row;
  12 of the 30 AA videos are fetched (outside the repository). Fetch the rest a few at a time, 20 s apart, then:
  sections (one agent per 10 videos), starts (one agent per group of chapters), the check, build, release.

Captions: `youtube-transcript-api` (pip, into a temporary folder), `YouTubeTranscriptApi().fetch(id,
languages=['en', 'en-GB', 'en-US'])`. yt-dlp 2025.10.14, the last that runs on the Mac's Python 3.9, no longer reads
YouTube. The captions stay outside the repository: they are OpenTuition's lectures.

Not checked: the sheet in a real browser (the Mac had no browser for Playwright; lecture.js was run in Node against
the built data with a stand-in page: titles, "from m:ss · n min", the player's `start`).

The other five papers already have a video per section; decide later whether they need this too.
