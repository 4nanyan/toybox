// The "Lesson" tab of the HSK 5 grammar parts. Written for this repo.
// Each section: the patterns it covers (pats: card numbers, 1 = the first grammar card of the level, shown with
// their example sentence, pinyin and meaning from the level data) and a title and paragraphs in English
// (<b> only). Every pattern of a part appears in exactly one section.
window.ZH_GRAMMAR_LESSONS = window.ZH_GRAMMAR_LESSONS || {};
window.ZH_GRAMMAR_LESSONS.hsk5 = [
  // Part 1 (30 patterns)
  [
    {
      pats: [1, 2, 30],
      en: { h: 'Choosing between two: 宁可…也不…, 与其…不如…, A 不如 B', p: [
        '<b>宁可 A，也不 B</b> says you would rather put up with A than do B: <b>我宁可走路去，也不坐他的车</b> (I\'d rather walk than ride in his car). The option you choose comes first, and it is usually the harder one.',
        '<b>与其 A，不如 B</b> weighs two options and picks the second: <b>与其在家等，不如出去找</b> (rather than wait at home, better go and look). Here the option you reject comes first.',
        '<b>A 不如 B</b> means "A is not as good as B", or with an adjective after it, "A is not as … as B": <b>坐火车不如坐飞机快</b> (the train isn\'t as fast as flying).',
        '---',
        '::Pattern;;Comes first;;Example',
        '::宁可 A，也不 B;;what you choose;;<b>我宁可饿着，也不吃这个</b> (I\'d rather go hungry than eat this)',
        '::宁可 A，也要 B;;the price you will pay;;<b>我宁可少睡一会儿，也要把报告写完</b> (I\'ll sleep less if I must, but I\'ll finish the report)',
        '::与其 A，不如 B;;what you reject;;<b>与其抱怨，不如想想办法</b> (better to look for a solution than complain)',
        '::A 不如 B (+ adjective);;the weaker one;;<b>我的汉语不如他好</b> (my Chinese isn\'t as good as his)',
        '<b>宁可 has two endings.</b> With 也不 it says what you refuse; with <b>也要</b> it says what you are determined to get, whatever it costs. 宁愿 means the same as 宁可.',
        '<b>与其 … 不如 … gives advice.</b> It is the natural way to say "you\'d do better to": <b>与其花钱买新的，不如把旧的修一修</b>. Never swap the two halves: the thing after 与其 is the one you advise against.',
        '<b>不如 takes a "good" adjective.</b> Say <b>他不如你高</b> (he isn\'t as tall as you), not 他不如你矮. 不如 alone at the end also works: <b>我唱歌不如他</b> (I don\'t sing as well as he does). Compared with 没有, 不如 is a little more formal and always says the first is worse.',
        '<b>Common mistakes for English speakers</b>',
        'Following English word order with 与其: "I\'d rather B than A" is <b>与其 A，不如 B</b>, so the rejected option goes first.',
        'A bare 不 after 宁可: say <b>宁可 … 也不 …</b>; the 也 is needed.',
        'A negative adjective after 不如: say <b>他不如你高</b>, not 他不如你矮.'
      ] }
    },
    {
      pats: [5, 4],
      en: { h: 'So that, so as not to: 以便 and 以免', p: [
        '<b>以便</b> opens the second half of a sentence and says what the first half makes possible: <b>请留下电话，以便我们联系你</b> (please leave your number so that we can contact you).',
        '<b>以免</b> also opens the second half, but names what you want to avoid: <b>出门带把伞，以免被雨淋湿</b> (take an umbrella so you don\'t get wet).',
        'Both belong to written and formal Chinese: notices, emails, instructions. In everyday speech people say <b>好</b> (so that) and <b>免得</b> (so as not to).',
        '---',
        '::Word;;Says;;Spoken equivalent;;Example',
        '::以便;;so that (a goal);;好, 为了;;<b>早点儿出发，以便按时到达</b> (leave early so as to arrive on time)',
        '::以免;;so as not to (a risk);;免得, 省得;;<b>请保存好文件，以免丢失</b> (please keep the file safe so it isn\'t lost)',
        '::为了;;in order to (comes first);;—;;<b>为了按时到达，我们早点儿出发</b>',
        '<b>Position is fixed.</b> 以便 and 以免 stand at the start of the second clause, never at the start of the sentence. If the purpose comes first, use <b>为了</b>: <b>为了联系方便，请留下电话</b>.',
        '<b>The second clause may have its own subject.</b> <b>请写清楚地址，以便快递员找到</b> (write the address clearly so the courier can find it). The first clause is usually an instruction or something done on purpose.',
        '<b>以免 already contains the "not".</b> What follows it is the bad thing itself: 以免迟到 (so as not to be late), not 以免不迟到.',
        '<b>Common mistakes for English speakers</b>',
        'Starting a sentence with 以便: "so that we can contact you, please …" is <b>为了 …</b>, not 以便 ….',
        'Adding a negative after 以免: say <b>以免迟到</b>, not 以免不迟到.',
        'Using 以便 in casual talk: to a friend, <b>你给我发个消息，我好去接你</b> sounds natural.'
      ] }
    },
    {
      pats: [14, 23, 22, 6],
      en: { h: 'Reasons, results and summing up: 之所以…是因为…, 因而, 从而, 总之', p: [
        '<b>之所以 A，是因为 B</b> states the result first and then puts the weight on the reason: <b>我之所以迟到，是因为路上堵车</b> (the reason I was late is that there was a traffic jam).',
        '<b>因而</b> (therefore) introduces a result caused by what came before: <b>雨太大了，比赛因而推迟了</b>. <b>从而</b> (thereby) introduces what an action achieves: <b>他每天锻炼，从而保持了健康</b>.',
        '<b>总之</b> (in short) sums up what has been said: <b>总之，这次旅行非常愉快</b>.',
        '---',
        '::Word;;Links;;Example',
        '::之所以 … 是因为 …;;result, then reason (stressed);;<b>他之所以成功，是因为从不放弃</b> (he succeeded because he never gave up)',
        '::因而;;cause → result;;<b>他没有经验，因而出了不少错</b> (he had no experience and so made quite a few mistakes)',
        '::从而;;action, method → what it achieves;;<b>公司改进了服务，从而吸引了更多顾客</b> (the company improved its service and so drew more customers)',
        '::总之;;everything above → the conclusion;;<b>总之，我们要提前做好准备</b>',
        '<b>因为 … 所以 … turned round.</b> 之所以 is the formal way to give the result first. Both halves are needed: 之所以 … 是因为 …, or less often 之所以 … 是由于 ….',
        '<b>因而 or 从而?</b> 因而 works for any cause, even one nobody chose (weather, bad luck). 从而 follows a deliberate action or a method, and what comes after it is the result reached, usually with the same subject: 雨太大了，从而比赛推迟了 is wrong. Both are written; in speech people say 所以.',
        '<b>Position.</b> 因而 can stand at the start of the clause or after the subject (<b>比赛因而推迟了</b>). 从而 stands at the start of the clause, and its subject is the same as before, so it is not repeated.',
        '<b>总之 closes.</b> It comes at the end of a list or an argument, followed by a comma. It also cuts a discussion short: <b>总之，你别担心</b> (anyway, don\'t worry).',
        '<b>Common mistakes for English speakers</b>',
        '之所以 without 是因为: say <b>我之所以迟到，是因为 …</b>, not 我之所以迟到，因为 ….',
        '从而 after a cause nobody chose: after weather or an accident use <b>因而</b> or 所以.',
        '总之 for "after all": the reason to keep in mind is <b>毕竟</b> (section 6); 总之 sums up.'
      ] }
    },
    {
      pats: [21, 10, 25],
      en: { h: 'If, in case, unless: 假如, 万一, 除非…否则…', p: [
        '<b>假如</b> is a slightly formal "if, supposing", often for an imagined situation: <b>假如你是我，你会怎么做？</b> (if you were me, what would you do?). It works like 如果, with 就 or 会 in the second half.',
        '<b>万一</b> means "if by any chance" and is kept for something unlikely and unwelcome: <b>万一下雨，我们就改天再去</b> (if it happens to rain, we\'ll go another day).',
        '<b>除非 A，否则 B</b> means "unless A, B": A is the only thing that would change the outcome. <b>除非你去，否则我不去</b> (I won\'t go unless you go).',
        '---',
        '::Word;;Used for;;Example',
        '::如果 / 假如;;any condition; 假如 a little formal or imagined;;<b>假如明天不上班，你想做什么？</b> (supposing there were no work tomorrow, what would you do?)',
        '::万一;;an unlikely, unwelcome case;;<b>带上药吧，万一路上不舒服呢</b> (take some medicine, in case you feel unwell on the way)',
        '::除非 A，否则 B;;without A, B happens;;<b>除非有特殊情况，否则会议不会推迟</b> (the meeting won\'t be put off unless something special comes up)',
        '::除非 A，才 B;;only if A, B;;<b>除非你亲自去，他才会同意</b> (he\'ll only agree if you go in person)',
        '<b>万一 expects trouble.</b> It prepares for a risk: <b>多带点儿钱，万一不够呢？</b> (take a bit more money: what if it isn\'t enough?). <b>万一呢？</b> alone means "but what if?".',
        '<b>Two ways to finish 除非.</b> 除非 A，否则（不然）B says what happens without A; 除非 A，才 B says what A makes possible. Both present A as the only way. The 否则 half is usually negative or unwelcome.',
        '<b>要是, 如果, 假如.</b> 要是 is spoken, 如果 is neutral, 假如 is written or imaginative: <b>假如我是一只鸟</b> (if I were a bird). All three can add 的话 at the end of the condition.',
        '<b>Common mistakes for English speakers</b>',
        '万一 for an ordinary "if": "if you\'re free tomorrow, let\'s meet" is <b>如果你明天有空</b>; with 万一, being free would sound like bad luck.',
        'Putting the wrong thing after 除非: the condition that is needed follows it. "I won\'t go unless you go" is <b>除非你去，否则我不去</b>.',
        'Leaving 除非 without a partner: 除非你去，我不去 sounds unfinished; add <b>否则</b>, or say <b>除非你去，我才去</b>.'
      ] }
    },
    {
      pats: [11, 12],
      en: { h: 'Even if, all who: 哪怕…也…, 凡是…都…', p: [
        '<b>哪怕 A，也 B</b> means "even if A, still B", and A is often extreme: <b>哪怕再忙，也要吃早饭</b> (however busy you are, eat breakfast). It is common in speech and a little stronger than 即使.',
        '<b>凡是 A，都 B</b> means "everyone or everything that is A, B, without exception": <b>凡是去过那里的人，都说很美</b> (everyone who has been there says it\'s beautiful).',
        'Both need their partner in the second half: 也 (or 还) after 哪怕, 都 after 凡是.',
        '---',
        '::Pattern;;Says;;Example',
        '::哪怕 A，也 B;;even if (spoken, strong);;<b>哪怕只有一个学生，我也要把课上完</b> (even if only one student comes, I\'ll finish the class)',
        '::即使 A，也 B;;even if (neutral, written);;<b>即使失败了，也没关系</b> (even if it fails, it doesn\'t matter)',
        '::无论 A，都 B;;no matter (A is a question or a choice);;<b>无论多忙，他都坚持锻炼</b> (no matter how busy he is, he keeps exercising)',
        '::凡是 A，都 B;;all A, no exception;;<b>凡是报了名的同学，都可以参加</b> (every student who has signed up can take part)',
        '<b>哪怕 + 再 or 多.</b> The extreme case is often built with 再 or 多 + adjective: <b>哪怕再难</b> (however hard), <b>哪怕多花点儿钱</b> (even if it costs a bit more).',
        '<b>哪怕 can come second.</b> It may follow the main clause: <b>我一定要去，哪怕只待五分钟</b> (I\'m definitely going, even if only for five minutes).',
        '<b>凡是 opens the sentence.</b> It stands before a whole noun phrase (凡是 + description + 的 + noun), and 都 sits before the verb. It sounds a little formal and is typical of rules: <b>凡是迟到的，都不能进去</b> (anyone who is late can\'t go in).',
        '<b>Common mistakes for English speakers</b>',
        '哪怕 without 也: say <b>哪怕很累，我也要去</b>, not 哪怕很累，我要去.',
        '哪怕 for "although": 虽然 is for something that is true; 哪怕 for something that might be: <b>虽然很累，但是很高兴</b> (although I\'m tired, I\'m happy).',
        '凡是 without 都: say <b>凡是 … 的人，都 …</b>; the 都 is required.'
      ] }
    },
    {
      pats: [8, 9, 17, 18],
      en: { h: 'How the speaker sees it: 毕竟, 果然, 难怪, 幸亏', p: [
        'These four adverbs add the speaker\'s view to a fact. <b>毕竟</b> (after all) gives the reason that should settle it: <b>别怪他了，他毕竟还是个孩子</b> (don\'t blame him, he\'s only a child after all).',
        '<b>果然</b> (sure enough) says something happened as predicted: <b>天气预报说有雨，果然下雨了</b>. <b>难怪</b> (no wonder) says a fact now makes sense: <b>原来他生病了，难怪今天没来</b>.',
        '<b>幸亏</b> (luckily) says something good saved you from something bad: <b>幸亏你提醒我，不然我就忘了</b>.',
        '---',
        '::Word;;Means;;Typical shape;;Example',
        '::毕竟;;after all (the key reason);;毕竟 + the reason;;<b>他毕竟刚来，很多事还不熟悉</b> (after all, he\'s only just arrived and doesn\'t know his way around yet)',
        '::果然;;sure enough;;a prediction, then 果然 + result;;<b>我就说他会迟到，他果然迟到了</b> (I said he\'d be late, and sure enough he was)',
        '::难怪;;no wonder;;难怪 + fact, 原来 + reason;;<b>难怪这么冷，原来下雪了</b> (no wonder it\'s so cold: it\'s snowing)',
        '::幸亏;;luckily;;幸亏 + good thing, 不然 + bad thing;;<b>幸亏带了伞，不然就淋湿了</b> (luckily I brought an umbrella, or I\'d have got wet)',
        '<b>毕竟 is an argument.</b> It is used to excuse, explain or calm: the reason after it is something everyone should accept. It goes after the subject or at the start: <b>他毕竟是你哥哥</b> / <b>毕竟他是你哥哥</b>.',
        '<b>果然 needs an expectation.</b> Someone must have said or thought it before. For the opposite, a surprise, use <b>竟然</b>: <b>我以为他会来，他竟然没来</b> (I thought he\'d come, but he didn\'t).',
        '<b>难怪 and 原来 go together.</b> 原来 gives the reason you have just found out, 难怪 the fact it explains; either can come first. 难怪 can stand alone: <b>难怪！</b> (that explains it!).',
        '<b>幸亏 often has a 不然 half.</b> The second half says what would have happened: 不然, 要不然 or 否则. 幸好 means the same and is common in speech.',
        '<b>Common mistakes for English speakers</b>',
        '毕竟 for "after all" in "he came after all": that is <b>他最后还是来了</b>; 毕竟 only gives a reason.',
        '果然 for a surprise: if nobody expected it, use <b>竟然</b> or 没想到.',
        '难怪 before the reason: 难怪 is followed by the fact explained. Say <b>难怪他没来，原来他病了</b>.'
      ] }
    },
    {
      pats: [3, 19, 20],
      en: { h: 'Making your point: 何况, 何必, 未必', p: [
        '<b>何况</b> (let alone, all the more) adds a stronger case after a weaker one: <b>这个问题老师都不会，何况我们呢？</b> (even the teacher can\'t solve it, let alone us). The first half usually has 都 or 连 … 都.',
        '<b>何必</b> (why bother) is a question that means "there\'s no need": <b>这么近，何必打车呢？</b> (it\'s so close, why take a taxi?).',
        '<b>未必</b> (not necessarily) softens a "no": <b>贵的东西未必好</b> (expensive things aren\'t necessarily good).',
        '---',
        '::Word;;Literally;;Says;;Example',
        '::何况;;"how much more";;the second case is even more so;;<b>大人都觉得累，何况孩子呢</b> (even adults get tired, let alone children)',
        '::何必;;"why must";;don\'t bother;;<b>何必为这点儿小事生气？</b> (why get angry over such a small thing?)',
        '::未必;;"not yet must";;not necessarily;;<b>他说的未必是真的</b> (what he says isn\'t necessarily true)',
        '::不一定;;"not certain";;the same as 未必, spoken;;<b>明天不一定下雨</b> (it won\'t necessarily rain tomorrow)',
        '<b>何 is classical "what, why".</b> It lives on in words such as 何况, 何必, 如何 (how) and 任何 (any). 何况 and 何必 often end with 呢.',
        '<b>何况 can also mean "besides".</b> It then adds one more reason: <b>今天太晚了，何况还在下雨，明天再去吧</b> (it\'s too late today, and besides it\'s raining; let\'s go tomorrow).',
        '<b>何必 or 不必?</b> 不必 says "no need" plainly; 何必 asks it, which sounds like gentle disapproval: <b>你何必这么客气？</b> (there\'s really no need to be so polite).',
        '<b>未必 is softer than 不.</b> 他不会来 is "he won\'t come"; <b>他未必会来</b> is "he may well not come". It is a polite way to disagree. <b>未必不好</b> (not necessarily bad) leans towards "good".',
        '<b>Common mistakes for English speakers</b>',
        '何况 without a weaker case before it: build <b>A 都 …，何况 B 呢</b>.',
        '何必 as a real question: it does not ask for a reason. To ask why, say <b>为什么</b>.',
        '未必 for "never": 未必 leaves the door open; "he never comes" is <b>他从来不来</b>.'
      ] }
    },
    {
      pats: [29, 27],
      en: { h: 'Softening and exaggerating: 似乎, 简直', p: [
        '<b>似乎</b> (it seems) makes a statement less certain: <b>他似乎不太高兴</b> (he seems a bit unhappy). It goes before the verb or adjective and is a little formal; in speech people say 好像.',
        '<b>简直</b> (simply, practically) pushes a statement to the extreme, often with 像 or 是: <b>他跑得简直像风一样快</b> (he runs simply as fast as the wind).',
        'One turns the volume down, the other turns it up.',
        '---',
        '::Word;;Effect;;Spoken neighbour;;Example',
        '::似乎;;less certain;;好像;;<b>问题似乎已经解决了</b> (the problem seems to have been solved)',
        '::好像;;less certain, or "like";;—;;<b>他好像感冒了</b> (he seems to have a cold)',
        '::简直;;stronger, close to exaggeration;;太 … 了;;<b>这简直是浪费时间</b> (this is simply a waste of time)',
        '::几乎;;almost (a measure);;差不多;;<b>我几乎每天都去</b> (I go almost every day)',
        '<b>简直 is emotional.</b> It shows surprise, anger or delight, and it often comes with 是, 像 … 一样, 太 … 了 or a negative: <b>简直不敢相信</b> (I can hardly believe it), <b>简直太好了</b> (that\'s just wonderful).',
        '<b>简直 or 几乎?</b> 几乎 measures: almost all, almost every day. 简直 judges: "you could practically call it". So <b>我几乎做完了</b> (I\'ve almost finished), not 我简直做完了.',
        '<b>Where 似乎 goes.</b> After the subject: <b>他似乎知道什么</b> (he seems to know something); or at the start: <b>似乎有人来过</b> (someone seems to have been here). It is common in writing and careful speech.',
        '<b>Common mistakes for English speakers</b>',
        '简直 for a measurable "almost": say <b>几乎没有人</b> (almost nobody) when you mean a count.',
        '简直 before the subject: it stands after the subject, before the verb or 是: <b>这简直是 …</b>, not 简直这是 ….',
        '似乎 in casual chat: with friends, <b>好像</b> sounds more natural.'
      ] }
    },
    {
      pats: [15, 16, 7],
      en: { h: 'Pairs of links: 不是…就是…, 既…又…, 不但不…反而…', p: [
        '<b>不是 A，就是 B</b> means "if not A, then B; either A or B", usually for a habit or a guess: <b>周末他不是在家睡觉，就是去打球</b> (at weekends he either sleeps at home or plays ball).',
        '<b>既 A 又 B</b> means "both A and B", two qualities of the same thing: <b>这家饭馆的菜既便宜又好吃</b>.',
        '<b>不但不（没）A，反而 B</b> says the result went the opposite way: <b>吃了药，病不但没好，反而更严重了</b> (after the medicine he didn\'t get better, he got worse).',
        '---',
        '::Pattern;;Says;;Example',
        '::不是 A，就是 B;;one of the two, nothing else;;<b>这几天不是刮风就是下雨</b> (these days it\'s either windy or raining)',
        '::不是 A，而是 B;;not A but B (a correction);;<b>他不是不想去，而是没时间</b> (it isn\'t that he doesn\'t want to go; he has no time)',
        '::既 A 又 B;;both A and B;;<b>她既聪明又努力</b> (she\'s both clever and hard-working)',
        '::既 A 也 B;;both A and B (a little formal);;<b>这个办法既省钱，也省时间</b> (this method saves both money and time)',
        '::不但不 A，反而 B;;not A, but the opposite;;<b>他不但不道歉，反而怪我</b> (instead of apologising, he blamed me)',
        '<b>不是 … 就是 … or 不是 … 而是 …?</b> The first lists two possibilities, both of which happen; the second rejects A and gives the truth, B. Learners often mix them up.',
        '<b>既 … 又 … joins similar things.</b> Both halves point the same way (both good or both bad) and are about the same length: 既便宜又好吃, 既累又饿. For opposite qualities, use 虽然 … 但是 ….',
        '<b>反而 needs an expectation.</b> It is the reverse of what was expected, so the first half sets up that expectation, with 不但不 / 不但没 or with a reason: <b>我想帮忙，反而让事情更麻烦了</b> (I wanted to help, but only made things more complicated).',
        '<b>Common mistakes for English speakers</b>',
        '不但 … 而且 … for the opposite: 而且 adds more of the same; when the result is the reverse, use <b>不但不 … 反而 …</b>.',
        '不是 … 就是 … for "not A but B": a correction is <b>不是 A，而是 B</b>.',
        '既 before the subject: say <b>她既聪明又努力</b>, not 既她聪明 ….'
      ] }
    },
    {
      pats: [24, 26],
      en: { h: 'Timing: 直到…才…, 趁', p: [
        '<b>直到 A 才 B</b> means "B did not happen until A": <b>直到十二点他才回家</b> (he didn\'t come home until twelve). 才 shows it was later than expected.',
        '<b>趁</b> means "while (the chance lasts), taking advantage of": <b>趁天还没黑，我们快回家吧</b> (let\'s hurry home while it\'s still light).',
        '---',
        '::Pattern;;Says;;Example',
        '::直到 A，才 B;;not until A;;<b>直到毕业，我才明白老师的话</b> (it wasn\'t until I graduated that I understood my teacher\'s words)',
        '::直到 A，还 B;;right up to A, still B;;<b>直到现在，我还记得那天</b> (to this day I still remember that day)',
        '::趁 + situation;;while it lasts;;<b>趁热吃吧</b> (eat it while it\'s hot)',
        '::趁 + chance;;use a chance;;<b>趁这个机会，我想感谢大家</b> (I\'d like to take this opportunity to thank everyone)',
        '<b>English "not until" has a "not"; Chinese has none.</b> The meaning is carried by 才: 直到十二点他才回家, not 直到十二点他没回家.',
        '<b>直到 without 才.</b> 直到 can also mean "right up until": <b>直到现在，我还没收到回复</b> (I still haven\'t had a reply, even now). Then the second half has 还 or 都.',
        '<b>趁 is short and common in speech.</b> <b>趁热吃</b>, <b>趁年轻多出去走走</b> (travel while you\'re young), <b>趁我还在，你快问吧</b> (ask now, while I\'m still here). What follows 趁 will not last, which is why you act now. 趁着 means the same.',
        '<b>Common mistakes for English speakers</b>',
        'Translating "not": say <b>直到他来，我才走</b>, not 直到他来，我没走.',
        '趁 for a plain "while": "I listen to music while running" is <b>我一边跑步一边听音乐</b>; 趁 means using a chance that won\'t last.',
        '才 before the subject: say <b>直到十二点他才回家</b>, not 直到十二点才他回家.'
      ] }
    },
    {
      pats: [13, 28],
      en: { h: 'Framing a topic: 以…为…, 至于', p: [
        '<b>以 A 为 B</b> is a written frame meaning "take A as B": <b>我们公司以顾客为中心</b> (our company puts customers at the centre). It is common in mission statements, news and rules.',
        '<b>至于</b> (as for) moves on to a related but new topic, often one you leave open: <b>我只负责买票，至于住哪儿，你决定吧</b> (I\'ll just buy the tickets; as for where to stay, you decide).',
        '---',
        '::Phrase;;Means;;Example',
        '::以 A 为主;;mainly A;;<b>这里的菜以辣为主</b> (the food here is mostly spicy)',
        '::以 A 为中心 / 重点;;A at the centre, A first;;<b>这次会议以安全问题为重点</b> (this meeting focuses on safety)',
        '::以 A 为例;;taking A as an example;;<b>以北京为例</b> (take Beijing as an example)',
        '::以 A 为目标;;with A as the goal;;<b>我以通过考试为目标</b> (my goal is to pass the exam)',
        '至于 has two uses:',
        '::Use;;Means;;Example',
        '::至于 + topic;;as for;;<b>至于价格，我们可以再商量</b> (as for the price, we can discuss it further)',
        '::不至于;;not go so far as;;<b>他不至于这么做吧？</b> (surely he wouldn\'t go that far?)',
        '<b>以 … 为 … is a fixed frame.</b> 以 marks the thing and 为 (wéi, not wèi) the role it plays. In speech you would say 把 A 当作 B or 主要是 …: 这里的菜主要是辣的.',
        '<b>至于 starts a new clause.</b> It often follows a sentence about something else and is followed by a comma. The topic after it is usually secondary or still undecided.',
        '<b>不至于 is common in speech.</b> It says things are not that bad: <b>不至于吧！</b> (surely it\'s not that bad!).',
        '<b>Common mistakes for English speakers</b>',
        'Reading 为 as wèi: in 以 … 为 …, 为 is <b>wéi</b> ("to be, act as").',
        '关于 for "as for": 关于 means "about" and introduces the topic of a whole talk or text (<b>关于这个问题，…</b>); to turn to another point, use <b>至于</b>.',
        '以 … 为 … in chat: with friends, <b>这里的菜主要是辣的</b> sounds more natural than 以辣为主.'
      ] }
    }
  ],
  // Part 2 (41 patterns)
  [
    {
      pats: [31, 71],
      en: { h: 'Once, even if: 一旦…就…, 就是…也…', p: [
        '<b>一旦 A，就 B</b>: once A happens, B follows. A is often a risk or a turning point: <b>一旦出了问题，就马上告诉我</b> (if anything goes wrong, tell me at once).',
        '<b>就是 A，也 B</b>: even if A, still B. It is the spoken form of 即使: <b>就是下雨，我也要去</b> (even if it rains, I\'m going).',
        '---',
        '::Pattern;;Says;;Feel;;Example',
        '::一旦 A，就 B;;once A (may) happen;;a little formal;;<b>一旦决定了，就不要后悔</b> (once you\'ve decided, don\'t regret it)',
        '::只要 A，就 B;;as long as A;;neutral;;<b>只要努力，就能进步</b> (as long as you work hard, you\'ll improve)',
        '::就是 A，也 B;;even if;;spoken;;<b>就是再贵，我也要买</b> (even if it were more expensive, I\'d buy it)',
        '::即使 A，也 B;;even if;;neutral, written;;<b>即使失败了，也不要放弃</b> (even if you fail, don\'t give up)',
        '<b>一旦 marks a turning point.</b> It is about a moment when things change, often a serious one: 一旦生病, 一旦失去. It also describes what follows once something has changed: <b>一旦习惯了，就觉得很方便</b> (once you get used to it, it\'s very convenient).',
        '<b>就是 has many jobs.</b> Before a condition with 也 in the second half, it means "even if". Elsewhere it means "is exactly" (<b>这就是我的家</b>) or "it\'s just that" (<b>就是有点儿贵</b>). Look for the 也.',
        '<b>就 or 也?</b> 一旦 takes 就: B follows from A. 就是 takes 也: B holds in spite of A.',
        '<b>Common mistakes for English speakers</b>',
        '一旦 for a sure, regular "when": "when I get home I cook" is <b>我回家以后做饭</b>; 一旦 is for a moment that may or may not come.',
        '就是 … 就 …: "even if" needs 也: <b>就是下雨，我也去</b>.',
        '一旦 for a planned next step: "once I\'ve finished, I\'ll call you" is <b>等我做完了，就给你打电话</b>; 一旦 would make finishing sound uncertain or dramatic.'
      ] }
    },
    {
      pats: [32, 33, 34, 35],
      en: { h: 'How soon, how much: 尽量, 尽快, 立刻, 随时', p: [
        '<b>尽量</b> (jǐnliàng) means "as much as possible, do your best to": <b>我会尽量早点儿到</b> (I\'ll try to get there a bit early). <b>尽快</b> means "as soon as possible": <b>请尽快回复我</b>.',
        '<b>立刻</b> (at once) says something happens right after something else: <b>听到消息，他立刻出发了</b>. <b>随时</b> (any time) says something can happen whenever needed: <b>有问题可以随时问我</b>.',
        '---',
        '::Word;;Means;;Example',
        '::尽量 + verb;;do as much as you can;;<b>你尽量少喝酒</b> (try to drink as little as you can)',
        '::尽快 + verb;;as soon as possible;;<b>我们会尽快通知您</b> (we\'ll let you know as soon as possible)',
        '::立刻 / 立即 / 马上;;at once;;<b>请立即停车</b> (stop the car immediately)',
        '::随时 + verb;;whenever needed, any time;;<b>欢迎随时来玩</b> (come and visit any time)',
        '<b>尽 has two readings.</b> It is <b>jǐn</b> in 尽量, 尽快 and 尽管, but <b>jìn</b> in 尽力 (do one\'s best).',
        '<b>立刻, 立即, 马上.</b> All mean "at once". 马上 is spoken and can also mean "very soon": <b>我马上就到</b> (I\'ll be there in a minute). 立刻 is neutral; 立即 is formal, typical of notices and orders.',
        '<b>随时 or 及时?</b> 随时 is any time you like; <b>及时</b> is in time, before it is too late: <b>他及时赶到了医院</b> (he got to the hospital in time).',
        '<b>尽量 with a negative.</b> It goes before 不 or 别: <b>尽量别迟到</b> (try not to be late), <b>尽量不要用手机</b>.',
        '<b>Common mistakes for English speakers</b>',
        '尽量 for "as soon as possible": "reply as soon as possible" is <b>尽快回复</b>; 尽量回复 would mean "reply as much as you can".',
        '随时 for "on time": "on time" is <b>按时</b> or 准时; 随时 is "at any time".',
        'Reading 尽量 as jìnliàng: it is <b>jǐnliàng</b>.'
      ] }
    },
    {
      pats: [36, 37, 67, 68],
      en: { h: 'Over time: 始终, 渐渐, 从不, 至今', p: [
        '<b>始终</b> means "from start to finish, all along": <b>他始终没有放弃</b> (he never gave up). <b>渐渐</b> means "gradually": <b>天渐渐黑了</b> (it\'s slowly getting dark).',
        '<b>从不</b> means "never (as a habit)": <b>他从不迟到</b>. <b>至今</b> means "up to now, to this day": <b>这件事我至今还记得</b>.',
        '---',
        '::Word;;Covers;;Example',
        '::始终;;the whole of a stretch, start to end;;<b>会上他始终没说话</b> (he didn\'t say a word for the whole meeting)',
        '::一直;;continuously, up to now or to a point;;<b>雨一直下到晚上</b> (it rained right up to the evening)',
        '::渐渐 / 逐渐;;little by little;;<b>我逐渐习惯了这里的生活</b> (I\'ve gradually got used to life here)',
        '::从不 / 从来不;;never, as a habit;;<b>她从来不吃肉</b> (she never eats meat)',
        '::从没 / 从来没;;has never (experience);;<b>我从来没去过上海</b> (I\'ve never been to Shanghai)',
        '::至今;;from then until now;;<b>他至今还住在那里</b> (he still lives there to this day)',
        '<b>始终 or 一直?</b> Both mean "all along". 始终 sums up a stretch as a whole and is often about an attitude or a negative: 始终不同意, 始终相信. 一直 can be followed by 到 + a time or place (<b>一直走到路口</b>, walk straight on to the crossing); 始终 cannot.',
        '<b>从不 or 从没?</b> 从不 is a habit or a rule (never does); 从没 is experience (has never done), so it takes 过: <b>从没见过</b>.',
        '<b>渐渐 + 地 and 了.</b> 渐渐 often takes 地 (渐渐地), and the sentence ends in 了 for the new state: <b>他渐渐地胖了</b>. 逐渐 is more written.',
        '<b>至今 sits after the subject.</b> It is often followed by 还 or 仍然 (still), or by 没 for something that has not happened yet: <b>问题至今没有解决</b> (the problem still hasn\'t been solved).',
        '<b>Common mistakes for English speakers</b>',
        '从不 with 过: say <b>我从来没去过</b>, not 我从不去过.',
        '渐渐 for a sudden change: 渐渐 is slow; for something sudden use <b>突然</b>.',
        '至今 for "until": 至今 means "up to now"; "wait until five" is <b>等到五点</b>.'
      ] }
    },
    {
      pats: [43, 44, 70],
      en: { h: 'Since and soon: 自从, …以来, 即将', p: [
        '<b>自从</b> + a past event means "ever since": <b>自从来到北京，他就爱上了这里</b>. <b>… 以来</b> after a time or an event means "since …, up to now": <b>毕业以来，我们没见过面</b> (we haven\'t met since we graduated).',
        '<b>即将</b> (about to) is a formal "soon": <b>飞机即将起飞</b> (the plane is about to take off).',
        '---',
        '::Pattern;;Says;;Example',
        '::自从 + event (+ 以后 / 以来);;ever since;;<b>自从有了孩子，她很少出去玩</b> (since having a child, she rarely goes out)',
        '::time / event + 以来;;since, up to now;;<b>今年以来，物价一直在涨</b> (since the start of the year, prices have kept rising)',
        '::从 … 起 / 开始;;from … on (any time);;<b>从明天起，我要早睡早起</b> (from tomorrow on, I\'ll go to bed and get up early)',
        '::即将 + verb;;about to (formal);;<b>新学期即将开始</b> (the new term is about to begin)',
        '::快要 … 了 / 就要 … 了;;about to (spoken);;<b>火车快要开了</b> (the train is about to leave)',
        '<b>自从 looks back.</b> It is used for the past: 从明天起 is fine, 自从明天 is not. The second half often has 就, 一直 or 再也没 (never again).',
        '<b>以来 needs a starting point.</b> It follows a date, a period or an event: 2020年以来, 长期以来 (for a long time), 来中国以来. What follows usually lasts or repeats up to now.',
        '<b>即将 needs no 了.</b> Unlike 快要 … 了, it usually stands without 了: <b>比赛即将结束</b> (the match is about to end). It is common in announcements and news.',
        '<b>Common mistakes for English speakers</b>',
        '自从 for the future: "from next month" is <b>从下个月起</b>, not 自从下个月.',
        '以来 before the time: it comes after it: <b>毕业以来</b>, not 以来毕业.',
        '快要 without 了: say <b>火车快要开了</b>; with 即将, no 了 is needed.'
      ] }
    },
    {
      pats: [38, 39, 40, 45],
      en: { h: 'Sure, clear, anyway, they say: 的确, 显然, 反正, 据说', p: [
        '<b>的确</b> (díquè) confirms: "truly, indeed": <b>这个办法的确不错</b> (this method really is good). <b>显然</b> says it is obvious: <b>显然，他不想去</b> (clearly, he doesn\'t want to go).',
        '<b>反正</b> (anyway) says the conclusion holds whatever happens: <b>你去不去都可以，反正我要去</b>. <b>据说</b> (it is said) passes on what you heard: <b>据说这家饭馆的菜很好吃</b>.',
        '---',
        '::Word;;The speaker says;;Example',
        '::的确;;I agree, it really is so;;<b>你说得的确有道理</b> (what you say really makes sense)',
        '::确实;;the same, more common;;<b>他确实很努力</b> (he really does work hard)',
        '::显然;;anyone can see it;;<b>他显然没准备好</b> (he clearly isn\'t ready)',
        '::反正;;whatever the case, this holds;;<b>别着急，反正还有时间</b> (don\'t rush, there\'s time anyway)',
        '::据说;;I heard it; it\'s not my claim;;<b>据说明年要涨工资</b> (they say salaries will go up next year)',
        '<b>的 is read dí here.</b> In 的确 it is <b>dí</b>, not de. 的确 and 确实 often answer someone: <b>的确是这样</b> (that\'s quite true).',
        '<b>反正 has two uses.</b> After a choice (去不去, 不管 …), it gives the fact that settles it. Alone, it gives an offhand reason: <b>反正没事，我们出去走走吧</b> (we\'ve got nothing to do anyway, let\'s go for a walk).',
        '<b>据说 keeps you out of it.</b> It does not say who said it. To name the source, use <b>据 … 说</b> or <b>听 … 说</b>: <b>听朋友说，他搬家了</b> (a friend told me he\'s moved).',
        '<b>显然 or 明显?</b> 显然 comments on a whole statement, often at the start with a comma. <b>明显</b> is an adjective that describes something: <b>变化很明显</b> (the change is obvious).',
        '<b>Common mistakes for English speakers</b>',
        '反正 for "in short": to sum up, use <b>总之</b>; 反正 says "whatever happens".',
        '我据说 for "I heard": 据说 already means "people say"; for yourself, say <b>我听说</b>.',
        'Reading 的确 as de què: it is <b>díquè</b>.'
      ] }
    },
    {
      pats: [41, 42, 69],
      en: { h: 'Otherwise, how about, as well as: 不然, 要不, 以及', p: [
        '<b>不然</b> (otherwise) says what will happen if you don\'t act: <b>快走吧，不然要迟到了</b> (let\'s hurry, or we\'ll be late). It is the spoken partner of 否则.',
        '<b>要不</b> suggests another plan: <b>要不我们明天再去？</b> (how about we go tomorrow instead?). It can also mean "otherwise", like 不然.',
        '<b>以及</b> (as well as) joins the last item of a list, usually in writing: <b>老师、学生以及家长都来了</b>.',
        '---',
        '::Word;;Use;;Register;;Example',
        '::否则;;otherwise;;written;;<b>请按时交作业，否则会影响成绩</b> (hand your homework in on time, otherwise it will affect your marks)',
        '::不然 / 要不然;;otherwise;;spoken;;<b>多穿点儿，不然会感冒</b> (put more clothes on, or you\'ll catch a cold)',
        '::要不;;how about; or else;;spoken;;<b>要不你先回去吧</b> (why don\'t you go back first)',
        '::以及;;and, as well as (lists);;written;;<b>时间、地点以及要求都写在通知上</b> (the time, place and requirements are all in the notice)',
        '<b>要不 has two jobs.</b> At the start of a suggestion, often with 吧 or a question, it means "how about": <b>要不我们打车吧</b>. Between two clauses it means "otherwise": <b>快点儿，要不就来不及了</b> (hurry up, or we won\'t make it). 要不然 can do both.',
        '<b>以及 or 和?</b> 和 joins words. 以及 comes before the last of several items, often a longer group, and can join whole phrases: <b>…，以及怎么解决</b> (… and how to solve it). There is no 和 before it.',
        '<b>不然 can start a reply.</b> In casual speech, <b>不然呢？</b> means "what else?".',
        '<b>Common mistakes for English speakers</b>',
        '和 and 以及 together: say <b>A、B 以及 C</b>, not A、B 和以及 C.',
        '否则 in casual talk: with a friend, <b>不然</b> is more natural.',
        '要不 for "or" in a question: "tea or coffee?" is <b>喝茶还是喝咖啡？</b>'
      ] }
    },
    {
      pats: [46, 47, 48, 49],
      en: { h: 'By what, towards what: 凭, 靠, 朝, 针对', p: [
        '<b>凭</b> (by, on the strength of) gives what something is based on: <b>他凭自己的努力考上了大学</b> (he got into university through his own hard work). <b>靠</b> (rely on) gives what you live or get by on: <b>他靠写小说生活</b>.',
        '<b>朝</b> (towards) gives a direction or the person faced: <b>他朝我笑了笑</b> (he smiled at me). <b>针对</b> (aimed at) gives the problem or group something addresses: <b>针对这个问题，我们开了一个会</b>.',
        '---',
        '::Word;;Gives;;Example',
        '::凭;;what it is based on;;<b>凭身份证取票</b> (collect your ticket with your ID card)',
        '::靠;;what you depend on;;<b>这次能成功，全靠大家</b> (we owe this success entirely to all of you)',
        '::朝;;direction, the person faced;;<b>窗户朝南</b> (the window faces south)',
        '::向;;direction, also abstract;;<b>我们应该向他学习</b> (we should learn from him)',
        '::针对;;the target of a measure;;<b>针对年轻人的产品</b> (products aimed at young people)',
        '<b>凭 or 靠?</b> Both mean "by means of". 凭 is about the basis or proof you hold: a ticket, ability, experience (<b>凭经验</b>). 靠 is about support you depend on, often over time: <b>靠父母</b>, <b>靠工资生活</b>. 靠 is also a verb, "lean on, be next to": 靠窗的座位.',
        '<b>凭什么？ sounds angry.</b> It means "what gives you the right?". Use it with care.',
        '<b>朝 or 向?</b> Both give a direction with a movement or a look: 朝前走, 向前走. Abstract "towards", as in apologising or learning from someone, takes 向: 向他道歉, 向老师请教. 朝 also tells which way something faces: 大门朝东.',
        '<b>针对 is formal.</b> It is used for plans, rules and criticism: <b>针对这种情况，学校制定了新规定</b> (to deal with this, the school drew up new rules).',
        '<b>Common mistakes for English speakers</b>',
        '朝 with abstract verbs: say <b>向他道歉</b> rather than 朝他道歉.',
        '针对 for "about" a topic: a book about China is <b>关于中国的书</b>; 针对 means aimed at solving or answering something.',
        'Stopping after 靠 + the means: "he makes a living teaching Chinese" is <b>他靠教汉语生活</b>; the last verb (生活, 赚钱) says what the support gives you.'
      ] }
    },
    {
      pats: [50, 51, 52, 56],
      en: { h: 'Linking two things: 在于, 属于, 等于, 意味着', p: [
        'These verbs link two things like a more precise 是. <b>A 在于 B</b>: A lies in B: <b>问题在于我们没有经验</b> (the problem lies in our lack of experience). <b>属于</b>: belong to: <b>这本书属于我</b>.',
        '<b>等于</b>: equal, amount to: <b>一加一等于二</b>. <b>意味着</b>: mean, imply: <b>迟到意味着你会错过很多内容</b> (being late means you\'ll miss a lot).',
        '---',
        '::Verb;;Links;;Example',
        '::在于;;a matter → its key point;;<b>成功的关键在于坚持</b> (the key to success lies in keeping at it)',
        '::属于;;a thing → its owner or group;;<b>这属于个人问题</b> (that\'s a personal matter)',
        '::等于;;equal, or "is as good as";;<b>不说话就等于同意</b> (saying nothing is as good as agreeing)',
        '::意味着;;a fact → what follows from it;;<b>搬家意味着孩子要换学校</b> (moving house means the children will have to change schools)',
        '<b>在于 needs a matter as its subject.</b> Words like 问题, 关键, 区别 (difference), 原因: <b>区别在于价格</b> (the difference is the price). It is often negative: <b>不在于 … 而在于 …</b> (it\'s not about … but about …).',
        '<b>属于 for groups.</b> Beyond ownership, it puts something in a category: 这种水果属于南方水果. For everyday ownership, people simply say <b>是我的</b>.',
        '<b>等于 in arguments.</b> It often means "is no different from": <b>说了等于没说</b> (saying it is no better than saying nothing). The negative is common: <b>有钱不等于幸福</b> (money doesn\'t equal happiness).',
        '<b>意味着 is about consequences.</b> The 着 is part of the word. It links a fact or change to what it brings.',
        '<b>Common mistakes for English speakers</b>',
        '在于 for "be at a place": a place takes <b>在</b>; 在于 only means "lies in".',
        '属于 + 的: say <b>这本书属于我</b>, not 这本书属于我的.',
        'Dropping 着: say <b>意味着</b>, not 意味.'
      ] }
    },
    {
      pats: [53, 54, 55],
      en: { h: 'Seeing as and causing: 把 A 当作 B, 使得, 导致', p: [
        '<b>把 A 当作（当成）B</b> means "treat or see A as B": <b>我把他当作好朋友</b> (I think of him as a good friend).',
        '<b>使得</b> (cause, make) and <b>导致</b> (lead to) both link a cause to a result. 使得 takes a whole clause after it: <b>大雨使得比赛推迟了</b>. 导致 usually leads to something bad: <b>他的错误导致了这次事故</b>.',
        '---',
        '::Pattern;;Says;;Example',
        '::把 A 当作 / 当成 B;;treat A as B;;<b>别把我当成孩子</b> (don\'t treat me like a child)',
        '::把 A 看作 B;;regard A as B (written);;<b>很多人把读书看作一种享受</b> (many people regard reading as a pleasure)',
        '::A 让 / 使 B + verb;;A makes B …;;<b>这个消息让大家很高兴</b> (the news made everyone happy)',
        '::A 使得 B + verb;;A causes B to … (written);;<b>新的交通规定使得路上更安全了</b> (the new traffic rules have made the roads safer)',
        '::A 导致 B;;A leads to B (usually bad);;<b>压力太大导致他生病了</b> (too much stress made him ill)',
        '<b>当成 or 当作?</b> Both are fine. 当成 often suggests a mistake, "took it for": <b>我把盐当成糖了</b> (I mistook the salt for sugar). 当作 is more neutral.',
        '<b>使得, 使, 让.</b> 让 is spoken, 使 written; 使得 is written too and usually has an event or a change as its subject (大雨, 新规定). When a person makes someone feel something, say 让: <b>他让我很生气</b>.',
        '<b>导致 points to trouble.</b> Its objects are things like 事故, 失败, 问题, 堵车. For a good result, say <b>带来</b>: <b>新技术带来了很多方便</b> (new technology has brought a lot of convenience).',
        '<b>Common mistakes for English speakers</b>',
        '当作 without 把: say <b>把他当作朋友</b>, not 当作他朋友.',
        '导致 for good news: <b>他的努力带来了成功</b> sounds natural; 导致了成功 sounds odd.',
        '使得 for orders: "my boss made me work late" is <b>老板让我加班</b>; 使得 is for causes, not for telling someone to do something.'
      ] }
    },
    {
      pats: [57, 58],
      en: { h: 'As if: 像…似的, 仿佛', p: [
        '<b>像 A 似的</b> (shìde) means "like A, as if A": <b>他像孩子似的笑了</b> (he laughed like a child). <b>仿佛</b> means "as if, seemingly", a written word: <b>他说起话来，仿佛是个专家</b> (when he talks, he sounds like an expert).',
        'Both compare what you see to something it resembles; 似的 closes the comparison, 仿佛 opens it.',
        '---',
        '::Pattern;;Register;;Example',
        '::像 A 似的;;spoken;;<b>她高兴得像个孩子似的</b> (she was as happy as a child)',
        '::像 A 一样;;spoken, neutral;;<b>他跑得像风一样快</b> (he runs as fast as the wind)',
        '::好像 A（似的）;;spoken, "seems";;<b>他好像什么都知道似的</b> (he acts as if he knows everything)',
        '::仿佛 A;;written;;<b>时间仿佛停了下来</b> (time seemed to stand still)',
        '<b>似的 is read shìde.</b> In 像 … 似的 and 好像 … 似的, 似 is <b>shì</b>; in 似乎 it is sì.',
        '<b>Where the phrase goes.</b> 像 … 似的 can come before a verb (像孩子似的笑了), after 得 (高兴得像孩子似的) or before an adjective: <b>像雪似的白</b> (white as snow). In speech the 像 can be dropped: <b>他飞似的跑了出去</b> (he dashed out as if flying).',
        '<b>仿佛 sets a scene.</b> It is common in stories and descriptions: <b>听到这首歌，我仿佛回到了小时候</b> (hearing this song, it was as if I were a child again).',
        '<b>Common mistakes for English speakers</b>',
        'Reading 似的 as sì de: it is <b>shìde</b>.',
        '像 … 似的 for a fact: if it really is so, use 是. <b>他是医生</b> says he is a doctor; <b>他像医生似的</b> says he only looks like one.',
        '仿佛 in chat: with friends, <b>好像</b> sounds more natural.'
      ] }
    },
    {
      pats: [59, 60, 61, 66],
      en: { h: 'How much: 难以, 过于, 相当, 整整', p: [
        '<b>难以</b> + verb means "hard to …": <b>这件事让人难以相信</b> (this is hard to believe). <b>过于</b> + adjective means "too, excessively": <b>你过于紧张了</b> (you\'re too nervous).',
        '<b>相当</b> + adjective means "quite, considerably": <b>这个问题相当复杂</b>. <b>整整</b> + amount means "a whole …, fully": <b>我等了你整整两个小时</b> (I waited for you for two whole hours).',
        '---',
        '::Word;;Adds;;Example',
        '::难以 + verb;;hard to (spoken: 很难);;<b>难以想象</b> (hard to imagine), <b>难以接受</b> (hard to accept)',
        '::过于 + adjective;;too, a criticism (spoken: 太 … 了);;<b>要求过于严格</b> (the requirements are too strict)',
        '::相当 + adjective;;quite, fairly high (spoken: 挺, 很);;<b>他的汉语相当不错</b> (his Chinese is quite good)',
        '::整整 + number;;a full …, no less;;<b>整整一天没吃东西</b> (nothing to eat for a whole day)',
        '<b>难以 takes a two-syllable verb.</b> 难以相信, 难以理解, 难以接受, 难以忘记 (hard to forget). After 难以, a one-syllable verb sounds odd: say 很难说, not 难以说.',
        '<b>过于 is written and critical.</b> It says something has gone beyond the right amount. It takes two-syllable adjectives: 过于紧张, 过于简单. In speech: 太紧张了.',
        '<b>相当 is also a verb.</b> As an adverb it means "quite"; as a verb, "be equal to, match": <b>两个队的水平相当</b> (the two teams are evenly matched). <b>相当于</b> means "is equivalent to": 一公斤相当于两斤 (a kilo is two jin).',
        '<b>整整 stresses the size.</b> It doubles 整 (whole) and stands before a number + measure word: 整整三年, 整整一百块. It suggests "and that\'s a lot".',
        '<b>Common mistakes for English speakers</b>',
        '过于 in praise: "this is just too good!" is <b>太好了</b>; 过于 always finds fault.',
        '整整 with a vague amount: say <b>整整两个小时</b>, not 整整很长时间.',
        '难以 with a one-syllable verb: say <b>很难说</b>, not 难以说.'
      ] }
    },
    {
      pats: [62, 63, 64, 65],
      en: { h: 'Each other, each, in person, alone: 彼此, 各自, 亲自, 独自', p: [
        '<b>彼此</b> (each other) refers to both sides at once: <b>我们彼此很了解</b> (we know each other well). <b>各自</b> (each on their own) says every member does it separately: <b>大家各自回家了</b>.',
        '<b>亲自</b> (in person) says someone did it themselves rather than through others: <b>经理亲自来接我们</b>. <b>独自</b> (alone) says someone did it with nobody else: <b>她独自去旅行了</b>.',
        '---',
        '::Word;;Focus;;Example',
        '::彼此;;two sides, mutually;;<b>彼此帮助</b> (help each other), <b>彼此的关系</b> (their relationship)',
        '::互相;;mutually (before a verb);;<b>我们互相帮助</b> (we help each other)',
        '::各自;;each one separately;;<b>两个人各自付钱</b> (the two of them each paid for themselves)',
        '::亲自;;in person, not through someone;;<b>这件事我要亲自问他</b> (I want to ask him about this myself)',
        '::独自;;alone, without company;;<b>他独自在国外生活了三年</b> (he lived abroad on his own for three years)',
        '<b>彼此 or 互相?</b> 互相 is normally an adverb before a verb. 彼此 can also be a pronoun: 彼此的关系, 不分彼此 (to share everything, not keep things apart).',
        '<b>彼此彼此.</b> Said twice, it answers a compliment or a remark: "same here, you too". It is modest and a little playful.',
        '<b>亲自 adds importance.</b> It suggests the person could have sent someone else: 校长亲自来了 (the head teacher came in person). You would not say 孩子亲自吃饭.',
        '<b>独自, 一个人, 自己.</b> 独自 is written; in speech say <b>一个人</b>: 她一个人去旅行了. 自己 means "by oneself, without help": <b>这是我自己做的</b> (I made this myself).',
        '<b>Common mistakes for English speakers</b>',
        '亲自 for a plain "myself": "I made it myself" is <b>我自己做的</b>; 亲自 adds importance.',
        '独自 for "only": "only he knows" is <b>只有他知道</b>.',
        '各自 before the subject: 各自 comes after it: <b>大家各自回家</b>.'
      ] }
    }
  ]
];
