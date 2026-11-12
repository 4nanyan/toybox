"""Build chinese/spoken/data.js from chinese/data/src/spoken.txt.

Usage (from the repo root): python3 chinese/tools/build_spoken.py
Source lines: part|hanzi|pinyin|en|fr|ja|ko[|de] (parts expressions, address, screen). Checks field counts,
duplicates, punctuation in hanzi, overlap with the HSK 1-6 lists and with the idioms step, then splits
each part into chunks of about 50 for the study app (?set=zh-spoken-expressions-1).
"""
import json, re, math
rows = [l.rstrip('\n').split('|') for l in open('chinese/data/src/spoken.txt', encoding='utf-8')
        if l.strip() and not l.startswith('#')]
assert all(len(r) in (7, 8) and all(x.strip() for x in r) for r in rows), [r for r in rows if len(r) not in (7, 8)][:3]
hz = [r[1] for r in rows]
assert len(hz) == len(set(hz)), sorted({h for h in hz if hz.count(h) > 1})
assert not [h for h in hz if re.search(r'[^一-鿿]', h)]
hsk = set()
for k in range(1, 7):
    hsk |= {l.split('\t')[0] for l in open(f'chinese/data/hsk{k}.tsv', encoding='utf-8') if not l.startswith('#')}
idioms = {l.split('|')[1] for l in open('chinese/data/src/chengyu.txt', encoding='utf-8') if l.strip() and not l.startswith('#')}
assert not [h for h in hz if h in hsk or h in idioms], [h for h in hz if h in hsk or h in idioms]
# The Korean meaning never shows the hanzi
assert not [r for r in rows if re.search(r'[一-鿿]', r[6])], [r[1] for r in rows if re.search(r'[一-鿿]', r[6])]
data = {'id': 'spoken',
        'name': {'en': 'Everyday and screen', 'fr': 'Quotidien et écrans', 'ja': '日常とドラマ', 'ko': '일상과 드라마', 'de': 'Alltag und Bildschirm'},
        'parts': {}}
for part in dict.fromkeys(r[0] for r in rows):
    items = [r[1:] for r in rows if r[0] == part]
    n = math.ceil(len(items) / 50)
    q, rem = divmod(len(items), n)
    data[part] = items
    data['parts'][part] = [q + 1] * rem + [q] * (n - rem)
with open('chinese/spoken/data.js', 'w', encoding='utf-8') as o:
    o.write(('// Everyday and screen Chinese: spoken expressions, forms of address and drama words, not in HSK 1-6.\n'
            '// Source: chinese/data/src/spoken.txt. Meanings are original to this repo.\n')
            + ('// Rows: [hanzi, pinyin, en, fr, ja, ko, de].\n' if any(len(r) == 8 for r in rows) else '// Rows: [hanzi, pinyin, en, fr, ja, ko].\n') +
            'window.ZH_LEVEL = ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')).replace('],[', '],\n[') + ';\n')
print(data['parts'])
