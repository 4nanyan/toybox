// ACCA TX-UK part B7: Pensions and income tax planning. Original content (see acca/tools/FORMAT.md). Tax year 2025/26,
// Finance Act 2025; rates and allowances from acca/tx/data/rates.js.
(window.ACCA_TX_DATA = window.ACCA_TX_DATA || {}).b7 = {
  lessons: {
    b7a: {
      cap: "Pension contributions",
      tldr: "Relief is capped by earnings; the £60,000 annual allowance is tapered at high incomes and can use 3 earlier years' unused amounts.",
      icon: "growth",
      points: [
        { h: "Personal pensions", t: "Contributions are paid **net of 20%**; the scheme reclaims the basic rate tax. Higher rate relief comes from **extending the basic and higher rate bands** by the gross contribution." },
        { h: "Occupational schemes", t: "An employee's contributions to an employer's scheme are usually **deducted from employment income** before tax (net pay), giving relief at the employee's top rate at once." },
        { h: "How much gets relief", t: "Relief is given on gross contributions up to the **higher of £3,600 and relevant earnings** (employment and trading income, not investment income). Someone with no earnings can pay £2,880 net for £3,600 gross." },
        { h: "Employer contributions", t: "Contributions by an employer are an **exempt benefit**: no income tax and no NIC for the employee. They count towards the employee's annual allowance." },
        { h: "Annual allowance", t: "Total contributions (the person's gross plus the employer's) above the **£60,000** annual allowance give an **annual allowance charge**: the excess is taxed as the top slice of non-savings income, at the person's marginal rates." },
        { h: "Carry forward", t: "Unused allowance of the **three previous years** can be carried forward, if the person was a scheme member in those years. The current year's allowance is used first, then the earliest year's." },
        { h: "The taper", t: "If **adjusted income** (income plus employer contributions) exceeds **£260,000** (and threshold income exceeds £200,000), the allowance falls by £1 for every £2 over, to a **minimum of £10,000**." }
      ],
      visual: {
        kind: "flow", title: "Testing contributions against the annual allowance",
        steps: [
          { h: "Total contributions", t: "Own gross contributions plus the employer's" },
          { h: "This year's allowance", t: "£60,000, or less after the taper" },
          { h: "Unused from 3 years", t: "Earliest year first, if a member" },
          { h: "Excess", t: "Taxed as top slice of non-savings income" }
        ]
      },
      terms: [
        { t: "Relevant earnings", d: "Employment income, trading profits and similar earned income; the limit for tax relief on a person's own pension contributions." },
        { t: "Annual allowance", d: "The amount, £60,000 for 2025/26, that may be paid into pensions for a person in a tax year without an extra tax charge." },
        { t: "Annual allowance charge", d: "Income tax on contributions above the available annual allowance, charged at the person's marginal rates." },
        { t: "Carry forward", d: "Using unused annual allowance from the three previous tax years, the earliest first." },
        { t: "Adjusted income", d: "Broadly, a person's net income plus employer pension contributions; above £260,000 it tapers the annual allowance." }
      ],
      example: {
        scenario: "Wiremu Mwangi earns a salary of £120,000. In 2025/26 he pays personal pension contributions of £40,000 (net), and his employer contributes £30,000. He has been a scheme member for many years; his unused allowance is £10,000 from 2022/23, £5,000 from 2023/24 and nil from 2024/25.",
        steps: [
          "Gross personal contribution = £40,000 x 100/80 = £50,000; total with the employer's = £80,000.",
          "Allowance available = £60,000 + £10,000 + £5,000 = £75,000; excess = £5,000.",
          "His bands are extended by £50,000, so his taxable income of £107,430 plus the excess stays in the higher rate band.",
          "Annual allowance charge = £5,000 x 40% = £2,000."
        ],
        answer: "Wiremu pays an annual allowance charge of £2,000. Adjusted income is under £260,000, so there is no taper."
      },
      traps: [
        { wrong: "Relief is limited to £60,000 whatever the earnings.", right: "Relief on own contributions is limited to relevant earnings (or £3,600); the annual allowance is a separate test." },
        { wrong: "Employer contributions do not count towards the allowance.", right: "They count, though they are not taxed as a benefit." },
        { wrong: "Unused allowance from any earlier year carries forward.", right: "Only the three previous tax years, and only if the person was a member." },
        { wrong: "Employer contributions are deducted from the employee's income.", right: "Only the employee's own contributions are deducted; the employer's are an exempt benefit, neither taxed nor deducted." }
      ],
      check: {
        q: "Farah has no earnings. What is the most she can pay into a personal pension with tax relief?",
        options: ["£3,600 gross, £2,880 paid", "Nothing", "£60,000 gross"],
        answer: 0,
        why: "Without relevant earnings, relief is given on gross contributions of up to £3,600."
      }
    },
    b7b: {
      cap: "Spouses' planning",
      tldr: "Couples cut their combined tax by moving income-producing assets to the spouse with the lower rate and by using both partners' allowances.",
      icon: "handshake",
      points: [
        { h: "Use both allowances", t: "Each spouse or civil partner has their own personal allowance, savings and dividend nil rate bands and basic rate band. Income in the name of a spouse who does not use them is taxed less." },
        { h: "Moving assets", t: "Giving shares, savings or a let property to the lower-rate spouse moves the **income** to them. The gift must be **outright**, with no strings attached, or the income stays with the giver." },
        { h: "No CGT on the move", t: "Transfers between spouses or civil partners living together are at **no gain, no loss** for CGT, so assets can be moved without a tax cost." },
        { h: "Joint ownership", t: "Putting an asset into **joint names** moves half of the income, under the 50:50 rule for spouses, without giving all of it away." },
        { h: "Salary and pensions", t: "A business can pay a spouse a **commercial salary for real work**, using their allowance; a non-earning spouse can pay £2,880 into a pension and get £3,600 in it." },
        { h: "The marriage allowance", t: "Where neither pays tax above the basic rate, £1,260 of allowance can be moved to save up to £252." }
      ],
      visual: {
        kind: "compare", title: "Who should own the asset?",
        cols: ["Higher rate spouse", "Spouse with no income"],
        rows: [
          { h: "£2,500 of interest", cells: ["£1,000 tax at 40%", "Nil: within the allowance"] },
          { h: "£8,500 of dividends", cells: ["£2,700 at 33.75% after £500", "Nil: within the allowance"] },
          { h: "Cost of the transfer", cells: ["No gain, no loss for CGT", "Must be an outright gift"] }
        ]
      },
      terms: [
        { t: "No gain, no loss", d: "The CGT treatment of a transfer between spouses or civil partners: the receiver takes over the giver's cost, so no gain arises." },
        { t: "Outright gift", d: "A transfer of an asset with no conditions, so the receiver owns it and its income completely." }
      ],
      example: {
        scenario: "Vusi Keita, a higher rate taxpayer, holds bank deposits paying £2,500 of interest a year; his other interest uses his £500 nil rate band. His wife, Esperanza, has no income. Vusi gives the deposits to Esperanza outright.",
        steps: [
          "Before: Vusi pays £2,500 x 40% = £1,000.",
          "After: Esperanza's £2,500 of interest falls within her personal allowance: no tax.",
          "There is no CGT on cash, and the gift between spouses has no tax cost."
        ],
        answer: "The couple saves £1,000 a year, as long as the gift is outright."
      },
      traps: [
        { wrong: "Income can be moved while the giver keeps control of the asset.", right: "The gift must be outright, with no conditions, for the income to be the receiver's." },
        { wrong: "Moving assets between spouses triggers CGT.", right: "It is at no gain, no loss." },
        { wrong: "A spouse can be paid any salary to use their allowance.", right: "It must be a commercial rate for work actually done, or it is not deductible." }
      ],
      check: {
        q: "Which spouse should hold an investment, to lower the couple's tax?",
        options: ["The one with the higher income", "The one with the lower marginal rate", "It makes no difference"],
        answer: 1,
        why: "The income is then taxed at the lower rate, using that spouse's allowances and bands."
      }
    },
    b7c: {
      cap: "Salary or dividends",
      tldr: "Owner-managers weigh salary (deductible, with NIC) against dividends (no NIC, lower rates, from taxed profits) and exempt benefits.",
      icon: "scale",
      points: [
        { h: "Salary or bonus", t: "**Deductible** for corporation tax, but bears **employer's NIC at 15%** and **employee's NIC** at 8% or 2%, and income tax at 20%, 40% or 45%." },
        { h: "Dividends", t: "**Not deductible**: paid from profits after corporation tax (19% to 25%). **No NIC**, a £500 nil rate band, then 8.75%, 33.75% or 39.35%." },
        { h: "A small salary", t: "Many owner-managers take a salary around the personal allowance: little or no NIC, it uses the allowance, is deductible and counts as relevant earnings." },
        { h: "Exempt benefits", t: "Some benefits cost neither tax nor NIC: **employer pension contributions**, one mobile phone, workplace parking. An employer pension contribution is also deductible for the company." },
        { h: "Employment allowance", t: "A company whose only employee paid above £5,000 is a director cannot claim it, which makes salary dearer for one-person companies." },
        { h: "Self-employed", t: "A sole trader pays income tax and class 4 on all profits, whatever is drawn; drawings are not a cost of the business." }
      ],
      visual: {
        kind: "compare", title: "Taking profit out of a company",
        cols: ["Salary or bonus", "Dividend"],
        rows: [
          { h: "Corporation tax", cells: ["Deductible", "Paid out of taxed profit"] },
          { h: "NIC", cells: ["Employer 15%, employee 8% or 2%", "None"] },
          { h: "Income tax (basic rate)", cells: ["20%", "8.75% after £500 at 0%"] },
          { h: "Pension relief", cells: ["Relevant earnings", "Not relevant earnings"] }
        ]
      },
      terms: [
        { t: "Owner-manager", d: "A person who owns a company and also works for it as a director, so can be paid by salary or by dividends." },
        { t: "Exempt benefit", d: "A benefit an employer provides that is free of income tax and NIC, such as a pension contribution." }
      ],
      example: {
        scenario: "Pilar Aguilar owns her company and is a higher rate taxpayer whose salary is already above £50,270 and whose dividend nil rate band is used. She can take an extra £10,000 as a bonus or as a dividend.",
        steps: [
          "Bonus: income tax £4,000 (40%) + employee's NIC £200 (2%): she keeps £5,800. The company also pays £1,500 of employer's NIC but saves corporation tax.",
          "Dividend: income tax £10,000 x 33.75% = £3,375: she keeps £6,625. The company pays corporation tax on the profit first.",
          "The answer depends on both sides: her taxes and the company's NIC and corporation tax."
        ],
        answer: "Pilar keeps £825 more from a dividend, but the full comparison must include the company's costs."
      },
      traps: [
        { wrong: "Dividends are deductible for corporation tax.", right: "They are paid out of taxed profits; only salary, bonuses and employer's NIC are deductible." },
        { wrong: "Dividends bear NIC.", right: "No NIC is due on dividends." },
        { wrong: "Employer pension contributions are taxed as a benefit.", right: "They are exempt from income tax and NIC." }
      ],
      check: {
        q: "Which of these bears national insurance?",
        options: ["A dividend", "A bonus", "An employer pension contribution"],
        answer: 1,
        why: "A bonus is earnings for class 1; dividends and employer pension contributions bear no NIC."
      }
    }
  },
  questions: [
    // b7a: pension contributions
    {
      id: "b7a-01", o: "b7a", type: "num", marks: 2, diff: 2,
      stem: "Jana Molina has a salary of £70,000 and no other income. In 2025/26 she paid £4,000 (the amount paid) into a personal pension. What is her income tax liability? Give your answer to the nearest £.",
      answer: { value: 14432, dp: 0, unit: "£" },
      steps: [
        "Gross contribution = £4,000 x 100/80 = £5,000; basic rate band = £42,700.",
        "Taxable income = £70,000 - £12,570 = £57,430.",
        "£42,700 x 20% = £8,540; £14,730 x 40% = £5,892; liability £14,432."
      ],
      why: "Basic rate relief is given at source; higher rate relief comes from extending the basic rate band by the gross contribution.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7a-02", o: "b7a", type: "mc", marks: 2, diff: 1,
      stem: "Henrik Makinen has no earnings; his income is all from investments. What is the most he can pay into a personal pension in 2025/26 and receive tax relief?",
      options: ["£2,880 paid, £3,600 gross", "Nothing, as he has no earnings", "£60,000 gross", "£3,600 paid, £4,500 gross"],
      answer: 0,
      wrong: { 1: "Anyone may get relief on gross contributions of up to £3,600 a year.", 2: "£60,000 is the annual allowance; relief on his own contributions is limited by earnings or £3,600.", 3: "£3,600 is the gross limit, not the amount paid." },
      why: "Without relevant earnings, relief is limited to gross contributions of £3,600, paid as £2,880 net of 20%.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7a-03", o: "b7a", type: "mc", marks: 2, diff: 2,
      stem: "Farid Rahman earns a salary of £50,000 and pays £3,000 into his employer's occupational pension scheme under net pay arrangements. What is his employment income for 2025/26?",
      options: ["£50,000", "£53,000", "£46,250", "£47,000"],
      answer: 3,
      wrong: { 0: "Occupational contributions under net pay are deducted from employment income.", 1: "Contributions are deducted, not added.", 2: "This grosses up the contribution as if it were paid net of 20%." },
      why: "Under net pay arrangements, the employee's contributions are deducted from earnings before income tax: £50,000 - £3,000 = £47,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7a-04", o: "b7a", type: "num", marks: 2, diff: 3,
      stem: "Astrid Arce has a salary of £150,000 and no other income. In 2025/26 she makes gross personal pension contributions of £45,000 and her employer contributes £30,000. She joined a pension scheme for the first time in 2025/26. What is her annual allowance charge? Give your answer to the nearest £.",
      answer: { value: 6000, dp: 0, unit: "£" },
      steps: [
        "Total contributions = £45,000 + £30,000 = £75,000; adjusted income £180,000, so no taper: allowance £60,000.",
        "No carry forward (not a member before 2025/26): excess = £15,000.",
        "Bands extended by £45,000: basic rate to £82,700, higher rate to £170,140. Adjusted net income £105,000 gives an allowance of £10,070; taxable income £139,930.",
        "The excess sits on top, from £139,930 to £154,930, all below £170,140: charge = £15,000 x 40% = £6,000."
      ],
      why: "The excess over the annual allowance is taxed as the top slice of non-savings income at the person's marginal rate, after the bands are extended by her own gross contributions.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7a-05", o: "b7a", type: "mc", marks: 2, diff: 3,
      stem: "Ruth Laine has been a pension scheme member for many years. Her total contributions were £25,000 in 2022/23, £50,000 in 2023/24 and £60,000 in 2024/25. Her adjusted income has never exceeded £150,000. What is the most that can be contributed for her in 2025/26 without an annual allowance charge?",
      options: ["£60,000", "£85,000", "£105,000", "£75,000"],
      answer: 1,
      wrong: { 0: "This ignores the unused allowance carried forward from the three previous years.", 2: "This uses £60,000 as the allowance for 2022/23; it was £40,000.", 3: "This leaves out the unused £10,000 of 2023/24." },
      why: "Unused: 2022/23 £40,000 - £25,000 = £15,000; 2023/24 £10,000; 2024/25 nil. Available = £60,000 + £25,000 = £85,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7a-06", o: "b7a", type: "num", marks: 2, diff: 2,
      stem: "Eitan Reyes's adjusted income for 2025/26 is £300,000 and his threshold income is well over £200,000. What is his annual allowance for 2025/26? Give your answer to the nearest £.",
      answer: { value: 40000, dp: 0, unit: "£" },
      steps: [
        "Excess over £260,000 = £40,000; reduction = £40,000 ÷ 2 = £20,000.",
        "Annual allowance = £60,000 - £20,000 = £40,000."
      ],
      why: "The annual allowance is tapered by £1 for every £2 of adjusted income over £260,000, down to a minimum of £10,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7a-07", o: "b7a", type: "mc", marks: 2, diff: 2,
      stem: "Zainab Rivas's adjusted income for 2025/26 is £400,000 and her threshold income is well over £200,000. What is her annual allowance?",
      options: ["Nil", "£60,000", "£10,000", "£3,600"],
      answer: 2,
      wrong: { 0: "The taper stops at the minimum allowance.", 1: "Her adjusted income is over £260,000, so the allowance is tapered.", 3: "£3,600 is the relief limit for someone without earnings." },
      why: "The reduction would be £70,000, but the allowance cannot fall below the minimum of £10,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7a-08", o: "b7a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about pension contributions in 2025/26 are correct?",
      options: [
        "Employer contributions count towards the employee's annual allowance",
        "Personal pension contributions are paid net of basic rate tax",
        "Occupational contributions under net pay are paid net of 20%",
        "Relief on an individual's own contributions is limited to £60,000, whatever their earnings",
        "The annual allowance charge is always taxed at 20%"
      ],
      answer: [0, 1],
      wrong: { 2: "Under net pay, contributions are deducted gross from pay before tax.", 3: "Relief on own contributions is limited to relevant earnings (or £3,600).", 4: "The charge is at the person's marginal rate." },
      why: "Employer and employee contributions both count against the annual allowance; personal pension contributions are paid net, the scheme reclaiming 20%.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7a-09", o: "b7a", type: "num", marks: 2, diff: 2,
      stem: "Sunita Castillo's only income is a salary of £28,000. What is the most she can pay (the amount actually paid) into a personal pension in 2025/26 with tax relief? Give your answer to the nearest £.",
      answer: { value: 22400, dp: 0, unit: "£" },
      steps: [
        "Maximum gross contribution = relevant earnings = £28,000.",
        "Amount paid = £28,000 x 80% = £22,400."
      ],
      why: "Relief is given on gross contributions up to the higher of £3,600 and relevant earnings; personal pension contributions are paid net of 20%.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7a-10", o: "b7a", type: "mc", marks: 2, diff: 2,
      stem: "Diego Quintero has unused annual allowance from 2022/23, 2023/24 and 2024/25. His contributions for 2025/26 exceed £60,000. In what order is the allowance used?",
      options: [
        "2025/26 first, then 2022/23, 2023/24 and 2024/25",
        "2024/25 first, then 2023/24, 2022/23 and 2025/26",
        "2022/23 first, then 2023/24, 2024/25 and 2025/26",
        "2025/26 first, then 2024/25, 2023/24 and 2022/23"
      ],
      answer: 0,
      wrong: { 1: "The current year's allowance is always used first.", 2: "The current year's allowance comes before any carried forward.", 3: "After the current year, the earliest year's unused allowance is used first." },
      why: "The current year's allowance is used first, then unused allowance from the earliest of the three previous years onwards.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7a-11", o: "b7a", type: "match", marks: 2, diff: 2,
      stem: "Dev Halvorsen works for Dravik Engineering Ltd. Match each contribution to the way it gives him tax relief or exemption.",
      rows: [
        "His contribution to a personal pension",
        "His contribution to the company's scheme under net pay",
        "The company's contribution to its scheme for him"
      ],
      cols: ["Paid net, bands extended", "Deducted from employment income", "Exempt benefit"],
      answer: [0, 1, 2],
      why: "Personal pension contributions are paid net and extend the bands; net pay contributions are deducted from earnings; employer contributions are an exempt benefit.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7a-12", o: "b7a", type: "mc", marks: 2, diff: 1,
      stem: "Cosmin Villanueva, a basic rate taxpayer, pays £2,000 (the amount paid) into his personal pension. How much does the pension scheme reclaim from HMRC for him?",
      options: ["£400", "Nil", "£800", "£500"],
      answer: 3,
      wrong: { 0: "This takes 20% of the net payment; the gross is £2,500, so the tax is £500.", 1: "Basic rate relief is given through the scheme.", 2: "This uses 40%, but basic rate tax is reclaimed." },
      why: "The gross contribution is £2,000 x 100/80 = £2,500; the scheme reclaims the £500 of basic rate tax.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7a-13", o: "b7a", type: "mc", marks: 2, diff: 2,
      stem: "Sigrid Lim has contributions £8,000 above her available annual allowance for 2025/26. How is the excess taxed?",
      options: [
        "At 20%, as a flat charge",
        "As extra non-savings income at her marginal rates",
        "As savings income, after her nil rate band",
        "It is not taxed, but the excess cannot get relief"
      ],
      answer: 1,
      wrong: { 0: "The charge is not a flat 20%.", 2: "The excess is treated as non-savings income.", 3: "The excess is taxed through the annual allowance charge." },
      why: "The annual allowance charge taxes the excess as extra non-savings income on top of her taxable income, at 20%, 40% or 45%.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7a-14", o: "b7a", type: "num", marks: 2, diff: 3,
      stem: "Zoltan Fernandes has a salary of £180,000 and no other income. In 2025/26 he made gross personal pension contributions of £100,000; his employer contributed nothing. His unused annual allowance is £5,000 from 2022/23, £10,000 from 2023/24 and £15,000 from 2024/25, and he has been a member throughout. His adjusted income is under £260,000. What is his annual allowance charge? Give your answer to the nearest £.",
      answer: { value: 4000, dp: 0, unit: "£" },
      steps: [
        "Allowance available = £60,000 + £5,000 + £10,000 + £15,000 = £90,000; excess = £10,000.",
        "Bands extended by £100,000: basic rate to £137,700, higher rate to £225,140.",
        "Adjusted net income £80,000: full allowance; taxable income £167,430, in the higher rate band.",
        "Charge = £10,000 x 40% = £4,000."
      ],
      why: "Large personal contributions extend his bands so far that the excess is taxed at 40%, not 45%.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7a-15", o: "b7a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. (1) Unused annual allowance can be carried forward from the three previous tax years only if the person was a member of a pension scheme in those years. (2) Employer pension contributions are taxable on the employee as a benefit. Which of the statements are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: employer contributions are exempt; statement 1 is right.", 2: "Statement 2 is wrong.", 3: "Statement 1 is correct." },
      why: "Carry forward needs scheme membership in the earlier years; employer contributions are an exempt benefit, though they count towards the allowance.",
      rev: ['solve', 'fact']
    },
    // b7b: planning for spouses and civil partners
    {
      id: "b7b-01", o: "b7b", type: "num", marks: 2, diff: 2,
      stem: "Felipe Moyo is a higher rate taxpayer whose salary uses up his basic rate band; his total income stays below £100,000 and he has no other dividends. His wife, Svetlana, is a basic rate taxpayer with no dividends, and £20,000 of her basic rate band is unused. Felipe holds shares paying dividends of £8,500 a year. How much income tax would the couple save each year if he gave the shares to Svetlana outright? Give your answer to the nearest £.",
      answer: { value: 2000, dp: 0, unit: "£" },
      steps: [
        "Felipe: £500 at 0%; £8,000 x 33.75% = £2,700.",
        "Svetlana: £500 at 0%; £8,000 x 8.75% = £700, within her basic rate band.",
        "Saving = £2,700 - £700 = £2,000."
      ],
      why: "Moving the shares moves the dividends to the spouse taxed at the lower dividend rate; each has a £500 dividend nil rate band.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7b-02", o: "b7b", type: "mc", marks: 2, diff: 2,
      stem: "Yaw Mahlangu gives shares to his wife but keeps the right to the dividends. Who is taxed on the dividends?",
      options: ["His wife", "Each of them on half", "Yaw", "Neither, until the shares are sold"],
      answer: 2,
      wrong: { 0: "A gift that leaves the giver with the income is not outright, so the income stays his.", 1: "There is no 50:50 split for an asset in one name.", 3: "Dividends are taxed when received." },
      why: "For income to move to the receiving spouse, the gift must be outright, with no strings attached.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7b-03", o: "b7b", type: "mc", marks: 2, diff: 1,
      stem: "Zuzana Yeo, who lives with her husband, gives him shares standing at a gain. What is the capital gains tax effect of the gift?",
      options: [
        "A gain on her, based on the shares' market value",
        "No gain, no loss: he takes over her cost",
        "A gain on him when he receives them",
        "A gain split equally between them"
      ],
      answer: 1,
      wrong: { 0: "Transfers between spouses living together are not at market value.", 2: "The receiver is not taxed on receiving a gift.", 3: "There is no gain to split." },
      why: "Transfers between spouses or civil partners living together are at no gain, no loss, so assets can be moved without CGT.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7b-04", o: "b7b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following would lower the combined income tax of a married couple where one is a higher rate taxpayer and the other has no income?",
      options: [
        "Transferring savings outright to the spouse with no income",
        "The higher rate spouse transferring the marriage allowance",
        "Putting a let property into joint names",
        "Paying the non-earning spouse a salary for no work from a business",
        "Keeping all savings in the higher rate spouse's name"
      ],
      answer: [0, 2],
      wrong: { 1: "The marriage allowance is not available when either spouse is a higher rate taxpayer.", 3: "A salary for no work is not deductible and is not commercial.", 4: "This keeps the income taxed at 40%." },
      why: "Moving income-producing assets, outright or into joint names, moves income to the spouse whose allowance and bands are unused.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7b-05", o: "b7b", type: "num", marks: 2, diff: 2,
      stem: "Wojciech Huang has a salary of £70,000, which uses up his basic rate band, and his only savings are bank deposits paying £4,000 of interest a year. His civil partner, Luca, has no income. How much income tax would they save each year if Wojciech gave the deposits to Luca outright? Give your answer to the nearest £.",
      answer: { value: 1400, dp: 0, unit: "£" },
      steps: [
        "Wojciech: £500 at 0%; £3,500 x 40% = £1,400.",
        "Luca: £4,000 is within his personal allowance: nil.",
        "Saving = £1,400."
      ],
      why: "Wojciech's salary uses his basic rate band and his income stays below £100,000, so his interest above the £500 nil rate band of a higher rate taxpayer is taxed at 40%. Moved to a partner with an unused personal allowance, it is taxed at nil.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7b-06", o: "b7b", type: "mc", marks: 2, diff: 2,
      stem: "Bianca Toure, a sole trader, wants to employ her husband in the business to use his personal allowance. Which condition must be met for his salary to be deductible?",
      options: [
        "It must be no more than his unused personal allowance",
        "It must be paid monthly through PAYE",
        "It must be a commercial rate for work he actually does",
        "He must work full-time"
      ],
      answer: 2,
      wrong: { 0: "There is no such cap; the test is whether the pay is commercial.", 1: "How often he is paid does not decide deductibility.", 3: "Part-time work is fine if the pay matches it." },
      why: "A salary to a spouse is deductible only if it is paid wholly and exclusively for the business: a commercial rate for real work.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7b-07", o: "b7b", type: "match", marks: 2, diff: 2,
      stem: "Burak and Emilia Ortega are married and live together. Are the following statements true or false?",
      rows: [
        "If Burak gives Emilia a half share in a let flat he owns, so that it is in their joint names, and they make no declaration, the rent is taxed half on each of them.",
        "Burak's gift of the half share in the flat to Emilia gives him a capital gain at market value.",
        "Emilia can get tax relief on personal pension contributions even with no earnings.",
        "Each of them has their own £500 dividend nil rate band."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "Joint income of spouses living together is split 50:50 unless they declare unequal shares. Transfers between spouses are at no gain, no loss. Anyone can get relief on a small personal pension contribution, earnings or not. Allowances and nil rate bands are personal to each spouse.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7b-08", o: "b7b", type: "num", marks: 2, diff: 2,
      stem: "Nasir Campos is a higher rate taxpayer whose salary uses up his basic rate band and whose total income stays below £100,000; his let house makes a property profit of £14,000 a year. His wife, Chiara, has no income. How much income tax would they save each year by putting the house into their joint names, with no declaration? Give your answer to the nearest £.",
      answer: { value: 2800, dp: 0, unit: "£" },
      steps: [
        "Now: £14,000 x 40% = £5,600, all on Nasir.",
        "Joint: £7,000 each. Nasir £7,000 x 40% = £2,800; Chiara's £7,000 is within her personal allowance.",
        "Saving = £5,600 - £2,800 = £2,800."
      ],
      why: "Joint ownership moves half the income to Chiara under the 50:50 rule, where her personal allowance covers it.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7b-09", o: "b7b", type: "mc", marks: 2, diff: 2,
      stem: "Selin Sato is an additional rate taxpayer. Her husband, Valentin, is a basic rate taxpayer with plenty of basic rate band unused. They want to buy a bond paying £3,000 of interest a year. In whose name should it be held?",
      options: [
        "Selin's, as she has the higher income",
        "It makes no difference to their tax",
        "Jointly, as joint income is taxed at the higher spouse's rate",
        "Valentin's, as the interest would be taxed at a lower rate"
      ],
      answer: 3,
      wrong: { 0: "In Selin's name it would be taxed at 45% with no nil rate band.", 1: "Their rates differ widely, so ownership matters.", 2: "Joint income is split 50:50 and each half is taxed at its owner's rate." },
      why: "In Valentin's name the interest gets his £1,000 savings nil rate band and then 20%, rather than 45% with no nil rate band for Selin.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7b-10", o: "b7b", type: "mc", marks: 2, diff: 1,
      stem: "Consider these statements about a married couple living together. (1) Each spouse has their own personal allowance. (2) Unused savings nil rate band can be transferred to the other spouse. Which of the statements are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong and statement 1 is right.", 2: "The savings nil rate band cannot be transferred.", 3: "Statement 1 is correct." },
      why: "Allowances and nil rate bands belong to each spouse; only the £1,260 marriage allowance can move, and only between basic rate taxpayers.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7b-11", o: "b7b", type: "num", marks: 2, diff: 3,
      stem: "Pedro Watanabe is a higher rate taxpayer whose savings nil rate band is already used and whose total income stays below £100,000. His wife, Dorota, is a basic rate taxpayer with taxable non-savings income of £27,700, no savings income and £10,000 of basic rate band unused. Pedro has a deposit paying £3,000 of interest a year. How much income tax would the couple save each year if he gave it to Dorota outright? Give your answer to the nearest £.",
      answer: { value: 800, dp: 0, unit: "£" },
      steps: [
        "Pedro: £3,000 x 40% = £1,200.",
        "Dorota: £1,000 at 0% (savings nil rate band); £2,000 x 20% = £400.",
        "Saving = £1,200 - £400 = £800."
      ],
      why: "Dorota's lower rate and unused £1,000 savings nil rate band both cut the tax on the interest.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7b-12", o: "b7b", type: "mc", marks: 2, diff: 2,
      stem: "Vasco Eriksen, a higher rate taxpayer, wants to build up a pension for his wife, who has no earnings. What is the most she can pay into a personal pension for 2025/26 with tax relief, and what goes into her pension?",
      options: [
        "She pays £2,880 and £3,600 goes in",
        "She pays £3,600 and £4,500 goes in",
        "Nothing, as she has no earnings",
        "She pays £2,880 and £4,800 goes in, using Vasco's higher rate"
      ],
      answer: 0,
      wrong: { 1: "£3,600 is the gross limit, not the amount she pays.", 2: "Anyone may get relief on gross contributions of £3,600.", 3: "The relief is basic rate only; her husband's rate does not apply." },
      why: "Without earnings, she can make gross contributions of £3,600, paying £2,880 with the scheme reclaiming £720.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7b-13", o: "b7b", type: "mc", marks: 2, diff: 1,
      stem: "Income from an asset given outright to a spouse is taxed on ________. Which words correctly complete this sentence?",
      options: [
        "the spouse who gave it",
        "the spouse with the higher income",
        "both spouses equally",
        "the spouse who receives it"
      ],
      answer: 3,
      wrong: { 0: "An outright gift moves the income with the asset.", 1: "Income is taxed on the owner, not the higher earner.", 2: "The 50:50 rule is for jointly held assets." },
      why: "After an outright gift, the receiving spouse owns the asset and is taxed on its income.",
      rev: ['solve', 'fact']
    },
    // b7c: salary, benefits and dividends
    {
      id: "b7c-01", o: "b7c", type: "mc", marks: 2, diff: 1,
      stem: "Thandi Jovanovic owns all the shares in her company and is a basic rate taxpayer. Why is a dividend often cheaper for her than an equal bonus?",
      options: [
        "Dividends are deductible in computing corporation tax",
        "Dividends do not use her basic rate band",
        "Dividends are not taxable income",
        "Dividends bear no NIC and less income tax"
      ],
      answer: 3,
      wrong: { 0: "Dividends are paid out of taxed profits and are not deductible.", 1: "Dividends use the basic rate band like other income.", 2: "Dividends are taxable, above the £500 nil rate band." },
      why: "A bonus bears employer's and employee's NIC and income tax at 20%; a dividend bears no NIC and 8.75% income tax in the basic rate band.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7c-02", o: "b7c", type: "num", marks: 2, diff: 2,
      stem: "Bjorn Banda is a higher rate taxpayer whose salary is already above £50,270. His employer pays him a bonus of £10,000 in 2025/26, and his total income, including the bonus, stays below £100,000. How much of the bonus does he keep after income tax and his own NIC? Give your answer to the nearest £.",
      answer: { value: 5800, dp: 0, unit: "£" },
      steps: [
        "Income tax at 40% = £4,000.",
        "Primary class 1 at 2% = £200.",
        "Kept = £10,000 - £4,000 - £200 = £5,800."
      ],
      why: "Above £50,270, extra earnings bear 40% income tax and 2% employee's NIC.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7c-03", o: "b7c", type: "num", marks: 2, diff: 2,
      stem: "Tariq Farouk is a higher rate taxpayer whose dividend nil rate band is already used. His company pays him an extra dividend of £10,000 in 2025/26, all in the higher rate band. How much of it does he keep after income tax? Give your answer to the nearest £.",
      answer: { value: 6625, dp: 0, unit: "£" },
      steps: [
        "Income tax = £10,000 x 33.75% = £3,375.",
        "Kept = £10,000 - £3,375 = £6,625."
      ],
      why: "Dividends in the higher rate band are taxed at 33.75%, with no NIC.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7c-04", o: "b7c", type: "mc", marks: 2, diff: 2,
      stem: "Tessaro Ltd is deciding whether to pay its owner-director a bonus or a dividend. Which of the following is correct for the company?",
      options: [
        "The bonus and its NIC are deductible",
        "The dividend is deductible for corporation tax",
        "Neither is deductible",
        "The dividend bears employer's NIC at 15%"
      ],
      answer: 0,
      wrong: { 1: "Dividends are paid out of taxed profits.", 2: "The bonus and its NIC are deductible.", 3: "Dividends carry no NIC." },
      why: "Salary, bonuses and employer's NIC are business expenses; dividends are distributions of profit after corporation tax.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7c-05", o: "b7c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following benefits are free of both income tax and NIC for the employee?",
      options: [
        "An employer contribution to a registered pension scheme",
        "A company car available for private use",
        "One mobile phone",
        "Private medical insurance",
        "Shopping vouchers"
      ],
      answer: [0, 2],
      wrong: { 1: "A car available for private use is a taxable benefit.", 3: "Medical insurance is a taxable benefit.", 4: "Vouchers are taxable." },
      why: "Employer pension contributions and one mobile phone per employee are exempt benefits.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7c-06", o: "b7c", type: "mc", marks: 2, diff: 2,
      stem: "Sana Mansour is the director of her own company. She takes a salary of £5,000 a year and the rest as dividends. Which is the main reason for a salary of that size?",
      options: [
        "It bears no NIC, is deductible and is covered by her allowance",
        "Salaries below £5,000 are not taxable",
        "It makes the company eligible for the employment allowance",
        "Dividends cannot be paid unless a salary of at least £5,000 is paid"
      ],
      answer: 0,
      wrong: { 1: "A salary is taxable; it is simply covered by her personal allowance.", 2: "As the only employee and a director, the company cannot claim the allowance anyway.", 3: "There is no such rule for dividends." },
      why: "At £5,000, no secondary class 1 (threshold £5,000) or primary class 1 (threshold £12,570) is due, the salary is deductible for the company and her allowance covers it.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7c-07", o: "b7c", type: "mc", marks: 2, diff: 2,
      stem: "Marek Ionescu, a higher rate taxpayer, is offered either a £5,000 pay rise or a £5,000 employer contribution to his pension. Which statement is correct?",
      options: [
        "Both are taxed in the same way",
        "The pension contribution is free of tax and all NIC",
        "The pension contribution is taxed as a benefit at 40%",
        "The pay rise bears no employer's NIC"
      ],
      answer: 1,
      wrong: { 0: "The pay rise is taxed and bears NIC; the contribution does not.", 2: "Employer pension contributions are exempt benefits.", 3: "A pay rise bears employer's NIC at 15%." },
      why: "An employer pension contribution is an exempt benefit with no NIC, so it costs less than an equal pay rise, though the money is locked in the pension.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7c-08", o: "b7c", type: "num", marks: 2, diff: 3,
      stem: "Junko Asante earns a salary of £40,270 and has no other income. Her employer pays her a bonus of £20,000 in 2025/26. How much of the bonus does she keep after income tax and her own NIC? Give your answer to the nearest £.",
      answer: { value: 13000, dp: 0, unit: "£" },
      steps: [
        "Income tax: taxable income rises from £27,700 to £47,700. £10,000 at 20% = £2,000; £10,000 at 40% = £4,000; total £6,000.",
        "NIC: £10,000 (to £50,270) at 8% = £800; £10,000 above at 2% = £200; total £1,000.",
        "Kept = £20,000 - £6,000 - £1,000 = £13,000."
      ],
      why: "The bonus crosses both the basic rate limit and the NIC upper limit, so half is taxed at 20% plus 8% and half at 40% plus 2%.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7c-09", o: "b7c", type: "match", marks: 2, diff: 2,
      stem: "Adaeze Hakimi, an owner-director, compares taking a salary with taking dividends. Match each feature to the kind of payment it belongs to.",
      rows: [
        "Deductible for corporation tax",
        "Taxed at 8.75% in the basic rate band",
        "Counts as relevant earnings for pension relief",
        "Counts in adjusted net income for the personal allowance taper"
      ],
      cols: ["Salary", "Dividend", "Both"],
      answer: [0, 1, 0, 2],
      why: "Salary is deductible and is relevant earnings; dividends have their own rates. Both are income and so both count in adjusted net income.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7c-10", o: "b7c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT an advantage, for an owner-director, of taking dividends instead of salary?",
      options: [
        "No class 1 NIC for the director",
        "No employer's NIC for the company",
        "Dividends are deductible for corporation tax",
        "Lower income tax rates than on salary"
      ],
      answer: 2,
      wrong: { 0: "This is an advantage: dividends bear no NIC.", 1: "This is an advantage: there is no employer's NIC on dividends.", 3: "This is an advantage: 8.75% and 33.75% against 20% and 40%." },
      why: "Dividends are not deductible: the company pays corporation tax on the profit before distributing it, which is their main drawback.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7c-11", o: "b7c", type: "num", marks: 2, diff: 2,
      stem: "Ismail Weber earns a salary of £70,000. His employer offers to pay £5,000 into his pension instead of giving him a £5,000 pay rise. How much income tax and employee's NIC would Ismail save by taking the pension contribution? Give your answer to the nearest £.",
      answer: { value: 2100, dp: 0, unit: "£" },
      steps: [
        "On a £5,000 pay rise: income tax at 40% = £2,000; NIC at 2% = £100.",
        "The employer contribution bears neither.",
        "Saving = £2,100 (and the employer also saves £750 of NIC)."
      ],
      why: "Employer pension contributions are exempt from income tax and NIC, while extra salary above £50,270 bears 40% tax and 2% NIC.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7c-12", o: "b7c", type: "mc", marks: 2, diff: 2,
      stem: "Jabari Takahashi is a sole trader with a profit of £60,000. He draws £30,000 from the business. On what is he taxed?",
      options: [
        "£30,000, the amount he draws",
        "£60,000 for income tax and £30,000 for class 4",
        "£60,000 for both income tax and class 4",
        "£30,000 for income tax and £60,000 for class 4"
      ],
      answer: 2,
      wrong: { 0: "Drawings are not the measure of a sole trader's income.", 1: "Class 4 is on the whole profit too.", 3: "Income tax is on the whole profit too." },
      why: "A sole trader is taxed on the tax-adjusted profit, whatever is drawn; drawings are not deductible.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7c-13", o: "b7c", type: "num", marks: 2, diff: 2,
      stem: "Hamid Patel takes a salary of £12,570 from his company and a dividend of £30,500 in 2025/26, and has no other income. What is his income tax liability? Give your answer to the nearest £.",
      answer: { value: 2625, dp: 0, unit: "£" },
      steps: [
        "The salary uses the whole personal allowance; the dividend of £30,500 is taxable, all in the basic rate band.",
        "£500 at 0%; £30,000 x 8.75% = £2,625."
      ],
      why: "A salary equal to the personal allowance is tax-free, and dividends in the basic rate band are taxed at 8.75% after the £500 nil rate band.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7c-14", o: "b7c", type: "mc", marks: 2, diff: 3,
      stem: "Reza Toth's company has profits to distribute. Reza already has income of £118,000. Which statement about paying him a further £8,000 is correct?",
      options: [
        "As a dividend it would be taxed at 33.75% only",
        "Either way, it would also cost him personal allowance",
        "Only a bonus would affect his personal allowance",
        "Neither would affect his personal allowance, as it is already nil"
      ],
      answer: 1,
      wrong: { 0: "The dividend also raises adjusted net income, costing allowance, so the effective rate is higher.", 2: "Dividends count in adjusted net income just as salary does.", 3: "At £118,000, he still has £3,570 of allowance." },
      why: "Any income raises adjusted net income. At £118,000 he has £3,570 of allowance left; £8,000 more would take adjusted net income to £126,000 and remove all of it, whichever way it is paid.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7a-16", o: "b7a", type: "num", marks: 2, diff: 3,
      stem: "Desmond Achterberg has been a member of a personal pension scheme since 2019. His gross contributions were £25,000 in 2022/23, £50,000 in 2023/24 and £45,000 in 2024/25. In 2025/26 he contributed £110,000 gross; his relevant earnings are £150,000, and his adjusted income is well below £260,000, so the taper does not apply. His employer makes no contributions. On how much of his 2025/26 contribution is the annual allowance charge levied? Give your answer to the nearest £.",
      answer: { value: 10000, dp: 0, unit: "£" },
      steps: ["Unused allowance brought forward: 2022/23 £40,000 - £25,000 = £15,000; 2023/24 £60,000 - £50,000 = £10,000; 2024/25 £60,000 - £45,000 = £15,000.", "Available for 2025/26 = £60,000 + £15,000 + £10,000 + £15,000 = £100,000.", "Excess = £110,000 - £100,000 = £10,000."],
      why: "Unused annual allowance of the three previous years, in which he was a member, is carried forward; the 2022/23 allowance was £40,000. Only contributions above the total are charged.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7a-17", o: "b7a", type: "mc", marks: 2, diff: 3,
      stem: "Yolanda Prentice has been in her employer's occupational pension scheme for ten years. In 2025/26 she contributes £48,000 gross and her employer contributes £20,000. Her unused annual allowance is £8,000 from 2022/23, nil from 2023/24 and £12,000 from 2024/25. The taper does not apply. Which statement about her annual allowance for 2025/26 is correct?",
      options: ["A charge arises on £8,000, as carry forward cannot cover employer contributions", "No charge arises: the £8,000 excess uses the unused allowance of 2022/23", "No charge arises, because employer contributions do not count towards the allowance", "No charge arises: the £8,000 excess uses £8,000 of the 2024/25 unused allowance"],
      answer: 1,
      wrong: {
        "0": "Carry forward covers total contributions, employer's included.",
        "2": "Right result, wrong reason: employer contributions do count towards the annual allowance.",
        "3": "The earliest year's unused allowance is used first, so 2022/23's £8,000 goes first and 2024/25's £12,000 is untouched."
      },
      why: "Total contributions £68,000 exceed £60,000 by £8,000; after the current year, unused allowance is used earliest year first, so 2022/23's £8,000 covers it.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7a-18", o: "b7a", type: "mc", marks: 2, diff: 2,
      stem: "Pieter Janssens is employed by Holmfirth Ltd on a salary of £80,000 for 2025/26. He pays 5% of his salary into the company's occupational pension scheme under net pay arrangements, and Holmfirth Ltd contributes a further 10% of his salary. He has no other income and no other deductions. What is his taxable income for 2025/26?",
      options: ["£55,430", "£71,430", "£63,430", "£67,430"],
      answer: 2,
      wrong: {
        "0": "This also deducts the employer's £8,000 contribution, which is not a deduction for the employee.",
        "1": "This taxes the employer's contribution as a benefit; it is exempt.",
        "3": "This leaves out his own £4,000 contribution, which is deducted from employment income."
      },
      why: "Employment income = £80,000 - £4,000 (his own 5%) = £76,000; less personal allowance £12,570 = £63,430. The employer's contribution is neither taxed nor deducted.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7a-19", o: "b7a", type: "match", marks: 2, diff: 2,
      stem: "Celestine Ambrose, a member of her employer's pension scheme since 2015, is checking her annual allowance for 2025/26. Are these statements true or false?",
      rows: ["Her employer's contributions count towards her annual allowance.", "Unused allowance can be brought forward from the three previous tax years.", "Her 2025/26 allowance is used before any allowance brought forward.", "Allowance can be brought forward only from years in which she was a scheme member."],
      cols: ["True", "False"],
      answer: [0, 0, 0, 0],
      why: "All four are true: employer and employee contributions both count; unused allowance of the three previous years of membership is carried forward, after the current year's allowance is used.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-b7-01", area: "b", o: ["b7a", "b7b", "b7c"],
      scenario: "Yohannes Virtanen owns all the shares of Velantra Ltd and is its managing director, with a salary of £60,000 a year. Velantra also pays him dividends of £6,500 a year; he has no other income. His wife, Laila, has no income at all. Yohannes has been a member of Velantra's pension scheme for many years; contributions for him were £30,000 in 2022/23, £45,000 in 2023/24 and £60,000 in 2024/25, and the taper of the annual allowance has never applied to him and would not apply in 2025/26. For 2025/26 Yohannes is considering: (1) Velantra paying £70,000 into the scheme for him, with no contributions of his own; (2) giving Laila outright the shares that pay the £6,500 of dividends; and (3) Laila starting a personal pension.",
      items: [
        {
          id: "mtq-b7-01-1", type: "mc", marks: 2, diff: 2,
          stem: "What is the tax effect for Yohannes and Velantra of the company paying into Yohannes's pension?",
          options: [
            "Yohannes is taxed on it as a benefit, and the company pays class 1A",
            "It is exempt for Yohannes, has no NIC and is deductible",
            "It is exempt for Yohannes, but Velantra pays employer's class 1 on it",
            "It is taxed on Yohannes as earnings, with relief at his marginal rate"
          ],
          answer: 1,
          wrong: { 0: "Employer pension contributions are an exempt benefit, so there is no tax or class 1A.", 2: "No NIC of any class is due on employer pension contributions.", 3: "It is not earnings of Yohannes at all." },
          why: "An employer's contribution to a registered pension scheme is an exempt benefit with no NIC, and is a deductible expense of the company.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b7-01-2", type: "mc", marks: 2, diff: 3,
          stem: "Would the contribution of £70,000 for Yohannes in 2025/26 give an annual allowance charge?",
          options: [
            "Yes, on £10,000, as only £60,000 is available",
            "No, as employer contributions do not count",
            "No, as £85,000 is available with carry forward",
            "Yes, on £10,000, as carry forward is only for personal contributions"
          ],
          answer: 2,
          wrong: { 0: "This ignores the unused allowance of the three previous years.", 1: "Employer contributions count towards the annual allowance.", 3: "Carry forward applies to all contributions, his own and the employer's." },
          why: "Unused: 2022/23 £40,000 - £30,000 = £10,000; 2023/24 £60,000 - £45,000 = £15,000; 2024/25 nil. Available = £60,000 + £25,000 = £85,000, more than £70,000.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b7-01-3", type: "num", marks: 2, diff: 2,
          stem: "How much income tax would the couple save in 2025/26 if Yohannes gave Laila the shares paying the £6,500 of dividends? Give your answer to the nearest £.",
          answer: { value: 2025, dp: 0, unit: "£" },
          steps: [
            "Yohannes's salary uses his basic rate band: £500 at 0%; £6,000 x 33.75% = £2,025.",
            "Laila: £6,500 is within her personal allowance: nil.",
            "Saving = £2,025."
          ],
          why: "Moving the shares outright moves the dividends to Laila, whose personal allowance covers them, so the whole tax on them in Yohannes's hands is saved.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b7-01-4", type: "num", marks: 2, diff: 1,
          stem: "What is the most Laila can pay (the amount actually paid) into a personal pension in 2025/26 with tax relief, if she still has no earnings? Give your answer to the nearest £.",
          answer: { value: 2880, dp: 0, unit: "£" },
          steps: [
            "Without relevant earnings, relief is limited to gross contributions of £3,600.",
            "Paid net of 20%: £3,600 x 80% = £2,880."
          ],
          why: "Anyone can make gross contributions of up to £3,600 a year with relief; the scheme reclaims the basic rate tax even though Laila pays no tax.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b7-01-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about the Virtanens' plans true or false?",
          rows: [
            "Laila could transfer the marriage allowance to Yohannes.",
            "Velantra could deduct a salary paid to Laila for no work.",
            "The gift of shares to Laila has no capital gains tax cost.",
            "A bonus paid to Yohannes instead of dividends would bear employer's NIC."
          ],
          cols: ["True", "False"],
          answer: [1, 1, 0, 0],
          why: "Yohannes is a higher rate taxpayer, so there is no marriage allowance. Pay must be commercial for real work. Gifts between spouses are at no gain, no loss. Bonuses bear employer's class 1 at 15%.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
