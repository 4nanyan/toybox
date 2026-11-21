// ACCA MA part F2: Performance measurement: application. Original content (see acca/tools/FORMAT.md).
(window.ACCA_MA_DATA = window.ACCA_MA_DATA || {}).f2 = {
  lessons: {
    f2a: {
      cap: "Profit and liquidity",
      tldr: "Profitability ratios show how well sales and capital earn profit; liquidity ratios show whether short-term debts can be paid.",
      icon: "chart",
      points: [
        { h: "Gross profit margin", t: "**Gross profit ÷ revenue x 100%**. It moves with selling prices, the cost of goods sold and the sales mix. Overheads below gross profit do not affect it." },
        { h: "Operating profit margin", t: "**Operating profit (PBIT) ÷ revenue x 100%**. Profit is taken before interest and tax, so distribution and administration costs affect it but finance costs do not." },
        { h: "Return on capital employed", t: "**ROCE = operating profit ÷ capital employed x 100%**. Capital employed = equity + non-current liabilities, which equals total assets less current liabilities." },
        { h: "How ROCE breaks down", t: "**ROCE = operating profit margin x asset turnover**. A business can raise ROCE by earning more profit on each $ of sales or by making more sales from each $ of capital." },
        { h: "Current ratio", t: "**Current assets ÷ current liabilities**. It shows whether short-term assets cover short-term debts. Too low warns of payment problems; too high may mean idle inventory, receivables or cash." },
        { h: "Quick ratio", t: "**(Current assets − inventory) ÷ current liabilities**, also called the acid test. Inventory is left out because it is the current asset slowest to turn into cash." },
        { h: "Reading the ratios", t: "A ratio means little alone. Compare it with **last year, the budget, competitors or the industry**, and look for the cause behind each change before judging it." },
        { h: "Limits of ratios", t: "Ratios use past, year-end figures. **Different accounting policies**, inflation, seasonal balances and one-off items can make two businesses or two years hard to compare." }
      ],
      visual: {
        kind: "compare", title: "Profitability and liquidity ratios",
        cols: ["Type", "Formula"],
        rows: [
          { h: "Gross profit margin", cells: ["Profitability", "Gross profit ÷ revenue x 100%"] },
          { h: "Operating profit margin", cells: ["Profitability", "Operating profit ÷ revenue x 100%"] },
          { h: "ROCE", cells: ["Profitability", "Operating profit ÷ capital employed x 100%"] },
          { h: "Current ratio", cells: ["Liquidity", "Current assets ÷ current liabilities"] },
          { h: "Quick ratio", cells: ["Liquidity", "(Current assets − inventory) ÷ current liabilities"] }
        ]
      },
      terms: [
        { t: "Profitability", d: "How well a business turns its sales and the capital invested in it into profit." },
        { t: "Liquidity", d: "A business's ability to pay its debts as they fall due from cash and assets soon turned into cash." },
        { t: "Operating profit", d: "Profit before interest and tax (PBIT): gross profit less distribution and administration costs." },
        { t: "Capital employed", d: "Equity plus non-current liabilities, the same as total assets less current liabilities." },
        { t: "Quick ratio", d: "Current assets excluding inventory divided by current liabilities; also called the acid test ratio." }
      ],
      example: {
        scenario: "Linwood Ltd has revenue $2,400,000, cost of sales $1,560,000 and distribution and administration costs $504,000. Equity is $1,500,000 and a long-term loan $600,000. Current assets are inventory $180,000, receivables $260,000 and cash $40,000; current liabilities are $300,000.",
        steps: [
          "Gross profit = $2,400,000 − $1,560,000 = $840,000; margin = $840,000 ÷ $2,400,000 = 35%.",
          "Operating profit = $840,000 − $504,000 = $336,000; margin = $336,000 ÷ $2,400,000 = 14%.",
          "Capital employed = $1,500,000 + $600,000 = $2,100,000; ROCE = $336,000 ÷ $2,100,000 = 16%.",
          "Check: asset turnover = $2,400,000 ÷ $2,100,000 = 1.143 times; 14% x 1.143 = 16%.",
          "Current ratio = $480,000 ÷ $300,000 = 1.60. Quick ratio = ($480,000 − $180,000) ÷ $300,000 = 1.00."
        ],
        answer: "Linwood earns a 35% gross margin, 14% operating margin and 16% ROCE; current ratio 1.60 and quick ratio 1.00."
      },
      traps: [
        { wrong: "ROCE uses profit after interest.", right: "It uses operating profit (before interest and tax), as the loan is part of capital employed." },
        { wrong: "Capital employed is equity alone.", right: "It is equity plus non-current liabilities: total assets less current liabilities." },
        { wrong: "Higher overheads cut the gross margin.", right: "Overheads come below gross profit, so they cut the operating margin only." },
        { wrong: "A higher current ratio is always better.", right: "A very high one may mean cash tied up in idle inventory or slow receivables." }
      ],
      check: {
        q: "Revenue is $500,000 and gross profit is $150,000. What is the gross profit margin?",
        options: ["30%", "70%", "33%"],
        answer: 0,
        why: "Gross profit margin = gross profit ÷ revenue = $150,000 ÷ $500,000 = 30%."
      }
    },
    f2b: {
      cap: "Efficiency and gearing",
      tldr: "Efficiency ratios show how fast assets turn over, gearing shows reliance on debt, and non-financial measures show what drives results.",
      icon: "cycle",
      points: [
        { h: "Receivables collection period", t: "**Trade receivables ÷ credit sales x 365 days**: how long customers take to pay. Leave out cash sales. A longer period ties up cash and may signal bad debts." },
        { h: "Payables payment period", t: "**Trade payables ÷ credit purchases x 365 days** (use cost of sales if purchases are not given). Paying later helps cash but may cost discounts and supplier goodwill." },
        { h: "Inventory holding period", t: "**Inventory ÷ cost of sales x 365 days**. Cost of sales, not revenue, is used because inventory is held at cost. A longer period ties up cash and risks obsolete stock." },
        { h: "Asset turnover", t: "**Revenue ÷ capital employed**, in times. It shows how much revenue each $ of capital generates. Multiplied by the operating profit margin it gives ROCE." },
        { h: "Gearing", t: "The share of long-term finance from debt: **debt ÷ equity** or **debt ÷ (debt + equity)**. Higher gearing means fixed interest must be paid first, so shareholders' returns swing more." },
        { h: "Interest cover", t: "**Operating profit (PBIT) ÷ interest**, in times. The lower it is, the less room profit has to fall before interest cannot be paid." },
        { h: "Non-financial measures", t: "Measures not in money: **on-time delivery, defect rates, complaints, staff turnover, customer satisfaction**. They often change before profit does, so they give early warning and show causes." }
      ],
      visual: {
        kind: "compare", title: "Efficiency and gearing ratios",
        cols: ["Formula", "Unit"],
        rows: [
          { h: "Receivables period", cells: ["Receivables ÷ credit sales x 365", "Days"] },
          { h: "Payables period", cells: ["Payables ÷ credit purchases x 365", "Days"] },
          { h: "Inventory period", cells: ["Inventory ÷ cost of sales x 365", "Days"] },
          { h: "Asset turnover", cells: ["Revenue ÷ capital employed", "Times"] },
          { h: "Gearing", cells: ["Debt ÷ (debt + equity)", "%"] },
          { h: "Interest cover", cells: ["Operating profit ÷ interest", "Times"] }
        ]
      },
      terms: [
        { t: "Efficiency ratio", d: "A ratio showing how well a business uses its assets, such as its working capital or capital employed." },
        { t: "Gearing", d: "The proportion of a business's long-term finance that comes from debt rather than equity." },
        { t: "Interest cover", d: "Operating profit divided by interest payable: how many times profit covers the interest." },
        { t: "Non-financial measure", d: "A performance measure expressed in units other than money, such as time, counts or ratings." },
        { t: "Leading indicator", d: "A measure that tends to change before results such as profit change." }
      ],
      example: {
        scenario: "Ostler Ltd has credit sales $1,825,000, cost of sales $1,095,000, credit purchases $1,022,000, receivables $250,000, inventory $150,000 and payables $112,000. Operating profit is $330,000, interest $60,000, equity $1,800,000 and loans $600,000.",
        steps: [
          "Receivables period = $250,000 ÷ $1,825,000 x 365 = 50 days.",
          "Inventory period = $150,000 ÷ $1,095,000 x 365 = 50 days.",
          "Payables period = $112,000 ÷ $1,022,000 x 365 = 40 days.",
          "Gearing = $600,000 ÷ ($600,000 + $1,800,000) = 25%.",
          "Interest cover = $330,000 ÷ $60,000 = 5.5 times."
        ],
        answer: "Customers take 50 days to pay, inventory is held 50 days, suppliers are paid in 40 days; gearing is 25% and interest is covered 5.5 times."
      },
      traps: [
        { wrong: "Inventory period uses revenue.", right: "Inventory is held at cost, so divide by cost of sales." },
        { wrong: "Receivables period uses total sales.", right: "Cash sales create no receivables; use credit sales only." },
        { wrong: "More debt raises interest cover.", right: "More debt means more interest, so interest cover falls." },
        { wrong: "Non-financial measures are soft extras.", right: "They often lead financial results and show why they change." }
      ],
      check: {
        q: "Operating profit is $400,000 and interest payable is $50,000. What is the interest cover?",
        options: ["0.125 times", "8 times", "7 times"],
        answer: 1,
        why: "Interest cover = operating profit ÷ interest = $400,000 ÷ $50,000 = 8 times."
      }
    },
    f2c: {
      cap: "Balanced scorecard",
      tldr: "The balanced scorecard links strategy to measures in four perspectives: financial, customer, internal business, innovation and learning.",
      icon: "target",
      points: [
        { h: "The idea", t: "Kaplan and Norton's **balanced scorecard** sets goals and measures from four perspectives, so managers do not chase short-term profit while service, processes and skills decline." },
        { h: "Financial perspective", t: "**How do we look to shareholders?** Measures such as ROCE, operating profit margin, revenue growth and cash flow." },
        { h: "Customer perspective", t: "**How do customers see us?** Measures such as customer satisfaction ratings, repeat business, complaints and market share." },
        { h: "Internal business perspective", t: "**What must we excel at?** Measures of the processes that serve customers: cycle times, defect rates, on-time completion, unit cost." },
        { h: "Innovation and learning", t: "**Can we continue to improve and create value?** Also called learning and growth: staff training, staff turnover, share of sales from new products, ideas adopted." },
        { h: "What it balances", t: "Financial with non-financial measures, internal with external views, and **short-term results with the long-term** capabilities that drive future profit." },
        { h: "Strengths", t: "It ties measures to **strategy**, looks beyond profit, gives early warning through leading measures and makes it harder to improve one area by quietly damaging another." },
        { h: "Weaknesses", t: "Measures can **conflict** and need weighing; too many cause **information overload**; non-financial results can be hard to measure; it takes time and senior support to set up." }
      ],
      visual: {
        kind: "forces", title: "The four perspectives",
        centre: { h: "Vision and strategy", t: "Every goal and measure links back to it" },
        around: [
          { h: "Financial", t: "How do we look to shareholders?" },
          { h: "Customer", t: "How do customers see us?" },
          { h: "Internal business", t: "What must we excel at?" },
          { h: "Innovation and learning", t: "Can we continue to improve and create value?" }
        ]
      },
      terms: [
        { t: "Balanced scorecard", d: "A performance measurement system using goals and measures from four linked perspectives." },
        { t: "Perspective", d: "One of the scorecard's four viewpoints, each answering one question about the business." },
        { t: "Information overload", d: "So many measures that managers cannot see which matter most." },
        { t: "Leading measure", d: "A measure, often non-financial, that signals future financial results." }
      ],
      example: {
        scenario: "Brightwater Hotels wants a scorecard. Its strategy is to be the best-rated mid-price hotel chain in its region.",
        steps: [
          "Financial: revenue per available room and ROCE for each hotel.",
          "Customer: average guest rating online and share of guests who book again.",
          "Internal business: average minutes to check a guest in and rooms ready by 2 pm.",
          "Innovation and learning: training hours per employee and staff turnover.",
          "Link: trained staff work faster, guests rate the stay higher, return, and revenue grows."
        ],
        answer: "Each perspective has its own measures, and together they trace how skills and processes drive customer views and then profit."
      },
      traps: [
        { wrong: "The scorecard drops financial measures.", right: "Financial is one of the four perspectives; it adds the others beside it." },
        { wrong: "More measures make a better scorecard.", right: "Too many cause information overload; a few linked to strategy work best." },
        { wrong: "Staff training is an internal business measure.", right: "Building skills belongs to innovation and learning." },
        { wrong: "It is only for profit-making companies.", right: "Public and not-for-profit bodies use it too, often with service goals on top." }
      ],
      check: {
        q: "Which balanced scorecard perspective asks 'How do customers see us?'",
        options: ["Customer", "Financial", "Internal business"],
        answer: 0,
        why: "The customer perspective looks at the business as its customers see it: satisfaction, loyalty and market share."
      }
    },
    f2d: {
      cap: "CSFs and KPIs",
      tldr: "Critical success factors are what must go right for a strategy to work; key performance indicators measure how well each is going.",
      icon: "flag",
      points: [
        { h: "Critical success factor", t: "A **CSF** is an area where the organisation **must perform well** to meet its objectives. It is stated in words, such as 'fresh produce' or 'fast delivery'." },
        { h: "Key performance indicator", t: "A **KPI** is a **measurable** indicator of how well a CSF is being achieved, such as '% of orders delivered within 48 hours'." },
        { h: "From mission to KPI", t: "Mission and objectives come first; the CSFs follow from them; each CSF gets one or more KPIs with **targets**; actual results are then compared with the targets." },
        { h: "Where CSFs come from", t: "They depend on the industry, the organisation's own **competitive strategy** and its environment, so two firms in one industry can have different CSFs." },
        { h: "A good KPI", t: "**SMART**: specific, measurable, achievable, relevant to its CSF and time-bound. It should be within the control of the manager judged on it." },
        { h: "Keep them few", t: "A short list focuses attention. Too many KPIs blur priorities, and a KPI chased for its own sake can **distort behaviour** away from the CSF it stands for." }
      ],
      visual: {
        kind: "flow", title: "From mission to measure",
        steps: [
          { h: "Mission", t: "Why the organisation exists" },
          { h: "Objectives", t: "What it aims to achieve" },
          { h: "CSFs", t: "What must go right to get there" },
          { h: "KPIs", t: "How each CSF is measured" },
          { h: "Targets and review", t: "Compare actual KPIs with targets and act" }
        ]
      },
      terms: [
        { t: "Critical success factor (CSF)", d: "An area of performance that must go well for the organisation to achieve its objectives." },
        { t: "Key performance indicator (KPI)", d: "A measure, with a target, of how well a critical success factor is being met." },
        { t: "SMART", d: "Specific, measurable, achievable, relevant and time-bound: the tests of a good target." },
        { t: "Target", d: "The level of a KPI the organisation aims to reach in a given period." }
      ],
      example: {
        scenario: "Pinehurst Grocers, a chain of village shops, aims to be the first choice for daily food shopping in each village.",
        steps: [
          "CSF 1: fresh food always on the shelves.",
          "KPIs for CSF 1: % of fresh lines out of stock at 5 pm; value of food thrown away past its date.",
          "CSF 2: quick, friendly service.",
          "KPIs for CSF 2: average queue time in minutes; mystery shopper score out of 10.",
          "Targets: under 2% out of stock, queue under 3 minutes, score of at least 8, reviewed monthly."
        ],
        answer: "Each CSF, stated in words, is tracked by measurable KPIs with targets that managers can act on."
      },
      traps: [
        { wrong: "A CSF is a number.", right: "A CSF is an area that must go well; the KPI is the number that measures it." },
        { wrong: "Every firm in an industry has the same CSFs.", right: "CSFs also depend on each firm's own strategy." },
        { wrong: "The more KPIs, the better.", right: "Too many KPIs blur focus; a few linked to CSFs work best." },
        { wrong: "Any easy-to-count figure makes a KPI.", right: "A KPI must show progress on a CSF, or managers chase the wrong thing." }
      ],
      check: {
        q: "A café's critical success factor is 'quick service'. Which is a KPI for it?",
        options: ["Friendly staff", "Average minutes from order to serving", "Quick service"],
        answer: 1,
        why: "A KPI is measurable: minutes from order to serving measures how quick the service is."
      }
    },
    f2e: {
      cap: "Value for money",
      tldr: "Economy is spending less on inputs, efficiency is more output per input, effectiveness is meeting objectives: together, value for money.",
      icon: "scale",
      points: [
        { h: "Why not profit", t: "Public and not-for-profit bodies aim to provide a service, not a surplus, so profit cannot judge them. **Value for money** is judged by the three Es instead." },
        { h: "Economy", t: "Buying resources of the **right quality at the lowest cost**. It looks only at **inputs**: price per tonne of salt, salary rates, cost per laptop bought." },
        { h: "Efficiency", t: "Getting the **most output from the inputs used**, or the least input per unit of output: patients seen per doctor hour, cost per bin emptied." },
        { h: "Effectiveness", t: "How far **outputs achieve the objectives**: % of pupils reaching a standard, fall in road injuries, % of roads in good condition." },
        { h: "They can pull apart", t: "Cheaper inputs (economy) may lower quality and so effectiveness. A service can be economical and efficient yet **ineffective** if it does not meet its aims." },
        { h: "Measuring problems", t: "Objectives are often **many and conflicting**, outcomes such as better health are hard to value, and results may show only years later or depend on outside factors." }
      ],
      visual: {
        kind: "flow", title: "The three Es",
        steps: [
          { h: "Money", t: "The budget to spend" },
          { h: "Economy", t: "Money into inputs: right quality, lowest cost" },
          { h: "Efficiency", t: "Inputs into outputs: most output per input" },
          { h: "Effectiveness", t: "Outputs against objectives: aims achieved" }
        ]
      },
      terms: [
        { t: "Value for money", d: "Providing a service economically, efficiently and effectively." },
        { t: "Economy", d: "Acquiring resources of the right quality and quantity at the lowest cost." },
        { t: "Efficiency", d: "The relationship between outputs produced and inputs used." },
        { t: "Effectiveness", d: "The extent to which outputs meet the organisation's objectives." },
        { t: "Not-for-profit organisation", d: "A body whose main aim is a service or cause rather than profit for owners." }
      ],
      example: {
        scenario: "Westmoor Council's refuse service spent $1,950,000 last year, paid $2.40 a litre for fuel against $2.60 budgeted, emptied 2,500,000 bins and set a target of 60% of waste recycled; it reached 54%.",
        steps: [
          "Economy: fuel at $2.40 a litre against $2.60 budgeted, a saving of $0.20 a litre on inputs.",
          "Efficiency: cost per bin = $1,950,000 ÷ 2,500,000 = $0.78.",
          "Effectiveness: 54% recycled against a 60% target, so 54 ÷ 60 = 90% of the target achieved.",
          "Judgement: inputs were bought well and bins emptied cheaply, but the recycling objective was missed."
        ],
        answer: "The service was economical and efficient but not fully effective, as it reached only 90% of its recycling target."
      },
      traps: [
        { wrong: "Economy means spending less overall.", right: "It means paying less for inputs of the right quality, not cutting the service." },
        { wrong: "Efficiency and effectiveness are the same.", right: "Efficiency is output per input; effectiveness is whether objectives are met." },
        { wrong: "Cutting costs always gives value for money.", right: "Cheaper inputs that hurt quality may lower effectiveness." },
        { wrong: "Outputs show effectiveness.", right: "Effectiveness compares outputs with objectives, not the outputs alone." }
      ],
      check: {
        q: "A council measures the number of potholes filled per crew per day. Which of the three Es is this?",
        options: ["Economy", "Effectiveness", "Efficiency"],
        answer: 2,
        why: "Potholes filled per crew-day relates outputs to inputs, so it measures efficiency."
      }
    }
  },
  questions: [
    // f2a: profitability and liquidity
    {
      id: "f2a-01", o: "f2a", type: "num", marks: 2, diff: 1,
      stem: "Using the figures below for Ashby Ltd, what is its gross profit margin? Give your answer as a percentage to one decimal place.",
      table: { caption: "Ashby Ltd: statement of profit or loss (extract)", head: ["Item", "$"], rows: [["Revenue", "1,850,000"], ["Cost of sales", "1,147,000"], ["Distribution and administration costs", "425,500"], ["Finance costs", "40,000"]] },
      answer: { value: 38, dp: 1, unit: "%" },
      steps: [
        "Gross profit = $1,850,000 − $1,147,000 = $703,000.",
        "Gross profit margin = $703,000 ÷ $1,850,000 x 100% = 38.0%.",
        "Distribution, administration and finance costs come below gross profit, so they are ignored."
      ],
      why: "Gross profit margin is gross profit divided by revenue. Only cost of sales is deducted to reach gross profit; overheads and finance costs come later.",
      rev: []
    },
    {
      id: "f2a-02", o: "f2a", type: "mc", marks: 2, diff: 2,
      stem: "Ridley Ltd's revenue was $960,000, cost of sales $576,000, administration and distribution costs $182,400 and interest $24,000. What was its operating profit margin?",
      options: ["18.5%", "21.0%", "35.0%", "40.0%"],
      answer: 1,
      wrong: {
        0: "This deducts the interest as well; operating profit is taken before interest.",
        2: "This divides operating profit by cost of sales instead of revenue.",
        3: "This is the gross profit margin, before administration and distribution costs."
      },
      why: "Operating profit = $960,000 − $576,000 − $182,400 = $201,600. Margin = $201,600 ÷ $960,000 = 21.0%. Interest is a finance cost below operating profit.",
      rev: []
    },
    {
      id: "f2a-03", o: "f2a", type: "num", marks: 2, diff: 2,
      stem: "Using the figures below for Corrie Ltd, what is its return on capital employed (ROCE)? Give your answer as a percentage to one decimal place.",
      table: { caption: "Corrie Ltd: year-end figures", head: ["Item", "$"], rows: [["Operating profit", "336,000"], ["Share capital", "500,000"], ["Retained earnings", "1,000,000"], ["Loan notes (repayable in 8 years)", "600,000"], ["Current liabilities", "280,000"]] },
      answer: { value: 16, dp: 1, unit: "%" },
      steps: [
        "Capital employed = equity + non-current liabilities = $500,000 + $1,000,000 + $600,000 = $2,100,000.",
        "Current liabilities are not part of capital employed.",
        "ROCE = $336,000 ÷ $2,100,000 x 100% = 16.0%."
      ],
      why: "ROCE compares operating profit with the long-term capital that earns it: equity plus non-current liabilities, or total assets less current liabilities.",
      rev: []
    },
    {
      id: "f2a-04", o: "f2a", type: "mc", marks: 2, diff: 2,
      stem: "Fenwick plc's operating profit was $270,000 and interest payable $45,000. Total assets were $2,000,000, current liabilities $200,000, equity $1,200,000 and non-current liabilities $600,000. What was its ROCE?",
      options: ["12.5%", "13.5%", "15.0%", "22.5%"],
      answer: 2,
      wrong: {
        0: "This uses profit after interest; ROCE uses operating profit before interest.",
        1: "This divides by total assets without deducting current liabilities.",
        3: "This divides by equity alone, leaving out the non-current liabilities."
      },
      why: "Capital employed = $1,200,000 + $600,000 = $1,800,000 (also $2,000,000 − $200,000). ROCE = $270,000 ÷ $1,800,000 = 15.0%.",
      rev: []
    },
    {
      id: "f2a-05", o: "f2a", type: "num", marks: 2, diff: 1,
      stem: "Using Dalby Ltd's figures below, what is its current ratio? Give your answer to two decimal places.",
      table: { caption: "Dalby Ltd: current assets and liabilities", head: ["Item", "$"], rows: [["Inventory", "84,000"], ["Trade receivables", "126,000"], ["Cash at bank", "18,000"], ["Trade payables", "95,000"], ["Bank overdraft", "25,000"]] },
      answer: { value: 1.9, dp: 2, unit: "" },
      steps: [
        "Current assets = $84,000 + $126,000 + $18,000 = $228,000.",
        "Current liabilities = $95,000 + $25,000 = $120,000.",
        "Current ratio = $228,000 ÷ $120,000 = 1.90."
      ],
      why: "The current ratio divides all current assets, inventory included, by all current liabilities, the overdraft included.",
      rev: []
    },
    {
      id: "f2a-06", o: "f2a", type: "mc", marks: 2, diff: 2,
      stem: "Thornby Ltd has inventory of $150,000, trade receivables of $90,000, cash of $30,000 and current liabilities of $160,000. What is its quick ratio?",
      options: ["0.19", "0.75", "1.13", "1.69"],
      answer: 1,
      wrong: {
        0: "This counts only the cash; receivables are part of the quick assets too.",
        2: "This removes receivables instead of inventory.",
        3: "This is the current ratio, with inventory still included."
      },
      why: "Quick ratio = (current assets − inventory) ÷ current liabilities = ($90,000 + $30,000) ÷ $160,000 = 0.75.",
      rev: []
    },
    {
      id: "f2a-07", o: "f2a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about profitability ratios true or false?",
      rows: ["Gross profit margin is gross profit divided by revenue.", "A rise in administration costs lowers the gross profit margin.", "ROCE equals the operating profit margin multiplied by asset turnover.", "ROCE is calculated using profit after interest."],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Administration costs sit below gross profit, so they affect only the operating margin. Operating profit ÷ revenue x revenue ÷ capital employed gives ROCE, which uses profit before interest.",
      rev: []
    },
    {
      id: "f2a-08", o: "f2a", type: "mc", marks: 2, diff: 1,
      stem: "The quick ratio leaves out ________ because it is the current asset furthest from turning into cash. Which word(s) correctly complete this sentence?",
      options: ["trade receivables", "cash at bank", "inventory", "trade payables"],
      answer: 2,
      wrong: {
        0: "Receivables are kept in the quick ratio: they turn into cash when customers pay.",
        1: "Cash is the most liquid asset and is always included.",
        3: "Trade payables are a current liability, not a current asset."
      },
      why: "Inventory must first be sold and then the money collected, so the quick (acid test) ratio excludes it from current assets.",
      rev: []
    },
    {
      id: "f2a-09", o: "f2a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about liquidity. (1) A current ratio far above the industry norm may show that cash is tied up in idle inventory or slow receivables. (2) A quick ratio below 1 always means that a company cannot pay its debts. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is wrong: many businesses, such as supermarkets selling for cash, run safely with a quick ratio below 1.",
        2: "Only statement 1 holds; a quick ratio below 1 is not proof of failure.",
        3: "Statement 1 is right: a very high current ratio can mean resources are not being used well."
      },
      why: "Liquidity ratios must be read against the norm for the business. Too much in current assets wastes resources; a low quick ratio is a warning, not proof of failure.",
      rev: []
    },
    {
      id: "f2a-10", o: "f2a", type: "mc", marks: 2, diff: 2,
      stem: "Priya compares two years for a retailer. The gross profit margin stayed at 40%, but the operating profit margin fell from 15% to 11%. Which is the most likely cause?",
      options: ["Selling prices were cut to win customers", "The cost of goods bought for resale rose", "Distribution and administration costs grew faster than revenue", "Interest on a new bank loan increased"],
      answer: 2,
      wrong: {
        0: "Lower prices would cut the gross profit margin, which did not change.",
        1: "Higher purchase costs raise cost of sales and so cut the gross profit margin.",
        3: "Interest comes after operating profit, so it cannot change the operating margin."
      },
      why: "With the gross margin unchanged, the fall must lie in costs between gross profit and operating profit: distribution and administration costs taking a larger share of revenue.",
      rev: []
    },
    {
      id: "f2a-11", o: "f2a", type: "mr", marks: 2, diff: 3,
      stem: "Which TWO of the following would increase a company's ROCE, if operating profit and everything else stay the same?",
      options: ["Issuing new shares and keeping the cash in the bank", "Raising the operating profit margin while asset turnover stays the same", "Revaluing land upwards in the statement of financial position", "Selling unused machinery at its carrying amount and returning the cash to shareholders", "Taking out a new long-term loan and holding the cash"],
      answer: [1, 3],
      wrong: {
        0: "New equity raises capital employed with no rise in profit, so ROCE falls.",
        2: "A revaluation raises equity and so capital employed, which lowers ROCE.",
        4: "A long-term loan adds to capital employed, so ROCE falls."
      },
      why: "ROCE = operating margin x asset turnover. A higher margin at the same turnover raises it, and removing idle assets cuts capital employed while profit is unchanged.",
      rev: []
    },
    {
      id: "f2a-12", o: "f2a", type: "num", marks: 2, diff: 3,
      stem: "Kestrel Ltd has capital employed of $3,200,000, a ROCE of 12.5% and an operating profit margin of 8%. What is its revenue? Give your answer to the nearest $.",
      answer: { value: 5000000, dp: 0, unit: "$" },
      steps: [
        "Operating profit = $3,200,000 x 12.5% = $400,000.",
        "Revenue = operating profit ÷ operating profit margin = $400,000 ÷ 8% = $5,000,000.",
        "Check: asset turnover = $5,000,000 ÷ $3,200,000 = 1.5625; 8% x 1.5625 = 12.5%."
      ],
      why: "ROCE gives operating profit from capital employed, and the operating margin links that profit to revenue.",
      rev: []
    },
    {
      id: "f2a-13", o: "f2a", type: "mc", marks: 2, diff: 3,
      stem: "Over a year a company's current ratio rose from 1.4 to 2.1, while its quick ratio fell from 0.9 to 0.7. Which of the following is the most likely explanation?",
      options: ["Customers are paying more quickly", "Cash balances have risen", "Trade payables have increased", "Inventory has built up"],
      answer: 3,
      wrong: {
        0: "Faster payment lowers receivables, which pushes both ratios down or leaves them steady, not apart.",
        1: "More cash raises the quick ratio as well as the current ratio.",
        2: "Higher current liabilities would lower both ratios."
      },
      why: "The only difference between the ratios is inventory. A current ratio rising while the quick ratio falls points to more inventory relative to current liabilities.",
      rev: []
    },
    {
      id: "f2a-14", o: "f2a", type: "num", marks: 2, diff: 2,
      stem: "Selby Ltd's revenue was $750,000 and its gross profit margin was 30%. Distribution and administration costs were $132,000. What was its operating profit margin? Give your answer as a percentage to one decimal place.",
      answer: { value: 12.4, dp: 1, unit: "%" },
      steps: [
        "Gross profit = $750,000 x 30% = $225,000.",
        "Operating profit = $225,000 − $132,000 = $93,000.",
        "Operating profit margin = $93,000 ÷ $750,000 x 100% = 12.4%."
      ],
      why: "Operating profit is gross profit less distribution and administration costs; its margin divides it by revenue.",
      rev: []
    },
    {
      id: "f2a-15", o: "f2a", type: "match", marks: 2, diff: 1,
      stem: "Is each of the following a measure of profitability or of liquidity?",
      rows: ["Current ratio", "Return on capital employed", "Quick ratio", "Gross profit margin"],
      cols: ["Profitability", "Liquidity"],
      answer: [1, 0, 1, 0],
      why: "The current and quick ratios compare short-term assets with short-term debts, so they measure liquidity. ROCE and the gross margin measure how well capital and sales earn profit.",
      rev: []
    },
    {
      id: "f2a-16", o: "f2a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a limitation of using ratios to compare two companies?",
      options: ["They may use different depreciation policies", "Year-end balances may not be typical of the year", "Ratios put firms of different sizes on a common scale", "Older assets may be shown at much lower values"],
      answer: 2,
      wrong: {
        0: "Different accounting policies change profit and asset figures, so this is a limitation.",
        1: "Ratios use balances at one date, which seasonal trade can distort: a limitation.",
        3: "Assets bought long ago at lower prices make capital employed look small, distorting ROCE: a limitation."
      },
      why: "Expressing figures as ratios is what allows firms of different sizes to be compared; it is a strength, not a limitation.",
      rev: []
    },

    // f2b: efficiency, gearing and non-financial measures
    {
      id: "f2b-01", o: "f2b", type: "num", marks: 2, diff: 1,
      stem: "Halton Ltd sells only on credit. Its sales for the year were $1,095,000 and trade receivables at the year end were $147,000. What is its receivables collection period? Give your answer in days to the nearest whole day.",
      answer: { value: 49, dp: 0, unit: "days" },
      steps: [
        "Receivables collection period = trade receivables ÷ credit sales x 365.",
        "= $147,000 ÷ $1,095,000 x 365 = 49 days."
      ],
      why: "The receivables collection period shows on average how many days credit customers take to pay.",
      rev: []
    },
    {
      id: "f2b-02", o: "f2b", type: "mc", marks: 2, diff: 2,
      stem: "Marden Ltd's revenue was $1,314,000, cost of sales $876,000 and gross profit $438,000. Year-end inventory was $96,000. What is its inventory holding period?",
      options: ["9 days", "27 days", "40 days", "80 days"],
      answer: 2,
      wrong: {
        0: "Cost of sales ÷ inventory gives the inventory turnover of 9.1 times a year, not days.",
        1: "This divides by revenue; inventory is held at cost, so use cost of sales.",
        3: "This divides by gross profit instead of cost of sales."
      },
      why: "Inventory holding period = inventory ÷ cost of sales x 365 = $96,000 ÷ $876,000 x 365 = 40 days.",
      rev: []
    },
    {
      id: "f2b-03", o: "f2b", type: "num", marks: 2, diff: 1,
      stem: "Pelham Ltd's credit purchases for the year were $620,500 and its trade payables at the year end were $68,000. What is its payables payment period? Give your answer in days to the nearest whole day.",
      answer: { value: 40, dp: 0, unit: "days" },
      steps: [
        "Payables payment period = trade payables ÷ credit purchases x 365.",
        "= $68,000 ÷ $620,500 x 365 = 40 days."
      ],
      why: "The payables payment period shows on average how many days the business takes to pay its suppliers.",
      rev: []
    },
    {
      id: "f2b-04", o: "f2b", type: "num", marks: 2, diff: 2,
      stem: "Using Galloway Ltd's figures below, what is its asset turnover? Give your answer in times to one decimal place.",
      table: { caption: "Galloway Ltd", head: ["Item", "$"], rows: [["Revenue", "4,620,000"], ["Equity", "1,650,000"], ["Non-current liabilities", "450,000"], ["Current liabilities", "300,000"]] },
      answer: { value: 2.2, dp: 1, unit: "times" },
      steps: [
        "Capital employed = equity + non-current liabilities = $1,650,000 + $450,000 = $2,100,000.",
        "Current liabilities are not part of capital employed.",
        "Asset turnover = $4,620,000 ÷ $2,100,000 = 2.2 times."
      ],
      why: "Asset turnover is revenue divided by capital employed: how many $ of sales each $ of long-term capital generates.",
      rev: []
    },
    {
      id: "f2b-05", o: "f2b", type: "mc", marks: 2, diff: 2,
      stem: "Norbury Ltd has equity of $1,800,000, long-term loans of $600,000 and current liabilities of $400,000. What is its gearing, measured as debt ÷ (debt + equity)?",
      options: ["33.3%", "25.0%", "35.7%", "75.0%"],
      answer: 1,
      wrong: {
        0: "This is debt ÷ equity, the other gearing measure, not the one asked for.",
        2: "This counts current liabilities as debt; gearing uses long-term debt.",
        3: "This is equity ÷ (debt + equity), the share of finance from equity."
      },
      why: "Gearing = $600,000 ÷ ($600,000 + $1,800,000) = 25.0%. Only long-term debt counts as debt here.",
      rev: []
    },
    {
      id: "f2b-06", o: "f2b", type: "num", marks: 2, diff: 1,
      stem: "Using Wexham Ltd's figures below, what is its interest cover? Give your answer in times to one decimal place.",
      table: { caption: "Wexham Ltd: statement of profit or loss (extract)", head: ["Item", "$"], rows: [["Operating profit", "540,000"], ["Finance costs (interest)", "(72,000)"], ["Profit before tax", "468,000"], ["Tax", "(117,000)"], ["Profit for the year", "351,000"]] },
      answer: { value: 7.5, dp: 1, unit: "times" },
      steps: [
        "Interest cover = operating profit ÷ interest.",
        "= $540,000 ÷ $72,000 = 7.5 times."
      ],
      why: "Interest cover uses profit before interest and tax, because that is the profit available to pay the interest.",
      rev: []
    },
    {
      id: "f2b-07", o: "f2b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about gearing true or false?",
      rows: ["A highly geared company gets a large share of its long-term finance from debt.", "Higher gearing makes the returns to shareholders more variable.", "Taking on more debt raises interest cover, if nothing else changes.", "Gearing measures a company's short-term liquidity."],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Debt carries interest that must be paid first, so profit left for shareholders swings more. More debt means more interest, so cover falls. Gearing concerns long-term finance, not short-term liquidity.",
      rev: []
    },
    {
      id: "f2b-08", o: "f2b", type: "mc", marks: 2, diff: 2,
      stem: "Tomasz notices that his company's receivables collection period has risen from 38 days to 55 days. Which of the following is the most likely explanation?",
      options: ["Customers are paying sooner than before", "Longer credit terms were offered to win new customers", "Suppliers are being paid more quickly", "Fewer customers have been allowed to buy on credit"],
      answer: 1,
      wrong: {
        0: "Faster payment would shorten the collection period.",
        2: "Paying suppliers concerns the payables period, not receivables.",
        3: "Tighter credit would tend to shorten the period, not lengthen it."
      },
      why: "The collection period measures how long customers take to pay. Giving longer credit terms lets them pay later, so the period rises.",
      rev: []
    },
    {
      id: "f2b-09", o: "f2b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are non-financial performance measures?",
      options: ["Return on capital employed", "Percentage of orders delivered on time", "Interest cover", "Customer complaints per 1,000 orders", "Payables payment period"],
      answer: [1, 3],
      wrong: {
        0: "ROCE is built from profit and capital in $, so it is financial.",
        2: "Interest cover compares profit with interest, both in $.",
        4: "The payables period is worked out from payables and purchases in $."
      },
      why: "Non-financial measures are expressed in counts, times or ratings rather than money, such as on-time deliveries and complaints.",
      rev: []
    },
    {
      id: "f2b-10", o: "f2b", type: "mc", marks: 2, diff: 1,
      stem: "Non-financial measures such as customer satisfaction are often called ________ indicators, because changes in them tend to show up before profit changes. Which word(s) correctly complete this sentence?",
      options: ["lagging", "historic", "statutory", "leading"],
      answer: 3,
      wrong: {
        0: "Lagging indicators, such as profit, show results after the event.",
        1: "Historic describes past results, the opposite of an early warning.",
        2: "Statutory means required by law; these measures are voluntary."
      },
      why: "Unhappy customers or late deliveries hurt sales later, so such measures lead the financial results.",
      rev: []
    },
    {
      id: "f2b-11", o: "f2b", type: "num", marks: 2, diff: 2,
      stem: "Rowan Ltd's revenue was $2,190,000, of which 20% was cash sales and the rest on credit. Trade receivables at the year end were $216,000. What is its receivables collection period? Give your answer in days to the nearest whole day.",
      answer: { value: 45, dp: 0, unit: "days" },
      steps: [
        "Credit sales = $2,190,000 x 80% = $1,752,000.",
        "Receivables collection period = $216,000 ÷ $1,752,000 x 365 = 45 days.",
        "Using total revenue would give 36 days, understating how long credit customers take."
      ],
      why: "Cash sales create no receivables, so the collection period is based on credit sales only.",
      rev: []
    },
    {
      id: "f2b-12", o: "f2b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about inventory. (1) A shorter inventory holding period, with sales unchanged, frees cash for other uses. (2) A very short inventory holding period can lead to stock-outs and lost sales. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: {
        0: "Statement 2 is also right: too little inventory means orders cannot be met.",
        1: "Statement 1 is also right: less inventory for the same sales ties up less cash.",
        3: "Both statements hold."
      },
      why: "Holding less inventory releases cash, but holding too little risks running out, so a balance is needed.",
      rev: []
    },
    {
      id: "f2b-13", o: "f2b", type: "mc", marks: 2, diff: 1,
      stem: "A company's asset turnover rose from 1.4 times to 1.8 times. What does this show?",
      options: ["More revenue is generated from each $ of capital employed", "More profit is earned on each $ of revenue", "More of the long-term finance now comes from debt", "Credit customers are paying more quickly"],
      answer: 0,
      wrong: {
        1: "That is a rise in the profit margin, not asset turnover.",
        2: "That is a rise in gearing.",
        3: "That shows in a shorter receivables collection period."
      },
      why: "Asset turnover = revenue ÷ capital employed, so a rise means the capital is generating more sales.",
      rev: []
    },
    {
      id: "f2b-14", o: "f2b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following would NOT shorten a company's receivables collection period?",
      options: ["Offering a discount for early payment", "Checking the credit record of new customers", "Chasing overdue accounts promptly", "Extending credit terms from 30 to 60 days"],
      answer: 3,
      wrong: {
        0: "A discount encourages customers to pay sooner, shortening the period.",
        1: "Credit checks keep out slow payers, shortening the period.",
        2: "Prompt chasing brings in cash sooner, shortening the period."
      },
      why: "Allowing customers twice as long to pay lengthens the collection period; the other actions speed up collection.",
      rev: []
    },
    {
      id: "f2b-15", o: "f2b", type: "match", marks: 2, diff: 1,
      stem: "Which type of ratio is each of the following?",
      rows: ["Inventory holding period", "Interest cover", "Quick ratio", "Asset turnover"],
      cols: ["Efficiency", "Gearing", "Liquidity"],
      answer: [0, 1, 2, 0],
      why: "Holding periods and asset turnover show how well assets are used (efficiency). Interest cover shows the burden of debt (gearing). The quick ratio tests short-term debt-paying ability (liquidity).",
      rev: []
    },

    // f2c: the balanced scorecard
    {
      id: "f2c-01", o: "f2c", type: "match", marks: 2, diff: 1,
      stem: "To which balanced scorecard perspective does each measure belong?",
      rows: ["Customer retention rate", "Training hours per employee", "Return on capital employed", "Average production cycle time"],
      cols: ["Financial", "Customer", "Internal business", "Innovation and learning"],
      answer: [1, 3, 0, 2],
      why: "Retention shows how customers see the business; training builds future skills (innovation and learning); ROCE is a shareholder measure; cycle time measures a process the business must excel at.",
      rev: []
    },
    {
      id: "f2c-02", o: "f2c", type: "mc", marks: 2, diff: 1,
      stem: "The balanced scorecard, which measures performance from four perspectives, was developed by ________. Which word(s) correctly complete this sentence?",
      options: ["Fitzgerald and Moon", "Kaplan and Norton", "Michael Porter", "Peter Drucker"],
      answer: 1,
      wrong: {
        0: "Fitzgerald and Moon set out a building block model for service businesses, not the balanced scorecard.",
        2: "Porter is known for competitive strategy and the value chain.",
        3: "Drucker wrote on management by objectives."
      },
      why: "Robert Kaplan and David Norton set out the balanced scorecard with its financial, customer, internal business, and innovation and learning perspectives.",
      rev: []
    },
    {
      id: "f2c-03", o: "f2c", type: "match", marks: 2, diff: 1,
      stem: "Match each question to the balanced scorecard perspective that asks it.",
      rows: ["What must we excel at?", "How do we look to shareholders?", "Can we continue to improve and create value?", "How do customers see us?"],
      cols: ["Financial", "Customer", "Internal business", "Innovation and learning"],
      answer: [2, 0, 3, 1],
      why: "Each perspective answers one question: financial for shareholders, customer for how customers see the business, internal business for processes to excel at, innovation and learning for future improvement.",
      rev: []
    },
    {
      id: "f2c-04", o: "f2c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are advantages of the balanced scorecard?",
      options: ["It reduces performance to one overall score", "It looks beyond short-term financial results", "It needs only a handful of financial measures", "It links measures in several areas to the strategy", "It removes all conflict between measures"],
      answer: [1, 3],
      wrong: {
        0: "The scorecard keeps measures in four perspectives rather than one score.",
        2: "It adds non-financial measures to the financial ones.",
        4: "Measures can still conflict; weighing them is one of its difficulties."
      },
      why: "The scorecard balances short-term financial results with the customer, process and learning measures that drive them, and ties all of them to strategy.",
      rev: []
    },
    {
      id: "f2c-05", o: "f2c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are drawbacks of the balanced scorecard?",
      options: ["Measures in different perspectives may conflict", "It ignores what customers think", "It cannot be used by service businesses", "Too many measures can cause information overload", "It relies on financial measures alone"],
      answer: [0, 3],
      wrong: {
        1: "The customer perspective is one of its four parts.",
        2: "Hotels, banks and public services use it widely.",
        4: "It adds non-financial measures to the financial ones."
      },
      why: "Cutting training to boost profit helps one perspective and harms another, so measures need weighing; and with four perspectives the list of measures can grow too long.",
      rev: []
    },
    {
      id: "f2c-06", o: "f2c", type: "mc", marks: 2, diff: 2,
      stem: "Lena manages a chain of budget hotels and is choosing measures for the internal business perspective of its balanced scorecard. Which of the following is the most suitable?",
      options: ["Revenue per available room", "Average guest satisfaction score", "Average time to clean and prepare a room", "Share of staff completing training"],
      answer: 2,
      wrong: {
        0: "Revenue per room is a financial measure.",
        1: "Guest satisfaction is how customers see the hotel: the customer perspective.",
        3: "Staff training builds future capability: innovation and learning."
      },
      why: "The internal business perspective asks what processes the business must excel at; preparing rooms quickly is a core hotel process.",
      rev: []
    },
    {
      id: "f2c-07", o: "f2c", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about the balanced scorecard true or false?",
      rows: ["Its four perspectives are financial, customer, internal business, and innovation and learning.", "It replaces financial measures with non-financial ones.", "Each perspective should have goals and measures linked to the strategy.", "It can be used only by profit-seeking companies."],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "The scorecard keeps the financial perspective beside three others and links goals in each to strategy. Public and not-for-profit bodies use it too.",
      rev: []
    },
    {
      id: "f2c-08", o: "f2c", type: "mc", marks: 2, diff: 2,
      stem: "A games developer measures the percentage of its revenue that comes from titles released in the last two years. To which balanced scorecard perspective does this measure belong?",
      options: ["Financial", "Customer", "Internal business", "Innovation and learning"],
      answer: 3,
      wrong: {
        0: "It is expressed from revenue, but its purpose is to track new products, not returns to shareholders.",
        1: "It does not measure how customers see the business.",
        2: "It does not measure how well an existing process is run."
      },
      why: "The innovation and learning perspective asks whether the business can keep improving and creating value; revenue from new products is a classic measure of it.",
      rev: []
    },
    {
      id: "f2c-09", o: "f2c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about the balanced scorecard. (1) Improvements in customer, process and learning measures are expected to lead to better financial results later. (2) A company should use exactly the same scorecard measures as its main competitor. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is wrong: measures should follow the company's own strategy.",
        2: "Only statement 1 holds; copying a rival's measures ignores the company's own strategy.",
        3: "Statement 1 is right: the non-financial perspectives drive future financial results."
      },
      why: "The perspectives are linked: skills improve processes, processes please customers and customers bring profit. Measures are chosen to fit each organisation's strategy.",
      rev: []
    },
    {
      id: "f2c-10", o: "f2c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT one of the four perspectives of the balanced scorecard?",
      options: ["Customer", "Competitor", "Internal business", "Financial"],
      answer: 1,
      wrong: {
        0: "Customer is one of the four perspectives.",
        2: "Internal business is one of the four perspectives.",
        3: "Financial is one of the four perspectives."
      },
      why: "The four perspectives are financial, customer, internal business, and innovation and learning. Competitors are compared within measures but are not a perspective.",
      rev: []
    },
    {
      id: "f2c-11", o: "f2c", type: "mc", marks: 2, diff: 2,
      stem: "Hassan runs an engineering consultancy whose strategy depends on keeping its skilled engineers. Which balanced scorecard measure tracks this most directly, and in which perspective?",
      options: ["Fee income per engineer, financial", "Client satisfaction score, customer", "Projects finished on schedule, internal business", "Engineer staff turnover, innovation and learning"],
      answer: 3,
      wrong: {
        0: "Fee income measures financial results, not whether engineers stay.",
        1: "Client satisfaction shows how clients see the firm, not staff retention.",
        2: "On-time projects measure a process, not whether skills are kept."
      },
      why: "Keeping skilled people is about the organisation's capability to improve, so staff turnover sits in the innovation and learning perspective.",
      rev: []
    },
    {
      id: "f2c-12", o: "f2c", type: "mc", marks: 2, diff: 2,
      stem: "Why is the balanced scorecard described as 'balanced'?",
      options: ["It gives each department an equal share of the budget", "It weights the four perspectives equally in one score", "It balances financial and non-financial, short- and long-term measures", "It checks that the statement of financial position balances"],
      answer: 2,
      wrong: {
        0: "The scorecard measures performance; it does not allocate budgets.",
        1: "It keeps separate measures in each perspective rather than adding them into one score.",
        3: "Balancing the accounts is a bookkeeping matter, not what the name refers to."
      },
      why: "It balances financial with non-financial measures, internal with external views, and short-term results with long-term capability.",
      rev: []
    },
    {
      id: "f2c-13", o: "f2c", type: "mc", marks: 2, diff: 3,
      stem: "A divisional manager meets this year's profit target by cutting staff training and delaying machine maintenance. In which perspectives of a balanced scorecard would the damage show first?",
      options: ["Financial only", "Innovation and learning, and internal business", "Customer only", "Financial and customer"],
      answer: 1,
      wrong: {
        0: "Profit rose this year, so the financial measures would look good at first.",
        2: "Customers feel the effects only later, once processes slip.",
        3: "Financial results improved this year; customers notice only later."
      },
      why: "Less training lowers innovation and learning measures, and poor maintenance shows in process measures such as breakdowns, well before customers and profit suffer.",
      rev: []
    },
    {
      id: "f2c-14", o: "f2c", type: "match", marks: 2, diff: 2,
      stem: "Would each of the following be a suitable customer perspective measure for a car repair garage?",
      rows: ["Percentage of customers who return within a year", "Average customer rating out of 5", "Mechanic hours per repair job", "Gross profit margin on parts"],
      cols: ["Yes", "No"],
      answer: [0, 0, 1, 1],
      why: "Return visits and ratings show how customers see the garage. Mechanic hours per job measure an internal process, and the parts margin is financial.",
      rev: []
    },

    // f2d: critical success factors and KPIs
    {
      id: "f2d-01", o: "f2d", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following best describes a critical success factor?",
      options: ["A measurable target used to track progress each month", "An area where the organisation must do well to meet its objectives", "A financial ratio comparing profit with capital", "The organisation's long-term statement of purpose"],
      answer: 1,
      wrong: {
        0: "A measurable indicator with a target is a KPI, not a CSF.",
        2: "That describes ROCE, a financial measure.",
        3: "That is the mission statement, from which CSFs are later drawn."
      },
      why: "A CSF is an area of performance that must go right for the organisation to succeed; KPIs then measure it.",
      rev: []
    },
    {
      id: "f2d-02", o: "f2d", type: "match", marks: 2, diff: 1,
      stem: "For a supermarket, is each of the following a critical success factor (CSF) or a key performance indicator (KPI)?",
      rows: ["Fresh food on the shelves", "Percentage of stock thrown away past its date", "Fast service at the checkout", "Average queue time in minutes"],
      cols: ["CSF", "KPI"],
      answer: [0, 1, 0, 1],
      why: "Fresh food and fast service are areas that must go right (CSFs). Waste percentage and queue minutes are measurable indicators of them (KPIs).",
      rev: []
    },
    {
      id: "f2d-03", o: "f2d", type: "mc", marks: 2, diff: 1,
      stem: "A key performance indicator must be ________, so that actual performance can be compared with a target. Which word(s) correctly complete this sentence?",
      options: ["confidential", "measurable", "qualitative", "financial"],
      answer: 1,
      wrong: {
        0: "KPIs are usually shared so that people know what they are aiming for.",
        2: "A purely qualitative statement cannot be compared with a numerical target.",
        3: "Many KPIs are non-financial, such as delivery times or complaints."
      },
      why: "A KPI turns a CSF into something that can be counted or timed, so progress against a target can be checked.",
      rev: []
    },
    {
      id: "f2d-04", o: "f2d", type: "mc", marks: 2, diff: 2,
      stem: "Jonas runs an online bookshop. He has decided that fast delivery is a critical success factor. Which of the following is the most suitable KPI for it?",
      options: ["Number of titles listed on the website", "Website hosting cost per month", "Percentage of orders delivered within two days", "Gross profit margin on book sales"],
      answer: 2,
      wrong: {
        0: "The range of titles relates to choice, not speed of delivery.",
        1: "Hosting cost is an input cost and says nothing about delivery speed.",
        3: "The margin is a financial result, not a measure of delivery speed."
      },
      why: "A KPI should measure its CSF directly: the share of orders arriving within two days shows how fast delivery is.",
      rev: []
    },
    {
      id: "f2d-05", o: "f2d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are features of a well-designed KPI?",
      options: ["It is worded broadly, such as 'better service'", "It is linked to a critical success factor", "It is set with no regard to whether it can be achieved", "It has a target and a time frame", "It can be measured only once every few years"],
      answer: [1, 3],
      wrong: {
        0: "A broad phrase cannot be measured; a KPI must be specific.",
        2: "A good target is achievable (the A in SMART).",
        4: "A KPI needs measuring often enough for managers to act."
      },
      why: "Good KPIs are SMART (specific, measurable, achievable, relevant, time-bound) and each tracks a critical success factor.",
      rev: []
    },
    {
      id: "f2d-06", o: "f2d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. (1) Each critical success factor may be tracked by one or more KPIs. (2) Every business in an industry must have exactly the same critical success factors. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is wrong: CSFs also depend on each firm's own strategy.",
        2: "Only statement 1 holds; a budget airline and a luxury airline have different CSFs.",
        3: "Statement 1 is right: one CSF, such as quality, can need several KPIs."
      },
      why: "A CSF such as service quality can be measured several ways. CSFs depend on the industry but also on the firm's own competitive strategy and situation.",
      rev: []
    },
    {
      id: "f2d-07", o: "f2d", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a key performance indicator?",
      options: ["Average call waiting time", "Staff turnover rate", "Delivering an excellent customer experience", "Defects per 1,000 units"],
      answer: 2,
      wrong: {
        0: "Waiting time is measured in minutes, so it is a KPI.",
        1: "Staff turnover is a measurable percentage, so it is a KPI.",
        3: "Defects per 1,000 units is a measurable rate, so it is a KPI."
      },
      why: "An excellent customer experience is an area that must go right, a CSF; it is not itself measurable until KPIs are attached.",
      rev: []
    },
    {
      id: "f2d-08", o: "f2d", type: "mc", marks: 2, diff: 2,
      stem: "A hospital's emergency department has 'patients seen quickly' as a critical success factor. Which KPI measures it best?",
      options: ["Number of beds in the department", "Total salary cost of emergency staff", "Number of patients treated in the year", "Percentage of patients seen within four hours of arrival"],
      answer: 3,
      wrong: {
        0: "Bed numbers are a resource, not a measure of waiting.",
        1: "Salary cost is an input cost and says nothing about speed.",
        2: "A count of patients shows volume, not how quickly each was seen."
      },
      why: "The KPI must show how well the CSF is achieved: the share of patients seen within a set time measures speed directly.",
      rev: []
    },
    {
      id: "f2d-09", o: "f2d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about CSFs and KPIs true or false?",
      rows: ["KPIs should be few enough to keep managers focused.", "A KPI with no target is just as useful as one with a target.", "KPIs may be financial or non-financial.", "A critical success factor is stated as a number."],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "A short list of KPIs focuses attention, and they can be financial or not. A KPI needs a target to judge performance; the CSF is the area in words, the KPI the number.",
      rev: []
    },
    {
      id: "f2d-10", o: "f2d", type: "mc", marks: 2, diff: 1,
      stem: "An airline's critical success factor is punctual departures. Which KPI measures it most directly?",
      options: ["Percentage of flights leaving within 15 minutes of schedule", "Number of flights scheduled each week", "Fuel cost per flight", "Number of aircraft in the fleet"],
      answer: 0,
      wrong: {
        1: "The number of flights shows capacity, not punctuality.",
        2: "Fuel cost is an input cost, unrelated to punctuality.",
        3: "Fleet size is a resource, not a measure of timeliness."
      },
      why: "A KPI must measure its CSF: the share of flights leaving close to schedule shows how punctual the airline is.",
      rev: []
    },
    {
      id: "f2d-11", o: "f2d", type: "mc", marks: 2, diff: 2,
      stem: "In which order should an organisation set these?",
      options: ["KPIs, CSFs, objectives, mission", "Objectives, mission, KPIs, CSFs", "CSFs, mission, objectives, KPIs", "Mission, objectives, CSFs, KPIs"],
      answer: 3,
      wrong: {
        0: "This is the reverse: KPIs come last, as they measure the CSFs.",
        1: "The mission comes first, and CSFs must exist before KPIs can measure them.",
        2: "CSFs follow from the mission and objectives, not before them."
      },
      why: "The mission gives purpose, objectives say what to achieve, CSFs say what must go right to achieve it, and KPIs measure each CSF.",
      rev: []
    },
    {
      id: "f2d-12", o: "f2d", type: "mr", marks: 2, diff: 2,
      stem: "A gym's critical success factor is 'keeping members coming back'. Which TWO of the following are suitable KPIs for it?",
      options: ["Number of exercise machines", "Percentage of members renewing each year", "Rent per square metre", "Average visits per member per month", "Number of staff employed"],
      answer: [1, 3],
      wrong: {
        0: "Machine numbers are a resource, not a sign that members return.",
        2: "Rent is an input cost and says nothing about members returning.",
        4: "Staff numbers are an input, not a measure of member loyalty."
      },
      why: "Renewal rates and visit frequency both show directly whether members keep coming back.",
      rev: []
    },
    {
      id: "f2d-13", o: "f2d", type: "mc", marks: 2, diff: 3,
      stem: "Call centre staff are judged on a single KPI: average call length, with a target of under 3 minutes. Customer complaints have risen. What is the most likely problem?",
      options: ["Staff hit the KPI by rushing calls instead of solving problems", "The KPI is not measurable", "The KPI has no time frame", "Call length is a financial measure"],
      answer: 0,
      wrong: {
        1: "Call length is easily timed, so it is measurable.",
        2: "It is an average with a target, measured over the period; time is not the issue.",
        3: "Call length is measured in minutes, not money."
      },
      why: "A KPI that does not fully reflect its CSF (helping customers) can distort behaviour: staff chase the number at the expense of the result it stands for.",
      rev: []
    },
    {
      id: "f2d-14", o: "f2d", type: "match", marks: 2, diff: 1,
      stem: "A restaurant has three critical success factors. Match each KPI to the CSF it measures.",
      rows: ["Average minutes from order to table", "Percentage of dishes sent back", "Repeat bookings per month"],
      cols: ["Speed of service", "Food quality", "Customer loyalty"],
      answer: [0, 1, 2],
      why: "Time from order to table measures speed, dishes sent back measure quality, and repeat bookings measure loyalty.",
      rev: []
    },

    // f2e: economy, efficiency and effectiveness
    {
      id: "f2e-01", o: "f2e", type: "match", marks: 2, diff: 1,
      stem: "A county council uses the following measures for its highways department. Which of the three Es does each measure?",
      rows: ["Price paid per tonne of road salt", "Potholes repaired per crew-day", "Percentage of roads rated in good condition", "Average price paid per traffic cone"],
      cols: ["Economy", "Efficiency", "Effectiveness"],
      answer: [0, 1, 2, 0],
      why: "Prices paid for inputs measure economy, repairs per crew-day relate outputs to inputs (efficiency), and road condition shows whether the objective is met (effectiveness).",
      rev: []
    },
    {
      id: "f2e-02", o: "f2e", type: "mc", marks: 2, diff: 1,
      stem: "In the context of value for money, what does economy mean?",
      options: ["Achieving the organisation's objectives", "Getting the most output from the inputs used", "Spending as little as possible in total", "Obtaining resources of the right quality at the lowest cost"],
      answer: 3,
      wrong: {
        0: "Achieving objectives is effectiveness.",
        1: "Output per unit of input is efficiency.",
        2: "Economy is about the cost of inputs of the right quality, not cutting spending regardless of need."
      },
      why: "Economy concerns inputs: buying the resources needed, at the right quality, for the lowest cost.",
      rev: []
    },
    {
      id: "f2e-03", o: "f2e", type: "mc", marks: 2, diff: 1,
      stem: "________ is the extent to which an organisation's outputs achieve its objectives. Which word(s) correctly complete this sentence?",
      options: ["Efficiency", "Economy", "Effectiveness", "Productivity"],
      answer: 2,
      wrong: {
        0: "Efficiency relates outputs to inputs, not to objectives.",
        1: "Economy concerns the cost of inputs.",
        3: "Productivity is output per input, close to efficiency, not achieving objectives."
      },
      why: "Effectiveness compares what was achieved with what the organisation set out to achieve.",
      rev: []
    },
    {
      id: "f2e-04", o: "f2e", type: "num", marks: 2, diff: 1,
      stem: "A district council's refuse service cost $1,872,000 last year and emptied 2,400,000 bins. As a measure of efficiency, what was the cost per bin emptied? Give your answer to the nearest cent ($ to two decimal places).",
      answer: { value: 0.78, dp: 2, unit: "$" },
      steps: [
        "Cost per bin = total cost ÷ bins emptied.",
        "= $1,872,000 ÷ 2,400,000 = $0.78."
      ],
      why: "Cost per unit of output relates inputs to outputs, so it is a measure of efficiency.",
      rev: []
    },
    {
      id: "f2e-05", o: "f2e", type: "mc", marks: 2, diff: 2,
      stem: "A health authority aimed to vaccinate 90% of the 9,000 children in its area. It vaccinated 7,650. What percentage of its target number of vaccinations did it achieve?",
      options: ["85.0%", "90.0%", "94.4%", "105.9%"],
      answer: 2,
      wrong: {
        0: "This is the share of all children vaccinated, not the share of the target achieved.",
        1: "This is the target rate itself, not what was achieved.",
        3: "This divides the target by the actual number, the wrong way round."
      },
      why: "Target = 9,000 x 90% = 8,100 children. Achieved ÷ target = 7,650 ÷ 8,100 = 94.4%, a measure of effectiveness.",
      rev: []
    },
    {
      id: "f2e-06", o: "f2e", type: "mc", marks: 2, diff: 1,
      stem: "Carla, head teacher of a state school, switched to a supplier selling exercise books of the same quality for 8% less. Which of the three Es has improved?",
      options: ["Economy", "Efficiency", "Effectiveness", "Equity"],
      answer: 0,
      wrong: {
        1: "Efficiency concerns outputs per input; the books bought are the same inputs at a lower price.",
        2: "Pupils' results, the school's objective, are not affected by the price paid.",
        3: "Equity, or fairness, is not one of the three Es of value for money."
      },
      why: "Buying inputs of the same quality for less is economy.",
      rev: []
    },
    {
      id: "f2e-07", o: "f2e", type: "mc", marks: 2, diff: 2,
      stem: "Why are the three Es used to judge public sector bodies instead of profit?",
      options: ["Public bodies have no costs to control", "Their main aim is to provide a service, not to earn a surplus", "Profit cannot be calculated for any public body", "The law forbids public bodies to measure performance"],
      answer: 1,
      wrong: {
        0: "Public bodies have large costs; economy and efficiency are about controlling them.",
        2: "Some public bodies charge fees and can show a surplus; the issue is that profit is not their aim.",
        3: "Public bodies are expected to measure their performance and report on it."
      },
      why: "Since the objective is a service, success is judged by value for money: inputs bought economically, used efficiently and producing effective results.",
      rev: []
    },
    {
      id: "f2e-08", o: "f2e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about value for money. (1) Cutting the cost of inputs always improves value for money. (2) A service can be economical and efficient yet still be ineffective. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: {
        0: "Statement 1 is wrong: cheaper inputs of poorer quality can reduce effectiveness.",
        2: "Only statement 2 holds; cost cuts do not always add value.",
        3: "Statement 2 is right: low costs and high output do not guarantee objectives are met."
      },
      why: "The three Es can pull apart. A cheap, fast service that misses its aims is economical and efficient but not effective.",
      rev: []
    },
    {
      id: "f2e-09", o: "f2e", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about the three Es true or false?",
      rows: ["Efficiency relates outputs to the inputs used.", "Economy is about achieving the organisation's objectives.", "Effectiveness compares outputs with objectives.", "Value for money means spending as little as possible."],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Efficiency is output per input and effectiveness is meeting objectives. Economy is about the cost of inputs, and value for money balances all three Es rather than minimum spending.",
      rev: []
    },
    {
      id: "f2e-10", o: "f2e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following make the performance of not-for-profit organisations hard to measure?",
      options: ["Their objectives are often many and may conflict", "They have no costs to measure", "Outcomes such as better health are hard to put a value on", "Their inputs cannot be counted", "They never set targets"],
      answer: [0, 2],
      wrong: {
        1: "They incur costs like any organisation; these can be measured.",
        3: "Inputs such as staff hours and supplies can be counted and costed.",
        4: "Many set targets, for example waiting times or pass rates."
      },
      why: "With several aims and outputs that are hard to value in money, there is no single measure, such as profit, to sum up success.",
      rev: []
    },
    {
      id: "f2e-11", o: "f2e", type: "num", marks: 2, diff: 1,
      stem: "A health clinic saw 14,040 patients in a year using 1,800 doctor hours. As a measure of efficiency, how many patients were seen per doctor hour? Give your answer to one decimal place.",
      answer: { value: 7.8, dp: 1, unit: "patients" },
      steps: [
        "Patients per doctor hour = patients seen ÷ doctor hours.",
        "= 14,040 ÷ 1,800 = 7.8."
      ],
      why: "Output (patients seen) per unit of input (doctor hours) measures efficiency.",
      rev: []
    },
    {
      id: "f2e-12", o: "f2e", type: "mc", marks: 2, diff: 2,
      stem: "A council runs a road safety campaign aimed at reducing accidents. Which measure best shows the campaign's effectiveness?",
      options: ["Cost per leaflet printed", "Leaflets delivered per hour of staff time", "Number of leaflets printed", "Fall in road injuries in the area"],
      answer: 3,
      wrong: {
        0: "The cost of an input measures economy.",
        1: "Output per hour of input measures efficiency.",
        2: "A count of output does not show whether the aim was met."
      },
      why: "Effectiveness asks whether the objective, fewer accidents, has been achieved, so the fall in injuries measures it.",
      rev: []
    },
    {
      id: "f2e-13", o: "f2e", type: "mc", marks: 2, diff: 2,
      stem: "A care home switched to a caterer charging $3.78 a meal instead of $4.20 for meals of the same quality. By what percentage has the cost per meal fallen?",
      options: ["42.0%", "11.1%", "10.0%", "90.0%"],
      answer: 2,
      wrong: {
        0: "This treats the $0.42 saving per meal as if it were a percentage.",
        1: "This divides the saving by the new price instead of the old one.",
        3: "This is the new price as a percentage of the old one, not the fall."
      },
      why: "Fall = ($4.20 − $3.78) ÷ $4.20 = $0.42 ÷ $4.20 = 10.0%. Paying less for inputs of the same quality improves economy.",
      rev: []
    },
    {
      id: "f2e-14", o: "f2e", type: "match", marks: 2, diff: 2,
      stem: "A university uses the measures below. Which of the three Es does each measure?",
      rows: ["Percentage of graduates in work within six months", "Lecturer salary rates against the national average", "Students taught per lecturer"],
      cols: ["Economy", "Efficiency", "Effectiveness"],
      answer: [2, 0, 1],
      why: "Graduate jobs show whether the aim of preparing students for work is met (effectiveness); salary rates are the cost of inputs (economy); students per lecturer is output per input (efficiency).",
      rev: []
    }
  ],
  mtq: [
    {
      id: "mtq-f2-01", area: "f", o: ["f2a", "f2b", "f2c"],
      scenario: "Calder Ltd makes garden furniture and sells only on credit. Its finance director, Ruth, is preparing a performance report for the board, comparing the last two years. Revenue grew after the company took on a new long-term loan to open a second factory. The board wants to know whether the growth has been good for the business, and is also thinking of adopting a balanced scorecard. Key figures are below.",
      table: { caption: "Calder Ltd: key figures", head: ["Item", "Year 1 ($)", "Year 2 ($)"], rows: [["Revenue", "3,000,000", "3,600,000"], ["Cost of sales", "1,800,000", "2,268,000"], ["Operating profit", "450,000", "432,000"], ["Equity", "2,000,000", "2,000,000"], ["Long-term loan", "500,000", "1,000,000"], ["Inventory", "200,000", "315,000"], ["Trade receivables", "410,000", "592,000"], ["Cash", "90,000", "20,000"], ["Current liabilities", "350,000", "450,000"]] },
      items: [
        {
          id: "mtq-f2-01-1", type: "num", marks: 2, diff: 1,
          stem: "What was Calder's return on capital employed in Year 2? Give your answer as a percentage to one decimal place.",
          answer: { value: 14.4, dp: 1, unit: "%" },
          steps: [
            "Capital employed in Year 2 = equity + long-term loan = $2,000,000 + $1,000,000 = $3,000,000.",
            "ROCE = $432,000 ÷ $3,000,000 x 100% = 14.4%.",
            "For comparison, Year 1 = $450,000 ÷ $2,500,000 = 18.0%."
          ],
          why: "ROCE divides operating profit by capital employed, which includes the long-term loan but not current liabilities.",
          rev: []
        },
        {
          id: "mtq-f2-01-2", type: "mc", marks: 2, diff: 2,
          stem: "What was Calder's quick ratio in Year 2?",
          options: ["0.04", "0.74", "1.36", "2.06"],
          answer: 2,
          wrong: {
            0: "This counts only the cash; receivables are quick assets too.",
            1: "This removes receivables instead of inventory.",
            3: "This is the current ratio, with inventory still included."
          },
          why: "Quick ratio = (current assets − inventory) ÷ current liabilities = ($592,000 + $20,000) ÷ $450,000 = 1.36.",
          rev: []
        },
        {
          id: "mtq-f2-01-3", type: "num", marks: 2, diff: 2,
          stem: "What was Calder's receivables collection period in Year 2? Give your answer in days to one decimal place.",
          answer: { value: 60, dp: 1, unit: "days" },
          steps: [
            "All sales are on credit, so credit sales = revenue = $3,600,000.",
            "Receivables collection period = $592,000 ÷ $3,600,000 x 365 = 60.0 days.",
            "For comparison, Year 1 = $410,000 ÷ $3,000,000 x 365 = 49.9 days."
          ],
          why: "The collection period divides year-end receivables by credit sales and multiplies by 365; customers took about ten days longer to pay in Year 2.",
          rev: []
        },
        {
          id: "mtq-f2-01-4", type: "match", marks: 2, diff: 2,
          stem: "How did each of the following ratios change from Year 1 to Year 2? Gearing is measured as debt ÷ (debt + equity).",
          rows: ["Gross profit margin", "Asset turnover", "Gearing", "Quick ratio"],
          cols: ["Rose", "Fell", "Unchanged"],
          answer: [1, 2, 0, 1],
          why: "Gross margin fell from 40% to 37%. Asset turnover stayed at 1.2 times ($3.0m ÷ $2.5m and $3.6m ÷ $3.0m). Gearing rose from 20% to 33.3%. The quick ratio fell from 1.43 to 1.36.",
          rev: []
        },
        {
          id: "mtq-f2-01-5", type: "mr", marks: 2, diff: 2,
          stem: "Ruth suggests measures for the customer perspective of a balanced scorecard. Which TWO of the following belong in that perspective?",
          options: ["Return on capital employed", "Repeat orders as a percentage of all orders", "Staff training days per employee", "Average customer satisfaction score", "Units produced per machine hour"],
          answer: [1, 3],
          wrong: {
            0: "ROCE belongs to the financial perspective.",
            2: "Training builds future capability: the innovation and learning perspective.",
            4: "Output per machine hour measures a process: the internal business perspective."
          },
          why: "The customer perspective asks how customers see the business; repeat orders and satisfaction scores answer that directly.",
          rev: []
        }
      ],
      rev: []
    }
  ]
};
