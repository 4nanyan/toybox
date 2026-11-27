"""Build the web fonts the site hosts itself: shared/fonts/*.woff2 and shared/fonts.css.

No page asks another site for a font: the three families the pages use are cut down to the characters the site
shows and served from the site (so nothing about a visitor goes to a font service, and the fonts also work where
such services are blocked and offline, kept by the service worker like any other file of the site).

Families (all SIL Open Font License 1.1, the builds Google Fonts serves, as packaged by Fontsource):
    Inter v20 (Version 4.001)        @fontsource-variable/inter 5.3.0   interface text
    Klee One v14 (Version 1.100)     @fontsource/klee-one 5.3.1         Japanese course glyph, Hiragana Studio
    Gowun Dodum v12 (Version 2.000)  @fontsource/gowun-dodum 5.3.0      Korean course glyph, Hangul Studio
    Newsreader v26 (Version 1.003)   @fontsource-variable/newsreader 5.3.0  headlines and figures (the serif of the
                                                                         "Editorial" look, owner's choice 2026-11-27)

Usage (from the repo root; needs fonttools and brotli: pip install fonttools brotli):
    in a scratch folder outside the repo, one folder per package:
        mkdir inter klee-one gowun-dodum
        (cd inter && npm pack @fontsource-variable/inter@5.3.0 && tar xzf *.tgz)
        (cd klee-one && npm pack @fontsource/klee-one@5.3.1 && tar xzf *.tgz)
        (cd gowun-dodum && npm pack @fontsource/gowun-dodum@5.3.0 && tar xzf *.tgz)
        (cd newsreader && npm pack @fontsource-variable/newsreader@5.3.0 && tar xzf *.tgz)
    python3 shared/tools/build_fonts.py <scratch>            writes the fonts and shared/fonts.css
    python3 shared/tools/build_fonts.py <scratch> --check    writes nothing; fails if a rebuild would change a file
The source files are checked against the SHA-256 sums below, so a different package version is refused.

Run it again when text is added that may need a new character (a new letter with an accent or tone mark, an IPA
symbol, a new example word in the Hiragana or Hangul Studio). When shared/fonts.css changes, bump its ?v= in every
page that loads it; when inter-latin.woff2 changes, also update the preload link of those pages (the script prints
it and checks it).

What is kept:
- Inter: one variable file per Google Fonts subset the site needs, without the light half of the weight axis
  (the pages use 400-800; a heavier weight asked for in CSS shows as 800, as it did with the five weights loaded
  from Google Fonts).
  latin is kept whole (English, German, French and Spanish need nothing else). Of every other subset only the
  characters found in the site's files are kept, plus KEEP below (pinyin, Hepburn and IPA letters), each with the
  unicode-range Google Fonts gives that subset, in the same order, so text is split between the files exactly as
  before. A subset no text needs is not built.
  The Hiragana and Hangul Studio use the same files as 'Inter Studio', weights 400-700: those two pages were made
  with four weights, so their 800 text shows as 700 (to give them 800 like the other pages, name 'Inter' in their
  --ff-ui and drop STUDIO_FAMILY here).
- Newsreader: the latin subset only, kept whole, upright with its weight axis narrowed to 400-600 (the weights the
  pages use) and italic at 400 alone. Headlines in Chinese, Japanese and Korean take the device's own serif (the
  --ff-display list in shared/ui.css): a serif for those scripts is several megabytes.
- Klee One SemiBold (600, the only weight the pages use) and Gowun Dodum Regular (400): a tiny file with the
  course glyph and the space (the space makes it the family's first available font, which sets the line metrics),
  and one with what the studio shows: the kana or hangul found in the studio's own two files, plus the whole
  hiragana block or the modern compatibility jamo. Vertical-writing tables and features are dropped (no page writes vertically).
Characters a font does not have, or that are left out here, show in the device's fonts, as before.
"""
import hashlib, html, io, os, re, sys

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
OUT_DIR = os.path.join(ROOT, 'shared', 'fonts')
OUT_CSS = os.path.join(ROOT, 'shared', 'fonts.css')

# Source files (relative to the scratch folder) and their SHA-256 sums
SOURCES = {
    'inter-latin': ('inter/package/files/inter-latin-wght-normal.woff2', '3100e775e8616cd2611beecfa23a4263d7037586789b43f035236a2e6fbd4c62'),
    'inter-latin-ext': ('inter/package/files/inter-latin-ext-wght-normal.woff2', '34b9c504cab7a73e37b746343a449132e56cf7b5481af2cb81dc74dcff25c956'),
    'inter-greek': ('inter/package/files/inter-greek-wght-normal.woff2', '1be3448e292fbf05ffe176fe1e43f135013d50b1e7d324ad1a558f623d3bb6f6'),
    'inter-vietnamese': ('inter/package/files/inter-vietnamese-wght-normal.woff2', '5c66f9e07e90c6d4ac4922cc68d60de26c17b1858e677fb5e603fce3952b3ff2'),
    'klee-one': ('klee-one/package/files/klee-one-japanese-600-normal.woff2', '1d3656c40e56de0bc6c5878bbafb50e9da3af4b3900f5a21dc52ce93b2b9b71d'),
    'gowun-dodum': ('gowun-dodum/package/files/gowun-dodum-korean-400-normal.woff2', '349c098a6181952dab564bf891b8efcacfbf855adc28d40b4aa2e5937c101c56'),
    'newsreader': ('newsreader/package/files/newsreader-latin-wght-normal.woff2', '62981321d9a3cc7a61a73792729043703fd6112da86e8ec848bb57f088578757'),
    'newsreader-italic': ('newsreader/package/files/newsreader-latin-wght-italic.woff2', '48bc8861b9b2ca9300747cad4fd6a3b4ac3028d364df00bd1b72097baa75e509'),
}
# Newsreader: the weights kept (upright: a range; italic: one weight) and the unicode-range of Google Fonts' latin subset
NEWS_WEIGHTS, NEWS_ITALIC = (400, 600), 400
NEWS_RANGE = 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD'

# Inter: the unicode-range Google Fonts declares for each subset (css2, Inter v20), lowest priority first:
# when two ranges share a character, the later @font-face rule wins, so the order is part of the look.
# Inter's cyrillic-ext, cyrillic and greek-ext subsets are not listed: no text of the site uses them (checked below).
INTER_SUBSETS = [
    ('greek', 'U+0370-0377, U+037A-037F, U+0384-038A, U+038C, U+038E-03A1, U+03A3-03FF'),
    ('vietnamese', 'U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB'),
    ('latin-ext', 'U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF'),
    ('latin', 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD'),
]
INTER_UNUSED = 'U+0400-052F, U+1C80-1C8A, U+2DE0-2DFF, U+A640-A69F, U+1F00-1FFF'  # cyrillic, cyrillic-ext, greek-ext
INTER_WEIGHTS = (400, 800)  # what the @font-face rules offer: the five weights the pages loaded before
# What the files keep of the weight axis (100-900 in the source). The light half is dropped; the heavy end stays at
# 900 although nothing above 800 is shown, because moving that end would rescale and round every outline and
# width: kept as it is, each weight draws exactly as the Google Fonts file did.
INTER_AXIS = (400, 900)
STUDIO_FAMILY, STUDIO_MAX_WEIGHT = 'Inter Studio', 700  # hiragana/ and hangul/ name this family in --ff-ui

# Kept in the Inter subsets even when no text has them yet, so the next lesson does not fall out of the font:
# every pinyin vowel with a tone mark, the Hepburn long vowels, the IPA block and its stress and length marks
KEEP = set(map(ord, 'āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜüĀÁǍÀĒÉĚÈĪÍǏÌŌÓǑÒŪÚǓÙǕǗǙǛÜńňǹḿ')) | set(range(0x250, 0x2B0)) | {0x2C8, 0x2CC, 0x2D0, 0x2D1}

# The course glyphs (shared/toybox.js: glyph of the Japanese and of the Korean course)
GLYPH_JA, GLYPH_KO = 'あ', '한'
VERTICAL = {'vert', 'vrt2', 'vkrn', 'vpal', 'vhal', 'vkna'}


def read(rel):
    with open(os.path.join(ROOT, rel), encoding='utf-8') as f:
        return f.read()


ESCAPES = re.compile(r'\\u\{([0-9a-fA-F]{1,6})\}|\\u([0-9a-fA-F]{4})|\\x([0-9a-fA-F]{2})|\\([0-9a-fA-F]{2,6})|&#x([0-9a-fA-F]{1,6});|&#([0-9]{1,7});')
ENTITIES = re.compile(r'&[A-Za-z][A-Za-z0-9]{1,30};')


def site_chars():
    """Every character in the files the site serves (pages, scripts and styles): written as itself, as a script or
    style escape (\\u00e9, \\u{1f600}, \\2713) or as an HTML entity. More than is shown, never less."""
    chars = set()
    for folder, dirs, names in os.walk(ROOT):
        dirs[:] = [d for d in dirs if not d.startswith('.') and d not in ('src', 'tools', 'node_modules')]
        for name in names:
            if name.endswith(('.html', '.js', '.css', '.webmanifest')):
                with open(os.path.join(folder, name), encoding='utf-8') as f:
                    text = f.read()
                chars.update(map(ord, text))
                for m in ESCAPES.finditer(text):
                    digits = next(g for g in m.groups() if g)
                    cp = int(digits, 10 if m.group(6) else 16)
                    if cp < 0x110000:
                        chars.add(cp)
                for m in ENTITIES.finditer(text):
                    chars.update(map(ord, html.unescape(m.group(0))))
    return chars


def parse_ranges(text):
    out = set()
    for part in text.replace('U+', '').split(','):
        a, _, b = part.strip().partition('-')
        out.update(range(int(a, 16), int(b or a, 16) + 1))
    return out


def format_ranges(codepoints):
    cps, parts, i = sorted(codepoints), [], 0
    while i < len(cps):
        j = i
        while j + 1 < len(cps) and cps[j + 1] == cps[j] + 1:
            j += 1
        parts.append(f'U+{cps[i]:04X}' if i == j else f'U+{cps[i]:04X}-{cps[j]:04X}')
        i = j + 1
    return ', '.join(parts)


def load(scratch, key):
    rel, want = SOURCES[key]
    path = os.path.join(scratch, rel)
    if not os.path.exists(path):
        sys.exit(f'missing {path}: unpack the packages as the header of this script says')
    with open(path, 'rb') as f:
        data = f.read()
    got = hashlib.sha256(data).hexdigest()
    if got != want:
        sys.exit(f'{rel}: SHA-256 {got} is not the pinned {want} (wrong package version?)')
    return TTFont(io.BytesIO(data), recalcTimestamp=False)


def cut(font, codepoints, features=('*',), drop=()):
    """Subset to the given characters, keeping the copyright and licence names and the layout features."""
    opt = subset.Options()
    opt.layout_features = list(features)
    opt.name_IDs = ['*']
    opt.name_languages = ['*']
    opt.notdef_outline = True
    opt.glyph_names = False
    opt.drop_tables = list(drop)
    s = subset.Subsetter(opt)
    s.populate(unicodes=sorted(codepoints))
    s.subset(font)
    return font


def woff2(font, weights=None):
    if weights:
        # Narrow the weight axis: save and reopen first, the instancer needs fully loaded tables
        buf = io.BytesIO()
        font.flavor = None
        font.save(buf)
        buf.seek(0)
        font = instancer.instantiateVariableFont(TTFont(buf, recalcTimestamp=False), {'wght': weights})
    font.recalcTimestamp = False
    font.flavor = 'woff2'
    buf = io.BytesIO()
    font.save(buf)
    return buf.getvalue()


def features_without(font, tags):
    have = set()
    for t in ('GSUB', 'GPOS'):
        if t in font:
            have.update(r.FeatureTag for r in font[t].table.FeatureList.FeatureRecord)
    return sorted(have - tags)


def build(scratch):
    """Returns ({file name: bytes}, css text, notes)."""
    used = site_chars()
    files, faces, notes = {}, [], []

    # ----- Inter -----
    covered = set()
    for name, ranges in INTER_SUBSETS:
        font = load(scratch, f'inter-{name}')
        cmap, rng = set(font.getBestCmap()), parse_ranges(ranges)
        if name == 'latin':
            keep, face_range = cmap, ranges
        else:
            if not (used & rng & cmap):
                notes.append(f'inter-{name}: not needed by any text, not built')
                continue
            # Everything the site uses that this file has (also outside its range: the base letters and combining
            # marks Google Fonts repeats in each subset), plus KEEP
            keep = (used | KEEP) & cmap
            face_range = format_ranges(keep & rng)
            font = cut(font, keep)
        covered |= keep & rng
        data = woff2(font, INTER_AXIS)
        files[f'inter-{name}.woff2'] = data
        faces.append(('Inter', f'{INTER_WEIGHTS[0]} {INTER_WEIGHTS[1]}', f'inter-{name}.woff2', face_range))
        notes.append(f'inter-{name}: {len(keep & rng)} characters in its range, {len(data)} bytes')
    # The two studios asked Google Fonts for Inter 400-700 only, so their heavier text (800 in CSS) has always shown
    # as 700. 'Inter Studio' keeps that: the same files under a second name whose weights stop at 700.
    faces += [(STUDIO_FAMILY, f'{INTER_WEIGHTS[0]} {STUDIO_MAX_WEIGHT}', name, ranges) for _, _, name, ranges, *_ in list(faces)]
    stray = sorted(used & parse_ranges(INTER_UNUSED))
    if stray:
        notes.append('WARNING: text uses characters of an Inter subset that is not built (add it to INTER_SUBSETS and '
                     'SOURCES): ' + ' '.join(f'{chr(c)} U+{c:04X}' for c in stray))

    # ----- Klee One (600) and Gowun Dodum (400): course glyph file, then the studio file -----
    def studio(family, key, weight, glyph, app, blocks, whole, stem):
        text = read(f'{app}/index.html') + read(f'{app}/i18n.js')
        if f"glyph: '{glyph}'" not in read('shared/toybox.js'):
            notes.append(f'WARNING: shared/toybox.js no longer has the course glyph {glyph}')
        font = load(scratch, key)
        cmap = set(font.getBestCmap())
        icon = {0x20, ord(glyph)}
        want = ({ord(c) for c in text if any(a <= ord(c) <= b for a, b in blocks)} | whole) & cmap - icon
        feats = features_without(font, VERTICAL)
        for part, cps in ((stem[0], want), (stem[1], icon)):
            f = cut(load(scratch, key), cps, feats, drop=('vhea', 'vmtx', 'BASE'))
            data = woff2(f)
            files[f'{part}.woff2'] = data
            faces.append((family, str(weight), f'{part}.woff2', format_ranges(cps)))
            notes.append(f'{part}: {len(cps)} characters, {len(data)} bytes')

    # Hiragana Studio: every kana in its files and the whole hiragana block (its tips show any hiragana in this font)
    studio('Klee One', 'klee-one', 600, GLYPH_JA, 'hiragana', [(0x3040, 0x30FF)], set(range(0x3041, 0x30A0)),
           ('klee-one-600-hiragana', 'klee-one-600-glyph'))
    # Hangul Studio: every hangul letter and syllable in its files and the 51 modern compatibility jamo
    studio('Gowun Dodum', 'gowun-dodum', 400, GLYPH_KO, 'hangul', [(0x1100, 0x11FF), (0x3130, 0x318F), (0xAC00, 0xD7AF)],
           set(range(0x3131, 0x3164)), ('gowun-dodum-400-hangul', 'gowun-dodum-400-glyph'))

    # ----- Newsreader: upright 400-600 and italic 400, the latin subset whole -----
    for key, name, weights, style in (('newsreader', 'newsreader-latin', NEWS_WEIGHTS, 'normal'), ('newsreader-italic', 'newsreader-latin-italic', (NEWS_ITALIC, NEWS_ITALIC), 'italic')):
        font = load(scratch, key)
        data = woff2(font, weights if weights[0] != weights[1] else weights[0])
        files[f'{name}.woff2'] = data
        faces.append(('Newsreader', f'{weights[0]} {weights[1]}' if weights[0] != weights[1] else str(weights[0]), f'{name}.woff2', NEWS_RANGE, style))
        notes.append(f'{name}: {len(data)} bytes')

    # ----- shared/fonts.css -----
    css = ['/* Web fonts, served by the site itself (no other site is asked for a font).',
           '   Written by shared/tools/build_fonts.py; do not edit by hand. Licences: shared/fonts/LICENSE-OFL.txt.',
           '   Each file is fetched only when a page shows a character in its unicode-range. The ?v= of a file is the',
           '   start of its SHA-256, so it changes exactly when the file does. */']
    for family, weight, name, ranges, *style in faces:
        v = hashlib.sha256(files[name]).hexdigest()[:8]
        css.append(f"@font-face {{ font-family: '{family}'; font-style: {style[0] if style else 'normal'}; font-weight: {weight}; font-display: swap; "
                   f"src: url(fonts/{name}?v={v}) format('woff2'); unicode-range: {ranges}; }}")
    return files, '\n'.join(css) + '\n', notes


def preload_href(css):
    return re.search(r'url\((fonts/inter-latin\.woff2\?v=[0-9a-f]+)\)', css).group(1)


def check_pages(css):
    """Every page that loads shared/fonts.css preloads inter-latin.woff2 with the URL the stylesheet uses."""
    href, bad, n = preload_href(css), [], 0
    for folder, dirs, names in os.walk(ROOT):
        dirs[:] = [d for d in dirs if not d.startswith('.')]
        for name in names:
            if not name.endswith('.html'):
                continue
            text = open(os.path.join(folder, name), encoding='utf-8').read()
            if 'shared/fonts.css' not in text:
                continue
            n += 1
            if not re.search(r'<link rel="preload" href="[./]*shared/' + re.escape(href) + '" as="font" type="font/woff2" crossorigin>', text):
                bad.append(os.path.relpath(os.path.join(folder, name), ROOT))
    return n, bad


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    if len(args) != 1:
        sys.exit(__doc__)
    check = '--check' in sys.argv
    files, css, notes = build(args[0])
    for line in notes:
        print(line)
    changed = []
    for name, data in sorted(files.items()):
        path = os.path.join(OUT_DIR, name)
        old = open(path, 'rb').read() if os.path.exists(path) else None
        if old != data:
            changed.append(f'shared/fonts/{name}')
            if not check:
                os.makedirs(OUT_DIR, exist_ok=True)
                with open(path, 'wb') as f:
                    f.write(data)
    extra = sorted(n for n in (os.listdir(OUT_DIR) if os.path.isdir(OUT_DIR) else []) if n.endswith('.woff2') and n not in files)
    if extra:
        print('WARNING: no longer built, delete:', ', '.join(f'shared/fonts/{n}' for n in extra))
    old_css = open(OUT_CSS, encoding='utf-8').read() if os.path.exists(OUT_CSS) else None
    if old_css != css:
        changed.append('shared/fonts.css')
        if not check:
            with open(OUT_CSS, 'w', encoding='utf-8') as f:
                f.write(css)
    print(f'total {sum(map(len, files.values()))} bytes in {len(files)} font files')
    print('preload in every page that loads shared/fonts.css:')
    print(f'  <link rel="preload" href="<path to>/shared/{preload_href(css)}" as="font" type="font/woff2" crossorigin>')
    n, bad = check_pages(css)
    print(f'{n} pages load shared/fonts.css' + (f'; preload missing or out of date in: {", ".join(bad)}' if bad else '; all preload the right file'))
    if changed:
        print(('would change: ' if check else 'written: ') + ', '.join(changed))
        if not check:
            print('bump shared/fonts.css?v= in every page that loads it')
    else:
        print('up to date')
    if check and (changed or bad or extra):
        sys.exit(1)


if __name__ == '__main__':
    main()
