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
    },
    f2f: {
      cap: "Labour ratios",
      tldr: "Efficiency compares output with hours worked, capacity compares hours worked with budget, and activity is the two multiplied.",
      icon: "chart",
      points: [
        { h: "Standard hours", t: "A **standard hour** is the work that should be done in one hour. Converting each product's output into standard hours lets output of **different products** be added together." },
        { h: "Efficiency ratio", t: "**Standard hours of actual output ÷ actual hours worked x 100%.** Above 100% means the work took fewer hours than the standard allows: staff worked faster than standard." },
        { h: "Capacity ratio", t: "**Actual hours worked ÷ budgeted hours x 100%.** Above 100% means more hours were worked than planned, for example through overtime; below 100% means fewer, for example through absence or a strike." },
        { h: "Activity ratio", t: "**Standard hours of actual output ÷ budgeted hours x 100%.** Also called the production volume ratio, it compares actual output with budgeted output, both in standard hours." },
        { h: "How they link", t: "**Activity = efficiency x capacity**, with each as a decimal. So any two ratios give the third: capacity = activity ÷ efficiency." },
        { h: "Link to variances", t: "Efficiency above 100% goes with a **favourable labour efficiency variance**. Under absorption costing, capacity below 100% goes with an **adverse fixed overhead capacity variance**." },
        { h: "Reading them together", t: "An activity ratio near 100% can hide two opposite effects: many extra hours worked slowly, or fewer hours worked fast. Look at **both parts** before judging." }
      ],
      visual: {
        kind: "compare", title: "The three ratios",
        cols: ["Formula", "Above 100% means"],
        rows: [
          { h: "Efficiency", cells: ["Standard hours of output ÷ actual hours", "Output made faster than standard"] },
          { h: "Capacity", cells: ["Actual hours ÷ budgeted hours", "More hours worked than budgeted"] },
          { h: "Activity", cells: ["Standard hours of output ÷ budgeted hours", "More output than budgeted"] }
        ]
      },
      terms: [
        { t: "Standard hour", d: "The amount of work that should be done in one hour at standard efficiency, used as a common unit of output." },
        { t: "Efficiency ratio", d: "Standard hours of actual output as a percentage of actual hours worked." },
        { t: "Capacity ratio", d: "Actual hours worked as a percentage of budgeted hours." },
        { t: "Activity ratio", d: "Standard hours of actual output as a percentage of budgeted hours; also the production volume ratio." }
      ],
      example: {
        scenario: "Lyndon Cabinets budgets 2,400 hours for the month. It makes 300 desks (standard 4 hours each) and 250 shelves (standard 3.6 hours each), working 2,500 hours.",
        steps: [
          "Standard hours of output = 300 x 4 + 250 x 3.6 = 1,200 + 900 = 2,100.",
          "Efficiency = 2,100 ÷ 2,500 = 84%.",
          "Capacity = 2,500 ÷ 2,400 = 104.2% (to one decimal place).",
          "Activity = 2,100 ÷ 2,400 = 87.5%.",
          "Check: 0.84 x 2,500 ÷ 2,400 = 0.875, so efficiency x capacity = activity."
        ],
        answer: "Lyndon worked more hours than budgeted (capacity 104.2%) but slowly (efficiency 84%), so output was only 87.5% of budget."
      },
      traps: [
        { wrong: "Efficiency is actual hours ÷ budgeted hours.", right: "That is capacity; efficiency compares standard hours of output with actual hours." },
        { wrong: "Add the ratios to get activity.", right: "Multiply them: activity = efficiency x capacity." },
        { wrong: "Capacity at 100% means output met budget.", right: "It means hours met budget; output also depends on efficiency." },
        { wrong: "Count units of different products together.", right: "Convert each to standard hours before adding." }
      ],
      check: {
        q: "Standard hours of actual output are 900 and actual hours worked are 1,000. What is the efficiency ratio?",
        options: ["111%", "90%", "100%"],
        answer: 1,
        why: "Efficiency = standard hours of actual output ÷ actual hours worked = 900 ÷ 1,000 = 90%."
      }
    },
    f2g: {
      cap: "Using resources",
      tldr: "Utilisation measures compare what a resource was used for with what it could do: rooms filled, hours billed, machines running.",
      icon: "factory",
      points: [
        { h: "The idea", t: "**Utilisation** = resource actually used ÷ resource available x 100%. Every business has a key resource whose idle time costs money: staff hours, machines, rooms, seats or vehicles." },
        { h: "In manufacturing", t: "Measures include **machine utilisation** (hours run ÷ hours available), **labour utilisation** (productive hours ÷ paid hours), **idle time %**, output per labour hour and the **yield** of a process against what was expected." },
        { h: "In services", t: "Measures include **room or bed occupancy**, **seat load factor**, **chargeable hours** as a % of paid hours, and revenue per available room or seat." },
        { h: "Perishable capacity", t: "A service cannot be stored: an empty hotel room or plane seat tonight is **lost for ever**. So filling capacity matters even more in services than in manufacturing." },
        { h: "Composite cost units", t: "Where output varies in two ways, services use a **composite unit**: tonne-kilometre for hauliers, passenger-kilometre for buses, patient-day for hospitals. Cost per unit = total cost ÷ composite units." },
        { h: "Productivity", t: "**Productivity** = output ÷ input, such as units per labour hour. A change in productivity compares output per hour in the two periods, not just the change in output." },
        { h: "More is not always better", t: "Running machines flat out can build **unwanted inventory**; filling rooms through deep price cuts can **lower revenue**. Read utilisation alongside profit and quality." }
      ],
      visual: {
        kind: "compare", title: "Measures of utilisation",
        cols: ["Manufacturing", "Services"],
        rows: [
          { h: "Main resource", cells: ["Machines and production staff", "Staff time, rooms, seats, vehicles"] },
          { h: "Use of capacity", cells: ["Machine hours run ÷ available", "Occupancy or load factor"] },
          { h: "Use of staff", cells: ["Productive hours ÷ paid hours", "Chargeable hours ÷ paid hours"] },
          { h: "Unit of output", cells: ["Unit, batch or standard hour", "Composite unit, such as patient-day"] },
          { h: "Unused capacity", cells: ["Output can be stored", "Lost for ever"] }
        ]
      },
      terms: [
        { t: "Utilisation", d: "The share of a resource's available capacity that was actually used." },
        { t: "Occupancy rate", d: "Rooms or beds used as a percentage of those available in the period." },
        { t: "Load factor", d: "Seats or capacity sold as a percentage of the capacity actually offered." },
        { t: "Chargeable hours", d: "Staff hours billed to clients, often shown as a percentage of hours paid." },
        { t: "Composite cost unit", d: "A unit combining two measures of output, such as the tonne-kilometre." },
        { t: "Idle time", d: "Hours paid for in which no productive work was done." }
      ],
      example: {
        scenario: "Brookfield Lodge has 50 rooms and opens 30 nights in June, selling 1,200 room-nights. Its costs for June are $54,000.",
        steps: [
          "Room-nights available = 50 x 30 = 1,500.",
          "Occupancy = 1,200 ÷ 1,500 = 80%.",
          "Cost per room-night sold = $54,000 ÷ 1,200 = $45.",
          "Cost per room-night available = $54,000 ÷ 1,500 = $36, the cost of being open whether or not rooms sell."
        ],
        answer: "The lodge filled 80% of its rooms; each room-night sold cost $45, and the 300 unsold nights earned nothing."
      },
      traps: [
        { wrong: "Use scheduled capacity that was never offered.", right: "Load factor uses capacity actually offered, such as flights flown." },
        { wrong: "Higher utilisation always means better results.", right: "It can build unwanted inventory or come from price cuts." },
        { wrong: "Cost per patient is cost per patient-day.", right: "Divide by patient-days, not by the number of patients." },
        { wrong: "A rise in units made is a rise in productivity.", right: "Productivity is output per unit of input, so hours matter too." }
      ],
      check: {
        q: "A bus carries 40 passengers 10 km and 20 passengers 5 km. How many passenger-kilometres is that?",
        options: ["75", "500", "60"],
        answer: 1,
        why: "Passenger-km = 40 x 10 + 20 x 5 = 400 + 100 = 500."
      }
    },
    f2h: {
      cap: "ROI and RI",
      tldr: "ROI is profit as a % of capital employed; RI is profit less a charge for the capital used. Each can steer managers wrongly.",
      icon: "money",
      points: [
        { h: "Return on investment", t: "**ROI = controllable profit ÷ capital employed x 100%.** Capital employed is usually the division's net assets, often at net book value." },
        { h: "Residual income", t: "**RI = controllable profit − imputed interest**, where imputed interest = cost of capital x capital employed. RI is an absolute amount in $, not a percentage." },
        { h: "Which profit", t: "Use profit the manager **controls**, before interest and before head office costs the manager cannot influence. Judging managers on items outside their control is unfair and demotivating." },
        { h: "ROI: for and against", t: "A % is easy to understand and to **compare** across divisions of different size. But a manager may **reject** a project earning above the cost of capital because it would lower the division's ROI." },
        { h: "RI: for and against", t: "RI rises with **any** project earning more than the cost of capital, so it fits the company's interest, and each division can have its own cost of capital. But bigger divisions show bigger RI, so comparing sizes is hard." },
        { h: "Shared weaknesses", t: "Both rest on accounting profit and asset values. As assets are depreciated, **ROI rises** with no real improvement, so managers may put off replacing old assets. Both look at one year, encouraging short-termism." },
        { h: "Decision rule", t: "A manager on ROI accepts a project only if its ROI beats the **division's current ROI**. A manager on RI accepts it if its ROI beats the **cost of capital**." }
      ],
      visual: {
        kind: "chart", type: "line", title: "ROI rises as an asset ages",
        x: "Year", y: "ROI on opening net book value (%)",
        series: [
          { label: "ROI", points: [[1, 12], [2, 15], [3, 20], [4, 30], [5, 60]] }
        ],
        note: "Asset cost $1,000,000, depreciated $200,000 a year; profit stays $120,000. Nothing improves, yet ROI climbs."
      },
      terms: [
        { t: "Return on investment", d: "Controllable profit as a percentage of the capital employed in a division." },
        { t: "Residual income", d: "Controllable profit less an imputed interest charge on the capital employed." },
        { t: "Imputed interest", d: "A notional charge equal to the cost of capital multiplied by the capital employed." },
        { t: "Controllable profit", d: "Profit after deducting only the costs that the divisional manager can influence." },
        { t: "Dysfunctional decision", d: "A choice that improves a manager's measure but harms the company as a whole." }
      ],
      example: {
        scenario: "Kelso division has capital employed of $2,000,000 and controllable profit of $360,000. The group's cost of capital is 14%. A new project costs $500,000 and adds $80,000 a year to profit.",
        steps: [
          "Current ROI = $360,000 ÷ $2,000,000 = 18%; project ROI = $80,000 ÷ $500,000 = 16%.",
          "ROI with the project = $440,000 ÷ $2,500,000 = 17.6%, lower than 18%.",
          "Current RI = $360,000 − 14% x $2,000,000 = $360,000 − $280,000 = $80,000.",
          "Project RI = $80,000 − 14% x $500,000 = $80,000 − $70,000 = $10,000, so RI rises to $90,000.",
          "The project earns more than the 14% cost of capital, so the group gains from it."
        ],
        answer: "Judged on ROI the manager would reject the project (ROI falls to 17.6%); judged on RI he would accept it (RI rises by $10,000)."
      },
      traps: [
        { wrong: "RI is a percentage like ROI.", right: "RI is an amount in $: profit less imputed interest." },
        { wrong: "A project above the cost of capital always raises ROI.", right: "It raises ROI only if it beats the division's current ROI." },
        { wrong: "A rising ROI proves better performance.", right: "Depreciation alone lifts ROI as net book value falls." },
        { wrong: "Use profit after head office charges.", right: "Use controllable profit, before costs the manager cannot influence." }
      ],
      check: {
        q: "A division earns profit of $90,000 on capital employed of $600,000. What is its ROI?",
        options: ["6.7%", "15%", "90%"],
        answer: 1,
        why: "ROI = profit ÷ capital employed = $90,000 ÷ $600,000 = 15%."
      }
    },
    f2i: {
      cap: "Quality and TQM",
      tldr: "Services are hard to measure as they are intangible and variable; TQM aims for zero defects through prevention and constant improvement.",
      icon: "shield",
      points: [
        { h: "What makes services different", t: "Services are **intangible** (nothing to touch), **simultaneous** (made and used at once), **perishable** (cannot be stored) and **heterogeneous** (vary each time). Ownership does not pass to the customer." },
        { h: "Measuring service quality", t: "With no product to inspect, services use **customer** measures: complaints, repeat business, survey scores, waiting times, on-time rates and mystery shoppers." },
        { h: "Measuring product quality", t: "Manufacturers can count **defects**: rejects at inspection, scrap, rework, returns, warranty claims per 1,000 units sold and on-time delivery." },
        { h: "Total quality management", t: "**TQM** makes quality everyone's job, aims for **zero defects** and getting it **right first time**, and treats each department as a customer of those that supply it." },
        { h: "Continuous improvement", t: "TQM seeks constant small improvements, known as **kaizen**, from every employee, rather than accepting today's standard as good enough." },
        { h: "Costs of quality", t: "**Prevention** (training, design) and **appraisal** (inspection, testing) are costs of conformance. **Internal failure** (scrap, rework) and **external failure** (warranty, returns, lost reputation) are costs of non-conformance." },
        { h: "The TQM trade-off", t: "Spending more on **prevention** should cut failure costs by more, and as quality is built in, the need for **appraisal** falls too." }
      ],
      visual: {
        kind: "compare", title: "The four costs of quality",
        cols: ["When it arises", "Example"],
        rows: [
          { h: "Prevention", cells: ["Before production, to stop defects", "Training staff, quality design"] },
          { h: "Appraisal", cells: ["Checking that standards are met", "Inspecting goods, testing samples"] },
          { h: "Internal failure", cells: ["Defects found before the customer", "Scrap, rework, downtime"] },
          { h: "External failure", cells: ["Defects found by the customer", "Warranty repairs, refunds, recalls"] }
        ]
      },
      terms: [
        { t: "Intangibility", d: "A service has no physical form that can be seen or touched before it is bought." },
        { t: "Perishability", d: "A service cannot be stored, so capacity not used at the time is lost." },
        { t: "Heterogeneity", d: "A service varies each time it is given, as it depends on people and circumstances." },
        { t: "Total quality management", d: "An approach in which everyone works continuously to meet customer needs with no defects." },
        { t: "Kaizen", d: "Continuous improvement through many small steps involving every employee." },
        { t: "Cost of conformance", d: "Prevention and appraisal costs spent to make sure products meet the standard." }
      ],
      example: {
        scenario: "Marsh Valves lists its quality costs: staff training $12,000, inspection of finished valves $20,000, scrapped valves $8,000 and warranty repairs $25,000.",
        steps: [
          "Prevention: training, $12,000.",
          "Appraisal: inspection, $20,000. Cost of conformance = $12,000 + $20,000 = $32,000.",
          "Internal failure: scrap, $8,000 (found before the customer).",
          "External failure: warranty repairs, $25,000. Cost of non-conformance = $8,000 + $25,000 = $33,000.",
          "Under TQM, more spent on training should cut the $33,000 of failure costs."
        ],
        answer: "Conformance costs $32,000 and non-conformance $33,000; most failure cost reaches the customer, the costliest kind."
      },
      traps: [
        { wrong: "Quality is the inspectors' job.", right: "Under TQM every employee is responsible for quality." },
        { wrong: "Some defects are an acceptable cost.", right: "TQM aims for zero defects and right first time." },
        { wrong: "Rework is an external failure cost.", right: "Defects found before the customer are internal failure." },
        { wrong: "Service quality is inspected before delivery.", right: "Services are used as they are made, so customer measures are needed." }
      ],
      check: {
        q: "A firm refunds customers who returned faulty goods. Which cost of quality is this?",
        options: ["Appraisal cost", "Internal failure cost", "External failure cost"],
        answer: 2,
        why: "The fault was found after the goods reached the customer, so the refund is an external failure cost."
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
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
    },
    {
      id: "f2a-07", o: "f2a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about profitability ratios true or false?",
      rows: ["Gross profit margin is gross profit divided by revenue.", "A rise in administration costs lowers the gross profit margin.", "ROCE equals the operating profit margin multiplied by asset turnover.", "ROCE is calculated using profit after interest."],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Administration costs sit below gross profit, so they affect only the operating margin. Operating profit ÷ revenue x revenue ÷ capital employed gives ROCE, which uses profit before interest.",
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
    },
    {
      id: "f2a-11", o: "f2a", type: "mr", marks: 2, diff: 3,
      stem: "A company's operating profit will be the same whichever of the following it does. Which TWO of them would increase its ROCE?",
      options: ["Issuing new shares and keeping the cash in the bank", "Repaying part of a long-term loan out of surplus cash", "Revaluing land upwards in the statement of financial position", "Selling unused machinery at its carrying amount and returning the cash to shareholders", "Taking out a new long-term loan and holding the cash"],
      answer: [1, 3],
      wrong: {
        0: "New equity raises capital employed with no rise in profit, so ROCE falls.",
        2: "A revaluation raises equity and so capital employed, which lowers ROCE.",
        4: "A long-term loan adds to capital employed, so ROCE falls."
      },
      why: "With operating profit fixed, ROCE rises only if capital employed falls. Repaying a long-term loan cuts non-current liabilities (and cash), and returning the proceeds of idle machinery cuts equity (and assets). The interest saved on the loan does not count, as ROCE uses profit before interest.",
      rev: ['solve', 'fact']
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
      rev: ["solve", "fact"]
    },
    {
      id: "f2a-13", o: "f2a", type: "mc", marks: 2, diff: 3,
      stem: "Over a year a company's current ratio rose from 1.4 to 2.1, while its quick ratio fell from 0.9 to 0.7. Which of the following is the most likely explanation?",
      options: ["Customers are paying more quickly", "Cash balances have risen", "Trade payables have increased", "Inventory has built up"],
      answer: 3,
      wrong: {
        0: "Faster payment turns receivables into cash, which leaves both ratios unchanged rather than moving them apart.",
        1: "More cash raises the quick ratio as well as the current ratio.",
        2: "Higher current liabilities would lower both ratios."
      },
      why: "The only difference between the ratios is inventory. A current ratio rising while the quick ratio falls points to more inventory relative to current liabilities.",
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
    },
    {
      id: "f2a-15", o: "f2a", type: "match", marks: 2, diff: 1,
      stem: "Is each of the following a measure of profitability or of liquidity?",
      rows: ["Current ratio", "Return on capital employed", "Quick ratio", "Gross profit margin"],
      cols: ["Profitability", "Liquidity"],
      answer: [1, 0, 1, 0],
      why: "The current and quick ratios compare short-term assets with short-term debts, so they measure liquidity. ROCE and the gross margin measure how well capital and sales earn profit.",
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
    },
    {
      id: "f2b-07", o: "f2b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about gearing true or false?",
      rows: ["A highly geared company gets a large share of its long-term finance from debt.", "Higher gearing makes the returns to shareholders more variable.", "Taking on more debt raises interest cover, if nothing else changes.", "Gearing measures a company's short-term liquidity."],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Debt carries interest that must be paid first, so profit left for shareholders swings more. More debt means more interest, so cover falls. Gearing concerns long-term finance, not short-term liquidity.",
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
    },
    {
      id: "f2b-15", o: "f2b", type: "match", marks: 2, diff: 1,
      stem: "Which type of ratio is each of the following?",
      rows: ["Inventory holding period", "Interest cover", "Quick ratio", "Asset turnover"],
      cols: ["Efficiency", "Gearing", "Liquidity"],
      answer: [0, 1, 2, 0],
      why: "Holding periods and asset turnover show how well assets are used (efficiency). Interest cover shows the burden of debt (gearing). The quick ratio tests short-term debt-paying ability (liquidity).",
      rev: ["solve", "fact"]
    },

    // f2c: the balanced scorecard
    {
      id: "f2c-01", o: "f2c", type: "match", marks: 2, diff: 1,
      stem: "To which balanced scorecard perspective does each measure belong?",
      rows: ["Customer retention rate", "Training hours per employee", "Return on capital employed", "Average production cycle time"],
      cols: ["Financial", "Customer", "Internal business", "Innovation and learning"],
      answer: [1, 3, 0, 2],
      why: "Retention shows how customers see the business; training builds future skills (innovation and learning); ROCE is a shareholder measure; cycle time measures a process the business must excel at.",
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
    },
    {
      id: "f2c-03", o: "f2c", type: "match", marks: 2, diff: 1,
      stem: "Match each question to the balanced scorecard perspective that asks it.",
      rows: ["What must we excel at?", "How do we look to shareholders?", "Can we continue to improve and create value?", "How do customers see us?"],
      cols: ["Financial", "Customer", "Internal business", "Innovation and learning"],
      answer: [2, 0, 3, 1],
      why: "Each perspective answers one question: financial for shareholders, customer for how customers see the business, internal business for processes to excel at, innovation and learning for future improvement.",
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
    },
    {
      id: "f2c-07", o: "f2c", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about the balanced scorecard true or false?",
      rows: ["Its four perspectives are financial, customer, internal business, and innovation and learning.", "It replaces financial measures with non-financial ones.", "Each perspective should have goals and measures linked to the strategy.", "It can be used only by profit-seeking companies."],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "The scorecard keeps the financial perspective beside three others and links goals in each to strategy. Public and not-for-profit bodies use it too.",
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
    },
    {
      id: "f2c-14", o: "f2c", type: "match", marks: 2, diff: 2,
      stem: "Would each of the following be a suitable customer perspective measure for a car repair garage?",
      rows: ["Percentage of customers who return within a year", "Average customer rating out of 5", "Mechanic hours per repair job", "Gross profit margin on parts"],
      cols: ["Yes", "No"],
      answer: [0, 0, 1, 1],
      why: "Return visits and ratings show how customers see the garage. Mechanic hours per job measure an internal process, and the parts margin is financial.",
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
    },
    {
      id: "f2d-02", o: "f2d", type: "match", marks: 2, diff: 1,
      stem: "For a supermarket, is each of the following a critical success factor (CSF) or a key performance indicator (KPI)?",
      rows: ["Fresh food on the shelves", "Percentage of stock thrown away past its date", "Fast service at the checkout", "Average queue time in minutes"],
      cols: ["CSF", "KPI"],
      answer: [0, 1, 0, 1],
      why: "Fresh food and fast service are areas that must go right (CSFs). Waste percentage and queue minutes are measurable indicators of them (KPIs).",
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
    },
    {
      id: "f2d-09", o: "f2d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about CSFs and KPIs true or false?",
      rows: ["KPIs should be few enough to keep managers focused.", "A KPI with no target is just as useful as one with a target.", "KPIs may be financial or non-financial.", "A critical success factor is stated as a number."],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "A short list of KPIs focuses attention, and they can be financial or not. A KPI needs a target to judge performance; the CSF is the area in words, the KPI the number.",
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
    },
    {
      id: "f2d-11", o: "f2d", type: "mc", marks: 2, diff: 2,
      stem: "In which order should an organisation set its mission, objectives, critical success factors (CSFs) and key performance indicators (KPIs)?",
      options: ["KPIs, CSFs, objectives, mission", "Objectives, mission, KPIs, CSFs", "CSFs, mission, objectives, KPIs", "Mission, objectives, CSFs, KPIs"],
      answer: 3,
      wrong: {
        0: "This is the reverse: KPIs come last, as they measure the CSFs.",
        1: "The mission comes first, and CSFs must exist before KPIs can measure them.",
        2: "CSFs follow from the mission and objectives, not before them."
      },
      why: "The mission gives purpose, objectives say what to achieve, CSFs say what must go right to achieve it, and KPIs measure each CSF.",
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
    },
    {
      id: "f2d-14", o: "f2d", type: "match", marks: 2, diff: 1,
      stem: "A restaurant has three critical success factors. Match each KPI to the CSF it measures.",
      rows: ["Average minutes from order to table", "Percentage of dishes sent back", "Repeat bookings per month"],
      cols: ["Speed of service", "Food quality", "Customer loyalty"],
      answer: [0, 1, 2],
      why: "Time from order to table measures speed, dishes sent back measure quality, and repeat bookings measure loyalty.",
      rev: ["solve", "fact"]
    },

    // f2e: economy, efficiency and effectiveness
    {
      id: "f2e-01", o: "f2e", type: "match", marks: 2, diff: 1,
      stem: "A county council uses the following measures for its highways department. Which of the three Es does each measure?",
      rows: ["Price paid per tonne of road salt", "Potholes repaired per crew-day", "Percentage of roads rated in good condition", "Average price paid per traffic cone"],
      cols: ["Economy", "Efficiency", "Effectiveness"],
      answer: [0, 1, 2, 0],
      why: "Prices paid for inputs measure economy, repairs per crew-day relate outputs to inputs (efficiency), and road condition shows whether the objective is met (effectiveness).",
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
    },
    {
      id: "f2e-09", o: "f2e", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about the three Es true or false?",
      rows: ["Efficiency relates outputs to the inputs used.", "Economy is about achieving the organisation's objectives.", "Effectiveness compares outputs with objectives.", "Value for money means spending as little as possible."],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Efficiency is output per input and effectiveness is meeting objectives. Economy is about the cost of inputs, and value for money balances all three Es rather than minimum spending.",
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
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
      rev: ["solve", "fact"]
    },
    {
      id: "f2e-14", o: "f2e", type: "match", marks: 2, diff: 2,
      stem: "A university uses the measures below. Which of the three Es does each measure?",
      rows: ["Percentage of graduates in work within six months", "Lecturer salary rates against the national average", "Students taught per lecturer"],
      cols: ["Economy", "Efficiency", "Effectiveness"],
      answer: [2, 0, 1],
      why: "Graduate jobs show whether the aim of preparing students for work is met (effectiveness); salary rates are the cost of inputs (economy); students per lecturer is output per input (efficiency).",
      rev: ["solve", "fact"]
    },
    // f2f: efficiency, capacity and activity ratios
    {
      id: "f2f-01", o: "f2f", type: "num", marks: 2, diff: 1,
      stem: "Tamsin Joinery makes chairs and tables. Last month it worked 5,000 labour hours and its output is shown below. What was its efficiency ratio? Give your answer as a percentage to one decimal place.",
      table: { caption: "Tamsin Joinery: last month", head: ["Product", "Units made", "Standard hours per unit"], rows: [["Chair", "1,200", 2], ["Table", 800, 3]] },
      answer: { value: 96, dp: 1, unit: "%" },
      steps: [
        "Standard hours of output = 1,200 x 2 + 800 x 3 = 2,400 + 2,400 = 4,800.",
        "Efficiency ratio = standard hours of output ÷ actual hours worked.",
        "4,800 ÷ 5,000 = 0.960, or 96.0%."
      ],
      why: "The efficiency ratio compares the standard hours the output should have taken with the hours actually worked. Converting each product to standard hours lets chairs and tables be added together.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2f-02", o: "f2f", type: "mc", marks: 2, diff: 1,
      stem: "Orrin Ltd budgeted 6,000 labour hours for the quarter. Its staff worked 5,400 hours and produced output worth 5,940 standard hours. What was its capacity ratio?",
      options: ["90.0%", "99.0%", "110.0%", "111.1%"],
      answer: 0,
      wrong: { 1: "5,940 ÷ 6,000 is the activity ratio, which compares output with budget.", 2: "5,940 ÷ 5,400 is the efficiency ratio, which compares output with hours worked.", 3: "6,000 ÷ 5,400 turns the capacity ratio upside down." },
      why: "Capacity ratio = actual hours worked ÷ budgeted hours = 5,400 ÷ 6,000 = 90.0%. Fewer hours were worked than planned.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2f-03", o: "f2f", type: "num", marks: 2, diff: 2,
      stem: "Pennick Ltd budgeted to make 3,000 units, each with a standard time of 4 hours. It made 2,850 units and worked 11,700 hours. What was its activity ratio? Give your answer as a percentage to the nearest whole number.",
      answer: { value: 95, dp: 0, unit: "%" },
      steps: [
        "Budgeted hours = 3,000 x 4 = 12,000.",
        "Standard hours of actual output = 2,850 x 4 = 11,400.",
        "Activity ratio = 11,400 ÷ 12,000 = 0.95, or 95%.",
        "The 11,700 actual hours are not needed for the activity ratio."
      ],
      why: "The activity ratio compares actual output with budgeted output, both in standard hours. Actual hours worked enter the efficiency and capacity ratios, not this one.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2f-04", o: "f2f", type: "mc", marks: 2, diff: 2,
      stem: "Quarry Lane Works had an efficiency ratio of 104% and a capacity ratio of 95% last month. What was its activity ratio, to one decimal place?",
      options: ["109.5%", "98.8%", "91.3%", "199.0%"],
      answer: 1,
      wrong: { 0: "104 ÷ 95 divides efficiency by capacity instead of multiplying them.", 2: "95 ÷ 104 divides capacity by efficiency instead of multiplying them.", 3: "Adding the two ratios has no meaning; they are multiplied." },
      why: "Activity = efficiency x capacity, each as a decimal: 1.04 x 0.95 = 0.988, or 98.8%.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2f-05", o: "f2f", type: "match", marks: 2, diff: 1,
      stem: "Match each ratio to the way it is calculated.",
      rows: ["Efficiency ratio", "Capacity ratio", "Activity ratio"],
      cols: ["Actual hours worked ÷ budgeted hours", "Standard hours of output ÷ budgeted hours", "Standard hours of output ÷ actual hours worked"],
      answer: [2, 0, 1],
      why: "Efficiency compares output (in standard hours) with hours worked; capacity compares hours worked with budget; activity compares output with budget.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2f-06", o: "f2f", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about the labour ratios are correct?",
      options: [
        "An efficiency ratio above 100% means output took fewer hours than standard allows",
        "The efficiency ratio compares actual hours worked with budgeted hours",
        "A capacity ratio below 100% means fewer hours were worked than budgeted",
        "An activity ratio above 100% means fewer hours were worked than budgeted",
        "A capacity ratio above 100% shows that the workforce was efficient"
      ],
      answer: [0, 2],
      wrong: { 1: "That comparison is the capacity ratio; efficiency compares standard hours of output with actual hours.", 3: "An activity ratio above 100% means output was above budget; it says nothing on its own about hours worked.", 4: "Capacity only shows how many hours were worked, not how productively they were used." },
      why: "Efficiency above 100% means the output's standard hours exceed the hours taken. Capacity below 100% means hours worked fell short of the budgeted hours.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2f-07", o: "f2f", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the efficiency, capacity and activity ratios true or false?",
      rows: [
        "The activity ratio equals the efficiency ratio multiplied by the capacity ratio.",
        "Standard hours let the output of different products be added together.",
        "A capacity ratio of 100% means that output matched the budget.",
        "The efficiency ratio can be above 100% only if the capacity ratio is too."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Activity = efficiency x capacity, and standard hours are a common measure of output. Capacity at 100% means hours matched budget, not output. Efficiency and capacity move independently.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2f-08", o: "f2f", type: "mc", marks: 2, diff: 2,
      stem: "Brindle Ltd reports an efficiency ratio of 92%, a capacity ratio of 108% and an activity ratio of 99.4% for the month. Which explanation fits these results?",
      options: [
        "Fewer hours were worked than budgeted, and each unit took less time than standard",
        "More hours were worked than budgeted, and each unit took less time than standard",
        "More hours were worked than budgeted, and each unit took longer than standard",
        "Hours worked matched the budget, but output was below the budget"
      ],
      answer: 2,
      wrong: { 0: "Capacity of 108% means more hours were worked than budgeted, and efficiency of 92% means work was slower than standard.", 1: "Efficiency of 92% means each unit took longer than standard, not less.", 3: "Capacity of 108% means hours worked were above budget, not equal to it." },
      why: "Capacity above 100% shows extra hours; efficiency below 100% shows slower work. The two nearly cancel, so activity is just under budget.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2f-09", o: "f2f", type: "num", marks: 2, diff: 3,
      stem: "Carnoch Print budgeted 8,800 labour hours for the month. Its staff worked 8,000 hours at an efficiency ratio of 105%. What was its activity ratio? Give your answer as a percentage to one decimal place.",
      answer: { value: 95.5, dp: 1, unit: "%" },
      steps: [
        "Efficiency = standard hours of output ÷ actual hours, so standard hours of output = 8,000 x 1.05 = 8,400.",
        "Activity ratio = standard hours of output ÷ budgeted hours = 8,400 ÷ 8,800.",
        "= 0.95454..., or 95.5% to one decimal place.",
        "Check: capacity = 8,000 ÷ 8,800 = 90.9%, and 1.05 x 0.90909 = 0.9545."
      ],
      why: "Working back from the efficiency ratio gives the standard hours of output; dividing by budgeted hours gives the activity ratio, which equals efficiency x capacity.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2f-10", o: "f2f", type: "mc", marks: 2, diff: 1,
      stem: "Why are standard hours used to measure output when calculating the efficiency, capacity and activity ratios?",
      options: [
        "They show the actual time taken to make each product",
        "They give a common unit for adding the output of different products",
        "They measure the cost of labour at the current wage rate",
        "They replace the budget, so that no target is needed"
      ],
      answer: 1,
      wrong: { 0: "Standard hours are the time output should take, not the time it did take.", 2: "Standard hours measure work done, not the money paid for it.", 3: "Budgeted hours are still needed for the capacity and activity ratios." },
      why: "A standard hour is the work that should be done in one hour, so units of different products can be turned into one measure and added together.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2f-11", o: "f2f", type: "mc", marks: 2, diff: 2,
      stem: "Elstow Fabrics makes two products. Its staff worked 3,200 hours in the period. Using the data below, what was its efficiency ratio?",
      table: { caption: "Elstow Fabrics: the period", head: ["Product", "Budgeted units", "Actual units", "Standard hours per unit"], rows: [["X", 500, 520, 3], ["Y", 400, 360, 5]] },
      options: ["96.0%", "91.4%", "95.2%", "105.0%"],
      answer: 3,
      wrong: { 0: "3,360 ÷ 3,500 is the activity ratio, which uses budgeted hours.", 1: "3,200 ÷ 3,500 is the capacity ratio: hours worked against budget.", 2: "3,200 ÷ 3,360 divides actual hours by standard hours, the efficiency ratio upside down." },
      why: "Standard hours of output = 520 x 3 + 360 x 5 = 3,360. Efficiency = 3,360 ÷ 3,200 = 105.0%: the output should have taken more hours than were worked.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2f-12", o: "f2f", type: "num", marks: 2, diff: 2,
      stem: "Fenby Engineering had an activity ratio of 90% and an efficiency ratio of 112.5% last quarter. What was its capacity ratio? Give your answer as a percentage to the nearest whole number.",
      answer: { value: 80, dp: 0, unit: "%" },
      steps: [
        "Activity = efficiency x capacity, so capacity = activity ÷ efficiency.",
        "Capacity = 0.90 ÷ 1.125 = 0.80.",
        "Capacity ratio = 80%."
      ],
      why: "Because activity is the product of efficiency and capacity, any two of the ratios give the third. Fenwick worked only 80% of its budgeted hours but worked fast.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2f-13", o: "f2f", type: "mc", marks: 2, diff: 3,
      stem: "Consider these two statements. 1: An efficiency ratio above 100% goes with a favourable labour efficiency variance. 2: Under absorption costing, a capacity ratio below 100% goes with an adverse fixed overhead capacity variance. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: working fewer hours than budgeted absorbs less fixed overhead, an adverse capacity variance.", 1: "Statement 1 is also correct: output worth more standard hours than were worked is a favourable efficiency variance.", 3: "Both statements follow from the variance formulae." },
      why: "Both ratios use the same hours as the variances: standard hours of output against actual hours (efficiency), and actual against budgeted hours (capacity).",
      rev: ["solve", "fact"]
    },
    {
      id: "f2f-14", o: "f2f", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following would on its own cause a factory's capacity ratio to be above 100%?",
      options: [
        "Staff worked unbudgeted overtime to clear a backlog",
        "A strike cut the hours worked in the month",
        "New machines let staff make each unit faster",
        "Orders fell, so less output was made than budgeted"
      ],
      answer: 0,
      wrong: { 1: "Fewer hours worked than budgeted pushes the capacity ratio below 100%.", 2: "Working faster raises the efficiency ratio, not the hours worked.", 3: "Lower output reduces the activity ratio; it does not add hours." },
      why: "The capacity ratio is actual hours worked ÷ budgeted hours. Overtime beyond the budget adds hours, lifting it above 100%.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2f-15", o: "f2f", type: "match", marks: 2, diff: 2,
      stem: "Kittow Ltd budgeted 2,000 labour hours. Its staff worked 2,200 hours and produced output worth 2,000 standard hours. Is each ratio below, exactly at or above 100%?",
      rows: ["Efficiency ratio", "Capacity ratio", "Activity ratio"],
      cols: ["Below 100%", "Exactly 100%", "Above 100%"],
      answer: [0, 2, 1],
      why: "Efficiency = 2,000 ÷ 2,200 = 90.9%; capacity = 2,200 ÷ 2,000 = 110%; activity = 2,000 ÷ 2,000 = 100%. Extra hours made up exactly for slower work.",
      rev: ["solve", "fact"]
    },
    // f2g: resource utilisation in service and manufacturing businesses
    {
      id: "f2g-01", o: "f2g", type: "num", marks: 2, diff: 1,
      stem: "Harbour View Hotel has 80 rooms. In a 30-night month it sold 1,860 room-nights. What was its room occupancy rate? Give your answer as a percentage to one decimal place.",
      answer: { value: 77.5, dp: 1, unit: "%" },
      steps: [
        "Room-nights available = 80 x 30 = 2,400.",
        "Occupancy = room-nights sold ÷ room-nights available = 1,860 ÷ 2,400.",
        "= 0.775, or 77.5%."
      ],
      why: "Occupancy measures how much of the hotel's capacity was used: rooms sold as a share of rooms available over the period.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2g-02", o: "f2g", type: "num", marks: 2, diff: 1,
      stem: "Quinlan Advisers employs 14 consultants, each paid for 150 hours last month. In total 1,722 hours were charged to clients. What percentage of paid hours were chargeable? Give your answer to the nearest whole number.",
      answer: { value: 82, dp: 0, unit: "%" },
      steps: [
        "Paid hours = 14 x 150 = 2,100.",
        "Chargeable hours % = 1,722 ÷ 2,100 = 0.82.",
        "= 82%."
      ],
      why: "In a professional firm staff time is the key resource. Chargeable hours as a share of paid hours show how much of that time earned fees.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2g-03", o: "f2g", type: "mc", marks: 2, diff: 2,
      stem: "Skylark Air scheduled 40 flights on one route last month, each with 180 seats, but cancelled 2 of them. The flights that went ahead carried 5,940 passengers. What was the seat load factor on the flights flown, to one decimal place?",
      options: ["82.5%", "13.2%", "86.8%", "115.2%"],
      answer: 2,
      wrong: { 0: "5,940 ÷ 7,200 counts seats on the 2 cancelled flights, which were never offered.", 1: "This is the share of seats left empty, not the share filled.", 3: "6,840 ÷ 5,940 divides seats by passengers, the ratio upside down." },
      why: "Seats offered = 38 x 180 = 6,840. Load factor = 5,940 ÷ 6,840 = 86.8% of the capacity actually flown.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2g-04", o: "f2g", type: "num", marks: 2, diff: 2,
      stem: "Redway Haulage had total costs of $81,900 last month for the journeys below. What was its cost per tonne-kilometre? Give your answer in $ to two decimal places.",
      table: { caption: "Redway Haulage: last month", head: ["Journey type", "Journeys", "Tonnes per journey", "Km per journey"], rows: [["Long", 120, 8, 150], ["Short", 200, 5, 90]] },
      answer: { value: 0.35, dp: 2, unit: "$" },
      steps: [
        "Long: 120 x 8 x 150 = 144,000 tonne-km.",
        "Short: 200 x 5 x 90 = 90,000 tonne-km.",
        "Total = 234,000 tonne-km.",
        "Cost per tonne-km = $81,900 ÷ 234,000 = $0.35."
      ],
      why: "A haulier's output varies by both weight and distance, so a composite unit, the tonne-kilometre, is worked out journey by journey and added up.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2g-05", o: "f2g", type: "mc", marks: 2, diff: 2,
      stem: "Larchmont Clinic's ward has 60 beds and is open 360 days a year. Last year it treated 2,400 patients, who stayed 7.5 days on average, and its costs were $1,512,000. What was the cost per patient-day?",
      options: ["$84", "$630", "$25,200", "$70"],
      answer: 0,
      wrong: { 1: "$1,512,000 ÷ 2,400 is the cost per patient, not per patient-day.", 2: "$1,512,000 ÷ 60 is the cost per bed for the year.", 3: "$1,512,000 ÷ 21,600 divides by bed-days available, including empty beds." },
      why: "Patient-days = 2,400 x 7.5 = 18,000. Cost per patient-day = $1,512,000 ÷ 18,000 = $84.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2g-06", o: "f2g", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following measure how well a hotel uses its rooms?",
      options: [
        "Room occupancy rate",
        "Number of rooms in the hotel",
        "Revenue per available room",
        "Gearing ratio",
        "Cost of the hotel building"
      ],
      answer: [0, 2],
      wrong: { 1: "The number of rooms is the capacity itself, not how much of it was used.", 3: "Gearing measures how the business is financed, not how rooms are used.", 4: "The building's cost says nothing about how often its rooms are filled." },
      why: "Occupancy shows the share of rooms filled; revenue per available room combines how many rooms are filled with the price they earn.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2g-07", o: "f2g", type: "match", marks: 2, diff: 1,
      stem: "Match each business to the measure that best shows how well it uses its main resource.",
      rows: ["Taxi firm", "Law firm", "Theatre", "Engineering machine shop"],
      cols: ["Share of seats sold", "Share of staff hours billed", "Share of machine hours run", "Share of kilometres with a fare"],
      answer: [3, 1, 0, 2],
      why: "Each measure compares the use of the key resource with what was available: a taxi's distance, a lawyer's time, a theatre's seats and a machine shop's machines.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2g-08", o: "f2g", type: "num", marks: 2, diff: 1,
      stem: "Glenholm Plastics has 6 moulding machines. Each could run 16 hours a day on each of 20 working days last month. In total they ran for 1,632 hours. What was the machine utilisation rate? Give your answer as a percentage to the nearest whole number.",
      answer: { value: 85, dp: 0, unit: "%" },
      steps: [
        "Machine hours available = 6 x 16 x 20 = 1,920.",
        "Utilisation = hours run ÷ hours available = 1,632 ÷ 1,920.",
        "= 0.85, or 85%."
      ],
      why: "Machine utilisation is the share of available machine time that was actually used.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2g-09", o: "f2g", type: "mc", marks: 2, diff: 3,
      stem: "Morven Bakery made 4,500 loaves in 1,800 labour hours this month, against 4,000 loaves in 1,750 hours last month. By what percentage did labour productivity (loaves per hour) rise, to one decimal place?",
      options: ["2.9%", "12.5%", "8.6%", "9.4%"],
      answer: 3,
      wrong: { 0: "This is the rise in hours worked, an input, not productivity.", 1: "This is the rise in loaves made, ignoring that more hours were worked.", 2: "This is the fall in hours per loaf, measured on a different base from loaves per hour." },
      why: "Loaves per hour rose from 4,000 ÷ 1,750 = 2.2857 to 4,500 ÷ 1,800 = 2.5. 2.5 ÷ 2.2857 = 1.094, a rise of 9.4%.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2g-10", o: "f2g", type: "mc", marks: 2, diff: 1,
      stem: "A cinema has 300 seats. Why does it matter so much to measure how many seats are filled at each showing?",
      options: [
        "Each customer receives exactly the same service at every showing",
        "Ownership of the seat passes to the customer when a ticket is sold",
        "An empty seat cannot be stored and sold at a later showing",
        "Unsold seats can be held in inventory at cost until needed"
      ],
      answer: 2,
      wrong: { 0: "Services tend to vary, and sameness would not explain why empty seats matter.", 1: "No ownership passes: the customer only uses the seat for the showing.", 3: "Services are perishable; unused capacity cannot be held as inventory." },
      why: "Services are perishable: capacity not used when the service is given is lost for ever, so filling it is central to performance.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2g-11", o: "f2g", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about measuring resource utilisation true or false?",
      rows: [
        "Machine utilisation of 100% always means the factory is well run.",
        "Idle time lowers labour utilisation even though staff are paid for those hours.",
        "A composite unit such as the passenger-kilometre suits a bus company.",
        "A service business can keep unused capacity in inventory for busy periods."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Running flat out can build unwanted inventory, so 100% is not always good. Idle hours are paid but unproductive. Passenger-km reflects both passengers and distance. Service capacity is perishable.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2g-12", o: "f2g", type: "mc", marks: 2, diff: 2,
      stem: "Tolland Chemicals runs a process in which some material is always lost. Which measure best shows how well the process turns its input into good output?",
      options: [
        "Total cost of material put into the process",
        "Actual yield compared with expected yield",
        "Number of staff working on the process",
        "Selling price of each litre of output"
      ],
      answer: 1,
      wrong: { 0: "Input cost alone says nothing about how much good output it gave.", 2: "Staff numbers measure an input, not how well material is used.", 3: "Price is a market measure, not a measure of the process's use of material." },
      why: "Yield is good output as a share of input. Comparing it with the expected yield (allowing for normal loss) shows whether material was used well.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2g-13", o: "f2g", type: "num", marks: 2, diff: 1,
      stem: "Penrose Call Centre paid its staff for 2,400 hours last week. For 156 of those hours there were no calls to handle. What percentage of paid hours was idle time? Give your answer to one decimal place.",
      answer: { value: 6.5, dp: 1, unit: "%" },
      steps: [
        "Idle time % = idle hours ÷ paid hours.",
        "156 ÷ 2,400 = 0.065.",
        "= 6.5%."
      ],
      why: "Idle time is paid time with no productive work. As a share of paid hours it shows how much of the staff resource was wasted.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2g-14", o: "f2g", type: "mc", marks: 2, diff: 1,
      stem: "A bus company carries different numbers of passengers over different distances. Which cost unit best measures its output?",
      options: ["Litre of fuel", "Bus journey", "Driver hour", "Passenger-kilometre"],
      answer: 3,
      wrong: { 0: "Fuel is an input, not the service delivered.", 1: "Journeys differ in length and passengers, so they are not a like-for-like unit.", 2: "Driver hours are an input, not the output." },
      why: "A composite unit reflects both dimensions of output: one passenger carried one kilometre.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2g-15", o: "f2g", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about high resource utilisation are correct?",
      options: [
        "Higher utilisation always raises profit",
        "Running machines flat out can build inventory nobody has ordered",
        "Utilisation measures show the quality of the service given",
        "A hotel can fill more rooms by cutting prices yet earn less revenue",
        "Utilisation cannot be measured in a service business"
      ],
      answer: [1, 3],
      wrong: { 0: "Utilisation can rise through unwanted output or price cuts that lower profit.", 2: "Utilisation shows how much capacity is used, not how good the service is.", 4: "Services use occupancy, load factors and chargeable hours." },
      why: "Utilisation should be read with profit and demand: output beyond orders builds inventory, and deep discounts can fill rooms while revenue falls.",
      rev: ["solve", "fact"]
    },
    // f2h: return on investment and residual income
    {
      id: "f2h-01", o: "f2h", type: "num", marks: 2, diff: 1,
      stem: "Westbury division made a controllable profit of $351,000 last year on capital employed of $2,400,000. What was its return on investment (ROI)? Give your answer as a percentage to one decimal place.",
      answer: { value: 14.6, dp: 1, unit: "%" },
      steps: [
        "ROI = controllable profit ÷ capital employed.",
        "$351,000 ÷ $2,400,000 = 0.14625.",
        "= 14.6% to one decimal place."
      ],
      why: "ROI expresses the division's controllable profit as a percentage of the capital it uses.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2h-02", o: "f2h", type: "num", marks: 2, diff: 1,
      stem: "Norland division made a controllable profit of $520,000 on net assets of $3,600,000. The group's cost of capital is 12%. What was the division's residual income? Give your answer to the nearest $.",
      answer: { value: 88000, dp: 0, unit: "$" },
      steps: [
        "Imputed interest = 12% x $3,600,000 = $432,000.",
        "Residual income = $520,000 − $432,000 = $88,000."
      ],
      why: "Residual income is controllable profit less a charge for the capital the division uses, at the cost of capital.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2h-03", o: "f2h", type: "mc", marks: 2, diff: 1,
      stem: "Thorne division earned a controllable profit of $210,000 on capital employed of $1,500,000. The cost of capital is 11%. What is its residual income?",
      options: ["$45,000", "$165,000", "$23,100", "$186,900"],
      answer: 0,
      wrong: { 1: "$165,000 is the imputed interest charge, before it is deducted from profit.", 2: "11% of profit is not a meaningful figure; the charge is on capital employed.", 3: "This deducts 11% of profit instead of 11% of capital employed." },
      why: "Imputed interest = 11% x $1,500,000 = $165,000. RI = $210,000 − $165,000 = $45,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2h-04", o: "f2h", type: "match", marks: 2, diff: 2,
      stem: "Ravel division has an ROI of 20%; the group's cost of capital is 12%. Its manager can invest $500,000 in a project adding $80,000 a year to controllable profit. Would each of the following accept or reject the project?",
      rows: ["A manager judged on ROI", "A manager judged on RI", "The group, wanting returns above its cost of capital"],
      cols: ["Accept", "Reject"],
      answer: [1, 0, 0],
      why: "The project's ROI is 16%: below the division's 20%, so ROI would fall, but above 12%, so RI rises by $80,000 − $60,000 = $20,000 and the group gains.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2h-05", o: "f2h", type: "num", marks: 2, diff: 2,
      stem: "Ashcombe division earns a controllable profit of $300,000 on capital employed of $1,500,000. It invests a further $400,000, which adds $60,000 a year to profit. What will its ROI be after the investment? Give your answer as a percentage to one decimal place.",
      answer: { value: 18.9, dp: 1, unit: "%" },
      steps: [
        "New profit = $300,000 + $60,000 = $360,000.",
        "New capital employed = $1,500,000 + $400,000 = $1,900,000.",
        "ROI = $360,000 ÷ $1,900,000 = 0.18947, or 18.9%.",
        "It falls from 20%, as the investment earns only 15%."
      ],
      why: "A new investment changes both profit and capital employed. Its own 15% return is below the division's 20%, so the combined ROI falls.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2h-06", o: "f2h", type: "num", marks: 2, diff: 2,
      stem: "Bramley division earns a controllable profit of $450,000 on capital employed of $2,500,000, and the cost of capital is 13%. It invests a further $600,000, which adds $84,000 a year to profit. What will its residual income be after the investment? Give your answer to the nearest $.",
      answer: { value: 131000, dp: 0, unit: "$" },
      steps: [
        "New profit = $450,000 + $84,000 = $534,000.",
        "New capital employed = $2,500,000 + $600,000 = $3,100,000.",
        "Imputed interest = 13% x $3,100,000 = $403,000.",
        "RI = $534,000 − $403,000 = $131,000, up $6,000 from $125,000."
      ],
      why: "The investment earns 14%, above the 13% cost of capital, so it adds $84,000 − $78,000 = $6,000 to residual income.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2h-07", o: "f2h", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are advantages of residual income over return on investment?",
      options: [
        "It is easier to compare divisions of different sizes",
        "It encourages any investment earning more than the cost of capital",
        "It is a relative measure, shown as a percentage",
        "A different cost of capital can be applied to divisions with different risks",
        "It is not affected by the way assets are valued"
      ],
      answer: [1, 3],
      wrong: { 0: "RI is an absolute figure, so larger divisions tend to show larger RI; ROI is easier to compare.", 2: "That describes ROI; RI is an amount in $.", 4: "Both measures depend on the value placed on capital employed." },
      why: "RI rises with any project returning more than the cost of capital, matching the group's interest, and the imputed interest rate can be set to suit each division's risk.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2h-08", o: "f2h", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about ROI and residual income true or false?",
      rows: [
        "If profit stays the same, ROI rises each year as assets are depreciated.",
        "RI makes it easy to compare divisions of very different sizes.",
        "ROI can be compared directly with the group's cost of capital.",
        "RI leaves out any charge for the capital a division uses."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Falling net book value lifts ROI with no real change. RI is an absolute amount, so size distorts comparisons. ROI is a percentage like the cost of capital. RI deducts imputed interest on capital.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2h-09", o: "f2h", type: "mc", marks: 2, diff: 1,
      stem: "A group judges each divisional manager by the division's ROI. Which profit figure is most suitable for this?",
      options: [
        "Profit after a share of head office costs",
        "Profit after interest on group loans",
        "Controllable profit before interest",
        "Revenue less direct materials only"
      ],
      answer: 2,
      wrong: { 0: "Head office costs are outside the manager's control, so deducting them is unfair.", 1: "Financing is decided centrally; interest is not the manager's responsibility, and the return is measured before it.", 3: "This leaves out many costs the manager does control." },
      why: "A manager should be judged on what they can influence, so ROI for appraising managers uses controllable profit, before interest and uncontrollable charges.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2h-10", o: "f2h", type: "mc", marks: 2, diff: 2,
      stem: "Upton division's assets cost $750,000 and have accumulated depreciation of $250,000. Its profit for the year, after depreciation of $100,000, was $90,000. What is its ROI based on net book value?",
      options: ["36.0%", "18.0%", "12.0%", "38.0%"],
      answer: 1,
      wrong: { 0: "$90,000 ÷ $250,000 divides by the accumulated depreciation, not the assets' value.", 2: "$90,000 ÷ $750,000 uses the assets' original cost, not net book value.", 3: "This adds back the depreciation, but ROI uses profit after depreciation." },
      why: "Net book value = $750,000 − $250,000 = $500,000. ROI = $90,000 ÷ $500,000 = 18.0%.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2h-11", o: "f2h", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: A manager judged on ROI may reject a project whose ROI is above the cost of capital but below the division's current ROI. 2: Residual income cannot lead to short-term decisions, because it is an absolute amount. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 1 is correct, and statement 2 is wrong: RI is a one-year measure, so it can still encourage short-term choices.", 2: "Statement 2 is wrong: RI is measured over one period and can reward cutting long-term spending.", 3: "Statement 1 is correct: the project would pull the division's ROI down." },
      why: "ROI can lead to rejecting worthwhile projects. Both ROI and RI measure one period's results, so both can encourage short-termism.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2h-12", o: "f2h", type: "num", marks: 2, diff: 2,
      stem: "Felton division made a controllable profit of $234,000 on capital employed of $1,800,000. At what cost of capital would its residual income be exactly zero? Give your answer as a percentage to the nearest whole number.",
      answer: { value: 13, dp: 0, unit: "%" },
      steps: [
        "RI = profit − cost of capital x capital employed = 0.",
        "Cost of capital = $234,000 ÷ $1,800,000 = 0.13.",
        "= 13%, which is also the division's ROI."
      ],
      why: "RI is zero when the imputed interest equals the profit, which happens when the cost of capital equals the division's ROI.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2h-13", o: "f2h", type: "mc", marks: 2, diff: 2,
      stem: "A group with a cost of capital of 15% has two divisions, shown below. Which statement is correct?",
      table: { caption: "Divisional results", head: ["Division", "Controllable profit", "Capital employed"], rows: [["North", "$400,000", "$2,000,000"], ["South", "$150,000", "$600,000"]] },
      options: [
        "North has the higher ROI and the higher RI",
        "South has the higher ROI and the higher RI",
        "North has the higher ROI; South has the higher RI",
        "South has the higher ROI; North has the higher RI"
      ],
      answer: 3,
      wrong: { 0: "North's ROI is 20%, below South's 25%.", 1: "South's RI is $60,000, below North's $100,000.", 2: "This reverses both: South's ROI and North's RI are the higher." },
      why: "ROI: North 20%, South 25%. RI: North $400,000 − $300,000 = $100,000; South $150,000 − $90,000 = $60,000. RI favours the larger division.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2h-14", o: "f2h", type: "match", marks: 2, diff: 1,
      stem: "Does each feature describe return on investment, residual income or both?",
      rows: ["Shown as a percentage", "Deducts an imputed interest charge", "Changes as assets are depreciated", "Tends to be larger for bigger divisions"],
      cols: ["ROI", "RI", "Both"],
      answer: [0, 1, 2, 1],
      why: "ROI is a percentage; RI deducts imputed interest and, being an amount, grows with division size. Both use capital employed, so both move as assets are depreciated.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2h-15", o: "f2h", type: "mc", marks: 2, diff: 3,
      stem: "Garrow division's ROI is 8% and the group's cost of capital is 10%. A project would cost $200,000 and add $18,000 a year to controllable profit. How would the project be treated by a manager judged on ROI and by one judged on RI?",
      options: [
        "Accepted under ROI and under RI",
        "Accepted under ROI, rejected under RI",
        "Rejected under ROI, accepted under RI",
        "Rejected under ROI and under RI"
      ],
      answer: 1,
      wrong: { 0: "The project's RI is $18,000 − $20,000 = −$2,000, so RI would fall.", 2: "This is the reverse: the 9% return beats the 8% ROI but not the 10% cost of capital.", 3: "The project's 9% return is above the division's 8%, so ROI would rise." },
      why: "Project ROI = $18,000 ÷ $200,000 = 9%: above 8%, so ROI rises, but below 10%, so RI falls. Here ROI encourages a project that loses the group value.",
      rev: ["solve", "fact"]
    },
    // f2i: performance and quality in service and manufacturing businesses, and TQM
    {
      id: "f2i-01", o: "f2i", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following features of services make their performance harder to measure than a manufacturer's?",
      options: [
        "Output is standard and identical each time",
        "The service is intangible",
        "Unused capacity can be stored as inventory",
        "The service is produced and used at the same time",
        "Ownership of a physical product passes to the customer"
      ],
      answer: [1, 3],
      wrong: { 0: "Services are heterogeneous: they vary each time, which is part of the difficulty.", 2: "Services are perishable: unused capacity cannot be stored.", 4: "No ownership passes in a service; this describes goods." },
      why: "With nothing to touch and no chance to inspect before use, service quality cannot be checked like a product; customer-based measures are needed.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2i-02", o: "f2i", type: "match", marks: 2, diff: 1,
      stem: "Match each example to the feature of services it shows.",
      rows: [
        "An empty seat on today's train cannot be sold tomorrow",
        "A haircut depends on which stylist does it",
        "A client cannot inspect advice before paying for it",
        "A massage is given and received in the same moment"
      ],
      cols: ["Intangibility", "Perishability", "Heterogeneity", "Simultaneity"],
      answer: [1, 2, 0, 3],
      why: "Unsold capacity is lost (perishability); quality varies with the person (heterogeneity); there is nothing physical to inspect (intangibility); production and use happen together (simultaneity).",
      rev: ["solve", "fact"]
    },
    {
      id: "f2i-03", o: "f2i", type: "match", marks: 2, diff: 1,
      stem: "Match each of Dunmore Electronics' costs to its category of quality cost.",
      rows: [
        "Repairing goods under warranty",
        "Training staff in a new assembly method",
        "Reworking faulty units found in the factory",
        "Inspecting finished goods before dispatch"
      ],
      cols: ["Prevention", "Appraisal", "Internal failure", "External failure"],
      answer: [3, 0, 2, 1],
      why: "Training stops defects arising (prevention); inspection checks standards (appraisal); rework fixes faults before the customer (internal failure); warranty repairs fix faults found by customers (external failure).",
      rev: ["solve", "fact"]
    },
    {
      id: "f2i-04", o: "f2i", type: "mc", marks: 2, diff: 1,
      stem: "Under total quality management, the aim of ________ means that no level of faulty output is accepted as normal. Which words correctly complete this sentence?",
      options: ["continuous improvement", "zero defects", "quality control", "value analysis"],
      answer: 1,
      wrong: { 0: "Continuous improvement is the constant search for better ways, not the target of no faults.", 2: "Quality control checks output for faults; it can accept a tolerated defect rate.", 3: "Value analysis reviews a product's features against their cost." },
      why: "TQM rejects the idea of an acceptable defect rate: the target is zero defects, getting it right first time.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2i-05", o: "f2i", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about total quality management (TQM) true or false?",
      rows: [
        "Quality is the job of the quality control department alone.",
        "Each department is treated as a customer of the departments that supply it.",
        "TQM seeks small improvements all the time, not only one-off changes.",
        "TQM accepts that some defects are cheaper than preventing them."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "In TQM quality is everyone's job, internal customers matter as much as external ones, improvement never stops, and the aim is zero defects.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2i-06", o: "f2i", type: "mc", marks: 2, diff: 1,
      stem: "Swiftlink Parcels wants one measure of the quality of the service its customers receive. Which is most suitable?",
      options: [
        "Share of parcels delivered on the promised day",
        "Fuel cost per kilometre driven by the fleet",
        "Number of vans owned at the year end",
        "Revenue earned per driver employed"
      ],
      answer: 0,
      wrong: { 1: "Fuel cost measures economy in using an input, not what the customer gets.", 2: "Fleet size is capacity, not quality.", 3: "Revenue per driver measures productivity, not service quality." },
      why: "Quality in a service is judged from the customer's side. For a delivery firm, delivering on the day promised is what customers value.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2i-07", o: "f2i", type: "mc", marks: 2, diff: 2,
      stem: "Hartwell Components recorded the quality-related costs below last year. What was its cost of conformance?",
      table: { caption: "Hartwell Components: quality costs", head: ["Cost", "$"], rows: [["Training staff in quality methods", "18,000"], ["Inspecting finished goods", "24,000"], ["Scrap in the factory", "15,000"], ["Warranty claims", "31,000"], ["Design reviews", "9,000"], ["Goods returned by customers", "12,000"]] },
      options: ["$27,000", "$58,000", "$43,000", "$51,000"],
      answer: 3,
      wrong: { 0: "This is prevention cost only; appraisal (inspection) is also a cost of conformance.", 1: "This is the cost of non-conformance: internal and external failure.", 2: "This is external failure cost only: warranty claims and returns." },
      why: "Conformance = prevention ($18,000 + $9,000) + appraisal ($24,000) = $51,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2i-08", o: "f2i", type: "num", marks: 2, diff: 2,
      stem: "Pellow Ltd recorded the quality-related costs below. What were its internal failure costs? Give your answer to the nearest $.",
      table: { caption: "Pellow Ltd: quality costs", head: ["Cost", "$"], rows: [["Reworking faulty items", "14,500"], ["Inspecting materials received", "6,200"], ["Quality circle meetings", "3,800"], ["Refunds to customers", "9,100"], ["Scrapped output", "7,300"], ["Depreciation of test equipment", "4,600"]] },
      answer: { value: 21800, dp: 0, unit: "$" },
      steps: [
        "Internal failure costs arise from defects found before goods reach the customer: rework and scrap.",
        "$14,500 + $7,300 = $21,800.",
        "Inspection and test equipment are appraisal, quality circles prevention, and refunds external failure."
      ],
      why: "Internal failure covers faults found inside the business, such as rework and scrap; refunds arise after the customer finds the fault.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2i-09", o: "f2i", type: "mc", marks: 2, diff: 2,
      stem: "Rosslyn Bistro is choosing performance measures. Which of the following measures the quality of its service rather than how well it uses its resources?",
      options: [
        "Share of tables filled each evening",
        "Meals served per waiter hour",
        "Average wait from order to meal",
        "Food cost per meal served"
      ],
      answer: 2,
      wrong: { 0: "Tables filled is capacity utilisation.", 1: "Meals per waiter hour is staff productivity.", 3: "Food cost per meal measures cost, not the customer's experience." },
      why: "Waiting time is part of what the customer experiences, so it measures service quality; the others measure the use of tables, staff and food.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2i-10", o: "f2i", type: "mc", marks: 2, diff: 1,
      stem: "Which is the most suitable way to judge the quality of service at Juniper Hair Studio?",
      options: [
        "Repeat bookings and customer feedback",
        "Number of chairs in the salon",
        "Hours each stylist is paid for",
        "Cost of shampoo used each week"
      ],
      answer: 0,
      wrong: { 1: "Chairs measure capacity, not quality.", 2: "Paid hours measure an input.", 3: "Shampoo cost measures spending, not the customer's view." },
      why: "A haircut cannot be inspected before it is given and varies by stylist, so quality is judged from customers: whether they return and what they say.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2i-11", o: "f2i", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are measures of product quality for a manufacturer?",
      options: [
        "Room occupancy rate",
        "Units rejected at final inspection as a % of output",
        "Chargeable hours as a % of paid hours",
        "Warranty claims per 1,000 units sold",
        "Return on investment"
      ],
      answer: [1, 3],
      wrong: { 0: "Occupancy is a utilisation measure for hotels.", 2: "Chargeable hours measure staff utilisation in a professional firm.", 4: "ROI measures profitability, not quality." },
      why: "Rejects at inspection show faults found inside the business, and warranty claims show faults found by customers: both measure product quality.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2i-12", o: "f2i", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about quality costs under TQM. 1: Appraisal costs should rise as defects fall, because more checking is needed. 2: Spending more on prevention is expected to lower internal and external failure costs. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: as quality is built in, less inspection is needed, so appraisal costs fall.", 2: "Statement 1 is wrong: appraisal costs should fall, not rise.", 3: "Statement 2 is correct: prevention is meant to cut failure costs." },
      why: "TQM spends on prevention so that fewer defects arise; failure costs fall, and with quality built in, the need for appraisal falls too.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2i-13", o: "f2i", type: "match", marks: 2, diff: 2,
      stem: "Is each of the following an external failure cost?",
      rows: [
        "Recalling a faulty product from shops",
        "Inspecting materials as they arrive",
        "Sales lost because of a poor reputation",
        "Reworking an item found faulty before dispatch"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 1],
      why: "External failure costs arise after a fault reaches the customer: recalls and lost sales. Inspecting materials is appraisal, and rework before dispatch is internal failure.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2i-14", o: "f2i", type: "mc", marks: 2, diff: 1,
      stem: "The Japanese idea of ________ is continuous improvement in small steps, involving every employee. Which word correctly completes this sentence?",
      options: ["kanban", "kaizen", "just-in-time", "benchmarking"],
      answer: 1,
      wrong: { 0: "Kanban is a card signal used to pull production in just-in-time systems.", 2: "Just-in-time makes or buys only when needed, to cut inventory.", 3: "Benchmarking compares performance with others; it is not the idea of small continuous steps." },
      why: "Kaizen is the continuous improvement at the heart of TQM: many small gains suggested by everyone, never treating today's standard as final.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2i-15", o: "f2i", type: "mc", marks: 2, diff: 2,
      stem: "Which statement about measuring performance in a service business, compared with a manufacturer, is correct?",
      options: [
        "Quality can be inspected before the customer receives the service",
        "Unused capacity can be carried forward to the next period",
        "Every customer receives an identical service, so quality never varies",
        "With no physical unit, composite units and customer measures are used"
      ],
      answer: 3,
      wrong: { 0: "Services are made and used at once, so there is no chance to inspect first.", 1: "Services are perishable: unused capacity is lost.", 2: "Services are heterogeneous: they vary with staff and circumstances." },
      why: "Services lack a physical product, so output is measured with composite units such as patient-days, and quality through customer measures such as complaints and surveys.",
      rev: ["solve", "fact"]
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
          rev: ["solve", "fact"]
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
          rev: ["solve", "fact"]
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
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-f2-01-4", type: "match", marks: 2, diff: 2,
          stem: "How did each of the following ratios change from Year 1 to Year 2? Gearing is measured as debt ÷ (debt + equity).",
          rows: ["Gross profit margin", "Asset turnover", "Gearing", "Quick ratio"],
          cols: ["Rose", "Fell", "Unchanged"],
          answer: [1, 2, 0, 1],
          why: "Gross margin fell from 40% to 37%. Asset turnover stayed at 1.2 times ($3.0m ÷ $2.5m and $3.6m ÷ $3.0m). Gearing rose from 20% to 33.3%. The quick ratio fell from 1.43 to 1.36.",
          rev: ["solve", "fact"]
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
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    },
    {
      id: "mtq-f2-02", area: "f", o: ["f2f", "f2h"],
      scenario: "Corran Group judges the manager of its Fabrication division, Elise Varga, on the division's results. The division's capital employed is valued at net book value and its profit below is controllable by Elise. She is considering buying a new machine, and the group's finance director has also asked for a review of how well the division used its labour hours last year. The figures are shown below.",
      table: { caption: "Corran Group, Fabrication division: last year", head: ["Item", "Figure"], rows: [["Capital employed (net book value)", "$4,000,000"], ["Controllable profit", "$640,000"], ["Group cost of capital", "12%"], ["New machine: cost", "$500,000"], ["New machine: extra profit a year", "$70,000"], ["Budgeted labour hours", "20,000"], ["Actual labour hours worked", "21,000"], ["Standard hours of actual output", "19,950"]] },
      items: [
        {
          id: "mtq-f2-02-1", type: "num", marks: 2, diff: 1,
          stem: "What was the division's return on investment last year, before the new machine? Give your answer as a percentage to one decimal place.",
          answer: { value: 16, dp: 1, unit: "%" },
          steps: [
            "ROI = controllable profit ÷ capital employed.",
            "$640,000 ÷ $4,000,000 = 0.16, or 16.0%."
          ],
          why: "ROI expresses the controllable profit as a percentage of the capital employed in the division.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-f2-02-2", type: "num", marks: 2, diff: 1,
          stem: "What was the division's residual income last year, before the new machine? Give your answer to the nearest $.",
          answer: { value: 160000, dp: 0, unit: "$" },
          steps: [
            "Imputed interest = 12% x $4,000,000 = $480,000.",
            "Residual income = $640,000 − $480,000 = $160,000."
          ],
          why: "Residual income is controllable profit less imputed interest at the cost of capital on the capital employed.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-f2-02-3", type: "match", marks: 2, diff: 2,
          stem: "For the new machine, is each of the following statements correct?",
          rows: [
            "The machine's own ROI is above the division's current ROI.",
            "The machine's own residual income is positive.",
            "If judged on ROI, Elise would want to buy the machine.",
            "If judged on residual income, Elise would want to buy the machine."
          ],
          cols: ["Yes", "No"],
          answer: [1, 0, 1, 0],
          why: "The machine returns $70,000 ÷ $500,000 = 14%, below 16%, so ROI would fall to $710,000 ÷ $4,500,000 = 15.8%. Its RI is $70,000 − $60,000 = $10,000, so RI rises.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-f2-02-4", type: "mc", marks: 2, diff: 2,
          stem: "What was the division's labour efficiency ratio last year?",
          options: ["105.0%", "95.0%", "99.8%", "105.3%"],
          answer: 1,
          wrong: { 0: "21,000 ÷ 20,000 is the capacity ratio: hours worked against budget.", 2: "19,950 ÷ 20,000 is the activity ratio: output against budget.", 3: "21,000 ÷ 19,950 divides actual hours by standard hours, the ratio upside down." },
          why: "Efficiency = standard hours of actual output ÷ actual hours worked = 19,950 ÷ 21,000 = 95.0%.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-f2-02-5", type: "mc", marks: 2, diff: 2,
          stem: "Which statement best describes how the division used its labour hours last year?",
          options: [
            "Fewer hours than budgeted were worked, at a faster rate than standard",
            "More hours than budgeted were worked, at a faster rate than standard",
            "Hours worked matched the budget, but output was above budget",
            "More hours than budgeted were worked, at a slower rate than standard"
          ],
          answer: 3,
          wrong: { 0: "Capacity was 105%, so more hours were worked than budgeted, and efficiency of 95% means slower work.", 1: "Efficiency of 95% means the work took longer than standard, not less.", 2: "Hours were 1,000 above budget, and the activity ratio of 99.75% shows output just below budget." },
          why: "Capacity 105% shows extra hours; efficiency 95% shows slower work. Together they give activity of 1.05 x 0.95 = 99.75%: output just short of budget despite the extra hours.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ]
};
