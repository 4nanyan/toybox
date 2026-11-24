// ACCA TX-UK part B5: The income tax computation. Original content (see acca/tools/FORMAT.md). Tax year 2025/26,
// Finance Act 2025; rates and allowances from acca/tx/data/rates.js.
(window.ACCA_TX_DATA = window.ACCA_TX_DATA || {}).b5 = {
  lessons: {
    b5a: {
      cap: "The computation",
      tldr: "Add up taxable income by type, deduct reliefs and the personal allowance, tax each type in order, then deduct reducers and tax already paid.",
      icon: "layers",
      points: [
        { h: "Three columns", t: "Set income out in columns: **non-savings** (employment, trading, property, pensions), **savings** (interest) and **dividends**. Leave out **exempt income** such as ISA income and premium bond prizes." },
        { h: "Total to net income", t: "**Total income** less reliefs (qualifying interest, trading losses set against total income) gives **net income**. Reliefs come off non-savings income first, then savings, then dividends." },
        { h: "Taxable income", t: "**Net income less the personal allowance** gives taxable income. The allowance, like reliefs, is set against non-savings income first." },
        { h: "Tax in order", t: "Tax non-savings income, then savings, then dividends, through the basic rate band (£37,700) and the higher rate band (to £125,140), using the 0% bands on the way." },
        { h: "Liability", t: "Income tax less **tax reducers** (the 20% finance cost reducer, the marriage allowance) is the **income tax liability**. A reducer cannot turn the liability into a repayment." },
        { h: "Payable", t: "Liability less **tax deducted at source** (PAYE on employment income) is the **income tax payable**, or repayable if negative. Interest and dividends now arrive with no tax deducted." }
      ],
      visual: {
        kind: "flow", title: "The income tax computation",
        steps: [
          { h: "Total income", t: "Non-savings, savings, dividends; exempt income left out" },
          { h: "Net income", t: "Less qualifying interest and loss reliefs" },
          { h: "Taxable income", t: "Less the personal allowance" },
          { h: "Income tax", t: "Each type at its rates, in order" },
          { h: "Liability", t: "Less tax reducers" },
          { h: "Payable", t: "Less PAYE deducted" }
        ]
      },
      terms: [
        { t: "Total income", d: "All of a person's taxable income for the tax year, before reliefs and the personal allowance." },
        { t: "Net income", d: "Total income less reliefs such as qualifying interest and loss relief." },
        { t: "Taxable income", d: "Net income less the personal allowance: the income on which tax is worked out." },
        { t: "Income tax liability", d: "The tax on taxable income less tax reducers: what the person owes for the year." },
        { t: "Income tax payable", d: "The income tax liability less tax already deducted at source, such as PAYE." }
      ],
      example: {
        scenario: "Emeka Phiri has a salary of £41,000 (PAYE deducted £5,686), property income of £4,000, bank interest of £1,600, dividends of £2,100 and ISA interest of £200 in 2025/26.",
        steps: [
          "Total income = £45,000 non-savings + £1,600 savings + £2,100 dividends = £48,700 (ISA interest exempt). No reliefs: net income £48,700.",
          "Taxable income = £48,700 - £12,570 = £36,130, of which £32,430 non-savings.",
          "Non-savings: £32,430 x 20% = £6,486. Savings: £1,000 at 0%, £600 x 20% = £120.",
          "Dividends: £500 at 0%, £1,600 x 8.75% = £140. Liability = £6,486 + £120 + £140 = £6,746.",
          "Payable = £6,746 - £5,686 PAYE = £1,060."
        ],
        answer: "Emeka's income tax liability is £6,746 and £1,060 is still to pay, under self-assessment."
      },
      traps: [
        { wrong: "Exempt income goes into total income.", right: "ISA income, premium bond prizes and other exempt income are left out entirely." },
        { wrong: "The personal allowance comes off dividends first.", right: "It is set against non-savings income first, then savings, then dividends." },
        { wrong: "Liability and payable are the same thing.", right: "Payable is the liability less tax already deducted, such as PAYE." },
        { wrong: "A tax reducer can give a repayment.", right: "It can only reduce the liability to nil." },
        { wrong: "Always work the computation through to tax payable.", right: "Stop where the requirement stops: 'calculate taxable income' earns nothing for the tax; and for one extra item, work at the margin (e.g. extra dividends x 39.35%)." }
      ],
      check: {
        q: "What is deducted from net income to give taxable income?",
        options: ["Qualifying interest", "The personal allowance", "PAYE"],
        answer: 1,
        why: "Net income less the personal allowance is taxable income."
      }
    },
    b5b: {
      cap: "Personal allowance",
      tldr: "The personal allowance of £12,570 falls by £1 for every £2 of adjusted net income above £100,000, to nil at £125,140.",
      icon: "scale",
      points: [
        { h: "The allowance", t: "Every UK resident individual has a **personal allowance** of **£12,570** for 2025/26, deducted from net income." },
        { h: "Adjusted net income", t: "**Adjusted net income (ANI) = net income less gross personal pension contributions and gross gift aid donations.** It, not taxable income, decides the taper." },
        { h: "The taper", t: "If ANI exceeds **£100,000**, the allowance is reduced by **half the excess**. At ANI of **£125,140** or more it is nil." },
        { h: "A 60% band", t: "Between £100,000 and £125,140, each extra £1 of income costs 40p of tax plus 40p on the 50p of allowance lost: an effective rate of **60%**." },
        { h: "Getting it back", t: "A gross personal pension contribution or gift aid donation equal to the excess of ANI over £100,000 **restores the full allowance**, giving relief of up to 60% on that slice." },
        { h: "Additional rate", t: "Above **£125,140** of taxable income, the additional rate (45%, or 39.35% on dividends) applies; such a taxpayer has no personal allowance unless pension or gift aid payments bring ANI down." }
      ],
      visual: {
        kind: "chart", type: "line", title: "Personal allowance and adjusted net income",
        x: "Adjusted net income (£'000)", y: "Personal allowance (£)",
        series: [{ label: "Personal allowance", points: [[80, 12570], [100, 12570], [110, 7570], [120, 2570], [125.14, 0], [140, 0]] }],
        note: "Flat to £100,000, then down £1 for every £2, reaching nil at £125,140."
      },
      terms: [
        { t: "Personal allowance", d: "The amount of income, £12,570 for 2025/26, that an individual can receive before paying income tax." },
        { t: "Adjusted net income", d: "Net income less gross personal pension contributions and gross gift aid donations; used to taper the personal allowance." }
      ],
      example: {
        scenario: "Irina Cohen earns a salary of £109,000 in 2025/26 and has no other income or payments.",
        steps: [
          "ANI = £109,000: £9,000 over £100,000.",
          "Personal allowance = £12,570 - (£9,000 ÷ 2) = £8,070.",
          "Taxable income = £109,000 - £8,070 = £100,930.",
          "Tax: £37,700 x 20% = £7,540; £63,230 x 40% = £25,292; liability £32,832."
        ],
        answer: "Irina's liability is £32,832. A gross pension contribution of £9,000 would restore her full allowance."
      },
      traps: [
        { wrong: "The taper is based on taxable income.", right: "It is based on adjusted net income." },
        { wrong: "The allowance falls by £1 for each £1 over £100,000.", right: "It falls by £1 for each £2 over." },
        { wrong: "Gift aid only gives relief through the bands.", right: "Its gross amount also reduces ANI, which can restore personal allowance." }
      ],
      check: {
        q: "Adjusted net income is £110,000. What is the personal allowance?",
        options: ["£2,570", "£7,570", "£12,570"],
        answer: 1,
        why: "£12,570 - (£10,000 ÷ 2) = £7,570."
      }
    },
    b5c: {
      cap: "Marriage allowance",
      tldr: "A spouse or civil partner with unused allowance can transfer £1,260 to a basic rate partner, who gets a tax reducer of £252.",
      icon: "handshake",
      points: [
        { h: "What moves", t: "An individual may elect to transfer a fixed **£1,260** of their personal allowance to their spouse or civil partner (the **transferable amount** in the tax rates table)." },
        { h: "The transferor", t: "The transferor's own personal allowance falls by £1,260, to **£11,310**. It is worth doing when they cannot use all their allowance." },
        { h: "The recipient", t: "The recipient gets a **tax reducer** of 20% x £1,260 = **£252**. It reduces the liability but cannot create a repayment." },
        { h: "Conditions", t: "The couple must be **married or civil partners**, and **neither** may be liable to tax above the basic rate: a higher or additional rate taxpayer cannot transfer or receive it." },
        { h: "Dividends count", t: "The test covers all income: dividends taxed at 33.75% make a person a higher rate taxpayer, so the allowance is lost." },
        { h: "The saving", t: "The couple saves up to £252 a year: less if the transferor now pays tax on income that the £1,260 used to cover." }
      ],
      visual: {
        kind: "flow", title: "Transferring £1,260",
        steps: [
          { h: "Transferor", t: "Unused allowance; allowance falls to £11,310" },
          { h: "Election", t: "Married or civil partners, neither above basic rate" },
          { h: "Recipient", t: "Tax reducer of £252, cannot give a repayment" }
        ]
      },
      terms: [
        { t: "Marriage allowance", d: "The transfer of £1,260 of one spouse's or civil partner's personal allowance to the other, giving the recipient a tax reducer." },
        { t: "Transferable amount", d: "The fixed £1,260 of personal allowance that can be transferred to a spouse or civil partner." }
      ],
      example: {
        scenario: "Usman and Valentina Saleh are married. Usman has a salary of £26,000; Valentina has a part-time wage of £7,000 and no other income. Valentina elects to transfer part of her allowance.",
        steps: [
          "Valentina's allowance becomes £12,570 - £1,260 = £11,310: still more than her £7,000, so she pays no tax.",
          "Usman's tax: (£26,000 - £12,570) x 20% = £2,686.",
          "Less the marriage allowance reducer £1,260 x 20% = £252.",
          "Usman's liability = £2,686 - £252 = £2,434."
        ],
        answer: "The couple saves £252 a year, as Valentina still pays no tax."
      },
      traps: [
        { wrong: "The recipient's personal allowance rises by £1,260.", right: "The recipient gets a £252 tax reducer; it is not an increase in allowance." },
        { wrong: "A higher rate recipient can benefit.", right: "Neither spouse may be liable at the higher or additional rate." },
        { wrong: "All the unused allowance can be transferred.", right: "Only the fixed £1,260." }
      ],
      check: {
        q: "What does the recipient of the marriage allowance receive?",
        options: ["An extra £1,260 of allowance", "A tax reducer of £252", "A tax reducer of £504"],
        answer: 1,
        why: "The recipient's liability is reduced by 20% x £1,260 = £252."
      }
    },
    b5d: {
      cap: "Interest and gift aid",
      tldr: "Qualifying interest is deducted from total income; gift aid is paid net and its gross amount extends the bands and reduces ANI.",
      icon: "money",
      points: [
        { h: "Qualifying interest", t: "Interest on a loan to buy an interest in a **partnership**, shares in a **close company** where the borrower has a material interest or works, or **plant** for their partnership or employment is **qualifying interest**, deducted from total income." },
        { h: "Not qualifying", t: "Interest on a loan for the borrower's **own home**, a car for private use, quoted shares or a credit card gives no relief." },
        { h: "Where it comes off", t: "Qualifying interest is deducted from **non-savings income first**, then savings, then dividends, giving net income. It is gross: no tax is deducted from it." },
        { h: "Gift aid", t: "A gift aid donation to a charity is paid **net of 20%**: a payment of £800 is a gross gift of **£1,000**, and the charity claims the £200 from HMRC." },
        { h: "Extending the bands", t: "The **gross** donation **extends the basic rate band and the higher rate band**. A higher rate taxpayer gets 20% more relief; a basic rate taxpayer gets nothing more." },
        { h: "Lowering ANI", t: "The gross donation also reduces **adjusted net income**, which can restore personal allowance above £100,000 or cut the child benefit charge." }
      ],
      visual: {
        kind: "compare", title: "Two payments that give relief",
        cols: ["Qualifying interest", "Gift aid donation"],
        rows: [
          { h: "Paid", cells: ["Gross", "Net of 20%"] },
          { h: "Relief given by", cells: ["Deduction from total income", "Extending both tax bands"] },
          { h: "Reduces net income", cells: ["Yes", "No"] },
          { h: "Reduces adjusted net income", cells: ["Yes", "Yes, by the gross amount"] }
        ]
      },
      terms: [
        { t: "Qualifying interest", d: "Interest on a loan used for a purpose the law allows, such as buying an interest in a partnership, deducted from total income." },
        { t: "Gift aid", d: "A scheme under which a donation to charity is treated as paid net of basic rate tax, with higher rate relief by extending the bands." },
        { t: "Gross donation", d: "The amount paid to the charity grossed up by 100/80; the figure used to extend the bands." }
      ],
      example: {
        scenario: "Isabela Hashemi has a salary of £72,000. She pays interest of £1,200 on a loan to buy machinery used in her employment, and gives £2,000 (the amount paid) to a charity under gift aid.",
        steps: [
          "Net income = £72,000 - £1,200 = £70,800.",
          "Taxable income = £70,800 - £12,570 = £58,230.",
          "Gross gift = £2,000 x 100/80 = £2,500, so the basic rate band is £37,700 + £2,500 = £40,200.",
          "Tax: £40,200 x 20% = £8,040; £18,030 x 40% = £7,212; liability £15,252."
        ],
        answer: "Isabela's liability is £15,252, against £16,232 with no interest or donation."
      },
      traps: [
        { wrong: "Gift aid is deducted from total income.", right: "It extends the basic and higher rate bands by the gross amount." },
        { wrong: "The band is extended by the amount paid.", right: "It is extended by the gross amount, the payment x 100/80." },
        { wrong: "Mortgage interest on the taxpayer's home qualifies.", right: "Only interest for the qualifying purposes the law lists gives relief." }
      ],
      check: {
        q: "Hyun pays £400 to a charity under gift aid. By how much is his basic rate band extended?",
        options: ["£400", "£500", "£320"],
        answer: 1,
        why: "The band is extended by the gross gift: £400 x 100/80 = £500."
      }
    },
    b5e: {
      cap: "Child benefit charge",
      tldr: "When adjusted net income is over £60,000, 1% of child benefit is clawed back per £200 of excess; all of it at £80,000 or more.",
      icon: "people",
      points: [
        { h: "What it is", t: "The **high income child benefit charge** claws back child benefit through income tax when a person's **adjusted net income** is over **£60,000**." },
        { h: "Who pays", t: "The charge falls on the person with the **higher ANI** in the household (a partner, married or not), whoever claims the benefit." },
        { h: "The rate", t: "**1% of the child benefit for every £200** of ANI over £60,000. At ANI of **£80,000** or more the charge equals the whole benefit." },
        { h: "Added to the liability", t: "The charge is added to the person's income tax liability and paid through self-assessment." },
        { h: "Cutting it", t: "Gross personal pension contributions and gift aid donations reduce ANI and so the charge. A family may also elect not to be paid the benefit." }
      ],
      visual: {
        kind: "chart", type: "line", title: "Charge as a share of child benefit",
        x: "Adjusted net income (£'000)", y: "Charge (% of benefit)",
        series: [{ label: "Charge", points: [[50, 0], [60, 0], [70, 50], [80, 100], [90, 100]] }],
        note: "Nil to £60,000, then 1% per £200, all of the benefit from £80,000."
      },
      terms: [
        { t: "Child benefit", d: "A state payment to a person responsible for a child, given in each question when needed." },
        { t: "High income child benefit charge", d: "An income tax charge that takes back some or all of the child benefit when adjusted net income is over £60,000." }
      ],
      example: {
        scenario: "Ilya and Bilge Vasquez have two children. Bilge claims child benefit of £2,200 for 2025/26. Ilya's adjusted net income is £67,000 and Bilge's £24,000.",
        steps: [
          "Ilya has the higher ANI, so the charge is his.",
          "Excess over £60,000 = £7,000; £7,000 ÷ £200 = 35, so 35%.",
          "Charge = 35% x £2,200 = £770, added to Ilya's liability."
        ],
        answer: "Ilya pays a charge of £770 though Bilge receives the benefit."
      },
      traps: [
        { wrong: "The charge is on whoever claims the benefit.", right: "It is on the partner with the higher adjusted net income." },
        { wrong: "It is based on taxable income.", right: "It is based on adjusted net income." },
        { wrong: "It can exceed the benefit received.", right: "At most it equals the benefit, from £80,000 of ANI." }
      ],
      check: {
        q: "Adjusted net income is £70,000 and child benefit is £1,800. What is the charge?",
        options: ["£900", "£1,800", "£180"],
        answer: 0,
        why: "£10,000 over £60,000 ÷ £200 = 50%; 50% x £1,800 = £900."
      }
    },
    b5f: {
      cap: "Jointly owned property",
      tldr: "Income from property held jointly by spouses or civil partners living together is split equally, unless they declare unequal shares.",
      icon: "handshake",
      points: [
        { h: "The 50:50 rule", t: "Income from assets held jointly by **spouses or civil partners who live together** is taxed **half on each**, whatever their actual shares: rent from a let house, interest on a joint bank account." },
        { h: "Declaring the real shares", t: "If their **beneficial interests are unequal**, they may make a joint **declaration** (form 17) to be taxed on their actual shares instead." },
        { h: "Timing", t: "The declaration takes effect from its **date**, if HMRC is told within **60 days**; it cannot be backdated." },
        { h: "Equal owners", t: "A couple owning equal shares cannot use a declaration to move income; they are taxed 50:50 either way." },
        { h: "Not a couple", t: "The rule applies only to married couples and civil partners living together. Unmarried partners, or a separated couple, are taxed on their **actual shares**." },
        { h: "Sole ownership", t: "Income from an asset held in **one spouse's sole name** is taxed entirely on that spouse." }
      ],
      visual: {
        kind: "compare", title: "Who is taxed on joint income",
        cols: ["Owners", "Taxed"],
        rows: [
          { h: "Couple, no declaration", cells: ["Spouses living together", "50:50"] },
          { h: "Couple, declaration made", cells: ["Unequal beneficial shares", "Actual shares"] },
          { h: "Unmarried partners", cells: ["Any shares", "Actual shares"] },
          { h: "Sole name", cells: ["One spouse", "All on that spouse"] }
        ]
      },
      terms: [
        { t: "Beneficial interest", d: "A person's real share of ownership of an asset and of the income from it." },
        { t: "Declaration of beneficial interests", d: "A joint statement by spouses or civil partners (form 17) that they own an asset in unequal shares, so income is taxed in those shares." }
      ],
      example: {
        scenario: "Anders and Lucia Sandoval are married and live together. They own a let house as tenants in common, 80% Anders and 20% Lucia. It makes a property profit of £15,000 in 2025/26.",
        steps: [
          "With no declaration: £7,500 each.",
          "With a declaration made and sent to HMRC within 60 days: Anders £12,000, Lucia £3,000.",
          "If Anders pays tax at 40% and Lucia at 20%, the 50:50 split is the better one for the couple."
        ],
        answer: "The couple should not make a declaration: the default split moves more income to the lower-rate spouse."
      },
      traps: [
        { wrong: "Joint income follows the actual ownership automatically.", right: "For spouses living together it is 50:50 unless they declare unequal shares." },
        { wrong: "A declaration can move income between equal owners.", right: "It only records unequal beneficial interests that really exist." },
        { wrong: "The 50:50 rule covers unmarried partners.", right: "Only married couples and civil partners living together." }
      ],
      check: {
        q: "A married couple living together own a let flat 70:30 and have made no declaration. How is the rent taxed?",
        options: ["70:30", "50:50", "All on the 70% owner"],
        answer: 1,
        why: "Joint income of spouses living together is split equally unless they declare unequal shares."
      }
    }
  },
  questions: [
    // b5a: the income tax computation
    {
      id: "b5a-01", o: "b5a", type: "num", marks: 2, diff: 1,
      stem: "Ade Uddin's income and payments for 2025/26 are shown below. The loan interest is on a loan to buy an interest in a partnership he has joined as a partner. What is his net income for 2025/26? Give your answer to the nearest £.",
      table: { caption: "Ade Uddin: 2025/26", head: ["Item", "£"], rows: [["Salary", "38,000"], ["Property business profit", "6,200"], ["Bank deposit interest", "1,100"], ["Dividends", "2,500"], ["Interest on a cash ISA", "300"], ["Loan interest paid", "1,400"]] },
      answer: { value: 46400, dp: 0, unit: "£" },
      steps: [
        "Total income = £38,000 + £6,200 + £1,100 + £2,500 = £47,800 (ISA interest exempt).",
        "Less qualifying interest £1,400: net income = £46,400."
      ],
      why: "Net income is total income, leaving out exempt income, less reliefs. Interest on a loan to buy an interest in a partnership is qualifying interest.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5a-02", o: "b5a", type: "num", marks: 2, diff: 1,
      stem: "Gabriela Smit's trading profit for 2025/26 is £32,000. She also has bank interest of £800 and dividends of £1,500. She has no reliefs. What is her taxable income for 2025/26? Give your answer to the nearest £.",
      answer: { value: 21730, dp: 0, unit: "£" },
      steps: [
        "Net income = £32,000 + £800 + £1,500 = £34,300.",
        "Taxable income = £34,300 - £12,570 = £21,730."
      ],
      why: "Taxable income is net income less the personal allowance. Income in the nil rate bands is still part of taxable income.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5a-03", o: "b5a", type: "num", marks: 2, diff: 2,
      stem: "Gunnar Holm has a salary of £32,000, property income of £5,000, bank interest of £1,400 and dividends of £3,300 in 2025/26. What is his income tax liability? Give your answer to the nearest £.",
      answer: { value: 5211, dp: 0, unit: "£" },
      steps: [
        "Taxable non-savings income = £37,000 - £12,570 = £24,430, at 20% = £4,886.",
        "Taxable income £29,130 is in the basic rate band: savings £1,000 at 0%, £400 at 20% = £80.",
        "Dividends: £500 at 0%, £2,800 at 8.75% = £245.",
        "Liability = £4,886 + £80 + £245 = £5,211."
      ],
      why: "Employment and property income are non-savings income, taxed first. As a basic rate taxpayer, he has a £1,000 savings nil rate band and the £500 dividend nil rate band.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5a-04", o: "b5a", type: "mc", marks: 2, diff: 2,
      stem: "Dalia Ramos's income tax liability for 2025/26 is £9,420. Her employer deducted PAYE of £8,950 from her salary, and her bank paid her interest of £1,200. How much income tax is payable by Dalia for 2025/26?",
      options: ["£470", "£230", "£9,420", "£710"],
      answer: 0,
      wrong: { 1: "This deducts 20% of the interest as if tax had been deducted from it; interest is paid gross.", 2: "This ignores the PAYE already deducted.", 3: "This adds 20% of the interest to the amount payable." },
      why: "Income tax payable = liability less tax deducted at source. Only PAYE was deducted: £9,420 - £8,950 = £470. Bank interest is received gross.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5a-05", o: "b5a", type: "mc", marks: 2, diff: 2,
      stem: "Zeki Celik has employment income, bank interest and dividends, and pays qualifying loan interest. Against which income is the loan interest deducted first?",
      options: [
        "Dividends, then savings, then non-savings income",
        "Non-savings income, then savings, then dividends",
        "Savings, then dividends, then non-savings income",
        "Each type of income in proportion to its size"
      ],
      answer: 1,
      wrong: { 0: "This is the reverse of the order used.", 2: "Savings income is not reduced first.", 3: "There is no apportionment; the order is fixed." },
      why: "Reliefs and the personal allowance are set against non-savings income first, then savings, then dividends.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5a-06", o: "b5a", type: "mr", marks: 2, diff: 1,
      stem: "Nobuko Tembo received the following in 2025/26. Which TWO are left out of her income tax computation as exempt?",
      options: ["Interest on a cash ISA", "Her state pension", "A premium bond prize", "Interest on gilts", "Rent from a let flat"],
      answer: [0, 2],
      wrong: { 1: "The state pension is taxable non-savings income.", 3: "Gilt interest is taxable savings income.", 4: "Rent is property income, taxable as non-savings income." },
      why: "ISA income and premium bond prizes are exempt and are not included in total income.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5a-07", o: "b5a", type: "mc", marks: 2, diff: 2,
      stem: "Rafael Wojcik's only income for 2025/26 is a property business profit of £19,570 from a let house (before any deduction for finance costs), on which he paid mortgage interest of £3,000. His income tax on his taxable income is £1,400, and no tax was deducted at source. What is his income tax liability for 2025/26?",
      options: [
        "£1,400",
        "£2,000",
        "Nil",
        "£800"
      ],
      answer: 3,
      wrong: { 0: "The mortgage interest gives a tax reducer, which is deducted from his tax.", 1: "The reducer is deducted from the tax, not added to it.", 2: "The relief is 20% of the interest, £600, not the whole £3,000." },
      why: "The finance cost reducer is 20% of the £3,000 interest, £600. Liability = £1,400 - £600 = £800.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5a-08", o: "b5a", type: "match", marks: 2, diff: 1,
      stem: "Lars Delgado received the following in 2025/26. Match each item to the way it is treated in his income tax computation.",
      rows: ["Trading profit", "Building society interest", "A dividend from a UK company", "A premium bond prize"],
      cols: ["Non-savings income", "Savings income", "Dividend income", "Exempt"],
      answer: [0, 1, 2, 3],
      why: "Trading profit is non-savings income; building society interest is savings income; company dividends are dividend income; premium bond prizes are exempt.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5a-09", o: "b5a", type: "num", marks: 2, diff: 2,
      stem: "Hassan Kaya has a trading profit of £25,000, bank interest of £2,600 and dividends of £1,140 in 2025/26. What is his income tax liability? Give your answer to the nearest £.",
      answer: { value: 2862, dp: 0, unit: "£" },
      steps: [
        "Taxable non-savings income = £25,000 - £12,570 = £12,430, at 20% = £2,486.",
        "Savings: no starting rate (non-savings over £5,000); £1,000 at 0%, £1,600 at 20% = £320.",
        "Dividends: £500 at 0%, £640 at 8.75% = £56.",
        "Liability = £2,486 + £320 + £56 = £2,862."
      ],
      why: "Trading income is taxed first; with taxable non-savings income above £5,000 there is no starting rate, but the savings and dividend nil rate bands apply.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5a-10", o: "b5a", type: "mc", marks: 2, diff: 2,
      stem: "Ibrahim Nkosi is an employee whose income tax liability for 2025/26 is £6,100. PAYE of £6,350 was deducted from his salary. What is his position for 2025/26?",
      options: [
        "He is due a repayment of £250",
        "He must pay £250",
        "He must pay £6,100",
        "He has nothing to pay or reclaim"
      ],
      answer: 0,
      wrong: { 1: "The PAYE deducted is more than the liability, so tax is repayable, not payable.", 2: "The PAYE already deducted reduces what he owes.", 3: "The PAYE deducted does not equal the liability." },
      why: "Tax payable = liability less PAYE = £6,100 - £6,350 = - £250: £250 is repayable.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5a-11", o: "b5a", type: "num", marks: 2, diff: 3,
      stem: "Zofia Horvat has a salary of £94,940, property income of £3,000, bank interest of £1,000 and dividends of £1,060 in 2025/26. She has no reliefs or payments. What is her income tax liability? Give your answer to the nearest £.",
      answer: { value: 26997, dp: 0, unit: "£" },
      steps: [
        "Net income = £97,940 + £1,000 + £1,060 = £100,000, so the full allowance of £12,570 is due.",
        "Taxable non-savings income = £85,370: £37,700 x 20% = £7,540; £47,670 x 40% = £19,068.",
        "Savings (higher rate taxpayer): £500 at 0%, £500 at 40% = £200.",
        "Dividends: £500 at 0%, £560 at 33.75% = £189. Liability = £26,997."
      ],
      why: "Adjusted net income of exactly £100,000 keeps the full personal allowance. As a higher rate taxpayer she has a £500 savings nil rate band.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5a-12", o: "b5a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT deducted in arriving at net income?",
      options: [
        "Interest on a loan to buy an interest in a partnership",
        "A trading loss set against total income",
        "Interest on a loan to buy plant used in the taxpayer's partnership",
        "The personal allowance"
      ],
      answer: 3,
      wrong: { 0: "This is qualifying interest, deducted from total income.", 1: "Loss relief against total income is deducted to arrive at net income.", 2: "This is qualifying interest, deducted from total income." },
      why: "Net income is total income less reliefs. The personal allowance is deducted afterwards, from net income, to give taxable income.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5a-13", o: "b5a", type: "num", marks: 2, diff: 2,
      stem: "Yuki Nakamura has a salary of £52,000, from which PAYE of £8,232 was deducted, and bank interest of £900 in 2025/26. How much income tax is payable for 2025/26 under self-assessment? Give your answer to the nearest £.",
      answer: { value: 160, dp: 0, unit: "£" },
      steps: [
        "Taxable non-savings income = £52,000 - £12,570 = £39,430: £37,700 x 20% = £7,540; £1,730 x 40% = £692.",
        "Savings (higher rate taxpayer): £500 at 0%; £400 at 40% = £160.",
        "Liability = £8,392; less PAYE £8,232 = £160 payable."
      ],
      why: "PAYE collects the tax on the salary; the interest is received gross, so the tax on it beyond the £500 nil rate band is paid under self-assessment.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5a-14", o: "b5a", type: "mc", marks: 2, diff: 1,
      stem: "Consider these statements. (1) Employment income and trading profits are both non-savings income. (2) The personal allowance is deducted from net income. Which of the statements are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: net income less the personal allowance is taxable income.", 1: "Statement 1 is also correct.", 3: "Both statements are correct." },
      why: "Employment, trading, property and pension income are non-savings income; taxable income is net income less the personal allowance.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5a-15", o: "b5a", type: "num", marks: 2, diff: 3,
      stem: "Mehmet Osei has a salary of £46,000 (PAYE deducted £6,686) and lets a house: rents £12,000, other allowable expenses £2,400 and mortgage interest £3,000. He has no other income. How much income tax is payable for 2025/26 under self-assessment? Give your answer to the nearest £.",
      answer: { value: 2386, dp: 0, unit: "£" },
      steps: [
        "Property profit = £12,000 - £2,400 = £9,600 (interest not deducted).",
        "Taxable income = £46,000 + £9,600 - £12,570 = £43,030: £37,700 x 20% = £7,540; £5,330 x 40% = £2,132; total £9,672.",
        "Less tax reducer 20% x £3,000 = £600: liability £9,072.",
        "Payable = £9,072 - £6,686 = £2,386."
      ],
      why: "The property profit is non-savings income taxed at his marginal rates; the interest gives a 20% reducer; the PAYE deducted from the salary is set against the liability.",
      rev: ['solve', 'fact']
    },
    // b5b: the personal allowance and its taper
    {
      id: "b5b-01", o: "b5b", type: "num", marks: 2, diff: 1,
      stem: "Kalina Keller's adjusted net income for 2025/26 is £108,000. What is her personal allowance? Give your answer to the nearest £.",
      answer: { value: 8570, dp: 0, unit: "£" },
      steps: [
        "Excess over £100,000 = £8,000.",
        "Reduction = £8,000 ÷ 2 = £4,000.",
        "Personal allowance = £12,570 - £4,000 = £8,570."
      ],
      why: "The personal allowance falls by £1 for every £2 of adjusted net income above £100,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5b-02", o: "b5b", type: "mc", marks: 2, diff: 1,
      stem: "Cheng Haddad's adjusted net income for 2025/26 is £126,000. What is his personal allowance?",
      options: ["Nil", "£6,285", "£12,570", "£1,260"],
      answer: 0,
      wrong: { 1: "The allowance is not simply halved.", 2: "The full allowance is due only up to £100,000 of adjusted net income.", 3: "£1,260 is the transferable amount of the marriage allowance, not a minimum personal allowance." },
      why: "At adjusted net income of £125,140 or more the personal allowance is reduced to nil.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5b-03", o: "b5b", type: "num", marks: 2, diff: 1,
      stem: "Seun Szabo's adjusted net income for 2025/26 is £112,500. What is his personal allowance? Give your answer to the nearest £.",
      answer: { value: 6320, dp: 0, unit: "£" },
      steps: [
        "Excess = £112,500 - £100,000 = £12,500; reduction = £6,250.",
        "Personal allowance = £12,570 - £6,250 = £6,320."
      ],
      why: "Half of the adjusted net income above £100,000 is taken off the personal allowance.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5b-04", o: "b5b", type: "mc", marks: 2, diff: 2,
      stem: "Tatiana Chowdhury's net income for 2025/26 is £110,000. She paid £4,000 to charities under gift aid. What is her personal allowance?",
      options: ["£7,570", "£9,570", "£10,070", "£12,570"],
      answer: 2,
      wrong: { 0: "This ignores the gift aid, which reduces adjusted net income.", 1: "This deducts the amount paid, £4,000, instead of the gross gift of £5,000.", 3: "This treats the gift as restoring the whole allowance, but adjusted net income is still £105,000." },
      why: "Adjusted net income = £110,000 - gross gift £5,000 = £105,000. Allowance = £12,570 - £2,500 = £10,070.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5b-05", o: "b5b", type: "num", marks: 2, diff: 2,
      stem: "Rashid Rasmussen has a salary of £115,000 and no other income or payments in 2025/26. What is his income tax liability? Give your answer to the nearest £.",
      answer: { value: 36432, dp: 0, unit: "£" },
      steps: [
        "Personal allowance = £12,570 - (£15,000 ÷ 2) = £5,070.",
        "Taxable income = £115,000 - £5,070 = £109,930.",
        "£37,700 x 20% = £7,540; £72,230 x 40% = £28,892; liability £36,432."
      ],
      why: "Adjusted net income over £100,000 reduces the personal allowance, so more of the salary is taxed at 40%.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5b-06", o: "b5b", type: "mc", marks: 2, diff: 2,
      stem: "Ximena Bianchi has a salary of £108,000. Her employer offers her a bonus of £1,000 in 2025/26. What is the effective rate of income tax on the bonus?",
      options: ["40%", "45%", "50%", "60%"],
      answer: 3,
      wrong: { 0: "This ignores the £500 of personal allowance the bonus takes away.", 1: "45% applies only above £125,140 of taxable income.", 2: "The lost allowance adds 20%, not 10%." },
      why: "The bonus is taxed at 40% (£400) and cuts the allowance by £500, which is then taxed at 40% (£200): £600 on £1,000, 60%.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5b-07", o: "b5b", type: "num", marks: 2, diff: 2,
      stem: "Aleksander Zhou has a salary of £130,000 and no other income or payments in 2025/26. What is his income tax liability? Give your answer to the nearest £.",
      answer: { value: 44703, dp: 0, unit: "£" },
      steps: [
        "Adjusted net income is over £125,140, so no personal allowance: taxable income £130,000.",
        "£37,700 x 20% = £7,540; (£125,140 - £37,700) £87,440 x 40% = £34,976.",
        "£4,860 x 45% = £2,187. Liability = £44,703."
      ],
      why: "With no personal allowance, taxable income above £125,140 is taxed at the additional rate of 45%.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5b-08", o: "b5b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following reduce an individual's adjusted net income?",
      options: [
        "A personal pension contribution, grossed up",
        "A subscription to a stocks and shares ISA",
        "A gift aid donation, grossed up",
        "Capital repayments of a mortgage on the main home",
        "The dividend nil rate band"
      ],
      answer: [0, 2],
      wrong: { 1: "ISA subscriptions are not deducted from income; they only make future income exempt.", 3: "Repaying a home loan gives no tax relief.", 4: "The nil rate band is a 0% rate within taxable income, not a deduction." },
      why: "Adjusted net income is net income less gross personal pension contributions and gross gift aid donations.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5b-09", o: "b5b", type: "mc", marks: 2, diff: 3,
      stem: "Ilse Georgiou's adjusted net income for 2025/26 is £106,000, all from her salary. How much must she pay into a personal pension (the amount paid, not the gross) to restore her full personal allowance?",
      options: ["£4,800", "£3,000", "£6,000", "£7,500"],
      answer: 0,
      wrong: { 1: "This is the allowance lost, not the contribution needed.", 2: "This is the gross contribution needed; she pays it net of 20%.", 3: "This grosses up £6,000 instead of taking 80% of it." },
      why: "A gross contribution of £6,000 brings adjusted net income down to £100,000. It is paid net of 20%: £6,000 x 80% = £4,800.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5b-10", o: "b5b", type: "num", marks: 2, diff: 2,
      stem: "Yosef Dubois's adjusted net income for 2025/26 is £117,340. What is his personal allowance? Give your answer to the nearest £.",
      answer: { value: 3900, dp: 0, unit: "£" },
      steps: [
        "Excess = £17,340; reduction = £8,670.",
        "Personal allowance = £12,570 - £8,670 = £3,900."
      ],
      why: "The allowance falls by half the adjusted net income above £100,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5b-11", o: "b5b", type: "match", marks: 2, diff: 2,
      stem: "Match each figure of adjusted net income for 2025/26 to the personal allowance it gives.",
      rows: ["£99,000", "£104,000", "£120,000", "£125,140"],
      cols: ["£12,570", "£10,570", "£2,570", "Nil"],
      answer: [0, 1, 2, 3],
      why: "Up to £100,000 the full allowance is due; above it the allowance falls by half the excess: £2,000 at £104,000 and £10,000 at £120,000, and all of it at £125,140.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5b-12", o: "b5b", type: "mc", marks: 2, diff: 3,
      stem: "Akosua Herrera has a salary of £110,000 and no other income. She pays £8,000 (net) into a personal pension in 2025/26. Leaving aside the basic rate relief given at source (the pension scheme's claim from HMRC), by how much does the contribution reduce the income tax liability in her income tax computation for the year?",
      options: ["£2,000", "£3,200", "£6,000", "£4,000"],
      answer: 3,
      wrong: { 0: "This counts only the band extension (or only the restored allowance), not both.", 1: "This is 40% of the net payment, which is not how the relief works.", 2: "This adds the £2,000 of relief given at source, which the stem leaves aside: it is not a reduction of the liability in her computation." },
      why: "The gross £10,000 extends the basic rate band (20% x £10,000 = £2,000) and brings adjusted net income to £100,000, restoring £5,000 of allowance (40% x £5,000 = £2,000): £4,000 in all.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5b-13", o: "b5b", type: "mc", marks: 2, diff: 1,
      stem: "Consider these statements. (1) The personal allowance is reduced by £1 for every £2 of adjusted net income above £100,000. (2) The reduction is worked out from taxable income. Which of the statements are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: the reduction uses adjusted net income, and statement 1 is right.", 2: "Statement 2 is wrong.", 3: "Statement 1 is correct." },
      why: "The taper is £1 for every £2 of adjusted net income over £100,000; taxable income is the result, not the test.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5b-14", o: "b5b", type: "num", marks: 2, diff: 3,
      stem: "Mihai Acosta has a salary of £97,980 and dividends of £8,020 in 2025/26, and no payments. What is his income tax liability? Give your answer to the nearest £.",
      answer: { value: 30362, dp: 0, unit: "£" },
      steps: [
        "Adjusted net income = £106,000; personal allowance = £12,570 - £3,000 = £9,570.",
        "Taxable non-savings income = £97,980 - £9,570 = £88,410: £37,700 x 20% = £7,540; £50,710 x 40% = £20,284.",
        "Dividends: £500 at 0%; £7,520 at 33.75% = £2,538.",
        "Liability = £7,540 + £20,284 + £2,538 = £30,362."
      ],
      why: "Dividends count in adjusted net income, so they reduce the personal allowance as well as being taxed at the dividend higher rate.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5b-15", o: "b5b", type: "mc", marks: 2, diff: 2,
      stem: "Daniyar Tan's net income for 2025/26 is £128,000. He paid £4,000 to charity under gift aid. What is his personal allowance?",
      options: ["Nil", "£570", "£1,070", "£3,570"],
      answer: 2,
      wrong: { 0: "This ignores the gift aid, which brings adjusted net income below £125,140.", 1: "This deducts the amount paid instead of the gross gift of £5,000.", 3: "This deducts double the gross gift." },
      why: "Adjusted net income = £128,000 - £5,000 = £123,000. Allowance = £12,570 - £11,500 = £1,070.",
      rev: ['solve', 'fact']
    },
    // b5c: the marriage allowance
    {
      id: "b5c-01", o: "b5c", type: "mc", marks: 2, diff: 1,
      stem: "Oksana Mwangi elects to transfer part of her personal allowance to her husband, Abdul, a basic rate taxpayer. By how much is Abdul's income tax liability for 2025/26 reduced?",
      options: ["£1,260", "£252", "£504", "£2,514"],
      answer: 1,
      wrong: { 0: "£1,260 is the amount transferred; the reducer is 20% of it.", 2: "This takes 40% of £1,260, but relief is at 20%.", 3: "This is 20% of the whole personal allowance." },
      why: "The recipient gets a tax reducer of 20% x £1,260 = £252.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5c-02", o: "b5c", type: "num", marks: 2, diff: 1,
      stem: "Bjorn Kral elects to transfer the marriage allowance to his civil partner for 2025/26. What is Bjorn's own personal allowance for 2025/26? Give your answer to the nearest £.",
      answer: { value: 11310, dp: 0, unit: "£" },
      steps: ["Bjorn's allowance = £12,570 - £1,260 = £11,310."],
      why: "The transferor's personal allowance is reduced by the fixed transferable amount of £1,260.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5c-03", o: "b5c", type: "num", marks: 2, diff: 2,
      stem: "Zhen Wisniewski has a salary of £30,000 and no other income. His wife, who has no income, transfers the marriage allowance to him for 2025/26. What is Zhen's income tax liability? Give your answer to the nearest £.",
      answer: { value: 3234, dp: 0, unit: "£" },
      steps: [
        "Taxable income = £30,000 - £12,570 = £17,430, at 20% = £3,486.",
        "Less marriage allowance reducer £252: liability £3,234."
      ],
      why: "The recipient keeps his own full personal allowance and gets a £252 tax reducer.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5c-04", o: "b5c", type: "mc", marks: 2, diff: 2,
      stem: "Divya Rinaldi has a part-time wage of £9,000. Her husband, Ruslan, has a salary of £55,000. Can the marriage allowance be used for 2025/26?",
      options: [
        "No: Ruslan is a higher rate taxpayer",
        "Yes: Divya can transfer her unused £3,570 to Ruslan",
        "Yes: Divya can transfer £1,260 to Ruslan",
        "No: Divya has some taxable income"
      ],
      answer: 0,
      wrong: { 1: "Only £1,260 can ever be transferred, and Ruslan cannot receive it.", 2: "The recipient must not be liable at the higher rate; Ruslan's taxable income is £42,430.", 3: "Divya's wage is below her allowance, and having income does not stop a transfer." },
      why: "The marriage allowance is not available if either spouse is liable to tax above the basic rate. Ruslan's taxable income exceeds £37,700.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5c-05", o: "b5c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are conditions for the marriage allowance?",
      options: [
        "The couple are married or in a civil partnership",
        "Both are under state pension age",
        "Neither is liable to income tax above the basic rate",
        "The transferor has no income at all",
        "The couple have a child under 16"
      ],
      answer: [0, 2],
      wrong: { 1: "There is no age condition.", 3: "The transferor may have income; the transfer is worth most when it is below the allowance.", 4: "Children are not a condition." },
      why: "The allowance is for spouses and civil partners, neither of whom may be a higher or additional rate taxpayer.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5c-06", o: "b5c", type: "num", marks: 2, diff: 2,
      stem: "Dawit Nwosu has a pension of £8,000 and no other income. His wife, Bushra, a basic rate taxpayer, receives the marriage allowance from him for 2025/26. By how much does the couple's total income tax for 2025/26 fall? Give your answer to the nearest £.",
      answer: { value: 252, dp: 0, unit: "£" },
      steps: [
        "Dawit's allowance falls to £11,310, still more than his £8,000 pension: he still pays no tax.",
        "Bushra's liability falls by 20% x £1,260 = £252.",
        "Couple's saving = £252."
      ],
      why: "When the transferor's income stays within the reduced allowance, the couple saves the whole £252 reducer.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5c-07", o: "b5c", type: "mc", marks: 2, diff: 3,
      stem: "Ioana Cruz has a salary of £12,000 and no other income. She transfers the marriage allowance to her husband, a basic rate taxpayer, for 2025/26. By how much does the couple's total income tax fall?",
      options: ["£252", "£138", "£114", "Nil"],
      answer: 2,
      wrong: { 0: "This ignores the tax Ioana now pays on the £690 her reduced allowance no longer covers.", 1: "This is the tax Ioana now pays, not the couple's saving.", 3: "The husband's £252 saving is more than her £138 of extra tax." },
      why: "Her allowance falls to £11,310, so £690 is taxed at 20% = £138. Her husband saves £252. The couple saves £252 - £138 = £114.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5c-08", o: "b5c", type: "match", marks: 2, diff: 2,
      stem: "Hyejin and Stefan Pereira are married. Hyejin has no income and transfers the marriage allowance to Stefan, a basic rate taxpayer. Are the following statements true or false?",
      rows: [
        "Stefan's personal allowance rises to £13,830.",
        "If Stefan's tax were less than his reducer, the excess would be repaid to him.",
        "Hyejin's personal allowance falls to £11,310.",
        "The election could still be made if Stefan's taxable income were £45,000."
      ],
      cols: ["True", "False"],
      answer: [1, 1, 0, 1],
      why: "The recipient gets a tax reducer, not more allowance, and a reducer cannot create a repayment; the transferor's allowance falls by £1,260. A recipient with taxable income over £37,700 is a higher rate taxpayer and cannot benefit.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5c-09", o: "b5c", type: "mc", marks: 2, diff: 2,
      stem: "Tuva Choi receives the marriage allowance from her husband for 2025/26. Her income tax before the reducer is £180. What is her income tax liability?",
      options: ["Nil", "£180", "Nil, with £72 repaid", "Nil, with £72 carried forward"],
      answer: 0,
      wrong: { 1: "The reducer is deducted from her tax.", 2: "A tax reducer cannot create a repayment.", 3: "Unused marriage allowance reducer is not carried forward." },
      why: "The £252 reducer brings the liability down to nil; the excess £72 is lost.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5c-10", o: "b5c", type: "num", marks: 2, diff: 3,
      stem: "Jens Oliveira has a salary of £20,000 and bank interest of £1,500 in 2025/26. His wife, who has no income, transfers the marriage allowance to him. What is Jens's income tax liability? Give your answer to the nearest £.",
      answer: { value: 1334, dp: 0, unit: "£" },
      steps: [
        "Taxable non-savings income = £20,000 - £12,570 = £7,430, at 20% = £1,486.",
        "Savings: no starting rate; £1,000 at 0%; £500 at 20% = £100.",
        "Tax = £1,586, less marriage allowance reducer £252 = £1,334."
      ],
      why: "Jens is a basic rate taxpayer, so he may receive the allowance; the £252 is deducted from the tax worked out in the usual way.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5c-11", o: "b5c", type: "mc", marks: 2, diff: 2,
      stem: "Aiko Oyelaran has income of £4,000, leaving £8,570 of her personal allowance unused. She wants to transfer as much as possible to her civil partner, a basic rate taxpayer. How much can she transfer?",
      options: ["£8,570", "£1,260", "£4,285", "£12,570"],
      answer: 1,
      wrong: { 0: "The amount transferred is fixed, not her unused allowance.", 2: "There is no rule transferring half of the unused allowance.", 3: "The whole allowance cannot be transferred." },
      why: "The transferable amount is a fixed £1,260, however much allowance is unused.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5c-12", o: "b5c", type: "mc", marks: 2, diff: 3,
      stem: "Birgit Fischer has no income. Her husband, Kaito, has a salary of £45,000 and dividends of £6,000 in 2025/26. Can Birgit transfer the marriage allowance to Kaito?",
      options: [
        "Yes, as his non-savings income is within the basic rate band",
        "Yes, as dividends are ignored for the marriage allowance",
        "No, as Birgit has no income to transfer from",
        "No, as the dividends make him liable at the dividend higher rate"
      ],
      answer: 3,
      wrong: { 0: "The test looks at all his income, including dividends.", 1: "Dividends are not ignored: tax at 33.75% counts as tax above the basic rate.", 2: "Having no income is when the transfer is most useful." },
      why: "Kaito's taxable income is £38,430, above £37,700, so part of his dividends is taxed at 33.75%; he is not a basic rate taxpayer and cannot receive the allowance.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5c-13", o: "b5c", type: "mc", marks: 2, diff: 1,
      stem: "The marriage allowance is given to the recipient as ________. Which words correctly complete this sentence?",
      options: [
        "an increase in the basic rate band of £1,260",
        "a tax reducer of 20% of £1,260",
        "an increase in the personal allowance of £1,260",
        "a deduction of £1,260 from net income"
      ],
      answer: 1,
      wrong: { 0: "The bands are not changed by the marriage allowance.", 2: "The recipient's allowance stays at £12,570; the relief is a reducer.", 3: "Nothing is deducted from the recipient's income." },
      why: "The recipient's income tax liability is reduced by 20% of £1,260, £252.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5c-14", o: "b5c", type: "num", marks: 2, diff: 3,
      stem: "Reza Lopez has a pension of £11,800 and bank interest of £900 in 2025/26. He transfers the marriage allowance to his wife. What is Reza's own income tax liability for 2025/26? Give your answer to the nearest £.",
      answer: { value: 98, dp: 0, unit: "£" },
      steps: [
        "His allowance falls to £11,310, set against the pension first: taxable non-savings income £490, at 20% = £98.",
        "Savings: £900 falls within the starting rate band (£5,000 - £490), at 0%.",
        "Liability = £98."
      ],
      why: "The reduced allowance no longer covers all his pension, so the transfer costs him some tax; his interest is still covered by the 0% starting rate.",
      rev: ['solve', 'fact']
    },
    // b5d: qualifying interest and gift aid
    {
      id: "b5d-01", o: "b5d", type: "num", marks: 2, diff: 2,
      stem: "Bogdan Wang has a salary of £60,000 and no other income. In 2025/26 he paid £2,400 to a charity under gift aid. What is his income tax liability? Give your answer to the nearest £.",
      answer: { value: 10832, dp: 0, unit: "£" },
      steps: [
        "Gross gift = £2,400 x 100/80 = £3,000; basic rate band = £37,700 + £3,000 = £40,700.",
        "Taxable income = £60,000 - £12,570 = £47,430.",
        "£40,700 x 20% = £8,140; £6,730 x 40% = £2,692; liability £10,832."
      ],
      why: "Gift aid gives higher rate relief by extending the basic rate band by the gross donation, so £3,000 more income is taxed at 20% instead of 40%.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5d-02", o: "b5d", type: "mc", marks: 2, diff: 1,
      stem: "Nikhil Guerrero pays £800 to a charity under gift aid. What is the gross amount of the gift?",
      options: ["£1,000", "£960", "£800", "£640"],
      answer: 0,
      wrong: { 1: "This adds 20% of £800 instead of grossing up by 100/80.", 2: "This is the amount paid, which is net of basic rate tax.", 3: "This deducts 20% instead of grossing up." },
      why: "A gift aid payment is treated as made net of 20%: £800 x 100/80 = £1,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5d-03", o: "b5d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following loans give qualifying interest, deductible from total income?",
      options: [
        "A loan to buy machinery used in the borrower's partnership",
        "A loan to buy the borrower's main home",
        "A loan to buy an interest in a partnership the borrower joins",
        "A loan to buy shares in a quoted plc",
        "A credit card balance"
      ],
      answer: [0, 2],
      wrong: { 1: "There is no relief for interest on a loan for the borrower's own home.", 3: "Shares in a quoted company are not a qualifying purpose.", 4: "Credit card interest is private and gets no relief." },
      why: "Qualifying purposes include buying plant for use in the borrower's partnership or employment and buying an interest in a partnership.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5d-04", o: "b5d", type: "num", marks: 2, diff: 1,
      stem: "Goran Asante has a trading profit of £40,000 and bank interest of £2,000 for 2025/26. He paid £3,000 of interest on a loan to buy an interest in a partnership. What is his net income? Give your answer to the nearest £.",
      answer: { value: 39000, dp: 0, unit: "£" },
      steps: [
        "Total income = £40,000 + £2,000 = £42,000.",
        "Less qualifying interest £3,000: net income = £39,000."
      ],
      why: "Qualifying interest is deducted from total income to give net income, gross, with no tax deducted from it.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5d-05", o: "b5d", type: "mc", marks: 2, diff: 2,
      stem: "Rania Moreno's taxable income for 2025/26 is £20,000, all from her salary. She pays £400 to a charity under gift aid. What is the effect of the donation on the income tax liability worked out in her income tax computation?",
      options: [
        "It falls by £100, through the extended basic rate band",
        "None: her relief is the 20% given at source by paying net",
        "It falls by £100, through a deduction of £500 from her total income",
        "It falls by £100, through a tax reducer"
      ],
      answer: 1,
      wrong: { 0: "Her basic rate band is extended by £500, but all her income is already within it, so no tax changes.", 2: "Gift aid is never deducted from total income.", 3: "There is no tax reducer for gift aid." },
      why: "Basic rate relief is given by paying net; extending the bands only helps someone whose income reaches the higher rate band.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5d-06", o: "b5d", type: "num", marks: 2, diff: 2,
      stem: "Laszlo Demir has taxable income of £80,000, all from his salary. He pays £4,000 to a charity under gift aid in 2025/26. How much additional relief does the donation give him in his income tax computation? Give your answer to the nearest £.",
      answer: { value: 1000, dp: 0, unit: "£" },
      steps: [
        "Gross gift = £4,000 x 100/80 = £5,000.",
        "The basic rate band is extended by £5,000, so £5,000 is taxed at 20% instead of 40%.",
        "Additional relief = £5,000 x (40% - 20%) = £1,000."
      ],
      why: "The charity has already claimed basic rate relief; the band extension gives the higher rate taxpayer the other 20%.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5d-07", o: "b5d", type: "mc", marks: 2, diff: 2,
      stem: "Olga Kuznetsov is a higher rate taxpayer with plenty of income in the higher rate band. She pays £2,000 to a charity under gift aid. What is the net cost of the donation to her, after all tax relief?",
      options: ["£1,600", "£2,000", "£1,500", "£1,200"],
      answer: 2,
      wrong: { 0: "This deducts 20% of the payment, but she also gets higher rate relief through the band.", 1: "The £2,000 paid gets further relief through the extended band.", 3: "This deducts 40% of the amount paid instead of working from the gross gift." },
      why: "The gross gift is £2,500 and the charity receives it all. Olga pays £2,000 and saves 20% x £2,500 = £500 through the band: net cost £1,500.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5d-08", o: "b5d", type: "num", marks: 2, diff: 3,
      stem: "Hana Gallo has a trading profit of £15,000 and bank interest of £6,000 for 2025/26. She paid £2,000 of qualifying loan interest. What is her income tax liability? Give your answer to the nearest £.",
      answer: { value: 172, dp: 0, unit: "£" },
      steps: [
        "Interest comes off non-savings income first: £15,000 - £2,000 = £13,000; less allowance: £430 taxable, at 20% = £86.",
        "Starting rate: £5,000 - £430 = £4,570 of savings at 0%; nil rate band £1,000 at 0%.",
        "Remaining savings £6,000 - £4,570 - £1,000 = £430 at 20% = £86.",
        "Liability = £86 + £86 = £172."
      ],
      why: "Deducting the interest from non-savings income first leaves taxable non-savings income below £5,000, so most of the starting rate band is available for the savings.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5d-09", o: "b5d", type: "match", marks: 2, diff: 2,
      stem: "Kwame Rossi makes the following payments in 2025/26. Match each to the way income tax relief is given in his computation.",
      rows: ["A gift aid donation", "Interest on a loan to buy an interest in a partnership", "Mortgage interest on a let house"],
      cols: ["Extending the tax bands", "Deduction from total income", "20% tax reducer"],
      answer: [0, 1, 2],
      why: "Gift aid extends the basic and higher rate bands; qualifying interest is deducted from total income; finance costs of a residential letting give a 20% tax reducer.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5d-10", o: "b5d", type: "num", marks: 2, diff: 3,
      stem: "Beatriz Levi has a salary of £140,000 and no other income. In 2025/26 she paid £8,000 to charities under gift aid. What is her income tax liability? Give your answer to the nearest £.",
      answer: { value: 46703, dp: 0, unit: "£" },
      steps: [
        "Gross gifts = £10,000. Adjusted net income = £130,000, over £125,140, so no personal allowance.",
        "Bands extended by £10,000: basic rate to £47,700, higher rate to £135,140.",
        "£47,700 x 20% = £9,540; £87,440 x 40% = £34,976; £4,860 x 45% = £2,187.",
        "Liability = £46,703."
      ],
      why: "Gift aid extends both the basic rate band and the higher rate limit by the gross gift, so less income reaches the additional rate.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5d-11", o: "b5d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about gift aid are correct?",
      options: [
        "The donation is treated as paid net of basic rate tax",
        "The gross donation is deducted from total income",
        "The gross donation reduces adjusted net income",
        "Only higher rate taxpayers may make gift aid donations",
        "The charity reclaims 40% from HMRC for a higher rate donor"
      ],
      answer: [0, 2],
      wrong: { 1: "Relief is given through the bands, not by a deduction from total income.", 3: "Any taxpayer may give under gift aid.", 4: "The charity reclaims only basic rate tax; the donor gets the higher rate relief." },
      why: "A gift aid payment is net of 20%; its gross amount extends the bands and reduces adjusted net income.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5d-12", o: "b5d", type: "num", marks: 2, diff: 3,
      stem: "Yannick Dlamini has a salary of £104,000 and no other income. In 2025/26 he paid £3,200 to a charity under gift aid. What is his income tax liability? Give your answer to the nearest £.",
      answer: { value: 28232, dp: 0, unit: "£" },
      steps: [
        "Gross gift = £4,000. Adjusted net income = £104,000 - £4,000 = £100,000: full allowance £12,570.",
        "Taxable income = £104,000 - £12,570 = £91,430.",
        "Basic rate band = £41,700: £41,700 x 20% = £8,340; £49,730 x 40% = £19,892.",
        "Liability = £28,232."
      ],
      why: "The gross gift both extends the bands and reduces adjusted net income, here restoring the whole personal allowance.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5d-13", o: "b5d", type: "mc", marks: 2, diff: 1,
      stem: "Consider these statements. (1) Gift aid donations are paid net of 20% tax. (2) Gift aid donations are deducted from total income in arriving at net income. Which of the statements are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong and statement 1 is right.", 2: "Statement 2 is wrong: gift aid extends the bands instead.", 3: "Statement 1 is correct." },
      why: "Gift aid is paid net of basic rate tax; further relief comes from extending the bands, not from a deduction in arriving at net income.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5d-14", o: "b5d", type: "mc", marks: 2, diff: 2,
      stem: "Eleni Eze borrows to buy a share in Kalvoro & Co, a partnership she joins as a partner. She pays £1,800 of interest on the loan in 2025/26. How is the interest relieved?",
      options: [
        "As a deduction from her trading profit",
        "As a 20% tax reducer of £360",
        "As a deduction of £1,800 from her total income",
        "It gets no relief"
      ],
      answer: 2,
      wrong: { 0: "The loan is hers, not the partnership's, so the interest is not a trading expense.", 1: "Tax reducers are for finance costs of residential lettings and similar, not qualifying interest.", 3: "Buying an interest in a partnership is a qualifying purpose." },
      why: "Interest on a loan to buy an interest in a partnership is qualifying interest, deducted from total income.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5d-15", o: "b5d", type: "num", marks: 2, diff: 3,
      stem: "Marguerite Aguilar has a salary of £55,000, from which PAYE of £9,432 was deducted. She paid £2,500 of interest on a loan to buy machinery used in her employment, and has no other income. How much income tax is repayable to her for 2025/26? Give your answer to the nearest £.",
      answer: { value: 1000, dp: 0, unit: "£" },
      steps: [
        "Net income = £55,000 - £2,500 = £52,500; taxable income = £39,930.",
        "Tax: £37,700 x 20% = £7,540; £2,230 x 40% = £892; liability £8,432.",
        "PAYE £9,432 - £8,432 = £1,000 repayable."
      ],
      why: "PAYE was worked out on the full salary. The qualifying interest, deducted from total income, saves tax at 40%: £2,500 x 40% = £1,000.",
      rev: ['solve', 'fact']
    },
    // b5e: the child benefit income tax charge
    {
      id: "b5e-01", o: "b5e", type: "num", marks: 2, diff: 1,
      stem: "Amir Ricci's adjusted net income for 2025/26 is £66,000. His wife, whose income is lower, received child benefit of £2,000. What is Amir's child benefit charge? Give your answer to the nearest £.",
      answer: { value: 600, dp: 0, unit: "£" },
      steps: [
        "Excess over £60,000 = £6,000; £6,000 ÷ £200 = 30, so 30%.",
        "Charge = 30% x £2,000 = £600."
      ],
      why: "The charge is 1% of the child benefit for every £200 of adjusted net income over £60,000, on the partner with the higher income.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5e-02", o: "b5e", type: "mc", marks: 2, diff: 1,
      stem: "Nkechi Duarte claims child benefit of £1,350 for 2025/26. Her adjusted net income is £82,000 and she has no partner. What is her child benefit charge?",
      options: ["£675", "£1,107", "£1,350", "Nil"],
      answer: 2,
      wrong: { 0: "This is the charge at £70,000 of income, 50%; above £80,000 it is 100%.", 1: "This stops the charge at 82%; it cannot exceed 100% and is 100% from £80,000.", 3: "Her income is over £60,000, so a charge arises." },
      why: "At adjusted net income of £80,000 or more, the charge equals the whole child benefit received.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5e-03", o: "b5e", type: "mc", marks: 2, diff: 1,
      stem: "Abena Mekonnen receives child benefit of £2,200. Her adjusted net income is £59,000 and her partner's is £34,000. What is the child benefit charge for 2025/26?",
      options: ["Nil", "£2,200", "£110", "£1,100"],
      answer: 0,
      wrong: { 1: "The charge applies only above £60,000 of adjusted net income.", 2: "There is no charge below £60,000, so there is no percentage to apply.", 3: "This charges 50%, which needs adjusted net income of £70,000." },
      why: "Neither partner's adjusted net income is over £60,000, so no charge arises.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5e-04", o: "b5e", type: "mc", marks: 2, diff: 2,
      stem: "Vanessa Obi claims child benefit of £1,800 for 2025/26 and has adjusted net income of £62,000. Her husband, Ulf, has adjusted net income of £70,000. Who pays the child benefit charge, and how much is it?",
      options: [
        "Vanessa pays £180",
        "Ulf pays £900",
        "Each pays half of £1,080",
        "Vanessa pays £900"
      ],
      answer: 1,
      wrong: { 0: "The charge falls on the partner with the higher adjusted net income, not the claimant.", 2: "The charge is not shared between partners.", 3: "The charge is on Ulf, whose income it is based on." },
      why: "The partner with the higher adjusted net income pays: Ulf. £10,000 over £60,000 ÷ £200 = 50%; 50% x £1,800 = £900.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5e-05", o: "b5e", type: "num", marks: 2, diff: 2,
      stem: "Pablo Nagy's net income for 2025/26 is £72,000. He paid £4,800 into a personal pension. His partner, who has less income, received child benefit of £1,800. What is Pablo's child benefit charge? Give your answer to the nearest £.",
      answer: { value: 540, dp: 0, unit: "£" },
      steps: [
        "Gross pension contribution = £4,800 x 100/80 = £6,000.",
        "Adjusted net income = £72,000 - £6,000 = £66,000: £6,000 over £60,000 = 30%.",
        "Charge = 30% x £1,800 = £540."
      ],
      why: "The gross personal pension contribution reduces adjusted net income, and so the charge.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5e-06", o: "b5e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about the child benefit charge are correct?",
      options: [
        "It can fall on a partner who does not claim the child benefit",
        "It is always charged on the person who claims the child benefit",
        "It can never be more than the child benefit received",
        "It applies only to married couples",
        "It is worked out on taxable income"
      ],
      answer: [0, 2],
      wrong: { 1: "The claimant pays only if they have the higher income.", 3: "It applies to unmarried partners too.", 4: "It uses adjusted net income, not taxable income." },
      why: "The charge falls on the higher-income partner, married or not, whoever claims the benefit, and at most equals the benefit received.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5e-07", o: "b5e", type: "mc", marks: 2, diff: 2,
      stem: "Sakura Lefebvre's adjusted net income is £78,000 and she claims child benefit of £1,600. How much of the benefit does she effectively keep after the charge?",
      options: ["£160", "£1,456", "£144", "£1,440"],
      answer: 0,
      wrong: { 1: "This keeps 91%; the charge is 90% of the benefit.", 2: "This takes 9% of the benefit; the charge is 90%, leaving 10%.", 3: "This is the charge itself, not what she keeps." },
      why: "£18,000 over £60,000 ÷ £200 = 90%: the charge is £1,440, so she keeps £160.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5e-08", o: "b5e", type: "num", marks: 2, diff: 3,
      stem: "Haruto Rojas has a salary of £68,000 and no other income or payments. His wife, who has no income, received child benefit of £2,100 for 2025/26. What is Haruto's income tax liability, including the child benefit charge? Give your answer to the nearest £.",
      answer: { value: 15472, dp: 0, unit: "£" },
      steps: [
        "Taxable income = £68,000 - £12,570 = £55,430: £37,700 x 20% = £7,540; £17,730 x 40% = £7,092; total £14,632.",
        "Charge: £8,000 over £60,000 ÷ £200 = 40%; 40% x £2,100 = £840.",
        "Liability = £14,632 + £840 = £15,472."
      ],
      why: "The child benefit charge is added to the income tax liability of the higher-income partner.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5e-09", o: "b5e", type: "mc", marks: 2, diff: 2,
      stem: "Bao Mensah's net income is £64,000. He paid £1,600 to a charity under gift aid. His partner, who has less income, received child benefit of £1,500. What is Bao's child benefit charge?",
      options: ["£300", "£180", "Nil", "£150"],
      answer: 3,
      wrong: { 0: "This ignores the gift aid, which reduces adjusted net income.", 1: "This deducts the amount paid, not the gross gift of £2,000.", 2: "His adjusted net income is still over £60,000." },
      why: "Adjusted net income = £64,000 - £2,000 = £62,000: 10%. Charge = 10% x £1,500 = £150.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5e-10", o: "b5e", type: "match", marks: 2, diff: 2,
      stem: "Match each adjusted net income to the child benefit charge, as a percentage of the child benefit.",
      rows: ["£58,000", "£61,000", "£75,000", "£90,000"],
      cols: ["0%", "5%", "75%", "100%"],
      answer: [0, 1, 2, 3],
      why: "No charge up to £60,000; then 1% per £200 over £60,000: £1,000 gives 5%, £15,000 gives 75%; from £80,000 the charge is 100%.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5e-11", o: "b5e", type: "mc", marks: 2, diff: 2,
      stem: "Enzo Otieno's adjusted net income is £85,000 and his wife claims child benefit. Which of the following is correct?",
      options: [
        "The charge is 85% of the benefit",
        "The charge is on his wife, as she claims it",
        "The charge equals the benefit, so they could elect not to be paid it",
        "There is no charge, as his wife has no income"
      ],
      answer: 2,
      wrong: { 0: "The charge is 100% from £80,000 of adjusted net income.", 1: "The charge falls on the partner with the higher income.", 3: "The charge depends on the higher-income partner, not the claimant." },
      why: "Above £80,000 the charge equals the benefit, so the family gains nothing from receiving it and may elect not to be paid.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5e-12", o: "b5e", type: "num", marks: 2, diff: 2,
      stem: "Keiko Sorensen and her partner both have adjusted net income over £60,000: Keiko £61,000 and her partner £64,000. Keiko receives child benefit of £2,400. What is the child benefit charge for 2025/26? Give your answer to the nearest £.",
      answer: { value: 480, dp: 0, unit: "£" },
      steps: [
        "The partner with the higher adjusted net income, £64,000, pays.",
        "£4,000 over £60,000 ÷ £200 = 20%.",
        "Charge = 20% x £2,400 = £480."
      ],
      why: "Only one charge arises, on the partner with the higher adjusted net income.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5e-13", o: "b5e", type: "mc", marks: 2, diff: 1,
      stem: "The child benefit charge is worked out using the ________ of the partner with the higher income. Which words correctly complete this sentence?",
      options: ["adjusted net income", "total income", "taxable income", "employment income"],
      answer: 0,
      wrong: { 1: "Total income is before reliefs, pension contributions and gift aid.", 2: "Taxable income is after the personal allowance; the charge uses adjusted net income.", 3: "All income counts, not just employment income." },
      why: "Adjusted net income, net income less gross pension contributions and gift aid, decides the charge.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5e-14", o: "b5e", type: "num", marks: 2, diff: 2,
      stem: "Nasrin Boateng has a salary of £55,000, bank interest of £2,000 and dividends of £5,000 for 2025/26, and makes no payments. Her partner has less income. Nasrin receives child benefit of £2,200. What is her child benefit charge? Give your answer to the nearest £.",
      answer: { value: 220, dp: 0, unit: "£" },
      steps: [
        "Adjusted net income = £55,000 + £2,000 + £5,000 = £62,000.",
        "£2,000 over £60,000 ÷ £200 = 10%.",
        "Charge = 10% x £2,200 = £220."
      ],
      why: "Savings and dividend income count in adjusted net income, even the part taxed at 0%.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5e-15", o: "b5e", type: "mc", marks: 2, diff: 3,
      stem: "Elena Hoffmann's adjusted net income is £71,000, all from her salary, and she receives child benefit; her partner has less income. How much must she pay into a personal pension (the amount paid) to avoid the charge altogether?",
      options: ["£11,000", "£8,800", "£13,750", "£5,500"],
      answer: 1,
      wrong: { 0: "This is the gross contribution needed, not the amount paid.", 2: "This grosses up £11,000 instead of taking 80% of it.", 3: "This is half the excess; the whole £11,000 gross is needed." },
      why: "A gross contribution of £11,000 brings adjusted net income to £60,000. It is paid net of 20%: £11,000 x 80% = £8,800.",
      rev: ['solve', 'fact']
    },
    // b5f: income from jointly owned property
    {
      id: "b5f-01", o: "b5f", type: "mc", marks: 2, diff: 1,
      stem: "Sergei and Jasmin Tanaka, a married couple who live together, own a let house as tenants in common, 70% Sergei and 30% Jasmin. They have made no declaration. The property profit for 2025/26 is £20,000. How much is taxed on Jasmin?",
      options: ["£6,000", "£10,000", "£14,000", "Nil"],
      answer: 1,
      wrong: { 0: "Without a declaration, actual shares are not used.", 2: "This is Sergei's actual share, not Jasmin's taxable share.", 3: "Each spouse is taxed on half." },
      why: "Income from property held jointly by spouses living together is taxed 50:50 unless they declare unequal beneficial interests.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5f-02", o: "b5f", type: "mc", marks: 2, diff: 2,
      stem: "Wataru and Folake Akhtar are married and own a let flat 70:30 as tenants in common. They make a valid declaration of their beneficial interests on 6 April 2025 and tell HMRC within 60 days. The property profit for 2025/26 is £20,000. How is it taxed?",
      options: [
        "£14,000 on Wataru and £6,000 on Folake",
        "£10,000 each",
        "£20,000 on Wataru",
        "£6,000 on Wataru and £14,000 on Folake"
      ],
      answer: 0,
      wrong: { 1: "The declaration replaces the 50:50 rule with the actual shares.", 2: "Folake owns 30% and is taxed on it.", 3: "This reverses their shares." },
      why: "A declaration of unequal beneficial interests taxes each spouse on their actual share: 70% and 30%.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5f-03", o: "b5f", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about income from jointly owned assets are correct?",
      options: [
        "Interest on a joint bank account of spouses living together is taxed 50:50",
        "Unmarried partners are taxed 50:50 on joint income",
        "A declaration can be made only where the beneficial interests are unequal",
        "A declaration can be backdated to the start of the tax year",
        "A couple owning equal shares may declare a 90:10 split"
      ],
      answer: [0, 2],
      wrong: { 1: "The 50:50 rule is only for married couples and civil partners; others are taxed on actual shares.", 3: "A declaration takes effect from its date, not before.", 4: "A declaration records real unequal ownership; it cannot change equal shares." },
      why: "Joint income of spouses and civil partners living together is split equally; a declaration records unequal beneficial interests that really exist.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5f-04", o: "b5f", type: "num", marks: 2, diff: 1,
      stem: "Kazuo and Carmen Lindberg, a married couple living together, have a joint bank account that paid interest of £1,600 in 2025/26. Kazuo paid in all the money. How much of the interest is taxed on Carmen? Give your answer to the nearest £.",
      answer: { value: 800, dp: 0, unit: "£" },
      steps: ["The account is held jointly, so the interest is split equally: £1,600 ÷ 2 = £800."],
      why: "Income from assets held jointly by spouses living together is taxed 50:50, whoever provided the money.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5f-05", o: "b5f", type: "mc", marks: 2, diff: 2,
      stem: "Ignacio and Celeste Gupta, a married couple living together, own a let house in equal shares as joint tenants. Ignacio, a higher rate taxpayer, wants all the rent taxed on Celeste, who has no income. What can they do, keeping the house in joint names as it is?",
      options: [
        "Make a declaration that Celeste is entitled to all the income",
        "Make a declaration that the income is split 90:10 to Celeste",
        "Ask HMRC to tax the income on the spouse with the lower income",
        "Nothing: they own equal shares, so the income is taxed 50:50"
      ],
      answer: 3,
      wrong: { 0: "A declaration only records actual unequal beneficial interests; theirs are equal.", 1: "The declared shares must be their real beneficial interests.", 2: "HMRC has no power to choose the lower-income spouse." },
      why: "Equal owners are taxed 50:50 either way. To move more income they would need to change the ownership itself.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5f-06", o: "b5f", type: "mc", marks: 2, diff: 2,
      stem: "Femi Kowalski and Halima Tamura are not married and are not civil partners. They own a let flat as tenants in common, 75% Femi and 25% Halima. The property profit is £12,000. How much is taxed on Halima?",
      options: ["£6,000", "£4,000", "£9,000", "£3,000"],
      answer: 3,
      wrong: { 0: "The 50:50 rule applies only to spouses and civil partners.", 1: "This splits the profit in thirds, which has no basis.", 2: "This is Femi's share." },
      why: "Unmarried joint owners are taxed on their actual shares: 25% x £12,000 = £3,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5f-07", o: "b5f", type: "num", marks: 2, diff: 2,
      stem: "Olusegun and Paloma Domingo, a married couple living together, own a let house jointly with no declaration. The property profit for 2025/26 is £12,000. Olusegun's other income makes all his share taxable at 40%; all of Paloma's share is taxable at 20%. What is the total income tax on the property profit? Give your answer to the nearest £.",
      answer: { value: 3600, dp: 0, unit: "£" },
      steps: [
        "Each is taxed on £6,000.",
        "Olusegun: £6,000 x 40% = £2,400; Paloma: £6,000 x 20% = £1,200.",
        "Total = £3,600."
      ],
      why: "The 50:50 rule moves half of the profit to the lower-rate spouse; had Olusegun owned the house alone, the tax would have been £4,800.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5f-08", o: "b5f", type: "match", marks: 2, diff: 2,
      stem: "Fabio and Leila Quispe are married and live together. Are the following statements true or false?",
      rows: [
        "Dividends on shares held in Leila's sole name are taxed on Leila only.",
        "Rent from a flat they own jointly 60:40 is taxed 60:40 if they make no declaration.",
        "If they separated permanently, the 50:50 rule would no longer apply.",
        "Their joint bank account interest is taxed on whoever opened the account."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Income from a sole asset is the owner's. Joint income of spouses living together is 50:50 without a declaration, and the rule ends if they stop living together.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5f-09", o: "b5f", type: "mc", marks: 2, diff: 2,
      stem: "Luis and Johanna Sahin, a married couple, own a let house in unequal shares. They sign a declaration of their beneficial interests on 6 October 2025. From when does it take effect?",
      options: [
        "6 April 2025, the start of the tax year",
        "6 October 2025, if HMRC is told within 60 days",
        "6 April 2026, the next tax year",
        "The date HMRC accepts it, however long that takes"
      ],
      answer: 1,
      wrong: { 0: "A declaration cannot be backdated.", 2: "It is not delayed to the next tax year.", 3: "It runs from the date of the declaration, provided notice reaches HMRC within 60 days." },
      why: "A declaration takes effect from its date, as long as notice is given to HMRC within 60 days; before then, the income is split 50:50.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5f-10", o: "b5f", type: "num", marks: 2, diff: 2,
      stem: "Tunde and Mei Pham are married and own a let cottage as tenants in common, 80% Tunde and 20% Mei. They made a valid declaration before 6 April 2025. The property profit for 2025/26 is £18,000. How much is taxed on Mei? Give your answer to the nearest £.",
      answer: { value: 3600, dp: 0, unit: "£" },
      steps: ["With a declaration, Mei is taxed on her actual share: 20% x £18,000 = £3,600."],
      why: "A declaration of beneficial interests replaces the 50:50 split with the couple's real shares.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5f-11", o: "b5f", type: "mc", marks: 2, diff: 1,
      stem: "Waleed and Noor Varga are married. A let flat is held in Noor's sole name. How is the rent taxed?",
      options: [
        "50:50, as they are married",
        "All on Waleed, as the higher earner",
        "All on Noor",
        "50:50 unless they make a declaration"
      ],
      answer: 2,
      wrong: { 0: "The 50:50 rule is for jointly held assets only.", 1: "Income is not moved to the higher earner.", 3: "No declaration is needed for an asset in one name; it is not joint." },
      why: "Income from an asset in one spouse's sole name is taxed on that spouse.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5f-12", o: "b5f", type: "mc", marks: 2, diff: 1,
      stem: "Consider these statements. (1) The 50:50 rule applies to interest on a joint bank account of a married couple living together. (2) The 50:50 rule applies to a couple who live together but are not married or civil partners. Which of the statements are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: unmarried couples are taxed on actual shares; statement 1 is right.", 2: "Statement 2 is wrong.", 3: "Statement 1 is correct." },
      why: "The rule covers married couples and civil partners living together only.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5a-16", o: "b5a", type: "num", marks: 2, diff: 2,
      stem: "Kester Vale is employed by Alderwick plc on a salary of £210,000 for 2025/26 and already receives dividends of £3,000 a year. He is considering whether to have Alderwick plc pay him a bonus or to take extra dividends from his own company, Vale Holdings Ltd. If he receives additional dividends of £16,000 in 2025/26, by how much will his income tax liability increase? Work at the margin and give your answer to the nearest £.",
      answer: { value: 6296, dp: 0, unit: "£" },
      steps: ["With a salary of £210,000 he is an additional rate taxpayer with no personal allowance.", "His existing £3,000 of dividends already uses the £500 dividend nil rate band.", "Extra tax = £16,000 x 39.35% = £6,296."],
      why: "Working at the margin: the extra dividends are the top slice, all taxed at the additional dividend rate, so no full computation is needed.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5a-17", o: "b5a", type: "mc", marks: 2, diff: 3,
      stem: "Oriana Delgado is employed on a salary of £140,000 for 2025/26. She also received bank interest of £4,000, interest of £900 on a cash ISA and dividends of £6,500. She makes no pension contributions or gift aid donations. What is the income tax on her savings and dividend income for 2025/26?",
      options: ["£4,161", "£3,936", "£3,625", "£4,566"],
      answer: 0,
      wrong: {
        "1": "This gives her a £500 savings nil rate band; an additional rate taxpayer has none.",
        "2": "This uses the higher rates (40% and 33.75%), but her salary alone is above £125,140.",
        "3": "This taxes the ISA interest too (£900 x 45% = £405), which is exempt."
      },
      why: "Her salary takes her above £125,140: interest £4,000 x 45% = £1,800; dividends £500 at 0% and £6,000 x 39.35% = £2,361. Total £4,161; ISA interest is exempt.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5a-18", o: "b5a", type: "num", marks: 2, diff: 3,
      stem: "Thaddeus Okonjo is employed by Grenmore plc on a salary of £130,000 for 2025/26 and also received building society interest of £2,000. He has no other income and makes no pension contributions or gift aid donations. What is his income tax liability for 2025/26? Give your answer to the nearest £.",
      answer: { value: 45603, dp: 0, unit: "£" },
      steps: ["Net income £132,000 is above £125,140, so the personal allowance is nil; taxable income £132,000.", "Non-savings: £37,700 x 20% = £7,540; £87,440 x 40% = £34,976; £4,860 x 45% = £2,187.", "Savings: no nil rate band for an additional rate taxpayer; £2,000 x 45% = £900.", "Liability = £7,540 + £34,976 + £2,187 + £900 = £45,603."],
      why: "Above £125,140 the personal allowance is lost, income is taxed at 45% and there is no savings nil rate band.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-b5-01", area: "b", o: ["b5a", "b5b", "b5d"],
      scenario: "Benedikt Aziz is an IT consultant employed by Ulmarett Ltd. His income and payments for 2025/26 are below. The loan interest is on a loan he took out to buy computer equipment used only in his employment. The gift aid figure is the amount he paid to the charity. He has no other income or payments.",
      table: {
        caption: "Benedikt Aziz: income and payments, 2025/26",
        head: ["Item", "£"],
        rows: [
          ["Salary", "96,000"],
          ["Property business profit (a let shop)", "5,000"],
          ["Bank deposit interest", "2,400"],
          ["Dividends", "4,020"],
          ["Loan interest paid", "1,500"],
          ["Gift aid donation paid", "1,600"]
        ]
      },
      items: [
        {
          id: "mtq-b5-01-1", type: "num", marks: 2, diff: 1,
          stem: "What is Benedikt's net income for 2025/26? Give your answer to the nearest £.",
          answer: { value: 105920, dp: 0, unit: "£" },
          steps: [
            "Total income = £96,000 + £5,000 + £2,400 + £4,020 = £107,420.",
            "Less qualifying interest £1,500: net income = £105,920."
          ],
          why: "The loan is for plant used in his employment, a qualifying purpose, so the interest is deducted from total income. Gift aid is not deducted in arriving at net income.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b5-01-2", type: "mc", marks: 2, diff: 2,
          stem: "What is Benedikt's personal allowance for 2025/26?",
          options: ["£9,610", "£10,410", "£10,610", "£12,570"],
          answer: 2,
          wrong: { 0: "This ignores the gift aid donation, which reduces adjusted net income.", 1: "This deducts the amount paid, £1,600, instead of the gross gift of £2,000.", 3: "Adjusted net income is above £100,000, so the allowance is reduced." },
          why: "Adjusted net income = £105,920 - gross gift £2,000 = £103,920. Allowance = £12,570 - £3,920 ÷ 2 = £10,610.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b5-01-3", type: "mc", marks: 2, diff: 1,
          stem: "What is Benedikt's basic rate band for 2025/26?",
          options: ["£37,700", "£39,300", "£39,700", "£41,200"],
          answer: 2,
          wrong: { 0: "The band is extended by the gross gift aid donation.", 1: "This extends the band by the amount paid, not the gross gift.", 3: "Qualifying interest does not extend the band; it is deducted from income." },
          why: "Gift aid extends the basic rate band by the gross donation: £37,700 + £1,600 x 100/80 = £39,700.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b5-01-4", type: "num", marks: 2, diff: 2,
          stem: "Benedikt's non-savings income uses up all of his basic rate band, and his taxable income is below £125,140. How much income tax is charged on his bank interest for 2025/26? Give your answer to the nearest £.",
          answer: { value: 760, dp: 0, unit: "£" },
          steps: [
            "Benedikt is a higher rate taxpayer: savings nil rate band £500.",
            "His non-savings income already uses the basic rate band, so the rest is at 40%: £1,900 x 40% = £760."
          ],
          why: "A higher rate taxpayer's savings nil rate band is £500, and the interest falls in the higher rate band.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b5-01-5", type: "num", marks: 2, diff: 3,
          stem: "For this task only, take Benedikt's personal allowance as £11,000 and his basic rate band as £40,000. What is his income tax liability for 2025/26? Give your answer to the nearest £.",
          answer: { value: 29348, dp: 0, unit: "£" },
          steps: [
            "Taxable non-savings income = £96,000 + £5,000 - £1,500 - £11,000 = £88,500: £40,000 x 20% = £8,000; £48,500 x 40% = £19,400.",
            "Savings (higher rate taxpayer): £500 at 0%; £1,900 x 40% = £760.",
            "Dividends: £500 at 0%; £3,520 x 33.75% = £1,188.",
            "Liability = £8,000 + £19,400 + £760 + £1,188 = £29,348."
          ],
          why: "The qualifying interest reduces non-savings income, gift aid extends the basic rate band and lowers adjusted net income, and each type of income is then taxed in order.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-b5-02", area: "b", o: ["b5c", "b5e", "b5f"],
      scenario: "Ciro and Yara Toth are married and live together. Ciro has a salary of £63,600 and Yara a part-time wage of £9,000. They own a let flat as tenants in common, 75% Ciro and 25% Yara, and have made no declaration about it; its property business profit for 2025/26 is £8,000. They have a joint bank account that paid interest of £800. Yara claims child benefit of £2,100 for their children. Neither has any other income or makes any payments.",
      items: [
        {
          id: "mtq-b5-02-1", type: "mc", marks: 2, diff: 1,
          stem: "How much of the property business profit is taxed on Ciro for 2025/26?",
          options: ["£6,000", "£8,000", "£2,000", "£4,000"],
          answer: 3,
          wrong: { 0: "This is his actual 75% share, used only after a declaration.", 1: "Yara is taxed on part of the profit.", 2: "This is Yara's actual share, not Ciro's." },
          why: "With no declaration, income from property held jointly by spouses living together is split 50:50: £4,000 each.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b5-02-2", type: "num", marks: 2, diff: 2,
          stem: "What is the child benefit charge for 2025/26? Give your answer to the nearest £.",
          answer: { value: 840, dp: 0, unit: "£" },
          steps: [
            "Ciro's adjusted net income = £63,600 + £4,000 + £400 = £68,000; Yara's is lower, so the charge is his.",
            "£8,000 over £60,000 ÷ £200 = 40%.",
            "Charge = 40% x £2,100 = £840."
          ],
          why: "The charge falls on the partner with the higher adjusted net income, whoever claims the benefit; joint income counts half each.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b5-02-3", type: "mc", marks: 2, diff: 2,
          stem: "Yara wants to transfer part of her personal allowance to Ciro for 2025/26. Can she?",
          options: [
            "Yes: Ciro gets a tax reducer",
            "Yes: Ciro's personal allowance rises by £1,260",
            "No: Yara's income is too high",
            "No: Ciro is a higher rate taxpayer"
          ],
          answer: 3,
          wrong: { 0: "The recipient must not be liable above the basic rate.", 1: "The marriage allowance never raises the recipient's personal allowance, and Ciro cannot receive it.", 2: "Yara's income is below her personal allowance; the problem is Ciro's income." },
          why: "Ciro's taxable income is £55,430, above £37,700, so he is a higher rate taxpayer and the marriage allowance is not available.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b5-02-4", type: "num", marks: 2, diff: 2,
          stem: "What is Yara's income tax liability for 2025/26? Give your answer to the nearest £.",
          answer: { value: 86, dp: 0, unit: "£" },
          steps: [
            "Non-savings income = £9,000 + £4,000 = £13,000; taxable £430, at 20% = £86.",
            "Savings: her half of the interest, £400, is within the starting rate band, at 0%.",
            "Liability = £86."
          ],
          why: "Yara is taxed on half the rent and half the joint interest. Her taxable non-savings income is under £5,000, so her interest is taxed at the 0% starting rate.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b5-02-5", type: "match", marks: 2, diff: 3,
          stem: "Are the following statements about the Toths true or false?",
          rows: [
            "If they declared their actual shares, Ciro would be taxed on £6,000 of the property profit.",
            "A declaration of their actual shares would lower their combined tax.",
            "The child benefit charge falls on Yara, as she claims the benefit.",
            "A gift aid donation by Ciro would reduce the child benefit charge."
          ],
          cols: ["True", "False"],
          answer: [0, 1, 1, 0],
          why: "A declaration would tax 75% on Ciro, moving income to the higher rate spouse and raising the charge. The charge is on the higher-income partner. Gift aid reduces adjusted net income.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: [
    {
      id: "cr-b5-01", area: "b", o: ["b4a", "b4d", "b5a", "b5b", "b7a"],
      scenario: "Lerato Brandt, who is single, has no children and has always lived in the UK, is employed as an engineering manager by Brevonik Ltd. Her salary for 2025/26 is £98,000, from which PAYE of £26,632 was deducted. She has no taxable benefits. In 2025/26 she paid £6,400 (the amount paid) into a personal pension scheme; she has never been a member of an occupational scheme and has contributed well within her annual allowance in every year. On 6 June 2025 Lerato began letting a residential flat she bought in May 2025, at £1,050 a month. All the rent due for 2025/26 was received, and every expense was paid, within the tax year. Her figures for the flat are in the table; the replacement fridge was a like-for-like replacement of a fridge that broke, and the old one was scrapped for nothing. She also received bank deposit interest of £2,200, interest of £400 on a cash ISA, dividends of £5,300 on shares she holds directly and a premium bond prize of £100. She has no other income and makes no other payments. Her property receipts are far below £150,000 and she has made no election about the basis of her property business; she has never had a property business before, so she has no property losses brought forward. Lerato would like to understand her position before her self-assessment return for 2025/26 is due, and whether paying more into her pension would have helped. She has heard that income just above £100,000 is taxed especially heavily and wants to know why.",
      table: {
        caption: "Lerato Brandt: the let flat, 2025/26",
        head: ["Item", "£"],
        rows: [
          ["Rent: £1,050 a month from 6 June 2025", "–"],
          ["Letting agent's fees", "1,050"],
          ["Repairs", "900"],
          ["Replacement fridge", "450"],
          ["Mortgage interest on the flat", "3,600"]
        ]
      },
      items: [
        {
          id: "cr-b5-01-1", type: "fill", marks: 10, diff: 2, unit: "£",
          stem: "Complete Lerato's income tax computation for 2025/26, to the income tax payable. Work to the nearest £.",
          lines: [
            { t: "Employment income", v: 98000 },
            { t: "Property income", gap: { value: 8100, dp: 0 } },
            { t: "Savings income (taxable)", gap: { value: 2200, dp: 0 } },
            { t: "Dividend income", v: 5300 },
            { t: "Net income", gap: { value: 113600, dp: 0 }, total: true },
            { t: "Less personal allowance", gap: { value: 9770, dp: 0 } },
            { t: "Taxable income", gap: { value: 103830, dp: 0 }, total: true },
            { t: "Income tax", head: true },
            { t: "Tax on non-savings income at 20%", gap: { value: 9140, dp: 0 } },
            { t: "Tax on non-savings income at 40%", gap: { value: 20252, dp: 0 } },
            { t: "Tax on savings income at 40%", gap: { value: 680, dp: 0 } },
            { t: "Tax on dividend income at 33.75%", gap: { value: 1620, dp: 0 } },
            { t: "Income tax on taxable income", gap: { value: 31692, dp: 0 }, total: true },
            { t: "Less tax reducer for finance costs", gap: { value: 720, dp: 0 } },
            { t: "Income tax liability", gap: { value: 30972, dp: 0 }, total: true },
            { t: "Less PAYE", v: 26632 },
            { t: "Income tax payable", gap: { value: 4340, dp: 0 }, total: true }
          ],
          steps: [
            "Property income: rent 10 x £1,050 = £10,500 (6 June 2025 to 5 April 2026), less agent's fees £1,050, repairs £900 and the like-for-like fridge £450 = £8,100. Mortgage interest is not deducted.",
            "Savings income: bank interest £2,200; the ISA interest and the premium bond prize are exempt.",
            "Net income = £98,000 + £8,100 + £2,200 + £5,300 = £113,600.",
            "Gross pension contribution = £6,400 x 100/80 = £8,000. Adjusted net income = £105,600; allowance = £12,570 - £2,800 = £9,770.",
            "Taxable income = £113,600 - £9,770 = £103,830, of which non-savings £96,330.",
            "Basic rate band extended to £37,700 + £8,000 = £45,700: £45,700 x 20% = £9,140; £50,630 x 40% = £20,252.",
            "Savings: £500 at 0% (higher rate taxpayer); £1,700 x 40% = £680. Dividends: £500 at 0%; £4,800 x 33.75% = £1,620.",
            "Tax = £31,692; less 20% x £3,600 = £720: liability £30,972; less PAYE £26,632 = £4,340 payable."
          ],
          why: "The computation brings each source in at its taxable figure, uses adjusted net income to taper the allowance, extends the basic rate band by the gross pension contribution, taxes each type of income in order and gives the finance cost relief as a reducer.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-b5-01-2", type: "num", marks: 2, diff: 2,
          stem: "For this task only, take Lerato's net income for 2025/26 as £112,000; as in the computation, this is before any deduction for her pension contributions (personal pension contributions do not reduce net income). Her gross pension contribution of £8,000 is unchanged. Calculate the additional gross personal pension contribution she would have needed to pay in 2025/26 to keep her full personal allowance. Give your answer to the nearest £.",
          answer: { value: 4000, dp: 0, unit: "£" },
          steps: [
            "Adjusted net income = net income £112,000 - gross contribution £8,000 = £104,000.",
            "To bring it down to £100,000 she needs a further gross contribution of £4,000 (£3,200 paid)."
          ],
          why: "The personal allowance is tapered only on adjusted net income over £100,000; each £1 of gross contribution takes £1 off adjusted net income.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-b5-01-3", type: "write", marks: 3, diff: 2,
          stem: "Explain how Lerato obtains income tax relief for her personal pension contributions, and why a further contribution would give her relief at more than the higher rate.",
          guide: [
            { p: "She pays contributions net of basic rate tax (20%): her £6,400 is a gross contribution of £8,000, the scheme claiming £1,600 from HMRC.", m: 1 },
            { p: "Higher rate relief is given by extending her basic rate band (and higher rate limit) by the gross contribution, £8,000, so that much more income is taxed at 20% instead of 40%.", m: 1 },
            { p: "The gross contribution is deducted in arriving at adjusted net income, which decides the taper of her personal allowance.", m: 1 },
            { p: "Her £8,000 gross contribution already brings adjusted net income down from £113,600 to £105,600, restoring £4,000 of allowance, worth £1,600 at 40%.", m: 1 },
            { p: "Her adjusted net income is £105,600, so each extra £2 of gross contribution (up to £5,600) restores £1 of allowance, saving a further 40p on it.", m: 1 },
            { p: "On that slice the total relief is 20% at source + 20% band extension + 20% from the restored allowance = 60%.", m: 1 },
            { p: "Relief is available because the gross contributions are within her relevant earnings (salary of £98,000) and her annual allowance of £60,000.", m: 1 }
          ],
          model: "Lerato pays her personal pension contributions net of basic rate tax. Her payment of £6,400 is treated as a gross contribution of £8,000, and the pension scheme reclaims the £1,600 difference from HMRC, so she has basic rate relief at source. Because she is a higher rate taxpayer, she gets further relief in her computation: her basic rate band is extended by the gross contribution, from £37,700 to £45,700, so £8,000 of her income is taxed at 20% rather than 40%. The gross contribution also reduces her adjusted net income, the figure used to taper the personal allowance. Her adjusted net income is £105,600, so £5,600 is above the £100,000 limit. A further gross contribution of up to £5,600 would restore £1 of personal allowance for every £2 paid in, saving another 40p on each £1 restored. On that slice she would get 20% at source, 20% through the extended band and 20% through the restored allowance: 60% in all. The relief is due because her gross contributions are within both her relevant earnings, her salary of £98,000, and the annual allowance of £60,000.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "cr-b5-02", area: "b", o: ["b2c", "b3a", "b4a", "b4d", "b4e", "b5a", "b5b", "b5d", "b7a"],
      scenario: "Ottoline Varga, who is married and has always lived in the UK, has run an architecture practice as a sole trader for many years, making up accounts to 30 September. Her tax-adjusted trading profits are £96,000 for the year ended 30 September 2025 and £108,000 for the year ended 30 September 2026 (final figures). When the basis of assessment changed, her transition profits were £45,000 in total, and she has made no election about them. Ottoline also teaches part time at Ferncliffe University on a salary of £24,000 for 2025/26, from which PAYE of £4,560 was deducted. She pays 5% of her salary into the university's occupational pension scheme under net pay arrangements, and the university contributes a further 7%. She has no taxable benefits. Throughout 2025/26 Ottoline let a residential flat at £1,200 a month. Her allowable letting expenses were £2,100 and she paid mortgage interest of £4,000 on the flat; she has made no election about the basis of her property business. She also received bank interest of £3,800, interest of £600 on a cash ISA and dividends of £12,500 from quoted shares. During 2025/26 she paid £2,000 (the amount paid) to charities under gift aid. Her husband, Lazlo, is a higher rate taxpayer. Ottoline is wondering whether to pay £6,400 into a personal pension scheme before the end of the tax year.",
      items: [
        {
          id: "cr-b5-02-1", type: "fill", marks: 12, diff: 3,
          unit: "£",
          stem: "Calculate Ottoline's income tax payable for 2025/26. Enter 0 for any figure that is nil.",
          lines: [
            {
              t: "Employment income",
              gap: { value: 22800, dp: 0 }
            },
            {
              t: "Trading profit",
              gap: { value: 102000, dp: 0 }
            },
            {
              t: "Transition profit",
              gap: { value: 9000, dp: 0 }
            },
            {
              t: "Property income",
              gap: { value: 12300, dp: 0 }
            },
            {
              t: "Savings income",
              gap: { value: 3800, dp: 0 }
            },
            { t: "Dividend income", v: 12500 },
            {
              t: "Net income",
              gap: { value: 162400, dp: 0 },
              total: true
            },
            {
              t: "Personal allowance",
              gap: { value: 0, dp: 0 }
            },
            {
              t: "Taxable income",
              gap: { value: 162400, dp: 0 },
              total: true
            },
            { t: "Income tax", head: true },
            {
              t: "Non-savings income at 20%",
              gap: { value: 8040, dp: 0 }
            },
            {
              t: "Non-savings income at 40%",
              gap: { value: 34976, dp: 0 }
            },
            {
              t: "Non-savings income at 45%",
              gap: { value: 8307, dp: 0 }
            },
            {
              t: "Savings income at 45%",
              gap: { value: 1710, dp: 0 }
            },
            {
              t: "Dividend income at 39.35%",
              gap: { value: 4722, dp: 0 }
            },
            {
              t: "Income tax",
              gap: { value: 57755, dp: 0 },
              total: true
            },
            {
              t: "Tax reducer for finance costs",
              gap: { value: 800, dp: 0 }
            },
            {
              t: "Income tax liability",
              gap: { value: 56955, dp: 0 },
              total: true
            },
            { t: "PAYE", v: 4560 },
            {
              t: "Income tax payable",
              gap: { value: 52395, dp: 0 },
              total: true
            }
          ],
          steps: ["Employment income = £24,000 - her own 5% contribution £1,200 = £22,800; the university's 7% is an exempt benefit and is not deducted.", "Trading profit 2025/26 = 6/12 x £96,000 + 6/12 x £108,000 = £48,000 + £54,000 = £102,000; transition profit £45,000 / 5 = £9,000.", "Property income = 12 x £1,200 - £2,100 = £12,300; the mortgage interest is not deducted. Savings: bank interest £3,800; ISA interest exempt.", "Net income = £22,800 + £102,000 + £9,000 + £12,300 + £3,800 + £12,500 = £162,400.", "Adjusted net income = £162,400 - gross gift aid £2,500 = £159,900, over £125,140: no personal allowance. Taxable income £162,400, non-savings £146,100.", "Bands extended by £2,500: basic £40,200 x 20% = £8,040; to £127,640: £87,440 x 40% = £34,976; £18,460 x 45% = £8,307.", "Savings: additional rate taxpayer, no nil rate band: £3,800 x 45% = £1,710. Dividends: £500 at 0%; £12,000 x 39.35% = £4,722.", "Income tax £57,755 less 20% x £4,000 = £800 gives £56,955; less PAYE £4,560 = £52,395."],
          why: "Each source comes in at its taxable figure (employee's own pension contribution only, one fifth of the transition profit, rent less allowable costs); gift aid extends both bands; above £125,140 the allowance and savings nil rate band are lost and dividends are taxed at 39.35%.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-b5-02-2", type: "write", marks: 3, diff: 3,
          stem: "Without preparing a revised computation, explain how much income tax relief Ottoline would obtain if she paid £6,400 into a personal pension scheme in 2025/26, and how.",
          guide: [
            {
              p: "£6,400 is paid net of basic rate tax: a gross contribution of £8,000, the scheme reclaiming £1,600 from HMRC.",
              m: 1
            },
            {
              p: "Her basic rate band and higher rate limit are both extended by £8,000 (to £48,200 and £135,640).",
              m: 1
            },
            {
              p: "Her non-savings income (£146,100) is above the new limit, so £8,000 moves from 40% to 20% (£1,600) and £8,000 from 45% to 40% (£400).",
              m: 1
            },
            {
              p: "Adjusted net income would still be £151,900, above £125,140, so no personal allowance is restored.",
              m: 1
            },
            {
              p: "Total relief £3,600 (£1,600 + £1,600 + £400), that is 45% of the gross contribution; the contribution is within her relevant earnings and her £60,000 annual allowance.",
              m: 1
            }
          ],
          model: "Ottoline would pay the £6,400 net of basic rate tax, so the gross contribution is £8,000 and the pension scheme reclaims £1,600 from HMRC: that is basic rate relief at source. Further relief comes through her computation, because her basic rate band and her higher rate limit are both extended by the gross contribution, to £48,200 and £135,640. Her non-savings income of £146,100 is above both, so £8,000 of income moves from the higher rate to the basic rate, saving £1,600, and another £8,000 moves from the additional rate to the higher rate, saving £400. Her adjusted net income would fall to £151,900, still above £125,140, so none of her personal allowance comes back. In total she would get relief of £3,600, which is 45% of the gross contribution, her marginal rate. The contribution is well within her relevant earnings and her annual allowance of £60,000, even with the contributions to the university scheme.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
