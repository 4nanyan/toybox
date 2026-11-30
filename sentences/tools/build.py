"""Build sentences/data/<level>.js from sentences/src/<level>.txt.

Usage (from the repo root): python3 sentences/tools/build.py c2 fr-c2 es-a1 ...
Each source line is part|English|French|Chinese|Japanese|Korean with one [key phrase] in English
and French. Parts keep the order in which they first appear.
A part written kind.N (grammar.1, grammar.2) is part N of that kind; a plain name is a kind with one part.
A conversation line has ten columns after the part: what A says (five languages, no brackets), then B's
reply (five languages, key phrase in brackets). The reply is the sentence studied; A's line is its context,
stored in "ctx" next to "rows", so apps that know nothing of it still work with the replies.
"@title part|English|French|Chinese|Japanese|Korean" names a part (stored in "titles").
A source may start with "@cols" (its language columns) and "@taught" (the columns that carry the brackets);
the default is "@cols en fr zh-Hans ja ko" and "@taught en fr". Spanish: "@cols es en fr zh-Hans ja ko",
"@taught es", in sentences/src/es-<level>.txt (data/es-<level>.js, stored with its "cols").
"@names" (optional, after @cols) lists the languages of the @title and @goal lines when they are more than the UI
languages (e.g. "@names en fr zh-Hans ja ko" gives the part names and goals in those languages too).
In long sentences (more than LONG words) the app types only the key phrase and keeps it as one
tile when ordering, so there the brackets must sit on word boundaries.
"@shared <set>" (French C2: "@shared c2") says that the course also uses the parts of a set shared with another
course (data/<set>.js, built first). Its -lessons and -notes files may then explain the shared parts too, in this
course's UI languages; the sentences app reads them from this set's data when it shows a shared part.
"""
import json, re, sys

LONG = 12  # keep in sync with LONG_WORDS in sentences/index.html


def words(s):
    return [w for w in re.sub(r'\s+([?!:;])', r'\1', s.replace('[', '').replace(']', '')).split() if w.strip('.,!?;:…')]

# --no-catalog: check and build the data only, without writing the catalog (shared/toybox.js, part-names.js and
# part-goals.js; for drafts made in parallel)
CATALOG = '--no-catalog' not in sys.argv
for level in [a for a in sys.argv[1:] if not a.startswith('--')]:
    lines = [l.rstrip('\n') for l in open(f'sentences/src/{level}.txt', encoding='utf-8') if l.strip() and not l.startswith('#')]
    names, goal_by = {}, {}
    UI = ['en', 'fr', 'zh-Hans', 'ja', 'ko']
    COLS, TAUGHT = UI, ['en', 'fr']
    declared, NAMES_L, SHARED_SET = False, None, None
    for l in lines:
        if l.startswith('@shared '): SHARED_SET = l[8:].strip()
        if l.startswith('@cols '): COLS = l[6:].split(); declared = True
        if l.startswith('@taught '): TAUGHT = l[8:].split(); declared = True
        if l.startswith('@names '): NAMES_L = l[7:].split()
    N, NT = len(COLS), len(TAUGHT)
    # Names, goals and lessons are written in the course's UI languages: every column but the taught one
    # (Spanish: en fr zh-Hans ja ko; Korean: en fr zh-Hans ja). The default sources keep all five.
    if declared: UI = [c for c in COLS if c not in TAUGHT]
    # Languages of the @title and @goal lines: the UI languages, or those given by @names (a superset of them)
    NAMES_L = NAMES_L or UI
    assert set(UI) <= set(NAMES_L), ('@names must list every UI language', NAMES_L)
    TC = [COLS.index(t) - N for t in TAUGHT]  # the taught columns, counted from the end of a row
    lines = [l for l in lines if not l.startswith(('@cols ', '@taught ', '@names ', '@shared '))]
    def goal_line(l):
        # @goal part|an example in each taught language|why x5|can x5 ({ex} in "why" becomes the example)
        k, *f = l[6:].split('|')
        assert all(x.strip() for x in f[NT:]), l[:60]
        U = len(NAMES_L)
        assert len(f) == NT + 2 * U, l[:60]
        goal_by[k] = {'ex': dict(zip(TAUGHT, f[:NT])), 'why': dict(zip(NAMES_L, f[NT:NT + U])), 'can': dict(zip(NAMES_L, f[NT + U:]))}
    for l in lines:
        if l.startswith('@title '):
            k, *t = l[7:].split('|')
            assert len(t) == len(NAMES_L) and all(x.strip() for x in t), l
            names[k] = dict(zip(NAMES_L, t))
        elif l.startswith('@goal '):
            goal_line(l)
    rows = [l.split('|') for l in lines if not l.startswith('@')]
    bad = [r for r in rows if len(r) not in (N + 1, 2 * N + 1) or any(r[c].count('[') != 1 or r[c].count(']') != 1 for c in TC)
           or (len(r) == 2 * N + 1 and any('[' in x for x in r[1:N + 1])) or not all(x.strip() for x in r)]
    assert not bad, bad[:3]
    edge = [r[c] for r in rows for c in TC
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
        parts.setdefault(kind, []).extend(r[-N:] for r in rs)
        sizes.setdefault(kind, []).append(len(rs))
        if any(len(r) == 2 * N + 1 for r in rs):
            assert all(len(r) == 2 * N + 1 for r in rs), ('a conversation part needs A lines on every row', p)
            ctx.setdefault(kind, []).extend(r[1:N + 1] for r in rs)
        if p in names: titles.setdefault(kind, []).append(names[p])
    for k in titles: assert len(titles[k]) == len(sizes[k]), ('name every part of a kind, or none', k)
    for k, v in parts.items():
        for c in TC:
            texts = [x[c].replace('[', '').replace(']', '') for x in v]
            dup = {t for t in texts if texts.count(t) > 1}
            assert not dup, (level, k, dup)
    # Reading (sentences/src/<level>-reading.txt): texts in every column language, each with questions in the
    # taught languages. data.texts[kind] lists the texts; data.rows[kind] the questions as [text, [q, right,
    # 3 wrong] per taught language]; the right answer always comes first in the data (apps shuffle the options)
    texts = {}
    try:
        rl = [l.rstrip('\n') for l in open(f'sentences/src/{level}-reading.txt', encoding='utf-8') if l.strip() and not l.startswith('#')]
    except FileNotFoundError:
        rl = []
    cur = None
    LANGS = COLS
    for l in rl:
        if l.startswith(('@cols ', '@taught ')): continue
        if l.startswith('@names '): assert l[7:].split() == NAMES_L, ('@names differs from the main source', l); continue
        if l.startswith('@title '):
            k, *t = l[7:].split('|'); assert len(t) == len(NAMES_L), l; names[k] = dict(zip(NAMES_L, t)); continue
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
        if f[0] == 'title': assert len(f) == N + 1, l; cur['title'] = dict(zip(LANGS, f[1:]))
        elif f[0] in LANGS: assert len(f) == 2, l[:60]; cur['body'][f[0]] = f[1]
        elif f[0] == 'q':
            assert len(f) == 5 * NT + 1 and all(x.strip() for x in f), l[:60]
            for c in range(2, 5 * NT + 1, 5): assert len({x.lower() for x in f[c:c + 4]}) == 4, ('options must differ', l[:60])
            parts.setdefault(kind, []).append([len(texts[kind]) - 1] + [f[1 + 5 * i:6 + 5 * i] for i in range(NT)])
            sizes[kind][-1] += 1
        else: raise AssertionError(('unknown reading line', l[:60]))
    for k, ts in texts.items():
        for t in ts: assert set(t['title']) == set(LANGS) and set(t['body']) == set(LANGS), (k, t['title'])
    # The parts of the shared set (its sizes), which this set's lessons and notes may explain as well
    every = dict(sizes)
    if SHARED_SET:
        js = open(f'sentences/data/{SHARED_SET}.js', encoding='utf-8').read()
        shared_parts = json.loads(js[js.index('window.SENTENCES = ') + 19:js.rindex(';')])['parts']
        assert not set(shared_parts) & set(sizes), ('a kind is in both sets', SHARED_SET)
        every.update(shared_parts)
    # Lessons (sentences/src/<level>-lessons.txt): "=== kind.N" starts a part's lesson, "@section 1 2 3" a section
    # showing those rows of the part (numbered from 1), then one line per UI language: lang|heading|paragraph|...
    # (<b> allowed). Every row of a part with a lesson appears in exactly one of its sections.
    lessons = {}
    try:
        ll = [l.rstrip('\n') for l in open(f'sentences/src/{level}-lessons.txt', encoding='utf-8') if l.strip() and not l.startswith('#')]
    except FileNotFoundError:
        ll = []
    lp = None
    for l in ll:
        if l.startswith('=== '):
            p = l[4:].strip(); k, _, n = p.partition('.'); n = int(n or 1)
            assert k in every and n <= len(every[k]), ('no such part', p)
            lp = (k, n); lessons.setdefault(k, [None] * len(every[k]))[n - 1] = []
        elif l.startswith('@section '):
            lessons[lp[0]][lp[1] - 1].append({'pats': [int(x) for x in l[9:].split()]})
        else:
            lg, h, *ps = l.split('|')
            assert lg in UI and h.strip() and ps and all(x.strip() for x in ps), l[:60]
            assert len(re.findall(r'<(?!/?b>)', ''.join(ps))) == 0, ('only <b> in lessons', l[:60])
            lessons[lp[0]][lp[1] - 1][-1][lg] = {'h': h, 'p': ps}
    for k, ps in lessons.items():
        for n, secs in enumerate(ps):
            if secs is None: continue
            got = sorted(x for sec in secs for x in sec['pats'])
            assert got == list(range(1, every[k][n] + 1)), ('every row of the part in exactly one section', k, n + 1)
            for sec in secs: assert set(UI) <= set(sec), ('a section needs every UI language', k, n + 1, sec['pats'])
    # Notes (sentences/src/<level>-notes.txt): "kind.N|row|note per UI language" explains one row (why this form),
    # shown after answering and in the list (<b> only). Stored as data.notes[kind], one entry per row or null.
    notes = {}
    try:
        nl = [l.rstrip('\n') for l in open(f'sentences/src/{level}-notes.txt', encoding='utf-8') if l.strip() and not l.startswith('#')]
    except FileNotFoundError:
        nl = []
    for l in nl:
        p, row, *t = l.split('|')
        k, _, n = p.partition('.'); n = int(n or 1); row = int(row)
        assert k in every and n <= len(every[k]) and 1 <= row <= every[k][n - 1], ('no such row', l[:40])
        assert len(t) == len(UI) and all(x.strip() for x in t), ('a note in every UI language', l[:60])
        assert not re.findall(r'<(?!/?b>)', ''.join(t)), ('only <b> in notes', l[:60])
        i = sum(every[k][:n - 1]) + row - 1
        arr = notes.setdefault(k, [None] * sum(every[k]))
        assert arr[i] is None, ('two notes for one row', l[:40])
        arr[i] = dict(zip(UI, t))
    data = {'id': level, 'name': level.split('-')[-1].upper(), 'parts': sizes, 'rows': parts}
    if lessons: data['lessons'] = lessons
    if notes: data['notes'] = notes
    if declared: data['cols'] = COLS
    if SHARED_SET: data['shared'] = SHARED_SET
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
    # The catalog shows the same parts, names and goals: the sizes in shared/toybox.js (SENT_SIZES), the names in
    # shared/part-names.js (SENT_TITLES) and the goals in shared/part-goals.js (SENT_GOALS), generated blocks
    # (of a goal the level pages show only the "can" line, so only that goes to shared/part-goals.js)
    # The catalog's names and goals are English only (the only UI language), as { en }
    can = {k: [{'can': {'en': g['can']['en']}} for g in gs] for k, gs in goals.items()}
    en_titles = {k: [{'en': t['en']} for t in ts] for k, ts in titles.items()}
    if CATALOG and (titles or goals):
        for path, name, note, value in (('shared/toybox.js', 'SENT_SIZES', '', sizes),
                                        ('shared/part-names.js', 'SENT_TITLES', ' from the @title lines', en_titles),
                                        ('shared/part-goals.js', 'SENT_GOALS', ' from the @goal lines', can)):
            tb = open(path, encoding='utf-8').read()
            a, b = tb.index(f'  // BEGIN {name}'), tb.index(f'  // END {name}')
            entries = {}
            for line in tb[a:b].split('\n'):
                m = re.match(r"    '([a-z0-9-]+)': (\{.*\}),$", line)
                if m: entries[m.group(1)] = m.group(2)
            entries[level] = json.dumps(value, ensure_ascii=False, separators=(',', ':'))
            out = [f'  // BEGIN {name} (written by sentences/tools/build.py{note}; do not edit by hand)',
                   f'  const {name} = {{'] + [f"    '{k}': {v}," for k, v in entries.items()] + ['  };', '']
            open(path, 'w', encoding='utf-8').write(tb[:a] + '\n'.join(out) + tb[b:])
    with open(f'sentences/data/{level}.js', 'w', encoding='utf-8') as o:
        NAMES = {'en': 'English', 'de': 'German', 'fr': 'French', 'es': 'Spanish', 'ko': 'Korean', 'zh-Hans': 'Chinese (Simplified)', 'ja': 'Japanese'}
        ln = [NAMES[c] for c in COLS]
        o.write(f'// {data["name"]} sentences in ' + ', '.join(ln[:-1]) + ' and ' + ln[-1] + '.\n'
                f'// Source: sentences/src/{level}.txt. [brackets] mark the key phrase. Original to this repo.\n'
                'window.SENTENCES = ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')).replace('],[', '],\n[') + ';\n')
    print(level, {k: v for k, v in sizes.items()})
