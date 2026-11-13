"""Build the Chinese part goals from chinese/data/src/part-goals.txt.

Writes chinese/data/goals.js (read by the study app) and the PART_GOALS block in shared/part-goals.js
(read by the level pages). Run from the repository root: python3 chinese/tools/build_goals.py
German (de) is optional: two more texts at the end of a line, "why" and then "can".
"""
import json, re

SRC, OUT, TB = 'chinese/data/src/part-goals.txt', 'chinese/data/goals.js', 'shared/part-goals.js'
LANGS = ['en', 'fr', 'ja', 'ko']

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
    assert len(f) in (8, 10) and all(x.strip() for x in f), ('8 texts needed (10 with German)', key)
    assert set_id in sizes and kind in sizes[set_id] and 1 <= int(n) <= sizes[set_id][kind], ('no such part', key)
    why, can = dict(zip(LANGS, f[:4])), dict(zip(LANGS, f[4:8]))
    if len(f) == 10:
        why['de'], can['de'] = f[8], f[9]
    assert all(('{ex}' in w) == bool(ex) for w in why.values()), ('{ex} in every "why" when there is an example', key)
    parts = goals.setdefault(set_id, {}).setdefault(kind, [None] * sizes[set_id][kind])
    assert parts[int(n) - 1] is None, ('twice', key)
    parts[int(n) - 1] = {'ex': ex, 'why': why, 'can': can}
for set_id, kinds in goals.items():
    for kind, parts in kinds.items():
        assert all(parts), ('give every part of a kind a goal, or none', set_id, kind)

with open(OUT, 'w', encoding='utf-8') as o:
    o.write('// Why each Chinese part is worth learning and what you can do after it. Written for this repo.\n'
            '// Built by chinese/tools/build_goals.py from chinese/data/src/part-goals.txt; do not edit by hand.\n')
    o.write('window.ZH_GOALS = ' + json.dumps(goals, ensure_ascii=False, separators=(',', ':')) + ';\n')

a, b = tb.index('  // BEGIN PART_GOALS'), tb.index('  // END PART_GOALS')
block = ['  // BEGIN PART_GOALS (written by chinese/tools/build_goals.py from chinese/data/src/part-goals.txt; do not edit by hand)',
         '  const PART_GOALS = {'] + [f"    '{k}': {json.dumps(v, ensure_ascii=False, separators=(',', ':'))}," for k, v in goals.items()] + ['  };', '']
open(TB, 'w', encoding='utf-8').write(tb[:a] + '\n'.join(block) + tb[b:])
print(len(goals), 'sets,', sum(len(p) for k in goals.values() for p in k.values()), 'parts')
