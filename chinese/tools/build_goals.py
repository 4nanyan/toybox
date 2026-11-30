"""Build the Chinese part goals from chinese/data/src/part-goals.txt.

Writes chinese/<level>/goals.js, one small file per level next to its data (read by the study app, which loads
only the level of the part it shows), and the PART_GOALS block in shared/part-goals.js (read by the level pages:
only the "can" line of each part, which is all they show).
Run from the repository root: python3 chinese/tools/build_goals.py
When a level's goals.js changes, bump its ?v= in chinese/study/index.html (one version for every level).
Only English is written (the only UI language). A line gives "why" and "can" in English; an older line with
more languages (why en|fr|ja|ko|can en|fr|ja|ko[|why de|can de]) is read for its two English texts only.
"""
import json, os, re

SRC, TB = 'chinese/data/src/part-goals.txt', 'shared/part-goals.js'
OUT = 'chinese/{level}/goals.js'  # the set zh-hsk1 lives in chinese/hsk1/

tb = open(TB, encoding='utf-8').read()
# Part sizes per set, from the catalog (shared/toybox.js): makeParts('chinese/study/', 'zh-hsk1', { words: [51, 50], ... })
sizes = {}
for set_id, counts in re.findall(r"makeParts\('chinese/study/', '([a-z0-9-]+)', \{([^}]*)\}", open('shared/toybox.js', encoding='utf-8').read()):
    sizes[set_id] = {k: len(v.split(',')) for k, v in re.findall(r'(\w+): \[([^\]]*)\]', counts)}

goals = {}
for l in open(SRC, encoding='utf-8'):
    l = l.rstrip('\n')
    if not l.strip() or l.startswith('#'):
        continue
    key, ex, *f = l.split('|')
    set_id, kind, n = key.split(' ')
    assert len(f) in (2, 8, 10), ('"why" and "can" in English needed', key)
    assert set_id in sizes and kind in sizes[set_id] and 1 <= int(n) <= sizes[set_id][kind], ('no such part', key)
    why, can = {'en': f[0]}, {'en': f[1] if len(f) == 2 else f[4]}
    assert why['en'].strip() and can['en'].strip(), ('"why" and "can" in English needed', key)
    assert all(('{ex}' in w) == bool(ex) for w in why.values()), ('{ex} in every "why" when there is an example', key)
    parts = goals.setdefault(set_id, {}).setdefault(kind, [None] * sizes[set_id][kind])
    assert parts[int(n) - 1] is None, ('twice', key)
    parts[int(n) - 1] = {'ex': ex, 'why': why, 'can': can}
for set_id, kinds in goals.items():
    for kind, parts in kinds.items():
        assert all(parts), ('give every part of a kind a goal, or none', set_id, kind)

# One file per level of the study app (also for a level without goals yet, so the page never asks for a missing file)
changed = []
for set_id in sizes:
    path = OUT.format(level=set_id[len('zh-'):])
    text = ('// Why each part of this level is worth learning and what you can do after it. Written for this repo.\n'
            '// Built by chinese/tools/build_goals.py from chinese/data/src/part-goals.txt; do not edit by hand.\n'
            'window.ZH_GOALS = ' + json.dumps({set_id: goals.get(set_id, {})}, ensure_ascii=False, separators=(',', ':')) + ';\n')
    if not os.path.exists(path) or open(path, encoding='utf-8').read() != text:
        changed.append(path)
        with open(path, 'w', encoding='utf-8') as o:
            o.write(text)

# The level pages show only the "can" line of a goal, so only that goes to shared/part-goals.js
can = lambda kinds: {k: [{'can': g['can']} for g in gs] for k, gs in kinds.items()}
a, b = tb.index('  // BEGIN PART_GOALS'), tb.index('  // END PART_GOALS')
block = ['  // BEGIN PART_GOALS (written by chinese/tools/build_goals.py from chinese/data/src/part-goals.txt; do not edit by hand)',
         '  const PART_GOALS = {'] + [f"    '{k}': {json.dumps(can(v), ensure_ascii=False, separators=(',', ':'))}," for k, v in goals.items()] + ['  };', '']
open(TB, 'w', encoding='utf-8').write(tb[:a] + '\n'.join(block) + tb[b:])
print(len(goals), 'sets,', sum(len(p) for k in goals.values() for p in k.values()), 'parts')
if changed:
    print('changed (bump goals.js?v= in chinese/study/index.html):', ', '.join(changed))
