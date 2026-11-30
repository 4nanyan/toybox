// The "Lesson" tab of the HSK 1 grammar part. Written for this repo.
// Each section: the patterns it covers (pats: card numbers, 1 = the first grammar card of the level, shown with
// their example sentence, pinyin and meaning from the level data) and a title and paragraphs in English
// (<b> only). Every pattern of a part appears in exactly one section.
window.ZH_GRAMMAR_LESSONS = window.ZH_GRAMMAR_LESSONS || {};
window.ZH_GRAMMAR_LESSONS.hsk1 = [
  // Part 1 (48 patterns)
  [
    {
      pats: [44, 1, 6, 8, 7],
      en: { h: 'The basic sentence', p: [
        'Chinese verbs never change: no endings for I, you or she, and no past or future forms. Word order does the work, and it is the same as in English: who, then the verb, then what. <b>我叫王小月</b>, <b>我是学生</b>.',
        '<b>是</b> only links two nouns. Adjectives come straight after the subject, usually with <b>很</b> in front: <b>今天很热</b>, never 今天是热. Here 很 is usually unstressed and does not really mean "very".',
        '<b>有</b> means both "to have" and "there is". Its negative is always <b>没有</b>, never 不有.',
        '<b>的</b> works like "\'s": <b>我的书</b> is "my book". With close family it is often left out: 我妈妈.',
        '---',
        '<b>The order never bends.</b> It is always subject, verb, object, and swapping two words swaps the meaning: <b>我叫他</b> is "I call him", <b>他叫我</b> is "he calls me". There are no endings to show who does what, so the place in the sentence is everything.',
        '::Pattern;;Example;;Meaning',
        '::noun 是 noun;;<b>他是我哥哥</b>;;He is my older brother.',
        '::noun 很 adjective;;<b>这个菜很好吃</b>;;This dish is delicious.',
        '::noun 有 noun;;<b>我有一个哥哥</b>;;I have an older brother.',
        '::place 有 noun;;<b>学校里有一个商店</b>;;There is a shop in the school.',
        '::noun 叫 name;;<b>我叫王小月</b>;;My name is Wang Xiaoyue.',
        '<b>Why 很 is needed.</b> A bare adjective sounds like a comparison: <b>这个大，那个小</b> means "this one is the big one, that one the small one". To simply describe something, put 很 in front and say it lightly; only a stressed 很 really means "very". The negative takes 不 instead, with no 很: <b>今天不热</b> (it is not hot today).',
        '<b>"There is" starts with the place.</b> To say what is somewhere, the place comes first, then 有: <b>桌子上有一本书</b> (there is a book on the table). 有一本书在桌子上 is not the natural way to say it.',
        '<b>When 的 drops.</b> Before family, close friends and groups you belong to, 的 is usually left out: <b>我妈妈</b>, <b>你哥哥</b>, <b>我朋友</b>, <b>我们学校</b>. Things you own keep it: <b>我的书</b>, <b>老师的电脑</b>. When the noun is already clear, 的 can end the phrase: <b>这本书是我的</b> (this book is mine).',
        '<b>Common mistakes for English speakers</b>',
        '是 before an adjective, because English needs "am": say <b>我很高兴</b> (I am happy), not 我是很高兴.',
        '"Don\'t have" with 不: say <b>我没有哥哥</b>, not 我不有哥哥.',
        'Putting "there is" first: say <b>家里有两个人</b>, not 有两个人在家里.'
      ] }
    },
    {
      pats: [2, 3, 17, 18, 19, 20, 21, 22, 23],
      en: { h: 'Asking questions', p: [
        'The easiest question: put <b>吗</b> at the end of a statement. <b>你是老师。</b> → <b>你是老师吗？</b> The word order stays the same.',
        'With a question word, nothing moves either: the question word sits where the answer will go. <b>你去哪儿？</b> → <b>我去学校。</b> A sentence with a question word never takes 吗.',
        '<b>几</b> asks about small numbers (usually under ten) and needs a measure word: 几个, 几口人. <b>多少</b> asks about any amount, and prices: <b>多少钱？</b>',
        '<b>怎么</b> + verb asks how to do something. <b>怎么样</b> at the end asks what someone thinks, or makes a suggestion. <b>呢</b> after a noun asks "and …?": <b>你呢？</b>',
        '---',
        '::Word;;Asks;;Question;;Answer',
        '::什么;;what;;你叫<b>什么</b>名字？;;我叫王小月。',
        '::谁;;who;;他是<b>谁</b>？;;他是我哥哥。',
        '::哪儿;;where;;你去<b>哪儿</b>？;;我去学校。',
        '::哪 + measure word;;which;;你要<b>哪个</b>？;;我要这个。',
        '::几 + measure word;;how many (small);;你家有<b>几</b>口人？;;我家有四口人。',
        '::多少;;how many, how much;;这个<b>多少</b>钱？;;三块钱。',
        '::怎么 + verb;;how (to do);;你<b>怎么</b>去学校？;;我坐出租车去。',
        '::怎么样;;how is it, how about;;这个菜<b>怎么样</b>？;;很好吃。',
        '<b>The swap trick.</b> Write the answer, then replace the part you want to know with a question word: 他是<b>我哥哥</b> → 他是<b>谁</b>？ 我<b>明天</b>去 → 你<b>什么时候</b>去？ Nothing else changes.',
        '<b>几 or 多少?</b> Use 几 when you expect a small number, and for dates, the time and a child\'s age: 几月几号, 几点, 几岁. Use 多少 for larger or unknown amounts and for prices; it can drop the measure word: 你们学校有多少学生？',
        '<b>Saying yes and no.</b> Chinese has no single "yes". Answer with the verb of the question: 你是老师吗？ <b>是。</b> / <b>不是。</b> 你去吗？ <b>去。</b> / <b>不去。</b> 你会说汉语吗？ <b>会。</b> 对 (right) agrees with a statement.',
        '<b>More 呢.</b> A noun with 呢 can also ask where something is: <b>我的书呢？</b> (where is my book?).',
        '<b>Common mistakes for English speakers</b>',
        'Moving the question word to the front: say <b>你叫什么名字？</b>, not 什么你叫名字？; <b>你去哪儿？</b>, not 哪儿你去？',
        'Adding 吗 to a question that already has a question word: say <b>你去哪儿？</b>, not 你去哪儿吗？',
        'Answering every question with 是: to 你喜欢吗？ answer <b>喜欢</b>, not 是.'
      ] }
    },
    {
      pats: [4, 5, 41, 42],
      en: { h: 'Saying no: 不 and 没', p: [
        '<b>不</b> says no to habits, the present, the future and what you want: <b>我不喝茶</b> (I don\'t drink tea).',
        '<b>没</b> says something did not happen: <b>我昨天没去学校</b>. It is also the only negative of 有: <b>没有</b>. A sentence with 没 drops 了: 我没去, not 我没去了.',
        '<b>还没</b> + verb means "not yet": <b>我还没吃饭</b>. <b>不要</b> + verb tells someone not to do something: <b>不要在这儿说话</b>.',
        'Listen for the tone: 不 is bù, but before a 4th tone it becomes bú: 不是 bú shì, 不要 bú yào.',
        '---',
        '::;;不;;没 / 没有',
        '::Time;;habits, now, the future, what you will do;;what did not happen, or not yet',
        '::Example;;<b>我不去</b> (I am not going, I won\'t go);;<b>我没去</b> (I didn\'t go)',
        '::With 有;;never: 不有;;always: <b>没有</b>',
        '::With 是;;<b>不是</b>;;never: 没是',
        '::With adjectives;;<b>不冷</b>, <b>不好</b>;;not used at this level',
        '::With 会, 想, 能, 可以;;<b>不会</b>, <b>不想</b>, <b>不能</b>;;not used at this level',
        '<b>Why 了 goes away.</b> 了 says something happened; 没 says it did not. The two cannot meet, so the negative of <b>我去了</b> is simply <b>我没去</b>. The same goes for questions: 你吃饭了吗？ <b>吃了。</b> / <b>没吃。</b> / <b>还没吃呢。</b>',
        '<b>不 … 了 is something else.</b> With 不, a final 了 means "no longer", a change of plan: <b>我不去了</b> (I\'m not going after all).',
        '<b>没 and 没有</b> mean the same before a verb: 我没去 = 我没有去. Alone, as a short answer, say <b>没有</b>: 你去了吗？ <b>没有。</b>',
        '::不 before …;;Pinyin;;Examples',
        '::a 4th tone;;bú;;不是 bú shì, 不去 bú qù, 不对 bú duì, 不客气 bú kèqi',
        '::a 1st, 2nd or 3rd tone;;bù;;不喝 bù hē, 不来 bù lái, 不好 bù hǎo',
        '<b>Common mistakes for English speakers</b>',
        'Using 不 for the past because English says "didn\'t": for yesterday, say <b>我昨天没去</b>, not 我昨天不去.',
        'Keeping 了 in a negative: say <b>我没买</b>, not 我没买了.',
        'Reading 不 always as bù: 不是 is <b>bú shì</b>.'
      ] }
    },
    {
      pats: [9, 10, 45, 48],
      en: { h: 'Where: place before the verb', p: [
        '<b>在</b> + place says where someone or something is: <b>妈妈在家</b>.',
        'Where you do something comes before the verb, not after it as in English: <b>我在学校学习汉语</b>, not 我学习汉语在学校.',
        'A thing becomes a place with <b>上</b> (on) or <b>里</b> (in) after it: <b>书在桌子上</b>, 房间里.',
        '<b>去</b> + place + verb follows the order things happen: first you go, then you do. <b>我们去商店买东西</b>.',
        '---',
        '<b>The full order.</b> Who, when, where, then the action: <b>我明天在家看书</b> (I will read at home tomorrow). Time comes before place, and both come before the verb.',
        '::Who;;When;;Where;;Action',
        '::我;;明天;;在家;;看书',
        '::他;;下午;;在学校;;学习汉语',
        '::我们;;星期六;;去商店;;买东西',
        '<b>在 or 有?</b> Use 在 when you already know the thing and ask where it is: <b>我的书在桌子上</b> (my book is on the table). Use place + 有 to say that something is there: <b>桌子上有一本书</b> (there is a book on the table).',
        '<b>When to add 上 or 里.</b> Things need 上 or 里 to become places: 桌子上, 杯子里, 房间里. Countries, cities and places that already are places do not: <b>在中国</b>, <b>在北京</b>, <b>在学校</b>, not 在中国里.',
        '<b>No extra word after 去 and 来.</b> They take the place directly: <b>我去北京</b>, <b>你来我家吧</b>. Do not add 在 or a word for "to".',
        '<b>Here and there:</b> 这儿 (here), 那儿 (there), 哪儿 (where). <b>你的书在这儿</b>.',
        '<b>Common mistakes for English speakers</b>',
        'Place at the end: say <b>我在学校学习汉语</b>, not 我学习汉语在学校.',
        'A word for "to": say <b>我去学校</b>, not 我去在学校.',
        '"In" before the noun: "in the room" is <b>在房间里</b>; 里 comes after.'
      ] }
    },
    {
      pats: [12, 16, 13, 14, 15],
      en: { h: 'Want to, can, may', p: [
        '<b>想</b> + verb is "would like to", a wish: <b>我想去中国</b>. <b>要</b> is firmer: + noun it means "want" (<b>我要一杯茶</b>), + verb "going to" or "need to".',
        'English "can" is three words in Chinese. <b>会</b>: a skill you have learned (<b>他会说汉语</b>). <b>能</b>: you are able to, or it is possible (<b>明天你能来吗？</b>). <b>可以</b>: you are allowed to (<b>我可以坐这儿吗？</b>).',
        'To say you don\'t want to, use <b>不想</b>; 不要 usually means "don\'t!".',
        '---',
        '::Word;;Meaning;;Negative;;Example',
        '::想;;would like to, a wish;;不想 (don\'t feel like it);;<b>我想喝茶</b>',
        '::要;;want (+ noun); going to, need to (+ verb);;不想 (don\'t want); 不要 = don\'t!;;<b>我要去商店</b>',
        '::会;;know how to (a learned skill);;不会;;<b>我会做饭</b>',
        '::能;;be able to, it is possible;;不能 (can\'t, also "not allowed");;<b>我今天不能去</b>',
        '::可以;;may, be allowed to;;不可以 / 不能;;<b>这儿可以坐吗？</b>',
        '<b>Where they go.</b> These words come right before the verb, after time and before place: <b>我明天想在家看书</b> (tomorrow I\'d like to read at home).',
        '<b>Short answers.</b> Answer with the word itself: 你会说汉语吗？ <b>会。</b> / <b>不会。</b> 我可以坐这儿吗？ <b>可以。</b>',
        '<b>想 + person</b> means "to miss": <b>我想妈妈</b> (I miss Mom).',
        '<b>会 can also predict:</b> <b>明天会下雨</b> (it will rain tomorrow).',
        '<b>Common mistakes for English speakers</b>',
        'Using 会 for every "can": "Can you come tomorrow?" is about being free, so <b>明天你能来吗？</b>; "Can I sit here?" asks permission, so <b>我可以坐这儿吗？</b>',
        '想 with a noun alone: "I want a tea" is <b>我要一杯茶</b> or <b>我想喝一杯茶</b>, not 我想一杯茶.',
        '"I don\'t want to" as 不要: that sounds like "don\'t!". Say <b>我不想去</b>.'
      ] }
    },
    {
      pats: [27, 28, 29, 30, 47, 46],
      en: { h: 'Counting things: measure words', p: [
        'Between a number and a noun, Chinese always puts a measure word: number + measure word + noun. <b>三个朋友</b>, never 三朋友.',
        '<b>个</b> is the general one, and works with many nouns when you are unsure. Others go with kinds of things: <b>本</b> for books, <b>件</b> for clothes and matters.',
        '"Two" before a measure word is <b>两</b>, not 二: <b>两个弟弟</b>. 二 is for counting and in longer numbers: 十二.',
        '<b>这</b> (this) and <b>那</b> (that) also take a measure word before a noun: <b>这个苹果</b>, 那本书. In speech, money is counted in <b>块</b>: <b>三块钱</b>.',
        '---',
        '::Measure word;;Used for;;Example',
        '::个 gè;;people and most things; the safe choice;;一个人, 三个苹果',
        '::本 běn;;books, notebooks;;两本书',
        '::件 jiàn;;clothes for the upper body, matters;;一件衣服, 一件事',
        '::块 kuài;;money (yuan), pieces;;三块钱',
        '::口 kǒu;;people in a household;;我家有四口人',
        '::杯 bēi;;a cup or glass of a drink;;一杯茶, 两杯水',
        '::些 xiē;;some, an unknown amount;;这些书, 一些水果',
        '<b>The order.</b> 这 / 那 / 哪 + number + measure word + noun: <b>这三个苹果</b> (these three apples), <b>那两本书</b>, <b>哪个</b>? With one thing, the 一 is usually dropped: 这个 is more common than 这一个.',
        '<b>No measure word when 这 stands alone.</b> <b>这是我的书</b> (this is my book): 这 is the subject, not a word before a noun.',
        '<b>两 or 二?</b> 两 before a measure word and for 2 o\'clock: 两个, 两本, 两点. 二 when counting, in dates and inside longer numbers: 一、二、三, 二月, 十二个, 二十二个.',
        '<b>Money.</b> Speech uses 块, written prices use 元: 三块钱 = ¥3. 钱 can be left out: <b>三块</b>. The tenth of a yuan is 毛 in speech.',
        '<b>The tone of 一</b> changes with the next syllable: <b>yí</b> before a 4th tone (一个 yí ge, 一件 yí jiàn), <b>yì</b> before the other tones (一本 yì běn, 一杯 yì bēi, 一年 yì nián), and <b>yī</b> alone, in counting and in numbers (十一 shíyī).',
        '<b>Common mistakes for English speakers</b>',
        'No measure word, as in English: say <b>三个朋友</b>, not 三朋友; <b>这本书</b>, not 这书 in careful speech.',
        '二 before a measure word: say <b>两个人</b>, not 二个人.',
        '"A tea", "two coffees": drinks need 杯: <b>一杯茶</b>, <b>两杯水</b>.'
      ] }
    },
    {
      pats: [39, 37, 38],
      en: { h: 'Time, dates and age', p: [
        'Time words go near the start, before the verb: 我明天去, not 我去明天.',
        'Chinese goes from big to small: year 年, month 月, day 号, then the hour 点 and minutes 分. <b>今天几月几号？</b> <b>现在几点？</b>',
        'Age is number + <b>岁</b>, with no verb needed: 我二十岁. <b>你女儿几岁了？</b> asks a child\'s age.',
        '---',
        '::Unit;;Word;;Example;;Question',
        '::year;;年;;二〇二五年 (read digit by digit);;哪年？',
        '::month;;月;;一月 … 十二月;;几月？',
        '::day;;号 (spoken), 日 (written);;五号;;几号？',
        '::weekday;;星期 + number;;星期一 … 星期六, 星期天;;星期几？',
        '::hour;;点;;八点, 两点;;几点？',
        '::minute;;分;;八点十分, 八点半;;几点几分？',
        '<b>Big to small, always.</b> A full date and time reads <b>二〇二五年三月五号星期三上午九点十分</b>: year, month, day, weekday, part of the day, hour, minute. Weekdays are just numbers: Monday is 星期一, Saturday 星期六, and Sunday 星期天 (or 星期日).',
        '<b>Time before the verb.</b> A time word goes right after the subject or at the very start, never after the verb: <b>我明天去北京</b> or <b>明天我去北京</b>. With several, the bigger comes first: 明天上午九点.',
        '<b>Age needs no verb.</b> <b>我二十岁</b>. The negative uses 不是: 我不是二十岁. 几岁 is for children; for adults, ask <b>你多大了？</b>. The 了 in 我二十岁了 means "I have turned twenty".',
        '<b>Common mistakes for English speakers</b>',
        'Time at the end: say <b>我明天去</b>, not 我去明天; <b>我晚上看书</b>, not 我看书晚上.',
        'Day before month: 5 March is <b>三月五号</b>, never 五号三月.',
        '二 for two o\'clock: say <b>两点</b>, not 二点.'
      ] }
    },
    {
      pats: [11, 33, 40],
      en: { h: 'Done, happening now, again', p: [
        'Verb + <b>了</b> says the action is done: <b>我买了一本书</b>. It is not a past tense: a past habit, for example, usually has no 了.',
        '<b>正在</b> + verb (often with <b>呢</b> at the end) says it is happening right now: <b>他正在睡觉呢</b>.',
        '<b>再</b> means "again" for something that has not happened yet: <b>明天再来吧</b>.',
        '---',
        '<b>Two places for 了.</b> Right after the verb, it says an action is completed. At the end of the sentence, it says something has changed, a new situation.',
        '::Where;;What it says;;Example',
        '::verb + 了;;the action is done;;<b>我喝了一杯茶</b> (I drank a cup of tea)',
        '::end of sentence;;a change, something new;;<b>下雨了</b> (it has started raining)',
        '::end of sentence;;a change of state;;<b>我二十岁了</b> (I\'m twenty now)',
        '::不 … 了;;no longer;;<b>我不去了</b> (I\'m not going after all)',
        '<b>Give the object some weight.</b> 我买了书 sounds unfinished, as if more is coming. Add a number or a description (<b>我买了一本书</b>), or move 了 to the end (<b>我买书了</b>, I\'ve bought books).',
        '<b>The negative drops 了.</b> 了 says it happened, 没 says it did not, so they never meet: <b>我没去</b>, not 我没去了. "Not yet" is <b>还没 … 呢</b>: 我还没吃饭呢.',
        '<b>了 is not a past tense.</b> Past habits and past states take no 了: <b>我以前在北京工作</b> (I used to work in Beijing), <b>昨天很冷</b> (it was cold yesterday). Verbs like 是, 在, 喜欢 and 想 do not take a completion 了 either.',
        '<b>In progress.</b> 正在, 在 or a final 呢 can each show it alone: <b>他在看书</b>, <b>他看书呢</b>. The negative is 没在: 他没在看书. States like 是 or 有 never take 正在.',
        '<b>再 has a second job:</b> "then, first … then": <b>吃了饭再去</b> (go after eating). 再见 is literally "see again".',
        '<b>Common mistakes for English speakers</b>',
        'Adding 了 to every past sentence: say <b>我昨天很忙</b>, not 我昨天很忙了 (that would mean "I have become busy").',
        'Keeping 了 in a negative: say <b>我没买</b>, not 我没买了.',
        'Using 正在 with "is" or "have": say <b>他是老师</b>, not 他正在是老师.'
      ] }
    },
    {
      pats: [24, 25, 26],
      en: { h: 'And, also, all', p: [
        '<b>和</b> joins nouns: <b>我和妹妹</b>. It does not join two sentences the way "and" does in English.',
        '<b>也</b> (also) and <b>都</b> (all) always go right before the verb, never at the start: <b>他也是学生</b>, not 也他是学生.',
        'When you need both, 也 comes first: 我们也都是学生.',
        '---',
        '<b>和 is for nouns only.</b> It cannot join two verbs, two adjectives or two sentences. "I sing and dance" is not 我唱歌和跳舞; two sentences simply follow each other with a comma: <b>我是学生，他是老师</b>.',
        '<b>都 looks back.</b> It sums up the people or things named before it, so they come first: <b>我和妹妹都喜欢猫</b> (my sister and I both like cats), <b>这些书都很好</b>.',
        '<b>Negatives: the order matters.</b>',
        '::Order;;Meaning;;Example',
        '::也不;;not … either;;<b>我也不去</b> (I\'m not going either)',
        '::都不;;none of them;;<b>我们都不去</b> (none of us is going)',
        '::不都;;not all of them;;<b>我们不都是学生</b> (not all of us are students)',
        '::也都;;all of them, too;;<b>他们也都是老师</b> (they are all teachers too)',
        '<b>"Me too"</b> is 也 + the verb: <b>我也是</b>, <b>我也喜欢</b>. 也 never stands alone.',
        '<b>Common mistakes for English speakers</b>',
        '"Too" at the end: say <b>他也是学生</b>, not 他是学生也.',
        '"All" before the subject: say <b>我们都是中国人</b>, not 都我们是中国人.',
        '和 between verbs or sentences: say <b>我喝茶，也喝咖啡</b> (I drink tea, and coffee too), not 我喝茶和喝咖啡.'
      ] }
    },
    {
      pats: [31, 36, 35],
      en: { h: 'So, a bit, a little more', p: [
        '<b>太</b> + adjective + <b>了</b> means "so …!" or "too …": <b>这个菜太好吃了！</b>',
        '<b>有点儿</b> goes before the adjective and usually means something is a bit too much, a small complaint: <b>今天有点儿冷</b>.',
        '<b>一点儿</b> goes after the adjective and means "a little more …", often in a request: <b>能便宜一点儿吗？</b> Same words, different place, different meaning.',
        '---',
        '::Word;;Place;;Meaning;;Example',
        '::有点儿;;before the adjective;;a bit (and I don\'t like it);;<b>这个有点儿贵</b> (this is a bit pricey)',
        '::很;;before the adjective;;plain description;;<b>这个很好</b>',
        '::太 … 了;;around the adjective;;so …! / too …;;<b>太贵了</b> (way too expensive)',
        '::不太;;before the adjective;;not very, a gentle no;;<b>不太好</b> (not great)',
        '::一点儿;;after an adjective;;a little more;;<b>快一点儿</b> (a bit faster)',
        '::一点儿;;before a noun;;a little, some;;<b>喝一点儿水</b> (drink some water)',
        '<b>太 can be happy too.</b> <b>太好了！</b> means "great!", and <b>谢谢，你太好了</b> "thank you, you\'re so kind". Only context tells "so" from "too".',
        '<b>有点儿 is a complaint.</b> 有点儿好 sounds odd; use it with things you would rather not have: 有点儿冷, 有点儿贵, 有点儿远.',
        '<b>一 can drop.</b> In quick speech 一点儿 often becomes 点儿: <b>便宜点儿吧</b>.',
        '<b>Common mistakes for English speakers</b>',
        '"A bit cold" as 一点儿冷: say <b>有点儿冷</b>; 一点儿 never comes before an adjective.',
        '太 without 了 in exclamations: say <b>太好了！</b>, not just 太好.',
        'Asking for "a little more" with 有点儿: "cheaper, please" is <b>便宜一点儿</b>, not 有点儿便宜.'
      ] }
    },
    {
      pats: [43, 32, 34],
      en: { h: 'Asking, suggesting, doing for someone', p: [
        '<b>请</b> + verb is a polite "please …": <b>请坐</b>.',
        '<b>吧</b> at the end turns a sentence into a suggestion, "let\'s …": <b>我们去吃饭吧</b>.',
        '<b>给</b> + person + verb says who you do it to or for, and comes before the verb: <b>我给妈妈打电话</b>.',
        '---',
        '<b>More uses of 请.</b> <b>请问</b> opens a polite question, "excuse me, …": <b>请问，商店在哪儿？</b> With a person after it, 请 means "invite" or "treat": <b>我请你吃饭</b> (I\'ll take you out for a meal, my treat).',
        '<b>Three jobs for 吧.</b>',
        '::Use;;Example;;Meaning',
        '::suggestion;;<b>我们走吧</b>;;Let\'s go.',
        '::soft request;;<b>你坐吧</b>;;Have a seat.',
        '::checking a guess;;<b>你是老师吧？</b>;;You\'re a teacher, right?',
        '<b>吧 or 吗?</b> 吗 asks a real question (你是老师吗？, are you a teacher?). 吧 already expects yes (你是老师吧？, you are, aren\'t you?).',
        '<b>给 is also a verb,</b> "to give": <b>给我一杯水</b> (give me a glass of water), <b>妈妈给了我一本书</b>. As "for", it comes before the main verb: <b>我给你买</b> (I\'ll buy it for you).',
        '<b>Common mistakes for English speakers</b>',
        'The person straight after the verb, as in "I call him": say <b>我给他打电话</b>, never 我打电话他.',
        '"Please" at the end: 请 always comes first, <b>请喝茶</b>.',
        'Using 吧 for a yes-no question: to really ask, use 吗: <b>你去吗？</b>'
      ] }
    }
  ]
];
