"""Group a level's words into themed parts of about 50 and write the part breaks into its words file.

Usage (from the repo root): python3 chinese/tools/group_words.py <N>
Each word gets a theme (themes.classify: English keywords, then characters, then part of speech). A theme
with more than about 60 words fills parts of its own in frequency order (Basics, Going further); smaller
themes share a part. Inside a part words keep their
frequency order. The words file gets "=== part: <theme>[+<theme>…]" lines; build_level.py names the parts.
Rerun build_level.py afterwards.
"""
import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from themes import classify, ORDER

n = int(sys.argv[1])
SP = 'chinese/data/src/'
tsv = f'chinese/data/hsk{n}.tsv'
freq = [l.split('\t')[0] for l in open(tsv, encoding='utf-8') if not l.startswith('#')]
rank = {w: i for i, w in enumerate(freq)}
pos = {l.split('\t')[0]: l.split('\t')[3] for l in open(tsv, encoding='utf-8') if not l.startswith('#')}
lines = [l.rstrip('\n') for l in open(SP + f'hsk{n}-words.txt', encoding='utf-8') if l.strip() and not l.startswith('#') and not l.startswith('===')]
row = {l.split('|')[0]: l for l in lines}
assert sorted(row) == sorted(freq), set(row) ^ set(freq)

by = {t: [] for t in ORDER}
for w in sorted(row, key=rank.get):
    by[classify(row[w].split('|')[2], pos.get(w), w)].append(w)

T, BIG, MAX = 50, 62, 66
parts = []  # (themes, words)
cur_t, cur_w = [], []
def close():
    global cur_t, cur_w
    if cur_w: parts.append((cur_t, cur_w))
    cur_t, cur_w = [], []
for t in ORDER:
    ws = by[t]
    if not ws: continue
    if len(ws) > BIG:
        close()
        k = max(2, round(len(ws) / T))
        # Split in frequency order: the first part has the commoner words (Basics), the next ones go further
        q, r = divmod(len(ws), k); start = 0
        for i in range(k):
            size = q + (1 if i < r else 0)
            parts.append(([f'{t}#{i + 1}'], ws[start:start + size]))
            start += size
        continue
    if len(cur_w) + len(ws) > MAX: close()
    cur_t.append(t); cur_w += ws
close()
# A small leftover part joins the part before it when that part is also a mix of small themes
fixed = []
for themes, ws in parts:
    if fixed and len(ws) < 25 and not any('#' in x for x in fixed[-1][0] + themes) and len(fixed[-1][0]) + len(themes) > 1 and len(fixed[-1][1]) + len(ws) <= 75 and fixed[-1][0][-1] != themes[0]:
        fixed[-1] = (fixed[-1][0] + themes, fixed[-1][1] + ws)
    else:
        fixed.append((themes, ws))
parts = fixed

out = [f'# HSK {n} words grouped by theme with group_words.py; "=== part: <themes>" starts each part.\n']
for themes, ws in parts:
    out.append('=== part: ' + '+'.join(themes) + '\n')
    out += [row[w] + '\n' for w in ws]
open(SP + f'hsk{n}-words.txt', 'w', encoding='utf-8').writelines(out)
print(n, len(parts), 'parts:', ', '.join(f"{'+'.join(t)} {len(w)}" for t, w in parts))
