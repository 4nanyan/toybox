"""Themes for grouping Chinese word parts, with their names in every UI language.

Used by group_words.py (which sorts a level's words into themed parts) and build_level.py (which turns the
"=== part: <theme>" lines of a words file into part names). A theme that fills several parts is numbered
(Work and business 1, 2, …). Grammar parts use the g-… names; HSK 1 has its own names.
"""
import re

NAMES = {
    # HSK 1 (hand-grouped)
    'who': ('Who, what, where', 'Qui, quoi, où', '谁、什么、哪儿', 'だれ・なに・どこ', '누가, 무엇을, 어디서'),
    'small': ('Small words, big jobs', 'Petits mots, grands rôles', '小词大用', '小さな言葉、大きな役割', '작지만 꼭 필요한 말'),
    'numbers': ('Numbers, time and weather', 'Nombres, heures et météo', '数字、时间和天气', '数字・時間・天気', '숫자, 시간, 날씨'),
    'family': ('Family, friends and school', 'Famille, amis et école', '家人、朋友和学校', '家族・友だち・学校', '가족, 친구, 학교'),
    'life': ('Work, home and getting around', 'Travail, maison et transports', '工作、家里和出行', '仕事・家・移動', '일, 집, 이동'),
    'meals': ('Food, shopping and good manners', 'Repas, achats et politesse', '吃饭、购物和礼貌用语', '食事・買い物・あいさつ', '음식, 쇼핑, 예의 표현'),
    # Themes for HSK 2-6
    'people': ('People and relationships', 'Les gens et les relations', '人与关系', '人と人間関係', '사람과 관계'),
    'body': ('Body and health', 'Corps et santé', '身体与健康', '体と健康', '몸과 건강'),
    'feelings': ('Feelings and character', 'Sentiments et caractère', '情感与性格', '気持ちと性格', '감정과 성격'),
    'food': ('Food and drink', 'Nourriture et boissons', '饮食', '食べ物と飲み物', '음식과 음료'),
    'home': ('Home and everyday things', 'Maison et objets du quotidien', '家居与日常用品', '家と日用品', '집과 생활용품'),
    'money': ('Shopping and money', 'Achats et argent', '购物与金钱', '買い物とお金', '쇼핑과 돈'),
    'work': ('Work and business', 'Travail et affaires', '工作与商业', '仕事とビジネス', '일과 비즈니스'),
    'study': ('School and learning', 'École et études', '学习与教育', '学校と勉強', '학교와 공부'),
    'travel': ('Places, travel and transport', 'Lieux, voyages et transports', '地点、旅行与交通', '場所・旅行・交通', '장소, 여행, 교통'),
    'nature': ('Nature, weather and animals', 'Nature, météo et animaux', '自然、天气和动物', '自然・天気・動物', '자연, 날씨, 동물'),
    'time': ('Time, numbers and amounts', 'Temps, nombres et quantités', '时间、数字和数量', '時間・数・量', '시간, 숫자, 수량'),
    'society': ('Society, law and government', 'Société, loi et État', '社会、法律与政府', '社会・法律・政治', '사회, 법, 정치'),
    'culture': ('Arts, culture and leisure', 'Arts, culture et loisirs', '文化、艺术与休闲', '文化・芸術・余暇', '문화, 예술, 여가'),
    'science': ('Science, technology and media', 'Sciences, technologie et médias', '科技与媒体', '科学技術とメディア', '과학, 기술, 미디어'),
    'talk': ('Speaking and thinking', 'Parler et penser', '说话与思考', '話す・考える', '말하기와 생각'),
    'actions': ('Doing and moving', 'Agir et bouger', '动作与行动', '動作と行動', '움직임과 행동'),
    'change': ('Change, cause and effect', 'Changement, cause et effet', '变化与因果', '変化と因果', '변화, 원인과 결과'),
    'ideas': ('Ideas and abstract words', 'Idées et notions abstraites', '抽象概念', '抽象的な言葉', '추상적인 말'),
    'describe': ('Describing things', 'Décrire les choses', '描述事物', '物事を描く言葉', '묘사하는 말'),
    'linking': ('Linking words and adverbs', 'Mots de liaison et adverbes', '连接词与副词', 'つなぎの言葉と副詞', '연결어와 부사'),
    # Grammar parts
    'g-first': ('First sentence patterns', 'Premières structures', '最基础的句型', 'はじめての文型', '첫 문장 패턴'),
    'g-core': ('Core patterns', 'Structures essentielles', '核心句型', '基本の文型', '핵심 문형'),
    'g-more': ('More patterns and nuance', 'Plus de structures et de nuances', '更多句型与语气', '文型とニュアンス', '더 많은 문형과 뉘앙스'),
    # Idioms
    'cy-effort': ('Effort, study and success', 'Effort, étude et réussite', '努力、学习与成功', '努力・学び・成功', '노력, 공부, 성공'),
    'cy-people': ('People, feelings and relationships', 'Gens, sentiments et relations', '人、情感与关系', '人・気持ち・人間関係', '사람, 감정, 관계'),
    'cy-wisdom': ('Situations and wisdom', 'Situations et sagesse', '处境与智慧', '状況と知恵', '상황과 지혜'),
    'cy-sayings': ('Everyday sayings and slang', 'Dictons et argot du quotidien', '日常俗语和口语', '日常のことわざと口語', '일상 속담과 구어'),
}
LANGS = ('en', 'fr', 'zh-Hans', 'ja', 'ko')

# Short names, joined when one part holds several small themes (Food · Home · Money)
SHORT = {
    'people': ('People', 'Les gens', '人', '人', '사람'), 'body': ('Body', 'Corps', '身体', '体', '몸'),
    'feelings': ('Feelings', 'Sentiments', '情感', '気持ち', '감정'), 'food': ('Food', 'Cuisine', '饮食', '食べ物', '음식'),
    'home': ('Home', 'Maison', '家居', '家', '집'), 'money': ('Money', 'Argent', '金钱', 'お金', '돈'),
    'work': ('Work', 'Travail', '工作', '仕事', '일'), 'study': ('Study', 'Études', '学习', '勉強', '공부'),
    'travel': ('Places and travel', 'Lieux et voyages', '地点与出行', '場所と移動', '장소와 이동'),
    'nature': ('Nature', 'Nature', '自然', '自然', '자연'), 'time': ('Time and numbers', 'Temps et nombres', '时间与数字', '時間と数', '시간과 숫자'),
    'society': ('Society', 'Société', '社会', '社会', '사회'), 'culture': ('Culture', 'Culture', '文化', '文化', '문화'),
    'science': ('Science and media', 'Sciences et médias', '科技与媒体', '科学とメディア', '과학과 미디어'),
    'talk': ('Speaking and thinking', 'Parler et penser', '说话与思考', '話す・考える', '말과 생각'),
    'change': ('Change', 'Changement', '变化', '変化', '변화'), 'actions': ('Actions', 'Actions', '动作', '動作', '행동'),
    'describe': ('Describing', 'Décrire', '描述', '描写', '묘사'), 'ideas': ('Ideas', 'Idées', '概念', '概念', '개념'),
    'linking': ('Linking words', 'Liaisons', '连接词', 'つなぎ言葉', '연결어'),
}
ORDER = ['people', 'body', 'feelings', 'food', 'home', 'money', 'work', 'study', 'travel', 'nature', 'time',
         'society', 'culture', 'science', 'talk', 'change', 'actions', 'describe', 'ideas', 'linking']


def title(themes, samples=''):
    """Part name from its themes: one theme by its full name (with sample characters when it fills several
    parts), several small themes by their short names joined with a middle dot."""
    if len(themes) == 1:
        t = NAMES[themes[0]]
        return {l: (f'{t[i]} · {samples}' if samples else t[i]) for i, l in enumerate(LANGS)}
    return {l: ' · '.join(SHORT[x][i] for x in themes) for i, l in enumerate(LANGS)}


def name(theme, number=None):
    """Part name in every language; number is added when a theme fills several parts."""
    t = NAMES[theme]
    return {l: (f'{t[i]} {number}' if number else t[i]) for i, l in enumerate(LANGS)}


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
POS_THEME = {'v': 'actions', 'vn': 'actions', 'a': 'describe', 'an': 'describe', 'ad': 'describe', 'b': 'describe',
             'd': 'linking', 'c': 'linking', 'p': 'linking', 'u': 'linking', 'y': 'linking', 'r': 'linking',
             'q': 'time', 'qv': 'time', 'qt': 'time', 'm': 'time', 't': 'time', 'f': 'travel', 's': 'travel',
             'n': 'ideas', 'g': 'ideas', 'nr': 'people', 'nz': 'ideas', 'l': 'ideas'}


def classify(meaning, pos, word=''):
    """Theme of a word from its English meaning (keywords), else from its part of speech."""
    p = (pos or '').split(',')[0]
    # Function words are linking words whatever their gloss says
    if p in ('d', 'c', 'p', 'u', 'y') or re.match(r'^\(', meaning):
        return 'linking'
    words = set(re.findall(r"[a-z]+", meaning.lower().split(';')[0])) or set(re.findall(r"[a-z]+", meaning.lower()))
    for t, keys in KEYS:
        if words & keys:
            return t
    for t, chars in CHARS:
        if any(c in chars for c in word):
            return t
    return POS_THEME.get(p, 'ideas')


def write_titles(key, titles, path='shared/toybox.js'):
    """Store one set's part names in the catalog, between the PART_TITLES markers (one line per set)."""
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
