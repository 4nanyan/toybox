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
      tldr: "Simple interest is paid on the original sum only; compound interest also earns interest on interest, and an effective rate shows the true yearly cost.",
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
      tldr: "Appraise a project on the future, extra cash it causes: leave out sunk and committed costs, depreciation, apportioned overheads and interest.",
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
      rev: []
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
      rev: []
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
      rev: []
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
      rev: []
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
      rev: []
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
      rev: []
    },
    {
      id: "d4a-07", o: "d4a", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements true or false?",
      rows: [
        "Capital expenditure is charged in full to profit in the year it is paid.",
        "Repairs that restore an asset to its original condition are revenue expenditure.",
        "Capital expenditure reaches the statement of profit or loss over time through depreciation.",
        "Any purchase above a set amount is capital expenditure, whatever it is for."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Capital expenditure is held as an asset and depreciated. What the spending is for, not its size, decides whether it is capital or revenue; repairs are revenue.",
      rev: []
    },
    {
      id: "d4a-08", o: "d4a", type: "mc", marks: 2, diff: 1,
      stem: "Spending that improves an asset beyond its original condition, such as adding an extra floor to an office, is ________. Which words correctly complete this sentence?",
      options: ["revenue expenditure", "capital expenditure", "a sunk cost", "a period cost"],
      answer: 1,
      wrong: { 0: "Revenue expenditure keeps assets as they are; this adds to the asset.", 2: "A sunk cost is money already spent; the term does not classify the type of spending.", 3: "A period cost is charged in full to the period, which is how revenue expenditure is treated." },
      why: "Improving or enlarging a non-current asset gives benefits for more than one period, so the spending is capital expenditure.",
      rev: []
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
      rev: []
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
      rev: []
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
      rev: []
    },
    {
      id: "d4a-12", o: "d4a", type: "mc", marks: 2, diff: 2,
      stem: "Rosa, production manager at Thornby Ltd, proposes a robot welder. Before any costs are worked out, the investment committee sends the proposal back because Thornby plans to stop welding work within two years. At which stage of investment planning was the proposal stopped?",
      options: ["Detailed evaluation", "Authorisation", "Screening", "Post-completion audit"],
      answer: 2,
      wrong: { 0: "Detailed evaluation works out costs and benefits; the proposal was stopped before that.", 1: "Authorisation approves projects that have been appraised; this one was not appraised.", 3: "A post-completion audit reviews a project after it has run." },
      why: "Screening is the early check that a proposal fits the organisation's strategy and limits, so that time is not spent appraising unsuitable projects.",
      rev: []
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
      rev: []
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
      rev: []
    },
    {
      id: "d4a-15", o: "d4a", type: "mc", marks: 2, diff: 3,
      stem: "Consider these statements about a capital expenditure budget. (1) It should include projects already committed as well as new ones. (2) It shows the depreciation on new assets as a cash payment. Which statements are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Depreciation moves no cash, so it is not a payment in the capital budget.", 2: "Statement 2 is wrong: depreciation is not a cash payment.", 3: "Statement 1 is right: payments on committed projects still need cash and must be planned." },
      why: "The budget covers every project needing payment in the period, committed and new. Depreciation goes to budgeted profit, not to the payments in the capital budget.",
      rev: []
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
      rev: []
    },
    {
      id: "d4b-02", o: "d4b", type: "mc", marks: 2, diff: 1,
      stem: "Harun deposits $8,000 at 6% a year, compounded annually. What will the deposit be worth after 4 years, to the nearest $?",
      options: ["$9,528", "$10,100", "$9,920", "$2,100"],
      answer: 1,
      wrong: { 0: "This compounds for 3 years instead of 4: $8,000 x 1.06³.", 2: "This is simple interest, with no interest earned on interest.", 3: "This is only the interest earned, not the value of the deposit." },
      why: "Compound value = P(1 + r)ⁿ = $8,000 x 1.06⁴ = $8,000 x 1.26248 = $10,099.82, or $10,100.",
      rev: []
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
      rev: []
    },
    {
      id: "d4b-04", o: "d4b", type: "mc", marks: 2, diff: 2,
      stem: "A loan carries a nominal rate of 12% a year, compounded monthly. What is its effective annual rate of interest, to two decimal places?",
      options: ["12.00%", "12.55%", "12.68%", "1.00%"],
      answer: 2,
      wrong: { 0: "This is the nominal rate, which ignores compounding within the year.", 1: "This compounds quarterly (3% a quarter), not monthly.", 3: "This is the monthly rate, not a yearly rate." },
      why: "The monthly rate is 12% ÷ 12 = 1%. Effective annual rate = 1.01¹² - 1 = 0.126825, or 12.68%.",
      rev: []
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
      rev: []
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
      rev: []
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
      rev: []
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
      rev: []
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
      rev: []
    },
    {
      id: "d4b-10", o: "d4b", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following savings accounts gives the highest effective annual rate of interest?",
      options: [
        "12.0% a year, compounded annually",
        "11.8% a year, compounded half-yearly",
        "11.5% a year, compounded monthly",
        "11.6% a year, compounded quarterly"
      ],
      answer: 1,
      wrong: { 0: "Compounded once a year its effective rate is 12.00%.", 2: "1.0095833¹² - 1 gives 12.13%.", 3: "1.029⁴ - 1 gives 12.11%." },
      why: "Effective rates: 1.059² - 1 = 12.15%, above 12.13%, 12.11% and 12.00%. Nominal rates cannot be compared until compounding is counted.",
      rev: []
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
      rev: []
    },
    {
      id: "d4b-12", o: "d4b", type: "mc", marks: 2, diff: 2,
      stem: "$10,000 is invested at 5% a year, compounded annually. How much interest is earned in year 3 alone?",
      options: ["$500.00", "$525.00", "$551.25", "$1,576.25"],
      answer: 2,
      wrong: { 0: "This is simple interest on the original $10,000.", 1: "This is year 2's interest, on the balance of $10,500.", 3: "This is the total interest for all 3 years." },
      why: "At the start of year 3 the balance is $10,000 x 1.05² = $11,025. Interest for year 3 = $11,025 x 5% = $551.25.",
      rev: []
    },
    {
      id: "d4b-13", o: "d4b", type: "mc", marks: 2, diff: 1,
      stem: "Mateo lends $4,000 at 8% a year simple interest for 5 years. How much interest will he receive in total?",
      options: ["$1,877", "$320", "$5,600", "$1,600"],
      answer: 3,
      wrong: { 0: "This is compound interest: $4,000 x (1.08⁵ - 1).", 1: "This is one year's interest only.", 2: "This is the total repaid, principal plus interest." },
      why: "Simple interest = P x r x n = $4,000 x 0.08 x 5 = $1,600.",
      rev: []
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
      rev: []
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
      rev: []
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
      rev: []
    },
    {
      id: "d4c-02", o: "d4c", type: "mc", marks: 2, diff: 1,
      stem: "Bryony invests $15,000 at 7% a year, compounded annually. What will it be worth after 5 years, to the nearest $?",
      options: ["$20,250", "$19,662", "$10,695", "$21,038"],
      answer: 3,
      wrong: { 0: "This is simple interest: $15,000 x (1 + 5 x 0.07).", 1: "This compounds for 4 years instead of 5.", 2: "This discounts the sum (x 0.713) instead of compounding it." },
      why: "Compounding: $15,000 x 1.07⁵ = $15,000 x 1.40255 = $21,038.",
      rev: []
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
      rev: []
    },
    {
      id: "d4c-04", o: "d4c", type: "mc", marks: 2, diff: 2,
      stem: "Using the tables, what is the present value at 10% of $8,000 received at the end of each of years 3 to 6?",
      options: ["$25,360", "$14,944", "$34,840", "$20,952"],
      answer: 3,
      wrong: { 0: "This uses the 4-year annuity factor (3.170), as if the four sums started in year 1.", 1: "This subtracts the 3-year factor (4.355 - 2.487), losing the year 3 sum.", 2: "This uses the 6-year factor (4.355) and counts years 1 and 2, which have no sum." },
      why: "Years 3 to 6 = annuity factor for 6 years less that for 2 years: 4.355 - 1.736 = 2.619. PV = $8,000 x 2.619 = $20,952.",
      rev: []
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
      rev: []
    },
    {
      id: "d4c-06", o: "d4c", type: "mc", marks: 2, diff: 3,
      stem: "Using the tables where needed, what is the present value at 12% of $9,000 a year forever, with the first sum received at the end of year 3?",
      options: ["$59,775", "$66,975", "$75,000", "$53,400"],
      answer: 0,
      wrong: { 1: "This discounts the $75,000 by one year (x 0.893) instead of two.", 2: "This is the value of a perpetuity starting in year 1, with no delay.", 3: "This discounts by three years (x 0.712); sum ÷ r already gives the value a year before the first sum." },
      why: "$9,000 ÷ 0.12 = $75,000 is the value at the end of year 2, one year before the first sum. Discount 2 years: $75,000 x 0.797 = $59,775.",
      rev: []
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
      rev: []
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
      rev: []
    },
    {
      id: "d4c-09", o: "d4c", type: "mc", marks: 2, diff: 2,
      stem: "Marsh Ltd borrows $100,000 today at 8% a year, repayable in 5 equal instalments at the end of each year. Using the annuity table, what is each instalment, to the nearest $?",
      options: ["$20,000", "$28,000", "$25,044", "$30,193"],
      answer: 2,
      wrong: { 0: "This repays the loan with no interest at all.", 1: "This adds 8% simple interest for 5 years and divides by 5.", 3: "This uses the 4-year annuity factor (3.312) instead of the 5-year factor." },
      why: "The instalments are an annuity whose present value is the loan: instalment = $100,000 ÷ 3.993 = $25,044.",
      rev: []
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
      rev: []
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
      rev: []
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
      rev: []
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
      rev: []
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
      rev: []
    },
    {
      id: "d4c-15", o: "d4c", type: "mc", marks: 2, diff: 3,
      stem: "Ines can choose one of these offers. Using the tables at 12%, which has the highest present value?",
      options: [
        "$25,000 received now",
        "$7,000 a year at the end of years 1 to 5",
        "$40,000 received at the end of year 4",
        "$3,000 a year at the end of every year forever"
      ],
      answer: 2,
      wrong: { 0: "A sum now is worth its face value, $25,000.", 1: "$7,000 x 3.605 = $25,235.", 3: "$3,000 ÷ 0.12 = $25,000." },
      why: "$40,000 x 0.636 = $25,440, the highest of $25,000, $25,235, $25,440 and $25,000.",
      rev: []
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
      rev: []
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
      rev: []
    },
    {
      id: "d4d-03", o: "d4d", type: "mc", marks: 2, diff: 2,
      stem: "A project needs 200 hours of skilled labour, paid $15 an hour. The staff are fully busy and would be moved from work that earns a contribution of $10 an hour after labour costs. What is the relevant cost of the labour?",
      options: ["$3,000", "$5,000", "$2,000", "$0"],
      answer: 1,
      wrong: { 0: "This counts the wage but not the contribution lost on the other work.", 2: "This counts the lost contribution but not the wage, which is still paid.", 3: "The staff are not idle: using them costs their wage and the contribution lost." },
      why: "Scarce labour moved from other work costs its wage plus the contribution given up: 200 x ($15 + $10) = $5,000.",
      rev: []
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
      rev: []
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
      rev: []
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
      rev: []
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
      rev: []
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
      rev: []
    },
    {
      id: "d4d-09", o: "d4d", type: "mc", marks: 2, diff: 2,
      stem: "Corran Ltd owns a machine with a book value of $20,000. It could sell the machine today for $12,000, or use it in a new project. What is the relevant cost at year 0 of using the machine in the project?",
      options: ["$9,000", "$0", "$20,000", "$12,000"],
      answer: 3,
      wrong: { 0: "This deducts a later resale value from today's proceeds, mixing up two different years.", 1: "Owning the machine does not make it free: the $12,000 sale is given up.", 2: "Book value is an accounting figure, not a cash flow." },
      why: "Using the machine gives up the $12,000 it could be sold for today, an opportunity cost. Its book value is not relevant.",
      rev: []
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
      rev: []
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
      rev: []
    },
    {
      id: "d4d-12", o: "d4d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about relevant cash flows. (1) A cost that must be paid under a contract already signed is not relevant to the decision. (2) A cost that will arise whether or not the project goes ahead is not relevant. Which statements are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also right: a cost incurred either way is not incremental.", 1: "Statement 1 is also right: a committed cost is paid whatever is decided.", 3: "Both describe costs the decision cannot change, which are not relevant." },
      why: "Relevant cash flows change with the decision. Committed costs and costs incurred either way do not, so both are left out.",
      rev: []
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
      rev: []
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
      rev: []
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
      rev: []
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
      rev: []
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
          rev: []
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
          rev: []
        },
        {
          id: "mtq-d4-01-3", type: "mc", marks: 2, diff: 2,
          stem: "What is the effective annual rate of interest on the bank's loan, to two decimal places?",
          options: ["8.00%", "6.12%", "8.24%", "2.00%"],
          answer: 2,
          wrong: { 0: "This multiplies the quarterly rate by 4, ignoring compounding.", 1: "This compounds for 3 quarters instead of 4.", 3: "This is the quarterly rate, not a yearly rate." },
          why: "Effective annual rate = 1.02⁴ - 1 = 0.0824, or 8.24%.",
          rev: []
        },
        {
          id: "mtq-d4-01-4", type: "mc", marks: 2, diff: 3,
          stem: "If installation were delayed, the $45,000 savings would arise only at the end of each of years 3 to 5. Using the tables, what would their present value be at 10%?",
          options: ["$92,475", "$111,915", "$58,680", "$170,595"],
          answer: 0,
          wrong: { 1: "This uses the 3-year factor (2.487) as if the savings started in year 1.", 2: "This subtracts the 3-year factor (3.791 - 2.487), losing the year 3 saving.", 3: "This uses the full 5-year factor, counting years 1 and 2, which have no savings." },
          why: "Years 3 to 5 = annuity factor for 5 years less that for 2 years: 3.791 - 1.736 = 2.055. PV = $45,000 x 2.055 = $92,475.",
          rev: []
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
          rev: []
        }
      ],
      rev: []
    }
  ]
};
