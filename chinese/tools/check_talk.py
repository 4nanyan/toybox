"""Check the words used in chinese/data/src/hsk<N>-talk.txt against the HSK word lists.

Usage (from the repo root): python3 chinese/tools/check_talk.py <N>
Lists every word above level N or outside the HSK 1-6 lists (names, numbers spelled out,
compounds the longest-match split does not know), so each exchange can stay within its level.
A few such words per level are fine when the situation needs them; the build does not depend on this.
"""
import re, sys
n = int(sys.argv[1])
level = {}
for k in range(1, 7):
    for l in open(f'chinese/data/hsk{k}.tsv', encoding='utf-8'):
        if not l.startswith('#'):
            level.setdefault(l.split('\t')[0], k)
# Single characters that the 2025 lists only contain inside longer words but are basic on their own
BASIC = set('呀哦嗯啦哈么些儿子们')

def cut(t):
    i = 0
    while i < len(t):
        for L in range(min(5, len(t) - i), 0, -1):
            w = t[i:i + L]
            if L == 1 or w in level:
                yield w; i += L; break

above, outside, total = {}, {}, 0
for l in open(f'chinese/data/src/hsk{n}-talk.txt', encoding='utf-8'):
    if not l.strip() or l[0] in '#@=': continue
    c = l.rstrip('\n').split('|')
    for t in (c[1], c[2]):
        for w in cut(t):
            if not re.fullmatch(r'[一-鿿]+', w): continue
            total += 1
            k = level.get(w)
            if k is None and w not in BASIC: outside[w] = outside.get(w, 0) + 1
            elif k and k > n: above[w] = (k, above.get(w, (k, 0))[1] + 1)
print(f'HSK {n}: {total} words checked')
print('above level:', ' '.join(f'{w}({k}){"x%d" % c if c > 1 else ""}' for w, (k, c) in sorted(above.items(), key=lambda x: x[1][0])))
print('not in lists:', ' '.join(f'{w}{"x%d" % c if c > 1 else ""}' for w, c in sorted(outside.items())))
