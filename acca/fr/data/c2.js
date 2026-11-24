(window.ACCA_FR_DATA = window.ACCA_FR_DATA || {}).c2 = {
  lessons: {
    c2a: {
      cap: "Calculating ratios",
      tldr: "Ratios turn the statements into comparable measures of profitability, liquidity, efficiency, gearing and investor return.",
      icon: "chart",
      points: [
        { h: "Return on capital employed", t: "**ROCE = profit before financing and income taxes ÷ capital employed x 100** (the IFRS 18 subtotal ACCA marks). Capital employed is **equity plus non-current borrowings**." },
        { h: "Margins and turnover", t: "**Gross margin** = gross profit ÷ revenue; **operating margin** = operating profit ÷ revenue. **Net asset turnover** = revenue ÷ capital employed, in times. With no investing income, operating margin x net asset turnover = ROCE." },
        { h: "Liquidity", t: "**Current ratio** = current assets ÷ current liabilities. **Quick ratio** leaves out inventory: (current assets − inventory) ÷ current liabilities. Both are written as x:1." },
        { h: "Working capital days", t: "**Inventory holding period** = inventory ÷ cost of sales x 365. **Receivables collection period** = trade receivables ÷ revenue x 365. **Payables payment period** = trade payables ÷ cost of sales x 365 (purchases if given)." },
        { h: "Gearing", t: "Debt is **interest-bearing borrowing**: loans, loan notes, lease liabilities. Gearing is **debt ÷ equity** or **debt ÷ (debt + equity)**, x 100. When the requirement gives a formula, **use that one**: another earns no marks." },
        { h: "Interest cover", t: "**Interest cover = profit before financing and income taxes ÷ finance costs** (operating profit when there is no investing income), in times: how many times the interest is earned. A low cover means a small fall in profit could leave interest unpaid." },
        { h: "Investor ratios", t: "**P/E ratio** = share price ÷ earnings per share: what the market pays for $1 of earnings. **Dividend cover** = earnings per share ÷ dividend per share. **Dividend yield** = dividend per share ÷ share price x 100." },
        { h: "Say what it measures", t: "Each ratio answers one question: is the business **profitable** (ROCE, margins), **efficient** (turnover, days), **liquid** (current, quick) and **safe** for lenders (gearing, interest cover)? Name the question, not just the number." }
      ],
      visual: {
        kind: "compare", title: "The FR ratio set",
        cols: ["Formula", "Shown as", "Asks"],
        rows: [
          { h: "ROCE", cells: ["Profit before financing and income taxes ÷ (equity + debt)", "%", "Return on long-term capital"] },
          { h: "Operating margin", cells: ["Operating profit ÷ revenue", "%", "Profit kept from each $1 of sales"] },
          { h: "Net asset turnover", cells: ["Revenue ÷ (equity + debt)", "Times", "Sales from each $1 of capital"] },
          { h: "Current and quick", cells: ["Current assets (less inventory) ÷ current liabilities", "x:1", "Can short-term debts be paid?"] },
          { h: "Working capital days", cells: ["Balance ÷ revenue or cost of sales x 365", "Days", "How fast cash cycles"] },
          { h: "Gearing", cells: ["Debt ÷ equity, or debt ÷ (debt + equity)", "%", "How much finance is borrowed"] },
          { h: "Interest cover", cells: ["Profit before financing and income taxes ÷ finance costs", "Times", "How safely interest is paid"] }
        ]
      },
      terms: [
        { t: "Return on capital employed", d: "Profit before financing and income taxes as a percentage of the long-term capital (equity plus non-current borrowings) used to earn it." },
        { t: "Capital employed", d: "Equity plus non-current borrowings, equal to total assets less current liabilities when there are no other long-term liabilities." },
        { t: "Net asset turnover", d: "Revenue divided by capital employed: the sales produced by each $1 of long-term capital." },
        { t: "Operating profit margin", d: "Operating profit as a percentage of revenue." },
        { t: "Price/earnings ratio", d: "The share price divided by earnings per share." },
        { t: "Dividend cover", d: "Earnings per share divided by dividend per share: how many times the dividend could be paid from the year's earnings." }
      ],
      example: {
        scenario: "Lorimer Co ($'000): revenue 25,000; cost of sales 17,500; operating profit 3,000 (no investing income, so profit before financing and income taxes is also 3,000); finance costs 500; equity 15,000; loan notes 5,000; inventory 2,800; trade receivables 3,600; cash 400; trade payables 2,900; other current liabilities 1,100. Use closing figures and 365 days.",
        steps: [
          "Capital employed = 15,000 + 5,000 = 20,000. ROCE = 3,000 ÷ 20,000 x 100 = 15.0%.",
          "Operating margin = 3,000 ÷ 25,000 x 100 = 12.0%. Net asset turnover = 25,000 ÷ 20,000 = 1.25 times. Check: 12.0% x 1.25 = 15.0%.",
          "Gross margin = (25,000 − 17,500) ÷ 25,000 x 100 = 30.0%.",
          "Current assets = 2,800 + 3,600 + 400 = 6,800; current liabilities = 2,900 + 1,100 = 4,000. Current ratio = 1.70:1; quick ratio = 4,000 ÷ 4,000 = 1.00:1.",
          "Inventory period = 2,800 ÷ 17,500 x 365 = 58 days; receivables period = 3,600 ÷ 25,000 x 365 = 53 days; payables period = 2,900 ÷ 17,500 x 365 = 60 days.",
          "Gearing (debt ÷ equity) = 5,000 ÷ 15,000 x 100 = 33.3%. Interest cover = 3,000 ÷ 500 = 6.0 times."
        ],
        answer: "ROCE 15.0% (margin 12.0% x turnover 1.25), gross margin 30.0%, current ratio 1.70:1, quick ratio 1.00:1, days 58 / 53 / 60, gearing 33.3%, interest cover 6.0 times."
      },
      traps: [
        { wrong: "ROCE uses profit before tax.", right: "Use profit before financing and income taxes, as capital employed includes the debt the interest is paid on." },
        { wrong: "ROCE always uses operating profit.", right: "It uses profit before financing and income taxes: investment income and a share of an associate's profit are added below operating profit." },
        { wrong: "Any gearing formula will do if I say which.", right: "Use the formula the requirement gives; a different one scores nothing, even if worked correctly." },
        { wrong: "Receivables days divide by cost of sales.", right: "Receivables are at selling price, so divide by revenue; inventory and payables are at cost, so use cost of sales." },
        { wrong: "Trade payables count as debt in gearing.", right: "Gearing counts interest-bearing borrowing only." },
        { wrong: "P/E is earnings per share ÷ share price.", right: "That is the earnings yield; P/E is share price ÷ EPS." }
      ],
      check: { q: "A company with no investing income has an operating margin of 8% and net asset turnover of 2.5 times. What is ROCE?", options: ["10.5%", "20.0%", "3.2%"], answer: 1, why: "ROCE = operating margin x net asset turnover = 8% x 2.5 = 20%." }
    },
    c2b: {
      cap: "Interpreting ratios",
      tldr: "A ratio means something only beside a comparison (last year, a rival, the sector) and a cause found in the scenario.",
      icon: "search",
      points: [
        { h: "Compare, then explain", t: "State the movement with both figures, give the **likely cause** from the scenario, then the **consequence**. \"Gross margin fell from 34% to 28%\" earns little alone; the reason and what it means earn the marks." },
        { h: "Link the ratios", t: "Ratios move together. ROCE = margin x turnover, so a fall in ROCE is either lower margins or slower use of assets. Longer receivables days and a lower quick ratio often share one cause." },
        { h: "Against last year", t: "The trend shows change inside one business. Check for **one-off items** (a profit on disposal, restructuring costs) and **new assets** not yet earning a full year before judging the trend." },
        { h: "Against a rival or sector", t: "A different **business model**, **product mix** or **accounting policy** (revaluing property, depreciation lives) can explain a gap. A sector average hides a wide spread and may use other definitions." },
        { h: "A subsidiary bought in the year", t: "Group revenue and profit include the subsidiary only **from the acquisition date**, but its assets, liabilities and goodwill are in the closing statement in full. Growth looks higher and turnover and ROCE look lower than a full year would show." },
        { h: "Like-for-like figures", t: "Take out the new subsidiary's results (and one-off acquisition costs) to see how the **original business** performed. Then judge the subsidiary on its own margins." },
        { h: "Good or bad?", t: "A movement is rarely good or bad by itself. A higher current ratio may be idle cash; longer payables days may be better terms or a cash shortage. Let the scenario decide." }
      ],
      visual: {
        kind: "flow", title: "How each mark is earned",
        steps: [
          { h: "The movement", t: "Gross margin 34.1% to 28.0%" },
          { h: "The cause", t: "Price cut to win a large retail contract" },
          { h: "The link", t: "Same contract lengthened receivables days" },
          { h: "The consequence", t: "Less profit and cash per $1 of sales" }
        ]
      },
      terms: [
        { t: "Like-for-like", d: "Figures restated to leave out items that did not exist in both periods, such as a subsidiary bought in the year." },
        { t: "Industry average", d: "The mean ratio of businesses in a sector, used as a benchmark." },
        { t: "One-off item", d: "Income or expense that is not expected to recur, such as a profit on selling a building." }
      ],
      example: {
        scenario: "Mardale Group's revenue rose from $50.0m to $63.0m. On 1 July it bought 100% of Nidd Co, whose revenue from 1 July to 31 December was $9.5m. Group gross margin rose from 30% to 33%; Nidd's own gross margin was 45%.",
        steps: [
          "Total growth = (63.0 − 50.0) ÷ 50.0 = 26%.",
          "Revenue without Nidd = 63.0 − 9.5 = $53.5m, so like-for-like growth = (53.5 − 50.0) ÷ 50.0 = 7%.",
          "Nidd earns a higher margin (45%), so including it lifts the group's gross margin.",
          "Gross profit without Nidd = 33% x 63.0 − 45% x 9.5 = 20.79 − 4.275 = $16.5m, on revenue of $53.5m: about 30.9%, slightly above last year's 30%.",
          "Nidd's net assets and goodwill are in full at the year end, but only six months of its profit: ROCE and asset turnover are depressed this year."
        ],
        answer: "Most of the growth came from buying Nidd; the original business grew 7% with a slightly better margin. Next year's full-year figures will judge the deal."
      },
      traps: [
        { wrong: "Group growth shows how well the business traded.", right: "Strip out the subsidiary bought in the year to see like-for-like growth." },
        { wrong: "A higher current ratio is always better.", right: "Too much idle cash or inventory earns nothing; the context decides." },
        { wrong: "List every ratio's movement.", right: "Marks come from causes and consequences drawn from the scenario." },
        { wrong: "Buying a subsidiary mid-year changes the margins by itself.", right: "Margins move only if the new business earns different margins, or one-off costs (deal fees, redundancies) are charged." },
        { wrong: "New leased stores add rent to operating costs.", right: "Under IFRS 16 the cost shows as depreciation in operating profit and interest in finance costs, not as rent." }
      ],
      check: { q: "ROCE fell while operating margin did not change. What must have happened?", options: ["Net asset turnover fell", "Gearing rose", "Gross margin rose"], answer: 0, why: "ROCE = operating margin x net asset turnover; with the margin unchanged, turnover must have fallen." }
    },
    c2c: {
      cap: "Judging and advising",
      tldr: "Use the statements, the cash flows and the scenario to judge performance and position, then advise the user on their own decision.",
      icon: "handshake",
      points: [
        { h: "Performance and position", t: "**Performance** is how well the business did in the year (growth, margins, ROCE). **Position** is where it stands at the year end (liquidity, working capital, gearing). An answer covers both." },
        { h: "Profit is not cash", t: "The **statement of cash flows** shows whether profit became cash. Operating cash well below profit points to inventory and receivables building up; it can warn of trouble a profitable business cannot see." },
        { h: "How growth was paid for", t: "Compare capital spending with operating cash flow. A gap filled by **new loans** raises gearing and interest; one filled by **shares** dilutes owners; a run-down of cash leaves less room." },
        { h: "Strip out one-offs", t: "A profit on disposal, an impairment or acquisition costs distort the trend. Recalculate the key ratio without them to show the **underlying** result." },
        { h: "Each user's question", t: "A **lender** asks: will interest and the loan be paid (interest cover, gearing, security, cash)? A **supplier**: will I be paid on time (liquidity, payables days)? An **investor**: what return and growth (ROCE, EPS, dividends)?" },
        { h: "Overtrading", t: "Fast growth on too little capital: revenue soars, margins thin, inventory and receivables swell, **payables days and the overdraft rise**, and cash runs short even while profits are made." },
        { h: "End with advice", t: "Weigh the points and give a **clear recommendation** for the user named (lend, invest, give credit, or on what terms), with the one or two reasons that decide it." }
      ],
      visual: {
        kind: "compare", title: "Who asks what",
        cols: ["Main concern", "Ratios and data"],
        rows: [
          { h: "Lender", cells: ["Repayment and interest", "Gearing, interest cover, cash flows, security"] },
          { h: "Supplier", cells: ["Paid on time", "Quick ratio, payables days, overdraft"] },
          { h: "Investor", cells: ["Return and growth", "ROCE, EPS, P/E, dividend cover"] },
          { h: "Acquirer", cells: ["Value of the business", "Underlying profit, asset values, contracts"] }
        ]
      },
      terms: [
        { t: "Performance", d: "How well an entity did over a period: its growth, margins and returns." },
        { t: "Financial position", d: "An entity's assets, liabilities and equity at a date, judged by liquidity and gearing." },
        { t: "Overtrading", d: "Growing faster than the entity's working capital can support, so it runs short of cash." },
        { t: "Underlying profit", d: "Profit with one-off items removed, to show the result of ordinary trading." }
      ],
      example: {
        scenario: "A bank is asked for a five-year loan of $4m by Osric Co. This year operating profit was $5.6m, including a $1.2m profit on selling a warehouse. Finance costs were $0.8m. Existing debt is $8m; equity is $20m. Net cash from operating activities was $2.1m.",
        steps: [
          "Underlying operating profit = 5.6 − 1.2 = $4.4m.",
          "Reported interest cover = 5.6 ÷ 0.8 = 7.0 times; underlying = 4.4 ÷ 0.8 = 5.5 times.",
          "Gearing (debt ÷ equity) now = 8 ÷ 20 = 40%; with the new loan = 12 ÷ 20 = 60%.",
          "Operating cash of $2.1m is well below underlying profit: check why inventory or receivables rose.",
          "The new loan adds interest; at an assumed 6% this is about $0.24m, cutting underlying cover to about 4.2 times."
        ],
        answer: "The loan is affordable on present profits, but the bank should look past the one-off gain, ask why cash lags profit and consider security or covenants on gearing."
      },
      traps: [
        { wrong: "A profitable business cannot run out of cash.", right: "Profit can sit in inventory and receivables; the cash flow statement shows it." },
        { wrong: "Use the reported profit as the trend.", right: "Remove one-off gains and losses first." },
        { wrong: "Analysis ends with a list of ratios.", right: "End with advice to the user named in the question." }
      ],
      check: { q: "Which ratio matters most to a supplier deciding whether to give 60 days' credit?", options: ["Price/earnings ratio", "Return on capital employed", "Quick ratio"], answer: 2, why: "A supplier wants to know if it will be paid soon, so liquidity, shown by the quick ratio, matters most." }
    },
    c2d: {
      cap: "Current values",
      tldr: "Historical cost keeps old prices: in rising prices it understates assets and overstates profit and ROCE, which current values correct.",
      icon: "money",
      points: [
        { h: "Historical cost", t: "Assets are carried at what they cost less depreciation. It is **objective and verifiable**, but old assets show at prices that may be far below what they are worth or would cost now." },
        { h: "Current value bases", t: "The Conceptual Framework's current values: **fair value** (price to sell in an orderly market), **value in use** (present value of the cash the asset will bring), and **current cost** (cost of an equivalent asset now)." },
        { h: "Effect on ROCE", t: "Revaluing assets upward **raises capital employed** (through the revaluation surplus) and **raises depreciation**, so profit falls. ROCE falls on both counts, and net asset turnover falls." },
        { h: "Effect on gearing", t: "A revaluation surplus is equity, so an upward revaluation **lowers gearing** without any cash moving. A company that revalues looks safer than an identical one that does not." },
        { h: "Old assets flatter", t: "A business with **old, heavily depreciated assets** shows a high ROCE under historical cost that will not last when it replaces them at today's prices." },
        { h: "Comparing businesses", t: "When one company revalues and another uses cost, or their assets differ in age, **historical figures are not comparable**. Adjust one to the other's basis before comparing." },
        { h: "Profit in rising prices", t: "Cost of sales and depreciation at old prices **overstate profit** compared with what it costs to replace the goods and assets used, so profit may not all be safe to pay out." }
      ],
      visual: {
        kind: "compare", title: "Revaluing property upward",
        cols: ["Change", "Why"],
        rows: [
          { h: "Equity", cells: ["Up", "Revaluation surplus"] },
          { h: "Depreciation", cells: ["Up", "Charged on the higher amount"] },
          { h: "Operating profit", cells: ["Down", "Higher depreciation"] },
          { h: "ROCE", cells: ["Down", "Lower profit, bigger capital"] },
          { h: "Gearing", cells: ["Down", "Bigger equity, same debt"] },
          { h: "Cash", cells: ["No change", "No cash moves"] }
        ]
      },
      terms: [
        { t: "Historical cost", d: "A measurement basis that carries an asset at the price paid for it, less depreciation or impairment." },
        { t: "Fair value", d: "The price that would be received to sell an asset in an orderly transaction between market participants at the measurement date." },
        { t: "Value in use", d: "The present value of the cash flows an entity expects from using an asset and from its final disposal." },
        { t: "Current cost", d: "The cost of an equivalent asset at the measurement date, including transaction costs." }
      ],
      example: {
        scenario: "Penhale Co has capital employed of $30m at historical cost and profit before financing and income taxes of $4.5m (it has no investing income). Its buildings, carried at $6m, are worth $14m; revaluing them at the start of the year would add $0.3m to the year's depreciation. Capital employed after the revaluation is the historical figure plus the surplus, less the extra depreciation.",
        steps: [
          "Historical cost ROCE = 4.5 ÷ 30 x 100 = 15.0%.",
          "Revaluation surplus = 14 − 6 = $8m; capital employed = 30 + 8 − 0.3 = $37.7m (the extra depreciation lowers retained earnings and the buildings).",
          "Profit before financing and income taxes = 4.5 − 0.3 = $4.2m.",
          "Current value ROCE = 4.2 ÷ 37.7 x 100 = 11.1%."
        ],
        answer: "At current values ROCE is 11.1%, not 15.0%: the historical figure was flattered by old property prices."
      },
      traps: [
        { wrong: "A revaluation raises ROCE because assets are worth more.", right: "It raises capital employed and depreciation, so ROCE falls." },
        { wrong: "A revaluation brings in cash.", right: "No cash moves; only carrying amounts and equity change." },
        { wrong: "Current values are always more reliable.", right: "They are more relevant but need estimates, so they are harder to verify." }
      ],
      check: { q: "A company revalues its land upward. What happens to its gearing (debt ÷ equity)?", options: ["It rises", "It falls", "It does not change"], answer: 1, why: "The revaluation surplus increases equity while debt stays the same, so gearing falls." }
    },
    c2e: {
      cap: "Other information",
      tldr: "Ratios need context: non-financial measures, forecasts, segment figures and market data explain the causes the statements cannot show.",
      icon: "bulb",
      points: [
        { h: "Why more is needed", t: "Financial statements show **results**, not their **causes**, and look backward. Other information explains a movement and shows where it is heading." },
        { h: "Non-financial measures", t: "Volumes and quality: **units sold, customer numbers, market share, satisfaction scores, complaints, staff turnover, delivery times**. They often warn of change before it reaches profit." },
        { h: "Sector measures", t: "Each trade has its own key figure: **occupancy** for hotels, **seats filled** for airlines, **waiting times** for hospitals, **like-for-like store sales** for retailers." },
        { h: "Financial, not in the statements", t: "**Budgets and forecasts**, cash flow projections, monthly management accounts, the **order book**, results by **business line or region**, and a new subsidiary's own full-year figures." },
        { h: "About the market", t: "**Industry averages**, rivals' results, the share price, interest and exchange rates, and planned changes in regulation or tax all set the figures in context." },
        { h: "Not-for-profit bodies", t: "Success is measured by the aims met, not profit: **people helped, cost per service delivered, outcomes achieved**, alongside how money is raised and spent." },
        { h: "Pick for the purpose", t: "Ask for the information that would **confirm or rule out** the cause you suspect, or that the user's decision turns on: a lender wants forecasts; an acquirer wants contracts and asset condition." }
      ],
      visual: {
        kind: "compare", title: "What explains the numbers",
        cols: ["Example", "Explains"],
        rows: [
          { h: "Volumes", cells: ["Units sold, customers, passengers", "Revenue: price or volume?"] },
          { h: "Quality", cells: ["Complaints, returns, satisfaction", "Future sales and costs"] },
          { h: "People", cells: ["Staff numbers and turnover", "Costs and capacity"] },
          { h: "Forward-looking", cells: ["Budgets, forecasts, order book", "Where results are heading"] },
          { h: "Breakdowns", cells: ["Results by line or region", "Which parts earn the profit"] },
          { h: "Market", cells: ["Sector averages, share price", "How it compares"] }
        ]
      },
      terms: [
        { t: "Non-financial information", d: "Measures not expressed in money, such as customer numbers, market share or staff turnover." },
        { t: "Order book", d: "The value of orders received from customers but not yet delivered." },
        { t: "Key performance indicator", d: "A measure an entity uses to track progress towards its aims." }
      ],
      example: {
        scenario: "Quarrie Hotels' revenue fell 8% though it kept the same 150 rooms. Its gross margin was unchanged. The directors blame lower prices.",
        steps: [
          "Revenue = rooms sold x average price, so ask for room occupancy and average room rate for both years.",
          "If occupancy fell and the rate held, the problem is demand, not price.",
          "Ask for guest satisfaction scores and online ratings to see if quality has slipped.",
          "Ask for local market data: did rival hotels' occupancy also fall?"
        ],
        answer: "Occupancy, average rate, satisfaction scores and market data would test the directors' claim; the statements alone cannot."
      },
      traps: [
        { wrong: "Other information means more financial statements.", right: "It includes non-financial measures, forecasts and market data." },
        { wrong: "Non-financial measures are audited like the statements.", right: "They usually are not, so check where they come from." },
        { wrong: "A charity is judged on its surplus.", right: "Judge it on how well it meets its aims for the money spent." }
      ],
      check: { q: "Which is a non-financial measure for an airline?", options: ["Revenue per passenger", "Percentage of seats filled", "Fuel cost per flight"], answer: 1, why: "Seats filled is a volume measure, not money; the other two are amounts of money." }
    }
  },
  questions: [
    // c2a: calculating ratios
    {
      id: "c2a-01", o: "c2a", type: "num", marks: 2, diff: 1,
      stem: "Brannock Co's profit before financing and income taxes for the year was $3,240,000. Capital employed is equity plus non-current liabilities. What is Brannock's return on capital employed? Give your answer as a percentage to one decimal place.",
      table: { caption: "Brannock Co: statement of financial position extract at the year end", head: ["Item", "$'000"], rows: [["Equity", "15,600"], ["8% loan notes (repayable in 20X9)", "4,400"], ["Current liabilities", "2,900"]] },
      answer: { value: 16.2, dp: 1, unit: "%" },
      steps: [
        "Capital employed = 15,600 + 4,400 = $20,000,000 (current liabilities are left out).",
        "ROCE = 3,240 ÷ 20,000 x 100 = 16.2%."
      ],
      why: "ROCE compares profit before financing and income taxes with the long-term capital, equity plus non-current liabilities, that earned it.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-02", o: "c2a", type: "mc", marks: 2, diff: 1,
      stem: "Cardew Co has revenue of $48m, operating profit of $6m and capital employed of $32m. What is its net asset turnover?",
      options: ["0.67 times", "1.50 times", "8.00 times", "5.33 times"],
      answer: 1,
      wrong: { 0: "This divides capital employed by revenue: 32 ÷ 48, the wrong way up.", 2: "This divides revenue by operating profit: 48 ÷ 6.", 3: "This divides capital employed by operating profit: 32 ÷ 6." },
      why: "Net asset turnover = revenue ÷ capital employed = 48 ÷ 32 = 1.50 times: each $1 of capital produced $1.50 of sales.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-03", o: "c2a", type: "num", marks: 2, diff: 2,
      stem: "Dunmore Co has no investing income. Its operating profit margin for the year was 12.5% and its net asset turnover was 1.6 times, both based on the same capital employed. What was its return on capital employed? Give your answer as a percentage to one decimal place.",
      answer: { value: 20, dp: 1, unit: "%" },
      steps: [
        "ROCE = operating profit margin x net asset turnover.",
        "ROCE = 12.5% x 1.6 = 20.0%."
      ],
      why: "Profit ÷ capital employed = (profit ÷ revenue) x (revenue ÷ capital employed), so ROCE is the margin times the turnover.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-04", o: "c2a", type: "num", marks: 2, diff: 1,
      stem: "What is Esher Co's current ratio at the year end? Give your answer to two decimal places (as x:1).",
      table: { caption: "Esher Co: extract at the year end", head: ["Item", "$'000"], rows: [["Inventory", "1,840"], ["Trade receivables", "2,310"], ["Cash", "450"], ["Trade payables", "2,060"], ["Current tax payable", "340"], ["Loan notes (repayable in 6 years)", "3,000"]] },
      answer: { value: 1.92, dp: 2, unit: ":1" },
      steps: [
        "Current assets = 1,840 + 2,310 + 450 = 4,600.",
        "Current liabilities = 2,060 + 340 = 2,400 (the loan notes are non-current).",
        "Current ratio = 4,600 ÷ 2,400 = 1.92:1."
      ],
      why: "The current ratio divides current assets by current liabilities; debt due after more than a year is not a current liability.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-05", o: "c2a", type: "mc", marks: 2, diff: 1,
      stem: "Fernlea Co has inventory of $3,200,000, trade receivables of $2,720,000, cash of $280,000 and current liabilities of $4,000,000. What is its quick ratio?",
      options: ["1.55:1", "0.68:1", "0.80:1", "0.75:1"],
      answer: 3,
      wrong: { 0: "This is the current ratio: inventory has been left in.", 1: "This leaves out cash as well as inventory: 2,720 ÷ 4,000.", 2: "This divides inventory by current liabilities: 3,200 ÷ 4,000." },
      why: "Quick ratio = (current assets − inventory) ÷ current liabilities = (2,720 + 280) ÷ 4,000 = 0.75:1.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-06", o: "c2a", type: "num", marks: 2, diff: 1,
      stem: "Garroway Co holds closing inventory of $2,920,000. Its revenue for the year was $31,000,000 and its cost of sales $21,900,000. What is its inventory holding period, using closing inventory and a 365-day year? Give your answer to the nearest day.",
      answer: { value: 49, dp: 0, unit: "days" },
      steps: [
        "Inventory holding period = inventory ÷ cost of sales x 365.",
        "= 2,920 ÷ 21,900 x 365 = 48.7, so 49 days."
      ],
      why: "Inventory is carried at cost, so it is compared with cost of sales, not revenue.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-07", o: "c2a", type: "mc", marks: 2, diff: 2,
      stem: "All of Hepworth Co's sales are on credit. Using closing balances and a 365-day year, what is its receivables collection period?",
      table: { caption: "Hepworth Co: extracts for the year", head: ["Item", "$'000"], rows: [["Revenue", "36,000"], ["Cost of sales", "25,000"], ["Trade receivables", "5,400"], ["Trade payables", "3,650"]] },
      options: ["79 days", "53 days", "55 days", "37 days"],
      answer: 2,
      wrong: { 0: "This divides receivables by cost of sales: 5,400 ÷ 25,000 x 365. Receivables are at selling price.", 1: "This is the payables payment period: 3,650 ÷ 25,000 x 365.", 3: "This divides trade payables by revenue: 3,650 ÷ 36,000 x 365." },
      why: "Receivables collection period = trade receivables ÷ credit sales x 365 = 5,400 ÷ 36,000 x 365 = 54.75, so 55 days.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-08", o: "c2a", type: "num", marks: 2, diff: 1,
      stem: "Ilford Co's trade payables at the year end are $4,100,000 and its cost of sales for the year was $29,200,000. Its purchases are not given. What is its payables payment period, using a 365-day year? Give your answer to the nearest day.",
      answer: { value: 51, dp: 0, unit: "days" },
      steps: [
        "With purchases not given, use cost of sales.",
        "Payables payment period = 4,100 ÷ 29,200 x 365 = 51.25, so 51 days."
      ],
      why: "Payables are owed for goods bought at cost, so they are compared with purchases, or cost of sales when purchases are not known.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-09", o: "c2a", type: "mc", marks: 2, diff: 2,
      stem: "Using debt ÷ (debt + equity), where debt is all interest-bearing borrowing, what is Jessop Co's gearing?",
      table: { caption: "Jessop Co: extract at the year end", head: ["Item", "$'000"], rows: [["Ordinary share capital", "5,000"], ["Retained earnings", "9,500"], ["Revaluation surplus", "1,500"], ["6% loan notes", "6,000"], ["Lease liabilities (non-current)", "2,000"], ["Trade payables", "2,700"]] },
      options: ["50.0%", "27.3%", "33.3%", "37.5%"],
      answer: 2,
      wrong: { 0: "This is debt ÷ equity: 8,000 ÷ 16,000, not the formula asked for.", 1: "This leaves out the lease liabilities, which are interest-bearing debt: 6,000 ÷ 22,000.", 3: "This uses the loan notes only and divides by equity: 6,000 ÷ 16,000." },
      why: "Equity = 5,000 + 9,500 + 1,500 = 16,000; debt = 6,000 + 2,000 = 8,000. Gearing = 8,000 ÷ 24,000 x 100 = 33.3%.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-10", o: "c2a", type: "num", marks: 2, diff: 1,
      stem: "Kilbride Co reports operating profit of $4,500,000, finance costs of $600,000 and income tax of $1,100,000. What is its interest cover? Give your answer to one decimal place (in times).",
      answer: { value: 7.5, dp: 1, unit: "times" },
      steps: [
        "Interest cover = operating profit ÷ finance costs.",
        "= 4,500 ÷ 600 = 7.5 times (tax is not part of the calculation)."
      ],
      why: "Interest cover shows how many times the profit available before interest covers the finance costs.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-11", o: "c2a", type: "match", marks: 2, diff: 1,
      stem: "Which aspect of a business does each ratio mainly measure?",
      rows: ["Interest cover", "Receivables collection period", "Return on capital employed", "Quick ratio"],
      cols: ["Profitability", "Liquidity", "Efficiency", "Long-term solvency"],
      answer: [3, 2, 0, 1],
      why: "Interest cover tests the safety of debt (long-term solvency); receivables days test how efficiently working capital is managed; ROCE tests profitability; the quick ratio tests liquidity.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-12", o: "c2a", type: "mr", marks: 2, diff: 1,
      stem: "Capital employed is taken as equity plus non-current liabilities. Which TWO of the following are part of capital employed?",
      options: ["Revaluation surplus", "Bank overdraft", "Loan notes repayable in five years", "Trade payables", "Current tax payable"],
      answer: [0, 2],
      wrong: { 1: "An overdraft is repayable on demand, so it is a current liability.", 3: "Trade payables are current liabilities.", 4: "Tax due within a year is a current liability." },
      why: "A revaluation surplus is a reserve within equity, and loan notes due in five years are non-current liabilities: both are long-term capital.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-13", o: "c2a", type: "mc", marks: 2, diff: 1,
      stem: "The price/earnings ratio is calculated as ________. Which words correctly complete this sentence?",
      options: ["earnings per share ÷ share price", "dividend per share ÷ share price", "share price ÷ earnings per share", "profit for the year ÷ shares in issue"],
      answer: 2,
      wrong: { 0: "This is the earnings yield, the P/E ratio turned upside down.", 1: "This is the dividend yield.", 3: "This is (basic) earnings per share." },
      why: "The P/E ratio is the share price divided by earnings per share: how many dollars the market pays for each $1 of earnings.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-14", o: "c2a", type: "num", marks: 2, diff: 2,
      stem: "Lambert Co's profit for the year attributable to ordinary shareholders was $6,300,000, and it had 18,000,000 ordinary shares in issue all year. Its share price at the year end was $4.20. What is its price/earnings ratio? Give your answer to one decimal place.",
      answer: { value: 12, dp: 1, unit: "times" },
      steps: [
        "Earnings per share = 6,300,000 ÷ 18,000,000 = $0.35.",
        "P/E ratio = 4.20 ÷ 0.35 = 12.0."
      ],
      why: "The P/E ratio divides the share price by earnings per share.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-15", o: "c2a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. (1) For a company with no investing income, operating profit margin multiplied by net asset turnover gives return on capital employed. (2) For the same company, gearing measured as debt ÷ (debt + equity) is higher than gearing measured as debt ÷ equity. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: adding equity to the denominator makes it bigger, so debt ÷ (debt + equity) is the lower figure. Statement 1 is right.", 2: "Statement 2 is wrong: debt ÷ (debt + equity) is always below debt ÷ equity when both are positive.", 3: "Statement 1 is right: (profit ÷ revenue) x (revenue ÷ capital employed) = profit ÷ capital employed." },
      why: "Margin x turnover cancels revenue, leaving profit ÷ capital employed. With debt of 40 and equity of 60, debt ÷ equity is 66.7% but debt ÷ (debt + equity) only 40%: the second measure is always the lower.",
      rev: ['solve', 'fact']
    },
    // c2b: interpreting ratios
    {
      id: "c2b-01", o: "c2b", type: "mc", marks: 2, diff: 2,
      stem: "Melling Co's gross profit margin rose from 31% to 34%, but its operating profit margin fell from 12% to 10%. Which of the following best explains both movements?",
      options: ["A sharp rise in the cost of raw materials bought in the year", "Higher selling prices with a costly new marketing campaign", "A fall in the prices charged by suppliers", "Higher interest charged on a new bank loan"],
      answer: 1,
      wrong: { 0: "Dearer materials raise cost of sales and lower the gross margin, which rose.", 2: "Cheaper supplies would lift both margins unless other costs rose, which this option does not explain.", 3: "Interest is charged after operating profit, so it cannot change the operating margin." },
      why: "Higher prices widen gross profit per $1 of sales, while a marketing campaign is an operating expense charged below gross profit, which can push the operating margin down.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-02", o: "c2b", type: "mc", marks: 2, diff: 2,
      stem: "Navarre Co's inventory holding period rose from 45 days to 70 days. Which of the following would NOT explain this rise?",
      options: ["A build-up of goods for a new shop opening just after the year end", "Slow-moving product lines kept in the warehouse", "A switch to daily just-in-time deliveries from suppliers", "Lower sales volumes while purchases continued as before"],
      answer: 2,
      wrong: { 0: "Extra goods bought ahead of an opening raise year-end inventory, so this would explain the rise.", 1: "Slow-moving lines stay in inventory longer, so this would explain the rise.", 3: "If sales fall but buying does not, inventory piles up, so this would explain the rise." },
      why: "Just-in-time deliveries mean goods arrive only as they are needed, so inventory and the holding period would fall, not rise.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-03", o: "c2b", type: "match", marks: 2, diff: 2,
      stem: "Ottery Group bought 100% of a subsidiary halfway through the year. Are these statements about the consolidated figures for the year true or false?",
      rows: [
        "The subsidiary's revenue is included only from the date of acquisition.",
        "The subsidiary's assets are included in full in the consolidated statement of financial position.",
        "The subsidiary's profit for the whole year is included in consolidated profit.",
        "ROCE on closing capital employed tends to look lower than in a full year of ownership."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "Income and expenses are consolidated from the date control passes, so only six months' profit is included, while the closing statement includes all the subsidiary's net assets and goodwill: ROCE is depressed.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-04", o: "c2b", type: "mc", marks: 2, diff: 2,
      stem: "Pelham Co's ROCE is 14%, against an industry average of 20%. Its operating profit margin is 10%, the same as the industry average; neither Pelham nor the companies in the average have any investing income. What can be concluded?",
      options: ["Its gross profit margin is below the industry's", "It is more highly geared than the industry", "Its operating costs are higher than the industry's", "Its net asset turnover is below the industry's"],
      answer: 3,
      wrong: { 0: "The gross margin is not given, and with the same operating margin there is no sign it differs.", 1: "Gearing does not enter ROCE, which uses profit before interest and all long-term capital.", 2: "Its operating margin equals the industry's, so its costs per $1 of sales are no higher." },
      why: "ROCE = margin x turnover. With equal margins, Pelham's turnover is 1.4 times against the industry's 2.0: it makes less revenue from each $1 of capital.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-05", o: "c2b", type: "mc", marks: 2, diff: 1,
      stem: "Quinton Co's receivables collection period rose from 38 days to 62 days after it gave 90-day credit terms to a large new customer. What is the most likely consequence?",
      options: ["More cash tied up in receivables and more credit risk on one customer", "A rise in the gross profit margin on all its sales", "A fall in the company's revenue for the year", "A matching rise in its payables payment period"],
      answer: 0,
      wrong: { 1: "Credit terms do not change the profit made on each sale.", 2: "Winning a large customer would raise revenue, not lower it.", 3: "Payables days depend on how Quinton pays its suppliers, not how its customers pay." },
      why: "Longer credit means cash arrives later, so more working capital is needed, and a large balance owed by one customer concentrates the risk of an irrecoverable debt.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-06", o: "c2b", type: "mc", marks: 2, diff: 2,
      stem: "Redfern Co's current ratio is 3.1:1, while the industry average is 1.5:1. Its cash balance is high and it has no borrowings. Which is the most reasonable interpretation?",
      options: ["It is about to become insolvent", "Its suppliers are paid too slowly", "It may hold idle funds that earn little", "Its gross profit margin must be well above average"],
      answer: 2,
      wrong: { 0: "A high current ratio with plenty of cash points to the opposite of insolvency.", 1: "Paying suppliers slowly would raise current liabilities and lower the current ratio.", 3: "Liquidity says nothing directly about the margin earned on sales." },
      why: "Redfern can easily pay its short-term debts, but cash far beyond its needs earns little and could be invested in the business or returned to shareholders.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-07", o: "c2b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following would cause a company's gross profit margin to fall?",
      options: ["Higher delivery costs charged to distribution costs", "Discounts on selling prices to win market share", "A rise in interest rates on the overdraft", "An increase in import duty on goods bought for resale", "Higher salaries for the directors"],
      answer: [1, 3],
      wrong: { 0: "Distribution costs are charged below gross profit, so they affect the operating margin only.", 2: "Interest is a finance cost, charged after operating profit.", 4: "Directors' salaries are administrative expenses, below gross profit." },
      why: "Gross margin falls when selling prices fall or cost of sales rises: price discounts do the first, and import duty is part of the cost of the goods sold.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-08", o: "c2b", type: "num", marks: 2, diff: 1,
      stem: "Sandon Co's revenue rose from $24.0m last year to $28.2m this year. By what percentage did its revenue grow? Give your answer to one decimal place.",
      answer: { value: 17.5, dp: 1, unit: "%" },
      steps: [
        "Increase = 28.2 − 24.0 = $4.2m.",
        "Growth = 4.2 ÷ 24.0 x 100 = 17.5%."
      ],
      why: "Growth is the increase divided by last year's figure, the base it grew from.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-09", o: "c2b", type: "mc", marks: 2, diff: 2,
      stem: "Tarleton Co issued $10m of 7% loan notes two months before its year end to pay for a new factory. Its gearing rose from 20% to 45%. Interest cover for the year fell only slightly. What should a lender expect next year, if operating profit is unchanged?",
      options: ["Interest cover rises, as the factory adds profit at once", "Interest cover stays the same, as the loan is already in the figures", "Gearing returns to 20%, as the loan is spent on the factory", "Interest cover falls, as a full year's interest on the notes is charged"],
      answer: 3,
      wrong: { 0: "The question assumes operating profit is unchanged, so only the interest changes.", 1: "Only two months of interest were charged this year, so the full charge is not yet in the figures.", 2: "Spending the loan on a factory does not repay it; the debt stays." },
      why: "This year bears two months' interest ($117,000); next year bears twelve ($700,000). With the same profit, interest cover must fall.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-10", o: "c2b", type: "mc", marks: 2, diff: 2,
      stem: "When a group buys a subsidiary shortly before its year end, its net asset turnover for that year is likely to be ________. Which words correctly complete this sentence?",
      options: ["higher, as a full year of the subsidiary's revenue is consolidated", "unchanged, as revenue and assets are consolidated from the same date", "higher, as the goodwill is left out of net assets", "lower, as all its net assets but little of its revenue are included"],
      answer: 3,
      wrong: { 0: "Revenue is consolidated only from the acquisition date, not for a full year.", 1: "Assets are in the closing statement in full; revenue covers only the weeks since acquisition.", 2: "Goodwill is an asset of the group and is part of net assets." },
      why: "The closing statement of financial position includes the subsidiary's net assets and goodwill, but only a few weeks of its revenue, so revenue ÷ capital employed falls.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-11", o: "c2b", type: "match", marks: 2, diff: 1,
      stem: "Which ratio does each event most directly change?",
      rows: ["A bank loan repaid out of surplus cash", "Bulk buying of raw materials at the year end", "Selling prices raised by 5% with costs unchanged", "Customers given 60 days to pay instead of 30"],
      cols: ["Gross profit margin", "Receivables collection period", "Gearing", "Inventory holding period"],
      answer: [2, 3, 0, 1],
      why: "Repaying debt cuts gearing; extra year-end materials lengthen the inventory period; higher prices with the same costs widen the gross margin; longer credit lengthens the receivables period.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-12", o: "c2b", type: "mc", marks: 2, diff: 2,
      stem: "Ulverston Co sells mainly premium furniture. Its gross profit margin is 42%, against an industry average of 30% for furniture retailers of all kinds. Which is the most reasonable conclusion?",
      options: ["Ulverston must control its costs better than its rivals", "Its premium mix may earn more per sale than the average", "Ulverston must be overstating its closing inventory", "The industry average has been worked out wrongly"],
      answer: 1,
      wrong: { 0: "A higher margin may come from higher prices, not lower costs; the data cannot show which.", 2: "Overstated inventory would raise the margin, but nothing suggests it; there is a simpler explanation.", 3: "An average across all kinds of retailer naturally differs from a specialist's figure." },
      why: "An industry average mixes businesses with different product mixes. Premium goods usually carry higher margins, so the gap need not mean better cost control.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-13", o: "c2b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about a group that bought a subsidiary during the year. (1) Comparing this year's group revenue with last year's overstates the growth of the original business. (2) Leaving out the subsidiary's post-acquisition revenue gives a better like-for-like comparison. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also right: removing the new revenue compares the same business in both years.", 1: "Statement 1 is also right: the subsidiary's revenue was not in last year's figures.", 3: "Both statements are right." },
      why: "Last year's figures had no subsidiary, so its revenue inflates the apparent growth; removing it compares like with like.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-14", o: "c2b", type: "mc", marks: 2, diff: 3,
      stem: "Vantage Group's operating profit was $9.0m last year and $11.7m this year. This year's figure includes $2.1m of operating profit earned by a subsidiary since it was bought during the year, and is after charging $0.4m of one-off legal costs of buying it. What was the growth in the operating profit of the original business, before the one-off costs?",
      options: ["30.0%", "6.7%", "2.2%", "11.1%"],
      answer: 3,
      wrong: { 0: "This is total growth: 11.7 ÷ 9.0, including the new subsidiary.", 1: "This removes the subsidiary but leaves the one-off costs charged: 9.6 ÷ 9.0.", 2: "This deducts the one-off costs a second time: (11.7 − 2.1 − 0.4) ÷ 9.0." },
      why: "Original business = 11.7 − 2.1 + 0.4 = $10.0m: the subsidiary's profit is taken out and the one-off costs, already deducted, are added back. Growth = (10.0 − 9.0) ÷ 9.0 x 100 = 11.1%.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-15", o: "c2b", type: "mc", marks: 2, diff: 2,
      stem: "Wardle Co's payables payment period rose from 35 days to 68 days, and its overdraft has reached its limit. Its suppliers' terms have not changed. What is the most likely interpretation?",
      options: ["It is delaying payments as it is short of cash", "It is buying more goods for cash than before", "It has won longer credit terms from its suppliers", "It has repaid its suppliers early to earn discounts"],
      answer: 0,
      wrong: { 2: "The terms have not changed, so the longer period is not agreed credit.", 1: "Buying for cash would lower trade payables and shorten the period.", 3: "Early payment would shorten the payables period, not lengthen it." },
      why: "With terms unchanged and the overdraft full, the business is paying late to hold on to cash, which risks supplier goodwill and supplies.",
      rev: ['solve', 'fact']
    },
    // c2c: judging performance and position, advising a user
    {
      id: "c2c-01", o: "c2c", type: "match", marks: 2, diff: 1,
      stem: "Which information would each user look at first?",
      rows: ["A shareholder deciding whether to buy more shares", "A bank asked for a five-year loan", "A supplier asked to give 60 days' credit"],
      cols: ["Gearing and interest cover", "Quick ratio and payables payment period", "ROCE, EPS and dividends"],
      answer: [2, 0, 1],
      why: "An investor wants return and growth; a lender wants to know that interest and repayment are safe; a supplier wants to know it will be paid on time.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-02", o: "c2c", type: "mc", marks: 2, diff: 2,
      stem: "Yelland Co's operating profit rose by 25%, but its net cash from operating activities fell by 40%. Which is the most likely cause?",
      options: ["A higher depreciation charge on new machinery", "A large rise in inventory and trade receivables", "A profit made on the sale of an old warehouse building", "A fall in the rate of income tax"],
      answer: 1,
      wrong: { 0: "Depreciation is not a cash flow; it is added back and does not reduce operating cash.", 2: "A disposal profit is removed from operating activities and its proceeds go under investing; it does not cut operating cash.", 3: "Lower tax would mean less tax paid, raising operating cash, not lowering it." },
      why: "When inventory and receivables grow, profit is earned but the cash is tied up in working capital, so operating cash falls while profit rises.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-03", o: "c2c", type: "num", marks: 2, diff: 2,
      stem: "Zennor Co has no investing income. Its operating profit of $5,200,000 includes a profit of $800,000 on the sale of its old head office. Capital employed at the year end is $27,500,000. What is its underlying ROCE, leaving out the one-off gain? Give your answer as a percentage to one decimal place.",
      answer: { value: 16, dp: 1, unit: "%" },
      steps: [
        "Underlying operating profit = 5,200 − 800 = $4,400,000.",
        "Underlying ROCE = 4,400 ÷ 27,500 x 100 = 16.0%."
      ],
      why: "A profit on selling a building will not recur, so it is removed to show the return the trading business earns. Reported ROCE would be 18.9%.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-04", o: "c2c", type: "mc", marks: 2, diff: 2,
      stem: "The extract below is from Abbotsley Co's statement of cash flows for the year. How were its new non-current assets mainly paid for?",
      table: { caption: "Abbotsley Co: statement of cash flows extract", head: ["Item", "$'000"], rows: [["Net cash from operating activities", "4,200"], ["Purchase of property, plant and equipment", "(9,800)"], ["Proceeds from issue of loan notes", "7,000"], ["Dividends paid", "(1,500)"], ["Net decrease in cash and cash equivalents", "(100)"]] },
      options: ["Mainly by borrowing", "Mainly from operating cash", "Mainly by a share issue", "Mainly by running down cash"],
      answer: 0,
      wrong: { 1: "Operating cash of $4.2m, less $1.5m of dividends, paid for well under half of the $9.8m.", 2: "No shares were issued in the year.", 3: "Cash fell by only $0.1m." },
      why: "Of $9.8m spent, $7.0m came from new loan notes; the operating cash left after dividends ($2.7m) covered the rest, so the assets were mainly financed by debt.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-05", o: "c2c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are signs that a company may be overtrading?",
      options: ["Interest cover up from 4 times to 9 times", "Revenue up 60%, with cash turning into an overdraft", "Inventory holding period down from 60 to 40 days", "Payables payment period up from 45 to 90 days", "A share issue that raised more than the year's capital spending"],
      answer: [1, 3],
      wrong: { 0: "Rising interest cover shows debt becoming safer, not strain.", 2: "A shorter inventory period frees cash rather than tying it up.", 4: "Raising ample long-term finance is the cure for overtrading, not a sign of it." },
      why: "Overtrading is growth faster than the working capital can support: sales jump, cash runs out and the business pays its suppliers late to survive.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-06", o: "c2c", type: "mc", marks: 2, diff: 1,
      stem: "A supplier is deciding whether to give Bexley Co 60 days' credit on a large order. Which information is most useful to the supplier?",
      options: ["Bexley's price/earnings ratio and its dividend yield", "Bexley's quick ratio and how long it takes to pay suppliers", "Bexley's return on capital employed over five years", "Bexley's earnings per share growth over the last year"],
      answer: 1,
      wrong: { 0: "Market ratios matter to shareholders, not to a creditor waiting to be paid.", 2: "Long-run returns say little about whether cash is there to pay within 60 days.", 3: "EPS growth shows earnings for shareholders, not the cash to pay creditors." },
      why: "A supplier's question is whether it will be paid, and soon: liquid assets against short-term debts, and the record of paying others, answer it.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-07", o: "c2c", type: "num", marks: 2, diff: 3,
      stem: "Calloway Co issued $8,000,000 of 6% loan notes on 1 October; its year ends on 31 December. Finance costs for the year were $320,000, including the interest on the new notes. Operating profit was $3,600,000. If operating profit is unchanged next year and no other debt changes, what will interest cover be? Give your answer to one decimal place (in times).",
      answer: { value: 5.3, dp: 1, unit: "times" },
      steps: [
        "Interest on the new notes this year = 8,000 x 6% x 3/12 = $120,000.",
        "Other finance costs = 320 − 120 = $200,000.",
        "Next year's finance costs = 200 + 8,000 x 6% = 200 + 480 = $680,000.",
        "Interest cover = 3,600 ÷ 680 = 5.29, so 5.3 times."
      ],
      why: "This year bears only three months' interest on the new notes; a full year's charge lowers cover from 11.25 to 5.3 times.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-08", o: "c2c", type: "mc", marks: 2, diff: 3,
      stem: "Dorrington Co's loan agreement requires gearing, measured as debt ÷ equity, not to rise above 60%. It has debt of $9,000,000 and equity of $16,000,000. It plans to borrow a further $1,500,000 to buy machinery. Would the new loan breach the agreement?",
      options: ["No: gearing would be 39.6%", "No: gearing would be exactly 60.0%", "Yes: gearing would be 65.6%", "No: gearing would be 56.3%"],
      answer: 2,
      wrong: { 0: "This uses debt ÷ (debt + equity), not the measure the agreement sets: 10,500 ÷ 26,500.", 1: "This adds the loan to equity as well as debt: 10,500 ÷ 17,500. Borrowing does not raise equity.", 3: "This is gearing before the new loan: 9,000 ÷ 16,000." },
      why: "After the loan, debt = 9,000 + 1,500 = $10,500,000; gearing = 10,500 ÷ 16,000 x 100 = 65.6%, above the 60% limit.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-09", o: "c2c", type: "mc", marks: 2, diff: 2,
      stem: "Over several years, Ellwood Co's net cash from operating activities has been below its spending on new assets, with the gap filled by new loans each year. This shows that the company is ________. Which words correctly complete this sentence?",
      options: ["generating more cash from trading than it needs", "lowering its gearing a little more each year", "certain to become insolvent within a year", "relying on borrowing to fund its growth, raising its risk"],
      answer: 3,
      wrong: { 0: "Its trading cash has not covered its investment, so it needs more than it generates.", 1: "Each new loan raises debt, so gearing rises unless equity grows faster.", 2: "Borrowing to grow raises risk but does not make failure certain; the assets may earn well." },
      why: "Investment beyond operating cash has been paid for with debt, so debt, interest and gearing keep rising: sustainable only if the new assets soon earn enough.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-10", o: "c2c", type: "mc", marks: 2, diff: 2,
      stem: "A bank is choosing which of two companies to lend to for ten years. Which would a cautious lender prefer, and why?",
      table: { caption: "Ratios for the latest year", head: ["Ratio", "Alder Co", "Birch Co"], rows: [["Return on capital employed", "18%", "15%"], ["Gearing (debt ÷ equity)", "60%", "15%"], ["Interest cover", "2.5 times", "12.0 times"]] },
      options: ["Alder: its higher ROCE makes interest easier to pay", "Alder: lenders gain most from businesses already in debt", "Birch: its lower ROCE means it will spend less of the loan", "Birch: its low gearing and high cover give a safety margin"],
      answer: 3,
      wrong: { 0: "Alder's interest cover of 2.5 times shows its higher return is largely used up by its existing interest.", 1: "Existing debt ranks alongside or ahead of a new lender and raises the risk of default.", 2: "ROCE does not show how a borrower will spend a loan." },
      why: "Birch's profit covers its interest 12 times and its debt is small beside its equity, so a fall in profit is unlikely to stop it paying the bank.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-11", o: "c2c", type: "num", marks: 2, diff: 2,
      stem: "Felsham Co has current assets of $6,000,000 and current liabilities of $4,000,000. Just before the year end it pays $1,000,000 of trade payables out of cash. What is its current ratio after the payment? Give your answer to two decimal places (as x:1).",
      answer: { value: 1.67, dp: 2, unit: ":1" },
      steps: [
        "Current assets = 6,000 − 1,000 = $5,000,000.",
        "Current liabilities = 4,000 − 1,000 = $3,000,000.",
        "Current ratio = 5,000 ÷ 3,000 = 1.67:1 (up from 1.50:1)."
      ],
      why: "When a ratio is above 1, paying a current liability from cash cuts both sides by the same amount and raises the ratio: one way year-end figures can be dressed up.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-12", o: "c2c", type: "mc", marks: 2, diff: 1,
      stem: "Which item should be taken out of operating profit to judge the underlying trend in a manufacturer's performance?",
      options: ["Depreciation of production machinery", "A profit on the sale of a factory", "Wages of production staff", "Cost of raw materials used"],
      answer: 1,
      wrong: { 0: "Depreciation is a normal, recurring cost of using the machines.", 2: "Production wages recur every year as part of trading.", 3: "Materials are the main recurring cost of making the goods." },
      why: "Selling a factory is a one-off event, not ordinary trading, so its profit is removed to compare the trading result between years.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-13", o: "c2c", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about using a statement of cash flows to judge a business true or false?",
      rows: [
        "An increase in cash in the year always means trading performance improved.",
        "It shows whether profits are being turned into cash.",
        "Capital spending well above depreciation suggests the asset base is growing or being renewed.",
        "Paying dividends above net cash from operating activities cannot go on for long without new finance."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 0],
      why: "Cash can rise because of a loan or a share issue while trading gets worse. The other three statements are uses of the cash flow statement in judging quality of profit, investment and how dividends are funded.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-14", o: "c2c", type: "mc", marks: 2, diff: 2,
      stem: "Garnet Co's profit before tax was $6,400,000 and its profit for the year $4,800,000. It has 8,000,000 ordinary shares and paid dividends of $1,600,000. What is its dividend cover?",
      options: ["4.0 times", "2.0 times", "0.33 times", "3.0 times"],
      answer: 3,
      wrong: { 0: "This uses profit before tax; dividends are paid out of profit after tax.", 1: "This uses the profit kept after dividends: (4,800 − 1,600) ÷ 1,600.", 2: "This divides dividends by profit, the payout ratio, turned the wrong way up." },
      why: "EPS = 4,800 ÷ 8,000 = $0.60; dividend per share = 1,600 ÷ 8,000 = $0.20. Dividend cover = 0.60 ÷ 0.20 = 3.0 times.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-15", o: "c2c", type: "mc", marks: 2, diff: 3,
      stem: "Halcombe Co spent heavily on a new production line, paid for by a loan taken out in the last month of the year. Its ROCE fell from 18% to 12%. A shareholder asks whether the investment has failed. What is the best advice?",
      options: ["Yes: a lower ROCE shows the new line earns less than the old", "Not yet: the new line is in capital employed but earned for a month", "No: ROCE always falls after a loan, so it can be ignored", "Yes: the loan's interest has cut the profit used in ROCE"],
      answer: 1,
      wrong: { 0: "One month's output cannot show what the line earns over a full year.", 2: "A loan raises capital employed, but ROCE still matters once the assets earn a full year.", 3: "ROCE uses profit before interest, so the loan's interest does not reduce it." },
      why: "The new assets are in closing capital employed in full but have earned for only one month, so this year's ROCE understates their return; next year's figures will test the investment.",
      rev: ['solve', 'fact']
    },
    // c2d: current values against historical cost
    {
      id: "c2d-01", o: "c2d", type: "mc", marks: 2, diff: 1,
      stem: "When prices have been rising for several years, a company that carries its assets at historical cost will tend to show a ROCE that is ________. Which words correctly complete this sentence?",
      options: ["overstated, as old assets are carried at low amounts", "understated, as depreciation is charged on old prices", "unaffected, as ROCE uses profit before interest", "understated, as revenue is earned at current prices"],
      answer: 0,
      wrong: { 1: "Depreciation on old, lower prices is smaller, which raises profit and ROCE.", 2: "Asset values and depreciation both feed into ROCE, whatever the interest.", 3: "Current-price revenue against old-price costs raises profit, so ROCE is overstated." },
      why: "Low carrying amounts shrink capital employed, and low depreciation inflates profit: both push historical cost ROCE above its current value equivalent.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-02", o: "c2d", type: "num", marks: 2, diff: 3,
      stem: "Ingleby Co's profit before financing and income taxes at historical cost was $2,400,000 and its capital employed $18,000,000. Had it revalued its property upward by $6,000,000 at the start of the year, depreciation for the year would have been $150,000 higher. What would its ROCE have been after the revaluation? Take capital employed as the historical figure plus the revaluation surplus, less the extra depreciation. Give your answer as a percentage to one decimal place.",
      answer: { value: 9.4, dp: 1, unit: "%" },
      steps: [
        "Profit before financing and income taxes = 2,400 − 150 = $2,250,000.",
        "Capital employed = 18,000 + 6,000 − 150 = $23,850,000 (the surplus less the extra depreciation, which reduces retained earnings and the asset).",
        "ROCE = 2,250 ÷ 23,850 x 100 = 9.4%."
      ],
      why: "The revaluation adds the surplus to equity, while the extra depreciation lowers profit: ROCE falls from 13.3% to 9.4%.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-03", o: "c2d", type: "mc", marks: 2, diff: 1,
      stem: "Jarvis Co revalues its land upward by $5m at the year end. What is the effect on its gearing, measured as debt ÷ equity?",
      options: ["Gearing rises, as the land is worth more", "Gearing does not change, as no cash moves", "Gearing falls, as the surplus raises equity", "Gearing rises, as the surplus is a liability"],
      answer: 2,
      wrong: { 0: "A higher asset value does not add to debt.", 1: "No cash moves, but equity changes, and gearing compares debt with equity.", 3: "A revaluation surplus is a reserve within equity, not a liability." },
      why: "The surplus is credited to equity through other comprehensive income. Debt is unchanged and equity is bigger, so gearing falls.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-04", o: "c2d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following result from revaluing property, plant and equipment upward at the start of a year?",
      options: ["Cash increases", "Equity increases", "Operating profit increases", "The depreciation charge increases", "Net asset turnover increases"],
      answer: [1, 3],
      wrong: { 0: "A revaluation is a book entry; no cash is received.", 2: "Higher depreciation reduces operating profit.", 4: "Capital employed rises with revenue unchanged, so turnover falls." },
      why: "The surplus goes to equity (revaluation surplus), and depreciation is then charged on the higher carrying amount.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-05", o: "c2d", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is a current value measurement basis under the Conceptual Framework?",
      options: ["Historical cost", "Amortised cost", "Fair value", "Cost less accumulated depreciation"],
      answer: 2,
      wrong: { 0: "Historical cost uses the price at the original transaction date.", 1: "Amortised cost is a form of historical cost, used for some financial assets and liabilities.", 3: "This is historical cost after depreciation." },
      why: "The Conceptual Framework's current values are fair value, value in use (or fulfilment value for liabilities) and current cost; they use conditions at the measurement date.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-06", o: "c2d", type: "match", marks: 2, diff: 2,
      stem: "Match each description to its measurement basis.",
      rows: [
        "What it would cost now to obtain an equivalent asset, with transaction costs",
        "The price paid to obtain the asset, with transaction costs",
        "The price a seller would receive in an orderly sale at the measurement date",
        "The present value of the cash the entity expects from using the asset and selling it at the end"
      ],
      cols: ["Historical cost", "Fair value", "Value in use", "Current cost"],
      answer: [3, 0, 1, 2],
      why: "Current cost is today's cost of an equivalent asset; historical cost the price paid; fair value an exit price in an orderly market; value in use the entity's own expected cash flows, discounted.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-07", o: "c2d", type: "mc", marks: 2, diff: 2,
      stem: "Kendal Co's revenue for the year was $48,000,000. Its cost of sales at historical cost was $30,000,000, but replacing the goods sold would have cost $33,900,000 at the dates of sale. What is its gross profit margin if cost of sales is measured at replacement cost?",
      options: ["37.5%", "29.4%", "41.6%", "8.1%"],
      answer: 1,
      wrong: { 0: "This is the margin at historical cost: 18,000 ÷ 48,000.", 2: "This divides gross profit at replacement cost by replacement cost of sales: 14,100 ÷ 33,900.", 3: "This is the extra cost as a share of revenue: 3,900 ÷ 48,000." },
      why: "Gross profit at replacement cost = 48,000 − 33,900 = 14,100; margin = 14,100 ÷ 48,000 x 100 = 29.4%. Part of the historical margin is a gain from holding goods while prices rose.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-08", o: "c2d", type: "num", marks: 2, diff: 3,
      stem: "Lydford Co's capital employed is $12,000,000 at historical cost and its profit before financing and income taxes is $1,800,000. Its buildings, carried at $4,000,000, are worth $10,000,000; revaluing them at the start of the year would have added $150,000 to depreciation. Taking capital employed after the revaluation as $18,000,000, by how many percentage points would ROCE fall? Give your answer to one decimal place.",
      answer: { value: 5.8, dp: 1, unit: "points" },
      steps: [
        "ROCE at historical cost = 1,800 ÷ 12,000 x 100 = 15.0%.",
        "Profit after the extra depreciation = 1,800 − 150 = $1,650,000.",
        "ROCE after revaluation = 1,650 ÷ 18,000 x 100 = 9.17%.",
        "Fall = 15.0 − 9.17 = 5.8 percentage points."
      ],
      why: "Old buildings at low carrying amounts flatter historical cost ROCE; at current values both the profit and the capital base change.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-09", o: "c2d", type: "mc", marks: 2, diff: 2,
      stem: "Under the physical capital maintenance concept, a profit is earned only if ________. Which words correctly complete this sentence?",
      options: ["the money value of net assets rises over the period", "productive capacity at the end exceeds that at the start", "cash at the end of the period exceeds cash at the start", "revenue for the period is higher than in the prior period"],
      answer: 1,
      wrong: { 0: "This describes financial capital maintenance, measured in money.", 2: "Capital maintenance is about net assets or capacity, not the cash balance.", 3: "Revenue growth is not a test of whether capital has been maintained." },
      why: "Physical capital maintenance measures capital as the entity's operating capability, so profit arises only after enough is kept to replace that capacity at current prices.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-10", o: "c2d", type: "mc", marks: 2, diff: 2,
      stem: "Marlow Co and Nayland Co are identical except that Marlow revalues its property each year, which has risen in value, while Nayland uses the cost model. Which statement is correct?",
      options: ["Marlow shows the higher ROCE and the higher gearing", "Marlow shows the lower ROCE and the lower gearing", "Marlow shows the lower ROCE and the higher gearing", "Both show the same ratios, as the trading is the same"],
      answer: 1,
      wrong: { 0: "Revaluation raises capital employed and depreciation, so ROCE is lower, and bigger equity lowers gearing.", 2: "The surplus raises equity, so gearing is lower, not higher.", 3: "The same trading gives different ratios when the measurement bases differ." },
      why: "Marlow's surplus increases equity and capital employed, and its depreciation is higher, so its ROCE and gearing are both below Nayland's.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-11", o: "c2d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. (1) Current values make assets bought in different years more comparable with each other. (2) Current values are always easier to verify than historical cost. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: current values often need estimates, so they are harder to verify. Statement 1 is right.", 2: "Statement 2 is wrong: historical cost is backed by a transaction and is easier to verify.", 3: "Statement 1 is right: current values put all assets on today's prices." },
      why: "Measuring everything at today's prices removes the mix of old and new prices, but valuations involve judgement, while historical cost rests on an invoice.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-12", o: "c2d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are drawbacks of measuring property at current value instead of historical cost?",
      options: ["Values need estimates and can be subjective", "It makes asset figures less relevant to users", "Valuations must be bought each year or so", "IFRS does not allow property to be revalued", "It removes the need to depreciate buildings"],
      answer: [0, 2],
      wrong: { 1: "Current values are usually more relevant, not less.", 3: "IAS 16 allows a revaluation model for a whole class of assets.", 4: "Revalued buildings are still depreciated, on the revalued amount." },
      why: "Current values cost money to obtain and involve judgement, which makes them harder to verify, even though they are more up to date.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-13", o: "c2d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a reason why historical cost ROCE may mislead when comparing two companies in the same industry?",
      options: ["One company's assets are much older than the other's", "One revalues its property and the other does not", "Both bought all their assets in the same year", "Asset prices have risen sharply over many years"],
      answer: 2,
      wrong: { 0: "Older assets are carried at older, lower prices, so the company with them looks better.", 1: "Revaluing raises capital employed and depreciation, so the two are measured on different bases.", 3: "Rising prices widen the gap between old carrying amounts and current values." },
      why: "If both bought their assets at the same time, their historical costs reflect the same prices, so this does not distort the comparison.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-14", o: "c2d", type: "mc", marks: 2, diff: 1,
      stem: "Oakhurst Co revalues a building upward under IAS 16, and a surplus of $2,000,000 arises. Where is the surplus reported?",
      options: ["As income in profit or loss for the year", "As a non-current liability", "Directly in retained earnings", "In other comprehensive income, then the revaluation surplus"],
      answer: 3,
      wrong: { 0: "An upward revaluation (not reversing an earlier loss) is not profit; it is unrealised.", 1: "The surplus belongs to the owners, so it is equity, not a liability.", 2: "It is held in a revaluation surplus, moving to retained earnings only as it is realised." },
      why: "IAS 16 takes a revaluation gain to other comprehensive income and accumulates it in equity as the revaluation surplus.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-15", o: "c2d", type: "mc", marks: 2, diff: 2,
      stem: "Pendle Co reports a historical cost profit in a year of high inflation and plans to pay all of it as a dividend. Why might this be unwise?",
      options: ["Part of the profit is needed to replace assets at higher prices", "A historical cost profit is always smaller than the cash earned", "Inflation lowers the value of revenue already earned in the year", "Dividends may only be paid out of current value profits"],
      answer: 0,
      wrong: { 1: "Profit and cash differ for many reasons; historical cost profit is not always smaller.", 2: "Revenue is earned at the year's prices; it is the costs that are at older prices.", 3: "Dividends are paid out of distributable profits on the basis used in the statements." },
      why: "Costs charged at old prices overstate profit compared with the cost of replacing what was used; paying it all out could leave too little to keep operating capacity.",
      rev: ['solve', 'fact']
    },
    // c2e: other information
    {
      id: "c2e-01", o: "c2e", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are non-financial measures that would help judge a hotel group's performance?",
      options: ["Gross profit margin", "Room occupancy rate", "Interest cover", "Receivables collection period", "Guest satisfaction scores"],
      answer: [1, 4],
      wrong: { 0: "Gross margin is a financial ratio from the statements.", 2: "Interest cover is a financial ratio.", 3: "Receivables days are a financial ratio." },
      why: "Occupancy (rooms sold as a share of rooms available) and guest satisfaction are not measured in money, yet they drive the hotel's revenue.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-02", o: "c2e", type: "mc", marks: 2, diff: 1,
      stem: "Quenby Air's revenue fell by 12% in the year. Which information would best show why?",
      options: ["Passenger numbers and average fare per passenger", "The age of its aircraft at the year end", "The number of shareholders on its register", "The interest rate on its aircraft loans"],
      answer: 0,
      wrong: { 1: "Fleet age affects costs and reliability more than this year's revenue.", 2: "The number of shareholders has nothing to do with revenue.", 3: "Interest rates affect finance costs, not revenue." },
      why: "Revenue is passengers carried times average fare, so these two figures show whether demand or prices fell.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-03", o: "c2e", type: "match", marks: 2, diff: 1,
      stem: "Is each item financial or non-financial information?",
      rows: ["Staff turnover rate", "Value of the order book at the year end", "Average delivery time to customers", "Number of customer complaints"],
      cols: ["Financial", "Non-financial"],
      answer: [1, 0, 1, 1],
      why: "The order book is a money amount not yet in revenue, so it is financial information outside the statements; staff turnover, delivery times and complaints are not measured in money.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-04", o: "c2e", type: "mc", marks: 2, diff: 2,
      stem: "Ringmer Group bought a subsidiary eight months before its year end. To judge how well the subsidiary itself performs, which information would be most useful?",
      options: ["The group's consolidated statement of cash flows", "The subsidiary's own statements for a full year", "The parent's share price at the date of purchase", "The goodwill figure in the consolidated statements"],
      answer: 1,
      wrong: { 0: "The group statement mixes the subsidiary's cash flows with the parent's.", 2: "The share price shows market opinion of the parent, not the subsidiary's trading.", 3: "Goodwill shows what was paid over net assets, not how the subsidiary trades." },
      why: "The consolidated figures include only eight months of the subsidiary, added line by line to the parent's; its own full-year statements show its margins, trend and position on their own.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-05", o: "c2e", type: "mc", marks: 2, diff: 2,
      stem: "Sedgwick Co has three business lines, but its statements show one figure for revenue and one for profit. Which extra information would best show where its profit is earned?",
      options: ["Revenue and profit for each business line", "A forecast of next year's total revenue", "The average number of employees in the year", "The total value of its non-current assets"],
      answer: 0,
      wrong: { 1: "A total forecast still does not show which line earns the profit.", 2: "Staff numbers in total do not show where profit comes from.", 3: "Total assets cannot be traced to the lines from a single figure." },
      why: "A split of results by business line shows which lines are profitable and growing and which may be dragging the total down.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-06", o: "c2e", type: "mc", marks: 2, diff: 1,
      stem: "Before lending to Tavistock Co for five years, a bank would most want to see ________, in addition to the latest financial statements. Which words correctly complete this sentence?",
      options: ["the company's statements from ten years ago", "a list of the company's shareholders", "cash flow forecasts for the period of the loan", "the directors' plans for next year's dividend payments"],
      answer: 2,
      wrong: { 0: "Old statements say little about the ability to repay in the next five years.", 1: "Who owns the shares does not show whether the loan can be repaid.", 3: "Dividend plans matter less than the cash available for interest and repayment." },
      why: "A lender is paid from future cash, so forecasts covering the life of the loan show whether interest and repayments can be met.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-07", o: "c2e", type: "mr", marks: 2, diff: 2,
      stem: "Ufford Co is thinking of buying Vane Co. Which TWO of the following would be most useful to Ufford beyond Vane's published financial statements?",
      options: ["The terms and end dates of Vane's contracts with major customers", "Vane's latest published statement of financial position", "The age and condition of Vane's main production machines", "The nominal value of each of Vane's ordinary shares", "The date of Vane's financial year end"],
      answer: [0, 2],
      wrong: { 1: "This is part of the published statements already.", 3: "The nominal value of a share says nothing about the business's value.", 4: "The year-end date does not affect what the business is worth." },
      why: "Future revenue depends on whether key contracts continue, and old machines may need costly replacement soon: neither shows clearly in the statements.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-08", o: "c2e", type: "match", marks: 2, diff: 1,
      stem: "Match each organisation to the non-financial measure most useful in judging it.",
      rows: ["Hospital", "Online retailer", "Budget airline", "Hotel"],
      cols: ["Seats filled per flight", "Patient waiting times", "Visitors who go on to buy", "Rooms occupied each night"],
      answer: [1, 2, 0, 3],
      why: "Each measure tracks the main driver of the organisation's success: patients seen promptly, website visits turned into sales, seats sold and rooms sold.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-09", o: "c2e", type: "mc", marks: 2, diff: 2,
      stem: "Which measure best shows whether a charity that gives meals to older people is meeting its aims?",
      options: ["Return on capital employed in the year", "Earnings per share", "Meals given per $1,000 spent", "Price/earnings ratio"],
      answer: 2,
      wrong: { 0: "A charity does not aim at a return on capital.", 1: "A charity has no shareholders or earnings per share.", 3: "A charity has no shares traded on a market." },
      why: "A not-for-profit body is judged by what it achieves for the money it spends, so meals given per $ spent measures both output and value for money.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-10", o: "c2e", type: "mc", marks: 2, diff: 2,
      stem: "Why might an investor want information about a company's carbon emissions in addition to its financial statements?",
      options: ["Future carbon taxes or rules may cut its profit", "Emissions are part of the company's equity", "Emissions show the value of its order book", "Emissions are needed to calculate its ROCE"],
      answer: 0,
      wrong: { 1: "Emissions are not part of equity or any balance in the statements.", 2: "Emissions do not show the orders the company holds.", 3: "ROCE uses profit and capital employed; emissions do not enter it." },
      why: "A heavy emitter may face carbon taxes, stricter rules or lost customers, which would raise costs and lower future profits that past statements do not show.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-11", o: "c2e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. (1) Non-financial measures in an annual report are always audited to the same standard as the financial statements. (2) Non-financial measures can give an early warning of changes that later appear in the financial statements. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: such measures are usually not audited, while statement 2 is right.", 2: "Statement 1 is wrong: the audit opinion covers the financial statements.", 3: "Statement 2 is right: falling customer satisfaction, for example, often comes before falling sales." },
      why: "Measures such as complaints or staff turnover often change before profit does, but they usually sit outside the audited statements, so their source should be checked.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-12", o: "c2e", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT non-financial information?",
      options: ["Number of employees", "Average selling price per unit", "Customer satisfaction index score", "Market share by volume"],
      answer: 1,
      wrong: { 0: "A headcount is not measured in money, so it is non-financial.", 2: "A satisfaction index is not measured in money, so it is non-financial.", 3: "Share by volume counts units, not money, so it is non-financial." },
      why: "An average selling price is an amount of money, so it is financial information, even though it is not shown in the statements.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-13", o: "c2e", type: "num", marks: 2, diff: 1,
      stem: "Wenlock Co's revenue for the year was $18,900,000 and it had an average of 270 employees. What was its revenue per employee? Give your answer to the nearest $.",
      answer: { value: 70000, dp: 0, unit: "$" },
      steps: [
        "Revenue per employee = revenue ÷ average number of employees.",
        "= 18,900,000 ÷ 270 = $70,000."
      ],
      why: "Combining a financial figure with a non-financial one (staff numbers) gives a measure of how productive the workforce is.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-14", o: "c2e", type: "mc", marks: 2, diff: 2,
      stem: "Yarrow Co's revenue and margins are steady, but its customer complaints doubled in the year and staff turnover rose from 8% to 25%. What is the most reasonable view for an investor?",
      options: ["The figures are steady, so there is no cause for concern", "Complaints matter only if they are reported in the statements", "Higher staff turnover must have raised the year's profit", "Service problems may hit sales and costs in later years"],
      answer: 3,
      wrong: { 0: "Steady past figures do not rule out problems that have not yet reached profit.", 1: "Information outside the statements is still relevant to judging the business.", 2: "Losing staff usually adds recruitment and training costs, so it does not raise profit." },
      why: "Rising complaints and staff turnover often come before lost customers and higher costs, so they warn of falls in future performance.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-15", o: "c2e", type: "mc", marks: 2, diff: 2,
      stem: "Zeals Co's gross profit margin is 18%, well below the 26% industry average published by a trade body. Which further information would most help to judge whether the gap is a concern?",
      options: ["Zeals's share price on the day the average was published", "The number of directors on Zeals's board", "Zeals's dividends per share over the last five years", "The mix of businesses and the definitions behind the average"],
      answer: 3,
      wrong: { 0: "The share price says nothing about how the average was calculated.", 1: "Board size does not explain a margin gap.", 2: "Past dividends do not show whether the margin comparison is fair." },
      why: "An average is only a fair benchmark if it covers similar businesses and calculates margin the same way; otherwise the gap may not mean Zeals performs worse.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-16", o: "c2a", type: "num", marks: 2, diff: 2,
      stem: "Hollin Co's statement of profit or loss for the year ended 30 June 20X7 shows operating profit of $6,300,000, investment income of $250,000 and a share of profit of its associate of $450,000, giving profit before financing and income taxes of $7,000,000. Finance costs were $900,000. At 30 June 20X7 its equity was $28,000,000 and its non-current loan notes $12,000,000. Taking capital employed as equity plus the non-current loan notes, what is Hollin's return on capital employed? Give your answer as a percentage to one decimal place.",
      answer: { value: 17.5, dp: 1, unit: "%" },
      steps: [
        "ROCE uses profit before financing and income taxes: $7,000,000 (operating profit plus the investing category).",
        "Capital employed = $28,000,000 + $12,000,000 = $40,000,000.",
        "ROCE = 7,000 / 40,000 x 100 = 17.5% (operating profit alone would give 15.8%)."
      ],
      why: "ACCA's ROCE takes profit before financing and income taxes, the IFRS 18 subtotal that adds investment income and the share of an associate's profit to operating profit, over the long-term capital.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-17", o: "c2a", type: "mc", marks: 2, diff: 2,
      stem: "At 31 December 20X6 Ravelin Co's statement of financial position shows equity of $18,000,000, 7% loan notes of $8,000,000, lease liabilities of $4,000,000 and a bank overdraft of $1,000,000 within current liabilities. Its bank's loan agreement defines gearing as debt ÷ (debt + equity), with debt being the loan notes and the lease liabilities. Using the bank's definition, what is Ravelin's gearing?",
      options: ["40.0%", "66.7%", "41.9%", "30.8%"],
      answer: 0,
      wrong: { 1: "This is debt ÷ equity, a different formula from the one the agreement gives.", 2: "This adds the overdraft to debt, which the agreement's definition leaves out.", 3: "This leaves out the lease liabilities, which the definition counts as debt." },
      why: "Debt = $8,000,000 + $4,000,000 = $12,000,000; gearing = 12,000 ÷ (12,000 + 18,000) = 40.0%. When a formula is given, use exactly that one.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-16", o: "c2b", type: "mc", marks: 2, diff: 2,
      stem: "On 1 October 20X6 Selworthy Co bought all the shares of Dunster Co, a business that earns the same gross and operating margins as Selworthy. For the year ended 31 March 20X7 group revenue rose by 25% and the gross margin was unchanged at 35%, but the operating margin fell from 12% to 9%. Group operating expenses include $1.2m of legal and due diligence fees on the acquisition and $0.9m of redundancy costs from merging the two head offices. What best explains the fall in the operating margin?",
      options: [
        "Dunster's results are included only from 1 October 20X6",
        "The goodwill on Dunster is in the closing capital employed",
        "Dunster's revenue is consolidated without its cost of sales",
        "One-off deal and redundancy costs in operating expenses"
      ],
      answer: 3,
      wrong: { 0: "Including six months of a business with the same margins raises revenue and costs together, so the margin does not change.", 1: "Goodwill in capital employed affects ROCE and asset turnover, not the operating margin.", 2: "Each line of the subsidiary is added in full; the unchanged gross margin shows cost of sales came in too." },
      why: "An acquisition changes margins only if the new business earns different margins or brings one-off costs. Dunster's margins match, so the $2.1m of one-off costs explain the fall.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-17", o: "c2b", type: "mc", marks: 2, diff: 2,
      stem: "Carrick Co and Tolvan Co are similar retailers, each with 20 stores. Carrick bought its stores with a bank loan; Tolvan took 15-year leases on its stores. Both apply IFRS 16. An analyst says that Tolvan's operating margin is lower than Carrick's because Tolvan bears a rent expense in operating costs that Carrick does not. Which statement about the analyst's view is correct?",
      options: [
        "It is right: lease rentals are charged in operating expenses",
        "It is right, unless Tolvan treats its leases as short-term",
        "It is wrong: Tolvan's cost is depreciation plus interest",
        "It is wrong: lease costs go only to other comprehensive income"
      ],
      answer: 2,
      wrong: { 0: "Under IFRS 16 a lessee recognises a right-of-use asset and a lease liability, not a rental expense.", 1: "A 15-year lease cannot be short-term; that election is only for leases of 12 months or less.", 3: "Lease costs go to profit or loss, as depreciation and finance costs, never to other comprehensive income." },
      why: "Tolvan depreciates its right-of-use assets in operating costs and charges interest on its lease liabilities in finance costs, much as Carrick depreciates its stores and pays loan interest.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-16", o: "c2c", type: "num", marks: 2, diff: 2,
      stem: "A bank is reviewing Wendron Co's request for a new loan. Wendron's profit before financing and income taxes of $4,200,000 for the year ended 31 March 20X7 includes a one-off gain of $600,000 on selling a warehouse. Its finance costs were $800,000, and the new loan would add $400,000 of interest a year. What would Wendron's interest cover be, using its underlying profit and including the new loan's interest? Give your answer in times, to one decimal place.",
      answer: { value: 3, dp: 1, unit: "times" },
      steps: [
        "Underlying profit = $4,200,000 - $600,000 = $3,600,000.",
        "Interest with the new loan = $800,000 + $400,000 = $1,200,000.",
        "Interest cover = 3,600 / 1,200 = 3.0 times (5.25 times as reported, before the new loan)."
      ],
      why: "A lender judges whether future interest can be paid from profit that will recur, so it removes the one-off gain and adds the interest the new loan would bring.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-16", o: "c2d", type: "num", marks: 2, diff: 2,
      stem: "Lenham Co carries its property, plant and equipment at historical cost. For the year ended 31 December 20X7 it has no investing income, its profit before financing and income taxes is $3,000,000 and its capital employed is $20,000,000. Valuing its property at current value at the start of the year would add $10,000,000 to capital employed (after the extra depreciation) and $400,000 to the year's depreciation. What would its return on capital employed be at current values? Give your answer as a percentage to one decimal place.",
      answer: { value: 8.7, dp: 1, unit: "%" },
      steps: [
        "Profit = $3,000,000 - $400,000 = $2,600,000.",
        "Capital employed = $20,000,000 + $10,000,000 = $30,000,000.",
        "ROCE = 2,600 / 30,000 x 100 = 8.67%, or 8.7% to one decimal place (15.0% at historical cost)."
      ],
      why: "Old costs keep depreciation and capital employed low, so historical cost ROCE overstates the return the business earns on what its assets are worth today.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-c2-01", area: "c", o: ["c2a", "c2b", "c2d", "c2e"],
      scenario: "Tarrant Co imports and sells kitchen appliances to retailers. Its revenue rose by 14% in 20X5, after it cut its prices to win business from two large retail chains. Extracts from its financial statements are below. Capital employed is equity plus the loan notes. Tarrant's head office is carried at a historical cost carrying amount of $6.0m; a valuer has put its value at $9.0m at 31 December 20X5, and the directors are thinking of revaluing it at that date.",
      table: {
        caption: "Tarrant Co: extracts for the years ended 31 December ($'000)",
        head: ["Item", "20X5", "20X4"],
        rows: [
          ["Revenue", "24,000", "21,000"],
          ["Cost of sales", "(16,800)", "(14,070)"],
          ["Operating profit", "2,880", "2,940"],
          ["Inventory", "3,220", "2,310"],
          ["Equity", "14,600", "12,100"],
          ["7% loan notes", "3,400", "3,400"]
        ]
      },
      items: [
        {
          id: "mtq-c2-01-1", type: "num", marks: 2, diff: 1,
          stem: "What is Tarrant's return on capital employed for 20X5? Give your answer as a percentage to one decimal place.",
          answer: { value: 16, dp: 1, unit: "%" },
          steps: [
            "Capital employed = 14,600 + 3,400 = 18,000.",
            "ROCE = 2,880 ÷ 18,000 x 100 = 16.0% (20X4: 2,940 ÷ 15,500 = 19.0%)."
          ],
          why: "ROCE divides profit before financing and income taxes (here operating profit, as Tarrant has no investing income) by capital employed, here equity plus the loan notes.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c2-01-2", type: "mc", marks: 2, diff: 2,
          stem: "Using closing inventory and a 365-day year, what is Tarrant's inventory holding period for 20X5?",
          options: ["49 days", "60 days", "84 days", "70 days"],
          answer: 3,
          wrong: { 0: "This divides inventory by revenue: 3,220 ÷ 24,000 x 365.", 1: "This uses average inventory, (2,310 + 3,220) ÷ 2, when closing inventory was asked for.", 2: "This divides by 20X4's cost of sales: 3,220 ÷ 14,070 x 365." },
          why: "Inventory holding period = 3,220 ÷ 16,800 x 365 = 70 days, up from 60 days in 20X4.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c2-01-3", type: "match", marks: 2, diff: 2,
          stem: "Are these statements about Tarrant's results for 20X5 compared with 20X4 true or false?",
          rows: [
            "The gross profit margin fell by three percentage points.",
            "The operating profit margin rose.",
            "Net asset turnover rose.",
            "The inventory holding period lengthened by about ten days."
          ],
          cols: ["True", "False"],
          answer: [0, 1, 1, 0],
          why: "Gross margin fell from 33.0% to 30.0%; operating margin fell from 14.0% to 12.0%; net asset turnover slipped from 1.35 to 1.33 times; inventory days rose from 60 to 70.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c2-01-4", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO pieces of other information would best help to explain the fall in Tarrant's gross profit margin?",
          options: ["The date on which the loan notes must be repaid", "Selling prices and volumes for each product line in both years", "The number of directors on Tarrant's board", "The exchange rates at which Tarrant bought its imports in each year", "The par value of Tarrant's ordinary shares"],
          answer: [1, 3],
          wrong: { 0: "The repayment date bears on the financial position, not on the gross margin.", 2: "Board size has no bearing on the margin earned on sales.", 4: "The par value of shares says nothing about trading margins." },
          why: "Gross margin depends on selling prices, the mix of goods and their cost: price and volume data test the effect of the price cuts, and exchange rates drive the cost of imported goods.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c2-01-5", type: "mc", marks: 2, diff: 2,
          stem: "If Tarrant revalues its head office to $9.0m at 31 December 20X5, what will be the effect on its ROCE and its gearing (debt ÷ equity) for 20X5?",
          options: ["ROCE rises and gearing falls", "ROCE falls and gearing rises", "Both are unchanged, as no cash moves", "ROCE falls and gearing falls"],
          answer: 3,
          wrong: { 0: "A higher capital employed with the same profit lowers ROCE.", 1: "The surplus adds to equity, so gearing falls, not rises.", 2: "No cash moves, but equity and capital employed both rise by $3.0m." },
          why: "A year-end revaluation adds a $3.0m surplus to equity: capital employed rises with profit unchanged (no extra depreciation yet), so ROCE falls, and debt ÷ equity falls.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-c2-02", area: "c", o: ["c2a", "c2b", "c2c"],
      scenario: "Ormsby Co sells outdoor clothing through its own stores; its year ends on 31 March. On 1 April 20X7 it issued $5,500,000 of 6% loan notes, which paid for 30% of the shares of Pennant Co, one of its suppliers, giving Ormsby significant influence, and for part of the fitting-out of six new stores. The new stores opened on 1 January 20X8, each on a ten-year lease: the leases brought right-of-use assets and lease liabilities of $6,000,000 onto the statement of financial position, and one-off pre-opening costs of $500,000 were charged in operating expenses. After a wet summer, Ormsby cleared its summer range at heavy discounts. Ormsby has no investing income other than its share of Pennant's profit. For its ratios, capital employed is equity plus the loan notes and the lease liabilities, and debt for gearing is the loan notes and the lease liabilities. At the board meeting the finance director said that the rent on the new stores was the reason the operating margin fell. Extracts from the financial statements are below.",
      table: {
        caption: "Ormsby Co: extracts, years ended 31 March ($'000)",
        head: ["Item", "20X8", "20X7"],
        rows: [
          ["Revenue", "48,000", "40,000"],
          ["Gross profit", "19,200", "17,200"],
          ["Operating profit", "4,320", "4,400"],
          ["Share of profit of associate", "480", "–"],
          ["Profit before financing and income taxes", "4,800", "4,400"],
          ["Finance costs", "(660)", "(210)"],
          ["Equity", "21,000", "18,500"],
          ["6% loan notes", "9,000", "3,500"],
          ["Lease liabilities", "6,000", "–"]
        ]
      },
      items: [
        {
          id: "mtq-c2-02-1", type: "num", marks: 2, diff: 2,
          stem: "What is Ormsby's return on capital employed for the year ended 31 March 20X8? Give your answer as a percentage to one decimal place.",
          answer: { value: 13.3, dp: 1, unit: "%" },
          steps: [
            "ROCE uses profit before financing and income taxes: 4,800.",
            "Capital employed = 21,000 + 9,000 + 6,000 = 36,000.",
            "ROCE = 4,800 ÷ 36,000 x 100 = 13.33%, or 13.3% (20X7: 4,400 ÷ 22,000 = 20.0%)."
          ],
          why: "ROCE takes profit before financing and income taxes, which includes the share of the associate's profit, over the capital employed as defined: equity, loan notes and lease liabilities.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c2-02-2", type: "mc", marks: 2, diff: 1,
          stem: "What is Ormsby's operating profit margin for the year ended 31 March 20X8?",
          options: ["10.0%", "8.6%", "9.0%", "40.0%"],
          answer: 2,
          wrong: { 0: "This uses profit before financing and income taxes, which includes the associate's profit earned outside operations.", 1: "This uses profit before tax, after the finance costs.", 3: "This is the gross profit margin." },
          why: "Operating profit margin = 4,320 ÷ 48,000 x 100 = 9.0%, down from 4,400 ÷ 40,000 = 11.0% in 20X7.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c2-02-3", type: "num", marks: 2, diff: 2,
          stem: "What is Ormsby's gearing at 31 March 20X8, measured as debt ÷ equity? Give your answer as a percentage to one decimal place.",
          answer: { value: 71.4, dp: 1, unit: "%" },
          steps: [
            "Debt = loan notes 9,000 + lease liabilities 6,000 = 15,000.",
            "Gearing = 15,000 ÷ 21,000 x 100 = 71.43%, or 71.4% (20X7: 3,500 ÷ 18,500 = 18.9%)."
          ],
          why: "Lease liabilities are interest-bearing debt under IFRS 16 and the scenario counts them as debt, so gearing rises steeply from both the new loan notes and the new leases.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c2-02-4", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO of the following statements about Ormsby's results for 20X8 are correct?",
          options: [
            "The new store leases add depreciation to operating costs and interest to finance costs, not rent",
            "The share of Pennant's profit is part of Ormsby's operating profit",
            "Capital employed includes all of the new lease liabilities, though the stores traded for three months",
            "Interest cover improved, as profit before financing and income taxes rose"
          ],
          answer: [0, 2],
          wrong: { 1: "Under IFRS 18 the share of an associate's profit is in the investing category, after operating profit.", 3: "Interest cover fell from 21.0 times (4,400 ÷ 210) to 7.3 times (4,800 ÷ 660): finance costs rose far faster than profit." },
          why: "IFRS 16 replaces rent with depreciation of the right-of-use assets and interest on the lease liabilities. The leases are in year-end capital employed in full, while the stores earned for only a quarter of the year, which depresses ROCE.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c2-02-5", type: "match", marks: 2, diff: 2,
          stem: "Does each item help to explain the fall in Ormsby's operating profit margin from 11.0% to 9.0%?",
          rows: [
            "The one-off pre-opening costs of the new stores",
            "The heavy discounts on the summer range",
            "The share of profit of Pennant",
            "The interest on the new lease liabilities"
          ],
          cols: ["Yes", "No"],
          answer: [0, 0, 1, 1],
          why: "Pre-opening costs are operating expenses and the discounts cut the gross margin from 43.0% to 40.0%. The associate's profit is investing and lease interest is financing, both below operating profit, so neither affects the operating margin.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: [
    {
      id: "cr-c2-01", area: "c", o: ["c2a", "c2b", "c2c"],
      scenario: "Hadlow Co makes garden machinery. Its directors have told shareholders that the year ended 31 December 20X5 was 'our best year yet: revenue up by almost 22%'. The bank has asked for an explanation of the overdraft that appeared during the year. Notes: (1) On 1 January 20X5 Hadlow issued $9.0m of 6% loan notes to help pay for a new factory, which cost $13.5m and began production in October 20X5. (2) From 1 January 20X5 Hadlow has supplied Brightway, a national chain of DIY stores, under a two-year contract at prices well below its usual ones and with 120 days' credit; customers normally get 45 days. In 20X5 the contract produced revenue of $9.0m and cost of sales of $7.65m, and Brightway owed $2.96m at the year end. (3) The price of steel, Hadlow's main material, rose sharply during 20X5. (4) Hadlow paid a dividend of $1.0m in each year. Extracts from its financial statements are below.",
      table: {
        caption: "Hadlow Co: extracts from the financial statements, years ended 31 December ($'000)",
        head: ["Item", "20X5", "20X4"],
        rows: [
          ["Revenue", "46,800", "38,400"],
          ["Cost of sales", "(33,700)", "(25,300)"],
          ["Operating profit", "5,620", "6,150"],
          ["Finance costs", "(840)", "(300)"],
          ["Property, plant and equipment", "41,200", "28,600"],
          ["Inventory", "6,350", "4,100"],
          ["Trade receivables", "7,700", "4,200"],
          ["Cash at bank", "–", "1,350"],
          ["Equity", "31,310", "28,720"],
          ["6% loan notes", "14,000", "5,000"],
          ["Trade payables", "6,800", "3,070"],
          ["Bank overdraft", "1,950", "–"],
          ["Current tax payable", "1,190", "1,460"]
        ]
      },
      items: [
        {
          id: "cr-c2-01-1", type: "fill", marks: 4, diff: 1, unit: "20X5",
          stem: "Calculate the following ratios for Hadlow Co for 20X5. ROCE uses profit before financing and income taxes (Hadlow has no investing income, so this is its operating profit). Capital employed is equity plus the loan notes; debt for gearing is the loan notes only; use closing figures and a 365-day year.",
          lines: [
            { t: "Return on capital employed (%, one decimal place)", gap: { value: 12.4, dp: 1 } },
            { t: "Current ratio (x:1, two decimal places)", gap: { value: 1.41, dp: 2 } },
            { t: "Receivables collection period (days, nearest day)", gap: { value: 60, dp: 0 } },
            { t: "Gearing, debt ÷ equity (%, one decimal place)", gap: { value: 44.7, dp: 1 } }
          ],
          steps: [
            "Capital employed = 31,310 + 14,000 = 45,310. ROCE = 5,620 ÷ 45,310 x 100 = 12.4%.",
            "Current assets = 6,350 + 7,700 = 14,050; current liabilities = 6,800 + 1,950 + 1,190 = 9,940. Current ratio = 14,050 ÷ 9,940 = 1.41:1.",
            "Receivables collection period = 7,700 ÷ 46,800 x 365 = 60.1, so 60 days.",
            "Gearing = 14,000 ÷ 31,310 x 100 = 44.7%."
          ],
          why: "ROCE uses profit before financing and income taxes over long-term capital; the current ratio includes the overdraft as a current liability; receivables are compared with revenue; gearing here compares the loan notes with equity.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-c2-01-2", type: "fill", marks: 3, diff: 2, unit: "20X5",
          stem: "Calculate the following for 20X5 to show the effect of the Brightway contract (note 2). Use a 365-day year.",
          lines: [
            { t: "Gross profit margin on the Brightway contract (%, one decimal place)", gap: { value: 15, dp: 1 } },
            { t: "Gross profit margin excluding the Brightway contract (%, one decimal place)", gap: { value: 31.1, dp: 1 } },
            { t: "Receivables collection period excluding Brightway (days, nearest day)", gap: { value: 46, dp: 0 } }
          ],
          steps: [
            "Brightway gross profit = 9,000 − 7,650 = 1,350; margin = 1,350 ÷ 9,000 x 100 = 15.0%.",
            "Other revenue = 46,800 − 9,000 = 37,800; other gross profit = (46,800 − 33,700) − 1,350 = 11,750; margin = 11,750 ÷ 37,800 x 100 = 31.1%.",
            "Other receivables = 7,700 − 2,960 = 4,740; period = 4,740 ÷ 37,800 x 365 = 45.8, so 46 days."
          ],
          why: "Taking a large, unusual contract out of the totals shows how the rest of the business performed, and how much of each movement the contract explains.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-c2-01-3", type: "write", marks: 13, diff: 2,
          stem: "Using your answers to tasks 1 and 2, the ratios below and the information in the scenario, assess the performance and financial position of Hadlow Co for the year ended 31 December 20X5 compared with 20X4, and comment on the directors' claim.",
          table: {
            caption: "Hadlow Co: ratios",
            head: ["Ratio", "20X5", "20X4"],
            rows: [
              ["Return on capital employed", "Your answer to task 1", "18.2%"],
              ["Gross profit margin", "28.0%", "34.1%"],
              ["Operating profit margin", "12.0%", "16.0%"],
              ["Net asset turnover", "1.03 times", "1.14 times"],
              ["Current ratio", "Your answer to task 1", "2.13:1"],
              ["Quick ratio", "0.77:1", "1.23:1"],
              ["Inventory holding period", "69 days", "59 days"],
              ["Receivables collection period", "Your answer to task 1", "40 days"],
              ["Payables payment period", "74 days", "44 days"],
              ["Gearing (debt ÷ equity)", "Your answer to task 1", "17.4%"],
              ["Interest cover", "6.7 times", "20.5 times"]
            ]
          },
          guide: [
            { p: "Revenue grew by about 22%, but the Brightway contract added $9.0m, more than the whole $8.4m increase: without it revenue fell slightly ($37.8m against $38.4m), so the growth was bought, not earned from existing customers.", m: 2 },
            { p: "Gross margin fell from 34.1% to 28.0%: notes that the Brightway contract earns a much lower margin (own task 2 figure) and explains part of the fall.", m: 1 },
            { p: "Notes that even without Brightway the margin is below 20X4's (own task 2 figure), and links it to steel price rises not passed on to customers.", m: 1 },
            { p: "Gross profit was unchanged at $13.1m on $8.4m more revenue: the contract added volume and work but no extra gross profit overall.", m: 1 },
            { p: "Operating margin fell from 16.0% to 12.0% and operating profit fell by $530,000 (about 9%); operating expenses rose, possibly from running the new factory and serving the contract.", m: 1 },
            { p: "Notes the sharp fall in ROCE from 18.2% (own task 1 figure) and explains it by both the lower margin and the lower net asset turnover (1.14 to 1.03 times).", m: 1 },
            { p: "The $13.5m factory is fully in capital employed but produced only from October, so ROCE and asset turnover should recover when it works a full year.", m: 1 },
            { p: "Liquidity has weakened: notes the fall in the current ratio from 2.13:1 (own task 1 figure) and in the quick ratio from 1.23:1 to 0.77:1; cash of $1.35m became an overdraft of $1.95m.", m: 1 },
            { p: "Notes the rise in receivables days from 40 (own task 1 figure) and explains it mainly by Brightway's 120-day terms; other customers pay about as before or a little more slowly (own task 2 figure).", m: 1 },
            { p: "Inventory days rose from 59 to 69: stock built up, perhaps from the new factory's output or slow-moving lines, tying up more cash.", m: 1 },
            { p: "Payables days rose from 44 to 74: Hadlow appears to be paying suppliers late to fund its working capital, which risks supply and credit terms, especially for steel.", m: 1 },
            { p: "The factory cost $13.5m but only $9.0m was borrowed long-term; the rest came from cash and the overdraft, short-term finance used for a long-term asset.", m: 1 },
            { p: "Notes the rise in gearing from 17.4% (own task 1 figure; higher if the overdraft is counted), from the $9.0m of new loan notes, and the fall in interest cover from 20.5 to 6.7 times: still safe, but the risk has grown.", m: 1 },
            { p: "Keeping the $1.0m dividend while the bank account went into overdraft added to the cash strain.", m: 1 },
            { p: "The directors' claim is not supported: operating profit and profit before tax ($5.85m to $4.78m) fell, and the position is weaker.", m: 1 },
            { p: "A balanced conclusion: performance fell and liquidity is strained; recovery depends on the factory, renegotiating or ending the Brightway terms and passing on steel costs.", m: 1 }
          ],
          model: "Performance. Revenue rose by almost 22%, as the directors say, but the Brightway contract brought in $9.0m, more than the whole increase of $8.4m. Without it, revenue would have fallen slightly, from $38.4m to $37.8m, so the growth came from one low-price contract rather than from existing customers. The price of that growth shows in the margins. The gross profit margin fell from 34.1% to 28.0%. The Brightway contract earns only 15.0%, which explains much of the fall, but even without it the margin fell to 31.1%. This suggests that the sharp rise in steel prices has not been passed on to other customers. Gross profit was unchanged at $13.1m, so Hadlow did a great deal more work for no more gross profit. The operating margin fell from 16.0% to 12.0%, and operating profit fell by $530,000, as operating expenses also rose, perhaps from running the new factory and serving the contract. ROCE fell sharply from 18.2% to 12.4%, because of both the lower margin and the slower asset turnover (1.14 to 1.03 times). Part of this is timing: the $13.5m factory is in capital employed in full but only began production in October, so a full year of its output should lift turnover and ROCE in 20X6, provided it can be sold at a reasonable margin.\n\nPosition. Liquidity has clearly weakened. The current ratio fell from 2.13:1 to 1.41:1 and the quick ratio from 1.23:1 to 0.77:1, and a cash balance of $1.35m has become an overdraft of $1.95m. Working capital has absorbed cash. Receivables days rose from 40 to 60, mainly because Brightway takes 120 days to pay, though other customers have also slowed to about 46 days. Inventory days rose from 59 to 69, perhaps as the new factory's output built up. Hadlow seems to have answered by paying its own suppliers later: payables days rose from 44 to 74, which risks losing credit or supplies at a time when steel is scarce and dear. The factory cost $13.5m, but only $9.0m was raised as long-term debt; the rest came from cash and the overdraft, short-term money used for a long-term asset, and the $1.0m dividend was still paid. Gearing rose from 17.4% to 44.7%, or more if the overdraft is included, and interest cover fell from 20.5 to 6.7 times. That cover is still comfortable, but the trend is clearly towards more risk.\n\nConclusion. The directors' claim is not supported. Revenue grew, but operating profit and profit before tax (down from $5.85m to $4.78m) both fell, and the financial position is weaker. Hadlow should seek long-term finance for the factory to replace the overdraft, review whether the Brightway contract is worth renewing on its present terms, and pass on steel price rises. The bank will want cash flow forecasts showing how the overdraft will be cleared.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "cr-c2-02", area: "c", o: ["c2a", "c2b", "c2c"],
      scenario: "Pelling Co makes cardboard packaging. On 1 July 20X5 it bought 80% of the shares of Sorrel Co, which makes recyclable food packaging, for $26.0m: $20.0m was raised by issuing 6% loan notes on that date and the rest was paid from cash. Goodwill of $8.2m arose. Pelling's operating expenses for 20X5 include $0.6m of legal and advisory costs of the acquisition. The group's year ends on 31 December. Pelling had no subsidiaries before 1 July 20X5, so the 20X4 figures are Pelling's own. Energy costs, a large part of Pelling's cost of sales, rose during 20X5. Sorrel has no borrowings and does no trade with Pelling. The chairman says the acquisition 'has transformed the group'. Extracts are below; the Sorrel column shows what the consolidated figures include for Sorrel.",
      table: {
        caption: "Pelling Group: extracts ($'000)",
        head: ["Item", "Group 20X5", "Sorrel, 1 Jul to 31 Dec 20X5", "Pelling 20X4"],
        rows: [
          ["Revenue", "62,400", "14,400", "45,000"],
          ["Cost of sales", "(43,740)", "(8,700)", "(32,400)"],
          ["Operating expenses", "(11,250)", "(2,100)", "(8,100)"],
          ["Operating profit", "7,410", "3,600", "4,500"],
          ["Finance costs", "(1,140)", "–", "(540)"],
          ["Goodwill", "8,200", "–", "–"],
          ["Total equity (including non-controlling interest)", "41,800", "–", "33,500"],
          ["6% loan notes", "29,000", "–", "9,000"]
        ]
      },
      items: [
        {
          id: "cr-c2-02-1", type: "fill", marks: 5, diff: 1, unit: "Group 20X5",
          stem: "Calculate the following ratios for the Pelling Group for 20X5. ROCE uses profit before financing and income taxes (the group has no investing income, so this is its operating profit). Capital employed is total equity plus the loan notes; debt for gearing is the loan notes.",
          lines: [
            { t: "Gross profit margin (%, one decimal place)", gap: { value: 29.9, dp: 1 } },
            { t: "Operating profit margin (%, one decimal place)", gap: { value: 11.9, dp: 1 } },
            { t: "Return on capital employed (%, one decimal place)", gap: { value: 10.5, dp: 1 } },
            { t: "Net asset turnover (times, two decimal places)", gap: { value: 0.88, dp: 2 } },
            { t: "Gearing, debt ÷ equity (%, one decimal place)", gap: { value: 69.4, dp: 1 } }
          ],
          steps: [
            "Gross profit = 62,400 − 43,740 = 18,660; margin = 18,660 ÷ 62,400 x 100 = 29.9%.",
            "Operating margin = 7,410 ÷ 62,400 x 100 = 11.9%.",
            "Capital employed = 41,800 + 29,000 = 70,800; ROCE = 7,410 ÷ 70,800 x 100 = 10.5%.",
            "Net asset turnover = 62,400 ÷ 70,800 = 0.88 times.",
            "Gearing = 29,000 ÷ 41,800 x 100 = 69.4%."
          ],
          why: "Group ratios are worked from the consolidated figures, with the non-controlling interest included in equity and so in capital employed.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-c2-02-2", type: "fill", marks: 3, diff: 2, unit: "Pelling alone",
          stem: "Calculate the following for Pelling's own business in 20X5, leaving out Sorrel's results, so that it can be compared with 20X4.",
          lines: [
            { t: "Revenue growth on 20X4 (%, one decimal place)", gap: { value: 6.7, dp: 1 } },
            { t: "Gross profit margin (%, one decimal place)", gap: { value: 27, dp: 1 } },
            { t: "Operating profit margin before the acquisition costs, that is with the $0.6m added back (%, one decimal place)", gap: { value: 9.2, dp: 1 } }
          ],
          steps: [
            "Pelling's revenue = 62,400 − 14,400 = 48,000; growth = (48,000 − 45,000) ÷ 45,000 x 100 = 6.7%.",
            "Pelling's gross profit = 48,000 − (43,740 − 8,700) = 48,000 − 35,040 = 12,960; margin = 12,960 ÷ 48,000 x 100 = 27.0%.",
            "Pelling's operating profit = 7,410 − 3,600 = 3,810; add back the one-off costs: 3,810 + 600 = 4,410; margin = 4,410 ÷ 48,000 x 100 = 9.2%."
          ],
          why: "Like-for-like figures remove the subsidiary, which was not in 20X4, and the one-off acquisition costs, so the original business is compared with itself.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-c2-02-3", type: "write", marks: 12, diff: 3,
          stem: "Using your answers to tasks 1 and 2, the ratios below and the information in the scenario, assess the performance and financial position of the Pelling Group for 20X5 compared with 20X4, and comment on the chairman's statement.",
          table: {
            caption: "Pelling Group: ratios",
            head: ["Ratio", "Group 20X5", "Sorrel (6 months)", "Pelling alone 20X5", "Pelling 20X4"],
            rows: [
              ["Revenue growth on 20X4", "38.7%", "–", "Your answer to task 2", "–"],
              ["Gross profit margin", "Your answer to task 1", "39.6%", "Your answer to task 2", "28.0%"],
              ["Operating profit margin", "Your answer to task 1", "25.0%", "Your answer to task 2 (before the $0.6m acquisition costs)", "10.0%"],
              ["Return on capital employed", "Your answer to task 1", "–", "–", "10.6%"],
              ["Net asset turnover", "Your answer to task 1", "–", "–", "1.06 times"],
              ["Gearing (debt ÷ equity)", "Your answer to task 1", "–", "–", "26.9%"],
              ["Interest cover", "6.5 times", "–", "–", "8.3 times"],
              ["Current ratio", "1.15:1", "–", "–", "1.62:1"]
            ]
          },
          guide: [
            { p: "Group revenue rose by about 39%, but Sorrel's six months ($14.4m) explain most of it: Pelling's own revenue grew only slowly (own task 2 figure).", m: 2 },
            { p: "Notes that the group gross margin rose above 28.0% (own task 1 figure) only because Sorrel earns 39.6%, while Pelling's own margin fell (own task 2 figure), and gives the rise in energy costs as the likely cause.", m: 2 },
            { p: "Notes that the group operating margin rose above 10.0% (own task 1 figure), again from Sorrel's 25.0%, while Pelling's own margin, even before the one-off $0.6m acquisition costs, fell below 10.0% (own task 2 figure).", m: 2 },
            { p: "The $0.6m acquisition costs are one-off and should be ignored when judging the trend.", m: 1 },
            { p: "Sorrel is a high-margin business: on these figures it earned $3.6m in six months, almost as much as Pelling's own profit for the year.", m: 1 },
            { p: "Notes that ROCE barely moved from 10.6% and asset turnover fell from 1.06 times (own task 1 figures), and explains it: the closing figures include all of Sorrel's net assets and the $8.2m goodwill but only six months of its results.", m: 2 },
            { p: "With a full year of Sorrel's profit and no acquisition costs, ROCE would be much higher (roughly 16% on these figures), so 20X5 understates the deal's return.", m: 1 },
            { p: "Notes the sharp rise in gearing from 26.9% (own task 1 figure), caused by the $20.0m of loan notes; interest cover fell from 8.3 to 6.5 times.", m: 1 },
            { p: "Only six months' interest on the new notes is in 20X5; a full year adds about $0.6m more, cutting cover to about 4 times on the same profit (about 6.7 times with a full year of Sorrel's profit and without the one-off acquisition costs), so financial risk has risen.", m: 1 },
            { p: "The current ratio fell from 1.62:1 to 1.15:1, as $6.0m of cash went into the purchase; liquidity is tighter but not yet a concern.", m: 1 },
            { p: "20% of Sorrel's profits belong to the non-controlling interest, so Pelling's owners gain only 80% of Sorrel's results.", m: 1 },
            { p: "Conclusion on the chairman's statement: Sorrel has improved the group's margins, but the original business is weakening and the group carries much more debt; 'transformed' overstates it until a full year is seen.", m: 1 }
          ],
          model: "Performance. Group revenue rose by about 39%, from $45.0m to $62.4m, but $14.4m of this is Sorrel's six months since acquisition. Pelling's own revenue grew by only 6.7%, so most of the growth was bought. The group's margins improved: the gross margin rose from 28.0% to 29.9% and the operating margin from 10.0% to 11.9%. This is entirely the effect of Sorrel, which earns a gross margin of 39.6% and an operating margin of 25.0%, far above Pelling's. Pelling's own business has weakened. Its gross margin fell from 28.0% to 27.0%, probably because energy costs rose and could not be passed on, and its operating margin fell from 10.0% to 9.2%, even after adding back the $0.6m of acquisition costs, which are one-off and should not be counted in the trend. Sorrel is clearly a valuable business: it earned $3.6m in six months, nearly as much as Pelling's own underlying profit for the whole year.\n\nThe return on capital does not yet show this. ROCE was roughly flat at about 10.5% (10.6% in 20X4) and net asset turnover fell from 1.06 to 0.88 times. This is because the year-end statement includes all of Sorrel's net assets and $8.2m of goodwill, but only six months of its revenue and profit, and because the acquisition costs reduced profit. With a full year of Sorrel and no acquisition costs, ROCE would be much higher, roughly 16% on these figures, so 20X5 understates the return on the deal.\n\nPosition. The acquisition was financed mainly by debt. Gearing rose from 26.9% to 69.4% and interest cover fell from 8.3 to 6.5 times. Only six months of interest on the new $20.0m loan notes is included; a full year adds about $0.6m, which would cut cover to about 4 times on the same profit. The group remains able to pay its interest, but its financial risk is much higher, and a fall in profit at Pelling would now matter more. Liquidity is tighter: the current ratio fell from 1.62:1 to 1.15:1, as $6.0m of cash went towards the purchase. Shareholders should also note that 20% of Sorrel's profits belong to the non-controlling interest.\n\nConclusion. The chairman is right that Sorrel has lifted the group's margins and promises a much better return over a full year. But 'transformed' overstates it: the original business is losing margin to rising energy costs and grew only slowly, and the group now carries far more debt. A fair judgement needs a full year of Sorrel's results.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "cr-c2-03", area: "c", o: ["c2a", "c2c", "c2e"],
      scenario: "The Ashlar Foundation, a grant-making charity, will give a three-year grant of $500,000 a year to one of two charities that deliver meals to older people in their own homes: Meadowbank Food Trust and Cresswell Kitchen. Both have years ending 31 March 20X6. Meadowbank is funded mostly by donations from many individuals, which grew by 9% in the year, and uses 210 volunteers. Cresswell's grants all come from one contract with a local authority that ends on 31 March 20X7; the authority has said it will review all its contracts and has not promised to renew. Cresswell's donations grew by 2% and it uses 60 volunteers. Extracts from the two charities' financial statements are below.",
      table: {
        caption: "Extracts for the year ended 31 March 20X6 ($'000 unless stated)",
        head: ["Item", "Meadowbank", "Cresswell"],
        rows: [
          ["Donations", "2,400", "1,500"],
          ["Grants", "600", "2,700"],
          ["Costs of raising funds", "(360)", "(105)"],
          ["Charitable activities: the meals service", "(2,310)", "(3,570)"],
          ["Support and governance costs", "(180)", "(245)"],
          ["Meals delivered (number)", "812,000", "1,220,000"],
          ["Unrestricted reserves at the year end", "1,190", "420"],
          ["Current assets", "640", "520"],
          ["Current liabilities", "410", "610"]
        ]
      },
      items: [
        {
          id: "cr-c2-03-1", type: "fill", marks: 6, diff: 2, unit: "20X6",
          stem: "Calculate the following for each charity. Total expenditure is the costs of raising funds, charitable activities and support and governance costs.",
          lines: [
            { t: "Charitable activities as a percentage of total expenditure", head: true },
            { t: "Meadowbank (%, one decimal place)", gap: { value: 81.1, dp: 1 } },
            { t: "Cresswell (%, one decimal place)", gap: { value: 91.1, dp: 1 } },
            { t: "Cost of raising funds per $1 of donations", head: true },
            { t: "Meadowbank ($, two decimal places)", gap: { value: 0.15, dp: 2 } },
            { t: "Cresswell ($, two decimal places)", gap: { value: 0.07, dp: 2 } },
            { t: "Cost of charitable activities per meal delivered", head: true },
            { t: "Meadowbank ($, two decimal places)", gap: { value: 2.84, dp: 2 } },
            { t: "Cresswell ($, two decimal places)", gap: { value: 2.93, dp: 2 } }
          ],
          steps: [
            "Total expenditure: Meadowbank 360 + 2,310 + 180 = 2,850; Cresswell 105 + 3,570 + 245 = 3,920.",
            "Charitable share: Meadowbank 2,310 ÷ 2,850 x 100 = 81.1%; Cresswell 3,570 ÷ 3,920 x 100 = 91.1%.",
            "Fundraising cost per $1 donated: Meadowbank 360 ÷ 2,400 = $0.15; Cresswell 105 ÷ 1,500 = $0.07.",
            "Cost per meal: Meadowbank 2,310,000 ÷ 812,000 = $2.84; Cresswell 3,570,000 ÷ 1,220,000 = $2.93."
          ],
          why: "A charity is judged on how much of its spending reaches its purpose, what it costs to raise its money and the cost of each unit of service it delivers.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-c2-03-2", type: "fill", marks: 3, diff: 2, unit: "20X6",
          stem: "Calculate the following to judge each charity's financial resilience. Reserves cover is unrestricted reserves divided by one month's total expenditure.",
          lines: [
            { t: "Meadowbank reserves cover (months, one decimal place)", gap: { value: 5, dp: 1 } },
            { t: "Cresswell reserves cover (months, one decimal place)", gap: { value: 1.3, dp: 1 } },
            { t: "Cresswell's grants as a percentage of its total income (%, one decimal place)", gap: { value: 64.3, dp: 1 } }
          ],
          steps: [
            "Monthly expenditure: Meadowbank 2,850 ÷ 12 = 237.5; Cresswell 3,920 ÷ 12 = 326.7.",
            "Reserves cover: Meadowbank 1,190 ÷ 237.5 = 5.0 months; Cresswell 420 ÷ 326.7 = 1.3 months.",
            "Cresswell's total income = 1,500 + 2,700 = 4,200; grants share = 2,700 ÷ 4,200 x 100 = 64.3%."
          ],
          why: "Reserves cover shows how long a charity could keep running if income stopped; a high share of income from one source shows how exposed it is to losing that source.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-c2-03-3", type: "write", marks: 11, diff: 2,
          stem: "Using your answers to tasks 1 and 2, the figures below and the information in the scenario, compare the performance and financial position of the two charities and advise the Ashlar Foundation which one to support.",
          table: {
            caption: "Measures for the year ended 31 March 20X6",
            head: ["Measure", "Meadowbank", "Cresswell"],
            rows: [
              ["Current ratio", "1.56:1", "0.85:1"],
              ["Surplus for the year ($'000)", "150", "280"],
              ["People on the waiting list for meals", "120", "15"],
              ["Users rating the service good or very good", "92%", "81%"]
            ]
          },
          guide: [
            { p: "Notes that Cresswell spends a larger share of its money on the meals (own task 1 figures), so more of each $ reaches older people.", m: 1 },
            { p: "Notes that Meadowbank's fundraising costs per $ donated are higher (own task 1 figures), but they bring in donations from many people that are growing by 9% a year: money spent building a lasting income.", m: 2 },
            { p: "Notes that Meadowbank's meals service costs a little less per meal (own task 1 figures), and links it to its 210 volunteers.", m: 1 },
            { p: "On total expenditure per meal Cresswell is cheaper (about $3.21 against $3.51), as Meadowbank's fundraising and support costs are higher.", m: 1 },
            { p: "Cresswell is larger, delivering 50% more meals (1.22 million against 0.81 million), so it has the capacity to use a grant at scale.", m: 1 },
            { p: "Cresswell depends on one contract for about two-thirds of its income (own task 2 figure), which ends in March 20X7 with no promise of renewal: losing it would cut its income by $2.7m and its service sharply.", m: 2 },
            { p: "Notes that Cresswell's reserves cover far fewer months of spending than Meadowbank's (own task 2 figures), so it has little to fall back on.", m: 1 },
            { p: "Cresswell's current ratio of 0.85:1 shows it may struggle to pay its short-term debts; Meadowbank's 1.56:1 is comfortable.", m: 1 },
            { p: "Both surpluses are small, as expected for a charity; Cresswell's larger one ($280,000 against $150,000) shows it covers its costs now, but does not offset its risks.", m: 1 },
            { p: "Quality and need favour Meadowbank: 92% of users rate it well against 81%, and its waiting list of 120 (against 15) shows need a grant could meet at once (some 176,000 meals a year at its cost per meal).", m: 1 },
            { p: "$500,000 a year could not replace a lost $2.7m contract, so a grant to Cresswell could be wasted if the service shrinks within the grant's three years.", m: 1 },
            { p: "A clear recommendation that weighs the evidence on both sides. Credit either choice when it is argued: Meadowbank (lower cost per meal served, better quality, unmet need, secure finances) or Cresswell (more of each $ on meals, lower fundraising and total cost per meal, scale), provided the main risk of the choice is addressed, for example a grant to Cresswell conditional on the contract's renewal.", m: 2 },
            { p: "Further information: the likelihood of renewal, whether the two services are comparable (hot meals, days a week), and evidence of outcomes for users.", m: 1 }
          ],
          model: "Use of funds. Cresswell spends 91.1% of its expenditure on its meals service, against 81.1% at Meadowbank, so on this measure more of each dollar reaches older people. Meadowbank's costs of raising funds are higher, 15 cents for each dollar donated against Cresswell's 7 cents, but this spending supports a broad base of donations from many individuals that grew by 9% in the year, while Cresswell's donations grew by only 2%. Meadowbank's meals service itself costs less per meal, $2.84 against $2.93, probably because its 210 volunteers keep delivery costs down; but once fundraising and support costs are included, Cresswell is cheaper, at about $3.21 a meal against $3.51. Cresswell is also the larger service, delivering 1.22 million meals against 0.81 million.\n\nFinancial position and risk. The key difference is Cresswell's dependence on a single contract. Its grants from one local authority make up 64.3% of its income, and the contract ends in March 20X7 with no promise of renewal. If it is not renewed, Cresswell would lose $2.7m of its $4.2m income and would have to cut its service sharply, within the first year of the Foundation's grant; $500,000 a year could not fill that gap. It has little to fall back on: its unrestricted reserves cover only 1.3 months of spending, against Meadowbank's 5.0 months, and its current ratio of 0.85:1 suggests it could already struggle to pay its short-term debts. Its surplus of $280,000 is larger than Meadowbank's $150,000, but both are small, as is right for charities, and Cresswell's does not make up for these risks. Meadowbank's position is sound, with a current ratio of 1.56:1 and diversified income.\n\nQuality and need. Meadowbank's users rate its service more highly (92% against 81%), and its waiting list of 120 people shows a need that the Foundation's grant could meet straight away, while Cresswell has only 15 waiting.\n\nAdvice. The case for Cresswell is its efficiency and scale: more of its spending reaches the meals, it raises money cheaply and its total cost per meal is lower. The case for Meadowbank is its lower cost of the meals service itself, its users' higher satisfaction, its waiting list and its secure finances. Weighing them, the decisive point is the risk to Cresswell's main income in the first year of a three-year grant, so I advise the Foundation to support Meadowbank, where the grant can meet unmet need straight away, about 176,000 more meals a year at its present cost. A grant to Cresswell could be justified, but only if it were made conditional on the contract being renewed, or released year by year. Before deciding, it should ask whether the two services are alike (hot or cold meals, days a week), and for evidence of the outcomes each achieves for its users.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "cr-c2-04", area: "c", o: ["c2a", "c2b", "c2c", "c2e"],
      scenario: "Ferrand Co makes commercial fitness equipment. Until 20X5 it only sold machines outright to gyms. From 1 April 20X6 it has also rented machines to gyms on three-year contracts: a monthly fee, collected by direct debit, covers the machine and its servicing, and the machines stay Ferrand's property. Many customers who used to buy machines now rent them. Ferrand spent $19.0m on a rental fleet in 20X6, financed partly by a $12.5m loan taken out on 1 January 20X6; the fleet's carrying amount at 31 December 20X6 is $17.1m. Its depreciation and servicing costs are in cost of sales. Contracts signed by the year end will bring in a further $27.6m of rental income over their remaining terms. The statement of cash flows for 20X6 shows net cash from operating activities of $7.87m, rental fleet purchases of $19.0m, the new loan of $12.5m and dividends paid of $1.2m. The chief executive says the change 'has made us a better business: higher margins and fewer bad debts'.",
      table: {
        caption: "Ferrand Co: extracts, years ended 31 December ($'000)",
        head: ["Item", "20X6", "20X5"],
        rows: [
          ["Revenue: equipment sales", "18,000", "30,000"],
          ["Revenue: rentals", "8,400", "–"],
          ["Cost of sales: equipment sales", "(12,780)", "(21,000)"],
          ["Cost of sales: rentals", "(4,200)", "–"],
          ["Operating expenses", "(5,100)", "(4,800)"],
          ["Finance costs", "(900)", "(250)"],
          ["Property, plant and equipment", "25,700", "9,000"],
          ["Inventory", "3,500", "5,200"],
          ["Trade receivables", "3,600", "5,750"],
          ["Cash", "1,770", "1,600"],
          ["Equity", "16,410", "15,050"],
          ["Loans", "15,000", "2,500"],
          ["Trade payables", "2,300", "3,400"],
          ["Current tax payable", "860", "600"]
        ]
      },
      items: [
        {
          id: "cr-c2-04-1", type: "fill", marks: 4, diff: 1, unit: "20X6",
          stem: "Calculate the following ratios for Ferrand Co for 20X6. ROCE uses profit before financing and income taxes (Ferrand has no investing income, so this is its operating profit). Capital employed is equity plus loans; debt for gearing is the loans.",
          lines: [
            { t: "Return on capital employed (%, one decimal place)", gap: { value: 13.8, dp: 1 } },
            { t: "Net asset turnover (times, two decimal places)", gap: { value: 0.84, dp: 2 } },
            { t: "Gearing, debt ÷ equity (%, one decimal place)", gap: { value: 91.4, dp: 1 } },
            { t: "Interest cover (times, one decimal place)", gap: { value: 4.8, dp: 1 } }
          ],
          steps: [
            "Revenue = 18,000 + 8,400 = 26,400; cost of sales = 12,780 + 4,200 = 16,980; operating profit = 26,400 − 16,980 − 5,100 = 4,320.",
            "Capital employed = 16,410 + 15,000 = 31,410; ROCE = 4,320 ÷ 31,410 x 100 = 13.8%.",
            "Net asset turnover = 26,400 ÷ 31,410 = 0.84 times.",
            "Gearing = 15,000 ÷ 16,410 x 100 = 91.4%.",
            "Interest cover = 4,320 ÷ 900 = 4.8 times."
          ],
          why: "Operating profit, here also profit before financing and income taxes, is found first from the two revenue lines and costs; the ratios then use it with capital employed, equity, debt and finance costs.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-c2-04-2", type: "fill", marks: 4, diff: 2, unit: "20X6",
          stem: "Calculate the following for 20X6 to compare Ferrand's two lines of business.",
          lines: [
            { t: "Gross profit margin on equipment sales (%, one decimal place)", gap: { value: 29, dp: 1 } },
            { t: "Gross profit margin on rentals (%, one decimal place)", gap: { value: 50, dp: 1 } },
            { t: "Rentals as a percentage of total revenue (%, one decimal place)", gap: { value: 31.8, dp: 1 } },
            { t: "Rental revenue ÷ rental fleet carrying amount (times, two decimal places)", gap: { value: 0.49, dp: 2 } }
          ],
          steps: [
            "Equipment sales: (18,000 − 12,780) ÷ 18,000 x 100 = 5,220 ÷ 18,000 = 29.0%.",
            "Rentals: (8,400 − 4,200) ÷ 8,400 x 100 = 50.0%.",
            "Rentals' share = 8,400 ÷ 26,400 x 100 = 31.8%.",
            "Rental fleet turnover = 8,400 ÷ 17,100 = 0.49 times."
          ],
          why: "Splitting the results by business line shows that the rental line earns a much higher margin but needs far more assets for each $1 of revenue.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-c2-04-3", type: "write", marks: 12, diff: 3,
          stem: "Using your answers to tasks 1 and 2, the ratios below and the information in the scenario, assess Ferrand Co's performance and financial position for 20X6 compared with 20X5, and comment on the chief executive's statement.",
          table: {
            caption: "Ferrand Co: ratios",
            head: ["Ratio", "20X6", "20X5"],
            rows: [
              ["Gross profit margin (all revenue)", "35.7%", "30.0%"],
              ["Operating profit margin", "16.4%", "14.0%"],
              ["Return on capital employed", "Your answer to task 1", "23.9%"],
              ["Net asset turnover", "Your answer to task 1", "1.71 times"],
              ["Receivables collection period", "50 days", "70 days"],
              ["Inventory holding period", "75 days", "90 days"],
              ["Payables payment period", "49 days", "59 days"],
              ["Current ratio", "2.81:1", "3.14:1"],
              ["Gearing (debt ÷ equity)", "Your answer to task 1", "16.6%"],
              ["Interest cover", "Your answer to task 1", "16.8 times"]
            ]
          },
          guide: [
            { p: "Revenue fell by 12% (from $30.0m to $26.4m): equipment sales fell by 40% as customers moved to renting, and rentals ran for only nine months.", m: 2 },
            { p: "The overall gross margin rose from 30.0% to 35.7%: explains it by the much higher rental margin, while the equipment margin itself slipped slightly (own task 2 figures).", m: 1 },
            { p: "Operating margin rose from 14.0% to 16.4% and operating profit rose slightly ($4.2m to $4.32m): the 'higher margins' claim is true.", m: 1 },
            { p: "Notes the sharp fall in ROCE from 23.9% and in net asset turnover from 1.71 times (own task 1 figures), and explains it: the rental model needs far more capital for each $1 of revenue, as the fleet earns well under its carrying amount in a year (own task 2 figure).", m: 2 },
            { p: "Rentals ran for nine months only, so a full year (about $11.2m) and the $27.6m of contracted future income give recurring, predictable revenue that should lift turnover and ROCE.", m: 1 },
            { p: "Receivables days fell from 70 to 50 with direct debit collection, which supports the 'fewer bad debts' claim; inventory days also fell (90 to 75) as fewer machines are held for sale.", m: 1 },
            { p: "Payables days fell from 59 to 49 and liquidity remains strong (current ratio 2.81:1); operating cash of $7.87m was high, partly from one-off releases of working capital.", m: 1 },
            { p: "The fleet was financed largely by debt: notes the steep rise in gearing from 16.6% and the fall in interest cover from 16.8 times (own task 1 figures); profit before tax fell from $3.95m to $3.42m.", m: 2 },
            { p: "Risks of the new model: gyms may end contracts or fail, machines may wear out or date faster than their depreciation assumes, and servicing costs fall on Ferrand.", m: 1 },
            { p: "Other information needed: contract cancellation terms, the fleet's expected life and resale values, and rental demand and renewal rates.", m: 1 },
            { p: "Balanced conclusion: margins and cash collection are better, but return on capital and financial risk are worse in the short term; the change will be proved by full-year and renewal results.", m: 1 }
          ],
          model: "Performance. Revenue fell by 12%, from $30.0m to $26.4m. Equipment sales fell by 40% as customers switched to renting, and the new rental line, which ran for only nine months, brought in $8.4m. The chief executive is right that margins are higher. The gross margin rose from 30.0% to 35.7% because rentals earn 50.0%, against 29.0% on equipment sales, which slipped slightly from 30.0%. The operating margin rose from 14.0% to 16.4%, and operating profit rose a little, from $4.2m to $4.32m.\n\nThe cost of the change is capital. Ferrand now owns a rental fleet with a carrying amount of $17.1m that earned only 0.49 times its value in revenue. Net asset turnover therefore halved, from 1.71 to 0.84 times, and ROCE fell from 23.9% to 13.8%, despite the better margin. Part of this is timing: the fleet is in capital employed in full but earned for only nine months. A full year of rentals would be about $11.2m, and contracts already signed promise $27.6m more over their terms, so revenue should now be more recurring and predictable and ROCE should recover in part. Even so, renting will probably always need more capital for each $1 of revenue than selling.\n\nWorking capital and cash. Collecting by direct debit has cut receivables days from 70 to 50, which supports the claim of fewer bad debts, and inventory days fell from 90 to 75 as fewer machines are held for sale. Payables days fell from 59 to 49. Liquidity remains strong, with a current ratio of 2.81:1. Operating cash flow of $7.87m was high, but part of it came from releasing inventory and receivables, which will not be repeated.\n\nFinancial position. The fleet cost $19.0m and was paid for largely by the new $12.5m loan. Gearing rose from 16.6% to 91.4% and interest cover fell from 16.8 to 4.8 times; profit before tax actually fell, from $3.95m to $3.42m, because of the higher interest. Ferrand is now much more exposed to a fall in profit or a rise in interest rates. The new model also brings new risks: gyms may cancel or fail, machines may wear out or go out of date faster than their depreciation assumes, and Ferrand bears the servicing costs. Shareholders should ask for the contracts' cancellation terms, the fleet's expected life and resale values, and renewal rates.\n\nConclusion. The chief executive's claims about margins and bad debts are supported, but 'a better business' is not yet proven. Return on capital has fallen and financial risk has risen sharply. The change will be justified only if full-year rental income, renewals and the life of the machines bear out the plan.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "cr-c2-05", area: "c", o: ["c2a", "c2b", "c2c"],
      scenario: "Calloway Co makes industrial pumps. It has asked its bank to raise its overdraft limit and to lend a further $5.0m, at 10% a year, for a new production line. The bank has received the draft financial statements for the year ended 31 December 20X7 below. Notes: (1) On 1 January 20X7 Calloway issued $10.0m of 5% convertible loan notes at par. On 31 December 20Y1 holders may convert them into equity shares or be repaid at par. The finance director recorded the whole $10.0m as a non-current liability and charged the 5% coupon paid on 31 December 20X7 as the finance cost. Similar loan notes without the right to convert would carry interest at 8%, and at that rate the liability component at issue is $8.8m. (2) Operating expenses for 20X7 are stated after crediting a foreign exchange gain of $0.9m on a large receivable from an overseas customer, settled in that customer's currency after it rose sharply against the dollar. Calloway rarely sells abroad. (3) The 10% bank loan of $8.0m is repayable in full on 30 June 20X9. (4) Calloway has no investing income, so its operating profit is also its profit before financing and income taxes. (5) Revenue grew mainly from price rises; the price of steel rose during 20X7 and Calloway offered customers longer credit to keep them.",
      table: {
        caption: "Calloway Co: draft extracts, years ended 31 December ($'000)",
        head: ["Item", "20X7", "20X6"],
        rows: [
          ["Revenue", "64,000", "56,000"],
          ["Cost of sales", "(44,800)", "(38,080)"],
          ["Operating expenses", "(11,500)", "(10,080)"],
          ["Operating profit", "7,700", "7,840"],
          ["Finance costs", "(1,300)", "(800)"],
          ["Equity", "30,000", "28,000"],
          ["5% convertible loan notes", "10,000", "–"],
          ["10% bank loan", "8,000", "8,000"],
          ["Inventory", "9,800", "7,200"],
          ["Trade receivables", "10,500", "8,000"],
          ["Cash at bank", "–", "1,100"],
          ["Trade payables", "7,900", "5,600"],
          ["Bank overdraft", "2,600", "–"]
        ]
      },
      items: [
        {
          id: "cr-c2-05-1", type: "fill", marks: 4, diff: 1, unit: "20X7 as drafted",
          stem: "Calculate the following ratios for Calloway Co for 20X7 from the draft figures. ROCE uses profit before financing and income taxes, and capital employed is equity plus the convertible loan notes and the bank loan. Gearing is debt ÷ equity, with debt the convertible loan notes and the bank loan.",
          lines: [
            { t: "Return on capital employed (%, one decimal place)", gap: { value: 16, dp: 1 } },
            { t: "Operating profit margin (%, one decimal place)", gap: { value: 12, dp: 1 } },
            { t: "Gearing, debt ÷ equity (%, one decimal place)", gap: { value: 60, dp: 1 } },
            { t: "Interest cover (times, one decimal place)", gap: { value: 5.9, dp: 1 } }
          ],
          steps: [
            "Capital employed = 30,000 + 10,000 + 8,000 = 48,000; ROCE = 7,700 ÷ 48,000 x 100 = 16.04%, so 16.0%.",
            "Operating profit margin = 7,700 ÷ 64,000 x 100 = 12.03%, so 12.0%.",
            "Gearing = (10,000 + 8,000) ÷ 30,000 x 100 = 60.0%.",
            "Interest cover = 7,700 ÷ 1,300 = 5.92, so 5.9 times."
          ],
          why: "Each ratio uses the formula the task gives; the draft figures still contain the errors and the one-off gain dealt with in task 2.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-c2-05-2", type: "fill", marks: 4, diff: 3, unit: "20X7 corrected",
          stem: "Correct the draft for the convertible loan notes (note 1), using the split at issue and the 8% rate, and then remove the one-off foreign exchange gain (note 2). Calculate the following. Gearing is again debt ÷ equity, with debt the liability component of the convertible notes and the bank loan.",
          lines: [
            { t: "Equity component of the convertible loan notes at issue ($'000)", gap: { value: 1200, dp: 0 } },
            { t: "Liability component at 31 December 20X7 ($'000)", gap: { value: 9004, dp: 0 } },
            { t: "Corrected gearing, debt ÷ equity (%, one decimal place)", gap: { value: 54.9, dp: 1 } },
            { t: "Underlying ROCE, without the foreign exchange gain, on corrected capital employed (%, one decimal place)", gap: { value: 14.2, dp: 1 } }
          ],
          steps: [
            "Equity component = 10,000 − 8,800 = 1,200 (Dr loan notes 1,200, Cr equity 1,200).",
            "Finance cost at 8% = 8% x 8,800 = 704; 500 charged, so a further 204 (Dr finance costs, Cr loan notes). Liability = 8,800 + 704 − 500 = 9,004.",
            "Corrected equity = 30,000 + 1,200 − 204 = 30,996. Debt = 9,004 + 8,000 = 17,004. Gearing = 17,004 ÷ 30,996 x 100 = 54.86%, so 54.9%.",
            "Corrected capital employed = 30,996 + 17,004 = 48,000, unchanged by the split. Underlying profit = 7,700 − 900 = 6,800. ROCE = 6,800 ÷ 48,000 x 100 = 14.17%, so 14.2%."
          ],
          why: "Under IAS 32 a convertible note is split into a liability (the present value of its payments at the rate for plain debt) and equity (the rest); the liability then carries the 8% effective rate. The one-off gain is removed to show the return Calloway's trade earns.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-c2-05-3", type: "write", marks: 12, diff: 3,
          stem: "Using your answers to tasks 1 and 2, the ratios below and the information in the scenario, assess Calloway Co's performance and financial position for 20X7 compared with 20X6, as the bank would see them, and advise the bank on Calloway's request.",
          table: {
            caption: "Calloway Co: ratios (20X7 corrected and without the one-off gain)",
            head: ["Ratio", "20X7", "20X6"],
            rows: [
              ["Return on capital employed", "Your answer to task 2", "21.8%"],
              ["Gross profit margin", "30.0%", "32.0%"],
              ["Operating profit margin", "10.6%", "14.0%"],
              ["Gearing (debt ÷ equity)", "Your answer to task 2", "28.6%"],
              ["Interest cover", "4.5 times", "9.8 times"],
              ["Current ratio", "1.93:1", "2.91:1"],
              ["Inventory holding period", "80 days", "69 days"],
              ["Receivables collection period", "60 days", "52 days"],
              ["Payables payment period", "64 days", "54 days"]
            ]
          },
          guide: [
            { p: "The draft overstates performance: the $0.9m exchange gain is one-off (Calloway rarely sells abroad) and should be excluded; with it out, the operating margin is 10.6%, not 12.0% (own task 1 figure), against 14.0% in 20X6.", m: 2 },
            { p: "The draft also understates finance costs by $204,000 and puts the whole convertible in debt: corrected, gearing is lower (own task 2 figure against own task 1 figure) but interest cover falls to 4.5 times.", m: 1 },
            { p: "Revenue grew by 14.3%, mainly from price rises, but the gross margin fell from 32.0% to 30.0%: the price rises did not cover the rise in steel costs.", m: 1 },
            { p: "Notes the fall in ROCE from 21.8% to the corrected underlying figure (own task 2 figure), from the lower margin; capital employed rose by $12.0m with the convertible issue but profit did not rise with it.", m: 1 },
            { p: "Liquidity has weakened: the current ratio fell from 2.91:1 to 1.93:1, and cash of $1.1m became an overdraft of $2.6m.", m: 1 },
            { p: "Working capital absorbed cash: receivables days rose from 52 to 60, consistent with the longer credit offered, and inventory days from 69 to 80, perhaps stock bought ahead of steel price rises.", m: 1 },
            { p: "Payables days rose from 54 to 64: Calloway seems to be paying suppliers later to fund its working capital, which may strain supply.", m: 1 },
            { p: "Gearing has roughly doubled from 28.6% (own task 2 figure) and interest cover has halved from 9.8 times; the bank's further $5.0m at 10% would add $0.5m of interest and cut cover to about 3.4 times on 20X7's underlying profit.", m: 1 },
            { p: "The $8.0m bank loan is repayable on 30 June 20X9, within 18 months: it will be a current liability at 31 December 20X8 and must be refinanced or repaid as well as the new borrowing.", m: 1 },
            { p: "The convertible notes bring a further risk: if holders do not convert in 20Y1 (for example if the share price is low), $10.0m of cash is needed to repay them.", m: 1 },
            { p: "The $10.0m raised was not obviously used for long-term assets: the bank should ask where it went, as the year still ended in overdraft.", m: 1 },
            { p: "Advice: lend only with conditions, for example security over the new production line, covenants on interest cover and gearing, and cash flow forecasts that show how the overdraft, the 20X9 loan and the new loan will be serviced.", m: 1 },
            { p: "Further information: cash flow statement and forecasts, the expected return on the new line, the age profile of receivables and the plan for passing on steel costs.", m: 1 }
          ],
          model: "Performance. The draft figures flatter Calloway. Operating expenses are stated after a $0.9m foreign exchange gain on one receivable from an overseas customer; Calloway rarely sells abroad, so the gain will not recur and should be left out. Without it the operating margin is 10.6%, not the 12.0% the draft shows, against 14.0% in 20X6. The convertible loan notes were also recorded wrongly: the finance cost should be 8% on the $8.8m liability component, $704,000, not the $500,000 coupon, so profit before tax is overstated by $204,000. Revenue grew by 14.3%, mainly from price rises, but the gross margin fell from 32.0% to 30.0%, so the rises did not keep pace with the cost of steel. ROCE on the corrected figures and without the one-off gain fell from 21.8% to 14.2%: capital employed rose by $12.0m, mostly from the convertible issue, while underlying profit fell.\n\nPosition. Liquidity has clearly weakened. The current ratio fell from 2.91:1 to 1.93:1 and a cash balance of $1.1m has become an overdraft of $2.6m. Working capital has absorbed cash: receivables days rose from 52 to 60, as Calloway gave customers longer credit to keep them, and inventory days rose from 69 to 80, perhaps from buying steel ahead of further price rises. Payables days rose from 54 to 64, which suggests Calloway is paying its own suppliers later to make up the shortfall. Splitting the convertible notes correctly puts $1.2m into equity, so corrected gearing is 54.9% rather than the 60.0% the draft shows; even so it has almost doubled from 28.6%. Interest cover on the corrected, underlying figures has halved from 9.8 to 4.5 times. The bank's new loan of $5.0m at 10% would add $0.5m of interest, cutting cover to about 3.4 times on 20X7's profit. The existing $8.0m bank loan is repayable on 30 June 20X9 and will be a current liability within a year; if the convertible holders do not convert in 20Y1, a further $10.0m will be needed. It is also unclear what the $10.0m raised in 20X7 was spent on, since the year still ended in overdraft.\n\nAdvice. Calloway is still profitable, but its underlying performance has fallen, it is short of cash and its borrowing and repayment commitments are growing. The bank should not lend on the strength of the draft figures. It should ask for a cash flow statement and forecasts covering the overdraft, the 20X9 repayment and the new loan, the expected return on the new production line, an aged list of receivables and Calloway's plan to recover steel costs in its prices. Any further lending should be secured on the new line, with covenants on interest cover and gearing, and the overdraft limit should be raised only if the forecasts show it falling as working capital is brought back under control.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "cr-c2-06", area: "c", o: ["c2a", "c2b", "c2c"],
      scenario: "Brightmere Co makes kitchen appliances and wants to secure its supply of electric motors by buying shares in a motor maker. Its board must choose between two offers. Offer 1: 60% of the equity shares of Ardley Co for $14.0m; Ardley's directors, who own the other 40%, would stay on to run it. Offer 2: 45% of the equity shares of Bexon Co for $13.5m; the other 55% is owned by Corvex Co, an engineering group, which appoints five of Bexon's seven directors and would continue to set Bexon's prices and production plans, while Brightmere would appoint two directors. Both companies make the motors Brightmere needs, and Brightmere's board wants to decide what the company it invests in produces and who it sells to, so that Brightmere's own orders come first. Notes: (1) One customer takes 40% of Ardley's sales, under a contract that ends in 20X9. (2) Ardley's loan of $9.0m is repayable in March 20X9 and will need refinancing. (3) Bexon's investment income is rent on a warehouse it lets to Corvex, in the investing category; 15% of Bexon's revenue is sales to Corvex at prices Corvex sets. Extracts for the year ended 30 June 20X7 are below.",
      table: {
        caption: "Extracts for the year ended 30 June 20X7 ($'000)",
        head: ["Item", "Ardley Co", "Bexon Co"],
        rows: [
          ["Revenue", "24,000", "30,000"],
          ["Cost of sales", "(15,600)", "(21,600)"],
          ["Operating expenses", "(4,800)", "(5,100)"],
          ["Operating profit", "3,600", "3,300"],
          ["Investment income", "–", "300"],
          ["Profit before financing and income taxes", "3,600", "3,600"],
          ["Finance costs", "(900)", "(150)"],
          ["Equity", "12,000", "19,000"],
          ["Loans (non-current)", "9,000", "1,000"],
          ["Current assets", "5,200", "6,300"],
          ["Current liabilities", "4,000", "3,500"]
        ]
      },
      items: [
        {
          id: "cr-c2-06-1", type: "fill", marks: 6, diff: 2, unit: "20X7",
          stem: "Calculate the following ratios for each company. ROCE uses profit before financing and income taxes, and capital employed is equity plus loans. Gearing is debt ÷ equity, with debt the loans.",
          lines: [
            { t: "Return on capital employed", head: true },
            { t: "Ardley (%, one decimal place)", gap: { value: 17.1, dp: 1 } },
            { t: "Bexon (%, one decimal place)", gap: { value: 18, dp: 1 } },
            { t: "Operating profit margin", head: true },
            { t: "Ardley (%, one decimal place)", gap: { value: 15, dp: 1 } },
            { t: "Bexon (%, one decimal place)", gap: { value: 11, dp: 1 } },
            { t: "Gearing, debt ÷ equity", head: true },
            { t: "Ardley (%, one decimal place)", gap: { value: 75, dp: 1 } },
            { t: "Bexon (%, one decimal place)", gap: { value: 5.3, dp: 1 } }
          ],
          steps: [
            "ROCE: Ardley 3,600 ÷ (12,000 + 9,000) = 3,600 ÷ 21,000 x 100 = 17.14%, so 17.1%; Bexon 3,600 ÷ (19,000 + 1,000) = 3,600 ÷ 20,000 x 100 = 18.0%.",
            "Operating margin: Ardley 3,600 ÷ 24,000 x 100 = 15.0%; Bexon 3,300 ÷ 30,000 x 100 = 11.0%.",
            "Gearing: Ardley 9,000 ÷ 12,000 x 100 = 75.0%; Bexon 1,000 ÷ 19,000 x 100 = 5.26%, so 5.3%."
          ],
          why: "Bexon's ROCE includes its rental income, which sits in the investing category below operating profit; on operating profit alone it would be 16.5%, below Ardley's.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-c2-06-2", type: "write", marks: 4, diff: 2,
          stem: "Explain whether each offer would give Brightmere control, and how each investment would be shown in Brightmere's consolidated financial statements.",
          guide: [
            { p: "Control (IFRS 10) means power over the investee's relevant activities, exposure to variable returns from it, and the ability to use that power to affect those returns.", m: 1 },
            { p: "60% of Ardley gives a majority of the votes and the power to appoint its board, so Ardley would be a subsidiary.", m: 1 },
            { p: "Ardley would be consolidated line by line from the date of acquisition, with goodwill and a 40% non-controlling interest.", m: 1 },
            { p: "At Bexon, Corvex holds 55% and appoints five of seven directors, so Corvex controls Bexon; Brightmere's 45% and two directors give significant influence, not control.", m: 1 },
            { p: "Bexon would be an associate, equity accounted: one line at cost plus Brightmere's share of post-acquisition profits, and its share of profit in the investing category.", m: 1 },
            { p: "Only Offer 1 lets Brightmere direct production and sales so that its own orders come first; at Bexon, Corvex sets prices and plans.", m: 1 }
          ],
          model: "Under IFRS 10 an investor controls an investee when it has power over the activities that affect the investee's returns, is exposed to variable returns from it and can use its power to affect those returns. Buying 60% of Ardley's shares gives Brightmere a majority of the votes and so the power to appoint Ardley's board and direct its activities. Ardley would be a subsidiary, consolidated line by line from the acquisition date, with goodwill recognised and the 40% held by Ardley's directors shown as a non-controlling interest. At Bexon, Corvex would own 55% and appoint five of the seven directors, so Corvex, not Brightmere, controls Bexon. Brightmere's 45% holding and two board seats would give it significant influence, so Bexon would be an associate. It would be equity accounted: one line in the statement of financial position at cost plus Brightmere's share of Bexon's post-acquisition profits less dividends received, and one line in the investing category for its share of profit. Only Offer 1 would let Brightmere decide what the company produces and who it sells to.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-c2-06-3", type: "write", marks: 10, diff: 3,
          stem: "Using your answers to task 1, the information in the scenario and your answer to task 2, compare the performance and financial position of Ardley Co and Bexon Co, and recommend which offer Brightmere should accept.",
          table: {
            caption: "Further ratios for the year ended 30 June 20X7",
            head: ["Ratio", "Ardley Co", "Bexon Co"],
            rows: [
              ["Gross profit margin", "35.0%", "28.0%"],
              ["Interest cover", "4.0 times", "24.0 times"],
              ["Current ratio", "1.30:1", "1.80:1"],
              ["Price paid per 1% of the shares", "$0.23m", "$0.30m"]
            ]
          },
          guide: [
            { p: "Notes that Bexon's ROCE is higher (own task 1 figures) only because of the $300,000 rent from Corvex; on operating profit alone Bexon earns 16.5%, below Ardley.", m: 2 },
            { p: "Ardley is more profitable on its trade: gross margin 35.0% against 28.0%, and a higher operating margin (own task 1 figures).", m: 1 },
            { p: "Bexon's margin may be held down by its sales to Corvex at prices Corvex sets (15% of revenue), so its own figures are partly shaped by its controlling shareholder.", m: 1 },
            { p: "Ardley is far more highly geared (own task 1 figures) with interest cover of only 4.0 times against 24.0 times, and its $9.0m loan must be refinanced by March 20X9, a risk to its liquidity.", m: 2 },
            { p: "Ardley's liquidity is weaker: current ratio 1.30:1 against 1.80:1.", m: 1 },
            { p: "Ardley depends on one customer for 40% of its sales under a contract ending in 20X9; Brightmere's own orders could replace some of that if it controls production.", m: 1 },
            { p: "Price: Ardley's shares cost less per 1% ($0.23m against $0.30m); Brightmere's share of profit before tax is about $1.62m for $14.0m from Ardley against about $1.55m for $13.5m from Bexon, a similar return.", m: 1 },
            { p: "Strategic fit: only Ardley gives control (task 2), so only Ardley lets Brightmere put its own supply first, the purpose of the investment.", m: 1 },
            { p: "A clear recommendation: Offer 1, Ardley, because it gives control and better trading margins, provided the loan refinancing and the main customer's contract are investigated first.", m: 1 },
            { p: "Further information: cash flow forecasts and refinancing terms for Ardley, the customer contract's renewal prospects, motor quality and capacity, and several years of results for both.", m: 1 }
          ],
          model: "Performance. On the reported figures Bexon's ROCE of 18.0% is slightly above Ardley's 17.1%, but Bexon's return includes $300,000 of rent from letting a warehouse to Corvex, which is investing income rather than motor making. On its operating profit alone Bexon earns 16.5%, below Ardley. Ardley is the more profitable manufacturer: its gross margin is 35.0% against 28.0% and its operating margin 15.0% against 11.0%. Bexon's margins may also be shaped by Corvex, which buys 15% of Bexon's output at prices it sets itself.\n\nPosition. Ardley is much riskier financially. Its gearing is 75.0% against Bexon's 5.3%, and its interest cover is only 4.0 times against 24.0 times. Its $9.0m loan must be refinanced by March 20X9, and its current ratio of 1.30:1 is weaker than Bexon's 1.80:1, so Brightmere may need to support Ardley's financing. Ardley also depends on one customer for 40% of its sales under a contract ending in 20X9, although Brightmere's own orders could take up some of that capacity.\n\nPrice and return. Ardley's offer costs about $0.23m for each 1% of the company, against $0.30m at Bexon. Brightmere's share of profit before tax would be about $1.62m for $14.0m at Ardley and about $1.55m for $13.5m at Bexon, so the expected returns are similar.\n\nRecommendation. The decisive point is control. Brightmere wants to decide what its investee produces and who it sells to; only the 60% holding in Ardley gives it that power, while at Bexon Corvex would keep control and set prices and plans. Ardley also has the better trading margins. I recommend Offer 1, provided Brightmere first examines Ardley's cash flow forecasts and refinancing options for the March 20X9 loan and the prospects for its main customer's contract, and confirms that Ardley's motors meet its quality and volume needs.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
