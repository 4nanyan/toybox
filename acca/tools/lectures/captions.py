# Fetches the English captions of the papers' long lecture videos (15 minutes or more, used in map/<paper>.json) into a
# folder OUTSIDE the repository (the captions are OpenTuition's and are never committed), for finding the sections
# (match.md, "Sections of a long video"). One video at a time, 45 s apart; when YouTube refuses, it waits 30 minutes
# and tries the same video again; it stops after 110 minutes (run it again to go on: videos already fetched are skipped).
#   pip install --target <tmp>/pylib youtube-transcript-api
#   PYTHONPATH=<tmp>/pylib python3 acca/tools/lectures/captions.py <tmp>/captions aa tx fa lw ma fr
# Writes <out>/caps/<id>.json, <out>/txt/<id>.txt (20-second blocks, "m:ss text"), <out>/<paper>-videos.txt (each
# video's chapter and section headings, for the agents) and <out>/progress.txt.
import json, os, sys, time
from youtube_transcript_api import YouTubeTranscriptApi
HERE = os.path.dirname(os.path.abspath(__file__))
out, papers = os.path.abspath(sys.argv[1]), sys.argv[2:]
for d in ('caps', 'txt'): os.makedirs(os.path.join(out, d), exist_ok=True)
queue = []
for p in papers:
    raw = json.load(open(os.path.join(HERE, 'raw', p + '.json')))
    mp = json.load(open(os.path.join(HERE, 'map', p + '.json')))['o']
    seg = os.path.join(HERE, 'raw', 'segments', p + '.json')
    done = json.load(open(seg)) if os.path.exists(seg) else {}
    L, lines = {}, []
    for c in raw['chapters']:
        heads = '; '.join(s['title'] for s in c['sections'] if s['anchor'])
        for s in c['sections']:
            for v in s['videos']:
                L[v[0]] = v[1]
                lines.append('%s | %d s | chapter %d %s | under section: %s | the chapter sections: %s' % (v[0], v[1], c['n'], c['title'], s['title'], heads))
    open(os.path.join(out, p + '-videos.txt'), 'w').write('\n'.join(lines) + '\n')
    for e in mp.values():
        for v in e['v']:
            i = v if isinstance(v, str) else v[0]
            if L[i] >= 900 and i not in done and (p, i) not in queue: queue.append((p, i))
api, t0 = YouTubeTranscriptApi(), time.time()
left = lambda: time.time() - t0 < 110 * 60
log = lambda m: open(os.path.join(out, 'progress.txt'), 'a').write(time.strftime('%Y-%m-%d %H:%M ') + m + '\n')
def txt(vid, s):
    rows, cur, buf = [], None, []
    for e in s:
        b = int(e['start'] // 20) * 20
        if b != cur:
            if buf: rows.append('%d:%02d %s' % (cur // 60, cur % 60, ' '.join(buf)))
            cur, buf = b, []
        buf.append(e['text'].replace('\n', ' '))
    if buf: rows.append('%d:%02d %s' % (cur // 60, cur % 60, ' '.join(buf)))
    open(os.path.join(out, 'txt', vid + '.txt'), 'w').write('# length %d s\n' % (s[-1]['start'] + s[-1]['duration']) + '\n'.join(rows) + '\n')
log('%d videos to fetch' % len(queue))
for p, vid in queue:
    if os.path.exists(os.path.join(out, 'caps', vid + '.json')): continue
    while left():
        try:
            s = api.fetch(vid, languages=['en', 'en-GB', 'en-US']).to_raw_data()
            json.dump(s, open(os.path.join(out, 'caps', vid + '.json'), 'w')); txt(vid, s); log('%s %s ok' % (p, vid)); break
        except Exception as e:
            n = type(e).__name__
            log('%s %s %s, waiting 30 min' % (p, vid, n)); time.sleep(1800)
    if not left(): log('stopped after 110 min'); sys.exit(0)
    time.sleep(45)
log('queue done')
