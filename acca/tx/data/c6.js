// ACCA TX-UK part C6: Gains reliefs and planning. Original content (see acca/tools/FORMAT.md). Finance Act 2025, tax
// year 2025/26.
(window.ACCA_TX_DATA = window.ACCA_TX_DATA || {}).c6 = {
  lessons: {
    c6a: {
      cap: "Rollover relief",
      tldr: "Sell a business asset and buy another within 1 year before to 3 years after: the gain comes off the new asset's cost.",
      icon: "cycle",
      points: [
        { h: "The idea", t: "When a trader sells a **qualifying business asset** and reinvests the proceeds in another, the gain can be **rolled over**: deducted from the cost of the new asset, so no tax is paid now." },
        { h: "Qualifying assets", t: "**Land and buildings** occupied and used in the trade, **fixed plant and machinery**, and (for individuals) **goodwill**. Both old and new must be used in a trade, though not the same type." },
        { h: "The time window", t: "The new asset must be bought in the period from **12 months before** to **36 months after** the disposal." },
        { h: "Partial reinvestment", t: "If not all the **proceeds** are reinvested, the **amount not reinvested** is chargeable now (up to the gain); the rest of the gain is rolled over. If that amount exceeds the gain, there is no relief." },
        { h: "Depreciating assets", t: "A new asset with a life of **60 years or less** (fixed plant) is depreciating: the gain is **frozen**, charged at the earliest of its **sale**, the end of its **use** in the trade and **10 years** after purchase." },
        { h: "Part business use", t: "If the old asset was used in the trade for only part of the time or only in part, only that **business share** of the gain can be rolled over." },
        { h: "Claim", t: "Within **4 years** of the end of the later tax year of the disposal and the purchase." }
      ],
      visual: {
        kind: "flow", title: "Rolling a gain over",
        steps: [
          { h: "Sell old asset", t: "A qualifying business asset, at a gain" },
          { h: "Buy new asset", t: "12 months before to 36 months after" },
          { h: "Check proceeds", t: "Amount not reinvested is taxed now" },
          { h: "Roll the rest", t: "Gain deducted from new asset's cost" },
          { h: "Tax later", t: "On the new asset's sale, at a larger gain" }
        ]
      },
      terms: [
        { t: "Rollover relief", d: "A relief that defers the gain on a business asset by deducting it from the cost of a replacement business asset." },
        { t: "Qualifying business asset", d: "For rollover relief: land and buildings, fixed plant and machinery, and goodwill, used in a trade." },
        { t: "Depreciating asset", d: "An asset with a predictable life of 60 years or less; a gain reinvested in it is frozen rather than deducted." },
        { t: "Frozen gain", d: "A gain held over on reinvestment in a depreciating asset, which becomes chargeable at the latest 10 years after the purchase." }
      ],
      example: {
        scenario: "Bartholomew Kariuki, a sole trader, sold his workshop in May 2025 for £520,000, at a gain of £205,000. In January 2026 he bought a new workshop for his trade for £465,000 and claimed rollover relief.",
        steps: [
          "Proceeds not reinvested = £520,000 - £465,000 = £55,000.",
          "That is less than the gain, so £55,000 is chargeable in 2025/26.",
          "Gain rolled over = £205,000 - £55,000 = £150,000.",
          "Cost of the new workshop = £465,000 - £150,000 = £315,000."
        ],
        answer: "Bartholomew is taxed on £55,000 now; the new workshop's cost is £315,000, so the rest of the gain is taxed when he sells it."
      },
      traps: [
        { wrong: "The amount not reinvested is measured against the gain.", right: "It is the proceeds not reinvested that are taxed now, up to the gain." },
        { wrong: "Any replacement asset qualifies.", right: "Only qualifying business assets used in the trade." },
        { wrong: "Gains on fixed plant bought are deducted from its cost.", right: "Plant is depreciating: the gain is frozen, for at most 10 years." },
        { wrong: "The new asset must be bought after the sale.", right: "It can be bought up to 12 months before." }
      ],
      check: {
        q: "Within what period must a replacement asset be bought for rollover relief?",
        options: ["12 months after the sale", "12 months before to 36 months after", "36 months before to 12 months after"],
        answer: 1,
        why: "The reinvestment period runs from 1 year before to 3 years after the disposal of the old asset."
      }
    },
    c6b: {
      cap: "Gift relief",
      tldr: "A gift of a business asset can carry its gain to the receiver: a joint claim cuts the receiver's cost by the gain held over.",
      icon: "handshake",
      points: [
        { h: "The idea", t: "On a **gift of a business asset**, the giver and the receiver can **jointly** claim to **hold over** the gain. The giver pays nothing now; the receiver's cost is reduced." },
        { h: "Qualifying assets", t: "Assets used in the giver's **trade** (or the trade of the giver's **personal company**), **unquoted shares** in a trading company, and **quoted shares** in a trading company in which the giver has **at least 5% of the votes**." },
        { h: "The receiver's cost", t: "Receiver's cost = **market value at the gift less the gain held over**. The gain is taxed when the receiver later sells." },
        { h: "Sale at an undervalue", t: "If the receiver pays something, any amount paid **above the giver's original cost** is chargeable now; only the rest of the gain is held over." },
        { h: "Company with investments", t: "On a gift of shares in a personal company holding investments, relief is limited to **gain x chargeable business assets ÷ chargeable assets**." },
        { h: "Claim", t: "A joint claim by giver and receiver within **4 years** of the end of the tax year of the gift." }
      ],
      visual: {
        kind: "flow", title: "Gift relief at work",
        steps: [
          { h: "Gift at market value", t: "Giver's gain = market value less cost" },
          { h: "Anything paid?", t: "Payment above the giver's cost is taxed now" },
          { h: "Joint claim", t: "Rest of the gain held over" },
          { h: "Receiver's cost", t: "Market value less held-over gain" },
          { h: "Later sale", t: "Receiver pays tax on the whole growth" }
        ]
      },
      terms: [
        { t: "Gift relief", d: "A relief that holds over the gain on a gift of a business asset, so the receiver takes on the gain through a lower cost." },
        { t: "Holdover", d: "Deferring a gain by deducting it from the cost of the asset in the receiver's hands." },
        { t: "Sale at an undervalue", d: "A sale for less than market value; under gift relief, any price above the giver's cost is taxed at once." },
        { t: "Chargeable business assets", d: "A company's chargeable assets used in its trade; they limit gift relief on shares when the company also holds investments." }
      ],
      example: {
        scenario: "In 2025/26 Winifred Ishikawa sold her son a shop used in her trade, worth £320,000, for £135,000. She had bought it for £110,000. They jointly claimed gift relief.",
        steps: [
          "Gain = £320,000 - £110,000 = £210,000.",
          "Paid above her cost = £135,000 - £110,000 = £25,000, chargeable on Winifred now.",
          "Gain held over = £210,000 - £25,000 = £185,000.",
          "Son's cost = £320,000 - £185,000 = £135,000."
        ],
        answer: "Winifred is taxed on £25,000; her son's cost is £135,000."
      },
      traps: [
        { wrong: "The giver can claim alone.", right: "The giver and the receiver claim jointly." },
        { wrong: "Any gift of shares qualifies.", right: "Quoted shares need at least 5% of the votes; investment companies do not qualify." },
        { wrong: "On a sale at an undervalue, all the gain is held over.", right: "Any price paid above the giver's cost is taxed now." },
        { wrong: "The receiver's cost is the market value.", right: "It is market value less the gain held over." }
      ],
      check: {
        q: "A building used in the giver's trade, cost £50,000, is given away when worth £130,000 and gift relief is claimed. What is the receiver's cost?",
        options: ["£50,000", "£80,000", "£130,000"],
        answer: 0,
        why: "The gain of £80,000 is held over: £130,000 - £80,000 = £50,000, the giver's original cost."
      }
    },
    c6c: {
      cap: "Planning for gains",
      tldr: "Use both spouses' exempt amounts and bands, time sales across 5 April and into low-income years, and line up losses with gains.",
      icon: "target",
      points: [
        { h: "Timing across 5 April", t: "Selling part of a holding **before** and part **after 5 April** gives two annual exempt amounts and two basic rate bands, and pays the later part's tax a **year later**." },
        { h: "Low-income years", t: "A gain realised in a year of **low income** (a career break, retirement) uses more of the basic rate band at **18%** instead of 24%." },
        { h: "Spouses and civil partners", t: "A no gain, no loss **transfer** to a spouse before a sale lets the spouse's **annual exempt amount**, **basic rate band** or **losses** cover the gain. The spouse must make the sale." },
        { h: "Losses", t: "Realise a loss in a year with **gains above £3,000**, so it saves tax; a current-year loss against small gains wastes the exempt amount." },
        { h: "Extend the band", t: "**Gift aid** and **personal pension** payments extend the basic rate band, moving gains from 24% to 18%." },
        { h: "Use the reliefs", t: "Check business asset disposal relief (14%), **rollover** and **gift** relief before a disposal, and the conditions they need, such as the 2-year holding and the 5% stake." },
        { h: "Chattels", t: "Selling parts of a set to **different, unconnected** buyers keeps each part within the £6,000 exemption." }
      ],
      visual: {
        kind: "compare", title: "Planning moves and what they save",
        cols: ["What to do", "Tax effect"],
        rows: [
          { h: "Split a sale over 5 April", cells: ["Sell part each tax year", "Two exempt amounts, later payment"] },
          { h: "Use a spouse", cells: ["Transfer before sale, spouse sells", "Spouse's exempt amount and 18% band"] },
          { h: "Line up losses", cells: ["Realise a loss with large gains", "Loss saves 18% or 24%"] },
          { h: "Extend the band", cells: ["Pension or gift aid payment", "More gains at 18%"] },
          { h: "Wait for low income", cells: ["Sell after retiring", "More gains at 18%"] }
        ]
      },
      terms: [
        { t: "Tax planning", d: "Arranging affairs lawfully, within the rules, so that less tax is paid or it is paid later." }
      ],
      example: {
        scenario: "Cormac Ellery, whose taxable income uses all his basic rate band, owns quoted shares standing at a gain of £24,000. He has already used his annual exempt amount in 2025/26. His wife Ines, who lives with him, has no income.",
        steps: [
          "If Cormac sells: CGT = £24,000 x 24% = £5,760.",
          "If he first gives the shares to Ines: no gain, no loss; she takes his cost.",
          "Ines sells: taxable gain £24,000 - £3,000 = £21,000, all within her unused band: £21,000 x 18% = £3,780.",
          "Saving = £5,760 - £3,780 = £1,980."
        ],
        answer: "Transferring the shares to Ines before the sale saves £1,980 of capital gains tax."
      },
      traps: [
        { wrong: "A spouse can use the other's losses directly.", right: "Losses cannot be transferred; transfer the asset so the spouse's losses meet the gain." },
        { wrong: "A gift to an adult child before a sale saves tax.", right: "A gift to a child is a disposal at market value: the gain arises at once." },
        { wrong: "Selling on 5 April puts the gain in the next tax year.", right: "The new tax year starts on 6 April." },
        { wrong: "Realising a loss always saves tax.", right: "Not if gains are already covered by the exempt amount." }
      ],
      check: {
        q: "Why might a couple transfer an asset to the spouse with no income before it is sold?",
        options: ["To avoid the asset being a disposal", "To use that spouse's exempt amount and 18% band", "To get indexation allowance"],
        answer: 1,
        why: "The transfer is at no gain, no loss, so the whole gain is taxed on the receiving spouse, who has an unused exempt amount and basic rate band."
      }
    }
  },
  questions: [
    // c6a: rollover relief
    {
      id: "c6a-01", o: "c6a", type: "num", marks: 2, diff: 1,
      stem: "Cassandra Rolle, a sole trader, sold her factory in 2025/26 for £415,000, making a gain of £186,000. Four months later she bought a new factory for her trade for £440,000 and claimed rollover relief. What is the cost of the new factory for capital gains tax? Give your answer to the nearest £.",
      answer: { value: 254000, dp: 0, unit: "£" },
      steps: [
        "All the proceeds of £415,000 were reinvested, so the whole gain of £186,000 is rolled over.",
        "Cost of the new factory = £440,000 - £186,000 = £254,000."
      ],
      why: "With full reinvestment, the whole gain is deducted from the cost of the replacement, so no tax is paid now.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6a-02", o: "c6a", type: "mc", marks: 2, diff: 2,
      stem: "Hamish Adebayo, a sole trader, sold a warehouse used in his trade for £480,000, making a gain of £220,000. Within a year he bought a replacement for £430,000 and claimed rollover relief. What chargeable gain is taxed on the sale now?",
      options: ["£220,000", "Nil", "£170,000", "£50,000"],
      answer: 3,
      wrong: { 0: "Rollover relief is available for the part of the proceeds reinvested.", 1: "Not all the proceeds were reinvested, so part of the gain is taxed now.", 2: "This is the gain rolled over, not the gain taxed now." },
      why: "Proceeds not reinvested = £480,000 - £430,000 = £50,000, less than the gain, so £50,000 is taxed now and £170,000 rolled over.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6a-03", o: "c6a", type: "num", marks: 2, diff: 2,
      stem: "Lavinia Ostler sold a shop used in her trade for £350,000, making a gain of £140,000. She bought a new shop for £310,000 eight months later and claimed rollover relief. What is the cost of the new shop for capital gains tax? Give your answer to the nearest £.",
      answer: { value: 210000, dp: 0, unit: "£" },
      steps: [
        "Proceeds not reinvested = £350,000 - £310,000 = £40,000, chargeable now.",
        "Gain rolled over = £140,000 - £40,000 = £100,000.",
        "Cost of the new shop = £310,000 - £100,000 = £210,000."
      ],
      why: "Only the gain rolled over is deducted from the new asset's cost; the amount not reinvested is taxed now.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6a-04", o: "c6a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following, used in the owner's trade, are qualifying business assets for rollover relief for an individual?",
      options: [
        "A freehold shop occupied for the trade",
        "A delivery van",
        "The goodwill of the trade",
        "Shares in a trading company",
        "A house let to tenants as an investment"
      ],
      answer: [0, 2],
      wrong: { 1: "Vans are movable, not fixed plant and machinery, so they do not qualify.", 3: "Shares are not qualifying business assets for rollover relief.", 4: "Let investment property is not used in the owner's trade." },
      why: "Qualifying assets are land and buildings used in the trade, fixed plant and machinery, and goodwill.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6a-05", o: "c6a", type: "mc", marks: 2, diff: 1,
      stem: "Dorcas Penwill sold a workshop used in her trade on 1 August 2025. Between which dates must she buy a qualifying replacement to claim rollover relief?",
      options: [
        "1 August 2024 and 31 July 2028",
        "1 August 2025 and 31 July 2026",
        "1 August 2022 and 31 July 2026",
        "6 April 2025 and 5 April 2026"
      ],
      answer: 0,
      wrong: { 1: "The period also runs back 12 months before the sale and forward 36 months after.", 2: "This reverses the period: it is 12 months before and 36 months after.", 3: "The period is not tied to the tax year." },
      why: "The replacement must be acquired from 12 months before to 36 months after the disposal.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6a-06", o: "c6a", type: "mc", marks: 2, diff: 2,
      stem: "Gilbert Haye sold a factory in 2025/26 and reinvested all the proceeds in fixed plant and machinery with a life of 15 years, claiming rollover relief. What happens to his gain?",
      options: [
        "It is deducted from the cost of the plant",
        "It is taxed now, because plant does not qualify",
        "It is frozen and becomes chargeable at the latest 10 years after the plant was bought",
        "It becomes exempt once the plant has been held for 10 years"
      ],
      answer: 2,
      wrong: { 0: "Plant with a life of 60 years or less is a depreciating asset, so the gain is frozen, not deducted.", 1: "Fixed plant and machinery is a qualifying asset.", 3: "The frozen gain becomes chargeable; it never becomes exempt." },
      why: "For a depreciating asset, the gain is frozen until the earliest of the plant's sale, its ceasing to be used in the trade and 10 years after its purchase.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6a-07", o: "c6a", type: "mc", marks: 2, diff: 3,
      stem: "In June 2025 Rosalie Feather rolled a gain of £90,000 into fixed plant (a depreciating asset) bought for her trade. She stops using the plant in her trade in September 2030 and sells it in March 2033. When does the frozen gain become chargeable?",
      options: ["June 2035, 10 years after purchase", "March 2033, when it is sold", "September 2030, when use ends", "June 2025, when it was bought"],
      answer: 2,
      wrong: { 0: "Ten years after the purchase is the latest date, but an earlier event occurs.", 1: "The sale is later than the day she stopped using the plant.", 3: "The gain was frozen in June 2025, not charged then." },
      why: "The frozen gain is charged at the earliest of the sale, the end of use in the trade and 10 years after purchase: here September 2030.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6a-08", o: "c6a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about rollover relief for an individual. (1) The old and the new asset must be the same type of asset. (2) If the amount of proceeds not reinvested is more than the gain, no rollover relief is available. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: any qualifying business asset can replace another; statement 2 is right.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: the whole gain is then taxed now." },
      why: "A shop can be replaced by goodwill or fixed plant, as long as both are qualifying assets used in the trade. If the proceeds kept exceed the gain, the whole gain is chargeable.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6a-09", o: "c6a", type: "num", marks: 2, diff: 3,
      stem: "Edwin Takahashi sold a building in 2025/26 at a gain of £160,000. Throughout his ownership he used 75% of it in his trade and let the rest to an unconnected tenant. He bought a new building, used wholly in his trade, for more than the sale proceeds within a year, and claimed rollover relief. What chargeable gain is taxed now? Give your answer to the nearest £.",
      answer: { value: 40000, dp: 0, unit: "£" },
      steps: [
        "Only the part of the gain on business use qualifies: £160,000 x 75% = £120,000, all of it rolled over as the business share of the proceeds was fully reinvested.",
        "Gain taxed now = £160,000 x 25% = £40,000."
      ],
      why: "Rollover relief covers only the business share of the gain on an asset used partly for other purposes.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6a-10", o: "c6a", type: "mc", marks: 2, diff: 1,
      stem: "Under rollover relief, the gain on the old asset is ________. Which words correctly complete this sentence?",
      options: [
        "exempt for ever",
        "deducted from the cost of the new asset",
        "taxed at 14%",
        "spread evenly over the following three tax years"
      ],
      answer: 1,
      wrong: { 0: "The gain is deferred, not exempt: it is taxed when the new asset is sold.", 2: "14% is the rate for business asset disposal relief, a different relief.", 3: "The gain is not spread; it reduces the new asset's cost." },
      why: "The rolled-over gain reduces the base cost of the replacement, so a larger gain arises when that asset is sold.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6a-11", o: "c6a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a condition of rollover relief for an individual?",
      options: [
        "The old asset was used in the individual's trade",
        "The new asset is used in the individual's trade",
        "The new asset is bought within the reinvestment period",
        "The new asset is held for at least 2 years"
      ],
      answer: 3,
      wrong: { 0: "This is a condition.", 1: "This is a condition.", 2: "This is a condition: 12 months before to 36 months after." },
      why: "There is no minimum period of ownership for the new asset; selling it simply brings the deferred gain into charge.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6a-12", o: "c6a", type: "match", marks: 2, diff: 2,
      stem: "Florentine Agar, a sole trader, sold her shop at a gain in May 2025 and bought each of the following. Does each purchase qualify for rollover relief?",
      rows: [
        "A warehouse for her trade, bought in December 2024",
        "Fixed machinery for her trade, bought in March 2027",
        "A house she lets to a tenant as an investment, bought in August 2025",
        "A new shop for her trade, bought in September 2028"
      ],
      cols: ["Yes", "No"],
      answer: [0, 0, 1, 1],
      why: "Qualifying assets used in the trade bought from May 2024 to May 2028 qualify. A house let as an investment is not used in her trade, and September 2028 is more than 36 months after the sale.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6a-13", o: "c6a", type: "num", marks: 2, diff: 2,
      stem: "In 2019 Peregrine Tolley bought a factory for £500,000 and rolled over a gain of £220,000 into it. In 2025/26 he sold the factory for £610,000 and did not reinvest. Ignore selling costs. What is his chargeable gain? Give your answer to the nearest £.",
      answer: { value: 330000, dp: 0, unit: "£" },
      steps: [
        "Cost of the factory = £500,000 - £220,000 = £280,000.",
        "Gain = £610,000 - £280,000 = £330,000."
      ],
      why: "The rolled-over gain reduced the factory's cost, so it is taxed now as part of the larger gain.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6a-14", o: "c6a", type: "mc", marks: 2, diff: 3,
      stem: "Isadore Kaplan sold a workshop used in his trade for £300,000, making a gain of £40,000. Within a year he bought a replacement workshop for use in his trade for £250,000 and claimed rollover relief. What gain is chargeable now?",
      options: ["£50,000", "Nil", "£40,000", "£10,000"],
      answer: 2,
      wrong: { 0: "This is the proceeds not reinvested; the amount charged can never exceed the gain.", 1: "Not all the proceeds were reinvested, so relief is restricted.", 3: "This is the excess of the amount not reinvested over the gain, which has no meaning here." },
      why: "Proceeds not reinvested (£50,000) exceed the gain (£40,000), so the whole gain is taxed now and none is rolled over.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6a-15", o: "c6a", type: "mc", marks: 2, diff: 2,
      stem: "Myrtle Esposito sold a shop used in her trade in February 2026 and bought a replacement shop for use in her trade in May 2026. By what date must she claim rollover relief?",
      options: ["31 January 2027", "5 April 2030", "5 April 2031", "February 2029"],
      answer: 2,
      wrong: { 0: "This is the payment date for 2025/26 tax.", 1: "This runs from the tax year of the disposal; the later year, 2026/27 for the purchase, is used.", 3: "The time limit runs from the end of a tax year, not from the disposal." },
      why: "The claim is due within 4 years of the end of the later of the tax years of disposal (2025/26) and purchase (2026/27): by 5 April 2031.",
      rev: ['solve', 'fact']
    },
    // c6b: gift holdover relief
    {
      id: "c6b-01", o: "c6b", type: "num", marks: 2, diff: 1,
      stem: "In 2025/26 Alaric Sundberg gave his son a building used in his trade, worth £340,000. He had bought it for £125,000. They jointly claimed gift relief. What is the son's cost of the building for capital gains tax? Give your answer to the nearest £.",
      answer: { value: 125000, dp: 0, unit: "£" },
      steps: [
        "Gain = £340,000 - £125,000 = £215,000, all held over.",
        "Son's cost = £340,000 - £215,000 = £125,000."
      ],
      why: "On an outright gift with gift relief, the receiver's cost is market value less the whole gain, which equals the giver's original cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6b-02", o: "c6b", type: "mc", marks: 2, diff: 2,
      stem: "Briony Ashlock sold her daughter a building used in her trade for £150,000 when it was worth £300,000. Briony had bought it for £120,000. They jointly claimed gift relief. What chargeable gain is taxed on Briony now?",
      options: ["£180,000", "Nil", "£150,000", "£30,000"],
      answer: 3,
      wrong: { 0: "Gift relief is available on the part of the gain not covered by the price paid.", 1: "On a sale at an undervalue, any price above cost is taxed now.", 2: "This is the gain held over." },
      why: "Gain £180,000. The price paid exceeds her cost by £150,000 - £120,000 = £30,000, which is taxed now; £150,000 is held over.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6b-03", o: "c6b", type: "num", marks: 2, diff: 2,
      stem: "Thornton Wylde sold his nephew a shop used in his trade for £100,000, when it was worth £240,000. Thornton had bought it for £80,000. They jointly claimed gift relief. What gain is held over? Give your answer to the nearest £.",
      answer: { value: 140000, dp: 0, unit: "£" },
      steps: [
        "Gain = £240,000 - £80,000 = £160,000.",
        "Chargeable now = £100,000 - £80,000 = £20,000.",
        "Gain held over = £160,000 - £20,000 = £140,000."
      ],
      why: "On a sale at an undervalue, the excess of the price paid over the giver's cost is taxed now and the rest is held over.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6b-04", o: "c6b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following gifts in 2025/26 qualify for gift relief?",
      options: [
        "Shares in an unquoted trading company",
        "A 2% holding of shares in a quoted trading company",
        "A 10% holding of the voting shares in a quoted trading company",
        "A house let to tenants",
        "Shares in an unquoted property investment company"
      ],
      answer: [0, 2],
      wrong: { 1: "Quoted shares qualify only if the giver has at least 5% of the votes.", 3: "A let investment property is not a business asset.", 4: "The company must be a trading company." },
      why: "Unquoted trading company shares qualify; quoted trading company shares qualify only in the giver's personal company (at least 5% of the votes).",
      rev: ['solve', 'fact']
    },
    {
      id: "c6b-05", o: "c6b", type: "mc", marks: 2, diff: 1,
      stem: "Who must make the claim for gift relief on a gift of business assets to an individual?",
      options: [
        "The giver alone",
        "The receiver alone",
        "HMRC, automatically, once the gift is reported",
        "The giver and the receiver jointly"
      ],
      answer: 3,
      wrong: { 0: "The receiver takes on the gain, so the receiver must also agree.", 1: "The giver must also be part of the claim.", 2: "The relief is not automatic; it must be claimed." },
      why: "Because the receiver takes over the gain through a lower cost, gift relief to an individual needs a joint claim by both.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6b-06", o: "c6b", type: "num", marks: 2, diff: 3,
      stem: "In 2025/26 Imogen Rautio gave her 40% holding in Stellbrook Ltd, an unquoted trading company, to her son, making a gain of £200,000. At the date of the gift Stellbrook's chargeable assets were business premises worth £600,000 and an investment property worth £200,000. They jointly claimed gift relief. What chargeable gain is taxed on Imogen now? Give your answer to the nearest £.",
      answer: { value: 50000, dp: 0, unit: "£" },
      steps: [
        "Chargeable business assets £600,000; chargeable assets £800,000.",
        "Gain held over = £200,000 x 600,000 ÷ 800,000 = £150,000.",
        "Gain taxed now = £200,000 - £150,000 = £50,000."
      ],
      why: "For shares in a personal company holding investments, relief is restricted to the proportion of chargeable assets used in the business.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6b-07", o: "c6b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about gift relief. (1) The receiver's cost is the market value of the asset at the gift less the gain held over. (2) The giver pays the tax on the held-over gain when the receiver later sells the asset. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: the receiver pays on the later sale; statement 1 is right.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: the held-over gain reduces the receiver's cost." },
      why: "The held-over gain passes to the receiver through a lower cost, so it is the receiver who is taxed on a later sale.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6b-08", o: "c6b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about gift relief true or false?",
      rows: [
        "It is available on a gift of a building used in the giver's trade",
        "It is available on a gift of a house let to tenants as an investment",
        "It must be claimed within 4 years of the end of the tax year of the gift",
        "On a sale at an undervalue, the whole gain is always held over"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Business assets used in the giver's trade qualify; investments do not. The claim is due within 4 years of the end of the tax year. A price above the giver's cost is taxed at once.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6b-09", o: "c6b", type: "mc", marks: 2, diff: 1,
      stem: "Gift relief is available on a gift of quoted shares in a trading company only if the giver holds at least ________ of the company's voting rights. Which words correctly complete this sentence?",
      options: ["5%", "10%", "25%", "50%"],
      answer: 0,
      wrong: { 1: "The threshold is 5%, not 10%.", 2: "The threshold is 5%, not 25%.", 3: "The giver need not control the company; 5% of the votes is enough." },
      why: "Quoted shares qualify only if the trading company is the giver's personal company, in which the giver can exercise at least 5% of the voting rights.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6b-10", o: "c6b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following gifts does NOT qualify for gift relief?",
      options: [
        "Goodwill of the giver's sole trade",
        "Unquoted shares in a manufacturing company run by the family",
        "A field used in the giver's farming trade",
        "Quoted shares in a company in which the giver has 1% of the votes"
      ],
      answer: 3,
      wrong: { 0: "Goodwill used in the giver's trade is a business asset.", 1: "Unquoted trading company shares qualify.", 2: "Land used in the giver's trade is a business asset." },
      why: "Quoted shares qualify only if the company is the giver's personal company, with at least 5% of the votes.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6b-11", o: "c6b", type: "num", marks: 2, diff: 2,
      stem: "In 2022 Wilfrid Mukherjee gave his daughter a workshop used in his trade, worth £210,000, which had cost him £90,000. They jointly claimed gift relief. In 2025/26 the daughter sold it for £260,000. Ignore selling costs. What is the daughter's chargeable gain? Give your answer to the nearest £.",
      answer: { value: 170000, dp: 0, unit: "£" },
      steps: [
        "Gain held over in 2022 = £210,000 - £90,000 = £120,000.",
        "Daughter's cost = £210,000 - £120,000 = £90,000.",
        "Gain on sale = £260,000 - £90,000 = £170,000."
      ],
      why: "The receiver is taxed on the whole growth since the giver bought the asset, as the held-over gain reduced her cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6b-12", o: "c6b", type: "mc", marks: 2, diff: 2,
      stem: "Ivor Petrenko gave unquoted shares in his trading company to his son on 10 January 2026. By what date must the gift relief claim be made?",
      options: ["31 January 2027", "10 January 2030", "5 April 2030", "31 January 2028"],
      answer: 2,
      wrong: { 0: "This is the payment date for 2025/26 tax.", 1: "The time limit runs from the end of the tax year, not the date of the gift.", 3: "This is the business asset disposal relief deadline." },
      why: "A gift relief claim is due within 4 years of the end of the tax year of the gift (2025/26): by 5 April 2030.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6b-13", o: "c6b", type: "mc", marks: 2, diff: 2,
      stem: "In 2025/26 Rosamund Keel gave her son a flat she had let to tenants as an investment, making a gain of £70,000. Her son asked whether gift relief could be claimed. How is the gain treated?",
      options: [
        "Held over, as a gift to a son",
        "Held over in part, with half the gain taxed on Rosamund now",
        "Taxed on Rosamund now, as the flat is not a business asset",
        "Taxed on the son now, as the receiver"
      ],
      answer: 2,
      wrong: { 0: "Gift relief depends on the asset being a business asset, not on who receives it.", 1: "There is no relief for half the gain; an investment does not qualify at all.", 3: "The giver is taxed on a gift; the son is taxed only on a later sale." },
      why: "A let investment property is not used in the giver's trade, so gift relief is not available and the giver is taxed on the gain at market value.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6b-14", o: "c6b", type: "mr", marks: 2, diff: 3,
      stem: "Lucian Farr sold his niece a shop used in his trade for £50,000 when it was worth £150,000. He had bought it for £70,000. They jointly claimed gift relief. Which TWO statements are correct?",
      options: [
        "No gain is chargeable on Lucian now",
        "£30,000 is chargeable on Lucian now",
        "The gain held over is £80,000",
        "The gain held over is £100,000",
        "The niece's cost is £150,000"
      ],
      answer: [0, 2],
      wrong: { 1: "The price paid is below Lucian's cost, so nothing is chargeable now.", 3: "This is the undervalue; the gain itself is £80,000.", 4: "The niece's cost is market value less the gain held over, £70,000." },
      why: "Gain = £150,000 - £70,000 = £80,000. The price of £50,000 does not exceed the cost, so all £80,000 is held over; the niece's cost is £70,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6b-15", o: "c6b", type: "mc", marks: 2, diff: 3,
      stem: "Hermia Wojcik gave 60% of the shares in Polwenna Ltd, an unquoted trading company, to her daughter, making a gain of £90,000. Polwenna's chargeable assets were trading premises worth £450,000 and quoted investments worth £150,000. They jointly claimed gift relief. What gain is held over?",
      options: ["£90,000", "£22,500", "£54,000", "£67,500"],
      answer: 3,
      wrong: { 0: "Relief is restricted because the company holds chargeable investments.", 1: "This is the gain chargeable now, not the gain held over.", 2: "This applies her 60% holding instead of the business share of chargeable assets." },
      why: "Gain held over = £90,000 x 450,000 ÷ 600,000 = £67,500; the other £22,500 is taxed on Hermia now.",
      rev: ['solve', 'fact']
    },
    // c6c: planning to lower capital gains tax
    {
      id: "c6c-01", o: "c6c", type: "mc", marks: 2, diff: 1,
      stem: "Clement Agnew, whose income uses all of his basic rate band each year, plans to sell a share holding with a gain of £6,000 in March 2026. He has no other gains. Assuming the 2025/26 rates and exempt amount continue, which plan gives the lowest capital gains tax?",
      options: [
        "Sell all the shares on 5 April 2026",
        "Sell all the shares in March 2026",
        "Sell half in March 2026 and half after 5 April 2026",
        "Sell all the shares to his adult son at their full value in March 2026"
      ],
      answer: 2,
      wrong: { 0: "5 April 2026 is still in 2025/26, so all the gain falls in one year.", 1: "All the gain falls in one year with one exempt amount.", 3: "A sale to his son is at market value: the gain is the same." },
      why: "Splitting the sale across two tax years gives £3,000 of gain in each year, each covered by that year's annual exempt amount.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-02", o: "c6c", type: "num", marks: 2, diff: 2,
      stem: "Lorcan Fitch's taxable income uses all his basic rate band, and he has already used his 2025/26 annual exempt amount. He owns shares standing at a gain of £20,000. His wife Saoirse, who lives with him, has no income and no gains. How much capital gains tax is saved if Lorcan gives the shares to Saoirse and she sells them in 2025/26, rather than Lorcan selling them? Give your answer to the nearest £.",
      answer: { value: 1740, dp: 0, unit: "£" },
      steps: [
        "Lorcan sells: £20,000 x 24% = £4,800.",
        "Saoirse sells: she takes his cost, so her gain is £20,000; taxable £17,000 at 18% = £3,060.",
        "Saving = £4,800 - £3,060 = £1,740."
      ],
      why: "A transfer between spouses is at no gain, no loss, so Saoirse's exempt amount and unused basic rate band can be used on the whole gain.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-03", o: "c6c", type: "mc", marks: 2, diff: 2,
      stem: "Bettina Chavez earns £70,000 a year and will retire on 31 March 2026, with taxable income of only £8,000 in 2026/27. She plans to sell a let commercial unit at a gain of £30,000. Assuming the 2025/26 rates and allowances continue, why would selling in 2026/27 rather than 2025/26 lower her tax?",
      options: [
        "Gains after retirement are exempt",
        "Most of the gain would be taxed at 18%, not 24%",
        "She would get two annual exempt amounts in 2026/27",
        "The gain would be taxed at 14%"
      ],
      answer: 1,
      wrong: { 0: "Retirement does not make gains exempt.", 2: "Each tax year has one annual exempt amount.", 3: "14% applies only to gains qualifying for business asset disposal or investors' relief." },
      why: "With low income in 2026/27, her taxable gain of £27,000 would fit within the unused basic rate band at 18% instead of 24%.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-04", o: "c6c", type: "mc", marks: 2, diff: 3,
      stem: "Ezra Abramov has realised gains of £2,500 in 2025/26 and expects gains of £40,000 in 2026/27. He owns shares standing at a loss of £5,000 that he intends to sell. When should he sell them to get the most benefit from the loss?",
      options: [
        "In 2025/26, against the gains of £2,500",
        "In 2025/26, carrying the whole loss forward",
        "In 2026/27, against the larger gains",
        "It makes no difference when he sells"
      ],
      answer: 2,
      wrong: { 0: "His 2025/26 gains are already covered by the exempt amount; a current-year loss would be used against them and wasted.", 1: "A current-year loss must first be set against current-year gains, so £2,500 of it would be wasted.", 3: "Timing matters: a current-year loss is set off in full." },
      why: "A current-year loss is set against current-year gains in full. In 2025/26 that would waste £2,500 of it; in 2026/27 all of it would reduce gains taxed at 18% or 24%.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-05", o: "c6c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about planning for capital gains tax. (1) A sale on 5 April falls into the following tax year. (2) A spouse cannot use the other spouse's capital losses brought forward, but can receive an asset at no gain, no loss and sell it to set the gain against his or her own losses. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: 5 April is the last day of the tax year; statement 2 is right.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: losses stay with the spouse who made them." },
      why: "The tax year ends on 5 April. Losses cannot be transferred between spouses, but assets can, at no gain, no loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-06", o: "c6c", type: "match", marks: 2, diff: 2,
      stem: "For a taxpayer whose income uses all of the basic rate band, does each of the following plans lower capital gains tax on a planned share sale?",
      rows: [
        "Transferring the shares to a spouse with no income, who then sells them",
        "Giving the shares to an adult daughter, who then sells them",
        "Selling the shares to a brother at market value",
        "Selling part of the shares in each of two tax years"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 1, 0],
      why: "A spouse transfer is at no gain, no loss, and splitting a sale gives two exempt amounts. A gift to a daughter and a sale to a brother are disposals at market value, so the gain arises on the taxpayer at once.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-07", o: "c6c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following would lower the capital gains tax of a higher rate taxpayer selling an asset at a large gain in 2025/26?",
      options: [
        "Realising an allowable loss on another asset in the same tax year",
        "Delaying the receipt of the sale money until after 5 April",
        "Transferring part of the asset to a spouse with no income before the sale",
        "Completing the sale after 5 April when contracts were exchanged unconditionally in March",
        "Transferring the asset to an unmarried partner before the sale"
      ],
      answer: [0, 2],
      wrong: { 1: "The date of disposal is when the contract becomes unconditional, not when money is received.", 3: "The unconditional contract in March fixes the disposal in 2025/26.", 4: "A transfer to an unmarried partner is a disposal at market value." },
      why: "A current-year loss reduces the gain taxed, and a transfer to a spouse at no gain, no loss lets the spouse's exempt amount and 18% band cover part of the gain.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-08", o: "c6c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT an effective way for a married couple living together to lower capital gains tax on a planned sale?",
      options: [
        "Transferring the asset to the spouse with an unused basic rate band before the sale",
        "Transferring the asset to the spouse with capital losses brought forward",
        "Transferring the asset into joint names so that both exempt amounts are used",
        "Transferring the asset to their adult son so that his exempt amount is used"
      ],
      answer: 3,
      wrong: { 0: "This works: the receiving spouse's 18% band is used.", 1: "This works: the receiving spouse's own losses can be set against the gain.", 2: "This works: each spouse is taxed on half, with an exempt amount each." },
      why: "A transfer to a son is a disposal at market value, so the parent is taxed on the gain at once; only spouses and civil partners transfer at no gain, no loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-09", o: "c6c", type: "mc", marks: 2, diff: 1,
      stem: "Exchanging contracts on 6 April rather than 5 April moves a gain into ________. Which words correctly complete this sentence?",
      options: [
        "the same tax year, with no effect",
        "the next tax year, so the tax is paid a year later",
        "the previous tax year, so the tax is paid a year earlier",
        "an exempt period between tax years"
      ],
      answer: 1,
      wrong: { 0: "5 April and 6 April are in different tax years.", 2: "6 April starts the next tax year, not the previous one.", 3: "There is no gap between tax years." },
      why: "The tax year runs from 6 April to 5 April; a disposal on 6 April falls in the next year, with the tax due on 31 January a year later.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-10", o: "c6c", type: "num", marks: 2, diff: 3,
      stem: "Mireille Kowalczyk has taxable income of exactly £37,700 in 2025/26 and taxable gains, after the annual exempt amount, of £10,000. How much capital gains tax would she save by paying £8,000 into a personal pension scheme in 2025/26 (the amount she pays, after basic rate relief at source)? Give your answer to the nearest £.",
      answer: { value: 600, dp: 0, unit: "£" },
      steps: [
        "Without the payment: no basic rate band left, so £10,000 x 24% = £2,400.",
        "Gross contribution = £8,000 x 100/80 = £10,000, extending the band to £47,700; unused band £10,000.",
        "With the payment: £10,000 x 18% = £1,800.",
        "Saving = £2,400 - £1,800 = £600."
      ],
      why: "A personal pension contribution extends the basic rate band by its gross amount, so gains move from 24% to 18%.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-11", o: "c6c", type: "mc", marks: 2, diff: 2,
      stem: "Humphrey Gale bought a painting for £12,000 and can now sell it for £30,000, a gain of £18,000. His wife Prue, who lives with him, has a capital loss of £15,000 brought forward that she cannot otherwise use. Both have other gains in 2025/26 that use their annual exempt amounts, and both pay tax at 24% on any further gains. How much capital gains tax arises on the painting if Humphrey gives it to Prue and she sells it herself in 2025/26?",
      options: ["£720", "£4,320", "Nil", "£3,600"],
      answer: 0,
      wrong: { 1: "This is the tax if Humphrey sells; Prue's loss would then be unused.", 2: "The loss of £15,000 does not cover the whole gain of £18,000.", 3: "This is the tax if the gain were reduced by an exempt amount; both have already used theirs." },
      why: "Prue takes Humphrey's cost, so her gain is £18,000. Her other gains already cover her exempt amount, so all £15,000 of her loss brought forward is used, leaving £3,000: £3,000 x 24% = £720.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-12", o: "c6c", type: "num", marks: 2, diff: 2,
      stem: "Isolde Brannock's taxable income uses all her basic rate band in both 2025/26 and 2026/27. She owns shares standing at a gain of £30,000 and has no other gains. Assuming the 2025/26 rates and exempt amount apply in both years, how much capital gains tax does she save by selling half the shares in March 2026 and half in April 2026, rather than all in March 2026? Give your answer to the nearest £.",
      answer: { value: 720, dp: 0, unit: "£" },
      steps: [
        "All in March 2026: (£30,000 - £3,000) x 24% = £6,480.",
        "Split: each year (£15,000 - £3,000) x 24% = £2,880; total £5,760.",
        "Saving = £6,480 - £5,760 = £720."
      ],
      why: "Splitting the sale across 5 April uses two annual exempt amounts, saving £3,000 x 24%, and part of the tax is paid a year later.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-13", o: "c6c", type: "mc", marks: 2, diff: 2,
      stem: "Arabella Novak owns a set of four antique chairs, each worth £5,000, which cost her £800 each. How could she sell them so that no capital gains tax arises?",
      options: [
        "Sell all four to one dealer on the same day",
        "Sell one chair a year to the same collector",
        "Sell each chair to a different, unconnected buyer",
        "Sell all four chairs to her brother at their full market value"
      ],
      answer: 2,
      wrong: { 0: "Sold together, the set is one chattel worth £20,000, over the £6,000 limit.", 1: "Parts of a set sold to the same person are treated as one chattel, whatever the timing.", 3: "A sale of the set to one person counts as one chattel over £6,000." },
      why: "Parts of a set are treated as one chattel only when sold to the same or connected persons; separate unconnected buyers keep each chair within the £6,000 exemption.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-14", o: "c6c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about planning for capital gains tax true or false?",
      rows: [
        "Each spouse or civil partner has an annual exempt amount of their own",
        "A capital loss of a tax year is set against that year's gains even if they are below £3,000",
        "An unused annual exempt amount can be transferred to a spouse",
        "Shares sold and bought back by the seller within 30 days are matched with the purchase"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "Each spouse has an exempt amount, which cannot be transferred. A current-year loss is set off in full even against small gains. The 30-day rule matches a sale with the seller's own repurchase within 30 days.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-15", o: "c6c", type: "mc", marks: 2, diff: 3,
      stem: "Melisande Okwu wants to realise a gain of £3,000 on her shares to use her 2025/26 annual exempt amount, while her family keeps the shares. Which plan achieves this?",
      options: [
        "She sells the shares and buys them back herself 10 days later",
        "She sells the shares and buys them back herself on the same day",
        "She sells the shares and her husband, who lives with her, buys the same number on the market",
        "She gives the shares to her husband, who lives with her"
      ],
      answer: 2,
      wrong: { 0: "Her own purchase within 30 days is matched with the sale, so little or no gain is realised.", 1: "A same-day purchase is matched with the sale.", 3: "A gift to her husband is at no gain, no loss, so no gain arises." },
      why: "The matching rules apply to the seller's own purchases. Her husband's purchase is his own acquisition, so her sale realises the gain against her pool cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-16",
      o: "c6c",
      type: "mc",
      marks: 2,
      diff: 2,
      stem: "Wendell Akintola, whose taxable income uses all of his basic rate band every year, plans to sell a holding of quoted shares standing at a gain of £18,000. He has made no other disposals in 2025/26 and expects to make none in 2026/27. He is choosing between selling on 3 April 2026 and on 10 April 2026. Assume the 2025/26 rates and allowances also apply in 2026/27. Which statement about selling on 10 April 2026 is correct?",
      options: [
        "The tax is lower, as the 2026/27 exempt amount is used",
        "The tax is the same and is due by 31 January 2027",
        "The tax is due with his payment on account of 31 July 2027",
        "The tax is the same, but is due a year later, by 31 January 2028"
      ],
      answer: 3,
      wrong: {
        "0": "He has no other gains in 2025/26, so a sale on 3 April would use the 2025/26 exempt amount instead: the tax is the same.",
        "1": "A sale on 10 April 2026 falls in 2026/27, so its tax is due by 31 January 2028.",
        "2": "Capital gains tax is not paid through payments on account; it is due on 31 January after the tax year."
      },
      why: "Either way the gain less £3,000 is taxed at 24%: £3,600. A sale after 5 April falls in 2026/27, so the same tax is paid a year later.",
      rev: []
    },
    {
      id: "c6c-17",
      o: "c6c",
      type: "mc",
      marks: 2,
      diff: 3,
      stem: "Annelise Grieve is a higher rate taxpayer in both 2025/26 and 2026/27. In June 2025 she sold an investment property at a gain of £40,000, which used her 2025/26 annual exempt amount. She now plans to sell shares standing at a gain of £15,000, either on 2 April 2026 or on 7 April 2026, and expects no other disposals in 2026/27. Assume the 2025/26 rates and allowances also apply in 2026/27. What is the capital gains tax on the shares if she sells on 7 April 2026, and when is it due?",
      options: [
        "£3,600, due by 31 January 2028",
        "£2,880, due by 31 January 2028",
        "£2,880, due by 31 January 2027",
        "£2,160, due by 31 January 2028"
      ],
      answer: 1,
      wrong: {
        "0": "£3,600 (£15,000 x 24%) is the tax on a sale on 2 April, when no exempt amount is left; a sale in 2026/27 gets that year's £3,000.",
        "2": "The tax on a 2026/27 disposal is due by 31 January 2028, not 2027.",
        "3": "Only the 2026/27 exempt amount is available; the 2025/26 amount is already used and cannot be carried forward."
      },
      why: "A sale on 7 April 2026 falls in 2026/27: (£15,000 - £3,000) x 24% = £2,880, due by 31 January 2028. Selling on 2 April would cost £3,600, due a year earlier.",
      rev: []
    },
    {
      id: "c6c-18",
      o: "c6c",
      type: "match",
      marks: 2,
      diff: 2,
      stem: "Sabine Holloway, a higher rate taxpayer, has made no disposals so far in 2025/26 and plans to sell a share holding at a large gain in April 2026. She pays income tax through payments on account. Are the following statements about the timing of the sale true or false?",
      rows: [
        "A sale on 5 April 2026 has its capital gains tax due by 31 January 2028",
        "A sale on 7 April 2026 has its capital gains tax due by 31 January 2028",
        "A sale in April 2026 raises her payments on account for 2026/27",
        "With no other disposals in 2025/26, a sale on 7 April 2026 leaves her 2025/26 annual exempt amount unused"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 1, 0],
      why: "5 April is the last day of 2025/26, so that tax is due by 31 January 2027; a sale from 6 April falls in 2026/27, due by 31 January 2028. Capital gains tax is never in payments on account. An unused exempt amount cannot be carried forward.",
      rev: []
    }
  ],
  mtq: [
    {
      id: "mtq-c6-01", area: "c", o: ["c6a", "c6b", "c6c"],
      scenario: "Ambrose Adeyemi is a sole trader whose taxable income uses all of his basic rate band. In 2025/26 he made the disposals below. His wife Delphine, who lives with him, has no income and no gains in 2025/26.",
      table: {
        caption: "Ambrose Adeyemi: disposals in 2025/26",
        head: ["Disposal", "Details"],
        rows: [
          ["Warehouse used in his trade", "Sold in June 2025 for £420,000; cost £250,000"],
          ["New warehouse for his trade", "Bought in March 2026 for £390,000"],
          ["Shop used in his trade", "Given to his son in October 2025: worth £180,000; cost £75,000; son paid nothing"],
          ["Quoted shares (2% holding)", "Standing at a gain of £12,000, not yet sold"]
        ]
      },
      items: [
        {
          id: "mtq-c6-01-1", type: "mc", marks: 2, diff: 2,
          stem: "If Ambrose claims rollover relief on the warehouse, what gain is chargeable in 2025/26?",
          options: ["£170,000", "Nil", "£140,000", "£30,000"],
          answer: 3,
          wrong: { 0: "This ignores rollover relief.", 1: "£30,000 of the proceeds was not reinvested.", 2: "This is the gain rolled over." },
          why: "Gain = £170,000. Proceeds not reinvested = £420,000 - £390,000 = £30,000, taxed now; £140,000 is rolled over.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c6-01-2", type: "num", marks: 2, diff: 2,
          stem: "If rollover relief is claimed, what is the cost of the new warehouse for capital gains tax? Give your answer to the nearest £.",
          answer: { value: 250000, dp: 0, unit: "£" },
          steps: [
            "Gain = £420,000 - £250,000 = £170,000; £30,000 is taxed now and £140,000 rolled over.",
            "Cost of the new warehouse = £390,000 - £140,000 = £250,000."
          ],
          why: "The rolled-over gain is deducted from the cost of the replacement.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c6-01-3", type: "num", marks: 2, diff: 1,
          stem: "If Ambrose and his son jointly claim gift relief on the shop, what is the son's cost of the shop? Give your answer to the nearest £.",
          answer: { value: 75000, dp: 0, unit: "£" },
          steps: [
            "Gain = £180,000 - £75,000 = £105,000, all held over as nothing was paid.",
            "Son's cost = £180,000 - £105,000 = £75,000."
          ],
          why: "On an outright gift with gift relief, the receiver's cost is market value less the whole gain.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c6-01-4", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Ambrose's reliefs true or false?",
          rows: [
            "Gift relief on the shop needs a claim by both Ambrose and his son",
            "Rollover relief would also be available if the new warehouse had been bought in March 2025",
            "Gift relief would be available on a gift of his 2% holding of quoted shares",
            "The rollover relief claim must be made by 31 January 2027"
          ],
          cols: ["True", "False"],
          answer: [0, 0, 1, 1],
          why: "Gift relief needs a joint claim. A purchase 3 months before the sale is within the window. Quoted shares need a 5% holding. The rollover claim is due within 4 years of the end of 2025/26.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c6-01-5", type: "mc", marks: 2, diff: 2,
          stem: "Ambrose will use his annual exempt amount on his other gains. How much capital gains tax would be saved if he gave the quoted shares to Delphine and she sold them in 2025/26, rather than Ambrose selling them?",
          options: ["£2,880", "£720", "£1,260", "£1,620"],
          answer: 2,
          wrong: { 0: "This is Ambrose's tax if he sells, not the saving.", 1: "This counts only the exempt amount's effect, leaving out the lower rate.", 3: "This is Delphine's tax on the sale, not the saving." },
          why: "Ambrose: £12,000 x 24% = £2,880. Delphine: (£12,000 - £3,000) x 18% = £1,620. Saving = £1,260.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: [
    {
      id: "cr-c6-01", area: "c", o: ["c5b", "c6a", "c6b"],
      scenario: "Clemency Olawale is a UK resident with taxable income of £70,000 in 2025/26. She runs a joinery business as a sole trader, and until July 2025 she was also a director of Ravenquill Ltd, an unquoted trading company. She has made no earlier claims for business asset disposal relief and has no capital losses. She made the three disposals below in 2025/26, and will make every claim that lowers her tax.\n\n(1) On 1 July 2025 she sold her entire holding of 30% of the ordinary shares and votes of Ravenquill Ltd for £620,000. She bought the shares in 2010 for £95,000 and had been a director throughout her ownership.\n\n(2) On 1 September 2025 she sold her son a freehold workshop for £100,000. It had been used in her joinery business since she bought it in 2014 for £84,000, and was worth £210,000 on 1 September 2025. Her son will use it in his own business. Clemency's joinery business continues from other premises.\n\n(3) On 1 December 2025 she sold a warehouse used in her joinery business for £340,000. She had bought it in 2017 for £175,000. On 1 March 2026 she bought a new warehouse for the business for £300,000, which is used wholly in the joinery trade.\n\nRavenquill Ltd holds no investments: all its chargeable assets are used in its trade. Clemency's other gains in 2025/26 are enough to use her annual exempt amount. She wants to understand how the reliefs work before she signs the claims.",
      table: {
        caption: "Clemency Olawale: disposals in 2025/26",
        head: ["Disposal", "Date", "Proceeds or value (£)", "Cost (£)"],
        rows: [
          ["30% of Ravenquill Ltd shares", "1 July 2025", "620,000", "95,000"],
          ["Workshop sold to her son", "1 September 2025", "Value 210,000; price 100,000", "84,000"],
          ["Warehouse", "1 December 2025", "340,000", "175,000"],
          ["New warehouse bought", "1 March 2026", "Cost 300,000", "-"]
        ]
      },
      items: [
        {
          id: "cr-c6-01-1", type: "fill", marks: 3, diff: 2, unit: "£",
          stem: "Complete the computation for the workshop, assuming Clemency and her son make the claim for gift relief.",
          lines: [
            { t: "Deemed proceeds (market value)", v: 210000 },
            { t: "Less: cost", v: 84000 },
            { t: "Gain before relief", v: 126000, total: true },
            { t: "Gain chargeable on Clemency now", gap: { value: 16000, dp: 0 } },
            { t: "Gain held over by gift relief", gap: { value: 110000, dp: 0 } },
            { t: "Her son's cost of the workshop", gap: { value: 100000, dp: 0 } }
          ],
          steps: [
            "Gain = £210,000 - £84,000 = £126,000.",
            "The price paid exceeds her cost by £100,000 - £84,000 = £16,000, which is chargeable now.",
            "Gain held over = £126,000 - £16,000 = £110,000.",
            "Son's cost = £210,000 - £110,000 = £100,000."
          ],
          why: "On a sale at an undervalue, gift relief holds over only the gain beyond the excess of the price paid over the giver's cost.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-c6-01-2", type: "fill", marks: 2, diff: 2, unit: "£",
          stem: "Complete the computation for the warehouse, assuming Clemency claims rollover relief.",
          lines: [
            { t: "Gain on the warehouse before relief", v: 165000 },
            { t: "Gain chargeable now (proceeds not reinvested)", gap: { value: 40000, dp: 0 } },
            { t: "Cost of the new warehouse for capital gains tax", gap: { value: 175000, dp: 0 } }
          ],
          steps: [
            "Gain = £340,000 - £175,000 = £165,000.",
            "Proceeds not reinvested = £340,000 - £300,000 = £40,000, less than the gain, so chargeable now.",
            "Gain rolled over = £165,000 - £40,000 = £125,000.",
            "Cost of the new warehouse = £300,000 - £125,000 = £175,000."
          ],
          why: "The amount of the proceeds kept is taxed now; the rest of the gain reduces the cost of the replacement.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-c6-01-3", type: "fill", marks: 2, diff: 2, unit: "£",
          stem: "Complete the following for the sale of the Ravenquill Ltd shares, assuming business asset disposal relief is claimed. The annual exempt amount is used against other gains.",
          lines: [
            { t: "Gain on the shares", v: 525000 },
            { t: "Capital gains tax on the share gain", gap: { value: 73500, dp: 0 } },
            { t: "Business asset disposal relief lifetime limit left after this claim", gap: { value: 475000, dp: 0 } }
          ],
          steps: [
            "Gain = £620,000 - £95,000 = £525,000, within the £1,000,000 lifetime limit.",
            "CGT = £525,000 x 14% = £73,500.",
            "Limit left = £1,000,000 - £525,000 = £475,000."
          ],
          why: "A 30% holding, a director, held since 2010: the gain qualifies in full at 14%, and the amount relieved reduces the lifetime limit.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-c6-01-4", type: "write", marks: 3, diff: 2,
          stem: "Explain to Clemency why gift relief and rollover relief are available on the workshop and the warehouse, and what she (and, where needed, her son) must do and by when.",
          guide: [
            { p: "Gift relief: the workshop was used in her own trade, so it is a business asset that qualifies.", m: 1 },
            { p: "Gift relief needs a joint claim by Clemency and her son, as he takes on the held-over gain through his lower cost.", m: 1 },
            { p: "Because her son paid £100,000, more than her cost of £84,000, the £16,000 excess is taxed now and cannot be held over.", m: 1 },
            { p: "Rollover relief: both warehouses are land and buildings used in her trade, so both are qualifying business assets.", m: 1 },
            { p: "The new warehouse was bought on 1 March 2026, within the period from 12 months before to 36 months after the sale.", m: 1 },
            { p: "Only £300,000 of the £340,000 proceeds was reinvested, so £40,000 of the gain is taxed now.", m: 1 },
            { p: "Rollover relief is claimed by Clemency alone, as the gain stays with her through the new warehouse's lower cost.", m: 1 },
            { p: "Both claims must be made within four years of the end of 2025/26, by 5 April 2030.", m: 1 },
            { p: "Neither relief removes the gain: it is deferred and taxed when her son sells the workshop or she sells the new warehouse without reinvesting.", m: 1 }
          ],
          model: "Gift relief is available on the workshop because it is a business asset: it was used in Clemency's own joinery trade throughout. The relief must be claimed jointly by Clemency and her son, because he takes over the held-over gain through a lower cost and will be taxed on it when he sells. As her son paid £100,000, which is £16,000 more than her cost, that £16,000 is taxed on Clemency now; only the rest of the gain is held over. Rollover relief is available on the warehouse because both the old and the new warehouse are buildings used in her trade, which are qualifying business assets, and the new one was bought on 1 March 2026, within the period from one year before to three years after the sale. She reinvested only £300,000 of the £340,000 proceeds, so £40,000 is taxed now. Both claims must be made within four years of the end of 2025/26, that is by 5 April 2030. Neither relief is an exemption: the gains are deferred until her son sells the workshop or she sells the new warehouse.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
