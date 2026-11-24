// ACCA TX-UK part C5: Capital gains tax payable. Original content (see acca/tools/FORMAT.md). Finance Act 2025, tax
// year 2025/26 (rates 18% and 24%; business asset disposal relief and investors' relief at 14%).
(window.ACCA_TX_DATA = window.ACCA_TX_DATA || {}).c5 = {
  lessons: {
    c5a: {
      cap: "CGT payable",
      tldr: "Taxable gains in the unused basic rate band pay 18%, the rest 24%; gift aid and personal pension payments extend the band.",
      icon: "money",
      points: [
        { h: "Taxable gains", t: "Net chargeable gains (after current-year and brought forward losses) **less the annual exempt amount of £3,000**. An unused exempt amount is lost: it cannot be carried forward or transferred." },
        { h: "The top slice", t: "Gains are taxed as if they sat **on top of taxable income**. Find how much of the **£37,700 basic rate band** taxable income has left unused." },
        { h: "Two rates", t: "Taxable gains within the unused basic rate band are taxed at **18%**; gains above it at **24%**. These rates apply to all gains in 2025/26, including residential property." },
        { h: "Taxable income, not total", t: "Use **taxable income** (after the personal allowance) to measure the band used. Someone with income below the personal allowance has the whole £37,700 for gains." },
        { h: "Extending the band", t: "**Gift aid** donations and **personal pension** contributions extend the basic rate band by their **gross** amount (the payment x 100/80), leaving more gains at 18%." },
        { h: "Best use of exemption", t: "The annual exempt amount and losses may be set against gains in the way that saves most tax: against gains taxed at **24%** before those at a lower rate." },
        { h: "Paying the tax", t: "CGT for 2025/26 is paid by **31 January 2027** under self-assessment, in one sum, not by payments on account (gains on UK residential property have their own earlier payment rule)." }
      ],
      visual: {
        kind: "flow", title: "From gains to capital gains tax",
        steps: [
          { h: "Net gains", t: "Gains less current-year and brought forward losses" },
          { h: "Less £3,000", t: "The annual exempt amount" },
          { h: "Unused basic rate band", t: "£37,700 plus any gross gift aid or pension payment, less taxable income" },
          { h: "18% then 24%", t: "18% on gains within the band, 24% on the rest" }
        ]
      },
      terms: [
        { t: "Unused basic rate band", d: "The part of the £37,700 basic rate band not taken up by taxable income; taxable gains within it pay 18%." },
        { t: "Extended basic rate band", d: "The basic rate band increased by the gross amount of gift aid donations and personal pension contributions." },
        { t: "Capital gains tax", d: "The tax individuals pay on their taxable gains, at 18% and 24% in 2025/26." }
      ],
      example: {
        scenario: "In 2025/26 Rosalyn Chaudhry has taxable income of £34,200 and made gains of £21,500. She paid £2,000 to a charity under gift aid.",
        steps: [
          "Taxable gains = £21,500 - £3,000 = £18,500.",
          "Gross gift aid = £2,000 x 100/80 = £2,500, so her basic rate band is £37,700 + £2,500 = £40,200.",
          "Unused band = £40,200 - £34,200 = £6,000.",
          "CGT = £6,000 x 18% = £1,080, plus £12,500 x 24% = £3,000.",
          "Total CGT = £4,080, due by 31 January 2027."
        ],
        answer: "Rosalyn's capital gains tax for 2025/26 is £4,080."
      },
      traps: [
        { wrong: "Measure the band against total income.", right: "Use taxable income, after the personal allowance." },
        { wrong: "Gains are taxed at income tax rates.", right: "They are taxed at 18% and 24%." },
        { wrong: "Extend the band by the amount paid to the pension.", right: "Extend it by the gross amount, the payment x 100/80." },
        { wrong: "Unused exempt amount carries forward.", right: "It is lost at the end of the tax year." }
      ],
      check: {
        q: "An individual's taxable income uses all of the basic rate band. At what rate are her taxable gains taxed in 2025/26?",
        options: ["18%", "24%", "40%"],
        answer: 1,
        why: "With no basic rate band left, all taxable gains are taxed at the higher rate of capital gains tax, 24%."
      }
    },
    c5b: {
      cap: "BADR and investors",
      tldr: "Business asset disposal relief and investors' relief tax qualifying gains at 14%, each up to £1,000,000 of gains in a lifetime.",
      icon: "growth",
      points: [
        { h: "What BADR covers", t: "Business asset disposal relief: disposal of **all or part of a business** (sole trade or partnership share) owned for **2 years**, or of its assets within **3 years after it ceased**." },
        { h: "Shares in a personal company", t: "Shares in a **trading company** where, for **2 years** before the sale, the individual held **at least 5%** of the ordinary shares and votes and was an **officer or employee**." },
        { h: "Not single assets", t: "Selling **one asset** of a continuing business (a van, a shop building) does not qualify: it must be the business, or a part that could run on its own." },
        { h: "Rate and limit", t: "Qualifying gains are taxed at **14%**, up to a **lifetime limit of £1,000,000** of gains. Gains above the limit are taxed at 18% or 24%." },
        { h: "Using the band", t: "Qualifying gains are treated as using the **basic rate band first**, so other gains are more likely to be at **24%**. Set the exempt amount and losses against **other** gains first." },
        { h: "The claim", t: "BADR must be claimed by the **first anniversary of 31 January after the tax year**: by 31 January 2028 for a 2025/26 disposal." },
        { h: "Investors' relief", t: "For **new shares subscribed** for in cash in an **unlisted trading company**, held for **3 years**, by an investor who is **not an employee or officer**: 14%, with its own £1,000,000 limit." }
      ],
      visual: {
        kind: "compare", title: "The two 14% reliefs",
        cols: ["Business asset disposal relief", "Investors' relief"],
        rows: [
          { h: "Assets", cells: ["Business, part of one, or personal company shares", "New shares in an unlisted trading company"] },
          { h: "Holding", cells: ["2 years", "3 years from issue"] },
          { h: "Shareholding needed", cells: ["At least 5% of shares and votes", "No minimum"] },
          { h: "Work in company", cells: ["Must be officer or employee", "Must not be officer or employee"] },
          { h: "Rate and limit", cells: ["14%, £1,000,000 lifetime", "14%, separate £1,000,000 lifetime"] }
        ]
      },
      terms: [
        { t: "Business asset disposal relief", d: "A relief that taxes qualifying business gains at 14%, up to £1,000,000 of gains in a lifetime." },
        { t: "Personal trading company", d: "For this relief, a trading company in which an individual holds at least 5% of the ordinary shares and votes." },
        { t: "Investors' relief", d: "A relief taxing gains on new shares in an unlisted trading company at 14%, for outside investors holding them 3 years." },
        { t: "Lifetime limit", d: "The total qualifying gains, £1,000,000, on which a relief can be given over a person's whole life." }
      ],
      example: {
        scenario: "In 2025/26 Tobias Fairclough, a director holding 20% of Grenmore Ltd (a trading company) since 2015, sold his shares at a gain of £240,000. He also sold a let commercial unit at a gain of £30,000. His taxable income is £27,700. He has made no earlier claims.",
        steps: [
          "The shares qualify: at least 5%, a director, for at least 2 years.",
          "Set the annual exempt amount against the unit: £30,000 - £3,000 = £27,000.",
          "BADR gain: £240,000 x 14% = £33,600. It uses up the unused basic rate band of £10,000 first.",
          "So the unit's £27,000 is all taxed at 24%: £6,480.",
          "Total CGT = £33,600 + £6,480 = £40,080. £760,000 of his lifetime limit remains."
        ],
        answer: "Tobias pays £40,080 and must claim the relief by 31 January 2028."
      },
      traps: [
        { wrong: "BADR gains leave the basic rate band free for other gains.", right: "They use the band first, pushing other gains into 24%." },
        { wrong: "Set the exempt amount against the BADR gain.", right: "Set it against gains taxed at 24% first; it saves more." },
        { wrong: "Selling a shop of a continuing business qualifies.", right: "One asset of a continuing business does not qualify." },
        { wrong: "Investors' relief needs a 5% holding.", right: "It has no minimum holding; it needs new shares held for 3 years by a non-employee." }
      ],
      check: {
        q: "At what rate are gains qualifying for business asset disposal relief taxed in 2025/26?",
        options: ["10%", "14%", "18%"],
        answer: 1,
        why: "For disposals in 2025/26, business asset disposal relief taxes qualifying gains at 14%."
      }
    }
  },
  questions: [
    // c5a: capital gains tax payable
    {
      id: "c5a-01", o: "c5a", type: "num", marks: 2, diff: 1,
      stem: "Florian Dacres has taxable income of £28,000 in 2025/26. He made chargeable gains of £20,000 on quoted shares and has no capital losses. What is his capital gains tax liability for 2025/26? Give your answer to the nearest £.",
      answer: { value: 3498, dp: 0, unit: "£" },
      steps: [
        "Taxable gains = £20,000 - £3,000 = £17,000.",
        "Unused basic rate band = £37,700 - £28,000 = £9,700.",
        "£9,700 x 18% = £1,746; £7,300 x 24% = £1,752.",
        "CGT = £3,498."
      ],
      why: "Taxable gains use up what is left of the basic rate band at 18%; the excess is taxed at 24%.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5a-02", o: "c5a", type: "mc", marks: 2, diff: 1,
      stem: "Georgiana Tull has taxable income of £45,000 in 2025/26 and chargeable gains of £15,500. What is her capital gains tax liability?",
      options: ["£2,250", "£3,720", "£5,000", "£3,000"],
      answer: 3,
      wrong: { 0: "This uses 18%, but her taxable income uses all of the basic rate band.", 1: "This leaves out the annual exempt amount.", 2: "This uses the 40% income tax rate instead of the 24% capital gains tax rate." },
      why: "Taxable gains = £15,500 - £3,000 = £12,500, all at 24% as no basic rate band is left: £3,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5a-03", o: "c5a", type: "num", marks: 2, diff: 2,
      stem: "Leopold Fanshawe has taxable income of £35,000 in 2025/26. During the year he paid £1,600 to a charity under gift aid. His taxable gains, after the annual exempt amount, are £10,000. What is his capital gains tax liability? Give your answer to the nearest £.",
      answer: { value: 2118, dp: 0, unit: "£" },
      steps: [
        "Gross gift aid = £1,600 x 100/80 = £2,000; basic rate band = £39,700.",
        "Unused band = £39,700 - £35,000 = £4,700.",
        "£4,700 x 18% = £846; £5,300 x 24% = £1,272.",
        "CGT = £2,118."
      ],
      why: "The basic rate band is extended by the gross gift aid donation, so more of the gains are taxed at 18%.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5a-04", o: "c5a", type: "mc", marks: 2, diff: 3,
      stem: "Henrietta Clowes has taxable income of £36,200 in 2025/26. She paid £4,000 into a personal pension scheme (the amount she paid, after basic rate relief at source). Her taxable gains are £8,000. What is her capital gains tax liability?",
      options: ["£1,830", "£1,530", "£1,590", "£1,440"],
      answer: 1,
      wrong: { 0: "This does not extend the basic rate band by the pension contribution.", 2: "This extends the band by the £4,000 paid instead of the gross £5,000.", 3: "This taxes all the gains at 18%." },
      why: "Band = £37,700 + £5,000 gross = £42,700; unused £6,500. £6,500 x 18% = £1,170 plus £1,500 x 24% = £360: £1,530.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5a-05", o: "c5a", type: "mc", marks: 2, diff: 1,
      stem: "An individual's taxable gains are taxed at 18% to the extent that they fall within ________. Which words correctly complete this sentence?",
      options: [
        "the first £37,700 of gains, whatever the income",
        "the personal allowance",
        "the basic rate band left unused by taxable income",
        "the annual exempt amount"
      ],
      answer: 2,
      wrong: { 0: "The band is shared with taxable income, which uses it first.", 1: "The personal allowance is set against income; it does not decide the rate on gains.", 3: "Gains within the annual exempt amount are not taxed at all." },
      why: "Gains are treated as the top slice above taxable income, so only the part of the basic rate band that income leaves free is available at 18%.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5a-06", o: "c5a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about capital gains tax for 2025/26 true or false?",
      rows: [
        "Gains on residential property are taxed at the same rates as other gains",
        "An unused annual exempt amount can be carried forward to 2026/27",
        "The basic rate band is extended by gross personal pension contributions",
        "Capital gains tax is included in an individual's payments on account"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "In 2025/26 all gains are taxed at 18% and 24%. The exempt amount is lost if unused. Gross personal pension contributions extend the band. CGT is paid in one sum, not by payments on account.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5a-07", o: "c5a", type: "num", marks: 2, diff: 2,
      stem: "Clarissa Manning has no income in 2025/26 apart from bank interest of £4,000. She made chargeable gains of £45,000 in the year and has no losses. What is her capital gains tax liability? Give your answer to the nearest £.",
      answer: { value: 7818, dp: 0, unit: "£" },
      steps: [
        "Her income is covered by the personal allowance, so taxable income is nil and the whole £37,700 band is unused.",
        "Taxable gains = £45,000 - £3,000 = £42,000.",
        "£37,700 x 18% = £6,786; £4,300 x 24% = £1,032.",
        "CGT = £7,818."
      ],
      why: "The basic rate band available for gains is what taxable income leaves unused; with no taxable income, all of it is available.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5a-08", o: "c5a", type: "mc", marks: 2, diff: 3,
      stem: "Barnabas Lyle has employment income of £20,000 in 2025/26 and no other income. His taxable gains, after the annual exempt amount, are £35,000. What is his capital gains tax liability?",
      options: ["£7,338", "£6,300", "£6,584", "£8,400"],
      answer: 2,
      wrong: { 0: "This measures the band against total income of £20,000 instead of taxable income.", 1: "This taxes all the gains at 18%.", 3: "This taxes all the gains at 24%." },
      why: "Taxable income = £20,000 - £12,570 = £7,430; unused band £30,270. £30,270 x 18% = £5,449, plus £4,730 x 24% = £1,135: £6,584.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5a-09", o: "c5a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about the annual exempt amount. (1) It may be set against an individual's gains in the way that saves the most tax. (2) Any part of it not used in 2025/26 is added to the exempt amount for 2026/27. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: an unused exempt amount is lost; statement 1 is right.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: it may be set against the gains taxed at the highest rate." },
      why: "The exempt amount, like losses, can be allocated to the gains that would bear the most tax, but it is lost if not used in the year.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5a-10", o: "c5a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following does NOT affect how much of an individual's taxable gains is taxed at 18% in 2025/26?",
      options: [
        "The individual's taxable income",
        "Gift aid donations made in the year",
        "Personal pension contributions made in the year",
        "The individual's capital losses carried forward to 2026/27"
      ],
      answer: 3,
      wrong: { 0: "Taxable income uses the basic rate band first.", 1: "Gross gift aid extends the basic rate band.", 2: "Gross personal pension contributions extend the basic rate band." },
      why: "Losses carried forward are unused losses; they change no figure in the current year's rate calculation.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5a-11", o: "c5a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following increase the amount of an individual's taxable gains taxed at 18% rather than 24% in 2025/26?",
      options: [
        "Paying a gift aid donation to a charity",
        "Receiving a larger salary in the year",
        "Paying into a personal pension scheme",
        "Making a further chargeable gain",
        "Receiving a bonus from an employer"
      ],
      answer: [0, 2],
      wrong: { 1: "More income uses more of the basic rate band, leaving less for gains.", 3: "A further gain adds to the gains taxed, but does not widen the band.", 4: "A bonus is income and uses more of the basic rate band." },
      why: "Gift aid and personal pension payments extend the basic rate band by their gross amount, leaving more room for gains at 18%.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5a-12", o: "c5a", type: "num", marks: 2, diff: 2,
      stem: "In 2025/26 Ottilie Barraclough made chargeable gains of £30,000 and a capital loss of £4,000. She has a loss of £2,000 brought forward. Her taxable income is £40,000. What is her capital gains tax liability? Give your answer to the nearest £.",
      answer: { value: 5040, dp: 0, unit: "£" },
      steps: [
        "Net gains = £30,000 - £4,000 - £2,000 = £24,000 (the brought forward loss is used in full).",
        "Taxable gains = £24,000 - £3,000 = £21,000.",
        "Her income uses all of the basic rate band: £21,000 x 24% = £5,040."
      ],
      why: "Losses come off before the annual exempt amount; then the rate depends on the band left by taxable income.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5a-13", o: "c5a", type: "mc", marks: 2, diff: 2,
      stem: "Hector Banerjee has taxable income of £30,000 and taxable gains of £12,000 in 2025/26. How much of his taxable gains is taxed at 24%?",
      options: ["£7,700", "£12,000", "£4,300", "Nil"],
      answer: 2,
      wrong: { 0: "This is the unused band, which is taxed at 18%.", 1: "Part of the gains falls within the unused basic rate band.", 3: "The gains exceed the unused band of £7,700, so some are at 24%." },
      why: "Unused band = £37,700 - £30,000 = £7,700 at 18%; the other £12,000 - £7,700 = £4,300 is taxed at 24%.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5a-14", o: "c5a", type: "num", marks: 2, diff: 1,
      stem: "Marguerite Doble, an additional rate taxpayer with taxable income of £150,000, made chargeable gains of £9,800 in 2025/26 and has no losses. What is her capital gains tax liability? Give your answer to the nearest £.",
      answer: { value: 1632, dp: 0, unit: "£" },
      steps: [
        "Taxable gains = £9,800 - £3,000 = £6,800.",
        "No basic rate band is left: £6,800 x 24% = £1,632."
      ],
      why: "There is no separate additional rate for gains: once the basic rate band is used, all gains pay 24%, and the annual exempt amount is available whatever the income.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5a-15", o: "c5a", type: "match", marks: 2, diff: 2,
      stem: "Each of the following individuals has taxable gains of £5,000 in 2025/26 and no gift aid or pension payments. At what rate are all their taxable gains taxed?",
      rows: [
        "Taxable income of £10,000",
        "Taxable income of £60,000",
        "Total income of £11,000 and no taxable income",
        "Taxable income of £37,000"
      ],
      cols: ["18%", "24%", "Partly 18%, partly 24%"],
      answer: [0, 1, 0, 2],
      why: "Unused bands: £27,700, nil, £37,700 and £700. Gains of £5,000 fit within the first and third; the fourth has only £700 at 18%.",
      rev: ['solve', 'fact']
    },
    // c5b: business asset disposal relief and investors' relief
    {
      id: "c5b-01", o: "c5b", type: "num", marks: 2, diff: 1,
      stem: "In 2025/26 Thomasina Greaves sold the whole of the sole trade she had run for 12 years, making qualifying gains of £450,000. She made no other disposals and has made no earlier claims for business asset disposal relief. What is her capital gains tax liability? Give your answer to the nearest £.",
      answer: { value: 62580, dp: 0, unit: "£" },
      steps: [
        "Gains qualifying for business asset disposal relief = £450,000, within the £1,000,000 limit.",
        "Less annual exempt amount £3,000 = £447,000.",
        "CGT = £447,000 x 14% = £62,580."
      ],
      why: "With no other gains, the annual exempt amount is set against the qualifying gains; the rest is taxed at 14%.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5b-02", o: "c5b", type: "mc", marks: 2, diff: 2,
      stem: "In 2025/26 Rufus Okeke sold his 4% holding of ordinary shares in Brackwyn Ltd, an unquoted trading company where he has been sales director for 9 years. Does the gain qualify for business asset disposal relief?",
      options: [
        "Yes, because he has been a director for at least 2 years",
        "No, because he holds less than 5% of the shares",
        "Yes, because Brackwyn is an unquoted trading company",
        "No, because directors cannot claim the relief"
      ],
      answer: 1,
      wrong: { 0: "Being an officer is only one condition; he must also hold at least 5%.", 2: "The company must also be his personal company, with at least 5% held by him.", 3: "Directors and employees can claim; in fact being an officer or employee is a condition." },
      why: "For shares, the individual must hold at least 5% of the ordinary shares and votes and be an officer or employee, for 2 years before the disposal.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5b-03", o: "c5b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following disposals in 2025/26 qualify for business asset disposal relief, assuming no earlier claims?",
      options: [
        "The sale of a sole trade run for five years, as a going concern",
        "The sale of a delivery van by a sole trader who continues to trade",
        "The sale of a 10% shareholding by a full-time employee of the trading company, held for six years",
        "The sale of a 25% shareholding in a trading company by an investor who has never worked for it",
        "The sale of a shop building eight years after the trade carried on in it ceased"
      ],
      answer: [0, 2],
      wrong: { 1: "One asset of a continuing business does not qualify.", 3: "The shareholder must be an officer or employee.", 4: "Assets of a ceased business qualify only if sold within 3 years of the cessation." },
      why: "A whole business owned for 2 years qualifies, and so do shares held at 5% or more by an officer or employee for 2 years.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5b-04", o: "c5b", type: "num", marks: 2, diff: 3,
      stem: "Cedric Ravenhill has taxable income of £80,000 in 2025/26. He has already used £700,000 of his business asset disposal relief lifetime limit. In 2025/26 he sold shares in his personal trading company at a gain of £450,000, all meeting the conditions for the relief. His annual exempt amount is used against other gains. What is the capital gains tax on the share gain? Give your answer to the nearest £.",
      answer: { value: 78000, dp: 0, unit: "£" },
      steps: [
        "Lifetime limit left = £1,000,000 - £700,000 = £300,000.",
        "£300,000 x 14% = £42,000.",
        "The excess £150,000 is taxed at normal rates; his income uses the basic rate band, so 24%: £36,000.",
        "Total = £78,000."
      ],
      why: "Only gains up to the £1,000,000 lifetime limit get the 14% rate; any excess is taxed at 18% or 24%.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5b-05", o: "c5b", type: "mc", marks: 2, diff: 3,
      stem: "Lucinda Fenimore has taxable income of £20,000 in 2025/26. She made a gain of £100,000 qualifying for business asset disposal relief and a gain of £23,000 on quoted shares that does not qualify. What is her capital gains tax liability?",
      options: ["£17,738", "£19,100", "£16,800", "£18,800"],
      answer: 3,
      wrong: { 0: "This lets the share gain use the unused basic rate band, but qualifying gains use it first.", 1: "This sets the annual exempt amount against the qualifying gain instead of the gain taxed at 24%.", 2: "This taxes all the gains, after the exempt amount, at 14%." },
      why: "Exempt amount against the share gain: £20,000. Qualifying gain: £100,000 x 14% = £14,000, using the £17,700 unused band. Share gain: £20,000 x 24% = £4,800. Total £18,800.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5b-06", o: "c5b", type: "mc", marks: 2, diff: 1,
      stem: "For disposals in 2025/26, gains qualifying for business asset disposal relief are taxed at ________. Which words correctly complete this sentence?",
      options: ["10%", "14%", "18%", "24%"],
      answer: 1,
      wrong: { 0: "10% was the rate for disposals before 6 April 2025.", 2: "18% is the lower rate for gains without the relief.", 3: "24% is the higher rate for gains without the relief." },
      why: "For 2025/26 the rate for business asset disposal relief, and for investors' relief, is 14%, up to the lifetime limit.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5b-07", o: "c5b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about business asset disposal relief. (1) Gains qualifying for the relief are treated as using up any unused basic rate band before other gains. (2) The annual exempt amount must be set against qualifying gains before other gains. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: the exempt amount may be set against the gains taxed at the highest rate; statement 1 is right.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: qualifying gains use the band first." },
      why: "Qualifying gains take the basic rate band first; the exempt amount and losses are best set against the other gains, which bear 18% or 24%.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5b-08", o: "c5b", type: "match", marks: 2, diff: 2,
      stem: "Does each of the following disposals in 2025/26 qualify for business asset disposal relief? None of the individuals has made an earlier claim.",
      rows: [
        "Annette sells the whole of her hairdressing business, which she started three years ago",
        "Bruno, who continues his trade, sells the workshop it was carried on in",
        "Celia sells her 8% holding in a trading company of which she has been a director for five years",
        "Dmitri sells his 30% holding in a trading company in which he has never worked"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 1],
      why: "A whole business owned for 2 years and shares of at least 5% held by an officer for 2 years qualify. One asset of a continuing trade, and shares held by someone who is not an officer or employee, do not.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5b-09", o: "c5b", type: "num", marks: 2, diff: 2,
      stem: "In 2019 Ingrid Matsuda subscribed in cash for new ordinary shares in Halvoro Ltd, an unlisted trading company. She has never worked for it. In 2025/26 she sold the shares at a gain of £80,000, her only disposal, and claimed investors' relief. What is her capital gains tax liability? Give your answer to the nearest £.",
      answer: { value: 10780, dp: 0, unit: "£" },
      steps: [
        "The shares qualify: new shares subscribed for in an unlisted trading company, held over 3 years, by a non-employee.",
        "Taxable gain = £80,000 - £3,000 = £77,000.",
        "CGT = £77,000 x 14% = £10,780."
      ],
      why: "Investors' relief taxes qualifying gains at 14%, within its own £1,000,000 lifetime limit; there is no minimum shareholding.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5b-10", o: "c5b", type: "mc", marks: 2, diff: 2,
      stem: "Benedick Morrow ran a bakery for 15 years and ceased trading on 30 June 2024. He still owns the bakery premises, used in the trade until it ceased. Until when can he sell the premises and still claim business asset disposal relief?",
      options: [
        "30 June 2025",
        "5 April 2026",
        "30 June 2026",
        "30 June 2027"
      ],
      answer: 3,
      wrong: { 0: "The period is 3 years after cessation, not 1.", 1: "The end of the tax year has no part in the rule.", 2: "The period is 3 years after cessation, not 2." },
      why: "Assets in use in a business when it ceased qualify if they are disposed of within 3 years of the cessation, here by 30 June 2027.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5b-11", o: "c5b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a condition for business asset disposal relief on a sale of shares?",
      options: [
        "The company is a trading company",
        "The individual holds at least 5% of the ordinary shares and votes",
        "The individual is an officer or employee of the company",
        "The shares are listed on a stock exchange"
      ],
      answer: 3,
      wrong: { 0: "This is a condition.", 1: "This is a condition.", 2: "This is a condition." },
      why: "Listing does not matter for business asset disposal relief: shares in a listed or unlisted trading company can qualify if the other conditions are met for 2 years.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5b-12", o: "c5b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are conditions for investors' relief on a disposal of shares?",
      options: [
        "The shares were newly issued to the investor, who subscribed for them in cash",
        "The investor holds at least 5% of the company's shares",
        "The shares are in an unlisted trading company",
        "The investor has been a director of the company for 2 years",
        "The shares were held for at least 2 years"
      ],
      answer: [0, 2],
      wrong: { 1: "Investors' relief has no minimum shareholding.", 3: "The investor must generally not be an officer or employee.", 4: "The holding period is 3 years, not 2." },
      why: "Investors' relief is for outside investors who subscribe for new shares in an unlisted trading company and hold them for 3 years.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5b-13", o: "c5b", type: "mc", marks: 2, diff: 2,
      stem: "Hermione Vale sold her business on 1 December 2025. By what date must she claim business asset disposal relief?",
      options: ["31 January 2027", "5 April 2027", "31 January 2028", "1 December 2029"],
      answer: 2,
      wrong: { 0: "This is the payment date for 2025/26 tax, not the claim deadline.", 1: "The deadline is not tied to 5 April.", 3: "Four years from the disposal is not the rule for this claim." },
      why: "The claim must be made by the first anniversary of 31 January following the tax year of disposal: for 2025/26, by 31 January 2028.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5b-14", o: "c5b", type: "num", marks: 2, diff: 3,
      stem: "Osric Lindgren has taxable income of £60,000 in 2025/26. He sold his 10% holding in Vellacourt Ltd, a trading company of which he has been a director since 2012, at a gain of £260,000. He also sold a plot of land held as an investment at a gain of £12,000. He has made no earlier claims for business asset disposal relief. What is his capital gains tax liability? Give your answer to the nearest £.",
      answer: { value: 38560, dp: 0, unit: "£" },
      steps: [
        "Shares qualify for business asset disposal relief: £260,000 x 14% = £36,400.",
        "Annual exempt amount against the land gain: £12,000 - £3,000 = £9,000.",
        "No basic rate band is left: £9,000 x 24% = £2,160.",
        "CGT = £36,400 + £2,160 = £38,560."
      ],
      why: "The exempt amount is set against the gain taxed at 24%, which saves more than setting it against the 14% gain.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5b-15", o: "c5b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about business asset disposal relief true or false?",
      rows: [
        "Gains above the £1,000,000 lifetime limit are taxed at 18% or 24%",
        "The relief is given automatically, without a claim",
        "A partner selling her whole interest in a partnership may qualify",
        "Investors' relief and business asset disposal relief share one £1,000,000 limit"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "The relief must be claimed and covers £1,000,000 of gains in a lifetime; investors' relief has its own separate £1,000,000 limit. A partnership interest is part of a business.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5b-16",
      o: "c5b",
      type: "mc",
      marks: 2,
      diff: 3,
      stem: "Marisol Achebe has taxable income of £30,200 in 2025/26. In August 2025 she sold her 25% holding in Fenwick Brae Ltd, a trading company she has worked for since it was formed in 2012, at a gain of £60,000. In January 2026 she sold a let house at a gain of £20,000. She has made no earlier claim for business asset disposal relief and has no capital losses. What is Marisol's capital gains tax liability for 2025/26?",
      options: ["£12,780", "£12,030", "£13,200", "£12,480"],
      answer: 3,
      wrong: {
        "0": "This sets the annual exempt amount against the qualifying gain: (£57,000 x 14%) + (£20,000 x 24%). It saves more against the gain taxed at 24%.",
        "1": "This gives the house gain the unused basic rate band of £7,500 at 18%; the qualifying gain uses the band first.",
        "2": "This leaves out the annual exempt amount of £3,000."
      },
      why: "Qualifying gain £60,000 x 14% = £8,400; it uses the £7,500 of unused basic rate band first. House: (£20,000 - £3,000) x 24% = £4,080. Total £12,480.",
      rev: []
    },
    {
      id: "c5b-17",
      o: "c5b",
      type: "num",
      marks: 2,
      diff: 3,
      stem: "Cosmin Albescu sold the whole of his joinery business, which he had run for nine years, in December 2025, making gains of £150,000 that qualify for business asset disposal relief. In 2025/26 he also sold quoted shares at a gain of £25,000 and other quoted shares at a loss of £4,000. His taxable income is £18,000 and he has made no earlier claims. What is Cosmin's capital gains tax liability for 2025/26? Give your answer to the nearest £.",
      answer: { value: 25320, dp: 0, unit: "£" },
      steps: [
        "Set the loss and the annual exempt amount against the gain not qualifying for relief: £25,000 - £4,000 - £3,000 = £18,000.",
        "Qualifying gains: £150,000 x 14% = £21,000.",
        "Unused basic rate band = £37,700 - £18,000 = £19,700, all used by the qualifying gains.",
        "Share gain: £18,000 x 24% = £4,320.",
        "Total = £21,000 + £4,320 = £25,320."
      ],
      why: "Losses and the annual exempt amount go against gains taxed at the higher rates; qualifying gains are taxed at 14% and use the basic rate band before other gains.",
      rev: []
    },
    {
      id: "c5b-18",
      o: "c5b",
      type: "mc",
      marks: 2,
      diff: 3,
      stem: "Fenella Strouth has taxable income of £12,000 in 2025/26. In November 2025 she sold her 10% holding in Arkwood Tiles Ltd, a trading company of which she has been a director for six years, at a gain of £20,000. She also sold an investment property at a gain of £30,000. She has made no earlier claim for business asset disposal relief and has no losses. What is Fenella's capital gains tax liability for 2025/26?",
      options: ["£7,738", "£8,938", "£9,058", "£9,280"],
      answer: 1,
      wrong: {
        "0": "This leaves the whole unused basic rate band of £25,700 to the property gain; the qualifying gain uses the band first.",
        "2": "This sets the annual exempt amount against the qualifying gain instead of the property gain.",
        "3": "This taxes all the property gain at 24%, ignoring the £5,700 of band left after the qualifying gain."
      },
      why: "Qualifying gain £20,000 x 14% = £2,800, using £20,000 of the £25,700 band. Property: £27,000 taxable; £5,700 x 18% = £1,026 and £21,300 x 24% = £5,112. Total £8,938.",
      rev: []
    }
  ],
  mtq: [
    {
      id: "mtq-c5-01", area: "c", o: ["c5a", "c5b"],
      scenario: "Persephone Wakeling has taxable income of £25,700 in 2025/26 and a capital loss of £6,000 brought forward from 2023/24. In February 2026 she sold her 12% holding of ordinary shares in Ferncastle Ltd, a trading company, at a gain of £180,000. She bought the shares in 2014 and has been the company's finance director since 2016. In March 2026 she sold a let commercial unit at a gain of £41,000. She has never claimed business asset disposal relief before and will claim it now.",
      items: [
        {
          id: "mtq-c5-01-1", type: "mc", marks: 2, diff: 1,
          stem: "Does the gain on the Ferncastle Ltd shares qualify for business asset disposal relief?",
          options: [
            "Yes: at least 5%, an officer, for at least 2 years",
            "No: the company is unquoted",
            "No: the relief is only for sole traders",
            "Yes, but only on 5% of the shares"
          ],
          answer: 0,
          wrong: { 1: "Unquoted trading companies can qualify.", 2: "Shares in a personal trading company can qualify.", 3: "If the conditions are met, the whole holding qualifies." },
          why: "She has held at least 5% of the shares and votes and been an officer of the trading company for the 2 years before the sale.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c5-01-2", type: "num", marks: 2, diff: 1,
          stem: "What is the capital gains tax on the gain on the Ferncastle Ltd shares? Give your answer to the nearest £.",
          answer: { value: 25200, dp: 0, unit: "£" },
          steps: [
            "The loss and the annual exempt amount are set against the unit's gain, which would otherwise bear 24%.",
            "CGT on the shares = £180,000 x 14% = £25,200."
          ],
          why: "Qualifying gains are taxed at 14%; it saves tax to set losses and the exempt amount against the other gain.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c5-01-3", type: "mc", marks: 2, diff: 3,
          stem: "What is the capital gains tax on the gain on the let commercial unit?",
          options: ["£6,960", "£8,400", "£9,120", "£7,680"],
          answer: 3,
          wrong: { 0: "This taxes £12,000 at 18%, but the qualifying share gain uses the unused basic rate band first.", 1: "This leaves out the annual exempt amount.", 2: "This leaves out the loss brought forward and the exempt amount." },
          why: "£41,000 - £6,000 loss - £3,000 exempt amount = £32,000. The share gain uses the £12,000 unused band, so all £32,000 is at 24%: £7,680.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c5-01-4", type: "mc", marks: 2, diff: 2,
          stem: "By what date must Persephone claim business asset disposal relief on the share sale?",
          options: ["31 January 2027", "31 January 2028", "5 April 2030", "31 October 2026"],
          answer: 1,
          wrong: { 0: "This is the payment date for the 2025/26 tax.", 2: "Four years from the end of the tax year is not the deadline for this relief.", 3: "This is the paper return deadline for 2025/26." },
          why: "The claim is due by the first anniversary of 31 January after the tax year: 31 January 2028 for a 2025/26 disposal.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c5-01-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Persephone's position true or false?",
          rows: [
            "The gain on the let commercial unit also qualifies for business asset disposal relief",
            "Setting the loss brought forward against the unit's gain is the best use of it",
            "The relief would still be available had she resigned as director a year before the sale",
            "Investors' relief would apply to these shares if she did not claim business asset disposal relief"
          ],
          cols: ["True", "False"],
          answer: [1, 0, 1, 1],
          why: "A single let investment asset is not a business or part of one. The loss saves 24% against the unit. She must be an officer or employee throughout the 2 years before the sale. Investors' relief is barred for officers and needs subscribed shares.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-c5-02",
      area: "c",
      o: ["c5a", "c5b", "c3a", "c1b"],
      scenario: "Ingrid Solvang is a UK resident who works as a self-employed consultant; her taxable income for 2025/26 is £24,700. From 2016 until she sold her shares on 20 August 2025 she was a director of Brennick Ltd, a trading company, and she held 12% of its ordinary shares from 2014. In 2019 she sold a previous business and claimed business asset disposal relief on gains of £800,000. During 2025/26 she made the disposals set out in the table. The copyright, bought on 1 May 2020 for £27,000 when it had an unexpired life of 15 years, was sold on 1 May 2025. The bracelet, an antique, had cost her £3,100 in 2008 and was sold at auction with no selling costs. Her private car, a classic sports car, had cost £22,000 and was sold for £31,000. The gilts had been bought for £18,000 in 2021. Ingrid's husband, Lars, is a higher rate taxpayer who made no disposals in 2025/26. Ingrid has no capital losses brought forward, and she intends to claim every relief available to her. She asks for advice on the gains she must report and on the capital gains tax she will pay by 31 January 2027, as she is planning to buy a holiday flat in 2026 and wants to know how much of her savings she will need to set aside.",
      table: {
        caption: "Ingrid Solvang: disposals in 2025/26",
        head: ["Asset", "Date", "Proceeds (£)"],
        rows: [
          ["Copyright in a series of training manuals", "1 May 2025", "30,000"],
          ["Shares in Brennick Ltd (whole holding; cost £90,000)", "20 August 2025", "410,000"],
          ["Antique bracelet", "12 October 2025", "7,800"],
          ["Private car", "3 January 2026", "31,000"],
          ["Gilts", "15 February 2026", "19,500"]
        ]
      },
      items: [
        {
          id: "mtq-c5-02-1",
          type: "num",
          marks: 2,
          diff: 2,
          stem: "What is Ingrid's chargeable gain on the copyright? Give your answer to the nearest £.",
          answer: { value: 12000, dp: 0, unit: "£" },
          steps: [
            "Five of the 15 years have passed, so 10 remain.",
            "Allowable cost = £27,000 x 10 ÷ 15 = £18,000.",
            "Gain = £30,000 - £18,000 = £12,000."
          ],
          why: "A copyright is a wasting asset that is not a chattel: chargeable, with its cost written off on a straight line over its life.",
          rev: []
        },
        {
          id: "mtq-c5-02-2",
          type: "num",
          marks: 2,
          diff: 2,
          stem: "What is Ingrid's chargeable gain on the antique bracelet? Give your answer to the nearest £.",
          answer: { value: 3000, dp: 0, unit: "£" },
          steps: [
            "Normal gain = £7,800 - £3,100 = £4,700.",
            "5/3 limit = 5/3 x (£7,800 - £6,000) = £3,000.",
            "Chargeable gain = the lower, £3,000."
          ],
          why: "A non-wasting chattel sold for over £6,000 that cost £6,000 or less: the gain is the lower of the normal gain and 5/3 of the gross proceeds above £6,000.",
          rev: []
        },
        {
          id: "mtq-c5-02-3",
          type: "mc",
          marks: 2,
          diff: 3,
          stem: "How much of Ingrid's gain on the Brennick Ltd shares qualifies for business asset disposal relief?",
          options: ["£320,000", "£120,000", "£200,000", "Nil"],
          answer: 2,
          wrong: {
            "0": "The whole gain would qualify only if the lifetime limit were unused; £800,000 of it went in 2019.",
            "1": "£120,000 is the part of the gain above the remaining limit, which is taxed at the normal rates.",
            "3": "Ingrid held at least 5% and was a director for 2 years before the sale, so the shares qualify."
          },
          why: "Gain = £410,000 - £90,000 = £320,000. The lifetime limit of £1,000,000 has £200,000 left, so £200,000 is taxed at 14% and £120,000 at the normal rates.",
          rev: []
        },
        {
          id: "mtq-c5-02-4",
          type: "mr",
          marks: 2,
          diff: 1,
          stem: "Which TWO of Ingrid's disposals are exempt from capital gains tax?",
          options: ["The copyright", "The private car", "The Brennick Ltd shares", "The gilts", "The antique bracelet"],
          answer: [1, 3],
          wrong: {
            "0": "A copyright is an intangible wasting asset, so its sale is chargeable.",
            "2": "Shares in a company are chargeable assets, even when relief applies.",
            "4": "A non-wasting chattel sold for over £6,000 is chargeable, with the gain limited by the 5/3 rule."
          },
          why: "Private cars and gilts are exempt assets, so neither the gain on the car nor the gain on the gilts is taxed.",
          rev: []
        },
        {
          id: "mtq-c5-02-5",
          type: "num",
          marks: 2,
          diff: 3,
          stem: "For this task only, assume that Ingrid's gains for 2025/26 are £200,000 qualifying for business asset disposal relief and £150,000 not qualifying, and that her taxable income is £24,700. What is her capital gains tax liability for 2025/26? Give your answer to the nearest £.",
          answer: { value: 63280, dp: 0, unit: "£" },
          steps: [
            "Qualifying gains: £200,000 x 14% = £28,000; they use the unused basic rate band of £13,000 first.",
            "Other gains less the annual exempt amount: £150,000 - £3,000 = £147,000.",
            "No basic rate band is left, so £147,000 x 24% = £35,280.",
            "Total = £28,000 + £35,280 = £63,280."
          ],
          why: "The annual exempt amount goes against the gains not qualifying for relief, and the qualifying gains use the basic rate band, so the other gains are all taxed at 24%.",
          rev: []
        }
      ],
      rev: []
    }
  ],
  cr: []
};
