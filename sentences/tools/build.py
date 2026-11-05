"""Build sentences/data/<level>.js from sentences/src/<level>.txt.

Usage (from the repo root): python3 sentences/tools/build.py a1 a2 b1 b2 idioms writing c2
Each source line is part|English|French|Chinese|Japanese|Korean with one [key phrase] in English
and French. Parts keep the order in which they first appear.
A part written kind.N (grammar.1, grammar.2) is part N of that kind; a plain name is a kind with one part.
A conversation line has ten columns after the part: what A says (five languages, no brackets), then B's
reply (five languages, key phrase in brackets). The reply is the sentence studied; A's line is its context,
stored in "ctx" next to "rows", so apps that know nothing of it still work with the replies.
"@title part|English|French|Chinese|Japanese|Korean" names a part (stored in "titles").
In long sentences (more than LONG words) the app types only the key phrase and keeps it as one
tile when ordering, so there the brackets must sit on word boundaries.
"""
import json, re, sys

LONG = 12  # keep in sync with LONG_WORDS in sentences/index.html


def words(s):
    return [w for w in re.sub(r'\s+([?!:;])', r'\1', s.replace('[', '').replace(']', '')).split() if w.strip('.,!?;:…')]

for level in sys.argv[1:]:
    lines = [l.rstrip('\n') for l in open(f'sentences/src/{level}.txt', encoding='utf-8') if l.strip() and not l.startswith('#')]
    names = {}
    for l in lines:
        if l.startswith('@title '):
            k, *t = l[7:].split('|')
            assert len(t) == 5 and all(x.strip() for x in t), l
            names[k] = dict(zip(['en', 'fr', 'zh-Hans', 'ja', 'ko'], t))
    rows = [l.split('|') for l in lines if not l.startswith('@')]
    bad = [r for r in rows if len(r) not in (6, 11) or any(r[c].count('[') != 1 or r[c].count(']') != 1 for c in (-5, -4))
           or (len(r) == 11 and any('[' in x for x in r[1:6])) or not all(x.strip() for x in r)]
    assert not bad, bad[:3]
    edge = [r[c] for r in rows for c in (-5, -4)
            if len(words(r[c])) > LONG and not re.fullmatch(r'(.*(^|\s))?\[[^\]]+\]([\s.,!?;:…].*)?', r[c])]
    assert not edge, edge[:3]
    order, chunks = [], {}
    for r in rows:
        if r[0] not in chunks: order.append(r[0]); chunks[r[0]] = []
        chunks[r[0]].append(r)
    parts, sizes, ctx, titles = {}, {}, {}, {}
    for p in order:
        kind, _, n = p.partition('.')
        assert not n or int(n) == len(sizes.get(kind, [])) + 1, ('parts of a kind must be numbered in order', p)
        rs = chunks[p]
        parts.setdefault(kind, []).extend(r[-5:] for r in rs)
        sizes.setdefault(kind, []).append(len(rs))
        if any(len(r) == 11 for r in rs):
            assert all(len(r) == 11 for r in rs), ('a conversation part needs A lines on every row', p)
            ctx.setdefault(kind, []).extend(r[1:6] for r in rs)
        if p in names: titles.setdefault(kind, []).append(names[p])
    for k in titles: assert len(titles[k]) == len(sizes[k]), ('name every part of a kind, or none', k)
    for k, v in parts.items():
        for c in (0, 1):
            texts = [x[c].replace('[', '').replace(']', '') for x in v]
            dup = {t for t in texts if texts.count(t) > 1}
            assert not dup, (level, k, dup)
    data = {'id': level, 'name': level.upper(), 'parts': sizes, 'rows': parts}
    if ctx: data['ctx'] = ctx
    if titles: data['titles'] = titles
    with open(f'sentences/data/{level}.js', 'w', encoding='utf-8') as o:
        o.write(f'// {level.upper()} sentences in English, French, Chinese (Simplified), Japanese and Korean.\n'
                f'// Source: sentences/src/{level}.txt. [brackets] mark the key phrase. Original to this repo.\n'
                'window.SENTENCES = ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')).replace('],[', '],\n[') + ';\n')
    print(level, {k: v for k, v in sizes.items()})
