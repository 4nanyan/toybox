// ACCA TX-UK part B4: Property and investment income. Original content (see acca/tools/FORMAT.md). Tax year 2025/26,
// Finance Act 2025; rates and allowances from acca/tx/data/rates.js.
(window.ACCA_TX_DATA = window.ACCA_TX_DATA || {}).b4 = {
  lessons: {
    b4a: {
      cap: "Property profits",
      tldr: "All UK lettings form one property business: rents less allowable expenses, with any loss carried forward against later property profits.",
      icon: "building",
      points: [
        { h: "One business", t: "All of an individual's UK lettings are pooled into **one property business**. A loss on one house is netted against profits on another in the same tax year. The profit is **non-savings income**." },
        { h: "Cash or accruals", t: "The **cash basis** applies automatically when property receipts are **£150,000 or less**: rent taxed when received, expenses deducted when paid. Above £150,000, or by election, the **accruals basis**: rent taxed for the period it covers." },
        { h: "Allowable expenses", t: "Deduct revenue costs incurred wholly and exclusively for the letting: repairs, letting agent's fees, insurance, advertising, council tax and utilities the landlord pays, and irrecoverable rent under the accruals basis." },
        { h: "Capital is not allowed", t: "Improvements (an extension, a conservatory) and the cost of buying the property are **capital**: not deductible. A repair restores what was there; an improvement adds something new." },
        { h: "Replacing furniture", t: "**Replacement of domestic items relief**: the cost of a like-for-like replacement (not the improvement part), less anything received for the old item. No relief for the **first** furnishing of a property." },
        { h: "Months in the year", t: "The tax year runs from 6 April 2025 to 5 April 2026. Under the accruals basis, a house let from 6 July 2025 earns **9 months** of rent in 2025/26, whenever it is paid." },
        { h: "Losses", t: "A property business loss is **carried forward** and set against the **first** later property business profits, as far as possible. It cannot be set against employment income or other income." }
      ],
      visual: {
        kind: "flow", title: "From rents to property income",
        steps: [
          { h: "Rents", t: "All UK lettings together, for the tax year" },
          { h: "Less expenses", t: "Revenue costs, irrecoverable rent, replacement items" },
          { h: "Profit or loss", t: "One figure for the whole property business" },
          { h: "Less loss b/f", t: "Earlier property losses, as far as possible" },
          { h: "Property income", t: "Taxed as non-savings income" }
        ]
      },
      terms: [
        { t: "Property business", d: "All the UK lettings of one individual, treated together as a single source of income." },
        { t: "Cash basis", d: "Taxing rent when it is received and deducting expenses when they are paid; the default for property receipts of £150,000 or less." },
        { t: "Accruals basis", d: "Taxing rent for the period it relates to and deducting expenses for the period they cover, whenever cash moves." },
        { t: "Replacement of domestic items relief", d: "A deduction for the cost of replacing furniture or equipment in a let home, like for like, less any sale proceeds of the old item." },
        { t: "Property business loss", d: "An excess of allowable expenses over rents, carried forward against the next property business profits." }
      ],
      example: {
        scenario: "Greta Novotny uses the accruals basis. She lets a flat for £950 a month all year and a house from 6 October 2025 for £1,200 a month. Costs: flat repairs £1,300; agent's fees on both £1,500; a new kitchen extension at the house £9,000; replacing the flat's fridge like for like £400, with the old one sold for £40. She has a property loss of £2,000 brought forward.",
        steps: [
          "Rents: flat 12 x £950 = £11,400; house 6 x £1,200 = £7,200 (6 October to 5 April); total £18,600.",
          "Allowable costs: repairs £1,300 + agent's fees £1,500 + fridge £400 - £40 = £3,160.",
          "The extension of £9,000 is capital: no deduction.",
          "Profit = £18,600 - £3,160 = £15,440.",
          "Less the loss brought forward: £15,440 - £2,000 = £13,440."
        ],
        answer: "Greta's property income for 2025/26 is £13,440, taxed as non-savings income."
      },
      traps: [
        { wrong: "Each property is taxed separately.", right: "All UK lettings form one business; profits and losses are netted." },
        { wrong: "A property loss can be set against a salary.", right: "It is carried forward against later property business profits only." },
        { wrong: "The first furniture for a let flat is deductible.", right: "Only replacements qualify, and only like for like, less what the old item sold for." },
        { wrong: "Under the accruals basis, unpaid rent is left out.", right: "Rent due for the year is taxed; only rent that proves irrecoverable is deducted." }
      ],
      check: {
        q: "A landlord's lettings make a loss of £3,000 in 2025/26. How is it relieved?",
        options: ["Against her salary of 2025/26", "Against later property business profits", "Against her capital gains"],
        answer: 1,
        why: "A property business loss is carried forward against the first later property business profits."
      }
    },
    b4b: {
      cap: "Rent-a-room relief",
      tldr: "Furnished rooms let in your own home: receipts up to £7,500 are tax-free; above it, tax the lower of profit or receipts less £7,500.",
      icon: "building",
      points: [
        { h: "Who gets it", t: "An individual who lets **furnished accommodation in their own main residence**, such as a room to a lodger or student. It does not cover a separate house or flat they do not live in." },
        { h: "The limit", t: "The limit is **£7,500** a tax year (from the tax rates table), tested against **gross receipts**: rent plus any charges for meals, cleaning or laundry. Expenses do not count in the test." },
        { h: "Up to the limit", t: "Gross receipts of **£7,500 or less** are exempt automatically: nothing is taxed. The taxpayer may elect out of the relief, which is only worth doing to claim a loss." },
        { h: "Above the limit", t: "Two ways to tax the letting: the **normal basis** (receipts less actual expenses) or the **alternative basis** (gross receipts less £7,500, with no expenses). The taxpayer chooses the lower." },
        { h: "Making the choice", t: "The alternative basis is better when actual expenses are **under £7,500**. An election for it is made within 12 months of 31 January after the tax year: by 31 January 2028 for 2025/26." },
        { h: "Taxed as", t: "Whatever is taxable is property income, so **non-savings income**, taxed at 20%, 40% or 45% with the rest of the taxpayer's income." }
      ],
      visual: {
        kind: "flow", title: "Rent-a-room in three tests",
        steps: [
          { h: "Own main home?", t: "Furnished room in it: relief can apply" },
          { h: "Gross receipts", t: "Rent plus meals, cleaning, laundry" },
          { h: "£7,500 or less", t: "Exempt: nothing taxable" },
          { h: "Over £7,500", t: "Lower of receipts less expenses, or receipts less £7,500" }
        ]
      },
      terms: [
        { t: "Rent-a-room relief", d: "An exemption for furnished lettings in the taxpayer's own home, with a limit of £7,500 of gross receipts a year." },
        { t: "Gross receipts", d: "Everything the lodger pays, including rent and charges for meals, cleaning or laundry, before any expenses." },
        { t: "Alternative basis", d: "Taxing rent-a-room receipts above the limit as gross receipts less £7,500, with no deduction for actual expenses." }
      ],
      example: {
        scenario: "Lukas Salazar lets a furnished room in his home to a lodger for £165 a week for 52 weeks, and charges £20 a week for meals. His expenses on the letting, including food, are £2,300.",
        steps: [
          "Gross receipts = 52 x (£165 + £20) = £9,620: over £7,500, so not exempt.",
          "Normal basis: £9,620 - £2,300 = £7,320.",
          "Alternative basis: £9,620 - £7,500 = £2,120.",
          "Lukas elects for the alternative basis, the lower figure."
        ],
        answer: "Lukas's taxable property income from the lodger is £2,120."
      },
      traps: [
        { wrong: "The £7,500 limit is tested on profit.", right: "It is tested on gross receipts, including meals and services." },
        { wrong: "Under the alternative basis expenses are also deducted.", right: "It is receipts less £7,500 and nothing else." },
        { wrong: "It covers any furnished letting.", right: "Only furnished accommodation in the taxpayer's own main residence." },
        { wrong: "Receipts under £7,500 still give a taxable profit.", right: "They are exempt unless the taxpayer elects out, for example to claim a loss." }
      ],
      check: {
        q: "A lodger in Sofia's home pays her £6,800 for the year and her costs are £1,200. How much is taxable?",
        options: ["£5,600", "Nil", "£6,800"],
        answer: 1,
        why: "Gross receipts are below £7,500, so they are exempt under rent-a-room relief."
      }
    },
    b4c: {
      cap: "Lease premiums",
      tldr: "A premium for a lease of 50 years or less is partly property income: the premium less 2% of it for each year of the lease after the first.",
      icon: "coins",
      points: [
        { h: "What a premium is", t: "A lump sum a tenant pays the landlord for the **grant of a lease**, on top of any rent. For a **short lease** (50 years or less), part of it is treated as rent." },
        { h: "The formula", t: "**Taxed as property income = P - (P x 2% x (n - 1))**, where P is the premium and n the length of the lease in whole years. The same thing: P x (51 - n) ÷ 50." },
        { h: "The pattern", t: "A 1-year lease: 100% taxed. A 21-year lease: 60%. A 41-year lease: 20%. A lease of **over 50 years**: none is income." },
        { h: "When it is taxed", t: "The income part is taxed **in full in the tax year the lease is granted**, as part of the property business with any rent; it is not spread over the lease." },
        { h: "The rest", t: "The part that is not income (P x 2% x (n - 1)) is dealt with as a disposal for capital gains tax, outside this outcome." }
      ],
      visual: {
        kind: "chart", type: "line", title: "Share of a premium taxed as income",
        x: "Length of lease (years)", y: "% taxed as income",
        series: [{ label: "Income part", points: [[1, 100], [11, 80], [21, 60], [31, 40], [41, 20], [51, 0]] }],
        note: "Each year after the first takes 2% off; at 51 years and more nothing is income."
      },
      terms: [
        { t: "Lease premium", d: "A lump sum paid by a tenant to a landlord for the grant of a lease." },
        { t: "Short lease", d: "A lease of 50 years or less; part of a premium for one is taxed as property income." }
      ],
      example: {
        scenario: "Amara Vega grants a 16-year lease of a warehouse on 6 September 2025 for a premium of £35,000 and rent of £6,000 a year, payable monthly. She uses the accruals basis and has no expenses.",
        steps: [
          "Part of the premium not taxed as income = £35,000 x 2% x (16 - 1) = £10,500.",
          "Income part = £35,000 - £10,500 = £24,500 (or £35,000 x 35 ÷ 50).",
          "Rent for 6 September 2025 to 5 April 2026 = £6,000 x 7/12 = £3,500.",
          "Property income = £24,500 + £3,500 = £28,000."
        ],
        answer: "Amara's property income for 2025/26 is £28,000, all taxed in the year the lease is granted."
      },
      traps: [
        { wrong: "The 2% is taken for every year of the lease.", right: "It is taken for every year after the first: (n - 1)." },
        { wrong: "The premium is spread over the life of the lease.", right: "The income part is taxed in the year the lease is granted." },
        { wrong: "A 60-year lease premium is partly income.", right: "Only leases of 50 years or less give property income." }
      ],
      check: {
        q: "What share of a premium for a 26-year lease is taxed as property income?",
        options: ["48%", "50%", "52%"],
        answer: 1,
        why: "2% x (26 - 1) = 50% is not income, so 50% is taxed as property income."
      }
    },
    b4d: {
      cap: "Finance costs",
      tldr: "Interest on residential lettings is not deducted; it gives a tax reducer of 20% of the finance costs.",
      icon: "money",
      points: [
        { h: "What is restricted", t: "**Finance costs** of an individual letting **residential** property: mortgage interest, interest on loans to buy furniture, and loan arrangement fees. Capital repayments of a loan are never deductible at all." },
        { h: "No deduction", t: "Finance costs are **not deducted** when working out the property business profit. The profit is taxed in full as non-savings income." },
        { h: "A tax reducer", t: "Instead, income tax is cut by a **tax reducer of 20% of the finance costs**, whatever the taxpayer's marginal rate." },
        { h: "Who it hurts", t: "A basic rate taxpayer gets 20% relief either way. A higher or additional rate taxpayer loses relief at 40% or 45%, and the larger profit can push income into a higher band." },
        { h: "Outside the rule", t: "Interest on a loan for **commercial** property (a shop, an office) is deducted in full. Companies letting residential property deduct their interest too." }
      ],
      visual: {
        kind: "compare", title: "Interest on a let property",
        cols: ["Residential, individual", "Commercial, individual"],
        rows: [
          { h: "Deducted from profit", cells: ["No", "Yes, in full"] },
          { h: "Relief given as", cells: ["20% tax reducer", "Lower taxable profit"] },
          { h: "Value to a 40% taxpayer", cells: ["20p per £1 of interest", "40p per £1 of interest"] }
        ]
      },
      terms: [
        { t: "Finance costs", d: "Interest and other costs of borrowing, such as arrangement fees, on loans used for a letting." },
        { t: "Tax reducer", d: "An amount deducted from the income tax worked out on taxable income, rather than from income itself." }
      ],
      example: {
        scenario: "Emil Kiplagat lets two houses. Rents are £21,000, allowable expenses other than interest £3,500, and mortgage interest £6,200. His only other income is a salary of £45,000.",
        steps: [
          "Property profit = £21,000 - £3,500 = £17,500 (interest not deducted).",
          "Taxable income = £45,000 + £17,500 - £12,570 = £49,930.",
          "Tax: £37,700 x 20% = £7,540; £12,230 x 40% = £4,892; total £12,432.",
          "Tax reducer = 20% x £6,200 = £1,240.",
          "Income tax liability = £12,432 - £1,240 = £11,192."
        ],
        answer: "Emil's liability is £11,192. Had the interest been deductible, his 40% band would have given relief of £2,480, not £1,240."
      },
      traps: [
        { wrong: "Mortgage interest is deducted from the property profit.", right: "For residential lettings by individuals it gives a 20% tax reducer instead." },
        { wrong: "The rule covers a shop let by an individual.", right: "Commercial lettings deduct interest in full." }
      ],
      check: {
        q: "Property profit is £8,000 and mortgage interest on the let house is £3,000. What is the tax reducer?",
        options: ["£600", "£1,600", "£1,200"],
        answer: 0,
        why: "The reducer is 20% of the £3,000 of finance costs = £600."
      }
    },
    b4e: {
      cap: "Savings and dividends",
      tldr: "Tax non-savings income, then savings, then dividends, using the starting rate and the savings and dividend nil rate bands.",
      icon: "layers",
      points: [
        { h: "The order", t: "Taxable income is stacked: **non-savings** first, then **savings**, then **dividends** on top. The personal allowance is set against non-savings income first." },
        { h: "Starting rate", t: "Savings income in the **first £5,000 of taxable income** is taxed at **0%**. If taxable non-savings income is £5,000 or more, there is no starting rate." },
        { h: "Savings nil rate band", t: "The next savings income is taxed at 0%: **£1,000** for a basic rate taxpayer, **£500** for a higher rate taxpayer, **nil** for an additional rate taxpayer. Dividends count in deciding which one a person is." },
        { h: "Savings rates", t: "Savings income above the nil rate bands is taxed at **20%, 40% or 45%**, the same rates as non-savings income." },
        { h: "Dividends", t: "The first **£500** of dividends is taxed at 0% for every taxpayer. The rest is taxed at **8.75%** in the basic rate band, **33.75%** in the higher and **39.35%** above £125,140." },
        { h: "Bands are used up", t: "Income at 0% (starting rate, both nil rate bands) still **uses the basic and higher rate bands**, pushing later income into a higher band." },
        { h: "Paid gross", t: "Bank and building society interest and gilt interest are received **gross**, and dividends carry no tax credit, so the whole amount received is taxable income." }
      ],
      visual: {
        kind: "flow", title: "Stacking taxable income",
        steps: [
          { h: "Non-savings", t: "Taxed 20%, 40%, 45%" },
          { h: "Savings", t: "0% start, nil rate band, then 20%, 40%, 45%" },
          { h: "Dividends", t: "£500 at 0%, then 8.75%, 33.75%, 39.35%" },
          { h: "Bands", t: "Basic £37,700; higher to £125,140; 0% slices use them" }
        ]
      },
      terms: [
        { t: "Starting rate for savings", d: "A 0% rate on savings income that falls within the first £5,000 of taxable income." },
        { t: "Savings income nil rate band", d: "Savings income taxed at 0%: £1,000 for basic rate, £500 for higher rate and nil for additional rate taxpayers." },
        { t: "Dividend nil rate band", d: "The first £500 of dividend income, taxed at 0% for every taxpayer." },
        { t: "Non-savings income", d: "Income other than savings and dividends, such as employment, trading, pension and property income." }
      ],
      example: {
        scenario: "Ewa Kang has a pension of £16,000, bank interest of £4,000 and dividends of £3,060 in 2025/26.",
        steps: [
          "Non-savings: £16,000 - £12,570 = £3,430 taxable, at 20% = £686.",
          "Starting rate: £5,000 - £3,430 = £1,570 of savings at 0%.",
          "Taxable income £10,490 is in the basic rate band: savings nil rate band £1,000 at 0%.",
          "Remaining savings £4,000 - £1,570 - £1,000 = £1,430 at 20% = £286.",
          "Dividends: £500 at 0%; £2,560 at 8.75% = £224. Total tax = £686 + £286 + £224 = £1,196."
        ],
        answer: "Ewa's income tax liability is £1,196."
      },
      traps: [
        { wrong: "The starting rate is always available.", right: "Only if taxable non-savings income is below £5,000." },
        { wrong: "Income at 0% does not use the basic rate band.", right: "The nil rate bands and starting rate still use up the band." },
        { wrong: "Dividends do not decide the savings nil rate band.", right: "If dividends take income above £37,700, the taxpayer gets only £500." },
        { wrong: "An additional rate taxpayer has no dividend nil rate band.", right: "Every taxpayer has the £500 dividend nil rate band." }
      ],
      check: {
        q: "Which income is taxed last, at the top of taxable income?",
        options: ["Savings income", "Dividend income", "Property income"],
        answer: 1,
        why: "Non-savings income is taxed first, then savings, with dividends on top."
      }
    },
    b4f: {
      cap: "Tax-free investments",
      tldr: "ISA income and premium bond prizes are exempt; the accrued income scheme splits gilt interest between seller and buyer.",
      icon: "shield",
      points: [
        { h: "ISAs", t: "An **individual savings account** shelters cash or shares: interest and dividends inside it are **exempt** from income tax (and gains from CGT). Up to **£20,000** a tax year can be paid in, across all ISAs." },
        { h: "Use it or lose it", t: "Unused ISA allowance **cannot be carried forward** to a later year. The £20,000 limit can be split between cash and stocks and shares ISAs as the saver likes." },
        { h: "Other exempt income", t: "**Premium bond prizes** and interest on **NS&I savings certificates** are exempt. Bank and building society interest, gilt interest and dividends outside an ISA are taxable." },
        { h: "Gilts", t: "Government stocks (**gilts**) pay interest gross, usually twice a year; the interest is savings income. Gains on selling gilts are exempt from CGT." },
        { h: "Accrued income scheme", t: "When gilts or other securities are sold between interest dates, the interest that **built up while the seller held them** is taxed on the seller, as savings income, and the buyer is relieved for it." },
        { h: "Cum or ex", t: "**Cum interest**: the buyer gets the next payment; the seller is taxed on interest accrued to the sale. **Ex interest**: the seller gets it but is relieved for the part after the sale, which is taxed on the buyer." },
        { h: "Small holdings", t: "The scheme does not apply if the **nominal value** of the person's securities is **£5,000 or less** throughout the tax year and the year before." }
      ],
      visual: {
        kind: "compare", title: "Gilts sold between interest dates",
        cols: ["Seller", "Buyer"],
        rows: [
          { h: "Cum interest", cells: ["Taxed on interest to the sale", "Gets payment, relief for seller's part"] },
          { h: "Ex interest", cells: ["Gets payment, relief after sale", "Taxed on interest after the sale"] },
          { h: "Nominal £5,000 or less", cells: ["Taxed only on what is received", "Taxed only on what is received"] }
        ]
      },
      terms: [
        { t: "Individual savings account", d: "A savings or investment account whose income and gains are free of tax, with a limit of £20,000 paid in each tax year." },
        { t: "Gilts", d: "Stocks issued by the UK government that pay a fixed rate of interest on their nominal value." },
        { t: "Accrued income scheme", d: "Rules that tax the seller of interest-bearing securities on the interest built up to the date of sale." },
        { t: "Cum interest", d: "Sold with the right to the next interest payment, which goes to the buyer." },
        { t: "Ex interest", d: "Sold without the right to the next interest payment, which goes to the seller." }
      ],
      example: {
        scenario: "Florin Fujita holds £36,000 (nominal) of 5% gilts paying interest on 30 June and 31 December. He sells them cum interest on 31 August 2025. He also has bank interest of £700 and £300 of interest in a cash ISA.",
        steps: [
          "He receives the 30 June 2025 interest: £36,000 x 5% x 6/12 = £900.",
          "Sold cum interest, the buyer gets the December payment; Florin is taxed on interest from 1 July to 31 August: £36,000 x 5% x 2/12 = £300.",
          "Bank interest £700 is taxable; the ISA interest of £300 is exempt.",
          "Taxable savings income = £900 + £300 + £700 = £1,900."
        ],
        answer: "Florin's taxable savings income is £1,900; the buyer is relieved for the £300 accrued to Florin."
      },
      traps: [
        { wrong: "Unused ISA allowance carries forward.", right: "The £20,000 limit is for each tax year only." },
        { wrong: "Gilt interest is tax-free.", right: "Gilt interest is taxable savings income; it is gains on gilts that are exempt from CGT." },
        { wrong: "On a cum interest sale the seller is taxed on nothing more.", right: "The seller is taxed on the interest accrued to the sale date." },
        { wrong: "Every holding of gilts is caught.", right: "Not if nominal value is £5,000 or less in the year and the year before." }
      ],
      check: {
        q: "How much can an individual pay into ISAs in 2025/26?",
        options: ["£20,000 in total", "£20,000 per ISA", "£20,000 plus last year's unused amount"],
        answer: 0,
        why: "The overall ISA limit is £20,000 a tax year, across all ISAs, with no carry forward."
      }
    }
  },
  questions: [
    // b4a: property business profit and losses
    {
      id: "b4a-01", o: "b4a", type: "num", marks: 2, diff: 1,
      stem: "Wanjiru Kovalenko lets an unfurnished house for £1,100 a month throughout 2025/26 and uses the accruals basis. Her costs for the year are shown below. What is her property business profit for 2025/26? Give your answer to the nearest £.",
      table: { caption: "Wanjiru Kovalenko: costs of the letting, 2025/26", head: ["Cost", "£"], rows: [["Repairs to the boiler and gutters", "1,800"], ["Letting agent's fees", "1,320"], ["Buildings insurance", "560"], ["Building a rear extension", "12,000"]] },
      answer: { value: 9520, dp: 0, unit: "£" },
      steps: [
        "Rent = 12 x £1,100 = £13,200.",
        "Allowable costs = £1,800 + £1,320 + £560 = £3,680; the extension is capital and not deductible.",
        "Property business profit = £13,200 - £3,680 = £9,520."
      ],
      why: "Revenue costs incurred wholly and exclusively for the letting are deducted. An extension improves the property, so it is capital expenditure and gives no deduction from property income.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-02", o: "b4a", type: "mc", marks: 2, diff: 2,
      stem: "Gaurav Hussain uses the accruals basis. He let a flat from 6 July 2025 at £900 a month, payable monthly in advance. The tenant paid the rent due on 6 March 2026 late, on 20 April 2026. Gaurav's allowable expenses for 2025/26 were £1,450. What is his property business profit for 2025/26?",
      options: ["£6,650", "£5,750", "£9,350", "£8,100"],
      answer: 0,
      wrong: { 1: "This leaves out the March rent because it was paid after 5 April; under the accruals basis rent is taxed for the period it covers.", 2: "This taxes 12 months of rent, but the flat was let only from 6 July 2025: 9 months.", 3: "This is the rent with no deduction for the £1,450 of expenses." },
      why: "The accruals basis taxes the rent for the 9 months from 6 July 2025 to 5 April 2026, £8,100, whether or not it was paid by the year end. Profit = £8,100 - £1,450 = £6,650.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-03", o: "b4a", type: "num", marks: 2, diff: 2,
      stem: "Omar Janssens's property receipts are well below £150,000 and he has not elected out of the cash basis. In 2025/26 he received rents of £14,400, which include £1,200 paid in March 2026 for April 2026. He paid allowable expenses of £3,100 during 2025/26, including a £400 plumber's bill for work done in March 2025. What is his property business profit for 2025/26? Give your answer to the nearest £.",
      answer: { value: 11300, dp: 0, unit: "£" },
      steps: [
        "Under the cash basis, rent is taxed when received: £14,400, including the £1,200 received in advance.",
        "Expenses are deducted when paid: £3,100, including the £400 bill paid in 2025/26.",
        "Property business profit = £14,400 - £3,100 = £11,300."
      ],
      why: "The cash basis applies automatically to property receipts of £150,000 or less. Receipts are taxed and expenses deducted in the tax year the cash moves, whichever period they relate to.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-04", o: "b4a", type: "mc", marks: 2, diff: 2,
      stem: "Tomoko Mbatha lets a furnished flat. In 2025/26 she replaced its worn sofa with a larger, better one costing £1,600; a sofa like the old one would have cost £1,200. She sold the old sofa for £150. What deduction may Tomoko claim in 2025/26 for the sofa?",
      options: ["£1,450", "£1,600", "£1,200", "£1,050"],
      answer: 3,
      wrong: { 0: "This deducts the cost of the better sofa; the improvement part of £400 gives no relief.", 1: "This is the full cost, with no restriction for the improvement and no deduction of the £150 received.", 2: "This restricts the cost to like for like but forgets to deduct the £150 received for the old sofa." },
      why: "Replacement of domestic items relief gives the cost of a like-for-like replacement, £1,200, less the proceeds of the old item, £150: £1,050.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-05", o: "b4a", type: "mr", marks: 2, diff: 1,
      stem: "Darius Valdez lets a house he owns to tenants. Which TWO of the following costs are deductible in working out his property business profit?",
      options: [
        "Replacing broken roof tiles after a storm",
        "Building a conservatory at the back of the house",
        "Fees charged by the letting agent",
        "Furniture bought when he first let the house furnished",
        "Repaying part of the mortgage on the house"
      ],
      answer: [0, 2],
      wrong: { 1: "A conservatory is an improvement: capital expenditure, not deductible.", 3: "The first furnishing of a let house gets no relief; only replacements qualify.", 4: "Repaying the loan itself is capital and never deductible." },
      why: "A repair that restores the roof and the agent's fees are revenue costs incurred wholly and exclusively for the letting, so both are deducted.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-06", o: "b4a", type: "num", marks: 2, diff: 2,
      stem: "Hania Girard lets two houses. In 2025/26 house A made a profit of £8,200 and house B a loss of £1,500. She has a property business loss of £3,400 brought forward from 2024/25. What is her taxable property income for 2025/26? Give your answer to the nearest £.",
      answer: { value: 3300, dp: 0, unit: "£" },
      steps: [
        "Both houses are one property business: £8,200 - £1,500 = £6,700.",
        "Less the loss brought forward: £6,700 - £3,400 = £3,300."
      ],
      why: "All UK lettings are pooled into one property business, so the loss on house B is netted against house A. The brought forward loss is then set against the first available property profit.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-07", o: "b4a", type: "mc", marks: 2, diff: 1,
      stem: "Ravi Vidal's lettings made a loss of £6,000 in 2025/26. He also earns a salary of £40,000. How is the loss relieved?",
      options: [
        "Against his salary of 2025/26",
        "Against his salary of 2024/25, then 2025/26",
        "Against his later property business profits",
        "Against his capital gains of 2025/26"
      ],
      answer: 2,
      wrong: { 0: "A property business loss cannot be set against employment income.", 1: "There is no carry back of a property business loss.", 3: "Property losses are not set against capital gains." },
      why: "A property business loss is carried forward and set against the first later property business profits. It never reduces employment or other income.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-08", o: "b4a", type: "match", marks: 2, diff: 2,
      stem: "Carmen Igwe's property receipts are £24,000 a year and she has made no election. Are the following statements about her property business true or false?",
      rows: [
        "Rent she receives in advance in March 2026 for April 2026 is taxed in 2025/26.",
        "A repair bill relating to 2025/26 but paid in May 2026 is deducted in 2025/26.",
        "Her property business profit is taxed as savings income.",
        "She could elect to use the accruals basis instead."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "With receipts of £150,000 or less the cash basis applies: receipts are taxed when received and expenses deducted when paid. She may elect for the accruals basis. Property profit is non-savings income.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-09", o: "b4a", type: "num", marks: 2, diff: 3,
      stem: "Sanjay Odhiambo uses the accruals basis. He let house 1 for £750 a month all through 2025/26, but when its tenant left in March 2026 she owed £1,500 that Sanjay will never recover. He let house 2 from 6 October 2025 for £1,000 a month. Expenses were £2,100 for house 1 and £900 for house 2, plus £300 for advertising house 2 in September 2025. What is his property business profit for 2025/26? Give your answer to the nearest £.",
      answer: { value: 10200, dp: 0, unit: "£" },
      steps: [
        "House 1: rent 12 x £750 = £9,000, less irrecoverable rent £1,500 and expenses £2,100 = £5,400.",
        "House 2: rent 6 x £1,000 = £6,000 (6 October to 5 April), less £900 and the £300 of advertising = £4,800.",
        "Property business profit = £5,400 + £4,800 = £10,200."
      ],
      why: "Under the accruals basis, rent due is taxed but rent that proves irrecoverable is deducted. Both houses are one business, and advertising for a tenant is a revenue expense of the letting.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-10", o: "b4a", type: "mc", marks: 2, diff: 1,
      stem: "Consider these statements about an individual's UK property business. (1) Its profit is taxed as non-savings income. (2) The profits and losses of all the individual's UK lettings are pooled into a single business. Which of the statements are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: all UK lettings form one property business.", 1: "Statement 1 is also correct: property income is non-savings income.", 3: "Both statements are correct." },
      why: "An individual's UK lettings are one property business, so profits and losses on different properties are netted; the result is taxed as non-savings income.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-11", o: "b4a", type: "mc", marks: 2, diff: 2,
      stem: "Consuelo Arslan bought a flat in 2025 and let it furnished. Which of the following costs is NOT deductible from her rents?",
      options: [
        "Council tax she paid while the flat was let",
        "Insurance of the building and its contents",
        "Repainting the flat between tenants",
        "Furniture bought to furnish the flat for the first tenant"
      ],
      answer: 3,
      wrong: { 0: "Council tax paid by the landlord while the property is let is a deductible expense.", 1: "Insurance is a revenue cost incurred wholly for the letting.", 2: "Redecoration is a repair, a revenue cost of the letting." },
      why: "Replacement of domestic items relief covers only replacements. The first furnishing of a let property is capital, so it gives no deduction.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-12", o: "b4a", type: "num", marks: 2, diff: 2,
      stem: "Yetunde Achterberg lets a furnished house for £850 a month all through 2025/26 and uses the accruals basis. She pays the council tax and utilities, £1,900 for the year. She replaced the washing machine with a similar model for £480; the old one was scrapped for nothing. She also spent £700 on redecoration. What is her property business profit? Give your answer to the nearest £.",
      answer: { value: 7120, dp: 0, unit: "£" },
      steps: [
        "Rent = 12 x £850 = £10,200.",
        "Deduct council tax and utilities £1,900, the like-for-like washing machine £480 and redecoration £700: £3,080.",
        "Property business profit = £10,200 - £3,080 = £7,120."
      ],
      why: "Costs the landlord bears for the let house are deductible. The washing machine is a like-for-like replacement with no sale proceeds, so its full cost qualifies for replacement of domestic items relief.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-13", o: "b4a", type: "mc", marks: 2, diff: 2,
      stem: "Farah Park's receipts from her property business are £162,000 for 2025/26. On which basis is her property business profit worked out?",
      options: [
        "The accruals basis, as her receipts exceed £150,000",
        "The cash basis, as it is the default for property businesses",
        "Whichever basis she elects to use",
        "The cash basis, unless her receipts exceed £250,000"
      ],
      answer: 0,
      wrong: { 1: "The cash basis is the default only for receipts of £150,000 or less.", 2: "Above £150,000 there is no choice: the accruals basis must be used.", 3: "The limit for the cash basis for property is £150,000." },
      why: "The cash basis applies to a property business only where receipts are £150,000 or less. Farah's receipts are above the limit, so the accruals basis applies.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-14", o: "b4a", type: "mc", marks: 2, diff: 2,
      stem: "Xolani Romero let a house from 6 December 2025 at £2,400 a quarter, payable in advance on 6 December and 6 March. Both payments were made on time. His allowable expenses for 2025/26 were £500 and he has elected for the accruals basis. What is his property business profit for 2025/26?",
      options: ["£4,300", "£2,700", "£3,200", "£1,900"],
      answer: 1,
      wrong: { 0: "This taxes both payments received, £4,800, as the cash basis would; under the accruals basis only 4 months' rent is taxed.", 2: "This is the rent for the 4 months with no deduction for expenses.", 3: "This taxes only the first quarter's rent, £2,400, leaving out the month from 6 March to 5 April 2026." },
      why: "Under the accruals basis, rent is taxed for 6 December 2025 to 5 April 2026: 4 months x £800 = £3,200. Profit = £3,200 - £500 = £2,700.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-15", o: "b4a", type: "mc", marks: 2, diff: 3,
      stem: "Ayesha Kapoor has a property business loss of £5,000 brought forward. In 2025/26 her property business profit is £3,200 and her only other income is a salary of £11,000. How is the loss used?",
      options: [
        "£3,200 against the 2025/26 profit, with £1,800 carried forward",
        "£3,200 against the property profit and £1,800 against the salary",
        "None in 2025/26, as her income is covered by the personal allowance",
        "£3,200 in 2025/26 only if she makes a claim, otherwise all carried forward"
      ],
      answer: 0,
      wrong: { 1: "A property loss cannot be set against employment income.", 2: "The loss must be set against the first available property profit, even if the personal allowance is wasted.", 3: "No claim is needed and there is no choice: the loss is set off automatically as far as possible." },
      why: "A brought forward property loss is set against the first later property business profits as far as possible, with no option to hold it back. The unused £1,800 is carried forward.",
      rev: ['solve', 'fact']
    },
    // b4b: rent-a-room relief
    {
      id: "b4b-01", o: "b4b", type: "num", marks: 2, diff: 1,
      stem: "Viktoria Bergstrom lets a furnished room in her home to a lodger. Her gross receipts for 2025/26 are £9,600 and her expenses on the letting are £1,850. What is the lowest amount of property income she can be taxed on for 2025/26? Give your answer to the nearest £.",
      answer: { value: 2100, dp: 0, unit: "£" },
      steps: [
        "Gross receipts of £9,600 exceed the rent-a-room limit of £7,500, so the letting is not exempt.",
        "Normal basis: £9,600 - £1,850 = £7,750.",
        "Alternative basis: £9,600 - £7,500 = £2,100; this is the lower, so she elects for it."
      ],
      why: "Where gross receipts exceed £7,500, the taxpayer may choose between receipts less actual expenses and receipts less £7,500. Expenses are below £7,500, so the alternative basis is lower.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4b-02", o: "b4b", type: "mc", marks: 2, diff: 1,
      stem: "Leandro Zielinski lets a furnished room in his home to a student. Gross receipts for 2025/26 are £6,900 and his expenses are £2,400. He makes no election. What is his taxable property income from the letting?",
      options: ["Nil", "£4,500", "£6,900", "A loss of £600"],
      answer: 0,
      wrong: { 1: "This is the normal profit, but receipts below £7,500 are exempt.", 2: "Receipts are not taxed in full; they are within the rent-a-room limit.", 3: "There is no loss: the relief does not create one, and the normal profit is positive." },
      why: "Rent-a-room relief exempts gross receipts of £7,500 or less from furnished lettings in the taxpayer's own home, unless he elects out.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4b-03", o: "b4b", type: "num", marks: 2, diff: 2,
      stem: "Daniela Grasso lets two furnished rooms in her home. Gross receipts for 2025/26 are £11,200 and her expenses are £4,300. What is the lowest taxable property income she can have from the lettings? Give your answer to the nearest £.",
      answer: { value: 3700, dp: 0, unit: "£" },
      steps: [
        "Gross receipts of £11,200 are over £7,500.",
        "Normal basis: £11,200 - £4,300 = £6,900.",
        "Alternative basis: £11,200 - £7,500 = £3,700, the lower figure."
      ],
      why: "With receipts over the limit, she can elect for the alternative basis, gross receipts less £7,500, because her actual expenses are less than £7,500.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4b-04", o: "b4b", type: "mc", marks: 2, diff: 2,
      stem: "Mateo Dogan lets a furnished room in his home. Gross receipts are £8,400 for 2025/26 and expenses are £3,000. He wants the lowest taxable figure. How much property income is taxable?",
      options: ["£5,400", "Nil", "£900", "£8,400"],
      answer: 2,
      wrong: { 0: "This is the normal basis, which is higher than the alternative basis here.", 1: "Receipts exceed £7,500, so they are not fully exempt.", 3: "The receipts are not taxed in full: he may deduct expenses or the £7,500." },
      why: "Receipts exceed £7,500. Normal basis £8,400 - £3,000 = £5,400; alternative basis £8,400 - £7,500 = £900. He elects for the lower, £900.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4b-05", o: "b4b", type: "mc", marks: 2, diff: 3,
      stem: "Ngozi Iqbal lets a furnished room in her home. Gross receipts for 2025/26 are £5,500, but heavy repairs took her expenses to £6,800. What should she do to obtain the best tax result?",
      options: [
        "Nothing: the receipts are exempt and the loss is relieved automatically",
        "Elect for the alternative basis to give a loss of £2,000",
        "Elect out of rent-a-room relief, giving a loss of £1,300 to carry forward",
        "Claim the £1,300 loss against her other income of 2025/26"
      ],
      answer: 2,
      wrong: { 0: "When receipts are exempt, the expenses are ignored too, so no loss arises unless she elects out.", 1: "The alternative basis applies only to receipts above £7,500 and never gives a loss.", 3: "A property loss is carried forward against property profits; it cannot be set against other income." },
      why: "Exempt receipts take the expenses with them. Electing out of the relief taxes the letting on the normal basis, which gives a property loss of £1,300 to carry forward.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4b-06", o: "b4b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following lettings can qualify for rent-a-room relief?",
      options: [
        "A furnished room in the house where the owner lives, let to a student",
        "An unfurnished flat the owner lets in another town",
        "A furnished room in the owner's main home, let to a lodger who also pays for meals",
        "A furnished house the owner lets while she lives abroad",
        "A furnished cottage the owner lets to holidaymakers"
      ],
      answer: [0, 2],
      wrong: { 1: "The flat is not in the owner's own home and is unfurnished.", 3: "The owner does not live in the house while it is let, so it is not her residence.", 4: "The cottage is not the owner's main residence." },
      why: "The relief covers furnished accommodation in the taxpayer's own main residence. Charges for meals are part of the gross receipts but do not stop the relief.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4b-07", o: "b4b", type: "num", marks: 2, diff: 2,
      stem: "Taro Fontaine's lodger pays £150 a week for a furnished room in Taro's home and £30 a week for meals, for 52 weeks of 2025/26. Taro's expenses, including food, are £2,900. What is the lowest taxable property income Taro can have from the lodger? Give your answer to the nearest £.",
      answer: { value: 1860, dp: 0, unit: "£" },
      steps: [
        "Gross receipts = 52 x (£150 + £30) = £9,360.",
        "Normal basis: £9,360 - £2,900 = £6,460.",
        "Alternative basis: £9,360 - £7,500 = £1,860, the lower figure."
      ],
      why: "The rent-a-room limit is tested on gross receipts, including charges for meals. Receipts exceed £7,500, and the alternative basis gives the lower figure.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4b-08", o: "b4b", type: "mc", marks: 2, diff: 2,
      stem: "Efua Engel lets a furnished room in her home for £650 a month for the whole of 2025/26. Her expenses are £1,000. What is her lowest taxable property income from the letting?",
      options: ["Nil", "£6,800", "£300", "£7,800"],
      answer: 2,
      wrong: { 0: "Gross receipts of £7,800 exceed £7,500, so they are not exempt.", 1: "This is the normal basis, which is higher than the alternative basis.", 3: "This is the gross rent with no relief at all." },
      why: "Gross receipts are 12 x £650 = £7,800. Normal basis £6,800; alternative basis £7,800 - £7,500 = £300, the lower.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4b-09", o: "b4b", type: "match", marks: 2, diff: 2,
      stem: "Each of the following people lets a furnished room in their own home in 2025/26. Match each to the treatment that gives the lowest taxable income.",
      rows: [
        "Gross receipts £7,000, expenses £900",
        "Gross receipts £12,000, expenses £2,000",
        "Gross receipts £9,000, expenses £7,800"
      ],
      cols: ["Exempt", "Alternative basis", "Normal basis"],
      answer: [0, 1, 2],
      why: "£7,000 is within the £7,500 limit: exempt. £12,000 less £7,500 (£4,500) is below £12,000 less £2,000. £9,000 less £7,800 (£1,200) is below £9,000 less £7,500 (£1,500).",
      rev: ['solve', 'fact']
    },
    {
      id: "b4b-10", o: "b4b", type: "num", marks: 2, diff: 2,
      stem: "Joao Adeyemi lets a furnished room in his home. Gross receipts are £10,000 for 2025/26 and his expenses are £8,100. What is the lowest taxable property income he can have from the letting? Give your answer to the nearest £.",
      answer: { value: 1900, dp: 0, unit: "£" },
      steps: [
        "Gross receipts of £10,000 exceed £7,500.",
        "Normal basis: £10,000 - £8,100 = £1,900.",
        "Alternative basis: £10,000 - £7,500 = £2,500.",
        "The normal basis is lower: £1,900."
      ],
      why: "When actual expenses exceed £7,500, the normal basis gives the lower figure, so Joao does not elect for the alternative basis.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4b-11", o: "b4b", type: "mc", marks: 2, diff: 1,
      stem: "Consider these statements about rent-a-room relief. (1) The accommodation must be furnished. (2) The accommodation must be in the individual's main residence. Which of the statements are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: the relief is for lettings in the taxpayer's own home.", 1: "Statement 1 is also correct: the relief covers furnished accommodation.", 3: "Both are conditions of the relief." },
      why: "Rent-a-room relief applies to furnished accommodation let in the individual's own main residence.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4b-12", o: "b4b", type: "mc", marks: 2, diff: 2,
      stem: "Nadia Ozols's rent-a-room receipts for 2025/26 exceed £7,500 and she wants to be taxed on the alternative basis. By when must she make the election?",
      options: ["31 January 2027", "5 April 2026", "31 January 2028", "5 April 2029"],
      answer: 2,
      wrong: { 0: "31 January 2027 is the filing date for the 2025/26 online return, not the end of the election period.", 1: "The election may be made after the end of the tax year.", 3: "This is four years after the end of the tax year, a different time limit." },
      why: "An election for the alternative basis is made within 12 months of 31 January following the end of the tax year: for 2025/26, by 31 January 2028.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4b-13", o: "b4b", type: "num", marks: 2, diff: 2,
      stem: "Ayana Papadopoulos let a furnished room in her home to a lodger for 40 weeks of 2025/26 at £190 a week. Her expenses were £950. What is the lowest taxable property income she can have from the letting? Give your answer to the nearest £.",
      answer: { value: 100, dp: 0, unit: "£" },
      steps: [
        "Gross receipts = 40 x £190 = £7,600: just over £7,500.",
        "Normal basis: £7,600 - £950 = £6,650.",
        "Alternative basis: £7,600 - £7,500 = £100, the lower."
      ],
      why: "Receipts only slightly above the limit make the alternative basis very valuable: only the excess over £7,500 is taxed.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4b-14", o: "b4b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements about the alternative basis of rent-a-room relief is NOT correct?",
      options: [
        "The taxable amount is the gross receipts less £7,500",
        "Actual expenses of the letting are also deducted",
        "It is worth choosing when actual expenses are below £7,500",
        "The taxable amount is property income"
      ],
      answer: 1,
      wrong: { 0: "This is correct: gross receipts less the £7,500 limit.", 2: "This is correct: below £7,500 of expenses, the £7,500 gives the bigger deduction.", 3: "This is correct: the amount is taxed as property income." },
      why: "Under the alternative basis no actual expenses are deducted; the £7,500 takes their place.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4b-15", o: "b4b", type: "num", marks: 2, diff: 3,
      stem: "Ulf Andersen is a higher rate taxpayer with a salary of £70,000. He lets a furnished room in his home: gross receipts for 2025/26 are £13,000 and expenses £4,000. He chooses the treatment that gives the lowest tax. How much income tax is payable on the letting? Give your answer to the nearest £.",
      answer: { value: 2200, dp: 0, unit: "£" },
      steps: [
        "Normal basis: £13,000 - £4,000 = £9,000; alternative basis: £13,000 - £7,500 = £5,500.",
        "He elects for the alternative basis: £5,500 of property income.",
        "His salary already uses the basic rate band, so the £5,500 is taxed at 40%: £2,200."
      ],
      why: "Rent-a-room income is non-savings income taxed at the taxpayer's marginal rate. With a salary of £70,000, all of it falls in the higher rate band.",
      rev: ['solve', 'fact']
    },
    // b4c: premiums for short leases
    {
      id: "b4c-01", o: "b4c", type: "num", marks: 2, diff: 1,
      stem: "On 6 June 2025 Obinna Abbasi granted a 15-year lease of a shop for a premium of £40,000. How much of the premium is property income for 2025/26? Give your answer to the nearest £.",
      answer: { value: 28800, dp: 0, unit: "£" },
      steps: [
        "Part not taxed as income = £40,000 x 2% x (15 - 1) = £11,200.",
        "Property income = £40,000 - £11,200 = £28,800."
      ],
      why: "For a lease of 50 years or less, the premium less 2% of it for each complete year after the first is taxed as property income in the year the lease is granted.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4c-02", o: "b4c", type: "mc", marks: 2, diff: 2,
      stem: "Thandi Bautista granted a 21-year lease of a warehouse in 2025/26 for a premium of £60,000. How much of the premium is taxed as property income?",
      options: ["£24,000", "£34,800", "£60,000", "£36,000"],
      answer: 3,
      wrong: { 0: "This is the part that is not income: £60,000 x 2% x 20.", 1: "This takes 2% for all 21 years instead of for the 20 years after the first.", 2: "Only part of a premium for a short lease is income." },
      why: "Property income = £60,000 - (£60,000 x 2% x (21 - 1)) = £60,000 - £24,000 = £36,000, or 60% of the premium.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4c-03", o: "b4c", type: "num", marks: 2, diff: 1,
      stem: "Pradeep Novak granted a 40-year lease of an office in 2025/26 for a premium of £25,000. How much property income arises from the premium? Give your answer to the nearest £.",
      answer: { value: 5500, dp: 0, unit: "£" },
      steps: [
        "Part not taxed as income = £25,000 x 2% x (40 - 1) = £19,500.",
        "Property income = £25,000 - £19,500 = £5,500."
      ],
      why: "The longer the lease, the smaller the income part: 2% comes off for each year after the first, leaving 22% for a 40-year lease.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4c-04", o: "b4c", type: "mc", marks: 2, diff: 1,
      stem: "Katarzyna Tran granted a 55-year lease of a factory unit in 2025/26 for a premium of £80,000. How much of the premium is property income?",
      options: ["Nil", "£80,000", "£35,200", "£1,600"],
      answer: 0,
      wrong: { 1: "Only a premium for a lease of 50 years or less gives property income.", 2: "The formula for short leases does not apply to a 55-year lease.", 3: "There is no part of the premium taxed as income for a lease of over 50 years." },
      why: "A premium for a lease of more than 50 years is not property income; it is dealt with as a capital disposal.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4c-05", o: "b4c", type: "num", marks: 2, diff: 2,
      stem: "On 6 July 2025 Umar Yildiz granted a 10-year lease of a workshop for a premium of £18,000 and rent of £6,000 a year, payable monthly. He uses the accruals basis. His allowable expenses for 2025/26 were £1,100. What is his property business profit for 2025/26? Give your answer to the nearest £.",
      answer: { value: 18160, dp: 0, unit: "£" },
      steps: [
        "Premium taxed = £18,000 - (£18,000 x 2% x 9) = £18,000 - £3,240 = £14,760.",
        "Rent for 6 July 2025 to 5 April 2026 = £6,000 x 9/12 = £4,500.",
        "Profit = £14,760 + £4,500 - £1,100 = £18,160."
      ],
      why: "The income part of a premium is added to the rents of the property business for the year the lease is granted, and the business's expenses are deducted from the total.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4c-06", o: "b4c", type: "mc", marks: 2, diff: 2,
      stem: "Xin Tesfaye granted a 2-year lease of a lock-up garage in 2025/26 for a premium of £10,000. How much of the premium is property income?",
      options: ["£9,600", "£10,000", "£200", "£9,800"],
      answer: 3,
      wrong: { 0: "This takes 2% for both years instead of for the one year after the first.", 1: "Only a 1-year lease has the whole premium taxed as income.", 2: "This is the part that is not income." },
      why: "Property income = £10,000 - (£10,000 x 2% x (2 - 1)) = £10,000 - £200 = £9,800.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4c-07", o: "b4c", type: "mc", marks: 2, diff: 2,
      stem: "On 6 January 2026 Pavel Nikolaidis granted a 20-year lease for a premium. When is the income part of the premium taxed?",
      options: [
        "Spread evenly over the 20 years of the lease",
        "In 2026/27, the first full tax year of the lease",
        "In full in 2025/26, the tax year the lease is granted",
        "Only when the lease comes to an end"
      ],
      answer: 2,
      wrong: { 0: "The income part is not spread over the life of the lease.", 1: "It is taxed in the tax year of grant, which is 2025/26.", 3: "Tax arises when the lease is granted, not when it ends." },
      why: "The income part of a premium for a short lease is treated as rent received when the lease is granted, all in that tax year.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4c-08", o: "b4c", type: "num", marks: 2, diff: 1,
      stem: "Yara Ulloa granted a 26-year lease of a shop in 2025/26 for a premium of £30,000. How much of the premium is property income? Give your answer to the nearest £.",
      answer: { value: 15000, dp: 0, unit: "£" },
      steps: [
        "Part not taxed as income = £30,000 x 2% x 25 = £15,000.",
        "Property income = £30,000 - £15,000 = £15,000."
      ],
      why: "For a 26-year lease, 2% x 25 = 50% of the premium is capital and 50% is property income.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4c-09", o: "b4c", type: "match", marks: 2, diff: 2,
      stem: "Nilufar Andrade grants four leases in 2025/26, each for a premium. Match each lease to the percentage of its premium that is property income.",
      rows: ["A 1-year lease", "An 11-year lease", "A 31-year lease", "A 51-year lease"],
      cols: ["100%", "80%", "40%", "0%"],
      answer: [0, 1, 2, 3],
      why: "Income part = 100% - 2% x (n - 1): 1 year 100%, 11 years 80%, 31 years 40%. A lease of over 50 years gives no property income.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4c-10", o: "b4c", type: "mc", marks: 2, diff: 2,
      stem: "Hideo Ekwueme receives a premium of £50,000 for granting a 30-year lease. How is the part of the premium that is NOT property income treated?",
      options: [
        "It is exempt from tax altogether",
        "It is a part disposal of the property for capital gains tax",
        "It is taxed as property income over the next 30 years",
        "It is taxed as savings income"
      ],
      answer: 1,
      wrong: { 0: "It is not exempt; it is a capital receipt.", 2: "It is not income at all, and the income part is not spread.", 3: "A premium is not savings income." },
      why: "Only the income part is property income. The rest, 2% x (n - 1) of the premium, is a capital receipt, a part disposal for capital gains tax.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4c-11", o: "b4c", type: "num", marks: 2, diff: 3,
      stem: "On 6 October 2025 Priya Koh granted a 12-year lease of an office for a premium of £50,000 and rent of £4,800 a year, payable quarterly in advance. She uses the accruals basis and paid £700 for repairs to the office in 2025/26. What is her property business profit for 2025/26? Give your answer to the nearest £.",
      answer: { value: 40700, dp: 0, unit: "£" },
      steps: [
        "Premium taxed = £50,000 - (£50,000 x 2% x 11) = £50,000 - £11,000 = £39,000.",
        "Rent for 6 October 2025 to 5 April 2026 = £4,800 x 6/12 = £2,400.",
        "Profit = £39,000 + £2,400 - £700 = £40,700."
      ],
      why: "The income part of the premium and the rent for the months let are both property income of 2025/26; the repairs are deducted.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4c-12", o: "b4c", type: "mc", marks: 2, diff: 2,
      stem: "Sven Popescu granted a 25-year lease in 2025/26 for a premium of £45,000. How much of the premium is property income?",
      options: ["£23,400", "£22,500", "£21,600", "£45,000"],
      answer: 0,
      wrong: { 1: "This takes 2% for all 25 years, not the 24 after the first.", 2: "This is the part that is not income, 48% of the premium.", 3: "Only part of a short lease premium is income." },
      why: "Property income = £45,000 - (£45,000 x 2% x 24) = £45,000 - £21,600 = £23,400, or 52% of the premium.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4c-13", o: "b4c", type: "num", marks: 2, diff: 2,
      stem: "Halima Quispe has a salary of £70,000, which uses up her basic rate band, and no other income. In 2025/26 she granted a 6-year lease of a garage for a premium of £20,000; she has no other property income or expenses. How much income tax arises on the premium? Give your answer to the nearest £.",
      answer: { value: 7200, dp: 0, unit: "£" },
      steps: [
        "Property income = £20,000 - (£20,000 x 2% x 5) = £18,000.",
        "Taxed at 40%: £18,000 x 40% = £7,200."
      ],
      why: "The income part is non-savings income taxed at the landlord's marginal rate. Her salary uses the basic rate band and her total income of £88,000 stays below £100,000, so all of it is taxed at 40%.",
      rev: ['solve', 'fact']
    },
    // b4d: finance costs on residential lettings
    {
      id: "b4d-01", o: "b4d", type: "num", marks: 2, diff: 1,
      stem: "Mirela Esposito lets a house to tenants. In 2025/26 rents were £18,000, allowable expenses other than finance costs £3,200 and mortgage interest on the house £6,500. What is her property business profit for 2025/26? Give your answer to the nearest £.",
      answer: { value: 14800, dp: 0, unit: "£" },
      steps: [
        "Mortgage interest on a residential letting is not deducted.",
        "Property business profit = £18,000 - £3,200 = £14,800."
      ],
      why: "For individuals letting residential property, finance costs are not deducted in working out profit; they give a 20% tax reducer instead (here 20% x £6,500 = £1,300).",
      rev: ['solve', 'fact']
    },
    {
      id: "b4d-02", o: "b4d", type: "num", marks: 2, diff: 1,
      stem: "Rodrigo Jaramillo lets a flat. In 2025/26 rents were £12,000, other allowable expenses £2,500 and interest on the loan used to buy the flat £4,200. His only other income is a salary of £30,000. What tax reducer does the interest give him for 2025/26? Give your answer to the nearest £.",
      answer: { value: 840, dp: 0, unit: "£" },
      steps: [
        "Property business profit = £12,000 - £2,500 = £9,500.",
        "Tax reducer = 20% x £4,200 = £840."
      ],
      why: "Finance costs on residential lettings are not deducted from the property profit; they give relief as a basic rate tax reducer of 20% of the finance costs.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4d-03", o: "b4d", type: "mc", marks: 2, diff: 2,
      stem: "Zehra Wong lets a furnished flat. In 2025/26 rents were £14,000 and other allowable expenses £2,600. She also paid mortgage interest of £3,900 and a fee of £250 for arranging the mortgage. What tax reducer is she given for 2025/26?",
      options: ["£780", "£830", "£1,660", "£2,280"],
      answer: 1,
      wrong: { 0: "This leaves out the arrangement fee, which is a finance cost too.", 2: "This gives relief at 40%; the reducer is always at 20%.", 3: "This is 20% of the property profit, not of the finance costs." },
      why: "Mortgage interest and the arrangement fee are both finance costs of a residential letting. Reducer = 20% x (£3,900 + £250) = 20% x £4,150 = £830.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4d-04", o: "b4d", type: "mc", marks: 2, diff: 2,
      stem: "Bilal Ito lets a shop to a retailer. In 2025/26 rents were £15,000, interest on the loan to buy the shop £5,000 and other allowable expenses £1,000. What is his property business profit?",
      options: ["£9,000", "£14,000", "£13,000", "£10,000"],
      answer: 0,
      wrong: { 1: "This treats the shop as residential, adding back the interest; commercial lettings deduct interest in full.", 2: "This deducts 20% of the interest as if it were a tax reducer.", 3: "This deducts the interest but leaves out the other expenses." },
      why: "The restriction on finance costs applies only to residential lettings. Interest on a commercial property is deducted in full: £15,000 - £5,000 - £1,000 = £9,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4d-05", o: "b4d", type: "mr", marks: 2, diff: 2,
      stem: "Monica Ong lets houses to tenants and also lets a shop. Which TWO of the following costs are NOT deducted in working out her property business profit, but give her relief as a tax reducer instead?",
      options: [
        "Interest on the mortgage of a let house",
        "The fee for arranging the mortgage on a let house",
        "Interest on the loan used to buy the shop",
        "Letting agent's fees for the houses",
        "Repayments of the capital of the house mortgage"
      ],
      answer: [0, 1],
      wrong: { 2: "The shop is commercial: its interest is deducted in full from rents.", 3: "Agent's fees are ordinary expenses deducted in full.", 4: "Capital repayments are not deductible and give no reducer." },
      why: "Finance costs of residential lettings, including mortgage interest and arrangement fees, are not deducted from profit; they give a basic rate tax reducer.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4d-06", o: "b4d", type: "num", marks: 2, diff: 2,
      stem: "Zuberi Okada has a salary of £180,000, so all his other income is taxed at the additional rate. He lets a house: in 2025/26 his property business profit is £10,000, and he paid mortgage interest of £3,000 on the house. How much more income tax does he pay for 2025/26 than he would if the interest were deductible from his property profit? Give your answer to the nearest £.",
      answer: { value: 750, dp: 0, unit: "£" },
      steps: [
        "If deductible, the interest would save tax at 45%: £3,000 x 45% = £1,350.",
        "The tax reducer saves 20%: £3,000 x 20% = £600.",
        "Extra tax = £1,350 - £600 = £750."
      ],
      why: "Finance costs of a residential letting give relief only at 20% through the tax reducer, so an additional rate taxpayer loses relief at 45% - 20% = 25% of the costs.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4d-07", o: "b4d", type: "mc", marks: 2, diff: 2,
      stem: "Hira Xu, a higher rate taxpayer, pays £8,000 of mortgage interest on a let house, and her property profit is well above that. What is the effect on her of the restriction on finance costs, compared with deducting the interest?",
      options: [
        "None: she gets relief at 40% either way",
        "She gets relief at 20% instead of 40%, costing her £1,600",
        "She gets no relief at all for the interest",
        "She gets relief at 20% instead of 40%, costing her £3,200"
      ],
      answer: 1,
      wrong: { 0: "The reducer is always at 20%, not her marginal rate.", 2: "She still gets 20% relief through the tax reducer.", 3: "This is 40% of the interest, her whole relief under deduction, not the relief she loses." },
      why: "Deducting £8,000 would have saved £3,200 at 40%; the reducer saves £1,600 at 20%. She loses £1,600 of relief.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4d-08", o: "b4d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. (1) The restriction on finance costs applies to a company that lets residential property. (2) The restriction applies to an individual who lets a furnished house. Which of the statements are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: companies deduct their finance costs in full, and statement 2 is right.", 2: "Statement 1 is wrong: the restriction does not apply to companies.", 3: "Statement 2 is correct: individuals letting houses, furnished or not, are restricted." },
      why: "The restriction applies to individuals letting residential property, furnished or unfurnished. Companies are outside it.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4d-09", o: "b4d", type: "num", marks: 2, diff: 3,
      stem: "Nasir Kato has a salary of £30,000. He lets a house: in 2025/26 rents were £9,600 and other allowable expenses £1,800. He paid mortgage interest of £4,000 on the house and interest of £600 on a loan to buy furniture for it. He has no other income. What is his income tax liability for 2025/26? Give your answer to the nearest £.",
      answer: { value: 4126, dp: 0, unit: "£" },
      steps: [
        "Property profit = £9,600 - £1,800 = £7,800 (no interest deducted).",
        "Taxable income = £30,000 + £7,800 - £12,570 = £25,230.",
        "Tax: £25,230 x 20% = £5,046.",
        "Tax reducer = 20% x (£4,000 + £600) = £920. Liability = £5,046 - £920 = £4,126."
      ],
      why: "Interest on a loan to buy furniture for a let house is a finance cost like the mortgage interest: neither is deducted from the profit, and both give the 20% tax reducer.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4d-10", o: "b4d", type: "match", marks: 2, diff: 2,
      stem: "Emilia Visser lets two houses and pays mortgage interest on both. Are the following statements true or false?",
      rows: [
        "The interest is deducted when working out her property business profit.",
        "The relief she is given for the interest in 2025/26 is 20% of the interest, whatever her marginal rate.",
        "The relief is given by deducting the interest from her total income.",
        "If she were a basic rate taxpayer, the restriction would cost her little or nothing."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 1, 0],
      why: "Interest on residential lettings is not deducted from the property profit or from total income; it gives a tax reducer of 20% of the interest, cut from her income tax. A basic rate taxpayer gets 20% relief either way.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4d-11", o: "b4d", type: "mc", marks: 2, diff: 2,
      stem: "Giorgos Nowak lets a house and a shop. In 2025/26 total rents were £20,000 and other allowable expenses £4,000. Interest was £3,000 on the house mortgage and £2,000 on the shop loan. What is his property business profit?",
      options: ["£11,000", "£16,000", "£14,000", "£13,400"],
      answer: 2,
      wrong: { 0: "This deducts the house interest too; it gives a tax reducer instead.", 1: "This adds back the shop interest, which is deductible as the shop is commercial.", 3: "This deducts 20% of the house interest, mixing the reducer into the profit." },
      why: "Shop interest is deductible; house interest is not. Profit = £20,000 - £4,000 - £2,000 = £14,000, with a tax reducer of 20% x £3,000 = £600.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4d-12", o: "b4d", type: "num", marks: 2, diff: 2,
      stem: "Selin Dahl lets two houses. In 2025/26 rents were £24,000, other allowable expenses £5,400 and mortgage interest £9,800. Her only other income is a salary of £35,000. What tax reducer is she given for 2025/26? Give your answer to the nearest £.",
      answer: { value: 1960, dp: 0, unit: "£" },
      steps: [
        "Property business profit = £24,000 - £5,400 = £18,600.",
        "Tax reducer = 20% x £9,800 = £1,960."
      ],
      why: "The mortgage interest is not deducted from the property profit; instead it gives a tax reducer of 20% of the interest.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4d-13", o: "b4d", type: "mc", marks: 2, diff: 1,
      stem: "Under the restriction on finance costs for residential lettings, at what rate is relief given for the costs?",
      options: ["The taxpayer's highest rate", "8.75%", "40%", "20%"],
      answer: 3,
      wrong: { 0: "Relief is not given at the marginal rate; that is the point of the restriction.", 1: "8.75% is the basic rate for dividends, nothing to do with finance costs.", 2: "40% is the higher rate, the relief lost by the restriction." },
      why: "The relief is a basic rate tax reducer of 20% of the finance costs, whatever the taxpayer's marginal rate.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4d-14", o: "b4d", type: "mc", marks: 2, diff: 2,
      stem: "Lorenzo Tamm lets a house. In 2025/26 he paid his lender £5,200 on the house mortgage, of which £3,800 was interest and £1,400 a repayment of capital. He also paid £300 of interest on a loan to buy furniture for the house. What tax reducer is he given for 2025/26?",
      options: ["£820", "£760", "£1,100", "£1,040"],
      answer: 0,
      wrong: { 1: "This leaves out the interest on the furniture loan, which is a finance cost too.", 2: "This includes the capital repayment, which gives no relief at all.", 3: "This takes 20% of everything paid on the mortgage, capital included, and leaves out the furniture loan." },
      why: "Finance costs are the interest on the mortgage and on the furniture loan, £3,800 + £300 = £4,100. Capital repayments are not finance costs. Reducer = 20% x £4,100 = £820.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4d-15", o: "b4d", type: "num", marks: 2, diff: 3,
      stem: "Fatima Goh has a salary of £60,000. She lets a house: in 2025/26 rents were £15,000, other allowable expenses £2,000 and mortgage interest £5,000. She has no other income. What is her income tax liability for 2025/26? Give your answer to the nearest £.",
      answer: { value: 15632, dp: 0, unit: "£" },
      steps: [
        "Property profit = £15,000 - £2,000 = £13,000 (interest not deducted).",
        "Taxable income = £60,000 + £13,000 - £12,570 = £60,430.",
        "Tax: £37,700 x 20% = £7,540; £22,730 x 40% = £9,092; total £16,632.",
        "Less tax reducer 20% x £5,000 = £1,000. Liability = £15,632."
      ],
      why: "The property profit is taxed in full as non-savings income at her marginal rates; the interest is relieved only as a 20% reducer deducted from the tax.",
      rev: ['solve', 'fact']
    },
    // b4e: tax on savings and dividend income
    {
      id: "b4e-01", o: "b4e", type: "num", marks: 2, diff: 2,
      stem: "Magda Liu has a salary of £14,000 and bank interest of £6,000 in 2025/26. What is her income tax liability? Give your answer to the nearest £.",
      answer: { value: 572, dp: 0, unit: "£" },
      steps: [
        "Taxable non-savings income = £14,000 - £12,570 = £1,430, at 20% = £286.",
        "Starting rate: £5,000 - £1,430 = £3,570 of savings at 0%.",
        "Savings nil rate band (basic rate taxpayer): £1,000 at 0%.",
        "Remaining savings £6,000 - £3,570 - £1,000 = £1,430 at 20% = £286. Total £572."
      ],
      why: "Savings in the first £5,000 of taxable income are taxed at 0%, after taxable non-savings income; then a basic rate taxpayer has a £1,000 savings nil rate band.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4e-02", o: "b4e", type: "mc", marks: 2, diff: 2,
      stem: "Nils Ghosh has a salary of £60,000 and bank interest of £2,400 in 2025/26. How much income tax is charged on his interest?",
      options: ["£760", "£560", "£960", "£380"],
      answer: 0,
      wrong: { 1: "This gives a £1,000 savings nil rate band, but he is a higher rate taxpayer with only £500.", 2: "This gives no savings nil rate band at all.", 3: "This taxes the interest at 20%, but his salary has used the basic rate band." },
      why: "As a higher rate taxpayer, Nils has a £500 savings nil rate band; the other £1,900 is taxed at 40% = £760.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4e-03", o: "b4e", type: "num", marks: 2, diff: 2,
      stem: "Nikos Jung has a salary of £40,000 and dividends of £6,100 in 2025/26. How much income tax is charged on his dividends? Give your answer to the nearest £.",
      answer: { value: 490, dp: 0, unit: "£" },
      steps: [
        "Taxable non-savings income = £40,000 - £12,570 = £27,430.",
        "Taxable income = £27,430 + £6,100 = £33,530, all in the basic rate band.",
        "Dividends: £500 at 0%; £5,600 at 8.75% = £490."
      ],
      why: "The first £500 of dividends is taxed at 0%; the rest within the basic rate band at the dividend basic rate of 8.75%.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4e-04", o: "b4e", type: "mc", marks: 2, diff: 2,
      stem: "Jia Nilsson has a salary of £180,000 and bank interest of £3,000 in 2025/26. How much income tax is charged on her interest?",
      options: ["£1,125", "£900", "£1,350", "£1,200"],
      answer: 2,
      wrong: { 0: "This gives a £500 savings nil rate band, but additional rate taxpayers have none.", 1: "This gives a £1,000 nil rate band, which is for basic rate taxpayers.", 3: "This taxes the interest at 40%, but her income is above £125,140." },
      why: "Jia's taxable income is over £125,140, so she is an additional rate taxpayer with no savings nil rate band: £3,000 x 45% = £1,350.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4e-05", o: "b4e", type: "num", marks: 2, diff: 3,
      stem: "Zara Campos has pension income of £10,000 and bank interest of £9,000 in 2025/26. What is her income tax liability? Give your answer to the nearest £.",
      answer: { value: 86, dp: 0, unit: "£" },
      steps: [
        "The personal allowance of £12,570 covers the pension of £10,000 and £2,570 of the interest.",
        "Taxable savings = £9,000 - £2,570 = £6,430; taxable non-savings income is nil.",
        "Starting rate: £5,000 at 0%; savings nil rate band £1,000 at 0%.",
        "Remaining £430 at 20% = £86."
      ],
      why: "With no taxable non-savings income, the full £5,000 starting rate band is available for savings, and then the £1,000 nil rate band of a basic rate taxpayer.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4e-06", o: "b4e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about 2025/26 are correct?",
      options: [
        "Savings income in the first £5,000 of taxable income can be taxed at 0%",
        "The starting rate for savings applies whatever a person's non-savings income",
        "An additional rate taxpayer has no savings income nil rate band",
        "Income taxed in a nil rate band does not use up the basic rate band",
        "A higher rate taxpayer has a savings income nil rate band of £1,000"
      ],
      answer: [0, 2],
      wrong: { 1: "The starting rate covers only savings within the first £5,000 of taxable income, so taxable non-savings income of £5,000 or more removes it.", 3: "Income in a nil rate band is still taxable income and uses up the band.", 4: "A higher rate taxpayer's savings nil rate band is £500." },
      why: "Savings within the first £5,000 of taxable income can use the 0% starting rate, and the savings nil rate band is £1,000, £500 or nil depending on the taxpayer's highest rate band.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4e-07", o: "b4e", type: "num", marks: 2, diff: 3,
      stem: "Cosmin Larsen has a salary of £48,170 and dividends of £10,100 in 2025/26. How much income tax is charged on his dividends? Give your answer to the nearest £.",
      answer: { value: 2840, dp: 0, unit: "£" },
      steps: [
        "Taxable non-savings income = £48,170 - £12,570 = £35,600, leaving £2,100 of the basic rate band.",
        "Dividend nil rate band: £500 at 0%, using £500 of the band.",
        "£1,600 at 8.75% = £140.",
        "Remaining £10,100 - £500 - £1,600 = £8,000 at 33.75% = £2,700. Total £2,840."
      ],
      why: "The dividend nil rate band uses up part of the basic rate band, so less of the dividends falls at 8.75% and more at 33.75%.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4e-08", o: "b4e", type: "mc", marks: 2, diff: 1,
      stem: "In which order are the types of income taxed in an income tax computation, starting with the lowest slice of taxable income?",
      options: [
        "Savings, dividends, non-savings",
        "Non-savings, dividends, savings",
        "Dividends, savings, non-savings",
        "Non-savings, savings, dividends"
      ],
      answer: 3,
      wrong: { 0: "Non-savings income comes first, not savings.", 1: "Dividends are the top slice, after savings.", 2: "Dividends are taxed last, not first." },
      why: "Non-savings income is taxed first, then savings income, then dividend income as the top slice.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4e-09", o: "b4e", type: "num", marks: 2, diff: 2,
      stem: "Lina Moreau has a salary of £30,000, bank interest of £3,000 and dividends of £4,500 in 2025/26. What is her income tax liability? Give your answer to the nearest £.",
      answer: { value: 4236, dp: 0, unit: "£" },
      steps: [
        "Taxable non-savings income = £30,000 - £12,570 = £17,430, at 20% = £3,486.",
        "No starting rate (taxable non-savings income over £5,000). Taxable income £24,930: basic rate taxpayer.",
        "Savings: £1,000 at 0%; £2,000 at 20% = £400.",
        "Dividends: £500 at 0%; £4,000 at 8.75% = £350. Total £3,486 + £400 + £350 = £4,236."
      ],
      why: "Each type of income is taxed in order with its own rates; as a basic rate taxpayer Lina has a £1,000 savings nil rate band and the £500 dividend nil rate band.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4e-10", o: "b4e", type: "mc", marks: 2, diff: 3,
      stem: "Jonas Zaman has a salary of £36,000, bank interest of £1,000 and dividends of £15,000 in 2025/26. How much income tax is charged on the interest?",
      options: ["£100", "Nil", "£200", "£400"],
      answer: 0,
      wrong: { 1: "This gives the £1,000 nil rate band, but the dividends take his taxable income over £37,700, so he is a higher rate taxpayer.", 2: "This gives no savings nil rate band.", 3: "This taxes the interest at 40%, but the interest itself falls in the basic rate band." },
      why: "Taxable income is £39,430, above £37,700, so Jonas is a higher rate taxpayer with a £500 nil rate band. The interest falls in the basic rate band: £500 at 0%, £500 at 20% = £100.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4e-11", o: "b4e", type: "match", marks: 2, diff: 1,
      stem: "Camila Karam received the following income in 2025/26. Match each item to the type of income it is taxed as.",
      rows: ["Interest on a bank deposit account", "A dividend from a UK company", "Interest on government stocks (gilts)", "Rent from a let flat"],
      cols: ["Non-savings", "Savings", "Dividend"],
      answer: [1, 2, 1, 0],
      why: "Bank interest and gilt interest are savings income; company dividends are dividend income; property income is non-savings income.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4e-12", o: "b4e", type: "num", marks: 2, diff: 3,
      stem: "Yuto Ferrer has a salary of £70,000, bank interest of £1,800 and dividends of £3,700 in 2025/26. What is his income tax liability? Give your answer to the nearest £.",
      answer: { value: 17032, dp: 0, unit: "£" },
      steps: [
        "Taxable non-savings income = £70,000 - £12,570 = £57,430: £37,700 x 20% = £7,540; £19,730 x 40% = £7,892.",
        "Savings (higher rate taxpayer): £500 at 0%; £1,300 at 40% = £520.",
        "Dividends: £500 at 0%; £3,200 at 33.75% = £1,080.",
        "Total = £7,540 + £7,892 + £520 + £1,080 = £17,032."
      ],
      why: "His salary uses the basic rate band, so savings above the £500 nil rate band are taxed at 40% and dividends above £500 at 33.75%.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4e-13", o: "b4e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements about savings and dividend income in 2025/26 is NOT correct?",
      options: [
        "Bank interest is received without deduction of tax",
        "Dividends carry a tax credit that is deducted from the tax liability",
        "Gilt interest is received gross",
        "Income in the savings nil rate band counts as taxable income"
      ],
      answer: 1,
      wrong: { 0: "This is correct: banks pay interest gross.", 2: "This is correct: gilt interest is paid gross.", 3: "This is correct: nil rate band income is taxable income taxed at 0%." },
      why: "Dividends carry no tax credit; the amount received is the taxable dividend income, and there is nothing to deduct from the liability.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4e-14", o: "b4e", type: "mc", marks: 2, diff: 3,
      stem: "Shirin Aguirre has a salary of £49,050 and dividends of £2,020 in 2025/26. How much income tax is charged on her dividends?",
      options: ["£208", "£377", "£133", "£333"],
      answer: 3,
      wrong: { 0: "This lets the dividend nil rate band sit outside the basic rate band, so too much is taxed at 8.75%.", 1: "This gives no dividend nil rate band.", 2: "This taxes all the dividends above £500 at 8.75%, ignoring the higher rate." },
      why: "Taxable salary £36,480 leaves £1,220 of the basic rate band. £500 at 0% uses part of it; £720 at 8.75% = £63; £800 at 33.75% = £270. Total £333.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4e-15", o: "b4e", type: "mc", marks: 2, diff: 1,
      stem: "The dividend nil rate band for 2025/26 is ________. Which words correctly complete this sentence?",
      options: [
        "£500 for every taxpayer",
        "£1,000 for basic rate taxpayers and £500 for higher rate taxpayers",
        "£500 for basic and higher rate taxpayers only",
        "£5,000 for every taxpayer"
      ],
      answer: 0,
      wrong: { 1: "These are the savings nil rate bands, not the dividend nil rate band.", 2: "Additional rate taxpayers also have the £500 dividend nil rate band.", 3: "£5,000 is the starting rate band for savings." },
      why: "Every individual has a £500 dividend nil rate band, whatever their rate of tax.",
      rev: ['solve', 'fact']
    },
    // b4f: tax-free investments and the accrued income scheme
    {
      id: "b4f-01", o: "b4f", type: "mc", marks: 2, diff: 1,
      stem: "In May 2025 Nanami Morel paid £12,000 into a cash ISA. What is the most she can pay into a stocks and shares ISA in the rest of 2025/26?",
      options: ["£8,000", "£20,000", "£12,000", "Nil"],
      answer: 0,
      wrong: { 1: "The £20,000 is the overall limit for all ISAs, not for each.", 2: "This is what she has already paid in, not what is left.", 3: "She may hold more than one kind of ISA in the same tax year within the overall limit." },
      why: "The ISA limit is £20,000 a tax year across all ISAs. She has used £12,000, so £8,000 remains.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4f-02", o: "b4f", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following receipts are exempt from income tax?",
      options: [
        "Interest on a cash ISA",
        "Interest on a bank deposit account",
        "A premium bond prize",
        "A dividend on shares held outside an ISA",
        "Interest on gilts"
      ],
      answer: [0, 2],
      wrong: { 1: "Bank interest is taxable savings income.", 3: "Dividends outside an ISA are taxable dividend income.", 4: "Gilt interest is taxable savings income." },
      why: "Income within an ISA is exempt, and premium bond prizes are exempt. Other interest and dividends are taxable.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4f-03", o: "b4f", type: "num", marks: 2, diff: 2,
      stem: "Wiremu Leon received the investment income below in 2025/26. What is the total of his savings income that is taxable, before any starting rate or savings nil rate band is applied? Give your answer to the nearest £.",
      table: { caption: "Wiremu Leon: investment income, 2025/26", head: ["Source", "£"], rows: [["Bank deposit interest", "1,800"], ["Interest on a cash ISA", "600"], ["Interest on NS&I savings certificates", "250"], ["Premium bond prize", "100"], ["Interest on gilts", "900"]] },
      answer: { value: 2700, dp: 0, unit: "£" },
      steps: [
        "Exempt: ISA interest £600, savings certificate interest £250 and the premium bond prize £100.",
        "Taxable savings income = £1,800 + £900 = £2,700."
      ],
      why: "ISA income, NS&I savings certificate interest and premium bond prizes are exempt. Bank and gilt interest are taxable savings income.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4f-04", o: "b4f", type: "mc", marks: 2, diff: 3,
      stem: "Dagny Vogel held £30,000 (nominal) of 4% gilts, with interest paid on 30 June and 31 December. She received the interest on 30 June 2025 and sold the gilts cum interest on 31 October 2025. How much savings income from the gilts is taxed on her in 2025/26?",
      options: ["£600", "£1,000", "£1,200", "£400"],
      answer: 1,
      wrong: { 0: "This ignores the accrued income scheme, which taxes her on the interest built up to the sale.", 2: "This taxes a full year of interest, but she sold the gilts on 31 October.", 3: "This is only the accrued interest, leaving out the £600 she received in June." },
      why: "She receives £30,000 x 4% x 6/12 = £600 in June. On the cum interest sale she is taxed on interest accrued from 1 July to 31 October: £30,000 x 4% x 4/12 = £400. Total £1,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4f-05", o: "b4f", type: "mc", marks: 2, diff: 3,
      stem: "Carlos Bondarenko held £24,000 (nominal) of 5% gilts, with interest paid on 30 June and 31 December. He sold them ex interest on 30 November 2025, so he received both the June and the December 2025 payments. How much savings income from the gilts is taxed on him in 2025/26?",
      options: ["£1,100", "£1,200", "£700", "£1,300"],
      answer: 0,
      wrong: { 1: "This taxes both payments in full, ignoring the relief for interest after the sale.", 2: "This taxes the June payment and only the interest to the sale date, leaving out the rest of the December payment.", 3: "This adds the relief instead of deducting it." },
      why: "Each payment is £24,000 x 5% x 6/12 = £600. Sold ex interest, he is relieved for the interest after the sale, December: £24,000 x 5% x 1/12 = £100. Taxable = £600 + £600 - £100 = £1,100.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4f-06", o: "b4f", type: "mc", marks: 2, diff: 2,
      stem: "Paulina Navarro has never held any securities other than £4,000 (nominal) of gilts, which she sold cum interest during 2025/26. How is she taxed on the gilts?",
      options: [
        "On the interest accrued to the date of sale, under the accrued income scheme",
        "On the interest she actually received in 2025/26 only",
        "On nothing, as gilt interest is exempt",
        "On the interest accrued, at 0% under the starting rate"
      ],
      answer: 1,
      wrong: { 0: "The accrued income scheme does not apply where the nominal value is £5,000 or less.", 2: "Gilt interest is taxable savings income.", 3: "The starting rate depends on her other income, not on the gilts." },
      why: "The accrued income scheme does not apply when the nominal value of a person's securities is £5,000 or less throughout the tax year and the year before; she is taxed only on interest received.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4f-07", o: "b4f", type: "match", marks: 2, diff: 2,
      stem: "Hakan Kovacs is planning his savings for 2025/26. Are the following statements true or false?",
      rows: [
        "He may pay £20,000 into a cash ISA and nothing into other ISAs.",
        "If he pays in only £5,000 this year, he may pay in £35,000 next year.",
        "Gains on investments in his stocks and shares ISA are exempt from capital gains tax.",
        "Interest on his cash ISA counts towards his savings income nil rate band."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "The £20,000 limit can all go into one kind of ISA. Unused allowance is lost. ISA income and gains are exempt, so ISA interest is not taxable income and uses no nil rate band.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4f-08", o: "b4f", type: "num", marks: 2, diff: 3,
      stem: "Marta Dvorak is a higher rate taxpayer whose salary uses up her basic rate band. Her bank interest is £2,500 a year. She moves £20,000 of her bank savings, which earn 4% a year, into a cash ISA paying the same rate. How much income tax will this save her each year? Give your answer to the nearest £.",
      answer: { value: 320, dp: 0, unit: "£" },
      steps: [
        "Interest moved into the ISA = £20,000 x 4% = £800, now exempt.",
        "Taxable bank interest falls from £2,500 to £1,700, still above her £500 nil rate band.",
        "Tax saved = £800 x 40% = £320."
      ],
      why: "The interest moved into the ISA would have been taxed at 40%, as her nil rate band is still used by the interest left outside.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4f-09", o: "b4f", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about gilts held by an individual. (1) Gilt interest is paid gross and is taxable savings income. (2) A gain on selling gilts is exempt from capital gains tax. Which of the statements are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: gilts are exempt assets for capital gains tax.", 1: "Statement 1 is also correct: the interest is taxable savings income.", 3: "Both statements are correct." },
      why: "Gilt interest is taxable savings income received gross; gains on gilts are exempt from capital gains tax.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4f-10", o: "b4f", type: "mc", marks: 2, diff: 1,
      stem: "Kunle Schulz paid only £8,000 into ISAs in 2024/25. What is the most he can pay into ISAs in 2025/26?",
      options: ["£32,000", "£12,000", "£28,000", "£20,000"],
      answer: 3,
      wrong: { 0: "Unused allowance of £12,000 cannot be carried forward and added to this year's.", 1: "This is the unused part of last year's limit, not this year's limit.", 2: "There is no carry forward of the unused allowance." },
      why: "The ISA limit is £20,000 for each tax year; unused allowance is lost at the end of the year.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4f-11", o: "b4f", type: "mr", marks: 2, diff: 2,
      stem: "Under the accrued income scheme, which TWO of the following are correct?",
      options: [
        "On a cum interest sale, the seller is taxed on the interest accrued to the date of sale",
        "On a cum interest sale, the buyer is taxed on the whole next interest payment",
        "On an ex interest sale, the buyer is taxed on the interest from the sale to the next payment date",
        "On an ex interest sale, the seller is taxed on nothing for the period",
        "The accrued interest is taxed as a capital gain"
      ],
      answer: [0, 2],
      wrong: { 1: "The buyer is relieved for the part accrued to the seller.", 3: "The seller is taxed on the payment received, less relief for the part after the sale.", 4: "Accrued income is savings income, not a capital gain." },
      why: "The scheme taxes interest on the person who held the securities while it built up: the seller to the date of sale, the buyer from then on.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4f-12", o: "b4f", type: "num", marks: 2, diff: 2,
      stem: "Tamara Korhonen received the income below in 2025/26. What is her total taxable savings and dividend income? Give your answer to the nearest £.",
      table: { caption: "Tamara Korhonen: investment income, 2025/26", head: ["Source", "£"], rows: [["Dividends on shares in a stocks and shares ISA", "2,000"], ["Dividends on other shares", "1,400"], ["Bank deposit interest", "1,500"], ["Building society interest", "300"]] },
      answer: { value: 3200, dp: 0, unit: "£" },
      steps: [
        "ISA dividends of £2,000 are exempt.",
        "Taxable = £1,400 + £1,500 + £300 = £3,200."
      ],
      why: "Only income inside the ISA is exempt; dividends on other shares and bank and building society interest are taxable.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4f-13", o: "b4f", type: "mc", marks: 2, diff: 2,
      stem: "Jakub Soto holds £18,000 (nominal) of 5% gilts, with interest paid on 31 May and 30 November. In 2025/26 he received the interest of £450 paid on 30 November 2025; the next payment is due on 31 May 2026. He held the gilts throughout 2025/26. How much savings income from the gilts is taxed on Jakub in 2025/26?",
      options: ["£450", "£900", "£375", "£0"],
      answer: 0,
      wrong: { 1: "This is a full year's interest; the 31 May 2025 payment fell in 2024/25 and the 31 May 2026 payment falls in 2026/27.", 2: "Interest is not time-apportioned to the tax year; it is taxed when received.", 3: "Interest on gilts is taxable savings income; only gains on gilts are exempt from capital gains tax." },
      why: "Savings income is taxed on the receipts basis: the interest received in the tax year. The only payment received between 6 April 2025 and 5 April 2026 is on 30 November 2025: £18,000 x 5% x 6/12 = £450.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4f-14", o: "b4f", type: "mc", marks: 2, diff: 1,
      stem: "Dividends on shares held in a stocks and shares ISA are ________. Which words correctly complete this sentence?",
      options: [
        "taxed at 8.75% whatever the taxpayer's other income",
        "exempt from income tax",
        "taxed only above the dividend nil rate band",
        "taxed when the shares are taken out of the ISA"
      ],
      answer: 1,
      wrong: { 0: "Income inside an ISA is not taxed at all.", 2: "ISA dividends are not taxable, so the nil rate band does not come into it.", 3: "There is no tax when investments leave an ISA." },
      why: "Income from investments held in an ISA is exempt from income tax, so it is left out of the computation.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4f-15", o: "b4f", type: "num", marks: 2, diff: 3,
      stem: "Aditi Yoshida held £12,000 (nominal) of 6% gilts with interest paid on 31 March and 30 September. She received the interest on 30 September 2025 and sold the gilts cum interest on 31 January 2026. She also had bank interest of £700. What is her taxable savings income for 2025/26? Give your answer to the nearest £.",
      answer: { value: 1300, dp: 0, unit: "£" },
      steps: [
        "Interest received 30 September 2025 = £12,000 x 6% x 6/12 = £360. (The 31 March 2025 payment fell in 2024/25.)",
        "Accrued interest 1 October 2025 to 31 January 2026 = £12,000 x 6% x 4/12 = £240.",
        "Taxable savings income = £360 + £240 + £700 = £1,300."
      ],
      why: "The nominal value is over £5,000, so the accrued income scheme applies: on a cum interest sale the seller is taxed on interest built up to the date of sale.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4e-16", o: "b4e", type: "num", marks: 2, diff: 2,
      stem: "Aurelio Fontaine is a director of Ravensby Ltd, with a salary of £180,000 for 2025/26 taxed under PAYE. He also received dividends of £20,500 from his shares in quoted companies. He has no other income and makes no pension contributions or gift aid donations. How much income tax is charged on his dividends for 2025/26? Give your answer to the nearest £.",
      answer: { value: 7870, dp: 0, unit: "£" },
      steps: ["His taxable non-savings income alone is above £125,140 (no personal allowance), so all his dividends fall in the additional rate band.", "First £500 at 0% (dividend nil rate band).", "£20,000 x 39.35% = £7,870."],
      why: "Every taxpayer has the £500 dividend nil rate band; dividends above it in the additional rate band are taxed at 39.35%.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4e-17", o: "b4e", type: "mc", marks: 2, diff: 3,
      stem: "Bethan Rhys is a self-employed engineer with trading profit of £112,640 for 2025/26 and dividends of £24,500. She has no other income and makes no pension contributions or gift aid donations, so her personal allowance is reduced to nil. How much income tax is charged on her dividends for 2025/26?",
      options: ["£8,772", "£8,100", "£9,444", "£8,941"],
      answer: 0,
      wrong: {
        "1": "This taxes all £24,000 above the nil rate band at 33.75%, ignoring the additional rate above £125,140.",
        "2": "This taxes all £24,000 at 39.35%, ignoring the higher rate band left after her trading profit.",
        "3": "This leaves out the £500 dividend nil rate band."
      },
      why: "From £112,640: £500 at 0% to £113,140; £12,000 to £125,140 at 33.75% = £4,050; the last £12,000 at 39.35% = £4,722. Total £8,772.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4e-18", o: "b4e", type: "mr", marks: 2, diff: 2,
      stem: "Rafferty Coyle's taxable income for 2025/26 is £160,000, of which £2,000 is bank interest and £3,000 is dividends; the rest is employment income. He makes no gift aid donations or pension contributions. Which TWO statements about the tax on his savings and dividend income are correct?",
      options: ["£500 of his bank interest is taxed at 0%", "All of his bank interest is taxed at 45%", "His dividends above £500 are taxed at 33.75%", "£500 of his dividends is taxed at 0%"],
      answer: [1, 3],
      wrong: {
        "0": "An additional rate taxpayer has no savings income nil rate band.",
        "2": "Above £125,140 dividends are taxed at 39.35%."
      },
      why: "His employment income alone takes him above £125,140: no savings nil rate band, so interest at 45%; the £500 dividend nil rate band applies to everyone, the rest at 39.35%.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4e-19", o: "b4e", type: "match", marks: 2, diff: 2,
      stem: "Gideon Asher's taxable income for 2025/26 is £150,000: a salary of £140,000, bank interest of £4,000 and dividends of £6,000. He makes no pension contributions or gift aid donations. Are these statements about his 2025/26 income tax true or false?",
      rows: ["He has no savings income nil rate band.", "He has a dividend nil rate band of £500.", "Dividends above his nil rate band are taxed at 39.35%.", "He has no personal allowance."],
      cols: ["True", "False"],
      answer: [0, 0, 0, 0],
      why: "All true: an additional rate taxpayer gets no savings nil rate band but keeps the £500 dividend nil rate band, pays 39.35% on other dividends, and with income over £125,140 has no personal allowance.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-b4-01", area: "b", o: ["b4a", "b4c", "b4d"],
      scenario: "Svetlana Nguyen has elected to use the accruals basis for her property business. In 2025/26 she let a house all year and a flat from 6 September 2025, both residential. Before letting the flat she furnished it for the first time, at a cost of £2,000. On 6 January 2026 she granted a 20-year lease of a shop she owns for a premium of £24,000 and rent of £9,000 a year, payable quarterly in advance from that date. She has a property business loss of £1,800 brought forward from 2024/25. Her only other income is a salary of £52,000. Her figures for 2025/26 are below.",
      table: {
        caption: "Svetlana Nguyen: lettings, 2025/26",
        head: ["Item", "House", "Flat", "Shop"],
        rows: [
          ["Rent", "£1,250 a month", "£800 a month", "£9,000 a year"],
          ["Repairs", "£2,300", "–", "–"],
          ["Letting agent's fees", "£1,500", "–", "–"],
          ["Insurance", "–", "£350", "–"],
          ["Replacement cooker, like for like (old one sold for £50)", "£600", "–", "–"],
          ["Loan interest", "£4,400", "–", "£900"]
        ]
      },
      items: [
        {
          id: "mtq-b4-01-1", type: "num", marks: 2, diff: 1,
          stem: "What is the profit on the house for 2025/26, before taking account of any finance costs? Give your answer to the nearest £.",
          answer: { value: 10650, dp: 0, unit: "£" },
          steps: [
            "Rent = 12 x £1,250 = £15,000.",
            "Expenses = repairs £2,300 + agent's fees £1,500 + cooker (£600 - £50) £550 = £4,350.",
            "Profit = £15,000 - £4,350 = £10,650."
          ],
          why: "Repairs and agent's fees are revenue costs; the like-for-like cooker qualifies for replacement of domestic items relief, less the £50 received for the old one.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b4-01-2", type: "mc", marks: 2, diff: 2,
          stem: "What is the profit on the flat for 2025/26?",
          options: ["£3,250", "£6,050", "£5,250", "£9,250"],
          answer: 2,
          wrong: { 0: "This deducts the first furnishing of £2,000, which gets no relief.", 1: "This counts 8 months of rent; 6 September to 5 April is 7 months.", 3: "This counts 12 months of rent, but the flat was let only from 6 September." },
          why: "Rent for 6 September 2025 to 5 April 2026 is 7 x £800 = £5,600; less insurance £350 = £5,250. The first furniture is capital.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b4-01-3", type: "num", marks: 2, diff: 2,
          stem: "How much of the premium for the shop lease is property income for 2025/26? Give your answer to the nearest £.",
          answer: { value: 14880, dp: 0, unit: "£" },
          steps: [
            "Part not taxed as income = £24,000 x 2% x (20 - 1) = £9,120.",
            "Property income = £24,000 - £9,120 = £14,880."
          ],
          why: "A premium for a lease of 50 years or less is taxed as property income, less 2% for each year after the first, in the year of grant.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b4-01-4", type: "mc", marks: 2, diff: 2,
          stem: "What tax reducer is Svetlana given for finance costs in 2025/26?",
          options: ["£880", "£1,060", "£1,760", "Nil"],
          answer: 0,
          wrong: { 1: "This includes the shop interest, which is deductible in full as the shop is commercial.", 2: "This gives relief at 40%; the reducer is always at 20%.", 3: "Interest on a residential letting gives a reducer, not nothing." },
          why: "Only the house interest is restricted. Property profits are far above £4,400, so the reducer is 20% x £4,400 = £880.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b4-01-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Svetlana's property business true or false?",
          rows: [
            "The interest on the shop loan is deducted from her rents.",
            "The loss brought forward may be set against her salary.",
            "The cost of furnishing the flat qualifies for replacement of domestic items relief.",
            "Her property business profit is taxed as non-savings income."
          ],
          cols: ["True", "False"],
          answer: [0, 1, 1, 0],
          why: "Interest on commercial property is deductible. Property losses go only against later property profits. First furnishing gets no relief. Property income is non-savings income.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-b4-02", area: "b", o: ["b4b", "b4e", "b4f"],
      scenario: "Vicente Falk is retired. He lets a furnished room in his home to a lodger and chooses whichever treatment of the letting gives the lowest taxable income. His income for 2025/26 is shown below. He has no other income and makes no other claims.",
      table: {
        caption: "Vicente Falk: income, 2025/26",
        head: ["Source", "£"],
        rows: [
          ["Pensions (non-savings income)", "15,170"],
          ["Lodger: gross receipts", "8,800"],
          ["Lodger: expenses", "1,900"],
          ["Bank deposit interest", "3,900"],
          ["Dividends on shares held directly", "6,100"],
          ["Dividends on shares in a stocks and shares ISA", "1,200"],
          ["Premium bond prize", "250"]
        ]
      },
      items: [
        {
          id: "mtq-b4-02-1", type: "num", marks: 2, diff: 1,
          stem: "What is Vicente's taxable property income from the lodger for 2025/26? Give your answer to the nearest £.",
          answer: { value: 1300, dp: 0, unit: "£" },
          steps: [
            "Gross receipts of £8,800 exceed £7,500.",
            "Normal basis: £8,800 - £1,900 = £6,900; alternative basis: £8,800 - £7,500 = £1,300.",
            "He chooses the alternative basis: £1,300."
          ],
          why: "With receipts above the rent-a-room limit, Vicente may elect to be taxed on receipts less £7,500, lower than receipts less his actual expenses.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b4-02-2", type: "mr", marks: 2, diff: 1,
          stem: "Which TWO of Vicente's receipts are exempt from income tax?",
          options: ["Bank deposit interest", "Dividends on shares held directly", "Dividends on ISA shares", "Premium bond prize", "Pensions"],
          answer: [2, 3],
          wrong: { 0: "Bank interest is taxable savings income.", 1: "Dividends outside an ISA are taxable dividend income.", 4: "Pensions are taxable non-savings income." },
          why: "Income from investments in an ISA and premium bond prizes are exempt from income tax.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b4-02-3", type: "num", marks: 2, diff: 3,
          stem: "How much income tax is charged on Vicente's bank interest for 2025/26? Give your answer to the nearest £.",
          answer: { value: 360, dp: 0, unit: "£" },
          steps: [
            "Non-savings income = £15,170 + £1,300 (lodger) = £16,470; taxable = £16,470 - £12,570 = £3,900.",
            "Starting rate: £5,000 - £3,900 = £1,100 of interest at 0%.",
            "Taxable income £13,900 is in the basic rate band: savings nil rate band £1,000 at 0%.",
            "Remaining £3,900 - £1,100 - £1,000 = £1,800 at 20% = £360."
          ],
          why: "Taxable non-savings income is under £5,000, so part of the starting rate band is left for savings; then a basic rate taxpayer's £1,000 nil rate band applies.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b4-02-4", type: "mc", marks: 2, diff: 2,
          stem: "How much income tax is charged on Vicente's dividends for 2025/26?",
          options: ["£534", "£595", "£490", "£1,890"],
          answer: 2,
          wrong: { 0: "This gives no dividend nil rate band.", 1: "This taxes the ISA dividends too, which are exempt.", 3: "This taxes the dividends at 33.75%, but Vicente's income is within the basic rate band." },
          why: "ISA dividends are exempt. Of the £6,100 taxable, £500 is taxed at 0% and £5,600 at 8.75% = £490, all within the basic rate band.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b4-02-5", type: "mc", marks: 2, diff: 3,
          stem: "£400 of Vicente's bank interest comes from £10,000 that he could have held in a cash ISA, paying the same interest. For this task, take it that his starting rate band and savings nil rate band would still be used in full by his other interest, and that his taxable income is within the basic rate band. How much income tax would he have saved for 2025/26 by doing so?",
          options: ["Nil", "£80", "£160", "£400"],
          answer: 1,
          wrong: { 0: "The 0% bands are used by his other interest, so the £400 would have been taxed at 20%.", 2: "This uses 40%, but Vicente is a basic rate taxpayer.", 3: "This is the interest itself, not the tax on it." },
          why: "The 0% bands are already used by his other interest, so the £400 is part of the slice taxed at 20%: the ISA would save £400 x 20% = £80.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
