"""Build shared/hant.js: the Simplified -> Traditional Chinese (zh-Hant) converter used by the pages.

The zh-Hant page language is generated from the zh-Hans texts, the way OpenCC's s2tw configuration does it
(Taiwan standard characters; words are left as they are, so it reads naturally in Hong Kong too). Only the
OpenCC phrase and character mappings that the site's own zh-Hans text needs are written, so the file stays small.

Usage (from the repo root), with the OpenCC dictionaries of the pinned npm package opencc@1.4.2 (Apache-2.0):
    npm pack opencc@1.4.2 && tar xzf opencc-1.4.2.tgz          (in a scratch folder, outside the repo)
    python3 shared/tools/build_hant.py <scratch>/package/data/dictionary
Run it again whenever zh-Hans text is added or changed (UI i18n files, shared/*.js, sentences/data, the Chinese
part titles), then bump shared/hant.js?v= in every page that loads it.

What is scanned: every .js and .html file outside chinese/ and sentences/src (Han runs; Japanese kanji runs come
along and only add a few harmless entries); in sentences/data/*.js the zh-Hans column of rows and ctx, every
"zh-Hans" value, and the other strings that have Han characters and no kana or hangul; the "zh-Hans" values in
chinese/**/*.js. Taught Chinese (chinese/) is never converted at run time.
Japanese quoted inside Chinese text (学生です in a note) is kept as written: in text with kana, a run of Han
characters right next to kana is left alone when it is a kanji word of the Japanese course (a Han run of the ja
column or a "ja" value in sentences/data/ja-*.js) that conversion would change, e.g. 学生 会社 来 静; Chinese words
next to kana (看起来像い形) still convert. Same rule in hant_runtime.js (convert) and here (pieces).

How the conversion works (a faithful copy of OpenCC's s2tw chain):
1. forward maximum matching over STPhrases splits the text into phrases and single characters;
   like OpenCC's build (STPhrases_GeneratedFromRegionalPhrases), the Simplified form of every Taiwan and Hong Kong
   phrase (TWPhrases, HKPhrases keys, made Simplified with TSPhrases and TSCharacters) joins STPhrases, mapped to
   that Traditional key (e.g. 方便面 -> 方便麵), unless STPhrases already has it;
2. each phrase takes its STPhrases value, each character the first STCharacters value;
3. TWVariantsPhrases, then TWVariants, are applied inside each segment (longest prefix first).
The phrase table written keeps every phrase that segmentation picks in the scanned text, except those whose value
is the same as converting character by character, when leaving them out does not change any scanned text
(checked below by running the run-time algorithm over the whole corpus).
"""
import json, os, re, sys

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
OUT = os.path.join(ROOT, 'shared', 'hant.js')
OPENCC_VERSION = '1.4.2'

HAN = r'〇㐀-䶿一-鿿豈-﫿\U00020000-\U0003ffff'
HAN_RUN = re.compile(f'[{HAN}]+')
HAS_HAN = re.compile(f'[{HAN}]')
KANA = re.compile(r'[\u3041-\u30ff]')
HAN_WORD = re.compile(r'[\u3400-\u9fff\uf900-\ufaff\u3005\u3007\U00020000-\U0003ffff]+')


def pieces(text, ja_words):
    """The parts of a text that are converted: Japanese words quoted in Chinese text stay as written."""
    if not KANA.search(text):
        return [text]
    out, last = [], 0
    for m in HAN_WORD.finditer(text):
        a, b = m.span()
        word = m.group()
        if word in ja_words and (KANA.match(text[a - 1:a] or ' ') or KANA.match(text[b:b + 1] or ' ')):
            out.append(text[last:a])
            last = b
    out.append(text[last:])
    return [p for p in out if p]
KANA_HANGUL = re.compile(r'[぀-ヿㇰ-ㇿᄀ-ᇿ㄰-㆏가-힯]')


def load(dict_dir, name):
    table = {}
    with open(os.path.join(dict_dir, name), encoding='utf-8') as f:
        for line in f:
            if line.startswith('#') or not line.strip():
                continue
            key, values = line.rstrip('\n').split('\t')
            table[key] = values.split(' ')[0]
    return table


def strings(obj):
    if isinstance(obj, str):
        yield obj
    elif isinstance(obj, dict):
        for v in obj.values():
            yield from strings(v)
    elif isinstance(obj, list):
        for v in obj:
            yield from strings(v)


def zh_values(obj, lang='zh-Hans'):
    """Strings under a "zh-Hans" (or other language) key, anywhere in a JSON value."""
    if isinstance(obj, dict):
        for k, v in obj.items():
            yield from (strings(v) if k == lang else zh_values(v, lang))
    elif isinstance(obj, list):
        for v in obj:
            yield from zh_values(v, lang)


def json_values(text):
    """The JSON values assigned in a generated data file (window.X = {...};)."""
    decoder = json.JSONDecoder()
    for m in re.finditer(r'window\.\w+\s*=\s*', text):
        try:
            yield decoder.raw_decode(text, m.end())[0]
        except ValueError:
            pass


def corpus():
    texts, ja = set(), set()  # ja: the Japanese course's own text (sentences/data/ja-*.js)
    for folder, dirs, files in os.walk(ROOT):
        rel = os.path.relpath(folder, ROOT).replace(os.sep, '/')
        dirs[:] = [d for d in dirs if not d.startswith('.') and d != 'node_modules' and not (rel == 'sentences' and d == 'src')]
        for name in files:
            if not name.endswith(('.js', '.html')):
                continue
            path = f'{rel}/{name}' if rel != '.' else name
            if path in ('shared/hant.js', 'sw.js') or path.startswith('shared/tools/'):
                continue
            with open(os.path.join(folder, name), encoding='utf-8') as f:
                text = f.read()
            if path.startswith('chinese/'):
                for value in json_values(text):
                    texts.update(s for s in zh_values(value) if HAS_HAN.search(s))
            elif path.startswith('sentences/data/'):
                for value in json_values(text):
                    texts.update(s for s in strings(value) if HAS_HAN.search(s) and not KANA_HANGUL.search(s))
                    texts.update(s for s in zh_values(value) if HAS_HAN.search(s))
                    taught_ja = name.startswith('ja-')
                    if taught_ja:
                        ja.update(zh_values(value, 'ja'))
                    cols = value.get('cols') or ['en', 'fr', 'zh-Hans', 'ja', 'ko']
                    for lang, into in (('zh-Hans', texts), ('ja', ja)):
                        if lang not in cols or (lang == 'ja' and not taught_ja):
                            continue
                        at = cols.index(lang)
                        for key in ('rows', 'ctx'):
                            for rows in (value.get(key) or {}).values():
                                into.update(r[at] for r in rows if isinstance(r, list) and len(r) == len(cols) and isinstance(r[at], str))
            else:
                texts.update(HAN_RUN.findall(text))
    return sorted(texts), ja


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    dict_dir = sys.argv[1]
    phrases = load(dict_dir, 'STPhrases.txt')
    chars = load(dict_dir, 'STCharacters.txt')
    ts_phrases = load(dict_dir, 'TSPhrases.txt')
    ts_chars = load(dict_dir, 'TSCharacters.txt')
    ts_longest = max(len(k) for k in ts_phrases)

    def t2s(text):
        out, i = '', 0
        while i < len(text):
            for n in range(min(ts_longest, len(text) - i), 1, -1):
                if text[i:i + n] in ts_phrases:
                    out += ts_phrases[text[i:i + n]]
                    i += n
                    break
            else:
                out += ts_chars.get(text[i], text[i])
                i += 1
        return out

    for name in ('TWPhrases.txt', 'HKPhrases.txt'):
        for key in load(dict_dir, name):
            simple = t2s(key)
            if len(simple) == len(key) > 1 and simple not in phrases:
                phrases[simple] = key
    tw_phrases = load(dict_dir, 'TWVariantsPhrases.txt')
    tw_chars = load(dict_dir, 'TWVariants.txt')
    longest = max(len(k) for k in phrases)
    tw_longest = max(len(k) for k in tw_phrases)

    def tw(segment):
        out, i = '', 0
        while i < len(segment):
            for n in range(min(tw_longest, len(segment) - i), 0, -1):
                if segment[i:i + n] in tw_phrases:
                    out += tw_phrases[segment[i:i + n]]
                    i += n
                    break
            else:
                out += tw_chars.get(segment[i], segment[i])
                i += 1
        return out

    def segments(text, table, size):
        i = 0
        while i < len(text):
            for n in range(min(size, len(text) - i), 1, -1):
                if text[i:i + n] in table:
                    yield text[i:i + n], True
                    i += n
                    break
            else:
                yield text[i], False
                i += 1

    char_out = lambda ch: tw(chars.get(ch, ch))
    # The parts of each text that are converted (Japanese words quoted in Chinese text stay as written)
    raw, ja_texts = corpus()
    char_table = {ch: char_out(ch) for text in raw for ch in text if char_out(ch) != ch}
    ja_words = {w for t in ja_texts for w in HAN_WORD.findall(t) if any(ch in char_table for ch in w)}
    texts = sorted({piece for text in raw for piece in pieces(text, ja_words)})
    expected, used = {}, {}
    for text in texts:
        out = ''
        for seg, is_phrase in segments(text, phrases, longest):
            if is_phrase:
                used[seg] = tw(phrases[seg])
                out += used[seg]
            else:
                out += char_out(seg)
        expected[text] = out

    # Leave out phrases that convert the same as their characters, as long as no scanned text changes
    keep = {k: v for k, v in used.items() if v != ''.join(char_out(ch) for ch in k)}
    while True:
        size = max((len(k) for k in keep), default=2)
        def run(text):
            return ''.join(keep[s] if p else char_table.get(s, s) for s, p in segments(text, keep, size))
        wrong = [t for t in texts if run(t) != expected[t]]
        if not wrong:
            break
        for t in wrong:
            keep.update((s, used[s]) for s, p in segments(t, phrases, longest) if p)
    for k, v in keep.items():
        assert len(k) == len(v), k

    # Characters as one string of (simplified, traditional) pairs; phrases as simplified+traditional, '|' between
    char_str = ''.join(k + v for k, v in sorted(char_table.items()))
    phrase_str = '|'.join(k + v for k, v in sorted(keep.items()))
    with open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'hant_runtime.js'), encoding='utf-8') as f:
        runtime = f.read()
    head = (
        '// Simplified -> Traditional Chinese (Taiwan standard characters) for the zh-Hant page language.\n'
        f'// Generated by shared/tools/build_hant.py from OpenCC {OPENCC_VERSION} (Apache-2.0: LICENSE, shared/tools/LICENSE-OpenCC.txt); a modified, reduced form of its dictionaries. Do not edit.\n'
        f'// {len(char_table)} characters and {len(keep)} phrases, the ones the site\'s zh-Hans text needs.\n'
    )
    data = (f'  const CHARS = {json.dumps(char_str, ensure_ascii=False)};\n'
            f'  const PHRASES = {json.dumps(phrase_str, ensure_ascii=False)};\n'
            f'  const JA_WORDS = {json.dumps("|".join(sorted(ja_words)), ensure_ascii=False)};\n')
    with open(OUT, 'w', encoding='utf-8') as f:
        f.write(head + runtime.replace('  /* DATA */\n', data))
    print(f'{len(texts)} texts, {len(char_table)} characters, {len(keep)} phrases (of {len(used)} used), {os.path.getsize(OUT)} bytes')


if __name__ == '__main__':
    main()
