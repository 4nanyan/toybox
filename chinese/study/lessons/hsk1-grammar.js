// The "Lesson" tab of the HSK 1 grammar part. Written for this repo.
// Each section: the patterns it covers (pats: card numbers, 1 = the first grammar card of the level, shown with
// their example sentence, pinyin and meaning from the level data) and a title and paragraphs in every language
// (<b> only). Every pattern of a part appears in exactly one section.
window.ZH_GRAMMAR_LESSONS = window.ZH_GRAMMAR_LESSONS || {};
window.ZH_GRAMMAR_LESSONS.hsk1 = [
  // Part 1 (48 patterns)
  [
    {
      pats: [44, 1, 6, 8, 7],
      en: { h: 'The basic sentence', p: [
        'Chinese verbs never change: no endings for I, you or she, and no past or future forms. Word order does the work, and it is the same as in English: who, then the verb, then what. <b>我叫王小月</b>, <b>我是学生</b>.',
        '<b>是</b> only links two nouns. Adjectives come straight after the subject, usually with <b>很</b> in front: <b>今天很热</b>, never 今天是热. Here 很 often just means "is", not "very".',
        '<b>有</b> means both "to have" and "there is". Its negative is always <b>没有</b>, never 不有.',
        '<b>的</b> works like "\'s": <b>我的书</b> is "my book". With close family it is often left out: 我妈妈.'
      ] },
      fr: { h: 'La phrase de base', p: [
        'Les verbes chinois ne changent jamais : pas de conjugaison selon la personne, pas de passé ni de futur. C\'est l\'ordre des mots qui compte, et il est le même qu\'en français : qui, puis le verbe, puis quoi. <b>我叫王小月</b>, <b>我是学生</b>.',
        '<b>是</b> relie seulement deux noms. Un adjectif suit directement le sujet, en général précédé de <b>很</b> : <b>今天很热</b>, jamais 今天是热. Ici, 很 veut souvent juste dire « est », pas « très ».',
        '<b>有</b> veut dire « avoir » et « il y a ». Sa négation est toujours <b>没有</b>, jamais 不有.',
        '<b>的</b> marque l\'appartenance : <b>我的书</b>, « mon livre ». Avec la famille proche, on l\'omet souvent : 我妈妈.'
      ] },
      ja: { h: '基本の文', p: [
        '中国語の動詞は形が変わりません。人称による活用も、過去形・未来形もありません。大事なのは語順で、英語と同じく「だれが・する・何を」の順です。<b>我叫王小月</b>、<b>我是学生</b>。',
        '<b>是</b> は名詞と名詞をつなぐだけです。形容詞は主語のすぐ後ろに置き、ふつう前に <b>很</b> を付けます。<b>今天很热</b> とは言いますが、今天是热 とは言いません。この 很 は「とても」ではなく、ただ文を言い切るために付くことが多いです。',
        '<b>有</b> は「持っている」と「ある・いる」の両方を表します。否定は必ず <b>没有</b> で、不有 とは言いません。',
        '<b>的</b> は「〜の」です。<b>我的书</b> は「私の本」。身近な家族の前では省くことが多く、我妈妈 と言います。'
      ] },
      ko: { h: '기본 문장', p: [
        '중국어 동사는 모양이 바뀌지 않아요. 인칭에 따른 활용도, 과거형·미래형도 없어요. 중요한 건 어순이고, 영어처럼 "누가 · 한다 · 무엇을" 순서예요. <b>我叫王小月</b>, <b>我是学生</b>.',
        '<b>是</b>는 명사와 명사만 이어요. 형용사는 주어 바로 뒤에 오고, 보통 앞에 <b>很</b>을 붙여요. <b>今天很热</b>라고 하지, 今天是热라고 하지 않아요. 여기서 很은 "매우"라기보다 문장을 끝맺는 역할일 때가 많아요.',
        '<b>有</b>는 "가지고 있다"와 "있다" 둘 다예요. 부정은 언제나 <b>没有</b>이고, 不有라고 하지 않아요.',
        '<b>的</b>는 "~의"예요. <b>我的书</b>는 "내 책". 가까운 가족 앞에서는 자주 빼고 我妈妈라고 해요.'
      ] }
    },
    {
      pats: [2, 3, 17, 18, 19, 20, 21, 22, 23],
      en: { h: 'Asking questions', p: [
        'The easiest question: put <b>吗</b> at the end of a statement. <b>你是老师。</b> → <b>你是老师吗？</b> The word order stays the same.',
        'With a question word, nothing moves either: the question word sits where the answer will go. <b>你去哪儿？</b> → <b>我去学校。</b> A sentence with a question word never takes 吗.',
        '<b>几</b> asks about small numbers (usually under ten) and needs a measure word: 几个, 几口人. <b>多少</b> asks about any amount, and prices: <b>多少钱？</b>',
        '<b>怎么</b> + verb asks how to do something. <b>怎么样</b> at the end asks what someone thinks, or makes a suggestion. <b>呢</b> after a noun asks "and …?": <b>你呢？</b>'
      ] },
      fr: { h: 'Poser des questions', p: [
        'La question la plus simple : ajoutez <b>吗</b> à la fin d\'une phrase. <b>你是老师。</b> → <b>你是老师吗？</b> L\'ordre des mots ne change pas.',
        'Avec un mot interrogatif, rien ne bouge non plus : il se met à la place de la réponse. <b>你去哪儿？</b> → <b>我去学校。</b> Une phrase avec un mot interrogatif ne prend jamais 吗.',
        '<b>几</b> porte sur de petits nombres (en général moins de dix) et demande un spécificatif : 几个, 几口人. <b>多少</b> porte sur n\'importe quelle quantité, et sur les prix : <b>多少钱？</b>',
        '<b>怎么</b> + verbe demande comment faire. <b>怎么样</b> en fin de phrase demande un avis ou fait une proposition. <b>呢</b> après un nom demande « et … ? » : <b>你呢？</b>'
      ] },
      ja: { h: '質問のしかた', p: [
        'いちばん簡単な質問は、文の最後に <b>吗</b> を付けるだけです。<b>你是老师。</b> → <b>你是老师吗？</b> 語順は変わりません。',
        '疑問詞を使うときも語順は変わりません。答えが入る場所に疑問詞を置きます。<b>你去哪儿？</b> → <b>我去学校。</b> 疑問詞のある文には 吗 を付けません。',
        '<b>几</b> は小さな数（ふつう10未満）を聞き、量詞が必要です。几个、几口人。<b>多少</b> はどんな数量にも使え、値段も聞けます。<b>多少钱？</b>',
        '<b>怎么</b> + 動詞は「どうやって〜するか」。文末の <b>怎么样</b> は意見を聞いたり、提案したりします。名詞 + <b>呢</b> は「〜は？」と聞き返します。<b>你呢？</b>'
      ] },
      ko: { h: '질문하기', p: [
        '가장 쉬운 질문은 문장 끝에 <b>吗</b>만 붙이는 거예요. <b>你是老师。</b> → <b>你是老师吗？</b> 어순은 그대로예요.',
        '의문사를 쓸 때도 어순은 그대로예요. 대답이 들어갈 자리에 의문사를 놓아요. <b>你去哪儿？</b> → <b>我去学校。</b> 의문사가 있는 문장에는 吗를 붙이지 않아요.',
        '<b>几</b>는 작은 수(보통 10 미만)를 묻고 양사가 필요해요. 几个, 几口人. <b>多少</b>는 어떤 수량이든 묻고, 값도 물어요. <b>多少钱？</b>',
        '<b>怎么</b> + 동사는 "어떻게 하는지". 문장 끝의 <b>怎么样</b>은 의견을 묻거나 제안해요. 명사 + <b>呢</b>는 "~는요?" 하고 되물어요. <b>你呢？</b>'
      ] }
    },
    {
      pats: [4, 5, 41, 42],
      en: { h: 'Saying no: 不 and 没', p: [
        '<b>不</b> says no to habits, the present, the future and what you want: <b>我不喝茶</b> (I don\'t drink tea).',
        '<b>没</b> says something did not happen: <b>我昨天没去学校</b>. It is also the only negative of 有: <b>没有</b>. A sentence with 没 drops 了: 我没去, not 我没去了.',
        '<b>还没</b> + verb means "not yet": <b>我还没吃饭</b>. <b>不要</b> + verb tells someone not to do something: <b>不要在这儿说话</b>.',
        'Listen for the tone: 不 is bù, but before a 4th tone it becomes bú: 不是 bú shì, 不要 bú yào.'
      ] },
      fr: { h: 'Dire non : 不 et 没', p: [
        '<b>不</b> nie les habitudes, le présent, le futur et la volonté : <b>我不喝茶</b> (je ne bois pas de thé).',
        '<b>没</b> dit qu\'une chose n\'a pas eu lieu : <b>我昨天没去学校</b>. C\'est aussi la seule négation de 有 : <b>没有</b>. Une phrase avec 没 perd le 了 : 我没去, pas 我没去了.',
        '<b>还没</b> + verbe veut dire « pas encore » : <b>我还没吃饭</b>. <b>不要</b> + verbe demande de ne pas faire quelque chose : <b>不要在这儿说话</b>.',
        'Écoutez le ton : 不 se dit bù, mais devant un 4e ton il devient bú : 不是 bú shì, 不要 bú yào.'
      ] },
      ja: { h: '否定：不 と 没', p: [
        '<b>不</b> は習慣・現在・未来・意志を否定します。<b>我不喝茶</b>（私はお茶を飲みません）。',
        '<b>没</b> は「〜しなかった」と、起きなかったことを表します。<b>我昨天没去学校</b>。有 の否定も必ず <b>没有</b> です。没 の文には 了 を付けません。我没去 であって、我没去了 ではありません。',
        '<b>还没</b> + 動詞は「まだ〜していない」。<b>我还没吃饭</b>。<b>不要</b> + 動詞は「〜しないで」。<b>不要在这儿说话</b>。',
        '声調にも注意。不 は bù ですが、第4声の前では bú になります。不是 bú shì、不要 bú yào。'
      ] },
      ko: { h: '부정: 不와 没', p: [
        '<b>不</b>는 습관, 현재, 미래, 의지를 부정해요. <b>我不喝茶</b>(저는 차를 안 마셔요).',
        '<b>没</b>는 일어나지 않은 일을 말해요. <b>我昨天没去学校</b>. 有의 부정도 언제나 <b>没有</b>예요. 没가 있는 문장에는 了를 붙이지 않아요. 我没去이지, 我没去了가 아니에요.',
        '<b>还没</b> + 동사는 "아직 안 했다". <b>我还没吃饭</b>. <b>不要</b> + 동사는 "하지 마". <b>不要在这儿说话</b>.',
        '성조도 들어 보세요. 不는 bù지만 4성 앞에서는 bú가 돼요. 不是 bú shì, 不要 bú yào.'
      ] }
    },
    {
      pats: [9, 10, 45, 48],
      en: { h: 'Where: place before the verb', p: [
        '<b>在</b> + place says where someone or something is: <b>妈妈在家</b>.',
        'Where you do something comes before the verb, not after it as in English: <b>我在学校学习汉语</b>, not 我学习汉语在学校.',
        'A thing becomes a place with <b>上</b> (on) or <b>里</b> (in) after it: <b>书在桌子上</b>, 房间里.',
        '<b>去</b> + place + verb follows the order things happen: first you go, then you do. <b>我们去商店买东西</b>.'
      ] },
      fr: { h: 'Où : le lieu avant le verbe', p: [
        '<b>在</b> + lieu dit où se trouve quelqu\'un ou quelque chose : <b>妈妈在家</b>.',
        'Le lieu où l\'on fait une action se place avant le verbe, pas après comme en français : <b>我在学校学习汉语</b>, pas 我学习汉语在学校.',
        'Un objet devient un lieu avec <b>上</b> (sur) ou <b>里</b> (dans) placé après : <b>书在桌子上</b>, 房间里.',
        '<b>去</b> + lieu + verbe suit l\'ordre des événements : on y va, puis on fait. <b>我们去商店买东西</b>.'
      ] },
      ja: { h: '場所：動詞の前に置く', p: [
        '<b>在</b> + 場所で「〜にいる・ある」。<b>妈妈在家</b>。',
        '何かをする場所は動詞の前に置きます。日本語と同じ感覚です。<b>我在学校学习汉语</b>。我学习汉语在学校 とは言いません。',
        '物の後ろに <b>上</b>（上）や <b>里</b>（中）を付けると場所になります。<b>书在桌子上</b>、房间里。',
        '<b>去</b> + 場所 + 動詞は、起きる順番どおりです。まず行って、それからする。<b>我们去商店买东西</b>。'
      ] },
      ko: { h: '장소: 동사 앞에', p: [
        '<b>在</b> + 장소는 "~에 있다". <b>妈妈在家</b>.',
        '어떤 일을 하는 장소는 동사 앞에 와요. 한국어와 같은 감각이에요. <b>我在学校学习汉语</b>. 我学习汉语在学校라고 하지 않아요.',
        '사물 뒤에 <b>上</b>(위)이나 <b>里</b>(안)를 붙이면 장소가 돼요. <b>书在桌子上</b>, 房间里.',
        '<b>去</b> + 장소 + 동사는 일어나는 순서 그대로예요. 먼저 가고, 그다음 해요. <b>我们去商店买东西</b>.'
      ] }
    },
    {
      pats: [12, 16, 13, 14, 15],
      en: { h: 'Want to, can, may', p: [
        '<b>想</b> + verb is "would like to", a wish: <b>我想去中国</b>. <b>要</b> is firmer: + noun it means "want" (<b>我要一杯茶</b>), + verb "going to" or "need to".',
        'English "can" is three words in Chinese. <b>会</b>: a skill you have learned (<b>他会说汉语</b>). <b>能</b>: you are able to, or it is possible (<b>明天你能来吗？</b>). <b>可以</b>: you are allowed to (<b>我可以坐这儿吗？</b>).',
        'To say you don\'t want to, use <b>不想</b>; 不要 usually means "don\'t!".'
      ] },
      fr: { h: 'Vouloir, savoir, pouvoir', p: [
        '<b>想</b> + verbe veut dire « aimerais », un souhait : <b>我想去中国</b>. <b>要</b> est plus ferme : + nom, « vouloir » (<b>我要一杯茶</b>) ; + verbe, « aller » ou « devoir ».',
        'Le « pouvoir » français se dit de trois façons. <b>会</b> : une compétence apprise, comme « savoir » (<b>他会说汉语</b>). <b>能</b> : être en mesure, ou c\'est possible (<b>明天你能来吗？</b>). <b>可以</b> : avoir le droit (<b>我可以坐这儿吗？</b>).',
        'Pour dire que vous ne voulez pas, employez <b>不想</b> ; 不要 veut le plus souvent dire « ne … pas ! ».'
      ] },
      ja: { h: '〜したい・できる・してもいい', p: [
        '<b>想</b> + 動詞は「〜したい」という願い。<b>我想去中国</b>。<b>要</b> はもっと強く、+ 名詞で「〜がほしい」（<b>我要一杯茶</b>）、+ 動詞で「〜するつもり・〜しなければ」。',
        '「できる」は中国語で3つに分かれます。<b>会</b>：習って身につけた技能（<b>他会说汉语</b>）。<b>能</b>：能力や状況的に可能（<b>明天你能来吗？</b>）。<b>可以</b>：許可（<b>我可以坐这儿吗？</b>）。',
        '「〜したくない」は <b>不想</b> を使います。不要 はふつう「〜しないで」の意味になります。'
      ] },
      ko: { h: '하고 싶다, 할 수 있다, 해도 된다', p: [
        '<b>想</b> + 동사는 "~하고 싶다"는 바람이에요. <b>我想去中国</b>. <b>要</b>는 더 강해서 + 명사는 "원하다"(<b>我要一杯茶</b>), + 동사는 "~할 거다, ~해야 한다".',
        '"할 수 있다"는 중국어에서 셋으로 나뉘어요. <b>会</b>: 배워서 익힌 능력(<b>他会说汉语</b>). <b>能</b>: 능력이나 상황상 가능(<b>明天你能来吗？</b>). <b>可以</b>: 허락(<b>我可以坐这儿吗？</b>).',
        '"하기 싫다"는 <b>不想</b>을 써요. 不要는 보통 "하지 마"라는 뜻이 돼요.'
      ] }
    },
    {
      pats: [27, 28, 29, 30, 47, 46],
      en: { h: 'Counting things: measure words', p: [
        'Between a number and a noun, Chinese always puts a measure word: number + measure word + noun. <b>三个朋友</b>, never 三朋友.',
        '<b>个</b> is the general one, and works with many nouns when you are unsure. Others go with kinds of things: <b>本</b> for books, <b>件</b> for clothes and matters.',
        '"Two" before a measure word is <b>两</b>, not 二: <b>两个弟弟</b>. 二 is for counting and in longer numbers: 十二.',
        '<b>这</b> (this) and <b>那</b> (that) also take a measure word before a noun: <b>这个苹果</b>, 那本书. In speech, money is counted in <b>块</b>: <b>三块钱</b>.'
      ] },
      fr: { h: 'Compter : les spécificatifs', p: [
        'Entre un nombre et un nom, le chinois met toujours un spécificatif : nombre + spécificatif + nom. <b>三个朋友</b>, jamais 三朋友.',
        '<b>个</b> est le plus général, et convient à beaucoup de noms quand on hésite. Les autres vont avec des types d\'objets : <b>本</b> pour les livres, <b>件</b> pour les vêtements et les affaires.',
        '« Deux » devant un spécificatif se dit <b>两</b>, pas 二 : <b>两个弟弟</b>. 二 sert à compter et dans les nombres plus longs : 十二.',
        '<b>这</b> (ce) et <b>那</b> (ce … là) prennent aussi un spécificatif devant un nom : <b>这个苹果</b>, 那本书. À l\'oral, l\'argent se compte en <b>块</b> : <b>三块钱</b>.'
      ] },
      ja: { h: '数え方：量詞', p: [
        '数と名詞の間には必ず量詞が入ります。数 + 量詞 + 名詞。<b>三个朋友</b>。三朋友 とは言いません。日本語の「三人」「三冊」と似た考え方です。',
        '<b>个</b> はいちばん広く使え、迷ったときも多くの名詞に使えます。ほかは物の種類で決まります。<b>本</b> は本、<b>件</b> は服や用事。',
        '量詞の前の「2」は 二 ではなく <b>两</b>。<b>两个弟弟</b>。二 は数を数えるときや、十二 のような長い数に使います。',
        '<b>这</b>（この）と <b>那</b>（あの）も名詞の前では量詞を付けます。<b>这个苹果</b>、那本书。話し言葉ではお金を <b>块</b> で数えます。<b>三块钱</b>。'
      ] },
      ko: { h: '세기: 양사', p: [
        '수와 명사 사이에는 꼭 양사가 들어가요. 수 + 양사 + 명사. <b>三个朋友</b>. 三朋友라고 하지 않아요. 한국어의 "세 명", "세 권"과 비슷해요.',
        '<b>个</b>는 가장 두루 쓰이고, 헷갈릴 때도 많은 명사에 쓸 수 있어요. 나머지는 물건 종류에 따라 정해져요. <b>本</b>은 책, <b>件</b>은 옷과 일.',
        '양사 앞의 "둘"은 二가 아니라 <b>两</b>이에요. <b>两个弟弟</b>. 二는 숫자를 셀 때나 十二 같은 긴 수에 써요.',
        '<b>这</b>(이)와 <b>那</b>(저)도 명사 앞에서는 양사를 붙여요. <b>这个苹果</b>, 那本书. 말할 때 돈은 <b>块</b>로 세요. <b>三块钱</b>.'
      ] }
    },
    {
      pats: [39, 37, 38],
      en: { h: 'Time, dates and age', p: [
        'Time words go near the start, before the verb: 我明天去, not 我去明天.',
        'Chinese goes from big to small: year 年, month 月, day 号, then the hour 点 and minutes 分. <b>今天几月几号？</b> <b>现在几点？</b>',
        'Age is number + <b>岁</b>, with no verb needed: 我二十岁. <b>你女儿几岁了？</b> asks a child\'s age.'
      ] },
      fr: { h: 'L\'heure, la date et l\'âge', p: [
        'Les mots de temps se placent au début, avant le verbe : 我明天去, pas 我去明天.',
        'Le chinois va du plus grand au plus petit : année 年, mois 月, jour 号, puis l\'heure 点 et les minutes 分. <b>今天几月几号？</b> <b>现在几点？</b>',
        'L\'âge se dit nombre + <b>岁</b>, sans verbe : 我二十岁. <b>你女儿几岁了？</b> demande l\'âge d\'un enfant.'
      ] },
      ja: { h: '時間・日付・年齢', p: [
        '時を表す言葉は文の前のほう、動詞の前に置きます。我明天去 と言い、我去明天 とは言いません。',
        '中国語は大きい単位から小さい単位へ。年 年、月 月、日 号、それから時 点、分 分。日本語と同じ順です。<b>今天几月几号？</b> <b>现在几点？</b>',
        '年齢は数 + <b>岁</b>。動詞はいりません。我二十岁。<b>你女儿几岁了？</b> は子どもの年を聞く言い方です。'
      ] },
      ko: { h: '시간, 날짜, 나이', p: [
        '시간을 나타내는 말은 문장 앞쪽, 동사 앞에 와요. 我明天去라고 하지, 我去明天이라고 하지 않아요.',
        '중국어는 큰 단위에서 작은 단위로 가요. 연 年, 월 月, 일 号, 그다음 시 点, 분 分. 한국어와 같은 순서예요. <b>今天几月几号？</b> <b>现在几点？</b>',
        '나이는 수 + <b>岁</b>이고 동사가 필요 없어요. 我二十岁. <b>你女儿几岁了？</b>는 아이 나이를 묻는 말이에요.'
      ] }
    },
    {
      pats: [11, 33, 40],
      en: { h: 'Done, happening now, again', p: [
        'Verb + <b>了</b> says the action is done: <b>我买了一本书</b>. It is not a past tense: a past habit, for example, usually has no 了.',
        '<b>正在</b> + verb (often with <b>呢</b> at the end) says it is happening right now: <b>他正在睡觉呢</b>.',
        '<b>再</b> means "again" for something that has not happened yet: <b>明天再来吧</b>.'
      ] },
      fr: { h: 'Fini, en cours, encore', p: [
        'Verbe + <b>了</b> dit que l\'action est accomplie : <b>我买了一本书</b>. Ce n\'est pas un passé : une habitude passée, par exemple, se dit en général sans 了.',
        '<b>正在</b> + verbe (souvent avec <b>呢</b> à la fin) dit que l\'action est en cours : <b>他正在睡觉呢</b>.',
        '<b>再</b> veut dire « encore, de nouveau » pour ce qui n\'a pas encore eu lieu : <b>明天再来吧</b>.'
      ] },
      ja: { h: '完了・進行中・もう一度', p: [
        '動詞 + <b>了</b> は動作が終わったことを表します。<b>我买了一本书</b>。過去形ではないので、昔の習慣などは 了 を付けずに言うことが多いです。',
        '<b>正在</b> + 動詞（文末に <b>呢</b> を付けることも多い）は、今まさにしているところ。<b>他正在睡觉呢</b>。',
        '<b>再</b> は、まだ起きていないことについての「また・もう一度」。<b>明天再来吧</b>。'
      ] },
      ko: { h: '끝났다, 하는 중이다, 다시', p: [
        '동사 + <b>了</b>는 동작이 끝났다는 뜻이에요. <b>我买了一本书</b>. 과거형이 아니라서, 예전의 습관 같은 건 了 없이 말할 때가 많아요.',
        '<b>正在</b> + 동사(문장 끝에 <b>呢</b>를 붙이는 경우가 많아요)는 지금 하는 중이라는 뜻이에요. <b>他正在睡觉呢</b>.',
        '<b>再</b>는 아직 일어나지 않은 일에 대한 "다시, 또". <b>明天再来吧</b>.'
      ] }
    },
    {
      pats: [24, 25, 26],
      en: { h: 'And, also, all', p: [
        '<b>和</b> joins nouns: <b>我和妹妹</b>. It does not join two sentences the way "and" does in English.',
        '<b>也</b> (also) and <b>都</b> (all) always go right before the verb, never at the start: <b>他也是学生</b>, not 也他是学生.',
        'When you need both, 也 comes first: 我们也都是学生.'
      ] },
      fr: { h: 'Et, aussi, tous', p: [
        '<b>和</b> relie des noms : <b>我和妹妹</b>. Il ne relie pas deux phrases comme le « et » français.',
        '<b>也</b> (aussi) et <b>都</b> (tous) se placent toujours juste avant le verbe, jamais en tête : <b>他也是学生</b>, pas 也他是学生.',
        'Avec les deux, 也 vient en premier : 我们也都是学生.'
      ] },
      ja: { h: 'と・も・みんな', p: [
        '<b>和</b> は名詞と名詞をつなぎます。<b>我和妹妹</b>。文と文をつなぐことはできません。',
        '<b>也</b>（〜も）と <b>都</b>（みんな）は必ず動詞のすぐ前に置き、文の頭には来ません。<b>他也是学生</b>。也他是学生 とは言いません。',
        '両方使うときは 也 が先です。我们也都是学生。'
      ] },
      ko: { h: '그리고, ~도, 모두', p: [
        '<b>和</b>는 명사와 명사를 이어요. <b>我和妹妹</b>. 문장과 문장을 잇지는 못해요.',
        '<b>也</b>(~도)와 <b>都</b>(모두)는 언제나 동사 바로 앞에 오고, 문장 맨 앞에는 오지 않아요. <b>他也是学生</b>. 也他是学生이라고 하지 않아요.',
        '둘 다 쓸 때는 也가 먼저예요. 我们也都是学生.'
      ] }
    },
    {
      pats: [31, 36, 35],
      en: { h: 'So, a bit, a little more', p: [
        '<b>太</b> + adjective + <b>了</b> means "so …!" or "too …": <b>这个菜太好吃了！</b>',
        '<b>有点儿</b> goes before the adjective and usually means something is a bit too much, a small complaint: <b>今天有点儿冷</b>.',
        '<b>一点儿</b> goes after the adjective and means "a little more …", often in a request: <b>能便宜一点儿吗？</b> Same words, different place, different meaning.'
      ] },
      fr: { h: 'Trop, un peu, un peu plus', p: [
        '<b>太</b> + adjectif + <b>了</b> veut dire « si … ! » ou « trop … » : <b>这个菜太好吃了！</b>',
        '<b>有点儿</b> se met avant l\'adjectif et signale en général un petit défaut : <b>今天有点儿冷</b>.',
        '<b>一点儿</b> se met après l\'adjectif et veut dire « un peu plus … », souvent dans une demande : <b>能便宜一点儿吗？</b> Mêmes mots, autre place, autre sens.'
      ] },
      ja: { h: 'すごく・ちょっと・もう少し', p: [
        '<b>太</b> + 形容詞 + <b>了</b> は「すごく〜！」「〜すぎる」。<b>这个菜太好吃了！</b>',
        '<b>有点儿</b> は形容詞の前に置き、ふつう「ちょっと〜で困る」という不満を表します。<b>今天有点儿冷</b>。',
        '<b>一点儿</b> は形容詞の後ろに置き、「もう少し〜」。お願いによく使います。<b>能便宜一点儿吗？</b> 同じような言葉でも、位置が違えば意味も違います。'
      ] },
      ko: { h: '너무, 좀, 조금 더', p: [
        '<b>太</b> + 형용사 + <b>了</b>는 "너무 ~하다!", "지나치게 ~하다". <b>这个菜太好吃了！</b>',
        '<b>有点儿</b>은 형용사 앞에 오고, 보통 "좀 ~해서 별로"라는 불만이에요. <b>今天有点儿冷</b>.',
        '<b>一点儿</b>은 형용사 뒤에 오고 "조금 더 ~하게"라는 뜻으로, 부탁할 때 많이 써요. <b>能便宜一点儿吗？</b> 비슷한 말이라도 자리가 다르면 뜻도 달라요.'
      ] }
    },
    {
      pats: [43, 32, 34],
      en: { h: 'Asking, suggesting, doing for someone', p: [
        '<b>请</b> + verb is a polite "please …": <b>请坐</b>.',
        '<b>吧</b> at the end turns a sentence into a suggestion, "let\'s …": <b>我们去吃饭吧</b>.',
        '<b>给</b> + person + verb says who you do it to or for, and comes before the verb: <b>我给妈妈打电话</b>.'
      ] },
      fr: { h: 'Demander, proposer, faire pour quelqu\'un', p: [
        '<b>请</b> + verbe est un « s\'il vous plaît » poli : <b>请坐</b>.',
        '<b>吧</b> en fin de phrase en fait une proposition, « allons … » : <b>我们去吃饭吧</b>.',
        '<b>给</b> + personne + verbe dit à qui ou pour qui l\'on fait quelque chose, avant le verbe : <b>我给妈妈打电话</b>.'
      ] },
      ja: { h: 'お願い・提案・だれかに〜する', p: [
        '<b>请</b> + 動詞は丁寧な「どうぞ〜してください」。<b>请坐</b>。',
        '文末の <b>吧</b> で「〜しよう」という提案になります。<b>我们去吃饭吧</b>。',
        '<b>给</b> + 人 + 動詞は「〜に・〜のために…する」。動詞の前に置きます。<b>我给妈妈打电话</b>。'
      ] },
      ko: { h: '부탁, 제안, 누구에게 해 주기', p: [
        '<b>请</b> + 동사는 공손한 "~하세요". <b>请坐</b>.',
        '문장 끝의 <b>吧</b>는 "~하자"는 제안이 돼요. <b>我们去吃饭吧</b>.',
        '<b>给</b> + 사람 + 동사는 "~에게, ~를 위해 하다"이고 동사 앞에 와요. <b>我给妈妈打电话</b>.'
      ] }
    }
  ]
];
