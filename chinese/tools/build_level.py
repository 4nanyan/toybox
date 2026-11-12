"""Build chinese/hsk<N>/data.js from the hand-written sources in chinese/data/src/.

Usage (from the repo root): python3 chinese/tools/build_level.py <N> <number of word parts>
Needs: pip install pypinyin (for sentence pinyin of words outside the HSK lists).
Sources: hsk<N>-words.txt  hanzi|pinyin|en|fr|ja|ko[|de], in the order of chinese/data/hsk<N>.tsv
         hsk<N>-grammar.txt pattern|sentence with ＿|answer|wrong,wrong,wrong|en|fr|ja|ko|note en|note fr|note ja|note ko[|de|note de]
                            "=== part" starts a new part; new patterns go at the end, since saved progress
                            and the review know grammar cards by position (g1, g2, …)
         hsk<N>-talk.txt    (optional) everyday exchanges, one per line: situation|A|B|A en|B en|A fr|B fr|A ja|B ja|A ko|B ko[|A de|B de]
                            situations first: @id|Chinese|en|fr|ja|ko[|de]; "=== part" starts a new part
         hsk<N>-examples.txt (optional) word|sentence|en|fr|ja|ko[|de], one per word in word order
German (de) is an optional last column in every source. It goes at the END of each built row (words [..., traditional,
de], grammar [..., tiles, de, note de], examples [..., tiles, de], talk [..., B tiles, A de, B de], situations
[..., ko, de], gloss [..., ko, de]), never in French's place, so data without German keeps its exact shape and
readers fall back to English where a German entry is missing or empty. A level gets German positions only when
its words file has the de column.
It checks the order, field counts and that no answer still shows in its sentence, fixes the
TSV readings, and adds the level to shared/toybox.js if the step has no href yet.
"""
import json, sys, re
from pypinyin import lazy_pinyin, Style
SP='chinese/data/src/'
n=int(sys.argv[1]); nparts=int(sys.argv[2])
tsvp=f'chinese/data/hsk{n}.tsv'
order=[l.split('\t')[0] for l in open(tsvp) if not l.startswith('#')]
# Word lines; "#" lines are comments and "=== part" starts a new part (a level grouped by theme). Without
# part breaks the words keep the TSV's frequency order and are split evenly into <number of word parts>.
def word_lines(k):
    return [l.rstrip('\n') for l in open(SP+f'hsk{k}-words.txt', encoding='utf-8') if l.strip() and not l.startswith('#')]
wl=word_lines(n)
W=[l.split('|') for l in wl if not l.startswith('===')]
# Parts: [themes, number of words]; "=== part: food+home" names the themes (chinese/tools/themes.py)
wparts=[]
for l in wl:
    if l.startswith('==='):
        wparts.append([[t for t in l.split(':', 1)[1].strip().split('+') if t] if ':' in l else [], 0])
    else:
        if not wparts: wparts.append([[], 0])
        wparts[-1][1]+=1
wbreaks=[c for _, c in wparts]
bad=[w for w in W if len(w) not in (6, 7)]; assert not bad, bad
# German meanings (optional last column); the level's rows get German positions only when its words have them
HAS_DE=any(len(w)==7 for w in W)
WDE={w[0]: (w[6] if len(w)==7 else '') for w in W}
W=[w[:6] for w in W]
got=[w[0] for w in W]
def word_sizes():
    if len(wbreaks) > 1: return wbreaks
    q,r=divmod(len(W),nparts); return [q+1]*r+[q]*(nparts-r)
if len(wbreaks) > 1:
    assert sorted(got)==sorted(order) and len(got)==len(order), (set(got)^set(order), len(got), len(order))
    nparts=len(wbreaks)
else:
    assert got==order, [(i,a,b) for i,(a,b) in enumerate(zip(got,order)) if a!=b][:5] or (len(got),len(order))
G=[]; gparts=[0]
for l in open(SP+f'hsk{n}-grammar.txt'):
    if not l.strip(): continue
    if l.startswith('==='): gparts.append(0); continue
    G.append(l.rstrip('\n').split('|')); gparts[-1]+=1
gparts=[x for x in gparts if x]
assert all(len(g) in (12, 14) for g in G), [g[0] for g in G if len(g) not in (12, 14)]
# German translation and note (optional, the last two columns) go after the pinyin and tiles
GDE=[(g[12:14] if len(g)==14 else ['','']) for g in G]
grow=[[g[0],g[1],g[2],g[3].split(',')]+g[4:12] for g in G]
dup=[g[1] for i,g in enumerate(G) if g[1] in [h[1] for h in G[:i]]]; assert not dup, ('duplicate sentence', dup)
for g in grow:
    assert g[2] not in g[3] and len(g[3])==3 and g[1].count('＿')==1, g[:4]
    assert g[2] not in g[1].replace('＿',''), ('leak', g[:3])
# Glossary for grammar options: every level's words so far
gl={}
for k in range(1,n+1):
    for l in word_lines(k):
        if not l.startswith('==='):
            c=l.split('|'); gl.setdefault(c[0], c[1:6] + ([c[6] if len(c) > 6 else ''] if HAS_DE else []))
for w in W: gl[w[0]]=w[1:6] + ([WDE[w[0]]] if HAS_DE else [])
# Options that are not separate HSK words
gl.setdefault('没', ['méi','not (past); not have','ne… pas (passé) ; ne pas avoir','〜しなかった；ない','안 했다; 없다'] + (['nicht (getan); nicht haben'] if HAS_DE else []))
def py_word(w):
    if w in OVR: return OVR[w]
    if w in gl: return gl[w][0]
    return ''.join(lazy_pinyin(w, style=Style.TONE, tone_sandhi=True))
ALLW=set(gl)
for k in range(1,7):
    for l in open(f'chinese/data/hsk{k}.tsv'):
        if not l.startswith('#'): ALLW.add(l.split('\t')[0])
# Fixed readings for phrases the word-list split gets wrong, and names
OVR={'有时间':'yǒu shíjiān','天下雨':'tiān xiàyǔ','再说一遍':'zài shuō yí biàn','才能说好':'cái néng shuō hǎo',
     '长得':'zhǎng de','王小月':'Wáng Xiǎoyuè','北京':'Běijīng','这个':'zhège','那个':'nàge','十二':"shí'èr",'二十':'èrshí',
     '慢慢':'mànmàn','中国人':'Zhōngguórén','早点儿':'zǎo diǎnr','快点儿':'kuài diǎnr','玩儿':'wánr','关上':'guānshang',
     '宁可':'nìngkě','何况':'hékuàng','难怪':'nánguài','幸亏':'xìngkuī','何必':'hébì','为中心':'wéi zhōngxīn',
     '不免':'bùmiǎn','以至于':'yǐzhìyú','固然':'gùrán','何尝':'hécháng','岂不':'qǐbù','无非':'wúfēi','不惜':'bùxī',
     '鉴于':'jiànyú','而言':'éryán','唯有':'wéiyǒu','才能成功':'cái néng chénggōng','新手':'xīnshǒu','并非':'bìngfēi',
     '守时':'shǒushí','尚且':'shàngqiě','做不到':'zuò bu dào','大人':'dàrén','恨不得':'hènbude','偏偏':'piānpiān',
     '未免':'wèimiǎn','有待':'yǒudài','免得':'miǎnde','乃至':'nǎizhì','迄今':'qìjīn','不得已':'bùdéyǐ',
     # Conversation lines: measure word + 人 (not the word 个人), numbers, weekdays, names, reduplication
     '几个人':'jǐ gè rén','两个人':'liǎng gè rén','四个人':'sì gè rén','三个人':'sān gè rén','一个人':'yí gè rén',
     '越来越':'yuè lái yuè','买不起':'mǎi bu qǐ','想不起来':'xiǎng bu qǐlái','改天':'gǎitiān','淋湿':'línshī','打球':'dǎ qiú','十一':'shíyī','三十一':'sānshíyī','二十一':'èrshíyī','星期一':'xīngqīyī','星期二':'xīngqī\'èr','星期三':'xīngqīsān',
     '星期四':'xīngqīsì','星期五':'xīngqīwǔ','星期六':'xīngqīliù','小白':'Xiǎobái','王老师':'Wáng lǎoshī',
     '王先生':'Wáng xiānsheng','看看':'kànkan','后边':'hòubian','前边':'qiánbian','火车站':'huǒchēzhàn',
     '点儿':'diǎnr','听不见':'tīng bu jiàn','有时候':'yǒushíhou','画画':'huàhuà','等等我':'děngdeng wǒ',
     '找找':'zhǎozhao','李明':'Lǐ Míng','姓李':'xìng Lǐ','王经理':'Wáng jīnglǐ','上海':'Shànghǎi','好喝':'hǎohē',
     '照张相':'zhào zhāng xiàng','怎么过':'zěnme guò','睡不着':'shuì bu zháo','打不开':'dǎ bu kāi',
     '十个人':'shí gè rén','五个人':'wǔ gè rén','六个人':'liù gè rén','十分钟':'shí fēnzhōng','学生证':'xuéshengzhèng',
     '熊猫':'xióngmāo','国外':'guówài','生词':'shēngcí','行李箱':'xínglixiāng','楼下':'lóuxià','好多了':'hǎo duō le',
     '教教':'jiāojiao','试试':'shìshi','换上':'huànshang','学不进去':'xué bu jìnqù','搬不动':'bān bu dòng',
     '找不到':'zhǎo bu dào','一路上':'yílù shang',
     '张伟':'Zhāng Wěi','有机会':'yǒu jīhuì','之内':'zhīnèi','水电费':'shuǐdiànfèi','不同意':'bù tóngyì',
     '小票':'xiǎopiào','鞋子':'xiézi','问问':'wènwen','聊聊':'liáoliao','快递员':'kuàidìyuán','大会议室':'dà huìyìshì',
     '能不能':'néng bu néng','口罩':'kǒuzhào','戴上':'dàishang','购物袋':'gòuwùdài','塑料袋':'sùliàodài','蓝色':'lánsè',
     '垃圾桶':'lājītǒng','叫上':'jiàoshang','聊天':'liáotiān','钱包':'qiánbāo','上下载':'shàng xiàzài','十五':'shíwǔ',
     '周三':'zhōusān','手续费':'shǒuxùfèi','晚点儿':'wǎn diǎnr','位子':'wèizi','睡不好':'shuì bu hǎo',
     '登录不了':'dēnglù bu liǎo',
     '每个人':'měi gè rén','这个人':'zhège rén','那个人':'nàge rén','室友':'shìyǒu',
     '提出来':'tí chūlái','月底':'yuèdǐ','交货':'jiāohuò',
     '上周':'shàngzhōu','下周':'xiàzhōu','深表歉意':'shēnbiǎo qiànyì','全额':"quán'é",'退款':'tuìkuǎn','小王':'Xiǎo Wáng',
     '会不会':'huì bu huì','在职':'zàizhí','流水':'liúshuǐ','升职':'shēngzhí','大多了':'dà duō le','想想':'xiǎngxiang',
     '开阔眼界':'kāikuò yǎnjiè','写作业':'xiě zuòyè','辅导班':'fǔdǎobān','好玩':'hǎowán','油价':'yóujià',
     '人工智能':'réngōng zhìnéng','电影节':'diànyǐngjié','过春节':'guò Chūnjié','过几天':'guò jǐ tiān',
     '三分之一':'sān fēn zhīyī','还清':'huánqīng','还给':'huán gěi','还钱':'huán qián',
     '心平气和':'xīnpíng-qìhé','谈谈':'tántan',
     # HSK 6 conversation: words outside the HSK lists, read as words (not one character at a time)
     '盲目':'mángmù','两败俱伤':'liǎngbài-jùshāng','试点':'shìdiǎn','董事会':'dǒngshìhuì','业绩':'yèjì','开支':'kāizhī',
     '博主':'bózhǔ','曝光率':'bàoguānglǜ','延迟':'yánchí','必要性':'bìyàoxìng','保障房':'bǎozhàngfáng','租房':'zūfáng',
     '老龄化':'lǎolínghuà','养老金':'yǎnglǎojīn','城乡':'chéngxiāng','出台':'chūtái','回应':'huíyìng','查清':'cháqīng',
     '声明':'shēngmíng','服务器':'fúwùqì','抢修':'qiǎngxiū','官网':'guānwǎng','安抚':'ānfǔ','终止':'zhōngzhǐ','收货':'shōuhuò',
     '召回':'zhàohuí','公关部':'gōngguānbù','惨重':'cǎnzhòng','吃一堑':'chī yí qiàn','长一智':'zhǎng yí zhì','预警':'yùjǐng',
     '样本':'yàngběn','论证':'lùnzhèng','空白':'kòngbái','学科':'xuékē','待会儿':'dāihuìr','书单':'shūdān','走不开':'zǒu bu kāi',
     '精简':'jīngjiǎn','预算':'yùsuàn','手头':'shǒutóu','小李':'Xiǎo Lǐ','私下':'sīxià','悬念':'xuánniàn','细腻':'xìnì',
     '感同身受':'gǎntóng-shēnshòu','剧团':'jùtuán','音乐会':'yīnyuèhuì','指挥家':'zhǐhuījiā','作息':'zuòxī',
     '成功率':'chénggōnglǜ','九十五':'jiǔshíwǔ','指标':'zhǐbiāo','头晕':'tóuyūn','副作用':'fùzuòyòng','停药':'tíngyào',
     '空腹':'kōngfù','拖欠':'tuōqiàn','仲裁':'zhòngcái','违约':'wéiyuē','解除':'jiěchú','侵犯':'qīnfàn',
     '肖像权':'xiàoxiàngquán','监控':'jiānkòng','遗嘱':'yízhǔ','效力':'xiàolì','亲笔':'qīnbǐ','要不要':'yào bu yào',
     '不妨':'bùfáng','坦诚':'tǎnchéng','说说':'shuōshuo','有关心':'yǒu guānxīn','走走':'zǒuzou','补上':'bǔshang',
     '跟不上':'gēn bu shàng','人们':'rénmen','面对面':'miàn duì miàn','不可替代':'bùkě tìdài','跟进':'gēnjìn','远远':'yuǎnyuǎn',
     '禁烟':'jìnyān','推荐信':'tuījiànxìn','收回':'shōuhuí','阶段':'jiēduàn','百分之':'bǎi fēn zhī','租房子':'zū fángzi','条款':'tiáokuǎn','起诉':'qǐsù','知名度':'zhīmíngdù',
     '得早点儿':'děi zǎo diǎnr','听不懂':'tīng bu dǒng','只有':'zhǐyǒu','越来越':'yuè lái yuè','改天':'gǎitiān','淋湿':'línshī','打球':'dǎ qiú','十一':'shíyī','十八':'shíbā','十五':'shíwǔ','三十':'sānshí','四十':'sìshí','五十':'wǔshí','六十':'liùshí','七十':'qīshí','八十':'bāshí','九十':'jiǔshí'}
def cut(t):
    # Fixed phrases first, then the longest match against the HSK word lists, else one character
    i=0
    while i<len(t):
        for L in range(min(5,len(t)-i),0,-1):
            if t[i:i+L] in OVR or L==1 or t[i:i+L] in ALLW:
                yield t[i:i+L]; i+=L; break
def py_sentence(t):
    out=[]
    for tok in cut(t):
        # 一 and 不 are marked so only they (not 衣, 部, 步…) take the tone change below
        if tok in ('一', '不'): out.append({'一': '\x02yī', '不': '\x01bù'}[tok])
        elif re.fullmatch(r'[\u4e00-\u9fff]+', tok): out.append(py_word(tok))
        elif tok.strip(): out[-1:] = [(out[-1] if out else '') + {'，':',','。':'.','？':'?','！':'!','：':':','、':','}.get(tok, tok)]
    s2=' '.join(out)
    # Tone change of 一 and 不 before a 4th tone (yí gè, bú qù) or other tones (yì běn)
    T4=re.compile('^[a-z]*[àèìòùǜ]')
    words=s2.split(' ')
    for k in range(len(words)-1):
        nxt=words[k+1].lower()
        nxt=nxt.lstrip('\x01\x02')
        if words[k].startswith('\x02yī'):
            words[k]=('yí' if T4.match(nxt) or nxt.startswith('ge') else 'yì')+words[k][4:]
        if words[k].startswith('\x01bù') and k>0 and words[k-1].strip(',.?!').lower()==nxt.strip(',.?!'):
            words[k]='bu'+words[k][4:]; continue  # A 不 A questions: 去不去 qù bu qù
        if words[k].startswith('\x01bù') and T4.match(nxt):
            words[k]='bú'+words[k][4:]
    s2=' '.join(words).replace('\x01','').replace('\x02','')
    return s2[:1].upper()+s2[1:]
# Word tiles for the "put the words in order" question: the answer stays one tile, the rest are
# words from the lists, grouped within each clause so a sentence has about 6 tiles; punctuation is left out
PUNCT='，。？！：；、'
PARTICLES=set('的了着过地得吗呢吧啊')
def tiles(g):
    before, after = g[1].split('＿')
    def clauses(t):
        # Clauses split at punctuation; particles (的 了 得 …) stay with the word before them
        out, cur = [], []
        for w in cut(t):
            if w in PUNCT:
                if cur: out.append(cur); cur = []
            elif w in PARTICLES and cur: cur[-1] += w
            else: cur.append(w)
        if cur: out.append(cur)
        return out
    b, a = clauses(before), clauses(after)
    out = b + a
    # About 6 tiles besides the answer: merge the shortest neighbouring pair within a clause, numbers and
    # measure words joining the next word first (一个小时, 十点), as in the conversation tiles
    glue = lambda w: -1 if w[-1] in '一二两三四五六七八九十几这那每个本张件次遍把位半' else 0
    while sum(map(len, out)) > 6:
        best = min(((len(cl[i]) + len(cl[i + 1]) + glue(cl[i]), j, i) for j, cl in enumerate(out) for i in range(len(cl) - 1)), default=None)
        if not best: break
        _, j, i = best; out[j][i:i + 2] = [out[j][i] + out[j][i + 1]]
    return [t for cl in out[:len(b)] for t in cl] + [g[2]] + [t for cl in out[len(b):] for t in cl]
# Capital letter at the start of each sentence inside a line (你好！你…: Nǐ hǎo! Nǐ…)
caps = lambda t: re.sub(r'([.!?] )(\w)', lambda m: m.group(1) + m.group(2).upper(), t)
gloss={}
for g, de in zip(grow, GDE):
    g.append(caps(py_sentence(g[1].replace('＿', g[2]))))
    g.append(tiles(g))
    if HAS_DE: g.extend(de)
    for o in [g[2]]+g[3]:
        gloss[o]=gl.get(o) or [py_word(o),'','','','']+([''] if HAS_DE else [])
# Everyday exchanges (situational conversation): A says something, B replies. Original to this repo.
import os
talk, sits, tparts = [], {}, []
tp = SP+f'hsk{n}-talk.txt'
if os.path.exists(tp):
    for l in open(tp, encoding='utf-8'):
        l = l.rstrip('\n')
        if not l.strip() or l.startswith('#'): continue
        if l.startswith('==='): tparts.append(0); continue
        c = l.split('|')
        if l.startswith('@'):
            assert len(c) in (6, 7), c; sits[c[0][1:]] = c[1:]; continue
        assert len(c) in (11, 13) and c[0] in sits and all(x.strip() for x in c), c
        assert c[2][-1] in '。？！' and c[1][-1] in '。？！', ('end punctuation', c[:3])
        assert not re.search(r'[A-Za-z0-9]', c[1] + c[2]), ('latin or digits in Chinese', c[:3])
        if not tparts: tparts.append(0)
        tparts[-1] += 1
        def line_tiles(t):
            out, cur = [], []
            for w in cut(t):
                if w in PUNCT or w in '…“”':
                    if cur: out.append(cur); cur = []
                elif w in PARTICLES and cur: cur[-1] += w
                else: cur.append(w)
            if cur: out.append(cur)
            # At most 12 tiles: merge the shortest neighbouring pair within a clause until it fits
            while sum(map(len, out)) > 12:
                # Numbers and measure words join the next word first (一个, 两本), then the shortest pair
                glue = lambda w: -1 if w[-1] in '一二两三四五六七八九十几这那每个本张件次遍把位' else 0
                best = min(((len(cl[i]) + len(cl[i + 1]) + glue(cl[i]), j, i) for j, cl in enumerate(out) for i in range(len(cl) - 1)), default=None)
                if not best: break
                _, j, i = best; out[j][i:i + 2] = [out[j][i] + out[j][i + 1]]
            return [w for cl in out for w in cl]
        # German (A, B) after the pinyin and tiles
        talk.append(c[:11] + [caps(py_sentence(c[1])), caps(py_sentence(c[2])), line_tiles(c[2])] + c[11:13])
    seen = set()
    for t in talk:
        assert t[2] not in seen, ('duplicate reply', t[2]); seen.add(t[2])
# Example sentences (optional): one per word, in word order; the word becomes the blank (a cloze card).
# Wrong options are words of the same word part (same part of speech first) that are not in the sentence.
import random
examples = []
PAIRED = {'越', '一边'}
ep = SP+f'hsk{n}-examples.txt'
if os.path.exists(ep):
    pos = {l.split('\t')[0]: l.split('\t')[3] for l in open(tsvp) if not l.startswith('#')}
    E = [l.rstrip('\n').split('|') for l in open(ep, encoding='utf-8') if l.strip() and not l.startswith('#')]
    assert all(len(e) in (6, 7) and all(x.strip() for x in e) for e in E), [e[0] for e in E if len(e) not in (6, 7)]
    assert [e[0] for e in E] == [w[0] for w in W], [(i, a[0], b[0]) for i, (a, b) in enumerate(zip(E, W)) if a[0] != b[0]][:5] or (len(E), len(W))
    wsizes = word_sizes()
    part_of, k = {}, 0
    for pi, size in enumerate(wsizes):
        for _ in range(size): part_of[W[k][0]] = pi; k += 1
    known = {l.split('|')[0] for k2 in range(1, n + 1) for l in word_lines(k2) if not l.startswith('===')}
    rnd = random.Random(n)
    # Same meaning: the same English meaning in the word list, or a pair of known synonyms (shared/tools/check_content.py
    # reports any that slip through)
    mean_en = {w[0]: re.sub(r'\W+', ' ', w[2].lower()).strip() for w in W}
    SYN = [{'这儿', '这里'}, {'那儿', '那里'}, {'哪儿', '哪里'}, {'一点儿', '一点'}, {'有点儿', '有点'}, {'爸爸', '父亲'}, {'妈妈', '母亲'},
           # HSK 4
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
    SYN += [{'唉', '哎呀'}, {'注册', '登记'}, {'包括', '包含', '含', '含有'}, {'导致', '造成'}, {'急忙', '连忙'}]  # HSK 5
    same_meaning = lambda a, b: mean_en.get(a) == mean_en.get(b) or any(a in s and b in s for s in SYN)
    outside = {}
    seen = set()
    for word, sent, *tr in E:
        assert sent[-1] in '。？！' and not re.search(r'[A-Za-z0-9]', sent), ('sentence', word, sent)
        # A paired word (越…越…, 一边…一边…) appears twice; the first one becomes the blank
        assert sent.count(word) == (2 if word in PAIRED else 1), ('the word must appear exactly once', word, sent)
        assert sent not in seen, ('duplicate sentence', sent); seen.add(sent)
        blank = sent.replace(word, '＿', 1)
        same = [w[0] for w in W if part_of[w[0]] == part_of[word] and w[0] != word]
        ok = lambda o: o not in sent and word not in o and o not in word
        cands = [o for o in same if ok(o) and pos.get(o) == pos.get(word)]
        rest = [o for o in same if ok(o) and o not in cands]
        rnd.shuffle(cands); rnd.shuffle(rest)
        # A word with the same meaning would also be right in the blank (星期天 for 星期日, 汉语 for 中文): leave it out
        # (after the shuffle, so the other cards keep their options)
        wrong = [o for o in cands + rest if not same_meaning(o, word)][:3]
        assert len(wrong) == 3, word
        for t in cut(sent):
            if re.fullmatch(r'[\u4e00-\u9fff]+', t) and t not in known and t not in OVR:
                outside.setdefault(t, []).append(word)
        # German (optional) after the pinyin and tiles
        examples.append([word, blank, wrong] + tr[:4] + [caps(py_sentence(sent)), tiles([word, blank, word])] + tr[4:5])
    if outside:
        print('Words outside HSK 1-%d in example sentences (check they stay simple):' % n, ' '.join(f'{t}({",".join(v)})' for t, v in outside.items()))
# Traditional characters from the word list, kept only where they differ (shown with a setting)
trad={l.split('\t')[0]: l.split('\t')[1] for l in open(tsvp) if not l.startswith('#')}
W=[w[:6]+[trad.get(w[0],'') if trad.get(w[0],'')!=w[0] else '']+([WDE[w[0]]] if HAS_DE else []) for w in W]
sizes=word_sizes()
# Part names: themed word parts (themes.py), grammar parts, conversation parts named after their situations
sys.path.insert(0, os.path.dirname(__file__))
import themes as TH
titles={}
if all(t for t, _ in wparts) and len(wparts) > 1:
    single=[tuple(t) for t, _ in wparts if len(t)==1]
    wt, k = [], 0
    for t, c in wparts:
        ws=[w[0] for w in W[k:k+c]]; k+=c
        if len(t)==1 and single.count(tuple(t))>1:
            lead=list(dict.fromkeys(w[0] for w in ws))
            wt.append(TH.title(t, ' '.join(lead[:3])))
        elif len(t)==1 and t[0] in TH.NAMES and t[0] not in TH.SHORT:
            wt.append(TH.name(t[0]))
        else:
            # A mix of small themes: the three biggest, in their order
            cnt={x: sum(1 for w in ws if TH.classify(gl[w][1], None, w)==x) for x in t}
            top=sorted(t, key=lambda x: -cnt.get(x, 0))[:3]
            wt.append(TH.title([x for x in t if x in top]))
    titles['words']=wt
    if examples: titles['examples']=wt
titles['grammar']=[TH.name('g-first')] if len(gparts)==1 else [TH.name('g-core'), TH.name('g-more')] + [TH.name('g-more', i) for i in range(3, len(gparts)+1)]
if talk:
    tt, k = [], 0
    for c in tparts:
        ids=list(dict.fromkeys(t[0] for t in talk[k:k+c])); k+=c
        langs = (('en',0),('fr',1),('ja',2),('ko',3),('zh-Hans',4)) + ((('de',5),) if all(len(sits[i]) > 5 for i in ids) else ())
        tt.append({l: ' · '.join(sits[i][0] if li == 4 else sits[i][li+1 if li < 4 else li] for i in ids[:3]) + (' …' if len(ids) > 3 else '') for l, li in langs})
    titles['talk']=tt
# Hand-written names (chinese/data/src/part-names.txt) replace the made ones
for l in open(SP+'part-names.txt', encoding='utf-8'):
    if l.startswith(f'zh-hsk{n} '):
        key, *nm = l.rstrip('\n').split('|'); _, kind, k = key.split()
        assert len(nm) in (5, 6) and kind in titles and int(k) <= len(titles[kind]), l
        titles[kind][int(k)-1] = dict(zip(TH.LANGS, nm))
        if kind == 'words' and 'examples' in titles: titles['examples'][int(k)-1] = titles[kind][int(k)-1]
data={'id':f'hsk{n}','name':f'HSK {n}','titles':titles,'words':W,'grammar':grow,'gloss':gloss,'parts':{'words':sizes,'grammar':gparts}}
if talk: data['talk']=talk; data['situations']=sits; data['parts']['talk']=tparts
if examples: data['examples']=examples; data['parts']['examples']=sizes
TH.write_titles(f'zh-hsk{n}', titles)
with open(f'chinese/hsk{n}/data.js','w') as o:
    o.write(f'// HSK {n} (2025 syllabus): words and grammar patterns. Characters are practiced inside the words.\n'
            f'// Word list: chinese/data/hsk{n}.tsv. Meanings and example sentences are original to this repo.\n'
            '// Rows: words [hanzi, pinyin, en, fr, ja, ko, traditional (empty when the same)];\n'
            '// grammar [pattern, sentence with ＿, answer, [wrong options], en, fr, ja, ko, note en, note fr, note ja, note ko, sentence pinyin, [word tiles]];\n'
            '// gloss: grammar options {word: [pinyin, en, fr, ja, ko]} (empty meanings when not in the word lists).\n'
            + ('// examples: [word, sentence with ＿, [wrong options], en, fr, ja, ko, sentence pinyin, [word tiles]];\n' if examples else '')
            + ('// talk: [situation, A, B, A en, B en, A fr, B fr, A ja, B ja, A ko, B ko, A pinyin, B pinyin, [B word tiles]];\n'
               '// situations: {id: [Chinese, en, fr, ja, ko]}.\n' if talk else '')
            + ('// German (de) is added at the end of each row: words [..., traditional, de]; grammar [..., tiles, de, note de];\n'
               '// gloss [..., ko, de]; examples [..., tiles, de]; talk [..., B tiles, A de, B de]; situations [..., ko, de].\n' if HAS_DE else '') +
            'window.ZH_LEVEL = '+json.dumps(data,ensure_ascii=False,separators=(',',':')).replace('],[','],\n[')+';\n')
wmap={w[0]:w for w in W}; out=[]
for l in open(tsvp):
    if l.startswith('#'):
        out.append(l.replace("# Readings were picked automatically; check words with other-readings when building a part.","# Readings checked by hand for this level (一 and 不 shown with their tone change).")); continue
    c=l.rstrip('\n').split('\t'); c[2]=wmap[c[0]][1]; c[4]=''; out.append('\t'.join(c)+'\n')
open(tsvp,'w').writelines(out)
p='shared/toybox.js'; s=open(p).read()
a=f"          id: 'hsk{n}',\n"
if a in s:
    s=s.replace(a,f"          id: 'hsk{n}', href: 'chinese/hsk{n}/',\n          parts: makeParts('chinese/study/', 'zh-hsk{n}', {{ words: {json.dumps(sizes).replace(',', ', ')}, grammar: [{len(grow)}] }}),\n")
    open(p,'w').write(s)
# Keep the catalog's grammar parts in step with the source
s=open(p).read()
for kk in ('words', 'examples', 'typing'):
    s=re.sub(r"(makeParts\('chinese/study/', 'zh-hsk%d', \{[^}]*%s: )\[[\d, ]*\]" % (n, kk), lambda m: m.group(1)+json.dumps(sizes), s)
open(p,'w').write(s)
if examples:
    s=open(p).read()
    blk=re.search(r"(          id: 'hsk%d',[^\n]*\n)((?:          (?!id:)[^\n]*\n)*)" % n, s)
    body=blk.group(2)
    body2=re.sub(r"soon: \[([^\]]*)\]", lambda m: "soon: [" + ", ".join(x for x in m.group(1).split(", ") if x != "'examples'") + "]", body)
    body2=re.sub(r"          soon: \[\],?\n", "", body2)  # nothing else coming: drop the empty list
    if 'examples:' not in body2:
        body2=re.sub(r"(grammar: \[[\d, ]*\])", lambda m: m.group(1) + ", examples: " + json.dumps(sizes), body2, count=1)
    if body2!=body: open(p,'w').write(s.replace(body, body2, 1))
s=open(p).read()
s2=re.sub(r"(makeParts\('chinese/study/', 'zh-hsk%d', \{[^}]*grammar: )\[[\d, ]*\]" % n, lambda m: m.group(1)+'['+', '.join(map(str, gparts))+']', s)
if s2!=s: open(p,'w').write(s2)
print(len(W), sizes, len(grow), gparts, 'talk', tparts)
