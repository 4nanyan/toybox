// ACCA FM part D2: Inflation and tax in DCF. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FM_DATA = window.ACCA_FM_DATA || {}).d2 = {
  lessons: {
    d2a: {
      cap: "Real and nominal",
      tldr: "Discount nominal cash flows at the nominal rate, or real cash flows at the real rate; Fisher's formula links the two rates.",
      icon: "growth",
      points: [
        { h: "Two kinds of figure", t: "**Real** cash flows are in today's prices; **nominal** (money) cash flows are in the prices of the year they arise, with inflation added." },
        { h: "Fisher's formula", t: "**(1 + i) = (1 + r)(1 + h)**: i is the nominal (money) rate, r the real rate, h the general rate of inflation. It is on the formulae sheet." },
        { h: "Match flows and rate", t: "Discount **nominal** cash flows at the **nominal** rate, or **real** cash flows at the **real** rate. Mixing them misstates the NPV." },
        { h: "Inflating a cash flow", t: "A cost of $100 in today's prices, rising at 5% a year, is $100 x 1.05 = $105 in year 1 and $100 x 1.05 x 1.05 = $110.25 in year 2." },
        { h: "Specific inflation", t: "When items rise at **different** rates (wages 6%, prices 3%), inflate each item at its own rate and use the **nominal approach**. The real approach cannot show the margin being squeezed." },
        { h: "Same answer, one case", t: "If every cash flow rises at the **general** rate, the two approaches give the **same NPV**: inflating and then deflating cancel out." },
        { h: "Table factors", t: "Discount with the tables' **3-decimal factors**, or with the factors a question gives, as the exam does. Exact factors from a calculator can move an answer by a few dollars." },
        { h: "Tax and working capital", t: "Tax savings on tax-allowable depreciation are fixed in money terms and do not rise with inflation, and working capital grows with prices. Both are easier to handle with the **nominal approach**." }
      ],
      visual: {
        kind: "compare", title: "The two approaches",
        cols: ["Nominal approach", "Real approach"],
        rows: [
          { h: "Cash flows", cells: ["Inflated to each year's prices", "In today's prices"] },
          { h: "Discount rate", cells: ["Nominal (money) rate", "Real rate"] },
          { h: "Different inflation rates", cells: ["Handled item by item", "Cannot be handled"] },
          { h: "Tax on depreciation", cells: ["Used as it stands", "Must be deflated first"] },
          { h: "General inflation only", cells: ["Same NPV", "Same NPV"] }
        ]
      },
      terms: [
        { t: "Nominal cash flow", d: "A cash flow stated in the prices of the year in which it arises, with expected inflation included." },
        { t: "Real cash flow", d: "A cash flow stated in today's prices, with the effect of inflation removed." },
        { t: "Nominal rate", d: "The money cost of capital, which includes a reward for expected general inflation." },
        { t: "Real rate", d: "The cost of capital with general inflation removed: the return above inflation." },
        { t: "Specific inflation", d: "The rate at which the price of one particular item, such as wages or a raw material, is expected to rise." }
      ],
      example: {
        scenario: "Murvanta Co's real cost of capital is 6% and general inflation is expected to be 3% a year. A project's revenue is $100,000 a year in today's prices and will rise with general inflation.",
        steps: [
          "Nominal rate: (1 + i) = 1.06 x 1.03 = 1.0918, so i = 9.18%.",
          "Year 2 revenue in nominal terms = $100,000 x 1.03 x 1.03 = $106,090.",
          "Nominal approach: $106,090 ÷ 1.0918 squared = about $89,000.",
          "Real approach: $100,000 ÷ 1.06 squared = about $89,000.",
          "The two agree, because revenue rises at the general rate."
        ],
        answer: "The nominal rate is 9.18%, and with general inflation only, either approach gives the same present value."
      },
      traps: [
        { wrong: "Nominal rate = real rate + inflation.", right: "Multiply: (1 + r)(1 + h) - 1; adding is only an approximation." },
        { wrong: "Discount today's prices at the money rate.", right: "That understates the NPV; use the real rate or inflate the flows." },
        { wrong: "Use the real approach when wages and prices rise at different rates.", right: "Inflate each item at its own rate and use the nominal approach." },
        { wrong: "TAD tax savings rise with inflation.", right: "They are based on the original cost, so they are fixed in money terms." }
      ],
      check: {
        q: "A project's cash flows are stated in the prices of the years in which they arise. Which rate should they be discounted at?",
        options: ["The real rate", "The nominal rate", "The rate of inflation"],
        answer: 1,
        why: "Nominal cash flows include inflation, so they are discounted at the nominal (money) rate, which includes it too."
      }
    },
    d2b: {
      cap: "Tax in appraisal",
      tldr: "Tax is paid on taxable profit, cash flow less tax-allowable depreciation; TAD saves tax, with a balancing adjustment at the end.",
      icon: "coins",
      points: [
        { h: "Tax on operating cash", t: "A project's extra taxable cash flow is taxed: **tax = taxable cash flow x tax rate**. Show it as an outflow in the year it is **paid**, often one year in arrears." },
        { h: "Tax-allowable depreciation", t: "Tax rules give **tax-allowable depreciation (TAD)**, often 25% a year on a **reducing balance**, in place of accounting depreciation. TAD is not cash: its value is the **tax it saves**, TAD x tax rate." },
        { h: "Reducing balance", t: "Each year's TAD = 25% of the **tax written-down value** at the start of the year. On $80,000: $20,000, then $15,000, then $11,250." },
        { h: "Balancing allowance", t: "In the year the asset is sold, **written-down value less sale proceeds** is a **balancing allowance**, which saves tax. If proceeds exceed the written-down value, the difference is a **balancing charge**, which is taxed." },
        { h: "Total TAD", t: "Over the asset's life, TAD plus the balancing adjustment always add up to **cost less sale proceeds**. A **100% first-year allowance** (or an initial allowance) gives the whole cost, or a set share, in year 1." },
        { h: "Timing", t: "Read the question: tax may be paid in the **same year** or **one year in arrears**. With arrears, each year's tax and TAD saving move one year later, often one year beyond the project's end." },
        { h: "What is not taxed", t: "**Working capital** movements and the asset's cost and sale proceeds are not taxed directly; they enter tax only through TAD and the balancing adjustment." },
        { h: "Losses", t: "A project's tax loss is assumed to be set against the company's other profits, so it gives a **tax saving** in the same way as TAD." }
      ],
      visual: {
        kind: "flow", title: "Tax saved by tax-allowable depreciation",
        steps: [
          { h: "Cost", t: "$80,000 at time 0" },
          { h: "Year 1 TAD", t: "25% = $20,000; balance $60,000" },
          { h: "Year 2 TAD", t: "25% = $15,000; balance $45,000" },
          { h: "Year 3 TAD", t: "25% = $11,250; balance $33,750" },
          { h: "Year 4 sale", t: "Sold for $10,000: balancing allowance $23,750" },
          { h: "Tax saved", t: "Each figure x tax rate, in the year tax is paid" }
        ]
      },
      terms: [
        { t: "Tax-allowable depreciation", d: "The amount tax rules allow a company to deduct for the cost of a non-current asset, in place of accounting depreciation." },
        { t: "Tax written-down value", d: "The cost of an asset less the tax-allowable depreciation claimed on it so far." },
        { t: "Balancing allowance", d: "The tax deduction in the year an asset is sold, when its sale proceeds are below its tax written-down value." },
        { t: "Balancing charge", d: "The taxable amount in the year an asset is sold, when its sale proceeds are above its tax written-down value." },
        { t: "Tax in arrears", d: "Tax paid one year after the year in which the profit it is charged on is earned." }
      ],
      example: {
        scenario: "Corvessa Co buys a machine for $80,000, claims TAD at 25% reducing balance and sells it for $10,000 at the end of year 4. Tax is 30%, paid one year in arrears; the first claim is against year 1 profits.",
        steps: [
          "TAD: year 1 $20,000; year 2 $15,000; year 3 $11,250; written-down value $33,750.",
          "Year 4 balancing allowance = $33,750 - $10,000 = $23,750.",
          "Check: $20,000 + $15,000 + $11,250 + $23,750 = $70,000 = cost - proceeds.",
          "Tax saved at 30%: $6,000, $4,500, $3,375 and $7,125.",
          "With tax one year in arrears, they are received in years 2, 3, 4 and 5."
        ],
        answer: "TAD saves Corvessa $21,000 of tax in all, received in years 2 to 5."
      },
      traps: [
        { wrong: "Deduct TAD as a cash outflow.", right: "TAD is not cash; only the tax it saves is a cash flow." },
        { wrong: "Use accounting depreciation for tax.", right: "Use the tax rules' TAD, usually 25% reducing balance." },
        { wrong: "Claim TAD in the year of sale as well.", right: "In the final year the balancing adjustment replaces the TAD." },
        { wrong: "Tax in arrears ends with the project.", right: "The last tax payment or saving falls one year after the project ends." },
        { wrong: "A 100% first-year allowance is spread over the life.", right: "The whole cost is allowed in the first year (saving cost x tax rate then); the written-down value is nil, so any sale proceeds are a balancing charge, taxed." }
      ],
      check: {
        q: "A company claims tax-allowable depreciation of $40,000 in a year. Tax is 25%. What is the tax saved?",
        options: ["$40,000", "$10,000", "$30,000"],
        answer: 1,
        why: "TAD reduces taxable profit, so the cash saved is TAD x tax rate = $40,000 x 25% = $10,000."
      }
    },
    d2c: {
      cap: "After-tax rates",
      tldr: "Discount after-tax cash flows at an after-tax rate: interest is tax-deductible, so the after-tax cost of debt is kd(1 - T).",
      icon: "target",
      points: [
        { h: "Match the basis", t: "Like inflation, tax must be treated the same way in the cash flows and the rate: **after-tax cash flows at an after-tax rate**, pre-tax cash flows at a pre-tax rate." },
        { h: "Why debt changes", t: "Interest is **tax-deductible**, so each $1 of interest costs the company only $1 x (1 - T). **After-tax cost of debt = pre-tax cost x (1 - T).**" },
        { h: "Equity does not", t: "Dividends are paid out of profit after tax and give **no tax relief**, so the cost of equity is the same before and after tax." },
        { h: "The usual rate", t: "Projects are normally appraised with **after-tax cash flows** discounted at the **after-tax WACC**, in which only the debt cost is reduced for tax." },
        { h: "Interest stays out", t: "Because the tax relief on interest is already in the after-tax cost of debt, **interest and its tax saving are left out** of the project's cash flows." },
        { h: "Tax and inflation together", t: "An after-tax rate can be nominal or real: use **Fisher** to move between them, (1 + i) = (1 + r)(1 + h), keeping the tax basis the same." },
        { h: "No tax paid", t: "A body that pays no tax, such as a charity, uses pre-tax cash flows and a pre-tax rate: its borrowing costs gain no tax relief." }
      ],
      visual: {
        kind: "compare", title: "Which rate for which cash flows",
        cols: ["Cash flows", "Discount rate"],
        rows: [
          { h: "Company paying tax, prices inflated", cells: ["Nominal, after tax", "Nominal after-tax WACC"] },
          { h: "Company paying tax, today's prices", cells: ["Real, after tax", "Real after-tax WACC"] },
          { h: "Body paying no tax", cells: ["Pre-tax", "Pre-tax cost of finance"] },
          { h: "Debt in the WACC", cells: ["Interest relieved at T", "Pre-tax cost x (1 - T)"] },
          { h: "Equity in the WACC", cells: ["No tax relief", "Cost of equity unchanged"] }
        ]
      },
      terms: [
        { t: "After-tax cost of debt", d: "The cost of borrowing once the tax saved on interest is allowed for: the pre-tax cost x (1 - tax rate)." },
        { t: "Weighted average cost of capital", d: "The average cost of a company's finance, with the cost of each source weighted by its share of total finance." },
        { t: "Tax relief on interest", d: "The reduction in tax a company pays because interest is deducted in working out taxable profit." }
      ],
      example: {
        scenario: "Brisvane Co is financed 60% by equity costing 14% and 40% by debt with a pre-tax cost of 7%. Tax is 30%.",
        steps: [
          "After-tax cost of debt = 7% x (1 - 0.30) = 4.9%.",
          "The cost of equity is not adjusted: dividends get no tax relief.",
          "After-tax WACC = 60% x 14% + 40% x 4.9% = 8.4% + 1.96% = 10.36%.",
          "Pre-tax WACC = 60% x 14% + 40% x 7% = 11.2%, which would suit pre-tax cash flows only."
        ],
        answer: "Brisvane should discount its after-tax project cash flows at 10.36%, the after-tax WACC."
      },
      traps: [
        { wrong: "Reduce the cost of equity for tax too.", right: "Only interest is tax-deductible; equity's cost is unchanged." },
        { wrong: "Deduct interest in the cash flows and use the after-tax WACC.", right: "That counts the cost of debt twice; leave interest out." },
        { wrong: "Discount after-tax flows at a pre-tax rate.", right: "The rate is too high and the NPV understated." },
        { wrong: "After-tax cost = pre-tax cost - tax rate.", right: "Multiply by (1 - T): 8% x 0.7 = 5.6%, not 8% - 30%." }
      ],
      check: {
        q: "A company borrows at 10% before tax. Tax is 20%. What is its after-tax cost of debt?",
        options: ["8%", "10%", "12%"],
        answer: 0,
        why: "Interest is tax-deductible, so the after-tax cost = 10% x (1 - 0.20) = 8%."
      }
    }
  },
  questions: [
    {
      id: "d2a-01", o: "d2a", type: "num", marks: 2, diff: 1,
      stem: "Zelvarin Co's real cost of capital is 5% and general inflation is expected to be 3% a year. What is its nominal (money) cost of capital? Give your answer as a percentage, to two decimal places.",
      answer: { value: 8.15, dp: 2, unit: "%" },
      steps: [
        "Fisher: (1 + i) = (1 + r)(1 + h) = 1.05 x 1.03 = 1.0815.",
        "i = 1.0815 - 1 = 8.15%."
      ],
      why: "The nominal rate compounds the real return and inflation; simply adding them (8%) understates it.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-02", o: "d2a", type: "num", marks: 2, diff: 2,
      stem: "Quiravel Co's nominal cost of capital is 12% and general inflation is expected to be 4% a year. What is its real cost of capital? Give your answer as a percentage, to two decimal places.",
      answer: { value: 7.69, dp: 2, unit: "%" },
      steps: [
        "Fisher: (1 + r) = (1 + i) ÷ (1 + h) = 1.12 ÷ 1.04 = 1.0769.",
        "r = 7.69%."
      ],
      why: "Rearranging Fisher's formula gives the real rate: divide one plus the nominal rate by one plus inflation.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-03", o: "d2a", type: "mc", marks: 2, diff: 1,
      stem: "A project at Ostrevi Co will earn revenue of $100,000 a year in today's prices. Prices are expected to rise by 4% a year. What is the nominal revenue for year 2?",
      options: ["$108,000", "$92,456", "$104,000", "$108,160"],
      answer: 3,
      wrong: { 0: "This adds 4% twice to the original amount, ignoring compounding.", 1: "This deflates the revenue instead of inflating it.", 2: "This inflates for one year only; year 2 needs two years of inflation." },
      why: "Inflation compounds: $100,000 x 1.04 x 1.04 = $108,160.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-04", o: "d2a", type: "num", marks: 2, diff: 3,
      stem: "Pemvasta Co's 2-year project costs $40,000 now. In today's prices it earns revenue of $40,000 a year, expected to rise by 5% a year, and incurs costs of $16,000 a year, expected to rise by 8% a year. The nominal cost of capital is 12% (discount factors 0.893 for year 1 and 0.797 for year 2). Ignore tax. What is the project's NPV? Give your answer to the nearest $.",
      answer: { value: 2349, dp: 0, unit: "$" },
      steps: [
        "Year 1: revenue $40,000 x 1.05 = $42,000; costs $16,000 x 1.08 = $17,280; net $24,720.",
        "Year 2: revenue $40,000 x 1.05 x 1.05 = $44,100; costs $16,000 x 1.08 x 1.08 = $18,662; net $25,438.",
        "PV at 12%: $24,720 x 0.893 = $22,075; $25,438 x 0.797 = $20,274.",
        "NPV = $22,075 + $20,274 - $40,000 = $2,349."
      ],
      why: "With items rising at different rates, each is inflated at its own rate and the nominal cash flows are discounted at the nominal rate.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-05", o: "d2a", type: "mc", marks: 2, diff: 2,
      stem: "In Vandreth Co's new project, selling prices are expected to rise by 2% a year, wages by 5% and materials by 3%. General inflation is 3%. Which approach should Vandreth use?",
      options: [
        "Real cash flows at the real rate, as that approach is simpler to apply",
        "Each item inflated at its own rate, discounted at the nominal rate",
        "Every item inflated at 3%, discounted at the nominal rate",
        "Real cash flows discounted at the nominal rate"
      ],
      answer: 1,
      wrong: { 0: "The real approach assumes all items rise at the general rate, which they do not here.", 2: "Using the general rate for every item hides the squeeze on margins from faster wage growth.", 3: "Real cash flows at a nominal rate mix bases and understate the NPV." },
      why: "With specific inflation rates, only the nominal approach shows how each item changes. The nominal rate already includes general inflation.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-06", o: "d2a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following combinations of cash flows and discount rate are correct?",
      options: [
        "Nominal cash flows discounted at the nominal rate",
        "Real cash flows discounted at the nominal rate",
        "Real cash flows discounted at the real rate",
        "Nominal cash flows discounted at the real rate",
        "Today's prices inflated, then discounted at the real rate"
      ],
      answer: [0, 2],
      wrong: { 1: "Real flows exclude inflation but the nominal rate includes it, so the NPV is understated.", 3: "Nominal flows include inflation but the real rate does not, so the NPV is overstated.", 4: "Inflated prices are nominal cash flows, which need the nominal rate." },
      why: "The cash flows and the rate must be on the same basis: both including inflation, or both excluding it.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-07", o: "d2a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about inflation in investment appraisal true or false?",
      rows: [
        "The nominal cost of capital includes an allowance for expected general inflation.",
        "If all cash flows rise at the general rate, the real and nominal approaches give the same NPV.",
        "The real rate is found by subtracting the rate of inflation from the nominal rate.",
        "Specific inflation rates can be handled by the real approach without adjustment."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Investors demand a reward for inflation, so the money rate includes it. Inflating then deflating at the general rate cancels out. The real rate comes from Fisher's formula, not subtraction, and specific rates need the nominal approach.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-08", o: "d2a", type: "mc", marks: 2, diff: 3,
      stem: "Consider these two statements about inflation in DCF. (1) With general inflation only, the real and nominal approaches give the same NPV. (2) Tax savings on tax-allowable depreciation do not rise with inflation. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: TAD is based on the asset's original cost.", 1: "Statement 1 is also correct: inflating and deflating at the same rate cancel out.", 3: "Both statements are correct." },
      why: "Both hold. Because TAD savings are fixed in money terms, a project with tax is easier to appraise by the nominal approach.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-09", o: "d2a", type: "num", marks: 2, diff: 2,
      stem: "Halmeric Co forecasts a nominal cash inflow of $150,000 in year 3. General inflation is expected to be 4% a year. What is the cash flow in today's prices (real terms)? Give your answer to the nearest $.",
      answer: { value: 133349, dp: 0, unit: "$" },
      steps: [
        "Deflate by three years of general inflation: 1.04 x 1.04 x 1.04 = 1.124864.",
        "Real cash flow = $150,000 ÷ 1.124864 = $133,349."
      ],
      why: "A nominal cash flow is turned into today's prices by dividing by (1 + general inflation) for each year.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-10", o: "d2a", type: "mc", marks: 2, diff: 2,
      stem: "Nikolai at Sarvento Co appraised a project by discounting its cash flows, stated in today's prices, at the company's nominal cost of capital. What effect is this error likely to have?",
      options: [
        "None, as the two effects cancel out",
        "The NPV is overstated, so a poor project may well be accepted",
        "The NPV is understated, so a good project may be rejected",
        "The IRR is overstated, but the NPV is correct"
      ],
      answer: 2,
      wrong: { 0: "The cash flows exclude inflation but the rate includes it, so nothing cancels.", 1: "Overstatement comes from the opposite error, nominal flows at a real rate.", 3: "The cash flows themselves are understated, so the IRR, found from them, is understated too." },
      why: "Cash flows without inflation discounted at a rate with inflation are understated in value. The NPV is too low and worthwhile projects may be turned down.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-11", o: "d2a", type: "num", marks: 2, diff: 1,
      stem: "Investors in Quillmaro Co require a real return of 6%. General inflation is expected to be 3.5% a year. What nominal cost of capital should Quillmaro use? Give your answer as a percentage, to two decimal places.",
      answer: { value: 9.71, dp: 2, unit: "%" },
      steps: [
        "(1 + i) = 1.06 x 1.035 = 1.0971.",
        "i = 9.71%."
      ],
      why: "Fisher's formula combines the real return with general inflation to give the money rate.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-12", o: "d2a", type: "mc", marks: 2, diff: 2,
      stem: "Kalvoria Co's selling prices are expected to rise by 3% a year, but its wage costs by 6% a year. A manager suggests appraising the project in today's prices at the real rate. What is wrong with this?",
      options: [
        "The real rate cannot be found without first knowing the tax rate",
        "It ignores that wages will take a growing share of revenue",
        "It overstates the effect of general inflation",
        "Nothing, as long as the real rate is used"
      ],
      answer: 1,
      wrong: { 0: "Fisher's formula needs only the nominal rate and general inflation.", 2: "The issue is the difference between specific rates, not the general rate.", 3: "The real approach assumes every item rises at the general rate, which is untrue here." },
      why: "In today's prices, wages and revenue keep the same relationship each year, so the faster rise in wages is lost. Inflating each item at its own rate shows the shrinking margin.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-13", o: "d2a", type: "mc", marks: 2, diff: 2,
      stem: "In Fisher's formula, (1 + i) = (1 + r)(1 + h), what does h represent?",
      options: [
        "The rate at which the project's own costs rise",
        "The rate at which selling prices rise",
        "The company's after-tax cost of capital",
        "The expected general rate of inflation"
      ],
      answer: 3,
      wrong: { 0: "A project's specific cost inflation is used to inflate its cash flows, not in Fisher's formula.", 1: "Selling price inflation is a specific rate, used for revenue.", 2: "The cost of capital is i or r, not h." },
      why: "Investors care about the general rise in prices, which cuts what their money buys, so the formula links the real and nominal rates through general inflation.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-14", o: "d2a", type: "mc", marks: 2, diff: 3,
      stem: "Selvarro Co's project needs working capital equal to 15% of each year's revenue. Sales volume will be constant, but prices will rise by 5% a year. How does inflation affect the working capital cash flows?",
      options: [
        "There are none after time 0, as volume is constant",
        "Working capital is released each year as prices rise",
        "Extra working capital is needed each year as revenue rises",
        "Working capital is a real figure and is not inflated"
      ],
      answer: 2,
      wrong: { 0: "Revenue still rises in money terms, so the working capital needed rises with it.", 1: "Rising revenue needs more working capital, not less.", 3: "Working capital is a percentage of nominal revenue, so it rises with prices." },
      why: "Inventory and receivables cost more as prices rise, so each year a further investment equal to 15% of the rise in revenue is needed, all released at the end.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-15", o: "d2a", type: "mc", marks: 2, diff: 1,
      stem: "A cash flow expressed in the prices of the year in which it will occur is a ________ cash flow. Which word correctly completes this sentence?",
      options: ["nominal", "real", "discounted", "relevant"],
      answer: 0,
      wrong: { 1: "A real cash flow is in today's prices.", 2: "A discounted cash flow has been turned into a present value.", 3: "Relevance is about whether a cash flow arises because of the project, not about prices." },
      why: "Nominal, or money, cash flows include expected inflation up to the year they arise.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-01", o: "d2b", type: "num", marks: 2, diff: 1,
      stem: "Ulvanor Co buys a machine for $64,000 and claims tax-allowable depreciation at 25% a year on a reducing balance. Tax is 30%. What tax is saved by the tax-allowable depreciation claimed for year 2? Give your answer to the nearest $.",
      answer: { value: 3600, dp: 0, unit: "$" },
      steps: [
        "Year 1 TAD = 25% x $64,000 = $16,000; written-down value $48,000.",
        "Year 2 TAD = 25% x $48,000 = $12,000.",
        "Tax saved = $12,000 x 30% = $3,600."
      ],
      why: "Reducing-balance TAD is 25% of the written-down value at the start of each year; the cash benefit is the TAD times the tax rate.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-02", o: "d2b", type: "num", marks: 2, diff: 2,
      stem: "Draventa Co buys an asset for $120,000, claims tax-allowable depreciation at 25% reducing balance in years 1 to 3, and sells the asset for $25,000 at the end of year 4. What is the balancing allowance for year 4? Give your answer to the nearest $.",
      answer: { value: 25625, dp: 0, unit: "$" },
      steps: [
        "TAD: year 1 $30,000; year 2 $22,500; year 3 $16,875.",
        "Written-down value at the start of year 4 = $120,000 - $69,375 = $50,625.",
        "Balancing allowance = $50,625 - $25,000 = $25,625."
      ],
      why: "In the year of sale, written-down value less sale proceeds is allowed; TAD and the balancing allowance together equal cost less proceeds ($95,000).",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-03", o: "d2b", type: "mc", marks: 2, diff: 2,
      stem: "Morvesca Co's 4-year project ends with a balancing allowance of $50,000 in year 4. Tax is 30%, paid one year in arrears. When does the tax saving arise, and how much is it?",
      options: [
        "$15,000 in year 5",
        "$50,000 in year 5",
        "$15,000 in year 4",
        "$35,000 in year 5"
      ],
      answer: 0,
      wrong: { 1: "The allowance reduces taxable profit; the cash saved is the allowance x 30%.", 2: "With tax one year in arrears, the saving comes a year after the allowance.", 3: "This is the allowance less the tax, not the tax saved." },
      why: "The allowance cuts year 4 taxable profit by $50,000, saving $50,000 x 30% = $15,000 of tax, paid (here saved) one year later, in year 5.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-04", o: "d2b", type: "num", marks: 2, diff: 2,
      stem: "A project at Fennaro Co produces a taxable cash flow of $200,000 in year 3. Tax is 25%, paid one year in arrears, and the cost of capital is 10% (year-4 discount factor 0.683). What is the present value of the tax on this cash flow? Give your answer to the nearest $.",
      answer: { value: 34150, dp: 0, unit: "$" },
      steps: [
        "Tax = $200,000 x 25% = $50,000, paid in year 4.",
        "Present value = $50,000 x 0.683 (year 4 factor at 10%) = $34,150."
      ],
      why: "Tax paid in arrears falls in the year after the profit, so it is discounted with the next year's factor.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-05", o: "d2b", type: "mc", marks: 2, diff: 2,
      stem: "Grellvane Co sells an asset at the end of a project for $30,000. Its tax written-down value at the start of that year is $28,125. Which of the following is correct?",
      options: [
        "A balancing charge of $1,875 is taxed",
        "A balancing allowance of $1,875 saves tax",
        "A balancing charge of $30,000 is taxed",
        "There is no tax effect, as the asset is sold"
      ],
      answer: 0,
      wrong: { 1: "An allowance arises when proceeds are below the written-down value; here they are above it.", 2: "Only the excess of proceeds over the written-down value is taxed.", 3: "The sale gives a balancing adjustment, here a charge." },
      why: "Proceeds above the written-down value mean too much TAD has been claimed, so the excess of $1,875 is a balancing charge, which increases taxable profit.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-06", o: "d2b", type: "num", marks: 2, diff: 2,
      stem: "Halvetta Co can claim tax-allowable depreciation on a $120,000 machine on a straight-line basis over 4 years, with no balancing adjustment. Tax is 30%, paid in the same year as the profit. Its cost of capital is 10%, and the 4-year annuity factor at 10% is 3.170. What is the present value of the tax saved by the tax-allowable depreciation? Give your answer to the nearest $.",
      answer: { value: 28530, dp: 0, unit: "$" },
      steps: [
        "TAD = $120,000 ÷ 4 = $30,000 a year; tax saved = $30,000 x 30% = $9,000 a year in years 1 to 4.",
        "Present value = $9,000 x 3.170 (4-year annuity factor at 10%) = $28,530."
      ],
      why: "Straight-line TAD gives a level tax saving, which is valued with the annuity factor for the years it is received.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-07", o: "d2b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about tax in investment appraisal are correct?",
      options: [
        "Tax-allowable depreciation is a cash outflow of the project",
        "Only the tax saved by tax-allowable depreciation is a cash flow",
        "For a project that pays tax overall, paying it a year in arrears raises NPV",
        "Tax-allowable depreciation rises each year with inflation",
        "Interest on project finance is deducted from the taxable cash flows"
      ],
      answer: [1, 2],
      wrong: { 0: "TAD is a tax deduction, not a payment of cash.", 3: "TAD is based on the asset's original cost, so it is fixed in money terms.", 4: "Interest is left out of project cash flows; its tax relief is in the after-tax discount rate." },
      why: "TAD matters only through the tax it saves. Paying tax a year later delays an outflow, which lowers its present value and so raises NPV.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-08", o: "d2b", type: "match", marks: 2, diff: 2,
      stem: "Tarnovel Co's 3-year project starts at time 0. Tax is paid one year in arrears; tax-allowable depreciation is first claimed against year 1 profits. In which year is each tax cash flow?",
      rows: [
        "Tax on year 1 taxable cash flow",
        "Tax saved by year 1 tax-allowable depreciation",
        "Tax on year 3 taxable cash flow",
        "Tax saved by the year 3 balancing allowance"
      ],
      cols: ["Year 1", "Year 2", "Year 3", "Year 4"],
      answer: [1, 1, 3, 3],
      why: "With tax one year in arrears, each year's tax and each year's TAD saving arise in the following year, so the last ones fall in year 4, after the project ends.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-09", o: "d2b", type: "mc", marks: 2, diff: 2,
      stem: "Isadora at Pellivant Co checks a schedule of tax-allowable depreciation for an asset that cost $150,000 and will be sold for $20,000. What should the TAD and the balancing adjustment add up to over the asset's life?",
      options: ["$150,000", "$85,000", "$170,000", "$130,000"],
      answer: 3,
      wrong: { 0: "This ignores the sale proceeds, which reduce the total relief.", 1: "This is the average of cost and proceeds, the average investment used in ARR.", 2: "This adds the proceeds instead of deducting them." },
      why: "Over the life, tax relief is given on the net cost of the asset: cost less sale proceeds = $150,000 - $20,000 = $130,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-10", o: "d2b", type: "num", marks: 2, diff: 2,
      stem: "In year 1 a project at Covessa Co has a pre-tax net cash inflow of $60,000 and tax-allowable depreciation of $25,000. Tax is 30%, paid in the same year. What is the project's net cash flow after tax for year 1? Give your answer to the nearest $.",
      answer: { value: 49500, dp: 0, unit: "$" },
      steps: [
        "Taxable profit = $60,000 - $25,000 = $35,000.",
        "Tax = $35,000 x 30% = $10,500.",
        "After-tax cash flow = $60,000 - $10,500 = $49,500."
      ],
      why: "TAD reduces the tax, but it is not itself paid out, so it is not deducted from the cash flow. Equivalently: $60,000 x 0.7 + $25,000 x 0.3 = $49,500.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-11", o: "d2b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about tax in project appraisal. (1) If a project makes a tax loss in a year, the loss is assumed to be set against the company's other profits, saving tax. (2) The recovery of working capital at the end of a project is taxable. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: working capital movements are not taxed.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: the standard assumption is group or company relief for losses." },
      why: "A loss reduces the company's tax bill, a saving to the project. Working capital is a timing of cash, not income, so its release is not taxed.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-12", o: "d2b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following cash flows in Varnessa Co's project does NOT have a tax effect?",
      options: [
        "The working capital invested at time 0",
        "Extra fixed costs of running the plant",
        "The contribution earned on extra sales",
        "The balancing allowance on the plant's sale"
      ],
      answer: 0,
      wrong: { 1: "Extra fixed cash costs are tax-deductible.", 2: "Contribution is part of taxable profit, so tax is paid on it.", 3: "A balancing allowance reduces taxable profit, saving tax." },
      why: "Working capital is cash tied up in inventory and receivables, not a cost or income, so it is neither taxed nor tax-deductible.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-13", o: "d2b", type: "num", marks: 2, diff: 2,
      stem: "Bramsella Co buys equipment for $200,000 and claims tax-allowable depreciation at 25% reducing balance. Tax is 20%. What tax is saved by the TAD claimed for year 3? Give your answer to the nearest $.",
      answer: { value: 5625, dp: 0, unit: "$" },
      steps: [
        "Year 1 TAD $50,000, written-down value $150,000; year 2 TAD $37,500, written-down value $112,500.",
        "Year 3 TAD = 25% x $112,500 = $28,125.",
        "Tax saved = $28,125 x 20% = $5,625."
      ],
      why: "Each year's reducing-balance TAD is 25% of the balance left after the earlier claims; the saving is TAD x the tax rate.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-14", o: "d2b", type: "mc", marks: 2, diff: 3,
      stem: "Lunavera Co's new division will make a taxable loss of $40,000 in its first year, while the rest of the company is profitable. Tax is 30%, paid one year in arrears. How should the loss be treated in the division's appraisal?",
      options: [
        "Ignored, as no tax is payable",
        "Carried forward until the division makes profits",
        "A tax saving of $12,000 in year 2",
        "A tax payment of $12,000 in year 2"
      ],
      answer: 2,
      wrong: { 0: "The loss reduces the company's tax bill, which is a cash benefit.", 1: "Since the rest of the company is profitable, the loss is assumed to be relieved at once.", 3: "A loss reduces tax; it does not create a payment." },
      why: "The loss is set against the company's other profits, saving $40,000 x 30% = $12,000, received in year 2 with tax one year in arrears.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-15", o: "d2b", type: "mc", marks: 2, diff: 1,
      stem: "The tax saved each year by tax-allowable depreciation equals the TAD for the year multiplied by ________. Which words correctly complete this sentence?",
      options: ["the tax rate", "one minus the tax rate", "the discount factor", "the rate of inflation"],
      answer: 0,
      wrong: { 1: "One minus the tax rate turns a pre-tax cash flow into an after-tax one; it is not the saving.", 2: "Discounting comes afterwards, to find the present value.", 3: "TAD and its saving are not inflated." },
      why: "TAD reduces taxable profit, so the tax bill falls by TAD x tax rate.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-01", o: "d2c", type: "num", marks: 2, diff: 1,
      stem: "Rovanthe Co borrows at a pre-tax cost of 8%. Tax is 30%. What is its after-tax cost of debt? Give your answer as a percentage, to one decimal place.",
      answer: { value: 5.6, dp: 1, unit: "%" },
      steps: [
        "After-tax cost of debt = pre-tax cost x (1 - tax rate).",
        "= 8% x (1 - 0.30) = 5.6%."
      ],
      why: "Interest is deducted in working out taxable profit, so 30% of every $1 of interest is recovered in lower tax.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-02", o: "d2c", type: "mc", marks: 2, diff: 1,
      stem: "Senvaro Co's project cash flows include tax and the tax saved by tax-allowable depreciation, and are stated in money terms. Which discount rate should it use?",
      options: [
        "The pre-tax weighted average cost of capital of the company",
        "The real after-tax weighted average cost of capital",
        "The cost of equity before tax",
        "The nominal after-tax weighted average cost of capital"
      ],
      answer: 3,
      wrong: { 0: "A pre-tax rate does not match after-tax cash flows.", 1: "Money-terms cash flows include inflation, so they need a nominal rate.", 2: "The project is financed by debt and equity, so the WACC is the rate; and the basis must be after tax." },
      why: "After-tax money cash flows are matched with a rate that is both after tax and nominal.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-03", o: "d2c", type: "num", marks: 2, diff: 2,
      stem: "Telvarine Co's real after-tax cost of capital is 6% and general inflation is expected to be 2% a year. What nominal after-tax cost of capital should it use? Give your answer as a percentage, to two decimal places.",
      answer: { value: 8.12, dp: 2, unit: "%" },
      steps: [
        "(1 + i) = (1 + r)(1 + h) = 1.06 x 1.02 = 1.0812.",
        "i = 8.12%, still after tax."
      ],
      why: "Fisher's formula moves between real and nominal rates; the tax basis is unchanged by it.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-04", o: "d2c", type: "num", marks: 2, diff: 2,
      stem: "Muravelle Co is financed 60% by equity and 40% by debt, at market values. Its cost of equity is 14% and its pre-tax cost of debt is 7%. Tax is 30%. What is its after-tax weighted average cost of capital? Give your answer as a percentage, to two decimal places.",
      answer: { value: 10.36, dp: 2, unit: "%" },
      steps: [
        "After-tax cost of debt = 7% x 0.70 = 4.9%.",
        "WACC = 0.60 x 14% + 0.40 x 4.9% = 8.40% + 1.96% = 10.36%."
      ],
      why: "Only the cost of debt is reduced for tax, because interest is tax-deductible and dividends are not.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-05", o: "d2c", type: "mc", marks: 2, diff: 2,
      stem: "Aldoveri Co appraised a project by discounting after-tax cash flows at its pre-tax cost of capital. What effect will this have?",
      options: [
        "The NPV is overstated, as the rate is too low",
        "There is no effect, as tax affects both equally",
        "The NPV is understated, as the rate is too high",
        "The IRR is understated, but the NPV is correct"
      ],
      answer: 2,
      wrong: { 0: "A pre-tax rate is higher than the after-tax rate, not lower.", 1: "The cash flows are after tax but the rate is not, so the bases do not match.", 3: "The IRR comes from the cash flows alone; it is the NPV that is wrong." },
      why: "The pre-tax rate ignores the tax relief on interest, so it is too high for after-tax cash flows; the NPV comes out too low.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-06", o: "d2c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about tax and the cost of capital are correct?",
      options: [
        "The after-tax cost of debt is lower than its pre-tax cost",
        "The cost of equity is reduced by the tax rate",
        "The cost of equity is the same before and after tax",
        "Dividends are deducted in working out taxable profit",
        "The after-tax cost of debt equals the pre-tax cost less the tax rate"
      ],
      answer: [0, 2],
      wrong: { 1: "Dividends get no tax relief, so the cost of equity is not adjusted.", 3: "Dividends are paid out of profit after tax.", 4: "The pre-tax cost is multiplied by (1 - T), not reduced by T." },
      why: "Interest is tax-deductible, cutting the cost of debt to kd(1 - T). Dividends are not, so the cost of equity is unchanged.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-07", o: "d2c", type: "match", marks: 2, diff: 2,
      stem: "Match each set of cash flows to the discount rate it should be discounted at.",
      rows: [
        "A taxpaying company's cash flows after tax, in money terms",
        "A taxpaying company's cash flows after tax, in today's prices",
        "A charity's cash flows, in money terms (it pays no tax)"
      ],
      cols: ["Nominal after-tax rate", "Real after-tax rate", "Nominal pre-tax rate"],
      answer: [0, 1, 2],
      why: "The rate must match the cash flows on both counts: inflation (nominal or real) and tax (after or before). A body paying no tax gains no tax relief on its finance.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-08", o: "d2c", type: "num", marks: 2, diff: 2,
      stem: "Palvorin Co's nominal after-tax cost of capital is 10% and general inflation is expected to be 3% a year. What is its real after-tax cost of capital? Give your answer as a percentage, to two decimal places.",
      answer: { value: 6.8, dp: 2, unit: "%" },
      steps: [
        "(1 + r) = 1.10 ÷ 1.03 = 1.06796.",
        "r = 6.80%."
      ],
      why: "Dividing one plus the nominal rate by one plus inflation removes inflation; the rate stays after tax.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-09", o: "d2c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about Cindrova Co, which will fund a project with a new loan and discount at its after-tax WACC. (1) The loan interest should be included as a cash outflow of the project. (2) The tax relief on the interest is already reflected in the after-tax WACC. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: interest is left out because the discount rate charges for finance.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: the WACC uses the after-tax cost of debt." },
      why: "The WACC already charges the project for its finance, net of tax relief, so including the interest or its tax saving in the cash flows would count them twice.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-10", o: "d2c", type: "mc", marks: 2, diff: 3,
      stem: "Hesperine is a tax-exempt charity that borrows at 6%. It is appraising a new care home with cash flows stated in money terms. Which discount rate fits its cash flows?",
      options: [
        "6%, the cost of borrowing with no tax adjustment",
        "4.2%, the cost of borrowing after 30% tax",
        "6% less general inflation",
        "The after-tax WACC of a similar taxpaying care company"
      ],
      answer: 0,
      wrong: { 1: "The charity pays no tax, so it gets no tax relief on its interest.", 2: "Money-terms cash flows need a nominal rate, not a real one.", 3: "A taxpaying company's rate assumes tax relief the charity does not get." },
      why: "With no tax, the cash flows are pre-tax and the cost of finance gets no relief, so the pre-tax nominal rate of 6% matches them.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-11", o: "d2c", type: "num", marks: 2, diff: 3,
      stem: "Orvenna Co's pre-tax nominal cost of debt is 7.5%. Tax is 20% and general inflation is expected to be 2% a year. What is its real after-tax cost of debt? Give your answer as a percentage, to two decimal places.",
      answer: { value: 3.92, dp: 2, unit: "%" },
      steps: [
        "Nominal after-tax cost = 7.5% x (1 - 0.20) = 6.0%.",
        "Real after-tax cost: (1 + r) = 1.06 ÷ 1.02 = 1.0392, so r = 3.92%."
      ],
      why: "Take out tax first, then inflation with Fisher's formula; each adjustment is applied on its own basis.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-12", o: "d2c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a reason why a company's after-tax WACC is lower than its pre-tax WACC?",
      options: [
        "Interest is deductible in working out taxable profit",
        "Dividends are deductible in working out taxable profit",
        "Each $1 of interest costs the company $1 x (1 - T)",
        "The cost of debt in the WACC is reduced by tax relief"
      ],
      answer: 1,
      wrong: { 0: "This is the reason: interest reduces taxable profit.", 2: "This is the reason expressed per $1 of interest.", 3: "This is how the tax relief enters the WACC." },
      why: "Dividends are paid out of after-tax profit and give no tax relief; the difference between the two WACCs comes from debt alone.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-13", o: "d2c", type: "mc", marks: 2, diff: 2,
      stem: "Jovarra Co's after-tax WACC is 9%. A manager proposes discounting the project's pre-tax cash flows at 9%, saying it is simpler. Which statement is correct?",
      options: [
        "This understates the NPV, as the rate is too high",
        "This gives the right NPV, as tax cancels out",
        "This is correct only if tax is paid in arrears",
        "This overstates the NPV, as tax on the cash flows is ignored"
      ],
      answer: 3,
      wrong: { 0: "An after-tax rate is lower than a pre-tax one, so the rate is not too high.", 1: "Tax is a real cash outflow; leaving it out of the cash flows does not cancel with anything.", 2: "Timing of tax does not make pre-tax flows match an after-tax rate." },
      why: "Pre-tax cash flows are larger than after-tax ones, and an after-tax rate is lower than a pre-tax rate, so both errors push the NPV up.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-14", o: "d2c", type: "mc", marks: 2, diff: 1,
      stem: "The discount rate must be on the same basis as the cash flows: cash flows after tax are discounted at ________ rate. Which words correctly complete this sentence?",
      options: ["a pre-tax", "an after-tax", "the inflation", "the tax"],
      answer: 1,
      wrong: { 0: "A pre-tax rate suits pre-tax cash flows only.", 2: "Inflation is a separate adjustment to the rate.", 3: "The tax rate is used to work out tax, not to discount." },
      why: "Consistency is the rule: after-tax flows with an after-tax rate, just as nominal flows go with a nominal rate.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-15", o: "d2c", type: "num", marks: 2, diff: 2,
      stem: "Kestravo Co has equity worth $3m with a cost of 12% and debt worth $1m with a pre-tax cost of 8%. Tax is 25%. What is its after-tax weighted average cost of capital? Give your answer as a percentage, to one decimal place.",
      answer: { value: 10.5, dp: 1, unit: "%" },
      steps: [
        "Weights: equity $3m ÷ $4m = 75%; debt $1m ÷ $4m = 25%.",
        "After-tax cost of debt = 8% x (1 - 0.25) = 6%.",
        "WACC = 0.75 x 12% + 0.25 x 6% = 9% + 1.5% = 10.5%."
      ],
      why: "Each source's after-tax cost is weighted by its market value; only debt is reduced for tax.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-16", o: "d2b", type: "mc", marks: 2, diff: 2,
      stem: "Corrin Co buys equipment for $400,000 at the start of a project. Under a government incentive the equipment qualifies for a 100% first-year allowance instead of the usual 25% reducing-balance allowance. The allowance is claimed for year 1, and tax at 25% is paid one year after the end of the year it relates to. What tax saving does the allowance give, and when?",
      options: [
        "$100,000 in year 1",
        "$100,000 in year 2",
        "$25,000 in year 2",
        "$400,000 in year 2"
      ],
      answer: 1,
      wrong: { 0: "Tax is paid one year in arrears, so the saving from the year 1 allowance arises in year 2.", 2: "This is the saving from the usual 25% allowance ($400,000 x 25% = $100,000, x 25% tax); the 100% allowance gives the whole cost.", 3: "The allowance is $400,000, but the cash saved is the allowance x 25%." },
      why: "A 100% first-year allowance gives the whole cost as an allowance in the first year: $400,000 x 25% = $100,000 of tax saved, received one year later, in year 2. No further allowances arise in later years.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-17", o: "d2b", type: "mc", marks: 2, diff: 3,
      stem: "Melrose Co bought a machine for $240,000 at the start of a four-year project and claimed a 100% first-year allowance on it for year 1. At the end of year 4 the machine will be sold for $30,000. Tax is 25%, paid one year in arrears. What is the tax effect of the sale?",
      options: [
        "Tax saved of $7,500 in year 5",
        "No tax effect, as the full cost was allowed in year 1",
        "Tax payable of $30,000 in year 5",
        "Tax payable of $7,500 in year 5"
      ],
      answer: 3,
      wrong: { 0: "Proceeds above the tax written-down value give a balancing charge, which is taxed, not an allowance.", 1: "The written-down value is nil, so the $30,000 of proceeds is a balancing charge.", 2: "The balancing charge is $30,000; the tax on it is 25% of that." },
      why: "After a 100% allowance the tax written-down value is nil. Proceeds of $30,000 give a balancing charge of $30,000, taxed at 25%: $7,500 payable in year 5. Allowances over the life still equal cost less proceeds, $210,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-18", o: "d2b", type: "match", marks: 2, diff: 2,
      stem: "Petra is checking the tax workings in an NPV prepared for Ashby Co, which pays tax at 25% one year in arrears and claims 25% reducing-balance tax-allowable depreciation on a $160,000 machine bought at year 0 and sold for $20,000 at the end of year 4. Is each statement about the workings true or false?",
      rows: [
        "The allowance for year 2 is $30,000",
        "The tax saved by the year 1 allowance arises in year 2",
        "Total allowances over the four years are $140,000",
        "The last tax cash flow of the project falls in year 5"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 0, 0],
      why: "All are true. Year 1 allowance $40,000, year 2 25% x $120,000 = $30,000. Arrears move each saving a year later, so the last falls in year 5. Allowances plus the balancing allowance equal cost less proceeds: $140,000.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-d2-01", area: "d", o: ["d2a", "d2b", "d2c"],
      scenario: "Vostrala Co is appraising a 3-year project to make garden furniture. It needs a machine costing $500,000 now, which will be sold for $100,000 at the end of year 3. Tax-allowable depreciation is available at 25% a year on a reducing balance, first claimed against year 1 profits, with a balancing allowance or charge in year 3. Tax is 30%, paid one year in arrears. Sales are expected to be $300,000 a year in today's prices, and selling prices will rise by 4% a year. Vostrala's real after-tax cost of capital is 7% and general inflation is expected to be 3% a year. The project will be financed by a mix of debt and equity in line with Vostrala's existing gearing.",
      items: [
        {
          id: "mtq-d2-01-1", type: "num", marks: 2, diff: 1,
          stem: "What nominal after-tax cost of capital should Vostrala use to discount the project's money cash flows? Give your answer as a percentage, to two decimal places.",
          answer: { value: 10.21, dp: 2, unit: "%" },
          steps: [
            "(1 + i) = (1 + r)(1 + h) = 1.07 x 1.03 = 1.1021.",
            "i = 10.21%."
          ],
          why: "Fisher's formula combines the real rate with general inflation, not with the 4% rise in selling prices.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d2-01-2", type: "num", marks: 2, diff: 1,
          stem: "What are the project's sales in year 2 in money (nominal) terms? Give your answer to the nearest $.",
          answer: { value: 324480, dp: 0, unit: "$" },
          steps: [
            "Sales rise with selling prices at 4% a year.",
            "Year 2 sales = $300,000 x 1.04 x 1.04 = $324,480."
          ],
          why: "Each item is inflated at its own specific rate, here the 4% rise in selling prices, compounded for two years.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d2-01-3", type: "num", marks: 2, diff: 2,
          stem: "What is the tax saved by the tax-allowable depreciation claimed for year 2? Give your answer to the nearest $.",
          answer: { value: 28125, dp: 0, unit: "$" },
          steps: [
            "Year 1 TAD = 25% x $500,000 = $125,000; written-down value $375,000.",
            "Year 2 TAD = 25% x $375,000 = $93,750.",
            "Tax saved = $93,750 x 30% = $28,125 (received in year 3)."
          ],
          why: "Reducing-balance TAD is 25% of the opening written-down value; the cash benefit is TAD x 30%.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d2-01-4", type: "mc", marks: 2, diff: 3,
          stem: "What tax benefit arises from the machine's balancing allowance, and when?",
          options: [
            "$54,375 in year 3",
            "$84,375 in year 4",
            "$54,375 in year 4",
            "$30,000 in year 4"
          ],
          answer: 2,
          wrong: { 0: "With tax one year in arrears, the saving falls in year 4.", 1: "This applies 30% to the written-down value of $281,250 without deducting the sale proceeds.", 3: "This applies 30% to the sale proceeds instead of to the allowance." },
          why: "Written-down value after two years = $281,250; balancing allowance = $281,250 - $100,000 = $181,250; tax saved = $181,250 x 30% = $54,375, in year 4.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d2-01-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Vostrala's appraisal true or false?",
          rows: [
            "Interest on the debt used to finance the project should be deducted from its cash flows.",
            "The tax savings on tax-allowable depreciation should be inflated at 3% a year.",
            "Discounting the money cash flows at 7% would overstate the NPV.",
            "The last tax cash flow of the project arises in year 4."
          ],
          cols: ["True", "False"],
          answer: [1, 1, 0, 0],
          why: "Finance costs are in the after-tax discount rate, and TAD savings are fixed by the machine's cost. Money cash flows at the real rate overstate the NPV. With tax in arrears, the year 3 tax and allowance fall in year 4.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    },
    {
      id: "mtq-d2-02", area: "d", o: ["d1a", "d2a", "d2b", "d2c"],
      scenario: "Wexcombe Co is appraising a three-year project to make garden robots. The project accountant, Hamid, has given the board the profit forecast below, in money (nominal) terms. The equipment would cost $600,000 at the start of year 1 and be sold for $60,000 at the end of year 3; the forecast depreciates it on a straight-line basis. The head office charge is a share of existing costs that will not change in total. Under a new government scheme the equipment qualifies for a 100% first-year allowance, claimed for year 1, instead of the usual 25% reducing-balance allowance. Tax on operating cash flows is 25%, paid one year after the year to which it relates. Wexcombe's money cost of capital after tax is 10%; discount factors at 10% are 0.909, 0.826, 0.751 and 0.683 for years 1 to 4. A director has asked why the appraisal does not simply discount Hamid's profit figures.",
      table: { caption: "Wexcombe Co: profit forecast ($'000)", head: ["Item", "Year 1", "Year 2", "Year 3"], rows: [["Revenue", 500, 560, 620], ["Cash operating costs", "(220)", "(240)", "(260)"], ["Depreciation", "(180)", "(180)", "(180)"], ["Head office charge", "(30)", "(30)", "(30)"], ["Profit before tax", 70, 110, 150]] },
      items: [
        {
          id: "mtq-d2-02-1", type: "mc", marks: 2, diff: 1,
          stem: "What is the project's relevant operating cash flow before tax for year 1?",
          options: ["$70,000", "$250,000", "$100,000", "$280,000"],
          answer: 3,
          wrong: { 0: "This is the forecast profit, after two charges that are not incremental cash flows.", 1: "This adds back depreciation but not the head office charge, which does not change in total.", 2: "This adds back the head office charge but not depreciation, which is not cash." },
          why: "Profit $70,000 + depreciation $180,000 + head office charge $30,000 = $280,000, the same as revenue less cash operating costs ($500,000 - $220,000).",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d2-02-2", type: "mc", marks: 2, diff: 2,
          stem: "What tax saving does the 100% first-year allowance give, and when does it arise?",
          options: [
            "$150,000 in year 1",
            "$150,000 in year 2",
            "$37,500 in year 2",
            "$600,000 in year 2"
          ],
          answer: 1,
          wrong: { 0: "Tax is paid one year in arrears, so the saving from the year 1 allowance comes in year 2.", 2: "This is the saving from the usual 25% allowance ($150,000 x 25%); the scheme allows the whole cost.", 3: "This is the allowance itself; the cash saved is the allowance x 25%." },
          why: "The whole $600,000 is allowed for year 1, saving $600,000 x 25% = $150,000 of tax, received in year 2 because tax is paid a year in arrears.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d2-02-3", type: "num", marks: 2, diff: 3,
          stem: "What is the present value of the tax effect of selling the equipment for $60,000 at the end of year 3? Give your answer to the nearest $ (the size only; it is a cost).",
          answer: { value: 10245, dp: 0, unit: "$" },
          steps: [
            "After the 100% allowance the tax written-down value is nil, so the $60,000 proceeds are a balancing charge.",
            "Tax on it = $60,000 x 25% = $15,000, paid in year 4.",
            "Present value = $15,000 x 0.683 = $10,245."
          ],
          why: "Proceeds above the written-down value are a balancing charge, taxed like profit; with tax a year in arrears the year 3 charge is paid in year 4 and discounted with the year 4 factor.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d2-02-4", type: "match", marks: 2, diff: 2,
          stem: "The director asks how inflation should be handled in the appraisal. Is each statement true or false?",
          rows: [
            "Discounting money cash flows at the money cost of capital is a valid approach",
            "Real cash flows may be discounted at the money cost of capital",
            "Tax savings on allowances do not rise with inflation, so the money approach suits a project with tax",
            "The money rate i and real rate r are linked by (1 + i) = (1 + r)(1 + h)"
          ],
          cols: ["True", "False"],
          answer: [0, 1, 0, 0],
          why: "Money flows go with the money rate and real flows with the real rate; mixing them is wrong. Fisher links the rates. Tax savings are fixed in money terms, so with tax the money approach is simpler.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d2-02-5", type: "mc", marks: 2, diff: 2,
          stem: "What is the present value of the tax payable on the operating cash flow of year 2?",
          options: ["$66,080", "$20,653", "$60,080", "$180,240"],
          answer: 2,
          wrong: { 0: "This discounts the tax with the year 2 factor; paid a year in arrears, it falls in year 3.", 1: "This taxes the profit of $110,000; tax is on the operating cash flow, with allowances shown separately.", 3: "This is the PV of the cash flow after tax, not of the tax." },
          why: "Year 2 operating cash flow = $560,000 - $240,000 = $320,000. Tax = $320,000 x 25% = $80,000, paid in year 3: $80,000 x 0.751 = $60,080.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: [
    {
      id: "cr-d2-01", area: "d", o: ["d2a", "d2b", "d2c"],
      scenario: "Calvoria Co makes batteries for electric bicycles. It is considering a four-year project to make a heavy-duty battery pack for cargo bikes used by delivery firms. A market survey, already paid for, gives the sales volumes below. Notes: (1) A production machine would cost $1,200,000, payable now, and would be sold for $100,000 at the end of year 4. (2) The selling price will be $25 a unit and the variable cost $12 a unit, both in today's prices. Selling prices are expected to rise by 3% a year and variable costs by 5% a year. (3) Incremental fixed costs will be $300,000 a year in today's prices, rising by 4% a year. (4) Working capital equal to 12% of each year's sales revenue must be in place at the start of that year. It will be released in full at the end of year 4. (5) Tax-allowable depreciation is available at 25% a year on a reducing balance, first claimed against year 1 profits, with a balancing allowance or charge in year 4. (6) Tax on profits is 30%, paid one year in arrears. (7) Calvoria's nominal after-tax weighted average cost of capital is 12%, and general inflation is expected to be 3.5% a year. Assume all cash flows arise at the end of the year, except where stated. Abebi, a non-executive director, has suggested that it would be simpler to state every cash flow in today's prices and discount at Calvoria's real cost of capital, about 8.2%. The sales director is confident of the volumes for the first three years, but expects rival products to cut sales sharply in year 4. Some board members are also concerned that the battery pack ties up a large amount of working capital.",
      table: { caption: "Calvoria Co: forecast sales volumes", head: ["Year", "Units"], rows: [["1", "60,000"], ["2", "80,000"], ["3", "90,000"], ["4", "50,000"]] },
      items: [
        {
          id: "cr-d2-01-1", type: "fill", marks: 10, diff: 3, unit: "$'000",
          stem: "Complete the net present value calculation for the battery pack, in money terms, at Calvoria's nominal after-tax cost of capital of 12%, using these discount factors: year 1 0.893, year 2 0.797, year 3 0.712, year 4 0.636, year 5 0.567. Give each answer to the nearest $'000, as a positive figure: each line says which way it goes.",
          lines: [
            { t: "Machine, time 0", v: -1200 },
            { t: "Working capital, time 0", v: -185.4 },
            { t: "Sales revenue, year 2", gap: { value: 2122, dp: 0 } },
            { t: "Variable costs, year 2 (an outflow)", gap: { value: 1058, dp: 0 } },
            { t: "Fixed costs, year 3 (an outflow)", gap: { value: 337, dp: 0 } },
            { t: "Tax paid in year 3 on year 2's taxable cash flow (an outflow)", gap: { value: 222, dp: 0 } },
            { t: "Tax saved in year 4 by year 3's tax-allowable depreciation", gap: { value: 51, dp: 0 } },
            { t: "Tax saved in year 5 by the balancing allowance", gap: { value: 122, dp: 0 } },
            { t: "Working capital cash flow at time 1 (an outflow)", gap: { value: 69, dp: 0 } },
            { t: "Working capital cash flow at time 3 (an inflow)", gap: { value: 126, dp: 0 } },
            { t: "Net cash flow, year 3", gap: { value: 843, dp: 0 } },
            { t: "Net present value at 12%", gap: { value: 352, dp: 0 }, total: true }
          ],
          steps: [
            "Sales ($'000): year 1 60,000 x $25 x 1.03 = 1,545.0; year 2 80,000 x $25 x 1.03² = 2,121.8; year 3 90,000 x $25 x 1.03³ = 2,458.6; year 4 50,000 x $25 x 1.03⁴ = 1,406.9.",
            "Variable costs: year 1 60,000 x $12 x 1.05 = 756.0; year 2 80,000 x $12 x 1.05² = 1,058.4; year 3 1,250.2; year 4 729.3.",
            "Fixed costs: $300,000 x 1.04 = 312.0; x 1.04² = 324.5; x 1.04³ = 337.5; x 1.04⁴ = 351.0.",
            "Taxable cash flow: year 1 477.0; year 2 738.9; year 3 870.9; year 4 326.6. Tax at 30%, a year later: 143.1 (year 2), 221.7 (year 3), 261.3 (year 4), 98.0 (year 5).",
            "TAD: 300.0, 225.0, 168.75, then balancing allowance 506.25 - 100 = 406.25. Tax saved, a year later: 90.0 (year 2), 67.5 (year 3), 50.6 (year 4), 121.9 (year 5).",
            "Working capital needed (12% of sales): 185.4, 254.6, 295.0, 168.8. Flows: time 0 -185.4; time 1 -69.2; time 2 -40.4; time 3 +126.2; time 4 +168.8.",
            "Net cash flows: time 0 -1,385.4; year 1 477.0 - 69.2 = 407.8; year 2 738.9 - 143.1 + 90.0 - 40.4 = 645.4; year 3 870.9 - 221.7 + 67.5 + 126.2 = 843.0; year 4 326.6 - 261.3 + 50.6 + 168.8 + 100.0 = 384.8; year 5 -98.0 + 121.9 = 23.9.",
            "Present values at 12%: 407.8 x 0.893 = 364.2; 645.4 x 0.797 = 514.4; 843.0 x 0.712 = 600.2; 384.8 x 0.636 = 244.7; 23.9 x 0.567 = 13.5; total 1,737.0.",
            "NPV = 1,737.0 - 1,385.4 = 351.6, or $352,000."
          ],
          why: "Each item is inflated at its own rate, tax and TAD savings fall a year later, working capital moves with each year's sales, and the money cash flows are discounted at the nominal after-tax rate.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-d2-01-2", type: "write", marks: 5, diff: 2,
          stem: "Explain why Calvoria should appraise the project in money (nominal) terms rather than in today's prices at its real cost of capital, as Abebi suggests, and explain how inflation affects the working capital and tax-allowable depreciation in the appraisal.",
          guide: [
            { p: "The two approaches give the same NPV only if every cash flow rises at the general rate of inflation (3.5%); here selling prices (3%), variable costs (5%) and fixed costs (4%) rise at different specific rates.", m: 1 },
            { p: "With different rates, the real approach cannot show that costs rise faster than prices, so the contribution margin is squeezed each year; inflating each item at its own rate shows this.", m: 1 },
            { p: "The real cost of capital of about 8.2% comes from Fisher's formula, 1.12 ÷ 1.035 - 1, using general inflation; it does not fit cash flows rising at other rates.", m: 1 },
            { p: "The tax savings on tax-allowable depreciation are based on the machine's cost of $1.2m and do not rise with inflation; in a real appraisal they would have to be deflated, so the nominal approach is simpler and less prone to error.", m: 1 },
            { p: "Tax is paid a year in arrears on money profits, so it too is a money cash flow.", m: 1 },
            { p: "Working capital is 12% of money sales revenue, so inflation raises the amount needed each year even with constant volume; the extra investment is an outflow, and all of it is released in year 4.", m: 1 },
            { p: "The scrap proceeds of $100,000 are stated in money terms and are not inflated again.", m: 1 },
            { p: "Whichever approach is used, cash flows and discount rate must be on the same basis: money cash flows at the nominal rate of 12%, real cash flows at the real rate.", m: 1 }
          ],
          model: "The real and nominal approaches give the same NPV only when every cash flow rises at the general rate of inflation, because inflating at that rate and discounting at the money rate cancels out. Calvoria's cash flows do not behave like that. Selling prices are expected to rise by 3% a year, variable costs by 5% and fixed costs by 4%, while general inflation is 3.5%. The real cost of capital of about 8.2% is found from Fisher's formula, 1.12 ÷ 1.035 - 1, using general inflation, so it suits only cash flows that rise at 3.5%. If the cash flows were left in today's prices, the appraisal would miss the fact that costs rise faster than selling prices, so the contribution per battery shrinks each year. The money approach inflates each item at its own rate and discounts at the nominal rate of 12%, which shows the squeeze. Tax also favours the money approach. The tax-allowable depreciation is based on the machine's cost of $1.2 million and does not rise with prices, and the scrap proceeds of $100,000 are already in money terms; in a real appraisal these would have to be deflated. Tax itself is paid a year in arrears on money profits. Working capital is 12% of each year's money sales revenue, so inflation increases the amount tied up even when volume is steady. The extra investment each year is a cash outflow, and the whole amount is released when the project ends. The key rule is consistency: money cash flows at the money rate.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-d2-01-3", type: "write", marks: 5, diff: 2,
          stem: "Discuss the main limitations of the appraisal and advise Calvoria's board whether to go ahead with the battery pack. Points made correctly on your own figures from the first task earn the marks, even if those figures are wrong.",
          guide: [
            { p: "The NPV of about $352,000 is positive, so on the figures the project should add value for shareholders (credit the learner's own NPV).", m: 1 },
            { p: "The NPV relies heavily on year 3: most of the present value comes in years 2 and 3, and year 4's volume is expected to fall sharply, so the timing and size of the fall matter.", m: 1 },
            { p: "The inflation rates are estimates; if variable or fixed costs rise faster than forecast, or prices cannot rise by 3%, the margin and NPV fall. Sensitivity analysis on price and cost inflation, and on volumes, would show how far each can change.", m: 1 },
            { p: "Sales volumes come from one survey and rivals are expected; if volumes fall short, both contribution and NPV fall, while the machine cost is committed.", m: 1 },
            { p: "The 12% WACC assumes the project has the same business risk as Calvoria's existing work and leaves its gearing unchanged; a new market may be riskier and need a higher rate.", m: 1 },
            { p: "Working capital of up to $295,000 is tied up, which may strain liquidity; the board should check that it can be financed, though it is released at the end.", m: 1 },
            { p: "Assumptions such as year-end cash flows, tax rates, the timing of tax relief and enough taxable profits to use the allowances may not hold; the scrap value of $100,000 is uncertain.", m: 1 },
            { p: "Non-financial factors: fit with Calvoria's strategy, relationships with delivery firms, and whether the product leads to later opportunities after year 4.", m: 1 },
            { p: "A clear recommendation: go ahead on the strength of the positive NPV, subject to sensitivity analysis on volumes and inflation and a check on financing.", m: 1 }
          ],
          model: "The appraisal gives an NPV of about $352,000, which suggests the battery pack would increase shareholders' wealth. The figure is, however, only as reliable as its estimates. Most of the value comes from years 2 and 3, when volumes are highest; the sales director already expects rivals to cut sales sharply in year 4, and the volumes come from a single survey. If sales fall short earlier, contribution falls while the cost of the machine is already committed. The inflation rates are also uncertain. The appraisal assumes that selling prices can rise by 3% a year while variable costs rise by 5%; if competition stops Calvoria raising prices, or costs rise faster, the margin will be squeezed further. Sensitivity analysis would show how much volumes, prices and cost inflation could change before the NPV became negative. The 12% cost of capital assumes the project carries the same business risk as Calvoria's existing work and does not change its gearing. A new product for a new group of customers may be riskier, which would call for a higher rate. The project ties up working capital of up to about $295,000, which the board must be able to finance, though it comes back at the end. I recommend that Calvoria goes ahead, because the NPV is large relative to the risks identified, but only after sensitivity analysis confirms that the result survives a modest fall in volumes or rise in costs, and after it has confirmed the finance for the machine and working capital.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "cr-d2-02", area: "d", o: ["d2a", "d2c"],
      scenario: "Isolveta Co runs passenger ferries between islands. It is considering buying an electric ferry to replace a chartered vessel on one route. The ferry would cost $600,000, payable now, and would be used for five years. Its resale value at the end of year 5 is estimated at $60,000 in today's prices. Fares on the route are expected to bring in $420,000 a year and running costs, mainly crew wages, electricity and maintenance, are expected to be $250,000 a year, both in today's prices. The finance team has assumed that fares, running costs and the resale value will all rise in line with general inflation, which is expected to be 4% a year. Isolveta's nominal cost of capital is 13.36%. Isolveta has large tax losses brought forward from earlier years and expects to pay no tax during the project's life, so tax can be ignored. Assume all cash flows arise at the end of the year, except the cost of the ferry. Kalinda, the finance assistant, prepared the appraisal in today's prices at the real cost of capital. Mattias, the operations director, says this cannot be right, because 'inflation has been left out'. The purchasing manager has since warned that crew wages and electricity prices are likely to rise faster than fares: she expects running costs to rise by 7% a year, while fares rise by 4% a year. The board wants to know whether to buy the ferry or keep chartering a vessel, which can be ended at three months' notice.",
      table: { caption: "Isolveta Co: the electric ferry, in today's prices", head: ["Item", "Amount ($)"], rows: [["Cost of the ferry, now", "600,000"], ["Fares, each year for 5 years", "420,000"], ["Running costs, each year for 5 years", "250,000"], ["Resale value, end of year 5", "60,000"]] },
      items: [
        {
          id: "cr-d2-02-1", type: "fill", marks: 5, diff: 2, unit: "real terms",
          stem: "Complete the appraisal of the ferry using the real approach, on the finance team's assumption that every cash flow rises with general inflation. At the real rate, use a 5-year annuity factor of 3.890 and a year-5 discount factor of 0.650.",
          lines: [
            { t: "Real cost of capital (%, one decimal place)", gap: { value: 9, dp: 1 } },
            { t: "Present value of the net operating cash flows, years 1 to 5 ($, nearest $)", gap: { value: 661300, dp: 0 } },
            { t: "Present value of the resale value ($, nearest $)", gap: { value: 39000, dp: 0 } },
            { t: "Cost of the ferry, time 0 ($)", v: -600000 },
            { t: "Net present value ($, nearest $)", gap: { value: 100300, dp: 0 }, total: true }
          ],
          steps: [
            "Real rate: (1 + r) = 1.1336 ÷ 1.04 = 1.09, so r = 9.0%.",
            "Net operating cash flow in today's prices = $420,000 - $250,000 = $170,000 a year.",
            "Present value = $170,000 x 3.890 (5-year annuity factor at 9%) = $661,300.",
            "Resale value = $60,000 x 0.650 (5-year factor at 9%) = $39,000.",
            "NPV = $661,300 + $39,000 - $600,000 = $100,300."
          ],
          why: "Cash flows in today's prices are discounted at the real rate, found from the nominal rate with Fisher's formula; with every item rising at the general rate this gives the same NPV as the money approach.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-d2-02-2", type: "num", marks: 3, diff: 2,
          stem: "If the purchasing manager is right that running costs will rise by 7% a year while fares rise by 4% a year, what will the ferry's net operating cash flow be in year 2, in money terms? Give your answer to the nearest $.",
          answer: { value: 168047, dp: 0, unit: "$" },
          steps: [
            "Fares in year 2 = $420,000 x 1.04 x 1.04 = $454,272.",
            "Running costs in year 2 = $250,000 x 1.07 x 1.07 = $286,225.",
            "Net operating cash flow = $454,272 - $286,225 = $168,047."
          ],
          why: "With specific inflation rates each item is inflated at its own rate; the net figure is below its year 2 money value under general inflation ($183,872), as costs grow faster than fares.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-d2-02-3", type: "write", marks: 6, diff: 2,
          stem: "Respond to Mattias's comment: explain why Kalinda's approach is valid on the finance team's assumption, and why the money (nominal) approach would be needed if the purchasing manager's forecast is right or if Isolveta were paying tax.",
          guide: [
            { p: "Inflation has not been left out: the real rate of 9% is derived from the nominal rate of 13.36% by Fisher's formula, (1 + i) = (1 + r)(1 + h), so it removes the general inflation the nominal rate contains.", m: 1 },
            { p: "If every cash flow rises at 4%, inflating each by 1.04 per year and discounting at 13.36% gives the same present value as discounting today's prices at 9%: the inflation in the cash flows and in the rate cancel out.", m: 1 },
            { p: "So, on the finance team's assumption, the real approach gives the same NPV as the money approach and is simpler, as no cash flow needs inflating.", m: 1 },
            { p: "The real approach is valid only if cash flows and rate are on the same basis; discounting today's prices at 13.36% would understate the NPV, and inflated cash flows at 9% would overstate it.", m: 1 },
            { p: "If running costs rise at 7% while fares rise at 4%, the items no longer rise at the general rate; each must be inflated at its own rate and the money cash flows discounted at 13.36%.", m: 1 },
            { p: "The real approach would then miss the squeeze on margins: in year 2 the net cash flow is about $168,000 in money terms instead of about $184,000 under general inflation, and the gap widens each year.", m: 1 },
            { p: "With tax, tax-allowable depreciation is based on the ferry's original cost and its tax savings do not rise with inflation, so they are money figures; tax payments in arrears are also easier to handle in money terms.", m: 1 },
            { p: "The resale value would also need its own rate if it were not expected to rise with general inflation.", m: 1 }
          ],
          model: "Mattias's concern is understandable, but Kalinda has not ignored inflation. The nominal cost of capital of 13.36% includes investors' reward for expected general inflation of 4%. Using Fisher's formula, (1 + i) = (1 + r)(1 + h), the real cost of capital is 1.1336 ÷ 1.04 - 1 = 9%, so the inflation is removed from the rate. If every cash flow rises at 4%, then inflating each one by 1.04 a year and discounting at 13.36% gives exactly the same present value as leaving it in today's prices and discounting at 9%: the inflation in the cash flows and the inflation in the rate cancel out. On the finance team's assumption, Kalinda's approach therefore gives the right NPV and is simpler. What matters is consistency: today's prices at the real rate, or money cash flows at the money rate. The real approach stops working if the purchasing manager is right. If running costs rise by 7% a year while fares rise by only 4%, the items no longer move with general inflation. Each must be inflated at its own rate and the resulting money cash flows discounted at 13.36%. In today's prices the margin looks constant at $170,000 a year, but in money terms it is squeezed: in year 2 the net cash flow is about $168,000 rather than about $184,000, and the gap widens each year. The real approach cannot show this. Tax would also favour the money approach. Tax-allowable depreciation is based on the ferry's original cost and its tax savings do not rise with prices, so they are money cash flows; in a real appraisal they would have to be deflated, which is easy to get wrong.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-d2-02-4", type: "write", marks: 6, diff: 2,
          stem: "Advise Isolveta's board whether to buy the electric ferry, discussing the effect of the purchasing manager's forecast and any other factors the board should consider. Points made correctly on your own figures from the earlier tasks earn the marks, even if those figures are wrong.",
          guide: [
            { p: "On the finance team's assumption the NPV is about $100,300, positive, so buying the ferry should add value (credit the learner's own figure).", m: 1 },
            { p: "If running costs rise at 7%, the margin shrinks every year (year 2 net cash flow about $168,000 against $184,000 under general inflation) and the NPV falls substantially; a money appraisal gives an NPV of only about $18,000 (credit a reasoned estimate that it falls but stays a little positive).", m: 1 },
            { p: "The NPV is therefore very sensitive to the relative rates of cost and fare inflation; sensitivity analysis should show the cost inflation at which the NPV becomes zero.", m: 1 },
            { p: "Isolveta may be able to raise fares faster than 4% if costs rise; whether it can depends on competition, regulation of island routes and passengers' willingness to pay.", m: 1 },
            { p: "The ferry is a five-year commitment of $600,000, while the charter can be ended at three months' notice: buying gives up flexibility, which has value when costs are uncertain.", m: 1 },
            { p: "The resale value of $60,000 and the five-year life of an electric ferry are uncertain, as the technology is new.", m: 1 },
            { p: "With tax losses, the company gains no tax relief now; if it starts paying tax during the life, TAD on the ferry could add value.", m: 1 },
            { p: "Non-financial factors: lower emissions and noise from an electric ferry, reliability and control over service, and staff training.", m: 1 },
            { p: "A clear recommendation that follows from the analysis, for example buy the ferry only if fares can be raised in line with costs or the cost forecast is unlikely; otherwise keep chartering and review.", m: 1 }
          ],
          model: "On the finance team's assumption that every cash flow rises with general inflation, the ferry has an NPV of about $100,300, so buying it appears to add value compared with chartering. That result depends heavily on the relationship between fares and running costs. If the purchasing manager is right and running costs rise by 7% a year while fares rise by 4%, the margin is squeezed every year: by year 2 the net cash flow is about $168,000 instead of about $184,000, and the gap grows each year. A money appraisal on these figures, discounted at 13.36%, gives an NPV of only about $18,000, still positive but with little room for error. The board should therefore treat the decision as finely balanced and ask for sensitivity analysis showing the rate of cost inflation at which the NPV falls to zero. A key question is whether Isolveta could raise fares faster than 4% if costs rise. That depends on competition on the route, any regulation of island fares and how sensitive passengers are to price. The board should also weigh flexibility. The charter can be ended at three months' notice, while the ferry commits $600,000 for five years. When costs are uncertain, the ability to change course has value that the NPV does not show. The resale value of $60,000 and the life of a new electric vessel are also uncertain. On the other side, an electric ferry would cut emissions and noise and give Isolveta control over its service, and if it returns to paying tax, tax-allowable depreciation would add to the ferry's value. I would advise the board to buy the ferry only if it is confident that fares can rise broadly in line with running costs; if not, it should keep the charter for now and review the decision as cost trends become clearer.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ]
};
