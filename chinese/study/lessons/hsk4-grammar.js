// The "Lesson" tab of the HSK 4 grammar parts. Written for this repo.
// Each section: the patterns it covers (pats: card numbers, 1 = the first grammar card of the level, shown with
// their example sentence, pinyin and meaning from the level data) and a title and paragraphs in English
// (<b> only). Every pattern of a part appears in exactly one section.
window.ZH_GRAMMAR_LESSONS = window.ZH_GRAMMAR_LESSONS || {};
window.ZH_GRAMMAR_LESSONS.hsk4 = [
  // Part 1 (31 patterns)
  [
    {
      pats: [1, 7],
      en: { h: 'Even: 连 … 都 and 甚至', p: [
        '<b>连 … 都</b> (or <b>连 … 也</b>) picks out the most surprising thing and says "even that": <b>他忙得连饭都没吃</b> (he was so busy he didn\'t even eat). 连 goes right before the surprising thing, and 都 or 也 right before the verb.',
        'The thing after 连 can be the subject, the object or "one + measure word": <b>连孩子都知道</b> (even children know that), <b>我连一分钱也没有</b> (I don\'t have a single cent).',
        '<b>甚至</b> also means "even", but it adds one more, stronger step at the end: <b>他很忙，甚至周末也要上班</b> (he\'s very busy; he even works at weekends).',
        '---',
        '::Pattern;;Where the words go;;Example',
        '::连 + thing + 都/也 + verb;;the surprising thing moves before the verb;;<b>连我妈妈都会用手机付钱</b> (even my mum pays by phone)',
        '::连 + one + measure word + 都/也 + 不/没;;"not a single …";;<b>房间里连一个人也没有</b> (there wasn\'t a single person in the room)',
        '::甚至 + stronger step;;at the end of a list or a second clause;;<b>他会唱歌、跳舞，甚至会画画儿</b> (he can sing, dance and even paint)',
        '<b>The object moves forward.</b> In <b>他连饭都没吃</b> the object 饭 stands before the verb. 连 and its thing always come before 都 and the verb, never after the verb.',
        '<b>连 can be left out, 都 cannot.</b> <b>他忙得饭都没吃</b> means the same; 连 only makes the "even" clearer. Without 都 or 也 the sentence is incomplete.',
        '<b>甚至 and 连 work together.</b> <b>他甚至连自己的生日都忘了</b> (he even forgot his own birthday): 甚至 comes first, then 连 … 都.',
        '<b>Common mistakes for English speakers</b>',
        '"Even" after the verb, as in English: say <b>他连饭都没吃</b>, not 他没吃连饭.',
        'Leaving out 都 / 也: 连我知道 is unfinished; say <b>连我都知道</b> (even I know).',
        '"Even if" with 甚至: "even if it rains" is <b>即使下雨</b>, not 甚至下雨 (see the next section).'
      ] }
    },
    {
      pats: [2, 6],
      en: { h: 'Even if and although: 即使 … 也 and 尽管 … 但是', p: [
        '<b>即使 … 也</b> means "even if": the result stays the same whatever happens. <b>即使下雨，我也要去</b> (even if it rains, I\'m still going). 即使 opens the first clause, 也 sits before the verb of the second.',
        '<b>尽管 … 但是</b> means "although": the first clause is a fact, and the second goes against what you\'d expect. <b>尽管很累，但是他还在工作</b> (although he\'s tired, he\'s still working). It says the same as 虽然 … 但是, with a little more weight.',
        'So 即使 is usually about something that may happen, 尽管 about something that has happened or is true.',
        '---',
        '::Word;;First clause;;Second clause;;Example',
        '::即使;;may happen (or an extreme case);;也 + verb;;<b>即使没有人帮我，我也能做完</b> (even if nobody helps me, I can finish)',
        '::尽管;;is true;;但是 / 可是 / 还是 / 却;;<b>尽管他没去过中国，可是他的汉语很好</b> (although he\'s never been to China, his Chinese is good)',
        '::虽然;;is true;;但是 / 可是;;<b>虽然很贵，但是很好吃</b> (it\'s expensive, but it\'s delicious)',
        '<b>即使 takes 也, not 都.</b> 都 belongs to 无论 / 不管 (next section). <b>即使你不同意，我也要试试</b> (even if you don\'t agree, I want to try).',
        '<b>尽管 has a second meaning.</b> Before a verb with no second clause, 尽管 means "feel free to": <b>有问题尽管问</b> (if you have questions, just ask). This 尽管 is friendly and common in speech.',
        '<b>In speech</b>, 就算 (HSK 6) often replaces 即使: 就算下雨，我也去.',
        '<b>Common mistakes for English speakers</b>',
        '即使 with 但是: "even if" needs no "but"; say <b>即使下雨，我也去</b>, not 即使下雨，但是我去.',
        'Leaving out 也: 即使下雨，我去 sounds unfinished. 也 is what links the two halves.',
        '即使 for a plain fact: "although he is tired" is <b>尽管他很累</b> or <b>虽然他很累</b>.'
      ] }
    },
    {
      pats: [3, 4],
      en: { h: 'No matter: 无论 … 都 and 不管 … 都', p: [
        '<b>无论 … 都</b> and <b>不管 … 都</b> mean "no matter …, whatever …": every possible case leads to the same result. <b>无论多难，我都会坚持</b> (however hard it is, I\'ll keep going). <b>不管你去不去，我都去</b> (whether you go or not, I\'m going).',
        'The two mean the same. 不管 is more common in speech, 无论 in writing and careful speech.',
        'What comes after them is never a plain statement: it must leave the choice open, with a question word, A 不 A, A 还是 B, or 多 + adjective.',
        '---',
        '::Open part;;Example',
        '::question word;;<b>不管谁来，我都欢迎</b> (whoever comes is welcome)',
        '::A 不 A;;<b>无论你同意不同意，我都要去</b> (whether you agree or not, I\'m going)',
        '::A 还是 B;;<b>不管刮风还是下雨，他都去跑步</b> (wind or rain, he goes running)',
        '::多 + adjective;;<b>无论多忙，她每天都看书</b> (however busy she is, she reads every day)',
        '<b>都 (or 也) comes before the verb</b> of the second clause, after its subject: <b>不管你说什么，我都不信</b> (whatever you say, I won\'t believe it).',
        '<b>即使 or 无论?</b> 即使 is followed by one case (即使下雨, if it rains), 无论 / 不管 by every case (无论下不下雨, rain or not).',
        '<b>不管 has a verb use too:</b> <b>这件事你别管</b> (don\'t get involved in this). 管 means "to see to, to mind".',
        '<b>Common mistakes for English speakers</b>',
        'A plain statement after 无论: 无论下雨 is wrong; say <b>无论下不下雨</b> or <b>无论天气怎么样</b>.',
        'Leaving out 都: 不管你去不去，我去 is unfinished; say <b>我都去</b>.',
        '吗 inside: 不管你去吗 is wrong. The open part is not a yes-no question.'
      ] }
    },
    {
      pats: [5, 8],
      en: { h: 'Since and otherwise: 既然 … 就 and 否则', p: [
        '<b>既然 … 就</b> means "since (that\'s how it is), then …". The first part is something both speakers already accept; the second draws a conclusion or makes a suggestion: <b>既然你不舒服，就早点儿回家吧</b> (since you\'re not feeling well, go home early).',
        '<b>否则</b> means "otherwise, or else". It follows something you should do and says what happens if you don\'t: <b>快点儿走，否则要迟到了</b> (hurry up, or we\'ll be late).',
        '---',
        '::Word;;First part;;Second part;;Example',
        '::因为 … 所以;;the reason (news to the listener);;the result;;<b>因为下雨，所以比赛取消了</b> (the match was cancelled because of the rain)',
        '::既然 … 就;;a fact both sides know;;so, my suggestion;;<b>既然来了，就多住几天吧</b> (now that you\'re here, stay a few more days)',
        '::否则;;what must happen;;what happens if not;;<b>你得多穿点儿，否则会感冒的</b> (wear something warmer, or you\'ll catch a cold)',
        '<b>既然 often ends in advice or a question.</b> 吧, 应该, 为什么 are common in the second part: <b>既然你知道，为什么不告诉我？</b> (if you knew, why didn\'t you tell me?)',
        '<b>否则 likes a future word.</b> 会, 要 or 就 usually follow it: <b>否则就来不及了</b> (or else it\'ll be too late). In speech, <b>要不然</b> or <b>不然</b> (HSK 5) are more common than 否则.',
        '<b>Common mistakes for English speakers</b>',
        '既然 for news: "Since it\'s raining (which you didn\'t know), …" is better with <b>因为</b>. 既然 means "given that we both know".',
        '既然 without 就: 既然你不舒服，早点儿回家吧 is understood, but <b>就</b> makes it sound complete.',
        '否则 at the very start: it always follows the first clause; "Otherwise?" alone is <b>要不然呢？</b> in speech.'
      ] }
    },
    {
      pats: [9, 10],
      en: { h: 'Because of, and so: 由于 and 于是', p: [
        '<b>由于</b> means "because of, due to". It does the job of 因为, but sounds more formal, as in the news, notices and reports: <b>由于天气不好，比赛取消了</b> (because of the bad weather, the match was cancelled).',
        '<b>于是</b> means "so, and then": one event led to the next. It tells a story about what happened: <b>天下雨了，于是我们回家了</b> (it started to rain, so we went home).',
        '---',
        '::Word;;Register;;Use;;Example',
        '::因为;;everyday;;any reason;;<b>因为我病了，所以没去</b> (I didn\'t go because I was ill)',
        '::由于;;formal;;the reason, usually first;;<b>由于时间关系，会议提前结束</b> (for lack of time, the meeting ended early)',
        '::所以;;everyday;;any result, past or future;;<b>明天考试，所以我今天要复习</b> (there\'s an exam tomorrow, so I\'m revising today)',
        '::于是;;telling a story;;what happened next;;<b>他看到广告，于是给那家公司打了电话</b> (he saw the advert and so called the company)',
        '<b>由于 can take a noun phrase:</b> <b>由于这个原因</b> (for this reason), <b>由于工作的关系</b> (because of work). Its result often starts with 所以 or 因此.',
        '<b>由于 goes first.</b> 因为 can come in the second clause (我没去，是因为我病了); 由于 is much more natural in the first.',
        '<b>于是 is for the past.</b> It describes a reaction that actually happened. For advice or the future, use 所以: 所以你应该早点儿睡, not 于是你应该.',
        '<b>Common mistakes for English speakers</b>',
        '由于 everywhere: in a chat with friends, 因为 sounds natural; 由于 sounds like a news report.',
        '于是 for a general result: "it\'s expensive, so few people buy it" is <b>很贵，所以买的人不多</b>. 于是 needs a sequence of events.',
        '"So" at the end: Chinese says 所以 / 于是 before the result clause, never after.'
      ] }
    },
    {
      pats: [11, 27],
      en: { h: 'Adding and contrasting: 不仅 … 而且 and 却', p: [
        '<b>不仅 … 而且</b> means "not only … but also": <b>她不仅漂亮，而且很聪明</b> (she\'s not only pretty but also clever). It says the same as 不但 … 而且, a little more formally. 而且 can be replaced or joined by 还 or 也.',
        '<b>却</b> means "yet, but" and shows that the second fact goes against the first. It is an adverb: it comes after the subject, right before the verb or adjective: <b>他很努力，成绩却不好</b> (he works hard, yet his grades are poor).',
        '---',
        '::Pattern;;Word order;;Example',
        '::same subject;;subject + 不仅 …，而且 …;;<b>他不仅会唱歌，而且唱得很好</b> (not only can he sing, he sings well)',
        '::two subjects;;不仅 + subject 1 …，而且 + subject 2 + 也 …;;<b>不仅我去，而且他也去</b> (not only am I going, he\'s going too)',
        '::但是;;at the start of the clause;;<b>他很努力，但是成绩不好</b>',
        '::却;;after the subject, before the verb;;<b>他很努力，成绩却不好</b>',
        '<b>但是 and 却 can go together:</b> <b>我给他打了电话，但是他却没接</b> (I called him, but he didn\'t pick up). 但是 opens the clause, 却 stays before the verb.',
        '<b>却 is mostly written or careful speech.</b> In a quick chat, 可是 or 但是 alone is more usual.',
        '<b>The second part should go further.</b> 不仅 … 而且 builds up: the second fact is as strong or stronger than the first.',
        '<b>Common mistakes for English speakers</b>',
        '却 at the start, like "but": 他很努力，却成绩不好 is wrong; say <b>成绩却不好</b>.',
        '不仅 after the subject when the subjects differ: with two subjects, 不仅 goes before the first: <b>不仅我去，他也去</b>.',
        '"Not only" with 不只是 everywhere: fine in speech, but the textbook pair is 不仅 … 而且.'
      ] }
    },
    {
      pats: [12, 13, 14],
      en: { h: 'Surprise and impatience: 难道, 竟然, 到底', p: [
        '<b>难道 … 吗</b> asks a question that expects no answer: "surely you don\'t …?", "don\'t tell me …". <b>这么简单的题，你难道不会吗？</b> (such an easy question, surely you can do it?) The speaker is surprised or annoyed, and means the opposite of what is asked.',
        '<b>竟然</b> says something happened that you didn\'t expect at all: <b>他竟然忘了自己的生日</b> (he actually forgot his own birthday).',
        '<b>到底</b> in a question means "… on earth, … after all": the speaker wants a clear answer at last. <b>你到底去不去？</b> (are you going or not?)',
        '---',
        '::Word;;Feeling;;Sentence type;;Example',
        '::难道;;"surely not!";;question with 吗;;<b>难道你忘了吗？</b> (don\'t tell me you forgot!)',
        '::竟然;;surprise;;statement about a fact;;<b>这么小的孩子竟然会做饭</b> (such a little child can actually cook)',
        '::到底;;impatience, wanting to know;;question with a question word or A 不 A;;<b>你到底想要什么？</b> (what on earth do you want?)',
        '<b>难道 can stand before or after the subject:</b> <b>难道你不知道吗？</b> and <b>你难道不知道吗？</b> both work. The meaning is "of course you know".',
        '<b>到底 never takes 吗.</b> It goes with a question word (什么, 为什么, 怎么) or A 不 A. 你到底去吗 is wrong.',
        '<b>到底 has a second meaning:</b> "in the end, after all", in a statement: <b>他到底还是来了</b> (he came in the end).',
        '<b>竟然 is about the past or the present</b>, about something that really happened. In speech, 居然 (HSK 5) means the same.',
        '<b>Common mistakes for English speakers</b>',
        '到底 with 吗: say <b>你到底去不去？</b>, not 你到底去吗.',
        'Answering a 难道 question literally: 难道你不知道吗 does not ask for information; the speaker thinks you do know.',
        '竟然 for something you hoped for: it marks surprise, good or bad, but not "finally"; "he finally came" is <b>他终于来了</b>.'
      ] }
    },
    {
      pats: [15, 16],
      en: { h: 'Be sure not to, and almost: 千万 and 差点儿', p: [
        '<b>千万</b> makes a warning or a request much stronger: "whatever you do, …". It comes before 别, 不要 or 要: <b>你千万别忘了带护照</b> (whatever you do, don\'t forget your passport).',
        '<b>差点儿</b> means "almost, nearly": something came very close to happening. <b>我今天差点儿迟到了</b> (I was almost late today).',
        '---',
        '::Pattern;;Meaning;;Example',
        '::千万 + 别 / 不要 + verb;;be sure not to;;<b>这件事千万不要告诉别人</b> (be sure not to tell anyone about this)',
        '::千万 + 要 + verb;;be sure to;;<b>路上千万要小心</b> (do take care on the way)',
        '::差点儿 + unwanted thing;;almost happened (luckily not);;<b>我差点儿把钥匙丢了</b> (I nearly lost my keys)',
        '::差点儿 + wanted thing;;almost happened (sadly not);;<b>我差点儿就买到票了</b> (I very nearly got a ticket)',
        '<b>千万 is for advice and orders</b>, about now or the future. It is not used to describe what happened.',
        '<b>差点儿没: a famous puzzle.</b> With something unwanted, 差点儿 and 差点儿没 mean the same: <b>差点儿迟到了</b> = <b>差点儿没迟到</b> (I was nearly late; I wasn\'t). With something wanted, 差点儿没 means "nearly didn\'t, but did": <b>我差点儿没赶上飞机</b> (I nearly missed the plane, but I caught it). Context usually makes it clear.',
        '<b>差点儿 is also written 差一点儿.</b> Both are spoken and common.',
        '<b>Common mistakes for English speakers</b>',
        '千万 alone with a plain verb: 你千万忘了 is wrong; say <b>你千万别忘了</b>.',
        '差点儿 for "almost all" (a quantity): "almost everyone came" is <b>差不多所有的人都来了</b> or <b>几乎所有的人都来了</b>, not 差点儿.',
        'Reading 差点儿没 word by word: <b>我差点儿没赶上飞机</b> means you did catch it.'
      ] }
    },
    {
      pats: [17, 18, 19],
      en: { h: 'No choice, no time: 只好, 不得不, 来不及', p: [
        '<b>只好</b> means "had no choice but to, so … instead": the first plan failed, so you take the only way left. <b>没有车了，我们只好走路回家</b> (there were no more buses, so we had to walk home).',
        '<b>不得不</b> means "have to, can\'t avoid": a double "not" that is stronger than 只好 and stresses that you don\'t want to. <b>下大雨了，比赛不得不停止</b> (it poured, so the match had to stop).',
        '<b>来不及</b> means "there isn\'t enough time (for it)", and <b>来得及</b> "there\'s still time": <b>快走吧，要来不及了！</b> (let\'s hurry, or we won\'t make it!)',
        '---',
        '::Word;;Feeling;;Example',
        '::只好;;the only option left;;<b>商店关门了，我只好明天再来</b> (the shop was shut, so I\'ll have to come back tomorrow)',
        '::不得不;;forced, against one\'s will;;<b>为了还钱，他不得不卖掉汽车</b> (to pay the money back he had to sell his car)',
        '::来不及 + verb;;no time to do it;;<b>我来不及吃早饭就出门了</b> (I left without time for breakfast)',
        '::来得及 + verb;;still time to do it;;<b>现在去还来得及</b> (if we go now, we\'ll still make it)',
        '<b>只好 and 不得不 come after the subject</b>, before the verb. 只好 sometimes comes before the subject too: <b>没人去，只好我去了</b> (nobody would go, so I had to).',
        '<b>来不及 can stand alone</b> at the end: <b>来不及了</b> (it\'s too late). Its question form is <b>来得及吗？</b> or <b>来不来得及？</b>',
        '<b>只好 sounds resigned; 不得不 sounds pressed.</b> Both talk about what you do because of the situation, not what you\'d like.',
        '<b>Common mistakes for English speakers</b>',
        '只好 and 只要 mixed up: 只要 means "as long as"; "had no choice but" is <b>只好</b>.',
        '"Have to" always as 不得不: for ordinary duties, <b>得 (děi)</b> or <b>要</b> is lighter: <b>我明天得上班</b> (I have to work tomorrow).',
        '"Too late to" with 太晚: <b>来不及</b> is the natural way to say "not enough time to do it".'
      ] }
    },
    {
      pats: [20, 21],
      en: { h: 'I\'m afraid, and originally: 恐怕 and 本来', p: [
        '<b>恐怕</b> means "I\'m afraid (that), probably": a guess, often about something you don\'t want. <b>天这么黑，恐怕要下雨了</b> (it\'s so dark, I\'m afraid it\'s going to rain). It softens bad news.',
        '<b>本来</b> means "originally, at first": what was planned or true before things changed. <b>我本来想去，后来没时间了</b> (I meant to go, but then I had no time).',
        '---',
        '::Word;;Use;;Example',
        '::恐怕;;polite guess, often unwelcome;;<b>恐怕他今天来不了了</b> (I\'m afraid he can\'t come today)',
        '::本来 … 后来 / 现在;;the earlier plan or state;;<b>他本来很瘦，现在胖了</b> (he used to be thin; now he\'s put on weight)',
        '::本来就;;"of course, it\'s always been so";;<b>这本来就是你的错</b> (this was your fault in the first place)',
        '::原来;;finding out the truth (HSK 4, part 2);;<b>原来是你啊！</b> (oh, it\'s you!)',
        '<b>恐怕 is not "to be afraid of".</b> For fear, say <b>怕</b> or <b>害怕</b>: <b>我怕狗</b> (I\'m afraid of dogs). 恐怕 only introduces a guess.',
        '<b>恐怕 makes "no" polite:</b> <b>这个周末恐怕不行</b> (I\'m afraid this weekend won\'t work). It is common at work.',
        '<b>本来 and 原来 overlap</b> for "originally", but only 原来 means "so that\'s it!" when you find something out.',
        '<b>Common mistakes for English speakers</b>',
        '恐怕 for fear: 我恐怕狗 is wrong; say <b>我怕狗</b>.',
        '本来 for a habit that has not changed: 本来 implies a change; "he has always lived here" is <b>他一直住在这儿</b>.',
        'Forgetting the second half: after 本来, say what changed (后来, 现在, 可是).'
      ] }
    },
    {
      pats: [22, 23, 24, 25, 26],
      en: { h: 'Formal prepositions: 随着, 对于, 通过, 按照, 作为', p: [
        'These five words open a sentence with a short phrase and make it sound written and careful. Each is followed by a noun phrase, then a comma, then the main sentence.',
        '<b>随着</b> "as, along with" (a change): <b>随着年龄的增加，他越来越胖了</b>. <b>对于</b> "as for, regarding": <b>对于这个问题，大家有不同的看法</b>. <b>通过</b> "through, by means of": <b>通过这次比赛，我学到了很多</b>.',
        '<b>按照</b> "according to (a rule, a plan)": <b>请按照说明书使用</b>. <b>作为</b> "as (in the role of)": <b>作为老师，我应该帮助学生</b>.',
        '---',
        '::Word;;Followed by;;Example',
        '::随着;;a change: … 的 + 增加 / 发展 / 提高;;<b>随着经济的发展，人们的生活越来越好</b> (as the economy grows, life gets better and better)',
        '::对于;;a topic or problem;;<b>对于这件事，我没有意见</b> (I have no objection to this)',
        '::通过;;a way, an experience;;<b>我是通过朋友认识他的</b> (I met him through a friend)',
        '::按照;;a rule, plan, order;;<b>按照规定，这里不能停车</b> (according to the rules, you can\'t park here)',
        '::作为;;a role or identity;;<b>作为一个学生，你应该按时完成作业</b> (as a student, you should hand in your homework on time)',
        '<b>随着 needs a change in both halves.</b> The main clause also changes, often with 越来越 or 也 + change: <b>随着天气变冷，感冒的人也多了</b> (as it gets colder, more people catch colds).',
        '<b>对于 and 对.</b> 对 can replace 对于 almost everywhere. But for how someone treats a person, only 对 works: <b>他对我很好</b> (he\'s good to me), never 他对于我很好.',
        '<b>通过 is also a verb:</b> "to pass": <b>我通过了考试</b> (I passed the exam), <b>这个计划通过了</b> (the plan was approved).',
        '<b>按照 and 根据.</b> 按照 means "follow this rule"; 根据 means "based on this information": <b>根据大家的意见，我们改了计划</b> (based on everyone\'s views, we changed the plan).',
        '<b>Common mistakes for English speakers</b>',
        '"As" always as 作为: "as I said" is <b>就像我说的</b>; "as he got older" is <b>随着年龄的增加</b>. 作为 is only "in the role of".',
        '对于 for a person\'s treatment: say <b>他对我很好</b>, not 他对于我很好.',
        '随着 with a single event: 随着他来了 is wrong; 随着 needs a gradual change (发展, 增加, 变化).'
      ] }
    },
    {
      pats: [28, 29, 30, 31],
      en: { h: 'Written-style words: 并, 是否, 任何, 将', p: [
        '<b>并</b> before 不 or 没 says "actually not, not at all", against what someone thinks: <b>这个问题并不难</b> (this question isn\'t actually hard). <b>是否</b> is a formal "whether, is it or not": <b>我不知道他是否会来</b> (I don\'t know whether he\'ll come).',
        '<b>任何</b> means "any (at all)": <b>我没有任何问题</b> (I don\'t have any questions). <b>将</b> is a written "will": <b>会议将在明天举行</b> (the meeting will be held tomorrow).',
        '---',
        '::Word;;Spoken equivalent;;Example',
        '::并 + 不 / 没;;其实不 / 没;;<b>我并没有这么说过</b> (I never actually said that)',
        '::是否;;是不是;;<b>请告诉我你是否同意</b> (please let me know whether you agree)',
        '::任何 + noun + 都 / 也;;什么 + noun + 都;;<b>任何人都可以参加</b> (anyone can take part)',
        '::将;;要, 会;;<b>新的图书馆将在下个月开放</b> (the new library will open next month)',
        '<b>并 answers an idea.</b> It corrects what someone expected or said: <b>他说很容易，其实并不容易</b> (he said it was easy, but it really isn\'t).',
        '<b>是否 replaces 是不是 and needs no 吗.</b> It comes before the verb or adjective: <b>你是否满意？</b> (are you satisfied?) is very formal, as on a form.',
        '<b>任何 likes 都 / 也</b> in a positive sentence, and 没有 / 不 in a negative one: <b>任何事情都有好的一面</b> (everything has a good side).',
        '<b>将 has another written use:</b> it can replace 把: <b>请将门关上</b> = 请把门关上. You will see it on signs and instructions.',
        '<b>Common mistakes for English speakers</b>',
        '任何 for "some" or "any" in a question: "do you have any questions?" is <b>你有什么问题吗？</b> or <b>有问题吗？</b>, not 你有任何问题吗 in everyday speech.',
        '是否 with 吗: 你是否满意吗 is wrong; 是否 already makes the question.',
        '将 in casual talk: "I\'ll go tomorrow" is <b>我明天去</b> or <b>我明天要去</b>; 我将去 sounds like a speech.'
      ] }
    }
  ],
  // Part 2 (45 patterns)
  [
    {
      pats: [33, 34, 68],
      en: { h: 'Comparing: 不如, 跟 … 相比, 倍', p: [
        '<b>A 不如 B</b> means "A is not as good as B": <b>我的汉语不如他好</b> (my Chinese isn\'t as good as his). An adjective can follow B to say in what way; without one, 不如 simply means "worse than".',
        '<b>跟 A 相比</b> (or 和 A 相比) means "compared with A" and opens the sentence: <b>跟去年相比，今年更热</b> (compared with last year, this year is hotter).',
        '<b>倍</b> means "times": <b>今年的收入是去年的两倍</b> (this year\'s income is twice last year\'s).',
        '---',
        '::Pattern;;Meaning;;Example',
        '::A 比 B + adjective;;A is more … than B;;<b>他比我高</b> (he\'s taller than me)',
        '::A 没有 B + adjective;;A is not as … as B;;<b>我没有他高</b> (I\'m not as tall as him)',
        '::A 不如 B (+ adjective);;A is not as good / … as B;;<b>坐车不如骑车快</b> (going by bus isn\'t as quick as cycling)',
        '::跟 A 相比，B …;;compared with A, B is …;;<b>跟大城市相比，这里安静多了</b> (compared with a big city, it\'s much quieter here)',
        '::A 是 B 的 + number + 倍;;A is … times B;;<b>这个房间是那个房间的三倍大</b> (this room is three times the size of that one)',
        '<b>不如 also gives advice:</b> "might as well, better to": <b>外面太冷了，不如在家看电影吧</b> (it\'s too cold outside; we might as well watch a film at home).',
        '<b>The adjective after 不如 is usually a good quality</b> (好, 快, 漂亮, 方便). 我不如他矮 sounds odd; say <b>我比他矮</b>.',
        '<b>倍 and increases.</b> 增加到两倍 means "rose to twice as much". 增加了一倍 also means "doubled" (it rose by one time the old amount). Careful writers avoid 倍 for decreases: "fell by half" is <b>减少了一半</b>.',
        '<b>Common mistakes for English speakers</b>',
        '"Not as … as" with 不比: <b>我不比他高</b> means "I\'m no taller than him" (we may be the same); "I\'m not as tall as him" is <b>我没有他高</b>.',
        '相比 without 跟 / 和: 去年相比 is incomplete; say <b>跟去年相比</b>.',
        '"Twice as many" with 两次: 次 counts times something happens; for "times as much" use <b>倍</b>.'
      ] }
    },
    {
      pats: [35, 36, 37, 41, 42],
      en: { h: 'Adding more: 再说, 另外, 此外, 并且, 同时', p: [
        'All five add something, but in different ways and registers. <b>再说</b> adds one more reason, in speech: <b>太晚了，再说你也累了，明天再做吧</b> (it\'s late, and besides, you\'re tired; do it tomorrow). <b>另外</b> adds another item or point: <b>我买了水果，另外还买了牛奶</b>.',
        '<b>此外</b> is the written "moreover": <b>这家酒店很干净，此外服务也很好</b>. <b>并且</b> joins a further action or fact: <b>他每天跑步，并且坚持了十年</b>. <b>同时</b> says two things are true at once: <b>他是老师，同时也是作家</b>.',
        '---',
        '::Word;;Register;;Adds;;Example',
        '::再说;;spoken;;one more reason (for a decision);;<b>我不去了，再说我也没钱</b> (I\'m not going; besides, I\'ve no money)',
        '::另外;;both;;another item, point or thing;;<b>另外，明天的会改到三点了</b> (also, tomorrow\'s meeting has moved to three)',
        '::此外;;written;;a further point;;<b>此外，学生还可以免费参观</b> (in addition, students can visit for free)',
        '::并且;;both, a bit formal;;a further action, often by the same subject;;<b>他通过了考试，并且拿到了第一名</b> (he passed the exam and came first)',
        '::同时;;both;;two things at the same time;;<b>我们要发展经济，同时也要保护环境</b> (we must grow the economy and protect the environment at the same time)',
        '<b>再说 is about reasons.</b> It usually comes after a first reason and supports a decision or suggestion. 再说 also has its literal meaning, "let\'s talk about it later": <b>这件事以后再说吧</b>.',
        '<b>另外 is also an adjective:</b> "other, another": <b>另外一个问题</b> (another question), <b>另外两个人</b> (the other two people).',
        '<b>并且 links two verbs</b> or clauses, much like 而且; it is not used between two nouns. For "and" between nouns, use 和.',
        '<b>Common mistakes for English speakers</b>',
        '"And" as 并且 between nouns: "apples and bananas" is <b>苹果和香蕉</b>, never 苹果并且香蕉.',
        '"And" as 和 between clauses: 我吃饭和他看电视 is wrong; between clauses use a comma, 而且, 并且 or 同时.',
        '此外 in a chat: it sounds like a report; in speech, <b>另外</b> or <b>还有</b> is more natural.'
      ] }
    },
    {
      pats: [39, 60, 61],
      en: { h: 'Three kinds of "but": 然而, 不过, 只是', p: [
        '<b>但是</b> and <b>可是</b> are the everyday "but". Three more show how strong the turn is and where you are.',
        '<b>然而</b> is a written "however", for a big turn in a story or an argument: <b>他很努力，然而还是没有成功</b> (he worked hard; however, he still didn\'t succeed). <b>不过</b> is a soft spoken "but": <b>我想去，不过没时间</b> (I\'d like to go, but I don\'t have time).',
        '<b>只是</b> is the softest: everything is fine, "it\'s just that …": <b>这件衣服很漂亮，只是有点儿贵</b> (this dress is pretty, it\'s just a bit expensive).',
        '---',
        '::Word;;Strength;;Where;;Example',
        '::然而;;strong turn;;writing, speeches;;<b>大家都以为他会赢，然而他输了</b> (everyone thought he\'d win; however, he lost)',
        '::但是 / 可是;;normal;;everywhere;;<b>我很想去，但是我得工作</b> (I\'d love to go, but I have to work)',
        '::不过;;softer;;speech;;<b>菜很好吃，不过有点儿咸</b> (the food is good, but a little salty)',
        '::只是;;softest: a small drawback;;speech and writing;;<b>他人很好，只是不太爱说话</b> (he\'s a nice person; it\'s just that he hardly talks)',
        '<b>只是 also means "only, just"</b> before a verb: <b>我只是问问</b> (I\'m just asking). The meaning depends on whether it opens a second clause.',
        '<b>不过 can soften a refusal:</b> <b>可以，不过要等一下</b> (sure, but you\'ll have to wait a bit). It keeps the "yes" in front.',
        '<b>然而 often comes with 却 or 还是</b> in the same clause: <b>然而他却没有来</b>.',
        '<b>Common mistakes for English speakers</b>',
        '然而 in chat: "but I\'m busy" to a friend is <b>不过我很忙</b> or <b>可是我很忙</b>; 然而 sounds like a novel.',
        '只是 for a big contrast: 只是 only adds a small drawback after praise; for a real contradiction use <b>但是</b>.',
        'Two "buts": 虽然 … 但是 is fine, but don\'t stack 但是不过.'
      ] }
    },
    {
      pats: [32, 38, 40],
      en: { h: 'Making a case: 要是 … 就, 首先, 因此', p: [
        'These three help you set out an argument or a plan: an "if", an order of points and a conclusion.',
        '<b>要是 … 就</b> is a spoken "if … then": <b>要是明天下雨，我们就不去了</b> (if it rains tomorrow, we won\'t go). It means the same as 如果 … 就, which is more neutral.',
        '<b>首先</b> "first of all" opens a list of points: <b>首先，我要感谢大家</b> (first of all, I\'d like to thank everyone). <b>因此</b> "so, therefore" starts the result: <b>他生病了，因此没来上课</b> (he was ill, so he didn\'t come to class).',
        '---',
        '::Step;;Spoken;;More formal;;Example',
        '::if;;要是 … 就;;如果 … 就;;<b>要是你有时间，就来帮帮我吧</b> (if you have time, come and give me a hand)',
        '::first, next, finally;;先 … 然后 … 最后;;首先 … 其次 … 最后;;<b>首先要准备材料，其次要检查一遍，最后发给经理</b> (first prepare the material, then check it, and finally send it to the manager)',
        '::so;;所以;;因此;;<b>这条路车很多，因此常常堵车</b> (this road is busy, so there are often traffic jams)',
        '<b>就 sits before the verb</b> of the second clause, after its subject: <b>要是你不去，我就不去</b>. 要是 itself can stand before or after the subject.',
        '<b>要是 … 的话</b> is very common in speech: <b>要是你累的话，就休息一下</b> (if you\'re tired, take a rest).',
        '<b>因此 is a little more formal than 所以</b> and usually doesn\'t pair with 因为 (因为 … 所以 is the pair). It can follow 由于: <b>由于时间不够，因此我们改了计划</b>.',
        '<b>Common mistakes for English speakers</b>',
        '"If" at the end of the sentence: Chinese puts the "if" clause first: <b>要是下雨，我就不去</b>, not 我不去要是下雨.',
        '要是 without 就: 要是下雨，我不去 is fine in fast speech, but <b>就</b> links the clauses more clearly.',
        '首先 without a second point: 首先 promises a list; follow it with 其次, 然后 or 最后.'
      ] }
    },
    {
      pats: [43, 44, 52, 53],
      en: { h: 'How often, and still: 从来, 仍然, 往往, 偶尔', p: [
        '<b>从来</b> + 不 / 没 means "never (ever)": <b>我从来没去过那儿</b> (I\'ve never been there). <b>仍然</b> means "still, as before", a little formal: <b>下了很大的雨，比赛仍然进行</b> (it poured, but the match still went on).',
        '<b>往往</b> says what tends to happen under certain conditions: <b>周末的时候，商场里往往人很多</b> (at weekends the shopping centre tends to be crowded). <b>偶尔</b> means "now and then": <b>我偶尔也喝一点儿酒</b> (I have a little drink now and then).',
        '---',
        '::Word;;Meaning;;Example',
        '::从来 + 没 + verb + 过;;have never (experience);;<b>他从来没迟到过</b> (he\'s never once been late)',
        '::从来 + 不 + verb;;never (habit, principle);;<b>我从来不喝咖啡</b> (I never drink coffee)',
        '::仍然;;still (= 还是, 还);;<b>十年过去了，他仍然住在那儿</b> (ten years on, he still lives there)',
        '::往往;;tends to (under a condition);;<b>人累的时候往往容易生气</b> (people tend to get angry easily when tired)',
        '::偶尔;;occasionally;;<b>他偶尔会给我打电话</b> (he calls me once in a while)',
        '<b>没 or 不 after 从来?</b> 从来没 (+ 过) is about past experience; 从来不 is about a habit or a rule you keep.',
        '<b>往往 and 常常.</b> 常常 just says "often"; 往往 states a pattern seen so far, usually with a condition (when, at weekends, in winter). 往往 is not used for the future or for wishes: "come often" is <b>常来</b>, not 往往来.',
        '<b>Frequency scale:</b> 总是 (always) → 经常 / 常常 (often) → 有时候 (sometimes) → 偶尔 (now and then) → 从来不 (never).',
        '<b>Common mistakes for English speakers</b>',
        '"Never" with 从来 alone: 我从来去过 is wrong; 从来 needs 不 or 没: <b>我从来没去过</b>.',
        '往往 for plans: "I\'ll come often" is <b>我会常来</b>; 往往 describes what usually happens.',
        '仍然 for "still" + a time: "there\'s still time" is <b>还有时间</b>; 仍然 is "still (unchanged)".'
      ] }
    },
    {
      pats: [45, 46, 47, 48, 49],
      en: { h: 'How sure: 实在, 确实, 肯定, 也许, 估计', p: [
        'These words show how sure you are, from "definitely" to "maybe".',
        '<b>肯定</b> "surely, definitely": <b>他这么努力，肯定能考好</b>. <b>确实</b> "indeed, it\'s true": it confirms something already said or thought: <b>你说得确实对</b> (what you said is indeed right).',
        '<b>估计</b> "I reckon, probably": <b>估计他今天不会来了</b>. <b>也许</b> "maybe, perhaps": <b>他没来，也许是生病了</b>. <b>实在</b> is not about certainty but strength: "really, truly (too much)": <b>这道题实在太难了</b> (this question is really too hard).',
        '---',
        '::Word;;How sure;;Example',
        '::肯定;;very sure;;<b>明天肯定会下雨</b> (it\'s definitely going to rain tomorrow)',
        '::确实;;confirmed;;<b>这个办法确实不错</b> (this method really is good)',
        '::估计;;a reasoned guess;;<b>估计要半个小时</b> (I reckon it\'ll take half an hour)',
        '::也许 / 可能;;maybe;;<b>他也许已经走了</b> (perhaps he\'s already left)',
        '::实在;;strong feeling, not a guess;;<b>实在对不起</b> (I\'m terribly sorry)',
        '<b>估计 is a verb</b>, so it can start the sentence or take a subject: <b>我估计他不会来</b>. In speech it is very common.',
        '<b>实在 often comes with 太 or 不</b>: <b>我实在吃不下了</b> (I really can\'t eat any more), <b>实在没办法</b> (there\'s really nothing we can do). It sounds sincere, often apologetic.',
        '<b>肯定 is also a verb and an adjective</b>: "to affirm, to praise; sure": <b>老师肯定了他的努力</b> (the teacher praised his efforts), <b>你肯定吗？</b> (are you sure?).',
        '<b>Common mistakes for English speakers</b>',
        '确实 for a guess: 确实 confirms a fact; for a guess use <b>肯定</b> (sure) or <b>估计</b> (likely).',
        '也许 at the very end: "he\'s ill, maybe" is <b>他也许病了</b>; 也许 goes before the verb or at the start.',
        '实在 for "actually": "actually, I\'m a teacher" is <b>其实我是老师</b>; 实在 means "really (very)".'
      ] }
    },
    {
      pats: [54, 55, 56],
      en: { h: 'A little, especially, how …!: 稍微, 尤其, 多么 … 啊', p: [
        '<b>稍微</b> means "slightly, a little" and makes a request or a comparison gentle: <b>请你稍微等一下</b> (please wait a moment). It almost always needs a small amount after the verb or adjective: 一下, 一点儿, 一些.',
        '<b>尤其</b> (or <b>尤其是</b>) singles out one case: "especially": <b>我喜欢水果，尤其是苹果</b> (I like fruit, especially apples).',
        '<b>多么 … 啊</b> is a strong exclamation: <b>这里的风景多么美啊！</b> (how beautiful the scenery is here!)',
        '---',
        '::Pattern;;Example',
        '::稍微 + verb + 一下;;<b>你稍微休息一下吧</b> (have a little rest)',
        '::稍微 + adjective + 一点儿 / 一些;;<b>这件稍微大一点儿</b> (this one\'s a little bigger)',
        '::稍微 + 有点儿 + adjective;;<b>今天稍微有点儿冷</b> (it\'s a little chilly today)',
        '::…，尤其是 + noun;;<b>他很喜欢运动，尤其是游泳</b> (he loves sport, especially swimming)',
        '::尤其 + adjective / verb;;<b>今年夏天尤其热</b> (this summer is especially hot)',
        '::多么 + adjective + 啊;;<b>你的中文说得多么好啊！</b> (how well you speak Chinese!)',
        '<b>稍微 vs 有点儿.</b> 有点儿 + adjective often sounds like a complaint (有点儿贵, a bit too expensive); 稍微 + adjective + 一点儿 compares neutrally (稍微便宜一点儿, a little cheaper).',
        '<b>尤其 comes after the general statement.</b> First the group, then the one that stands out.',
        '<b>多么 is a bit literary.</b> In speech, <b>多 … 啊</b> or <b>太 … 了</b> is more common: <b>多好啊！</b>, <b>太美了！</b>. 多么 also appears in 无论多么 (however): <b>无论多么忙，他都来看我</b>.',
        '<b>Common mistakes for English speakers</b>',
        '稍微 without the small amount: 请稍微等 sounds unfinished; say <b>请稍微等一下</b>.',
        '尤其 at the start, before the general statement: say <b>我喜欢水果，尤其是苹果</b>, not 尤其是苹果，我喜欢水果.',
        '多么 in a question: "how beautiful is it?" is <b>有多美？</b> or <b>美不美？</b>; 多么 … 啊 only exclaims.'
      ] }
    },
    {
      pats: [50, 51, 62],
      en: { h: 'Just right, hurry, so that\'s it: 正好, 赶紧, 原来', p: [
        '<b>正好</b> means "just right, as it happens": the timing, size or amount fits. <b>你来得正好，我们刚要吃饭</b> (you\'ve come at just the right time; we\'re about to eat).',
        '<b>赶紧</b> means "hurry and …, lose no time": <b>要下雨了，赶紧回家吧！</b> (it\'s going to rain, hurry home!)',
        '<b>原来</b> marks the moment you find out the truth: "so it was …, oh, it\'s …": <b>原来是你啊！我还以为是谁呢</b> (oh, it\'s you! I wondered who it was).',
        '---',
        '::Word;;Use;;Example',
        '::正好 (adjective);;fits exactly;;<b>这双鞋我穿正好</b> (these shoes fit me perfectly)',
        '::正好 (adverb);;by luck, as it happens;;<b>我正好也要去银行，一起走吧</b> (I happen to be going to the bank too; let\'s go together)',
        '::赶紧 / 赶快 + verb;;do it now;;<b>赶紧给妈妈打个电话</b> (call Mum right away)',
        '::原来 (discovery);;now I see;;<b>原来他是你哥哥！</b> (so he\'s your brother!)',
        '::原来 (earlier);;at first, formerly;;<b>我原来住在北京</b> (I used to live in Beijing)',
        '<b>赶紧 is for now or the past:</b> <b>他一听就赶紧跑了出去</b> (as soon as he heard it, he rushed out). It is not used for slow, planned actions.',
        '<b>原来 has two meanings.</b> "So that\'s it!" (finding out) and "originally, before" (like 本来, part 1). Only 原来 has the first.',
        '<b>正好 often brings an offer:</b> <b>我正好有车，我送你吧</b> (I happen to have the car; let me drive you).',
        '<b>Common mistakes for English speakers</b>',
        '"Just" as 正好: "I just arrived" is <b>我刚到</b>; 正好 is "just right, by chance".',
        '原来 for "originally" when something is surprising now: both work, but "oh, so it\'s you" can only be <b>原来是你</b>.',
        '赶紧 with 要: 我要赶紧 is fine, but don\'t use 赶紧 in a polite request to a guest; <b>请快一点儿</b> or <b>麻烦您快一点儿</b> is softer.'
      ] }
    },
    {
      pats: [57, 58, 59],
      en: { h: 'Doing it well, together, or not at all: 好好, 互相, 不必', p: [
        '<b>好好</b> + verb means "properly, with care, really": <b>你要好好学习</b> (you must study properly). Parents, teachers and friends use it a lot when giving advice.',
        '<b>互相</b> + verb means "each other": <b>我们应该互相帮助</b> (we should help each other).',
        '<b>不必</b> means "there\'s no need to": <b>你不必担心，我能行</b> (there\'s no need to worry, I can manage). It is the opposite of 必须 (must).',
        '---',
        '::Pattern;;Example',
        '::好好 (儿) + verb;;<b>好好休息，别想工作了</b> (have a good rest and stop thinking about work)',
        '::好好 + 地 + verb (written);;<b>他好好地想了想</b> (he thought it over carefully)',
        '::互相 + verb;;<b>我们互相认识一下吧</b> (let\'s introduce ourselves to each other)',
        '::不必 + verb;;<b>明天不必来上班</b> (you don\'t need to come in to work tomorrow)',
        '::必须 + verb;;<b>明天必须来上班</b> (you must come in to work tomorrow)',
        '<b>好好 is spoken and warm.</b> It is often said as 好好儿 (hǎohāor) in northern speech. It can also describe a state: <b>好好的</b> (perfectly fine): <b>刚才还好好的</b> (it was fine a moment ago).',
        '<b>互相 needs a verb with two sides:</b> 帮助, 学习, 了解, 关心, 认识. The two sides are the subject (我们, 他们, 大家).',
        '<b>不必 and 不用.</b> 不用 is more everyday; 不必 a little more formal. Both are the polite way to say "you don\'t have to": the negative of 必须 is not 不必须.',
        '<b>Common mistakes for English speakers</b>',
        '"Each other" after the verb: 我们帮助互相 is wrong; 互相 goes before the verb: <b>我们互相帮助</b>.',
        '"Don\'t have to" as 不必须 or 不要: 不要 means "don\'t!"; "you don\'t have to" is <b>不必</b> or <b>不用</b>.',
        '好好 with an adjective: 好好漂亮 is wrong; 好好 goes with verbs (and 好好的 for "fine").'
      ] }
    },
    {
      pats: [63, 64, 65, 66, 67],
      en: { h: 'Time and amount frames: 之前 / 之后, 之间, 当 … 的时候, 至少, 左右', p: [
        '<b>… 之前 / 之后</b> mean "before / after …": <b>睡觉之前别玩手机</b> (don\'t play on your phone before bed). They mean the same as 以前 / 以后, a little more formally.',
        '<b>A 和 B 之间</b> means "between A and B": <b>你和他之间发生了什么？</b> <b>当 … 的时候</b> means "when …" and opens the sentence: <b>当我回到家的时候，他已经睡了</b>.',
        '<b>至少</b> means "at least": <b>从这儿走到那儿至少要半个小时</b>. Number + <b>左右</b> means "about": <b>他三十岁左右</b> (he\'s about thirty).',
        '---',
        '::Pattern;;Example',
        '::verb / time + 之前 / 之后;;<b>吃饭之后去散步吧</b> (let\'s go for a walk after we eat)',
        '::A 和 B 之间;;<b>北京和上海之间有很多火车</b> (there are lots of trains between Beijing and Shanghai)',
        '::number + 之间;;<b>价格在一百到两百块之间</b> (the price is between 100 and 200 yuan)',
        '::当 … 的时候;;<b>当我遇到困难的时候，他总是帮我</b> (when I run into problems, he always helps)',
        '::至少 + verb / number;;<b>你至少应该说声谢谢</b> (you should at least say thank you)',
        '::number + 左右;;<b>我晚上十点左右回来</b> (I\'ll be back around ten tonight)',
        '<b>The time word comes before 之前 / 之后</b>, never after: <b>三天之后</b> (three days later), <b>来中国之前</b> (before coming to China). This is the opposite of English "after three days".',
        '<b>当 … 的时候 is more formal than … 的时候</b>, which is enough in speech: <b>我回家的时候</b>. 当 adds weight at the start of a story or a speech.',
        '<b>左右 and 大概.</b> 左右 follows the number; 大概 goes before it: <b>大概十点</b> = <b>十点左右</b>. Don\'t use both: 大概十点左右 is common but repetitive.',
        '<b>Common mistakes for English speakers</b>',
        'English order: "before sleeping" is <b>睡觉之前</b>, not 之前睡觉.',
        '左右 before the number: "about ten people" is <b>十个人左右</b> or <b>大概十个人</b>, not 左右十个人.',
        '当 without 的时候: 当我回家，他已经睡了 is heard in writing, but <b>当我回家的时候</b> is the full, safe form.'
      ] }
    },
    {
      pats: [69, 70, 71],
      en: { h: 'Cause, charge and receiving: 使, 由, 受到', p: [
        '<b>使</b> means "to make, to cause": A 使 B + adjective or verb. <b>这个消息使大家很兴奋</b> (this news made everyone excited). It is the written cousin of 让.',
        '<b>由</b> + person + verb says who is in charge of something or who does it: <b>这件事由我负责</b> (I\'m in charge of this).',
        '<b>受到</b> means "to receive" something abstract: welcome, praise, influence, criticism: <b>他的作品受到了大家的欢迎</b> (his work was well received by everyone).',
        '---',
        '::Pattern;;Register;;Example',
        '::A 让 B + verb / adjective;;spoken;;<b>这件事让我很生气</b> (this made me very angry)',
        '::A 使 B + verb / adjective;;written;;<b>运动使人健康</b> (exercise keeps people healthy)',
        '::事 + 由 + person + verb;;formal;;<b>晚饭由我来做</b> (I\'ll do dinner)',
        '::受到 + (… 的) + noun;;both;;<b>他受到了老师的表扬</b> (he was praised by the teacher)',
        '::受 + noun;;both;;<b>受欢迎</b> (popular), <b>受影响</b> (affected)',
        '<b>使 does not mean "let" or "ask".</b> 让 has three uses (let, ask, make); 使 only has "make, cause". 我使他去 is wrong; say <b>我让他去</b> (I told him to go).',
        '<b>由 puts the doer in charge.</b> It often comes with 来 or 负责: <b>由他来回答</b> (he\'ll answer). It can also mean "from": <b>由北京出发</b> (setting out from Beijing), and "made of": <b>由三部分组成</b> (made up of three parts, 组成 is HSK 5).',
        '<b>受到 often works like a passive</b> for good or neutral things: <b>受到欢迎</b>, <b>受到关注</b>. Common partners: 欢迎, 表扬, 影响, 批评, 教育.',
        '<b>Common mistakes for English speakers</b>',
        '"Make" as 做 in "it makes me happy": say <b>这让我很高兴</b> or <b>这使我很高兴</b>, not 这做我高兴.',
        '使 in daily talk: in speech, 让 is natural; 使 sounds like an essay.',
        '受到 with a concrete object: "I received a letter" is <b>我收到了一封信</b>; 受到 is for things like praise and influence.'
      ] }
    },
    {
      pats: [72, 73, 74, 75, 76],
      en: { h: 'Result and potential endings: 掉, 住, 上, 得下, 不起', p: [
        'These small words after a verb say how the action ends. You met 完, 好, 到 at HSK 3; here are five more.',
        '<b>掉</b> "away, off, gone": <b>把垃圾扔掉</b> (throw the rubbish away). <b>住</b> "held firmly, fixed": <b>记住这个密码</b> (remember this password). <b>上</b> "shut, on, attached": <b>请关上门</b> (please shut the door).',
        '<b>得下 / 不下</b> say whether there is room: <b>这个房间坐得下十个人</b> (this room can seat ten). <b>得起 / 不起</b> say whether you can afford it: <b>太贵了，我买不起</b> (it\'s too expensive, I can\'t afford it).',
        '---',
        '::Ending;;Meaning;;Examples',
        '::掉;;away, gone;;<b>扔掉</b> (throw away), <b>忘掉</b> (forget completely), <b>卖掉</b> (sell off), <b>关掉</b> (switch off)',
        '::住;;firmly in place;;<b>记住</b> (remember), <b>站住</b> (stand still, stop!), <b>拿住</b> (hold tight)',
        '::上;;closed, attached, on;;<b>关上</b> (shut), <b>穿上</b> (put on), <b>写上</b> (write in), <b>戴上</b> (put on, wear)',
        '::得下 / 不下;;room for it;;<b>放得下</b> (it fits), <b>坐不下</b> (not enough seats), <b>吃不下</b> (can\'t eat any more)',
        '::得起 / 不起;;can / can\'t afford;;<b>住得起</b> (can afford to live there), <b>买不起</b> (can\'t afford to buy)',
        '<b>得 and 不 go in the middle</b> to say "can / can\'t": 记得住 (can remember), 记不住 (can\'t remember); 关得上 (it shuts), 关不上 (it won\'t shut).',
        '<b>关上 or 关掉?</b> 关上 is for doors, windows, boxes (shut); 关掉 for lights, machines, the TV (switch off). 打开 is the opposite of both.',
        '<b>看不起</b> has its own meaning: "to look down on": <b>别看不起别人</b> (don\'t look down on others). And 对不起 (sorry) is a fixed word.',
        '<b>Common mistakes for English speakers</b>',
        '"Can\'t afford" as 不能买: 不能买 means "not allowed to buy"; "can\'t afford" is <b>买不起</b>.',
        '"Can\'t remember" as 不能记: say <b>记不住</b> (can\'t keep it in mind) or <b>想不起来</b> (can\'t recall).',
        '"There isn\'t room" as 没有空间 every time: <b>放不下</b>, <b>坐不下</b> is the natural way.'
      ] }
    }
  ]
];
