"""Themes for grouping Chinese word parts, with their names in every UI language.

Used by group_words.py (which sorts a level's words into themed parts) and build_level.py (which turns the
"=== part: <theme>" lines of a words file into part names). A theme that fills several parts is numbered
(Work and business 1, 2, …). Grammar parts use the g-… names; HSK 1 has its own names.
German (de) is an optional sixth name, the last in LANGS: a name without it gives no "de" key (pages show English).
"""
import os, re

NAMES = {
    # HSK 1 (hand-grouped)
    'who': ('Who, what, where', 'Qui, quoi, où', '谁、什么、哪儿', 'だれ・なに・どこ', '누가, 무엇을, 어디서', 'Wer, was, wo'),
    'small': ('Small words, big jobs', 'Petits mots, grands rôles', '小词大用', '小さな言葉、大きな役割', '작지만 꼭 필요한 말', 'Kleine Wörter, große Wirkung'),
    'numbers': ('Numbers, time and weather', 'Nombres, heures et météo', '数字、时间和天气', '数字・時間・天気', '숫자, 시간, 날씨', 'Zahlen, Uhrzeit und Wetter'),
    'family': ('Family, friends and school', 'Famille, amis et école', '家人、朋友和学校', '家族・友だち・学校', '가족, 친구, 학교', 'Familie, Freunde und Schule'),
    'life': ('Work, home and getting around', 'Travail, maison et transports', '工作、家里和出行', '仕事・家・移動', '일, 집, 이동', 'Arbeit, Zuhause und unterwegs'),
    'meals': ('Food, shopping and good manners', 'Repas, achats et politesse', '吃饭、购物和礼貌用语', '食事・買い物・あいさつ', '음식, 쇼핑, 예의 표현', 'Essen, Einkaufen und Höflichkeit'),
    # Themes for HSK 2-6
    'people': ('People and relationships', 'Les gens et les relations', '人与关系', '人と人間関係', '사람과 관계', 'Menschen und Beziehungen'),
    'body': ('Body and health', 'Corps et santé', '身体与健康', '体と健康', '몸과 건강', 'Körper und Gesundheit'),
    'feelings': ('Feelings and character', 'Sentiments et caractère', '情感与性格', '気持ちと性格', '감정과 성격', 'Gefühle und Charakter'),
    'food': ('Food and drink', 'Nourriture et boissons', '饮食', '食べ物と飲み物', '음식과 음료', 'Essen und Trinken'),
    'home': ('Home and everyday things', 'Maison et objets du quotidien', '家居与日常用品', '家と日用品', '집과 생활용품', 'Zuhause und Dinge des Alltags'),
    'money': ('Shopping and money', 'Achats et argent', '购物与金钱', '買い物とお金', '쇼핑과 돈', 'Einkaufen und Geld'),
    'work': ('Work and business', 'Travail et affaires', '工作与商业', '仕事とビジネス', '일과 비즈니스', 'Arbeit und Wirtschaft'),
    'study': ('School and learning', 'École et études', '学习与教育', '学校と勉強', '학교와 공부', 'Schule und Lernen'),
    'travel': ('Places, travel and transport', 'Lieux, voyages et transports', '地点、旅行与交通', '場所・旅行・交通', '장소, 여행, 교통', 'Orte, Reisen und Verkehr'),
    'nature': ('Nature, weather and animals', 'Nature, météo et animaux', '自然、天气和动物', '自然・天気・動物', '자연, 날씨, 동물', 'Natur, Wetter und Tiere'),
    'time': ('Time, numbers and amounts', 'Temps, nombres et quantités', '时间、数字和数量', '時間・数・量', '시간, 숫자, 수량', 'Zeit, Zahlen und Mengen'),
    'society': ('Society, law and government', 'Société, loi et État', '社会、法律与政府', '社会・法律・政治', '사회, 법, 정치', 'Gesellschaft, Recht und Staat'),
    'culture': ('Arts, culture and leisure', 'Arts, culture et loisirs', '文化、艺术与休闲', '文化・芸術・余暇', '문화, 예술, 여가', 'Kunst, Kultur und Freizeit'),
    'science': ('Science, technology and media', 'Sciences, technologie et médias', '科技与媒体', '科学技術とメディア', '과학, 기술, 미디어', 'Wissenschaft, Technik und Medien'),
    'talk': ('Speaking and thinking', 'Parler et penser', '说话与思考', '話す・考える', '말하기와 생각', 'Sprechen und Denken'),
    'actions': ('Doing and moving', 'Agir et bouger', '动作与行动', '動作と行動', '움직임과 행동', 'Tun und Bewegen'),
    'change': ('Change, cause and effect', 'Changement, cause et effet', '变化与因果', '変化と因果', '변화, 원인과 결과', 'Veränderung, Ursache und Wirkung'),
    'ideas': ('Ideas and abstract words', 'Idées et notions abstraites', '抽象概念', '抽象的な言葉', '추상적인 말', 'Ideen und abstrakte Begriffe'),
    'describe': ('Describing things', 'Décrire les choses', '描述事物', '物事を描く言葉', '묘사하는 말', 'Dinge beschreiben'),
    'linking': ('Linking words and adverbs', 'Mots de liaison et adverbes', '连接词与副词', 'つなぎの言葉と副詞', '연결어와 부사', 'Bindewörter und Adverbien'),
    'mind': ('Thinking and deciding', 'Penser et décider', '思考与决定', '考える・決める', '생각하고 결정하기', 'Denken und Entscheiden'),
    'social': ('Getting along with people', 'Vivre avec les autres', '与人相处', '人と関わる', '사람과 어울리기', 'Mit anderen umgehen'),
    'move': ('Moving and handling things', 'Bouger et manier', '动作与操作', '体を動かす・物を扱う', '움직이고 다루기', 'Bewegen und Hantieren'),
    'getdone': ('Getting things done', 'Mener à bien', '办事与完成', '物事を進める', '일을 해내기', 'Dinge erledigen'),
    'have': ('Having, giving and receiving', 'Avoir, donner, recevoir', '拥有、给予与接受', '持つ・与える・受け取る', '갖고 주고받기', 'Haben, Geben und Bekommen'),
    'looks': ('Size, shape and colour', 'Taille, forme et couleur', '大小、形状与颜色', '大きさ・形・色', '크기, 모양, 색', 'Größe, Form und Farbe'),
    'quality': ('Good, bad and how good', 'Bon, mauvais et à quel point', '好坏与程度', '良し悪し', '좋고 나쁨', 'Gut, schlecht und wie gut'),
    'manner': ('How things are and happen', 'Comment sont les choses', '状态与方式', '様子と状態', '상태와 방식', 'Wie Dinge sind und geschehen'),
    'plans': ('Plans, ways and stages', 'Plans, méthodes et étapes', '计划、方法与阶段', '計画・方法・段階', '계획, 방법, 단계', 'Pläne, Wege und Stufen'),
    'adverbs': ('Adverbs of time and degree', 'Adverbes de temps et de degré', '时间与程度副词', '時間と程度の副詞', '시간과 정도의 부사', 'Adverbien der Zeit und des Grades'),
    'logic': ('Linking ideas', 'Relier les idées', '连接观点', '考えをつなぐ', '생각을 잇는 말', 'Gedanken verbinden'),
    'grammar': ('Prepositions and particles', 'Prépositions et particules', '介词与助词', '前置詞と助詞', '전치사와 조사', 'Präpositionen und Partikeln'),
    # Grammar parts
    'g-first': ('First sentence patterns', 'Premières structures', '最基础的句型', 'はじめての文型', '첫 문장 패턴', 'Die ersten Satzmuster'),
    'g-core': ('Core patterns', 'Structures essentielles', '核心句型', '基本の文型', '핵심 문형', 'Grundlegende Muster'),
    'g-more': ('More patterns and nuance', 'Plus de structures et de nuances', '更多句型与语气', '文型とニュアンス', '더 많은 문형과 뉘앙스', 'Weitere Muster und Nuancen'),
    # Idioms
    'cy-effort': ('Effort, study and success', 'Effort, étude et réussite', '努力、学习与成功', '努力・学び・成功', '노력, 공부, 성공', 'Fleiß, Lernen und Erfolg'),
    'cy-people': ('People, feelings and relationships', 'Gens, sentiments et relations', '人、情感与关系', '人・気持ち・人間関係', '사람, 감정, 관계', 'Menschen, Gefühle und Beziehungen'),
    'cy-wisdom': ('Situations and wisdom', 'Situations et sagesse', '处境与智慧', '状況と知恵', '상황과 지혜', 'Lebenslagen und Weisheit'),
    'cy-sayings': ('Everyday sayings and slang', 'Dictons et argot du quotidien', '日常俗语和口语', '日常のことわざと口語', '일상 속담과 구어', 'Alltagssprüche und Umgangssprache'),
}
LANGS = ('en', 'fr', 'zh-Hans', 'ja', 'ko', 'de')

# Short names, joined when one part holds several small themes (Food · Home · Money)
SHORT = {
    'people': ('People', 'Les gens', '人', '人', '사람', 'Menschen'), 'body': ('Body', 'Corps', '身体', '体', '몸', 'Körper'),
    'feelings': ('Feelings', 'Sentiments', '情感', '気持ち', '감정', 'Gefühle'), 'food': ('Food', 'Cuisine', '饮食', '食べ物', '음식', 'Essen'),
    'home': ('Home', 'Maison', '家居', '家', '집', 'Zuhause'), 'money': ('Money', 'Argent', '金钱', 'お金', '돈', 'Geld'),
    'work': ('Work', 'Travail', '工作', '仕事', '일', 'Arbeit'), 'study': ('Study', 'Études', '学习', '勉強', '공부', 'Lernen'),
    'travel': ('Places and travel', 'Lieux et voyages', '地点与出行', '場所と移動', '장소와 이동', 'Orte und Reisen'),
    'nature': ('Nature', 'Nature', '自然', '自然', '자연', 'Natur'), 'time': ('Time and numbers', 'Temps et nombres', '时间与数字', '時間と数', '시간과 숫자', 'Zeit und Zahlen'),
    'society': ('Society', 'Société', '社会', '社会', '사회', 'Gesellschaft'), 'culture': ('Culture', 'Culture', '文化', '文化', '문화', 'Kultur'),
    'science': ('Science and media', 'Sciences et médias', '科技与媒体', '科学とメディア', '과학과 미디어', 'Wissenschaft und Medien'),
    'talk': ('Speaking and thinking', 'Parler et penser', '说话与思考', '話す・考える', '말과 생각', 'Sprechen und Denken'),
    'change': ('Change', 'Changement', '变化', '変化', '변화', 'Veränderung'), 'actions': ('Actions', 'Actions', '动作', '動作', '행동', 'Handlungen'),
    'describe': ('Describing', 'Décrire', '描述', '描写', '묘사', 'Beschreiben'), 'ideas': ('Ideas', 'Idées', '概念', '概念', '개념', 'Ideen'),
    'linking': ('Linking words', 'Liaisons', '连接词', 'つなぎ言葉', '연결어', 'Bindewörter'),
    'mind': ('Thinking', 'Penser', '思考', '考える', '생각', 'Denken'), 'social': ('Getting along', 'Relations', '相处', '人付き合い', '어울리기', 'Miteinander'),
    'move': ('Moving', 'Bouger', '动作', '動作', '움직임', 'Bewegung'), 'getdone': ('Getting things done', 'Mener à bien', '办事', '物事を進める', '일 처리', 'Dinge erledigen'),
    'have': ('Giving and receiving', 'Donner et recevoir', '给予与接受', '授受', '주고받기', 'Geben und Nehmen'),
    'looks': ('Size and colour', 'Taille et couleur', '大小与颜色', '大きさと色', '크기와 색', 'Größe und Farbe'),
    'quality': ('Good and bad', 'Bon et mauvais', '好坏', '良し悪し', '좋고 나쁨', 'Gut und schlecht'),
    'manner': ('How things are', 'États', '状态', '様子', '상태', 'Zustände'), 'plans': ('Plans and ways', 'Plans et méthodes', '计划与方法', '計画と方法', '계획과 방법', 'Pläne und Wege'),
    'adverbs': ('Adverbs', 'Adverbes', '副词', '副詞', '부사', 'Adverbien'), 'logic': ('Linking ideas', 'Liaisons', '关联词', '接続', '연결어', 'Gedanken verbinden'),
    'grammar': ('Prepositions', 'Prépositions', '介词', '前置詞', '전치사', 'Präpositionen'),
}
ORDER = ['people', 'body', 'feelings', 'food', 'home', 'money', 'work', 'study', 'travel', 'nature', 'time',
         'society', 'culture', 'science', 'talk', 'mind', 'social', 'move', 'getdone', 'have', 'change', 'actions',
         'looks', 'quality', 'manner', 'describe', 'plans', 'ideas', 'adverbs', 'logic', 'grammar', 'linking']


STAGE = [('Basics', 'Les bases', '基础', '基本', '기본', 'Grundlagen'), ('Going further', 'Pour aller plus loin', '进阶', '発展', '심화', 'Vertiefung'),
         ('More', 'Encore plus', '拓展', 'さらに', '더 나아가기', 'Noch mehr')]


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
    """Part name in every language; number is added when a theme fills several parts."""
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
