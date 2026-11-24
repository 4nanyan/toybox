// ACCA TX-UK part D3: Exemptions and planning. Original content (see acca/tools/FORMAT.md). Finance Act 2025, tax year 2025/26.
(window.ACCA_TX_DATA = window.ACCA_TX_DATA || {}).d3 = {
  lessons: {
    d3a: {
      cap: "Lifetime exemptions",
      tldr: "Small gifts, marriage gifts, normal spending out of income, £3,000 a year and gifts to a spouse keep lifetime gifts out of tax.",
      icon: "shield",
      points: [
        { h: "Spouse or civil partner", t: "Gifts between spouses or civil partners are **exempt without limit**, in lifetime and on death (both being long-term UK resident)." },
        { h: "Small gifts", t: "Outright gifts of up to **£250 per recipient per tax year** are exempt. If gifts to one person in a year total more than £250, **none** of it is covered by this exemption." },
        { h: "Marriage or civil partnership", t: "Gifts made on or before a wedding, in view of it: **£5,000** from a parent, **£2,500** from a grandparent, **£1,000** from anyone else, per marriage. Deduct before the annual exemption." },
        { h: "Normal expenditure out of income", t: "Gifts that are part of a **regular pattern**, made **out of income** (not capital) and leave the giver enough income to keep their **usual standard of living** are exempt, with no limit." },
        { h: "Annual exemption", t: "**£3,000** each tax year, set against lifetime gifts in date order. Any unused part can be carried forward **one year only**, and the current year's exemption is used first." },
        { h: "Lifetime only", t: "Small gifts, marriage, normal expenditure and annual exemptions apply only to **lifetime gifts**, PETs and CLTs alike, never to the death estate." }
      ],
      visual: {
        kind: "compare", title: "The lifetime exemptions",
        cols: ["Limit", "Key condition"],
        rows: [
          { h: "Spouse or civil partner", cells: ["No limit", "Married or in a civil partnership"] },
          { h: "Small gifts", cells: ["£250 per recipient a year", "Whole exemption lost above £250"] },
          { h: "Marriage", cells: ["£5,000 / £2,500 / £1,000", "Parent / grandparent / anyone else"] },
          { h: "Normal expenditure", cells: ["No limit", "Regular, from income, lifestyle kept"] },
          { h: "Annual exemption", cells: ["£3,000 a year", "Unused part carried forward one year"] }
        ]
      },
      terms: [
        { t: "Annual exemption", d: "The first £3,000 of lifetime gifts in a tax year that is exempt; any unused part can be carried forward one year." },
        { t: "Small gifts exemption", d: "The exemption for outright gifts totalling no more than £250 to one person in a tax year." },
        { t: "Normal expenditure out of income", d: "An exemption for regular gifts made from income that leave the giver's usual standard of living unchanged." },
        { t: "Marriage exemption", d: "An exemption for gifts made in view of a marriage or civil partnership: £5,000 from a parent, £2,500 from a grandparent, £1,000 from others." }
      ],
      example: {
        scenario: "Florian made no gifts in 2024/25. In 2025/26 he gave £200 to each of his five nephews in April, £14,000 to his daughter on her wedding day in June, and £20,000 into a trust in August.",
        steps: [
          "The £200 gifts are each within £250 per recipient: all exempt as small gifts, using no annual exemption.",
          "Wedding gift: £14,000 - £5,000 (parent) = £9,000; less £3,000 (2025/26) and £3,000 (2024/25) = £3,000 PET.",
          "Both annual exemptions have now been used.",
          "The trust gift of £20,000 is a CLT with no exemption left: £20,000."
        ],
        answer: "Florian has a PET of £3,000 and a CLT of £20,000; the small gifts are exempt."
      },
      traps: [
        { wrong: "The first £250 of a larger gift is exempt.", right: "A gift above £250 to one person in the year gets no small gifts exemption at all." },
        { wrong: "Annual exemptions carry forward for years.", right: "Only one year, and the current year's is used first." },
        { wrong: "The annual exemption reduces the death estate.", right: "It applies only to lifetime gifts." },
        { wrong: "Use the annual exemption before the marriage exemption.", right: "Deduct the marriage exemption first, then the annual exemption." }
      ],
      check: {
        q: "Gita gives £400 to her nephew, her only gift in the tax year. How much does the small gifts exemption cover?",
        options: ["£250", "£400", "Nothing"],
        answer: 2,
        why: "The small gifts exemption is lost entirely when gifts to one person exceed £250 in the year; the annual exemption can cover it instead."
      }
    },
    d3b: {
      cap: "Planning to save IHT",
      tldr: "Give early, give assets likely to grow, use the exemptions every year and arrange the will so the bands are used.",
      icon: "target",
      points: [
        { h: "Give early", t: "A PET that the giver **survives by seven years** is exempt. If death comes sooner, a gift made more than three years before it still gets **taper relief**." },
        { h: "Freeze the value", t: "A gift is valued **when it is made**, so giving assets expected to **grow** keeps the later growth out of the estate." },
        { h: "Use exemptions every year", t: "The **£3,000 annual exemption** (with one year's carry-forward), small gifts, marriage gifts and regular gifts out of **surplus income** remove value at once, with no seven-year wait." },
        { h: "PETs before CLTs", t: "Gifts to individuals avoid lifetime tax; gifts into trusts above the band pay 20% at once. A CLT within the nil rate band bears no lifetime tax." },
        { h: "The will", t: "Leave the **home to direct descendants** to secure the residence nil rate band. Legacies to a spouse are exempt, and the unused band passes to the survivor, so none is wasted." },
        { h: "Skip a generation", t: "Gifts to **grandchildren** rather than wealthy children avoid the same wealth being taxed again on the children's deaths." },
        { h: "Mind other taxes", t: "A lifetime gift of a chargeable asset is a disposal for **capital gains tax** at market value; death brings no capital gains tax. Weigh both." }
      ],
      visual: {
        kind: "scale", title: "How the tax on a PET falls with survival",
        left: { h: "Death within 3 years", t: "Full death tax on the gift" },
        right: { h: "Survives 7 years", t: "Gift fully exempt" },
        marks: [{ at: 0, h: "Gift made" }, { at: 43, h: "3 years: taper starts" }, { at: 71, h: "5 years: 60% taper" }, { at: 100, h: "7 years: exempt" }]
      },
      terms: [
        { t: "Inheritance tax planning", d: "Arranging gifts and a will, within the law, so that less inheritance tax is payable." },
        { t: "Skipping a generation", d: "Giving to grandchildren instead of children so that the same wealth is not taxed again on the children's deaths." }
      ],
      example: {
        scenario: "Gwendolen, who is divorced, has an estate of £900,000, none of it a home, which she will leave to her nephew. She is thinking of giving £200,000 of shares to him now.",
        steps: [
          "Without the gift: tax = (£900,000 - £325,000) x 40% = £230,000.",
          "If she gives £200,000 now and survives seven years, the PET is exempt and the estate falls to £700,000.",
          "Tax then = (£700,000 - £325,000) x 40% = £150,000: £80,000 less.",
          "If she dies within seven years, the PET uses £200,000 of the band first, so the total tax is the same as without the gift unless taper relief applies.",
          "Shares that grow after the gift add nothing to her estate either way."
        ],
        answer: "Giving the shares now could save £80,000 of inheritance tax if Gwendolen survives seven years."
      },
      traps: [
        { wrong: "Leaving everything to a spouse wastes the first nil rate band.", right: "The unused part transfers to the survivor." },
        { wrong: "Taper relief helps any lifetime gift.", right: "It reduces tax only on gifts more than three years before death, and only above the band." },
        { wrong: "A gift has no other tax effect.", right: "A lifetime gift of an asset may give a capital gain; death does not." },
        { wrong: "Annual exemptions not used are kept for later.", right: "An unused exemption carries forward only one year, then is lost." }
      ],
      check: {
        q: "Why is it better to give an asset expected to rise in value than cash of the same value now?",
        options: ["The asset gets a higher annual exemption", "Later growth stays out of the giver's estate", "Gifts of assets are always exempt"],
        answer: 1,
        why: "A gift is valued when it is made, so any later growth belongs to the recipient, not the giver's estate."
      }
    }
  },
  questions: [
    // d3a: exemptions
    {
      id: "d3a-01", o: "d3a", type: "num", marks: 2, diff: 1,
      stem: "On 1 July 2025 Hyacinth gave £20,000 to her son. She made no other gifts in 2024/25 or 2025/26. What is the value of the potentially exempt transfer after exemptions? Give your answer to the nearest £.",
      answer: { value: 14000, dp: 0, unit: "£" },
      steps: [
        "Annual exemption 2025/26 = £3,000; unused 2024/25 exemption brought forward = £3,000.",
        "PET = £20,000 - £6,000 = £14,000."
      ],
      why: "The current year's annual exemption is used first, then any unused exemption from the year before.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3a-02", o: "d3a", type: "mc", marks: 2, diff: 2,
      stem: "In 2024/25 Ignatius made a gift of £1,000 to his brother, his only gift that year. On 1 August 2025 he gave £10,000 to his sister, his only gift in 2025/26. What is the value of the PET of 1 August 2025 after exemptions?",
      options: ["£4,000", "£7,000", "£5,000", "£6,000"],
      answer: 2,
      wrong: { 0: "This brings forward the whole £3,000 of 2024/25, but £1,000 of it was used.", 1: "This uses only the 2025/26 exemption, forgetting the £2,000 brought forward.", 3: "This brings forward the £1,000 used instead of the £2,000 left." },
      why: "2025/26 exemption £3,000 plus the unused £2,000 of 2024/25: £10,000 - £5,000 = £5,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3a-03", o: "d3a", type: "mc", marks: 2, diff: 2,
      stem: "Juniper gave £300 to her nephew for his birthday in 2025/26, her only gift to him that year. How is the gift treated?",
      options: ["£250 is exempt as a small gift and £50 is a PET", "It is wholly exempt as a small gift", "It is outside the small gifts exemption, but the annual exemption can cover it", "It is a CLT, as it is more than the £250 small gifts limit"],
      answer: 2,
      wrong: { 0: "The small gifts exemption cannot cover part of a gift above £250.", 1: "Gifts above £250 to one person in a year lose the small gifts exemption.", 3: "A gift to an individual is a PET, whatever its size." },
      why: "The small gifts exemption applies only if gifts to the person total no more than £250 in the year; otherwise the annual exemption is used.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3a-04", o: "d3a", type: "num", marks: 2, diff: 2,
      stem: "On 1 September 2025 Kingsley gave £17,000 to his son on the day of his son's wedding. Kingsley made no other gifts in 2024/25 or 2025/26. What is the value of the PET after exemptions? Give your answer to the nearest £.",
      answer: { value: 6000, dp: 0, unit: "£" },
      steps: [
        "Marriage exemption from a parent = £5,000: £17,000 - £5,000 = £12,000.",
        "Annual exemptions for 2025/26 and 2024/25 = £6,000.",
        "PET = £12,000 - £6,000 = £6,000."
      ],
      why: "A parent's wedding gift is first reduced by the £5,000 marriage exemption, then by the annual exemptions.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3a-05", o: "d3a", type: "match", marks: 2, diff: 1,
      stem: "Each of the following gave a gift to Lorcan and Marisol on their wedding day. Match each giver to the marriage exemption available.",
      rows: ["Marisol's mother", "Lorcan's grandfather", "Marisol's aunt", "Lorcan's father"],
      cols: ["£5,000", "£2,500", "£1,000"],
      answer: [0, 1, 2, 0],
      why: "The marriage exemption is £5,000 for a parent, £2,500 for a grandparent and £1,000 for anyone else.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3a-06", o: "d3a", type: "mr", marks: 2, diff: 2,
      stem: "Ottoline pays her grandson's school fees each term. Which TWO facts support a claim that the payments are exempt as normal expenditure out of income?",
      options: [
        "She has paid every term for four years and has agreed to pay until he leaves school",
        "She has made large one-off gifts to other relatives",
        "Each year's payments come to less than £3,000",
        "She pays from her salary and still lives comfortably on what is left",
        "Her grandson is under 18"
      ],
      answer: [0, 3],
      wrong: { 1: "One-off gifts elsewhere do not show these payments are normal spending from income.", 2: "There is no money limit on this exemption; the £3,000 figure is the annual exemption.", 4: "The recipient's age is not a condition." },
      why: "The exemption needs gifts that are habitual, made out of income rather than capital, and leave the giver's usual standard of living intact.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3a-07", o: "d3a", type: "num", marks: 2, diff: 3,
      stem: "Philippe made no gifts in 2024/25. In 2025/26 he gave £2,000 to his niece on 10 May 2025 and £30,000 into a trust on 1 August 2025. What is the chargeable lifetime transfer of 1 August 2025 after exemptions? Give your answer to the nearest £.",
      answer: { value: 26000, dp: 0, unit: "£" },
      steps: [
        "Gift to niece: covered by £2,000 of the 2025/26 annual exemption, leaving £1,000.",
        "Trust gift: £30,000 - £1,000 (rest of 2025/26) - £3,000 (2024/25 brought forward) = £26,000."
      ],
      why: "Annual exemptions are set against gifts in date order, using the current year's first and then the year before's.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3a-08", o: "d3a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about inheritance tax exemptions true or false?",
      rows: [
        "Gifts between spouses who are both long-term UK resident are exempt without limit.",
        "The small gifts exemption covers the first £250 of a larger gift.",
        "An unused annual exemption can be carried forward one year only.",
        "The annual exemption can be set against the death estate."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "The spouse exemption has no limit; the small gifts exemption is all or nothing; the annual exemption carries forward one year and applies only to lifetime gifts.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3a-09", o: "d3a", type: "mc", marks: 2, diff: 1,
      stem: "In October 2025 Quinlan gave £500,000 to his civil partner. Both are long-term UK resident. How is the gift treated for inheritance tax?",
      options: ["A PET of £494,000 after annual exemptions", "A chargeable lifetime transfer", "An exempt transfer", "A PET, exempt only if he survives seven years"],
      answer: 2,
      wrong: { 0: "A gift to a civil partner is exempt in full; annual exemptions are not needed.", 1: "A CLT is a gift into a trust, not to a civil partner.", 3: "No survival period is needed; the gift is exempt at once." },
      why: "Gifts between spouses or civil partners who are both long-term UK resident are exempt without limit.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3a-10", o: "d3a", type: "mc", marks: 2, diff: 2,
      stem: "In December 2025 Delphina gave £250 to each of her 12 grandchildren, and £400 to her godson. These were her only gifts in 2025/26. How much of her 2025/26 annual exemption is used?",
      options: ["£3,400", "£150", "£3,000", "£400"],
      answer: 3,
      wrong: { 0: "The gifts of £250 are small gifts and use no annual exemption.", 1: "No part of the £400 gift is a small gift, so the whole £400 uses the annual exemption.", 2: "The grandchildren's gifts are exempt as small gifts, so they do not use the annual exemption." },
      why: "Each £250 gift is within the small gifts limit. The £400 gift exceeds £250, so it is covered by £400 of the annual exemption.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3a-11", o: "d3a", type: "num", marks: 2, diff: 2,
      stem: "On 1 May 2025 Reinhold gave £12,000 to his granddaughter on her wedding day. He made no other gifts in 2024/25 or 2025/26. What is the value of the PET after exemptions? Give your answer to the nearest £.",
      answer: { value: 3500, dp: 0, unit: "£" },
      steps: [
        "Marriage exemption from a grandparent = £2,500.",
        "Annual exemptions for 2025/26 and 2024/25 = £6,000.",
        "PET = £12,000 - £2,500 - £6,000 = £3,500."
      ],
      why: "A grandparent's wedding gift gets £2,500 of marriage exemption before the annual exemptions.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3a-12", o: "d3a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. A gift of £200 to the same friend in each of two tax years can be exempt as a small gift each time.\n2. A gift from a parent made a year after the wedding qualifies for the £5,000 marriage exemption.\nWhich of the statements are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: the gift must be made on or before the marriage; statement 1 is right.", 2: "Statement 2 is wrong: a gift after the wedding is not made in view of it.", 3: "Statement 1 is right: the £250 limit applies per recipient per tax year." },
      why: "The small gifts limit renews each tax year. The marriage exemption needs a gift made on or before the wedding, in view of it.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3a-13", o: "d3a", type: "mc", marks: 2, diff: 2,
      stem: "Elowen has already used her annual exemptions for 2025/26 and 2024/25. Which of the following gifts she makes later in 2025/26 is NOT exempt?",
      options: ["£240 to her nephew, her only gift to him that year", "£50,000 to her civil partner, who is long-term UK resident", "£1,000 to a friend on the friend's wedding day", "£400 to her goddaughter, her only gift to her that year"],
      answer: 3,
      wrong: { 0: "A gift of up to £250 to one person in the year is a small gift.", 1: "Gifts to a civil partner are exempt.", 2: "Anyone may give £1,000 free of tax in view of a marriage." },
      why: "The £400 gift exceeds the small gifts limit, and with no annual exemption left it is a chargeable PET.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3a-14", o: "d3a", type: "num", marks: 2, diff: 3,
      stem: "Sorcha made no gifts in 2023/24. On 1 January 2025 she gave £1,800 to her daughter, her only gift in 2024/25. On 1 June 2025 she gave £20,000 to her son. What is the PET of 1 June 2025 after exemptions? Give your answer to the nearest £.",
      answer: { value: 15800, dp: 0, unit: "£" },
      steps: [
        "The 2024/25 gift of £1,800 uses £1,800 of the 2024/25 exemption (current year first), leaving £1,200.",
        "The unused 2023/24 exemption cannot be carried forward beyond 2024/25, so it is lost.",
        "1 June 2025: £20,000 - £3,000 (2025/26) - £1,200 (2024/25) = £15,800."
      ],
      why: "Each year's gifts use that year's exemption first; only the previous year's unused amount carries forward.",
      rev: ['solve', 'fact']
    },
    // d3b: planning
    {
      id: "d3b-01", o: "d3b", type: "mc", marks: 2, diff: 1,
      stem: "Felicity, aged 62, wants to give £150,000 to her daughter now. She could give cash or shares worth £150,000 that are expected to double in value over ten years. Which gift is better for inheritance tax, and why?",
      options: ["The cash, as cash gifts get a larger annual exemption", "The cash, as gifts of shares are chargeable lifetime transfers", "Either, as both are valued at death", "The shares, as their later growth stays out of her estate"],
      answer: 3,
      wrong: { 0: "The annual exemption is the same whatever is given.", 1: "A gift of shares to an individual is a PET, like a gift of cash.", 2: "A lifetime gift is valued when made, not at death." },
      why: "A lifetime gift is valued when it is made, so giving assets expected to grow keeps the growth out of the giver's estate.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3b-02", o: "d3b", type: "mc", marks: 2, diff: 2,
      stem: "Gaspard, aged 70 and divorced, gives £400,000 to his son. Which outcome is correct if he survives the gift by seven years?",
      options: ["The gift is exempt and uses none of the band for his estate", "Tax is due on the gift, less 80% taper relief", "The gift remains chargeable but at the lifetime rate", "The gift is exempt, but the band for his estate is reduced"],
      answer: 0,
      wrong: { 1: "Taper relief is for death within seven years; after seven years the gift is exempt.", 2: "A PET is never charged at the lifetime rate.", 3: "An exempt PET does not reduce the band available for the estate." },
      why: "A PET survived by seven years becomes fully exempt and falls out of the seven-year look-back for the estate.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3b-03", o: "d3b", type: "num", marks: 2, diff: 2,
      stem: "Hector, who has never married, expects to leave an estate of £900,000, including no home, to his nephew. He gives £200,000 of it to his nephew now and survives the gift by seven years. By how much does this reduce the inheritance tax on his death? Give your answer to the nearest £.",
      answer: { value: 80000, dp: 0, unit: "£" },
      steps: [
        "Tax without the gift = (£900,000 - £325,000) x 40% = £230,000.",
        "With the gift exempt, the estate is £700,000: tax = (£700,000 - £325,000) x 40% = £150,000.",
        "Saving = £230,000 - £150,000 = £80,000."
      ],
      why: "A PET survived by seven years removes its value from the estate, which here would be taxed at 40%.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3b-04", o: "d3b", type: "mr", marks: 2, diff: 2,
      stem: "Isambard, a widower, owns his home and investments, and plans to leave everything to his son. Which TWO actions would reduce the inheritance tax on his death?",
      options: [
        "Making regular gifts to his grandchildren from his surplus income",
        "Changing his will to leave his home to his nephew instead of his son",
        "Using his £3,000 annual exemption each year",
        "Selling his investments and keeping the cash in a bank account",
        "Lending £50,000 to his son, repayable on demand"
      ],
      answer: [0, 2],
      wrong: { 1: "His nephew is not a direct descendant, so the residence nil rate band would be lost.", 3: "Cash in his estate is taxed just like investments.", 4: "The loan is a debt owed to him, so its value stays in his estate." },
      why: "Regular gifts from surplus income and annual exemption gifts are exempt at once and take value out of his estate.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3b-05", o: "d3b", type: "mc", marks: 2, diff: 2,
      stem: "Jemima, who is divorced, plans to leave her home, worth £400,000, to her niece. Her estate, worth £1,200,000 in all, is well above the nil rate band. How much inheritance tax would she save by leaving the home to her granddaughter instead?",
      options: ["£35,000", "£130,000", "£70,000", "£0"],
      answer: 2,
      wrong: { 0: "This values the saving at the lifetime rate of 20%.", 1: "This is 40% of the nil rate band, not the residence band.", 3: "A granddaughter is a direct descendant, so the residence band becomes available." },
      why: "Leaving the home to a direct descendant gives a residence nil rate band of £175,000 (the home is worth more), saving £175,000 x 40% = £70,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3b-06", o: "d3b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about inheritance tax planning true or false?",
      rows: [
        "A gift that the giver survives by seven years falls out of the inheritance tax charge.",
        "Taper relief reduces the tax on a gift made two years before death.",
        "A lifetime gift is valued when it is made, so later growth is outside the giver's estate.",
        "Leaving everything to a spouse wastes the first spouse's nil rate band."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "PETs survived by seven years are exempt and gifts are valued when made. Taper relief needs more than three years, and an unused band passes to the surviving spouse.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3b-07", o: "d3b", type: "mc", marks: 2, diff: 2,
      stem: "Kenelm's only daughter is already wealthy, with an estate well above her own bands. He is deciding whether to leave investments to her or to his grandchildren. Why might leaving them to the grandchildren save inheritance tax?",
      options: ["Legacies to grandchildren are exempt", "It avoids a second charge when his daughter dies", "Grandchildren receive a larger nil rate band of their own", "It doubles the residence nil rate band"],
      answer: 1,
      wrong: { 0: "Legacies to grandchildren are chargeable on Kenelm's death.", 2: "The nil rate band does not depend on who inherits.", 3: "The residence band depends on a home passing, not on investments." },
      why: "Skipping a generation means the wealth is taxed once, on Kenelm's death, instead of again when his daughter dies.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3b-08", o: "d3b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. Giving to an individual rather than into a trust avoids lifetime inheritance tax.\n2. A lifetime gift of shares avoids capital gains tax.\nWhich of the statements are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: a gift is a disposal at market value; statement 1 is right.", 2: "Statement 2 is wrong: capital gains tax can arise on a lifetime gift.", 3: "Statement 1 is right: a PET bears no lifetime tax." },
      why: "A gift to an individual is a PET with no lifetime tax. A lifetime gift of a chargeable asset is a disposal for capital gains tax, while death is not.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3b-09", o: "d3b", type: "num", marks: 2, diff: 3,
      stem: "Leocadia, who is divorced, gives £500,000 (after exemptions) to her son. She has made no other gifts. Compared with dying within three years of the gift, how much less inheritance tax would be payable on the gift if she died 4 years 6 months after it? Give your answer to the nearest £.",
      answer: { value: 28000, dp: 0, unit: "£" },
      steps: [
        "Tax on death = (£500,000 - £325,000) x 40% = £70,000.",
        "Within three years: no taper relief, £70,000.",
        "After 4 years 6 months: taper relief 40%, so £70,000 x 60% = £42,000.",
        "Difference = £70,000 - £42,000 = £28,000."
      ],
      why: "Taper relief rises the longer the giver survives; four to five years cuts the death tax on the gift by 40%.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3b-10", o: "d3b", type: "mc", marks: 2, diff: 2,
      stem: "Montague, whose estate is well above his bands, gives £3,000 to his nephew at the start of each tax year for five years, his only gifts, and dies during the sixth year. Compared with keeping the money, how much inheritance tax on his death do these gifts save?",
      options: ["£1,200", "£6,000", "£3,000", "£15,000"],
      answer: 1,
      wrong: { 0: "This is the saving for one year's gift only.", 2: "This values the saving at 20% instead of 40%.", 3: "This is the amount given, not the tax saved." },
      why: "Each £3,000 gift is covered by the annual exemption, so £15,000 leaves the estate at once, saving 40%: £6,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3b-11", o: "d3b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following would NOT reduce the inheritance tax on Nicolette's death?",
      options: ["Using her £3,000 annual exemption each year", "Giving cash to her husband", "Selling shares to her son at full market value", "Making regular gifts from her surplus income"],
      answer: 2,
      wrong: { 0: "Gifts covered by the annual exemption are exempt and leave her estate at once.", 1: "Gifts to a spouse are exempt and move value out of her estate.", 3: "Regular gifts from surplus income are exempt at once." },
      why: "A sale at full value swaps the shares for cash of the same value, so her estate does not fall.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3b-12", o: "d3b", type: "mc", marks: 2, diff: 3,
      stem: "Ottavio, who is divorced and has made no gifts, gives £325,000 into a trust for his grandchildren. Which statement about this gift is correct?",
      options: ["Lifetime tax of £65,000 is due at once", "It is a PET, because the trust is for the benefit of his grandchildren", "No lifetime tax, and after seven years the band is free again", "It permanently uses up his nil rate band for his estate"],
      answer: 2,
      wrong: { 0: "The gift is within the £325,000 band, so no lifetime tax is due.", 1: "A gift into a trust is a CLT, not a PET.", 3: "Once seven years pass, the gift drops out of the look-back of later gifts and the estate." },
      why: "A CLT within the nil rate band bears no lifetime tax, and after seven years it no longer reduces the band for later transfers.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3a-15",
      o: "d3a",
      type: "mc",
      marks: 2,
      diff: 3,
      stem: "Ignatia Holm, a retired judge, has pension income of £95,000 a year and spends about £50,000 of it. Since 2019 she has paid £400 a month out of her pension into a savings account for her grandson, and these payments leave her standard of living unchanged. On 15 August 2025 she gave him £20,000 from her capital on his wedding day. She made no other gifts in 2024/25 or 2025/26. What is the value of the potentially exempt transfer made on 15 August 2025?",
      options: ["£16,300", "£11,500", "£14,500", "£9,000"],
      answer: 1,
      wrong: {
        "0": "This treats the monthly payments as chargeable gifts; they are exempt as normal expenditure out of income and do not use the annual exemptions.",
        "2": "The 2024/25 annual exemption is unused, as the monthly payments are exempt, so it is carried forward.",
        "3": "A grandparent's marriage exemption is £2,500; £5,000 is for a parent."
      },
      why: "Wedding gift £20,000 - £2,500 (grandparent) - £3,000 (2025/26) - £3,000 (2024/25) = £11,500. The monthly payments are regular, out of income and keep her standard of living, so they are exempt.",
      rev: []
    },
    {
      id: "d3a-16",
      o: "d3a",
      type: "mr",
      marks: 2,
      diff: 2,
      stem: "Leopold Ashdown, who is retired, pays his granddaughter's rent of £900 a month and wants the payments to be exempt from inheritance tax as normal expenditure out of income. Which TWO of the following are conditions of that exemption?",
      options: [
        "Each gift is £3,000 or less",
        "The gifts are part of a regular pattern of giving",
        "Leopold survives the gifts by seven years",
        "The gifts go to a spouse or a direct descendant",
        "Leopold keeps enough income for his usual standard of living"
      ],
      answer: [1, 4],
      wrong: {
        "0": "The exemption has no limit on size; £3,000 is the annual exemption.",
        "2": "Surviving seven years makes a PET exempt; normal expenditure is exempt at once.",
        "3": "The exemption applies whoever receives the gifts."
      },
      why: "Normal expenditure out of income is exempt, without limit, when the gifts are habitual, made out of income and leave the donor enough income to keep their usual standard of living.",
      rev: []
    },
    {
      id: "d3a-17",
      o: "d3a",
      type: "num",
      marks: 2,
      diff: 3,
      stem: "On 1 March 2025 Thaddeus Kirkby gave £1,000 to a friend, his only gift in 2024/25. In 2025/26 he gave £200 to each of his four godchildren in May, £18,000 to his son on his wedding day on 14 June 2025, and £40,000 into a trust on 1 February 2026. Throughout 2025/26 he also paid £2,000 a quarter out of his surplus salary towards his mother's care home fees, as he has done for five years. What is the value of the potentially exempt transfer to his son? Give your answer to the nearest £.",
      answer: { value: 8000, dp: 0, unit: "£" },
      steps: [
        "The £200 gifts are small gifts and the care fees are normal expenditure out of income: both exempt and use no annual exemption.",
        "Wedding gift: £18,000 - £5,000 (parent) = £13,000.",
        "Less the 2025/26 annual exemption £3,000 and the £2,000 left of 2024/25 (£3,000 - £1,000).",
        "PET = £13,000 - £3,000 - £2,000 = £8,000; the trust gift later gets no annual exemption."
      ],
      why: "Exemptions are set in order: small gifts and normal expenditure first, then the marriage exemption, then the current year's annual exemption and the unused part of the previous year's.",
      rev: []
    },
    {
      id: "d3a-18",
      o: "d3a",
      type: "mc",
      marks: 2,
      diff: 2,
      stem: "Rosalie Kwan earns a salary of £70,000 a year and lives comfortably on about £40,000 of it after tax. She has made several gifts to her nephew in 2025/26 and wants to know which can be exempt as normal expenditure out of income. Which of the following gifts can qualify?",
      options: [
        "A single gift of £8,000 from her savings towards his first car",
        "£5,000 a year paid from the proceeds of selling her shares",
        "£300 a month by standing order from her salary, paid for the last three years",
        "£2,000 a quarter, which forces her to draw on savings to meet her living costs"
      ],
      answer: 2,
      wrong: {
        "0": "A one-off gift from savings is neither regular nor out of income.",
        "1": "Share sale proceeds are capital, not income.",
        "3": "Gifts that leave her unable to keep her usual standard of living from income do not qualify."
      },
      why: "The standing order is regular, paid out of salary and leaves her standard of living unaffected, so it is exempt with no limit.",
      rev: []
    },
    {
      id: "d3a-19",
      o: "d3a",
      type: "match",
      marks: 2,
      diff: 2,
      stem: "Oswin Tarrant made the following gifts in 2025/26. Leaving aside the annual exemption, which of the two exemptions shown, if either, covers each gift?",
      rows: [
        "£220 to each of his six grandchildren at Christmas",
        "£150 a month from his pension to his niece, as for the last four years",
        "£260 to his neighbour, his only gift to her in the year",
        "£10,000 from his savings to his son, his only gift to him"
      ],
      cols: ["Small gifts", "Normal expenditure", "Neither of these"],
      answer: [0, 1, 2, 2],
      why: "Gifts of up to £250 a recipient a year are small gifts, but £260 is over the limit, so none of it is covered. Regular gifts from income are normal expenditure. A one-off gift from savings is neither (the annual exemption may cover part).",
      rev: []
    }
  ],
  mtq: [
    {
      id: "mtq-d3-01", area: "d", o: ["d3a", "d3b"],
      scenario: "Ingrid and her husband, Lars, are both long-term UK resident. She made no gifts in 2024/25. Her gifts in 2025/26 are listed below. Every month since 2021 she has also paid £400 from her salary into a savings account for her grandson; she lives comfortably on the rest of her income. She plans to give £40,000 to her nephew on 10 October 2027 and to make no other gifts in 2026/27 or 2027/28.",
      table: { caption: "Ingrid: gifts in 2025/26", head: ["Date", "Gift"], rows: [["20 April 2025", "£200 to each of her six godchildren"], ["15 June 2025", "£16,000 to her daughter on her wedding day"], ["1 September 2025", "£150,000 to Lars"], ["12 February 2026", "£1,000 to her friend Tomasz on his wedding day"]] },
      items: [
        {
          id: "mtq-d3-01-1", type: "num", marks: 2, diff: 2,
          stem: "What is the potentially exempt transfer of 15 June 2025 after exemptions? Give your answer to the nearest £.",
          answer: { value: 5000, dp: 0, unit: "£" },
          steps: [
            "Marriage exemption from a parent = £5,000: £16,000 - £5,000 = £11,000.",
            "The godchildren's gifts are small gifts and use no annual exemption.",
            "Less annual exemptions for 2025/26 and 2024/25, £6,000: PET = £5,000."
          ],
          why: "Small gifts use no annual exemption; the wedding gift takes the parent's marriage exemption and then both annual exemptions.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d3-01-2", type: "mc", marks: 2, diff: 2,
          stem: "If Ingrid makes the planned gift to her nephew on 10 October 2027, what will the potentially exempt transfer be after exemptions?",
          options: ["£34,000", "£37,000", "£40,000", "£39,750"],
          answer: 0,
          wrong: { 1: "With no gifts in 2026/27, its unused exemption is brought forward too.", 2: "The annual exemptions for 2027/28 and 2026/27 are both available.", 3: "The small gifts exemption cannot cover part of a larger gift." },
          why: "The annual exemption for 2027/28 and the unused one for 2026/27 bring the PET to £40,000 - £6,000 = £34,000.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d3-01-3", type: "match", marks: 2, diff: 2,
          stem: "Is each of the following fully exempt from inheritance tax?",
          rows: ["The gifts to her godchildren", "The gift to Lars", "The gift to Tomasz", "The planned gift to her nephew"],
          cols: ["Yes", "No"],
          answer: [0, 0, 0, 1],
          why: "Gifts of £200 are small gifts, gifts to a spouse are exempt and anyone may give £1,000 in view of a marriage. The nephew's gift will be a PET.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d3-01-4", type: "mc", marks: 2, diff: 2,
          stem: "Which exemption covers the monthly payments for Ingrid's grandson?",
          options: ["The small gifts exemption", "The annual exemption", "Normal expenditure out of income", "None of them: each payment is a PET"],
          answer: 2,
          wrong: { 0: "The payments total £4,800 a year, well above £250.", 1: "The payments need no annual exemption: another exemption covers them in full, with no limit.", 3: "They meet the conditions of the normal expenditure exemption." },
          why: "The payments are regular, come from her salary and leave her usual standard of living intact, so they are exempt as normal expenditure out of income.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d3-01-5", type: "mc", marks: 2, diff: 2,
          stem: "If Ingrid makes the planned gift to her nephew and lives beyond 10 October 2034, how will it be treated on her death?",
          options: ["Taxed with 80% taper relief", "Fully exempt", "Taxed at 20%", "Set against her residence nil rate band"],
          answer: 1,
          wrong: { 0: "Taper relief applies only to death within seven years.", 2: "A PET is never charged at the lifetime rate.", 3: "The residence band applies only to the death estate." },
          why: "A PET survived by seven years becomes fully exempt.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-d3-02",
      area: "d",
      o: ["d3a", "d2a", "d4a"],
      scenario: "Benedikt Harrowby is a wealthy businessman, long-term UK resident, married to Liesel, who is also long-term UK resident. His salary far exceeds his living costs. On 1 March 2021 he gave £120,000 (gross, after exemptions) to a trust for his nephews, on which no lifetime tax was due. His only gift in 2024/25 was £1,200 to a friend on 10 January 2025. Since 2021 he has paid £500 a month out of his surplus salary into a savings account for his grandson, and he continued to do so throughout 2025/26. His other gifts in 2025/26 are in the table. The gift on 1 December 2025 was into a discretionary trust for his grandchildren, and the trustees agreed to pay any inheritance tax due. Benedikt's daughter, Clara, plans to use the cash she received to help buy a flat, and asks whether she will have to pay any tax on it. Benedikt is in good health and plans to make further gifts in 2026/27, and he has asked how the tax on the trust gift would change if he paid it himself, and when it must be paid.",
      table: {
        caption: "Benedikt Harrowby: gifts in 2025/26",
        head: ["Date", "Gift", "£"],
        rows: [
          ["15 May 2025", "To each of his five nephews", "200"],
          ["20 June 2025", "To his daughter Clara on her wedding day", "24,000"],
          ["1 September 2025", "To Liesel", "50,000"],
          ["1 December 2025", "Into a discretionary trust", "400,000"]
        ]
      },
      items: [
        {
          id: "mtq-d3-02-1",
          type: "num",
          marks: 2,
          diff: 3,
          stem: "What is the value of the potentially exempt transfer to Clara? Give your answer to the nearest £.",
          answer: { value: 14200, dp: 0, unit: "£" },
          steps: [
            "Marriage exemption from a parent: £24,000 - £5,000 = £19,000.",
            "Annual exemption 2025/26: £3,000 (the nephews' gifts are small gifts and the monthly payments are normal expenditure, so neither uses it).",
            "2024/25 annual exemption left: £3,000 - £1,200 = £1,800.",
            "PET = £19,000 - £3,000 - £1,800 = £14,200."
          ],
          why: "The marriage exemption comes first, then the current year's annual exemption and the unused part of the previous year's.",
          rev: []
        },
        {
          id: "mtq-d3-02-2",
          type: "match",
          marks: 2,
          diff: 2,
          stem: "How is each of the following of Benedikt's gifts treated for inheritance tax?",
          rows: [
            "£200 to each of his five nephews",
            "£500 a month to his grandson's savings account",
            "£50,000 to Liesel",
            "£400,000 into the discretionary trust"
          ],
          cols: ["Exempt: small gifts", "Exempt: normal expenditure", "Exempt: spouse", "Chargeable lifetime transfer"],
          answer: [0, 1, 2, 3],
          why: "Gifts of up to £250 a person a year are small gifts; regular gifts from surplus income are normal expenditure; gifts between spouses are exempt; a gift into a trust is a chargeable lifetime transfer.",
          rev: []
        },
        {
          id: "mtq-d3-02-3",
          type: "num",
          marks: 2,
          diff: 3,
          stem: "What is the lifetime inheritance tax payable by the trustees on the gift of 1 December 2025? Give your answer to the nearest £.",
          answer: { value: 39000, dp: 0, unit: "£" },
          steps: [
            "Annual exemptions for 2025/26 and 2024/25 were used by the gift to Clara, so the transfer is £400,000.",
            "Nil rate band left = £325,000 - £120,000 (the 2021 chargeable transfer, within 7 years) = £205,000.",
            "Excess = £400,000 - £205,000 = £195,000.",
            "The trustees pay, so tax = £195,000 x 20% = £39,000."
          ],
          why: "Chargeable lifetime transfers in the seven years before reduce the nil rate band; tax paid by the trustees is 20% of the excess, with no grossing up.",
          rev: []
        },
        {
          id: "mtq-d3-02-4",
          type: "mc",
          marks: 2,
          diff: 3,
          stem: "If Benedikt had agreed to pay the lifetime tax himself, what would the gross chargeable transfer on 1 December 2025 have been?",
          options: ["£448,750", "£439,000", "£400,000", "£418,750"],
          answer: 0,
          wrong: {
            "1": "This adds tax at 20% of the excess; tax paid by the donor is grossed up at 20/80.",
            "2": "When the donor pays, the tax is part of the loss to his estate and is added.",
            "3": "This ignores the 2021 chargeable transfer, which reduces the nil rate band."
          },
          why: "Tax = £195,000 x 20/80 = £48,750, as the donor's payment of the tax also reduces his estate. Gross transfer = £400,000 + £48,750 = £448,750.",
          rev: []
        },
        {
          id: "mtq-d3-02-5",
          type: "mc",
          marks: 2,
          diff: 2,
          stem: "By what date must the lifetime inheritance tax on the gift of 1 December 2025 be paid?",
          options: ["30 April 2026", "30 June 2026", "31 January 2027", "1 June 2026"],
          answer: 1,
          wrong: {
            "0": "30 April after the tax year is the date for gifts made from 6 April to 30 September.",
            "2": "31 January is the self-assessment date, not an inheritance tax date.",
            "3": "The date is six months after the end of the month of the gift, not six months after the gift."
          },
          why: "For a chargeable lifetime transfer made from 1 October to 5 April, tax is due six months after the end of the month of the gift: 30 June 2026.",
          rev: []
        }
      ],
      rev: []
    }
  ]
};
