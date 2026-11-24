// ACCA TX-UK part C3: Chattels and the family home. Original content (see acca/tools/FORMAT.md). Finance Act 2025,
// tax year 2025/26.
(window.ACCA_TX_DATA = window.ACCA_TX_DATA || {}).c3 = {
  lessons: {
    c3a: {
      cap: "Chattels",
      tldr: "Wasting chattels are exempt; other chattels are exempt up to £6,000, with gains capped at 5/3 of the excess and losses cut back.",
      icon: "scale",
      points: [
        { h: "What a chattel is", t: "A **chattel** is tangible movable property: a painting, an antique, jewellery, a boat. Land, buildings, shares and goodwill are not chattels." },
        { h: "Wasting chattels", t: "A chattel with a predictable life of **50 years or less** is a **wasting chattel** and **exempt**: racehorses, boats, caravans. **Machinery** is always wasting, so even an antique clock is exempt." },
        { h: "Business wasting chattels", t: "A wasting chattel used in a business on which **capital allowances** could be claimed is not exempt. Sold at a loss, its cost is reduced by the allowances, so no allowable loss arises." },
        { h: "Both low or both high", t: "A non-wasting chattel is **exempt** if its gross proceeds and its cost are both **£6,000 or less**. If both are **over £6,000**, the gain or loss is computed in the **normal** way." },
        { h: "Proceeds over £6,000, cost under", t: "The gain is the **lower** of the normal gain and **5/3 x (gross proceeds - £6,000)**." },
        { h: "Proceeds under £6,000, cost over", t: "The allowable **loss** is worked out with **deemed gross proceeds of £6,000** instead of the actual price, so the loss is smaller." },
        { h: "Sets", t: "Parts of a **set** sold to the same person, or to people connected with each other, are treated as **one chattel** for the £6,000 limit." },
        { h: "Other wasting assets", t: "A wasting asset that is not a chattel, such as a **copyright** with 50 years or less to run, is chargeable, but its cost **wastes away evenly**: allowable cost = cost x **remaining life ÷ life when acquired**." }
      ],
      visual: {
        kind: "compare", title: "Non-wasting chattels and the £6,000 rule",
        cols: ["Cost", "Gross proceeds", "Result"],
        rows: [
          { h: "Both low", cells: ["£6,000 or less", "£6,000 or less", "Exempt"] },
          { h: "Proceeds high", cells: ["£6,000 or less", "Over £6,000", "Lower of gain and 5/3 x excess"] },
          { h: "Cost high", cells: ["Over £6,000", "Under £6,000", "Loss with proceeds of £6,000"] },
          { h: "Both high", cells: ["Over £6,000", "Over £6,000", "Normal gain or loss"] }
        ]
      },
      terms: [
        { t: "Chattel", d: "Tangible movable property, such as furniture, paintings, jewellery or a boat." },
        { t: "Wasting chattel", d: "A chattel with a predictable life of 50 years or less; machinery always counts as wasting." },
        { t: "Marginal relief for chattels", d: "The limit on the gain on a non-wasting chattel sold for over £6,000: 5/3 of the gross proceeds above £6,000." },
        { t: "Deemed proceeds", d: "A figure used in place of the actual proceeds, such as £6,000 for a chattel sold at a loss for less than that." }
      ],
      example: {
        scenario: "In 2025/26 Theodora Wilmot sold an antique mirror for £9,300, paying 5% commission. It had cost her £1,800. She also sold a silver bowl for £3,800 that had cost her £8,200, and a copyright for £20,000 that she had bought five years earlier for £15,000, when it had 25 years to run.",
        steps: [
          "Mirror: commission = £465. Normal gain = £9,300 - £465 - £1,800 = £7,035.",
          "Mirror: limit = 5/3 x (£9,300 - £6,000) = £5,500, using gross proceeds. Gain = lower = £5,500.",
          "Bowl: cost over £6,000, proceeds under, so deemed proceeds are £6,000.",
          "Bowl: allowable loss = £6,000 - £8,200 = £(2,200), not £(4,400).",
          "Copyright: not a chattel, so not exempt; 20 of its 25 years remain, so allowable cost = £15,000 x 20 ÷ 25 = £12,000 and the gain is £20,000 - £12,000 = £8,000."
        ],
        answer: "Theodora has a gain of £5,500 on the mirror, an allowable loss of £2,200 on the bowl and a gain of £8,000 on the copyright."
      },
      traps: [
        { wrong: "Use net proceeds in the 5/3 limit.", right: "The limit uses gross proceeds less £6,000." },
        { wrong: "The 5/3 figure is always the gain.", right: "The gain is the lower of the normal gain and the 5/3 limit." },
        { wrong: "An antique clock over 50 years old is non-wasting.", right: "Machinery is always a wasting chattel, so the clock is exempt." },
        { wrong: "A chattel sold for £4,000 that cost £9,000 gives a loss of £5,000.", right: "Deemed proceeds of £6,000 give a loss of only £3,000." },
        { wrong: "A copyright is exempt, like a wasting chattel, or uses its full cost.", right: "It is chargeable, and only the part of its cost for its remaining life is deducted." }
      ],
      check: {
        q: "A painting that cost £2,000 is sold for £5,500. How is the sale treated?",
        options: ["A gain of £3,500", "Exempt", "A gain limited to 5/3 of £500"],
        answer: 1,
        why: "Cost and gross proceeds are both £6,000 or less, so the disposal of this non-wasting chattel is exempt."
      }
    },
    c3b: {
      cap: "Selling the home",
      tldr: "Private residence relief exempts the gain for months the home was, or is deemed, occupied, always including the last 9 months.",
      icon: "building",
      points: [
        { h: "The relief", t: "Gain x (**months of occupation and deemed occupation** ÷ **total months of ownership**) is exempt. The rest of the gain is chargeable." },
        { h: "The last 9 months", t: "The **final 9 months** of ownership always count as occupation, if the house was the owner's main residence at some time." },
        { h: "Deemed occupation", t: "Absences count as occupation: **up to 3 years for any reason**; **any length working abroad**; **up to 4 years working elsewhere in the UK**. The allowances add together." },
        { h: "Before and after", t: "Deemed occupation needs **actual occupation at some time before and after** the absence. For work abroad or elsewhere in the UK, the after condition is waived if the job prevented a return." },
        { h: "Too long away", t: "Only the time **beyond** an allowance is chargeable, not the whole absence." },
        { h: "Business use", t: "A part used **exclusively for business** throughout is not covered: that share of the gain is chargeable." },
        { h: "Letting relief", t: "Only when the owner **shares occupation** with a tenant: the lowest of the **private residence relief**, **£40,000** and the **gain on the let part**." }
      ],
      visual: {
        kind: "flow", title: "Working out private residence relief",
        steps: [
          { h: "Total ownership", t: "Count the months from purchase to sale" },
          { h: "Actual occupation", t: "Months the owner lived there" },
          { h: "Deemed occupation", t: "Allowed absences, then the final 9 months" },
          { h: "Exempt fraction", t: "Occupied months ÷ total months" },
          { h: "Chargeable gain", t: "Gain less relief, then any letting relief" }
        ]
      },
      terms: [
        { t: "Private residence relief", d: "The relief that exempts the gain on an individual's only or main home for periods of actual or deemed occupation." },
        { t: "Deemed occupation", d: "Periods of absence from a home that are treated as occupation for private residence relief." },
        { t: "Letting relief", d: "A further relief, now only where the owner shares occupation with a tenant: the lowest of the relief, £40,000 and the gain on letting." }
      ],
      example: {
        scenario: "Augustus Merriweather bought a house on 1 April 2012 and sold it on 31 March 2026 at a gain of £168,000. He lived in it until 31 March 2016, travelled the world from 1 April 2016 to 31 March 2021, lived in it again until 31 March 2024, then moved in with his partner.",
        steps: [
          "Total ownership = 14 years = 168 months.",
          "Actual occupation: 48 months (2012-2016) + 36 months (2021-2024) = 84 months.",
          "Travelling: 60 months, occupied before and after, so 36 months deemed (any reason); 24 months chargeable.",
          "Last 24 months: the final 9 deemed; 15 chargeable.",
          "Chargeable months = 24 + 15 = 39. Chargeable gain = £168,000 x 39 ÷ 168 = £39,000."
        ],
        answer: "Private residence relief covers 129 of the 168 months; £39,000 of the gain is chargeable."
      },
      traps: [
        { wrong: "The last 36 months are always exempt.", right: "For most owners the final period is 9 months." },
        { wrong: "A 5-year absence is wholly chargeable.", right: "Only the part beyond the allowance (3 years for any reason) is chargeable." },
        { wrong: "Letting relief applies whenever the house was let.", right: "Only where the owner shared occupation with the tenant." },
        { wrong: "An absence counts even if the owner never moved back.", right: "Actual occupation after the absence is needed, except where a job prevented a return." }
      ],
      check: {
        q: "Which final period of ownership of a former main residence always counts as occupation?",
        options: ["The last 9 months", "The last 18 months", "The last 36 months"],
        answer: 0,
        why: "The final 9 months of ownership always qualify, provided the house was the owner's main residence at some time."
      }
    }
  },
  questions: [
    // c3a: chattels and wasting chattels
    {
      id: "c3a-01", o: "c3a", type: "num", marks: 2, diff: 2,
      stem: "In 2025/26 Benedikt Osgood sold an antique writing slope at auction for £9,900. The auctioneer charged commission of 5% of the price. He had bought it for £2,500. What is his chargeable gain? Give your answer to the nearest £.",
      answer: { value: 6500, dp: 0, unit: "£" },
      steps: [
        "Normal gain = £9,900 - £495 commission - £2,500 = £6,905.",
        "5/3 limit = 5/3 x (£9,900 - £6,000) = £6,500.",
        "Chargeable gain = the lower figure, £6,500."
      ],
      why: "A non-wasting chattel sold for over £6,000 that cost £6,000 or less: the gain is the lower of the normal gain and 5/3 of the gross proceeds above £6,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-02", o: "c3a", type: "mc", marks: 2, diff: 2,
      stem: "Mathilde Esteban sold a piece of jewellery in 2025/26 for £8,400, paying selling costs of £420. It had cost her £3,000. What is her chargeable gain?",
      options: ["£4,980", "£3,300", "£2,400", "£4,000"],
      answer: 3,
      wrong: { 0: "This is the normal gain, but the 5/3 limit is lower.", 1: "This applies the 5/3 limit to the net proceeds; the limit uses gross proceeds.", 2: "This leaves out the 5/3 multiple." },
      why: "Normal gain = £8,400 - £420 - £3,000 = £4,980. Limit = 5/3 x (£8,400 - £6,000) = £4,000. The gain is the lower, £4,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-03", o: "c3a", type: "num", marks: 2, diff: 2,
      stem: "In 2025/26 Severin Lacey sold an antique rug for £4,000, paying selling costs of £200. It had cost him £9,000. What is his allowable loss? Give your answer to the nearest £.",
      answer: { value: 3200, dp: 0, unit: "£" },
      steps: [
        "Cost over £6,000 and proceeds under £6,000: deemed gross proceeds of £6,000.",
        "Loss = £6,000 - £200 - £9,000 = £(3,200)."
      ],
      why: "For a non-wasting chattel bought for over £6,000 and sold for less than £6,000, the loss is restricted by deeming the gross proceeds to be £6,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-04", o: "c3a", type: "mc", marks: 2, diff: 1,
      stem: "Philomena Adjei sold a watercolour in 2025/26 for £5,800. She had bought it for £1,200. How is the sale treated for capital gains tax?",
      options: [
        "A chargeable gain of £4,600",
        "A gain limited to 5/3 of the proceeds",
        "Exempt, as cost and proceeds are both £6,000 or less",
        "Exempt, as a wasting chattel"
      ],
      answer: 2,
      wrong: { 0: "A non-wasting chattel with both cost and proceeds of £6,000 or less is exempt, so no gain is taxed.", 1: "The 5/3 limit applies only when proceeds exceed £6,000.", 3: "A painting is not wasting; it is exempt under the £6,000 rule." },
      why: "Non-wasting chattels are exempt when both the gross proceeds and the cost are £6,000 or less.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-05", o: "c3a", type: "mc", marks: 2, diff: 2,
      stem: "Cornelius Breck sold his narrowboat, used only for holidays, for £38,000 in 2025/26. It had cost him £22,000. How is the sale treated?",
      options: [
        "A chargeable gain of £16,000",
        "Exempt, as a wasting chattel",
        "A gain limited to 5/3 x (£38,000 - £6,000)",
        "A chargeable gain reduced by private residence relief"
      ],
      answer: 1,
      wrong: { 0: "A boat has a predictable life of 50 years or less, so it is not chargeable.", 2: "The 5/3 limit applies only to non-wasting chattels.", 3: "A holiday boat was not his main residence." },
      why: "Boats are wasting chattels; a wasting chattel not used in a business with capital allowances is exempt.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-06", o: "c3a", type: "match", marks: 2, diff: 3,
      stem: "Rowena Takeda sold the following chattels in 2025/26. How is each sale treated?",
      rows: [
        "A painting bought for £4,000 and sold for £5,500",
        "A painting bought for £7,000 and sold for £15,000",
        "A vase bought for £1,000 and sold for £7,200",
        "An antique clock bought for £2,000 and sold for £30,000"
      ],
      cols: ["Exempt", "Normal gain", "Gain limited by the 5/3 rule"],
      answer: [0, 1, 2, 0],
      why: "Both figures £6,000 or less: exempt. Both over £6,000: normal. The vase's normal gain of £6,200 exceeds 5/3 x £1,200 = £2,000. A clock is machinery, so a wasting chattel and exempt.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-07", o: "c3a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about chattels. (1) A chattel with a predictable life of more than 50 years is a wasting chattel. (2) When a non-wasting chattel that cost over £6,000 is sold for less than £6,000, the loss is worked out as if the gross proceeds were £6,000. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: a wasting chattel has a life of 50 years or less; statement 2 is right.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: the loss is restricted by deemed proceeds of £6,000." },
      why: "Wasting chattels have a predictable life of 50 years or less. Losses on non-wasting chattels are restricted by deemed gross proceeds of £6,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-08", o: "c3a", type: "num", marks: 2, diff: 3,
      stem: "Jasper Kindell owned a pair of matching antique candlesticks, which form a set and cost him £1,500 each. In 2025/26 he sold one to a collector for £4,000, and two months later sold the other to the same collector for £4,000. Ignore selling costs. What is his total chargeable gain? Give your answer to the nearest £.",
      answer: { value: 3333, dp: 0, unit: "£" },
      steps: [
        "Parts of a set sold to the same person are treated as one chattel: proceeds £8,000, cost £3,000.",
        "Normal gain = £8,000 - £3,000 = £5,000.",
        "5/3 limit = 5/3 x (£8,000 - £6,000) = £3,333.",
        "Chargeable gain = the lower, £3,333."
      ],
      why: "Selling a set piece by piece to the same buyer does not get round the £6,000 limit: the pieces are treated as one asset.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-09", o: "c3a", type: "mc", marks: 2, diff: 3,
      stem: "Imelda Sorensen, a sole trader, sold a machine used in her trade for £8,000 in 2025/26. It had cost £20,000 and she had claimed capital allowances on it. What is the capital gains result?",
      options: [
        "An allowable loss of £12,000",
        "No gain and no loss",
        "An allowable loss of £14,000",
        "An exempt disposal of a wasting chattel"
      ],
      answer: 1,
      wrong: { 0: "The loss is relieved through capital allowances, so the cost is reduced and no capital loss arises.", 2: "Deemed proceeds of £6,000 are not used here, as the proceeds exceed £6,000; in any case the capital allowances remove the loss.", 3: "A wasting chattel on which capital allowances were available is not exempt." },
      why: "For a business chattel that qualified for capital allowances, the allowable cost is reduced by the allowances, so a sale at a loss gives no gain and no loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-10", o: "c3a", type: "mc", marks: 2, diff: 1,
      stem: "A wasting chattel is tangible movable property with a predictable life of ________. Which words correctly complete this sentence?",
      options: [
        "less than 10 years",
        "50 years or less",
        "more than 50 years",
        "less than 100 years"
      ],
      answer: 1,
      wrong: { 0: "The limit is 50 years, not 10.", 2: "More than 50 years makes a chattel non-wasting.", 3: "The limit is 50 years, not 100." },
      why: "A predictable life of 50 years or less makes a chattel wasting, and wasting chattels not used in a business with capital allowances are exempt.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-11", o: "c3a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a chattel for capital gains tax?",
      options: [
        "A diamond necklace",
        "A holiday caravan",
        "A collection of first edition books",
        "A plot of garden land"
      ],
      answer: 3,
      wrong: { 0: "Jewellery is tangible movable property.", 1: "A caravan is a chattel, a wasting one.", 2: "Books are tangible movable property." },
      why: "A chattel is tangible movable property; land is immovable, so it is never a chattel.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-12", o: "c3a", type: "num", marks: 2, diff: 2,
      stem: "In 2025/26 Annika Feld sold an antique chest for £2,500, paying selling costs of £150. It had cost her £7,500. What is her allowable loss? Give your answer to the nearest £.",
      answer: { value: 1650, dp: 0, unit: "£" },
      steps: [
        "Cost over £6,000 and gross proceeds under £6,000: deemed gross proceeds £6,000.",
        "Loss = £6,000 - £150 - £7,500 = £(1,650)."
      ],
      why: "The selling costs are still deducted from the deemed proceeds of £6,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-13", o: "c3a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following disposals in 2025/26 are exempt from capital gains tax?",
      options: [
        "A racehorse sold for £80,000",
        "A sculpture bought for £2,000 and sold for £9,000",
        "A painting bought for £7,000 and sold for £6,500",
        "A Victorian grandfather clock bought for £900 and sold for £12,000",
        "A painting bought for £3,000 and sold for £6,200"
      ],
      answer: [0, 3],
      wrong: { 1: "A non-wasting chattel sold for more than £6,000: a gain, limited by the 5/3 rule.", 2: "Cost and proceeds both exceed £6,000, so the loss is computed normally.", 4: "Proceeds exceed £6,000, so the gain is chargeable, limited by the 5/3 rule." },
      why: "Racehorses and clocks (machinery) are wasting chattels and exempt, whatever the price.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-14", o: "c3a", type: "mc", marks: 2, diff: 3,
      stem: "Quillon Ferrars sold an antique cabinet in 2025/26 for £14,000. It had cost him £1,000. Ignore selling costs. What is his chargeable gain?",
      options: ["£13,000", "£13,333", "£8,000", "£14,000"],
      answer: 0,
      wrong: { 1: "This is the 5/3 limit, but the gain is the lower of the limit and the normal gain.", 2: "This is the excess of proceeds over £6,000, without the 5/3 multiple and without comparison.", 3: "This deducts no cost." },
      why: "Normal gain = £14,000 - £1,000 = £13,000. Limit = 5/3 x £8,000 = £13,333. The gain is the lower: £13,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-15", o: "c3a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about chattels true or false?",
      rows: [
        "The 5/3 limit is based on the gross proceeds of sale",
        "A boat used for private sailing is a non-wasting chattel",
        "A painting sold for £5,900 that cost £4,000 is exempt",
        "A loss on a chattel that cost £5,000 and was sold for £3,000 is allowable"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "The limit uses gross proceeds. Boats are wasting. With cost and proceeds both £6,000 or less, a disposal is exempt, so neither the painting's gain nor the £2,000 loss counts.",
      rev: ['solve', 'fact']
    },
    // c3b: private residence relief
    {
      id: "c3b-01", o: "c3b", type: "num", marks: 2, diff: 1,
      stem: "Euphemia Rook bought a house on 1 April 2016 and sold it on 31 March 2026 at a gain of £180,000. She lived in it until 31 March 2022, then let it out and lived elsewhere until the sale. What is her chargeable gain after private residence relief? Give your answer to the nearest £.",
      answer: { value: 58500, dp: 0, unit: "£" },
      steps: [
        "Ownership = 120 months.",
        "Occupation = 72 months actual + the final 9 months deemed = 81 months.",
        "Chargeable months = 120 - 81 = 39.",
        "Chargeable gain = £180,000 x 39 ÷ 120 = £58,500."
      ],
      why: "The final 9 months always count. Letting relief is not available because she did not share occupation with the tenants.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-02", o: "c3b", type: "mc", marks: 2, diff: 2,
      stem: "Lazarus Quint owned his home for 12 years, making a gain of £240,000 on its sale in 2025/26. He lived in it for 4 years, spent 5 years travelling, then lived in it again for the last 3 years. What is his chargeable gain after private residence relief?",
      options: ["£100,000", "Nil", "£60,000", "£40,000"],
      answer: 3,
      wrong: { 0: "This makes the whole 5 years chargeable; 3 years count as deemed occupation.", 1: "Only 3 years of absence for any reason are deemed occupation, not 5.", 2: "This makes 3 years chargeable instead of 2." },
      why: "He occupied the house before and after the absence, so 3 of the 5 years are deemed occupation. 2 years (24 of 144 months) are chargeable: £240,000 x 24 ÷ 144 = £40,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-03", o: "c3b", type: "mc", marks: 2, diff: 3,
      stem: "Hyacinth Dorne lived in her home for 3 years, then her employer sent her to work in another part of the UK for 5 years, after which she returned and lived in the house for 2 years before selling it. How much of the 5-year absence is chargeable?",
      options: ["1 year", "2 years", "None of it", "5 years"],
      answer: 2,
      wrong: { 0: "The year beyond the 4-year UK employment allowance is covered by the 3-year allowance for any reason.", 1: "Deemed occupation for UK employment is 4 years, and the allowances add together.", 3: "Absences for work elsewhere in the UK count as occupation up to 4 years." },
      why: "Up to 4 years working elsewhere in the UK, plus up to 3 years for any reason, are deemed occupation, as she lived there before and after. All 5 years are covered.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-04", o: "c3b", type: "num", marks: 2, diff: 3,
      stem: "Barnabas Wyld owned his house for 15 years and sold it in 2025/26 at a gain of £600,000. He lived there throughout, but for 6 of those years he let 25% of the house to a tenant while he lived in the rest, sharing occupation with the tenant. The let part was not his residence during those 6 years. What is his chargeable gain after private residence relief and letting relief? Give your answer to the nearest £.",
      answer: { value: 20000, dp: 0, unit: "£" },
      steps: [
        "Gain on the let part = £600,000 x 25% x 6 ÷ 15 = £60,000; private residence relief = £540,000.",
        "Letting relief = lowest of £540,000, £40,000 and £60,000 = £40,000.",
        "Chargeable gain = £60,000 - £40,000 = £20,000."
      ],
      why: "Because Barnabas shared occupation with his tenant, letting relief applies, capped at £40,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-05", o: "c3b", type: "mc", marks: 2, diff: 2,
      stem: "Ottoline Brewer moved out of her home in 2022 to live with her partner and let the whole house to tenants until she sold it in 2025/26. Is letting relief available on the sale?",
      options: [
        "Yes, the lowest of the relief, £40,000 and the gain on letting",
        "Yes, but limited to £40,000 for each tenant",
        "No, because she did not share occupation with the tenants",
        "No, because letting relief was abolished for all lettings"
      ],
      answer: 2,
      wrong: { 0: "Letting relief now applies only where the owner shares occupation with the tenant.", 1: "There is no per-tenant limit, and the relief is not available here.", 3: "The relief still exists, but only for shared occupation." },
      why: "Since April 2020, letting relief is given only where the owner lives in the property at the same time as the tenant.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-06", o: "c3b", type: "num", marks: 2, diff: 2,
      stem: "Cuthbert Fayre lived in his house throughout his ownership, but one room, 20% of the house, was used exclusively as his business office throughout. He sold the house in 2025/26 at a gain of £150,000. What is his chargeable gain after private residence relief? Give your answer to the nearest £.",
      answer: { value: 30000, dp: 0, unit: "£" },
      steps: [
        "The part used exclusively for business is not covered by the relief.",
        "Chargeable gain = £150,000 x 20% = £30,000."
      ],
      why: "Private residence relief covers only the part of the house used as the residence; a part used exclusively for business throughout is chargeable.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-07", o: "c3b", type: "mc", marks: 2, diff: 2,
      stem: "Florence Otieno bought a flat on 1 April 2021 and lived in it until 31 March 2024, when she bought and moved into a new home. She sold the flat on 31 March 2026 at a gain of £90,000. What is her chargeable gain after private residence relief?",
      options: ["£36,000", "Nil", "£67,500", "£22,500"],
      answer: 3,
      wrong: { 0: "This leaves out the final 9 months, which always count as occupation.", 1: "This treats the final 36 months as exempt; the period is 9 months.", 2: "This is the relief, not the chargeable gain." },
      why: "Ownership 60 months; occupation 36 + 9 = 45 months. Chargeable = £90,000 x 15 ÷ 60 = £22,500.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-08", o: "c3b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about deemed occupation. (1) An absence of any length while employed abroad can count as occupation. (2) An absence for any reason counts as occupation even if the owner never lives in the house again. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: an absence for any reason needs actual occupation afterwards; statement 1 is right.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: there is no time limit for work abroad." },
      why: "Employment abroad counts without limit. Deemed occupation for any reason needs actual occupation both before and after the absence.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-09", o: "c3b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about private residence relief true or false?",
      rows: [
        "Up to 4 years working elsewhere in the UK can be deemed occupation",
        "Only the part of an absence beyond the allowance is chargeable",
        "The final 9 months count only if the owner is living there at the time",
        "A room used exclusively for business throughout reduces the relief"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "The final 9 months always count once the house has been the main residence, even if the owner has moved out. The other statements are the rules as they apply.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-10", o: "c3b", type: "mc", marks: 2, diff: 1,
      stem: "If a house has been the owner's main residence at some time, the last ________ of ownership always count as occupation. Which words correctly complete this sentence?",
      options: ["3 months", "9 months", "18 months", "36 months"],
      answer: 1,
      wrong: { 0: "The period is 9 months.", 2: "18 months was an earlier rule.", 3: "36 months is only for owners who are disabled or in long-term care, and was the general rule long ago." },
      why: "The final 9 months of ownership always qualify for private residence relief.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-11", o: "c3b", type: "num", marks: 2, diff: 3,
      stem: "Philippa Oyelaran bought a house on 1 April 2010 and sold it on 30 September 2025 at a gain of £372,000. Her use of it is set out below. What is her chargeable gain after private residence relief? Give your answer to the nearest £.",
      table: {
        caption: "Philippa Oyelaran: use of the house",
        head: ["Period", "Use"],
        rows: [
          ["1 April 2010 - 31 March 2013", "Lived in the house"],
          ["1 April 2013 - 31 March 2017", "Employed abroad"],
          ["1 April 2017 - 31 March 2020", "Lived in the house"],
          ["1 April 2020 - 31 March 2024", "Travelled for pleasure"],
          ["1 April 2024 - 30 September 2024", "Lived in the house"],
          ["1 October 2024 - 30 September 2025", "Lived with her sister until the sale"]
        ]
      },
      answer: { value: 30000, dp: 0, unit: "£" },
      steps: [
        "Ownership = 186 months.",
        "Exempt: 36 lived + 48 abroad + 36 lived + 36 of the 48 travelling + 6 lived + the final 9 = 171 months.",
        "Chargeable: 12 months of travel + 3 months before the final 9 = 15 months.",
        "Chargeable gain = £372,000 x 15 ÷ 186 = £30,000."
      ],
      why: "Work abroad counts in full; travel counts up to 3 years, as she lived there before and after; the final 9 months always count.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-12", o: "c3b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following periods count in full as occupation for private residence relief? In each case the owner lived in the house before the period and returned to live in it afterwards.",
      options: [
        "Six years working abroad for an employer",
        "Five years of travel for pleasure",
        "Two years working as an employee in another UK city",
        "Eight years working as an employee in another UK city",
        "Four years living with a partner nearby"
      ],
      answer: [0, 2],
      wrong: { 1: "Only 3 years of absence for any reason count, not 5.", 3: "Only 4 years for work elsewhere in the UK plus 3 years for any reason, 7 in all, can count, not 8.", 4: "Only 3 of the 4 years count, under the any-reason allowance." },
      why: "Work abroad counts without limit and up to 4 years working elsewhere in the UK count, as long as the owner lived there before and after.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-13", o: "c3b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a condition or rule of private residence relief?",
      options: [
        "The final 9 months of ownership always count as occupation",
        "Deemed occupation needs actual occupation before the absence",
        "A part used exclusively for business is not covered",
        "The owner must buy another home within 3 years of the sale"
      ],
      answer: 3,
      wrong: { 0: "This is a rule of the relief.", 1: "This is a condition of deemed occupation.", 2: "This is a rule of the relief." },
      why: "Private residence relief does not depend on buying another home; it depends on occupation of the house sold.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-14", o: "c3b", type: "mc", marks: 2, diff: 3,
      stem: "Rupert Sandoval bought a house and lived in it for 2 years. He then went travelling for 4 years and sold the house while still abroad, never having returned, at a gain of £144,000. What is his chargeable gain after private residence relief?",
      options: ["£6,000", "£96,000", "£78,000", "Nil"],
      answer: 2,
      wrong: { 0: "This treats 3 years of travel as deemed occupation, but he never lived there again.", 1: "This leaves out the final 9 months, which always count.", 3: "Most of the absence is chargeable, as he never returned." },
      why: "Ownership 72 months; the travel is not deemed occupation because he did not return. Exempt = 24 + 9 = 33 months. Chargeable = £144,000 x 39 ÷ 72 = £78,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-15", o: "c3b", type: "num", marks: 2, diff: 2,
      stem: "Adelaide Prowse owned her house for 14 years, making a gain of £336,000 on its sale in 2025/26. She lived there throughout, but for 4 of those years she let 35% of the house to a tenant while she lived in the rest, sharing occupation with the tenant. The let part was not her residence during those years, and none of the letting years fell in her final 9 months of ownership. What is her letting relief? Give your answer to the nearest £.",
      answer: { value: 33600, dp: 0, unit: "£" },
      steps: [
        "Gain on the let part = £336,000 x 35% x 4 ÷ 14 = £33,600.",
        "Private residence relief = £336,000 - £33,600 = £302,400.",
        "Letting relief = lowest of £302,400, £40,000 and £33,600 = £33,600, leaving no chargeable gain."
      ],
      why: "Letting relief is the lowest of the private residence relief, £40,000 and the gain on the let part.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-16",
      o: "c3a",
      type: "num",
      marks: 2,
      diff: 2,
      stem: "Perpetua Lindqvist retired from the music business in 2024. On 1 October 2025 she sold a copyright in a collection of song lyrics for £30,000. She had bought it on 1 October 2019 for £24,000, when it had an unexpired life of 16 years. In the same month she sold an antique vase for £5,800 that had cost her £2,000. What is Perpetua's chargeable gain on the copyright? Give your answer to the nearest £.",
      answer: { value: 15000, dp: 0, unit: "£" },
      steps: [
        "A copyright with 50 years or less to run is a wasting asset, but not a chattel, so it is chargeable.",
        "Six years have passed, so 10 of the 16 years remain: allowable cost = £24,000 x 10 ÷ 16 = £15,000.",
        "Gain = £30,000 - £15,000 = £15,000.",
        "The vase (proceeds and cost both £6,000 or less) is exempt and does not affect the answer."
      ],
      why: "The cost of a wasting asset that is not a chattel is written off on a straight line over its life; only the part for the remaining life is deducted.",
      rev: []
    },
    {
      id: "c3a-17",
      o: "c3a",
      type: "mc",
      marks: 2,
      diff: 2,
      stem: "On 1 July 2021 Hollis Quarrie, a former publisher, paid £42,000 for the copyright in a series of travel guides, which then had an unexpired life of 21 years. He sold the copyright on 1 July 2025 for £50,000, paying no selling costs. He has taxable income of £60,000 in 2025/26. What allowable cost is deducted in working out Hollis's chargeable gain on the copyright?",
      options: ["£8,000", "£34,000", "£42,000", "£32,000"],
      answer: 1,
      wrong: {
        "0": "£8,000 is the part of the cost that has wasted away (£42,000 x 4 ÷ 21), not the part deducted.",
        "2": "A copyright is a wasting asset: only the cost for its remaining life is deducted, not the full £42,000.",
        "3": "Four years have passed, leaving 17 years, not 16: £42,000 x 17 ÷ 21 = £34,000."
      },
      why: "Allowable cost = cost x remaining life ÷ life when acquired = £42,000 x 17 ÷ 21 = £34,000, as the cost of a wasting asset wastes away evenly.",
      rev: []
    },
    {
      id: "c3a-18",
      o: "c3a",
      type: "mr",
      marks: 2,
      diff: 2,
      stem: "Ottoline Barraclough owns the copyright in a textbook, which has 30 years left to run, and plans to sell it in 2025/26. Which TWO of the following statements about the sale are correct?",
      options: [
        "The sale is exempt, as for a wasting chattel",
        "The copyright is a wasting asset",
        "The cost is written off at 18% a year on a reducing balance",
        "Only the part of the cost for the remaining life is deducted",
        "The gain is limited to 5/3 of the proceeds above £6,000"
      ],
      answer: [1, 3],
      wrong: {
        "0": "Only wasting chattels (tangible movable property) are exempt; a copyright is intangible, so its sale is chargeable.",
        "2": "The 18% reducing balance is the main pool writing down allowance; a wasting asset's cost wastes away on a straight line.",
        "4": "The 5/3 limit applies only to non-wasting chattels sold for over £6,000."
      },
      why: "An asset with a predictable life of 50 years or less is wasting. A wasting asset that is not a chattel is chargeable, with its cost restricted by remaining life over life at acquisition.",
      rev: []
    },
    {
      id: "c3a-19",
      o: "c3a",
      type: "mc",
      marks: 2,
      diff: 3,
      stem: "On 1 January 2018 Ivo Castellan bought the copyright in a set of photographs for £18,000, when it had an unexpired life of 12 years. Demand for the photographs fell, and on 1 January 2026 he sold the copyright for £5,000. He made no other disposals in 2025/26 and has taxable income of £45,000. What is the capital gains result of the sale of the copyright?",
      options: [
        "An allowable loss of £13,000",
        "No gain and no loss, as the proceeds are deemed to be £6,000",
        "An allowable loss of £1,000",
        "An exempt disposal, as the copyright is a wasting asset"
      ],
      answer: 2,
      wrong: {
        "0": "The full cost of £18,000 cannot be used: only the cost for the 4 years left, £6,000, is deducted.",
        "1": "Deemed proceeds of £6,000 apply to chattels that cost over £6,000; a copyright is not a chattel.",
        "3": "Only wasting chattels are exempt; a copyright is a chargeable wasting asset."
      },
      why: "Eight of the 12 years have passed: allowable cost = £18,000 x 4 ÷ 12 = £6,000, so the loss is £5,000 - £6,000 = £(1,000).",
      rev: []
    }
  ],
  mtq: [
    {
      id: "mtq-c3-01", area: "c", o: ["c3a", "c3b"],
      scenario: "Leontyne Mutasa sold her house on 31 March 2026 for £427,000, paying selling costs of £6,000. She had bought it on 1 October 2011 for £160,000. Her use of the house is set out below. She has no other home that she owns. In 2025/26 she also sold an antique painting for £8,700, paying 5% commission; it had cost her £2,100. She also sold an antique grandfather clock for £15,000 that had cost her £3,000.",
      table: {
        caption: "Leontyne Mutasa: use of the house",
        head: ["Period", "Months", "Use"],
        rows: [
          ["1 Oct 2011 - 30 Sep 2014", "36", "Lived in the house"],
          ["1 Oct 2014 - 30 Sep 2019", "60", "Employed in another part of the UK"],
          ["1 Oct 2019 - 31 Mar 2022", "30", "Lived in the house"],
          ["1 Apr 2022 - 31 Mar 2024", "24", "Travelled for pleasure"],
          ["1 Apr 2024 - 30 Jun 2024", "3", "Lived in the house"],
          ["1 Jul 2024 - 31 Mar 2026", "21", "Lived with her son until the sale"]
        ]
      },
      items: [
        {
          id: "mtq-c3-01-1", type: "mc", marks: 2, diff: 2,
          stem: "How many of the 60 months Leontyne was employed in another part of the UK count as deemed occupation?",
          options: ["48 months", "36 months", "60 months", "None"],
          answer: 2,
          wrong: { 0: "48 months is the UK employment allowance, but the other 12 months fall within the 3-year allowance for any reason.", 1: "36 months is the any-reason allowance alone.", 3: "She lived there before and after, so the absence qualifies." },
          why: "48 months count for working elsewhere in the UK and the remaining 12 months under the 3-year allowance for any reason.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c3-01-2", type: "num", marks: 2, diff: 3,
          stem: "For this task only, ignore the absences and assume Leontyne lived in the house throughout from 1 October 2011 to 30 June 2024. What is her chargeable gain on the house after private residence relief? Give your answer to the nearest £.",
          answer: { value: 18000, dp: 0, unit: "£" },
          steps: [
            "Gain = £427,000 - £6,000 - £160,000 = £261,000.",
            "Ownership 174 months; the 153 months to 30 June 2024 are occupation.",
            "Last 21 months: the final 9 count; 12 are chargeable.",
            "Chargeable gain = £261,000 x 12 ÷ 174 = £18,000."
          ],
          why: "The final 9 months always count as occupation, so only the 12 months after she moved out and before those 9 are chargeable; the gain is shared by months of ownership.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c3-01-3", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Leontyne's house true or false?",
          rows: [
            "If she had never lived in the house again after the travel, the travel period would not have been deemed occupation",
            "All of the last 21 months are covered by the relief",
            "Letting relief would be available if she had let the house to tenants after moving out"
          ],
          cols: ["True", "False"],
          answer: [0, 1, 1],
          why: "Deemed occupation for any reason needs actual occupation afterwards. Only the final 9 months of the last 21 are covered. Letting relief needs shared occupation with the tenant.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c3-01-4", type: "num", marks: 2, diff: 2,
          stem: "What is Leontyne's chargeable gain on the antique painting? Give your answer to the nearest £.",
          answer: { value: 4500, dp: 0, unit: "£" },
          steps: [
            "Normal gain = £8,700 - £435 commission - £2,100 = £6,165.",
            "5/3 limit = 5/3 x (£8,700 - £6,000) = £4,500.",
            "Chargeable gain = the lower, £4,500."
          ],
          why: "A non-wasting chattel sold for over £6,000 that cost £6,000 or less: the gain is limited to 5/3 of the gross proceeds above £6,000.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c3-01-5", type: "mc", marks: 2, diff: 2,
          stem: "How is the sale of the grandfather clock treated?",
          options: [
            "A chargeable gain of £12,000",
            "A gain limited to 5/3 x (£15,000 - £6,000)",
            "Exempt, as a clock is machinery and so a wasting chattel",
            "Exempt, because the clock is over 50 years old"
          ],
          answer: 2,
          wrong: { 0: "A clock is a wasting chattel, so no chargeable gain arises.", 1: "The 5/3 limit is for non-wasting chattels.", 3: "Age is not the test: the test is predictable life, and machinery is always treated as wasting." },
          why: "Machinery, including clocks, is always treated as having a predictable life of 50 years or less, so the clock is an exempt wasting chattel.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: []
};
