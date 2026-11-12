"""Check a chunk of example sentences before it is joined into hsk<N>-examples.txt.

Usage (from the repo root): python3 chinese/tools/check_examples.py <N> <chunk file> <first> <last>
<first> and <last> are word positions (from 1) in chinese/data/src/hsk<N>-words.txt, counting word lines only
(not comments or "=== part" lines). The chunk must have one line per word in that range, in order:
word|sentence|en|fr|ja|ko, the word exactly once in its sentence
(a paired word, 越…越… or 一边…一边…, twice: the first becomes the blank). Lines starting with # are ignored.
Also lists words in each sentence that are not in HSK 1-N (a rough check by longest match on the word lists).
Writes nothing.
"""
import sys

# Words used only in pairs (越…越…, 一边…一边…): the sentence has both, the first becomes the blank
PAIRED = {'越', '一边'}

n, path, first, last = int(sys.argv[1]), sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
SP = 'chinese/data/src/'
words = [l.split('|')[0] for l in open(SP + f'hsk{n}-words.txt', encoding='utf-8')
         if l.strip() and not l.startswith('#') and not l.startswith('===')]
want = words[first - 1:last]
rows = [l.rstrip('\n').split('|') for l in open(path, encoding='utf-8') if l.strip() and not l.startswith('#')]
errors = []
if len(rows) != len(want):
    errors.append(f'{len(rows)} lines, expected {len(want)} (words {first}-{last})')
for i, (r, w) in enumerate(zip(rows, want)):
    pos = first + i
    if len(r) not in (6, 7) or not all(x.strip() for x in r):
        errors.append(f'{pos}: needs 6 non-empty columns (7 with German): {"|".join(r)[:60]}')
        continue
    if r[0] != w:
        errors.append(f'{pos}: word is {r[0]}, expected {w}')
    if r[1].count(r[0]) != (2 if r[0] in PAIRED else 1):
        errors.append(f'{pos}: {r[0]} must appear exactly once (a paired word twice) in {r[1]}')
known = set()
for k in range(1, n + 1):
    known |= {l.split('|')[0] for l in open(SP + f'hsk{k}-words.txt', encoding='utf-8')
              if l.strip() and not l.startswith('#') and not l.startswith('===')}
PUNCT = set('，。？！：；、“”‘’（）《》…—· ,.?!0123456789')
outside = {}
for r in rows:
    if len(r) < 2:
        continue
    s, i = r[1], 0
    while i < len(s):
        if s[i] in PUNCT:
            i += 1; continue
        for L in range(min(4, len(s) - i), 0, -1):
            if s[i:i + L] in known:
                i += L; break
        else:
            outside.setdefault(s[i], []).append(r[0]); i += 1
print('\n'.join(errors) if errors else f'OK: {len(rows)} lines match words {first}-{last}')
if outside:
    print('characters not matched to an HSK 1-%d word (check they are part of a level word or acceptable):' % n)
    print(' '.join(f'{c}({len(v)})' for c, v in sorted(outside.items(), key=lambda x: -len(x[1]))[:60]))
sys.exit(1 if errors else 0)
