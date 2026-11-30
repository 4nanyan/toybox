"""Build chinese/data/word-notes.js from chinese/data/src/word-notes.txt (how characters are built, measure
words, easily confused words). Checks that every part is described and every word is in the HSK lists.
Run from the repository root: python3 chinese/tools/build_word_notes.py
Texts are English only (the only UI language), stored as { en }: @m, @note and picture (p) lines give English
first; further columns (older sources: fr, ja, ko, de) are ignored.
"""
import json

# Readings of the measure words used in the notes
MW_PY = {'本': 'běn', '件': 'jiàn', '个': 'gè', '位': 'wèi', '张': 'zhāng', '把': 'bǎ', '台': 'tái', '辆': 'liàng',
         '架': 'jià', '部': 'bù', '只': 'zhī', '碗': 'wǎn', '杯': 'bēi', '首': 'shǒu', '所': 'suǒ', '家': 'jiā', '节': 'jié'}
words = set()
for k in range(1, 7):
    for l in open(f'chinese/data/hsk{k}.tsv', encoding='utf-8'):
        if not l.startswith('#'):
            words.add(l.split('\t')[0])

M, S, chars, mw, notes = {}, {}, {}, {}, []
for l in open('chinese/data/src/word-notes.txt', encoding='utf-8'):
    l = l.rstrip('\n')
    if not l.strip() or l.startswith('#'):
        continue
    f = l.split('|')
    if l.startswith('@m '):
        assert len(f) >= 2 and all(f[:2]), l; M[f[0][3:]] = {'en': f[1]}
    elif l.startswith('@s '):
        assert len(f) == 2 and f[1], l; S[f[0][3:]] = f[1]
    elif l.startswith('@mw '):
        w = f[0][4:]; assert w in words and f[1] in MW_PY, l; mw[w] = f[1]
    elif l.startswith('@note '):
        ws = f[0][6:].split(' '); assert len(f) >= 2 and all(f[:2]) and all(w in words for w in ws), l[:40]
        notes.append({'w': ws, 'en': f[1]})
    else:
        c, kind = f[0], f[1]
        assert len(c) == 1 and c not in chars, l
        if kind == 's': assert len(f) == 4 and f[2] in M and f[3] in S, l
        elif kind == 'm': assert len(f) == 4 and f[2] in M and f[3] in M, l
        elif kind == 'p': assert len(f) >= 3 and f[2], l; f = [c, 'p', {'en': f[2]}]
        else: raise AssertionError(l)
        chars[c] = f[1:]
data = {'m': M, 's': S, 'chars': chars, 'mw': mw, 'mwpy': MW_PY, 'notes': notes}
with open('chinese/data/word-notes.js', 'w', encoding='utf-8') as o:
    o.write('// How Chinese characters are built, measure words and easily confused words. Written for this repo.\n'
            '// Built by chinese/tools/build_word_notes.py from chinese/data/src/word-notes.txt; do not edit by hand.\n')
    o.write('window.ZH_NOTES = ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n')
print(len(chars), 'characters,', len(mw), 'measure words,', len(notes), 'notes')
