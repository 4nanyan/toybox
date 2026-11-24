// ACCA TX-UK part B1: Who pays UK income tax (residence and the scope of income tax). Original content (see
// acca/tools/FORMAT.md). Tax year 2025/26, Finance Act 2025.
(window.ACCA_TX_DATA = window.ACCA_TX_DATA || {}).b1 = {
  lessons: {
    b1a: {
      cap: "UK residence",
      tldr: "Residence decides what income the UK taxes: run the automatic overseas tests, then the automatic UK tests, then count UK ties.",
      icon: "globe",
      points: [
        { h: "Why it matters", t: "A **UK resident** pays UK income tax on income from anywhere in the world. A person who is **not UK resident** pays UK income tax only on income that arises in the UK, such as UK rent." },
        { h: "Counting days", t: "A day counts as a **day in the UK** if the person is in the UK at the **end of the day** (midnight). The day of arrival usually counts; the day of departure does not." },
        { h: "Test 1: automatic overseas", t: "Not resident if in the UK **under 16 days** (resident in any of the last three tax years) or **under 46 days** (resident in none), or working **full-time overseas** with under 91 UK days and 31 UK working days." },
        { h: "Test 2: automatic UK", t: "If no overseas test is met, UK resident if: in the UK **183 days or more**; or their **only home is in the UK** and they spend at least 30 days there; or they **work full-time in the UK**." },
        { h: "Test 3: sufficient ties", t: "Otherwise count **UK ties** and compare with the table: the more days in the UK, the fewer ties needed. Someone resident in any of the last three tax years needs fewer ties than a newcomer." },
        { h: "Family, home and work ties", t: "**Family**: a UK resident spouse, civil partner or child under 18. **Accommodation**: a UK home available for 91 days in a row, used at least one night. **Work**: 40 or more UK working days of over 3 hours." },
        { h: "90-day and country ties", t: "**90-day**: more than 90 days in the UK in either of the two previous tax years. **Country**: more days in the UK in the tax year than in any other single country." },
        { h: "Country tie only for leavers", t: "The **country tie** counts only for someone who was UK resident in one or more of the previous three tax years. A newcomer can have at most four ties." }
      ],
      visual: {
        kind: "flow", title: "The statutory residence test, in order",
        steps: [
          { h: "Automatic overseas tests", t: "Under 16 or 46 days, or full-time work abroad: not resident" },
          { h: "Automatic UK tests", t: "183 days, only home in the UK, or full-time UK work: resident" },
          { h: "Sufficient ties test", t: "Count ties against days in the UK, using the table" },
          { h: "Scope of tax", t: "Resident: worldwide income. Not resident: UK income only" }
        ]
      },
      terms: [
        { t: "Statutory residence test", d: "The rules that decide whether an individual is UK resident in a tax year, from days spent in the UK, work and UK ties." },
        { t: "Automatic overseas tests", d: "Tests which, if any is met, make an individual not UK resident for the tax year, whatever other links they have." },
        { t: "Automatic UK tests", d: "Tests which, if any is met and no automatic overseas test is, make an individual UK resident for the tax year." },
        { t: "UK tie", d: "A link with the UK (family, accommodation, work, 90-day or country) counted under the sufficient ties test." },
        { t: "Day in the UK", d: "A day at the end of which (midnight) the individual is present in the UK." }
      ],
      example: {
        scenario: "Corwen Mabry was UK resident for many years and moved overseas in 2025/26. In 2025/26 he spent 80 days in the UK. His wife stayed in their UK home, where he stayed on each visit. He spent 150 days in the UK in 2024/25 and did no work in the UK in 2025/26.",
        steps: [
          "Automatic overseas tests: he was resident in the previous three years and spent 80 days, not fewer than 16, in the UK; he does not work full-time overseas. None is met.",
          "Automatic UK tests: 80 days is under 183, he also has a home overseas, and he does not work full-time in the UK. None is met.",
          "Ties: family tie (UK resident wife), accommodation tie (the home is available and he uses it), 90-day tie (150 days in 2024/25). No work tie. Country tie: he spent more days overseas, so no.",
          "He has 3 ties. A person previously resident who spends 46 to 90 days in the UK is resident with 3 ties or more."
        ],
        answer: "Corwen is UK resident in 2025/26, so the UK taxes his income from anywhere in the world."
      },
      traps: [
        { wrong: "Anyone under 183 days in the UK is not resident.", right: "183 days makes a person automatically resident, but someone with fewer days can still be resident through UK ties." },
        { wrong: "Ties are counted first.", right: "Check the automatic overseas tests first, then the automatic UK tests; ties matter only if no automatic test settles it." },
        { wrong: "A newcomer can use the country tie.", right: "The country tie counts only for someone resident in one or more of the previous three tax years." },
        { wrong: "An adult child in the UK gives a family tie.", right: "Only a UK resident spouse, civil partner or child under 18 gives a family tie." },
        { wrong: "A non-resident pays no UK income tax.", right: "A non-resident still pays UK income tax on income arising in the UK, such as UK rent." }
      ],
      check: {
        q: "Kester spends 200 days in the UK in 2025/26 and has no UK ties. Is he UK resident?",
        options: ["No, because he has no UK ties", "Yes, automatically", "Only if he was resident last year"],
        answer: 1,
        why: "Spending 183 days or more in the UK in a tax year meets an automatic UK test, whatever ties he has."
      }
    }
  },
  questions: [
    {
      id: "b1a-01", o: "b1a", type: "mc", marks: 2, diff: 1,
      stem: "Aurelio Benn has not been UK resident in any of the previous three tax years. In 2025/26 he spends 40 days in the UK. He has a UK resident wife, a UK flat available to him all year, and he works in the UK on 35 days. What is his residence status for 2025/26?",
      options: [
        "Automatically not UK resident",
        "UK resident, because he has two UK ties",
        "UK resident, because he has three UK ties",
        "Automatically UK resident"
      ],
      answer: 0,
      wrong: { 1: "Ties are never reached: someone not resident in the previous three years who spends fewer than 46 days in the UK is automatically not resident.", 2: "He has two ties (family and accommodation; 35 days is under the 40 needed for a work tie), and in any case an automatic overseas test applies first.", 3: "Automatic UK residence needs 183 days, an only home in the UK or full-time UK work." },
      why: "An automatic overseas test is met: he was not UK resident in any of the previous three tax years and spent fewer than 46 days in the UK, so his ties do not matter.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-02", o: "b1a", type: "mc", marks: 2, diff: 1,
      stem: "Mirela Dask was UK resident in each of the three tax years before 2025/26, spending more than 90 days in the UK in each. Since May 2024 she has lived in her own home in Portugal, where she does not work, and in 2025/26 she spends 100 days in the UK and more than 200 days in Portugal. Her husband lives in their UK home, which she uses on each visit. She does no work in the UK. Is she UK resident in 2025/26?",
      options: [
        "No, because she needs at least four UK ties",
        "No, because she spent fewer than 183 days in the UK",
        "Yes, because she has three UK ties",
        "Yes, because a person resident last year stays resident"
      ],
      answer: 2,
      wrong: { 0: "Four ties are needed by someone previously resident only at 16 to 45 days; at 91 to 120 days two are enough, and she has three.", 1: "Fewer than 183 days avoids automatic UK residence, but ties can still make her resident.", 3: "Residence is decided afresh each tax year; being resident last year only lowers the number of ties needed." },
      why: "No automatic test is met. She was previously resident and spent 91 to 120 days in the UK, so two ties are enough. She has three: family (her husband), accommodation (the home she uses) and 90-day (over 90 days in the UK in a previous year). No work or country tie.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-03", o: "b1a", type: "match", marks: 2, diff: 2,
      stem: "Cosmo Tandry was UK resident in each of the last three tax years. In 2025/26 he does not work full-time anywhere and has exactly two UK ties. For each number of days he might spend in the UK in 2025/26, is he UK resident or not?",
      rows: ["14 days", "60 days", "110 days", "150 days"],
      cols: ["UK resident", "Not UK resident"],
      answer: [1, 1, 0, 0],
      why: "Under 16 days a previously resident person is automatically not resident. At 46 to 90 days three ties are needed, so two are not enough. At 91 to 120 days two ties are needed, and at 121 to 182 days one, so he is resident at 110 and 150 days.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-04", o: "b1a", type: "mr", marks: 2, diff: 2,
      stem: "Petra Wollin has never been UK resident. In 2025/26 she spends 100 days in the UK. Which TWO of the following are UK ties that count towards her sufficient ties test?",
      options: [
        "Her husband is UK resident",
        "She spends more days in the UK than in any other country",
        "She holds a UK bank account and UK shares",
        "She works in the UK for more than three hours a day on 45 days",
        "She owns a UK house that is let to tenants all year"
      ],
      answer: [0, 3],
      wrong: { 1: "The country tie counts only for someone resident in one or more of the previous three tax years.", 2: "Bank accounts and investments are not UK ties.", 4: "A house let to tenants is not available for her to live in, so it gives no accommodation tie." },
      why: "A UK resident spouse is a family tie, and working in the UK for more than three hours on 40 or more days is a work tie.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-05", o: "b1a", type: "mc", marks: 2, diff: 1,
      stem: "Hadrian Feltz has never been UK resident. In 2025/26 he spends 130 days in the UK and meets none of the automatic tests. What does he need to be UK resident for 2025/26?",
      options: [
        "At least one UK tie",
        "At least three UK ties",
        "Nothing more: 130 days makes him resident",
        "At least two UK ties"
      ],
      answer: 3,
      wrong: { 0: "One tie is enough at 121 to 182 days only for someone resident in one of the previous three tax years.", 1: "Three ties are what a newcomer needs at 91 to 120 days.", 2: "Days alone make someone resident only at 183 days or more." },
      why: "For someone not resident in any of the previous three tax years, 121 to 182 days in the UK makes them resident with two UK ties or more.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-06", o: "b1a", type: "mc", marks: 2, diff: 1,
      stem: "Saskia Morrow flies into the UK on a Monday afternoon and leaves early on the Friday morning of the same week. She is not in transit. How many days in the UK does the trip add for the statutory residence test?",
      options: ["3 days", "4 days", "5 days", "None, as the trip was a short visit"],
      answer: 1,
      wrong: { 0: "This leaves out Monday, but she is in the UK at midnight at the end of Monday.", 2: "This counts Friday, but she has left before the end of that day.", 3: "Every day at the end of which she is in the UK counts, however short the visit." },
      why: "A day counts if she is in the UK at the end of it (midnight). She is in the UK at the end of Monday, Tuesday, Wednesday and Thursday: 4 days.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-07", o: "b1a", type: "mc", marks: 2, diff: 1,
      stem: "Teodor Linn has lived in the UK all his life and is UK resident in 2025/26. He earns a UK salary and receives interest from a bank account he holds overseas. Which of his income is charged to UK income tax for 2025/26?",
      options: [
        "His UK salary only",
        "His overseas interest only",
        "Neither, until he files his tax return",
        "His UK salary and his overseas interest"
      ],
      answer: 3,
      wrong: { 0: "A UK resident is taxed on income from anywhere in the world, not only UK income.", 1: "His UK salary is UK income and is plainly taxable.", 2: "The charge to tax arises from the income itself; filing a return only reports it." },
      why: "A UK resident is charged to UK income tax on worldwide income, so both the UK salary and the overseas interest are taxable.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-08", o: "b1a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about residence for 2025/26. (1) An individual who was UK resident in 2024/25 and spends 12 days in the UK in 2025/26 is automatically not UK resident. (2) An individual who spends 200 days in the UK in 2025/26 can avoid being UK resident by having no UK ties. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: 183 days or more meets an automatic UK test, so ties do not matter; statement 1 is right.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: fewer than 16 days meets an automatic overseas test for someone resident in a previous three years." },
      why: "Someone UK resident in any of the previous three tax years who spends fewer than 16 days in the UK is automatically not resident. Spending 183 days or more makes a person automatically resident, whatever their ties.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-09", o: "b1a", type: "mc", marks: 2, diff: 2,
      stem: "Yusra Calloway spent 200 days in the UK in 2023/24 and 80 days in 2024/25. In 2025/26 she spends 100 days in the UK. Does she have a 90-day tie for 2025/26?",
      options: [
        "No, because she spent fewer than 91 days in the UK in 2024/25",
        "No, because the tie looks only at days in 2025/26",
        "Yes, because she spent more than 90 days in the UK in 2023/24",
        "Yes, because any UK days in the previous tax year give the tie"
      ],
      answer: 2,
      wrong: { 0: "The tie looks at either of the two previous tax years, not only the last one.", 1: "The 90-day tie is about the two previous tax years, not the current one.", 3: "The tie needs more than 90 days in a previous year; 80 days in 2024/25 would not give it." },
      why: "A 90-day tie exists if the person spent more than 90 days in the UK in either or both of the two previous tax years. Her 200 days in 2023/24 give the tie.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-10", o: "b1a", type: "mc", marks: 2, diff: 2,
      stem: "Bertil Ashgrove, UK resident for many years, left the UK on 1 April 2025 to work full-time overseas for two years, about 45 hours a week. In 2025/26 he spends 60 days in the UK, working on 10 of them. His wife stays in their UK home. What is his status for 2025/26?",
      options: [
        "UK resident, because he spent more than 45 days in the UK",
        "Not UK resident under an automatic overseas test",
        "UK resident, because he has a UK resident wife",
        "UK resident, because he was resident in 2024/25"
      ],
      answer: 1,
      wrong: { 0: "The day limit for someone working full-time overseas is fewer than 91 days, which he meets.", 2: "Ties are counted only if no automatic test applies; here an automatic overseas test does.", 3: "Residence is decided for each tax year; last year's status does not carry over." },
      why: "He works full-time overseas, spends fewer than 91 days in the UK and works in the UK on fewer than 31 days, so an automatic overseas test makes him not UK resident, whatever his ties.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-11", o: "b1a", type: "mc", marks: 2, diff: 1,
      stem: "Junia Pell, a writer whose only home is overseas, spends 190 days in the UK in 2025/26 on a long research visit. She has no family, work or accommodation in the UK. What is her residence status for 2025/26?",
      options: [
        "Not UK resident, because she has no UK ties",
        "UK resident only if she has a home in the UK",
        "Automatically UK resident",
        "UK resident only if she was resident in a previous year"
      ],
      answer: 2,
      wrong: { 0: "Ties matter only when no automatic test is met; 183 days or more meets one.", 1: "A UK home is a separate automatic test; she meets the 183-day test without one.", 3: "Previous residence changes only the number of ties needed, not the 183-day test." },
      why: "Spending 183 days or more in the UK in the tax year meets an automatic UK test, and with so many UK days no automatic overseas test can apply.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-12", o: "b1a", type: "mc", marks: 2, diff: 2,
      stem: "Lorcan Vey was UK resident in 2024/25 and spends 130 days in the UK in 2025/26. Which of the following is NOT a UK tie for him in 2025/26?",
      options: [
        "His wife is UK resident",
        "He spends more days in the UK than in any other single country",
        "He keeps his savings and shares with UK banks and brokers",
        "A UK flat is available to him all year and he stays there"
      ],
      answer: 2,
      wrong: { 0: "A UK resident spouse is a family tie.", 1: "This is the country tie, which counts for him because he was UK resident in one of the previous three years.", 3: "A UK home available for 91 days in a row and used at least one night is an accommodation tie." },
      why: "The five ties are family, accommodation, work, 90-day and country. Savings and investments held in the UK are not among them.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-13", o: "b1a", type: "match", marks: 2, diff: 2,
      stem: "Nadia Esterly comes to live in the UK in 2025/26. Would each of the following, on its own, give her a family tie for 2025/26?",
      rows: [
        "Her husband is UK resident",
        "Her son, aged 20, is UK resident",
        "Her daughter, aged 12, is UK resident",
        "Her sister is UK resident"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 1],
      why: "A family tie comes from a UK resident spouse, civil partner or child under 18. An adult child or another relative, such as a sister, does not give one.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-14", o: "b1a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about the UK ties. (1) To give an accommodation tie, a UK home must be used for at least 91 nights in the tax year. (2) Working in the UK for more than three hours a day on at least 40 days gives a work tie. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: the home must be available for at least 91 days in a row, and one night spent there is enough.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: 40 or more UK working days of over three hours give a work tie." },
      why: "An accommodation tie needs a home available for 91 consecutive days and used at least once; a work tie needs 40 days of more than three hours' UK work.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-15", o: "b1a", type: "mc", marks: 2, diff: 3,
      stem: "Ottilie Brandt was UK resident in each of the last three tax years. In 2025/26 she travels the world and spends only 12 days in the UK, but she has four UK ties, including a UK resident husband and a UK home. What is her status for 2025/26?",
      options: [
        "UK resident, because she has four UK ties",
        "UK resident, because she was resident in the last three years",
        "Not UK resident only if she works full-time overseas",
        "Not UK resident"
      ],
      answer: 3,
      wrong: { 0: "Ties are counted only if no automatic test applies; under 16 days meets an automatic overseas test.", 1: "Previous residence matters only to which test and table apply, not as a test on its own.", 2: "Full-time work overseas is a separate test; she already meets the under-16-days test." },
      why: "The automatic overseas tests are applied first. Someone resident in one of the previous three years who spends fewer than 16 days in the UK is automatically not resident, so her ties are never counted.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-16", o: "b1a", type: "mc", marks: 2, diff: 3,
      stem: "Rafferty Cole has never been UK resident. In 2025/26 he spends 100 days in the UK. His wife is UK resident, a UK flat is available to him all year and he stays there, he works in the UK on 50 days, and he spends more days in the UK than in any other country. He meets no automatic test. Which is correct?",
      options: [
        "Three ties count, so he is UK resident",
        "Four ties count, so he is UK resident",
        "Three ties count, so he is not UK resident",
        "Four ties count, but he is not UK resident"
      ],
      answer: 0,
      wrong: { 1: "The country tie does not count for someone who was not resident in any of the previous three years.", 2: "A newcomer spending 91 to 120 days in the UK needs three ties, so three are enough.", 3: "Only three ties count, and three make him resident at 91 to 120 days." },
      why: "As a newcomer he counts family, accommodation, work and 90-day ties only: he has family, accommodation and work ties. At 91 to 120 days a newcomer is resident with three ties.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-b1-01", area: "b", o: ["b1a"],
      scenario: "Ambrose Telk has lived in the UK all his life and was UK resident in every tax year up to 2024/25, when he spent the whole year in the UK. In May 2025 he took a part-time job overseas. Liesl Varga has never been UK resident; she moved to the UK for a two-year project in 2025/26. Neither meets an automatic UK test, and Ambrose does not work full-time. Their position for 2025/26 is shown below.",
      table: {
        caption: "Ambrose and Liesl: facts for 2025/26",
        head: ["Fact", "Ambrose Telk", "Liesl Varga"],
        rows: [
          ["Days in the UK", "75", "140"],
          ["Spouse", "Wife, UK resident", "Husband, lives overseas"],
          ["Children", "Two, aged 9 and 11, UK resident", "None"],
          ["UK home", "Family home, used on every visit", "Rented flat, all year"],
          ["Days working in the UK (over 3 hours)", "25", "100"],
          ["Country with the most days", "The overseas country", "The UK"]
        ]
      },
      items: [
        {
          id: "mtq-b1-01-1", type: "num", marks: 2, diff: 2,
          stem: "How many UK ties does Ambrose have for 2025/26?",
          answer: { value: 3, dp: 0, unit: "ties" },
          steps: [
            "Family tie: his wife and his children under 18 are UK resident (one tie, however many relatives).",
            "Accommodation tie: the family home is available and he uses it.",
            "90-day tie: he spent more than 90 days in the UK in 2024/25.",
            "No work tie (25 days, under 40) and no country tie (more days overseas). Total: 3."
          ],
          why: "Family members together give a single family tie. With the accommodation and 90-day ties he has three.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b1-01-2", type: "mc", marks: 2, diff: 2,
          stem: "What is Ambrose's residence status for 2025/26?",
          options: [
            "Not UK resident, because he spent fewer than 91 days in the UK",
            "UK resident, because he has enough UK ties for his days",
            "Not UK resident, because he works overseas",
            "UK resident, because he was resident in 2024/25"
          ],
          answer: 1,
          wrong: { 0: "Fewer than 91 days settles residence only for someone working full-time overseas, which he does not.", 2: "Only full-time work overseas meets an automatic overseas test; his job is part-time.", 3: "Last year's residence lowers the ties he needs but does not make him resident on its own." },
          why: "No automatic test applies. Previously resident and in the UK 46 to 90 days, he needs three ties: family, accommodation and 90-day ties make him resident.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b1-01-3", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO of Liesl's facts give her a UK tie for 2025/26?",
          options: [
            "Her husband",
            "Her rented UK flat",
            "Her 100 days working in the UK",
            "Spending more days in the UK than anywhere else",
            "Her 140 days in the UK in 2025/26"
          ],
          answer: [1, 2],
          wrong: { 0: "Her husband lives overseas, so he gives no family tie.", 3: "The country tie counts only for someone resident in one of the previous three tax years.", 4: "Days in the current year decide how many ties are needed; they are not a tie themselves." },
          why: "The flat, available all year, gives an accommodation tie, and 40 or more days working over three hours in the UK give a work tie.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b1-01-4", type: "mc", marks: 2, diff: 3,
          stem: "Leaving aside the days she actually spent, suppose Liesl had spent 100 days in the UK in 2025/26 with the same ties. What would her status have been?",
          options: [
            "UK resident, because she needs only two ties",
            "UK resident, because she needs only one tie",
            "Not UK resident, because she would need three ties",
            "Not UK resident, because a newcomer needs 121 days"
          ],
          answer: 2,
          wrong: { 0: "Two ties are enough for a newcomer only at 121 to 182 days.", 1: "One tie is enough only for someone previously resident at 121 to 182 days.", 3: "A newcomer can be resident at 46 to 120 days with enough ties (four or three)." },
          why: "A newcomer spending 91 to 120 days in the UK needs three ties. Liesl has two (accommodation and work), so she would not be resident.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b1-01-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements true or false?",
          rows: [
            "As a UK resident, Ambrose is taxed in the UK on the salary from his overseas job.",
            "If Ambrose were not UK resident, he would pay no UK income tax on rent from a UK property.",
            "A day counts towards Liesl's UK days if she is in the UK at midnight at the end of it.",
            "Liesl's two-year project in the UK gives her a 90-day tie for 2025/26."
          ],
          cols: ["True", "False"],
          answer: [0, 1, 0, 1],
          why: "A UK resident is taxed on worldwide income; a non-resident is still taxed on UK income such as UK rent. Days count at midnight. The 90-day tie looks at the two previous tax years, when Liesl was not in the UK.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
