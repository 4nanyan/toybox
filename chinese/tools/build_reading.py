"""Build a level's reading and listening part from chinese/data/src/hsk<N>-reading.txt.

Writes chinese/hsk<N>/reading.js (window.ZH_READING). Every Chinese character must come from the level's word
list (or a lower one) or a listed name, and every pinyin line must have one syllable per character.
Run from the repository root: python3 chinese/tools/build_reading.py 1
Translations are English only (the only UI language): titles and texts get an "en" key, a question's translation
is [en]. Lines: @part n|en, @text id|Chinese|pinyin|en, @body id|Chinese|pinyin, @tr id|en,
id|question|pinyin|right|wrong|wrong|wrong|en.
"""
import json, re, sys

n = int(sys.argv[1])
NAMES = {'王小月', '李明'}
known = set()
for k in range(1, n + 1):
    for l in open(f'chinese/data/hsk{k}.tsv', encoding='utf-8'):
        if not l.startswith('#'):
            known.update(l.split('\t')[0])
known.update(''.join(NAMES))
known.update('没')  # an HSK 1 grammar point (没 + verb), listed in the word list only as 没有


def check(zh, py, where):
    bad = sorted({c for c in zh if re.match(r'[一-鿿]', c) and c not in known})
    assert not bad, (where, 'characters outside the level', bad)
    chars = len(re.findall(r'[一-鿿]', zh))
    # Syllables: split on spaces and apostrophes, and count each syllable inside joined words by its vowel groups
    syl = len(re.findall(r"[aeiouüāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]+(?:ng|n(?![aeiouüāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ])|r(?![aeiouüāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]))?", py.lower()))
    erhua = zh.count('儿') - len(re.findall(r'儿子|女儿', zh))
    assert syl == chars - erhua, (where, 'pinyin syllables', syl, 'characters', chars, zh, py)


texts, rows, titles = {}, [], []
for l in open(f'chinese/data/src/hsk{n}-reading.txt', encoding='utf-8'):
    l = l.rstrip('\n')
    if not l.strip() or l.startswith('#') or l.startswith('==='):
        continue
    if l.startswith('@part '):
        k, *nm = l[6:].split('|'); assert len(nm) == 1 and nm[0].strip(), l[:40]
        titles.append({'en': nm[0]})
    elif l.startswith('@text '):
        t, zh, py, *tr = l[6:].split('|'); assert len(tr) == 1 and tr[0].strip(), l[:40]
        check(zh, py, t); texts[t] = {'title': {'zh': zh, 'py': py, 'en': tr[0]}}
    elif l.startswith('@body '):
        t, zh, py = l[6:].split('|'); check(zh, py, t); texts[t].update(zh=zh, py=py)
    elif l.startswith('@tr '):
        t, *tr = l[4:].split('|'); assert len(tr) == 1 and tr[0].strip(), l[:40]; texts[t]['tr'] = {'en': tr[0]}
    else:
        t, q, qpy, right, *rest = l.split('|')
        wrong, qtr = rest[:3], rest[3:]
        assert t in texts and len(wrong) == 3 and len(qtr) == 1 and qtr[0].strip(), l[:40]  # qtr: [en]
        assert len({right, *wrong}) == 4, ('options must differ', l[:40])
        check(q, qpy, q)
        for o in [right, *wrong]:
            bad = sorted({c for c in o if re.match(r'[一-鿿]', c) and c not in known})
            assert not bad, (o, bad)
        rows.append([t, q, qpy, right, wrong, qtr])
for t, v in texts.items():
    assert {'zh', 'py', 'tr'} <= set(v), ('text without body or translation', t)

assert len(titles) == 1, 'one @part line (one part per level for now)'
data = {'texts': texts, 'rows': rows, 'parts': [len(rows)], 'titles': titles}
with open(f'chinese/hsk{n}/reading.js', 'w', encoding='utf-8') as o:
    o.write(f'// HSK {n} reading and listening: short texts and questions with HSK {n} words. Written for this repo.\n'
            f'// Built by chinese/tools/build_reading.py from chinese/data/src/hsk{n}-reading.txt; do not edit by hand.\n')
    o.write('window.ZH_READING = ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n')
# The level pages show the part name too: READING_TITLES in shared/part-names.js (a generated block);
# --no-catalog checks and builds the data only (for drafts made in parallel)
tb = None if '--no-catalog' in sys.argv else open('shared/part-names.js', encoding='utf-8').read()
if tb is None: print(len(texts), 'texts,', len(rows), 'questions (catalog not written)'); sys.exit(0)
a, b = tb.index('  // BEGIN READING_TITLES'), tb.index('  // END READING_TITLES')
entries = dict(re.findall(r"    '([a-z0-9-]+)': (\[.*\]),\n", tb[a:b]))
entries[f'zh-hsk{n}'] = json.dumps(titles, ensure_ascii=False, separators=(',', ':'))
block = ['  // BEGIN READING_TITLES (written by chinese/tools/build_reading.py; do not edit by hand)',
         '  const READING_TITLES = {'] + [f"    '{k}': {v}," for k, v in entries.items()] + ['  };', '']
open('shared/part-names.js', 'w', encoding='utf-8').write(tb[:a] + '\n'.join(block) + tb[b:])
print(len(texts), 'texts,', len(rows), 'questions')
