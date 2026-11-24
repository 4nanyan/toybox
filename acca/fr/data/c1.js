// ACCA FR part C1: Limits of financial statements. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FR_DATA = window.ACCA_FR_DATA || {}).c1 = {
  lessons: {
    c1a: {
      cap: "Past is no forecast",
      tldr: "Statements report what has happened. One-off items, changes in the business and the economy, and historical cost make them a weak forecast.",
      icon: "chart",
      points: [
        { h: "Backward-looking", t: "Financial statements report **past** transactions and events. Users, such as investors and lenders, want to judge **future** profits and cash flows." },
        { h: "One-off items", t: "A gain on selling a building, a large lawsuit cost or a restructuring charge will not repeat. **Underlying** profit, without them, is a better starting point for a forecast." },
        { h: "The business changes", t: "A division sold or closed, a subsidiary bought part way through the year, a new product or a lost customer: next year's results come from a **different business**." },
        { h: "The economy changes", t: "Interest rates, exchange rates, inflation, competition and demand move. A trend that held in the past may not continue." },
        { h: "Historical cost", t: "Assets are often shown at what they cost years ago. With **rising prices**, depreciation is low and assets look small, so returns look higher than replacement would allow." },
        { h: "IFRS helps a little", t: "**Discontinued operations** are shown apart (IFRS 5), material items are disclosed on their own, and events after the year end may be disclosed, so users can adjust." },
        { h: "What users do", t: "Take out one-offs, look at several years' trends, read the notes and the management commentary, and use **forecasts** and non-financial information alongside." }
      ],
      visual: {
        kind: "compare", title: "Why last year may not repeat",
        cols: ["What happened", "Why it may not repeat"],
        rows: [
          { h: "One-off gain or cost", cells: ["Raised or lowered profit once", "It will not recur"] },
          { h: "Business sold or bought", cells: ["Part-year results only", "Next year covers a different group"] },
          { h: "Economy moves", cells: ["Rates and demand last year", "Rates and demand next year differ"] },
          { h: "Historical cost", cells: ["Old asset costs, low depreciation", "Replacing assets will cost more"] },
          { h: "Events after year end", cells: ["Not in the year's figures", "Will shape next year's results"] }
        ]
      },
      terms: [
        { t: "Historical cost", d: "The amount paid for an asset when it was acquired, less depreciation, without later changes in its value." },
        { t: "Underlying profit", d: "Profit with one-off and non-recurring items taken out, used to judge what the business normally earns." },
        { t: "Discontinued operation", d: "A part of an entity that has been sold or is held for sale and is a separate major line of business or area." },
        { t: "Trend analysis", d: "Comparing the same figures or ratios over several years to see the direction of change." }
      ],
      example: {
        scenario: "Morwenstow Co's operating profit rose from $2.4m to $4.2m. The $4.2m includes a $1.5m gain on selling its old head office. Since the year end, it has lost a customer that gave it profit of about $0.4m a year.",
        steps: [
          "Take out the one-off gain: $4.2m - $1.5m = $2.7m of underlying operating profit.",
          "Underlying growth = ($2.7m - $2.4m) / $2.4m = 12.5%, not the 75% the headline suggests.",
          "The lost customer will reduce next year's profit by about $0.4m: $2.7m - $0.4m = $2.3m.",
          "Next year, the company will also pay rent on new offices, which the past figures do not show."
        ],
        answer: "A forecast built on the reported $4.2m would be far too high; the past figures need adjusting before they can guide the future."
      },
      traps: [
        { wrong: "Audited figures predict the future well.", right: "An audit says the past is fairly shown; it says nothing about what will happen next." },
        { wrong: "Profit growth will continue at the same rate.", right: "One-offs, acquisitions and the economy can explain a rise that will not repeat." },
        { wrong: "Historical cost shows what assets are worth.", right: "It shows what they cost; in times of rising prices it understates their current value." },
        { wrong: "Discontinued operations can be ignored.", right: "Separating them helps: continuing operations are the better base for a forecast." }
      ],
      check: {
        q: "Which item in last year's profit is the weakest guide to next year's profit?",
        options: ["Revenue from long-term customers", "A one-off gain on selling land", "Salaries of permanent staff"],
        answer: 1,
        why: "A one-off gain will not recur, so it should be taken out before forecasting."
      }
    },
    c1b: {
      cap: "Shaping the figures",
      tldr: "Choices, estimates and the timing or form of transactions let managers flatter profit or position; IFRS limits this but cannot stop it.",
      icon: "warning",
      points: [
        { h: "Why managers do it", t: "Bonuses tied to profit, **loan covenants** on gearing or interest cover, a share issue or sale of the company coming up, or meeting market expectations." },
        { h: "Estimates", t: "Longer useful lives, smaller allowances for receivables, lower provisions or less inventory write-down **raise profit**. Each needs judgement, so it can be bent." },
        { h: "Policy choices", t: "Revaluing property raises equity, so **gearing falls**; it also lowers ROCE and raises depreciation. Capitalising development costs raises profit now and lowers it later." },
        { h: "Window dressing", t: "Transactions timed around the year end: paying suppliers or chasing customers just before it, or **delaying payments** to show more cash, then reversing after the year end." },
        { h: "Substance over form", t: "A 'sale' of goods that must be **bought back** at a higher price is really a secured loan. IFRS 15 and IFRS 9 make it a liability, not revenue." },
        { h: "Off-balance sheet", t: "IFRS 16 puts most leases on the statement of financial position, and receivables factored **with recourse** stay on it. Less can be hidden than before, not nothing." },
        { h: "Big bath and smoothing", t: "Overstating costs or provisions in a bad year, then releasing them later, makes profit look steadier or rising. IAS 37 allows a provision only for a present obligation." }
      ],
      visual: {
        kind: "compare", title: "Common ways to flatter the figures",
        cols: ["Method", "Ratio flattered", "IFRS limit"],
        rows: [
          { h: "Longer asset lives", cells: ["Estimate", "Profit, ROCE", "Lives must be realistic"] },
          { h: "Revalue property", cells: ["Policy choice", "Gearing", "All assets in the class"] },
          { h: "Sale and repurchase", cells: ["Form of deal", "Revenue, gearing", "Treated as a loan"] },
          { h: "Pay creditors before year end", cells: ["Timing", "Current ratio", "None: disclosure only"] },
          { h: "Excess provisions", cells: ["Estimate", "Later profits", "Present obligation needed"] }
        ]
      },
      terms: [
        { t: "Creative accounting", d: "Using the choices and judgements in accounting rules to make results look the way managers want." },
        { t: "Window dressing", d: "Arranging transactions around the year end to make the statements look better than normal." },
        { t: "Loan covenant", d: "A condition in a loan agreement, such as a maximum gearing ratio, that the borrower must keep to." },
        { t: "Substance over form", d: "Reporting a transaction by its economic reality, not its legal form." },
        { t: "Income smoothing", d: "Moving profit between years so that it looks steadier than it is." }
      ],
      example: {
        scenario: "Just before its year end, Calstock Co has current assets of $600,000, including cash of $120,000, and current liabilities of $400,000. The directors use $100,000 of the cash to pay suppliers early.",
        steps: [
          "Current ratio before = $600,000 / $400,000 = 1.50:1.",
          "After the payment: current assets $500,000, current liabilities $300,000.",
          "Current ratio after = $500,000 / $300,000 = 1.67:1.",
          "The business is no better off: it has less cash and owes less by the same amount."
        ],
        answer: "Paying creditors early raises a current ratio above 1:1 without any real improvement: a classic piece of window dressing."
      },
      traps: [
        { wrong: "IFRS stops all creative accounting.", right: "IFRS narrows the choices, but estimates and timing still leave room." },
        { wrong: "A sale is always revenue.", right: "If the seller must buy the goods back at a higher price, it is a secured loan." },
        { wrong: "Revaluing only helps.", right: "Gearing falls, but ROCE falls and depreciation rises." },
        { wrong: "More provisions means more prudence.", right: "Excess provisions can be released later to boost profit; IAS 37 requires a present obligation." }
      ],
      check: {
        q: "A manager extends the useful lives of all machines from 5 to 8 years. What is the effect on this year's profit?",
        options: ["It rises", "It falls", "It does not change"],
        answer: 0,
        why: "Longer lives spread cost over more years, so the depreciation charge falls and profit rises."
      }
    },
    c1c: {
      cap: "Untypical year ends",
      tldr: "A year-end snapshot can be far from normal: seasonal trade, big purchases or share issues near the date distort the ratios.",
      icon: "flag",
      points: [
        { h: "A snapshot", t: "The statement of financial position shows balances on **one day**. If that day is not typical, every ratio built from it misleads." },
        { h: "Seasonal trade", t: "Businesses often choose their **quietest** month as the year end. Inventory, receivables and payables are then low, so working-capital days look short and the current ratio unrepresentative." },
        { h: "Big purchase near the year end", t: "New assets bought just before the year end are in **capital employed**, but have earned almost no profit yet: ROCE and asset turnover fall." },
        { h: "Finance raised near the year end", t: "A share issue or loan just before the year end swells cash and capital employed with no profit yet earned from it." },
        { h: "Acquisitions", t: "A subsidiary bought late in the year is fully in the **consolidated statement of financial position**, but only its post-acquisition results are in profit or loss." },
        { h: "Using averages", t: "Where monthly or quarterly balances are known, **averages** give a fairer picture; opening plus closing over two is a rough substitute." }
      ],
      visual: {
        kind: "chart", type: "line", title: "Receivables through a seasonal year",
        x: "Month (1 = November, 12 = October)", y: "Receivables $m",
        series: [{ label: "Month-end receivables", points: [[1, 0.9], [2, 0.8], [3, 1.1], [4, 1.6], [5, 2.4], [6, 3.0], [7, 3.2], [8, 2.8], [9, 2.1], [10, 1.4], [11, 0.9], [12, 0.6]] }],
        note: "A 31 October year end catches the lowest balance of the year: year-end receivables days look far shorter than the average."
      },
      terms: [
        { t: "Seasonal business", d: "A business whose sales rise and fall at the same times each year, such as garden or holiday trade." },
        { t: "Receivables collection period", d: "Trade receivables divided by credit sales, times 365: the average days customers take to pay." },
        { t: "Asset turnover", d: "Revenue divided by capital employed (or net assets): how much revenue each $1 of capital produces." },
        { t: "Return on capital employed", d: "Profit before financing and income taxes divided by equity plus long-term debt, as a percentage." }
      ],
      example: {
        scenario: "Pendower Co sells garden furniture; its year ends at its quietest point. Credit sales were $7.3m. Year-end receivables were $0.4m, but the average of its month-end balances was $1.0m.",
        steps: [
          "Year-end receivables days = $0.4m / $7.3m x 365 = 20 days.",
          "Average receivables days = $1.0m / $7.3m x 365 = 50 days.",
          "The year-end figure suggests customers pay in under three weeks; on average they take seven weeks.",
          "Inventory and the current ratio will be distorted in the same way."
        ],
        answer: "Ratios on year-end balances flatter Pendower's credit control; the average balances give the true picture."
      },
      traps: [
        { wrong: "Year-end balances are the year's average.", right: "They are balances on one day, which may be the quietest of the year." },
        { wrong: "A fall in ROCE always means weaker management.", right: "Assets bought just before the year end raise capital employed before they earn any profit." },
        { wrong: "Short receivables days at the year end prove good credit control.", right: "In a seasonal business they may only show that few sales were made in the last months." }
      ],
      check: {
        q: "A toy retailer has its year end in January, after the Christmas peak. Its year-end inventory is most likely to be:",
        options: ["Higher than usual", "Lower than usual", "The same as the year's average"],
        answer: 1,
        why: "After the peak season, stock has been sold and not yet rebuilt, so the year-end balance is unusually low."
      }
    },
    c1d: {
      cap: "What groups hide",
      tldr: "Consolidated figures add the group up as one; they can hide weak subsidiaries, intra-group deals and where cash and debts sit.",
      icon: "layers",
      points: [
        { h: "One entity", t: "Consolidated statements present the parent and its subsidiaries **as if they were one business**. Strong and weak companies are added together." },
        { h: "Hidden weak spots", t: "A loss-making or highly geared subsidiary can be **masked** by profitable ones; group ratios show the average, not the spread." },
        { h: "Legal entities", t: "Lenders and suppliers deal with **separate companies**. A subsidiary's creditors cannot normally claim against the parent's assets, so they need its own statements." },
        { h: "Intra-group trading", t: "Sales, balances and profits between group companies are **eliminated**. A subsidiary that sells mainly to its parent may look busy alone but adds little to the group." },
        { h: "Transfer prices", t: "Prices and management charges between group companies need not be market rates. They **move profit** between companies, distorting each one's figures, though not the group's total." },
        { h: "Mixed industries", t: "A group in several industries cannot be compared with one **industry average**: its ratios blend different businesses." },
        { h: "Changes in the group", t: "A subsidiary bought or sold in the year is included only for part of it, so growth may come from **acquisitions**, not the existing business." }
      ],
      visual: {
        kind: "flow", title: "From separate companies to one group",
        steps: [
          { h: "Separate statements", t: "Parent and each subsidiary, each a legal entity" },
          { h: "Add line by line", t: "All assets, liabilities, income and expenses" },
          { h: "Eliminate", t: "Intra-group sales, balances, profits and dividends" },
          { h: "Group figures", t: "One entity: averages hide each company's position" }
        ]
      },
      terms: [
        { t: "Consolidated financial statements", d: "Statements of a group presented as those of a single economic entity." },
        { t: "Subsidiary", d: "An entity controlled by another entity, its parent." },
        { t: "Intra-group transaction", d: "A sale, loan, charge or dividend between companies of the same group, removed on consolidation." },
        { t: "Transfer price", d: "The price charged for goods or services between companies in the same group." },
        { t: "Organic growth", d: "Growth from the existing business, leaving out the effect of companies bought or sold." }
      ],
      example: {
        scenario: "Tamar group's revenue rose from $50m in 20X5 to $62m in 20X6. Tamar bought Lerryn Co on 1 July 20X6, and Lerryn's revenue since then, $8m, is included in the 20X6 figure.",
        steps: [
          "Reported growth = ($62m - $50m) / $50m = 24%.",
          "Revenue without Lerryn = $62m - $8m = $54m.",
          "Organic growth = ($54m - $50m) / $50m = 8%.",
          "Next year Lerryn will be in for 12 months, lifting revenue again without any growth in the existing business."
        ],
        answer: "Two-thirds of the reported 24% growth came from buying Lerryn; the existing business grew by only 8%."
      },
      traps: [
        { wrong: "A healthy group means every subsidiary is healthy.", right: "Group figures are totals; a weak subsidiary can hide inside them." },
        { wrong: "A subsidiary's creditors can rely on the group's assets.", right: "Each company is a separate legal entity; unless the parent guarantees the debt, they can only claim against the subsidiary." },
        { wrong: "Group revenue growth is all growth of the business.", right: "Acquisitions add revenue without the existing companies growing." },
        { wrong: "Intra-group prices affect group profit.", right: "They move profit between group companies; the eliminated total is unchanged." }
      ],
      check: {
        q: "A supplier is asked to give credit to a subsidiary of a large group. Which statements should it look at first?",
        options: ["The consolidated statements", "The subsidiary's own statements", "The parent's own statements"],
        answer: 1,
        why: "The supplier's contract is with the subsidiary, a separate legal entity, so its own position matters most."
      }
    }
  },
  questions: [
    // c1a: past figures as a guide to the future
    {
      id: "c1a-01", o: "c1a", type: "mc", marks: 2, diff: 1,
      stem: "Why are a company's published financial statements a limited guide to its future performance?",
      options: [
        "They are prepared on the accruals basis instead of the cash basis",
        "They report past events, and conditions in the future may differ",
        "They are audited, so they cannot include any estimates",
        "They show only the results of the parent, not the group"
      ],
      answer: 1,
      wrong: { 0: "The accruals basis gives a better measure of performance; it is not why the past is a weak forecast.", 2: "Audited statements contain many estimates; an audit does not make them forward-looking.", 3: "Consolidated statements include the whole group." },
      why: "Financial statements are historical: they record what has happened, while users want to judge future profits and cash flows, which depend on changing conditions.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-02", o: "c1a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following make Frithby Co's profit for 20X7 a weak guide to its profit for 20X8?",
      options: [
        "Its 20X7 profit includes a large gain on selling a warehouse",
        "Its 20X7 statements were prepared under IFRS",
        "It lost its largest customer shortly after the 20X7 year end",
        "Its auditors gave an unmodified opinion on the 20X7 statements",
        "It used the same accounting policies in 20X7 as in 20X6"
      ],
      answer: [0, 2],
      wrong: { 1: "Preparing statements under IFRS does not make them less useful as a starting point.", 3: "An unmodified opinion means the past is fairly shown; it does not weaken the figures as a base.", 4: "Consistent policies help comparison; they do not make the figures less useful." },
      why: "A one-off gain will not recur, and losing a major customer changes next year's revenue: both mean 20X7's profit will not simply repeat.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-03", o: "c1a", type: "mc", marks: 2, diff: 2,
      stem: "Halwell Co closed and sold its loss-making hotel division during the year and shows it as a discontinued operation. Why does this presentation help users forecast future profit?",
      options: [
        "It removes the division's losses from the statements altogether",
        "It shows the profit of the continuing business, which will carry on",
        "It restates the division's assets at fair value for next year",
        "It moves the division's results into other comprehensive income"
      ],
      answer: 1,
      wrong: { 0: "The losses are still shown, on a separate line, not removed.", 2: "The division has gone; there are no assets of it to restate for next year.", 3: "Discontinued operations are a single amount in profit or loss, not in other comprehensive income." },
      why: "IFRS 5 shows discontinued operations apart from continuing ones, so users can base forecasts on the part of the business that will still exist.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-04", o: "c1a", type: "mc", marks: 2, diff: 2,
      stem: "Prices in an economy have risen steadily for ten years. Linkinhorne Co carries its property, plant and equipment at historical cost. What effect does this most likely have on its reported return on capital employed?",
      options: [
        "It understates ROCE, because profits are shown at old prices",
        "It has no effect, because the inflation affects all companies",
        "It overstates ROCE, because assets and depreciation reflect old prices",
        "It understates ROCE, because capital employed is shown at current value"
      ],
      answer: 2,
      wrong: { 0: "Revenue and most costs are at current prices; it is depreciation and assets that are at old prices.", 1: "Companies with older assets are affected more, so the effect is not even.", 3: "Under historical cost, capital employed is at old cost, not current value." },
      why: "Old asset costs mean low depreciation (higher profit) and low capital employed, so ROCE looks higher than a business replacing its assets today would earn.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-05", o: "c1a", type: "match", marks: 2, diff: 2,
      stem: "Gulval Co is forecasting next year's profit from this year's results. Is each item likely to make this year's profit overstate or understate next year's?",
      rows: [
        "This year's profit includes a gain on selling a factory",
        "A new production line came into use on the last day of the year",
        "A long contract that gave high margins ended at the year end",
        "This year's profit is after a one-off legal settlement paid to a customer"
      ],
      cols: ["Overstates next year", "Understates next year"],
      answer: [0, 1, 0, 1],
      why: "A one-off gain and an ended contract will not recur, so this year's profit is too high a base. New capacity and a one-off cost mean next year should be better than this year shows.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-06", o: "c1a", type: "mc", marks: 2, diff: 1,
      stem: "Consider these two statements. 1: Under historical cost accounting, assets are shown at what it would cost to replace them today. 2: Comparing several years' figures shows trends, but a past trend may not continue. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false: historical cost is the original cost, not today's replacement cost.", 2: "Statement 1 is false, as historical cost shows the original price paid.", 3: "Statement 2 is true: trends help but changes in conditions can break them." },
      why: "Historical cost records what was paid when the asset was acquired. Trend analysis is useful but only as a starting point, since conditions change.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-07", o: "c1a", type: "mc", marks: 2, diff: 1,
      stem: "Financial statements are ________: they report transactions and events that have already happened. Which word correctly completes this sentence?",
      options: ["historical", "forward-looking", "forecasts", "budgets"],
      answer: 0,
      wrong: { 1: "Financial statements do not report future events; users must form their own view of those.", 2: "A forecast predicts the future; published statements report the past.", 3: "Budgets are internal plans for the future, not published financial statements." },
      why: "Financial statements are historical records of past performance and position, which is why they are a limited guide to the future.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-08", o: "c1a", type: "mc", marks: 2, diff: 2,
      stem: "Ladock Co, with a 31 December year end, bought all the shares of another company on 1 October 20X6. Its consolidated revenue for 20X6 includes three months of the new subsidiary's revenue. What should a user expect for 20X7?",
      options: [
        "Revenue growth in 20X7 partly due to twelve months of the subsidiary",
        "Revenue in 20X7 equal to 20X6, as the subsidiary is now included",
        "A fall in revenue in 20X7, as the acquisition costs are written off",
        "No effect on 20X7, as an acquisition affects only the year in which it occurs"
      ],
      answer: 0,
      wrong: { 1: "Only three months were included in 20X6; a full year in 20X7 adds about nine more months of revenue.", 2: "Acquisition costs are expensed in the year of the deal and do not reduce revenue.", 3: "The subsidiary's results are included in every later year, for the full year." },
      why: "A subsidiary is consolidated from the date control is gained. Twelve months in 20X7 instead of three will lift revenue without the existing business growing.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-09", o: "c1a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a reason why a company's past results may be a poor guide to its future results?",
      options: [
        "A new competitor has entered its main market",
        "Interest rates on its variable-rate loans have doubled",
        "Its past financial statements were audited",
        "It has closed one of its three factories"
      ],
      answer: 2,
      wrong: { 0: "New competition may lower future sales or margins, so the past may not repeat.", 1: "Higher interest rates will raise future finance costs above past levels.", 3: "Closing a factory changes the size of the business, so future results will differ." },
      why: "An audit gives assurance that the past is fairly shown. It is not a change in conditions, so it does not make past results less useful as a guide.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-10", o: "c1a", type: "mc", marks: 2, diff: 2,
      stem: "Morvah Co's operating profit for the year was $4.2m. This includes a one-off gain of $1.5m on selling its old head office. Which figure is the better starting point for forecasting next year's operating profit?",
      options: ["$4.2m", "$5.7m", "$1.5m", "$2.7m"],
      answer: 3,
      wrong: { 0: "This includes the one-off gain, which will not recur.", 1: "This adds the gain again instead of taking it out.", 2: "This is the one-off gain itself, not the profit from normal trading." },
      why: "Underlying profit, with the non-recurring gain removed, is $4.2m - $1.5m = $2.7m: the profit the business earned from its normal activities.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-11", o: "c1a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following IFRS requirements help users to judge a company's future results from its past ones?",
      options: [
        "Showing discontinued operations apart from continuing operations",
        "Measuring inventory at the lower of cost and net realisable value",
        "Disclosing material items of income and expense separately",
        "Recording foreign currency transactions at the spot rate",
        "Deducting government grants from the cost of an asset"
      ],
      answer: [0, 2],
      wrong: { 1: "This is a measurement rule; it does not separate what will recur from what will not.", 3: "This is how transactions are first recorded; it does not help users look ahead.", 4: "This is a presentation choice for grants, with no bearing on forecasting." },
      why: "Separating discontinued operations and material one-off items lets users see which results come from activities that will continue.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-12", o: "c1a", type: "mc", marks: 2, diff: 2,
      stem: "Shortly after its year end, the central bank raised interest rates sharply. Pelynt Co has a large variable-rate bank loan, and its interest cover last year was 6 times. What should a lender conclude?",
      options: [
        "Interest cover will stay at 6 times, as it is based on audited figures",
        "Interest cover will rise, as higher rates increase finance income",
        "Interest cover may fall, as next year's finance costs will be higher",
        "Interest cover is not affected by changes in interest rates"
      ],
      answer: 2,
      wrong: { 0: "Being audited does not protect a ratio from a change in conditions.", 1: "Pelynt is a borrower: higher rates raise its finance costs, not its income.", 3: "Interest cover is profit divided by finance costs, which rise with the rate on a variable loan." },
      why: "Last year's interest cover reflects last year's rates. With higher rates on a variable loan, finance costs rise and cover is likely to fall.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-13", o: "c1a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about using financial statements to predict future performance true or false?",
      rows: [
        "Showing discontinued operations apart from continuing ones helps users see the profit of the business that will carry on.",
        "Material events after the reporting period may be disclosed in the notes, helping users look ahead.",
        "Historical cost figures show the current value of a company's assets.",
        "A company's past profits guarantee its future profits if its policies stay the same."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "IFRS 5 separates discontinued operations so forecasts can start from the continuing business, and IAS 10 requires material non-adjusting events after the year end to be disclosed. Historical cost is what was paid, not current value, and nothing guarantees the future.",
      rev: ['solve', 'fact']
    },
    // c1b: how financial statements can be shaped
    {
      id: "c1b-01", o: "c1b", type: "mc", marks: 2, diff: 1,
      stem: "What is meant by window dressing?",
      options: [
        "Arranging transactions around the year end so the statements look better than usual",
        "Changing an accounting policy during the year and restating the comparative figures",
        "Correcting an error found in last year's financial statements",
        "Presenting the statements in an attractive, readable design"
      ],
      answer: 0,
      wrong: { 1: "A properly applied change of policy under IAS 8 is not window dressing.", 2: "Correcting an error is required by IAS 8; it does not flatter the figures.", 3: "The term is about the figures, not the design of the report." },
      why: "Window dressing means timing or arranging transactions near the reporting date, often reversed afterwards, to improve the look of the year-end position.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-02", o: "c1b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are examples of window dressing?",
      options: [
        "Delaying payments to suppliers so that the year-end bank balance is higher",
        "Choosing straight-line depreciation for all machines and using it every year",
        "Disclosing a contingent liability for a court case",
        "Chasing customers hard just before the year end, then easing off afterwards",
        "Writing down damaged inventory to its net realisable value"
      ],
      answer: [0, 3],
      wrong: { 1: "A policy applied consistently every year is not a year-end arrangement.", 2: "Disclosing a contingent liability is required by IAS 37 and gives more information, not less.", 4: "Writing down inventory follows IAS 2 and lowers profit; it is not flattering." },
      why: "Holding back supplier payments and pushing collections just before the year end are timing moves that make cash and working capital look better on one day.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-03", o: "c1b", type: "mc", marks: 2, diff: 3,
      stem: "Shortly before its year end, Treleigh Co 'sold' inventory costing $2m to a bank for $2.5m, agreeing to buy it back in six months for $2.65m. How should Treleigh account for this?",
      options: [
        "As revenue of $2.5m, with the inventory removed",
        "As revenue of $2.5m, disclosing the repurchase in a note",
        "As a loan of $2.5m, keeping the inventory, with $0.15m of finance cost over six months",
        "As a loan of $2.65m, with the inventory removed"
      ],
      answer: 2,
      wrong: { 0: "Treleigh must buy the goods back, so control has not passed: it is not a sale.", 1: "A note does not cure recording a financing deal as revenue.", 3: "The inventory stays with Treleigh, and the liability starts at the $2.5m received." },
      why: "With an obligation to repurchase at more than the sale price, the deal is a financing arrangement: the cash is a loan, the inventory stays, and the $0.15m difference is interest.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-04", o: "c1b", type: "mc", marks: 2, diff: 1,
      stem: "Probus Co's directors extend the estimated useful lives of its vehicles from four years to seven years, although nothing about the vehicles' use has changed. What is the effect on this year's financial statements?",
      options: [
        "Profit falls and the vehicles' carrying amount falls",
        "Profit rises and the vehicles' carrying amount rises",
        "Profit rises and the vehicles' carrying amount falls",
        "Neither profit nor the carrying amount changes"
      ],
      answer: 1,
      wrong: { 0: "Longer lives lower depreciation, so both profit and carrying amount rise.", 2: "Lower depreciation leaves a higher carrying amount, not a lower one.", 3: "A change of useful life changes the depreciation charged from now on." },
      why: "Spreading cost over more years lowers each year's depreciation: profit and the carrying amount both rise. With no real change in use, this shapes the figures.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-05", o: "c1b", type: "match", marks: 2, diff: 2,
      stem: "For each judgement made by Polperro Co's directors, state its effect on this year's profit.",
      rows: [
        "Extending the useful lives of its machines",
        "Lowering the allowance for receivables that may not be paid",
        "Raising its warranty provision",
        "Writing down more of its slow-moving inventory"
      ],
      cols: ["Raises profit", "Lowers profit"],
      answer: [0, 0, 1, 1],
      why: "Longer lives cut depreciation and a smaller allowance cuts the expense, raising profit. A bigger provision or inventory write-down is an extra expense, lowering profit.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-06", o: "c1b", type: "mc", marks: 2, diff: 2,
      stem: "Mevagissey Co is close to breaching a loan covenant that limits its gearing (debt to equity). Just before its year end it decides to revalue its properties upwards. Why might it do this?",
      options: [
        "To raise profit, as the revaluation gain is shown in profit or loss",
        "To reduce its debt, as the revaluation repays part of the loan",
        "To raise its return on capital employed",
        "To lower its gearing, as the surplus raises equity"
      ],
      answer: 3,
      wrong: { 0: "A revaluation gain on property in use goes to other comprehensive income and the revaluation surplus, not profit or loss.", 1: "A revaluation changes no cash and repays no debt.", 2: "A higher capital employed and higher depreciation lower ROCE." },
      why: "The revaluation surplus increases equity while debt is unchanged, so debt to equity falls, helping the company stay within its covenant.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-07", o: "c1b", type: "mc", marks: 2, diff: 2,
      stem: "Just before its year end, Calstock Co has current assets of $600,000, including cash of $120,000, and current liabilities of $400,000. It then uses $100,000 of the cash to pay suppliers. What is its current ratio after the payment?",
      options: ["1.50:1", "1.67:1", "1.25:1", "2.00:1"],
      answer: 1,
      wrong: { 0: "This is the ratio before the payment.", 2: "This reduces current assets by $100,000 but forgets that current liabilities also fall.", 3: "This reduces current liabilities but forgets that the cash paid out also reduces current assets." },
      why: "After paying, current assets are $500,000 and current liabilities $300,000: $500,000 / $300,000 = 1.67:1. Paying debts raises a ratio above 1:1 without any real gain.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-08", o: "c1b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: IFRS 16 Leases brings most leases onto the lessee's statement of financial position, making it harder to keep debt off it. 2: Receivables factored with recourse, where the company keeps the risk of non-payment, are removed from the statement of financial position. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: with recourse the risk stays with the company, so the receivables stay and the cash received is a liability.", 2: "Statement 2 is false: the receivables are not derecognised when their risk is kept.", 3: "Statement 1 is true: lessees recognise a right-of-use asset and a lease liability for most leases." },
      why: "IFRS 16 puts most lease debt on the statement of financial position. Factoring with recourse leaves the risks with the seller, so the receivables stay and a loan is shown.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-09", o: "c1b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following could give directors a reason to make their company's results look better than they are?",
      options: [
        "A bonus scheme paying the directors a share of profit",
        "A requirement to prepare the statements under IFRS",
        "A plan to sell new shares to investors next month",
        "An audit by a firm of registered auditors",
        "A rule that the statements be filed within six months"
      ],
      answer: [0, 2],
      wrong: { 1: "Following IFRS is a duty, not a reason to flatter the figures.", 3: "An audit is a check on the figures, which works against shaping them.", 4: "A filing deadline does not reward a better-looking result." },
      why: "Profit-linked pay and a coming share issue both reward a higher profit or a stronger position, so they create pressure to shape the figures.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-10", o: "c1b", type: "mc", marks: 2, diff: 3,
      stem: "Portloe Co capitalises its development costs as intangible assets, judging that IAS 38's criteria are met. A competitor with similar projects judges the criteria are not met and writes off all its costs. Which statement is correct?",
      options: [
        "Portloe's profit is higher now and lower in later years as the asset is amortised",
        "Portloe's profit is lower now, as capitalised costs are amortised at once",
        "Both companies' profits are the same, as IAS 38 removes all judgement",
        "The competitor's equity is higher, as nothing has been written off"
      ],
      answer: 0,
      wrong: { 1: "Amortisation starts when the product is available for use and spreads the cost; profit is higher now.", 2: "Whether the criteria are met is a judgement, so similar projects can be treated differently.", 3: "The competitor has expensed its costs, so its retained earnings and equity are lower." },
      why: "Capitalising moves the cost from this year's profit to later years' amortisation. Because the IAS 38 criteria need judgement, it can be used to shape profit.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-11", o: "c1b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following would NOT raise a company's bank balance at the year end?",
      options: [
        "Delaying payments to suppliers until after the year end",
        "Selling inventory to a bank with a promise to buy it back",
        "Recognising an impairment loss on goodwill",
        "Collecting customer debts early by offering a large discount"
      ],
      answer: 2,
      wrong: { 0: "Delaying payments keeps cash in the bank at the year end.", 1: "The cash received raises the bank balance, though it should be shown as a loan.", 3: "Early collection turns receivables into cash at the year end, even if the discount costs more than it is worth." },
      why: "An impairment of goodwill reduces profit and assets but moves no cash, so the bank balance is unchanged. The other three each bring cash in, or keep it, at the year end.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-12", o: "c1b", type: "mc", marks: 2, diff: 2,
      stem: "In her first year, the new chief executive of Lanreath Co sets up provisions for future costs far larger than the company is obliged to pay. If these are released in the next two years, what is the likely effect?",
      options: [
        "Profit is higher this year and lower in the next two",
        "Profit is unchanged in all three years",
        "Profit is lower in all three years",
        "Profit is lower this year and higher in the next two"
      ],
      answer: 3,
      wrong: { 0: "Setting up a provision is an expense, so this year's profit falls, not rises.", 1: "Creating and releasing provisions moves profit between years.", 2: "Releasing the excess provisions credits profit in later years." },
      why: "A 'big bath' charges excess costs in a year that can be blamed on others, then releases them to boost later profit. IAS 37 limits this by requiring a present obligation.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-13", o: "c1b", type: "match", marks: 2, diff: 3,
      stem: "Are the following statements about how financial statements can be shaped true or false?",
      rows: [
        "IFRS removes all scope for managers to influence reported profit.",
        "Revaluing property raises equity and so lowers gearing.",
        "A general provision for possible future losses, with no present obligation, is allowed by IAS 37.",
        "The form of a deal can differ from its substance, and IFRS requires the substance to be reported."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 1, 0],
      why: "Estimates and timing still leave room for judgement. A revaluation surplus raises equity, so debt to equity falls. IAS 37 needs a present obligation for a provision. Reporting substance over form runs through IFRS.",
      rev: ['solve', 'fact']
    },
    // c1c: year-end figures that are not typical of the year
    {
      id: "c1c-01", o: "c1c", type: "mc", marks: 2, diff: 1,
      stem: "Bude Co sells beach equipment, and its year end falls in its quietest month. What effect is this likely to have on its year-end inventory and receivables?",
      options: [
        "Both will be higher than their average for the year",
        "Both will be close to their average for the year",
        "Inventory will be higher and receivables lower than average",
        "Both will be lower than their average for the year"
      ],
      answer: 3,
      wrong: { 0: "Balances are highest during the busy season, not in the quietest month.", 1: "In a seasonal business the quietest month is far from average.", 2: "Inventory may start to be built up later, but at the low point both are usually below average." },
      why: "At the quietest point, few recent sales mean low receivables and stock has been run down: working-capital ratios on year-end figures will not be typical.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-02", o: "c1c", type: "num", marks: 2, diff: 2,
      stem: "Pendeen Co sells garden furniture. Its credit sales for the year were $7.3m and its trade receivables at the year end, its quietest point, were $0.4m. What is its receivables collection period, based on the year-end figure? Give your answer in days to the nearest whole day.",
      answer: { value: 20, dp: 0, unit: "days" },
      steps: [
        "Receivables collection period = trade receivables / credit sales x 365.",
        "= $0.4m / $7.3m x 365 = 20 days."
      ],
      why: "The ratio uses the year-end balance. In a seasonal business that balance is at its low point, so 20 days understates how long customers usually take to pay.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-03", o: "c1c", type: "mc", marks: 2, diff: 2,
      stem: "Two days before its year end, Camborne Co bought and installed a new production line for cash. How does this affect its ratios for the year?",
      options: [
        "ROCE and asset turnover fall, as capital employed rises before any profit is earned",
        "ROCE rises, as the new line raises this year's profit",
        "The current ratio rises, as non-current assets have increased",
        "No ratio is affected until the line is depreciated"
      ],
      answer: 0,
      wrong: { 1: "The line has earned almost nothing in two days.", 2: "Cash, a current asset, was spent, so the current ratio falls.", 3: "Capital employed and cash change at once, whatever the depreciation." },
      why: "The asset is in the year-end statement of financial position but contributed nothing to the year's revenue or profit, so the returns on assets look worse than normal.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-04", o: "c1c", type: "num", marks: 2, diff: 2,
      stem: "Porthleven Co's profit before financing and income taxes for the year was $1.86m. Its capital employed was $12m until two days before the year end, when it bought plant for $3m with a new long-term loan. What is its return on capital employed, using the year-end capital employed? Give your answer as a percentage to one decimal place.",
      answer: { value: 12.4, dp: 1, unit: "%" },
      steps: [
        "Year-end capital employed = $12m + $3m = $15m.",
        "ROCE = $1.86m / $15m x 100 = 12.4%."
      ],
      why: "Year-end capital employed includes the new plant, though it earned no profit in the year. On $12m, ROCE would have been 15.5%: the timing makes the ratio untypical.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-05", o: "c1c", type: "mc", marks: 2, diff: 2,
      stem: "Redruth Co bought a subsidiary one month before its year end. Why might the group's ratios for the year be untypical?",
      options: [
        "The subsidiary's assets are excluded from the group until a full year has passed",
        "The subsidiary's results for the whole year are included in group profit",
        "All the subsidiary's assets are included, but only one month of its profit",
        "Goodwill is written off in full in the year of acquisition"
      ],
      answer: 2,
      wrong: { 0: "A subsidiary is consolidated from the date control is gained, in full.", 1: "Only results from the acquisition date are included.", 3: "Goodwill is tested for impairment, not written off on acquisition." },
      why: "The consolidated statement of financial position includes all of the subsidiary's assets and liabilities, but profit only from acquisition: ROCE and asset turnover will look low.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-06", o: "c1c", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following could make a company's year-end statement of financial position untypical of the year?",
      options: [
        "Its sales are concentrated in a few months of the year",
        "It applies the same accounting policies every year",
        "It issued a large number of new shares a week before the year end",
        "Its statements are audited each year",
        "It sells steadily through the year to many small customers"
      ],
      answer: [0, 2],
      wrong: { 1: "Consistent policies help comparison; they do not distort the year end.", 3: "An audit checks the figures; it does not make the balances untypical.", 4: "Steady trade means the year-end balances are likely to be close to average." },
      why: "Seasonal trade and large transactions close to the year end, such as a share issue, mean the balances on one day differ from the rest of the year.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-07", o: "c1c", type: "match", marks: 2, diff: 3,
      stem: "St Ives Co has a current ratio of 2:1 just before its year end. What effect would each transaction, made just before the year end, have on the ratio?",
      rows: [
        "Collecting a trade receivable in cash",
        "Paying a trade payable from the bank",
        "Buying inventory on credit",
        "Buying a machine for cash"
      ],
      cols: ["Increase", "Decrease", "No effect"],
      answer: [2, 0, 1, 1],
      why: "Collecting a receivable swaps one current asset for another. With a ratio above 1:1, paying a payable raises it and buying inventory on credit lowers it. Spending cash on a machine cuts current assets alone.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-08", o: "c1c", type: "mc", marks: 2, diff: 2,
      stem: "Trebarwith Co's inventory holding period is 20 days on its year-end inventory but 60 days on the average of its month-end inventories. What does this most suggest?",
      options: [
        "Its inventory is being written down at each month end",
        "Its year end falls at a point where inventory is unusually low",
        "It holds less inventory during its busy season",
        "Its cost of sales has been overstated"
      ],
      answer: 1,
      wrong: { 0: "Write-downs would lower month-end figures too; they do not explain the gap with the year end.", 2: "The average is higher than the year-end figure, so inventory is higher at other times of the year.", 3: "Cost of sales is the same in both calculations, so it cannot explain the gap." },
      why: "Both ratios use the same cost of sales; only the inventory differs. A year-end balance a third of the average points to a seasonal low at the reporting date.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-09", o: "c1c", type: "mc", marks: 2, diff: 1,
      stem: "Consider these two statements. 1: A company may choose a year end at its quietest time, so its year-end working capital is lower than usual. 2: Using average balances, where they are known, gives a fairer picture of working capital than year-end balances. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also true: averages smooth out a seasonal low or peak.", 1: "Statement 1 is also true: many seasonal businesses pick their quietest month.", 3: "Both statements are true." },
      why: "A quiet-month year end is common and makes working capital look small; averages of monthly or quarterly balances give a more representative picture.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-10", o: "c1c", type: "num", marks: 2, diff: 2,
      stem: "Tregony Co's revenue for the year was $9.0m. Its capital employed was $6.0m until just before the year end, when it bought equipment for $1.5m funded by a share issue. What is its asset turnover, using the year-end capital employed? Give your answer to two decimal places.",
      answer: { value: 1.2, dp: 2, unit: "times" },
      steps: [
        "Year-end capital employed = $6.0m + $1.5m = $7.5m.",
        "Asset turnover = revenue / capital employed = $9.0m / $7.5m = 1.20 times."
      ],
      why: "The new equipment is in year-end capital employed but produced no revenue in the year, so asset turnover falls from 1.50 to 1.20 without any real loss of efficiency.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-11", o: "c1c", type: "mc", marks: 2, diff: 2,
      stem: "Lostwithiel Co issued new shares for cash one week before its year end and still holds the cash. Which of its ratios is most likely to look worse because of the timing?",
      options: [
        "Return on capital employed",
        "Current ratio",
        "Gearing",
        "Receivables collection period"
      ],
      answer: 0,
      wrong: { 1: "Extra cash raises current assets, so the current ratio improves.", 2: "More equity lowers gearing, which looks better.", 3: "The share issue does not change receivables or sales." },
      why: "Capital employed rises by the issue, but the new funds have earned no profit yet, so ROCE falls until the cash is put to work.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-12", o: "c1c", type: "mc", marks: 2, diff: 2,
      stem: "An analyst finds that a client's year end falls at the low point of its seasonal trade. What is the most useful step to take before relying on its working-capital ratios?",
      options: [
        "Ignore working-capital ratios and use only profit ratios",
        "Ask for monthly or quarterly balances and calculate averages",
        "Compare the year-end ratios with the industry average as they are",
        "Double the year-end balances to estimate the peak"
      ],
      answer: 1,
      wrong: { 0: "Working-capital ratios still matter; they need better data, not to be dropped.", 2: "Comparing distorted ratios with an average gives a distorted answer.", 3: "Doubling is an arbitrary guess, not a measure of the real pattern." },
      why: "Average balances across the year remove the effect of the seasonal low at the reporting date, giving ratios that reflect normal trading.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-13", o: "c1c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following would NOT make a company's year-end figures untypical of its year?",
      options: [
        "A large asset purchase two days before the year end",
        "Steady sales through the year and no large one-off deals",
        "A year end chosen at the quietest point of a seasonal trade",
        "A new long-term loan received just before the year end"
      ],
      answer: 1,
      wrong: { 0: "The asset swells capital employed before it earns any profit.", 2: "Working capital is at its lowest at a quiet-season year end.", 3: "The loan adds cash and debt at the year end that were not there during the year." },
      why: "With steady trade and no large deals near the reporting date, the year-end balances are likely to be close to the year's average.",
      rev: ['solve', 'fact']
    },
    // c1d: how consolidated figures can hide what happens in each company
    {
      id: "c1d-01", o: "c1d", type: "mc", marks: 2, diff: 1,
      stem: "Why can consolidated financial statements hide the poor performance of one subsidiary?",
      options: [
        "Loss-making subsidiaries are left out of the consolidation",
        "Each subsidiary's results are shown only in the notes",
        "All the companies' results are added together as one entity",
        "The parent's results are excluded from the group figures"
      ],
      answer: 2,
      wrong: { 0: "Every subsidiary is consolidated, profitable or not.", 1: "Consolidation adds results line by line; it does not leave each company in the notes.", 3: "The parent's results are part of the group figures." },
      why: "Consolidation presents the group as a single entity, so profits of strong companies can offset a weak one in the totals.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1d-02", o: "c1d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following can consolidated financial statements hide?",
      options: [
        "A subsidiary with very high gearing",
        "The group's total revenue",
        "The amount of cash held by each company in the group",
        "The total non-controlling interest",
        "The group's total profit for the year"
      ],
      answer: [0, 2],
      wrong: { 1: "Total group revenue is exactly what the consolidated statement shows.", 3: "The non-controlling interest is shown in the consolidated statements.", 4: "Group profit for the year is reported in the consolidated statement." },
      why: "Consolidated figures are totals: they show the group's revenue, profit and non-controlling interest, but not how debt or cash is spread among the companies.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1d-03", o: "c1d", type: "mc", marks: 2, diff: 2,
      stem: "A bank is asked to lend to Hayle Co, a subsidiary of a large and profitable group. The parent will not guarantee the loan. Why should the bank study Hayle's own financial statements?",
      options: [
        "Hayle is a separate legal entity, and the bank can claim only against its assets",
        "The consolidated statements do not include Hayle's results",
        "Only individual company statements are audited",
        "The consolidated statements always show every subsidiary's figures in its own column"
      ],
      answer: 0,
      wrong: { 1: "As a subsidiary, Hayle is included in the consolidated statements, but merged into the totals.", 2: "Consolidated statements are audited too.", 3: "Consolidated statements combine figures; they do not show each company in a column." },
      why: "Without a guarantee, the bank lends to Hayle alone. The group's strength does not protect it if Hayle cannot pay.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1d-04", o: "c1d", type: "mc", marks: 2, diff: 2,
      stem: "Zennor Co, a subsidiary, sells 90% of its output to its parent. In its own statements it reports strong revenue growth. What happens to that revenue in the consolidated statements?",
      options: [
        "It is included in full, as Zennor is a subsidiary",
        "It is included only to the parent's percentage holding",
        "It is moved to other comprehensive income",
        "Sales to the parent are eliminated, so most of it disappears"
      ],
      answer: 3,
      wrong: { 0: "Intra-group sales are removed on consolidation; only sales outside the group count.", 1: "A subsidiary's revenue is consolidated in full, but intra-group sales are removed, not scaled by holding.", 2: "Intra-group revenue is eliminated, not reclassified." },
      why: "Sales between group companies are eliminated. Zennor's own growth mostly reflects trade within the group and adds little to group revenue.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1d-05", o: "c1d", type: "mc", marks: 2, diff: 2,
      stem: "Mylor group runs a hotel chain, a shipping line and a software business. Why is comparing the group's ratios with one industry's average of limited use?",
      options: [
        "Group ratios cannot be calculated from consolidated statements",
        "Group ratios blend businesses with very different normal ratios",
        "Industry averages include only companies that are not in groups",
        "The non-controlling interest makes group ratios meaningless"
      ],
      answer: 1,
      wrong: { 0: "Ratios can be calculated from consolidated figures as from any statements.", 2: "Industry averages may include group companies; the issue is the mix of industries.", 3: "The non-controlling interest is part of group equity; it does not make ratios meaningless." },
      why: "Hotels, shipping and software have very different margins, asset bases and working capital; their blend matches no single industry.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1d-06", o: "c1d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about consolidated financial statements true or false?",
      rows: [
        "Consolidated statements present the group as if it were a single economic entity.",
        "A subsidiary's creditors can always be paid from the parent's assets.",
        "Prices charged between group companies can move profit from one company to another.",
        "Intra-group sales are included in consolidated revenue."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Consolidation treats the group as one entity and removes intra-group sales. Each company is a separate legal person, so creditors of a subsidiary have no automatic claim on the parent; transfer prices shift profit between companies.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1d-07", o: "c1d", type: "num", marks: 2, diff: 2,
      stem: "Truro group's consolidated revenue rose from $50m in 20X5 to $62m in 20X6. The 20X6 figure includes $8m of revenue from a subsidiary bought on 1 July 20X6. What was the group's organic revenue growth, leaving out the new subsidiary? Give your answer as a percentage to the nearest whole number.",
      answer: { value: 8, dp: 0, unit: "%" },
      steps: [
        "Revenue without the new subsidiary = $62m - $8m = $54m.",
        "Organic growth = ($54m - $50m) / $50m x 100 = 8%."
      ],
      why: "Reported growth of 24% mixes the acquisition with the existing business. Taking out the subsidiary's revenue shows the growth of the companies held in both years.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1d-08", o: "c1d", type: "mc", marks: 2, diff: 3,
      stem: "Kenwyn Co charges each of its subsidiaries a large annual management fee, set well above the cost of the services it provides. What is the effect?",
      options: [
        "Group profit rises by the excess of the fee over cost",
        "Group profit falls, as the fee is charged twice",
        "Each subsidiary's own profit falls, but group profit is unchanged",
        "Each subsidiary's own profit rises, as the fee is income for them"
      ],
      answer: 2,
      wrong: { 0: "The fee is income of the parent and an expense of the subsidiaries: it cancels on consolidation.", 1: "The fee is eliminated, not counted twice.", 3: "The fee is an expense for the subsidiaries, so their profit falls." },
      why: "Intra-group charges move profit from the subsidiaries to the parent. They are eliminated in the group, so only the individual statements are distorted.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1d-09", o: "c1d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: Goodwill in the consolidated statement of financial position can be sold on its own to raise cash if the group needs it. 2: The profit attributable to the non-controlling interest is part of the profit for the year in the consolidated statement of profit or loss. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false: goodwill cannot be sold separately from the business.", 2: "Statement 1 is false: goodwill is not a separable asset.", 3: "Statement 2 is true: profit for the year is split between the parent's owners and the non-controlling interest." },
      why: "Goodwill exists only as part of the acquired business and cannot be sold on its own. Group profit for the year is shown in full, then split between the owners of the parent and the non-controlling interest.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1d-10", o: "c1d", type: "mc", marks: 2, diff: 3,
      stem: "Group retained earnings of Mousehole group are large, but most of them were earned by its subsidiaries. The parent's own retained earnings are small. Why does this matter to the parent's shareholders?",
      options: [
        "The parent's dividends depend on its own distributable profits",
        "Group retained earnings can be paid out by the parent at any time",
        "Subsidiaries' profits are not included in group retained earnings",
        "The parent cannot receive dividends from its subsidiaries"
      ],
      answer: 0,
      wrong: { 1: "The parent can pay dividends only from its own distributable profits, not the group's.", 2: "Group retained earnings include the parent's share of subsidiaries' post-acquisition profits.", 3: "Subsidiaries can pay dividends to the parent, which then raise its own profits." },
      why: "The group is not a legal entity. Until subsidiaries pay dividends up to the parent, their profits do not give the parent profits it can distribute.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1d-11", o: "c1d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO pieces of further information would best help an analyst see behind the consolidated figures of a diversified group?",
      options: [
        "Revenue and profit for each type of business in the group",
        "The consolidated statement of changes in equity",
        "The separate financial statements of each main subsidiary",
        "The total of the group's non-current assets",
        "The group's earnings per share for the year"
      ],
      answer: [0, 2],
      wrong: { 1: "This is another consolidated statement; it adds totals, not a breakdown.", 3: "This total is already on the face of the consolidated statement.", 4: "Earnings per share is a group-level figure; it does not show the parts." },
      why: "A breakdown by business and each subsidiary's own statements show which parts earn the profit and where the debt and cash sit.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1d-12", o: "c1d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT hidden by a group's consolidated financial statements?",
      options: [
        "Losses made by one of the subsidiaries",
        "The level of borrowing in each company",
        "Sales made between group companies",
        "The group's total borrowing from outside lenders"
      ],
      answer: 3,
      wrong: { 0: "One subsidiary's losses are netted against other companies' profits.", 1: "Consolidated borrowing is a total; it does not show which company owes it.", 2: "Intra-group sales are eliminated, so they cannot be seen." },
      why: "Consolidated statements show the group's total external borrowing; it is the split between companies, and dealings inside the group, that they hide.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1d-13", o: "c1d", type: "mc", marks: 2, diff: 2,
      stem: "Group revenue of Porthcurno group rose by 30% in the year. Which question should an analyst ask first, before praising the growth?",
      options: [
        "Did the group change its firm of auditors during the year?",
        "Did the group pay a higher dividend?",
        "Did the group buy any subsidiaries during the year?",
        "Did the group revalue its property?"
      ],
      answer: 2,
      wrong: { 0: "A change of auditor does not change revenue.", 1: "Dividends are paid from profit; they do not affect revenue.", 3: "A revaluation changes assets and equity, not revenue." },
      why: "A subsidiary bought in the year adds its post-acquisition revenue; growth from the existing business may be much smaller.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-14", o: "c1a", type: "mc", marks: 2, diff: 2,
      stem: "Tamsworth Co's revenue has grown by 6% a year for five years, reaching $40m in the year ended 31 December 20X7. In January 20X8 a competitor opened a large plant nearby and cut its prices by 15%, and the price of Tamsworth's main raw material rose by a fifth. An investor plans to forecast Tamsworth's 20X8 revenue by adding 6% to the 20X7 figure. Which statement best describes the investor's approach?",
      options: [
        "It is sound, as five years of steady growth make a reliable trend",
        "It is weak, as events since the year end change the conditions behind it",
        "It is sound, provided the 20X7 statements received an unmodified audit opinion",
        "It is weak, as IFRS Accounting Standards do not apply to revenue forecasts"
      ],
      answer: 1,
      wrong: { 0: "A trend holds only while the conditions behind it hold; a new low-price rival and dearer materials break them.", 2: "An unmodified opinion says the past is fairly shown; it says nothing about whether the past will repeat.", 3: "The point is true of forecasts but is not why this one is weak: the change in conditions is." },
      why: "Past figures show what happened under past conditions. New competition and a sharp rise in costs after the year end mean 20X8 need not follow the old 6% trend.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-14", o: "c1c", type: "num", marks: 2, diff: 2,
      stem: "Bude Co sells ski equipment, all on credit, and its year ends on 31 March, after the winter season. Revenue for the year ended 31 March 20X7 was $18.25m. Trade receivables were $0.5m at 31 March 20X7, but the management accounts show average month-end trade receivables of $3.0m for the year. By how many days does the receivables collection period based on the year-end balance fall short of the period based on the average balance? Use a 365-day year and give your answer to the nearest whole day.",
      answer: { value: 50, dp: 0, unit: "days" },
      steps: [
        "Year-end basis = $0.5m / $18.25m x 365 = 10 days.",
        "Average basis = $3.0m / $18.25m x 365 = 60 days.",
        "Shortfall = 60 - 10 = 50 days."
      ],
      why: "A year end chosen at the seasonal low shows receivables far below their usual level, so the year-end ratio makes credit control look much better than it is through the year.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1d-14", o: "c1d", type: "mc", marks: 2, diff: 2,
      stem: "The Arrow Group is a parent and two subsidiaries that do not trade with each other. Its consolidated gross margin is 30%, as last year, and its consolidated current ratio is 1.6:1. Kite Co, half of group revenue, earns a gross margin of 38%; Lark Co, a quarter of group revenue, made a loss this year after its main customer failed. A supplier is deciding whether to give Lark Co 60 days' credit. What should the supplier conclude from the consolidated figures?",
      options: [
        "Lark is a safe customer, as the group's current ratio of 1.6:1 covers its debts",
        "Lark's own gross margin is about 30%, the same as the group's",
        "Little: Lark is a separate company, and the totals mix its results with Kite's",
        "Lark is a safe customer, as the parent must by law pay its subsidiaries' debts"
      ],
      answer: 2,
      wrong: { 0: "The group's current assets are not Lark's: Lark alone owes the supplier, and the group ratio hides its weakness.", 1: "The group margin is an average: Kite's 38% pulls it up, so Lark's own margin is likely to be well below 30%.", 3: "Each company is a separate legal person; a parent is not liable for a subsidiary's debts unless it has given a guarantee." },
      why: "Consolidated figures add the companies together, so a strong subsidiary hides a weak one. A supplier to Lark needs Lark's own statements, since only Lark owes the debt.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-c1-01", area: "c", o: ["c1a", "c1b", "c1c"],
      scenario: "Polruan Co makes garden furniture, a highly seasonal trade, and its year ends on 31 October, its quietest month. On 25 October 20X7 it bought a new warehouse for $4.0m, paid for with a new long-term loan; the warehouse will come into use next spring. Operating profit for the year includes a one-off gain of $0.3m on selling surplus land and a one-off restructuring cost of $0.5m. Its finance director has also supplied the average of the month-end balances for the year.",
      table: {
        caption: "Polruan Co: extracts for the year ended 31 October 20X7",
        head: ["Item", "$m"],
        rows: [
          ["Revenue (all on credit)", "14.60"],
          ["Cost of sales", "10.95"],
          ["Operating profit", "2.20"],
          ["Capital employed at 31 October 20X7 (including the warehouse)", "16.00"],
          ["Trade receivables at 31 October 20X7", "0.60"],
          ["Inventory at 31 October 20X7", "0.45"],
          ["Average month-end trade receivables", "1.80"],
          ["Average month-end inventory", "1.50"]
        ]
      },
      items: [
        {
          id: "mtq-c1-01-1", type: "num", marks: 2, diff: 1,
          stem: "What is Polruan's receivables collection period, based on the year-end trade receivables? Give your answer in days to the nearest whole day.",
          answer: { value: 15, dp: 0, unit: "days" },
          steps: [
            "Receivables collection period = trade receivables / credit sales x 365.",
            "= $0.60m / $14.60m x 365 = 15 days."
          ],
          why: "The ratio on the year-end balance uses the quietest month's receivables; on the average balance it would be 45 days.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c1-01-2", type: "mc", marks: 2, diff: 2,
          stem: "What is Polruan's inventory holding period, based on the average month-end inventory?",
          options: ["15 days", "11 days", "50 days", "7 days"],
          answer: 2,
          wrong: { 0: "This uses the year-end inventory, which is at its seasonal low.", 1: "This uses the year-end inventory and divides by revenue instead of cost of sales.", 3: "This is the inventory turnover, 7.3 times a year, read as a number of days." },
          why: "Inventory holding period = average inventory / cost of sales x 365 = $1.50m / $10.95m x 365 = 50 days.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c1-01-3", type: "num", marks: 2, diff: 2,
          stem: "What would Polruan's return on capital employed be if the new warehouse, and the loan that paid for it, were left out of capital employed? Polruan has no investing income, so its reported operating profit is also its profit before financing and income taxes. Give your answer as a percentage to one decimal place.",
          answer: { value: 18.3, dp: 1, unit: "%" },
          steps: [
            "Capital employed without the warehouse = $16.00m - $4.00m = $12.00m.",
            "ROCE = $2.20m / $12.00m x 100 = 18.33%, or 18.3% to one decimal place."
          ],
          why: "The warehouse was bought six days before the year end and earned nothing in the year; leaving it out shows the return on the capital that produced the year's profit.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c1-01-4", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO of the following statements about Polruan's figures are correct?",
          options: [
            "Its year-end working-capital ratios make its credit control and stock management look better than they are",
            "Its reported ROCE is a fair measure of the return the business normally earns",
            "Next year's profit is likely to repeat this year's, since its policies will not change",
            "Next year's depreciation will be higher, once the warehouse is in use",
            "Its year-end current ratio is the average of its current ratios through the year"
          ],
          answer: [0, 3],
          wrong: { 1: "Capital employed includes a $4.0m warehouse that earned no profit in the year, so ROCE is understated.", 2: "One-off items, the new warehouse and changes in trade mean next year's profit need not repeat.", 4: "A ratio on one day's balances is not an average; at the quietest month it is untypical." },
          why: "Year-end receivables and inventory are at their seasonal low, flattering the days ratios. The warehouse will be depreciated once in use, raising next year's costs.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c1-01-5", type: "match", marks: 2, diff: 2,
          stem: "For each item, state whether it makes Polruan's results or position for 20X7 look better or worse than its normal trading.",
          rows: [
            "The one-off gain on selling surplus land",
            "The one-off restructuring cost",
            "The choice of the quietest month as the year end, for its days ratios",
            "Including the new warehouse in year-end capital employed"
          ],
          cols: ["Better than normal", "Worse than normal"],
          answer: [0, 1, 0, 1],
          why: "The land gain raises profit once and the year-end low flatters the days ratios. The restructuring cost lowers profit once, and the idle warehouse lowers ROCE and asset turnover.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
