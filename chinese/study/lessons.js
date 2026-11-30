// Short lessons shown before practising tones, initials and finals (the "Lesson" tab of the pinyin parts).
// Written for this repo. Each section: a title, a few paragraphs and examples to tap and hear
// ([hanzi, pinyin, optional English meaning]). chart: 'tones' draws the pitch chart.
// Pitch values follow Chao's five-level scale (1 lowest, 5 highest): 55, 35, 214, 51.
window.ZH_LESSONS = {
  tones: [
    {
      ex: [['搭', 'dā', { en: 'to put up' }], ['答', 'dá', { en: 'to answer' }],
        ['打', 'dǎ', { en: 'to hit' }], ['大', 'dà', { en: 'big' }]],
      en: { h: 'Four tones and a light one', p: ['In Chinese the pitch of your voice is part of the word. The same syllable <b>da</b> means four different things depending on its tone.', 'Tap each example to hear it. Listen to the melody, not just the sounds.'] }
    },
    {
      chart: 'tones',
      en: { h: 'The pitch chart', p: ['Tones are drawn on a scale from 1 (your lowest comfortable note) to 5 (your highest).', '1st tone stays at 5. 2nd rises from 3 to 5. 3rd dips from 2 down to 1 and back up to 4. 4th falls from 5 to 1. Tap a line to hear it.'] }
    },
    {
      ex: [['搭', 'dā'], ['高', 'gāo'], ['书', 'shū'], ['飞', 'fēi']],
      en: { h: '1st tone: high and level', p: ['Like holding one note while singing. Start high and keep it there; don’t let it drop at the end.'] }
    },
    {
      ex: [['答', 'dá'], ['来', 'lái'], ['学', 'xué'], ['人', 'rén']],
      en: { h: '2nd tone: rising', p: ['Like a surprised “Huh?” or “Really?”. Start in the middle and go up.'] }
    },
    {
      ex: [['打', 'dǎ'], ['好', 'hǎo'], ['我', 'wǒ'], ['水', 'shuǐ']],
      en: { h: '3rd tone: low', p: ['On its own it dips low and comes back up. In a sentence it usually just stays low (a “half third tone”), so think low and relaxed rather than up and down.'] }
    },
    {
      ex: [['大', 'dà'], ['是', 'shì'], ['去', 'qù'], ['四', 'sì']],
      en: { h: '4th tone: falling', p: ['A sharp drop from high to low, like a firm “No!” or “Go!”. Short and decisive.'] }
    },
    {
      ex: [['吧', 'ba'], ['呢', 'ne'], ['哥哥', 'gēge'], ['谢谢', 'xièxie']],
      en: { h: 'The light (neutral) tone', p: ['Short and light, with no mark. Particles such as 吧 and 呢 have it, and so does the second syllable of many words.'] }
    },
    {
      ex: [['好', 'hǎo'], ['北', 'běi'], ['六', 'liù'], ['对', 'duì'], ['女', 'nǚ']],
      en: { h: 'Where the mark goes', p: ['The tone mark sits on <b>a</b> or <b>e</b> if there is one, on <b>o</b> in <b>ou</b> (hǎo, běi, dōu). In <b>iu</b> and <b>ui</b> it goes on the second letter (liù, duì). <b>ü</b> keeps its dots after n and l (nǚ, lǜ).'] }
    },
    {
      ex: [['你好', 'nǐ hǎo'], ['不是', 'bú shì'], ['一个', 'yí gè'], ['一天', 'yì tiān']],
      en: { h: 'Tones that change', p: ['Two 3rd tones in a row: the first is said as a 2nd tone. 你好 is written nǐ hǎo but said “ní hǎo”.', '不 (bù) becomes bú before a 4th tone: 不是 bú shì. 一 (yī) becomes yí before a 4th tone (一个 yí gè) and yì before the others (一天 yì tiān). Toybox writes these two changes in the pinyin.'] }
    },
    {
      en: { h: 'How to practise', p: ['Listen, then say it out loud and copy the melody; your voice learns faster than your eyes. In the practice you will hear a syllable and pick its tone, or see a mark and name the tone.'] }
    }
  ],
  initials: [
    {
      ex: [['妈', 'mā'], ['好', 'hǎo'], ['你', 'nǐ']],
      en: { h: 'Initial + final + tone', p: ['A Chinese syllable has three parts: an <b>initial</b> (the consonant at the start), a <b>final</b> (the rest) and a <b>tone</b>. 妈 mā = m + a + 1st tone.', 'This part covers the initials. Most look like English letters but some sound quite different.'] }
    },
    {
      ex: [['爸', 'bà'], ['怕', 'pà'], ['大', 'dà'], ['他', 'tā'], ['哥', 'gē'], ['可', 'kě']],
      en: { h: 'b p · d t · g k: the puff of air', p: ['Pinyin b, d, g are not voiced like English b, d, g: they are a plain p, t, k with no puff of air. p, t, k come with a strong puff.', 'Hold a tissue in front of your mouth: it should move for p, t, k and stay still for b, d, g.'] }
    },
    {
      ex: [['妈', 'mā'], ['饭', 'fàn'], ['你', 'nǐ'], ['来', 'lái'], ['好', 'hǎo']],
      en: { h: 'm f n l h', p: ['These are close to English. Only h is different: it is rougher and made further back, like the ch in Scottish “loch”.'] }
    },
    {
      ex: [['家', 'jiā'], ['去', 'qù'], ['谢', 'xiè'], ['七', 'qī']],
      en: { h: 'j q x: tongue down, lips spread', p: ['Keep the tip of the tongue behind the lower teeth and spread your lips a little, as in a smile. j is like “jee” without voicing, q is the same with a puff, x is a soft “shee”.', 'They only come before i and ü, and ü is written u after them: ju, qu, xu.'] }
    },
    {
      ex: [['中', 'zhōng'], ['吃', 'chī'], ['是', 'shì'], ['人', 'rén']],
      en: { h: 'zh ch sh r: tongue curled back', p: ['Curl the tip of the tongue up toward the roof of your mouth. zh is like the j in “jar” without voicing, ch the same with a puff, sh like “sh” with the tongue curled, and r between the English r and the s in “pleasure”.'] }
    },
    {
      ex: [['在', 'zài'], ['菜', 'cài'], ['三', 'sān'], ['字', 'zì']],
      en: { h: 'z c s: tongue behind the upper teeth', p: ['z is like the “ds” in “kids”, c like the “ts” in “cats” with a puff of air, and s is the English s.'] }
    },
    {
      ex: [['是', 'shì'], ['吃', 'chī'], ['日', 'rì'], ['字', 'zì'], ['四', 'sì']],
      en: { h: 'The buzzing i', p: ['After zh, ch, sh, r and z, c, s the letter i is not “ee”: it is a buzz that simply continues the consonant. 是 shì sounds like a long “shrr”, 四 sì like “sss”.'] }
    },
    {
      ex: [['一', 'yī'], ['我', 'wǒ'], ['鱼', 'yú'], ['五', 'wǔ']],
      en: { h: 'y and w', p: ['y and w start syllables that would otherwise begin with i, u or ü: 一 yī, 我 wǒ, 鱼 yú. They are spelling helpers more than real consonants.'] }
    }
  ],
  finals: [
    {
      ex: [['大', 'dà'], ['我', 'wǒ'], ['喝', 'hē'], ['你', 'nǐ'], ['书', 'shū'], ['女', 'nǚ']],
      en: { h: 'Six simple vowels', p: ['<b>a</b> as in “father”. <b>o</b> with rounded lips, like “or”. <b>e</b> from the back of the throat, like a relaxed “uh”. <b>i</b> like “ee”, <b>u</b> like “oo”.', '<b>ü</b>: say “ee” and round your lips as for “oo” without moving your tongue (like German ü or French u).'] }
    },
    {
      ex: [['爱', 'ài'], ['北', 'běi'], ['好', 'hǎo'], ['走', 'zǒu']],
      en: { h: 'Two vowels together', p: ['<b>ai</b> like “eye”, <b>ei</b> like “ay” in “day”, <b>ao</b> like “ow” in “now”, <b>ou</b> like “oh”. The first vowel is the strong one.'] }
    },
    {
      ex: [['三', 'sān'], ['上', 'shàng'], ['人', 'rén'], ['冷', 'lěng'], ['心', 'xīn'], ['星', 'xīng'], ['中', 'zhōng']],
      en: { h: 'Endings -n and -ng', p: ['<b>-n</b>: the tip of the tongue touches behind the upper teeth, as in “ten”. <b>-ng</b>: the back of the tongue rises, as in “sing”, and the mouth stays open.', 'Pairs to compare: an/ang, en/eng, in/ing. ong sounds like “oong”.'] }
    },
    {
      ex: [['家', 'jiā'], ['谢', 'xiè'], ['小', 'xiǎo'], ['天', 'tiān'], ['对', 'duì'], ['晚', 'wǎn'], ['学', 'xué']],
      en: { h: 'Finals that start with i, u or ü', p: ['ia, ie, iao, ian, iang, iong · ua, uo, uai, uan, uang · üe, üan, ün. Glide quickly from the first vowel into the rest: jiā is one syllable, not “ji-a”.'] }
    },
    {
      ex: [['六', 'liù'], ['对', 'duì'], ['问', 'wèn'], ['去', 'qù'], ['鱼', 'yú']],
      en: { h: 'Spelling shortcuts', p: ['Some finals are written shorter than they sound: iou → <b>iu</b> (六 liù), uei → <b>ui</b> (对 duì), uen → <b>un</b> (顿 dùn).', 'ü is written u after j, q, x and y (去 qù, 鱼 yú). With no initial, i, u and ü finals are spelled with y and w: yi, wu, yu, ye, wo, wen.'] }
    },
    {
      ex: [['喝', 'hē'], ['谢', 'xiè'], ['学', 'xué'], ['北', 'běi']],
      en: { h: 'The many faces of e', p: ['On its own e is a relaxed “uh” from the back of the throat (喝 hē). In ie and üe it is like the e in “yes” (谢 xiè, 学 xué), and in ei like “ay” (北 běi).'] }
    }
  ]
};
