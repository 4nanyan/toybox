// ACCA MA part D4: Asset budgeting and investment appraisal. Original content (see acca/tools/FORMAT.md).
(window.ACCA_MA_DATA = window.ACCA_MA_DATA || {}).d4 = {
  lessons: {
    d4a: {
      cap: "Planning asset spend",
      tldr: "Asset spending lasts for years, so it is planned in stages, kept apart from day-to-day costs and set out in a capital expenditure budget.",
      icon: "building",
      points: [
        { h: "Investment planning", t: "Buying long-lived assets ties up large sums for years and is hard to reverse, so it follows the **long-term plan** and passes through set stages before money is committed." },
        { h: "The stages", t: "**Identify** opportunities, **screen** them against strategy and limits, **evaluate** the shortlist in detail (financial and non-financial), **authorise** at the right level, **implement**, then **review** with a post-completion audit." },
        { h: "Post-completion audit", t: "Compares a project's actual costs and benefits with those in its appraisal. It shows lessons for future proposals and discourages over-optimistic forecasts; it cannot undo the decision." },
        { h: "Capital expenditure", t: "Spending to **buy or improve** non-current assets that give benefits for more than one period: the price plus costs of getting the asset ready to use, such as delivery and installation." },
        { h: "Revenue expenditure", t: "Spending on **running** the business and **keeping** assets in their present condition: repairs, servicing, fuel, insurance, wages. It is charged in full to profit in the period." },
        { h: "How each is reported", t: "Capital expenditure goes to the **statement of financial position** and reaches profit over time as **depreciation**. Revenue expenditure goes straight to the **statement of profit or loss**." },
        { h: "The capital budget", t: "Lists approved and committed projects with their cost and **timing of payments**, usually over several years. Proposals come from departments and are reviewed against the long-term plan and the funds available." },
        { h: "Links to other budgets", t: "Its **payments** go into the cash budget, the assets into the budgeted statement of financial position, and their **depreciation** into the budgeted statement of profit or loss." }
      ],
      visual: {
        kind: "flow", title: "From idea to review",
        steps: [
          { h: "Identify", t: "Departments put forward proposals" },
          { h: "Screen", t: "Drop those that do not fit strategy or limits" },
          { h: "Evaluate", t: "Appraise the shortlist, financial and non-financial" },
          { h: "Authorise", t: "Approval at a level that suits the sum" },
          { h: "Implement", t: "Buy, install and monitor against budget" },
          { h: "Review", t: "Post-completion audit: actual against forecast" }
        ]
      },
      terms: [
        { t: "Capital expenditure", d: "Spending to acquire or improve non-current assets that bring benefits over more than one period." },
        { t: "Revenue expenditure", d: "Spending on day-to-day running costs and on keeping assets in their existing condition." },
        { t: "Capital expenditure budget", d: "A budget, often covering several years, of the asset projects planned and the timing of their payments." },
        { t: "Screening", d: "An early check that a proposal fits the organisation's strategy and limits before it is appraised in detail." },
        { t: "Post-completion audit", d: "A review after a project has run, comparing actual results with the forecasts used to approve it." }
      ],
      example: {
        scenario: "Linmoor Logistics buys a van: price $26,000, delivery $500, racking fitted inside $1,500, a year's insurance $800 and the first tank of fuel $100. The van is ordered with a 25% deposit in quarter 1, and the balance is paid on delivery in quarter 2.",
        steps: [
          "Capital: price, delivery and racking, as they buy the van and make it ready to use: $26,000 + $500 + $1,500 = $28,000.",
          "Revenue: insurance and fuel ($900), as they are running costs charged to profit.",
          "The deposit counts only the price: 25% x $26,000 = $6,500, paid in quarter 1.",
          "Balance of the price in quarter 2: $26,000 - $6,500 = $19,500, with delivery and racking ($2,000) paid then too.",
          "The cash budget shows $6,500 in quarter 1 and $21,500 in quarter 2; profit is charged depreciation on $28,000 over the van's life."
        ],
        answer: "Capital expenditure is $28,000, paid $6,500 in quarter 1 and $21,500 in quarter 2; the $900 is revenue expenditure."
      },
      traps: [
        { wrong: "A large sum is always capital expenditure.", right: "What it is for decides: buying or improving an asset is capital; repairing or running it is revenue." },
        { wrong: "Capital expenditure is charged to profit when paid.", right: "It is held as an asset and charged to profit through depreciation." },
        { wrong: "Depreciation is a payment in the capital budget.", right: "Depreciation moves no cash; the budget shows when the asset is paid for." },
        { wrong: "The post-completion audit approves the project.", right: "Approval comes at authorisation; the audit looks back once the project has run." }
      ],
      check: {
        q: "A company pays to repaint its existing offices in the same colour. What is this?",
        options: ["Capital expenditure", "Revenue expenditure", "A capital budget payment"],
        answer: 1,
        why: "Repainting keeps an existing asset in its present condition; it does not improve it, so it is revenue expenditure charged to profit."
      }
    },
    d4b: {
      cap: "Interest and rates",
      tldr: "Simple interest is on the original sum only; compound interest earns interest on interest; the effective rate is the true yearly rate.",
      icon: "growth",
      points: [
        { h: "Simple interest", t: "Interest each period on the **original principal** only. Value after n periods: **V = P(1 + nr)**. $1,000 at 10% simple grows by $100 every year." },
        { h: "Compound interest", t: "Interest is added to the balance and then **earns interest itself**. Value after n periods: **V = P(1 + r)ⁿ**. $1,000 at 10% compound is $1,210 after two years." },
        { h: "Match rate and period", t: "r and n must use the **same period**: a quarterly rate with a number of quarters, a monthly rate with a number of months." },
        { h: "Nominal rate", t: "The stated yearly rate, such as 12% a year **compounded monthly**. It is divided by the number of periods in a year to give the rate per period: here 1% a month." },
        { h: "Effective annual rate", t: "The true yearly rate once compounding is counted: **(1 + rate per period)ⁿ - 1**, n being the periods in a year. 1% a month gives 1.01¹² - 1 = 12.68%." },
        { h: "More often, more interest", t: "For the same nominal rate, the more often interest is compounded, the **higher** the effective rate. With yearly compounding nominal and effective rates are equal." },
        { h: "Back to a period rate", t: "From an effective annual rate R, the equivalent rate for 1/n of a year is **(1 + R)^(1/n) - 1**, not R ÷ n." },
        { h: "Finding a rate", t: "If P grows to V in n years at compound interest, the yearly rate is **(V ÷ P)^(1/n) - 1**." }
      ],
      visual: {
        kind: "chart", type: "line", title: "$1,000 at 10% a year",
        x: "Years", y: "Value ($)",
        series: [
          { label: "Simple interest", points: [[0, 1000], [1, 1100], [2, 1200], [3, 1300], [4, 1400], [5, 1500], [6, 1600], [7, 1700], [8, 1800], [9, 1900], [10, 2000]] },
          { label: "Compound interest", points: [[0, 1000], [1, 1100], [2, 1210], [3, 1331], [4, 1464], [5, 1611], [6, 1772], [7, 1949], [8, 2144], [9, 2358], [10, 2594]] }
        ],
        note: "Simple interest adds the same $100 each year; compound interest adds more each year as interest earns interest."
      },
      terms: [
        { t: "Principal", d: "The sum first invested or borrowed, on which interest is calculated." },
        { t: "Simple interest", d: "Interest calculated each period on the original principal only." },
        { t: "Compound interest", d: "Interest calculated on the principal plus the interest already added." },
        { t: "Nominal rate", d: "The stated yearly interest rate, before the effect of compounding within the year." },
        { t: "Effective annual rate", d: "The yearly rate that gives the same result as the stated rate once compounding within the year is counted." }
      ],
      example: {
        scenario: "Wenda puts $10,000 into an account paying a nominal 8% a year, compounded quarterly, for 3 years.",
        steps: [
          "Rate per quarter = 8% ÷ 4 = 2%.",
          "Number of quarters = 3 x 4 = 12.",
          "Value = $10,000 x 1.02¹² = $10,000 x 1.26824 = $12,682 (nearest $).",
          "Effective annual rate = 1.02⁴ - 1 = 0.0824, or 8.24%.",
          "Check: $10,000 x 1.0824³ = $12,682, the same answer.",
          "At 8% simple interest she would have $10,000 x (1 + 3 x 0.08) = $12,400."
        ],
        answer: "Wenda has $12,682; the effective annual rate is 8.24%, above the nominal 8%."
      },
      traps: [
        { wrong: "Effective rate = nominal rate.", right: "Only with yearly compounding; compounding more often makes the effective rate higher." },
        { wrong: "Monthly rate = effective annual rate ÷ 12.", right: "Take the twelfth root: (1 + R)^(1/12) - 1." },
        { wrong: "Use a yearly rate with quarters.", right: "Rate and number of periods must use the same period." },
        { wrong: "Compound interest adds the same sum each year.", right: "That is simple interest; compound interest grows each year." }
      ],
      check: {
        q: "$2,000 is invested at 5% a year simple interest. How much interest is earned over 3 years?",
        options: ["$300", "$315", "$100"],
        answer: 0,
        why: "Simple interest is the principal x rate x years: $2,000 x 5% x 3 = $300. $315 would be compound interest."
      }
    },
    d4c: {
      cap: "Discounting",
      tldr: "Discounting brings future sums back to today's value; annuity factors value equal yearly sums, and 1 ÷ r values a sum paid forever.",
      icon: "money",
      points: [
        { h: "Compounding", t: "Moves a sum **forward**: a sum P today is worth **P(1 + r)ⁿ** after n years. It answers \"what will this be worth later?\"" },
        { h: "Discounting", t: "Moves a sum **back**: V received in n years is worth **V ÷ (1 + r)ⁿ** today, its **present value**. The discount factor (1 + r)⁻ⁿ is in the present value table." },
        { h: "Rate and time", t: "A higher rate or a later date gives a **lower** present value. Money now can be invested, so it is worth more than the same sum later." },
        { h: "Annuity", t: "An equal sum at the end of each year for a set number of years. PV = sum x **annuity factor**, the total of the yearly discount factors (annuity table)." },
        { h: "Delayed annuity", t: "Equal sums for years 3 to 6: annuity factor for 6 years **less** that for 2 years. Subtract the years before the first payment." },
        { h: "Annuity in advance", t: "If the first sum is paid **now** (year 0), PV = sum x (1 + annuity factor for one year fewer)." },
        { h: "Perpetuity", t: "An equal sum every year **forever** from year 1: PV = sum ÷ r. From year 0 add one sum; starting later, discount the year-before value back." },
        { h: "Finding the sum", t: "To repay a loan in equal year-end instalments: instalment = **loan ÷ annuity factor**." }
      ],
      visual: {
        kind: "compare", title: "Which factor to use",
        cols: ["Cash flow", "Present value"],
        rows: [
          { h: "One sum, year n", cells: ["Paid once, n years away", "Sum x discount factor for year n"] },
          { h: "Annuity, years 1 to n", cells: ["Equal sums each year end", "Sum x annuity factor for n years"] },
          { h: "Delayed annuity", cells: ["Equal sums, years m to n", "Sum x (AF n less AF m-1)"] },
          { h: "Annuity in advance", cells: ["First sum today, n sums", "Sum x (1 + AF n-1)"] },
          { h: "Perpetuity", cells: ["Equal sums forever from year 1", "Sum ÷ r"] }
        ]
      },
      terms: [
        { t: "Present value", d: "What a future sum is worth today at a given rate of interest." },
        { t: "Discount factor", d: "The amount today equal to $1 received after n years: 1 ÷ (1 + r)ⁿ." },
        { t: "Annuity", d: "An equal sum received or paid each year for a set number of years." },
        { t: "Annuity factor", d: "The present value of $1 a year for n years, the sum of the discount factors for years 1 to n." },
        { t: "Perpetuity", d: "An equal sum received or paid each year forever." }
      ],
      example: {
        scenario: "Tolhurst Estates will receive rent of $20,000 a year at the end of each of years 3 to 6. Its interest rate is 10% a year. Use the tables.",
        steps: [
          "Annuity factor at 10% for 6 years = 4.355.",
          "Annuity factor at 10% for 2 years (the years with no rent) = 1.736.",
          "Factor for years 3 to 6 = 4.355 - 1.736 = 2.619.",
          "PV = $20,000 x 2.619 = $52,380.",
          "Check: discount factors for years 3 to 6 are 0.751 + 0.683 + 0.621 + 0.564 = 2.619."
        ],
        answer: "The rent for years 3 to 6 is worth $52,380 today."
      },
      traps: [
        { wrong: "Delayed annuity: subtract the first payment year.", right: "Subtract the factor for the years before the first payment: years 3 to 6 is AF6 less AF2." },
        { wrong: "Perpetuity from year 3 = sum ÷ r.", right: "Sum ÷ r gives its value at year 2; discount that back two years." },
        { wrong: "Discounting finds a future value.", right: "Discounting gives today's value; compounding gives a future value." },
        { wrong: "Annuity factor = discount factor x years.", right: "It is the sum of each year's own discount factor." }
      ],
      check: {
        q: "What is the present value of $1,000 a year forever, starting in one year's time, at 5%?",
        options: ["$50", "$20,000", "$21,000"],
        answer: 1,
        why: "A perpetuity from year 1 is worth the yearly sum ÷ r: $1,000 ÷ 0.05 = $20,000. $21,000 would add a payment today."
      }
    },
    d4d: {
      cap: "Relevant cash flows",
      tldr: "Appraise a project on the future extra cash it causes: leave out sunk costs, depreciation, unchanged overheads and interest.",
      icon: "coins",
      points: [
        { h: "Cash, not profit", t: "Profit includes **non-cash items** (depreciation) and depends on **accounting policies** and accruals. Cash flows show **when** money moves, which discounting needs, and cash is what adds to owners' wealth." },
        { h: "Relevant means three things", t: "A relevant cash flow is **future**, **incremental** (it arises only if the project goes ahead) and **cash**. Anything else is left out." },
        { h: "Leave out", t: "**Sunk costs** (spent already), **committed costs** (must be paid whatever is decided), **depreciation**, and **apportioned fixed overheads** that do not change in total." },
        { h: "Finance costs", t: "Interest and loan repayments are left out: the **discount rate** already allows for the cost of finance. Counting interest too would charge for it twice." },
        { h: "Opportunity costs", t: "A benefit given up by using a resource in the project, such as rent lost on space or the sale proceeds of an owned machine, is a **relevant cost**." },
        { h: "Materials", t: "Regularly used: **replacement cost**. In inventory with no other use: the **higher** of scrap value and any alternative use. Their original cost is sunk." },
        { h: "Labour", t: "Idle staff paid anyway: **nil**. Extra staff hired: their wage. Staff moved from other work: **wage plus the contribution lost** on that work." },
        { h: "Other relevant items", t: "Extra fixed costs, **lost contribution** on existing products, **working capital** put in at the start and released at the end, and scrap or sale proceeds of assets." }
      ],
      visual: {
        kind: "compare", title: "In or out of the appraisal",
        cols: ["Include", "Leave out"],
        rows: [
          { h: "Past spending", cells: ["Nothing", "Sunk costs such as surveys"] },
          { h: "Overheads", cells: ["Extra overhead caused by the project", "Share of unchanged overheads"] },
          { h: "Assets", cells: ["Cost, sale and scrap proceeds", "Depreciation and book value"] },
          { h: "Resources owned", cells: ["Opportunity cost of using them", "Their original cost"] },
          { h: "Finance", cells: ["Nothing: the discount rate covers it", "Interest and loan repayments"] },
          { h: "Working capital", cells: ["Outflow at start, inflow at end", "Nothing"] }
        ]
      },
      terms: [
        { t: "Relevant cash flow", d: "A future, incremental cash flow that arises because of the decision." },
        { t: "Sunk cost", d: "Money already spent, which no decision now can change." },
        { t: "Committed cost", d: "A future cost that must be paid whatever is decided, for example under a signed contract." },
        { t: "Opportunity cost", d: "The benefit given up by using a resource in one way rather than in its best alternative." },
        { t: "Incremental cash flow", d: "The difference in cash flows between going ahead with the project and not going ahead." }
      ],
      example: {
        scenario: "Pembury Ltd's new product shows a yearly profit of $40,000 after depreciation of $18,000 and $7,000 of head office costs apportioned to it (total head office costs do not change). It will reduce contribution on an existing product by $9,000 a year.",
        steps: [
          "Start from profit: $40,000.",
          "Add back depreciation, which is not a cash flow: + $18,000.",
          "Add back the apportioned head office costs, which are paid anyway: + $7,000.",
          "Deduct the contribution lost on the existing product: - $9,000.",
          "Relevant yearly cash flow = $40,000 + $18,000 + $7,000 - $9,000 = $56,000."
        ],
        answer: "The project's relevant cash inflow is $56,000 a year."
      },
      traps: [
        { wrong: "Include money already spent on research.", right: "It is sunk; no decision now changes it." },
        { wrong: "Deduct depreciation as a cost.", right: "It moves no cash; the asset's cost is counted when paid." },
        { wrong: "Deduct loan interest each year.", right: "The discount rate allows for finance; deducting interest counts it twice." },
        { wrong: "Materials in inventory cost what was paid.", right: "Use replacement cost, or scrap or alternative-use value if not replaced." }
      ],
      check: {
        q: "A company spent $5,000 on a feasibility study last month. How should this be treated in appraising the project?",
        options: ["Include it at year 0", "Leave it out", "Spread it over the project's life"],
        answer: 1,
        why: "The study has been paid for whatever is decided, so it is a sunk cost and not a relevant cash flow."
      }
    },
    d4e: {
      cap: "Net present value",
      tldr: "NPV discounts every cash flow of a project to today at the cost of capital and adds them up; accept if it is positive.",
      icon: "money",
      points: [
        { h: "What NPV is", t: "**Net present value** = present value of all the project's cash inflows less the present value of its outflows, each discounted at the **cost of capital**." },
        { h: "Timing conventions", t: "**Year 0** is now and is not discounted. A cash flow during a year is treated as arising at the **end** of that year, so year 1 uses the 1-year factor." },
        { h: "Discount factors", t: "Factor = 1 ÷ (1 + r)ⁿ, read from the **present value table** to 3 places. Equal yearly flows from year 1 use the **annuity table** factor once." },
        { h: "Cash, not profit", t: "Use **cash flows**. Depreciation is not cash, so add it back to profit. Interest is left out: the discount rate already charges for the money tied up." },
        { h: "Do not forget", t: "Scrap or **residual value** is an inflow in the final year. **Working capital** is an outflow when it is put in and an inflow when it is released." },
        { h: "The decision", t: "**Positive NPV**: the project earns more than the cost of capital and adds to shareholders' wealth, so accept. **Negative NPV**: reject. Between mutually exclusive projects, pick the **higher NPV**." },
        { h: "Rate and NPV", t: "For a normal project (outlay first, inflows after), a **higher discount rate** gives a **lower NPV**, because later inflows are worth less today." }
      ],
      visual: {
        kind: "flow", title: "Working out NPV",
        steps: [
          { h: "List cash flows", t: "Outlay at year 0, inflows, scrap, working capital" },
          { h: "Find factors", t: "Present value or annuity table at the cost of capital" },
          { h: "Discount", t: "Each cash flow times its factor" },
          { h: "Add up", t: "Sum of the present values is the NPV" },
          { h: "Decide", t: "Positive: accept; negative: reject" }
        ]
      },
      terms: [
        { t: "Net present value (NPV)", d: "The sum of a project's cash flows, each discounted to today at the cost of capital." },
        { t: "Cost of capital", d: "The return investors require, used as the discount rate in investment appraisal." },
        { t: "Discount factor", d: "The present value of $1 received after n years at a rate r: 1 ÷ (1 + r)ⁿ." },
        { t: "Annuity factor", d: "The present value of $1 received at the end of each year for n years, the sum of the n discount factors." },
        { t: "Residual value", d: "The cash an asset raises when it is sold or scrapped at the end of the project." }
      ],
      example: {
        scenario: "Fernleigh Bakery can buy an oven for $45,000. It will save $14,000 of cash a year for 4 years and then be sold for $5,000. The cost of capital is 10%.",
        steps: [
          "Year 0: outlay of $45,000, factor 1.000, present value $(45,000).",
          "Years 1-4: savings of $14,000 a year, 10% annuity factor for 4 years 3.170, present value $44,380.",
          "Year 4: sale for $5,000, 10% factor for year 4 0.683, present value $3,415.",
          "NPV = $44,380 + $3,415 - $45,000 = $2,795."
        ],
        answer: "The NPV is $2,795. It is positive, so the oven earns more than 10% and should be bought."
      },
      traps: [
        { wrong: "Add up the cash flows, then take off the outlay.", right: "Each cash flow must first be discounted to today; undiscounted totals ignore the time value of money." },
        { wrong: "Discount the year 0 outlay too.", right: "Year 0 is today: its factor is 1.000." },
        { wrong: "Use profit after depreciation.", right: "Use cash flows: add depreciation back, as it is not a payment." },
        { wrong: "Deduct the interest on the loan.", right: "Financing costs are left out; the discount rate already allows for them." },
        { wrong: "A negative NPV means an accounting loss.", right: "It means the project earns less than the cost of capital; it may still show a profit." }
      ],
      check: {
        q: "A project has an NPV of $6,000 at the company's cost of capital. What should the company do, judged on NPV alone?",
        options: ["Reject it, as the NPV is too small", "Accept it, as it adds to shareholders' wealth", "Reject it until the payback is known"],
        answer: 1,
        why: "A positive NPV at the cost of capital means the project earns more than investors require, so it adds to their wealth and should be accepted."
      }
    },
    d4f: {
      cap: "Rate of return (IRR)",
      tldr: "IRR is the discount rate that makes a project's NPV zero; accept a project whose IRR is above the cost of capital.",
      icon: "growth",
      points: [
        { h: "What IRR is", t: "The **internal rate of return** is the discount rate at which the project's **NPV is zero**: the present value of the inflows exactly equals the present value of the outflows." },
        { h: "The decision rule", t: "Accept if the IRR is **above the cost of capital**; reject if it is below. For a normal project this gives the same accept or reject answer as NPV." },
        { h: "Interpolation", t: "Find the NPV at two rates, ideally one **positive** and one **negative**. Then IRR = a + [NPVa ÷ (NPVa - NPVb)] x (b - a), where a is the lower rate." },
        { h: "Mind the signs", t: "NPVa - NPVb with a negative NPVb **adds** the two sizes: $3,000 - $(1,000) = $4,000. With two positive NPVs the same formula **extrapolates** beyond the higher rate, a less accurate estimate." },
        { h: "Only an estimate", t: "The **NPV profile** is a curve, but interpolation draws a straight line between two points, so the answer is approximate. Rates close to the IRR give a closer estimate." },
        { h: "Equal annual flows", t: "If the inflows are equal each year, outlay ÷ annual inflow gives the **annuity factor** at the IRR; find it in the annuity table on the row for the project's life." },
        { h: "Weak spots", t: "IRR ignores the **size** of a project, so it can rank mutually exclusive projects wrongly; then follow **NPV**. Cash flows that change sign more than once can give **several IRRs**." }
      ],
      visual: {
        kind: "chart", type: "line", title: "Fernleigh oven: NPV profile", x: "Discount rate (%)", y: "NPV ($)",
        series: [{ label: "NPV", points: [[0, 16000], [5, 8759], [10, 2795], [15, -2170], [20, -6344]] }],
        note: "The curve crosses zero at the IRR, just under 13%."
      },
      terms: [
        { t: "Internal rate of return (IRR)", d: "The discount rate at which a project's net present value is zero." },
        { t: "Linear interpolation", d: "Estimating the IRR by drawing a straight line between the NPVs found at two discount rates." },
        { t: "NPV profile", d: "A graph of a project's NPV against the discount rate; it cuts the rate axis at the IRR." },
        { t: "Conventional cash flows", d: "An outflow first, followed only by inflows, so the cash flows change sign once." },
        { t: "Mutually exclusive projects", d: "Alternatives of which only one can be chosen, such as two machines for the same job." }
      ],
      example: {
        scenario: "The Fernleigh Bakery oven costs $45,000, saves $14,000 a year for 4 years and is sold for $5,000 at the end of year 4. Its NPV at 10% is $2,795. Estimate its IRR using 15% as the second rate.",
        steps: [
          "At 15%: savings $14,000 x 2.855 = $39,970; sale $5,000 x 0.572 = $2,860.",
          "NPV at 15% = $39,970 + $2,860 - $45,000 = $(2,170).",
          "NPVa - NPVb = $2,795 - $(2,170) = $4,965.",
          "IRR = 10% + ($2,795 ÷ $4,965) x (15% - 10%) = 10% + 2.81% = 12.81%."
        ],
        answer: "The IRR is about 12.8%. It is above the 10% cost of capital, so the oven is worth buying, as the NPV also showed."
      },
      traps: [
        { wrong: "IRR = a + NPVa ÷ (NPVa + NPVb) x (b - a), adding signed NPVs.", right: "Subtract: NPVa - NPVb. With a negative NPVb this adds the two sizes." },
        { wrong: "Interpolation gives the exact IRR.", right: "It is an estimate, because the NPV profile is a curve, not a straight line." },
        { wrong: "Choose the project with the highest IRR.", right: "Between mutually exclusive projects, choose the one with the higher NPV." },
        { wrong: "IRR is the return the company requires.", right: "That is the cost of capital; the IRR is the return the project itself earns." }
      ],
      check: {
        q: "A project's IRR is 14% and the company's cost of capital is 11%. What does this show?",
        options: ["Its NPV at 11% is negative", "Its NPV at 14% is positive", "Its NPV at 11% is positive"],
        answer: 2,
        why: "The NPV is zero at 14%. At a lower rate, 11%, the inflows are worth more today, so the NPV is positive and the project should be accepted."
      }
    },
    d4g: {
      cap: "Payback period",
      tldr: "Payback is how long a project's cash inflows take to repay its outlay; discounted payback uses their present values.",
      icon: "target",
      points: [
        { h: "What payback is", t: "The **payback period** is the time a project takes for its cumulative cash inflows to equal the initial outlay. Shorter is better; a firm sets a **target** (maximum) period." },
        { h: "Equal yearly flows", t: "Payback = outlay ÷ annual cash inflow. $50,000 ÷ $20,000 a year = 2.5 years." },
        { h: "Uneven flows", t: "Keep a **cumulative** total year by year. In the year it turns positive, fraction = amount still to recover at the start of that year ÷ that year's cash flow (assuming even flows within the year)." },
        { h: "Cash, not profit", t: "Use cash flows: add **depreciation** back to profit. To turn a fraction into months, multiply by 12." },
        { h: "Discounted payback", t: "The same method using the **present values** of the cash flows at the cost of capital. For a normal project it is always longer than simple payback, if it is reached at all within the project's life." },
        { h: "Strengths", t: "Simple to work out and explain; favours early cash, which helps **liquidity** and limits **risk** from distant forecasts; a quick first screen." },
        { h: "Weaknesses", t: "It ignores every cash flow **after** the payback period, so it does not measure total return. Simple payback also ignores the **time value of money**. It is not a measure of wealth: use NPV for that." }
      ],
      visual: {
        kind: "chart", type: "line", title: "Owen's van: cumulative cash", x: "Year", y: "Cumulative cash ($)",
        series: [
          { label: "Simple", points: [[0, -60000], [1, -40000], [2, -15000], [3, 7000], [4, 25000]] },
          { label: "Discounted at 10%", points: [[0, -60000], [1, -41820], [2, -21170], [3, -4648], [4, 7646]] }
        ],
        note: "Each line crosses zero at its payback period; the discounted one crosses later."
      },
      terms: [
        { t: "Payback period", d: "The time a project takes to recover its initial outlay from its cash inflows." },
        { t: "Discounted payback period", d: "The time a project takes to recover its outlay from the present values of its cash inflows." },
        { t: "Cumulative cash flow", d: "The running total of a project's cash flows from year 0 to the end of each year." },
        { t: "Target payback", d: "The longest payback period a business will accept for a new project." }
      ],
      example: {
        scenario: "Owen's Deliveries can buy a van for $60,000. It will bring in cash of $20,000, $25,000, $22,000 and $18,000 in years 1 to 4, evenly over each year. The cost of capital is 10%.",
        steps: [
          "Cumulative cash: year 1 $(40,000), year 2 $(15,000), year 3 $7,000.",
          "Payback = 2 years + $15,000 ÷ $22,000 = 2.68 years, about 2 years 8 months.",
          "Present values at 10%: $18,180, $20,650, $16,522 and $12,294.",
          "Cumulative present value: year 1 $(41,820), year 2 $(21,170), year 3 $(4,648), year 4 $7,646.",
          "Discounted payback = 3 years + $4,648 ÷ $12,294 = 3.38 years."
        ],
        answer: "Simple payback is about 2.7 years and discounted payback about 3.4 years."
      },
      traps: [
        { wrong: "Divide the outlay by the average yearly inflow when flows are uneven.", right: "With uneven flows, build a cumulative total year by year." },
        { wrong: "Use the surplus at the end of the year for the fraction.", right: "Use the amount still to recover at the start of the year, divided by that year's flow." },
        { wrong: "Payback shows which project is most profitable.", right: "It ignores cash flows after payback, so it says nothing about total return." },
        { wrong: "Discounted payback can be shorter than simple payback.", right: "Discounting shrinks every inflow, so for a normal project it is always longer, if it is reached at all." }
      ],
      check: {
        q: "A project costs $30,000 and brings in $12,000 of cash a year, evenly over each year. What is its payback period?",
        options: ["2.5 years", "3.6 years", "0.4 years"],
        answer: 0,
        why: "With equal yearly inflows, payback = outlay ÷ annual inflow = $30,000 ÷ $12,000 = 2.5 years."
      }
    }
  },
  questions: [
    // d4a: investment planning, capital and revenue expenditure, the capital expenditure budget
    {
      id: "d4a-01", o: "d4a", type: "match", marks: 2, diff: 1,
      stem: "Halden Foods is listing its spending for the year. Is each of the following capital expenditure or revenue expenditure?",
      rows: ["A new packing machine", "The yearly service of the ovens", "Building an extra loading bay onto the warehouse", "Replacing broken roof tiles on the factory"],
      cols: ["Capital expenditure", "Revenue expenditure"],
      answer: [0, 1, 0, 1],
      why: "Buying an asset or adding to one (the machine, the loading bay) is capital expenditure. Servicing and repairs keep existing assets in their present condition, so they are revenue expenditure.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-02", o: "d4a", type: "num", marks: 2, diff: 2,
      stem: "Fenwick Couriers buys a new van. The invoice is shown below. What is the capital expenditure on the van? Give your answer to the nearest $.",
      table: { caption: "Fenwick Couriers: van invoice", head: ["Item", "$"], rows: [["List price of the van", "28,000"], ["Delivery to the depot", "400"], ["Shelving racks fitted inside the van", "1,200"], ["Road tax for the first year", "350"], ["Insurance for the first year", "900"], ["First tank of fuel", "120"]] },
      answer: { value: 29600, dp: 0, unit: "$" },
      steps: [
        "Capital items buy the van and make it ready for use: price $28,000, delivery $400 and racks $1,200.",
        "Road tax, insurance and fuel are running costs: revenue expenditure.",
        "Capital expenditure = $28,000 + $400 + $1,200 = $29,600."
      ],
      why: "Capital expenditure is the cost of acquiring an asset and getting it ready to use. Costs of running it, such as tax, insurance and fuel, are revenue expenditure charged to profit.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-03", o: "d4a", type: "mc", marks: 2, diff: 1,
      stem: "In what order are the stages of investment planning normally carried out?",
      options: [
        "Identify, evaluate, screen, implement, authorise, review",
        "Identify, screen, evaluate, authorise, implement, review",
        "Screen, identify, authorise, evaluate, implement, review",
        "Identify, screen, authorise, implement, evaluate, review"
      ],
      answer: 1,
      wrong: { 0: "Screening comes before detailed evaluation, and a project is authorised before it is implemented.", 2: "A proposal must be identified before it can be screened, and evaluated before it is authorised.", 3: "Detailed evaluation comes before authorisation; approving a project before appraising it defeats the purpose." },
      why: "Proposals are identified, screened, appraised in detail, authorised, put into effect and finally reviewed with a post-completion audit.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-04", o: "d4a", type: "mc", marks: 2, diff: 1,
      stem: "What is the main purpose of a post-completion audit of a capital project?",
      options: [
        "To decide whether the project should go ahead",
        "To set the depreciation charge for the new asset",
        "To compare actual results with the forecasts and learn for future projects",
        "To check that the asset was bought at the lowest price available"
      ],
      answer: 2,
      wrong: { 0: "The go-ahead is given at authorisation, before the project starts.", 1: "Depreciation follows accounting policy, not an audit of the project.", 3: "Buying controls check prices; the audit looks at whether the project delivered what was forecast." },
      why: "A post-completion audit compares actual costs and benefits with the appraisal. It improves future forecasting and discourages over-optimistic proposals.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-05", o: "d4a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following would normally be shown in a company's capital expenditure budget?",
      options: [
        "The cost of routine repairs to existing machines",
        "Payments due on a building project already under contract",
        "The yearly depreciation charge on existing assets",
        "The timing of payments for a new production line approved this year",
        "Wages of the staff who will work on the new production line"
      ],
      answer: [1, 3],
      wrong: { 0: "Repairs are revenue expenditure and belong in the operating budgets.", 2: "Depreciation is not a payment; it goes in the budgeted statement of profit or loss.", 4: "Wages are running costs in the labour and overhead budgets, not capital expenditure." },
      why: "The capital expenditure budget sets out committed and newly approved asset projects, with their costs and when they are to be paid.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-06", o: "d4a", type: "mc", marks: 2, diff: 2,
      stem: "Why does a capital expenditure budget usually cover several years, rather than one year like most operating budgets?",
      options: [
        "Asset projects take more than a year to plan, pay for and complete",
        "Capital expenditure is charged to profit over several years",
        "Operating budgets cannot include any spending on assets",
        "Each project must be approved again in every year it runs"
      ],
      answer: 0,
      wrong: { 1: "Depreciation spreads the charge to profit, but the budget plans the spending and its timing, not the charge.", 2: "Operating budgets do reflect assets, for example through depreciation; this does not explain the budget's length.", 3: "Projects are authorised once; there is no rule that they are approved again each year." },
      why: "Large asset projects follow the long-term plan and their payments are spread over more than one year, so the capital budget looks several years ahead.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-07", o: "d4a", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about capital and revenue expenditure true or false?",
      rows: [
        "Capital expenditure is charged in full to profit in the year it is paid.",
        "Repairs that restore an asset to its original condition are revenue expenditure.",
        "Capital expenditure reaches the statement of profit or loss over time through depreciation.",
        "Any purchase above a set amount is capital expenditure, whatever it is for."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Capital expenditure is held as an asset and depreciated. What the spending is for, not its size, decides whether it is capital or revenue; repairs are revenue.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-08", o: "d4a", type: "mc", marks: 2, diff: 1,
      stem: "Spending that improves an asset beyond its original condition, such as adding an extra floor to an office, is ________. Which words correctly complete this sentence?",
      options: ["revenue expenditure", "capital expenditure", "a sunk cost", "a period cost"],
      answer: 1,
      wrong: { 0: "Revenue expenditure keeps assets as they are; this adds to the asset.", 2: "A sunk cost is money already spent; the term does not classify the type of spending.", 3: "A period cost is charged in full to the period, which is how revenue expenditure is treated." },
      why: "Improving or enlarging a non-current asset gives benefits for more than one period, so the spending is capital expenditure.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-09", o: "d4a", type: "num", marks: 2, diff: 2,
      stem: "Kelso Print's capital expenditure budget includes the two projects below. What are the total capital payments in quarter 3? Give your answer to the nearest $.",
      table: { caption: "Kelso Print: approved projects", head: ["Project", "Cost ($)", "Payment terms"], rows: [["New press", "120,000", "20% in Q1, 50% in Q2, the rest in Q3"], ["Warehouse extension", "80,000", "Equal amounts in Q2 and Q3"]] },
      answer: { value: 76000, dp: 0, unit: "$" },
      steps: [
        "Press: the rest after 20% and 50% is 30%: 30% x $120,000 = $36,000 in Q3.",
        "Extension: $80,000 ÷ 2 = $40,000 in Q3.",
        "Total Q3 payments = $36,000 + $40,000 = $76,000."
      ],
      why: "The capital expenditure budget sets out when each project is paid for, which feeds the cash budget quarter by quarter.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-10", o: "d4a", type: "mc", marks: 2, diff: 2,
      stem: "How does an approved capital expenditure budget affect the other parts of the master budget?",
      options: [
        "Its payments are charged in full in the budgeted statement of profit or loss",
        "It affects only the budgeted statement of financial position",
        "It is kept apart from the master budget and affects none of it",
        "Its payments go into the cash budget and depreciation into budgeted profit"
      ],
      answer: 3,
      wrong: { 0: "Capital payments are not charged to profit when paid; only depreciation reaches profit.", 1: "The payments also reach the cash budget and the depreciation reaches budgeted profit.", 2: "The capital budget feeds the cash budget, budgeted profit and the budgeted statement of financial position." },
      why: "Asset payments appear in the cash budget when made, the assets in the budgeted statement of financial position, and their depreciation in the budgeted statement of profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-11", o: "d4a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are non-financial factors to consider before approving a capital project?",
      options: [
        "The project's net present value",
        "The effect on staff skills and morale",
        "The project's payback period",
        "How well the project fits the company's strategy",
        "The yearly depreciation charge on the asset"
      ],
      answer: [1, 3],
      wrong: { 0: "Net present value is a financial measure from the appraisal.", 2: "Payback is a financial measure of how fast cash is recovered.", 4: "Depreciation is a financial, accounting figure." },
      why: "Detailed evaluation looks beyond the numbers: effects on people, fit with strategy, quality and risk can all change whether a project should go ahead.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-12", o: "d4a", type: "mc", marks: 2, diff: 2,
      stem: "Rosa, production manager at Thornby Ltd, proposes a robot welder. Before any costs are worked out, the investment committee sends the proposal back because Thornby plans to stop welding work within two years. At which stage of investment planning was the proposal stopped?",
      options: ["Detailed evaluation", "Authorisation", "Screening", "Post-completion audit"],
      answer: 2,
      wrong: { 0: "Detailed evaluation works out costs and benefits; the proposal was stopped before that.", 1: "Authorisation approves projects that have been appraised; this one was not appraised.", 3: "A post-completion audit reviews a project after it has run." },
      why: "Screening is the early check that a proposal fits the organisation's strategy and limits, so that time is not spent appraising unsuitable projects.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-13", o: "d4a", type: "match", marks: 2, diff: 2,
      stem: "Match each activity to the stage of investment planning it belongs to.",
      rows: [
        "Comparing last year's new machine's actual savings with those forecast",
        "Calculating the present value of the shortlisted proposals",
        "The board approving a project costing more than $500,000",
        "Checking that a proposal fits the company's strategy before costing it"
      ],
      cols: ["Screening", "Detailed evaluation", "Authorisation", "Post-completion audit"],
      answer: [3, 1, 2, 0],
      why: "Screening checks fit early, detailed evaluation appraises the shortlist, authorisation approves spending at a suitable level, and the post-completion audit looks back at results.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-14", o: "d4a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is revenue expenditure?",
      options: [
        "Legal fees paid on buying a factory",
        "Replacing worn tyres on a delivery van",
        "Installing a newly bought machine",
        "Building an extension to a warehouse"
      ],
      answer: 1,
      wrong: { 0: "Legal fees on buying an asset are part of its cost, so capital expenditure.", 2: "Installation gets the asset ready to use and is part of its cost.", 3: "An extension adds to the asset, so it is capital expenditure." },
      why: "Replacing worn tyres keeps the van in its present working condition; it does not improve it, so it is revenue expenditure.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-15", o: "d4a", type: "mc", marks: 2, diff: 3,
      stem: "Consider these statements about a capital expenditure budget. (1) It should include projects already committed as well as new ones. (2) It shows the depreciation on new assets as a cash payment. Which statements are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Depreciation moves no cash, so it is not a payment in the capital budget.", 2: "Statement 2 is wrong: depreciation is not a cash payment.", 3: "Statement 1 is right: payments on committed projects still need cash and must be planned." },
      why: "The budget covers every project needing payment in the period, committed and new. Depreciation goes to budgeted profit, not to the payments in the capital budget.",
      rev: ['solve', 'fact']
    },

    // d4b: simple and compound interest, nominal and effective rates
    {
      id: "d4b-01", o: "d4b", type: "num", marks: 2, diff: 1,
      stem: "Gail deposits $8,000 at 6% a year simple interest. What will the deposit be worth after 4 years? Give your answer to the nearest $.",
      answer: { value: 9920, dp: 0, unit: "$" },
      steps: [
        "Simple interest each year = $8,000 x 6% = $480.",
        "Interest for 4 years = 4 x $480 = $1,920.",
        "Value = $8,000 + $1,920 = $9,920, or $8,000 x (1 + 4 x 0.06)."
      ],
      why: "Simple interest is paid on the original principal only, so the same $480 is added each year: V = P(1 + nr).",
      rev: ['solve', 'fact']
    },
    {
      id: "d4b-02", o: "d4b", type: "mc", marks: 2, diff: 1,
      stem: "Harun deposits $8,000 at 6% a year, compounded annually. What will the deposit be worth after 4 years, to the nearest $?",
      options: ["$9,528", "$10,100", "$9,920", "$2,100"],
      answer: 1,
      wrong: { 0: "This compounds for 3 years instead of 4: $8,000 x 1.06³.", 2: "This is simple interest, with no interest earned on interest.", 3: "This is only the interest earned, not the value of the deposit." },
      why: "Compound value = P(1 + r)ⁿ = $8,000 x 1.06⁴ = $8,000 x 1.26248 = $10,099.82, or $10,100.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4b-03", o: "d4b", type: "num", marks: 2, diff: 2,
      stem: "A savings account pays interest of 2% a quarter, compounded quarterly. What is the effective annual rate of interest? Give your answer as a percentage to two decimal places.",
      answer: { value: 8.24, dp: 2, unit: "%" },
      steps: [
        "There are 4 quarters in a year.",
        "Effective annual rate = 1.02⁴ - 1.",
        "1.02⁴ = 1.082432, so the rate is 0.082432, or 8.24%."
      ],
      why: "The effective annual rate counts interest earned on interest within the year: (1 + rate per period)ⁿ - 1, with n periods in a year.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4b-04", o: "d4b", type: "mc", marks: 2, diff: 2,
      stem: "A loan carries a nominal rate of 12% a year, compounded monthly. What is its effective annual rate of interest, to two decimal places?",
      options: ["12.00%", "12.55%", "12.68%", "1.00%"],
      answer: 2,
      wrong: { 0: "This is the nominal rate, which ignores compounding within the year.", 1: "This compounds quarterly (3% a quarter), not monthly.", 3: "This is the monthly rate, not a yearly rate." },
      why: "The monthly rate is 12% ÷ 12 = 1%. Effective annual rate = 1.01¹² - 1 = 0.126825, or 12.68%.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4b-05", o: "d4b", type: "num", marks: 2, diff: 3,
      stem: "A bank quotes an effective annual rate of 9%. What is the equivalent monthly rate of interest? Give your answer as a percentage to two decimal places.",
      answer: { value: 0.72, dp: 2, unit: "%" },
      steps: [
        "The monthly rate r must satisfy (1 + r)¹² = 1.09.",
        "r = 1.09^(1/12) - 1 = 1.0072073 - 1 = 0.0072073.",
        "As a percentage: 0.72% (dividing 9% by 12 would give 0.75%, which is too high)."
      ],
      why: "To turn an effective annual rate into a rate for a shorter period, take the root: (1 + R)^(1/n) - 1. Dividing by 12 ignores compounding.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4b-06", o: "d4b", type: "num", marks: 2, diff: 2,
      stem: "An investment of $5,000 grows to $6,500 over 4 years with interest compounded annually. What is the yearly rate of interest? Give your answer as a percentage to two decimal places.",
      answer: { value: 6.78, dp: 2, unit: "%" },
      steps: [
        "$5,000 x (1 + r)⁴ = $6,500, so (1 + r)⁴ = 1.3.",
        "1 + r = 1.3^(1/4) = 1.06779.",
        "r = 0.06779, or 6.78%."
      ],
      why: "With compound interest the yearly rate is (V ÷ P)^(1/n) - 1. Dividing the 30% total growth by 4 (7.5%) would treat it as simple interest.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4b-07", o: "d4b", type: "num", marks: 2, diff: 1,
      stem: "A deposit of $12,500 earns $2,400 of simple interest over 4 years. What is the yearly rate of interest? Give your answer as a percentage to one decimal place.",
      answer: { value: 4.8, dp: 1, unit: "%" },
      steps: [
        "Interest each year = $2,400 ÷ 4 = $600.",
        "Rate = $600 ÷ $12,500 = 0.048.",
        "As a percentage: 4.8%."
      ],
      why: "Simple interest = P x r x n, so r = interest ÷ (P x n) = $2,400 ÷ ($12,500 x 4) = 4.8%.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4b-08", o: "d4b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following statements about simple and compound interest are correct?",
      options: [
        "Simple interest gives a higher final value than compound interest at the same rate over several years",
        "With compound interest, interest earned in earlier periods earns interest itself",
        "Compound interest adds the same amount to the investment every year",
        "Simple interest is calculated each period on the original principal only",
        "Compound interest must be paid out in cash to the investor every year"
      ],
      answer: [1, 3],
      wrong: { 0: "Over more than one period compound interest gives the higher value, as interest earns interest.", 2: "That describes simple interest; compound interest adds more each year.", 4: "Compound interest is added to the balance, not paid out; that is how it earns interest." },
      why: "Simple interest is always worked on the original principal; compound interest is worked on the growing balance, so interest earns interest.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4b-09", o: "d4b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about nominal and effective rates true or false?",
      rows: [
        "With interest compounded more than once a year, the effective annual rate is above the nominal rate.",
        "The more often interest is compounded, the lower the effective annual rate.",
        "A nominal rate of 8% a year compounded quarterly adds 2% each quarter.",
        "The monthly rate equal to an effective annual rate of 12% is 12% ÷ 12."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Compounding within the year raises the effective rate, and more often raises it more. The nominal rate is divided by the periods; an effective rate is converted with a root, not by division.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4b-10", o: "d4b", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following savings accounts gives the highest effective annual rate of interest?",
      options: [
        "12.0% a year, compounded annually",
        "11.8% a year, compounded quarterly",
        "11.5% a year, compounded monthly",
        "11.6% a year, compounded half-yearly"
      ],
      answer: 1,
      wrong: { 0: "Compounded once a year, its effective rate is the nominal 12.00%; the highest nominal rate is not the highest effective rate.", 2: "(1 + 0.115 ÷ 12)¹² - 1 gives 12.13%: monthly compounding does not make up for the lower nominal rate.", 3: "1.058² - 1 gives 11.94%." },
      why: "Effective rates: 1.0295⁴ - 1 = 12.33%, above 12.13%, 12.00% and 11.94%. Nominal rates cannot be compared until compounding is counted.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4b-11", o: "d4b", type: "num", marks: 2, diff: 2,
      stem: "Lin invests $20,000 at 1.5% a quarter, compounded quarterly. What will the investment be worth after 2 years? Give your answer to the nearest $.",
      answer: { value: 22530, dp: 0, unit: "$" },
      steps: [
        "The rate is quarterly, so count quarters: 2 x 4 = 8.",
        "1.015⁸ = 1.126493.",
        "Value = $20,000 x 1.126493 = $22,529.85, or $22,530."
      ],
      why: "Rate and number of periods must match: a quarterly rate is compounded over the number of quarters, V = P(1 + r)ⁿ.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4b-12", o: "d4b", type: "mc", marks: 2, diff: 2,
      stem: "$10,000 is invested at 5% a year, compounded annually. How much interest is earned in year 3 alone?",
      options: ["$500.00", "$525.00", "$551.25", "$1,576.25"],
      answer: 2,
      wrong: { 0: "This is simple interest on the original $10,000.", 1: "This is year 2's interest, on the balance of $10,500.", 3: "This is the total interest for all 3 years." },
      why: "At the start of year 3 the balance is $10,000 x 1.05² = $11,025. Interest for year 3 = $11,025 x 5% = $551.25.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4b-13", o: "d4b", type: "mc", marks: 2, diff: 1,
      stem: "Mateo lends $4,000 at 8% a year simple interest for 5 years. How much interest will he receive in total?",
      options: ["$1,877", "$320", "$5,600", "$1,600"],
      answer: 3,
      wrong: { 0: "This is compound interest: $4,000 x (1.08⁵ - 1).", 1: "This is one year's interest only.", 2: "This is the total repaid, principal plus interest." },
      why: "Simple interest = P x r x n = $4,000 x 0.08 x 5 = $1,600.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4b-14", o: "d4b", type: "mc", marks: 2, diff: 2,
      stem: "Omar can save with Bank A at 6% a year compounded half-yearly, or with Bank B at 6.05% a year compounded annually. Which bank pays more, and why?",
      options: [
        "Bank B, because 6.05% is above 6%",
        "Bank A, as its effective annual rate is 6.09%",
        "Neither, as both pay an effective rate of about 6%",
        "Bank A, as its effective annual rate is 12.36%"
      ],
      answer: 1,
      wrong: { 0: "This compares a nominal rate with an effective one; Bank A's effective rate is higher.", 2: "Half-yearly compounding lifts Bank A's effective rate above 6%.", 3: "This compounds the full 6% twice (1.06² - 1) instead of 3% twice." },
      why: "Bank A: 1.03² - 1 = 6.09% effective, above Bank B's 6.05% (yearly compounding, so nominal equals effective).",
      rev: ['solve', 'fact']
    },
    {
      id: "d4b-15", o: "d4b", type: "num", marks: 2, diff: 2,
      stem: "A store card charges interest of 1.5% a month on the balance owed, compounded monthly. What is the effective annual rate of interest? Give your answer as a percentage to two decimal places.",
      answer: { value: 19.56, dp: 2, unit: "%" },
      steps: [
        "There are 12 months in a year.",
        "1.015¹² = 1.195618.",
        "Effective annual rate = 1.195618 - 1 = 0.195618, or 19.56% (the nominal rate is 18%)."
      ],
      why: "The effective annual rate is (1 + monthly rate)¹² - 1. It is above the nominal 18% because interest is charged on interest each month.",
      rev: ['solve', 'fact']
    },

    // d4c: compounding and discounting, annuities and perpetuities
    {
      id: "d4c-01", o: "d4c", type: "num", marks: 2, diff: 1,
      stem: "Using the present value table, what is the present value of $50,000 received at the end of year 4, at a discount rate of 8%? Give your answer to the nearest $.",
      answer: { value: 36750, dp: 0, unit: "$" },
      steps: [
        "Discount factor at 8% for year 4 (table) = 0.735.",
        "Present value = $50,000 x 0.735 = $36,750."
      ],
      why: "Discounting brings a future sum back to today: PV = sum x (1 + r)⁻ⁿ, the factor read from the present value table.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-02", o: "d4c", type: "mc", marks: 2, diff: 1,
      stem: "Bryony invests $15,000 at 7% a year, compounded annually. What will it be worth after 5 years, to the nearest $?",
      options: ["$20,250", "$19,662", "$10,695", "$21,038"],
      answer: 3,
      wrong: { 0: "This is simple interest: $15,000 x (1 + 5 x 0.07).", 1: "This compounds for 4 years instead of 5.", 2: "This discounts the sum (x 0.713) instead of compounding it." },
      why: "Compounding: $15,000 x 1.07⁵ = $15,000 x 1.40255 = $21,038.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-03", o: "d4c", type: "num", marks: 2, diff: 1,
      stem: "Using the annuity table, what is the present value of $12,000 received at the end of each of years 1 to 5, at a discount rate of 10%? Give your answer to the nearest $.",
      answer: { value: 45492, dp: 0, unit: "$" },
      steps: [
        "Annuity factor at 10% for 5 years (table) = 3.791.",
        "Present value = $12,000 x 3.791 = $45,492."
      ],
      why: "Equal sums at each year end from year 1 form an annuity: PV = yearly sum x annuity factor.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-04", o: "d4c", type: "mc", marks: 2, diff: 2,
      stem: "Using the tables, what is the present value at 10% of $8,000 received at the end of each of years 3 to 6?",
      options: ["$25,360", "$14,944", "$34,840", "$20,952"],
      answer: 3,
      wrong: { 0: "This uses the 4-year annuity factor (3.170), as if the four sums started in year 1.", 1: "This subtracts the 3-year factor (4.355 - 2.487), losing the year 3 sum.", 2: "This uses the 6-year factor (4.355) and counts years 1 and 2, which have no sum." },
      why: "Years 3 to 6 = annuity factor for 6 years less that for 2 years: 4.355 - 1.736 = 2.619. PV = $8,000 x 2.619 = $20,952.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-05", o: "d4c", type: "num", marks: 2, diff: 1,
      stem: "What is the present value of $6,000 received at the end of every year forever, starting in one year's time, at a discount rate of 8%? Give your answer to the nearest $.",
      answer: { value: 75000, dp: 0, unit: "$" },
      steps: [
        "A perpetuity from year 1 is worth the yearly sum ÷ r.",
        "$6,000 ÷ 0.08 = $75,000."
      ],
      why: "The present value of a perpetuity starting at the end of year 1 is the yearly sum divided by the discount rate.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-06", o: "d4c", type: "mc", marks: 2, diff: 3,
      stem: "Using the tables where needed, what is the present value at 12% of $9,000 a year forever, with the first sum received at the end of year 3?",
      options: ["$59,775", "$66,975", "$75,000", "$53,400"],
      answer: 0,
      wrong: { 1: "This discounts the $75,000 by one year (x 0.893) instead of two.", 2: "This is the value of a perpetuity starting in year 1, with no delay.", 3: "This discounts by three years (x 0.712); sum ÷ r already gives the value a year before the first sum." },
      why: "$9,000 ÷ 0.12 = $75,000 is the value at the end of year 2, one year before the first sum. Discount 2 years: $75,000 x 0.797 = $59,775.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-07", o: "d4c", type: "num", marks: 2, diff: 2,
      stem: "A charity will receive $4,000 a year forever, with the first sum received today. At a discount rate of 5%, what is the present value? Give your answer to the nearest $.",
      answer: { value: 84000, dp: 0, unit: "$" },
      steps: [
        "The sums from year 1 onwards form a perpetuity: $4,000 ÷ 0.05 = $80,000.",
        "Add the sum received today, which is not discounted: $4,000.",
        "Present value = $80,000 + $4,000 = $84,000."
      ],
      why: "A perpetuity in advance is one sum now plus an ordinary perpetuity from year 1: sum + sum ÷ r.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-08", o: "d4c", type: "num", marks: 2, diff: 2,
      stem: "Dalbury Ltd will pay a supplier $10,000 a year for 5 years, the first payment today. Using the annuity table at 10%, what is the present value of the payments? Give your answer to the nearest $.",
      answer: { value: 41700, dp: 0, unit: "$" },
      steps: [
        "The first payment is today: $10,000, not discounted.",
        "The other 4 payments are at the end of years 1 to 4: annuity factor at 10% for 4 years = 3.170.",
        "PV = $10,000 x (1 + 3.170) = $10,000 x 4.170 = $41,700."
      ],
      why: "An annuity in advance is valued as sum x (1 + annuity factor for one year fewer), since the first sum is already at today's value.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-09", o: "d4c", type: "mc", marks: 2, diff: 2,
      stem: "Marsh Ltd borrows $100,000 today at 8% a year, repayable in 5 equal instalments at the end of each year. Using the annuity table, what is each instalment, to the nearest $?",
      options: ["$20,000", "$28,000", "$25,044", "$30,193"],
      answer: 2,
      wrong: { 0: "This repays the loan with no interest at all.", 1: "This adds 8% simple interest for 5 years and divides by 5.", 3: "This uses the 4-year annuity factor (3.312) instead of the 5-year factor." },
      why: "The instalments are an annuity whose present value is the loan: instalment = $100,000 ÷ 3.993 = $25,044.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-10", o: "d4c", type: "num", marks: 2, diff: 1,
      stem: "Using the present value table, how much must be invested today at 6% a year to have $30,000 at the end of year 6? Give your answer to the nearest $.",
      answer: { value: 21150, dp: 0, unit: "$" },
      steps: [
        "The sum needed today is the present value of $30,000 in year 6.",
        "Discount factor at 6% for year 6 (table) = 0.705.",
        "$30,000 x 0.705 = $21,150."
      ],
      why: "The sum to invest now is found by discounting the target amount: PV = future sum x discount factor.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-11", o: "d4c", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following statements about discounting are correct?",
      options: [
        "Discounting finds what a sum invested today will be worth in the future",
        "The further away a sum is received, the higher its present value",
        "The higher the discount rate, the lower the present value of a future sum",
        "The 5-year annuity factor equals the 5-year discount factor x 5",
        "The discount factor for year n at rate r is 1 ÷ (1 + r)ⁿ"
      ],
      answer: [2, 4],
      wrong: { 0: "That is compounding; discounting finds today's value of a future sum.", 1: "A later sum is discounted more, so its present value is lower.", 3: "An annuity factor is the sum of each year's own discount factor, not one factor x 5." },
      why: "PV = sum ÷ (1 + r)ⁿ, so a higher rate or a later date gives a lower present value.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-12", o: "d4c", type: "match", marks: 2, diff: 1,
      stem: "Match each cash flow to the quickest way of finding its present value.",
      rows: [
        "$5,000 a year at the end of each of years 1 to 6",
        "$5,000 received once, at the end of year 6",
        "$5,000 at the end of every year, with no end date",
        "A single repayment of $5,000 due at the end of year 3"
      ],
      cols: ["Discount factor", "Annuity factor", "Sum ÷ r"],
      answer: [1, 0, 2, 0],
      why: "A single sum uses the discount factor for its year; equal sums for a set number of years use the annuity factor; equal sums forever are a perpetuity, sum ÷ r.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-13", o: "d4c", type: "num", marks: 2, diff: 2,
      stem: "Using the present value table at 12%, what is the present value of the receipts below? Give your answer to the nearest $.",
      table: { caption: "Receipts at the end of each year", head: ["Year", "Receipt ($)"], rows: [["1", "10,000"], ["2", "15,000"], ["3", "20,000"]] },
      answer: { value: 35125, dp: 0, unit: "$" },
      steps: [
        "Year 1: $10,000 x 0.893 = $8,930.",
        "Year 2: $15,000 x 0.797 = $11,955.",
        "Year 3: $20,000 x 0.712 = $14,240.",
        "Total = $8,930 + $11,955 + $14,240 = $35,125."
      ],
      why: "Unequal sums cannot use an annuity factor: each is discounted with the factor for its own year, then the results are added.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-14", o: "d4c", type: "num", marks: 2, diff: 2,
      stem: "An annuity paid at the end of each of years 1 to 10 has a present value of $70,240 at a discount rate of 7%. Using the annuity table, what is the yearly sum? Give your answer to the nearest $.",
      answer: { value: 10000, dp: 0, unit: "$" },
      steps: [
        "Annuity factor at 7% for 10 years (table) = 7.024.",
        "PV = yearly sum x 7.024, so yearly sum = $70,240 ÷ 7.024.",
        "Yearly sum = $10,000."
      ],
      why: "Rearranging PV = sum x annuity factor gives sum = PV ÷ annuity factor.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-15", o: "d4c", type: "mc", marks: 2, diff: 3,
      stem: "Ines can choose one of these offers. Using the tables at 12%, which has the highest present value?",
      options: [
        "$24,000 received now",
        "$6,800 a year at the end of years 1 to 5",
        "$40,000 received at the end of year 4",
        "$3,200 a year forever, the first at the end of year 2"
      ],
      answer: 2,
      wrong: { 0: "A sum received now is already at today's value: $24,000.", 1: "$6,800 x 3.605 = $24,514; only the undiscounted total of $34,000 makes it look the largest.", 3: "$3,200 ÷ 0.12 = $26,667 is its value at the end of year 1; discounted one year (x 0.893) it is $23,813. Forgetting the delay makes it look the best." },
      why: "$40,000 x 0.636 = $25,440, above $24,514 (the annuity), $24,000 (now) and $23,813 (the delayed perpetuity).",
      rev: ['solve', 'fact']
    },

    // d4d: cash flows not profit, relevant cash flows
    {
      id: "d4d-01", o: "d4d", type: "mc", marks: 2, diff: 1,
      stem: "Harlow Ltd paid $20,000 last month for market research into a new product. How should the $20,000 be treated in appraising the product?",
      options: [
        "Left out, as it is a sunk cost",
        "Included as an outflow at year 0",
        "Spread evenly over the product's life",
        "Included only if the product goes ahead"
      ],
      answer: 0,
      wrong: { 1: "The money has already been spent; no decision now can change it.", 2: "Spreading a past cost over the life is an accounting idea, not a future cash flow.", 3: "It has been paid whether or not the product goes ahead, so it is not incremental." },
      why: "Only future, incremental cash flows are relevant. Money already spent is a sunk cost and is ignored.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4d-02", o: "d4d", type: "num", marks: 2, diff: 3,
      stem: "A project needs 1,000 kg of material Z. Using the data below, what is the relevant cost of the material? Give your answer to the nearest $.",
      table: { caption: "Material Z", head: ["Item", "Data"], rows: [["Held in inventory", "600 kg"], ["Original cost of inventory", "$3.00 a kg"], ["Scrap value of inventory (no other use)", "$1.20 a kg"], ["Current purchase price", "$4.00 a kg"]] },
      answer: { value: 2320, dp: 0, unit: "$" },
      steps: [
        "The 600 kg held have no other use, so using them gives up only their scrap value: 600 x $1.20 = $720.",
        "The other 400 kg must be bought: 400 x $4.00 = $1,600.",
        "The $3.00 original cost is sunk.",
        "Relevant cost = $720 + $1,600 = $2,320."
      ],
      why: "Material held with no other use is valued at what is given up (scrap value); material to be bought at its purchase price. The original cost is sunk.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4d-03", o: "d4d", type: "mc", marks: 2, diff: 2,
      stem: "A project needs 200 hours of skilled labour, paid $15 an hour. The staff are fully busy and would be moved from work that earns a contribution of $10 an hour after labour costs. What is the relevant cost of the labour?",
      options: ["$3,000", "$5,000", "$2,000", "$0"],
      answer: 1,
      wrong: { 0: "This counts the wage but not the contribution lost on the other work.", 2: "This counts the lost contribution but not the wage, which is still paid.", 3: "The staff are not idle: using them costs their wage and the contribution lost." },
      why: "Scarce labour moved from other work costs its wage plus the contribution given up: 200 x ($15 + $10) = $5,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4d-04", o: "d4d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are relevant cash flows in appraising a new project?",
      options: [
        "Rent that will be lost on a warehouse now let out, if the project uses it",
        "Depreciation on the project's new machine",
        "A share of head office costs, which will not change in total",
        "The salary of a supervisor hired only for the project",
        "Interest on the loan that will finance the project"
      ],
      answer: [0, 3],
      wrong: { 1: "Depreciation is not a cash flow; the machine's cost is counted when paid.", 2: "Total head office costs are unchanged, so the share is not incremental.", 4: "The cost of finance is allowed for in the discount rate; counting interest as well would count it twice." },
      why: "Lost rent is an opportunity cost and the new salary is an incremental cash flow; both arise only because of the project.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4d-05", o: "d4d", type: "match", marks: 2, diff: 2,
      stem: "Pellow Ltd is deciding whether to replace an old machine with a new one. Is each item relevant to the decision?",
      rows: [
        "The cost of a feasibility study carried out last month",
        "Contribution lost on an existing product whose sales will fall",
        "The book value of the old machine",
        "Cash received from selling the old machine"
      ],
      cols: ["Relevant", "Not relevant"],
      answer: [1, 0, 1, 0],
      why: "The study is sunk and book value is an accounting figure, not cash. Lost contribution and the sale proceeds are future cash flows caused by the decision.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4d-06", o: "d4d", type: "mc", marks: 2, diff: 1,
      stem: "Why does investment appraisal use cash flows rather than accounting profit?",
      options: [
        "Profit is always lower than cash flow for a new project",
        "Profit includes non-cash items and depends on accounting policies",
        "Cash flows include depreciation, so they are more complete",
        "Profit cannot be forecast for more than one year ahead"
      ],
      answer: 1,
      wrong: { 0: "Profit can be higher or lower than cash flow in any year.", 2: "Cash flows exclude depreciation, as it moves no cash.", 3: "Profit can be forecast for several years; that is not the reason." },
      why: "Profit contains items such as depreciation and accruals and varies with accounting policy. Cash flows show when money actually moves, which discounting needs.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4d-07", o: "d4d", type: "num", marks: 2, diff: 2,
      stem: "A project's budgeted yearly profit is shown below. Head office costs in total will not change if the project goes ahead. What is the project's relevant yearly cash flow? Give your answer to the nearest $.",
      table: { caption: "Project: budgeted yearly profit", head: ["Item", "$"], rows: [["Contribution", "75,000"], ["Cash fixed costs of the project", "(15,000)"], ["Depreciation", "(25,000)"], ["Head office costs apportioned", "(5,000)"], ["Profit", "30,000"]] },
      answer: { value: 60000, dp: 0, unit: "$" },
      steps: [
        "Start from profit: $30,000.",
        "Add back depreciation, which is not a cash flow: + $25,000.",
        "Add back apportioned head office costs, paid whether or not the project goes ahead: + $5,000.",
        "Relevant cash flow = $60,000 (or $75,000 - $15,000)."
      ],
      why: "Only incremental cash counts: contribution less the project's own cash fixed costs. Depreciation and unchanged apportioned overheads are left out.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4d-08", o: "d4d", type: "mc", marks: 2, diff: 2,
      stem: "A project will be financed by a bank loan at 7% a year. How should the yearly interest on the loan be treated in a discounted cash flow appraisal?",
      options: [
        "Included as a yearly cash outflow",
        "Deducted from the initial investment",
        "Included only if the loan is from a bank",
        "Left out, as the discount rate allows for it"
      ],
      answer: 3,
      wrong: { 0: "Discounting already charges for the use of money; deducting interest too counts it twice.", 1: "The investment is the asset's cost; interest is not part of it.", 2: "The source of finance does not change the treatment; the discount rate covers it." },
      why: "The discount rate reflects the cost of finance, so interest and loan repayments are left out of the cash flows.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4d-09", o: "d4d", type: "mc", marks: 2, diff: 2,
      stem: "Corran Ltd owns a machine with a book value of $20,000. It could sell the machine today for $12,000, or use it in a new project. What is the relevant cost at year 0 of using the machine in the project?",
      options: ["$8,000", "$0", "$20,000", "$12,000"],
      answer: 3,
      wrong: { 0: "This is the loss on sale (book value less sale proceeds), an accounting figure, not the cash given up.", 1: "Owning the machine does not make it free: the $12,000 sale is given up.", 2: "Book value is an accounting figure, not a cash flow." },
      why: "Using the machine gives up the $12,000 it could be sold for today, an opportunity cost. Its book value is not relevant.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4d-10", o: "d4d", type: "mc", marks: 2, diff: 2,
      stem: "A four-year project needs $15,000 of extra inventory at the start, which will be sold off when the project ends. How is the working capital treated in the appraisal?",
      options: [
        "An outflow of $15,000 at year 0 only",
        "Nothing, as working capital is not an expense",
        "An outflow at year 0 and an inflow of $15,000 at year 4",
        "An outflow of $3,750 in each of years 1 to 4"
      ],
      answer: 2,
      wrong: { 0: "The working capital is released when the project ends, giving the cash back.", 1: "Tying up cash in inventory is a cash flow even though it is not an expense in profit.", 3: "Spreading the sum over the years is a profit idea; the cash is paid at the start." },
      why: "Working capital is a cash outflow when it is put in and a cash inflow when it is released at the end of the project.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4d-11", o: "d4d", type: "num", marks: 2, diff: 3,
      stem: "Thistle Ltd is appraising a new product. Using the yearly figures below, what is the product's relevant yearly cash flow? Total company overheads will not change. Give your answer to the nearest $.",
      table: { caption: "New product: yearly figures", head: ["Item", "$"], rows: [["Contribution from the new product", "80,000"], ["Contribution lost on an existing product", "14,000"], ["Extra cash fixed costs", "20,000"], ["Depreciation on new equipment", "10,000"], ["Company overheads apportioned", "6,000"]] },
      answer: { value: 46000, dp: 0, unit: "$" },
      steps: [
        "Relevant: contribution gained $80,000, less contribution lost $14,000, less extra cash fixed costs $20,000.",
        "Not relevant: depreciation (not cash) and apportioned overheads (unchanged in total).",
        "Relevant cash flow = $80,000 - $14,000 - $20,000 = $46,000."
      ],
      why: "Relevant cash flows are the changes in cash the product causes, including contribution lost elsewhere. Depreciation and unchanged overheads are left out.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4d-12", o: "d4d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about relevant cash flows. (1) A cost that must be paid under a contract already signed is not relevant to the decision. (2) A cost that will arise whether or not the project goes ahead is not relevant. Which statements are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also right: a cost incurred either way is not incremental.", 1: "Statement 1 is also right: a committed cost is paid whatever is decided.", 3: "Both describe costs the decision cannot change, which are not relevant." },
      why: "Relevant cash flows change with the decision. Committed costs and costs incurred either way do not, so both are left out.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4d-13", o: "d4d", type: "match", marks: 2, diff: 2,
      stem: "Match each item to the type of cost it is.",
      rows: [
        "$8,000 already spent on a prototype",
        "Rent from a tenant that will be lost if the space is used",
        "Lease payments due under a signed contract whatever is decided",
        "Extra electricity used only if the project runs"
      ],
      cols: ["Sunk cost", "Opportunity cost", "Committed cost", "Incremental cost"],
      answer: [0, 1, 2, 3],
      why: "Past spending is sunk; a benefit given up is an opportunity cost; a contractual cost paid anyway is committed; a cost that arises only with the project is incremental.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4d-14", o: "d4d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are reasons for appraising projects on cash flows rather than profit?",
      options: [
        "Profit figures already allow for the time value of money",
        "Cash flows include non-cash costs such as depreciation",
        "Cash flows can be timed, so they can be discounted",
        "Cash flows ignore when money is received or paid",
        "Cash flows are not affected by choices of accounting policy"
      ],
      answer: [2, 4],
      wrong: { 0: "Profit does not allow for the time value of money; discounting cash flows does.", 1: "Cash flows leave out non-cash items such as depreciation.", 3: "Cash flows record exactly when money moves; that is their strength." },
      why: "Discounting needs the timing of each sum, which cash flows give. Cash is also free of policy choices such as depreciation methods.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4d-15", o: "d4d", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a relevant cash flow for a new project?",
      options: [
        "Scrap proceeds from the project's equipment at the end",
        "Extra working capital needed for the project",
        "A share of the existing factory rent",
        "Wages of temporary staff hired for the project"
      ],
      answer: 2,
      wrong: { 0: "Scrap proceeds arise only because of the project, so they are relevant.", 1: "Extra working capital is a cash outflow caused by the project.", 3: "Temporary staff are hired only for the project, so their wages are incremental." },
      why: "The factory rent is paid whether or not the project goes ahead; apportioning a share to it does not create a new cash flow.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4d-16", o: "d4d", type: "num", marks: 2, diff: 2,
      stem: "A project needs 500 kg of material Q, which the company uses all the time and replaces as it is used. It holds 300 kg bought at $6.00 a kg; the current purchase price is $7.50 a kg. What is the relevant cost of the material? Give your answer to the nearest $.",
      answer: { value: 3750, dp: 0, unit: "$" },
      steps: [
        "Material in regular use must be replaced, so every kg used costs the current price.",
        "500 kg x $7.50 = $3,750.",
        "The $6.00 paid for the inventory is sunk."
      ],
      why: "Material regularly used and replaced is valued at its replacement cost, whether it comes from inventory or is bought.",
      rev: ['solve', 'fact']
    },
    // d4e: net present value
    {
      id: "d4e-01", o: "d4e", type: "num", marks: 2, diff: 1,
      stem: "Ashgrove Ltd is considering a machine with the cash flows below. Its cost of capital is 10%. What is the net present value of the machine? Give your answer to the nearest $.",
      table: { caption: "Ashgrove Ltd: machine cash flows", head: ["Year", "Cash flow ($)", "10% factor"], rows: [["0", -50000, "1.000"], ["1", 20000, "0.909"], ["2", 25000, "0.826"], ["3", 18000, "0.751"]] },
      answer: { value: 2348, dp: 0, unit: "$" },
      steps: [
        "Year 1: $20,000 x 0.909 = $18,180.",
        "Year 2: $25,000 x 0.826 = $20,650.",
        "Year 3: $18,000 x 0.751 = $13,518.",
        "Present value of inflows = $18,180 + $20,650 + $13,518 = $52,348.",
        "NPV = $52,348 - $50,000 = $2,348."
      ],
      why: "NPV is the sum of every cash flow discounted at the cost of capital. The year 0 outlay is already in today's terms (factor 1.000).",
      rev: ['solve', 'fact']
    },
    {
      id: "d4e-02", o: "d4e", type: "mc", marks: 2, diff: 1,
      stem: "Barnfield Dairies can spend $80,000 now on a bottling line that will bring in net cash of $22,000 at the end of each of the next 5 years. The cost of capital is 12% and the 5-year annuity factor at 12% is 3.605. What is the NPV of the bottling line?",
      options: ["$(690)", "$30,000", "$79,310", "$(17,630)"],
      answer: 0,
      wrong: { 1: "This is 5 x $22,000 - $80,000: the inflows have not been discounted.", 2: "This is the present value of the inflows only; the $80,000 outlay has not been deducted.", 3: "This discounts every inflow at the year 5 factor (0.567), as if all came at the end of year 5." },
      why: "Present value of inflows = $22,000 x 3.605 = $79,310. NPV = $79,310 - $80,000 = $(690), a negative NPV, so the line earns less than 12%.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4e-03", o: "d4e", type: "num", marks: 2, diff: 2,
      stem: "Cobham Print can buy a press for $120,000. It will produce net cash inflows of $40,000 a year for 4 years, at the end of each year, and will then be sold for $10,000. The cost of capital is 8% (4-year annuity factor 3.312; year 4 discount factor 0.735). What is the NPV of the press? Give your answer to the nearest $.",
      answer: { value: 19830, dp: 0, unit: "$" },
      steps: [
        "Inflows: $40,000 x 3.312 = $132,480.",
        "Sale proceeds in year 4: $10,000 x 0.735 = $7,350.",
        "Present value of inflows = $132,480 + $7,350 = $139,830.",
        "NPV = $139,830 - $120,000 = $19,830."
      ],
      why: "The resale value is a cash inflow at the end of the press's life, so it is discounted at the year 4 factor and added to the present value of the yearly inflows.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4e-04", o: "d4e", type: "mc", marks: 2, diff: 1,
      stem: "Dunmere Hotels discounts a refurbishment project at its cost of capital of 9% and finds an NPV of $(3,000). Which conclusion is correct?",
      options: [
        "Accept: the shortfall is small compared with the outlay",
        "Reject: the project will make an accounting loss",
        "Accept: the project still earns a positive return",
        "Reject: the project earns a return below 9%"
      ],
      answer: 3,
      wrong: { 0: "Any negative NPV, however small, means the project reduces shareholders' wealth.", 1: "NPV measures cash return against the cost of capital, not accounting profit; the project may still show a profit.", 2: "It may earn a positive return, but less than the 9% investors require, so it should be rejected." },
      why: "A negative NPV at the cost of capital means the project's return (its IRR) is below 9%, so it would reduce shareholders' wealth and should be rejected.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4e-05", o: "d4e", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are advantages of the net present value method of investment appraisal?",
      options: [
        "It allows for the time value of money",
        "It gives its result as a percentage return",
        "It takes account of all the project's cash flows",
        "It needs no choice of discount rate",
        "It ignores cash flows after the payback period"
      ],
      answer: [0, 2],
      wrong: { 1: "NPV is a money amount; IRR gives a percentage.", 3: "NPV needs a discount rate, the cost of capital, which can be hard to estimate.", 4: "NPV uses every cash flow over the project's life; ignoring later flows is a weakness of payback." },
      why: "NPV discounts each cash flow, so it allows for the time value of money, and it includes every cash flow over the whole life of the project.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4e-06", o: "d4e", type: "mc", marks: 2, diff: 2,
      stem: "Elstow Ltd can buy a machine for $60,000 with a 3-year life and no scrap value, depreciated on a straight-line basis. It is expected to add $8,000 a year to profit after depreciation. All other cash flows equal the profit figures and arise at the end of each year. The cost of capital is 10% (3-year annuity factor 2.487). What is the NPV of the machine?",
      options: ["$(40,104)", "$24,000", "$9,636", "$69,636"],
      answer: 2,
      wrong: { 0: "This discounts the profit of $8,000; depreciation is not a cash flow and must be added back.", 1: "This is 3 x $28,000 - $60,000: the cash flows have not been discounted.", 3: "This is the present value of the inflows; the $60,000 outlay has not been deducted." },
      why: "Depreciation = $60,000 ÷ 3 = $20,000 a year, so cash flow = $8,000 + $20,000 = $28,000. NPV = $28,000 x 2.487 - $60,000 = $69,636 - $60,000 = $9,636.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4e-07", o: "d4e", type: "num", marks: 2, diff: 3,
      stem: "Fairlop Foods can open a market stall for $70,000, which will bring in net cash of $35,000 at the end of each of 3 years. It must also put $15,000 of working capital into stock at the start, all released at the end of year 3. The cost of capital is 12% (3-year annuity factor 2.402; year 3 factor 0.712). What is the NPV of the stall? Give your answer to the nearest $.",
      answer: { value: 9750, dp: 0, unit: "$" },
      steps: [
        "Year 0 outflow = $70,000 + $15,000 working capital = $85,000.",
        "Inflows: $35,000 x 2.402 = $84,070.",
        "Working capital released in year 3: $15,000 x 0.712 = $10,680.",
        "NPV = $84,070 + $10,680 - $85,000 = $9,750."
      ],
      why: "Working capital is a cash outflow when it is put in and an inflow when it is released. Because the release is later, its present value is less than the outlay, which lowers the NPV.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4e-08", o: "d4e", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about net present value true or false? Assume an outlay now followed by inflows.",
      rows: [
        "A positive NPV means the project earns more than the cost of capital",
        "NPV is the total of the cash flows less the initial outlay",
        "A rise in the cost of capital lowers the project's NPV",
        "Interest paid on a loan for the project is deducted as a cash flow"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Positive NPV means a return above the cost of capital. Each cash flow must be discounted, not simply added. A higher rate makes later inflows worth less. Financing costs are left out because the discount rate already allows for them.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4e-09", o: "d4e", type: "mc", marks: 2, diff: 3,
      stem: "Glenholm Ltd can lease a machine for 4 years at a rent of $10,000 a year, paid at the start of each year. The machine will bring in net cash of $16,000 at the end of each year. The cost of capital is 10% (annuity factors: 3 years 2.487, 4 years 3.170). What is the NPV of leasing the machine?",
      options: ["$19,020", "$15,850", "$24,000", "$9,020"],
      answer: 1,
      wrong: { 0: "This treats the rent as paid at the end of each year ($10,000 x 3.170), but it is paid in advance.", 2: "This is $64,000 - $40,000: no cash flow has been discounted.", 3: "This counts five rent payments ($10,000 x (1 + 3.170)); there are only four." },
      why: "Inflows: $16,000 x 3.170 = $50,720. Rent at years 0-3: $10,000 x (1.000 + 2.487) = $34,870. NPV = $50,720 - $34,870 = $15,850.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4e-10", o: "d4e", type: "mc", marks: 2, diff: 1,
      stem: "Hartwell Ltd has appraised a project with an outlay now and inflows over the next 6 years, using a cost of capital of 10%. If its cost of capital rises to 12%, what will happen to the project's NPV?",
      options: ["It will fall", "It will rise", "It will stay the same", "It must become negative"],
      answer: 0,
      wrong: { 1: "A higher rate gives smaller discount factors, so later inflows are worth less, not more.", 2: "Every inflow after year 0 is discounted more heavily, so the NPV changes.", 3: "The NPV falls, but it turns negative only if the IRR is below 12%; that cannot be told from the facts given." },
      why: "The outlay at year 0 is not discounted, while every later inflow has a smaller present value at 12% than at 10%, so the NPV of a normal project falls.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4e-11", o: "d4e", type: "mc", marks: 2, diff: 2,
      stem: "Islay Bottlers is appraising a project with the cash flows below at its cost of capital of 14%. What is the project's NPV?",
      table: { caption: "Islay Bottlers: project cash flows", head: ["Year", "Cash flow ($)", "14% factor"], rows: [["0", -200000, "1.000"], ["1", 60000, "0.877"], ["2", 80000, "0.769"], ["3", 90000, "0.675"], ["4", 40000, "0.592"]] },
      options: ["$70,000", "$198,570", "$(1,430)", "$26,370"],
      answer: 2,
      wrong: { 0: "This adds the undiscounted inflows of $270,000 and deducts the outlay.", 1: "This is the present value of the inflows; the $200,000 outlay has not been deducted.", 3: "This treats each inflow as arising at the start of its year, using the factor of the year before." },
      why: "Present value of inflows = $52,620 + $61,520 + $60,750 + $23,680 = $198,570. NPV = $198,570 - $200,000 = $(1,430), so the project earns slightly less than 14%.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4e-12", o: "d4e", type: "mc", marks: 2, diff: 2,
      stem: "Kelso Ltd found that a project has an NPV of $12,000 at its cost of capital of 10%. It now learns that the project's year 3 cash inflow will be $10,000 lower than forecast; every other cash flow is unchanged. The 10% discount factors are 0.826 for year 2 and 0.751 for year 3. What is the revised NPV?",
      options: ["$2,000", "$3,740", "$7,510", "$4,490"],
      answer: 3,
      wrong: { 0: "This deducts the full $10,000, ignoring that it arises in year 3 and must be discounted.", 1: "This discounts the fall at the year 2 factor (0.826) instead of the year 3 factor.", 2: "This is the present value of the fall itself, not the revised NPV." },
      why: "The fall in NPV is the present value of the lost inflow: $10,000 x 0.751 = $7,510. Revised NPV = $12,000 - $7,510 = $4,490.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4e-13", o: "d4e", type: "mc", marks: 2, diff: 2,
      stem: "Lorna, finance manager of Marbury Ltd, reports that a new warehouse has an NPV of $45,000 at the company's cost of capital. Which statement best explains what this figure means?",
      options: [
        "The warehouse will add $45,000 to profit each year",
        "The warehouse will add $45,000 in today's terms to shareholders' wealth",
        "The warehouse will repay its cost $45,000 sooner than required",
        "The warehouse will return $45,000 more cash than it costs"
      ],
      answer: 1,
      wrong: { 0: "NPV is a single figure for the whole project in present value terms, not a yearly profit.", 2: "Payback is a period of time, not a money amount; NPV does not measure it.", 3: "That describes undiscounted cash; NPV is after discounting every flow to today." },
      why: "NPV is the surplus of discounted inflows over discounted outflows: the increase in shareholders' wealth, measured in today's money, after paying the cost of capital.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4e-14", o: "d4e", type: "num", marks: 2, diff: 2,
      stem: "Norbury Laundry can buy new washers for $70,000. They will save $18,000 of cash at the end of each year for 6 years and then be sold for $5,000. The cost of capital is 11% (6-year annuity factor 4.231; year 6 discount factor 0.535). What is the NPV of the washers? Give your answer to the nearest $.",
      answer: { value: 8833, dp: 0, unit: "$" },
      steps: [
        "Savings: $18,000 x 4.231 = $76,158.",
        "Sale proceeds: $5,000 x 0.535 = $2,675.",
        "NPV = $76,158 + $2,675 - $70,000 = $8,833."
      ],
      why: "Equal yearly savings are discounted with one annuity factor; the resale value is a single sum in year 6 and uses that year's discount factor.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4e-15", o: "d4e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are assumptions normally made when calculating a project's NPV?",
      options: [
        "Cash flows during a year arise at the end of that year",
        "Depreciation is a cash outflow of each year",
        "The initial outlay arises now, at year 0",
        "The cost of capital is lowered when interest rates are uncertain",
        "Cash flows after the payback period are left out"
      ],
      answer: [0, 2],
      wrong: { 1: "Depreciation is not a cash flow and is left out.", 3: "The cost of capital is the rate investors require; uncertainty is not handled by lowering it.", 4: "NPV includes every cash flow over the project's life." },
      why: "By convention the outlay is at year 0 (factor 1.000) and a cash flow arising during a year is treated as arising at its end, so year n uses the n-year factor.",
      rev: ['solve', 'fact']
    },
    // d4f: internal rate of return
    {
      id: "d4f-01", o: "d4f", type: "num", marks: 2, diff: 1,
      stem: "Oakhurst Ltd finds that a project has an NPV of $5,240 at a discount rate of 8% and an NPV of $(1,960) at 14%. Using linear interpolation, what is the project's IRR? Give your answer as a percentage to one decimal place.",
      answer: { value: 12.4, dp: 1, unit: "%" },
      steps: [
        "IRR = a + [NPVa ÷ (NPVa - NPVb)] x (b - a).",
        "NPVa - NPVb = $5,240 - $(1,960) = $7,200.",
        "$5,240 ÷ $7,200 = 0.7278.",
        "0.7278 x (14% - 8%) = 4.37%.",
        "IRR = 8% + 4.37% = 12.37%, or 12.4% to one decimal place."
      ],
      why: "The IRR lies where NPV is zero, between the rate giving a positive NPV and the rate giving a negative one. Interpolation assumes NPV falls in a straight line between them.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-02", o: "d4f", type: "mc", marks: 2, diff: 2,
      stem: "A project of Penrith Tiles has an NPV of $3,300 at 10% and an NPV of $(2,200) at 20%. Using linear interpolation, what is its IRR?",
      options: ["14%", "15%", "16%", "40%"],
      answer: 2,
      wrong: { 0: "This puts the size of the negative NPV ($2,200) on top of the fraction instead of the NPV at the lower rate.", 1: "This is the midpoint of the two rates, ignoring the sizes of the NPVs.", 3: "This divides by $3,300 - $2,200 = $1,100, ignoring the minus sign; NPVa - NPVb = $5,500." },
      why: "IRR = 10% + [$3,300 ÷ ($3,300 + $2,200)] x (20% - 10%) = 10% + 0.6 x 10% = 16%.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-03", o: "d4f", type: "num", marks: 2, diff: 2,
      stem: "Quarrington Ltd can spend $40,000 now on equipment that will bring in net cash of $15,000 at the end of each year for 4 years. Annuity factors for 4 years are 3.170 at 10% and 2.589 at 20%. Calculate the NPV at each of these rates and use linear interpolation to estimate the IRR. Give your answer as a percentage to one decimal place.",
      answer: { value: 18.7, dp: 1, unit: "%" },
      steps: [
        "NPV at 10% = $15,000 x 3.170 - $40,000 = $47,550 - $40,000 = $7,550.",
        "NPV at 20% = $15,000 x 2.589 - $40,000 = $38,835 - $40,000 = $(1,165).",
        "NPVa - NPVb = $7,550 + $1,165 = $8,715.",
        "IRR = 10% + ($7,550 ÷ $8,715) x 10% = 10% + 8.66% = 18.66%, or 18.7%."
      ],
      why: "One rate gives a positive NPV and the other a negative one, so the IRR lies between them; interpolation estimates where the NPV crosses zero.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-04", o: "d4f", type: "mc", marks: 2, diff: 1,
      stem: "Rosedale Ltd has a cost of capital of 11%. A proposed project with an outlay now followed by inflows has an IRR of 14%. Which conclusion is correct?",
      options: [
        "Reject it: its NPV at 11% is negative",
        "Accept it: its NPV at 14% is positive",
        "Accept it: its NPV at 11% is positive",
        "Reject it: its IRR is above the cost of capital"
      ],
      answer: 2,
      wrong: { 0: "At a rate below the IRR the NPV of a normal project is positive, not negative.", 1: "At the IRR itself, 14%, the NPV is zero by definition.", 3: "An IRR above the cost of capital is the reason to accept, not to reject." },
      why: "The NPV is zero at the IRR of 14%. At the lower rate of 11% the inflows are worth more, so the NPV is positive and the project should be accepted.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-05", o: "d4f", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the internal rate of return true or false?",
      rows: [
        "The IRR is the discount rate at which a project's NPV is zero",
        "Linear interpolation gives the exact IRR",
        "For a normal project, an IRR above the cost of capital means a positive NPV",
        "IRR always ranks mutually exclusive projects in the same order as NPV"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "IRR is the rate giving zero NPV. Interpolation draws a straight line across a curve, so it only estimates. Above the cost of capital, NPV is positive. IRR ignores project size, so it can rank alternatives differently from NPV.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-06", o: "d4f", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are disadvantages of the internal rate of return method?",
      options: [
        "It ignores the time value of money",
        "It ignores the size of the project",
        "It ignores cash flows after the payback period",
        "It may give more than one answer for some cash flow patterns",
        "It cannot be compared with the cost of capital"
      ],
      answer: [1, 3],
      wrong: { 0: "IRR is a discounting method, so it does allow for the time value of money.", 2: "IRR uses every cash flow of the project; this is a weakness of payback.", 4: "The IRR decision rule is precisely to compare it with the cost of capital." },
      why: "As a percentage, IRR says nothing about how much wealth a project adds, so a small project can beat a larger, better one. Cash flows that change sign more than once can give several IRRs.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-07", o: "d4f", type: "mc", marks: 2, diff: 2,
      stem: "The chart shows the NPV of Project Kestrel at different discount rates. The company's cost of capital is 12%. Which statement is correct?",
      chart: { kind: "line", title: "Project Kestrel: NPV profile", x: "Discount rate (%)", y: "NPV ($)", series: [{ label: "NPV", points: [[0, 50000], [5, 29884], [10, 13724], [15, 565], [20, -10282]] }] },
      options: [
        "The IRR is about 15%, so the project should be rejected",
        "The IRR is about 20%, so the project should be accepted",
        "The IRR is about 15%, so the project should be accepted",
        "The IRR is about 10%, so the project should be rejected"
      ],
      answer: 2,
      wrong: { 0: "The IRR of about 15% is above the 12% cost of capital, which is the reason to accept.", 1: "At 20% the NPV is negative; the line crosses zero just above 15%, not at 20%.", 3: "At 10% the NPV is still well above zero, so the IRR is higher than 10%." },
      why: "The IRR is where the NPV profile crosses zero, just above 15%. It is above the 12% cost of capital, so the NPV at 12% is positive and the project should be accepted.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-08", o: "d4f", type: "num", marks: 2, diff: 3,
      stem: "Sefton Ltd has worked out that a project has an NPV of $9,000 at 10% and $2,000 at 15%. Using the IRR formula with these two rates, which here extends the straight line beyond 15% (extrapolation), estimate the project's IRR. Give your answer as a percentage to one decimal place.",
      answer: { value: 16.4, dp: 1, unit: "%" },
      steps: [
        "IRR = a + [NPVa ÷ (NPVa - NPVb)] x (b - a).",
        "NPVa - NPVb = $9,000 - $2,000 = $7,000.",
        "$9,000 ÷ $7,000 = 1.2857.",
        "1.2857 x (15% - 10%) = 6.43%.",
        "IRR = 10% + 6.43% = 16.43%, or 16.4%."
      ],
      why: "Both NPVs are positive, so the IRR lies above 15%: the formula is used to extrapolate, extending the straight line beyond the higher rate. NPVa - NPVb is $9,000 - $2,000, as both have the same sign.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-09", o: "d4f", type: "mc", marks: 2, diff: 2,
      stem: "Tamsin is estimating the IRR of a project by linear interpolation. Which choice of discount rates will give her the most accurate estimate?",
      options: [
        "Two rates far apart, one giving a positive NPV and one a negative NPV",
        "Two rates close together, both giving a positive NPV",
        "Two rates close together, one giving a positive NPV and one a negative NPV",
        "Any two rates, as interpolation gives the same answer"
      ],
      answer: 2,
      wrong: { 0: "The further apart the rates, the more the straight line strays from the curved NPV profile.", 1: "With both NPVs positive the IRR is found by extending the line beyond the points, which is less accurate.", 3: "The estimate depends on the rates, because the NPV profile is a curve, not a straight line." },
      why: "Interpolation replaces the curved NPV profile with a straight line. The line is closest to the curve over a short stretch that brackets the point where NPV is zero.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-10", o: "d4f", type: "num", marks: 2, diff: 3,
      stem: "Upwey Ltd is appraising a project with the cash flows below. Calculate its NPV at 10% and at 15% and use linear interpolation to estimate its IRR. Give your answer as a percentage to one decimal place.",
      table: { caption: "Upwey Ltd: project cash flows", head: ["Year", "Cash flow ($)", "10% factor", "15% factor"], rows: [["0", -60000, "1.000", "1.000"], ["1", 30000, "0.909", "0.870"], ["2", 25000, "0.826", "0.756"], ["3", 20000, "0.751", "0.658"]] },
      answer: { value: 13.1, dp: 1, unit: "%" },
      steps: [
        "At 10%: $27,270 + $20,650 + $15,020 = $62,940; NPV = $62,940 - $60,000 = $2,940.",
        "At 15%: $26,100 + $18,900 + $13,160 = $58,160; NPV = $58,160 - $60,000 = $(1,840).",
        "NPVa - NPVb = $2,940 + $1,840 = $4,780.",
        "IRR = 10% + ($2,940 ÷ $4,780) x 5% = 10% + 3.08% = 13.08%, or 13.1%."
      ],
      why: "The NPV is positive at 10% and negative at 15%, so the IRR lies between them, above the midpoint of 12.5% because the positive NPV is the larger.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-11", o: "d4f", type: "mc", marks: 2, diff: 3,
      stem: "Vale Engineering must choose one of two machines for the same job. Its cost of capital is 10%. Machine M has an NPV at 10% of $18,000 and an IRR of 24%. Machine N has an NPV at 10% of $26,000 and an IRR of 17%. Which machine should it choose to maximise shareholders' wealth?",
      options: [
        "Machine N, because it has the higher NPV",
        "Machine M, because it has the higher IRR",
        "Machine M, because its IRR is furthest above 10%",
        "Neither, until the two IRRs are equal"
      ],
      answer: 0,
      wrong: { 1: "IRR ignores project size; a higher percentage on a smaller sum can add less wealth.", 2: "How far the IRR exceeds the cost of capital still ignores the amount of wealth created.", 3: "Both machines are acceptable; the choice between them follows the higher NPV." },
      why: "For mutually exclusive projects NPV gives the right ranking, because it measures the wealth each adds in today's money. Machine N adds $8,000 more.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-12", o: "d4f", type: "mc", marks: 2, diff: 2,
      stem: "Why does an IRR found by linear interpolation give only an approximate answer?",
      options: [
        "Because discount factors are rounded to two decimal places",
        "Because the cost of capital is only an estimate",
        "Because the NPV falls in a straight line as the rate rises",
        "Because the NPV does not fall in a straight line as the rate rises"
      ],
      answer: 3,
      wrong: { 0: "Table factors are given to three places; rounding is not the main reason.", 1: "The cost of capital plays no part in calculating the IRR.", 2: "If NPV did fall in a straight line, interpolation would be exact." },
      why: "The NPV profile is a curve. Interpolation joins two points on it with a straight line, so the point where the line crosses zero differs slightly from the true IRR.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-13", o: "d4f", type: "num", marks: 2, diff: 2,
      stem: "Wexcombe Ltd can buy a machine for $37,910 that will bring in $10,000 at the end of each year for 5 years, with no scrap value. Using the annuity table, what is the machine's IRR? Give your answer as a percentage to the nearest whole number.",
      answer: { value: 10, dp: 0, unit: "%" },
      steps: [
        "At the IRR, present value of inflows = outlay, so annuity factor = $37,910 ÷ $10,000 = 3.791.",
        "On the 5-year row of the annuity table, 3.791 is the factor at 10%.",
        "So the IRR is 10%."
      ],
      why: "With equal yearly inflows the IRR is the rate whose annuity factor for the project's life equals outlay ÷ yearly inflow; no interpolation is needed when the factor appears in the table.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-14", o: "d4f", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following describes a project's internal rate of return?",
      options: [
        "The discount rate at which the project's profit is zero",
        "The rate at which the present value of inflows equals that of outflows",
        "The yearly profit as a percentage of the initial investment",
        "The return investors require from the company"
      ],
      answer: 1,
      wrong: { 0: "IRR is based on discounted cash flows, not profit.", 2: "This describes an accounting rate of return, which ignores the time value of money.", 3: "This is the cost of capital, the rate the IRR is compared with." },
      why: "At the IRR the discounted inflows exactly match the discounted outflows, so the NPV is zero.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-15", o: "d4f", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are advantages of the internal rate of return method?",
      options: [
        "It allows for the time value of money",
        "It always gives a single answer",
        "It shows the amount of wealth a project adds",
        "It gives a percentage that managers can compare with the cost of capital",
        "It needs no forecast of cash flows"
      ],
      answer: [0, 3],
      wrong: { 1: "Cash flows that change sign more than once can give several IRRs.", 2: "IRR is a percentage; NPV shows the amount of wealth added.", 4: "IRR needs the same cash flow forecasts as NPV." },
      why: "IRR discounts the cash flows, so it allows for the time value of money, and its percentage form is easy to understand and compare with the cost of capital.",
      rev: ['solve', 'fact']
    },
    // d4g: payback, simple and discounted
    {
      id: "d4g-01", o: "d4g", type: "num", marks: 2, diff: 1,
      stem: "Yardley Ltd can spend $90,000 on a machine that will bring in cash of $25,000 a year, evenly over each year. What is its payback period? Give your answer in years to one decimal place.",
      answer: { value: 3.6, dp: 1, unit: "years" },
      steps: [
        "With equal yearly inflows, payback = outlay ÷ yearly inflow.",
        "$90,000 ÷ $25,000 = 3.6 years."
      ],
      why: "When every year brings the same cash, dividing the outlay by the yearly inflow gives how many years it takes to recover it.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4g-02", o: "d4g", type: "num", marks: 2, diff: 2,
      stem: "Zennor Ltd is considering a project with the cash flows below, arising evenly over each year. What is its payback period? Give your answer in years to one decimal place.",
      table: { caption: "Zennor Ltd: project cash flows", head: ["Year", "Cash flow ($)"], rows: [["0", -100000], ["1", 30000], ["2", 40000], ["3", 50000], ["4", 20000]] },
      answer: { value: 2.6, dp: 1, unit: "years" },
      steps: [
        "Cumulative cash: year 1 $(70,000); year 2 $(30,000); year 3 $20,000.",
        "Payback falls in year 3, with $30,000 still to recover at its start.",
        "Fraction = $30,000 ÷ $50,000 = 0.6.",
        "Payback = 2 + 0.6 = 2.6 years."
      ],
      why: "With uneven flows a cumulative total shows the year in which the outlay is recovered; the fraction of that year is the amount still to recover divided by that year's cash flow.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4g-03", o: "d4g", type: "mc", marks: 2, diff: 2,
      stem: "Alnmouth Ltd can buy equipment for $80,000. It will bring in cash of $20,000 in year 1, $30,000 in year 2 and $40,000 in each of years 3 and 4, evenly over each year. What is the payback period, to the nearest month?",
      options: ["2 years 3 months", "2 years 6 months", "3 years", "2 years 9 months"],
      answer: 3,
      wrong: { 0: "This uses the $10,000 surplus at the end of year 3 as the fraction (2 + 10/40), instead of the $30,000 still to recover at the start of year 3.", 1: "This divides the outlay by the average yearly inflow ($80,000 ÷ $32,500 = 2.46 years); flows are uneven, so a cumulative total is needed.", 2: "This counts only whole years; the outlay is recovered part-way through year 3." },
      why: "Cumulative cash is $(60,000) after year 1 and $(30,000) after year 2. Year 3 recovers the rest: $30,000 ÷ $40,000 = 0.75 of a year, 9 months. Payback = 2 years 9 months.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4g-04", o: "d4g", type: "num", marks: 2, diff: 3,
      stem: "Bampton Ltd can spend $51,000 on a project that brings in $20,000 a year for 4 years. Its cost of capital is 12% (discount factors 0.893, 0.797, 0.712, 0.636 for years 1 to 4). What is the discounted payback period? Assume the present value of each year's flow is recovered evenly within that year. Give your answer in years to one decimal place.",
      answer: { value: 3.2, dp: 1, unit: "years" },
      steps: [
        "Present values: $17,860, $15,940, $14,240, $12,720.",
        "Cumulative present value: year 1 $(33,140); year 2 $(17,200); year 3 $(2,960); year 4 $9,760.",
        "Discounted payback falls in year 4, with $2,960 still to recover at its start.",
        "Fraction = $2,960 ÷ $12,720 = 0.23.",
        "Discounted payback = 3 + 0.23 = 3.23 years, or 3.2 years."
      ],
      why: "Discounted payback uses the present values of the cash flows at the cost of capital; simple payback here would be 2.55 years, and discounting makes it longer.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4g-05", o: "d4g", type: "mc", marks: 2, diff: 1,
      stem: "What is the main weakness of the payback period as a way of choosing projects?",
      options: [
        "It is hard for non-financial managers to understand",
        "It ignores cash flows arising after the payback period",
        "It needs a cost of capital to be estimated",
        "It favours projects that recover their cost slowly"
      ],
      answer: 1,
      wrong: { 0: "Payback is one of the simplest methods to explain.", 2: "Simple payback uses undiscounted cash flows and needs no cost of capital.", 3: "Payback favours projects that recover their cost quickly." },
      why: "Payback stops counting once the outlay is recovered, so a project with large later cash flows can be rejected in favour of a quicker but less valuable one.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4g-06", o: "d4g", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are advantages of the simple payback method?",
      options: [
        "It is simple to calculate and understand",
        "It allows for the time value of money",
        "It measures the total return of a project",
        "It favours projects that bring cash back early, helping liquidity",
        "It uses every cash flow over the project's life"
      ],
      answer: [0, 3],
      wrong: { 1: "Simple payback uses undiscounted cash flows; discounted payback allows for the time value of money.", 2: "It ignores cash flows after payback, so it cannot measure total return.", 4: "Cash flows after the payback period are left out." },
      why: "Payback is easy to work out and explain, and by favouring early cash it helps a business short of cash and reduces exposure to distant, uncertain forecasts.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4g-07", o: "d4g", type: "mc", marks: 2, diff: 2,
      stem: "A project has an outlay now followed only by cash inflows, the cost of capital is above zero, and the outlay is recovered within the project's life even on a discounted basis. How does its discounted payback period compare with its simple payback period?",
      options: [
        "It is always longer",
        "It is always shorter",
        "It is the same whenever the NPV is positive",
        "It is longer only when the NPV is negative"
      ],
      answer: 0,
      wrong: { 1: "Discounting reduces each inflow, so it takes longer, not shorter, to recover the outlay.", 2: "A positive NPV does not stop the discounted inflows being smaller than the cash inflows.", 3: "It is longer for every such project; the size of the NPV does not change that." },
      why: "Each inflow's present value is smaller than the inflow itself, while the year 0 outlay is unchanged, so recovering the outlay always takes longer on a discounted basis.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4g-08", o: "d4g", type: "mc", marks: 2, diff: 2,
      stem: "Cara, a director of Dovecote Ltd, must choose one of two projects. Project J has a payback period of 2.2 years and an NPV of $14,000. Project K has a payback period of 3.1 years and an NPV of $31,000. Both meet the company's target payback of 4 years. Which project should be chosen to maximise shareholders' wealth?",
      options: [
        "Project K, because it has the higher NPV",
        "Project J, because both meet the target",
        "Project J, because it pays back sooner",
        "Project K, because it pays back nearer the target"
      ],
      answer: 0,
      wrong: { 2: "A shorter payback does not mean more wealth: payback ignores cash flows after the payback period.", 1: "Meeting the target only makes both acceptable; it does not choose between them.", 3: "Paying back nearer the target is no merit in itself; the choice rests on the NPV." },
      why: "Payback is a screen of liquidity and risk; the choice that maximises wealth is the project with the higher NPV, which counts every cash flow in today's money.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4g-09", o: "d4g", type: "match", marks: 2, diff: 2,
      stem: "Edgmond Ltd accepts only projects that pay back within 3 years. Cash flows arise evenly over each year. Does each project meet the target?",
      table: { caption: "Edgmond Ltd: project cash flows ($)", head: ["Project", "Year 0", "Year 1", "Year 2", "Year 3", "Year 4"], rows: [["P", -40000, 15000, 15000, 15000, 15000], ["Q", -60000, 10000, 20000, 25000, 30000], ["R", -70000, 35000, 20000, 10000, 50000], ["S", -50000, 30000, 15000, 10000, 10000]] },
      rows: ["Project P", "Project Q", "Project R", "Project S"],
      cols: ["Yes", "No"],
      answer: [0, 1, 1, 0],
      why: "P: $40,000 ÷ $15,000 = 2.7 years. Q: $55,000 by year 3, so 3 + 5/30 = 3.2 years. R: $65,000 by year 3, so 3 + 5/50 = 3.1 years. S: $45,000 by year 2, so 2 + 5/10 = 2.5 years.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4g-10", o: "d4g", type: "num", marks: 2, diff: 1,
      stem: "Fenwick Ltd can install solar panels for $46,000, saving $12,000 of cash a year, evenly over each year. What is the payback period in months? Give your answer to the nearest month.",
      answer: { value: 46, dp: 0, unit: "months" },
      steps: [
        "Payback = $46,000 ÷ $12,000 = 3.833 years.",
        "In months: 3.833 x 12 = 46 months (3 years 10 months)."
      ],
      why: "With equal yearly savings, payback is outlay ÷ yearly saving; multiplying the years by 12 gives months.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4g-11", o: "d4g", type: "num", marks: 2, diff: 2,
      stem: "Gorran Ltd is considering the project below at a cost of capital of 10%. What is its discounted payback period? Assume the present value of each year's flow is recovered evenly within that year. Give your answer in years to one decimal place.",
      table: { caption: "Gorran Ltd: project cash flows", head: ["Year", "Cash flow ($)", "10% factor"], rows: [["0", -70000, "1.000"], ["1", 30000, "0.909"], ["2", 30000, "0.826"], ["3", 30000, "0.751"], ["4", 20000, "0.683"]] },
      answer: { value: 2.8, dp: 1, unit: "years" },
      steps: [
        "Present values: $27,270, $24,780, $22,530, $13,660.",
        "Cumulative present value: year 1 $(42,730); year 2 $(17,950); year 3 $4,580.",
        "Fraction of year 3 = $17,950 ÷ $22,530 = 0.80.",
        "Discounted payback = 2 + 0.80 = 2.8 years."
      ],
      why: "Discounted payback is found as simple payback is, but on the present values; the fraction uses the present value of the year in which recovery happens.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4g-12", o: "d4g", type: "mc", marks: 2, diff: 3,
      stem: "Hexham Signs can buy a cutter for $48,000 with a 4-year life and no scrap value, depreciated on a straight-line basis. Expected profits after depreciation are $4,000, $6,000, $10,000 and $12,000 in years 1 to 4; all other cash flows equal profits and arise evenly over each year. What is the payback period?",
      options: ["2.4 years", "2.6 years", "2.8 years", "More than 4 years"],
      answer: 1,
      wrong: { 0: "This divides the outlay by the average yearly cash flow ($80,000 ÷ 4 = $20,000); with uneven flows a cumulative total is needed.", 2: "This divides the $14,000 still to recover by the year 2 cash flow ($18,000) instead of the year 3 flow.", 3: "This uses profit; depreciation of $12,000 a year must be added back to find cash flow." },
      why: "Cash flows = profit + $12,000: $16,000, $18,000, $22,000, $24,000. Cumulative: $(32,000), $(14,000), then recovered in year 3: 2 + $14,000 ÷ $22,000 = 2.6 years.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4g-13", o: "d4g", type: "mc", marks: 2, diff: 2,
      stem: "Imogen says that using discounted payback instead of simple payback removes the main weaknesses of the payback method. Which response is correct?",
      options: [
        "She is right: discounted payback uses every cash flow of the project",
        "She is partly right: it allows for the time value of money but still ignores later cash flows",
        "She is partly right: it includes later cash flows but still ignores the time value of money",
        "She is wrong: discounted payback gives the same period as simple payback"
      ],
      answer: 1,
      wrong: { 0: "Discounted payback still stops counting once the outlay is recovered.", 2: "It is the other way round: discounting deals with the time value of money, not with later cash flows.", 3: "Discounting shrinks the inflows, so the discounted period is longer." },
      why: "Discounting each flow at the cost of capital deals with the time value of money, but like simple payback the method ignores all cash flows after the outlay is recovered.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4g-14", o: "d4g", type: "mr", marks: 2, diff: 3,
      stem: "Which TWO of the following statements about discounted payback are correct for a project with an outlay now followed by inflows?",
      options: [
        "It uses the present values of the cash flows",
        "It takes account of every cash flow over the project's life",
        "If the outlay is not recovered within the project's life, the NPV is negative",
        "It is shorter than the simple payback period",
        "It is the same as the IRR expressed in years"
      ],
      answer: [0, 2],
      wrong: { 1: "Cash flows after the discounted payback period are ignored.", 3: "Discounting shrinks the inflows, so it is longer than simple payback.", 4: "IRR is a rate of return, not a period; the two measures are unrelated in this way." },
      why: "Discounted payback works on present values. The cumulative present value at the end of the project's life is its NPV, so if the outlay is never recovered, the NPV is below zero.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4g-15", o: "d4g", type: "mc", marks: 2, diff: 1,
      stem: "Consider these two statements about the simple payback method. 1: It ignores the time value of money. 2: It ignores cash flows that arise after the payback period. Which statements are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: cash flows after payback play no part.", 1: "Statement 1 is also correct: simple payback adds undiscounted cash flows.", 3: "Both are well-known weaknesses of simple payback." },
      why: "Simple payback adds cash flows without discounting them and stops once the outlay is recovered, so both statements describe its weaknesses.",
      rev: ['solve', 'fact']
    },

    // Added 2026-11-22: calculations, spreadsheet-format data and the traps the examiners name
    {
      id: "d4b-16", o: "d4b", type: "mc", marks: 2, diff: 2,
      stem: "Cell B1 of Dunmore Ltd's spreadsheet holds the monthly interest rate charged on a loan, compounded monthly. Which formula in cell B2 gives the effective annual rate?",
      table: { caption: "Dunmore Ltd: loan rate", head: ["Row", "A", "B"], rows: [["1", "Monthly interest rate", "1%"], ["2", "Effective annual rate", ""]] },
      options: ["=B1*12", "=(1+B1)^12-1", "=(1+B1)^12", "=(1+B1)^(1/12)-1"],
      answer: 1,
      wrong: { 0: "Multiplying by 12 gives the nominal rate of 12%, ignoring interest earned on interest.", 2: "Without the -1 this gives the growth factor 1.1268, not the rate.", 3: "This converts the wrong way, finding a monthly rate from a yearly one." },
      why: "Effective annual rate = (1 + monthly rate)^12 - 1, so B2 holds =(1+B1)^12-1, giving 1.01^12 - 1 = 12.68%.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4b-17", o: "d4b", type: "num", marks: 2, diff: 2,
      stem: "Rosa Penhale invests $10,000 in an account paying a nominal 12% a year, compounded monthly. What will the account hold after two years? Give your answer to the nearest $.",
      answer: { value: 12697, dp: 0, unit: "$" },
      steps: [
        "Monthly rate = 12% ÷ 12 = 1%.",
        "Two years = 24 months.",
        "Value = $10,000 x 1.01^24 = $10,000 x 1.26973 = $12,697."
      ],
      why: "With monthly compounding, interest is added each month at a twelfth of the nominal rate, so the sum grows by 1.01 for each of 24 months. Compounding yearly at 12% would give only $12,544.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4b-18", o: "d4b", type: "num", marks: 2, diff: 2,
      stem: "A loan carries an effective annual interest rate of 10%. What is the equivalent monthly rate, compounded monthly? Give your answer as a percentage to two decimal places.",
      answer: { value: 0.80, dp: 2, unit: "%" },
      steps: [
        "Monthly rate = (1 + annual rate)^(1/12) - 1.",
        "= 1.10^(1/12) - 1 = 1.007974 - 1 = 0.007974.",
        "= 0.7974%, or 0.80% to two decimal places."
      ],
      why: "Twelve months at the monthly rate must compound to the annual rate, so the monthly rate is the twelfth root of 1.10, less 1. Dividing 10% by 12 (0.83%) overstates it, as it ignores compounding.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-16", o: "d4c", type: "num", marks: 2, diff: 3,
      stem: "Tregony Estates will receive rent of $5,000 a year for ever, with the first receipt at the end of year 4. At a discount rate of 8%, value the perpetuity at the end of year 3 and discount that value with the year 3 factor from the present value table. What is the present value of the rent? Give your answer to the nearest $.",
      answer: { value: 49625, dp: 0, unit: "$" },
      steps: [
        "A perpetuity starting at the end of year 4 is valued at the end of year 3: $5,000 ÷ 0.08 = $62,500.",
        "Discount that value back 3 years: the 8% factor for year 3 is 0.794.",
        "Present value = $62,500 x 0.794 = $49,625."
      ],
      why: "The perpetuity formula values the receipts one period before the first one, so a perpetuity starting in year 4 is valued at year 3 and discounted by the year 3 factor, not the year 4 factor.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-17", o: "d4c", type: "mc", marks: 2, diff: 2,
      stem: "Hartley Ltd will lease a machine for six years, paying $8,000 a year with the first payment made today. Using the annuity table and a discount rate of 7%, what is the present value of the lease payments?",
      options: ["$38,136", "$32,800", "$48,000", "$40,800"],
      answer: 3,
      wrong: { 0: "This uses the 6-year factor (4.767), as if the payments were at the end of years 1 to 6.", 1: "This values the five later payments but leaves out the one made today.", 2: "This adds the six payments without discounting them." },
      why: "Six payments starting now are one at year 0 plus five at the end of years 1 to 5: $8,000 + $8,000 x 4.100 = $40,800.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4d-17", o: "d4d", type: "mc", marks: 2, diff: 3,
      stem: "A project for Cardew Ltd needs 800 kg of material. Cardew holds 500 kg, bought for $6 per kg, which it has no other use for and could sell as scrap for $2 per kg. The material now costs $7.50 per kg to buy. What is the relevant cost of the material for the project?",
      options: ["$3,250", "$6,000", "$5,250", "$2,250"],
      answer: 0,
      wrong: { 1: "This prices all 800 kg at replacement cost, as if the material held were in regular use and had to be replaced.", 2: "This uses the $6 the material held cost; that price is sunk.", 3: "This counts only the 300 kg to buy and treats the material held as free, ignoring the scrap value given up." },
      why: "Using the 500 kg held gives up their scrap value: 500 x $2 = $1,000. The other 300 kg must be bought: 300 x $7.50 = $2,250. Relevant cost = $3,250.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4e-16", o: "d4e", type: "num", marks: 2, diff: 2,
      stem: "Part of Lostwith Ltd's project appraisal spreadsheet is shown below. What value does cell B5 show? Give your answer to the nearest $.",
      table: { caption: "Lostwith Ltd: project appraisal", head: ["Row", "A", "B", "C", "D", "E"], rows: [["1", "Year", 0, 1, 2, 3], ["2", "Cash flow ($)", -60000, 25000, 25000, 30000], ["3", "Discount factor at 12%", "1.000", "0.893", "0.797", "0.712"], ["4", "Present value ($)", "=B2*B3", "=C2*C3", "=D2*D3", "=E2*E3"], ["5", "Net present value ($)", "=SUM(B4:E4)", "", "", ""]] },
      answer: { value: 3610, dp: 0, unit: "$" },
      steps: [
        "B4 = -60,000 x 1.000 = -60,000.",
        "C4 = 25,000 x 0.893 = 22,325; D4 = 25,000 x 0.797 = 19,925; E4 = 30,000 x 0.712 = 21,360.",
        "B5 = -60,000 + 22,325 + 19,925 + 21,360 = 3,610."
      ],
      why: "Row 4 discounts each year's cash flow, and B5 adds the present values, including the year 0 outlay, to give the NPV.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4e-17", o: "d4e", type: "num", marks: 2, diff: 3,
      stem: "Polgarth Ltd may buy a machine for $70,000, to be used for 4 years. Its yearly contribution is uncertain: $40,000 (probability 0.25), $30,000 (0.5) or $20,000 (0.25). It would add $6,000 a year to fixed cash costs, and $4,000 a year of existing head office costs, which will not change, would be charged to it. All flows arise at the end of each year. What is the expected NPV at 10%? Give your answer to the nearest $.",
      answer: { value: 6080, dp: 0, unit: "$" },
      steps: [
        "Expected yearly contribution = 0.25 x 40,000 + 0.5 x 30,000 + 0.25 x 20,000 = $30,000.",
        "Relevant yearly cash flow = 30,000 - 6,000 extra fixed costs = $24,000; the head office costs are committed and not relevant.",
        "Present value = $24,000 x 3.170 (4-year annuity factor at 10%) = $76,080.",
        "Expected NPV = 76,080 - 70,000 = $6,080."
      ],
      why: "Only cash flows the decision changes are relevant: the extra $6,000 is, but the head office costs are paid whether or not the machine is bought. Deducting them would give a negative NPV of $(6,600).",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-16", o: "d4f", type: "num", marks: 2, diff: 3,
      stem: "A project costs $50,000 now and brings in $14,000 at the end of each of the next 5 years. Using the annuity table at 12% and 13% and linear interpolation, what is its IRR? Give your answer as a percentage to one decimal place.",
      answer: { value: 12.4, dp: 1, unit: "%" },
      steps: [
        "NPV at 12% = 14,000 x 3.605 - 50,000 = $470.",
        "NPV at 13% = 14,000 x 3.517 - 50,000 = $(762).",
        "IRR = 12% + [470 ÷ (470 + 762)] x 1% = 12% + 0.38% = 12.38%.",
        "To one decimal place, 12.4%."
      ],
      why: "The NPV is positive at 12% and negative at 13%, so the IRR lies between them. Interpolation finds where the NPV falls to zero. Equally, the IRR is where the annuity factor equals 50,000 ÷ 14,000 = 3.571.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4g-16", o: "d4g", type: "num", marks: 2, diff: 1,
      stem: "A project costs $90,000 now. Its cash inflows are $20,000 in year 1, $30,000 in year 2 and $25,000 in each of years 3 to 5, arising evenly through each year. What is its simple payback period? Give your answer in years to one decimal place.",
      answer: { value: 3.6, dp: 1, unit: "years" },
      steps: [
        "Cumulative cash: year 1 $(70,000); year 2 $(40,000); year 3 $(15,000); year 4 $10,000.",
        "Payback falls in year 4, with $15,000 still to recover at its start.",
        "Fraction = $15,000 ÷ $25,000 = 0.6.",
        "Payback = 3.6 years."
      ],
      why: "A cumulative total of the undiscounted cash flows shows when the outlay is recovered; with even flows within a year, the fraction is the amount left over that year's inflow.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4d-18", o: "d4d", type: "match", marks: 2, diff: 2,
      stem: "Are the following relevant cash flows in appraising a new machine?",
      rows: ["Depreciation on the machine","Market research paid for last year","Head office costs apportioned to the project that will not change","Interest on the loan to buy the machine, when the flows are discounted at the cost of capital"],
      cols: ["Yes","No"],
      answer: [1,1,1,1],
      why: "None is relevant. Depreciation is not a cash flow; past research is sunk; unchanged apportioned costs are not incremental; financing costs are reflected in the discount rate, so counting interest too would count them twice.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-17", o: "d4f", type: "num", marks: 2, diff: 2,
      stem: "Rhosneigr Ltd's finance team has worked out that a project has a net present value of $18,400 at a cost of capital of 8%. Their analysis shows that the NPV falls by about $4,000 for each 1% rise in the cost of capital. What is the project's estimated internal rate of return? Give your answer as a percentage to one decimal place.",
      answer: {"value":12.6,"dp":1,"unit":"%"},
      steps: [
        "The NPV must fall by $18,400 to reach nil.",
        "Rise in rate needed = $18,400 / $4,000 = 4.6%.",
        "IRR = 8% + 4.6% = 12.6%."
      ],
      why: "The IRR is the rate at which NPV is nil. If NPV falls by a steady amount per 1%, divide the NPV by that fall to find how far above the current rate the IRR lies.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-18", o: "d4f", type: "mc", marks: 2, diff: 2,
      stem: "A project has an NPV of -$6,300 at a cost of capital of 10%. Its NPV rises by about $2,100 for each 1% fall in the cost of capital. What is its estimated IRR?",
      options: ["7.0%","13.0%","3.0%","9.7%"],
      answer: 0,
      wrong: {"1":"A negative NPV means the IRR is below 10%: the rate must fall, not rise.","2":"3% is how far the rate must fall, not the IRR itself.","3":"This divides $2,100 by $6,300, the ratio upside down."},
      why: "NPV must rise by $6,300 to reach nil: $6,300 / $2,100 = 3% lower, so IRR = 10% - 3% = 7%.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-19", o: "d4f", type: "mc", marks: 2, diff: 3,
      stem: "A project's NPV is $12,000 at 9% and $3,000 at 12%, and it falls evenly as the rate rises. What is the fall in NPV for each 1% rise in the rate, and the estimated IRR?",
      options: ["$5,000 per 1%; IRR 11.4%","$4,500 per 1%; IRR 12.7%","$3,000 per 1%; IRR 13%","$3,000 per 1%; IRR 11%"],
      answer: 2,
      wrong: {"0":"This adds the two NPVs, as if one were negative.","1":"This divides the $9,000 fall by 2 instead of by the 3% between the two rates.","3":"NPV is still positive at 12%, so the IRR lies above 12%, not below it."},
      why: "Fall per 1% = ($12,000 - $3,000) / 3 = $3,000. At 12% the NPV is $3,000, one more 1% step: IRR = 13%.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-d4-01", area: "d", o: ["d4a", "d4b", "d4c", "d4d"],
      scenario: "Corbridge Dairies is considering a new bottling line. Priya Nair, the finance director, has collected the data below. The line would be bought at the start of the project (year 0) and would save cash operating costs at the end of each of years 1 to 5. It needs space in a store now let to a tenant, so that rent would be lost at the end of each of years 1 to 5. Total company overheads would not change. Corbridge discounts projects at 10% a year, and its bank offers a loan at 2% a quarter, compounded quarterly.",
      table: { caption: "Corbridge Dairies: bottling line", head: ["Item", "$"], rows: [["Cost of the line (year 0)", "150,000"], ["Yearly cash operating costs saved", "45,000"], ["Consultant's survey, paid last month", "8,000"], ["Yearly depreciation on the line", "30,000"], ["Yearly company overheads apportioned to the line", "12,000"], ["Yearly rent lost on the store", "6,000"]] },
      items: [
        {
          id: "mtq-d4-01-1", type: "match", marks: 2, diff: 1,
          stem: "Is each of the following a relevant cash flow in appraising the bottling line?",
          rows: ["The consultant's survey", "The yearly depreciation", "The overheads apportioned to the line", "The rent lost on the store"],
          cols: ["Relevant", "Not relevant"],
          answer: [1, 1, 1, 0],
          why: "The survey is sunk, depreciation is not cash, and total overheads do not change. The lost rent is an opportunity cost caused by the project.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d4-01-2", type: "num", marks: 2, diff: 2,
          stem: "Using the annuity table, what is the present value at 10% of the line's relevant cash flows in years 1 to 5? Give your answer to the nearest $.",
          answer: { value: 147849, dp: 0, unit: "$" },
          steps: [
            "Relevant yearly cash flow = savings $45,000 - rent lost $6,000 = $39,000.",
            "Annuity factor at 10% for 5 years = 3.791.",
            "Present value = $39,000 x 3.791 = $147,849."
          ],
          why: "The yearly flow is the same in years 1 to 5, so it is an annuity: net relevant flow x annuity factor.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d4-01-3", type: "mc", marks: 2, diff: 2,
          stem: "What is the effective annual rate of interest on the bank's loan, to two decimal places?",
          options: ["8.00%", "6.12%", "8.24%", "2.00%"],
          answer: 2,
          wrong: { 0: "This multiplies the quarterly rate by 4, ignoring compounding.", 1: "This compounds for 3 quarters instead of 4.", 3: "This is the quarterly rate, not a yearly rate." },
          why: "Effective annual rate = 1.02⁴ - 1 = 0.0824, or 8.24%.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d4-01-4", type: "mc", marks: 2, diff: 3,
          stem: "If installation were delayed, the $45,000 savings would arise only at the end of each of years 3 to 5. Using the tables, what would their present value be at 10%?",
          options: ["$92,475", "$111,915", "$58,680", "$170,595"],
          answer: 0,
          wrong: { 1: "This uses the 3-year factor (2.487) as if the savings started in year 1.", 2: "This subtracts the 3-year factor (3.791 - 2.487), losing the year 3 saving.", 3: "This uses the full 5-year factor, counting years 1 and 2, which have no savings." },
          why: "Years 3 to 5 = annuity factor for 5 years less that for 2 years: 3.791 - 1.736 = 2.055. PV = $45,000 x 2.055 = $92,475.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d4-01-5", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO of the following statements about the bottling line are correct?",
          options: [
            "The $30,000 yearly depreciation is a payment in the capital expenditure budget",
            "The $150,000 cost of the line is capital expenditure",
            "The $8,000 survey should be added to the capital expenditure budget",
            "The $150,000 enters the cash budget in the period it is paid",
            "The yearly cleaning of the line will be capital expenditure"
          ],
          answer: [1, 3],
          wrong: { 0: "Depreciation moves no cash; it goes to budgeted profit.", 2: "The survey has already been paid and buys no asset.", 4: "Cleaning keeps the line in its present condition, so it is revenue expenditure." },
          why: "Buying the line is capital expenditure, and its payment appears in the cash budget when made; it reaches profit over time as depreciation.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-d4-02", area: "d", o: ["d4e", "d4f", "d4g"],
      scenario: "Kirkby Moulding Ltd is considering a new injection-moulding machine costing $250,000, payable now. The machine will last 5 years and is expected to bring in the net cash flows below, arising evenly over each year but treated as arising at the end of each year for discounting. At the end of year 5 it will be sold for $20,000, which is included in the year 5 figure. The company's cost of capital is 10%. It accepts only projects with a positive NPV and a simple payback period of no more than 3 years.",
      table: { caption: "Kirkby Moulding Ltd: machine cash flows", head: ["Year", "Cash flow ($)", "10% factor", "20% factor"], rows: [["0", -250000, "1.000", "1.000"], ["1", 80000, "0.909", "0.833"], ["2", 90000, "0.826", "0.694"], ["3", 70000, "0.751", "0.579"], ["4", 80000, "0.683", "0.482"], ["5", 60000, "0.621", "0.402"]] },
      items: [
        {
          id: "mtq-d4-02-1", type: "num", marks: 2, diff: 2,
          stem: "What is the NPV of the machine at the cost of capital of 10%? Give your answer to the nearest $.",
          answer: { value: 41530, dp: 0, unit: "$" },
          steps: [
            "Year 1: $80,000 x 0.909 = $72,720.",
            "Year 2: $90,000 x 0.826 = $74,340.",
            "Year 3: $70,000 x 0.751 = $52,570.",
            "Year 4: $80,000 x 0.683 = $54,640.",
            "Year 5: $60,000 x 0.621 = $37,260.",
            "NPV = $291,530 - $250,000 = $41,530."
          ],
          why: "Each year's cash flow, including the sale proceeds in year 5, is discounted at 10%; the year 0 outlay is deducted undiscounted.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d4-02-2", type: "num", marks: 2, diff: 2,
          stem: "At a discount rate of 20% the machine's NPV is $(17,690). Using your NPV at 10% and linear interpolation, what is the machine's IRR? Give your answer as a percentage to one decimal place.",
          answer: { value: 17.0, dp: 1, unit: "%" },
          steps: [
            "IRR = a + [NPVa ÷ (NPVa - NPVb)] x (b - a).",
            "NPVa - NPVb = $41,530 + $17,690 = $59,220.",
            "$41,530 ÷ $59,220 = 0.7013.",
            "IRR = 10% + 0.7013 x 10% = 17.01%, or 17.0%."
          ],
          why: "The NPV is positive at 10% and negative at 20%, so the IRR lies between them; interpolation estimates the rate at which it is zero.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d4-02-3", type: "num", marks: 2, diff: 2,
          stem: "What is the machine's simple payback period? Give your answer in years to one decimal place.",
          answer: { value: 3.1, dp: 1, unit: "years" },
          steps: [
            "Cumulative cash: year 1 $(170,000); year 2 $(80,000); year 3 $(10,000); year 4 $70,000.",
            "Payback falls in year 4, with $10,000 to recover at its start.",
            "Fraction = $10,000 ÷ $80,000 = 0.125.",
            "Payback = 3.125 years, or 3.1 years."
          ],
          why: "A cumulative total of the undiscounted cash flows shows the outlay is recovered early in year 4; the fraction is the amount still to recover over that year's cash flow.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d4-02-4", type: "mc", marks: 2, diff: 3,
          stem: "What is the machine's discounted payback period at 10%, assuming the present value of each year's flow is recovered evenly within that year?",
          options: ["3.1 years", "3.6 years", "3.9 years", "4.3 years"],
          answer: 2,
          wrong: { 0: "This is the simple payback period, using undiscounted cash flows.", 1: "This divides the $50,370 still to recover by the undiscounted year 4 cash flow ($80,000) instead of its present value ($54,640).", 3: "This divides the outlay by the average present value of the yearly flows ($291,530 ÷ 5); with uneven flows a cumulative total is needed." },
          why: "Cumulative present value is $(50,370) after year 3 ($72,720 + $74,340 + $52,570 = $199,630). Year 4 brings $54,640: 3 + $50,370 ÷ $54,640 = 3.92, about 3.9 years.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d4-02-5", type: "match", marks: 2, diff: 2,
          stem: "Using the company's rules and your results, does each measure point to accepting or rejecting the machine?",
          rows: ["NPV at 10%", "IRR compared with the cost of capital", "Simple payback against the 3-year target", "Overall decision under the company's rules"],
          cols: ["Accept", "Reject"],
          answer: [0, 0, 1, 1],
          why: "NPV of $41,530 is positive and the IRR of about 17% is above 10%, so both point to accepting. Payback of 3.1 years exceeds the 3-year target, and the company requires both tests, so the machine is rejected despite adding wealth.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-d4-03", area: "d", o: ["d4d", "d4e", "d4g"],
      scenario: "Ashgrove Bakery is considering a new oven line for a range of pastries. Tom Hesketh, the management accountant, has gathered the data below. The line would cost $110,000, paid now (year 0), and would be sold for $10,000 at the end of year 4; depreciation would be $25,000 a year. Last month the bakery paid $5,000 for market research into the pastries. A new supervisor would be hired for the line at $22,000 a year. The line would take over part of a store now sublet to a neighbour for $4,000 a year, and that rent would be lost. Head office costs of $7,000 a year would be apportioned to the line, although total head office costs would not change. The line would be paid for with a bank loan costing $6,600 a year in interest. Ashgrove's cost of capital is 10%. For discounting, all yearly flows arise at the end of the year.",
      table: { caption: "Ashgrove Bakery: oven line", head: ["Item ($)", "Year 0", "Year 1", "Year 2", "Year 3", "Year 4"], rows: [["Cost of the oven line", "(110,000)", "", "", "", ""], ["Contribution from pastry sales", "", "60,000", "70,000", "70,000", "50,000"], ["Sale of the oven line", "", "", "", "", "10,000"]] },
      items: [
        {
          id: "mtq-d4-03-1", type: "match", marks: 2, diff: 1,
          stem: "Is each of the following a relevant cash flow in appraising the oven line?",
          rows: ["The $5,000 market research", "Depreciation of the oven line", "The head office costs apportioned to the line", "The new supervisor's salary", "The rent lost on the store", "Interest on the bank loan"],
          cols: ["Yes", "No"],
          answer: [1, 1, 1, 0, 0, 1],
          why: "The research is sunk, depreciation moves no cash and total head office costs do not change. The supervisor is an extra cost and the lost rent an opportunity cost. Interest is left out because the cost of finance is in the 10% discount rate.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d4-03-2", type: "fill", marks: 6, diff: 2, unit: "$",
          stem: "Tom has worked out the oven line's relevant net cash flows for each year, shown below. Complete the NPV of the oven line at 10%, using the present value table. Give each figure to the nearest $.",
          lines: [
            { t: "Relevant net cash flows (given)", head: true },
            { t: "Year 0", v: "(110,000)" },
            { t: "Year 1", v: "34,000" },
            { t: "Year 2", v: "44,000" },
            { t: "Year 3", v: "44,000" },
            { t: "Year 4", v: "34,000" },
            { t: "Present values at 10%", head: true },
            { t: "Year 0: cost of the oven line", v: "(110,000)" },
            { t: "Year 1", gap: { value: 30906, dp: 0 } },
            { t: "Year 2", gap: { value: 36344, dp: 0 } },
            { t: "Year 3", gap: { value: 33044, dp: 0 } },
            { t: "Year 4", gap: { value: 23222, dp: 0 } },
            { t: "Net present value", gap: { value: 13516, dp: 0 }, total: true },
            { t: "On NPV alone, the oven line should be", gap: { choose: ["Accepted", "Rejected"], answer: 0 } }
          ],
          steps: [
            "The net cash flows are given: $34,000, $44,000, $44,000 and $34,000 in years 1-4, after the $110,000 outlay.",
            "10% factors: 0.909, 0.826, 0.751, 0.683.",
            "Present values: 34,000 x 0.909 = 30,906; 44,000 x 0.826 = 36,344; 44,000 x 0.751 = 33,044; 34,000 x 0.683 = 23,222.",
            "Total = 123,516; NPV = 123,516 - 110,000 = $13,516, positive, so accept."
          ],
          why: "Each year's net cash flow is multiplied by its 10% discount factor and the outlay deducted. A positive NPV means the line earns more than the 10% cost of capital.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d4-03-3", type: "mc", marks: 2, diff: 2,
          stem: "The oven line's relevant net cash flows are $34,000 in year 1, $44,000 in each of years 2 and 3 and $34,000 in year 4, after the outlay of $110,000. Assuming they arise evenly through each year, what is its simple payback period, to one decimal place?",
          options: ["1.7 years", "2.7 years", "2.8 years", "3.4 years"],
          answer: 1,
          wrong: { 0: "This uses the contribution in the table, leaving out the supervisor's salary and the lost rent that the net cash flows deduct.", 2: "This divides the outlay by the average yearly flow ($156,000 ÷ 4 = $39,000); with uneven flows a cumulative total is needed.", 3: "This is the discounted payback period, using present values." },
          why: "Cumulative relevant cash: year 1 $(76,000), year 2 $(32,000), year 3 $12,000. Payback = 2 + $32,000 ÷ $44,000 = 2.73, about 2.7 years.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-d4-04", area: "d", o: ["d4d", "d4e", "d4f"],
      scenario: "Pellow Logistics is considering an automated parcel-sorting system for its main depot. Anika Bose, the finance manager, has prepared the data below. The board will approve the system only if it adds to the wealth of the shareholders. The system would cost $95,000, paid now, and would have no value after 4 years; depreciation on it would be $23,750 a year. It would use the depot's existing storage racking, which otherwise would be sold now for $12,000; the racking's carrying amount is $8,000. The system would save the staff costs shown in the table, and a maintenance contract for it would cost $5,000 a year. Pellow has already spent $3,000 on a feasibility study. The depot manager, whose salary of $40,000 will not change, would oversee the system. The depot's share of the company's insurance premium, $2,500 a year, would also not change. Pellow's cost of capital is 8%, and all yearly flows arise at the end of the year.",
      table: { caption: "Pellow Logistics: staff costs saved", head: ["Year", "Staff costs saved ($)"], rows: [["1", "30,000"], ["2", "35,000"], ["3", "40,000"], ["4", "40,000"]] },
      items: [
        {
          id: "mtq-d4-04-1", type: "match", marks: 3, diff: 2,
          stem: "Is each of the following a relevant cash flow in appraising the sorting system?",
          rows: ["The $12,000 the racking would fetch if sold now", "The $8,000 carrying amount of the racking", "The $3,000 feasibility study", "The depot manager's salary", "The $5,000 yearly maintenance contract", "The depot's share of the insurance premium"],
          cols: ["Yes", "No"],
          answer: [0, 1, 1, 1, 0, 1],
          why: "Using the racking gives up its $12,000 sale value, an opportunity cost; its carrying amount is a past book figure. The study is sunk, and the salary and insurance do not change. The maintenance contract is an extra cash cost.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d4-04-2", type: "fill", marks: 5, diff: 2, unit: "$",
          stem: "Anika has worked out the system's relevant net cash flows: $(107,000) at year 0, then $25,000 in year 1, $30,000 in year 2 and $35,000 in each of years 3 and 4. Complete the NPV of the sorting system at 8%, using the present value table. Give each figure to the nearest $.",
          lines: [
            { t: "Year 0: relevant net cash flow (given)", v: "(107,000)" },
            { t: "Present values of the yearly net cash flows at 8%", head: true },
            { t: "Year 1", gap: { value: 23150, dp: 0 } },
            { t: "Year 2", gap: { value: 25710, dp: 0 } },
            { t: "Year 3", gap: { value: 27790, dp: 0 } },
            { t: "Year 4", gap: { value: 25725, dp: 0 } },
            { t: "Net present value (a negative figure with a minus sign)", gap: { value: -4625, dp: 0, signed: true }, total: true },
            { t: "On NPV alone, the system should be", gap: { choose: ["Accepted", "Rejected"], answer: 1 } }
          ],
          steps: [
            "Given: year 0 outflow $107,000; yearly net cash flows $25,000, $30,000, $35,000, $35,000.",
            "8% factors: 0.926, 0.857, 0.794, 0.735.",
            "Present values: 25,000 x 0.926 = 23,150; 30,000 x 0.857 = 25,710; 35,000 x 0.794 = 27,790; 35,000 x 0.735 = 25,725.",
            "Total = 102,375; NPV = 102,375 - 107,000 = -$4,625, negative, so reject."
          ],
          why: "Each year's net cash flow is multiplied by its 8% discount factor and the year 0 outflow deducted. The NPV is negative, so the system earns less than the 8% cost of capital and would not add to shareholders' wealth.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d4-04-3", type: "mc", marks: 2, diff: 2,
          stem: "At a discount rate of 4% the system's NPV is $5,840, and at 10% it is $(9,305). Using linear interpolation between these two rates, what is the system's IRR, to one decimal place?",
          options: ["6.3%", "7.7%", "14.1%", "2.3%"],
          answer: 0,
          wrong: { 1: "This puts the negative NPV ($9,305) on top of the fraction instead of the NPV at the lower rate.", 2: "This divides by the difference of the two NPVs instead of their sum, as if both had the same sign.", 3: "This works out the fraction of the gap (2.3 points) but does not add it to the lower rate of 4%." },
          why: "IRR = 4% + [5,840 ÷ (5,840 + 9,305)] x (10% - 4%) = 4% + 0.386 x 6% = 6.3%. It is below the 8% cost of capital, which agrees with the negative NPV.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
