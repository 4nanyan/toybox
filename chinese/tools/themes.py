"""Themes for grouping Chinese word parts, with their names (English, the only UI language).

Used by group_words.py (which sorts a level's words into themed parts) and build_level.py (which turns the
"=== part: <theme>" lines of a words file into part names). A theme that fills several parts is numbered
(Work and business 1, 2, …). Grammar parts use the g-… names; HSK 1 has its own names.
Names are written as one-entry tuples, indexed by LANGS (English only), and stored as { en }.
"""
import os, re

NAMES = {
    # HSK 1 (hand-grouped)
    'who': ('Who, what, where',),
    'small': ('Small words, big jobs',),
    'numbers': ('Numbers, time and weather',),
    'family': ('Family, friends and school',),
    'life': ('Work, home and getting around',),
    'meals': ('Food, shopping and good manners',),
    # Themes for HSK 2-6
    'people': ('People and relationships',),
    'body': ('Body and health',),
    'feelings': ('Feelings and character',),
    'food': ('Food and drink',),
    'home': ('Home and everyday things',),
    'money': ('Shopping and money',),
    'work': ('Work and business',),
    'study': ('School and learning',),
    'travel': ('Places, travel and transport',),
    'nature': ('Nature, weather and animals',),
    'time': ('Time, numbers and amounts',),
    'society': ('Society, law and government',),
    'culture': ('Arts, culture and leisure',),
    'science': ('Science, technology and media',),
    'talk': ('Speaking and thinking',),
    'actions': ('Doing and moving',),
    'change': ('Change, cause and effect',),
    'ideas': ('Ideas and abstract words',),
    'describe': ('Describing things',),
    'linking': ('Linking words and adverbs',),
    'mind': ('Thinking and deciding',),
    'social': ('Getting along with people',),
    'move': ('Moving and handling things',),
    'getdone': ('Getting things done',),
    'have': ('Having, giving and receiving',),
    'looks': ('Size, shape and colour',),
    'quality': ('Good, bad and how good',),
    'manner': ('How things are and happen',),
    'plans': ('Plans, ways and stages',),
    'adverbs': ('Adverbs of time and degree',),
    'logic': ('Linking ideas',),
    'grammar': ('Prepositions and particles',),
    # Grammar parts
    'g-first': ('First sentence patterns',),
    'g-core': ('Core patterns',),
    'g-more': ('More patterns and nuance',),
    # Idioms
    'cy-effort': ('Effort, study and success',),
    'cy-people': ('People, feelings and relationships',),
    'cy-wisdom': ('Situations and wisdom',),
    'cy-sayings': ('Everyday sayings and slang',),
}
LANGS = ('en',)

# Short names, joined when one part holds several small themes (Food · Home · Money)
SHORT = {
    'people': ('People',), 'body': ('Body',),
    'feelings': ('Feelings',), 'food': ('Food',),
    'home': ('Home',), 'money': ('Money',),
    'work': ('Work',), 'study': ('Study',),
    'travel': ('Places and travel',),
    'nature': ('Nature',), 'time': ('Time and numbers',),
    'society': ('Society',), 'culture': ('Culture',),
    'science': ('Science and media',),
    'talk': ('Speaking and thinking',),
    'change': ('Change',), 'actions': ('Actions',),
    'describe': ('Describing',), 'ideas': ('Ideas',),
    'linking': ('Linking words',),
    'mind': ('Thinking',), 'social': ('Getting along',),
    'move': ('Moving',), 'getdone': ('Getting things done',),
    'have': ('Giving and receiving',),
    'looks': ('Size and colour',),
    'quality': ('Good and bad',),
    'manner': ('How things are',), 'plans': ('Plans and ways',),
    'adverbs': ('Adverbs',), 'logic': ('Linking ideas',),
    'grammar': ('Prepositions',),
}
ORDER = ['people', 'body', 'feelings', 'food', 'home', 'money', 'work', 'study', 'travel', 'nature', 'time',
         'society', 'culture', 'science', 'talk', 'mind', 'social', 'move', 'getdone', 'have', 'change', 'actions',
         'looks', 'quality', 'manner', 'describe', 'plans', 'ideas', 'adverbs', 'logic', 'grammar', 'linking']


STAGE = [('Basics',), ('Going further',), ('More',)]


def title(themes, samples=''):
    """Part name from its themes: one theme by its full name (with sample characters when it fills several
    parts), several small themes by their short names joined with a middle dot."""
    if len(themes) == 1 and '#' in themes[0]:
        th, k = themes[0].split('#'); t, st = NAMES[th], STAGE[min(int(k), 3) - 1]
        return {l: f'{t[i]} · {st[i]}' for i, l in enumerate(LANGS) if i < min(len(t), len(st))}
    if len(themes) == 1:
        t = NAMES[themes[0]]
        return {l: (f'{t[i]} · {samples}' if samples else t[i]) for i, l in enumerate(LANGS) if i < len(t)}
    return {l: ' · '.join(SHORT[x][i] for x in themes) for i, l in enumerate(LANGS) if all(i < len(SHORT[x]) for x in themes)}


def name(theme, number=None):
    """Part name ({ en }); number is added when a theme fills several parts."""
    t = NAMES[theme]
    return {l: (f'{t[i]} {number}' if number else t[i]) for i, l in enumerate(LANGS) if i < len(t)}


# Keywords in the English meaning, first match wins (more specific themes first)
KEYS = [
    ('body', 'body head face eye ear nose mouth tooth teeth hand arm leg foot feet finger hair skin heart blood bone '
             'ill illness sick disease ache pain hurt doctor nurse medicine medical hospital health healthy cough fever '
             'cold symptom injury wound surgery patient tired sleep breathe breath fat thin weight muscle stomach throat '
             'back neck shoulder knee waist liver lung brain virus cure treat treatment pill drug dentist exercise'),
    ('food', 'food eat drink meal rice noodle noodles bread egg meat beef pork chicken fish fruit apple banana '
             'vegetable tea coffee milk juice beer wine soup dumpling dumplings cook cooking kitchen restaurant menu dish '
             'sugar salt sweet sour spicy bitter taste delicious hungry thirsty breakfast lunch dinner snack bowl '
             'chopsticks cake candy oil flavor flavour grape watermelon'),
    ('nature', 'nature weather rain snow wind sun sunny cloud sky moon star mountain river sea lake ocean water tree '
             'flower grass forest animal dog cat bird horse cow sheep pig tiger panda insect environment earth climate '
             'spring summer autumn winter season hot warm cool storm island desert stone rock land soil leaf plant '
             'temperature fog ice wave'),
    ('money', 'money price buy sell shop shopping store supermarket market pay cost expensive cheap yuan dollar bank '
              'cash card credit discount bill receipt goods product customer consumer spend save saving rich poor '
              'wealth tax loan debt interest fee rent'),
    ('work', 'work job company office boss manager colleague employee staff business trade economy economic market '
             'industry factory profit salary wage meeting contract client project career interview hire resign '
             'retire enterprise firm commerce export import investment invest finance financial produce production '
             'management manage operate operation sales marketing'),
    ('study', 'school student teacher class lesson course study learn exam test homework university college major '
              'grade textbook dictionary library knowledge education educate research academic degree subject '
              'practice exercise essay thesis lecture professor'),
    ('travel', 'travel trip tour tourist hotel airport plane airplane flight train station bus taxi car bike bicycle '
               'road street drive ticket passport map city country village town place area direction north south '
               'east west left right abroad border journey visit park bridge square building floor address '
               'transport traffic subway luggage suitcase'),
    ('home', 'home house room bed table chair desk door window wall clothes shirt shoe shoes hat bag box cup glass '
             'key phone computer television tv lamp light kitchen bathroom toilet clean wash furniture sofa '
             'umbrella mirror towel soap pen paper book bottle glasses watch clock'),
    ('people', 'person people man woman child children boy girl friend family father mother parent son daughter '
               'brother sister husband wife grandfather grandmother uncle aunt neighbour neighbor guest stranger '
               'baby kid adult youth old elder couple marry marriage wedding love relationship partner classmate '
               'mr ms madam sir lady gentleman'),
    ('feelings', 'happy sad angry afraid fear worry worried glad pleased excited nervous calm lonely proud shy '
                 'feel feeling emotion mood love hate like enjoy hope wish satisfied disappointed surprised '
                 'character personality kind brave honest polite rude patient careful lazy diligent gentle '
                 'confident confidence moved touched upset annoyed jealous regret ashamed embarrassed grateful'),
    ('society', 'society social government law legal court police crime criminal country nation national state '
                'politics political policy official public citizen right rights army war peace history culture '
                'tradition festival religion population vote election rule regulation system security safety '
                'organization organisation committee international world global'),
    ('culture', 'art music song sing dance film movie play game sport ball football basketball swim swimming '
                'run running photo picture paint painting draw drawing novel story poem poetry theater theatre '
                'concert museum show performance actor actress singer hobby leisure fun holiday vacation party'),
    ('science', 'science scientific technology technical computer internet online network data information '
                'machine engine energy electric electricity experiment theory digital software media news '
                'newspaper magazine report reporter radio broadcast television program programme website email '
                'video signal device equipment invention invent'),
    ('time', 'time year month day week hour minute second morning afternoon evening night today tomorrow '
             'yesterday now soon later early late past future century age birthday date number one two three '
             'hundred thousand million half percent first last amount quantity measure kilogram metre meter '
             'kilometre kilometer piece pair once twice times'),
    ('talk', 'say speak talk tell ask answer reply discuss discussion explain think believe know understand '
             'mean meaning idea opinion agree disagree suggest suggestion advice advise call question word sentence '
             'language express expression remember forget consider decide decision guess doubt describe introduce '
             'argue argument persuade promise apologize apologise thank greet'),
    ('change', 'change become increase decrease reduce grow develop development improve progress result cause '
               'reason effect influence affect lead because therefore so since thus succeed success fail failure '
               'turn convert transform raise rise fall drop'),
]
EXTRA = {'food': 'tomato potato tofu bean beans peanut corn vegetable vegetables pear peach orange lemon strawberry melon cabbage garlic onion pepper ginger noodle flour sauce vinegar honey dessert biscuit chocolate icecream ice-cream cream steamed bun porridge cereal seafood shrimp crab lamb mutton duck sausage ham butter cheese yogurt beverage alcohol liquor brew roast fry fried boil boiled steam bake chew swallow appetite nutrition nutritious vitamin protein diet', 'home': 'jeans trousers pants skirt dress coat jacket sweater sock socks glove gloves scarf tie belt button pocket wallet purse cupboard cabinet drawer shelf curtain carpet pillow blanket quilt sheet mattress sink tap faucet stove fridge refrigerator oven pot pan knife fork spoon plate tray basket bucket broom brush comb toothbrush toothpaste shampoo tissue scissors ruler rope chain bell candle match lighter battery bulb fan heater air-conditioner apartment flat yard garden gate fence roof stairs elevator lift balcony laundry iron sew needle thread', 'nature': 'rose butterfly bamboo dragon wing wings feather tail nest bee ant mosquito fly snake frog turtle rabbit mouse rat monkey bear wolf fox deer elephant lion duck goose chicken hen cattle whale dolphin shark seed root branch trunk fruit blossom bloom pine willow lotus jade gold silver iron copper metal mineral coal oil gas sand mud dust smoke fire flame thunder lightning rainbow typhoon flood drought earthquake volcano coast shore beach valley cave hill peak field meadow pond stream waterfall ash grey', 'culture': 'ceremony festival celebration anniversary champion championship match competition contest score team player coach referee medal race marathon olympic chess cards toy kite puppet calligraphy brush ink opera drama comedy tragedy cartoon animation exhibition gallery sculpture instrument piano violin guitar drum flute melody rhythm lyrics album band orchestra stage audience fan fans ticket celebrity star fashion style design pattern decoration costume mask', 'science': 'keyboard mouse screen monitor printer camera phone mobile app application download upload click password account file folder robot satellite rocket space planet laser chip battery code program function data database calculation calculate formula physics chemistry biology mathematics math geography astronomy microscope telescope laboratory research survey statistics', 'money': 'brand price prices bargain purchase sale sales shopkeeper wholesale retail package packaging parcel delivery express courier coupon membership warranty refund exchange invoice budget economical luxury', 'work': 'resume cv director head chief leader secretary assistant engineer lawyer accountant clerk worker labour labor department section unit position post promotion duty task tasks team staff crew partner competitor client customer service', 'study': 'unit lesson chapter page exercise exercises quiz score scores certificate diploma scholarship tuition campus dormitory semester term graduate graduation enrol enroll lecture seminar notes note brush ruler pencil eraser', 'body': 'sweat tears tear blood pulse sneeze vomit dizzy allergy allergic disabled blind deaf pregnant birth born death die dead alive age aged elderly youth beauty shape figure posture gesture smile laugh cry', 'time': 'era times decade period stage phase moment instant duration deadline schedule calendar anniversary average thickness width depth length height size volume capacity scale rate ratio proportion degree level grade total sum rest remainder majority minority'}
NEW = {'mind': 'think thought consider decide decision choose choice select plan intend intention hope expect expectation imagine imagination realize realise notice recognize recognise remember memory recall forget doubt suspect believe trust judge judgment judgement compare analyse analyze conclude conclusion predict guess estimate assume suppose wonder dream wish desire want prefer focus concentrate attention attentive look forward regard treat as count as', 'social': 'help comfort console praise compliment blame criticize criticise scold threaten threat invite invitation consult consultation interact interaction compete competition argue quarrel fight cooperate cooperation support oppose opposition trust respect admire appreciate envy forgive apologise apologize thank welcome greet meet visit accompany get along care look after serve serve persuade convince cheat deceive lie trick bully tease joke flatter encourage inspire promise refuse reject agree permit allow forbid ask for request beg demand obey follow lead guide', 'move': 'grab catch hold carry lift raise lower push pull throw toss drop pick put place set lay hang stick paste tie bind wrap fold roll turn twist shake swing wave knock hit beat kick bite chew lick blow spit squeeze press rub scratch touch climb jump leap run walk step stand sit lie lean bend kneel crawl fly float sink swim dive slide slip fall cross pass enter exit leave arrive return head go come move approach chase escape flee hide burn lock unlock open shut close cut chop dig fill pour spill stir mix sweep wipe', 'getdone': 'carry out implement execute achieve accomplish realize realise complete finish start begin launch open convene hold organize organise arrange prepare design build construct create establish set up found develop produce manufacture make repair fix maintain keep preserve protect prevent avoid stop limit restrict control manage handle deal process apply use utilize utilise operate adopt combine form expand extend promote boost strengthen improve test check examine inspect review collect gather select sign fill delete record register submit apply', 'have': 'have own possess belong obtain gain get acquire receive accept take give offer provide supply send deliver hand lend borrow return lose keep save store occupy exist contain include consist share exchange swap pay owe', 'looks': 'big large huge enormous giant small tiny little long short tall high low wide broad narrow thick thin deep shallow heavy light round square flat sharp blunt straight curved bent smooth rough soft hard tight loose bright dark dim black white red yellow blue green purple pink brown grey gray colour color colourful colorful beautiful pretty handsome ugly cute neat tidy messy', 'quality': 'good bad perfect excellent great wonderful terrible awful fine nice poor superior inferior quality reasonable appropriate suitable proper fair favourable favorable lucky unlucky fortunate unfortunate useful useless valuable worthless important serious significant amazing remarkable capable skilled proficient talented clever smart stupid foolish correct wrong right true false real fake genuine high-end premium advanced elementary intermediate beginner basic', 'manner': 'quick fast rapid swift slow gradual sudden thorough complete temporary permanent stable steady constant close tight intimate loose cautious careful careless strict serious solemn busy free idle quiet noisy loud silent calm sufficient enough insufficient limited unlimited comprehensive overall general specific detailed consistent independent direct indirect simple complex complicated easy difficult hard clear vague obvious secret public private formal informal regular normal special unique common ordinary rare typical modern ancient old new original former current present recent', 'plans': 'plan proposal scheme project programme program method way means approach measure step steps stage phase process procedure link aspect angle point view perspective scope range scale function purpose use usage role effect goal aim target objective standard criterion principle rule mode model pattern form format structure system framework strategy policy task mission solution option alternative', 'adverbs': 'already still yet just ever never always often usually sometimes seldom rarely once again soon immediately suddenly gradually finally eventually originally actually really truly indeed certainly surely probably perhaps maybe almost nearly hardly barely very quite rather fairly extremely especially particularly mostly mainly only merely even also too either both all every each together alone', 'logic': 'and but or so because since therefore thus hence however although though while whereas if unless otherwise whether either neither nor besides moreover furthermore instead rather than not only even if as long as in case so that in order no matter whatever whenever wherever', 'grammar': 'by from to for about toward towards towards of at in on with without according regarding concerning as than via through along across among between before after until till during except'}
KEYS = [(t, k + ' ' + EXTRA.get(t, '')) for t, k in KEYS]
# Verbs, adjectives, abstract nouns and linking words get finer themes, tried after the concrete topics
KEYS += [(t, NEW[t]) for t in ('mind', 'social', 'getdone', 'move', 'have', 'looks', 'quality', 'manner', 'plans')]
KEYS = [(t, set(k.split())) for t, k in KEYS]
# Characters in the word itself, tried when no English keyword matched
CHARS = [
    ('body', '病疼痛医药身体手脚头脸眼耳鼻嘴牙腿胳膊肚血骨皮肤伤健康咳嗽'), ('food', '食饭菜吃喝汤茶酒肉鱼蛋果饼糖盐油餐厨'),
    ('money', '钱价买卖费货购商贵便宜付租赚账'), ('work', '职企厂业薪雇聘差班'),
    ('study', '学教课校考试研读书题论文'), ('travel', '车路站旅飞航城街村桥港口区'),
    ('nature', '雨风雪山河海湖树花草鸟兽虫云阳星地'), ('society', '法律政党军警民族国际社'),
    ('culture', '艺乐歌舞影剧画诗球赛戏'), ('science', '科技网电机信息数据媒'),
    ('feelings', '情感爱怒喜悲怕愁恨羡慕骄傲'), ('talk', '说话言语谈讲论议问答思认识知懂解记忆'),
    ('change', '变化增减改发展降升'),
]
POS_THEME = {'v': 'actions', 'vn': 'actions', 'a': 'manner', 'an': 'manner', 'ad': 'manner', 'b': 'manner',
             'd': 'linking', 'c': 'linking', 'p': 'linking', 'u': 'linking', 'y': 'linking', 'r': 'linking',
             'q': 'time', 'qv': 'time', 'qt': 'time', 'm': 'time', 't': 'time', 'f': 'travel', 's': 'travel',
             'n': 'ideas', 'g': 'ideas', 'nr': 'people', 'nz': 'ideas', 'l': 'ideas'}


# Hand-picked themes (chinese/data/src/themes-override.txt) win over everything else
OVERRIDE = {}
_op = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'src', 'themes-override.txt')
if os.path.exists(_op):
    for _l in open(_op, encoding='utf-8'):
        if ':' in _l and not _l.startswith('#'):
            _t, _ws = _l.split(':', 1)
            assert _t.strip() in NAMES, _t
            for _w in _ws.split(): OVERRIDE[_w] = _t.strip()


def classify(meaning, pos, word=''):
    if word in OVERRIDE:
        return OVERRIDE[word]
    """Theme of a word from its English meaning (keywords), else from its part of speech."""
    p = (pos or '').split(',')[0]
    # Function words are linking words whatever their gloss says
    if p in ('d', 'c', 'p', 'u', 'y') or re.match(r'^\(', meaning):
        m = set(re.findall(r"[a-z]+", meaning.lower()))
        if p == 'c' or m & set(NEW['logic'].split()) and p != 'p': return 'logic' if p != 'd' or m & {'but', 'so', 'therefore', 'however', 'although', 'if', 'because', 'thus', 'otherwise'} else 'adverbs'
        if p in ('p', 'u', 'y') or re.match(r'^\(', meaning): return 'grammar'
        return 'adverbs'
    words = set(re.findall(r"[a-z]+", meaning.lower().split(';')[0])) or set(re.findall(r"[a-z]+", meaning.lower()))
    for t, keys in KEYS:
        if words & keys:
            return t
    for t, chars in CHARS:
        if any(c in chars for c in word):
            return t
    return POS_THEME.get(p, 'ideas')


def write_titles(key, titles, path='shared/part-names.js'):
    """Store one set's part names in the catalog's names file, between the PART_TITLES markers (one line per set)."""
    import json
    s = open(path, encoding='utf-8').read()
    a, b = '  // BEGIN PART_TITLES', '  // END PART_TITLES'
    i, j = s.index(a), s.index(b)
    body = s[i:j].split('\n')
    head, entries = body[:3], {}
    for line in body[2:]:
        m = re.match(r"\s*'([^']+)': (.*),$", line)
        if m: entries[m.group(1)] = m.group(2)
    entries[key] = json.dumps(titles, ensure_ascii=False, separators=(',', ':'))
    lines = head + [f"    '{k}': {v}," for k, v in entries.items()]
    open(path, 'w', encoding='utf-8').write(s[:i] + '\n'.join(lines) + '\n  };\n' + s[j:])
