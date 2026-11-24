// ACCA TX-UK part E4: The corporation tax computation. Original content (see acca/tools/FORMAT.md).
(window.ACCA_TX_DATA = window.ACCA_TX_DATA || {}).e4 = {
  lessons: {
    e4a: {
      cap: "Corporation tax rates",
      tldr: "Augmented profits set the rate: 19% to the lower limit, 25% over the upper, marginal relief between; limits are shared and scaled.",
      icon: "coins",
      points: [
        { h: "Augmented profits", t: "**Augmented profits = taxable total profits (TTP) + exempt dividends received**, except dividends from related 51% group companies. Dividends are never taxed: they only decide the rate." },
        { h: "Small profits rate", t: "If augmented profits are **not more than the lower limit** (£50,000 for a 12-month period with no related companies), tax is **19% of TTP**." },
        { h: "Main rate", t: "If augmented profits are **more than the upper limit** (£250,000), tax is **25% of TTP**. There is no banding: the whole of TTP is taxed at one rate." },
        { h: "Marginal relief", t: "Between the limits: tax at 25% on TTP, less **(upper limit - augmented profits) x 3/200 x TTP ÷ augmented profits**. Each extra £1 in this band costs 26.5p of tax." },
        { h: "Related 51% companies", t: "Divide both limits by **1 + the number of related 51% group companies**: companies under common control at more than 50%, UK or overseas. Dormant companies do not count." },
        { h: "Short periods", t: "For an accounting period of under 12 months, scale the limits by **months ÷ 12**. The rates are the same for FY2023 to FY2025, so a period that straddles 31 March needs no split." },
        { h: "Normal payment", t: "A company that is not large pays its corporation tax **9 months and 1 day** after the end of the accounting period." },
        { h: "Quarterly instalments", t: "A **large** company (augmented profits over £1,500,000, shared and scaled like the limits) pays on the 14th of months **7, 10, 13 and 16**, unless it was not large the year before and profits are up to £10m." }
      ],
      visual: {
        kind: "compare", title: "Which rate applies (12 months, no related companies)",
        cols: ["Augmented profits", "Corporation tax", "Tax on an extra £1"],
        rows: [
          { h: "Low", cells: ["Up to £50,000", "19% of TTP", "19p"] },
          { h: "Middle", cells: ["£50,001 to £250,000", "25% of TTP less marginal relief", "26.5p"] },
          { h: "High", cells: ["Over £250,000", "25% of TTP", "25p"] }
        ]
      },
      terms: [
        { t: "Augmented profits", d: "Taxable total profits plus exempt dividends received from companies that are not related 51% group companies; used only to decide the rate." },
        { t: "Marginal relief", d: "The reduction in tax at the main rate for a company whose augmented profits fall between the lower and upper limits." },
        { t: "Related 51% group company", d: "A company that is a 51% subsidiary of another, or both are 51% subsidiaries of a third: more than 50% held directly or indirectly." },
        { t: "Large company", d: "A company whose augmented profits exceed £1,500,000 (shared among related 51% group companies), which must pay by quarterly instalments." }
      ],
      example: {
        scenario: "Velmora Ltd has taxable total profits of £160,000 for the year ended 31 March 2026 and received dividends of £20,000 from an unrelated company. It has no related 51% group companies.",
        steps: [
          "Augmented profits = £160,000 + £20,000 = £180,000, between the limits of £50,000 and £250,000.",
          "Tax at the main rate = £160,000 x 25% = £40,000.",
          "Marginal relief = (£250,000 - £180,000) x 3/200 x £160,000 ÷ £180,000 = £933.",
          "Corporation tax = £40,000 - £933 = £39,067, due on 1 January 2027."
        ],
        answer: "Velmora pays £39,067. The dividends are not taxed, but they cut its marginal relief."
      },
      traps: [
        { wrong: "Tax the first £50,000 at 19% and the rest at 25%.", right: "There are no bands: one rate, or the main rate less marginal relief, applies to all of TTP." },
        { wrong: "Add dividends received to TTP and tax them.", right: "Dividends are exempt; they join augmented profits only to fix the rate." },
        { wrong: "Count a dormant subsidiary as a related company.", right: "Dormant companies are left out when dividing the limits." },
        { wrong: "Use the full limits for a 9-month period.", right: "Scale the limits by 9/12." },
        { wrong: "In the marginal relief formula, the fraction is augmented profits over TTP.", right: "It is TTP over augmented profits." }
      ],
      check: {
        q: "A company with no related 51% group companies has augmented profits of £300,000 for a 12-month period. Which rate applies to its taxable total profits?",
        options: ["19%", "25% less marginal relief", "25%"],
        answer: 2,
        why: "Augmented profits are above the upper limit of £250,000, so all of TTP is taxed at the main rate of 25%."
      }
    }
  },
  questions: [
    {
      id: "e4a-01", o: "e4a", type: "num", marks: 2, diff: 1,
      stem: "Bravento Ltd has taxable total profits of £180,000 for the year ended 31 March 2026. It received no dividends and has no related 51% group companies. What is its corporation tax liability? Give your answer to the nearest £.",
      answer: { value: 43950, dp: 0, unit: "£" },
      steps: [
        "Augmented profits = £180,000, between £50,000 and £250,000, so marginal relief applies.",
        "Tax at 25% = £180,000 x 25% = £45,000.",
        "Marginal relief = (£250,000 - £180,000) x 3/200 x £180,000 ÷ £180,000 = £1,050.",
        "Corporation tax = £45,000 - £1,050 = £43,950."
      ],
      why: "With no dividends, TTP and augmented profits are equal, so the fraction TTP ÷ augmented profits is 1 and marginal relief is simply (£250,000 - £180,000) x 3/200.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4a-02", o: "e4a", type: "mc", marks: 2, diff: 2,
      stem: "Corvenza Ltd has taxable total profits of £120,000 for the year ended 31 December 2025 and received dividends of £30,000 from a company in which it holds 5% of the shares. It has no related 51% group companies. What is Corvenza's corporation tax liability?",
      options: ["£28,050", "£36,000", "£28,800", "£28,500"],
      answer: 2,
      wrong: { 0: "This ignores the dividends, working marginal relief on £120,000 alone; dividends count in augmented profits.", 1: "This taxes the dividends at 25% as if they were profits; dividends are exempt.", 3: "This leaves out the fraction TTP ÷ augmented profits (£120,000 ÷ £150,000) from marginal relief." },
      why: "Augmented profits = £150,000. Tax = £120,000 x 25% = £30,000, less marginal relief of (£250,000 - £150,000) x 3/200 x £120,000 ÷ £150,000 = £1,200, giving £28,800.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4a-03", o: "e4a", type: "num", marks: 2, diff: 2,
      stem: "Durmaxa Ltd has taxable total profits of £210,000 for the year ended 31 March 2026. It received dividends of £20,000 from Elvaron Ltd, its 60% subsidiary, and £14,000 from a company in which it holds 4%. Elvaron is Durmaxa's only related 51% group company. What is Durmaxa's corporation tax liability? Give your answer to the nearest £.",
      answer: { value: 52500, dp: 0, unit: "£" },
      steps: [
        "Limits are divided by 2 (Durmaxa and Elvaron): upper limit £125,000, lower limit £25,000.",
        "Augmented profits = £210,000 + £14,000 = £224,000 (the dividend from Elvaron is left out).",
        "£224,000 is above the upper limit of £125,000, so the main rate applies to all of TTP.",
        "Corporation tax = £210,000 x 25% = £52,500."
      ],
      why: "A 60% subsidiary is a related 51% group company, so the limits halve, and its dividends are left out of augmented profits. Augmented profits of £224,000 exceed the upper limit of £125,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4a-04", o: "e4a", type: "mc", marks: 2, diff: 2,
      stem: "Fervonia Ltd owns 100% of two trading companies, both active throughout the year. Fervonia's taxable total profits for the year ended 31 March 2026 are £90,000, and it received no dividends. What is Fervonia's corporation tax liability?",
      options: ["£20,100", "£21,975", "£17,100", "£22,500"],
      answer: 3,
      wrong: { 0: "This uses the full limits, ignoring the two related 51% group companies.", 1: "This divides the limits by 2, counting only one related company.", 2: "This applies the small profits rate of 19% to all profits." },
      why: "Three related companies share the limits: upper limit £250,000 ÷ 3 = £83,333. Augmented profits of £90,000 exceed it, so tax is £90,000 x 25% = £22,500.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4a-05", o: "e4a", type: "num", marks: 2, diff: 2,
      stem: "Grevalto Ltd prepared accounts for the nine months to 31 December 2025, with taxable total profits of £123,500. It received no dividends and has no related 51% group companies. What is its corporation tax liability for the period? Give your answer to the nearest £.",
      answer: { value: 29915, dp: 0, unit: "£" },
      steps: [
        "Limits for 9 months: upper £250,000 x 9/12 = £187,500; lower £50,000 x 9/12 = £37,500.",
        "Augmented profits of £123,500 are between the limits.",
        "Tax at 25% = £123,500 x 25% = £30,875.",
        "Marginal relief = (£187,500 - £123,500) x 3/200 = £960; corporation tax = £30,875 - £960 = £29,915."
      ],
      why: "For a short accounting period both limits are scaled by months ÷ 12, and marginal relief uses the scaled upper limit.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4a-06", o: "e4a", type: "mc", marks: 2, diff: 2,
      stem: "Harvessin Ltd began trading on 1 October 2025 and prepared accounts for the six months to 31 March 2026, with taxable total profits of £30,000. It received no dividends and has no related 51% group companies. What is its corporation tax liability for the period?",
      options: ["£5,700", "£6,075", "£6,000", "£7,500"],
      answer: 1,
      wrong: { 0: "This uses the full lower limit of £50,000 instead of £25,000 for six months.", 2: "This taxes £25,000 at 19% and £5,000 at 25%; corporation tax has no bands.", 3: "This applies the main rate without marginal relief, but £30,000 is below the scaled upper limit." },
      why: "Limits for 6 months are £25,000 and £125,000. Tax = £30,000 x 25% = £7,500, less marginal relief of (£125,000 - £30,000) x 3/200 = £1,425, giving £6,075.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4a-07", o: "e4a", type: "mc", marks: 2, diff: 2,
      stem: "Orvenna Ltd has taxable total profits of £150,000 for the year ended 31 March 2026, with no dividend income and no related 51% group companies. If its taxable total profits had been £1,000 higher, by how much would its corporation tax have risen?",
      options: ["£265", "£250", "£235", "£190"],
      answer: 0,
      wrong: { 1: "This is the main rate alone; extra profit also reduces marginal relief by 1.5p a pound.", 2: "This takes the 1.5% off the main rate instead of adding it.", 3: "This is the small profits rate, which applies only up to £50,000." },
      why: "Between the limits each extra £1 of profit attracts 25p of tax and cuts marginal relief by 3/200 of £1 (1.5p), so the marginal rate is 26.5%: £1,000 x 26.5% = £265.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4a-08", o: "e4a", type: "mr", marks: 2, diff: 2,
      stem: "Calvessa Ltd's records for the year ended 31 March 2026 include the items below. Which TWO are included in Calvessa's augmented profits?",
      options: [
        "A chargeable gain of £18,000 on the sale of a warehouse",
        "Dividends of £9,000 received from a 75% subsidiary",
        "Dividends of £4,000 received from a 10% holding in an unrelated company",
        "Dividends of £20,000 paid by Calvessa to its own shareholders",
        "A qualifying charitable donation of £5,000 paid by Calvessa"
      ],
      answer: [0, 2],
      wrong: { 1: "Dividends from a related 51% group company are left out of augmented profits.", 3: "Dividends paid are an appropriation of profit and do not affect corporation tax.", 4: "A qualifying charitable donation is deducted in arriving at TTP; it is not added." },
      why: "Augmented profits are TTP, which includes chargeable gains, plus exempt dividends received from companies that are not related 51% group companies.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4a-09", o: "e4a", type: "match", marks: 2, diff: 2,
      stem: "Lanquera Ltd owns shares in several companies. Are the following statements about counting its related 51% group companies true or false?",
      rows: [
        "A 100% subsidiary that has been dormant for the whole period counts.",
        "A 70% subsidiary resident overseas counts.",
        "A company in which Lanquera holds exactly 50% of the shares counts.",
        "Two 80% subsidiaries of Lanquera are related 51% group companies of each other."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 1, 0],
      why: "A related 51% group company is held more than 50%, directly or indirectly, wherever it is resident; dormant companies are left out. Fellow subsidiaries of one parent are related to each other.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4a-10", o: "e4a", type: "mc", marks: 2, diff: 1,
      stem: "Kesmira Ltd is a large company that was also large in the previous year. It prepares accounts for the year ended 31 March 2026. When is its first quarterly instalment of corporation tax due?",
      options: ["14 July 2025", "14 October 2025", "1 January 2027", "14 July 2026"],
      answer: 1,
      wrong: { 0: "This is the 14th of the fourth month; instalments start in the seventh month of the period.", 2: "This is the normal due date for a company that is not large.", 3: "This is the last instalment, in the 16th month." },
      why: "Instalments fall on the 14th of the 7th, 10th, 13th and 16th months from the start of the period: 14 October 2025, 14 January, 14 April and 14 July 2026.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4a-11", o: "e4a", type: "mc", marks: 2, diff: 3,
      stem: "Each company below has a 12-month accounting period ending on 31 March 2026, and had the same level of profits and the same group in the previous year. Which company must pay its corporation tax by quarterly instalments?",
      options: [
        "Avelzora Ltd: augmented profits £1,420,000, no related 51% group companies",
        "Brixavel Ltd: augmented profits £820,000, one related 51% group company",
        "Crevalis Ltd: TTP £1,460,000, dividends of £30,000 from a 2% holding, no related companies",
        "Dunvaria Ltd: augmented profits £700,000, one related 51% group company"
      ],
      answer: 1,
      wrong: { 0: "£1,420,000 is below the threshold of £1,500,000 for a company with no related companies.", 2: "Augmented profits are £1,490,000, just below the threshold of £1,500,000.", 3: "The threshold is £1,500,000 ÷ 2 = £750,000, and £700,000 is below it." },
      why: "Brixavel's threshold is £1,500,000 ÷ 2 = £750,000. Its augmented profits of £820,000 exceed it, and it was large in the previous year too, so it pays by instalments.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4a-12", o: "e4a", type: "num", marks: 2, diff: 1,
      stem: "Selvarine Ltd has no related 51% group companies and has been a large company for several years. Its taxable total profits for the year ended 31 December 2025 are £1,960,000 and it received no dividends. What is each of its quarterly instalments of corporation tax for the year? Give your answer to the nearest £.",
      answer: { value: 122500, dp: 0, unit: "£" },
      steps: [
        "Augmented profits are above £250,000, so tax = £1,960,000 x 25% = £490,000.",
        "Each of the four instalments = £490,000 ÷ 4 = £122,500."
      ],
      why: "For a 12-month period each quarterly instalment is a quarter of the corporation tax liability for the period.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4a-13", o: "e4a", type: "mc", marks: 2, diff: 2,
      stem: "Pelvanor Ltd prepares accounts for the year ended 31 December 2025 and has no related 51% group companies. Consider these statements. (1) If Pelvanor's augmented profits are £44,000, it pays corporation tax at 19% on its taxable total profits. (2) Because the period straddles 31 March 2025, Pelvanor's profits must be split between FY2024 and FY2025 and taxed at different rates. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 1 is correct: £44,000 is below the lower limit of £50,000. Statement 2 is wrong.", 2: "Statement 2 is wrong: the rates and limits for FY2024 and FY2025 are the same.", 3: "Statement 1 is correct, so 'neither' cannot be right." },
      why: "Augmented profits of £44,000 are within the lower limit, so 19% applies. A split between financial years matters only when rates or limits change, and they are the same for FY2023 to FY2025.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4a-14", o: "e4a", type: "mc", marks: 2, diff: 2,
      stem: "Torvessa Ltd has taxable total profits of £240,000 for the year ended 31 March 2026 and received dividends of £20,000 from an unrelated company. It has no related 51% group companies. What is its corporation tax liability?",
      options: ["£60,000", "£59,850", "£65,000", "£45,600"],
      answer: 0,
      wrong: { 1: "This gives marginal relief on £240,000 alone, ignoring the dividends that take augmented profits above £250,000.", 2: "This taxes the dividends as well; they are exempt.", 3: "This applies the small profits rate, which needs augmented profits of £50,000 or less." },
      why: "Augmented profits = £260,000, above the upper limit, so the main rate applies to TTP with no marginal relief: £240,000 x 25% = £60,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4a-15", o: "e4a", type: "mc", marks: 2, diff: 1,
      stem: "Wervantis Ltd has two related 51% group companies and a 12-month accounting period. It pays corporation tax at the small profits rate only if its augmented profits are not more than ________. Which figure correctly completes this sentence?",
      options: ["£25,000", "£16,667", "£50,000", "£83,333"],
      answer: 1,
      wrong: { 0: "This divides by 2; with two related companies there are three companies in all.", 2: "This is the limit for a company with no related companies.", 3: "This is the upper limit divided by three, not the lower limit." },
      why: "The lower limit of £50,000 is divided by 1 + 2 = 3, giving £16,667.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4a-16", o: "e4a", type: "num", marks: 2, diff: 3,
      stem: "Yarvella Ltd has one related 51% group company. Its taxable total profits for the year ended 31 March 2026 are £70,000, and it received dividends of £5,000 from a company in which it holds 8%. What is Yarvella's corporation tax liability? Give your answer to the nearest £.",
      answer: { value: 16800, dp: 0, unit: "£" },
      steps: [
        "Limits divided by 2: upper £125,000, lower £25,000.",
        "Augmented profits = £70,000 + £5,000 = £75,000, between the limits.",
        "Tax at 25% = £70,000 x 25% = £17,500.",
        "Marginal relief = (£125,000 - £75,000) x 3/200 x £70,000 ÷ £75,000 = £700; corporation tax = £17,500 - £700 = £16,800."
      ],
      why: "Marginal relief uses the shared upper limit, and the fraction TTP ÷ augmented profits scales it down because part of augmented profits is untaxed dividends.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4a-17", o: "e4a", type: "mc", marks: 2, diff: 1,
      stem: "Lisvaro Ltd, which is not a large company, prepared accounts for the nine months from 1 April 2025 to 31 December 2025. By what date must it pay its corporation tax for this period?",
      options: ["14 July 2026", "31 December 2026", "1 January 2027", "1 October 2026"],
      answer: 3,
      wrong: { 0: "This would be an instalment date; Lisvaro is not large, so it pays in one sum.", 1: "This is the filing date for the return, 12 months after the period ends.", 2: "This is 12 months and 1 day after the period ends." },
      why: "A company that is not large pays its corporation tax 9 months and 1 day after the end of the accounting period: 1 October 2026.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4a-18",
      o: "e4a",
      type: "num",
      marks: 2,
      diff: 3,
      stem: "Larkspur Ltd owns 100% of Mendip Valves Ltd, a trading company; there are no other companies. Larkspur Ltd changed its accounting date and prepared accounts for the nine months to 31 December 2025. Its taxable total profits for the period are £90,000. In the period it received dividends of £10,000 from Mendip Valves Ltd and £6,000 from an unconnected company. What is Larkspur Ltd's corporation tax liability for the nine months to 31 December 2025? Give your answer to the nearest £.",
      answer: { value: 22500, dp: 0, unit: "£" },
      steps: [
        "Augmented profits = £90,000 + £6,000 = £96,000; the dividend from the 51% subsidiary is left out.",
        "Limits are cut for one related 51% group company and for nine months: upper £250,000 ÷ 2 x 9/12 = £93,750.",
        "Augmented profits of £96,000 exceed £93,750, so no marginal relief.",
        "Corporation tax = £90,000 x 25% = £22,500."
      ],
      why: "The rate is set by augmented profits against limits shared among related 51% group companies and cut for a short period; here the unconnected dividend takes profits above the upper limit.",
      rev: []
    }
  ],
  mtq: [
    {
      id: "mtq-e4-01", area: "e", o: ["e4a"],
      scenario: "Tavrello Ltd, a trading company, changed its accounting date and prepared accounts for the ten months from 1 March 2025 to 31 December 2025. Its taxable total profits for the period are £190,000. During the period it received dividends of £12,000 from Ulvarion Ltd, a trading company in which it has held 70% of the shares for many years, and £18,000 from Vexoria plc, in which it holds 1%. Tavrello has no other shareholdings and no other related companies. It was not a large company in the previous year.",
      items: [
        {
          id: "mtq-e4-01-1", type: "num", marks: 2, diff: 2,
          stem: "What is Tavrello's upper limit for the ten-month period? Give your answer to the nearest £.",
          answer: { value: 104167, dp: 0, unit: "£" },
          steps: [
            "Ulvarion is a related 51% group company, so the limit is shared by 2.",
            "Upper limit = £250,000 x 10/12 ÷ 2 = £104,167."
          ],
          why: "The upper limit is scaled by months ÷ 12 for a short period and divided by 1 + the number of related 51% group companies.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e4-01-2", type: "num", marks: 2, diff: 1,
          stem: "What are Tavrello's augmented profits for the period? Give your answer to the nearest £.",
          answer: { value: 208000, dp: 0, unit: "£" },
          steps: [
            "Dividends from Ulvarion, a related 51% group company, are left out.",
            "Augmented profits = £190,000 + £18,000 = £208,000."
          ],
          why: "Augmented profits add to TTP only dividends from companies that are not related 51% group companies.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e4-01-3", type: "mc", marks: 2, diff: 2,
          stem: "What is Tavrello's corporation tax liability for the period?",
          options: ["£47,495", "£52,000", "£46,925", "£47,500"],
          answer: 3,
          wrong: { 0: "This scales the limits for ten months but forgets to share them with Ulvarion.", 1: "This taxes augmented profits; the dividends are exempt.", 2: "This uses the full 12-month limit of £250,000 and does not share it." },
          why: "Augmented profits of £208,000 exceed the upper limit of £104,167, so the main rate applies to TTP: £190,000 x 25% = £47,500.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e4-01-4", type: "mc", marks: 2, diff: 2,
          stem: "By what date must Tavrello pay its corporation tax for the period?",
          options: ["1 October 2026", "14 July 2026", "31 December 2026", "1 January 2027"],
          answer: 0,
          wrong: { 1: "Tavrello is not large (its threshold is £625,000), so it does not pay by instalments.", 2: "This is the filing date for the return, not the payment date.", 3: "This is 12 months and 1 day after the period ends." },
          why: "The large-company threshold is £1,500,000 x 10/12 ÷ 2 = £625,000; augmented profits of £208,000 are below it, so tax is due 9 months and 1 day after 31 December 2025.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e4-01-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Tavrello true or false?",
          rows: [
            "The dividend from Vexoria plc is exempt from corporation tax.",
            "The dividend from Ulvarion is taxed as part of Tavrello's taxable total profits.",
            "Tavrello's corporation tax return for the period is due by 31 December 2026.",
            "The ten-month period must be split into two accounting periods."
          ],
          cols: ["True", "False"],
          answer: [0, 1, 0, 1],
          why: "Dividends received are exempt whoever pays them; they count only towards augmented profits, and the one from Ulvarion not even there. The return is due 12 months after the period ends. A period of 12 months or less is one accounting period.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: [
    {
      id: "cr-e4-01",
      area: "e",
      o: ["e2a", "e2b", "e2e", "e2f", "e4a"],
      scenario: "Hollinbrook Kitchens Ltd is a UK resident company that makes fitted kitchens and prepares accounts to 31 March. It owns 60% of the shares of Orwen Ltd, a trading company; it has no other related 51% group companies and has never paid corporation tax by instalments. Its profit before tax for the year ended 31 March 2026 is £186,240, after the items in the table. Notes: (1) Repairs and renewals are £13,600 for repainting the factory and £18,000 for new moveable partitions for the design studio. (2) Entertaining is £3,700 for customers and £2,900 for the staff summer party. (3) Legal and professional fees are £3,150 for renewing a 15-year lease of the warehouse and £5,300 for buying shares as an investment. (4) Interest payable is £6,000 on a loan to buy factory machinery and £3,600 on a loan to buy an office building that the company lets out. (5) Gifts are 80 food hampers at £45 each and 200 pens carrying the company's logo at £6 each, all given to customers. (6) The leased car, used by the sales director, has CO2 emissions of 70 g/km. (7) The investment shares sold gave a chargeable gain, after indexation, of £10,400. (8) The rents are from the let office building. (9) Dividends received are £12,000 from Orwen Ltd and £8,000 from unconnected quoted companies. Bank interest is on a deposit account, on the accruals basis. Details for capital allowances are given in the task; new assets were unused, and the company claims the maximum allowances. It has no losses brought forward.",
      table: {
        caption: "Hollinbrook Kitchens Ltd: items in the statement of profit or loss, year ended 31 March 2026 (£)",
        head: ["Item", "£"],
        rows: [
          ["Depreciation", "27,400"],
          ["Repairs and renewals (note 1)", "31,600"],
          ["Entertaining (note 2)", "6,600"],
          ["Legal and professional fees (note 3)", "8,450"],
          ["Interest payable (note 4)", "9,600"],
          ["Gifts to customers (note 5)", "4,800"],
          ["Car lease (note 6)", "6,800"],
          ["Gift aid donation to a national charity", "1,500"],
          ["Late payment penalty on VAT", "400"],
          ["Bank interest receivable", "5,200"],
          ["Dividends received (note 9)", "20,000"],
          ["Profit on sale of investment shares (note 7)", "14,000"],
          ["Rents receivable (note 8)", "11,000"],
          ["Profit on disposal of a machine", "1,000"]
        ]
      },
      items: [
        {
          id: "cr-e4-01-1",
          type: "fill",
          marks: 12,
          diff: 3,
          unit: "£",
          stem: "Calculate Hollinbrook Kitchens Ltd's corporation tax liability for the year ended 31 March 2026, starting with the profit before tax. Enter 0 where no adjustment is needed.",
          table: {
            caption: "Hollinbrook Kitchens Ltd: capital allowance details, year ended 31 March 2026",
            head: ["Item", "£"],
            rows: [
              ["Main pool at 1 April 2025", "48,000"],
              ["Special rate pool at 1 April 2025", "14,000"],
              ["New moveable partitions (note 1)", "18,000"],
              ["New car with zero CO2 emissions, used by the managing director, partly privately", "24,000"],
              ["Second-hand van", "16,000"],
              ["New air-conditioning system for the factory (an integral feature)", "45,000"],
              ["Proceeds of a machine sold from the main pool, below its cost", "3,000"]
            ]
          },
          lines: [
            { t: "Profit before tax", v: 186240 },
            { t: "Add", head: true },
            { t: "Depreciation", gap: { value: 27400, dp: 0 } },
            { t: "Repairs and renewals", gap: { value: 18000, dp: 0 } },
            { t: "Entertaining customers", gap: { value: 3700, dp: 0 } },
            { t: "Staff summer party", gap: { value: 0, dp: 0 } },
            { t: "Legal and professional fees", gap: { value: 5300, dp: 0 } },
            { t: "Interest payable", gap: { value: 3600, dp: 0 } },
            { t: "Gifts to customers", gap: { value: 3600, dp: 0 } },
            { t: "Car lease", gap: { value: 1020, dp: 0 } },
            { t: "Gift aid donation", gap: { value: 1500, dp: 0 } },
            { t: "Late payment penalty on VAT", gap: { value: 400, dp: 0 } },
            { t: "Deduct", head: true },
            { t: "Bank interest receivable", gap: { value: 5200, dp: 0 } },
            { t: "Dividends received", gap: { value: 20000, dp: 0 } },
            { t: "Profit on sale of investment shares", gap: { value: 14000, dp: 0 } },
            { t: "Rents receivable", gap: { value: 11000, dp: 0 } },
            { t: "Profit on disposal of a machine", gap: { value: 1000, dp: 0 } },
            { t: "Capital allowances", gap: { value: 111940, dp: 0 } },
            { t: "Tax-adjusted trading profit", gap: { value: 87620, dp: 0 }, total: true },
            { t: "Loan relationship income (net)", gap: { value: 1600, dp: 0 } },
            { t: "Property business income", gap: { value: 11000, dp: 0 } },
            { t: "Chargeable gain", gap: { value: 10400, dp: 0 } },
            { t: "Total profits", gap: { value: 110620, dp: 0 }, total: true },
            { t: "Less: qualifying charitable donation", gap: { value: 1500, dp: 0 } },
            { t: "Taxable total profits", gap: { value: 109120, dp: 0 }, total: true },
            { t: "Corporation tax at 25%", gap: { value: 27280, dp: 0 } },
            { t: "Less: marginal relief", gap: { value: 110, dp: 0 } },
            { t: "Corporation tax liability", gap: { value: 27170, dp: 0 }, total: true }
          ],
          steps: [
            "Add back: depreciation £27,400; the partitions £18,000 (capital; the repainting is allowable); customer entertaining £3,700 (the staff party is allowable: 0).",
            "Legal fees: renewing a short lease is allowable; buying shares is capital: add back £5,300.",
            "Interest: the machinery loan is a trading loan relationship (allowable); the let-building loan is non-trading: add back £3,600.",
            "Gifts: food hampers are always disallowed (80 x £45 = £3,600); branded pens under £50 each are allowable.",
            "Car lease over 50 g/km: 15% x £6,800 = £1,020. The gift aid donation (£1,500) and the VAT penalty (£400) are added back.",
            "Deduct income taxed elsewhere or exempt: interest £5,200, dividends £20,000, the profit on shares £14,000, rents £11,000 and the accounting profit on the machine £1,000.",
            "Capital allowances: full expensing on the partitions £18,000; 100% FYA on the zero-emission car £24,000 (no private-use cut for a company); AIA on the van and the air conditioning £61,000; main pool (£48,000 - £3,000) x 18% = £8,100; special rate pool £14,000 x 6% = £840; total £111,940.",
            "Trading profit = £186,240 + £64,520 - £51,200 - £111,940 = £87,620.",
            "Loan relationship: £5,200 - £3,600 = £1,600. Total profits = £87,620 + £1,600 + £11,000 + £10,400 = £110,620; TTP = £110,620 - £1,500 = £109,120.",
            "Augmented profits = £109,120 + £8,000 = £117,120 (Orwen Ltd's dividend is left out). With one related 51% company: upper limit £125,000, lower £25,000.",
            "Tax at 25% = £27,280; marginal relief = (£125,000 - £117,120) x 3/200 x £109,120 ÷ £117,120 = £110; liability = £27,170."
          ],
          why: "Capital items, disallowed entertaining and gifts, the non-trading interest, 15% of the high-emission car lease, the donation and the penalty are added back; other income and gains are taxed under their own headings; limits are halved for the related 51% company.",
          rev: []
        },
        {
          id: "cr-e4-01-2",
          type: "write",
          marks: 3,
          diff: 2,
          stem: "Explain the treatment in your computation of the moveable partitions, the interest payable and the legal and professional fees.",
          guide: [
            {
              p: "The partitions are new plant, not a repair of an existing asset: their £18,000 is capital, added back, and given full expensing (a 100% allowance) as new main-pool plant.",
              m: 1
            },
            {
              p: "Interest on the machinery loan is a trading loan relationship debit and stays deducted; interest on the loan for the let building is non-trading, so it is added back and set against the bank interest (net £1,600).",
              m: 1
            },
            {
              p: "Legal fees on renewing a short lease (50 years or less) are allowable; fees on buying shares are capital and added back.",
              m: 1
            },
            { p: "The repainting is a revenue repair of the existing factory and stays deductible.", m: 1 }
          ],
          model: "The moveable partitions are new plant rather than a repair of the existing building, so their cost of £18,000 is capital and is added back. Because they are new and unused main-pool plant, the company claims full expensing on them, a 100% first-year allowance. The interest on the loan for factory machinery is a trading loan relationship debit, so it remains deductible from trading profit. The interest on the loan to buy the let office building is not for the trade: it is added back and set against the bank interest received as a non-trading loan relationship debit, leaving net loan relationship income of £1,600. Legal fees for renewing a short lease are allowable, but the fees for buying shares as an investment are capital and are added back.",
          rev: []
        }
      ],
      rev: []
    }
  ]
};
