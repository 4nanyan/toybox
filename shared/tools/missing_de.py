"""Count the course content that still has no German (de), per course and level.

German is prepared as a page language but kept out of every picker (`hidden: true`, see ROADMAP.md, Language
plan). Until a text has German the pages show English for it. This script counts what is still missing, so the
content work can be planned level by level.

Usage (from the repo root; needs Node.js to read the data files):
    python3 shared/tools/missing_de.py            a table per course and level
    python3 shared/tools/missing_de.py --total    one line per course

What counts as one text:
- sentence levels (sentences/data/*.js): a row (sentence, word or reading question) when the data has no "de"
  column (`@cols` in sentences/src), a conversation context line likewise, and every note, lesson section, part
  goal, part title and reading text that has other languages but no "de";
- Chinese levels (chinese/<level>/data.js, reading.js, chinese/study/lessons, chinese/data/goals.js): the data
  rows read meanings by position (LI in chinese/study/index.html has no German position yet), so every meaning,
  translation, note and hint counts until the data gains a German position (then mark it in POSITIONAL_DE below);
  lessons, goals, titles and reading texts count per object with other languages but no "de";
- chinese/data/word-notes.js (character notes shared by every Chinese level) is counted on its own line.
The part names and goals in shared/toybox.js (PART_TITLES, SENT_PARTS, PART_GOALS) are written from these sources
by the build scripts, so they are not counted twice.
"""
import json
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
LANGS = {'en', 'fr', 'zh-Hans', 'ja', 'ko', 'es'}
# Chinese data that has gained a German position (none yet): {'hsk1', ...}
POSITIONAL_DE = set()
# Texts per row in the Chinese data that are read by position
ZH_ROW_TEXTS = {'words': 1, 'grammar': 2, 'examples': 1, 'talk': 2, 'initials': 1, 'finals': 1,
                'idioms': 1, 'phrases': 1, 'expressions': 1, 'address': 1, 'screen': 1}
COURSE_OF = {'en': 'English', 'fr': 'French', 'es': 'Spanish', 'ko': 'Korean', 'ja': 'Japanese'}

LOADER = r"""
const fs = require('fs'), vm = require('vm');
const window = {};
const ctx = vm.createContext({ window });
for (const f of process.argv.slice(1)) {
  // A file that does not run (a draft cut short) is reported and skipped
  try { vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f }); } catch (e) { console.error(`skipped ${f}: ${e.message}`); }
}
process.stdout.write(JSON.stringify(window));
"""


def load(*paths):
    """Runs the data files in Node with a bare `window` and returns what they put on it."""
    out = subprocess.run(['node', '-e', LOADER, *paths], cwd=ROOT, capture_output=True, text=True, check=True)
    if out.stderr:
        sys.stderr.write(out.stderr)
    return json.loads(out.stdout)


def keyed_missing(obj, skip=()):
    """Counts objects keyed by language (two or more of LANGS) that have no "de", anywhere inside obj."""
    n = 0
    if isinstance(obj, dict):
        if len(LANGS & set(obj)) >= 2:
            return 0 if 'de' in obj else 1
        for k, v in obj.items():
            if k not in skip:
                n += keyed_missing(v)
    elif isinstance(obj, list):
        for v in obj:
            n += keyed_missing(v)
    return n


def live_ids():
    """The levels the catalog (shared/toybox.js) links to."""
    with open(os.path.join(ROOT, 'shared', 'toybox.js'), encoding='utf8') as f:
        src = f.read()
    ids = set(re.findall(r"makeParts\('[a-z/]+', '([a-z0-9-]+)'", src))
    # English and French C2 share sentences/data/c2.js
    if ids & {'en-c2', 'fr-c2'}:
        ids.add('c2')
    return ids


def sentence_levels(live):
    rows = []
    folder = os.path.join(ROOT, 'sentences', 'data')
    for name in sorted(os.listdir(folder)):
        if not name.endswith('.js'):
            continue
        D = load(os.path.join('sentences', 'data', name))['SENTENCES']
        lid = D.get('id') or name[:-3]
        prefix = lid.split('-')[0]
        course = COURSE_OF.get(prefix, 'English and French (shared)')
        has_de = 'de' in (D.get('cols') or [])
        count = {
            'rows': 0 if has_de else sum(len(r) for r in D.get('rows', {}).values()),
            'context': 0 if has_de else sum(len(r) for r in (D.get('ctx') or {}).values()),
            'notes': keyed_missing(D.get('notes')),
            'lessons': keyed_missing(D.get('lessons')),
            # A goal's example ("ex") is in the language(s) taught, never in German (C2: en and fr)
            'goals': keyed_missing([{k: v for k, v in g.items() if k != 'ex'} for gs in (D.get('goals') or {}).values() for g in gs]),
            'titles': keyed_missing(D.get('titles')),
            'texts': keyed_missing(D.get('texts')),
        }
        rows.append((course, lid, lid in live, count))
    return rows


def chinese_levels(live):
    rows = []
    goals = load(os.path.join('chinese', 'data', 'goals.js'))['ZH_GOALS']
    lesson_files = [os.path.join('chinese', 'study', 'lessons', f)
                    for f in sorted(os.listdir(os.path.join(ROOT, 'chinese', 'study', 'lessons'))) if f.endswith('.js')]
    lessons = load(os.path.join('chinese', 'study', 'lessons.js'), *lesson_files)
    for lvl in sorted(os.listdir(os.path.join(ROOT, 'chinese'))):
        data = os.path.join('chinese', lvl, 'data.js')
        if not os.path.exists(os.path.join(ROOT, data)):
            continue
        D = load(data)['ZH_LEVEL']
        positional = 0
        if lvl not in POSITIONAL_DE:
            for kind, per in ZH_ROW_TEXTS.items():
                positional += per * len(D.get(kind) or [])
            positional += sum(1 for v in (D.get('gloss') or {}).values() if isinstance(v, list) and any(v[1:]))
            positional += len(D.get('situations') or {})
        reading_rows, reading_texts = 0, 0
        rpath = os.path.join(ROOT, 'chinese', lvl, 'reading.js')
        if os.path.exists(rpath):
            R = load(os.path.join('chinese', lvl, 'reading.js'))['ZH_READING']
            reading_rows = 0 if lvl in POSITIONAL_DE else len(R.get('rows') or [])
            reading_texts = keyed_missing(R.get('texts')) + keyed_missing(R.get('titles'))
        lesson = keyed_missing((lessons.get('ZH_GRAMMAR_LESSONS') or {}).get(lvl)) + \
            keyed_missing((lessons.get('ZH_TALK_LESSONS') or {}).get(lvl))
        if lvl == 'pinyin':
            lesson += keyed_missing(lessons.get('ZH_LESSONS'))
        count = {
            'rows': positional + reading_rows,
            'context': 0,
            'notes': 0,
            'lessons': lesson,
            'goals': keyed_missing(goals.get('zh-' + lvl)),
            'titles': keyed_missing(D.get('titles')) + (0 if isinstance(D.get('name'), str) else keyed_missing(D.get('name'))),
            'texts': reading_texts,
        }
        rows.append(('Chinese', 'zh-' + lvl, 'zh-' + lvl in live, count))
    N = load(os.path.join('chinese', 'data', 'word-notes.js'))['ZH_NOTES']
    rows.append(('Chinese', 'word notes (all levels)', True,
                 {'rows': 0, 'context': 0, 'notes': keyed_missing(N), 'lessons': 0, 'goals': 0, 'titles': 0, 'texts': 0}))
    return rows


def main():
    live = live_ids()
    rows = sentence_levels(live) + chinese_levels(live)
    cols = ['rows', 'context', 'notes', 'lessons', 'goals', 'titles', 'texts']
    if '--total' in sys.argv:
        totals = {}
        for course, _, is_live, c in rows:
            if is_live:
                totals[course] = totals.get(course, 0) + sum(c.values())
        for course in sorted(totals):
            print(f'{course}: {totals[course]}')
        print(f'All live levels: {sum(totals.values())}')
        return
    print('Content texts without German (live = linked from the catalog; draft and old levels are listed too)')
    print(f"{'course':<28} {'level':<24} {'live':<5} " + ' '.join(f'{c:>8}' for c in cols) + f" {'total':>8}")
    grand = 0
    for course, lid, is_live, c in sorted(rows, key=lambda r: (r[0], r[1])):
        total = sum(c.values())
        if is_live:
            grand += total
        print(f"{course:<28} {lid:<24} {'yes' if is_live else 'no':<5} " + ' '.join(f'{c[k]:>8}' for k in cols) + f' {total:>8}')
    print(f'Total for live levels: {grand}')


if __name__ == '__main__':
    main()
