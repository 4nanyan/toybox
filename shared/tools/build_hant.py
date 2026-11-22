"""Build shared/hant.js: the Simplified -> Traditional Chinese (zh-Hant) converter used by the pages.

The zh-Hant page language is generated from the zh-Hans texts, the way OpenCC's s2tw configuration does it
(Taiwan standard characters), followed by a short, checked table of Taiwan words (TW_WORDS below: 出租車 -> 計程車,
軟件 -> 軟體...). Only the OpenCC phrase and character mappings that the site's own zh-Hans text needs are written,
so the file stays small.

Usage (from the repo root), with the OpenCC dictionaries of the pinned npm package opencc@1.4.2 (Apache-2.0):
    npm pack opencc@1.4.2 && tar xzf opencc-1.4.2.tgz          (in a scratch folder, outside the repo)
    python3 shared/tools/build_hant.py <scratch>/package/data/dictionary [--contexts]
(--contexts lists every place each Taiwan word is used, to check a new entry in all its contexts.)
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
3. TWVariantsPhrases, then TWVariants, are applied inside each segment (longest prefix first);
4. our own step: the Taiwan words of TW_WORDS replace mainland words in the converted text (longest key first),
   like the TWPhrases step of OpenCC's s2twp but limited to entries checked in every context they have here.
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

# Taiwan words. s2tw converts characters only, so mainland words stay (出租車, 軟件, 屏幕); like OpenCC's s2twp, a
# last step replaces them with the Taiwan word. Unlike s2twp, only the words below are replaced: TWPhrases has many
# entries that are wrong in everyday text (文件 -> 檔案 for a paper document, 支持 -> 支援 for "I support you",
# 對象 -> 物件, 打開 -> 開啟, 數字 -> 數位), so every entry was checked in every context it has in the scanned text
# (run with --contexts to list them). Keys are zh-Hans; None takes the first value of OpenCC's TWPhrases for the
# key's s2tw form, a string is our own value. Longest key first, so a longer key carries the exceptions of a shorter
# one (之间的联系 keeps 聯繫 "connection", 联系 alone becomes 聯絡 "contact"); a key the same as its value just
# blocks a shorter key. Keys are matched in the converted Traditional text, within one text node.
# Left out on purpose (checked 2026-11-11): 地铁 (Taiwan says 捷運 for its own systems; these texts are about
# Seoul, Paris, London, Madrid, where Taiwan also says 地鐵), 自行车 (自行車道 and 公共自行車 are Taiwan's own terms),
# 前缀/后缀 (linguistic terms used in Taiwan too), 菜单 (a restaurant menu is 菜單 in Taiwan), 支持 打开 对象 扩展
# 数字 连接 类型 社区 程序 窗口 查看 地址 声明 挂断 触摸 (right as they are in these texts), 比特 (part of a name),
# 消息 and 文件 alone (news / a paper document in some texts: only the contexts below that mean a message or a
# computer file), 水平 卫生间 快递 (understood and used in Taiwan).
TW_WORDS = {
    # from OpenCC TWPhrases
    '出租车': None, '打印机': None, '打印': None, '屏幕': None, '网络': None, '软件': None, '视频': None,
    '设置': None, '鼠标': None, '默认': None, '互联网': None, '人工智能': None, '笔记本电脑': None,
    '演示文稿': None, '意大利': None, '文件夹': None, '服务器': None, '用户名': None, '用户': None, '博客': None,
    '咖喱': None, '在线': None, '塑料': None, '奶酪': None, '字符': None, '字体': None, '存储': None, '搜索': None,
    '加载': None, '登录': None, '发送': None, '短信': None, '粘贴': None, '缓存': None, '链接': None,
    '点击': None, '复印': None, '全角': None, '信号': None, '设备': None, '项目': None, '元音': None,
    '辅音': None, '保存': None, '添加': None, '数据': None,
    '信息': None, '确认信息': '確認訊息',  # information; a confirmation message
    '联系': None, '之间的联系': '之間的聯繫', '联系在一起': '聯繫在一起',  # contact; a connection
    # our own (not in TWPhrases, or a different word for these texts)
    '公交车': '公車', '公交': '公車', '打车': '搭計程車', '土豆': '馬鈴薯', '西红柿': '番茄', '质量': '品質',
    '空调': '冷氣', '外卖': '外送', '大巴': '客運', '服务员': '服務生', '方便面': '泡麵', '扑热息痛': '乙醯胺酚',
    '智能手机': '智慧型手機', '代码终于': '程式碼終於', '连字符': '連字號', '发布': '發布', '远程办公': '遠距辦公',
    '访问': '造訪', '应用': '應用程式', '应用知识': '應用知識', '应用技能': '應用技能',  # ACCA's level names (Applied Knowledge, Applied Skills), not an app
    '网上': '網路', '在网上': '在網路上', '网上的': '網路上的', '充值': '加值',
    '换乘': '轉乘', '便利店': '便利商店', '读卡器': '讀卡機', '工资': '薪資', '领工资': '領薪水', '发工资': '發薪水',
    '账单': '帳單', '记账': '記帳', '结账': '結帳', '账户': '帳戶', '算好账': '算好帳', '入账': '入帳',
    # 消息 where it is a message (not news)
    '发消息': '傳訊息', '发个消息': '傳個訊息', '一条消息': '一則訊息', '一行消息': '一行訊息', '朋友的消息': '朋友的訊息',
    '发来的消息': '傳來的訊息', '我的消息': '我的訊息', '你的消息': '你的訊息', '您的消息': '您的訊息',
    '看到消息': '看到訊息', '语音消息': '語音訊息', '巴勃罗的消息': '巴勃羅的訊息', '电话和消息': '電話和訊息',
    # 文件 where it is a computer file
    '备份文件': '備份檔案', '保存为文件': '儲存為檔案', '从文件读取': '從檔案讀取', '自己的文件': '自己的檔案',
    '页面和文件': '頁面和檔案', '整个文件': '整個檔案', '设备、文件': '裝置、檔案',
    # Korean TOPIK 5 (reading texts)
    '个人信息': '個人資料', '虚假信息': '假訊息', '大数据': '大數據', '分别保存': '分別保存',
}


def taiwan(text, table, longest):
    """The Taiwan word step (same as taiwan() in hant_runtime.js)."""
    out, i, last = '', 0, 0
    while i < len(text):
        for n in range(min(longest, len(text) - i), 1, -1):
            if text[i:i + n] in table:
                out += text[last:i] + table[text[i:i + n]]
                i += n
                last = i
                break
        else:
            i += 1
    return out + text[last:]


def main():
    args = [a for a in sys.argv[1:] if a != '--contexts']
    if len(args) != 1:
        sys.exit(__doc__)
    dict_dir = args[0]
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

    def s2tw(text):
        return ''.join(tw(phrases[seg]) if p else char_out(seg) for seg, p in segments(text, phrases, longest))

    tw_phrase_dict = load(dict_dir, 'TWPhrases.txt')
    tw_table = {}
    for key, value in TW_WORDS.items():
        trad = s2tw(key)
        if value is None:
            assert trad in tw_phrase_dict, f'{key}: not in TWPhrases'
            value = tw_phrase_dict[trad]
        assert len(trad) > 1 and '>' not in trad + value and '|' not in trad + value, key
        tw_table[trad] = value
    tw_longest = max(len(k) for k in tw_table)
    to_tw = lambda text: taiwan(text, tw_table, tw_longest)
    # Japanese words quoted in Chinese text stay as written, also when only the Taiwan word step would change them
    ja_words = {w for t in ja_texts for w in HAN_WORD.findall(t)
                if any(ch in char_table for ch in w) or to_tw(''.join(char_out(ch) for ch in w)) != ''.join(char_out(ch) for ch in w)}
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
    # Every Taiwan word must be used, once for each time its zh-Hans key is in the scanned text
    final = {t: to_tw(expected[t]) for t in texts}
    show = '--contexts' in sys.argv
    for key in TW_WORDS:
        trad = s2tw(key)
        hits = [(t, m.start()) for t in texts for m in re.finditer(re.escape(trad), expected[t])]
        simple = sum(t.count(key) for t in texts)
        if len(hits) < simple:
            print(f'warning: {key} -> {trad}: {len(hits)} times in the converted text, {simple} in the zh-Hans text')
        if not hits:
            print(f'warning: {key} is not in the scanned text')
        if show:
            print(f'{key} -> {tw_table[trad]} ({len(hits)})')
            for t, at in hits:
                print('   ', final[t][max(0, at - 12):at + len(trad) + 12].replace('\n', ' '))
    char_str = ''.join(k + v for k, v in sorted(char_table.items()))
    phrase_str = '|'.join(k + v for k, v in sorted(keep.items()))
    with open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'hant_runtime.js'), encoding='utf-8') as f:
        runtime = f.read()
    head = (
        '// Simplified -> Traditional Chinese (Taiwan standard characters) for the zh-Hant page language.\n'
        f'// Generated by shared/tools/build_hant.py from OpenCC {OPENCC_VERSION} (Apache-2.0: LICENSE, shared/tools/LICENSE-OpenCC.txt); a modified, reduced form of its dictionaries. Do not edit.\n'
        f'// {len(char_table)} characters and {len(keep)} phrases, the ones the site\'s zh-Hans text needs, then {len(tw_table)} Taiwan words.\n'
    )
    data = (f'  const CHARS = {json.dumps(char_str, ensure_ascii=False)};\n'
            f'  const PHRASES = {json.dumps(phrase_str, ensure_ascii=False)};\n'
            f'  const JA_WORDS = {json.dumps("|".join(sorted(ja_words)), ensure_ascii=False)};\n'
            f'  const TW_WORDS = {json.dumps("|".join(k + ">" + v for k, v in sorted(tw_table.items())), ensure_ascii=False)};\n')
    with open(OUT, 'w', encoding='utf-8') as f:
        f.write(head + runtime.replace('  /* DATA */\n', data))
    print(f'{len(texts)} texts, {len(char_table)} characters, {len(keep)} phrases (of {len(used)} used), '
          f'{len(tw_table)} Taiwan words, {os.path.getsize(OUT)} bytes')


if __name__ == '__main__':
    main()
