"""Check the built course data for content errors a machine can find, so they are fixed before anyone pays for review.

Usage (from the repo root; needs Node.js to read the data files, like shared/tools/missing_de.py):
    python3 shared/tools/check_content.py                      every live level
    python3 shared/tools/check_content.py ja-n5 zh-hsk2        only these levels (ids as in shared/toybox.js)
    python3 shared/tools/check_content.py --out <folder>       where the detailed list goes
It prints a short summary (findings per level and category) and writes the detailed list to
<folder>/check_content.txt and .json; the default folder is toybox-check in the system's temporary folder,
never the repository. Nothing is changed: fix a finding in its source (sentences/src, chinese/data/src) and
rebuild with the project's build scripts.

Live levels are the ones shared/toybox.js lists with makeParts (and only the kinds it lists), read from their
built data: sentences/data/*.js, chinese/<level>/data.js and reading.js, chinese/chengyu and chinese/spoken.

Categories (a finding is a hint to look at, not proof of an error; several need a person to judge):
  a  answer options that could also be right: a wrong option equal to the answer, or with the same meaning
     (the data's own glosses and word lists, and the short list of known synonyms below); duplicate options;
     an option equal to the question; in a gap card, a wrong option that makes the sentence of another card;
     in parts whose options are drawn from the other cards (pick the sentence, pick the meaning), two cards
     with the same meaning in one UI language, so both answers fit
  b  the same card twice in a level (within a part or across its parts)
  c  translations: empty, the same as the text taught, much shorter or longer than is usual for that language
     in that kind of part (ratio outliers), or left untranslated (Latin words in a ja/ko/zh column, CJK or
     Hangul in a Latin-script column)
  d  a word card whose word is already a word card in a lower level of the same course (HSK, TOPIK, CEFR);
     idioms and spoken Chinese are also checked against every HSK word list
  e  Chinese: pinyin syllables against the characters (erhua 儿 counted with its syllable), pinyin with no tone
     mark at all over two or more syllables, tone numbers or v for ü
  f  Japanese: a kanji run in the taught column with no reading ({...}) after it, as the N5 style expects

French is no longer a page language, so French columns are not checked unless French is the language taught.
"""
import json
import os
import re
import statistics
import subprocess
import sys
import tempfile
import unicodedata
from collections import defaultdict

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
DEFAULT_COLS = ['en', 'fr', 'zh-Hans', 'ja', 'ko']
LATIN_LANGS = {'en', 'fr', 'de', 'es'}
CJK_LANGS = {'zh-Hans', 'ja', 'ko'}
UNUSED = {'fr'}  # page languages no longer offered: their columns stay in the files, unchecked
# Lower levels first: a word card should not come back in a later level of the same course
COURSE_ORDER = {
    'en': ['en-sounds', 'en-a1', 'en-a2', 'en-b1', 'en-b2', 'en-c1', 'en-c2'],
    'es': ['es-sounds', 'es-a1', 'es-a2', 'es-b1', 'es-b2', 'es-c1', 'es-c2'],
    'fr': ['fr-sounds', 'fr-a1', 'fr-a2', 'fr-b1', 'fr-b2', 'fr-c1', 'fr-c2'],
    'ja': ['ja-kana', 'ja-n5', 'ja-n4', 'ja-n3', 'ja-n2', 'ja-n1'],
    'ko': ['ko-hangul', 'ko-topik1', 'ko-topik2', 'ko-topik3', 'ko-topik4', 'ko-topik5', 'ko-topik6'],
    'zh': ['zh-hsk1', 'zh-hsk2', 'zh-hsk3', 'zh-hsk4', 'zh-hsk5', 'zh-hsk6'],
}
# Script drills: their "translations" are romanizations or sounds, the same in every column by design
DRILL_KINDS = {'hiraganaPlus', 'katakana', 'katakanaPlus', 'batchim', 'sounds', 'spelling'}
SENTENCE_KINDS = {'grammar', 'talk', 'examples', 'reading'}
# Chinese words that mean the same in most contexts (a gap card must not offer one for the other)
ZH_SYNONYMS = [{'这儿', '这里'}, {'那儿', '那里'}, {'哪儿', '哪里'}, {'一点儿', '一点'}, {'有点儿', '有点'},
               {'爸爸', '父亲'}, {'妈妈', '母亲'}, {'一块儿', '一起'}, {'别', '不要'}, {'所以', '因此'},
               {'无论', '不论', '不管'}, {'正确', '准确'}, {'互相', '相互'}, {'仍然', '仍'}, {'仅', '仅仅'}, {'稍', '稍微'},
               {'赶紧', '赶快'}, {'将', '将要'}, {'不仅', '不光'}, {'价格', '价钱'}, {'底', '末'}, {'将来', '今后'}, {'意见', '看法'},
               # not synonyms, but either fits most sentences
               {'东部', '南部', '西部', '北部'},
               # HSK 6
               {'家属', '亲属'}, {'脑子', '头脑', '脑袋'}, {'孤独', '寂寞'}, {'愁', '发愁', '担忧'}, {'祝福', '祝愿'}, {'惊讶', '大吃一惊'},
               {'胃口', '食欲'}, {'走廊', '楼道'}, {'财产', '资产', '财物'}, {'助理', '助手'}, {'职位', '岗位', '职务'}, {'坚定', '坚决'},
               {'稿子', '稿件'}, {'旅途', '旅程'}, {'凌晨', '清晨', '深夜'}, {'先前', '当初', '以往'}, {'总计', '共计'}, {'军队', '部队'},
               {'惩罚', '处罚'}, {'习俗', '民俗'}, {'仪式', '典礼'}, {'时机', '机遇'}, {'通讯', '通信'}, {'命令', '指示'},
               {'认可', '认同'}, {'争论', '争议'}, {'听取', '倾听'}, {'求助', '求救'}, {'描写', '描绘', '叙述'}, {'讲解', '解说'},
               {'策划', '规划'}, {'预期', '预料', '期望'}, {'设想', '假设'}, {'逼', '强迫'}, {'激励', '鼓舞'}, {'吵架', '争吵'}, {'浮', '漂'},
               {'破产', '倒闭'}, {'捉', '捕'}, {'启动', '发动'}, {'创建', '创办', '创立'}, {'树立', '确立'}, {'采集', '搜集'},
               {'供应', '供给'}, {'占据', '占有'}, {'带领', '率领'}, {'进展', '进度'}, {'起源', '由来'}, {'遭到', '遭受'},
               {'阻碍', '妨碍', '阻挡'}, {'不安', '焦虑'}, {'单纯', '天真'}, {'干旱', '旱灾'}, {'山顶', '山峰'}, {'精致', '精美'},
               {'结实', '坚固'}, {'枯燥', '单调'}, {'途径', '渠道'}, {'场景', '场面'}, {'外表', '模样'}, {'千家万户', '家家户户'},
               {'特意', '特地'}, {'从未', '不曾'}, {'原本', '原先', '起初'}, {'一向', '一贯'}, {'恰恰', '恰好'}, {'一同', '一道'},
               {'一再', '再三'}, {'就算', '即便'},
               {'死亡', '伤亡'}, {'金钱', '财富'}, {'事务', '事项'}, {'职员', '会计'}, {'古迹', '遗址'}, {'时光', '岁月'},
               {'当今', '当代'}, {'日后', '往后'}, {'伴随', '跟随'}, {'消除', '消灭'}, {'流程', '工序'}, {'景观', '景象'}]
# Short capitalised acronyms are normal in CJK text (OK, PC, SNS, DVD, ATM, AI, IT, CEO, SNS, QR)
ACRONYM = re.compile(r'^[A-Z]{1,5}s?$')

LOADER = r"""
const fs = require('fs'), vm = require('vm');
const out = {};
for (const f of process.argv.slice(1)) {
  const window = {};
  try { vm.runInContext(fs.readFileSync(f, 'utf8'), vm.createContext({ window }), { filename: f }); out[f] = window; }
  catch (e) { console.error(`skipped ${f}: ${e.message}`); }
}
process.stdout.write(JSON.stringify(out));
"""


def load(paths):
    """Runs each data file in Node with a bare `window` and returns {path: what it put on window}."""
    paths = [p for p in paths if os.path.exists(os.path.join(ROOT, p))]
    out = subprocess.run(['node', '-e', LOADER, *paths], cwd=ROOT, capture_output=True, text=True, check=True)
    if out.stderr:
        sys.stderr.write(out.stderr)
    return json.loads(out.stdout)


# ---------- Text helpers ----------
JA_READ = re.compile(r'([㐀-鿿豈-﫿々〆ヶ]+)\{([^}]+)\}')
KANJI = re.compile(r'[㐀-鿿豈-﫿々〆ヶ]+')
HAN = re.compile(r'[㐀-鿿豈-﫿\U00020000-\U0003ffff]')
HAN_ONLY = re.compile(r'[\u3400-\u9fff\uf900-\ufaff\U00020000-\U0003ffff々]+')
KANA = re.compile(r'[ぁ-ヿ]')
HANGUL = re.compile(r'[가-힯ᄀ-ᇿ㄰-㆏]')
LATIN_WORD = re.compile(r'[A-Za-zÀ-ÿ]+(?:[\'’-][A-Za-zÀ-ÿ]+)*')
PUNCT = re.compile(r'[\s\.,!?;:…"“”«»()\[\]（）「」『』、。，！？；：·・\'’‘`´~～\-–—/]+')


def plain(s, lang=None):
    """The text as shown: brackets out; Japanese loses its tile spaces and {readings}."""
    s = (s or '').replace('[', '').replace(']', '')
    if lang == 'ja':
        s = JA_READ.sub(r'\1', s)
        s = re.sub(r'\s+', '', s)
    return s


def norm(s, lang=None):
    """For comparing: NFKC, lower case, no punctuation or spaces."""
    s = unicodedata.normalize('NFKC', plain(s, lang)).lower()
    return PUNCT.sub('', s)


def norm_meaning(s):
    """For comparing meanings: also without a leading English article ("to" stays: it tells a verb from a noun,
    and so do notes in brackets: 兄 "(my) older brother", お兄さん "older brother (someone else's)"; German keeps its
    articles and capitals: das Zusammenleben, zusammenleben)."""
    s = re.sub(r'^(the|a|an)\s+', '', unicodedata.normalize('NFKC', s or '').strip())
    return PUNCT.sub('', s if re.search(r'[äöüßÄÖÜ]|\b(der|die|das)\b', s) else s.lower())


def word_key(s, lang=None):
    """A word card's word for comparing across levels: also without a leading article or "to"."""
    s = unicodedata.normalize('NFKC', plain(s, lang)).lower().strip()
    s = re.sub(r"^(to|the|a|an|el|la|los|las|un|una|unos|unas|le|les|l'|der|die|das)\s*(?<=\s|')", '', s)
    return PUNCT.sub('', s)


def ja_kanji_without_reading(s):
    """Kanji runs not followed by a {reading}."""
    out = []
    for m in KANJI.finditer(s or ''):
        if not s[m.end():m.end() + 1] == '{':
            out.append(m.group())
    return out


# ---------- Pinyin ----------
TONE_MARKS = {}
for base, marks in {'a': 'āáǎà', 'e': 'ēéěè', 'i': 'īíǐì', 'o': 'ōóǒò', 'u': 'ūúǔù', 'ü': 'ǖǘǚǜ'}.items():
    for m in marks:
        TONE_MARKS[m] = base
TONE_MARKS.update({c.upper(): b for c, b in TONE_MARKS.items() if c.upper() != c})
INITIALS = ['zh', 'ch', 'sh', 'b', 'p', 'm', 'f', 'd', 't', 'n', 'l', 'g', 'k', 'h', 'j', 'q', 'x', 'r', 'z', 'c', 's', 'y', 'w', '']
FINALS = ['a', 'o', 'e', 'ai', 'ei', 'ao', 'ou', 'an', 'en', 'ang', 'eng', 'ong', 'er', 'i', 'ia', 'ie', 'iao', 'iu', 'ian', 'in',
          'iang', 'ing', 'iong', 'u', 'ua', 'uo', 'uai', 'ui', 'uan', 'un', 'uang', 'ueng', 'ü', 'üe', 'üan', 'ün', 'ue', 'van']
SYLLABLES = set()
for i in INITIALS:
    for f in FINALS:
        if f != 'er' or not i:  # er stands alone; after a syllable an r is erhua (zhèr)
            SYLLABLES.add(i + f)
SYLLABLES |= {'m', 'n', 'ng', 'hm', 'hng', 'ê'}
SYLLABLES.discard('')


def py_base(s):
    return ''.join(TONE_MARKS.get(c, c) for c in unicodedata.normalize('NFC', s)).lower()


def py_syllables(text):
    """(syllables, erhua syllables) of a pinyin text, or None when a run cannot be split into syllables.
    Splits each run of letters into the fewest valid syllables; a syllable may carry an erhua r (wánr)."""
    total = er = 0
    for run in re.findall(r"[a-zü]+", py_base(text)):
        n = len(run)
        best = [None] * (n + 1)  # best[i] = (count, erhua) for run[:i]
        best[0] = (0, 0)
        for i in range(n):
            if best[i] is None:
                continue
            for j in range(i + 1, min(n, i + 7) + 1):
                piece = run[i:j]
                cand = None
                if piece in SYLLABLES:
                    cand = (best[i][0] + 1, best[i][1])
                elif piece.endswith('r') and piece[:-1] in SYLLABLES and piece != 'er':
                    cand = (best[i][0] + 1, best[i][1] + 1)
                if cand and (best[j] is None or cand[0] < best[j][0]):
                    best[j] = cand
        if best[n] is None:
            return None
        total += best[n][0]
        er += best[n][1]
    return total, er


def check_pinyin(han, py):
    """Messages about one pinyin text against its characters ([] when it looks right)."""
    out = []
    if not py or not han:
        return out
    if re.search(r'[A-Za-zü][1-5]\b', py):
        out.append('tone numbers instead of tone marks')
    if re.search(r'[a-z]v|v[a-z]', py.lower()) and 'v' not in han:
        out.append('v written for ü')
    if re.search(r'[0-9A-Za-z%]', han):
        return out  # digits or Latin in the characters: their reading is not counted
    seg = py_syllables(py)
    chars = len(HAN.findall(han))
    if seg is None:
        out.append(f'pinyin that does not split into syllables: {py}')
        return out
    syl, er = seg
    erhua_chars = len(re.findall(r'(?<=[㐀-鿿])儿', han))
    if syl != chars and not (er and syl == chars - min(er, erhua_chars)):
        out.append(f'{syl} pinyin syllables for {chars} characters')
    marks = sum(1 for c in py if c in TONE_MARKS)
    if syl >= 2 and marks == 0:
        out.append('no tone marks')
    return out


# ---------- Findings ----------
class Report:
    def __init__(self):
        self.items = []

    def add(self, level, cat, where, msg):
        self.items.append({'level': level, 'cat': cat, 'where': where, 'msg': msg})


LOANS = {'Wi-Fi', 'K-POP', 'K-pop', 'App', 'app', 'OK', 'ok', 'kg', 'km', 'cm', 'mm', 'ml', 'g', 'm'}


def latin_left(text, quotes_ok=False):
    """Latin words in a ja/ko/zh text (short capitalised acronyms and common loans such as Wi-Fi allowed).
    quotes_ok: a note in brackets may quote the language taught (牙齿（复数 teeth）)."""
    if quotes_ok:
        text = re.sub(r'\([^)]*\)|（[^）]*）', '', text or '')
    return [w for w in LATIN_WORD.findall(text or '') if len(w) >= 2 and not ACRONYM.match(w) and w not in LOANS]


def check_translation(R, level, where, src, tr, lang, src_lang, drill=False):
    if lang in UNUSED:
        return
    if tr is None or not str(tr).strip():
        R.add(level, 'c', where, f'{lang}: empty translation')
        return
    if drill:
        return
    # (Chinese and Japanese share many words written the same: 天才, 学生; numbers and names are the same everywhere)
    if norm(tr, lang) == norm(src, src_lang) and len(norm(src, src_lang)) > 1 and not re.fullmatch(r'[\d\W_]+', plain(src, src_lang)) \
            and not (lang in CJK_LANGS and HAN_ONLY.fullmatch(norm(src, src_lang))):
        R.add(level, 'c', where, f'{lang}: same as the text taught: {plain(tr, lang)}')
        return
    if lang in CJK_LANGS:
        left = latin_left(tr, quotes_ok=src_lang in LATIN_LANGS)
        if left:
            R.add(level, 'c', where, f'{lang}: Latin words left in: {" ".join(left)} ({tr})')
    elif lang in LATIN_LANGS:
        # (a note in brackets may quote the language taught: "quiet (な)", "four (also し)")
        bare = re.sub(r'\([^)]*\)|（[^）]*）', '', tr)
        if HANGUL.search(bare) or KANA.search(bare) or HAN.search(bare):
            R.add(level, 'c', where, f'{lang}: CJK or Hangul left in a {lang} text: {tr}')


def ratio_outliers(R, level, rows):
    """rows: [(where, kind, src, src_lang, {lang: tr})]: flags translations far shorter or longer than usual for
    their language and kind of part in this level."""
    by = defaultdict(list)
    for where, kind, src, src_lang, trs in rows:
        n = len(plain(src, src_lang).replace(' ', ''))
        if n < 6:
            continue
        for lang, tr in trs.items():
            if lang in UNUSED or not tr:
                continue
            by[(kind, lang)].append((where, n, len(plain(tr, lang).replace(' ', '')), tr, plain(src, src_lang)))
    for (kind, lang), xs in by.items():
        if len(xs) < 20:
            continue
        med = statistics.median(t / s for _, s, t, _, _ in xs)
        for where, s, t, tr, src in xs:
            r = (t / s) / med
            if (r > 3 and t - s * med > 12) or (r < 1 / 3 and s * med - t > 8):
                R.add(level, 'c', where, f'{lang}: {"much longer" if r > 1 else "much shorter"} than usual ({r:.1f}x): {src} -> {tr}')


def same_meaning_in_part(R, level, part_where, cards, langs, what, app_skips_exact=False):
    """cards: [(key, text taught, {lang: meaning})]: two cards in one part whose meaning is the same in a language,
    so when one is asked (pick the sentence for this meaning, or the reverse) the other fits too.
    app_skips_exact: the apps already leave out an option whose meaning is exactly the answer's (the Chinese study
    and review apps do), so only meanings that differ in case, punctuation or a leading "to" are reported."""
    for lang in langs:
        if lang in UNUSED:
            continue
        seen = defaultdict(list)
        for key, text, means in cards:
            m = norm_meaning(means.get(lang))
            if m:
                seen[m].append((key, text, means.get(lang)))
        for m, xs in seen.items():
            texts = {norm(t) for _, t, _ in xs}
            if app_skips_exact and len({x[2] for x in xs}) == 1:
                continue
            if len(xs) > 1 and len(texts) > 1:
                R.add(level, 'a', part_where, f'{what}: same {lang} meaning for {", ".join(f"{k} {t}" for k, t, _ in xs)}: {xs[0][2]}')


def parts_of(sizes):
    start = 0
    for i, n in enumerate(sizes):
        yield i + 1, start, start + n
        start += n


# ---------- Sentence levels (sentences/data) ----------
def check_sentences(R, level, D, kinds, words_by_level):
    taught = level.split('-')[0]
    cols = D.get('cols') or DEFAULT_COLS
    ti = cols.index(taught)
    ui = [c for c in cols if c != taught]
    ratio_rows = []
    all_texts = defaultdict(list)  # norm text -> [(where)]
    full_by_norm = {}  # norm of a whole sentence -> key (for gap options)
    for kind in kinds:
        rows = D['rows'].get(kind) or []
        sizes = D['parts'].get(kind) or []
        if kind == 'reading' or (D.get('texts') or {}).get(kind):
            check_sentence_reading(R, level, D, kind, rows, cols, taught, ratio_rows)
            continue
        for p, a, b in parts_of(sizes):
            for i in range(a, min(b, len(rows))):
                full_by_norm.setdefault(norm(rows[i][ti], taught), f'{kind}-{p} s{i + 1}')
    for kind in kinds:
        if kind == 'reading' or (D.get('texts') or {}).get(kind):
            continue
        rows = D['rows'].get(kind) or []
        sizes = D['parts'].get(kind) or []
        drill = kind in DRILL_KINDS
        ctx = (D.get('ctx') or {}).get(kind)
        for p, a, b in parts_of(sizes):
            part = f'{kind}-{p}'
            cards = []
            for i in range(a, min(b, len(rows))):
                r = rows[i]
                key = f's{i + 1}'
                where = f'{part} {key} {plain(r[ti], taught)}'
                src = r[ti]
                # (Japanese: the same kanji with another reading is another card: 十{じゅう}, 十{とお})
                all_texts[norm(src.replace(' ', '')) if taught == 'ja' else norm(src, taught)].append(f'{part} {key}')
                means = {c: r[cols.index(c)] for c in ui}
                cards.append((key, plain(src, taught), means))
                for c in ui:
                    check_translation(R, level, where, src, r[cols.index(c)], c, taught, drill)
                if kind in SENTENCE_KINDS:
                    ratio_rows.append((where, kind, src, taught, means))
                if ctx and i < len(ctx) and ctx[i]:
                    cw = f'{part} {key} (A) {plain(ctx[i][ti], taught)}'
                    for c in ui:
                        check_translation(R, level, cw, ctx[i][ti], ctx[i][cols.index(c)], c, taught)
                    ratio_rows.append((cw, kind, ctx[i][ti], taught, {c: ctx[i][cols.index(c)] for c in ui}))
                    if taught == 'ja':
                        for k in ja_kanji_without_reading(ctx[i][ti]):
                            R.add(level, 'f', cw, f'kanji without a reading: {k}')
                if taught == 'ja':
                    for k in ja_kanji_without_reading(src):
                        R.add(level, 'f', where, f'kanji without a reading: {k}')
                if src.count('[') != 1 or src.count(']') != 1:
                    R.add(level, 'a', where, 'not exactly one [key phrase]: the gap and typing questions need one')
            # Options are the other cards of the part: two cards with one meaning make two right answers
            same_meaning_in_part(R, level, part, cards, ui, 'pick the sentence / the meaning')
            # Gap questions: the other cards' key phrases are the wrong options
            gap_others(R, level, part, rows[a:b], a, ti, taught, full_by_norm)
    for t, wh in all_texts.items():
        if len(wh) > 1 and t:
            R.add(level, 'b', ', '.join(wh), f'the same text {len(wh)} times' + (' (across parts)' if len({w.split(" ")[0] for w in wh}) > 1 else ''))
    ratio_outliers(R, level, ratio_rows)
    if 'words' in kinds:
        words_by_level[level] = {word_key(r[ti], taught): f'words s{i + 1} {plain(r[ti], taught)}' for i, r in enumerate(D['rows'].get('words') or [])}


def gap_others(R, level, part, rows, a, ti, taught, full_by_norm):
    frames = []
    for i, r in enumerate(rows):
        m = re.match(r'^(.*?)\[([^\]]+)\](.*)$', r[ti])
        if m:
            frames.append((i, m.group(1), m.group(2), m.group(3)))
    for i, pre, chunk, post in frames:
        if not norm(pre + post, taught):
            continue  # the whole card is the gap (a word card): any word "fits"
        for j, _, other, _ in frames:
            if i == j or norm(other, taught) == norm(chunk, taught):
                continue
            made = norm(pre + other + post, taught)
            hit = full_by_norm.get(made)
            if hit:
                R.add(level, 'a', f'{part} s{a + i + 1} {plain(rows[i][ti], taught)}',
                      f'gap: the wrong option "{plain(other, taught)}" (s{a + j + 1}) makes the sentence of {hit} (the translation shown decides)')


def check_sentence_reading(R, level, D, kind, rows, cols, taught, ratio_rows):
    ti = cols.index(taught)
    for n, r in enumerate(rows):
        where = f'{kind} q{n + 1}'
        # Questions and options are in the language taught (the others, when present, are their translations)
        for c, col in enumerate(cols):
            if col in UNUSED and col != taught:
                continue
            qa = r[c + 1] if c + 1 < len(r) else None
            if not qa or not isinstance(qa, list):
                if col == taught:
                    R.add(level, 'c', where, f'{col}: question missing')
                continue
            q, opts = qa[0], qa[1:]
            if any(not str(o).strip() for o in [q] + opts):
                R.add(level, 'c', where, f'{col}: empty question or option')
            ns = [norm(o, col) for o in opts]
            if len(set(ns)) < len(ns):
                R.add(level, 'a', where, f'{col}: duplicate options: {" | ".join(plain(o, col) for o in opts)}')
            if norm(q, col) in ns:
                R.add(level, 'a', where, f'{col}: an option is the question itself: {plain(q, col)}')
            if col == taught and taught == 'ja':
                for s in qa:
                    for k in ja_kanji_without_reading(s):
                        R.add(level, 'f', where, f'kanji without a reading: {k}')
            if col != taught:
                for s_src, s_tr in zip(r[ti + 1], qa):
                    check_translation(R, level, where, s_src, s_tr, col, taught)
    texts = (D.get('texts') or {}).get(kind) or []
    for n, t in enumerate(texts):
        for field in ('title', 'body'):
            v = t.get(field) or {}
            for col in cols:
                if col in UNUSED and col != taught:
                    continue
                if not str(v.get(col) or '').strip():
                    R.add(level, 'c', f'{kind} text {n + 1} {field}', f'{col}: empty')
            if taught == 'ja':
                for k in ja_kanji_without_reading(v.get('ja') or ''):
                    R.add(level, 'f', f'{kind} text {n + 1} {field}', f'kanji without a reading: {k}')


# ---------- Chinese levels ----------
ZH_TR = ['en', 'fr', 'ja', 'ko']  # the meaning columns of the Chinese data, in this order
# German (de), where a level has it, sits at the end of each row: words [..., traditional, de], idioms and spoken
# words [..., ko, de], grammar [..., tiles, de, note de], examples [..., tiles, de], talk [..., B tiles, A de, B de]


def zh_syn(a, b):
    return any(a in s and b in s for s in ZH_SYNONYMS)


def check_chinese(R, level, D, kinds, reading, words_by_level, zh_meaning):
    gloss = D.get('gloss') or {}
    ratio_rows = []
    seen_text = defaultdict(list)
    full_sentences = {}
    for kind in ('grammar', 'examples'):
        if kind in kinds:
            for i, r in enumerate(D.get(kind) or []):
                ans = r[2] if kind == 'grammar' else r[0]
                full_sentences.setdefault(norm(r[1].replace('＿', ans)), f'{kind} {i + 1}')
    for kind in kinds:
        if kind in ('typing', 'reading'):
            continue
        rows = D.get(kind) or []
        sizes = (D.get('parts') or {}).get(kind) or []
        for p, a, b in parts_of(sizes):
            part = f'{kind}-{p}'
            cards = []
            for i in range(a, min(b, len(rows))):
                r = rows[i]
                if kind == 'grammar':
                    pattern, sent, ans, wrong = r[0], r[1], r[2], r[3]
                    trs, py = dict(zip(ZH_TR, r[4:8])), r[12] if len(r) > 12 else ''
                    if len(r) > 14:
                        trs['de'] = r[14]
                    full = sent.replace('＿', ans)
                    where = f'{part} {i + 1} {full}'
                    gap_options(R, level, where, sent, ans, wrong, lambda w: gloss.get(w), full_sentences, f'{kind} {i + 1}')
                    seen_text[norm(full)].append(f'{part} {i + 1}')
                elif kind == 'examples':
                    ans, sent, wrong = r[0], r[1], r[2]
                    trs, py = dict(zip(ZH_TR, r[3:7])), r[7] if len(r) > 7 else ''
                    if len(r) > 9:
                        trs['de'] = r[9]
                    full = sent.replace('＿', ans)
                    where = f'{part} {i + 1} {full}'
                    gap_options(R, level, where, sent, ans, wrong, zh_meaning.get, full_sentences, f'{kind} {i + 1}')
                    seen_text[norm(full)].append(f'{part} {i + 1}')
                elif kind == 'talk':
                    a_line, full = r[1], r[2]
                    trs = {'en': r[4], 'fr': r[6], 'ja': r[8], 'ko': r[10]}
                    tra = {'en': r[3], 'fr': r[5], 'ja': r[7], 'ko': r[9]}
                    if len(r) > 15:
                        tra['de'], trs['de'] = r[14], r[15]
                    py = r[12]
                    where = f'{part} {i + 1} {full}'
                    for e in check_pinyin(a_line, r[11]):
                        R.add(level, 'e', f'{part} {i + 1} (A) {a_line}', e)
                    for lang, tr in tra.items():
                        check_translation(R, level, f'{part} {i + 1} (A) {a_line}', a_line, tr, lang, 'zh-Hans')
                    ratio_rows.append((f'{part} {i + 1} (A) {a_line}', kind, a_line, 'zh-Hans', tra))
                    seen_text[norm(full)].append(f'{part} {i + 1}')
                else:  # words and the word-like kinds (idioms, phrases, expressions, address, screen)
                    full, py = r[0], r[1]
                    trs = dict(zip(ZH_TR, r[2:6]))
                    de_at = 7 if kind == 'words' else 6
                    if len(r) > de_at:
                        trs['de'] = r[de_at]
                    where = f'{part} {i + 1} {full}'
                    seen_text[norm(full)].append(f'{part} {i + 1}')
                cards.append((str(i + 1), full, trs))
                for e in check_pinyin(full, py):
                    R.add(level, 'e', where, e)
                for lang, tr in trs.items():
                    check_translation(R, level, where, full, tr, lang, 'zh-Hans')
                if kind in SENTENCE_KINDS:
                    ratio_rows.append((where, kind, full, 'zh-Hans', trs))
            if kind not in ('grammar', 'examples'):
                same_meaning_in_part(R, level, part, cards, ['en', 'ja', 'ko'], 'meaning question', app_skips_exact=True)
    for t, wh in seen_text.items():
        if len(wh) > 1:
            kinds_of = {w.split('-')[0] for w in wh}
            R.add(level, 'b', ', '.join(wh), f'the same text {len(wh)} times' + (' (in different kinds of part)' if len(kinds_of) > 1 else ''))
    ratio_outliers(R, level, ratio_rows)
    if reading and 'reading' in kinds:
        for n, r in enumerate(reading.get('rows') or []):
            t, q, qpy, ans, wrong, qtr = r[0], r[1], r[2], r[3], r[4], r[5]
            where = f'reading q{n + 1} {q}'
            opts = [ans] + list(wrong)
            if len({norm(o) for o in opts}) < len(opts):
                R.add(level, 'a', where, f'duplicate options: {" | ".join(opts)}')
            if norm(q) in {norm(o) for o in opts}:
                R.add(level, 'a', where, 'an option is the question itself')
            for e in check_pinyin(q, qpy):
                R.add(level, 'e', where, e)
            for lang, tr in zip(ZH_TR + ['de'], qtr):
                check_translation(R, level, where, q, tr, lang, 'zh-Hans')
    words = D.get('words') if 'words' in kinds else None
    if words:
        words_by_level[level] = {norm(r[0]): f'words {i + 1} {r[0]}' for i, r in enumerate(words)}


def gap_options(R, level, where, sent, ans, wrong, meaning_of, full_sentences, me):
    if '＿' not in sent:
        R.add(level, 'a', where, 'no gap (＿) in the sentence')
    opts = [ans] + list(wrong)
    if ans in wrong:
        R.add(level, 'a', where, f'the answer {ans} is also a wrong option')
    if len(set(wrong)) < len(wrong):
        R.add(level, 'a', where, f'duplicate wrong options: {" | ".join(wrong)}')
    if any(norm(o) == norm(sent) for o in opts):
        R.add(level, 'a', where, 'an option is the question itself')
    ma = meaning_of(ans)
    for w in wrong:
        if zh_syn(ans, w):
            R.add(level, 'a', where, f'the wrong option {w} is a known synonym of the answer {ans}')
            continue
        mw = meaning_of(w)
        if ma and mw:
            for k, lang in ((1, 'en'), (3, 'ja'), (4, 'ko')):
                if k < len(ma) and k < len(mw) and norm_meaning(ma[k]) and norm_meaning(ma[k]) == norm_meaning(mw[k]):
                    R.add(level, 'a', where, f'the wrong option {w} means the same as the answer {ans} ({lang}: {ma[k]})')
                    break
        hit = full_sentences.get(norm(sent.replace('＿', w)))
        if hit and hit != me:
            R.add(level, 'a', where, f'the wrong option {w} makes the sentence of {hit} (the translation shown decides)')


# ---------- Levels ----------
def live_levels():
    """[(level id, app, {kind: sizes} or None)] from the makeParts calls in shared/toybox.js."""
    src = open(os.path.join(ROOT, 'shared', 'toybox.js'), encoding='utf-8').read()
    out = []
    for m in re.finditer(r"makeParts\('(sentences/|chinese/study/)', '([^']+)', (\{[^}]*\}|SENT_PARTS)", src):
        app, level, counts = m.group(1), m.group(2), m.group(3)
        kinds = None if counts == 'SENT_PARTS' else re.findall(r'(\w+):\s*\[', counts)
        done = [i for i, (l, a, _) in enumerate(out) if (l, a) == (level, app)]
        if not done:
            out.append((level, app, kinds))
        elif out[done[0]][2] is not None:
            # A step listing parts from two sets (English C2: its own words, then the shared C2): all kinds of each
            out[done[0]] = (level, app, None if kinds is None else out[done[0]][2] + kinds)
    return out


SHARED_SETS = ('c2', 'idioms', 'writing')


def sentence_files(level):
    """The data files of a sentences level: English and French share their C2, idioms and writing sets
    (sentences/data/<set>.js); word parts are never shared and live in sentences/data/<level>.js (English C2)."""
    taught, rest = level.split('-', 1)
    if taught in ('en', 'fr') and rest in SHARED_SETS:
        own = f'sentences/data/{level}.js'
        return [f'sentences/data/{rest}.js'] + ([own] if os.path.exists(os.path.join(ROOT, own)) else [])
    return [f'sentences/data/{level}.js']


def main():
    args = sys.argv[1:]
    out_dir = os.path.join(tempfile.gettempdir(), 'toybox-check')
    if '--out' in args:
        i = args.index('--out')
        out_dir = args[i + 1]
        del args[i:i + 2]
    out_dir = os.path.abspath(out_dir)
    if out_dir == ROOT or out_dir.startswith(ROOT + os.sep):
        sys.exit('The detailed list goes outside the repository (--out <folder>).')
    want = set(a for a in args if not a.startswith('-'))
    levels = [x for x in live_levels() if x[0] != 'zh-pinyin']  # pinyin: sound drills, no meanings to check
    files = []
    for level, app, _ in levels:
        if app == 'sentences/':
            files += sentence_files(level)
        else:
            d = level[3:]
            files += [f'chinese/{d}/data.js', f'chinese/{d}/reading.js']
    data = load(sorted(set(files)))
    R = Report()
    words_by_level = {}
    # Every Chinese word's meanings, for the gap options of the example sentences
    zh_meaning = {}
    for level, app, _ in levels:
        if app != 'sentences/':
            D = (data.get(f'chinese/{level[3:]}/data.js') or {}).get('ZH_LEVEL') or {}
            for r in D.get('words') or []:
                zh_meaning.setdefault(r[0], [r[1], r[2], r[3], r[4], r[5]])
            for w, g in (D.get('gloss') or {}).items():
                zh_meaning.setdefault(w, g)
    checked = []
    for level, app, kinds in levels:
        if want and level not in want:
            continue
        if app == 'sentences/':
            for f in sentence_files(level):
                D = (data.get(f) or {}).get('SENTENCES')
                if D:
                    check_sentences(R, level, D, [k for k in (kinds or D['parts']) if k in D['parts']], words_by_level)
        else:
            d = level[3:]
            D = (data.get(f'chinese/{d}/data.js') or {}).get('ZH_LEVEL')
            if not D:
                continue
            reading = (data.get(f'chinese/{d}/reading.js') or {}).get('ZH_READING')
            check_chinese(R, level, D, kinds or list(D.get('parts') or {}), reading, words_by_level, zh_meaning)
        checked.append(level)
    # d: a word card already met in a lower level of the same course
    for course, order in COURSE_ORDER.items():
        for i, level in enumerate(order):
            if level not in words_by_level or level not in checked:
                continue
            for w, where in words_by_level[level].items():
                for lower in order[:i]:
                    if w in words_by_level.get(lower, {}):
                        R.add(level, 'd', where, f'already a word card in {lower} ({words_by_level[lower][w]})')
                        break
    hsk = {}
    for level in COURSE_ORDER['zh']:
        for w, where in words_by_level.get(level, {}).items():
            hsk.setdefault(w, f'{level} {where}')
    for level in ('zh-chengyu', 'zh-spoken'):
        if level not in checked:
            continue
        D = (data.get(f'chinese/{level[3:]}/data.js') or {}).get('ZH_LEVEL') or {}
        for kind in (D.get('parts') or {}):
            for i, r in enumerate(D.get(kind) or []):
                if norm(r[0]) in hsk:
                    R.add(level, 'd', f'{kind} {i + 1} {r[0]}', f'in an HSK word list ({hsk[norm(r[0])]})')
    write(R, checked, out_dir)


def write(R, checked, out_dir):
    cats = 'abcdef'
    names = {'a': 'options', 'b': 'duplicates', 'c': 'translations', 'd': 'word levels', 'e': 'pinyin', 'f': 'readings'}
    count = defaultdict(lambda: defaultdict(int))
    for f in R.items:
        count[f['level']][f['cat']] += 1
    width = max([len(l) for l in checked] + [5])
    print(f'{"level":<{width}}  ' + '  '.join(f'{c} {names[c]:<12}' for c in cats))
    for level in checked:
        print(f'{level:<{width}}  ' + '  '.join(f'{count[level][c] or "-":<14}' for c in cats))
    print(f'{"total":<{width}}  ' + '  '.join(f'{sum(count[l][c] for l in checked) or "-":<14}' for c in cats))
    os.makedirs(out_dir, exist_ok=True)
    txt = os.path.join(out_dir, 'check_content.txt')
    with open(txt, 'w', encoding='utf-8') as f:
        for level in checked:
            for c in cats:
                xs = [x for x in R.items if x['level'] == level and x['cat'] == c]
                if xs:
                    f.write(f'\n== {level} · {c} {names[c]} ({len(xs)})\n')
                    for x in xs:
                        f.write(f'  {x["where"]}: {x["msg"]}\n')
    with open(os.path.join(out_dir, 'check_content.json'), 'w', encoding='utf-8') as f:
        json.dump(R.items, f, ensure_ascii=False, indent=1)
    print(f'\n{len(R.items)} findings. Details: {txt}')


if __name__ == '__main__':
    main()
