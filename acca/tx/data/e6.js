// ACCA TX-UK part E6: Corporation tax planning. Original content (see acca/tools/FORMAT.md).
(window.ACCA_TX_DATA = window.ACCA_TX_DATA || {}).e6 = {
  lessons: {
    e6a: {
      cap: "Planning for companies",
      tldr: "Time spending and losses to hit the highest rate, use group reliefs and keep within limits, so tax is lower or paid later.",
      icon: "target",
      points: [
        { h: "Know the marginal rate", t: "A deduction is worth **19%**, **25%** or **26.5%** of its amount, depending on where profits sit. Relief that takes profits below the lower limit is worth only 19%." },
        { h: "Time capital spending", t: "Buying plant a day **before** the year end brings allowances forward a whole year. AIA covers £1,000,000; new main pool plant gets **full expensing** (100%), new special rate plant a 50% FYA." },
        { h: "Use the AIA well", t: "Set the AIA against **special rate** spending first (6% WDA otherwise); new main pool plant can still be fully expensed. Full-expensed assets give a balancing charge when sold." },
        { h: "Choose the loss claim", t: "A trading loss can go against current profits, then back **12 months**, or forward against total profits. Weigh the rate saved, how soon relief comes, and wasting the lower limit." },
        { h: "Use the group", t: "Surrender losses to group companies in the **marginal band** first. Elect to match one member's capital loss with another's gain, and roll gains over into another member's assets." },
        { h: "Watch the limits", t: "Each extra related 51% group company cuts every company's limits. A **dormant** company does not count, and a short accounting period scales the limits down." },
        { h: "Pay in the period", t: "A qualifying charitable donation is deducted only when **paid** in the period, not when accrued. A capital loss helps only if realised in the same period as a gain, or later." },
        { h: "Defer gains", t: "Reinvest proceeds in qualifying assets from 1 year before to 3 years after a sale. A depreciating asset (life 60 years or less) only holds the gain over, for up to 10 years." }
      ],
      visual: {
        kind: "compare", title: "Planning moves and their effect",
        cols: ["Move", "Effect"],
        rows: [
          { h: "Capital spending", cells: ["Buy new plant before the year end", "Allowances a year earlier"] },
          { h: "Losses", cells: ["Pick claim by rate and timing", "Relief at 25% or 26.5% rather than 19%"] },
          { h: "Group relief", cells: ["Surrender to marginal band companies", "Saves 26.5% a pound"] },
          { h: "Capital losses", cells: ["Elect to match within gains group", "Gain covered now"] },
          { h: "Donations", cells: ["Pay before the year end", "Deduction this period"] },
          { h: "Rollover relief", cells: ["Reinvest within the time window", "Gain deferred"] }
        ]
      },
      terms: [
        { t: "Full expensing", d: "A 100% first-year allowance for companies on new and unused main pool plant and machinery, other than cars." },
        { t: "Marginal rate of corporation tax", d: "The tax on an extra £1 of profit: 26.5% when augmented profits fall between the lower and upper limits." },
        { t: "Depreciating asset", d: "An asset with an expected life of 60 years or less, into which a gain can only be held over, not rolled over." },
        { t: "Tax planning", d: "Arranging affairs within the law, using reliefs as intended, to reduce or delay tax." }
      ],
      example: {
        scenario: "Zorvatti Ltd, with no related 51% group companies and no dividend income, expects taxable total profits of £190,000 for the year ended 31 March 2026. It plans to buy new machinery for £36,000 and could do so on 28 March 2026 or 4 April 2026.",
        steps: [
          "Without the purchase: tax = £47,500 - (£250,000 - £190,000) x 3/200 = £46,600.",
          "Buying on 28 March gives full expensing of £36,000 this year: TTP falls to £154,000.",
          "Tax = £38,500 - (£250,000 - £154,000) x 3/200 = £37,060.",
          "Saving this year = £9,540, which is £36,000 x 26.5%; buying on 4 April delays the relief by a year."
        ],
        answer: "Buying before the year end saves £9,540 of tax for the year to 31 March 2026, a year sooner."
      },
      traps: [
        { wrong: "A deduction always saves 25%.", right: "It saves 26.5% in the marginal band and only 19% below the lower limit." },
        { wrong: "Claim the 50% FYA on special rate plant rather than the AIA.", right: "The AIA gives 100% and should go to special rate spending first." },
        { wrong: "Carry a loss back whenever possible.", right: "Compare rates saved and timing; a carry back may only save 19%." },
        { wrong: "An accrued charitable donation is deductible.", right: "Only donations paid in the period are deducted." },
        { wrong: "Dividends paid reduce corporation tax.", right: "Dividends are paid out of taxed profits and give no deduction." }
      ],
      check: {
        q: "A company's augmented profits are £150,000, with no related companies. What is £10,000 of extra deductions worth in tax?",
        options: ["£1,900", "£2,500", "£2,650"],
        answer: 2,
        why: "Profits are in the marginal band, where the marginal rate is 26.5%: £10,000 x 26.5% = £2,650."
      }
    }
  },
  questions: [
    {
      id: "e6a-01", o: "e6a", type: "num", marks: 2, diff: 2,
      stem: "Ozvarin Ltd expects taxable total profits of £200,000 for the year ended 31 March 2026 before buying new, unused machinery costing £60,000, which will go into its main pool. It has no related 51% group companies and no dividend income. If it buys the machinery before 31 March 2026 and claims full expensing, how much corporation tax will it save for the year? Give your answer to the nearest £.",
      answer: { value: 15900, dp: 0, unit: "£" },
      steps: [
        "Without the purchase: £200,000 x 25% - (£250,000 - £200,000) x 3/200 = £50,000 - £750 = £49,250.",
        "With full expensing TTP = £140,000: £35,000 - (£250,000 - £140,000) x 3/200 = £35,000 - £1,650 = £33,350.",
        "Saving = £49,250 - £33,350 = £15,900."
      ],
      why: "Full expensing gives a 100% deduction for new main pool plant. Both before and after, profits are in the marginal band, so the saving is £60,000 x 26.5%.",
      rev: ['solve', 'fact']
    },
    {
      id: "e6a-02", o: "e6a", type: "mc", marks: 2, diff: 2,
      stem: "Hatzenda Ltd spends £40,000 on new integral features (special rate pool) in its year ended 31 March 2026 and has no other capital spending. What are the most capital allowances it can claim on them for the year?",
      options: ["£21,200", "£20,000", "£2,400", "£40,000"],
      answer: 3,
      wrong: { 0: "This claims the 50% FYA and a 6% WDA on the rest; the AIA gives more.", 1: "This is the 50% FYA alone.", 2: "This is a 6% WDA alone." },
      why: "The AIA of up to £1,000,000 gives 100% on special rate spending, better than the 50% first-year allowance, so the whole £40,000 is deducted.",
      rev: ['solve', 'fact']
    },
    {
      id: "e6a-03", o: "e6a", type: "mc", marks: 2, diff: 2,
      stem: "Ladvorin Ltd made a trading loss of £50,000 in the year ended 31 March 2026 and has no other income in that year. Its taxable total profits were £400,000 in the previous year, and it expects profits of £40,000 next year. It has no related 51% group companies or dividend income. Which use of the loss saves the most tax?",
      options: [
        "Carry it back against the previous year's profits",
        "Carry it forward against next year's profits",
        "Leave it unclaimed until profits recover",
        "Carry it forward and claim only £10,000 next year"
      ],
      answer: 0,
      wrong: { 1: "Next year's profits are below £50,000, so relief would save only 19%, and later.", 2: "Relief delayed is worth less, and a carry back must be claimed within the time limit.", 3: "Restricting the claim only delays relief further." },
      why: "Carrying back saves 25% (the previous year's profits stay above £250,000 after the claim) and gives a repayment now; carrying forward saves only 19% and later.",
      rev: ['solve', 'fact']
    },
    {
      id: "e6a-04", o: "e6a", type: "num", marks: 2, diff: 2,
      stem: "Larquessa Ltd made a trading loss of £80,000 in the year ended 31 March 2026, with no other income in that year. Its taxable total profits for the year ended 31 March 2025 were £300,000. It has no related 51% group companies or dividend income. How much tax is repaid if it carries the whole loss back? Give your answer to the nearest £.",
      answer: { value: 20450, dp: 0, unit: "£" },
      steps: [
        "Tax originally due for the year ended 31 March 2025: £300,000 x 25% = £75,000 (above the upper limit).",
        "TTP after the claim = £300,000 - £80,000 = £220,000, in the marginal band: £55,000 - (£250,000 - £220,000) x 3/200 = £55,000 - £450 = £54,550.",
        "Repayment = £75,000 - £54,550 = £20,450."
      ],
      why: "A carry-back claim reduces the previous year's total profits. The first £50,000 removes profit taxed at 25% and the next £30,000 profit in the marginal band at 26.5%: £12,500 + £7,950 = £20,450.",
      rev: ['solve', 'fact']
    },
    {
      id: "e6a-05", o: "e6a", type: "num", marks: 2, diff: 3,
      stem: "Nethravo Ltd has taxable total profits of £60,000 for the year ended 31 March 2026 and no dividend income. It has had no related companies, but plans to buy 100% of a trading company; assume the subsidiary would count as a related 51% group company for the whole year. By how much would Nethravo's own corporation tax for the year rise? Give your answer to the nearest £.",
      answer: { value: 1875, dp: 0, unit: "£" },
      steps: [
        "Alone: £15,000 - (£250,000 - £60,000) x 3/200 = £15,000 - £2,850 = £12,150.",
        "With one related company the upper limit is £125,000: £15,000 - (£125,000 - £60,000) x 3/200 = £15,000 - £975 = £14,025.",
        "Increase = £14,025 - £12,150 = £1,875."
      ],
      why: "A related 51% group company halves the limits, cutting marginal relief, so a trading subsidiary costs Nethravo tax even before its own profits are counted.",
      rev: ['solve', 'fact']
    },
    {
      id: "e6a-06", o: "e6a", type: "mc", marks: 2, diff: 2,
      stem: "Quinvaro Ltd owns 100% of Ravezza Ltd, which has been dormant for the whole year. Quinvaro's directors are considering whether to liquidate Ravezza to raise Quinvaro's corporation tax limits. Which statement is correct?",
      options: [
        "Liquidating Ravezza would double Quinvaro's limits",
        "Ravezza counts as a related company until it is liquidated",
        "Ravezza would count only if it were resident overseas",
        "Liquidating Ravezza would not change the limits"
      ],
      answer: 3,
      wrong: { 0: "Ravezza is already left out because it is dormant, so the limits are already the full ones.", 1: "Dormant companies are not counted as related 51% group companies.", 2: "Residence does not matter; a dormant company is left out wherever it is resident." },
      why: "A company that is dormant throughout the period is not a related 51% group company, so Quinvaro already has the full limits.",
      rev: ['solve', 'fact']
    },
    {
      id: "e6a-07", o: "e6a", type: "mc", marks: 2, diff: 1,
      stem: "Selvoria Ltd, with a year ending 31 March 2026, has promised £8,000 to a charity. Its accounts will include an accrual for the donation at the year end, and it plans to pay on 15 April 2026. What is the effect on its taxable total profits for the year ended 31 March 2026?",
      options: [
        "A deduction of £8,000, as the donation is accrued",
        "A deduction of £8,000 once the payment is made",
        "A deduction of £4,000, half the donation",
        "None this year; it is deducted when paid"
      ],
      answer: 3,
      wrong: { 0: "Qualifying charitable donations are deducted only when paid, not when accrued.", 1: "The deduction falls in the period of payment, which would be the next year.", 2: "There is no partial deduction; the rule turns on when the donation is paid." },
      why: "Qualifying charitable donations are deducted from total profits in the accounting period in which they are paid, so paying before the year end brings the deduction forward.",
      rev: ['solve', 'fact']
    },
    {
      id: "e6a-08", o: "e6a", type: "mc", marks: 2, diff: 2,
      stem: "Tilvanza Ltd made a capital loss of £30,000 in the year ended 31 March 2026 and has no chargeable gains that year. Its taxable total profits are £150,000 from trading. Which statement about the capital loss is correct?",
      options: [
        "Only future chargeable gains can absorb it",
        "It can be set against the trading profits of £150,000",
        "It can be carried back against gains of the previous year",
        "It can be surrendered to a group company as group relief"
      ],
      answer: 0,
      wrong: { 1: "Capital losses are set only against chargeable gains, never income.", 2: "Capital losses cannot be carried back.", 3: "Capital losses cannot be group relieved; a gains group election matches them instead." },
      why: "A company's capital loss is set against gains of the same period and any excess is carried forward against future gains, so realising a gain in the same group or period is how it is used.",
      rev: ['solve', 'fact']
    },
    {
      id: "e6a-09", o: "e6a", type: "mc", marks: 2, diff: 2,
      stem: "Ultravia Ltd sold a factory in June 2025 at a gain of £100,000 and spent all the proceeds in January 2026 on a 40-year lease of new premises used in its trade. What happens to the gain if relief is claimed?",
      options: [
        "It is rolled over, reducing the cost of the lease",
        "It is held over for up to 10 years",
        "It is exempt because all the proceeds were reinvested",
        "It is chargeable now, as a lease never qualifies"
      ],
      answer: 1,
      wrong: { 0: "A 40-year lease is a depreciating asset, so the gain is frozen, not deducted from its cost.", 2: "Reinvestment defers a gain; it never makes it exempt.", 3: "A lease of land qualifies; a short one is treated as a depreciating asset." },
      why: "A lease of 60 years or less is a depreciating asset: the gain is held over until the earliest of its sale, ceasing to use it in the trade, or 10 years after its purchase.",
      rev: ['solve', 'fact']
    },
    {
      id: "e6a-10", o: "e6a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about corporation tax planning true or false?",
      rows: [
        "Buying plant one day before the year end instead of one day after brings the allowance forward by a year.",
        "Extra deductions save 26.5% for a company whose augmented profits are in the marginal relief band.",
        "Paying a larger dividend to shareholders reduces the company's corporation tax.",
        "Claiming the 50% first-year allowance on special rate plant always gives more relief than the AIA."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Allowances depend on the period of spending. The marginal rate in the band is 26.5%. Dividends are not deductible. The AIA gives 100%, more than the 50% FYA.",
      rev: ['solve', 'fact']
    },
    {
      id: "e6a-11", o: "e6a", type: "mr", marks: 2, diff: 2,
      stem: "Wenzaro Ltd has taxable total profits in the marginal relief band for the year ending 31 March 2026. Which TWO actions taken before that date would reduce its corporation tax for the year?",
      options: [
        "Buying new, unused machinery for the trade",
        "Paying a dividend to its shareholders",
        "Paying a qualifying charitable donation",
        "Agreeing terms to sell a building at a loss, with the unconditional contract signed in May 2026",
        "Revaluing its freehold office upwards in its accounts"
      ],
      answer: [0, 2],
      wrong: { 1: "A dividend is a distribution of profit, not a deduction.", 3: "The disposal date is the date of the unconditional contract, May 2026, so any loss falls in the next period.", 4: "A revaluation is an accounting entry with no effect on taxable total profits." },
      why: "New main pool plant is fully expensed and donations paid in the period are deducted, both giving relief in this period at 26.5%.",
      rev: ['solve', 'fact']
    },
    {
      id: "e6a-12", o: "e6a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about planning a company's reliefs. (1) A company need not claim all the capital allowances available to it in a period. (2) A trading loss carried forward can be set against the company's total profits of later periods, not only its trading profits. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct for losses carried forward under the current rules.", 1: "Statement 1 is also correct: allowances are claimed, and a smaller claim may be made.", 3: "Both statements are correct." },
      why: "Capital allowances are optional, so a smaller claim keeps more tax written down value for later. Trading losses carried forward can be set against total profits of later periods.",
      rev: ['solve', 'fact']
    },
    {
      id: "e6a-13", o: "e6a", type: "num", marks: 2, diff: 2,
      stem: "Yevarin Ltd expects taxable total profits of £90,000 for the year ended 31 March 2026, with no dividend income and no related 51% group companies. It is deciding whether to buy new, unused main pool plant costing £40,000 in March 2026 or in April 2026. How much corporation tax for the year ended 31 March 2026 is saved by buying in March and claiming full expensing? Give your answer to the nearest £.",
      answer: { value: 10600, dp: 0, unit: "£" },
      steps: [
        "Without the purchase: £22,500 - (£250,000 - £90,000) x 3/200 = £22,500 - £2,400 = £20,100.",
        "With full expensing TTP = £50,000, not above the lower limit: £50,000 x 19% = £9,500.",
        "Saving = £20,100 - £9,500 = £10,600."
      ],
      why: "The whole £40,000 comes off profit taxed at the marginal rate of 26.5% (£90,000 down to £50,000), so the saving is £40,000 x 26.5% = £10,600.",
      rev: ['solve', 'fact']
    },
    {
      id: "e6a-14", o: "e6a", type: "mc", marks: 2, diff: 3,
      stem: "Zenvaro Ltd owns 100% of Ansvella Ltd; there are no other companies. For the year ended 31 March 2026, Zenvaro's taxable total profits are £28,000 and Ansvella has a trading loss of £20,000 that it could surrender or carry forward. Ansvella expects profits of £300,000 next year. Neither company has dividend income. What should the group do with the loss?",
      options: [
        "Surrender all £20,000 to Zenvaro",
        "Surrender £3,000 to Zenvaro and carry £17,000 forward",
        "Carry all £20,000 forward against Ansvella's profits next year",
        "Surrender £8,000 to Zenvaro and carry £12,000 forward"
      ],
      answer: 1,
      wrong: { 0: "Once Zenvaro falls below its lower limit of £25,000, the remaining £17,000 would save only 19%, against 25% next year in Ansvella.", 2: "The first £3,000 would save 26.5% in Zenvaro now, more than the 25% it saves next year.", 3: "The £5,000 that takes Zenvaro below £25,000 would save only 19%, less than the 25% next year." },
      why: "Two companies give limits of £25,000 and £125,000. Zenvaro's £3,000 above the lower limit saves 26.5% now; the rest saves 25% next year in Ansvella, against 19% in Zenvaro below £25,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "e6a-15", o: "e6a", type: "mc", marks: 2, diff: 1,
      stem: "Burvanto Ltd sold a warehouse at a gain on 1 October 2025 and wants to roll the gain over. Which is the latest date by which a member of its gains group can buy a qualifying replacement?",
      options: ["30 September 2026", "30 September 2027", "30 September 2028", "30 September 2030"],
      answer: 2,
      wrong: { 0: "This is one year after the sale; the window runs for three years after.", 1: "This is two years after the sale.", 3: "Ten years is the longest a gain on a depreciating asset can be held over, not the reinvestment window." },
      why: "Replacement assets must be acquired from 12 months before to 36 months after the disposal: by 30 September 2028.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-e6-01", area: "e", o: ["e6a", "e4a"],
      scenario: "Kevraxa Ltd, a trading company with no related 51% group companies and no dividend income, expects taxable total profits of £170,000 for the year ended 31 March 2026. This includes a chargeable gain of £20,000 on the sale of an investment in August 2025. The finance director is considering three actions before the year end: buying new, unused machinery for £30,000 (main pool); paying £6,000 promised to a charity, which would otherwise be paid in April 2026; and selling shares in an unquoted company that would realise a capital loss of £12,000. Kevraxa was not a large company last year.",
      items: [
        {
          id: "mtq-e6-01-1", type: "num", marks: 2, diff: 1,
          stem: "What is Kevraxa's corporation tax liability for the year if it takes none of the actions? Give your answer to the nearest £.",
          answer: { value: 41300, dp: 0, unit: "£" },
          steps: [
            "Augmented profits = £170,000, in the marginal relief band.",
            "Tax = £170,000 x 25% - (£250,000 - £170,000) x 3/200 = £42,500 - £1,200 = £41,300."
          ],
          why: "With no dividends TTP equals augmented profits, so marginal relief is (upper limit - TTP) x 3/200.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e6-01-2", type: "num", marks: 2, diff: 2,
          stem: "Taking only the machinery purchase, how much corporation tax would Kevraxa save for the year? Give your answer to the nearest £.",
          answer: { value: 7950, dp: 0, unit: "£" },
          steps: [
            "Full expensing gives £30,000: TTP falls from £170,000 to £140,000, still in the marginal band.",
            "Tax after = £35,000 - (£250,000 - £140,000) x 3/200 = £33,350.",
            "Saving = £41,300 - £33,350 = £7,950 (£30,000 x 26.5%)."
          ],
          why: "New main pool plant qualifies for full expensing, and every pound of it comes off profit taxed at the marginal rate of 26.5%.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e6-01-3", type: "mc", marks: 2, diff: 1,
          stem: "How is the £6,000 charitable donation treated if Kevraxa pays it in April 2026 rather than before the year end?",
          options: [
            "Deducted in the year ended 31 March 2026, as it was promised in that year",
            "Deducted in the year ending 31 March 2027",
            "Not deductible at all, as it was paid late",
            "Deducted half in each year"
          ],
          answer: 1,
          wrong: { 0: "A qualifying charitable donation is deducted when paid, not when promised or accrued.", 2: "It remains a qualifying donation; it is simply deducted in the year of payment.", 3: "There is no apportionment; the whole amount falls in the year it is paid." },
          why: "Qualifying charitable donations are deducted in the accounting period of payment, so paying in March brings £6,000 of relief into this year.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e6-01-4", type: "mc", marks: 2, diff: 2,
          stem: "Taking only the sale of the unquoted shares, how much corporation tax would Kevraxa save for the year?",
          options: ["£3,180", "£3,000", "£2,280", "Nil"],
          answer: 0,
          wrong: { 1: "This uses the main rate of 25%; Kevraxa's profits are in the marginal band.", 2: "This uses the small profits rate of 19%.", 3: "The loss can be set against the £20,000 gain of the same period, so it saves tax now." },
          why: "The £12,000 capital loss is set against the £20,000 gain of the same period, cutting TTP to £158,000, still in the marginal band: £12,000 x 26.5% = £3,180.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e6-01-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Kevraxa's plans true or false?",
          rows: [
            "If Kevraxa bought the machinery on 2 April 2026, the allowance would fall in the following year.",
            "If the shares were sold in April 2026, the capital loss could be carried back against the August 2025 gain.",
            "Kevraxa's tax for the year is due on 1 January 2027.",
            "Paying a dividend before the year end would reduce Kevraxa's taxable total profits."
          ],
          cols: ["True", "False"],
          answer: [0, 1, 0, 1],
          why: "Allowances depend on the date of spending. Capital losses cannot be carried back. A company that is not large pays 9 months and 1 day after the period. Dividends are not deductible.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: []
};
