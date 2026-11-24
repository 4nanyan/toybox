// ACCA FM part D4: Specific investment decisions (lease or buy, asset replacement, capital rationing). Original content (see acca/tools/FORMAT.md).
(window.ACCA_FM_DATA = window.ACCA_FM_DATA || {}).d4 = {
  lessons: {
    d4a: {
      cap: "Lease or buy",
      tldr: "Once an asset is worth having, compare the PV cost of leasing it with borrowing to buy it, at the after-tax cost of borrowing.",
      icon: "handshake",
      points: [
        { h: "Two decisions", t: "First decide whether the asset is worth having, with an NPV at the cost of capital. Then decide how to pay for it. **Lease or buy is a financing decision**, taken once the investment is accepted." },
        { h: "The discount rate", t: "Leasing replaces borrowing and has similar risk, so both costs are discounted at the **cost of borrowing**: the pre-tax rate if tax is ignored, otherwise the **after-tax cost**, pre-tax rate x (1 - tax rate)." },
        { h: "Cost of borrowing to buy", t: "The purchase price at year 0, less the **tax saved by tax-allowable depreciation**, less any **residual value**. Interest is not a separate cash flow: the discount rate already allows for it." },
        { h: "Cost of leasing", t: "The **lease payments**, often in advance (years 0 to n-1), less the **tax relief** on them. The lessee claims no tax-allowable depreciation; the lessor, as owner, normally does." },
        { h: "The choice", t: "The option with the **lower PV of cost** is cheaper. Maintenance, insurance and other costs count only if they differ between the two options." },
        { h: "Other factors", t: "Leasing avoids a large outlay, can pass the risk of **obsolescence** to the lessor in a short lease and may include maintenance. Buying gives ownership, the residual value and freedom to use or sell the asset." }
      ],
      visual: {
        kind: "compare", title: "The two costs compared",
        cols: ["Borrow to buy", "Lease"],
        rows: [
          { h: "Year 0", cells: ["Purchase price paid", "First payment, if paid in advance"] },
          { h: "Each year", cells: ["Tax saved on tax-allowable depreciation", "Payment, less its tax relief"] },
          { h: "At the end", cells: ["Residual value received", "Asset returned to the lessor"] },
          { h: "Discount at", cells: ["After-tax cost of borrowing", "After-tax cost of borrowing"] }
        ]
      },
      terms: [
        { t: "Lessor", d: "The owner of a leased asset, who receives the lease payments and normally claims the tax-allowable depreciation." },
        { t: "Lessee", d: "The user of a leased asset, who makes the lease payments and claims tax relief on them." },
        { t: "After-tax cost of borrowing", d: "The interest rate on borrowing after the tax saved on the interest: the pre-tax rate x (1 - tax rate)." }
      ],
      example: {
        scenario: "Hemvarix Co needs a machine for 3 years. It can borrow $50,000 at 10% before tax to buy it, claiming tax-allowable depreciation of $50,000 ÷ 3 a year, with no residual value; or lease it for $19,000 a year, paid at the end of each year. Tax is 30%, paid in the year the profit arises.",
        steps: [
          "After-tax cost of borrowing = 10% x (1 - 0.30) = 7%; the 3-year annuity factor at 7% is 2.624.",
          "Buy: tax saved each year = $16,667 x 30% = $5,000; PV of cost = $50,000 - $5,000 x 2.624 = $50,000 - $13,120 = $36,880.",
          "Lease: after-tax payment = $19,000 x (1 - 0.30) = $13,300; PV of cost = $13,300 x 2.624 = $34,899.",
          "Leasing costs $36,880 - $34,899 = $1,981 less in present value terms."
        ],
        answer: "Hemvarix should lease, as long as nothing else (maintenance, flexibility) differs between the options."
      },
      traps: [
        { wrong: "Discount at the company's WACC.", right: "Use the after-tax cost of borrowing: this is a financing choice." },
        { wrong: "Include the loan interest as a cash flow.", right: "The discount rate already allows for interest; counting it again doubles it." },
        { wrong: "The lessee claims tax-allowable depreciation.", right: "The lessor, as owner, normally claims it; the lessee gets relief on the payments." },
        { wrong: "Payments in advance start in year 1.", right: "They start at year 0 and end a year before the lease does." },
        { wrong: "Guess a residual value for the bought asset.", right: "Use the value the question gives; if it says resale equals the tax written-down value, there is no balancing adjustment." },
        { wrong: "A discussion earns marks for repeating the figures.", right: "In Section C each point earns its mark when it is applied to the case and developed (why it matters here); generic points, such as tax relief for a body that pays no tax, earn nothing." }
      ],
      check: {
        q: "A company can borrow at 10% before tax, and the tax rate is 30%. What discount rate should it use to compare leasing with borrowing to buy?",
        options: ["3%", "7%", "13%"],
        answer: 1,
        why: "After-tax cost of borrowing = 10% x (1 - 0.30) = 7%."
      }
    },
    d4b: {
      cap: "Replacement cycles",
      tldr: "Find the PV of costs of each replacement cycle, divide by its annuity factor to get the equivalent annual cost, and pick the lowest.",
      icon: "cycle",
      points: [
        { h: "The problem", t: "An asset can be replaced every 1, 2, 3 or more years. Keeping it longer spreads its price over more years, but running costs rise and resale value falls. Cycles of different lengths cannot be compared by their PVs." },
        { h: "Equivalent annual cost", t: "**EAC = PV of the costs of one cycle ÷ the annuity factor for the cycle's length.** It turns each cycle's cost into an even annual amount with the same PV." },
        { h: "PV of one cycle", t: "Purchase price at year 0, plus the PV of the running costs for each year the asset is kept, less the PV of the resale value at the end of the cycle." },
        { h: "The decision", t: "Choose the cycle with the **lowest EAC**. Each cycle is assumed to repeat for ever, so the lowest annual cost also gives the lowest cost in total." },
        { h: "Equivalent annual benefit", t: "For projects with different lives that earn income, **EAB = NPV ÷ the annuity factor for the project's life**. If each can be repeated, choose the **highest EAB**, not the highest NPV." },
        { h: "Assumptions", t: "Each asset is replaced by an **identical** one, for ever; costs and resale values do not change with **inflation** or **technology**; and the cost of capital stays the same." },
        { h: "Beyond the numbers", t: "Fast-improving technology, changing demand, tax and the finance available may justify a cycle other than the cheapest one." }
      ],
      visual: {
        kind: "flow", title: "Finding the best replacement cycle",
        steps: [
          { h: "List the cycles", t: "Replace every 1, 2, 3 ... years" },
          { h: "PV of one cycle", t: "Price + running costs - resale value" },
          { h: "Annuity factor", t: "For the length of that cycle" },
          { h: "EAC", t: "PV of one cycle ÷ annuity factor" },
          { h: "Choose", t: "The cycle with the lowest EAC" }
        ]
      },
      terms: [
        { t: "Equivalent annual cost", d: "The even yearly cost with the same present value as the costs of one replacement cycle: PV of costs ÷ annuity factor." },
        { t: "Equivalent annual benefit", d: "The even yearly amount with the same present value as a project's NPV: NPV ÷ annuity factor for its life." },
        { t: "Replacement cycle", d: "The number of years an asset is kept before it is replaced by a new one." }
      ],
      example: {
        scenario: "Inzovar Co buys vans for $30,000 each. Running costs are $5,000 in a van's first year and $8,000 in its second; resale values are $20,000 after one year and $14,000 after two. The cost of capital is 8% (factors 0.926 and 0.857; 2-year annuity factor 1.783).",
        steps: [
          "1-year cycle: PV = $30,000 + ($5,000 - $20,000) x 0.926 = $30,000 - $13,890 = $16,110.",
          "EAC = $16,110 ÷ 0.926 = $17,397.",
          "2-year cycle: PV = $30,000 + $5,000 x 0.926 + ($8,000 - $14,000) x 0.857 = $30,000 + $4,630 - $5,142 = $29,488.",
          "EAC = $29,488 ÷ 1.783 = $16,538.",
          "The 2-year cycle has the lower EAC."
        ],
        answer: "Inzovar should replace its vans every two years: it costs the equivalent of $16,538 a year, against $17,397 for yearly replacement."
      },
      traps: [
        { wrong: "Choose the cycle with the lowest PV of costs.", right: "Longer cycles have higher PVs; compare EACs." },
        { wrong: "EAC = PV of costs ÷ number of years.", right: "Divide by the annuity factor, so time value is kept." },
        { wrong: "With unequal lives, choose the higher NPV.", right: "If projects repeat, choose the higher EAB." },
        { wrong: "EAC allows for technical change.", right: "It assumes identical replacements; judge technology separately." },
        { wrong: "Always convert to EAC.", right: "When both options cover the same period and are not repeated, compare their PVs directly: EAC gives the same answer." }
      ],
      check: {
        q: "One replacement cycle of 2 years has a PV of costs of $50,000. The 2-year annuity factor is 1.736. What is the equivalent annual cost?",
        options: ["$25,000", "$28,802", "$86,800"],
        answer: 1,
        why: "EAC = $50,000 ÷ 1.736 = $28,802. Dividing by 2 ignores time value; multiplying turns the answer upside down."
      }
    },
    d4c: {
      cap: "Capital rationing",
      tldr: "When capital is short for one period, rank divisible projects by profitability index; test whole-project combinations for the top NPV.",
      icon: "lock",
      points: [
        { h: "What it is", t: "**Capital rationing** means a company cannot, or will not, take on every project with a positive NPV, because its capital is limited. The aim becomes the **highest total NPV** from the capital available." },
        { h: "Hard and soft", t: "**Hard rationing** comes from outside: lenders or investors will not provide more finance on acceptable terms. **Soft rationing** comes from inside: the company's own managers choose to limit spending." },
        { h: "Reasons for hard rationing", t: "Share prices are depressed, so investors will not take up new shares on acceptable terms; lenders see the company as too risky or too highly geared; or issue costs make raising small sums uneconomic." },
        { h: "Reasons for soft rationing", t: "Managers may not want to dilute control or EPS with a share issue, take on more interest, or grow faster than they can manage; a budget limit also makes divisions put forward only their best projects." },
        { h: "Divisible projects", t: "If any fraction of a project can be taken, with NPV in proportion, rank by **profitability index (PI)**: NPV ÷ initial investment (or PV of inflows ÷ investment: same order). Fund the highest first, then a fraction of the next." },
        { h: "Indivisible projects", t: "If projects must be taken whole, PI ranking can leave capital unused. Test each **combination** that fits within the limit and choose the one with the **highest total NPV**." },
        { h: "Limits", t: "The method covers **one period** of shortage only; it assumes projects are independent, divisible (or whole) as stated and certain, and ignores strategic value. Mutually exclusive projects need each alternative tested in turn." }
      ],
      visual: {
        kind: "flow", title: "Choosing projects when capital is short",
        steps: [
          { h: "Check the limit", t: "Capital available in this period" },
          { h: "Divisible projects", t: "Rank by profitability index, highest first" },
          { h: "Fund in order", t: "Whole projects first, then a fraction of the next" },
          { h: "Indivisible projects", t: "Test every combination within the limit" },
          { h: "Choose", t: "The plan with the highest total NPV" }
        ]
      },
      terms: [
        { t: "Capital rationing", d: "A situation in which a company has less capital than it needs to take on every project with a positive NPV." },
        { t: "Hard capital rationing", d: "A limit on capital imposed from outside, because lenders or investors will not provide more finance." },
        { t: "Soft capital rationing", d: "A limit on capital set by the company's own managers." },
        { t: "Profitability index", d: "A project's NPV (or PV of future cash flows) per $1 of initial investment, used to rank divisible projects when capital is limited." }
      ],
      example: {
        scenario: "Jolvantis Co has $300,000 to invest this year. Project A costs $100,000 (NPV $30,000), B costs $150,000 (NPV $37,500) and C costs $120,000 (NPV $42,000). PI = NPV ÷ initial investment.",
        steps: [
          "PIs: A 0.30, B 0.25, C 0.35, so the order is C, A, B.",
          "Divisible: take C ($120,000) and A ($100,000), leaving $80,000 for 80/150 of B: NPV = $42,000 + $30,000 + $20,000 = $92,000.",
          "Indivisible: A + B costs $250,000 (NPV $67,500); A + C $220,000 ($72,000); B + C $270,000 ($79,500); all three cost $370,000, over the limit.",
          "The best indivisible combination is B + C, even though A has a higher PI than B."
        ],
        answer: "If the projects are divisible, Jolvantis earns $92,000 with C, A and part of B; if not, B and C give the most, $79,500."
      },
      traps: [
        { wrong: "Rank projects by NPV when capital is short.", right: "Rank by NPV per $1 of capital (PI), for divisible projects." },
        { wrong: "PI ranking works for indivisible projects.", right: "Test combinations; PI order can leave capital idle." },
        { wrong: "Hard rationing is set by the board.", right: "That is soft rationing; hard rationing comes from the markets." },
        { wrong: "The PI method handles shortages over several years.", right: "It handles one period; longer shortages need other methods." }
      ],
      check: {
        q: "A project costs $200,000 and has an NPV of $50,000. What is its profitability index, measured as NPV ÷ initial investment?",
        options: ["0.25", "0.40", "4.00"],
        answer: 0,
        why: "PI = $50,000 ÷ $200,000 = 0.25: each $1 invested adds 25 cents of NPV."
      }
    }
  },
  questions: [
    // d4a: lease or buy
    {
      id: "d4a-01", o: "d4a", type: "mc", marks: 2, diff: 2,
      stem: "Amzolith Co needs a machine for 4 years. It can borrow at 10% to buy it for $80,000, with no residual value, or lease it for $24,000 a year, paid at the start of each year. Ignoring tax, which option is cheaper, and by how much in present value terms?",
      options: ["Lease, cheaper by $3,920", "Buy, cheaper by $3,688", "Buy, cheaper by $16,000", "Buy, cheaper by $20,080"],
      answer: 1,
      wrong: { 0: "This treats the lease payments as paid at the end of each year (years 1 to 4) instead of in advance.", 2: "This compares the undiscounted lease payments ($96,000) with the price, ignoring the time value of money.", 3: "This counts a payment at year 0 and also at years 1 to 4: five payments instead of four." },
      why: "Payments in advance fall at years 0 to 3: PV = $24,000 x (1 + 2.487) = $83,688. Buying costs $80,000 now, so it is $3,688 cheaper, discounting at the pre-tax cost of borrowing as tax is ignored.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4a-02", o: "d4a", type: "mc", marks: 2, diff: 1,
      stem: "Bravellio Co can borrow at 8% before tax and pays tax at 25%. When it compares leasing an asset with borrowing to buy it, taking tax into account, the discount rate it should use is ________. Which figure correctly completes this sentence?",
      options: ["2%", "6%", "8%", "10%"],
      answer: 1,
      wrong: { 0: "This is the tax saved on the interest (8% x 25%), not the cost of borrowing after that saving.", 2: "8% is the pre-tax rate, used only when tax is ignored.", 3: "This adds the tax rate to the cost (8% x 1.25) instead of deducting the tax saving." },
      why: "Interest is tax-deductible, so the after-tax cost of borrowing = 8% x (1 - 0.25) = 6%. Leasing is compared with borrowing because it is the alternative way of financing the asset.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4a-03", o: "d4a", type: "num", marks: 2, diff: 2,
      stem: "Carnivex Co could lease a vehicle for $30,000 a year for 5 years, paid at the end of each year. Lease payments are tax-deductible; tax is 30%, paid in the same year as the payment. The after-tax cost of borrowing is 7%. What is the present value of the after-tax cost of leasing? Give your answer to the nearest $.",
      answer: { value: 86100, dp: 0, unit: "$" },
      steps: [
        "After-tax lease payment = $30,000 x (1 - 0.30) = $21,000 a year, years 1 to 5.",
        "PV = $21,000 x 4.100 (5-year annuity factor at 7%) = $86,100."
      ],
      why: "The cost of leasing is the lease payments less the tax relief on them, discounted at the after-tax cost of borrowing.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4a-04", o: "d4a", type: "num", marks: 2, diff: 3,
      stem: "Delvarro Co could borrow to buy a machine for $100,000. It would claim tax-allowable depreciation at 25% a year on a reducing balance in years 1 and 2, and would sell the machine for $40,000 at the end of year 3. No writing-down allowance is claimed in the year of sale: instead a balancing allowance is claimed in year 3. Tax is 30%, paid in the year the allowance is claimed. The after-tax cost of borrowing is 7%. What is the present value of the cost of borrowing to buy? Give your answer to the nearest $.",
      answer: { value: 51459, dp: 0, unit: "$" },
      steps: [
        "Allowances: year 1 $25,000; year 2 $18,750; year 3 balancing allowance = ($100,000 - $25,000 - $18,750) - $40,000 = $16,250.",
        "Tax saved at 30%: $7,500, $5,625 and $4,875.",
        "PV of tax saved = $7,500 x 0.935 + $5,625 x 0.873 + $4,875 x 0.816 = $7,012.50 + $4,910.63 + $3,978.00 = $15,901.13.",
        "PV of residual value = $40,000 x 0.816 = $32,640.",
        "PV of cost = $100,000 - $15,901.13 - $32,640 = $51,459."
      ],
      why: "The cost of borrowing to buy is the price less the PV of the tax saved by tax-allowable depreciation and the PV of the residual value; interest is allowed for by the discount rate.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4a-05", o: "d4a", type: "mc", marks: 2, diff: 2,
      stem: "Why are the costs of leasing and of borrowing to buy discounted at the after-tax cost of borrowing rather than at the company's weighted average cost of capital?",
      options: [
        "The WACC is always lower than the cost of borrowing",
        "Tax is ignored when the WACC is used",
        "The lessor's own cost of capital sets the right rate",
        "Leasing replaces borrowing, with similar low risk"
      ],
      answer: 3,
      wrong: { 0: "The WACC is usually higher than the cost of debt, because it includes the cost of equity.", 1: "The WACC normally uses the after-tax cost of debt; tax is not the reason.", 2: "The decision is the lessee's; its own cost of borrowing is the opportunity cost." },
      why: "Once the investment is accepted, the choice is only how to finance it. A lease commits the company to fixed payments like a loan, so the cost of borrowing reflects its risk.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4a-06", o: "d4a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are cash flows included in the present value of the cost of borrowing to buy an asset?",
      options: [
        "Interest payments on the loan",
        "Tax saved by tax-allowable depreciation",
        "Loan principal repayments",
        "Tax relief on lease payments",
        "The residual value of the asset at the end"
      ],
      answer: [1, 4],
      wrong: { 0: "Interest is allowed for in the discount rate; including it as well would count it twice.", 2: "The purchase price at year 0 stands for the amount borrowed; its repayment is covered by discounting.", 3: "Tax relief on lease payments belongs to the cost of leasing." },
      why: "Buying costs the price at year 0, less the tax saved through tax-allowable depreciation and less the residual value received at the end, all discounted at the after-tax cost of borrowing.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4a-07", o: "d4a", type: "match", marks: 2, diff: 1,
      stem: "Match each cash flow to the option whose cost it belongs to, from the lessee's point of view.",
      rows: ["Tax relief on lease payments", "Tax saved by tax-allowable depreciation", "Residual value of the asset", "Lease payments"],
      cols: ["Leasing", "Borrowing to buy"],
      answer: [0, 1, 1, 0],
      why: "A lessee pays the lease and gets tax relief on the payments. An owner pays the price, claims the tax-allowable depreciation and receives the residual value.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4a-08", o: "d4a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) When tax is ignored, leasing and borrowing to buy are compared at the pre-tax cost of borrowing. (2) The interest on the loan is shown as a separate cash flow in the cost of borrowing to buy. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: interest is allowed for by discounting at the cost of borrowing.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: with no tax, the cost of borrowing is the pre-tax rate." },
      why: "The discount rate is the cost of borrowing, before tax if tax is ignored. Because discounting at that rate already charges for the loan, the interest is not shown again.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4a-09", o: "d4a", type: "mc", marks: 2, diff: 2,
      stem: "Asif, finance director of Brenzova Co, needs specialist computers that are likely to be outdated within two years. A supplier offers a two-year lease that lets Brenzova upgrade to new models at the end. Which advantage of leasing is most relevant here?",
      options: [
        "Brenzova will own the computers at the end of the lease",
        "Brenzova can claim tax-allowable depreciation on the computers",
        "Leasing always has a lower present value of cost than buying",
        "The lessor bears the risk that the computers become obsolete"
      ],
      answer: 3,
      wrong: { 0: "Under this lease the computers go back to the lessor and are replaced.", 1: "The lessor owns the computers and normally claims the tax-allowable depreciation.", 2: "Which option is cheaper depends on the figures; leasing is not always cheaper." },
      why: "With a short lease and an upgrade option, the lessor takes back assets of falling value, so the risk of obsolescence passes from Brenzova to the lessor.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4a-10", o: "d4a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following describes the correct order of decisions for acquiring a new asset that could be leased or bought?",
      options: [
        "Compare lease and buy at the WACC, then appraise the asset at the cost of borrowing",
        "Choose the cheaper finance first, then accept the asset if that finance is available",
        "Appraise the asset at the WACC, then compare lease and buy at the after-tax cost of borrowing",
        "Appraise the asset at the after-tax cost of borrowing, then lease it if the NPV is negative"
      ],
      answer: 2,
      wrong: { 0: "The two rates are the wrong way round: the investment uses the cost of capital, the financing choice the cost of borrowing.", 1: "Whether the asset is worth having comes first; cheap finance does not make a poor investment worthwhile.", 3: "The investment decision uses the cost of capital, and leasing does not rescue an asset with a negative NPV." },
      why: "The investment decision (is the asset worth having?) uses the cost of capital. The financing decision (lease or borrow to buy?) is then made at the after-tax cost of borrowing.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4a-11", o: "d4a", type: "num", marks: 2, diff: 3,
      stem: "Elzentra Co could lease an asset for $20,000 a year for 3 years, paid at the start of each year. Tax relief at 25% on each payment is received one year after the payment is made. The after-tax cost of borrowing is 6%. What is the present value of the cost of leasing? Give your answer to the nearest $.",
      answer: { value: 43295, dp: 0, unit: "$" },
      steps: [
        "Payments at years 0, 1 and 2: PV = $20,000 x (1 + 1.833) = $56,660.",
        "Tax relief = $20,000 x 25% = $5,000 at years 1, 2 and 3: PV = $5,000 x 2.673 = $13,365.",
        "PV of cost of leasing = $56,660 - $13,365 = $43,295."
      ],
      why: "Payments in advance start at year 0; with relief one year later, the tax savings fall in years 1 to 3. Both are discounted at the after-tax cost of borrowing.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4a-12", o: "d4a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT normally an advantage of leasing an asset for the lessee?",
      options: [
        "There is no large cash outlay when the asset is acquired",
        "Maintenance may be provided by the lessor",
        "The lessee can claim tax-allowable depreciation on the asset",
        "A short lease may let the lessee return the asset when it becomes outdated"
      ],
      answer: 2,
      wrong: { 0: "Spreading the cost over the lease is a genuine advantage for a company short of cash.", 1: "Many leases include maintenance, which the lessee would otherwise arrange and pay for.", 3: "Returning an outdated asset passes the risk of obsolescence to the lessor." },
      why: "Tax-allowable depreciation is claimed by the owner, normally the lessor. The lessee's tax benefit is relief on the lease payments.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4a-13", o: "d4a", type: "mc", marks: 2, diff: 2,
      stem: "Fayzolin Co can borrow at 10% to buy a machine for $150,000, which it would sell for $30,000 after 3 years, or lease it for $55,000 a year paid at the end of each year. Ignoring tax, which option is cheaper, and by how much in present value terms?",
      options: ["Lease, cheaper by $13,215", "Buy, cheaper by $45,000", "Buy, cheaper by $23,010", "Buy, cheaper by $9,315"],
      answer: 3,
      wrong: { 0: "This leaves out the $30,000 residual value, which reduces the cost of buying.", 1: "This compares undiscounted totals ($165,000 against $120,000), ignoring the time value of money.", 2: "This treats the lease payments as made in advance (years 0 to 2) instead of in arrears." },
      why: "Buy: $150,000 - $30,000 x 0.751 = $127,470. Lease: $55,000 x 2.487 = $136,785. Buying is $9,315 cheaper.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4a-14", o: "d4a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about leasing true or false, as Financial Management treats them?",
      rows: [
        "The lessor normally claims the tax-allowable depreciation on a leased asset.",
        "Lease payments are normally tax-deductible for the lessee.",
        "Leasing avoids any commitment to future payments.",
        "The choice between leasing and borrowing to buy is a financing decision."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "The owner (lessor) claims the allowances and the lessee gets relief on its payments. A lease commits the lessee to a series of payments, much like a loan, which is why it is a financing decision.",
      rev: ["solve", "fact"]
    },
    // d4b: asset replacement
    {
      id: "d4b-01", o: "d4b", type: "num", marks: 2, diff: 2,
      stem: "Gilvarex Co buys machines for $60,000 each. Its cost of capital is 8%. The running costs and resale values of a machine are shown below. What is the equivalent annual cost of replacing the machine every two years? Give your answer to the nearest $.",
      table: {
        caption: "Gilvarex Co: machine costs",
        head: ["Year of use", "Running cost ($)", "Resale value at end of year ($)"],
        rows: [["1", "12,000", "42,000"], ["2", "16,000", "30,000"], ["3", "21,000", "20,000"]]
      },
      answer: { value: 33154, dp: 0, unit: "$" },
      steps: [
        "PV of a 2-year cycle = $60,000 + $12,000 x 0.926 + ($16,000 - $30,000) x 0.857.",
        "= $60,000 + $11,112 - $11,998 = $59,114.",
        "EAC = $59,114 ÷ 1.783 (2-year annuity factor at 8%) = $33,154."
      ],
      why: "EAC = PV of the costs of one cycle ÷ the annuity factor for the cycle's length; the resale value at the end of the cycle reduces its cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4b-02", o: "d4b", type: "mc", marks: 2, diff: 3,
      stem: "Hambrevo Co buys a machine for $52,000. Its running costs and resale values are below and the cost of capital is 10%. Which replacement cycle should Hambrevo choose?",
      table: {
        caption: "Hambrevo Co: machine costs",
        head: ["Year of use", "Running cost ($)", "Resale value at end of year ($)"],
        rows: [["1", "10,000", "36,000"], ["2", "14,000", "26,000"], ["3", "18,000", "18,000"], ["4", "24,000", "9,000"]]
      },
      options: [
        "Every year: EAC $31,206",
        "Every two years: EAC $29,480",
        "Every three years: EAC $29,214",
        "Every four years: EAC $30,415"
      ],
      answer: 2,
      wrong: { 0: "Its EAC of $31,206 is the highest: the large loss of value in the first year is not spread.", 1: "Its EAC of $29,480 is above the three-year cycle's.", 3: "By the fourth year the rising running costs and low resale value push the EAC up to $30,415." },
      why: "3-year cycle: PV = $52,000 + $9,090 + $11,564 + ($18,000 - $18,000) x 0.751 = $72,654; EAC = $72,654 ÷ 2.487 = $29,214, the lowest of the four.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4b-03", o: "d4b", type: "num", marks: 2, diff: 1,
      stem: "The present value of the costs of one 4-year replacement cycle of Ilvarique Co's printing press is $120,000. The cost of capital is 8%. What is the equivalent annual cost? Give your answer to the nearest $.",
      answer: { value: 36232, dp: 0, unit: "$" },
      steps: [
        "4-year annuity factor at 8% = 3.312.",
        "EAC = $120,000 ÷ 3.312 = $36,232."
      ],
      why: "The EAC is the even annual amount with the same present value as the cycle's costs: PV ÷ annuity factor.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4b-04", o: "d4b", type: "mc", marks: 2, diff: 2,
      stem: "Jexavor Co must choose between two machines that do the same job and would each be replaced by an identical machine at the end of its life. Machine A lasts 3 years and has an NPV of $40,000; Machine B lasts 5 years and has an NPV of $55,000. The cost of capital is 12%. Which machine should Jexavor choose?",
      options: [
        "Machine B, as its NPV is $15,000 higher",
        "Machine A: EAB $13,333",
        "Machine B: EAB $15,257",
        "Machine A: EAB $16,653"
      ],
      answer: 3,
      wrong: { 0: "The NPVs cover different periods, so they cannot be compared directly when the machines are replaced.", 1: "This divides the NPV by 3 years instead of by the annuity factor, ignoring the time value of money.", 2: "B's EAB is correct, but it is lower than A's, so B is not the better choice." },
      why: "EAB = NPV ÷ annuity factor. A: $40,000 ÷ 2.402 = $16,653. B: $55,000 ÷ 3.605 = $15,257. A earns more per year in present value terms.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4b-05", o: "d4b", type: "mc", marks: 2, diff: 1,
      stem: "Why can replacement cycles of different lengths not be compared simply by the present value of the costs of one cycle?",
      options: [
        "A longer cycle covers more years, so its PV is higher",
        "Present values cannot include resale values",
        "Running costs are not known for longer cycles",
        "The discount rate differs with the length of the cycle"
      ],
      answer: 0,
      wrong: { 1: "Resale values are cash inflows and are included in the PV of a cycle.", 2: "The running costs of each year of use are estimated for every cycle.", 3: "The same cost of capital is used for every cycle." },
      why: "A 3-year cycle pays for three years of use and a 1-year cycle for one. Dividing each PV by its annuity factor puts them on the same per-year basis.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4b-06", o: "d4b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are assumptions of the equivalent annual cost method for asset replacement?",
      options: [
        "The asset is kept until it has no resale value",
        "The asset is replaced by an identical one at the end of each cycle, indefinitely",
        "All cash flows occur at the start of each year",
        "The costs and resale values of each new asset are the same as those of the first",
        "The cost of capital rises with the length of the cycle"
      ],
      answer: [1, 3],
      wrong: { 0: "Cycles end while the asset still has a resale value; that value is part of the calculation.", 2: "The usual convention is that running costs and resale values arise at the end of each year.", 4: "One cost of capital is used for all the cycles." },
      why: "EAC compares cycles as if each were repeated for ever with identical assets, so future costs and resale values must match the first asset's; inflation and new technology are left out.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4b-07", o: "d4b", type: "num", marks: 2, diff: 2,
      stem: "Kilvaxo Co's delivery bike costs $40,000 and is replaced every 3 years. Running costs are $6,000 a year and the resale value after 3 years is $10,000. The cost of capital is 12%. What is the equivalent annual cost? Give your answer to the nearest $.",
      answer: { value: 19689, dp: 0, unit: "$" },
      steps: [
        "PV of running costs = $6,000 x 2.402 = $14,412.",
        "PV of resale value = $10,000 x 0.712 = $7,120.",
        "PV of one cycle = $40,000 + $14,412 - $7,120 = $47,292.",
        "EAC = $47,292 ÷ 2.402 = $19,689."
      ],
      why: "The PV of one cycle is the price plus the PV of running costs less the PV of the resale value; dividing by the 3-year annuity factor gives the EAC.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4b-08", o: "d4b", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about replacement analysis true or false?",
      rows: [
        "The replacement cycle with the lowest equivalent annual cost should be chosen.",
        "The replacement cycle with the lowest present value of costs should be chosen.",
        "Equivalent annual cost = PV of the costs of one cycle ÷ annuity factor for the cycle's length.",
        "Equivalent annual benefit = NPV x annuity factor for the project's life."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Cycles are compared by their cost per year, the EAC, because longer cycles naturally have higher PVs. Both EAC and EAB divide a present value by the annuity factor.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4b-09", o: "d4b", type: "mc", marks: 2, diff: 1,
      stem: "For a project that would be repeated at the end of its life, the equivalent annual benefit is ________. Which words correctly complete this sentence?",
      options: [
        "the NPV multiplied by the annuity factor for its life",
        "the NPV divided by its life in years",
        "the NPV divided by the annuity factor for its life",
        "the annual cash inflow less annual depreciation"
      ],
      answer: 2,
      wrong: { 0: "Multiplying makes the figure larger than the NPV; the even annual amount is found by dividing.", 1: "Dividing by years ignores the time value of money.", 3: "Depreciation is not a cash flow and is not used in discounted cash flow appraisal." },
      why: "The EAB is the even annual cash flow over the project's life with a PV equal to its NPV, so EAB = NPV ÷ annuity factor.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4b-10", o: "d4b", type: "mc", marks: 2, diff: 2,
      stem: "Nadia, a manager at Corzanti Co, has found that replacing its machines every two years gives the lowest equivalent annual cost. Which of the following would make her result LEAST reliable?",
      options: [
        "Running costs that are known for each year of use",
        "A cost of capital that is expected to stay the same",
        "Resale values taken from a well-established second-hand market",
        "Rapid improvements in the technology of new machines"
      ],
      answer: 3,
      wrong: { 0: "Reliable running costs support the result.", 1: "A steady cost of capital matches the method's assumption.", 2: "Well-supported resale values support the result." },
      why: "EAC assumes each machine is replaced by an identical one. If new machines are improving quickly, later replacements will differ in cost and performance, so the analysis may mislead.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4b-11", o: "d4b", type: "num", marks: 2, diff: 2,
      stem: "Lanzovir Co's project costs $90,000 now and generates $48,000 a year for 3 years; it could be repeated at the end of its life. The cost of capital is 11%. What is the project's equivalent annual benefit? Give your answer to the nearest $.",
      answer: { value: 11175, dp: 0, unit: "$" },
      steps: [
        "NPV = $48,000 x 2.444 - $90,000 = $117,312 - $90,000 = $27,312.",
        "EAB = $27,312 ÷ 2.444 = $11,175."
      ],
      why: "The EAB spreads the NPV evenly over the project's life in present value terms, so projects of different lengths can be compared.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4b-12", o: "d4b", type: "mr", marks: 2, diff: 3,
      stem: "Which TWO of the following would tend to make a longer replacement cycle more attractive, other things being equal?",
      options: [
        "Running costs that rise steeply as the asset ages",
        "A higher purchase price for each new asset",
        "Rapid improvement in the technology of new models",
        "Running costs that rise only slowly as the asset ages"
      ],
      answer: [1, 3],
      wrong: { 0: "Steeply rising running costs make older assets expensive to keep, favouring shorter cycles.", 2: "Fast-improving technology favours replacing sooner to get the better models." },
      why: "A higher price is spread over more years by a longer cycle, so it raises the EAC of short cycles most. Slowly rising running costs make keeping the asset longer cheap.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4b-13", o: "d4b", type: "mc", marks: 2, diff: 2,
      stem: "Mortavix Co has worked out the present value of the costs of one cycle of three possible replacement cycles for its forklift trucks, shown below. The cost of capital is 10%. Which cycle should it choose?",
      table: {
        caption: "Mortavix Co: PV of costs of one cycle",
        head: ["Cycle", "PV of costs ($)"],
        rows: [["Replace every 2 years", "86,000"], ["Replace every 3 years", "118,000"], ["Replace every 4 years", "149,000"]]
      },
      options: [
        "Every 2 years: EAC $49,539",
        "Every 3 years: EAC $47,447",
        "Every 4 years: EAC $47,003",
        "Every 4 years: EAC $37,250"
      ],
      answer: 2,
      wrong: { 0: "This cycle has the lowest PV but the highest cost per year.", 1: "Its EAC is correct but above the 4-year cycle's.", 3: "This divides the PV by 4 years instead of the annuity factor of 3.170." },
      why: "EACs: $86,000 ÷ 1.736 = $49,539; $118,000 ÷ 2.487 = $47,447; $149,000 ÷ 3.170 = $47,003. The 4-year cycle costs least per year.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4b-14", o: "d4b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about replacement decisions. (1) The equivalent annual cost spreads the PV of one cycle's costs evenly over the cycle's years, allowing for the time value of money. (2) The best replacement cycle is the one with the highest equivalent annual cost. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: the cycle with the lowest cost per year is best.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: that is what dividing by the annuity factor does." },
      why: "The EAC is the even annual cost with the same PV as one cycle; the cheapest cycle per year, the lowest EAC, is chosen.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4b-15", o: "d4b", type: "mc", marks: 2, diff: 3,
      stem: "Nezzarik Co has found that a 3-year replacement cycle for its coaches has an EAC of $41,850 and a 2-year cycle an EAC of $42,370. The manufacturer has announced a new model in two years' time that will cost much less to run. Which advice is most appropriate?",
      options: [
        "Keep the 3-year cycle, as the EAC method has already allowed for new models",
        "Consider the 2-year cycle, to get the cheaper model sooner",
        "Use a 1-year cycle, as the shortest cycle always gives the newest technology",
        "Ignore the new model, as it does not change any cash flow"
      ],
      answer: 1,
      wrong: { 0: "EAC assumes identical replacements; it has not allowed for the new model.", 2: "The shortest cycle is not automatically best; its cost per year must still be weighed.", 3: "Lower running costs of the new model are cash flows that would change the analysis." },
      why: "EAC rests on identical replacement. When technology changes, the analysis should be redone with the new model's costs; a gap of $520 a year is small against lower running costs.",
      rev: ["solve", "fact"]
    },
    // d4c: capital rationing
    {
      id: "d4c-01", o: "d4c", type: "num", marks: 2, diff: 2,
      stem: "Okravelt Co has $500,000 to invest this year and cannot raise more. The four independent projects below are divisible, with NPV in proportion to the fraction taken. What is the highest total NPV it can achieve? Give your answer to the nearest $.",
      table: {
        caption: "Okravelt Co: projects",
        head: ["Project", "Initial investment ($)", "NPV ($)"],
        rows: [["A", "200,000", "60,000"], ["B", "150,000", "30,000"], ["C", "250,000", "100,000"], ["D", "100,000", "35,000"]]
      },
      answer: { value: 180000, dp: 0, unit: "$" },
      steps: [
        "Profitability index (NPV ÷ investment): A 0.30, B 0.20, C 0.40, D 0.35. Order: C, D, A, B.",
        "C uses $250,000 and D $100,000, leaving $150,000.",
        "Take $150,000 ÷ $200,000 = 75% of A: NPV $45,000.",
        "Total NPV = $100,000 + $35,000 + $45,000 = $180,000."
      ],
      why: "With divisible projects and one period of shortage, ranking by NPV per $1 of capital gives the highest total NPV from the capital available.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4c-02", o: "d4c", type: "mc", marks: 2, diff: 3,
      stem: "Pevzarro Co has $400,000 to invest this year. Its four independent projects below are indivisible: each must be taken whole or not at all. Which combination should Pevzarro choose?",
      table: {
        caption: "Pevzarro Co: projects",
        head: ["Project", "Initial investment ($)", "NPV ($)"],
        rows: [["P", "100,000", "20,000"], ["Q", "300,000", "90,000"], ["R", "200,000", "56,000"], ["S", "200,000", "58,000"]]
      },
      options: [
        "Q and P: NPV $110,000",
        "R and S: NPV $114,000",
        "Q and R: NPV $146,000",
        "Q, S and P: NPV $168,000"
      ],
      answer: 1,
      wrong: { 0: "This follows the profitability index order (Q has the highest, 0.30) and fills the rest with P, but R and S together give more.", 2: "Q and R cost $500,000, more than the $400,000 available.", 3: "These cost $600,000, more than the $400,000 available." },
      why: "With indivisible projects, test each combination within $400,000: Q + P $110,000, R + S $114,000, R + P $76,000, S + P $78,000. R and S give the highest total NPV.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4c-03", o: "d4c", type: "num", marks: 2, diff: 1,
      stem: "Quazentra Co measures the profitability index as the PV of a project's future cash flows divided by its initial investment. A project costs $300,000 now and the PV of its future cash flows is $345,000. What is its profitability index? Give your answer to two decimal places.",
      answer: { value: 1.15, dp: 2, unit: "" },
      steps: ["Profitability index = $345,000 ÷ $300,000 = 1.15."],
      why: "On this definition a PI above 1 means a positive NPV: each $1 invested returns $1.15 in present value. It ranks projects in the same order as NPV ÷ investment.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4c-04", o: "d4c", type: "match", marks: 2, diff: 1,
      stem: "For each cause of a shortage of capital, is the result hard or soft capital rationing?",
      rows: [
        "Banks refuse to lend because the company's gearing is already high",
        "The board limits spending so that no new shares need be issued",
        "Investors will not subscribe for new shares while the stock market is depressed",
        "Head office gives each division a fixed capital budget to keep control"
      ],
      cols: ["Hard rationing", "Soft rationing"],
      answer: [0, 1, 0, 1],
      why: "Hard rationing comes from outside the company, from lenders and the markets. Soft rationing is a limit the company's own managers choose to set.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4c-05", o: "d4c", type: "mc", marks: 2, diff: 2,
      stem: "Redvaxi Co faces capital rationing this year. Its projects are divisible. In what order should they be taken on?",
      table: {
        caption: "Redvaxi Co: projects",
        head: ["Project", "Initial investment ($)", "NPV ($)"],
        rows: [["W", "400,000", "80,000"], ["X", "100,000", "30,000"], ["Y", "250,000", "62,500"], ["Z", "50,000", "8,000"]]
      },
      options: ["W, Y, X, Z", "Z, X, Y, W", "X, Y, W, Z", "X, W, Y, Z"],
      answer: 2,
      wrong: { 0: "This ranks by NPV alone, which favours large projects regardless of the capital they use.", 1: "This ranks by the smallest investment first, ignoring the NPV each earns.", 3: "W's PI (0.20) is below Y's (0.25), so Y comes before W." },
      why: "PI (NPV ÷ investment): X 0.30, Y 0.25, W 0.20, Z 0.16. Under capital rationing, divisible projects are ranked by NPV per $1 of the scarce capital.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4c-06", o: "d4c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are reasons for soft capital rationing?",
      options: [
        "Lenders consider the company too risky to lend to",
        "Managers do not want to dilute control by issuing new shares",
        "Investors will not buy new shares in a depressed stock market",
        "Managers wish to avoid taking on more fixed interest payments",
        "Government controls limit how much banks may lend"
      ],
      answer: [1, 3],
      wrong: { 0: "A lender's refusal is imposed from outside: hard rationing.", 2: "Investors' unwillingness limits what the company can raise from outside: hard rationing.", 4: "A limit on bank lending set by the government comes from outside the company: hard rationing." },
      why: "Soft rationing is a limit the company's own managers choose, for example to protect control or avoid more interest commitments; hard rationing comes from lenders and markets.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-07", o: "d4c", type: "mc", marks: 2, diff: 1,
      stem: "Ranking projects by profitability index under capital rationing assumes that the projects are ________. Which words correctly complete this sentence?",
      options: [
        "divisible, with NPV in proportion",
        "mutually exclusive",
        "indivisible, to be taken whole or not at all",
        "of equal length"
      ],
      answer: 0,
      wrong: { 1: "The basic method assumes independent projects; mutually exclusive ones need each alternative tested.", 2: "With indivisible projects, combinations must be tested instead of following the PI ranking.", 3: "Projects of any length can be ranked by PI." },
      why: "PI ranking takes the best project per $1 first and a fraction of the last one funded, which only works if fractions can be taken and earn a proportional NPV.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4c-08", o: "d4c", type: "num", marks: 2, diff: 2,
      stem: "Sedrovin Co has $300,000 available for investment this year. It can invest in the following divisible, independent projects, with NPV in proportion to the fraction taken: E costs $120,000 (NPV $30,000); F costs $200,000 (NPV $44,000); G costs $80,000 (NPV $24,000). What is the highest total NPV it can earn? Give your answer to the nearest $.",
      answer: { value: 76000, dp: 0, unit: "$" },
      steps: [
        "PI (NPV ÷ investment): E 0.25, F 0.22, G 0.30. Order: G, E, F.",
        "G ($80,000) and E ($120,000) use $200,000, leaving $100,000.",
        "Take $100,000 ÷ $200,000 = 50% of F: NPV $22,000.",
        "Total NPV = $24,000 + $30,000 + $22,000 = $76,000."
      ],
      why: "Fund the projects with the highest NPV per $1 of capital first, then a fraction of the next, so every dollar of the scarce capital earns as much as it can.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4c-09", o: "d4c", type: "mc", marks: 2, diff: 2,
      stem: "Tilzavor Co has $300,000 to invest this year. Its divisible, independent projects are: H costs $150,000 (NPV $45,000); I costs $100,000 (NPV $40,000); J costs $200,000 (NPV $50,000). What is the highest total NPV Tilzavor can earn?",
      options: ["$80,000", "$90,000", "$97,500", "$135,000"],
      answer: 2,
      wrong: { 0: "This ranks by NPV: J first, then two-thirds of H.", 1: "This treats the projects as indivisible (J and I); because they are divisible, more can be earned.", 3: "This takes all three projects, which would cost $450,000." },
      why: "PIs: I 0.40, H 0.30, J 0.25. Take I and H ($250,000), then $50,000 ÷ $200,000 = 25% of J: NPV $40,000 + $45,000 + $12,500 = $97,500.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4c-10", o: "d4c", type: "mc", marks: 2, diff: 3,
      stem: "Upravix Co has $400,000 to invest this year. Its divisible projects are below; K and N are mutually exclusive, so at most one of them can be taken. What is the highest total NPV Upravix can earn?",
      table: {
        caption: "Upravix Co: projects",
        head: ["Project", "Initial investment ($)", "NPV ($)"],
        rows: [["K", "200,000", "70,000"], ["L", "160,000", "48,000"], ["M", "100,000", "25,000"], ["N", "150,000", "51,000"]]
      },
      options: ["$136,000", "$128,000", "$121,500", "$118,000"],
      answer: 1,
      wrong: { 0: "This takes both K and N, which are mutually exclusive.", 2: "This is the best plan with N instead of K, which earns less.", 3: "This takes K and L only, leaving $40,000 unused; M is divisible, so part of it can be taken." },
      why: "With K: K, L, then $40,000 of M (40%): $70,000 + $48,000 + $10,000 = $128,000. With N: N, L, then 90% of M: $121,500. Choose the plan with K.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4c-11", o: "d4c", type: "mc", marks: 2, diff: 2,
      stem: "Lowenna, finance director of Verzolo Co, expects the company to be short of capital this year only; next year it expects to raise whatever it needs. Which description fits Verzolo's situation, and which method suits it?",
      options: [
        "Single-period: rank divisible projects by PI",
        "Multi-period: rank divisible projects by profitability index",
        "Single-period rationing: rank projects by NPV alone",
        "No rationing: accept every project with a positive NPV this year"
      ],
      answer: 0,
      wrong: { 1: "The shortage lasts one year only, so it is single-period; and the PI method does not handle several periods of shortage.", 2: "Ranking by NPV alone ignores how much of the scarce capital each project uses.", 3: "This year capital is limited, so not every positive-NPV project can be funded." },
      why: "A shortage in one period only is single-period rationing, for which ranking divisible projects by NPV per $1 of capital gives the highest total NPV.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4c-12", o: "d4c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about capital rationing true or false?",
      rows: [
        "With indivisible projects, ranking by profitability index may not give the highest total NPV.",
        "Under capital rationing, the projects with the highest NPVs should always be chosen first.",
        "Profitability index ranking can deal with a shortage of capital lasting several years.",
        "A project with a profitability index above zero, measured as NPV ÷ investment, has a positive NPV."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "PI order can leave capital idle when projects must be taken whole. NPV alone ignores the capital used. The PI method handles one period only. NPV ÷ investment is positive exactly when the NPV is.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4c-13", o: "d4c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are limitations of ranking divisible projects by profitability index?",
      options: [
        "It ignores the time value of money",
        "Projects may not be divisible in practice",
        "It favours large projects over small ones",
        "It deals with a shortage of capital in one period only",
        "It cannot be used when NPVs are positive"
      ],
      answer: [1, 3],
      wrong: { 0: "The PI is built from NPVs or present values, so time value is included.", 2: "Ranking by NPV favours large projects; the PI corrects for size.", 4: "The method is used precisely to choose among projects with positive NPVs." },
      why: "Many real projects cannot be taken in part, and the method looks at one period's shortage; it also assumes projects are independent and their cash flows certain.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4c-14", o: "d4c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) Under hard capital rationing, the limit on capital is set by the company's own managers. (2) A soft limit may be relaxed by the board if an exceptionally good project appears. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: a limit set by managers is soft rationing.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: a soft limit is the board's own choice and can be changed." },
      why: "Hard rationing is imposed from outside by lenders and investors; soft rationing is an internal limit, which managers can relax.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4c-15", o: "d4c", type: "num", marks: 2, diff: 2,
      stem: "Warvexi Co's project costs $250,000 now and will generate $90,000 a year for 4 years. The cost of capital is 8%. What is its profitability index, measured as NPV ÷ initial investment? Give your answer to two decimal places.",
      answer: { value: 0.19, dp: 2, unit: "" },
      steps: [
        "PV of inflows = $90,000 x 3.312 = $298,080.",
        "NPV = $298,080 - $250,000 = $48,080.",
        "PI = $48,080 ÷ $250,000 = 0.19."
      ],
      why: "On this definition the PI is the NPV earned per $1 invested: here about 19 cents.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4a-15", o: "d4a", type: "mc", marks: 2, diff: 2,
      stem: "Larkspur Trust, a charity that pays no tax, can lease a minibus for four years at $50,000 a year, payable at the start of each year, or borrow at 8% a year to buy it. Annuity factors at 8% are 2.577 for three years and 3.312 for four years. What is the present value of the cost of leasing, at the cost of borrowing?",
      options: ["$165,600", "$215,600", "$128,850", "$178,850"],
      answer: 3,
      wrong: { 0: "This treats the payments as made at the end of each year (years 1 to 4); in advance they fall at years 0 to 3.", 1: "This adds a year 0 payment to four more, five payments in all, instead of four.", 2: "This leaves out the payment at year 0, discounting only the three later payments." },
      why: "Payments in advance fall at years 0, 1, 2 and 3: $50,000 x (1 + 2.577) = $50,000 x 3.577 = $178,850. With no tax, the discount rate is the pre-tax cost of borrowing, 8%.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4b-16", o: "d4b", type: "mc", marks: 2, diff: 2,
      stem: "Quarles Co must choose between two machines for a five-year contract; neither will be replaced when the contract ends. Machine X has a present value of costs of $412,000 over the five years, and Machine Y of $398,000. Both last exactly five years. Consider these statements. 1: Because both cover the same five years, the machine with the lower PV of costs also has the lower equivalent annual cost. 2: Equivalent annual cost must be used whenever costs differ from year to year. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: EAC is needed when the options have different lives, not because costs vary from year to year.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: dividing both PVs by the same 5-year annuity factor keeps their order." },
      why: "EAC is used to compare cycles or assets of different lengths. With equal lives, both PVs are divided by the same annuity factor, so comparing PVs directly gives the same choice: Machine Y.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4b-17", o: "d4b", type: "match", marks: 2, diff: 2,
      stem: "Hallam Co is deciding whether to replace its delivery vans every one, two or three years, and has calculated the equivalent annual cost of each cycle. A board member asks what lies behind the method. Is each statement about the method true or false?",
      rows: [
        "Each cycle is assumed to be repeated indefinitely",
        "The PV of a cycle's costs is divided by the annuity factor for its length",
        "The cycle with the lowest equivalent annual cost is chosen",
        "The method assumes vans are replaced by identical vans"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 0, 0],
      why: "All four are true. EAC turns each cycle's PV of costs into an even annual amount by dividing by the annuity factor; assuming each cycle repeats with identical vans, the lowest EAC gives the lowest cost over time.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-16", o: "d4c", type: "mc", marks: 2, diff: 3,
      stem: "Bexley Co has $600,000 to invest now and four indivisible projects. P costs $300,000 (NPV $90,000), Q costs $250,000 (NPV $70,000), R costs $200,000 (NPV $64,000) and S costs $350,000 (NPV $100,000). Q and R are mutually exclusive. Unused funds earn nothing. Which combination should Bexley choose?",
      options: ["P and R", "R and S", "Q and S", "P and Q"],
      answer: 2,
      wrong: { 0: "This follows profitability index order (R 0.32, P 0.30); with indivisible projects PI ranking can leave a better combination unused. NPV $154,000.", 1: "R and S fit within $600,000 but give only $164,000.", 3: "P and Q fit but give only $160,000." },
      why: "Test combinations within $600,000: P+Q $160,000, P+R $154,000, Q+S $170,000, R+S $164,000 (P+S costs $650,000; Q+R is not allowed). Q and S give the highest total NPV, $170,000.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-d4-01", area: "d", o: ["d4c"],
      scenario: "Havrolinde Co has identified four independent projects, shown below, but has only $600,000 to invest this year. Its bank has refused further lending until the company's gearing falls, and the board will not issue new shares because the founding family wants to keep control. Capital is expected to be freely available again next year. The finance director measures the profitability index as NPV ÷ initial investment.",
      table: {
        caption: "Havrolinde Co: projects",
        head: ["Project", "Initial investment ($)", "NPV ($)"],
        rows: [["A", "200,000", "52,000"], ["B", "300,000", "84,000"], ["C", "250,000", "60,000"], ["D", "150,000", "45,000"]]
      },
      items: [
        {
          id: "mtq-d4-01-1", type: "mc", marks: 2, diff: 1,
          stem: "If the projects are divisible, in what order should Havrolinde take them on?",
          options: ["B, C, A, D", "D, A, C, B", "C, A, B, D", "D, B, A, C"],
          answer: 3,
          wrong: { 0: "This ranks by NPV alone, which ignores how much capital each project uses.", 1: "This ranks by the smallest investment first, ignoring the NPV each earns.", 2: "This ranks by investment ÷ NPV, highest first: the inverse of the profitability index." },
          why: "PIs: A $52,000 ÷ $200,000 = 0.26; B 0.28; C 0.24; D 0.30. The order is D, B, A, C.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d4-01-2", type: "num", marks: 2, diff: 2,
          stem: "If the projects are divisible, with NPV in proportion to the fraction taken, what is the highest total NPV Havrolinde can earn this year? Give your answer to the nearest $.",
          answer: { value: 168000, dp: 0, unit: "$" },
          steps: [
            "Order by PI: D (0.30), B (0.28), A (0.26), C (0.24).",
            "D ($150,000) and B ($300,000) use $450,000, leaving $150,000.",
            "Take $150,000 ÷ $200,000 = 75% of A: NPV $39,000.",
            "Total NPV = $45,000 + $84,000 + $39,000 = $168,000."
          ],
          why: "With divisible projects, funding them in order of NPV per $1 of capital, with a fraction of the last, gives the highest total NPV.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d4-01-3", type: "mc", marks: 2, diff: 3,
          stem: "If instead each project must be taken whole or not at all, which combination should Havrolinde choose?",
          options: ["B and D: NPV $129,000", "A, C and D: NPV $157,000", "B and C: NPV $144,000", "A, B and D: NPV $181,000"],
          answer: 1,
          wrong: { 0: "This follows the PI ranking and stops when A no longer fits, leaving $150,000 unused.", 2: "This picks the two largest NPVs; another combination within the limit gives more.", 3: "These cost $650,000, more than the $600,000 available." },
          why: "Combinations within $600,000 include A + C + D ($600,000, NPV $157,000), B + C ($550,000, $144,000), A + B ($500,000, $136,000) and B + D ($450,000, $129,000). A + C + D gives the most.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d4-01-4", type: "match", marks: 2, diff: 1,
          stem: "Is each of the following causes of Havrolinde's shortage of capital an example of hard or soft capital rationing?",
          rows: ["The bank's refusal to lend more until gearing falls", "The board's refusal to issue new shares"],
          cols: ["Hard rationing", "Soft rationing"],
          answer: [0, 1],
          why: "The bank's refusal is imposed from outside the company, so it is hard rationing. The board's decision not to issue shares, to protect the family's control, is a limit the company sets itself: soft rationing.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d4-01-5", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO of the following are limitations of the profitability index approach for Havrolinde's decision?",
          options: [
            "In practice Havrolinde may not be able to take a fraction of a project",
            "The profitability index ignores the time value of money",
            "The approach looks only at this year's shortage of capital",
            "The profitability index favours the largest projects",
            "Projects with a positive NPV should be rejected under this approach"
          ],
          answer: [0, 2],
          wrong: { 1: "The PI is based on NPVs, so time value is included.", 3: "Ranking by NPV favours large projects; the PI measures NPV per $1, which corrects for size.", 4: "All four projects have positive NPVs; the approach chooses among them because capital is short." },
          why: "The PI method assumes divisible projects and a single period of shortage. It also assumes the projects are independent and their figures certain.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ],
  cr: [
    {
      id: "cr-d4-01", area: "d", o: ["d4a"],
      scenario: "Kelzanor Co makes precision parts for the aerospace industry. It has won a 4-year contract that needs a new computer-controlled milling machine. The board has already appraised the contract at the company's weighted average cost of capital of 11% and found that it has a positive NPV, so the machine will be acquired. The only question is how to finance it, and two options are available. Option 1 is to borrow to buy. The machine would cost $360,000 at the start of the contract, paid from a 4-year bank loan at a fixed interest rate of 8% a year before tax. Kelzanor would claim tax-allowable depreciation at 25% a year on a reducing balance basis, starting in the year of purchase, with a balancing allowance in the year of sale. The machine is expected to be sold for $70,000 at the end of year 4. Option 2 is to lease the machine for 4 years from Pelvoran Leasing at $95,000 a year, payable at the start of each year. The lease cannot be cancelled, and at the end of the lease the machine goes back to the lessor. Maintenance would be Kelzanor's responsibility under either option and would cost the same. Kelzanor pays tax at 25%. Tax is paid, and tax relief received, one year after the year in which the taxable profit, allowance or payment arises: for this analysis, tax saved on the allowance for year 1 is received in year 2, and tax relief on each lease payment is received one year after that payment is made. The customer has said it may extend the contract by two years if the work goes well. The machine's technology is changing, and newer models are expected within three or four years. The finance director has asked an assistant to compare the two options.",
      table: {
        caption: "Kelzanor Co: key figures",
        head: ["Item", "Option 1: borrow to buy", "Option 2: lease"],
        rows: [
          ["Cost or payment", "$360,000 at year 0", "$95,000 a year, years 0 to 3"],
          ["Pre-tax cost of borrowing", "8% a year", "–"],
          ["Tax-allowable depreciation", "25% reducing balance", "Claimed by the lessor"],
          ["Residual value", "$70,000 at year 4", "None to Kelzanor"],
          ["Tax rate", "25%, one year in arrears", "25%, one year in arrears"]
        ]
      },
      items: [
        {
          id: "cr-d4-01-1", type: "fill", marks: 6, diff: 2, unit: "$",
          stem: "Calculate the present value of the cost of Option 1, borrowing to buy. Discount at the appropriate rate, using the 3-decimal discount factors from the tables, and give the money amounts to the nearest $.",
          lines: [
            { t: "After-tax cost of borrowing used as the discount rate (%)", gap: { value: 6, dp: 0 } },
            { t: "Purchase cost, year 0", v: 360000 },
            { t: "Tax saved by the year 1 allowance, received in year 2", gap: { value: 22500, dp: 0 } },
            { t: "Tax saved by the year 2 allowance, received in year 3", gap: { value: 16875, dp: 0 } },
            { t: "Tax saved by the year 3 allowance, received in year 4", gap: { value: 12656, dp: 0 } },
            { t: "Tax saved by the balancing allowance for year 4, received in year 5", gap: { value: 20469, dp: 0 } },
            { t: "Residual value received, year 4", v: 70000 },
            { t: "Present value of the cost of borrowing to buy", gap: { value: 245046, dp: 0 }, total: true }
          ],
          steps: [
            "Discount rate = 8% x (1 - 0.25) = 6%: factors 0.943, 0.890, 0.840, 0.792, 0.747 for years 1 to 5.",
            "Allowances: year 1 $360,000 x 25% = $90,000; year 2 $270,000 x 25% = $67,500; year 3 $202,500 x 25% = $50,625.",
            "Tax written-down value after year 3 = $151,875; balancing allowance = $151,875 - $70,000 = $81,875.",
            "Tax saved at 25%: $22,500 (year 2), $16,875 (year 3), $12,656 (year 4), $20,469 (year 5).",
            "PVs of tax saved: $22,500 x 0.890 = $20,025; $16,875 x 0.840 = $14,175; $12,656.25 x 0.792 = $10,024; $20,468.75 x 0.747 = $15,290; total $59,514.",
            "PV of residual value = $70,000 x 0.792 = $55,440.",
            "PV of cost = $360,000 - $59,514 - $55,440 = $245,046."
          ],
          why: "The cost of borrowing to buy is the price less the tax saved by tax-allowable depreciation and the residual value, discounted at the after-tax cost of borrowing; the loan interest is not a separate cash flow.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-d4-01-2", type: "fill", marks: 4, diff: 2, unit: "$",
          stem: "Calculate the present value of the cost of Option 2, leasing, at the after-tax cost of borrowing, using the 3-decimal factors from the tables. Give each amount to the nearest $.",
          lines: [
            { t: "Lease payment, each of years 0 to 3", v: 95000 },
            { t: "Present value of the lease payments", gap: { value: 348935, dp: 0 } },
            { t: "Tax relief on each lease payment, received in each of years 1 to 4", gap: { value: 23750, dp: 0 } },
            { t: "Present value of the tax relief", gap: { value: 82294, dp: 0 } },
            { t: "Present value of the cost of leasing", gap: { value: 266641, dp: 0 }, total: true }
          ],
          steps: [
            "Discount rate = 8% x (1 - 0.25) = 6%.",
            "PV of payments at years 0 to 3 = $95,000 x (1 + 2.673) = $95,000 x 3.673 = $348,935.",
            "Tax relief = $95,000 x 25% = $23,750 a year, years 1 to 4.",
            "PV of tax relief = $23,750 x 3.465 = $82,294.",
            "PV of cost of leasing = $348,935 - $82,294 = $266,641."
          ],
          why: "The lessee pays the lease in advance and gets tax relief on each payment a year later; the lessor, as owner, claims the allowances.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-d4-01-3", type: "write", marks: 10, diff: 2,
          stem: "Using your answers to tasks 1 and 2, advise Kelzanor Co whether to lease the machine or borrow to buy it. Your answer should explain the choice of discount rate and discuss the other factors the board should consider.",
          guide: [
            { p: "Borrowing to buy has the lower PV of cost (about $245,000 against $267,000), so it is cheaper by about $21,600 and is preferred on financial grounds.", m: 1 },
            { p: "The after-tax cost of borrowing (6%) is used because leasing is a substitute for borrowing, with similar risk to the lender; the comparison is a financing decision.", m: 1 },
            { p: "The investment decision was made separately at the WACC of 11%; the financing choice does not change whether the machine is worth acquiring.", m: 1 },
            { p: "Interest on the loan is not shown separately: discounting at the cost of borrowing allows for it.", m: 1 },
            { p: "Maintenance costs the same under both options, so it is not relevant to the choice.", m: 1 },
            { p: "The result depends on the $70,000 residual value: each $1 less lowers its PV by $0.792 but raises the balancing allowance, saving 0.25 x 0.747 = $0.187, a net $0.605; so a fall of about $35,700 (to about $34,000, roughly half) would remove the advantage of buying; with newer models coming, resale value is uncertain.", m: 1 },
            { p: "Buying leaves the risk of obsolescence with Kelzanor; but as the lease cannot be cancelled and runs for the whole contract, leasing gives little protection either.", m: 1 },
            { p: "Ownership gives flexibility if the contract is extended by two years: Kelzanor can keep using the machine, while the lease would have to be renegotiated or the machine returned.", m: 1 },
            { p: "The analysis assumes Kelzanor has enough taxable profits to use the allowances and lease relief when expected; if not, the timing and value of the tax savings change.", m: 1 },
            { p: "Borrowing $360,000 raises gearing and may bring covenants; but under IFRS 16 the lease would also appear as a liability, so the effect on reported gearing is similar.", m: 1 },
            { p: "The fixed loan rate of 8% removes interest rate risk; the bank's willingness to lend should be confirmed.", m: 1 },
            { p: "Buying needs the loan in place at the start; leasing spreads payments, which may help if cash or borrowing capacity is tight.", m: 1 },
            { p: "The lease terms may be negotiable: Kelzanor could seek lower payments, an upgrade clause or an option to extend for two years.", m: 1 },
            { p: "A clear recommendation: borrow to buy, unless the residual value is likely to fall sharply or the company cannot use the tax allowances.", m: 1 }
          ],
          model: "On the figures, Kelzanor should borrow to buy the machine. The present value of the cost of buying is $245,046, against $266,641 for leasing, so buying is cheaper by about $21,600, around 8% of the cost of leasing. Both options are discounted at the after-tax cost of borrowing of 6% (8% x (1 - 0.25)). This is the right rate because the lease is an alternative to borrowing: it commits Kelzanor to a fixed series of payments, much like a loan, so its risk is that of debt, not that of the business. The investment decision has already been taken separately at the WACC of 11%, and the choice of finance does not change whether the machine is worth having. For the same reason the loan interest is not shown as a cash flow, since discounting at the cost of borrowing already charges for it, and maintenance is ignored because it costs the same under both options. The board should consider several other factors before deciding. First, the advantage of buying rests on the residual value of $70,000, whose present value is $55,440. Each $1 less on resale lowers that present value by $0.792 but raises the balancing allowance, saving tax worth 0.25 x 0.747 = $0.187, so the net loss is about $0.605. If the machine sold for about $35,700 less than expected, roughly half the estimate, the advantage would disappear, and with newer models expected within three or four years the second-hand value is genuinely uncertain. Second, buying leaves the risk of obsolescence with Kelzanor. Normally leasing can pass this risk to the lessor, but this lease cannot be cancelled and runs for the whole contract, so it offers little protection. Third, ownership gives flexibility: if the customer extends the contract by two years, Kelzanor can simply keep using its own machine, whereas under the lease it would have to renegotiate or hand the machine back. Fourth, the analysis assumes Kelzanor has enough taxable profits to use the tax-allowable depreciation and the relief on lease payments when expected; if it made losses, the savings would come later and be worth less. Fifth, the loan of $360,000 will raise gearing and may come with covenants, although under IFRS 16 the lease would also be shown as a liability, so reported gearing would be affected in a similar way. The fixed rate of 8% protects Kelzanor from rising interest rates, but the bank's offer should be confirmed. Finally, the lease terms may be open to negotiation: lower payments, an upgrade clause or an option to extend would make leasing more attractive. I recommend that Kelzanor borrows to buy the machine, provided the residual value estimate is reasonable and the company expects to be able to use the tax allowances; the possible extension of the contract adds to the case for owning.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    },
    {
      id: "cr-d4-02", area: "d", o: ["d4c", "d1c", "d1a"],
      scenario: "Thornbury Co makes specialist packaging machinery. Its share price fell by 30% last year after a profit warning, and its bank has said it will lend no more than $1,000,000 this year because the company is close to the gearing limit in its loan covenants. The board has identified five projects, each needing all its investment now (year 0). The projects are independent, except that A and C would both use the only free site, so at most one of them can go ahead. No further capital will be needed after year 0, and the shortage is expected to last for this year only. Unused funds would earn nothing. The NPVs below were calculated at Thornbury's cost of capital of 10%; ignore tax. The finance team prepared Project E's figures from a profit forecast: E needs equipment costing $400,000 with a four-year life and no scrap value, depreciated on a straight-line basis, and is forecast to earn an accounting profit of $60,000 a year after depreciation. All of E's other income and costs are cash. Thornbury's board has always judged projects mainly by return on capital employed (ROCE), using average investment, and requires a ROCE of at least 20%. The operations director, Ffion, has asked why the board cannot simply take the projects with the highest NPVs.",
      table: {
        caption: "Thornbury Co: proposed projects",
        head: ["Project", "Investment at year 0 ($)", "NPV at 10% ($)"],
        rows: [["A", 300000, 75000], ["B", 400000, 88000], ["C", 250000, 70000], ["D", 350000, 63000], ["E", 400000, 107200]]
      },
      items: [
        {
          id: "cr-d4-02-1", type: "fill", marks: 4, diff: 2, unit: "$",
          stem: "Complete the following for Project E, working from its profit forecast.",
          lines: [
            { t: "Forecast accounting profit a year", v: 60000 },
            { t: "Annual depreciation added back", gap: { value: 100000, dp: 0 } },
            { t: "Annual cash flow, years 1 to 4", gap: { value: 160000, dp: 0 }, total: true },
            { t: "Average investment", gap: { value: 200000, dp: 0 } },
            { t: "ROCE on average investment (%)", gap: { value: 30, dp: 0 } }
          ],
          steps: [
            "Depreciation = $400,000 ÷ 4 = $100,000 a year, a non-cash charge.",
            "Cash flow = profit + depreciation = $60,000 + $100,000 = $160,000 a year.",
            "Average investment = ($400,000 + $0 scrap) ÷ 2 = $200,000.",
            "ROCE = average profit ÷ average investment = $60,000 ÷ $200,000 = 30%.",
            "Check of the NPV in the table: $160,000 x 3.170 (4-year annuity factor at 10%) - $400,000 = $107,200."
          ],
          why: "Profit becomes cash flow by adding back depreciation, which is not cash. ROCE, unlike NPV, uses the accounting profit after depreciation.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-d4-02-2", type: "fill", marks: 6, diff: 2, unit: "$",
          stem: "Assume for this task that every project is divisible (any fraction can be taken, with NPV in proportion), and that A and C are both allowed. Complete the profitability index (NPV ÷ investment, to two decimal places) of each project and the highest total NPV that $1,000,000 can earn.",
          lines: [
            { t: "Profitability index, A", gap: { value: 0.25, dp: 2 } },
            { t: "Profitability index, B", gap: { value: 0.22, dp: 2 } },
            { t: "Profitability index, C", gap: { value: 0.28, dp: 2 } },
            { t: "Profitability index, D", gap: { value: 0.18, dp: 2 } },
            { t: "Profitability index, E", gap: { value: 0.27, dp: 2 } },
            { t: "Highest total NPV from $1,000,000", gap: { value: 263200, dp: 0 }, total: true }
          ],
          steps: [
            "PIs: A 75,000 ÷ 300,000 = 0.25; B 88,000 ÷ 400,000 = 0.22; C 70,000 ÷ 250,000 = 0.28; D 63,000 ÷ 350,000 = 0.18; E 107,200 ÷ 400,000 = 0.268, which is 0.27.",
            "Rank: C, E, A, B, D.",
            "Take C ($250,000, NPV $70,000), E ($400,000, $107,200) and A ($300,000, $75,000): $950,000 used.",
            "The remaining $50,000 buys 50 ÷ 400 = 12.5% of B: NPV $88,000 x 12.5% = $11,000.",
            "Total NPV = $70,000 + $107,200 + $75,000 + $11,000 = $263,200."
          ],
          why: "When capital is the limit and projects are divisible, ranking by NPV per $1 invested (the profitability index) gives the highest total NPV; ranking by NPV alone would not.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-d4-02-3", type: "fill", marks: 4, diff: 3, unit: "$",
          stem: "In fact the projects are indivisible (each must be taken whole or not at all), and A and C cannot both go ahead. Complete the following for the best use of the $1,000,000.",
          lines: [
            { t: "Best combination of projects", gap: { choose: ["C, E and A", "C, D and E", "B, C and D", "B and E"], answer: 1 } },
            { t: "Capital used by that combination", gap: { value: 1000000, dp: 0 } },
            { t: "Total NPV of that combination", gap: { value: 240200, dp: 0 }, total: true }
          ],
          steps: [
            "Combinations within $1,000,000 that do not include both A and C:",
            "C + D + E: $1,000,000, NPV $70,000 + $63,000 + $107,200 = $240,200.",
            "B + C + D: $1,000,000, NPV $221,000. B + E: $800,000, $195,200. A + E: $700,000, $182,200. A + B: $700,000, $163,000. A + D: $650,000, $138,000.",
            "C, E and A (the PI order) is not allowed, as A and C exclude each other; it would also cost $950,000.",
            "Best: C, D and E, using all $1,000,000, total NPV $240,200."
          ],
          why: "With indivisible projects, PI ranking can leave capital idle or break a constraint, so each feasible combination is tested and the one with the highest total NPV is chosen.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-d4-02-4", type: "write", marks: 6, diff: 2,
          stem: "Discuss the reasons why Thornbury Co faces capital rationing, and the usefulness of ROCE as the board's main way of appraising projects. Answer Ffion's question as part of your discussion.",
          guide: [
            { p: "This is hard capital rationing: the limit comes from outside, the bank refusing to lend more than $1,000,000.", m: 1 },
            { p: "The bank's limit follows from the gearing covenants: more debt would breach them, so lenders see Thornbury as too risky to lend to.", m: 1 },
            { p: "Equity is also hard to raise: after a 30% fall in the share price a new issue would need a large discount and dilute existing holders, and investors may not take it up.", m: 1 },
            { p: "The board may add soft rationing of its own, for example not wanting to issue shares at a depressed price; this should be identified separately.", m: 1 },
            { p: "Answer to Ffion: the highest-NPV projects (E, B and A) need $1,100,000, more than is available, so the aim is the highest total NPV from the $1,000,000: ranking by NPV per $1 (PI) or testing combinations, here C, D and E.", m: 1 },
            { p: "ROCE uses accounting profit, after depreciation, not cash flows, so it depends on accounting policies.", m: 1 },
            { p: "ROCE ignores the time value of money and when the returns arrive: E's 30% says nothing about whether its cash comes early or late.", m: 1 },
            { p: "ROCE is a percentage, so it does not show the size of the gain in wealth, and the 20% target is arbitrary rather than tied to the 10% cost of capital.", m: 1 },
            { p: "ROCE has strengths: it is simple, understood by managers, and matches the ROCE that investors and lenders see in the accounts.", m: 1 },
            { p: "ROCE gives no way to allocate scarce capital to maximise wealth; NPV with PI ranking does, so the board should move to NPV for this decision.", m: 1 },
            { p: "The PI method assumes a one-period shortage, certain cash flows and independent projects; if rationing lasts beyond this year, the choice should be revisited.", m: 1 }
          ],
          model: "Thornbury faces hard capital rationing: the limit is imposed from outside. The bank will lend no more than $1,000,000 because further borrowing would take the company past the gearing limit in its loan covenants, so in the bank's eyes more lending would be too risky. Raising equity instead is difficult: after a profit warning and a 30% fall in the share price, a share issue would have to be priced at a deep discount, would dilute existing shareholders and might not be taken up. The board may also be adding soft rationing of its own, for instance by refusing to issue shares at today's price, and it should be clear which limit is which, because a soft limit is a choice it could change. In answer to Ffion, the projects with the highest NPVs, E, B and A, would need $1,100,000, which Thornbury does not have. When capital is the scarce resource, the aim is the highest total NPV from the $1,000,000 available. If projects were divisible this would mean ranking by profitability index; as they are indivisible and A and C cannot both go ahead, the best combination is C, D and E, with a total NPV of $240,200. The board's reliance on ROCE is a weakness. ROCE uses accounting profit after depreciation rather than cash flow, so it depends on accounting policy. It ignores the time value of money, so Project E's ROCE of 30% says nothing about when its cash arrives. Being a percentage, it does not show the size of the gain in shareholder wealth, and the 20% target is not linked to the 10% cost of capital. It does have strengths: it is simple, managers understand it, and it matches the return that investors see in the accounts. But it gives no way of allocating scarce capital to create the most value. NPV with profitability index ranking, or testing combinations, does, so the board should use it for this decision, while remembering that the method assumes a one-period shortage and certain forecasts.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "cr-d4-03", area: "d", o: ["d4b", "d4a"],
      scenario: "Harrowfield Co runs a fleet of road sweepers under a long-term contract with a city council, and expects to need sweepers for the foreseeable future. A new sweeper costs $120,000. The fleet manager, Callum, has gathered the figures below for one sweeper: running costs (fuel, maintenance and repairs) rise as a machine gets older, and its resale value falls. Harrowfield can replace sweepers every one, two or three years; after three years a sweeper is no longer reliable enough for the contract. Running costs are paid at the end of each year, and a sweeper is sold at the end of the year in which it is replaced, when its replacement is bought. Harrowfield's cost of capital is 10%. Ignore tax and inflation. Discount factors at 10% are 0.909 (year 1), 0.826 (year 2) and 0.751 (year 3); annuity factors are 0.909 (1 year), 1.736 (2 years) and 2.487 (3 years). The manufacturer has also offered to lease new sweepers to Harrowfield at $60,000 a sweeper a year, payable at the start of each year, with every sweeper replaced by a new one every two years and all running costs paid by the manufacturer. The finance director, Saanvi, wants to know which replacement cycle is cheapest, whether the lease is better, and what else the board should weigh.",
      table: {
        caption: "Harrowfield Co: one sweeper",
        head: ["Year of ownership", "Running cost in the year ($)", "Resale value at the end of the year ($)"],
        rows: [["1", 20000, 80000], ["2", 28000, 60000], ["3", 38000, 35000]]
      },
      items: [
        {
          id: "cr-d4-03-1", type: "fill", marks: 8, diff: 2, unit: "$",
          stem: "Complete the present value of the costs of one cycle and the equivalent annual cost (EAC) of each replacement cycle, using the factors given. Give amounts to the nearest $.",
          lines: [
            { t: "PV of costs, replace every year", gap: { value: 65460, dp: 0 } },
            { t: "PV of costs, replace every two years", gap: { value: 111748, dp: 0 } },
            { t: "PV of costs, replace every three years", gap: { value: 163561, dp: 0 } },
            { t: "EAC, replace every year", gap: { value: 72013, dp: 0 } },
            { t: "EAC, replace every two years", gap: { value: 64371, dp: 0 } },
            { t: "EAC, replace every three years", gap: { value: 65766, dp: 0 } },
            { t: "Cheapest replacement cycle", gap: { choose: ["Every year", "Every two years", "Every three years"], answer: 1 } }
          ],
          steps: [
            "One year: $120,000 + ($20,000 - $80,000) x 0.909 = $120,000 - $54,540 = $65,460. EAC = $65,460 ÷ 0.909 = $72,013.",
            "Two years: $120,000 + $20,000 x 0.909 + ($28,000 - $60,000) x 0.826 = $120,000 + $18,180 - $26,432 = $111,748. EAC = $111,748 ÷ 1.736 = $64,371.",
            "Three years: $120,000 + $18,180 + $28,000 x 0.826 + ($38,000 - $35,000) x 0.751 = $120,000 + $18,180 + $23,128 + $2,253 = $163,561. EAC = $163,561 ÷ 2.487 = $65,766.",
            "The lowest EAC, $64,371, is for replacing every two years."
          ],
          why: "Cycles of different lengths cannot be compared by PV; dividing each cycle's PV of costs by the annuity factor for its length gives an equal annual cost, and the lowest is chosen, assuming each cycle repeats.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-d4-03-2", type: "fill", marks: 4, diff: 2, unit: "$",
          stem: "Complete the evaluation of the lease of one sweeper over a two-year cycle, using the factors given, to the nearest $.",
          lines: [
            { t: "PV of the two lease payments (years 0 and 1)", gap: { value: 114540, dp: 0 } },
            { t: "EAC of leasing", gap: { value: 65979, dp: 0 } },
            { t: "Cheaper way to provide a sweeper", gap: { choose: ["Lease from the manufacturer", "Buy and replace every two years"], answer: 1 } }
          ],
          steps: [
            "Payments in advance fall at years 0 and 1: PV = $60,000 x (1 + 0.909) = $114,540.",
            "EAC = $114,540 ÷ 1.736 (2-year annuity factor) = $65,979.",
            "Running costs are included in the lease, so this compares directly with the EAC of owning, $64,371 for a two-year cycle: buying is cheaper by about $1,600 a year."
          ],
          why: "Lease payments in advance start at year 0. Turning them into an EAC over the same two-year cycle allows a fair comparison with the cost of owning, which includes running costs.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-d4-03-3", type: "write", marks: 8, diff: 2,
          stem: "Advise Saanvi on the replacement decision. Your answer should discuss the assumptions and limitations of the equivalent annual cost method, and the other factors, financial and non-financial, the board should weigh before choosing between buying and leasing.",
          guide: [
            { p: "On the figures, buying and replacing every two years is cheapest (EAC $64,371), ahead of three years ($65,766), leasing ($65,979) and one year ($72,013).", m: 1 },
            { p: "The margins are small: two-year ownership beats three years by about $1,400 and leasing by about $1,600 a year a sweeper, so small changes in estimates could reverse the choice.", m: 1 },
            { p: "The resale values drive the result; second-hand prices for sweepers are uncertain, and a lower resale value at two years would favour a longer cycle or the lease.", m: 1 },
            { p: "EAC assumes each sweeper is replaced by an identical one for ever; new models may be cheaper to run, cleaner or required by the council, changing the costs.", m: 1 },
            { p: "The method ignores inflation and tax: running costs and prices may rise at different rates, and tax-allowable depreciation or relief on lease payments could change the ranking.", m: 1 },
            { p: "The cost of capital is assumed constant at 10%, and the analysis assumes the contract and the need for sweepers continue indefinitely.", m: 1 },
            { p: "Buy or lease is a financing choice: strictly the lease should be compared at Harrowfield's cost of borrowing, not the 10% cost of capital; at a different rate the small gap could change.", m: 1 },
            { p: "Leasing passes the risk of rising running costs and breakdowns to the manufacturer, giving fixed, predictable costs that suit a fixed-price contract.", m: 1 },
            { p: "Leasing avoids a $120,000 outlay a sweeper and the resale risk; useful if borrowing or cash is limited.", m: 1 },
            { p: "Reliability matters for the council contract: new sweepers every two years under the lease, with maintenance by the maker, may reduce penalties for missed work.", m: 1 },
            { p: "The lease's terms, length, cancellation rights and what happens if the contract ends should be checked; ownership gives freedom to sell.", m: 1 },
            { p: "A clear recommendation: buy and replace every two years, unless the board puts a high value on the lease's fixed costs and transfer of risk, which cost only about $1,600 a year more.", m: 1 }
          ],
          model: "On the figures, Harrowfield should buy its sweepers and replace them every two years. This cycle has the lowest equivalent annual cost, $64,371 a sweeper, against $65,766 for a three-year cycle, $65,979 for the lease and $72,013 for replacing every year. The margins are small, however: owning on a two-year cycle beats a three-year cycle by about $1,400 a year and the lease by about $1,600, so modest errors in the estimates could change the answer. The resale values matter most. A two-year-old sweeper is expected to fetch $60,000, but second-hand prices for specialist vehicles are uncertain, and if they were lower a longer cycle or the lease would look better. The EAC method also rests on assumptions. It assumes each sweeper is replaced by an identical one for ever, whereas newer models may be cheaper to run or cleaner, or the council may require them. It ignores inflation and tax: running costs may rise faster than prices, and tax-allowable depreciation or tax relief on lease payments could alter the ranking. It assumes the 10% cost of capital and the need for sweepers continue indefinitely, although the council contract may end. The board should also weigh other factors. Leasing passes the risk of rising running costs and breakdowns to the manufacturer and gives a fixed, predictable cost, which suits a fixed-price contract. It avoids an outlay of $120,000 a sweeper and the risk on resale, which would help if cash or borrowing is limited. Reliability matters to the contract, and new sweepers every two years maintained by their maker may reduce the risk of penalties. Against this, the lease terms, its length and the right to cancel if the contract ends need checking, while ownership leaves Harrowfield free to sell. My recommendation is to buy and replace every two years, unless the board places a high value on the lease's fixed costs and transfer of risk, which would cost only about $1,600 a year a sweeper more.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
