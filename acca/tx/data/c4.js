// ACCA TX-UK part C4: Gains on shares. Original content (see acca/tools/FORMAT.md). Finance Act 2025, tax year 2025/26.
(window.ACCA_TX_DATA = window.ACCA_TX_DATA || {}).c4 = {
  lessons: {
    c4a: {
      cap: "Valuing quoted shares",
      tldr: "Quoted shares given away are valued at the lower quoted price plus half the gap to the higher price: the mid-price on the day.",
      icon: "chart",
      points: [
        { h: "When a value is needed", t: "Market value replaces the price for a **gift**, a disposal to a **connected person** and any deal **not at arm's length**. For quoted shares, the value comes from the stock exchange prices." },
        { h: "Two prices", t: "The stock exchange quotes **two prices** for a share each day, a lower one and a higher one." },
        { h: "The rule", t: "Value per share = **lower price + 1/2 x (higher price - lower price)**: the **mid-point** of the two quoted prices." },
        { h: "The date", t: "The prices are those on the **date of the disposal**, for a gift the date it is made." },
        { h: "Then the gain", t: "Value per share x number of shares = deemed proceeds. Deduct the cost of the shares given, found by the matching rules and the share pool (C4b)." },
        { h: "A sale at arm's length", t: "A genuine sale on the stock exchange to an unconnected buyer uses the **actual proceeds**, not the quoted prices." }
      ],
      visual: {
        kind: "scale", title: "The value is halfway between the quoted prices",
        left: { h: "Lower price", t: "For example 412p" },
        right: { h: "Higher price", t: "For example 420p" },
        marks: [{ at: 50, h: "Value 416p" }]
      },
      terms: [
        { t: "Quoted shares", d: "Shares listed on a recognised stock exchange, with prices published each day." },
        { t: "Mid-price", d: "The point halfway between the lower and higher quoted prices of a share; its value for capital gains tax." }
      ],
      example: {
        scenario: "On 14 January 2026 Valentina Okafor gave her nephew 5,000 shares in Brimcote plc, quoted that day at 412p - 420p. The shares had cost her £9,300.",
        steps: [
          "Value per share = 412p + 1/2 x (420p - 412p) = 416p.",
          "Deemed proceeds = 5,000 x £4.16 = £20,800.",
          "Gain = £20,800 - £9,300 = £11,500."
        ],
        answer: "Valentina's gift is a disposal for £20,800, giving a gain of £11,500."
      },
      traps: [
        { wrong: "Use the lower quoted price.", right: "Use the mid-point: lower price plus half the difference." },
        { wrong: "Add a quarter of the difference to the lower price.", right: "That was an old rule; it is now half the difference." },
        { wrong: "A stock exchange sale is valued at the mid-price.", right: "An arm's length sale uses the actual proceeds." }
      ],
      check: {
        q: "Quoted shares are priced at 300p - 310p on the day they are given away. What is each share worth for capital gains tax?",
        options: ["300p", "305p", "310p"],
        answer: 1,
        why: "Value = lower price + half the difference = 300p + 5p = 305p."
      }
    },
    c4b: {
      cap: "Matching and pooling",
      tldr: "Shares sold are matched with same-day buys, then buys in the next 30 days, then the share pool at its average cost.",
      icon: "layers",
      points: [
        { h: "Why matching", t: "Shares of one class in one company are identical, so the law decides **which** shares were sold, and so their cost." },
        { h: "1. Same day", t: "First, match with shares **bought on the same day** as the disposal." },
        { h: "2. Next 30 days", t: "Next, match with shares **bought in the 30 days after** the disposal, earliest first. This stops selling and buying back at once to use up the annual exempt amount or create a loss." },
        { h: "3. The share pool", t: "Last, match with the **share pool**: all shares of that class bought before the disposal, held as one asset at **average cost**." },
        { h: "Working the pool", t: "Keep two columns: **number of shares** and **cost**. Add each purchase. On a disposal, take out cost x shares sold ÷ shares in the pool." },
        { h: "What is left", t: "The pool's remaining number and cost carry forward to the next event. Shares bought in the 30 days that matched a disposal never join the pool." }
      ],
      visual: {
        kind: "flow", title: "Matching a disposal of shares",
        steps: [
          { h: "Same day", t: "Shares bought on the day of the disposal" },
          { h: "Next 30 days", t: "Shares bought in the 30 days after, first in first out" },
          { h: "Share pool", t: "Earlier shares, at average cost" },
          { h: "Gain", t: "Each matched batch: its share of proceeds less its cost" }
        ]
      },
      terms: [
        { t: "Matching rules", d: "The order in which shares sold are identified with shares bought: same day, next 30 days, then the share pool." },
        { t: "Share pool", d: "All shares of one class in a company bought before a disposal, held as a single asset at their average cost." },
        { t: "Bed and breakfasting", d: "Selling shares and buying them back at once to make a gain or loss; the 30-day rule stops it working." }
      ],
      example: {
        scenario: "Lucius Crane held 5,000 shares in Tamberlin plc in his share pool, costing £14,000. On 8 October 2025 he sold 2,500 for £11,250. On 22 October 2025 he bought 1,000 for £4,300.",
        steps: [
          "Match first with the 1,000 bought within 30 days: proceeds 1,000/2,500 x £11,250 = £4,500 less £4,300 = £200 gain.",
          "Then 1,500 from the pool: cost 1,500/5,000 x £14,000 = £4,200; proceeds £6,750; gain £2,550.",
          "Total gain = £200 + £2,550 = £2,750.",
          "The pool now holds 3,500 shares costing £9,800; the 1,000 bought on 22 October are used up."
        ],
        answer: "Lucius's gain is £2,750, and his pool carries forward 3,500 shares at a cost of £9,800."
      },
      traps: [
        { wrong: "Match with the pool first.", right: "Same-day buys first, then the next 30 days, then the pool." },
        { wrong: "Match with shares bought in the 30 days before the sale.", right: "The 30-day rule looks forward, to shares bought after." },
        { wrong: "Use first in, first out for the pool.", right: "The pool uses average cost." },
        { wrong: "Shares bought within 30 days join the pool.", right: "Those matched with the disposal never join it." }
      ],
      check: {
        q: "Which shares are matched first when an individual sells shares?",
        options: ["Shares in the share pool", "Shares bought on the same day", "Shares bought in the next 30 days"],
        answer: 1,
        why: "The order is same day, then the next 30 days, then the share pool."
      }
    },
    c4c: {
      cap: "Share events",
      tldr: "Bonus shares join the pool at no cost, rights shares at their price; a share-for-share takeover is no disposal, but cash is.",
      icon: "cycle",
      points: [
        { h: "Bonus issues", t: "Free shares in proportion to a holding. Add the **number** to the pool at **nil cost**: total cost is unchanged, cost per share falls. They count as bought with the original shares." },
        { h: "Rights issues", t: "Shares bought for cash in proportion to a holding. Add the **number and the price paid** to the pool, as part of the original holding." },
        { h: "Share-for-share takeover", t: "When a company takes over another and gives its own shares in exchange, there is **no disposal**: the new shares **stand in the shoes** of the old, taking their date and cost." },
        { h: "Cash in a takeover", t: "If part of the payment is **cash**, the cash is a **part disposal**: the cost is shared between the cash and the new shares by **market value**." },
        { h: "Reorganisations", t: "When shares are reorganised into new classes, there is no disposal; the original cost is shared among the new classes by their **market values**." },
        { h: "Selling later", t: "When the new shares are sold, their gain uses the cost carried over from the old ones." }
      ],
      visual: {
        kind: "compare", title: "Company events and the share pool",
        cols: ["Shares added", "Cost added", "Disposal now?"],
        rows: [
          { h: "Bonus issue", cells: ["Yes", "Nil", "No"] },
          { h: "Rights issue", cells: ["Yes", "Price paid", "No"] },
          { h: "Share-for-share takeover", cells: ["New shares replace old", "Old cost carried over", "No"] },
          { h: "Shares and cash", cells: ["New shares replace old", "Cost shared by value", "Yes, for the cash"] }
        ]
      },
      terms: [
        { t: "Bonus issue", d: "Free shares given to shareholders in proportion to their holdings; added to the pool at no cost." },
        { t: "Rights issue", d: "An offer to shareholders to buy new shares in proportion to their holdings; the price paid is added to the pool." },
        { t: "Share-for-share exchange", d: "A takeover paid with the buying company's shares, treated as no disposal: the new shares take the old shares' cost." },
        { t: "Reorganisation", d: "A change to a company's share capital, such as new classes of shares, with the original cost shared among the new holdings." }
      ],
      example: {
        scenario: "Wilfred Mensah bought 4,000 shares in Arnholt plc for £12,000. In 2025/26 Pellcrest plc took Arnholt over, giving 3 Pellcrest shares (worth £2.50 each) and £2.50 in cash for each Arnholt share.",
        steps: [
          "Consideration: 12,000 Pellcrest shares x £2.50 = £30,000, plus cash 4,000 x £2.50 = £10,000; total £40,000.",
          "Cost given against the cash = £12,000 x £10,000 ÷ £40,000 = £3,000.",
          "Gain on the cash = £10,000 - £3,000 = £7,000, taxed in 2025/26.",
          "The Pellcrest shares take the rest of the cost: £12,000 - £3,000 = £9,000."
        ],
        answer: "Wilfred has a gain of £7,000 now; his 12,000 Pellcrest shares have a cost of £9,000."
      },
      traps: [
        { wrong: "Bonus shares are acquired at market value.", right: "They are added at nil cost." },
        { wrong: "Rights shares form a new holding.", right: "They join the pool with the original shares." },
        { wrong: "A share-for-share takeover is a sale of the old shares.", right: "It is not a disposal; the new shares take over the old cost." },
        { wrong: "With cash and shares, all the gain is taxed now.", right: "Only the cash part is a disposal now." }
      ],
      check: {
        q: "How are bonus shares added to an individual's share pool?",
        options: ["At their market value", "At nil cost", "At the original price per share"],
        answer: 1,
        why: "Bonus shares cost nothing, so they increase the number of shares in the pool but not its cost."
      }
    },
    c4d: {
      cap: "Gilts and bonds",
      tldr: "Gilts and qualifying corporate bonds are exempt for individuals: no gain is taxed and no loss is allowed, though interest is income.",
      icon: "shield",
      points: [
        { h: "Gilts", t: "**Gilt-edged securities** are stocks issued by the UK government, such as Treasury stock. An individual's gains on them are **exempt**." },
        { h: "Qualifying corporate bonds", t: "A **QCB** is a company loan stock that is a normal commercial loan, **in sterling** and **not convertible** into shares. An individual's gains on QCBs are **exempt**." },
        { h: "Losses wasted", t: "Because they are exempt, **losses** on gilts and QCBs are **not allowable**." },
        { h: "Interest is income", t: "The **interest** on gilts and bonds is taxed as **savings income**; only the capital gain or loss on selling them is outside CGT." },
        { h: "Not every bond", t: "Loan stock **convertible into shares**, or in a foreign currency, is not a QCB and is chargeable. Shares, ordinary or preference, are always chargeable." }
      ],
      visual: {
        kind: "compare", title: "Securities and capital gains tax",
        cols: ["Gain or loss", "Income"],
        rows: [
          { h: "Treasury stock (gilt)", cells: ["Exempt", "Interest taxed as savings"] },
          { h: "Sterling non-convertible loan stock", cells: ["Exempt (a QCB)", "Interest taxed as savings"] },
          { h: "Convertible loan stock", cells: ["Chargeable", "Interest taxed as savings"] },
          { h: "Ordinary or preference shares", cells: ["Chargeable", "Dividends taxed as dividends"] }
        ]
      },
      terms: [
        { t: "Treasury stock", d: "A UK government gilt-edged security, exempt from capital gains tax." },
        { t: "Convertible loan stock", d: "Company loan stock that can be changed into shares; not a qualifying corporate bond, so chargeable." }
      ],
      example: {
        scenario: "In 2025/26 Ursula Bianchi sold Treasury stock at a gain of £3,900, sterling non-convertible loan stock in Astorbel plc at a loss of £1,400, and ordinary shares in Astorbel plc at a gain of £8,600.",
        steps: [
          "Treasury stock is a gilt: exempt, so the £3,900 gain is ignored.",
          "The loan stock is a qualifying corporate bond: exempt, so the £1,400 loss is not allowable.",
          "The ordinary shares are chargeable: £8,600.",
          "Taxable gains = £8,600 - £3,000 annual exempt amount = £5,600."
        ],
        answer: "Only the share gain counts: Ursula's taxable gains are £5,600."
      },
      traps: [
        { wrong: "A loss on gilts can be set against share gains.", right: "Gilts are exempt, so the loss is not allowable." },
        { wrong: "All company loan stock is exempt.", right: "Only qualifying corporate bonds: sterling and not convertible into shares." },
        { wrong: "Interest on gilts is tax-free.", right: "Interest is savings income; only the gain is exempt." }
      ],
      check: {
        q: "Which of these is exempt from capital gains tax for an individual?",
        options: ["Preference shares", "Treasury stock", "Loan stock convertible into shares"],
        answer: 1,
        why: "Treasury stock is a gilt-edged security, exempt for individuals. Shares and convertible loan stock are chargeable."
      }
    }
  },
  questions: [
    // c4a: valuing quoted shares
    {
      id: "c4a-01", o: "c4a", type: "num", marks: 2, diff: 1,
      stem: "On 9 September 2025 Rosamond Treeve gave her son 8,000 shares in Fenwold plc, quoted that day at 245p - 251p. What is the market value of the gift for capital gains tax? Give your answer to the nearest £.",
      answer: { value: 19840, dp: 0, unit: "£" },
      steps: [
        "Value per share = 245p + 1/2 x (251p - 245p) = 248p.",
        "Market value = 8,000 x £2.48 = £19,840."
      ],
      why: "Quoted shares are valued at the lower quoted price plus half the difference between the two prices.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-02", o: "c4a", type: "mc", marks: 2, diff: 2,
      stem: "Hildebrand Caine gave 3,000 shares in Morvanta plc to his granddaughter in 2025/26. On the day of the gift the shares were quoted at 620p - 628p. What is the value of the gift for capital gains tax?",
      options: ["£18,600", "£18,660", "£18,720", "£18,840"],
      answer: 2,
      wrong: { 0: "This uses the lower quoted price only.", 1: "This adds a quarter of the difference, an old rule; the rule now adds half.", 3: "This uses the higher quoted price." },
      why: "Value = 620p + 1/2 x 8p = 624p; 3,000 x £6.24 = £18,720.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-03", o: "c4a", type: "num", marks: 2, diff: 2,
      stem: "In 2025/26 Beatrix Lowndes gave 10,000 shares in Selvarne plc to her nephew, when they were quoted at 180p - 186p. She had bought the shares in one purchase for £7,450. What is her chargeable gain? Give your answer to the nearest £.",
      answer: { value: 10850, dp: 0, unit: "£" },
      steps: [
        "Value per share = 180p + 1/2 x 6p = 183p.",
        "Deemed proceeds = 10,000 x £1.83 = £18,300.",
        "Gain = £18,300 - £7,450 = £10,850."
      ],
      why: "A gift is a disposal at market value; quoted shares are valued at the mid-point of the quoted prices.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-04", o: "c4a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) Quoted shares given to a son are valued at the lower quoted price plus half the difference between the two quoted prices. (2) Quoted shares sold through a stockbroker to an unconnected buyer are valued in the same way, whatever price is received. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: an arm's length sale uses the actual proceeds; statement 1 is right.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: gifts are valued at the mid-point." },
      why: "Market value, and so the quoted price rule, is used only where market value replaces actual proceeds, as for gifts.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-05", o: "c4a", type: "match", marks: 2, diff: 2,
      stem: "Shares in Ravelquay plc were quoted at 500p - 510p on the day of each of the following disposals in 2025/26. What proceeds per share are used for capital gains tax?",
      rows: [
        "A gift of shares to a daughter",
        "A sale through a broker on the stock exchange at 502p",
        "A sale to a brother at 450p",
        "A gift of shares to a friend"
      ],
      cols: ["505p", "502p", "450p"],
      answer: [0, 1, 0, 0],
      why: "Gifts and disposals to connected persons use market value, the mid-point of 505p; an arm's length sale on the exchange uses the actual price of 502p.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-06", o: "c4a", type: "mc", marks: 2, diff: 1,
      stem: "Shares in Tolvane plc are quoted at 736p - 744p on the day they are given away. For capital gains tax, each share given is worth ________. Which figure correctly completes this sentence?",
      options: ["736p", "738p", "740p", "744p"],
      answer: 2,
      wrong: { 0: "This is the lower quoted price only.", 1: "This adds a quarter of the difference, an old rule; the rule now adds half.", 3: "This is the higher quoted price." },
      why: "The value is the lower price plus half the difference: 736p + 1/2 x 8p = 740p, the mid-point of the two prices quoted that day.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-07", o: "c4a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following disposals of quoted shares is NOT valued using the quoted prices on the day?",
      options: [
        "A gift of shares to a niece",
        "A sale of shares to a grandson at a low price",
        "A sale of shares on the stock exchange to an unknown buyer",
        "A gift of shares to a business partner"
      ],
      answer: 2,
      wrong: { 0: "A gift is a disposal at market value.", 1: "A grandson is a connected person, so market value is used.", 3: "A gift is at market value whoever receives it." },
      why: "A genuine sale at arm's length on the stock exchange uses the actual proceeds received.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-08", o: "c4a", type: "mr", marks: 2, diff: 2,
      stem: "Edgar Polwhele disposed of quoted shares in four ways in 2025/26. Which TWO of the disposals use the shares' market value, worked out from the quoted prices, as the proceeds?",
      options: [
        "A gift to his daughter",
        "A sale to his wife, who lives with him",
        "A sale to his father at half the quoted price",
        "A sale on the stock exchange through a broker",
        "A gift to a registered charity"
      ],
      answer: [0, 2],
      wrong: { 1: "Transfers between spouses living together are at no gain, no loss.", 3: "An arm's length sale uses the actual proceeds.", 4: "A gift to a charity is an exempt disposal." },
      why: "Gifts to anyone other than a spouse or charity, and disposals to connected persons such as a father, are at market value.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-09", o: "c4a", type: "num", marks: 2, diff: 2,
      stem: "In 2025/26 Gwendoline Spry gave her brother 1,250 shares in Ostravane plc, quoted that day at 1,032p - 1,040p. The shares had cost her £9,100. What is her chargeable gain? Give your answer to the nearest £.",
      answer: { value: 3850, dp: 0, unit: "£" },
      steps: [
        "Value per share = 1,032p + 1/2 x 8p = 1,036p.",
        "Deemed proceeds = 1,250 x £10.36 = £12,950.",
        "Gain = £12,950 - £9,100 = £3,850."
      ],
      why: "A gift to a brother, a connected person, is valued at the mid-point of the quoted prices.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-10", o: "c4a", type: "mc", marks: 2, diff: 1,
      stem: "Shares in Holbrin plc were quoted at £4.10 - £4.18 on the day Ivo Marrack gave 6,000 of them to his son. What is the value of the gift?",
      options: ["£24,600", "£25,080", "£24,720", "£24,840"],
      answer: 3,
      wrong: { 0: "This uses the lower price only.", 1: "This uses the higher price only.", 2: "This adds a quarter of the difference instead of half." },
      why: "Value per share = £4.10 + 1/2 x £0.08 = £4.14; 6,000 x £4.14 = £24,840.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-11", o: "c4a", type: "num", marks: 2, diff: 3,
      stem: "Constance Reddaway's share pool in Vantrell plc held 4,000 shares costing £9,600. In 2025/26 she gave 1,500 of them to her grandson, when they were quoted at 312p - 320p. She made no other acquisitions of these shares. What is her chargeable gain on the gift? Give your answer to the nearest £.",
      answer: { value: 1140, dp: 0, unit: "£" },
      steps: [
        "Value per share = 312p + 1/2 x 8p = 316p; deemed proceeds = 1,500 x £3.16 = £4,740.",
        "Cost from the pool = £9,600 x 1,500 ÷ 4,000 = £3,600.",
        "Gain = £4,740 - £3,600 = £1,140."
      ],
      why: "The deemed proceeds come from the quoted prices; the cost comes from the share pool at average cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-12", o: "c4a", type: "mc", marks: 2, diff: 2,
      stem: "Marius Abiola agreed in March 2026 to give shares to his daughter and transferred them on 2 April 2026. Which quoted prices are used to value the gift?",
      options: [
        "The prices on 2 April 2026, the date of the gift",
        "The prices on the day he decided to make the gift",
        "The average prices over 2025/26",
        "The prices on 5 April 2026, the end of the tax year"
      ],
      answer: 0,
      wrong: { 1: "A decision to give is not a disposal; the gift takes place when it is made.", 2: "No average is used; the prices of one day are taken.", 3: "The end of the tax year has no part in valuing a disposal." },
      why: "Market value is taken at the date of the disposal, here the date the shares were given.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-13", o: "c4a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about valuing quoted shares for capital gains tax true or false?",
      rows: [
        "The value is taken from the two prices quoted on the day of the disposal",
        "The higher quoted price is always used for a gift",
        "The quoted price rule is used only where market value replaces the actual proceeds",
        "A gift of quoted shares to a spouse living with the donor is valued at the mid-point"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "The mid-point of the day's two prices is used where market value applies. A gift to a spouse living with the donor is at no gain, no loss, so no valuation is needed.",
      rev: ['solve', 'fact']
    },
    // c4b: matching rules and the share pool
    {
      id: "c4b-01", o: "c4b", type: "num", marks: 2, diff: 1,
      stem: "Augusta Fenn bought 2,000 shares in Keldrin plc in 2015 for £6,000 and 3,000 more in 2019 for £10,500. In 2025/26 she sold 2,500 shares for £12,000. She bought no other shares. What is her chargeable gain? Give your answer to the nearest £.",
      answer: { value: 3750, dp: 0, unit: "£" },
      steps: [
        "Share pool: 5,000 shares costing £16,500.",
        "Cost of 2,500 shares = £16,500 x 2,500 ÷ 5,000 = £8,250.",
        "Gain = £12,000 - £8,250 = £3,750."
      ],
      why: "Shares bought before the disposal form one pool at average cost; the disposal takes out its share of the total cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4b-02", o: "c4b", type: "mc", marks: 2, diff: 3,
      stem: "Crispin Haldor held 4,000 shares in Wexbury plc in his share pool, costing £12,000. On 10 October 2025 he sold 2,000 of them for £9,000. On 25 October 2025 he bought 500 more for £2,100. What is his chargeable gain on the sale?",
      options: ["£3,000", "£2,733", "£2,250", "£2,400"],
      answer: 3,
      wrong: { 0: "This takes all 2,000 shares from the pool, ignoring the 30-day rule.", 1: "This adds the 25 October shares to the pool before the sale.", 2: "This leaves out the gain on the 500 shares matched under the 30-day rule." },
      why: "500 matched with the 25 October purchase: £2,250 - £2,100 = £150. 1,500 from the pool: £6,750 - £4,500 = £2,250. Total £2,400.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4b-03", o: "c4b", type: "match", marks: 2, diff: 1,
      stem: "In what order are shares disposed of by an individual matched with acquisitions?",
      rows: [
        "Shares in the share pool",
        "Shares bought on the same day as the disposal",
        "Shares bought in the 30 days after the disposal"
      ],
      cols: ["First", "Second", "Third"],
      answer: [2, 0, 1],
      why: "Same-day acquisitions come first, then acquisitions in the next 30 days (earliest first), then the share pool.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4b-04", o: "c4b", type: "mc", marks: 2, diff: 2,
      stem: "Loveday Pascoe's share pool in Grisvant plc held 2,000 shares costing £4,000. On 8 August 2025 she bought 1,000 more for £5,000 and, later the same day, sold 1,000 for £5,200. What is her chargeable gain on the sale?",
      options: ["£200", "£3,200", "£2,200", "Nil"],
      answer: 0,
      wrong: { 1: "This matches the sale with the pool, but same-day purchases come first.", 2: "This adds the same-day purchase to the pool and uses average cost.", 3: "The sale is matched with the same-day purchase, giving a small gain, not nil." },
      why: "The 1,000 shares sold are matched with the 1,000 bought that day: £5,200 - £5,000 = £200.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4b-05", o: "c4b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about the share matching rules for individuals. (1) Shares bought in the 30 days before a disposal are matched before the share pool. (2) The share pool is valued at the average cost of the shares in it. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: the rule looks at the 30 days after the disposal; statement 2 is right.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: the pool works at average cost." },
      why: "The 30-day rule matches shares bought in the 30 days after a disposal; shares bought before join the pool, at average cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4b-06", o: "c4b", type: "num", marks: 2, diff: 2,
      stem: "Thaddeus Orrin's share pool in Pellmark plc held 6,000 shares costing £15,000. On 2 December 2025 he bought 1,000 shares for £4,000 and sold 3,000 shares for £12,600. What is his chargeable gain? Give your answer to the nearest £.",
      answer: { value: 3600, dp: 0, unit: "£" },
      steps: [
        "Same day: 1,000 shares; proceeds £12,600 x 1,000/3,000 = £4,200; cost £4,000; gain £200.",
        "Pool: 2,000 shares; proceeds £8,400; cost £15,000 x 2,000/6,000 = £5,000; gain £3,400.",
        "Total gain = £200 + £3,400 = £3,600."
      ],
      why: "Same-day purchases are matched first; the rest of the disposal comes from the pool at average cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4b-07", o: "c4b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about the share pool of an individual are correct?",
      options: [
        "It holds shares of one class in one company bought before the disposal",
        "Shares leave it on a first in, first out basis",
        "Shares bought within 30 days after a disposal that are matched with it never join the pool",
        "It is revalued to market value at the end of each tax year",
        "It holds all the quoted shares the individual owns"
      ],
      answer: [0, 2],
      wrong: { 1: "The pool uses average cost, not first in, first out.", 3: "The pool records cost, not market value.", 4: "There is a separate pool for each class of shares in each company." },
      why: "Each class of shares in each company has its own pool at average cost. Shares matched under the 30-day rule are used up by that disposal.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4b-08", o: "c4b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT one of the share matching rules for an individual?",
      options: [
        "Match with acquisitions on the same day",
        "Match with acquisitions in the next 30 days",
        "Match with acquisitions in the previous 30 days before the pool",
        "Match with the share pool"
      ],
      answer: 2,
      wrong: { 0: "Same-day acquisitions are matched first.", 1: "Acquisitions in the next 30 days are matched second.", 3: "The share pool is matched last." },
      why: "There is no rule for the 30 days before a disposal: shares bought then are simply in the pool.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4b-09", o: "c4b", type: "mc", marks: 2, diff: 1,
      stem: "Yusuf Demir's share pool in Carravel plc is made up of 1,000 shares bought for £1,500 in 2012 and 2,000 bought for £5,700 in 2020. In 2025/26 he sells 1,000 shares, with no other purchases before or after. The cost of the shares sold is ________. Which figure correctly completes this sentence?",
      options: ["£1,500", "£2,400", "£2,850", "£4,800"],
      answer: 1,
      wrong: { 0: "This takes the earliest shares first; the pool uses average cost.", 2: "This takes the latest shares first; the pool uses average cost.", 3: "This is the cost left in the pool after the sale." },
      why: "The pool holds 3,000 shares costing £7,200, an average of £2.40 a share, so 1,000 shares sold take £7,200 x 1,000 ÷ 3,000 = £2,400.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4b-10", o: "c4b", type: "num", marks: 2, diff: 2,
      stem: "Imogen Delgado bought 1,000 shares in Dunlace plc in 2014 for £3,000 and 1,500 in 2018 for £6,000. In 2025/26 she sold 1,200 shares. She made no other acquisitions. What cost does her share pool carry forward after the sale? Give your answer to the nearest £.",
      answer: { value: 4680, dp: 0, unit: "£" },
      steps: [
        "Pool before the sale: 2,500 shares costing £9,000.",
        "Cost of 1,200 sold = £9,000 x 1,200 ÷ 2,500 = £4,320.",
        "Cost carried forward = £9,000 - £4,320 = £4,680, for 1,300 shares."
      ],
      why: "The pool keeps a running number and cost; a disposal takes out cost in proportion to the shares sold.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4b-11", o: "c4b", type: "mc", marks: 2, diff: 2,
      stem: "Why does the law match a disposal of shares with shares bought in the following 30 days?",
      options: [
        "To give relief for buying shares in the same company",
        "To stop selling and quickly buying back shares to create a loss or use the exempt amount",
        "To make sure gains are taxed at the higher rate",
        "To spread the gain over the following 30 days"
      ],
      answer: 1,
      wrong: { 0: "The rule is anti-avoidance, not a relief.", 2: "Matching decides the cost, not the rate of tax.", 3: "The gain arises on the date of disposal." },
      why: "Without the rule, a shareholder could sell shares and buy them back the next day to realise a gain or loss for tax while keeping the holding.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4b-12", o: "c4b", type: "match", marks: 2, diff: 2,
      stem: "Ignacio Ferrand sold 2,000 shares in Quellmar plc on 1 November 2025. Is each of the following purchases of the same shares matched with that sale before the share pool?",
      rows: [
        "500 shares bought on 1 November 2025",
        "500 shares bought on 20 November 2025",
        "500 shares bought on 15 October 2025",
        "500 shares bought on 15 December 2025"
      ],
      cols: ["Yes", "No"],
      answer: [0, 0, 1, 1],
      why: "Same-day purchases and those in the 30 days after are matched first. 15 October is before the sale (in the pool) and 15 December is more than 30 days after.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4b-13", o: "c4b", type: "num", marks: 2, diff: 3,
      stem: "Leopoldine Varn's share pool in Ostrevin plc held 3,000 shares costing £15,000. On 5 January 2026 she sold 1,000 shares for £8,000. On 20 January 2026 she bought 1,500 shares for £8.50 each. What is the allowable loss on the sale of 5 January 2026? Give your answer to the nearest £.",
      answer: { value: 500, dp: 0, unit: "£" },
      steps: [
        "The 1,000 shares sold are matched with 1,000 of the shares bought on 20 January, within 30 days.",
        "Cost = 1,000 x £8.50 = £8,500.",
        "Result = £8,000 - £8,500 = a loss of £500. The other 500 shares bought join the pool."
      ],
      why: "The 30-day rule matches the sale with the later purchase, not the pool, whose average cost of £5 a share would have given a gain.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4b-14", o: "c4b", type: "mc", marks: 2, diff: 2,
      stem: "Cassius Wendle sold 1,000 shares in Pembrell plc on 3 February 2026 and bought 1,000 shares in the same company on 10 March 2026. How are the shares bought on 10 March 2026 treated?",
      options: [
        "They are matched with the February sale under the 30-day rule",
        "They are added to the share pool for future disposals",
        "They are matched with the February sale under the same-day rule",
        "They replace the shares sold, so there is no disposal"
      ],
      answer: 1,
      wrong: { 0: "10 March is more than 30 days after 3 February.", 2: "They were not bought on the day of the sale.", 3: "The February sale is a disposal; a later purchase does not undo it." },
      why: "A purchase more than 30 days after a disposal is not matched with it; it joins the pool for later disposals.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4b-15", o: "c4b", type: "num", marks: 2, diff: 3,
      stem: "Rosalba Teague's share pool in Corriden plc held 5,000 shares costing £20,000. On 1 March 2026 she bought 500 shares for £3,150 and sold 4,000 shares for £26,000. On 15 March 2026 she bought 1,000 shares for £6,000. What is her total chargeable gain on the sale? Give your answer to the nearest £.",
      answer: { value: 6850, dp: 0, unit: "£" },
      steps: [
        "Proceeds are £6.50 a share.",
        "Same day: 500 shares; proceeds £3,250 less cost £3,150 = £100.",
        "Next 30 days: 1,000 shares; proceeds £6,500 less cost £6,000 = £500.",
        "Pool: 2,500 shares; proceeds £16,250 less cost £20,000 x 2,500/5,000 = £10,000: £6,250.",
        "Total gain = £100 + £500 + £6,250 = £6,850."
      ],
      why: "The 4,000 shares sold are matched in order: same day, then the next 30 days, then the pool.",
      rev: ['solve', 'fact']
    },
    // c4c: bonus issues, rights issues, takeovers and reorganisations
    {
      id: "c4c-01", o: "c4c", type: "num", marks: 2, diff: 1,
      stem: "Philomena Gosse bought 2,000 shares in Tarnwick plc for £5,000. Tarnwick later made a 1 for 4 bonus issue. In 2025/26 she sold 1,000 shares for £3,600. What is her chargeable gain? Give your answer to the nearest £.",
      answer: { value: 1600, dp: 0, unit: "£" },
      steps: [
        "Bonus shares = 2,000 ÷ 4 = 500, added at nil cost: pool 2,500 shares costing £5,000.",
        "Cost of 1,000 shares = £5,000 x 1,000 ÷ 2,500 = £2,000.",
        "Gain = £3,600 - £2,000 = £1,600."
      ],
      why: "Bonus shares increase the number of shares in the pool but not its cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4c-02", o: "c4c", type: "mc", marks: 2, diff: 3,
      stem: "Barnaby Thewlis bought 3,000 shares in Coldmere plc for £9,000. Coldmere later made a 1 for 3 rights issue at £2.50 a share, which he took up in full. In 2025/26 he sold 2,000 shares for £9,800. What is his chargeable gain?",
      options: ["£5,300", "£4,050", "£2,133", "£4,300"],
      answer: 1,
      wrong: { 0: "This leaves out the £2,500 paid for the rights shares.", 2: "This adds the rights cost but not the 1,000 rights shares to the pool.", 3: "This matches the rights shares first at their own price; they join the pool at average cost." },
      why: "Pool: 4,000 shares costing £9,000 + £2,500 = £11,500. Cost of 2,000 = £5,750. Gain = £9,800 - £5,750 = £4,050.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4c-03", o: "c4c", type: "mc", marks: 2, diff: 1,
      stem: "In 2025/26 Harlune plc took over Brennick plc, giving Brennick's shareholders 3 Harlune shares for each Brennick share and nothing else. Seraphine Dace had 1,000 Brennick shares that cost her £4,000. What is her chargeable gain on the takeover?",
      options: [
        "Nil, because a share-for-share exchange is not a disposal",
        "The value of her Harlune shares less £4,000",
        "The value of her Harlune shares, in full",
        "Nil, because takeovers are exempt disposals"
      ],
      answer: 0,
      wrong: { 1: "A share-for-share exchange is not a disposal, so no gain is worked out now.", 2: "No gain arises now, and cost would be deducted in any case.", 3: "Takeovers are not exempt disposals; the gain is deferred because there is no disposal." },
      why: "In a share-for-share exchange the new shares stand in the shoes of the old: no disposal now, and the Harlune shares take the £4,000 cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4c-04", o: "c4c", type: "num", marks: 2, diff: 2,
      stem: "Ferdinand Quayle bought 4,000 shares in Alcorn plc for £12,000. Alcorn was taken over by Medvane plc, which gave 2 Medvane shares for each Alcorn share. In 2025/26 he sold 3,000 Medvane shares for £9,900. What is his chargeable gain? Give your answer to the nearest £.",
      answer: { value: 5400, dp: 0, unit: "£" },
      steps: [
        "He received 8,000 Medvane shares, taking over the Alcorn cost of £12,000.",
        "Cost of 3,000 Medvane shares = £12,000 x 3,000 ÷ 8,000 = £4,500.",
        "Gain = £9,900 - £4,500 = £5,400."
      ],
      why: "After a share-for-share exchange, the new shares carry the original cost, which is used when they are sold.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4c-05", o: "c4c", type: "num", marks: 2, diff: 3,
      stem: "Wilhelmina Dorsey bought 5,000 shares in Corvane plc for £15,000. In 2025/26 Dellmoor plc took over Corvane, giving for each Corvane share 2 Dellmoor shares, then worth £3.00 each, and £1.50 in cash. What is Wilhelmina's chargeable gain in 2025/26? Give your answer to the nearest £.",
      answer: { value: 4500, dp: 0, unit: "£" },
      steps: [
        "Dellmoor shares: 10,000 x £3.00 = £30,000. Cash: 5,000 x £1.50 = £7,500. Total £37,500.",
        "Cost given against the cash = £15,000 x £7,500 ÷ £37,500 = £3,000.",
        "Gain on the cash = £7,500 - £3,000 = £4,500."
      ],
      why: "The cash is a part disposal; the cost is shared between the cash and the new shares by market value.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4c-06", o: "c4c", type: "mc", marks: 2, diff: 3,
      stem: "Odo Fairley bought 2,000 shares in Lisvarra plc for £10,000. In 2025/26 Lisvarra was taken over: for each share Odo received 1 share in Harrowmere plc worth £6.00 and £2.00 in cash. What is the cost of his Harrowmere shares for a later disposal?",
      options: ["£10,000", "£2,500", "£12,000", "£7,500"],
      answer: 3,
      wrong: { 0: "This gives the shares the whole cost; part belongs to the cash, which is a part disposal.", 1: "This is the cost given against the cash.", 2: "This is the market value of the Harrowmere shares." },
      why: "Consideration: shares £12,000 and cash £4,000. Cost to the cash = £10,000 x 4,000 ÷ 16,000 = £2,500. Harrowmere shares take £10,000 - £2,500 = £7,500.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4c-07", o: "c4c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about company events and the share pool. (1) Bonus shares are added to the pool at their market value on the date of issue. (2) Rights issue shares are added to the pool at the price paid for them. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: bonus shares are added at nil cost; statement 2 is right.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: the price paid for rights shares is added." },
      why: "Bonus shares are free, so they add shares but no cost; rights shares are paid for, so their price is added.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4c-08", o: "c4c", type: "match", marks: 2, diff: 2,
      stem: "How is each of the following events treated for a shareholder's capital gains tax?",
      rows: [
        "A 1 for 5 bonus issue",
        "A 1 for 2 rights issue taken up in full",
        "A takeover paid wholly in the buyer's shares",
        "A takeover paid wholly in cash"
      ],
      cols: ["No disposal, no cost added", "No disposal, cost added", "Disposal"],
      answer: [0, 1, 0, 2],
      why: "Bonus issues add free shares; rights issues add shares and their cost; a share-for-share exchange is not a disposal; cash for shares is a disposal.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4c-09", o: "c4c", type: "mc", marks: 2, diff: 1,
      stem: "When a company makes a bonus issue, the new shares are added to the shareholder's share pool ________. Which words correctly complete this sentence?",
      options: [
        "at their market value",
        "at nil cost",
        "at the nominal value of the shares",
        "as a separate pool"
      ],
      answer: 1,
      wrong: { 0: "Nothing is paid for bonus shares, so no cost is added.", 2: "Nominal value is not a cost to the shareholder.", 3: "Bonus shares join the existing pool, as if bought with the original shares." },
      why: "Bonus shares are free: the pool's number of shares rises and its total cost stays the same.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4c-10", o: "c4c", type: "mr", marks: 2, diff: 2,
      stem: "Juniper Szymanski held 6,000 shares in Velmont plc and took up a 1 for 3 rights issue at £2.00 a share in 2025/26. Which TWO statements are correct?",
      options: [
        "Her pool gains 2,000 shares and £4,000 of cost",
        "Taking up the rights is a disposal of part of her holding",
        "The rights shares count as acquired with her original shares",
        "The rights shares form a separate holding with its own cost",
        "Her pool gains 2,000 shares at nil cost"
      ],
      answer: [0, 2],
      wrong: { 1: "Taking up a rights issue is an acquisition, not a disposal.", 3: "Rights shares join the existing pool.", 4: "The £2.00 a share paid is added to the pool's cost." },
      why: "Rights shares join the pool with the original shares, adding both their number (6,000 ÷ 3 = 2,000) and their cost (£4,000).",
      rev: ['solve', 'fact']
    },
    {
      id: "c4c-11", o: "c4c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT treated as a disposal by the shareholder for capital gains tax?",
      options: [
        "Selling shares back to a buyer for cash",
        "Receiving cash for shares in a takeover",
        "Receiving new shares in a share-for-share takeover",
        "Giving shares to a nephew"
      ],
      answer: 2,
      wrong: { 0: "A sale for cash is a disposal.", 1: "Cash received in a takeover is a disposal (in part or in full).", 3: "A gift is a disposal at market value." },
      why: "In a share-for-share exchange the new shares stand in the shoes of the old, so there is no disposal until the new shares are sold.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4c-12", o: "c4c", type: "num", marks: 2, diff: 3,
      stem: "Sylvester Prynne held 6,000 ordinary shares in Gorvane plc costing £18,000. In 2025/26 Gorvane reorganised its shares: each holder of 2 ordinary shares received 1 new preference share and kept the ordinary shares. After the reorganisation the ordinary shares were worth £2.50 each and the preference shares £1.00 each. What cost is given to his preference shares? Give your answer to the nearest £.",
      answer: { value: 3000, dp: 0, unit: "£" },
      steps: [
        "He holds 6,000 ordinary shares worth £15,000 and 3,000 preference shares worth £3,000: total £18,000.",
        "Cost of the preference shares = £18,000 x £3,000 ÷ £18,000 = £3,000."
      ],
      why: "On a reorganisation there is no disposal; the original cost is shared among the new holdings by market value.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4c-13", o: "c4c", type: "num", marks: 2, diff: 3,
      stem: "Henrietta Vosper bought 1,000 shares in Ambrell plc for £4,000. Ambrell later made a 1 for 2 bonus issue, and after that a 1 for 3 rights issue at £3.00 a share, which she took up. In 2025/26 she sold all her shares for £9,000. What is her chargeable gain? Give your answer to the nearest £.",
      answer: { value: 3500, dp: 0, unit: "£" },
      steps: [
        "After the bonus issue: 1,500 shares costing £4,000.",
        "Rights issue: 1,500 ÷ 3 = 500 shares at £3.00 = £1,500; pool 2,000 shares costing £5,500.",
        "Gain = £9,000 - £5,500 = £3,500."
      ],
      why: "Bonus shares add no cost; rights shares add their price. The rights entitlement is worked out on the holding after the bonus issue.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4c-14", o: "c4c", type: "mc", marks: 2, diff: 2,
      stem: "Alistair Merrow's pool held 4,000 shares costing £10,000 before a 1 for 1 bonus issue. What is the cost per share in his pool after the issue?",
      options: ["£1.25", "£2.50", "£5.00", "£2.00"],
      answer: 0,
      wrong: { 1: "This is the cost per share before the bonus issue.", 2: "This doubles the cost per share instead of halving it.", 3: "This divides by 5,000 shares, as if the issue were 1 for 4." },
      why: "After the bonus issue the pool holds 8,000 shares at an unchanged cost of £10,000, so £1.25 a share.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4c-15", o: "c4c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about takeovers true or false for an individual shareholder?",
      rows: [
        "New shares received in a share-for-share takeover take the date and cost of the old shares",
        "If part of the payment is cash, the whole gain on the old shares is taxed now",
        "In a takeover for shares and cash, the cost is shared by the market values of the shares and the cash",
        "A share-for-share takeover is treated as a disposal at market value"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "A share-for-share exchange is no disposal; the new shares stand in the shoes of the old. Only the cash part of a mixed payment is a disposal, with the cost shared by market value.",
      rev: ['solve', 'fact']
    },
    // c4d: gilts and qualifying corporate bonds
    {
      id: "c4d-01", o: "c4d", type: "mr", marks: 2, diff: 1,
      stem: "Nathaniel Brisk sold the following securities in 2025/26, each at a gain. Which TWO of the disposals are exempt from capital gains tax?",
      options: [
        "Treasury stock",
        "Ordinary shares in a listed company",
        "Sterling loan stock of a company, not convertible into shares",
        "Loan stock of a company, convertible into its shares",
        "Preference shares in an unquoted company"
      ],
      answer: [0, 2],
      wrong: { 1: "Shares are chargeable assets.", 3: "Convertible loan stock is not a qualifying corporate bond, so it is chargeable.", 4: "Preference shares are shares, so chargeable." },
      why: "Gilts such as Treasury stock, and qualifying corporate bonds (sterling, not convertible), are exempt for individuals.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4d-02", o: "c4d", type: "num", marks: 2, diff: 2,
      stem: "Evangeline Moss made the disposals below in 2025/26. What are her chargeable gains for 2025/26, before the annual exempt amount? Give your answer to the nearest £.",
      table: {
        caption: "Evangeline Moss: disposals in 2025/26",
        head: ["Asset", "Gain or (loss)"],
        rows: [
          ["Treasury stock", "£4,200"],
          ["Qualifying corporate bonds", "(£1,900)"],
          ["Ordinary shares in a listed company", "£13,700"],
          ["Convertible loan stock", "(£2,600)"]
        ]
      },
      answer: { value: 11100, dp: 0, unit: "£" },
      steps: [
        "Exempt: Treasury stock (gain ignored) and qualifying corporate bonds (loss not allowable).",
        "Chargeable: ordinary shares £13,700 and convertible loan stock £(2,600).",
        "Chargeable gains = £13,700 - £2,600 = £11,100."
      ],
      why: "Convertible loan stock is not a qualifying corporate bond, so its loss is allowable; gilts and QCBs are outside capital gains tax.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4d-03", o: "c4d", type: "mc", marks: 2, diff: 1,
      stem: "Rollo Penwarden sold qualifying corporate bonds in 2025/26 at a loss of £5,000. He also made a gain of £14,000 on shares. What are his taxable gains for 2025/26?",
      options: ["£6,000", "£9,000", "£11,000", "£14,000"],
      answer: 2,
      wrong: { 0: "This sets the bond loss against the gain; qualifying corporate bonds are exempt, so the loss is not allowable.", 1: "This sets off the bond loss and leaves out the annual exempt amount.", 3: "This leaves out the annual exempt amount." },
      why: "The loss on qualifying corporate bonds is not allowable. Taxable gains = £14,000 - £3,000 = £11,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4d-04", o: "c4d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about an individual who holds gilts. (1) A gain on selling the gilts is exempt from capital gains tax. (2) A loss on selling the gilts can be set against gains on shares in the same tax year. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: a loss on an exempt asset is not allowable; statement 1 is right.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: gilts are exempt." },
      why: "Gilts are exempt for individuals, so gains are not taxed and losses are not allowable.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4d-05", o: "c4d", type: "match", marks: 2, diff: 2,
      stem: "For an individual, is a gain on each of the following exempt from capital gains tax or chargeable?",
      rows: [
        "UK government Treasury stock",
        "Sterling loan stock of a company, not convertible into shares",
        "Company loan stock convertible into ordinary shares",
        "Preference shares in a listed company"
      ],
      cols: ["Exempt", "Chargeable"],
      answer: [0, 0, 1, 1],
      why: "Gilts and qualifying corporate bonds are exempt. Loan stock convertible into shares is not a qualifying corporate bond, and all shares are chargeable.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4d-06", o: "c4d", type: "mc", marks: 2, diff: 1,
      stem: "A qualifying corporate bond is a company loan stock that represents a normal commercial loan, is in sterling and is ________. Which words correctly complete this sentence?",
      options: [
        "listed on a stock exchange",
        "not convertible into shares",
        "issued by a trading company",
        "held for at least two years"
      ],
      answer: 1,
      wrong: { 0: "Listing is not a condition.", 2: "The issuer need not be a trading company.", 3: "There is no holding period." },
      why: "Sterling loan stock that is a normal commercial loan and cannot be converted into shares is a qualifying corporate bond, exempt for individuals.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4d-07", o: "c4d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements about gilt-edged securities held by an individual is NOT correct?",
      options: [
        "Gains on selling them are exempt",
        "Losses on selling them are not allowable",
        "The interest on them is taxed as savings income",
        "The interest on them is exempt from income tax"
      ],
      answer: 3,
      wrong: { 0: "This is correct: gilts are exempt from capital gains tax.", 1: "This is correct: losses on exempt assets are not allowable.", 2: "This is correct: gilt interest is savings income." },
      why: "Only the capital gain or loss on gilts is exempt; the interest received is taxable savings income.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4d-08", o: "c4d", type: "num", marks: 2, diff: 2,
      stem: "In 2025/26 Bartholomew Jory sold Treasury stock at a loss of £3,200, qualifying corporate bonds at a gain of £2,700, a let flat at a gain of £16,400 and quoted shares at a loss of £2,900. What are his taxable gains for 2025/26? Give your answer to the nearest £.",
      answer: { value: 10500, dp: 0, unit: "£" },
      steps: [
        "Ignore the Treasury stock and the qualifying corporate bonds: both exempt.",
        "Net chargeable gains = £16,400 - £2,900 = £13,500.",
        "Less annual exempt amount £3,000: taxable gains £10,500."
      ],
      why: "Only the flat and the shares are chargeable; the exempt securities' gain and loss are both ignored.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4d-09", o: "c4d", type: "mc", marks: 2, diff: 2,
      stem: "Celestine Achterhof holds £50,000 of Treasury stock, on which she receives interest, and sold some of it in 2025/26 at a gain. How is she taxed on the stock?",
      options: [
        "Interest and gain both exempt",
        "Interest taxed as savings income; gain exempt",
        "Interest exempt; gain chargeable",
        "Interest and gain both chargeable to capital gains tax"
      ],
      answer: 1,
      wrong: { 0: "Gilt interest is taxable income; only the gain is exempt.", 2: "This reverses the rules.", 3: "Interest is income, never a capital gain, and the gain is exempt." },
      why: "Gilts are exempt from capital gains tax, but the interest on them is savings income for income tax.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4d-10", o: "c4d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about qualifying corporate bonds held by an individual true or false?",
      rows: [
        "Loan stock denominated in euros can be a qualifying corporate bond",
        "A loss on a qualifying corporate bond is not allowable",
        "Loan stock that can be converted into shares is not a qualifying corporate bond",
        "A gain on a qualifying corporate bond is taxed at 18% or 24%"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "A qualifying corporate bond must be in sterling and not convertible; its gains are exempt and its losses not allowable.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4d-11", o: "c4d", type: "mc", marks: 2, diff: 2,
      stem: "Cosmo Pellow wants to realise a loss in 2025/26 to set against a gain of £20,000 on a let property. Which of his investments, each standing at a loss, would give him an allowable loss if sold?",
      options: [
        "Treasury stock",
        "Sterling non-convertible company loan stock",
        "Shares held in a stocks and shares ISA",
        "Ordinary shares in an unquoted company held directly"
      ],
      answer: 3,
      wrong: { 0: "Gilts are exempt, so a loss on them is not allowable.", 1: "This is a qualifying corporate bond, exempt, so its loss is not allowable.", 2: "ISA investments are exempt, so their losses are not allowable." },
      why: "Only a loss on a chargeable asset is allowable; shares held directly, outside an ISA, are chargeable.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4d-12", o: "c4d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following would be chargeable assets for an individual?",
      options: [
        "Treasury stock",
        "Company loan stock that can be exchanged for shares",
        "Sterling company loan stock that cannot be converted",
        "Ordinary shares received in a share-for-share takeover",
        "Shares held within a stocks and shares ISA"
      ],
      answer: [1, 3],
      wrong: { 0: "Gilts are exempt.", 2: "This is a qualifying corporate bond, exempt.", 4: "ISA investments are exempt." },
      why: "Convertible loan stock is not a qualifying corporate bond, and shares held directly are chargeable, however they were acquired.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-c4-01", area: "c", o: ["c4a", "c4b", "c4c", "c4d"],
      scenario: "Mirabel Kwiatkowski's dealings in the ordinary shares of Quorvex plc, a listed company, are set out below. She has made no other dealings in these shares. On 1 February 2026 she gave 1,000 Quorvex shares to her niece, when they were quoted at 540p - 548p. In 2025/26 she also sold Treasury stock at a gain of £2,300.",
      table: {
        caption: "Mirabel Kwiatkowski: shares in Quorvex plc",
        head: ["Date", "Event"],
        rows: [
          ["1 June 2014", "Bought 4,000 shares for £10,000"],
          ["1 March 2018", "1 for 4 bonus issue"],
          ["1 September 2021", "1 for 5 rights issue at £3.00 a share, taken up in full"],
          ["10 November 2025", "Sold 3,000 shares for £5.20 each"],
          ["25 November 2025", "Bought 600 shares for £5.00 each"]
        ]
      },
      items: [
        {
          id: "mtq-c4-01-1", type: "mc", marks: 2, diff: 2,
          stem: "What does Mirabel's share pool hold immediately before the sale on 10 November 2025?",
          options: [
            "6,000 shares costing £10,000",
            "4,800 shares costing £12,400",
            "5,000 shares costing £10,000",
            "6,000 shares costing £13,000"
          ],
          answer: 3,
          wrong: { 0: "This leaves out the £3,000 paid for the rights shares.", 1: "This leaves out the bonus shares, which also reduces the rights entitlement.", 2: "This leaves out the rights issue entirely." },
          why: "4,000 + 1,000 bonus shares at nil cost = 5,000; rights 1,000 at £3.00 = £3,000. Pool: 6,000 shares costing £13,000.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c4-01-2", type: "mc", marks: 2, diff: 2,
          stem: "Which acquisitions are matched with the 3,000 shares sold on 10 November 2025?",
          options: [
            "3,000 shares from the share pool",
            "600 shares bought on 25 November 2025, then 2,400 from the share pool",
            "2,400 shares from the share pool, then 600 bought on 25 November 2025",
            "The 4,000 shares bought in 2014, first in first out"
          ],
          answer: 1,
          wrong: { 0: "Shares bought in the 30 days after the sale are matched before the pool.", 2: "The 30-day acquisitions are matched before the pool, not after.", 3: "First in, first out is not used; the pool works at average cost." },
          why: "Shares bought within 30 days after a disposal are matched before the share pool.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c4-01-3", type: "num", marks: 2, diff: 3,
          stem: "For this task only, assume Mirabel's share pool held 7,500 shares costing £15,000 immediately before the sale. What is her total chargeable gain on the sale of 10 November 2025? Give your answer to the nearest £.",
          answer: { value: 7800, dp: 0, unit: "£" },
          steps: [
            "600 shares matched with 25 November: proceeds 600 x £5.20 = £3,120 less cost £3,000 = £120.",
            "2,400 shares from the pool: proceeds £12,480 less cost £15,000 x 2,400/7,500 = £4,800: £7,680.",
            "Total gain = £120 + £7,680 = £7,800."
          ],
          why: "The 30-day match comes first; the rest of the sale is taken from the pool at average cost.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c4-01-4", type: "num", marks: 2, diff: 1,
          stem: "What are the deemed proceeds of the gift of 1,000 shares to Mirabel's niece? Give your answer to the nearest £.",
          answer: { value: 5440, dp: 0, unit: "£" },
          steps: [
            "Value per share = 540p + 1/2 x (548p - 540p) = 544p.",
            "Deemed proceeds = 1,000 x £5.44 = £5,440."
          ],
          why: "A gift of quoted shares is valued at the lower quoted price plus half the difference between the two prices.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c4-01-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Mirabel's position true or false?",
          rows: [
            "The gain on the Treasury stock is exempt",
            "The gift to her niece is at no gain, no loss",
            "The bonus shares were added to her pool at nil cost",
            "Shares bought 40 days after the sale would have been matched with it"
          ],
          cols: ["True", "False"],
          answer: [0, 1, 0, 1],
          why: "Gilts are exempt and bonus shares cost nothing. A gift to a niece is at market value; only spouses get no gain, no loss. The 30-day rule covers only the 30 days after a sale.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-c4-02",
      area: "c",
      o: ["c4a", "c4b", "c4c", "c2c"],
      scenario: "Henrike Dalmayne, a UK resident, is an additional rate taxpayer who manages a portfolio of quoted shares. She is married to Oskar, who has no income and has made no disposals. Her dealings in 2025/26 are below; none of the companies is her personal company, and she has made no earlier claims for any relief. Ashvale plc: on 1 March 2012 she bought 6,000 shares for £18,000. On 1 June 2016 Ashvale plc made a 1 for 2 bonus issue. On 10 June 2019 she bought 2,000 shares for £9,000. On 20 August 2025 she sold 5,000 shares for £30,000, and on 5 September 2025 she bought 1,000 shares for £5,600. Belvane plc: on 1 December 2025 she gave 4,000 shares to her son. On that day Belvane plc's shares were quoted at 316p to 324p, and the average of the day's recorded bargains was 321p. Corrin plc: she had owned 10,000 shares, bought in 2015 for £20,000. On 14 January 2026 Dexter plc took over Corrin plc, giving for each Corrin share two Dexter plc ordinary shares, each worth £3 just after the takeover, and £1.50 in cash. Fossway plc: on 2 March 2026 she gave 3,000 shares, which had cost her £7,500, to Oskar; he plans to sell them in 2026/27, using his own annual exempt amount and basic rate band. Henrike has capital losses brought forward of £2,000. She is thinking of selling her Dexter plc shares in 2026/27 and asks how their cost will be found.",
      items: [
        {
          id: "mtq-c4-02-1",
          type: "num",
          marks: 2,
          diff: 3,
          stem: "What is Henrike's total chargeable gain on the sale of the 5,000 Ashvale plc shares on 20 August 2025? Give your answer to the nearest £.",
          answer: { value: 14582, dp: 0, unit: "£" },
          steps: [
            "Match first with the 1,000 shares bought in the next 30 days (5 September 2025): proceeds £30,000 x 1,000 ÷ 5,000 = £6,000, less cost £5,600 = £400.",
            "Pool: 6,000 + 3,000 bonus + 2,000 = 11,000 shares, cost £18,000 + £9,000 = £27,000.",
            "4,000 shares from the pool: cost £27,000 x 4,000 ÷ 11,000 = £9,818; proceeds £24,000; gain £14,182.",
            "Total = £400 + £14,182 = £14,582."
          ],
          why: "Shares sold are matched with shares bought on the same day, then in the next 30 days, then with the pool; bonus shares join the pool at nil cost.",
          rev: []
        },
        {
          id: "mtq-c4-02-2",
          type: "mc",
          marks: 2,
          diff: 2,
          stem: "What are the deemed disposal proceeds of Henrike's gift of Belvane plc shares?",
          options: ["£12,640", "£12,720", "£12,800", "£12,840"],
          answer: 2,
          wrong: {
            "0": "This uses the lower quoted price of 316p; the rule takes the mid-point.",
            "1": "This adds a quarter of the difference to the lower price, an old rule; the mid-point is used.",
            "3": "This uses the average of the day's bargains, 321p; for capital gains tax the value is the mid-point of the two quoted prices."
          },
          why: "A gift is a disposal at market value; quoted shares are valued at the mid-point of the two quoted prices: 316p + 1/2 x 8p = 320p x 4,000 = £12,800.",
          rev: []
        },
        {
          id: "mtq-c4-02-3",
          type: "num",
          marks: 2,
          diff: 3,
          stem: "What is Henrike's chargeable gain arising on 14 January 2026 from the takeover of Corrin plc? Give your answer to the nearest £.",
          answer: { value: 11000, dp: 0, unit: "£" },
          steps: [
            "Consideration: shares 10,000 x 2 x £3 = £60,000; cash 10,000 x £1.50 = £15,000; total £75,000.",
            "Only the cash is a disposal now (it is more than 5% of the total, so not small).",
            "Cost of the cash part = £20,000 x £15,000 ÷ £75,000 = £4,000.",
            "Gain = £15,000 - £4,000 = £11,000."
          ],
          why: "In a takeover the new shares stand in the shoes of the old; the cash is a part disposal, with the cost shared between cash and shares by market value.",
          rev: []
        },
        {
          id: "mtq-c4-02-4",
          type: "mc",
          marks: 2,
          diff: 2,
          stem: "What will be the cost of Henrike's Dexter plc shares when she sells them in 2026/27?",
          options: ["£16,000", "£20,000", "£60,000", "£4,000"],
          answer: 0,
          wrong: {
            "1": "Part of the original £20,000 was used against the cash received in the takeover.",
            "2": "£60,000 is the market value of the Dexter shares; in a takeover they take over the old shares' cost, not their value.",
            "3": "£4,000 is the part of the cost used against the cash; the Dexter shares take the rest."
          },
          why: "The Dexter shares take the Corrin shares' cost less the part used against the cash: £20,000 - £4,000 = £16,000 (£20,000 x £60,000 ÷ £75,000).",
          rev: []
        },
        {
          id: "mtq-c4-02-5",
          type: "match",
          marks: 2,
          diff: 2,
          stem: "Are the following statements about the gift of Fossway plc shares to Oskar true or false?",
          rows: [
            "Henrike makes a gain on the gift, worked out at market value",
            "Oskar takes over Henrike's cost of £7,500",
            "Oskar's later sale can use his own annual exempt amount",
            "Henrike's capital losses of £2,000 pass to Oskar with the shares"
          ],
          cols: ["True", "False"],
          answer: [1, 0, 0, 1],
          why: "Transfers between spouses living together are at no gain, no loss, so Oskar takes Henrike's cost and his own exempt amount and band cover his later gain. Losses cannot be transferred between spouses.",
          rev: []
        }
      ],
      rev: []
    }
  ],
  cr: []
};
