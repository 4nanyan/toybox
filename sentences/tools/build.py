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
    names, goal_by = {}, {}
    def goal_line(l):
        # @goal part|example in English|example in French|why x5|can x5 ({ex} in "why" becomes the example)
        k, *f = l[6:].split('|')
        assert len(f) == 12 and all(x.strip() for x in f[2:]), l[:60]
        L = ['en', 'fr', 'zh-Hans', 'ja', 'ko']
        goal_by[k] = {'ex': {'en': f[0], 'fr': f[1]}, 'why': dict(zip(L, f[2:7])), 'can': dict(zip(L, f[7:12]))}
    for l in lines:
        if l.startswith('@title '):
            k, *t = l[7:].split('|')
            assert len(t) == 5 and all(x.strip() for x in t), l
            names[k] = dict(zip(['en', 'fr', 'zh-Hans', 'ja', 'ko'], t))
        elif l.startswith('@goal '):
            goal_line(l)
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
    # Reading (sentences/src/<level>-reading.txt): texts in five languages, each with questions in English and
    # French. data.texts[kind] lists the texts; data.rows[kind] the questions as [text, [en q, right, 3 wrong],
    # [fr q, right, 3 wrong]]; the right answer always comes first in the data (apps shuffle the options)
    texts = {}
    try:
        rl = [l.rstrip('\n') for l in open(f'sentences/src/{level}-reading.txt', encoding='utf-8') if l.strip() and not l.startswith('#')]
    except FileNotFoundError:
        rl = []
    cur = None
    LANGS = ['en', 'fr', 'zh-Hans', 'ja', 'ko']
    for l in rl:
        if l.startswith('@title '):
            k, *t = l[7:].split('|'); assert len(t) == 5, l; names[k] = dict(zip(LANGS, t)); continue
        if l.startswith('@goal '): goal_line(l); continue
        if l.startswith('=== '):
            p = l[4:].strip(); kind, _, n = p.partition('.')
            n = int(n or 1); ks = sizes.setdefault(kind, [])
            assert n in (len(ks), len(ks) + 1), ('reading parts must be numbered in order', p)
            if n == len(ks) + 1:
                ks.append(0)
                if p in names: titles.setdefault(kind, []).append(names[p])
            cur = {'title': {}, 'body': {}}; texts.setdefault(kind, []).append(cur); continue
        f = l.split('|')
        if f[0] == 'title': assert len(f) == 6, l; cur['title'] = dict(zip(LANGS, f[1:]))
        elif f[0] in LANGS: assert len(f) == 2, l[:60]; cur['body'][f[0]] = f[1]
        elif f[0] == 'q':
            assert len(f) == 11 and all(x.strip() for x in f), l[:60]
            for c in (2, 7): assert len({x.lower() for x in f[c:c + 4]}) == 4, ('options must differ', l[:60])
            parts.setdefault(kind, []).append([len(texts[kind]) - 1, f[1:6], f[6:11]])
            sizes[kind][-1] += 1
        else: raise AssertionError(('unknown reading line', l[:60]))
    for k, ts in texts.items():
        for t in ts: assert set(t['title']) == set(LANGS) and set(t['body']) == set(LANGS), (k, t['title'])
    data = {'id': level, 'name': level.upper(), 'parts': sizes, 'rows': parts}
    if texts: data['texts'] = texts
    if ctx: data['ctx'] = ctx
    if titles: data['titles'] = titles
    # Each part's goal: why it is worth learning and what you can do after it (all parts of a kind, or none)
    goals = {}
    for k, ss in sizes.items():
        g = [goal_by.get(f'{k}.{n + 1}') or (goal_by.get(k) if len(ss) == 1 else None) for n in range(len(ss))]
        assert all(g) or not any(g), ('give every part of a kind a goal, or none', k)
        if all(g): goals[k] = g
    if goals: data['goals'] = goals
    # The course pages show the same names and goals: SENT_PARTS in shared/toybox.js (a generated block)
    if titles or goals:
        tb = open('shared/toybox.js', encoding='utf-8').read()
        a, b = tb.index('  // BEGIN SENT_PARTS'), tb.index('  // END SENT_PARTS')
        block = tb[a:b].split('\n')
        entries = {}
        for line in block:
            m = re.match(r"    '([a-z0-9]+)': (\{.*\}),$", line)
            if m: entries[m.group(1)] = m.group(2)
        entries[level] = json.dumps({'titles': titles, 'goals': goals}, ensure_ascii=False, separators=(',', ':'))
        out = ['  // BEGIN SENT_PARTS (written by sentences/tools/build.py from the @title and @goal lines; do not edit by hand)',
               '  const SENT_PARTS = {'] + [f"    '{k}': {v}," for k, v in entries.items()] + ['  };', '']
        open('shared/toybox.js', 'w', encoding='utf-8').write(tb[:a] + '\n'.join(out) + tb[b:])
    with open(f'sentences/data/{level}.js', 'w', encoding='utf-8') as o:
        o.write(f'// {level.upper()} sentences in English, French, Chinese (Simplified), Japanese and Korean.\n'
                f'// Source: sentences/src/{level}.txt. [brackets] mark the key phrase. Original to this repo.\n'
                'window.SENTENCES = ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')).replace('],[', '],\n[') + ';\n')
    print(level, {k: v for k, v in sizes.items()})
