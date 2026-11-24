// ACCA TX-UK part E3: Company chargeable gains. Original content (see acca/tools/FORMAT.md); Finance Act 2025, financial
// year 2025 (1 April 2025 to 31 March 2026). Indexation factors in items are given, as in the exam, and run to December
// 2017 at the latest.
(window.ACCA_TX_DATA = window.ACCA_TX_DATA || {}).e3 = {
  lessons: {
    e3a: {
      cap: "Company gains",
      tldr: "A company's gain is proceeds less costs and indexation to December 2017; it is taxed in total profits, with no annual exempt amount.",
      icon: "growth",
      points: [
        { h: "The computation", t: "Proceeds less **costs of disposal**, less the **cost** of the asset (with costs of buying it) and any **enhancement** spending, gives the unindexed gain." },
        { h: "Indexation allowance", t: "Each cost is multiplied by the **indexation factor** (given, to three decimal places) from the month it was spent to the month of disposal, or to **December 2017** if earlier. No indexation for spending after December 2017." },
        { h: "No losses from indexation", t: "Indexation allowance can **reduce a gain to nil** but can never create or increase a capital loss." },
        { h: "Taxed in total profits", t: "Net chargeable gains are part of a company's **total profits** and are taxed at corporation tax rates. A company has **no annual exempt amount**." },
        { h: "Capital losses", t: "Set against **chargeable gains** of the same period, then carried forward against later gains. They cannot be carried back or set against income." },
        { h: "Part disposals", t: "When part of an asset is sold, the cost of the part is **cost x A ÷ (A + B)**: A the proceeds of the part sold, B the value of the part kept." }
      ],
      visual: {
        kind: "flow", title: "A company's chargeable gain",
        steps: [
          { h: "Net proceeds", t: "Sale price less selling costs" },
          { h: "Less cost", t: "Purchase price, buying costs and enhancement" },
          { h: "Unindexed gain", t: "What indexation is set against" },
          { h: "Less indexation", t: "Each cost x its factor, to December 2017 at most" },
          { h: "Chargeable gain", t: "Never turned into a loss by indexation" }
        ]
      },
      terms: [
        { t: "Indexation allowance", d: "A deduction for a company of each cost of an asset multiplied by an indexation factor, for inflation up to December 2017." },
        { t: "Indexation factor", d: "The rise in the retail prices index from the month of a cost to the month of disposal or December 2017, given to three decimal places." },
        { t: "Enhancement expenditure", d: "Capital spending that adds to an asset's value and is still reflected in its state when it is sold." },
        { t: "Capital loss", d: "A loss on the disposal of a chargeable asset, which a company sets only against chargeable gains." }
      ],
      example: {
        scenario: "Abrevan Ltd sells a warehouse on 15 October 2025 for £640,000, paying selling costs of £10,000. It bought the warehouse in May 2009 for £260,000 and built an extension in March 2014 for £60,000. Indexation factors to December 2017: May 2009 0.282; March 2014 0.098.",
        steps: [
          "Net proceeds = £640,000 − £10,000 = £630,000.",
          "Less cost £260,000 and enhancement £60,000: unindexed gain = £310,000.",
          "Indexation on the cost: £260,000 x 0.282 = £73,320.",
          "Indexation on the extension: £60,000 x 0.098 = £5,880.",
          "Chargeable gain = £310,000 − £73,320 − £5,880 = £230,800."
        ],
        answer: "A chargeable gain of £230,800, included in total profits for the year ended 31 March 2026."
      },
      traps: [
        { wrong: "Index to the date of sale in 2025.", right: "Indexation for companies stopped at December 2017." },
        { wrong: "Deduct the annual exempt amount.", right: "Companies have no annual exempt amount." },
        { wrong: "Indexation can turn a small gain into a loss.", right: "It can only reduce a gain to nil." },
        { wrong: "Index the enhancement from the purchase date.", right: "Each cost is indexed from the month it was spent." },
        { wrong: "Set a capital loss against trading profit.", right: "Capital losses relieve chargeable gains only." }
      ],
      check: {
        q: "A company sells an asset it bought in 2010. Up to when is indexation allowance worked out?",
        options: ["The date of sale", "December 2017", "April 1998"],
        answer: 1,
        why: "Indexation allowance for companies was frozen at December 2017, so factors run from the month of each cost to December 2017."
      }
    },
    e3b: {
      cap: "Matching shares",
      tldr: "A company's share sale is matched with same-day buys, then buys of the previous nine days, then the indexed share pool.",
      icon: "layers",
      points: [
        { h: "The matching order", t: "Shares sold are matched with shares bought: first on the **same day**, then in the **previous nine days** (earliest first), then from the **share pool**." },
        { h: "No later purchases", t: "For a company, shares bought **after** the sale are never matched with it (the 30-day rule is for individuals)." },
        { h: "Nine-day shares", t: "Shares bought in the nine days before the sale get **no indexation**: the gain is proceeds less their cost." },
        { h: "The share pool", t: "Keeps three columns: **number** of shares, **cost** and **indexed cost**. Each purchase adds its number and cost." },
        { h: "Indexing the pool", t: "Before each purchase or sale up to December 2017, the indexed cost is increased by the indexation factor since the last event. From December 2017 nothing more is added." },
        { h: "A sale from the pool", t: "Take the same fraction of cost and indexed cost as of the shares. Indexation allowance = **indexed cost less cost** of the shares sold, limited so no loss arises." }
      ],
      visual: {
        kind: "flow", title: "Matching a company's sale of shares",
        steps: [
          { h: "Same day", t: "Shares bought on the day of the sale" },
          { h: "Previous nine days", t: "Earliest first; no indexation" },
          { h: "Share pool", t: "Cost and indexed cost shared by number" },
          { h: "Gain", t: "Proceeds less cost less indexation, per match" }
        ]
      },
      terms: [
        { t: "Matching rules", d: "The order in which shares sold are identified with shares bought, to find the cost of the shares sold." },
        { t: "Share pool", d: "A record of a company's holding of one class of shares, showing the number, the cost and the indexed cost." },
        { t: "Indexed cost", d: "The cost of the pool increased by indexation up to December 2017, used to work out indexation allowance on a sale." }
      ],
      example: {
        scenario: "Belvarin Ltd holds shares in Corvanta plc. Its share pool, indexed to December 2017, is 12,000 shares with a cost of £36,000 and an indexed cost of £45,600. On 3 November 2025 it bought 1,000 more for £9,500, and on 10 November 2025 it sold 4,000 for £40,000.",
        steps: [
          "First match: the 1,000 bought on 3 November, within the previous nine days. Proceeds £10,000 less cost £9,500: gain £500, no indexation.",
          "Then 3,000 from the pool, which still holds 12,000 shares. Proceeds £30,000.",
          "Cost: £36,000 x 3,000/12,000 = £9,000. Indexed cost: £45,600 x 3,000/12,000 = £11,400.",
          "Indexation = £11,400 − £9,000 = £2,400. Gain = £30,000 − £9,000 − £2,400 = £18,600.",
          "Total gain = £500 + £18,600 = £19,100; the pool keeps 9,000 shares, cost £27,000, indexed cost £34,200."
        ],
        answer: "A chargeable gain of £19,100."
      },
      traps: [
        { wrong: "Match shares bought in the next 30 days.", right: "That rule is for individuals; companies look back nine days." },
        { wrong: "Index the nine-day purchase.", right: "Shares bought in the nine days before a sale get no indexation." },
        { wrong: "Keep indexing the pool to 2025.", right: "The pool's indexed cost stops rising at December 2017." },
        { wrong: "Indexation on the pool can create a loss.", right: "As for any asset, it can only reduce the gain to nil." }
      ],
      check: {
        q: "A company sells shares. Which shares are matched with the sale first?",
        options: ["Shares in the share pool", "Shares bought on the same day", "Shares bought in the previous nine days"],
        answer: 1,
        why: "For a company, shares bought on the same day are matched first, then those of the previous nine days, then the share pool."
      }
    },
    e3c: {
      cap: "Share reorganisations",
      tldr: "Bonus and rights shares join the original holding; a share-for-share takeover passes on the cost, with gains only on any cash.",
      icon: "cycle",
      points: [
        { h: "Bonus issue", t: "Free shares join the original holding (or pool) as if bought with it. The **number** rises; the cost and indexed cost do **not** change." },
        { h: "Rights issue", t: "Shares paid for join the holding. The amount paid is added to **cost**; for indexation it counts from the date it was **paid**, up to December 2017." },
        { h: "Share-for-share takeover", t: "Exchanging shares for new shares in the buyer is **not a disposal**. The new shares take over the original cost and indexed cost." },
        { h: "Conditions", t: "The buyer must end up with **more than 25%** of the target, or make a general offer that would give it control, and the deal must be for **genuine commercial reasons**." },
        { h: "Cash as well as shares", t: "Cash received is a **part disposal**. Cost and indexed cost are shared between the cash and the new shares in proportion to their **market values**." },
        { h: "Reorganisations", t: "When one class of shares becomes several, the original cost is shared between the new classes by their **market values**; no disposal arises." }
      ],
      visual: {
        kind: "compare", title: "What happens to the holding",
        cols: ["Event", "Number of shares", "Cost"],
        rows: [
          { h: "Bonus issue", cells: ["Free shares", "Rises", "No change"] },
          { h: "Rights issue", cells: ["Shares paid for", "Rises", "Rises by amount paid"] },
          { h: "Takeover for shares", cells: ["New shares replace old", "New holding", "Carried over; no gain"] },
          { h: "Takeover with cash", cells: ["Shares and cash", "New holding", "Shared by market value; gain on cash"] }
        ]
      },
      terms: [
        { t: "Bonus issue", d: "Free shares given to shareholders in proportion to the shares they already hold." },
        { t: "Rights issue", d: "An offer to shareholders to buy new shares, usually below market price, in proportion to their holdings." },
        { t: "Share-for-share exchange", d: "A takeover in which shareholders receive shares in the buying company for their shares, treated as no disposal." },
        { t: "Reorganisation", d: "A change in a company's share capital that gives shareholders new shares in place of, or as well as, their old ones." }
      ],
      example: {
        scenario: "Delmorra Ltd held 20,000 shares in Esqueth plc: cost £40,000, indexed cost £52,000. In September 2025 Falvorin plc took over Esqueth plc, giving for each share two Falvorin shares worth £3 each and £1.50 in cash.",
        steps: [
          "Consideration: shares 40,000 x £3 = £120,000; cash 20,000 x £1.50 = £30,000; total £150,000.",
          "Cost for the cash: £40,000 x 30,000/150,000 = £8,000. Indexed cost: £52,000 x 30,000/150,000 = £10,400.",
          "Gain on the cash = £30,000 − £8,000 − (£10,400 − £8,000) = £19,600.",
          "The Falvorin shares take the rest: cost £32,000, indexed cost £41,600, with no gain now."
        ],
        answer: "A chargeable gain of £19,600 on the cash; the new shares carry a cost of £32,000."
      },
      traps: [
        { wrong: "A bonus issue adds cost.", right: "Bonus shares are free: only the number of shares rises." },
        { wrong: "A takeover for shares is a disposal.", right: "If the conditions are met, the new shares simply stand in the old shares' place." },
        { wrong: "Share the cost by number of shares.", right: "On a takeover with cash or a reorganisation, share it by market value." },
        { wrong: "Index rights shares from the original purchase.", right: "Indexation on rights shares runs from when they were paid for." }
      ],
      check: {
        q: "A company receives bonus shares. What happens to the cost of its holding?",
        options: ["It rises by the shares' market value", "It does not change", "It falls in proportion"],
        answer: 1,
        why: "Bonus shares are free, so the number of shares rises but the cost and indexed cost stay the same."
      }
    },
    e3d: {
      cap: "Rollover relief",
      tldr: "When a company reinvests the proceeds of a business asset in another, the gain is rolled into the new asset's cost or deferred.",
      icon: "arrows",
      points: [
        { h: "Qualifying assets", t: "Land and buildings and **fixed plant and machinery** used in the trade. For companies, **goodwill does not** qualify." },
        { h: "The time window", t: "The new asset must be bought in the period from **12 months before** to **36 months after** the disposal, and used in the trade." },
        { h: "Full reinvestment", t: "If all the proceeds are reinvested, the whole indexed gain is **rolled over**: it is deducted from the cost of the new asset." },
        { h: "Partial reinvestment", t: "The gain chargeable now is the **lower** of the gain and the **proceeds not reinvested**. The rest is rolled over." },
        { h: "Depreciating assets", t: "If the new asset has a life of **60 years or less** (such as fixed plant), the gain is not deducted from its cost but **deferred**." },
        { h: "When a deferred gain is taxed", t: "At the earliest of: the new asset's **sale**; it ceasing to be used in the trade; **10 years** after it was bought." },
        { h: "The claim", t: "Within **4 years** of the end of the later of the accounting periods of the disposal and the purchase." }
      ],
      visual: {
        kind: "flow", title: "Rollover relief for a company",
        steps: [
          { h: "Sell a business asset", t: "Work out the indexed gain" },
          { h: "Reinvest in time", t: "12 months before to 36 months after" },
          { h: "Proceeds not reinvested", t: "Chargeable now, up to the gain" },
          { h: "Rest of the gain", t: "Off the new cost, or deferred if a depreciating asset" }
        ]
      },
      terms: [
        { t: "Rollover relief", d: "A relief that postpones the gain on a business asset by deducting it from the cost of a replacement business asset." },
        { t: "Depreciating asset", d: "An asset with a predictable life of 60 years or less, such as fixed plant or a short lease." },
        { t: "Deferred gain", d: "A gain held over on reinvestment in a depreciating asset and charged later, at the latest 10 years after the purchase." },
        { t: "Base cost", d: "The cost used in working out a gain on a later disposal of an asset, after any rollover relief." }
      ],
      example: {
        scenario: "Gravetta Ltd sells its factory on 1 September 2025 for £800,000, making an indexed gain of £290,000. On 1 February 2026 it buys a new factory for £720,000, used in its trade.",
        steps: [
          "The new factory is bought within 36 months after the sale, and both are used in the trade.",
          "Proceeds not reinvested = £800,000 − £720,000 = £80,000, less than the gain.",
          "Gain chargeable now = £80,000, in total profits for the year ended 31 March 2026.",
          "Gain rolled over = £290,000 − £80,000 = £210,000.",
          "Base cost of the new factory = £720,000 − £210,000 = £510,000."
        ],
        answer: "£80,000 is taxed now; £210,000 is rolled over, giving the new factory a base cost of £510,000."
      },
      traps: [
        { wrong: "Goodwill qualifies for a company.", right: "Companies' goodwill is outside the gains rules, so it gives no rollover relief." },
        { wrong: "Tax the gain on the cost not reinvested.", right: "What is chargeable is the proceeds not reinvested, not the cost." },
        { wrong: "Deduct the gain from the cost of fixed plant.", right: "Fixed plant is a depreciating asset: the gain is deferred instead." },
        { wrong: "The new asset must be bought after the sale.", right: "It can be bought up to 12 months before." }
      ],
      check: {
        q: "A company sells its factory and buys another for more than the sale proceeds. What is chargeable now?",
        options: ["The whole gain", "Nothing", "Half the gain"],
        answer: 1,
        why: "All the proceeds are reinvested, so the whole gain is rolled over and deducted from the cost of the new factory."
      }
    }
  },
  questions: [
    {
      id: "e3a-01", o: "e3a", type: "num", marks: 2, diff: 1,
      stem: "Holvanne Ltd sold a warehouse on 20 November 2025 for £520,000, paying legal fees of £8,000 on the sale. It bought the warehouse in June 2008 for £200,000. The indexation factor from June 2008 to December 2017 is 0.278. What is its chargeable gain? Give your answer to the nearest £.",
      answer: { value: 256400, dp: 0, unit: "£" },
      steps: [
        "Net proceeds = £520,000 − £8,000 = £512,000.",
        "Unindexed gain = £512,000 − £200,000 = £312,000.",
        "Indexation = £200,000 x 0.278 = £55,600.",
        "Gain = £312,000 − £55,600 = £256,400."
      ],
      why: "A company deducts selling costs, the cost and indexation allowance worked on the cost to December 2017.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-02", o: "e3a", type: "mc", marks: 2, diff: 2,
      stem: "Istrella Ltd sold an office for £150,000 in January 2026. It bought the office for £140,000 in 2009, when the indexation factor to December 2017 was 0.310. What is its chargeable gain or allowable loss?",
      options: ["A loss of £33,400", "A gain of £10,000", "A loss of £43,400", "Nil"],
      answer: 3,
      wrong: {
        0: "Indexation allowance cannot turn a gain into a loss.",
        1: "Indexation allowance is due; it reduces the gain.",
        2: "This deducts the indexation from nothing; it can only reduce a gain."
      },
      why: "The unindexed gain is £10,000 and indexation would be £43,400, but indexation can only reduce a gain to nil, so the result is neither gain nor loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-03", o: "e3a", type: "num", marks: 2, diff: 2,
      stem: "Jovarne Ltd sold a building for £900,000 in January 2026. It had bought it in March 2005 for £300,000 and built an extension in August 2012 for £80,000. Indexation factors to December 2017: March 2005 0.412; August 2012 0.158. What is its chargeable gain? Give your answer to the nearest £.",
      answer: { value: 383760, dp: 0, unit: "£" },
      steps: [
        "Unindexed gain = £900,000 − £300,000 − £80,000 = £520,000.",
        "Indexation: £300,000 x 0.412 = £123,600; £80,000 x 0.158 = £12,640; total £136,240.",
        "Gain = £520,000 − £136,240 = £383,760."
      ],
      why: "Each item of cost is indexed from the month it was spent to December 2017, so the extension has its own, smaller factor.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-04", o: "e3a", type: "mc", marks: 2, diff: 2,
      stem: "Kelvantra Ltd bought a plot of land in March 2019 for £190,000 and sold it in December 2025 for £260,000. A trainee has suggested an indexation factor of 0.085 for the period of ownership. What is Kelvantra Ltd's chargeable gain?",
      options: ["£53,850", "£67,000", "£70,000", "£86,150"],
      answer: 2,
      wrong: {
        0: "This deducts indexation, but none is given for costs after December 2017.",
        1: "This deducts an annual exempt amount; companies have none.",
        3: "This adds indexation to the gain; it can only reduce a gain, and none is due."
      },
      why: "Indexation for companies stopped at December 2017, so land bought in 2019 gets none: £260,000 − £190,000 = £70,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-05", o: "e3a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following statements about a company's capital losses are correct?",
      options: [
        "They are set against chargeable gains of the same period",
        "They can be carried back against gains of the previous 12 months",
        "Any excess is carried forward against later chargeable gains",
        "They can be set against trading profit of the same period",
        "They can be set against property income"
      ],
      answer: [0, 2],
      wrong: {
        1: "Capital losses cannot be carried back.",
        3: "Capital losses are set only against chargeable gains.",
        4: "Capital losses cannot reduce income of any kind."
      },
      why: "A company's capital loss reduces its chargeable gains of the same period, and any excess is carried forward against later gains.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-06", o: "e3a", type: "num", marks: 2, diff: 1,
      stem: "Lorvessa Ltd has a capital loss brought forward of £25,000. In the year ended 31 March 2026 it made a chargeable gain of £40,000 and a capital loss of £6,000. What net chargeable gains are included in its total profits for the year? Give your answer to the nearest £.",
      answer: { value: 9000, dp: 0, unit: "£" },
      steps: [
        "Current-year loss first: £40,000 − £6,000 = £34,000.",
        "Then the loss brought forward: £34,000 − £25,000 = £9,000."
      ],
      why: "Capital losses of the period are set against its gains, then capital losses brought forward; the net gain joins total profits.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-07", o: "e3a", type: "num", marks: 2, diff: 3,
      stem: "Mirvella Ltd bought land in July 2010 for £180,000. In February 2026 it sold part of the land for £150,000; the part it kept was then worth £300,000. The indexation factor from July 2010 to December 2017 is 0.245. What is its chargeable gain? Give your answer to the nearest £.",
      answer: { value: 75300, dp: 0, unit: "£" },
      steps: [
        "Cost of the part sold = £180,000 x 150,000 ÷ (150,000 + 300,000) = £60,000.",
        "Indexation = £60,000 x 0.245 = £14,700.",
        "Gain = £150,000 − £60,000 − £14,700 = £75,300."
      ],
      why: "On a part disposal the cost is shared by A ÷ (A + B), the value of the part sold over the value of the whole; indexation is worked on that share of cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-08", o: "e3a", type: "mc", marks: 2, diff: 1,
      stem: "For a company, indexation allowance on the cost of an asset is worked out up to ________, or the date of disposal if earlier. Which words correctly complete this sentence?",
      options: [
        "April 1998",
        "the start of the accounting period",
        "March 2018",
        "December 2017"
      ],
      answer: 3,
      wrong: {
        0: "April 1998 is when indexation stopped for individuals, not companies.",
        1: "Indexation runs to a fixed month, not the start of the period.",
        2: "The freeze took effect from December 2017, not March 2018."
      },
      why: "Indexation allowance for companies was frozen from 1 January 2018, so it runs to December 2017 at the latest.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-09", o: "e3a", type: "num", marks: 2, diff: 2,
      stem: "Nolvantis Ltd bought a building in 2015 for £100,000 and spent £20,000 on an extension in 2019. It sold the building in October 2025 for £210,000, paying selling costs of £4,000. The indexation factor from the 2015 purchase to December 2017 is 0.072. What is its chargeable gain? Give your answer to the nearest £.",
      answer: { value: 78800, dp: 0, unit: "£" },
      steps: [
        "Net proceeds = £210,000 − £4,000 = £206,000.",
        "Unindexed gain = £206,000 − £100,000 − £20,000 = £86,000.",
        "Indexation on the 2015 cost only: £100,000 x 0.072 = £7,200; the 2019 extension gets none.",
        "Gain = £86,000 − £7,200 = £78,800."
      ],
      why: "Spending after December 2017 is deducted as cost but has no indexation allowance.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-10", o: "e3a", type: "match", marks: 2, diff: 1,
      stem: "Is each statement about Ostrevan Ltd's chargeable gains true or false?",
      rows: [
        "It is entitled to an annual exempt amount",
        "Its chargeable gains are taxed at corporation tax rates",
        "Indexation allowance can turn its gain into a loss",
        "Its capital losses can be carried back to the previous period"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 1, 1],
      why: "A company's gains are part of total profits taxed at corporation tax rates, with no annual exempt amount; indexation cannot create a loss and capital losses are only carried forward.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-11", o: "e3a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT deducted in working out a company's chargeable gain?",
      options: [
        "Legal fees paid on selling the asset",
        "Indexation allowance on the cost",
        "Enhancement expenditure reflected in the asset",
        "The annual exempt amount"
      ],
      answer: 3,
      wrong: {
        0: "Incidental costs of disposal reduce the proceeds.",
        1: "Indexation allowance is deducted, up to December 2017.",
        2: "Enhancement expenditure is an allowable cost."
      },
      why: "Companies have no annual exempt amount; costs of disposal, the cost, enhancement and indexation allowance are all deducted.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-12", o: "e3a", type: "num", marks: 2, diff: 2,
      stem: "In the year ended 31 March 2026 Pelvorra Ltd sold two assets. Asset X, bought for £120,000 when the factor to December 2017 was 0.150, was sold for £95,000. Asset Y was sold at a chargeable gain of £60,000. What are its net chargeable gains for the year? Give your answer to the nearest £.",
      answer: { value: 35000, dp: 0, unit: "£" },
      steps: [
        "Asset X: £95,000 − £120,000 = a loss of £25,000; indexation cannot increase a loss.",
        "Net gains = £60,000 − £25,000 = £35,000."
      ],
      why: "A capital loss is set against gains of the same period, and indexation allowance is not available to increase it.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-13", o: "e3a", type: "mc", marks: 2, diff: 1,
      stem: "Consider these statements. 1: A company's indexation allowance is the cost multiplied by the indexation factor, given to three decimal places. 2: Indexation allowance can reduce a company's gain to nil but not below. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: {
        0: "Statement 2 is also true: indexation cannot create a loss.",
        1: "Statement 1 is also true: factors are given to three decimal places.",
        3: "Both statements are true."
      },
      why: "Indexation allowance is each cost multiplied by its factor (three decimal places), and it can only reduce a gain to nil.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-14", o: "e3a", type: "mc", marks: 2, diff: 2,
      stem: "Quorvane Ltd sold its holding of 2% of the shares in an unconnected company for £400,000 in 2025. They cost £250,000, and the indexation factor from the date of purchase to December 2017 is 0.334. What is its chargeable gain?",
      options: ["£66,500", "£83,500", "£99,900", "£150,000"],
      answer: 0,
      wrong: {
        1: "This is the indexation allowance, not the gain.",
        2: "This applies the factor to the gain; it is applied to the cost.",
        3: "This leaves out indexation allowance."
      },
      why: "Unindexed gain £150,000 less indexation of £250,000 x 0.334 = £83,500 gives a gain of £66,500.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-15", o: "e3a", type: "mc", marks: 2, diff: 2,
      stem: "In the year ended 31 March 2026 Restavel Ltd had a tax-adjusted trading profit of £100,000, a capital loss of £30,000 and no other income or gains. What are its total profits for the year?",
      options: ["£70,000", "£100,000", "£130,000", "£0"],
      answer: 1,
      wrong: {
        0: "A capital loss cannot be set against trading profit.",
        2: "A loss is never added to profits.",
        3: "Nothing reduces the trading profit here."
      },
      why: "The capital loss can be set only against chargeable gains, so it is carried forward and total profits are the £100,000 trading profit.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-01", o: "e3b", type: "mc", marks: 2, diff: 1,
      stem: "In what order are a company's disposals of shares matched with its acquisitions of shares of the same class?",
      options: [
        "Same day; previous nine days; the share pool",
        "Same day; next 30 days; the share pool",
        "The share pool; then the earliest purchases first",
        "The latest purchases first, then the share pool"
      ],
      answer: 0,
      wrong: {
        1: "The 30-day rule applies to individuals, not companies.",
        2: "The pool comes last, after same-day and nine-day purchases.",
        3: "There is no last-in, first-out rule for companies."
      },
      why: "For companies, shares sold are matched first with same-day purchases, then purchases in the previous nine days, then the share pool.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-02", o: "e3b", type: "num", marks: 2, diff: 2,
      stem: "Sulvanna Ltd bought shares in Tervolis plc as in the table; it made no other purchases. On 15 October 2025 it sold 6,000 shares for £48,000. What is its chargeable gain? Give your answer to the nearest £.",
      table: { caption: "Sulvanna Ltd: purchases of Tervolis plc shares", head: ["Date", "Shares", "Cost (£)", "Indexation factor to December 2017"], rows: [["January 2008", "10,000", "30,000", "0.295"], ["August 2013", "5,000", "20,000", "0.118"]] },
      answer: { value: 23516, dp: 0, unit: "£" },
      steps: [
        "Pool: 15,000 shares, cost £50,000; indexed cost £30,000 x 1.295 + £20,000 x 1.118 = £38,850 + £22,360 = £61,210.",
        "Shares sold 6,000: cost £50,000 x 6/15 = £20,000; indexed cost £61,210 x 6/15 = £24,484.",
        "Gain = £48,000 − £20,000 − (£24,484 − £20,000) = £23,516."
      ],
      why: "Shares sold from the pool take the same fraction of cost and of indexed cost; the difference between them is the indexation allowance.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-03", o: "e3b", type: "num", marks: 2, diff: 3,
      stem: "Ulvetta Ltd's share pool in Vornessa plc, indexed to December 2017, is 9,000 shares with a cost of £27,000 and an indexed cost of £33,300. On 2 March 2026 it sold 4,000 shares for £36,000. It also bought 500 shares for £4,400 on 24 February 2026 and 1,500 shares for £13,000 on 5 March 2026. What is its total chargeable gain on the sale? Give your answer to the nearest £.",
      answer: { value: 18650, dp: 0, unit: "£" },
      steps: [
        "Match 500 with the purchase of 24 February (previous nine days): £4,500 − £4,400 = £100.",
        "The purchase of 5 March comes after the sale, so it is not matched with it.",
        "Match 3,500 from the pool: proceeds £31,500; cost £27,000 x 3,500/9,000 = £10,500; indexed cost £33,300 x 3,500/9,000 = £12,950.",
        "Pool gain = £31,500 − £10,500 − £2,450 = £18,550.",
        "Total = £100 + £18,550 = £18,650."
      ],
      why: "Shares bought in the nine days before a sale are matched before the pool and get no indexation; a company never matches later purchases; the rest come from the pool with its indexed cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-04", o: "e3b", type: "mc", marks: 2, diff: 2,
      stem: "Wylvanne Ltd sold 2,000 shares in Xelvora plc on 10 December 2025. It bought 1,000 on 10 December 2025, 500 on 3 December 2025 and 800 on 15 December 2025, and has a share pool of 4,000 shares. With which shares is the sale matched?",
      options: [
        "1,000 of 10 December, 500 of 3 December and 500 from the pool",
        "1,000 of 10 December, 800 of 15 December and 200 from the pool",
        "2,000 from the pool",
        "1,000 of 10 December and 1,000 from the pool"
      ],
      answer: 0,
      wrong: {
        1: "Shares bought after the sale are not matched with it by a company.",
        2: "Same-day and nine-day purchases come before the pool.",
        3: "The purchase of 3 December, within nine days, comes before the pool."
      },
      why: "Same-day shares first (1,000), then shares bought in the previous nine days (500 on 3 December), then the pool (500); the purchase of 15 December is later and is not matched.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-05", o: "e3b", type: "match", marks: 2, diff: 1,
      stem: "Is each statement about the matching of Yestrava Ltd's share disposals true or false?",
      rows: [
        "Shares bought in the 30 days after a sale are matched first",
        "Indexation is added to the share pool only up to December 2017",
        "Shares bought on the same day as the sale are matched first",
        "Shares bought in the nine days before a sale are matched before the pool"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 0],
      why: "Companies match same-day purchases, then the previous nine days, then the pool, whose indexed cost stopped rising at December 2017. The 30-day rule is for individuals.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-06", o: "e3b", type: "num", marks: 2, diff: 3,
      stem: "At December 2017 Zorvanne Ltd's share pool in Ambrevix plc was 8,000 shares with a cost of £24,000 and an indexed cost of £29,000. In 2021 it bought 2,000 more shares for £10,000. In November 2025 it sold 5,000 shares for £30,000. What is its chargeable gain? Give your answer to the nearest £.",
      answer: { value: 10500, dp: 0, unit: "£" },
      steps: [
        "The 2021 purchase is added without indexation: pool 10,000 shares, cost £34,000, indexed cost £39,000.",
        "Half the pool is sold: cost £17,000; indexed cost £19,500.",
        "Gain = £30,000 − £17,000 − (£19,500 − £17,000) = £10,500."
      ],
      why: "Purchases after December 2017 are added to both cost and indexed cost at their cost, as no further indexation is given.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-07", o: "e3b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about a company's share pool are correct?",
      options: [
        "It records the number of shares, their cost and their indexed cost",
        "Indexation is added to it for periods after December 2017",
        "The indexation allowance on a sale is the indexed cost less the cost of the shares sold",
        "Indexation allowance on a sale from the pool can create a loss",
        "Shares bought within 30 days after a sale are taken out of the pool"
      ],
      answer: [0, 2],
      wrong: {
        1: "Indexation was frozen at December 2017.",
        3: "Indexation can only reduce a gain to nil.",
        4: "Companies have no 30-day rule; later purchases simply join the pool."
      },
      why: "The pool tracks number, cost and indexed cost; on a sale the same fraction of each is taken, and their difference is the indexation allowance.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-08", o: "e3b", type: "num", marks: 2, diff: 2,
      stem: "Brontavel Ltd's share pool in Calvirra plc is 12,000 shares with a cost of £36,000 and an indexed cost of £45,600. It sells 4,000 shares from the pool. What indexed cost is carried forward in the pool after the sale? Give your answer to the nearest £.",
      answer: { value: 30400, dp: 0, unit: "£" },
      steps: [
        "Shares left = 12,000 − 4,000 = 8,000.",
        "Indexed cost carried forward = £45,600 x 8,000/12,000 = £30,400."
      ],
      why: "A sale takes the same fraction of the pool's indexed cost as of its shares, so the rest is carried forward.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-09", o: "e3b", type: "mc", marks: 2, diff: 2,
      stem: "Dorvessa Ltd sold its whole share pool in Elvantor plc, 5,000 shares, for £10,000. The pool's cost is £9,000 and its indexed cost is £11,000. What is the result of the disposal?",
      options: ["A loss of £1,000", "Nil", "A gain of £1,000", "A loss of £2,000"],
      answer: 1,
      wrong: {
        0: "Indexation allowance cannot turn a gain into a loss.",
        2: "Indexation allowance of up to £2,000 is due and removes the gain.",
        3: "This uses the whole indexation as a loss; indexation cannot create a loss."
      },
      why: "The unindexed gain is £1,000; indexation of £2,000 can reduce it only to nil, so there is neither gain nor loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-10", o: "e3b", type: "mc", marks: 2, diff: 1,
      stem: "Consider these statements about Fenvarra Ltd. 1: Shares it buys five days after a sale are matched with that sale. 2: Shares it buys on the same day as a sale are matched with that sale first. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: {
        0: "Statement 1 is false: companies never match later purchases.",
        2: "Statement 1 is false, so both cannot be correct.",
        3: "Statement 2 is true: same-day purchases come first."
      },
      why: "Company share matching looks only at the same day, the previous nine days and the pool; shares bought after the sale are not matched with it.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-11", o: "e3b", type: "num", marks: 2, diff: 2,
      stem: "On 12 January 2026 Gilvessa Ltd sold 3,000 shares in Harvantis plc for £21,000, and bought 1,000 shares in it that same day for £6,800. Before those deals its share pool was 10,000 shares with a cost of £30,000 and an indexed cost of £37,000. What is its total chargeable gain? Give your answer to the nearest £.",
      answer: { value: 6800, dp: 0, unit: "£" },
      steps: [
        "Same day: 1,000 shares, proceeds £7,000 less cost £6,800 = £200.",
        "Pool: 2,000 shares, proceeds £14,000; cost £30,000 x 2/10 = £6,000; indexed cost £37,000 x 2/10 = £7,400.",
        "Pool gain = £14,000 − £6,000 − £1,400 = £6,600.",
        "Total = £200 + £6,600 = £6,800."
      ],
      why: "The same-day purchase is matched first, without indexation; the rest of the sale comes from the pool.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-12", o: "e3b", type: "mc", marks: 2, diff: 1,
      stem: "For a company, shares acquired in the ________ before a disposal are matched with it before the share pool. Which words correctly complete this sentence?",
      options: ["30 days", "9 days", "12 months", "10 days"],
      answer: 1,
      wrong: {
        0: "30 days is the individuals' rule, and it looks forward, not back.",
        2: "12 months is not a matching period.",
        3: "The period is nine days, not ten."
      },
      why: "A company matches same-day purchases, then purchases in the previous nine days, then the share pool.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-13", o: "e3b", type: "num", marks: 2, diff: 2,
      stem: "Ilvestra Ltd bought 2,000 shares in Jervantis plc in March 2003 for £8,000 and 3,000 more in September 2011 for £15,000. Indexation factors to December 2017: March 2003 0.546; September 2011 0.188. What is the indexed cost of its share pool at December 2017? Give your answer to the nearest £.",
      answer: { value: 30188, dp: 0, unit: "£" },
      steps: [
        "March 2003 purchase: £8,000 x 1.546 = £12,368.",
        "September 2011 purchase: £15,000 x 1.188 = £17,820.",
        "Indexed cost = £12,368 + £17,820 = £30,188."
      ],
      why: "Each cost in the pool is increased by indexation from when it was spent to December 2017; the indexed cost is the total.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-14", o: "e3b", type: "match", marks: 2, diff: 2,
      stem: "Korvella Ltd sold 5,000 shares in Lunvarra plc on 18 March 2026. How is each of its purchases of the shares dealt with for that sale?",
      rows: [
        "1,500 shares bought on 18 March 2026",
        "1,000 shares bought on 12 March 2026",
        "6,000 shares bought between 2004 and 2016",
        "2,000 shares bought on 25 March 2026"
      ],
      cols: ["Matched before the pool", "Matched as part of the pool", "Not matched with the sale"],
      answer: [0, 0, 1, 2],
      why: "The same-day and nine-day purchases are matched first; the rest of the sale comes from the pool of older shares; a purchase after the sale is not matched with it.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-01", o: "e3c", type: "num", marks: 2, diff: 2,
      stem: "Mostravel Ltd's share pool in Nervalla plc is 6,000 shares with a cost of £18,000 and an indexed cost of £24,000. In June 2025 Nervalla plc made a 1 for 2 bonus issue. In January 2026 Mostravel Ltd sold 3,000 shares for £15,000. What is its chargeable gain? Give your answer to the nearest £.",
      answer: { value: 7000, dp: 0, unit: "£" },
      steps: [
        "Bonus shares: 6,000 x 1/2 = 3,000, at no cost; the pool becomes 9,000 shares, cost £18,000, indexed cost £24,000.",
        "Shares sold 3,000 of 9,000: cost £6,000; indexed cost £8,000.",
        "Gain = £15,000 − £6,000 − £2,000 = £7,000."
      ],
      why: "Bonus shares join the pool at no cost, so the cost and indexed cost are spread over more shares.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-02", o: "e3c", type: "num", marks: 2, diff: 2,
      stem: "At December 2017 Orvantis Ltd's share pool in Prelvessa plc was 4,000 shares with a cost of £10,000 and an indexed cost of £13,000. In 2022 Prelvessa plc made a 1 for 4 rights issue at £3 a share, which Orvantis Ltd took up in full. In 2025 it sold 2,500 shares for £14,000. What is its chargeable gain? Give your answer to the nearest £.",
      answer: { value: 6000, dp: 0, unit: "£" },
      steps: [
        "Rights shares: 1,000 at £3 = £3,000, added to cost and indexed cost (no indexation after 2017).",
        "Pool: 5,000 shares, cost £13,000, indexed cost £16,000.",
        "Half sold: cost £6,500; indexed cost £8,000.",
        "Gain = £14,000 − £6,500 − £1,500 = £6,000."
      ],
      why: "Rights shares join the pool at the price paid; paid for after December 2017, they add no indexation.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-03", o: "e3c", type: "num", marks: 2, diff: 3,
      stem: "In April 2006 Quilvarne Ltd bought 10,000 shares in Rostavanne plc for £25,000. In May 2014 it took up a 1 for 5 rights issue at £2.40 a share. In 2025 it sold all its shares for £60,000. Indexation factors to December 2017: April 2006 0.411; May 2014 0.086. What is its chargeable gain? Give your answer to the nearest £.",
      answer: { value: 19512, dp: 0, unit: "£" },
      steps: [
        "Rights shares: 2,000 x £2.40 = £4,800. Total cost = £25,000 + £4,800 = £29,800.",
        "Indexed cost: £25,000 x 1.411 + £4,800 x 1.086 = £35,275 + £5,213 = £40,488.",
        "Indexation = £40,488 − £29,800 = £10,688.",
        "Gain = £60,000 − £29,800 − £10,688 = £19,512."
      ],
      why: "The rights shares join the holding at their cost, and their cost is indexed from when it was paid in May 2014, not from April 2006.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-04", o: "e3c", type: "mc", marks: 2, diff: 1,
      stem: "Selvantis Ltd held shares in Torvelle plc. Torvelle plc was taken over by Uvrantis plc for genuine commercial reasons, and Selvantis Ltd received only Uvrantis plc shares in exchange. Uvrantis plc now owns all of Torvelle plc. What is the effect for Selvantis Ltd?",
      options: [
        "A disposal of the Torvelle shares at their market value",
        "No disposal; the Uvrantis shares take their market value as cost",
        "A disposal, with the gain deducted from the Uvrantis shares' cost",
        "No disposal; the Uvrantis shares take the Torvelle shares' cost"
      ],
      answer: 3,
      wrong: {
        0: "A share-for-share exchange meeting the conditions is not a disposal.",
        1: "The new shares inherit the old cost, not a new market value.",
        2: "No gain arises to deduct: the exchange is not a disposal at all."
      },
      why: "A share-for-share exchange for genuine commercial reasons, giving the buyer more than 25%, is not a disposal; the new shares stand in the old shares' place with their cost and indexed cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-05", o: "e3c", type: "num", marks: 2, diff: 3,
      stem: "Velvarra Ltd held 30,000 shares in Wistrevan plc with a cost of £48,000 and an indexed cost of £60,000. In 2025 Yorvantis plc took over Wistrevan plc, giving for each share two Yorvantis plc shares worth £2.50 each and £1 in cash. What chargeable gain arises on the takeover? Give your answer to the nearest £.",
      answer: { value: 20000, dp: 0, unit: "£" },
      steps: [
        "Consideration: shares 60,000 x £2.50 = £150,000; cash 30,000 x £1 = £30,000; total £180,000.",
        "Cost of the cash part: £48,000 x 30/180 = £8,000; indexed cost £60,000 x 30/180 = £10,000.",
        "Gain = £30,000 − £8,000 − £2,000 = £20,000."
      ],
      why: "Cash received on a takeover is a part disposal: cost and indexed cost are shared between the cash and the new shares by market value.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-06", o: "e3c", type: "num", marks: 2, diff: 2,
      stem: "Zelvestra Ltd held 8,000 shares in Adravel plc with a cost of £24,000. Bransolle plc took over Adravel plc, giving for each share one Bransolle plc share worth £5 and £1 in cash. What is the cost (before indexation) of Zelvestra Ltd's Bransolle plc shares? Give your answer to the nearest £.",
      answer: { value: 20000, dp: 0, unit: "£" },
      steps: [
        "Consideration: shares 8,000 x £5 = £40,000; cash £8,000; total £48,000.",
        "Cost given to the new shares = £24,000 x 40,000/48,000 = £20,000."
      ],
      why: "On a takeover with mixed consideration, the original cost is shared between the new shares and the cash by their market values.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-07", o: "e3c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are conditions for a takeover to be treated as a share-for-share exchange with no disposal?",
      options: [
        "The buyer ends up with more than 25% of the target, or makes a general offer that would give it control",
        "The exchange is for genuine commercial reasons, not mainly to avoid tax",
        "The buyer is resident in the UK",
        "Each shareholder of the target owns at least 5% of it",
        "At least half of the consideration is paid in cash"
      ],
      answer: [0, 1],
      wrong: {
        2: "The buyer's residence is not a condition.",
        3: "No minimum holding is needed by each shareholder.",
        4: "Cash is a disposal; the relief is for consideration in shares."
      },
      why: "The relief applies where the buyer obtains more than 25% of the target (or makes a general offer for control) and the exchange is a genuine commercial arrangement.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-08", o: "e3c", type: "num", marks: 2, diff: 2,
      stem: "Calmorra Ltd held 10,000 ordinary shares in Drevassa plc with a cost of £30,000. In a reorganisation it received, for each ordinary share, one new ordinary share and one half of a preference share. Just after the reorganisation the new ordinary shares were worth £4 each and the preference shares £2 each. What cost is given to the preference shares? Give your answer to the nearest £.",
      answer: { value: 6000, dp: 0, unit: "£" },
      steps: [
        "New holding: 10,000 ordinary shares worth £40,000 and 5,000 preference shares worth £10,000; total £50,000.",
        "Cost given to the preference shares = £30,000 x 10,000/50,000 = £6,000."
      ],
      why: "On a reorganisation the original cost is shared between the new classes of shares in proportion to their market values just after it.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-09", o: "e3c", type: "match", marks: 2, diff: 1,
      stem: "Is each statement about Elvorrin Ltd's share holdings true or false?",
      rows: [
        "Bonus shares it receives add to the cost of its holding",
        "Cash it receives on a takeover is treated as a part disposal",
        "A reorganisation of a company's shares is a disposal of the old shares",
        "Rights shares it buys add their cost to its holding"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 1, 0],
      why: "Bonus shares are free; rights shares add what was paid. A reorganisation is not a disposal, but cash received on a takeover is a part disposal.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-10", o: "e3c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: Bonus shares a company receives have no cost of their own. 2: Indexation on the cost of rights shares runs from the date they were paid for, up to December 2017. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: {
        0: "Statement 2 is also true: rights shares are indexed from when they were paid for.",
        1: "Statement 1 is also true: bonus shares are free.",
        3: "Both statements are true."
      },
      why: "Bonus shares only increase the number of shares; rights shares add their cost, indexed from the date of payment until December 2017.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-11", o: "e3c", type: "mc", marks: 2, diff: 1,
      stem: "For a company, bonus shares are treated as acquired ________. Which words correctly complete this sentence?",
      options: [
        "on the date of the bonus issue",
        "at their market value on the date of the issue",
        "at the same time as the shares they were issued on",
        "on the date they are first sold"
      ],
      answer: 2,
      wrong: {
        0: "Bonus shares are not a new acquisition at the issue date.",
        1: "They have no cost, so no market value is used.",
        3: "Their acquisition date is not the date of sale."
      },
      why: "Bonus shares join the original holding as though bought with it, at no extra cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-12", o: "e3c", type: "mc", marks: 2, diff: 2,
      stem: "At December 2017 Fornavel Ltd's share pool in Galdrassa plc was 6,000 shares with a cost of £12,000 and an indexed cost of £15,000. In 2023 it took up a 1 for 3 rights issue at £2.50 a share. In 2025 it sold all 8,000 shares for £40,000. What is its chargeable gain?",
      options: ["£20,000", "£23,000", "£25,000", "£28,000"],
      answer: 0,
      wrong: {
        1: "This leaves out the indexation allowance of £3,000 on the original pool.",
        2: "This leaves out the £5,000 paid for the rights shares.",
        3: "This leaves out both the rights cost and the indexation."
      },
      why: "Rights shares 2,000 x £2.50 = £5,000 join the pool: cost £17,000, indexed cost £20,000. Gain = £40,000 − £17,000 − £3,000 = £20,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-13", o: "e3c", type: "num", marks: 2, diff: 2,
      stem: "Hestrova Ltd held 6,000 shares in Illamere plc with a cost of £18,000 and an indexed cost of £22,000. In 2024 Jentavo plc took over Illamere plc in a share-for-share exchange that met the conditions, giving two Jentavo plc shares for each Illamere plc share. In 2026 Hestrova Ltd sold all its Jentavo plc shares for £50,000. What is its chargeable gain on the sale? Give your answer to the nearest £.",
      answer: { value: 28000, dp: 0, unit: "£" },
      steps: [
        "The 12,000 Jentavo shares take over the cost of £18,000 and indexed cost of £22,000.",
        "Gain = £50,000 − £18,000 − (£22,000 − £18,000) = £28,000."
      ],
      why: "After a share-for-share exchange the new shares stand in the old ones' place, so their sale uses the original cost and indexed cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3d-01", o: "e3d", type: "num", marks: 2, diff: 1,
      stem: "Kalvenor Ltd sold its factory in September 2025 for £640,000, making an indexed gain of £185,000. In January 2026 it bought a new factory for its trade for £700,000 and claims rollover relief. What is the base cost of the new factory? Give your answer to the nearest £.",
      answer: { value: 515000, dp: 0, unit: "£" },
      steps: [
        "All the proceeds of £640,000 are reinvested, so the whole gain of £185,000 is rolled over.",
        "Base cost = £700,000 − £185,000 = £515,000."
      ],
      why: "With full reinvestment the whole gain is deducted from the cost of the replacement, postponing it until that asset is sold.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3d-02", o: "e3d", type: "num", marks: 2, diff: 2,
      stem: "Lumetrel Ltd sold a warehouse used in its trade for £550,000, making an indexed gain of £210,000. Within a year it bought a replacement warehouse for £505,000 and claims rollover relief. What gain is chargeable now? Give your answer to the nearest £.",
      answer: { value: 45000, dp: 0, unit: "£" },
      steps: [
        "Proceeds not reinvested = £550,000 − £505,000 = £45,000.",
        "This is less than the gain of £210,000, so £45,000 is chargeable now; £165,000 is rolled over."
      ],
      why: "With partial reinvestment, the gain chargeable now is the lower of the gain and the proceeds not reinvested.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3d-03", o: "e3d", type: "mc", marks: 2, diff: 2,
      stem: "Morvanto Ltd sold a building used in its trade for £500,000, making an indexed gain of £60,000. It bought a replacement building for £420,000 a year later. How much of the gain can be rolled over?",
      options: ["£0", "£20,000", "£60,000", "£80,000"],
      answer: 0,
      wrong: {
        1: "This takes the difference between the gain and £80,000; no part of the gain is rolled over.",
        2: "The whole gain is rolled over only if all the proceeds are reinvested.",
        3: "£80,000 is the proceeds not reinvested, which exceeds the gain."
      },
      why: "Proceeds not reinvested of £80,000 exceed the gain of £60,000, so the whole gain is chargeable now and none can be rolled over.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3d-04", o: "e3d", type: "mc", marks: 2, diff: 1,
      stem: "Norvelline Ltd sold a factory on 1 June 2025. In which period must it buy a replacement for the gain to qualify for rollover relief?",
      options: [
        "1 June 2025 to 31 May 2026",
        "1 June 2024 to 1 June 2028",
        "1 June 2022 to 1 June 2028",
        "1 June 2025 to 1 June 2027"
      ],
      answer: 1,
      wrong: {
        0: "The window is wider: it opens 12 months before the sale and closes 36 months after.",
        2: "The window opens only 12 months before the sale, not 36.",
        3: "The window closes 36 months after the sale and also opens 12 months before it."
      },
      why: "The replacement must be bought in the period starting 12 months before and ending 36 months after the disposal.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3d-05", o: "e3d", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following assets of a trading company qualify for rollover relief?",
      options: [
        "A freehold factory used in its trade",
        "Fixed plant and machinery used in its trade",
        "Goodwill of its trade",
        "Shares in a subsidiary",
        "An office building it lets to tenants"
      ],
      answer: [0, 1],
      wrong: {
        2: "A company's goodwill is outside the chargeable gains rules, so it does not qualify.",
        3: "Shares are not qualifying business assets.",
        4: "A let building is an investment, not used in the company's own trade."
      },
      why: "For companies, rollover relief covers land and buildings and fixed plant and machinery used in the trade, but not goodwill.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3d-06", o: "e3d", type: "mc", marks: 2, diff: 2,
      stem: "In August 2025 Ostravel Ltd sold a building at an indexed gain of £120,000 and in December 2025 spent all the proceeds on fixed plant expected to last 15 years, which it claims rollover relief on. If it keeps using the plant in its trade, when is the gain charged?",
      options: [
        "In the year ended 31 March 2026",
        "When the plant is eventually sold, whenever that is",
        "In December 2035, ten years after the plant was bought",
        "Never, as the proceeds were reinvested in full"
      ],
      answer: 2,
      wrong: {
        0: "The claim defers the gain; it is not charged in the year of sale.",
        1: "Sale is one trigger, but the gain is charged after 10 years at the latest.",
        3: "Reinvestment in a depreciating asset only defers the gain."
      },
      why: "Plant with a life of 60 years or less is a depreciating asset: the gain is deferred until the earliest of its sale, it ceasing to be used in the trade, or 10 years after purchase.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3d-07", o: "e3d", type: "num", marks: 2, diff: 2,
      stem: "In May 2025 Pravessa Ltd sold a warehouse used in its trade for £340,000, making an indexed gain of £95,000, and in October 2025 bought fixed plant for its trade for £360,000, claiming the relief available for replacing business assets. What is the base cost of the plant for a future disposal? Give your answer to the nearest £.",
      answer: { value: 360000, dp: 0, unit: "£" },
      steps: [
        "All £340,000 of proceeds is reinvested, so the whole £95,000 gain can be deferred.",
        "Fixed plant is a depreciating asset, so the gain is held over, not deducted from its cost.",
        "Base cost of the plant = its cost, £360,000."
      ],
      why: "On reinvestment in a depreciating asset the gain is held over separately and charged later; the new asset's cost is not reduced.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3d-08", o: "e3d", type: "num", marks: 2, diff: 3,
      stem: "Quintaval Ltd sold a building used in its trade in October 2025 for £700,000. It had bought it in 2004 for £250,000; the indexation factor to December 2017 is 0.448. In March 2026 it bought a new building for its trade for £680,000 and claims rollover relief. What is the base cost of the new building? Give your answer to the nearest £.",
      answer: { value: 362000, dp: 0, unit: "£" },
      steps: [
        "Indexed gain = £700,000 − £250,000 − (£250,000 x 0.448 = £112,000) = £338,000.",
        "Proceeds not reinvested = £700,000 − £680,000 = £20,000, chargeable now.",
        "Gain rolled over = £338,000 − £20,000 = £318,000.",
        "Base cost = £680,000 − £318,000 = £362,000."
      ],
      why: "The indexed gain is rolled over except for the proceeds not reinvested, and the amount rolled over reduces the cost of the new building.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3d-09", o: "e3d", type: "match", marks: 2, diff: 2,
      stem: "Is each statement about rollover relief for Rovandel Ltd true or false?",
      rows: [
        "It can claim rollover relief when it sells the goodwill of its trade",
        "A replacement bought 10 months before the sale can qualify",
        "A gain rolled into fixed plant is deducted from the plant's cost",
        "The gain rolled over is the gain after indexation allowance"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 1, 0],
      why: "Companies' goodwill does not qualify; the window opens 12 months before the sale; a gain on reinvestment in fixed plant is deferred, not deducted; the indexed gain is what is relieved.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3d-10", o: "e3d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about Selvarro Ltd, a trading company. 1: It can claim rollover relief on a gain on the sale of goodwill. 2: A replacement factory it bought eight months before selling its old factory can qualify for rollover relief. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: {
        0: "Statement 1 is false: a company's goodwill does not qualify.",
        2: "Statement 1 is false, so both cannot be correct.",
        3: "Statement 2 is true: the window opens 12 months before the sale."
      },
      why: "For a company, qualifying assets are land and buildings and fixed plant and machinery; a replacement bought up to 12 months before the disposal qualifies.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3d-11", o: "e3d", type: "mc", marks: 2, diff: 2,
      stem: "Tavrona Ltd sold a building in the year ended 31 March 2026 and bought its replacement in the year ending 31 March 2027. By when must it claim rollover relief?",
      options: [
        "Within 4 years of 31 March 2027",
        "Within 2 years of 31 March 2026",
        "Within 12 months of 31 March 2026",
        "Within 4 years of 31 March 2026"
      ],
      answer: 0,
      wrong: {
        1: "The time limit is 4 years, from the later of the two periods.",
        2: "The claim period is much longer than 12 months.",
        3: "The 4 years run from the end of the later period, the one of the purchase."
      },
      why: "A company's rollover relief claim must be made within 4 years of the end of the later of the accounting periods of the disposal and the acquisition.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3d-12", o: "e3d", type: "num", marks: 2, diff: 2,
      stem: "Ulvarone Ltd bought a new factory in March 2026 for £920,000 and rolled a gain of £260,000 into it. In 2030 it sells the factory for £1,050,000, without reinvesting. What is its chargeable gain on the sale? Give your answer to the nearest £.",
      answer: { value: 390000, dp: 0, unit: "£" },
      steps: [
        "Base cost = £920,000 − £260,000 = £660,000.",
        "No indexation, as the factory was bought after December 2017.",
        "Gain = £1,050,000 − £660,000 = £390,000."
      ],
      why: "Rollover relief postpones a gain by reducing the new asset's base cost, so the rolled-over gain is taxed when the new asset is sold.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3d-13", o: "e3d", type: "match", marks: 2, diff: 3,
      stem: "Vantrelle Ltd sold a freehold warehouse used in its trade at a gain and reinvested all the proceeds. What relief is available in each case?",
      rows: [
        "It bought a freehold factory for its trade two years after the sale",
        "It bought fixed plant with a 20-year life for its trade a month after the sale",
        "It bought a freehold factory for its trade four years after the sale",
        "It bought the goodwill of another trade a month after the sale"
      ],
      cols: ["Gain rolled over", "Gain deferred", "No relief"],
      answer: [0, 1, 2, 2],
      why: "A non-depreciating asset bought in the window takes the gain off its cost; a depreciating asset defers the gain; a purchase after 36 months or of goodwill gives a company no relief.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3d-14", o: "e3d", type: "num", marks: 2, diff: 3,
      stem: "Wexantra Ltd sold a building used in its trade in December 2025 for £600,000. It had bought it for £320,000, and the indexation factor from the date of purchase to December 2017 is 0.205. In June 2026 it bought a replacement building for its trade for £560,000 and claims rollover relief. How much of the gain is rolled over? Give your answer to the nearest £.",
      answer: { value: 174400, dp: 0, unit: "£" },
      steps: [
        "Indexed gain = £600,000 − £320,000 − (£320,000 x 0.205 = £65,600) = £214,400.",
        "Proceeds not reinvested = £600,000 − £560,000 = £40,000, chargeable now.",
        "Gain rolled over = £214,400 − £40,000 = £174,400."
      ],
      why: "Only the proceeds not reinvested are taxed now, up to the gain; the rest of the indexed gain is rolled over into the new building.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-e3-01", area: "e", o: ["e3a", "e3b", "e3d"],
      scenario: "Corvaleth Ltd makes glassware and prepares accounts to 31 March. In the year ended 31 March 2026 it made the disposals below. It had a capital loss of £12,000 brought forward. It used the factory in its trade throughout and on 10 February 2026 bought a new factory for £850,000, also used in its trade; it will claim any rollover relief available. Before the share deals, its share pool in Delvantor plc was 15,000 shares with a cost of £45,000 and an indexed cost of £57,000 (indexed to December 2017). On 14 November 2025 it bought 1,000 more Delvantor plc shares for £7,600.",
      table: {
        caption: "Corvaleth Ltd: disposals in the year ended 31 March 2026",
        head: ["Asset", "Date of disposal", "Proceeds (£)", "Cost and date", "Indexation factor to December 2017"],
        rows: [
          ["Freehold factory", "1 August 2025", "900,000", "£400,000, June 2006", "0.392"],
          ["5,000 shares in Delvantor plc", "20 November 2025", "40,000", "See the scenario", "–"]
        ]
      },
      items: [
        {
          id: "mtq-e3-01-1", type: "num", marks: 2, diff: 1,
          stem: "What is the indexed gain on the sale of the factory, before any rollover relief? Give your answer to the nearest £.",
          answer: { value: 343200, dp: 0, unit: "£" },
          steps: [
            "Indexation = £400,000 x 0.392 = £156,800.",
            "Gain = £900,000 − £400,000 − £156,800 = £343,200."
          ],
          why: "A company deducts the cost and indexation allowance worked on the cost to December 2017.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e3-01-2", type: "num", marks: 2, diff: 2,
          stem: "After the rollover relief claim, how much of the gain on the factory is chargeable in the year ended 31 March 2026? Give your answer to the nearest £.",
          answer: { value: 50000, dp: 0, unit: "£" },
          steps: [
            "The new factory is bought within 36 months of the sale and used in the trade.",
            "Proceeds not reinvested = £900,000 − £850,000 = £50,000, less than the gain, so £50,000 is chargeable."
          ],
          why: "Where only part of the proceeds is reinvested, the gain chargeable now is the lower of the gain and the proceeds not reinvested.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e3-01-3", type: "mc", marks: 2, diff: 2,
          stem: "What is the base cost of the new factory for a future disposal?",
          options: ["£506,800", "£556,800", "£800,000", "£850,000"],
          answer: 1,
          wrong: {
            0: "This deducts the whole gain, but £50,000 of it is taxed now.",
            2: "This deducts the proceeds not reinvested instead of the gain rolled over.",
            3: "A factory is not a depreciating asset, so the gain rolled over reduces its cost."
          },
          why: "Gain rolled over = £343,200 − £50,000 = £293,200, deducted from the new factory's cost: £850,000 − £293,200 = £556,800.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e3-01-4", type: "num", marks: 2, diff: 3,
          stem: "What is the chargeable gain on the sale of the 5,000 Delvantor plc shares? Give your answer to the nearest £.",
          answer: { value: 17200, dp: 0, unit: "£" },
          steps: [
            "Match 1,000 with the purchase of 14 November 2025 (previous nine days): £8,000 − £7,600 = £400.",
            "Match 4,000 from the pool: proceeds £32,000; cost £45,000 x 4/15 = £12,000; indexed cost £57,000 x 4/15 = £15,200.",
            "Pool gain = £32,000 − £12,000 − £3,200 = £16,800.",
            "Total = £400 + £16,800 = £17,200."
          ],
          why: "Shares bought in the nine days before a sale are matched before the pool and get no indexation; the rest of the sale comes from the indexed pool.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e3-01-5", type: "mc", marks: 2, diff: 1,
          stem: "How is Corvaleth Ltd's capital loss brought forward of £12,000 relieved?",
          options: [
            "It is lost, as it was not used in the year it arose",
            "Against its trading profit of the year ended 31 March 2026",
            "Against its total profits of the previous year",
            "Against its chargeable gains of the year ended 31 March 2026"
          ],
          answer: 3,
          wrong: {
            0: "Unused capital losses are carried forward without time limit.",
            1: "Capital losses can be set only against chargeable gains.",
            2: "Capital losses cannot be carried back."
          },
          why: "A capital loss brought forward is set against the company's chargeable gains of later periods, here the gains of the year ended 31 March 2026.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
