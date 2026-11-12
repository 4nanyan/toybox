// Short lessons shown before practising tones, initials and finals (the "Lesson" tab of the pinyin parts).
// Written for this repo. Each section: a title, a few paragraphs and examples to tap and hear
// ([hanzi, pinyin, optional meaning in every language]). chart: 'tones' draws the pitch chart.
// Pitch values follow Chao's five-level scale (1 lowest, 5 highest): 55, 35, 214, 51.
window.ZH_LESSONS = {
  tones: [
    {
      ex: [['搭', 'dā', { en: 'to put up', fr: 'monter', ja: '架ける', ko: '걸치다', de: 'aufbauen' }], ['答', 'dá', { en: 'to answer', fr: 'répondre', ja: '答える', ko: '대답하다', de: 'antworten' }],
        ['打', 'dǎ', { en: 'to hit', fr: 'frapper', ja: '打つ', ko: '치다', de: 'schlagen' }], ['大', 'dà', { en: 'big', fr: 'grand', ja: '大きい', ko: '크다', de: 'groß' }]],
      en: { h: 'Four tones and a light one', p: ['In Chinese the pitch of your voice is part of the word. The same syllable <b>da</b> means four different things depending on its tone.', 'Tap each example to hear it. Listen to the melody, not just the sounds.'] },
      fr: { h: 'Quatre tons et un ton léger', p: ['En chinois, la hauteur de la voix fait partie du mot. La même syllabe <b>da</b> a quatre sens selon son ton.', 'Touchez chaque exemple pour l’écouter. Écoutez la mélodie, pas seulement les sons.'] },
      ja: { h: '4つの声調と軽声', p: ['中国語では声の高さの動きも単語の一部です。同じ <b>da</b> でも、声調によって4つの違う意味になります。', '例をタップして聞いてみましょう。音だけでなく、メロディーに耳を傾けてください。'] },
      ko: { h: '네 개의 성조와 가벼운 소리', p: ['중국어는 목소리의 높낮이가 단어의 일부예요. 같은 <b>da</b>라도 성조에 따라 네 가지 뜻이 돼요.', '예시를 눌러 들어 보세요. 소리보다 멜로디에 귀를 기울이세요.'] },
      de: { h: 'Vier Töne und ein leichter', p: ['Im Chinesischen gehört die Tonhöhe deiner Stimme zum Wort. Dieselbe Silbe <b>da</b> bedeutet je nach Ton vier verschiedene Dinge.', 'Tippe jedes Beispiel an, um es zu hören. Achte auf die Melodie, nicht nur auf die Laute.'] }
    },
    {
      chart: 'tones',
      en: { h: 'The pitch chart', p: ['Tones are drawn on a scale from 1 (your lowest comfortable note) to 5 (your highest).', '1st tone stays at 5. 2nd rises from 3 to 5. 3rd dips from 2 down to 1 and back up to 4. 4th falls from 5 to 1. Tap a line to hear it.'] },
      fr: { h: 'Le schéma des hauteurs', p: ['On représente les tons sur une échelle de 1 (votre note la plus basse) à 5 (la plus haute).', '1er ton : reste à 5. 2e : monte de 3 à 5. 3e : descend de 2 à 1 puis remonte à 4. 4e : chute de 5 à 1. Touchez une courbe pour l’écouter.'] },
      ja: { h: '声の高さの図', p: ['声調は 1(自分の楽に出せる一番低い音)から 5(一番高い音)までの5段階で表します。', '第1声は5のまま。第2声は3から5へ上がる。第3声は2から1へ下がってから4へ。第4声は5から1へ一気に下がる。線をタップすると音が聞けます。'] },
      ko: { h: '음높이 그림', p: ['성조는 1(편하게 낼 수 있는 가장 낮은 음)부터 5(가장 높은 음)까지 다섯 단계로 그려요.', '1성은 5에서 그대로, 2성은 3에서 5로 올라가고, 3성은 2에서 1로 내려갔다가 4로 올라가요. 4성은 5에서 1로 뚝 떨어져요. 선을 누르면 소리가 나와요.'] },
      de: { h: 'Das Tonhöhen-Diagramm', p: ['Töne werden auf einer Skala von 1 (dein tiefster bequemer Ton) bis 5 (dein höchster) dargestellt.', 'Der 1. Ton bleibt auf 5. Der 2. steigt von 3 auf 5. Der 3. sinkt von 2 auf 1 und steigt wieder auf 4. Der 4. fällt von 5 auf 1. Tippe eine Linie an, um sie zu hören.'] }
    },
    {
      ex: [['搭', 'dā'], ['高', 'gāo'], ['书', 'shū'], ['飞', 'fēi']],
      en: { h: '1st tone: high and level', p: ['Like holding one note while singing. Start high and keep it there; don’t let it drop at the end.'] },
      fr: { h: '1er ton : haut et plat', p: ['Comme une note tenue en chantant. Partez haut et restez-y, sans retomber à la fin.'] },
      ja: { h: '第1声:高く平ら', p: ['歌で一つの音をのばすように。高めに始めて、最後まで下げずに保ちます。'] },
      ko: { h: '1성: 높고 평평하게', p: ['노래에서 한 음을 길게 끄는 느낌이에요. 높게 시작해서 끝까지 떨어뜨리지 마세요.'] },
      de: { h: '1. Ton: hoch und gleichbleibend', p: ['Wie ein gehaltener Ton beim Singen. Beginne hoch und bleib oben; lass ihn am Ende nicht absinken, wie es die Stimme im Deutschen am Satzende gern tut.'] }
    },
    {
      ex: [['答', 'dá'], ['来', 'lái'], ['学', 'xué'], ['人', 'rén']],
      en: { h: '2nd tone: rising', p: ['Like a surprised “Huh?” or “Really?”. Start in the middle and go up.'] },
      fr: { h: '2e ton : montant', p: ['Comme un « Hein ? » ou « Vraiment ? » étonné. Partez du milieu et montez.'] },
      ja: { h: '第2声:上がる', p: ['驚いて「えっ?」と聞き返すように。真ん中から上へ上げます。'] },
      ko: { h: '2성: 올라가게', p: ['놀라서 "응?" 하고 되묻는 느낌이에요. 중간에서 시작해 위로 올리세요.'] },
      de: { h: '2. Ton: steigend', p: ['Wie ein erstauntes „Hä?“ oder „Wirklich?“. Beginne in der Mitte und geh nach oben.'] }
    },
    {
      ex: [['打', 'dǎ'], ['好', 'hǎo'], ['我', 'wǒ'], ['水', 'shuǐ']],
      en: { h: '3rd tone: low', p: ['On its own it dips low and comes back up. In a sentence it usually just stays low (a “half third tone”), so think low and relaxed rather than up and down.'] },
      fr: { h: '3e ton : bas', p: ['Seul, il descend très bas puis remonte. Dans une phrase, il reste le plus souvent bas (« demi-troisième ton ») : pensez grave et détendu plutôt qu’à un aller-retour.'] },
      ja: { h: '第3声:低く', p: ['単独では低く下がってから上がります。文の中ではたいてい低いまま(半3声)なので、上下させるより「低くリラックス」を意識しましょう。'] },
      ko: { h: '3성: 낮게', p: ['혼자 읽을 때는 낮게 내려갔다가 올라와요. 문장 안에서는 대개 낮게만 머물러요(반3성). 그래서 오르내림보다 "낮고 편하게"를 기억하세요.'] },
      de: { h: '3. Ton: tief', p: ['Allein sinkt er tief ab und steigt wieder an. Im Satz bleibt er meist einfach tief (ein „halber dritter Ton“), denk also eher an tief und entspannt als an auf und ab.'] }
    },
    {
      ex: [['大', 'dà'], ['是', 'shì'], ['去', 'qù'], ['四', 'sì']],
      en: { h: '4th tone: falling', p: ['A sharp drop from high to low, like a firm “No!” or “Go!”. Short and decisive.'] },
      fr: { h: '4e ton : descendant', p: ['Une chute nette du haut vers le bas, comme un « Non ! » ferme. Court et décidé.'] },
      ja: { h: '第4声:下がる', p: ['高いところから一気に下げます。きっぱり「ダメ!」と言うように、短く強く。'] },
      ko: { h: '4성: 뚝 떨어지게', p: ['높은 곳에서 아래로 단번에 떨어뜨려요. 단호하게 "안 돼!" 하듯 짧고 힘 있게.'] },
      de: { h: '4. Ton: fallend', p: ['Ein scharfer Fall von hoch nach tief, wie ein bestimmtes „Nein!“ oder „Los!“. Kurz und entschieden.'] }
    },
    {
      ex: [['吧', 'ba'], ['呢', 'ne'], ['哥哥', 'gēge'], ['谢谢', 'xièxie']],
      en: { h: 'The light (neutral) tone', p: ['Short and light, with no mark. Particles such as 吧 and 呢 have it, and so does the second syllable of many words.'] },
      fr: { h: 'Le ton léger (neutre)', p: ['Court et léger, sans signe. Les particules comme 吧 et 呢 l’ont, ainsi que la seconde syllabe de nombreux mots.'] },
      ja: { h: '軽声', p: ['短く軽く、記号はつきません。吧 や 呢 などの助詞や、多くの単語の2音節目が軽声です。'] },
      ko: { h: '경성 (가벼운 소리)', p: ['짧고 가볍게, 성조 부호가 없어요. 吧, 呢 같은 조사나 많은 단어의 두 번째 음절이 경성이에요.'] },
      de: { h: 'Der leichte (neutrale) Ton', p: ['Kurz und leicht, ohne Zeichen. Partikeln wie 吧 und 呢 haben ihn, ebenso die zweite Silbe vieler Wörter.'] }
    },
    {
      ex: [['好', 'hǎo'], ['北', 'běi'], ['六', 'liù'], ['对', 'duì'], ['女', 'nǚ']],
      en: { h: 'Where the mark goes', p: ['The tone mark sits on <b>a</b> or <b>e</b> if there is one, on <b>o</b> in <b>ou</b> (hǎo, běi, dōu). In <b>iu</b> and <b>ui</b> it goes on the second letter (liù, duì). <b>ü</b> keeps its dots after n and l (nǚ, lǜ).'] },
      fr: { h: 'Où placer le signe', p: ['Le signe se met sur <b>a</b> ou <b>e</b> s’il y en a un, sur le <b>o</b> de <b>ou</b> (hǎo, běi, dōu). Dans <b>iu</b> et <b>ui</b>, il va sur la seconde lettre (liù, duì). Le <b>ü</b> garde ses points après n et l (nǚ, lǜ).'] },
      ja: { h: '声調記号の位置', p: ['記号は <b>a</b> か <b>e</b> があればその上、<b>ou</b> なら <b>o</b> の上(hǎo, běi, dōu)。<b>iu</b> と <b>ui</b> では後ろの文字の上(liù, duì)。n と l のあとの <b>ü</b> は点を残します(nǚ, lǜ)。'] },
      ko: { h: '성조 부호의 위치', p: ['부호는 <b>a</b>나 <b>e</b>가 있으면 그 위에, <b>ou</b>에서는 <b>o</b> 위에 붙어요(hǎo, běi, dōu). <b>iu</b>와 <b>ui</b>는 뒤 글자 위에 붙어요(liù, duì). n, l 뒤의 <b>ü</b>는 점을 그대로 써요(nǚ, lǜ).'] },
      de: { h: 'Wo das Zeichen steht', p: ['Das Tonzeichen steht auf <b>a</b> oder <b>e</b>, wenn es eines gibt, und in <b>ou</b> auf dem <b>o</b> (hǎo, běi, dōu). Bei <b>iu</b> und <b>ui</b> steht es auf dem zweiten Buchstaben (liù, duì). <b>ü</b> behält nach n und l seine Punkte (nǚ, lǜ).'] }
    },
    {
      ex: [['你好', 'nǐ hǎo'], ['不是', 'bú shì'], ['一个', 'yí gè'], ['一天', 'yì tiān']],
      en: { h: 'Tones that change', p: ['Two 3rd tones in a row: the first is said as a 2nd tone. 你好 is written nǐ hǎo but said “ní hǎo”.', '不 (bù) becomes bú before a 4th tone: 不是 bú shì. 一 (yī) becomes yí before a 4th tone (一个 yí gè) and yì before the others (一天 yì tiān). Toybox writes these two changes in the pinyin.'] },
      fr: { h: 'Les tons qui changent', p: ['Deux 3e tons de suite : le premier se prononce comme un 2e. 你好 s’écrit nǐ hǎo mais se dit « ní hǎo ».', '不 (bù) devient bú devant un 4e ton : 不是 bú shì. 一 (yī) devient yí devant un 4e ton (一个 yí gè) et yì devant les autres (一天 yì tiān). Toybox écrit ces deux changements dans le pinyin.'] },
      ja: { h: '変わる声調', p: ['第3声が2つ続くと、前の方は第2声で発音します。你好 は nǐ hǎo と書きますが「ní hǎo」と言います。', '不(bù)は第4声の前で bú に(不是 bú shì)。一(yī)は第4声の前で yí(一个 yí gè)、それ以外の前で yì(一天 yì tiān)になります。Toybox のピンインはこの2つの変化を反映して書いています。'] },
      ko: { h: '바뀌는 성조', p: ['3성이 두 번 이어지면 앞의 것을 2성으로 읽어요. 你好는 nǐ hǎo라고 쓰지만 "ní hǎo"라고 말해요.', '不(bù)는 4성 앞에서 bú가 돼요(不是 bú shì). 一(yī)는 4성 앞에서 yí(一个 yí gè), 그 밖의 성조 앞에서는 yì(一天 yì tiān)가 돼요. Toybox 병음은 이 두 가지 변화를 반영해서 적어요.'] },
      de: { h: 'Töne, die sich ändern', p: ['Zwei 3. Töne hintereinander: Der erste wird als 2. Ton gesprochen. 你好 schreibt man nǐ hǎo, sagt aber „ní hǎo“.', '不 (bù) wird vor einem 4. Ton zu bú: 不是 bú shì. 一 (yī) wird vor einem 4. Ton zu yí (一个 yí gè) und vor den anderen Tönen zu yì (一天 yì tiān). Toybox schreibt diese beiden Änderungen ins Pinyin.'] }
    },
    {
      en: { h: 'How to practise', p: ['Listen, then say it out loud and copy the melody; your voice learns faster than your eyes. In the practice you will hear a syllable and pick its tone, or see a mark and name the tone.'] },
      fr: { h: 'Comment s’entraîner', p: ['Écoutez, puis répétez à voix haute en copiant la mélodie : la voix apprend plus vite que les yeux. Dans l’exercice, vous entendrez une syllabe pour en choisir le ton, ou verrez un signe pour nommer le ton.'] },
      ja: { h: '練習のしかた', p: ['聞いたら、声に出してメロディーをまねしましょう。目より声のほうが早く覚えます。練習では、音を聞いて声調を選んだり、記号を見て何声か答えたりします。'] },
      ko: { h: '연습하는 법', p: ['듣고 나서 소리 내어 멜로디를 따라 해 보세요. 눈보다 목소리가 더 빨리 익혀요. 연습에서는 소리를 듣고 성조를 고르거나, 부호를 보고 몇 성인지 맞혀요.'] },
      de: { h: 'So übst du', p: ['Hör zu, sprich laut nach und ahme die Melodie nach; deine Stimme lernt schneller als deine Augen. In der Übung hörst du eine Silbe und wählst ihren Ton, oder du siehst ein Zeichen und nennst den Ton.', 'Vorsicht bei Fragen: Im Deutschen geht die Stimme am Ende einer Frage nach oben. Im Chinesischen behält jedes Wort seinen Ton, auch das letzte; die Frage macht ein Wort wie 吗, nicht die Stimme.'] }
    }
  ],
  initials: [
    {
      ex: [['妈', 'mā'], ['好', 'hǎo'], ['你', 'nǐ']],
      en: { h: 'Initial + final + tone', p: ['A Chinese syllable has three parts: an <b>initial</b> (the consonant at the start), a <b>final</b> (the rest) and a <b>tone</b>. 妈 mā = m + a + 1st tone.', 'This part covers the initials. Most look like English letters but some sound quite different.'] },
      fr: { h: 'Initiale + finale + ton', p: ['Une syllabe chinoise a trois parties : une <b>initiale</b> (la consonne du début), une <b>finale</b> (le reste) et un <b>ton</b>. 妈 mā = m + a + 1er ton.', 'Cette partie présente les initiales. La plupart ressemblent à des lettres françaises, mais certaines se prononcent très différemment.'] },
      ja: { h: '声母+韻母+声調', p: ['中国語の音節は3つの部分からなります。最初の子音の<b>声母</b>、残りの<b>韻母</b>、そして<b>声調</b>。妈 mā = m + a + 第1声。', 'ここでは声母を学びます。ローマ字と同じ形でも、読み方がかなり違うものがあります。'] },
      ko: { h: '성모 + 운모 + 성조', p: ['중국어 음절은 세 부분이에요. 맨 앞 자음인 <b>성모</b>, 나머지인 <b>운모</b>, 그리고 <b>성조</b>. 妈 mā = m + a + 1성.', '이 파트는 성모예요. 알파벳처럼 생겼지만 소리가 꽤 다른 것들이 있어요.'] },
      de: { h: 'Anlaut + Auslaut + Ton', p: ['Eine chinesische Silbe hat drei Teile: einen <b>Anlaut</b> (den Konsonanten am Anfang), einen <b>Auslaut</b> (den Rest) und einen <b>Ton</b>. 妈 mā = m + a + 1. Ton.', 'In diesem Teil geht es um die Anlaute. Die meisten sehen aus wie deutsche Buchstaben, aber einige klingen ganz anders: j, q, x, z, c, zh, ch, sh, r, w und sogar s.'] }
    },
    {
      ex: [['爸', 'bà'], ['怕', 'pà'], ['大', 'dà'], ['他', 'tā'], ['哥', 'gē'], ['可', 'kě']],
      en: { h: 'b p · d t · g k: the puff of air', p: ['Pinyin b, d, g are not voiced like English b, d, g: they are a plain p, t, k with no puff of air. p, t, k come with a strong puff.', 'Hold a tissue in front of your mouth: it should move for p, t, k and stay still for b, d, g.'] },
      fr: { h: 'b p · d t · g k : le souffle', p: ['b, d, g en pinyin ne sont pas sonores comme en français : ce sont des p, t, k sans souffle. p, t, k s’accompagnent d’un fort souffle d’air.', 'Tenez un mouchoir devant la bouche : il doit bouger pour p, t, k et rester immobile pour b, d, g.'] },
      ja: { h: 'b p・d t・g k:息の強さ', p: ['ピンインの b, d, g は日本語の濁音ではなく、息を出さない「パ・タ・カ」です。p, t, k は息を強く出します。', '口の前にティッシュをかざしてみましょう。p, t, k では揺れ、b, d, g では揺れません。'] },
      ko: { h: 'b p · d t · g k: 바람의 세기', p: ['병음 b, d, g는 영어의 b, d, g가 아니라 바람 없는 ㅃ, ㄸ, ㄲ에 가까워요. p, t, k는 바람을 세게 내는 ㅍ, ㅌ, ㅋ이에요.', '입 앞에 휴지를 대 보세요. p, t, k에서는 흔들리고, b, d, g에서는 가만히 있어야 해요.'] },
      de: { h: 'b p · d t · g k: der Hauch', p: ['Pinyin b, d, g sind nicht stimmhaft: Sie sind ein einfaches p, t, k ohne Hauch, wie in „Spiel“, „Stein“ und „Skat“. p, t, k haben einen kräftigen Hauch, noch stärker als im Deutschen.', 'Halte ein Taschentuch vor den Mund: Bei p, t, k soll es sich bewegen, bei b, d, g still bleiben.'] }
    },
    {
      ex: [['妈', 'mā'], ['饭', 'fàn'], ['你', 'nǐ'], ['来', 'lái'], ['好', 'hǎo']],
      en: { h: 'm f n l h', p: ['These are close to English. Only h is different: it is rougher and made further back, like the ch in Scottish “loch”.'] },
      fr: { h: 'm f n l h', p: ['Proches du français. Seul h diffère : il est plus rauque, prononcé au fond de la gorge, presque comme la jota espagnole.'] },
      ja: { h: 'm f n l h', p: ['ほぼローマ字どおりです。h だけは違い、のどの奥をこするように強めに出します。'] },
      ko: { h: 'm f n l h', p: ['거의 알파벳대로예요. h만 달라서, 목 안쪽을 긁듯이 거칠게 내요. f는 윗니를 아랫입술에 대고 내는 소리예요.'] },
      de: { h: 'm f n l h', p: ['Diese Laute sind fast wie im Deutschen. Nur h ist anders: Es ist kein Hauch wie in „Haus“, sondern rau und weiter hinten gebildet, wie das ch in „Bach“, nur etwas weicher.'] }
    },
    {
      ex: [['家', 'jiā'], ['去', 'qù'], ['谢', 'xiè'], ['七', 'qī']],
      en: { h: 'j q x: tongue down, lips spread', p: ['Keep the tip of the tongue behind the lower teeth and spread your lips a little, as in a smile. j is like “jee” without voicing, q is the same with a puff, x is a soft “shee”.', 'They only come before i and ü, and ü is written u after them: ju, qu, xu.'] },
      fr: { h: 'j q x : langue en bas, lèvres étirées', p: ['Pointe de la langue derrière les dents du bas, lèvres un peu étirées comme pour sourire. j ressemble à « dji » sourd, q au même avec un souffle, x à un « chi » doux.', 'Ils ne s’emploient que devant i et ü, et ü s’écrit u après eux : ju, qu, xu.'] },
      ja: { h: 'j q x:舌先は下、口は横に', p: ['舌先を下の歯の裏につけ、口を少し横に引きます。j は息を出さない「ジ」、q は息を出す「チ」、x は柔らかい「シ」。', 'i と ü の前にしか来ません。その場合 ü は u と書きます(ju, qu, xu)。'] },
      ko: { h: 'j q x: 혀끝은 아래, 입은 옆으로', p: ['혀끝을 아랫니 뒤에 두고 입을 살짝 옆으로 벌려요. j는 바람 없는 "지", q는 바람을 낸 "치", x는 부드러운 "시"예요.', 'i와 ü 앞에만 오고, 이때 ü는 u로 써요(ju, qu, xu).'] },
      de: { h: 'j q x: Zunge unten, Lippen breit', p: ['Die Zungenspitze bleibt hinter den unteren Zähnen, die Lippen sind leicht gespreizt wie beim Lächeln. x klingt wie das ch in „ich“. j ist ein „dj“ ohne Stimme, q dasselbe mit Hauch, ähnlich wie „tsch“ in „Tschüss“, nur mit flacher Zunge. Pinyin j ist nie das deutsche j aus „ja“.', 'Sie stehen nur vor i und ü, und ü wird nach ihnen als u geschrieben: ju, qu, xu. 去 qù sprichst du also mit ü, nicht mit u.'] }
    },
    {
      ex: [['中', 'zhōng'], ['吃', 'chī'], ['是', 'shì'], ['人', 'rén']],
      en: { h: 'zh ch sh r: tongue curled back', p: ['Curl the tip of the tongue up toward the roof of your mouth. zh is like the j in “jar” without voicing, ch the same with a puff, sh like “sh” with the tongue curled, and r between the English r and the s in “pleasure”.'] },
      fr: { h: 'zh ch sh r : langue retroussée', p: ['Retroussez la pointe de la langue vers le palais. zh ressemble à un « dj » sourd, ch au même avec un souffle, sh à « ch » langue retroussée, et r se situe entre le r anglais et le j de « journal ».'] },
      ja: { h: 'zh ch sh r:そり舌', p: ['舌先を上あごの方へそり上げます。zh は息を出さない「ヂ」、ch は息を出す「チ」、sh は舌をそった「シ」、r は英語の r と「ジ」の間のような音です。'] },
      ko: { h: 'zh ch sh r: 혀를 말아 올려서', p: ['혀끝을 입천장 쪽으로 말아 올려요. zh는 바람 없는 "즈", ch는 바람을 낸 "츠", sh는 혀를 만 "스", r은 영어 r과 "르" 사이 소리예요.'] },
      de: { h: 'zh ch sh r: Zunge zurückgebogen', p: ['Biege die Zungenspitze nach oben zum Gaumen. zh ist wie „dsch“ in „Dschungel“, aber ohne Stimme, ch dasselbe mit Hauch, also ein „tsch“ und nie das deutsche ch aus „ich“ oder „Bach“. sh ist ein „sch“ mit zurückgebogener Zunge, und r liegt zwischen dem englischen r und dem j in „Journal“; es ist nie ein gerolltes r oder ein Rachen-r.'] }
    },
    {
      ex: [['在', 'zài'], ['菜', 'cài'], ['三', 'sān'], ['字', 'zì']],
      en: { h: 'z c s: tongue behind the upper teeth', p: ['z is like the “ds” in “kids”, c like the “ts” in “cats” with a puff of air, and s is the English s.'] },
      fr: { h: 'z c s : langue derrière les dents du haut', p: ['z ressemble au « ds » de l’anglais « kids », c au « ts » de « tsar » avec un souffle, s au s français.'] },
      ja: { h: 'z c s:舌先は上の歯の裏', p: ['z は息を出さない「ズ」(「ツ」の濁らない音)、c は息を出す「ツ」、s は「ス」です。'] },
      ko: { h: 'z c s: 혀끝은 윗니 뒤', p: ['z는 바람 없는 "쯔", c는 바람을 낸 "츠", s는 "쓰"에 가까워요.'] },
      de: { h: 'z c s: Zunge hinter den oberen Zähnen', p: ['z ist wie „ds“ in „abends“, ohne Hauch. c klingt wie das deutsche z in „Zeit“, mit kräftigem Hauch. Das deutsche z entspricht also eher dem Pinyin c, nicht dem Pinyin z.', 's ist immer scharf wie in „Haus“ oder „Wasser“, auch am Wortanfang: 三 sān klingt nie wie das s in „Sonne“.'] }
    },
    {
      ex: [['是', 'shì'], ['吃', 'chī'], ['日', 'rì'], ['字', 'zì'], ['四', 'sì']],
      en: { h: 'The buzzing i', p: ['After zh, ch, sh, r and z, c, s the letter i is not “ee”: it is a buzz that simply continues the consonant. 是 shì sounds like a long “shrr”, 四 sì like “sss”.'] },
      fr: { h: 'Le i qui bourdonne', p: ['Après zh, ch, sh, r et z, c, s, la lettre i ne se lit pas « i » : c’est un bourdonnement qui prolonge la consonne. 是 shì sonne comme un long « chrr », 四 sì comme « sss ».'] },
      ja: { h: '「イ」と読まない i', p: ['zh, ch, sh, r と z, c, s のあとの i は「イ」ではなく、子音をそのままのばしたような音です。是 shì は「シー」ではなく「シュ」に近く、四 sì は「スー」に近い音です。'] },
      ko: { h: '"이"가 아닌 i', p: ['zh, ch, sh, r와 z, c, s 뒤의 i는 "이"가 아니라 자음을 그대로 끄는 소리예요. 是 shì는 "스"에 가깝고(혀를 만 채로), 四 sì는 "쓰"에 가까워요.'] },
      de: { h: 'Das summende i', p: ['Nach zh, ch, sh, r und z, c, s ist i kein „i“: Es ist ein Summen, das den Konsonanten einfach verlängert. 是 shì klingt wie ein langes „schrr“, 四 sì wie „sss“.'] }
    },
    {
      ex: [['一', 'yī'], ['我', 'wǒ'], ['鱼', 'yú'], ['五', 'wǔ']],
      en: { h: 'y and w', p: ['y and w start syllables that would otherwise begin with i, u or ü: 一 yī, 我 wǒ, 鱼 yú. They are spelling helpers more than real consonants.'] },
      fr: { h: 'y et w', p: ['y et w commencent les syllabes qui débuteraient sinon par i, u ou ü : 一 yī, 我 wǒ, 鱼 yú. Ce sont des aides d’écriture plus que de vraies consonnes.'] },
      ja: { h: 'y と w', p: ['y と w は、i, u, ü で始まる音節の先頭に書く文字です(一 yī, 我 wǒ, 鱼 yú)。子音というより綴りの約束です。'] },
      ko: { h: 'y와 w', p: ['y와 w는 i, u, ü로 시작하는 음절 앞에 붙이는 글자예요(一 yī, 我 wǒ, 鱼 yú). 진짜 자음이라기보다 표기 규칙이에요.'] },
      de: { h: 'y und w', p: ['y und w beginnen Silben, die sonst mit i, u oder ü anfangen würden: 一 yī, 我 wǒ, 鱼 yú. Sie sind eher Schreibhilfen als echte Konsonanten.', 'Pinyin y klingt wie das deutsche j in „ja“. Pinyin w ist ein kurzes u wie das englische w in „water“, nie das deutsche w aus „Wasser“: 我 wǒ klingt wie „uo“.'] }
    }
  ],
  finals: [
    {
      ex: [['大', 'dà'], ['我', 'wǒ'], ['喝', 'hē'], ['你', 'nǐ'], ['书', 'shū'], ['女', 'nǚ']],
      en: { h: 'Six simple vowels', p: ['<b>a</b> as in “father”. <b>o</b> with rounded lips, like “or”. <b>e</b> from the back of the throat, like a relaxed “uh”. <b>i</b> like “ee”, <b>u</b> like “oo”.', '<b>ü</b>: say “ee” and round your lips as for “oo” without moving your tongue (like German ü or French u).'] },
      fr: { h: 'Six voyelles simples', p: ['<b>a</b> comme dans « papa ». <b>o</b> lèvres arrondies, comme « eau ». <b>e</b> au fond de la gorge, un « eu » relâché. <b>i</b> comme « i », <b>u</b> comme « ou ».', '<b>ü</b> : c’est le u français (« tu »).'] },
      ja: { h: '6つの単母音', p: ['<b>a</b> は口を大きく「ア」。<b>o</b> は唇を丸めて「オ」。<b>e</b> はのどの奥から力を抜いた「ウ」と「オ」の間。<b>i</b> は「イ」、<b>u</b> は唇を突き出す「ウ」。', '<b>ü</b> は「イ」と言いながら唇を「ウ」の形に丸める音です。'] },
      ko: { h: '여섯 개의 단모음', p: ['<b>a</b>는 입을 크게 "아", <b>o</b>는 입술을 둥글게 "오", <b>e</b>는 목 안쪽에서 힘을 뺀 "으어", <b>i</b>는 "이", <b>u</b>는 입술을 내민 "우".', '<b>ü</b>는 "이"를 말하면서 입술을 "우" 모양으로 둥글게 하는 소리로, "위"를 끝까지 입 모양 그대로 내는 느낌이에요.'] },
      de: { h: 'Sechs einfache Vokale', p: ['<b>a</b> wie in „Vater“. <b>o</b> mit gerundeten Lippen, wie in „Ort“. <b>e</b> hinten im Hals, wie ein entspanntes e in „bitte“. <b>i</b> wie in „Liebe“, <b>u</b> wie in „Mut“.', '<b>ü</b> ist genau das deutsche ü wie in „müde“. Nur steht es nicht immer mit Punkten da: Nach j, q, x und y schreibt man u (去 qù, 鱼 yú), gesprochen wird trotzdem ü.'] }
    },
    {
      ex: [['爱', 'ài'], ['北', 'běi'], ['好', 'hǎo'], ['走', 'zǒu']],
      en: { h: 'Two vowels together', p: ['<b>ai</b> like “eye”, <b>ei</b> like “ay” in “day”, <b>ao</b> like “ow” in “now”, <b>ou</b> like “oh”. The first vowel is the strong one.'] },
      fr: { h: 'Deux voyelles ensemble', p: ['<b>ai</b> comme « aïe », <b>ei</b> comme « eille » dans « abeille », <b>ao</b> comme « aô », <b>ou</b> comme « ô-ou ». La première voyelle est la plus forte.'] },
      ja: { h: '二重母音', p: ['<b>ai</b>「アイ」、<b>ei</b>「エイ」、<b>ao</b>「アオ」、<b>ou</b>「オウ」。前の母音をはっきり、後ろを軽く。'] },
      ko: { h: '두 모음이 이어질 때', p: ['<b>ai</b> "아이", <b>ei</b> "에이", <b>ao</b> "아오", <b>ou</b> "오우". 앞 모음을 또렷하게, 뒤는 가볍게.'] },
      de: { h: 'Zwei Vokale zusammen', p: ['<b>ai</b> wie in „Mai“, <b>ao</b> wie au in „Haus“, <b>ou</b> wie ein o mit u-Nachklang. Der erste Vokal ist der starke.', 'Vorsicht bei <b>ei</b>: Es klingt wie „ey“ in „Hey“, nicht wie das deutsche ei in „mein“. 北 běi ist also nicht „bai“; das deutsche ei entspricht dem Pinyin ai.'] }
    },
    {
      ex: [['三', 'sān'], ['上', 'shàng'], ['人', 'rén'], ['冷', 'lěng'], ['心', 'xīn'], ['星', 'xīng'], ['中', 'zhōng']],
      en: { h: 'Endings -n and -ng', p: ['<b>-n</b>: the tip of the tongue touches behind the upper teeth, as in “ten”. <b>-ng</b>: the back of the tongue rises, as in “sing”, and the mouth stays open.', 'Pairs to compare: an/ang, en/eng, in/ing. ong sounds like “oong”.'] },
      fr: { h: 'Finales en -n et -ng', p: ['<b>-n</b> : la pointe de la langue touche l’arrière des dents du haut. <b>-ng</b> : c’est l’arrière de la langue qui se lève, comme dans l’anglais « sing », bouche ouverte.', 'Paires à comparer : an/ang, en/eng, in/ing. ong se dit « oung ».'] },
      ja: { h: '-n と -ng', p: ['<b>-n</b> は舌先を上の歯の裏につけて終わる「案内(アンナイ)」の「ン」。<b>-ng</b> は舌の奥を上げ、口を開けたまま終わる「案外(アンガイ)」の「ン」です。', '比べてみましょう:an/ang、en/eng、in/ing。ong は「オン」より「ウン」に近い音。'] },
      ko: { h: '받침 -n과 -ng', p: ['<b>-n</b>은 혀끝을 윗니 뒤에 붙이는 ㄴ 받침, <b>-ng</b>는 혀 뒤쪽을 올리는 ㅇ 받침이에요. 한국어 받침과 거의 같아서 구별하기 쉬워요.', '비교해 보세요: an/ang, en/eng, in/ing. ong은 "옹"보다 "웅"에 가까워요.'] },
      de: { h: 'Endungen -n und -ng', p: ['<b>-n</b>: Die Zungenspitze berührt die Stelle hinter den oberen Zähnen, wie in „Bahn“. <b>-ng</b>: Der Zungenrücken hebt sich, wie in „lang“, und der Mund bleibt offen. Wie im Deutschen ist ng ein einziger Laut, ohne hörbares g.', 'Paare zum Vergleichen: an/ang, en/eng, in/ing. ong klingt wie „ung“ in „Zunge“.'] }
    },
    {
      ex: [['家', 'jiā'], ['谢', 'xiè'], ['小', 'xiǎo'], ['天', 'tiān'], ['对', 'duì'], ['晚', 'wǎn'], ['学', 'xué']],
      en: { h: 'Finals that start with i, u or ü', p: ['ia, ie, iao, ian, iang, iong · ua, uo, uai, uan, uang · üe, üan, ün. Glide quickly from the first vowel into the rest: jiā is one syllable, not “ji-a”.'] },
      fr: { h: 'Finales commençant par i, u ou ü', p: ['ia, ie, iao, ian, iang, iong · ua, uo, uai, uan, uang · üe, üan, ün. Glissez vite de la première voyelle vers la suite : jiā est une seule syllabe, pas « ji-a ».'] },
      ja: { h: 'i・u・ü で始まる韻母', p: ['ia, ie, iao, ian, iang, iong・ua, uo, uai, uan, uang・üe, üan, ün。最初の母音からすばやく続けます。jiā は「ジ・ア」ではなく1音節です。'] },
      ko: { h: 'i, u, ü로 시작하는 운모', p: ['ia, ie, iao, ian, iang, iong · ua, uo, uai, uan, uang · üe, üan, ün. 첫 모음에서 빠르게 미끄러지듯 이어요. jiā는 "지-아"가 아니라 한 음절 "쟈"예요.'] },
      de: { h: 'Auslaute, die mit i, u oder ü beginnen', p: ['ia, ie, iao, ian, iang, iong · ua, uo, uai, uan, uang · üe, üan, ün. Gleite schnell vom ersten Vokal in den Rest: jiā ist eine Silbe, nicht „ji-a“.', 'Zwei Fallen für Deutschsprachige: <b>ie</b> ist nicht das lange i aus „Liebe“, sondern i + ä (谢 xiè). Und <b>ian</b> klingt wie „jän“: 天 tiān, nicht „tjan“.'] }
    },
    {
      ex: [['六', 'liù'], ['对', 'duì'], ['问', 'wèn'], ['去', 'qù'], ['鱼', 'yú']],
      en: { h: 'Spelling shortcuts', p: ['Some finals are written shorter than they sound: iou → <b>iu</b> (六 liù), uei → <b>ui</b> (对 duì), uen → <b>un</b> (顿 dùn).', 'ü is written u after j, q, x and y (去 qù, 鱼 yú). With no initial, i, u and ü finals are spelled with y and w: yi, wu, yu, ye, wo, wen.'] },
      fr: { h: 'Raccourcis d’écriture', p: ['Certaines finales s’écrivent plus court qu’elles ne se disent : iou → <b>iu</b> (六 liù), uei → <b>ui</b> (对 duì), uen → <b>un</b> (顿 dùn).', 'ü s’écrit u après j, q, x et y (去 qù, 鱼 yú). Sans initiale, les finales en i, u, ü s’écrivent avec y et w : yi, wu, yu, ye, wo, wen.'] },
      ja: { h: '綴りの省略', p: ['発音より短く書く韻母があります:iou → <b>iu</b>(六 liù)、uei → <b>ui</b>(对 duì)、uen → <b>un</b>(顿 dùn)。', 'j, q, x, y のあとの ü は u と書きます(去 qù, 鱼 yú)。声母がないときは y, w を使って yi, wu, yu, ye, wo, wen と書きます。'] },
      ko: { h: '줄여 쓰는 규칙', p: ['소리보다 짧게 쓰는 운모가 있어요: iou → <b>iu</b>(六 liù), uei → <b>ui</b>(对 duì), uen → <b>un</b>(顿 dùn).', 'j, q, x, y 뒤의 ü는 u로 써요(去 qù, 鱼 yú). 성모가 없으면 y와 w를 붙여 yi, wu, yu, ye, wo, wen처럼 써요.'] },
      de: { h: 'Abkürzungen beim Schreiben', p: ['Manche Auslaute werden kürzer geschrieben, als sie klingen: iou → <b>iu</b> (六 liù), uei → <b>ui</b> (对 duì), uen → <b>un</b> (顿 dùn).', 'ü wird nach j, q, x und y als u geschrieben (去 qù, 鱼 yú). Ohne Anlaut schreibt man Auslaute mit i, u und ü mit y und w: yi, wu, yu, ye, wo, wen.'] }
    },
    {
      ex: [['喝', 'hē'], ['谢', 'xiè'], ['学', 'xué'], ['北', 'běi']],
      en: { h: 'The many faces of e', p: ['On its own e is a relaxed “uh” from the back of the throat (喝 hē). In ie and üe it is like the e in “yes” (谢 xiè, 学 xué), and in ei like “ay” (北 běi).'] },
      fr: { h: 'Les visages du e', p: ['Seul, e est un « eu » relâché venu du fond de la gorge (喝 hē). Dans ie et üe, il ressemble au « è » de « mère » (谢 xiè, 学 xué), et dans ei à « eille » (北 běi).'] },
      ja: { h: 'e のいろいろな音', p: ['e だけのときは、のどの奥から力を抜いた音(喝 hē)。ie, üe の中では「エ」(谢 xiè, 学 xué)、ei では「エイ」(北 běi)になります。'] },
      ko: { h: 'e의 여러 얼굴', p: ['e 혼자일 때는 목 안쪽에서 힘을 뺀 "으어"(喝 hē)예요. ie, üe 안에서는 "에"(谢 xiè, 学 xué), ei에서는 "에이"(北 běi)가 돼요.'] },
      de: { h: 'Die vielen Gesichter des e', p: ['Allein ist e ein entspanntes e weit hinten im Hals, ähnlich wie in „bitte“, aber ohne die Lippen zu runden (喝 hē). In ie und üe klingt es wie ä in „Bär“ (谢 xiè, 学 xué), und in ei wie das e im englischen „hey“ (北 běi).'] }
    }
  ]
};
