// ACCA MA part D2: Budget preparation. Original content (see acca/tools/FORMAT.md).
(window.ACCA_MA_DATA = window.ACCA_MA_DATA || {}).d2 = {
  lessons: {
    d2a: {
      cap: "The limiting factor",
      tldr: "The principal budget factor is what limits activity in the budget period, so its budget is drawn up first and the rest follow.",
      icon: "target",
      points: [
        { h: "What it is", t: "The **principal budget factor** (also key or limiting budget factor) is the factor that **limits** what the organisation can do in the budget period. It sets the ceiling on activity." },
        { h: "Usually sales demand", t: "Most businesses can make more than they can sell, so **sales demand** is the usual factor. Then the sales budget comes first and the others are built from it." },
        { h: "Sometimes a resource", t: "It can be a scarce resource instead: **materials**, **skilled labour**, **machine capacity**, **space** or **cash**. In a charity it is often the **funds** it can raise." },
        { h: "Find it by comparing", t: "Work out how many units each resource allows (resource available ÷ amount per unit) and compare with demand. The **lowest figure** is the limit, and its source is the principal budget factor." },
        { h: "Why start from it", t: "A budget built round anything else could plan for output that **cannot be made or sold**. Starting from the limiting factor keeps every functional budget achievable and **co-ordinated**." },
        { h: "It can change", t: "Management may ease a limit (overtime, subcontracting, new suppliers, advertising) and the factor may differ next year. If it changes during the year, the budgets drawn from it need **revising**." }
      ],
      visual: {
        kind: "flow", title: "Where the budget starts",
        steps: [
          { h: "Find the limit", t: "Compare demand with what each resource allows" },
          { h: "Budget the limit first", t: "Usually the sales budget; otherwise the scarce resource" },
          { h: "Functional budgets", t: "Production, materials, labour and overheads follow from it" },
          { h: "Cash budget", t: "Turns the plans into receipts and payments" },
          { h: "Master budget", t: "Budgeted profit, financial position and cash" }
        ]
      },
      terms: [
        { t: "Principal budget factor", d: "The factor that limits the organisation's activities in the budget period, and so the starting point of the budget." },
        { t: "Limiting factor", d: "Another name for a factor that stops activity growing further, such as demand or a scarce resource." },
        { t: "Functional budget", d: "A budget for one function or activity of the organisation, such as production or labour." },
        { t: "Co-ordination", d: "Making sure every part of the budget fits the same plan and the same level of activity." }
      ],
      example: {
        scenario: "Tamsin Ltd can sell 9,000 units next year. Each unit needs 4 kg of material (30,000 kg available) and 2 labour hours (20,000 hours available).",
        steps: [
          "Sales demand allows 9,000 units.",
          "Material allows 30,000 ÷ 4 = 7,500 units.",
          "Labour allows 20,000 ÷ 2 = 10,000 units.",
          "The lowest is 7,500 units, set by material.",
          "So material is the principal budget factor: the material budget comes first, and sales are budgeted at 7,500 units."
        ],
        answer: "Material limits Tamsin to 7,500 units, so it is the principal budget factor and the budget starts there."
      },
      traps: [
        { wrong: "The principal budget factor is the biggest cost.", right: "It is whatever limits activity, which may be a small cost or not a cost at all, such as demand." },
        { wrong: "It is always sales demand.", right: "Usually, but a scarce resource or cash can be the limit instead." },
        { wrong: "Find it by picking the scarcest resource in kg or hours.", right: "Convert each resource into the units it allows and compare them with demand; the lowest wins." },
        { wrong: "It is fixed for good.", right: "Management can ease a limit, and the factor may change from year to year or during a year." }
      ],
      check: {
        q: "A shop can sell 5,000 items but its storeroom holds only enough stock for 4,000. What is the principal budget factor?",
        options: ["Sales demand", "Storage space", "Selling price"],
        answer: 1,
        why: "Storage allows 4,000 items, fewer than the 5,000 demanded, so space is the factor that limits activity."
      }
    },
    d2b: {
      cap: "Functional budgets",
      tldr: "From the sales budget, production adds closing and deducts opening inventory; materials, labour and overheads follow from production.",
      icon: "factory",
      points: [
        { h: "Sales budget", t: "Units to sell x budgeted selling price, product by product and period by period. Watch for price changes part-way through the year." },
        { h: "Production budget (units)", t: "**Production = sales + closing finished goods inventory - opening finished goods inventory.** If units are rejected at inspection, gross up: good units needed ÷ (1 - reject rate)." },
        { h: "Materials usage", t: "**Usage = production x material per unit**, by material. If part of the input is lost in processing, input per unit = output content ÷ (1 - loss rate)." },
        { h: "Materials purchases", t: "**Purchases = usage + closing raw material inventory - opening raw material inventory**, in kg, then x price per kg. Raw material inventory affects purchases, not production." },
        { h: "Labour budget", t: "Hours = production x hours per unit, then x rate. With **idle time**, hours paid = productive hours ÷ (1 - idle time %), because idle time is a share of hours **paid**." },
        { h: "Overhead budgets", t: "Variable overhead = activity (units or hours) x rate; fixed overhead is a set amount. Production, selling and administration overheads each get a budget." },
        { h: "Units first, then $", t: "Production, usage and hours are worked in **units, kg and hours**, then priced. Keep each stage to its own inventory: finished goods for production, raw materials for purchases." }
      ],
      visual: {
        kind: "flow", title: "Building the functional budgets",
        steps: [
          { h: "Sales", t: "Units and revenue" },
          { h: "Production", t: "Sales + closing - opening finished goods" },
          { h: "Materials usage", t: "Production x kg per unit" },
          { h: "Materials purchases", t: "Usage + closing - opening raw materials, x price" },
          { h: "Labour and overheads", t: "Production x hours, grossed up for idle time" }
        ]
      },
      terms: [
        { t: "Production budget", d: "The units to be made in each period, from sales and the planned change in finished goods inventory." },
        { t: "Materials usage budget", d: "The quantity of each material to be used in production." },
        { t: "Materials purchases budget", d: "The quantity and cost of each material to be bought, after the planned change in raw material inventory." },
        { t: "Idle time", d: "Hours paid for in which no work is done, such as waiting for materials or machine breakdowns." },
        { t: "Labour budget", d: "The hours and cost of labour needed for budgeted production." }
      ],
      example: {
        scenario: "Wexcombe Ltd plans to sell 10,000 units. Finished goods inventory will go from 1,200 to 1,500 units. Each unit uses 2 kg of material at $3 a kg; raw material inventory will fall from 4,000 kg to 3,000 kg. Each unit takes 0.5 productive hours; idle time is 5% of hours paid, at $16 an hour.",
        steps: [
          "Production = 10,000 + 1,500 - 1,200 = 10,300 units.",
          "Materials usage = 10,300 x 2 kg = 20,600 kg.",
          "Purchases = 20,600 + 3,000 - 4,000 = 19,600 kg; x $3 = $58,800.",
          "Productive hours = 10,300 x 0.5 = 5,150 hours.",
          "Hours paid = 5,150 ÷ 0.95 = 5,421.05 hours; x $16 = $86,737 to the nearest $."
        ],
        answer: "Wexcombe makes 10,300 units, buys 19,600 kg for $58,800 and pays for about 5,421 hours costing $86,737."
      },
      traps: [
        { wrong: "Production = sales + opening - closing inventory.", right: "Add the closing inventory you must hold and deduct the opening inventory you already have." },
        { wrong: "Raw material inventory changes the production budget.", right: "It changes purchases only; production uses finished goods inventory." },
        { wrong: "Idle time of 10% means hours x 1.10.", right: "Idle time is a share of hours paid, so divide by 0.90." },
        { wrong: "Work the budgets in $ from the start.", right: "Work units, kg and hours first, then price them." }
      ],
      check: {
        q: "Sales are budgeted at 2,000 units; finished goods inventory will rise by 100 units. What is budgeted production?",
        options: ["1,900 units", "2,000 units", "2,100 units"],
        answer: 2,
        why: "Production must meet sales and also build inventory up by 100 units: 2,000 + 100 = 2,100 units."
      }
    },
    d2c: {
      cap: "Cash budgets",
      tldr: "A cash budget lists when cash comes in and goes out, period by period, to show surpluses and shortfalls in time to act.",
      icon: "money",
      points: [
        { h: "Purpose", t: "A cash budget shows the **timing** of receipts and payments, so management sees in advance when it will need finance and when it will have spare cash to invest." },
        { h: "Layout", t: "Receipts, less payments, gives the **net cash flow** for the period. Opening balance + net cash flow = closing balance, which is the next period's opening balance." },
        { h: "Receipts from customers", t: "Cash sales come in the month of sale; credit sales come in later, by the collection pattern. **Irrecoverable debts are never received**, and early-payment discounts reduce what comes in." },
        { h: "Payments", t: "Suppliers are paid on their credit terms, wages usually in the month or with a short lag, and annual bills (rent, insurance) in the month they are **paid**, not spread." },
        { h: "Cash, not profit", t: "Leave out **non-cash items**: depreciation, irrecoverable debts written off, provisions and profits or losses on disposal. Include capital items: asset purchases, sale proceeds, loans, share issues, tax and dividends." },
        { h: "Acting on it", t: "A **shortfall**: arrange an overdraft or loan, delay spending, chase receivables. A **surplus**: put it on short-term deposit, repay debt or invest. Short-term action fits a short-term gap." }
      ],
      visual: {
        kind: "compare", title: "In or out of the cash budget",
        cols: ["Item", "Cash budget?"],
        rows: [
          { h: "Credit sales", cells: ["Received after the credit period", "Yes, when received"] },
          { h: "Depreciation", cells: ["A non-cash expense", "No"] },
          { h: "Irrecoverable debts", cells: ["Never received", "No"] },
          { h: "New machine", cells: ["Capital spending", "Yes, when paid"] },
          { h: "Annual insurance", cells: ["Paid in one sum", "Yes, in the month paid"] },
          { h: "Loan received", cells: ["Finance, not income", "Yes, when received"] }
        ]
      },
      terms: [
        { t: "Cash budget", d: "A statement of the receipts and payments of cash expected in each period of the budget." },
        { t: "Net cash flow", d: "Receipts less payments for a period." },
        { t: "Irrecoverable debt", d: "An amount owed by a customer that will never be paid." },
        { t: "Settlement discount", d: "A reduction a customer takes for paying early, which cuts the cash received." },
        { t: "Non-cash item", d: "A cost or income in the statement of profit or loss that involves no movement of cash, such as depreciation." }
      ],
      example: {
        scenario: "Ravensby Ltd's sales are $40,000 in May and $50,000 in June. 20% is cash; credit customers pay 75% in the month after sale, and 5% of credit sales are never received. June payments: suppliers $28,000, wages $9,000, rent $4,000 and depreciation $2,000. The opening balance on 1 June is $3,000.",
        steps: [
          "June cash sales = 20% x $50,000 = $10,000.",
          "Credit sales of May received in June = 80% x $40,000 x 75% = $24,000.",
          "June receipts = $10,000 + $24,000 = $34,000.",
          "June payments = $28,000 + $9,000 + $4,000 = $41,000 (depreciation left out).",
          "Closing balance = $3,000 + $34,000 - $41,000 = -$4,000, an overdraft."
        ],
        answer: "Ravensby will be $4,000 overdrawn at the end of June, so it should arrange an overdraft or delay a payment now."
      },
      traps: [
        { wrong: "Depreciation is a payment in the cash budget.", right: "It moves no cash; the asset's cost is a payment when the asset is paid for." },
        { wrong: "All credit sales are eventually received.", right: "Irrecoverable debts never come in, and discounts cut what does." },
        { wrong: "Annual costs are spread evenly by month.", right: "A cash budget shows them in the month they are paid." },
        { wrong: "A profitable business cannot run short of cash.", right: "Credit terms, inventory and capital spending can drain cash while profit is earned." }
      ],
      check: {
        q: "Which of these appears in a cash budget?",
        options: ["Depreciation of machinery", "Proceeds from selling an old van", "A provision for doubtful debts"],
        answer: 1,
        why: "Selling the van brings in cash. Depreciation and provisions are book entries that move no cash."
      }
    },
    d2d: {
      cap: "The master budget",
      tldr: "The master budget sums up the functional and cash budgets in a budgeted statement of profit or loss and statement of financial position.",
      icon: "layers",
      points: [
        { h: "What it is", t: "The **master budget** is the summary of all the functional budgets and the cash budget: a budgeted **statement of profit or loss**, a budgeted **statement of financial position** and the **cash budget**." },
        { h: "When it is drawn up", t: "**Last**: after the principal budget factor, the functional budgets and the cash budget. It is what the board approves as the plan for the year." },
        { h: "Profit or loss", t: "Sales from the sales budget. **Cost of sales = opening inventory + production cost - closing inventory.** Then expenses on the **accruals** basis, including depreciation and irrecoverable debts." },
        { h: "Financial position", t: "Non-current assets at cost less accumulated depreciation; inventory of raw materials and finished goods; **receivables** and **payables** still outstanding at the year end; **cash from the cash budget**." },
        { h: "Receivables and payables", t: "Closing receivables = sales not yet received at the year end (from the collection pattern). Closing payables = purchases not yet paid. They are the gap between profit and cash." },
        { h: "Equity", t: "Closing retained earnings = opening retained earnings + budgeted profit - dividends. Share capital rises only with a share issue." },
        { h: "Profit is not cash", t: "Profit is higher than cash flow when receivables or inventory rise, payables fall, or assets and loan repayments are paid for. Depreciation works the other way." }
      ],
      visual: {
        kind: "compare", title: "Where each figure goes",
        cols: ["Profit or loss", "Financial position"],
        rows: [
          { h: "Sales", cells: ["Revenue earned in the year", "Unpaid part in receivables"] },
          { h: "Purchases", cells: ["Through cost of sales", "Unpaid part in payables"] },
          { h: "Inventory", cells: ["Opening less closing in cost of sales", "Closing inventory in current assets"] },
          { h: "Depreciation", cells: ["An expense", "Deducted from asset cost"] },
          { h: "Cash", cells: ["Not shown", "Closing balance from cash budget"] }
        ]
      },
      terms: [
        { t: "Master budget", d: "The summary budget: budgeted statement of profit or loss, statement of financial position and cash budget." },
        { t: "Cost of sales", d: "Opening inventory plus the cost of goods made or bought, less closing inventory." },
        { t: "Receivables", d: "Amounts owed by customers at the reporting date." },
        { t: "Payables", d: "Amounts owed to suppliers at the reporting date." },
        { t: "Retained earnings", d: "Profits kept in the business: the opening balance plus profit for the year less dividends." }
      ],
      example: {
        scenario: "Lindow Ltd budgets sales of $500,000, of which $60,000 will be unpaid at the year end. Opening inventory is $40,000, production costs $310,000 and closing inventory $50,000. Other expenses paid are $80,000 and depreciation is $25,000. Opening retained earnings are $200,000 and a dividend of $30,000 will be paid.",
        steps: [
          "Cost of sales = $40,000 + $310,000 - $50,000 = $300,000.",
          "Gross profit = $500,000 - $300,000 = $200,000.",
          "Net profit = $200,000 - $80,000 - $25,000 = $95,000.",
          "Closing retained earnings = $200,000 + $95,000 - $30,000 = $265,000.",
          "Receivables of $60,000 and inventory of $50,000 go in the budgeted statement of financial position."
        ],
        answer: "Lindow budgets a profit of $95,000 and closing retained earnings of $265,000."
      },
      traps: [
        { wrong: "The master budget is drawn up first.", right: "It comes last, as the summary of all the others." },
        { wrong: "Cost of sales = production cost.", right: "Adjust for inventory: opening + production - closing." },
        { wrong: "Budgeted profit equals the change in cash.", right: "Receivables, payables, inventory, capital items and depreciation make them differ." },
        { wrong: "Dividends are an expense in profit or loss.", right: "They are deducted from retained earnings, not from profit." }
      ],
      check: {
        q: "In which part of the master budget does closing inventory appear as an asset?",
        options: ["The cash budget", "The budgeted statement of financial position", "The sales budget"],
        answer: 1,
        why: "Closing inventory is a current asset in the budgeted statement of financial position; it also reduces cost of sales in profit or loss."
      }
    },
    d2e: {
      cap: "What-if analysis",
      tldr: "What-if analysis changes budget inputs to see the effect on profit and cash; scenario planning changes several together for one story.",
      icon: "cpu",
      points: [
        { h: "What-if analysis", t: "Change an input in the budget model (price, volume, a cost, a payment date) and see what happens to **profit and cash**. Spreadsheets make this quick." },
        { h: "Sensitivity analysis", t: "Changes **one variable at a time**, all others held, to find which ones matter most. Also: the **% change** in a variable that would wipe out profit." },
        { h: "Sensitivity margins", t: "Profit ÷ the total the variable affects. Sales volume: profit ÷ **total contribution**. Selling price: profit ÷ **revenue**. Variable cost: profit ÷ **total variable cost**. Fixed cost: profit ÷ **fixed cost**." },
        { h: "Scenario planning", t: "Changes **several variables together** to describe a possible future, such as a recession with lower sales, higher costs and dearer borrowing. Often a best, worst and most likely budget." },
        { h: "Why it helps", t: "Shows the **risks** in the budget, the key variables to watch, and the finance or action needed if things go badly, before they happen." },
        { h: "Its limits", t: "Sensitivity ignores that variables move **together**; neither gives probabilities. The answers are only as good as the model and its assumptions." }
      ],
      visual: {
        kind: "compare", title: "Two ways to test a budget",
        cols: ["Sensitivity analysis", "Scenario planning"],
        rows: [
          { h: "Changes", cells: ["One variable at a time", "Several variables together"] },
          { h: "Question", cells: ["Which input matters most?", "What if this future happens?"] },
          { h: "Output", cells: ["Effect or % margin per variable", "A best, worst or likely budget"] },
          { h: "Weakness", cells: ["Ignores links between variables", "Only a few futures tested"] }
        ]
      },
      terms: [
        { t: "What-if analysis", d: "Changing inputs to a budget model to see the effect on its results." },
        { t: "Sensitivity analysis", d: "Changing one variable at a time to see how much the result depends on it." },
        { t: "Scenario planning", d: "Building budgets for several possible futures, each changing a set of variables together." },
        { t: "Sensitivity margin", d: "The percentage change in a variable that would reduce profit to nil." }
      ],
      example: {
        scenario: "Brampton Ltd budgets to sell 20,000 units at $25. Variable cost is $15 a unit and fixed costs are $150,000.",
        steps: [
          "Contribution = 20,000 x ($25 - $15) = $200,000; profit = $200,000 - $150,000 = $50,000.",
          "What if the price falls 4%? New price $24; contribution 20,000 x $9 = $180,000; profit $30,000.",
          "Sales volume margin = $50,000 ÷ $200,000 = 25%.",
          "Selling price margin = $50,000 ÷ $500,000 = 10%.",
          "Variable cost margin = $50,000 ÷ $300,000 = 16.7%."
        ],
        answer: "Profit is most sensitive to selling price: a 10% fall would wipe it out, against 25% for volume."
      },
      traps: [
        { wrong: "Sensitivity analysis changes several variables at once.", right: "It changes one at a time; changing several together is scenario planning." },
        { wrong: "The volume margin is profit ÷ revenue.", right: "Volume changes contribution, so divide by total contribution." },
        { wrong: "What-if analysis tells you what will happen.", right: "It shows what would happen if the inputs changed, not how likely that is." },
        { wrong: "A spreadsheet model is always right.", right: "Wrong formulas or assumptions give wrong answers fast." }
      ],
      check: {
        q: "A manager builds a budget for a recession with lower sales, higher wage rates and higher interest at once. What is this?",
        options: ["Sensitivity analysis", "Scenario planning", "Incremental budgeting"],
        answer: 1,
        why: "Several variables are changed together to describe one possible future, which is scenario planning."
      }
    },
    d2f: {
      cap: "Economy and the planet",
      tldr: "Inflation, interest and exchange rates, demand and jobs change budgeted costs and revenue; sustainability adds costs and can add revenue.",
      icon: "leaf",
      points: [
        { h: "Inflation", t: "Rising prices raise budgeted **costs** (materials, wages, energy), and possibly **selling prices**. Budget each cost at its own expected rate, from the date the rise takes effect, compounding year on year." },
        { h: "Interest rates", t: "Higher rates raise **finance costs** on loans and overdrafts and can cut **demand**, especially for goods bought on credit. Lower rates do the reverse." },
        { h: "Exchange rates", t: "If the home currency **weakens**, imported costs rise and exports become cheaper for foreign buyers. If it **strengthens**, imports are cheaper and foreign sales earn less in $." },
        { h: "Growth and recession", t: "In a **recession** sales volumes fall, more customers pay late or not at all, and wage pressure eases. In a boom demand rises but costs and wages rise too." },
        { h: "Jobs and wages", t: "High **unemployment** keeps wage rises low and staff easier to find; a tight labour market pushes wage rates up and makes skilled labour scarce." },
        { h: "Sustainability costs", t: "Budgets may include **carbon taxes and levies**, waste disposal and recycling, cleaner equipment, compliance and reporting, and higher prices for sustainable inputs." },
        { h: "Sustainability gains", t: "Energy saving and less waste can **cut costs** over time; customers may pay **more** for sustainable products, and sales of scrap or recycled material bring income." }
      ],
      visual: {
        kind: "forces", title: "Outside forces on the budget",
        centre: { h: "The budget", t: "Budgeted costs, selling prices and volumes" },
        around: [
          { h: "Inflation", t: "Costs and prices rise" },
          { h: "Interest rates", t: "Finance costs and demand change" },
          { h: "Exchange rates", t: "Import costs and export income move" },
          { h: "Sustainability", t: "Levies and green costs; savings and new revenue" }
        ]
      },
      terms: [
        { t: "Inflation", d: "A general rise in prices over time." },
        { t: "Exchange rate", d: "The price of one currency in terms of another." },
        { t: "Recession", d: "A period in which the economy shrinks, with falling output and demand." },
        { t: "Carbon tax", d: "A charge per unit of carbon dioxide emitted, which raises the cost of using fossil fuels." },
        { t: "Sustainability", d: "Meeting present needs without harming the ability of future generations to meet theirs." }
      ],
      example: {
        scenario: "Ferndale Ltd buys 10,000 kg of a material a year, priced at $6.00 a kg this year. Suppliers expect 5% inflation next year. A new levy of $0.40 a kg will apply to all material not from recycled sources, which is 30% of the total.",
        steps: [
          "Price next year = $6.00 x 1.05 = $6.30 a kg.",
          "Material cost = 10,000 kg x $6.30 = $63,000.",
          "Kg charged the levy = 10,000 x 30% = 3,000 kg.",
          "Levy = 3,000 x $0.40 = $1,200.",
          "Total budgeted cost = $63,000 + $1,200 = $64,200."
        ],
        answer: "Ferndale should budget $64,200 for material next year, and could cut the levy by buying more recycled material."
      },
      traps: [
        { wrong: "Apply one inflation rate to every cost.", right: "Each cost and price can rise at its own rate and from its own date." },
        { wrong: "A weaker home currency makes imports cheaper.", right: "It takes more $ to buy the same foreign amount, so imports cost more." },
        { wrong: "Sustainability only adds costs.", right: "It can also save energy and waste costs and support higher prices or new revenue." },
        { wrong: "Two years of 4% rises add 8%.", right: "Rises compound: 1.04 x 1.04 = 1.0816, an 8.16% rise." }
      ],
      check: {
        q: "A company imports most of its materials. Its home currency weakens. What happens to budgeted material costs?",
        options: ["They fall", "They rise", "They are unchanged"],
        answer: 1,
        why: "A weaker home currency buys less foreign currency, so the same imports cost more in home currency."
      }
    }
  },
  questions: [
    // d2a: principal budget factor
    {
      id: "d2a-01", o: "d2a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following best describes the principal budget factor?",
      options: [
        "The largest single cost in the budget for the period",
        "The budget that the board of directors approves before any other budget",
        "The factor that limits activity in the budget period",
        "The item with the largest variance in the previous period"
      ],
      answer: 2,
      wrong: { 0: "The limit may be sales demand or a scarce resource, whatever its cost.", 1: "Its budget is drawn up first, but the factor itself is the limit on activity, not a budget.", 3: "Past variances do not decide what limits activity in the coming period." },
      why: "The principal budget factor is whatever caps activity in the budget period, most often sales demand. Every other budget is built to fit within it.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-02", o: "d2a", type: "mc", marks: 2, diff: 2,
      stem: "Pemberley Ltd makes one product. Using the data below, what is its principal budget factor for next year?",
      table: { caption: "Pemberley Ltd: next year", head: ["Factor", "Available", "Needed per unit"], rows: [["Sales demand", "12,000 units", "-"], ["Material", "50,000 kg", "5 kg"], ["Labour", "30,000 hours", "2.5 hours"], ["Machine time", "9,000 hours", "0.8 hours"]] },
      options: ["Sales demand", "Material", "Labour", "Machine time"],
      answer: 1,
      wrong: { 0: "Demand allows 12,000 units, but material allows only 10,000.", 2: "Labour allows 30,000 ÷ 2.5 = 12,000 units, more than material allows.", 3: "Machine time has the fewest hours, but it allows 9,000 ÷ 0.8 = 11,250 units, more than material allows." },
      why: "Convert each resource into units: material 50,000 ÷ 5 = 10,000; labour 12,000; machines 11,250; demand 12,000. Material gives the lowest output, so it limits activity.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-03", o: "d2a", type: "num", marks: 2, diff: 2,
      stem: "Corran Ltd makes one product. Using the data below, what is the most it can budget to make and sell next year? Give your answer in units, to the nearest whole unit.",
      table: { caption: "Corran Ltd: next year", head: ["Factor", "Available", "Needed per unit"], rows: [["Sales demand", "7,500 units", "-"], ["Labour", "18,000 hours", "3 hours"], ["Material", "40,000 kg", "6 kg"], ["Machine time", "13,000 hours", "2 hours"]] },
      answer: { value: 6000, dp: 0, unit: "units" },
      steps: [
        "Demand allows 7,500 units.",
        "Labour allows 18,000 ÷ 3 = 6,000 units.",
        "Material allows 40,000 ÷ 6 = 6,666 whole units.",
        "Machine time allows 13,000 ÷ 2 = 6,500 units.",
        "The lowest is 6,000 units, set by labour, the principal budget factor."
      ],
      why: "Output is capped by the factor that allows the fewest units. Labour allows 6,000 units, below every other factor and below demand.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-04", o: "d2a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following could be a principal budget factor?",
      options: [
        "The depreciation method used for machinery",
        "The demand for the organisation's products",
        "The guidance in the budget manual",
        "The number of skilled workers who can be hired",
        "The rent charged on the head office"
      ],
      answer: [1, 3],
      wrong: { 0: "An accounting policy changes reported cost, not how much can be made or sold.", 2: "The manual sets out procedures; it does not limit activity.", 4: "A fixed rent is a cost, but it does not limit how much can be made or sold." },
      why: "A principal budget factor limits activity. Sales demand is the usual one; a scarce resource such as skilled labour can also be.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-05", o: "d2a", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about the principal budget factor true or false?",
      rows: [
        "For most businesses it is sales demand.",
        "Once identified, it stays the same from one year to the next.",
        "Its budget is prepared before the other functional budgets.",
        "It can only be a resource used in production."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Most firms can make more than they can sell, so demand is the usual limit, and its budget comes first. The factor can change over time, and it may be demand, cash or space rather than a production resource.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-06", o: "d2a", type: "mc", marks: 2, diff: 1,
      stem: "Hartwell Ltd can make far more than its customers will buy. Which budget should it prepare first?",
      options: ["The cash budget", "The production budget", "The master budget", "The sales budget"],
      answer: 3,
      wrong: { 0: "The cash budget needs the sales and cost budgets first.", 1: "Production is worked out from sales, so it cannot come first.", 2: "The master budget sums up all the others, so it comes last." },
      why: "With spare capacity, sales demand is the principal budget factor, so the sales budget comes first and production and the rest follow from it.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-07", o: "d2a", type: "mc", marks: 2, diff: 2,
      stem: "Ingleby Joinery has more orders than it can meet because it cannot recruit enough qualified joiners. Material and machine time are freely available. Which budget sets the level of activity that all of Ingleby's other budgets, the sales budget included, must fit within?",
      options: ["The labour budget", "The sales budget", "The materials purchases budget", "The cash budget"],
      answer: 0,
      wrong: { 1: "Demand exceeds what can be made, so the sales budget is set by what the joiners can produce, not the other way round.", 2: "Material is freely available, so it does not limit activity.", 3: "The cash budget follows the operating budgets and limits nothing here." },
      why: "Skilled labour is the principal budget factor, so the labour budget sets the ceiling. Sales and every other budget are then built to what the available joiners can make.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-08", o: "d2a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) If the principal budget factor is ignored, the functional budgets may plan for activity that cannot happen. (2) The principal budget factor is always a material bought from outside suppliers. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: the factor is most often sales demand, and may be labour, machine time, space or cash.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: budgets not built round the limit may plan output that cannot be made or sold." },
      why: "Starting from the limiting factor keeps the budget achievable, so statement 1 is right. The factor is not always a bought-in material, so statement 2 is wrong.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-09", o: "d2a", type: "mc", marks: 2, diff: 1,
      stem: "A budget is built around the principal budget factor because ________. Which words correctly complete this sentence?",
      options: [
        "it is the cost that managers can control most easily",
        "it limits activity, so other budgets must fit it",
        "auditors require it to be prepared first",
        "it is the only budget expressed in money"
      ],
      answer: 1,
      wrong: { 0: "The factor may be outside management's control, such as demand.", 2: "This is an internal planning choice, not an audit rule.", 3: "Many budgets are in money; the factor's budget may be in units or hours." },
      why: "Whatever limits activity sets the ceiling for all other plans, so starting there keeps the functional budgets achievable and consistent.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-10", o: "d2a", type: "mc", marks: 2, diff: 2,
      stem: "Mabel runs Crumbwell Bakery. Every loaf she bakes is sold by noon, and customers are often turned away. Her single oven runs from 4 am to 10 pm and she has no space for a second. Flour and staff are easy to find. What is Crumbwell's principal budget factor?",
      options: ["Sales demand", "Flour supply", "Oven capacity", "Labour availability"],
      answer: 2,
      wrong: { 0: "Customers are turned away, so demand is higher than she can supply.", 1: "Flour is easy to find, so it does not limit output.", 3: "Staff are easy to find, so labour does not limit output." },
      why: "Output is capped by the one oven, which is already fully used. Machine (oven) capacity is the limiting factor, not demand.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-11", o: "d2a", type: "mc", marks: 2, diff: 2,
      stem: "Skilled labour is the principal budget factor at Leyburn Ltd. Which of the following would NOT ease this limit?",
      options: [
        "Paying the existing skilled staff to work overtime",
        "Subcontracting some skilled work to another firm",
        "Training some unskilled staff to do skilled work",
        "Cutting the selling price to raise demand"
      ],
      answer: 3,
      wrong: { 0: "Overtime adds skilled hours, so it eases the limit.", 1: "Subcontracting gets the work done without using scarce in-house hours.", 2: "Training adds to the supply of skilled labour." },
      why: "Demand is not the limit: Leyburn already cannot meet it. Raising demand further does nothing to increase the skilled hours available.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-12", o: "d2a", type: "num", marks: 2, diff: 2,
      stem: "Fenwick Ltd expects demand of 20,000 units next year. Each unit needs 2 hours of machine time and 36,000 machine hours are available. No other factor is limited. How many units of demand will Fenwick be unable to meet? Give your answer to the nearest whole unit.",
      answer: { value: 2000, dp: 0, unit: "units" },
      steps: [
        "Units the machines allow = 36,000 ÷ 2 = 18,000 units.",
        "Demand = 20,000 units, so machine time is the principal budget factor.",
        "Unmet demand = 20,000 - 18,000 = 2,000 units."
      ],
      why: "Machine hours allow 18,000 units, below demand, so machine time limits activity and 2,000 units of demand cannot be met.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-13", o: "d2a", type: "match", marks: 2, diff: 2,
      stem: "Match each organisation to its most likely principal budget factor.",
      rows: [
        "A charity that can spend only what its grants and donations bring in",
        "A builder with more contracts than its bricklayers can finish",
        "A hotel that fills 60% of its rooms on an average night",
        "A quarry whose only crusher already runs day and night"
      ],
      cols: ["Sales demand", "Labour", "Machine capacity", "Cash"],
      answer: [3, 1, 0, 2],
      why: "The charity is limited by the funds it raises, the builder by its bricklayers, the hotel by guests (it has spare rooms) and the quarry by its one crusher.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-14", o: "d2a", type: "mc", marks: 2, diff: 2,
      stem: "Rosmont Ltd's budget was built on sales demand as the principal budget factor. Three months into the year, a supplier failure means it can buy only enough material for 80% of budgeted output. What should Rosmont do?",
      options: [
        "Keep the budget, as the principal budget factor is set for the year",
        "Revise the budgets, starting from the material now available",
        "Revise only the cash budget, as it is the last one prepared",
        "Raise the sales budget to make up for the lost material"
      ],
      answer: 1,
      wrong: { 0: "The factor can change during the year; a budget built on the old limit is now unachievable.", 2: "Production, materials, labour and sales budgets all depend on the limit, not just cash.", 3: "Sales cannot be raised when material limits what can be made." },
      why: "Material has become the limiting factor, so the budgets drawn from sales demand no longer fit. They should be revised from the new limit.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-15", o: "d2a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about the principal budget factor are correct?",
      options: [
        "It is also called the key budget factor or limiting budget factor",
        "It is always sales demand in a not-for-profit organisation",
        "It is the product with the highest profit per unit",
        "It should be identified before the functional budgets are prepared",
        "It is the resource with the highest total cost"
      ],
      answer: [0, 3],
      wrong: { 1: "A charity is often limited by the funds it can raise, not by demand.", 2: "It is a limit on activity, not a product chosen for its profit.", 4: "A costly resource may be freely available; the limit is what is scarce." },
      why: "The principal budget factor goes by several names and must be found first, because every functional budget is built to fit within it.",
      rev: ["solve", "fact"]
    },

    // d2b: functional budgets
    {
      id: "d2b-01", o: "d2b", type: "num", marks: 2, diff: 1,
      stem: "Aldbury Ltd plans to sell 12,000 units next quarter. It holds 1,800 units of finished goods now and wants 2,400 units at the end of the quarter. What is its production budget for the quarter? Give your answer in units.",
      answer: { value: 12600, dp: 0, unit: "units" },
      steps: [
        "Production = sales + closing finished goods inventory - opening finished goods inventory.",
        "= 12,000 + 2,400 - 1,800.",
        "= 12,600 units."
      ],
      why: "Production must meet sales and raise finished goods inventory from 1,800 to 2,400 units, so it is 600 units above sales.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-02", o: "d2b", type: "mc", marks: 2, diff: 2,
      stem: "Bracken Ltd keeps finished goods inventory at the end of each month equal to 10% of the next month's budgeted sales, and the policy was met at the end of March. Using the sales budget below, how many units should it produce in April?",
      table: { caption: "Bracken Ltd: sales budget", head: ["Month", "Units"], rows: [["April", 5000], ["May", 6000]] },
      options: ["4,900 units", "5,100 units", "5,600 units", "5,000 units"],
      answer: 1,
      wrong: { 0: "This deducts closing inventory and adds opening inventory, the wrong way round.", 2: "This adds closing inventory of 600 units but leaves out the 500 units already held.", 3: "This is April's sales, ignoring the rise in inventory from 500 to 600 units." },
      why: "Opening inventory = 10% x 5,000 = 500; closing = 10% x 6,000 = 600. Production = 5,000 + 600 - 500 = 5,100 units.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-03", o: "d2b", type: "num", marks: 2, diff: 3,
      stem: "Each unit of Calder Ltd's product contains 3 kg of material. 4% of the material put into the process is lost through evaporation. Production is budgeted at 4,000 units. What is the materials usage budget? Give your answer in kg to the nearest kg.",
      answer: { value: 12500, dp: 0, unit: "kg" },
      steps: [
        "Only 96% of the input ends up in the product.",
        "Input per unit = 3 kg ÷ 0.96 = 3.125 kg.",
        "Usage = 4,000 x 3.125 kg = 12,500 kg."
      ],
      why: "A loss that is a share of input means grossing up: output content ÷ (1 - loss rate). Multiplying 3 kg by 1.04 would understate the input needed.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-04", o: "d2b", type: "mc", marks: 2, diff: 2,
      stem: "Dornoch Ltd will use 18,000 kg of material next quarter. It holds 3,000 kg now and plans to hold 2,000 kg at the end of the quarter. Material costs $6 a kg. What is the materials purchases budget?",
      options: ["$114,000", "$120,000", "$108,000", "$102,000"],
      answer: 3,
      wrong: { 0: "This deducts closing inventory and adds opening inventory, the wrong way round (19,000 kg).", 1: "This adds the closing inventory but leaves out the 3,000 kg already held (20,000 kg).", 2: "This prices usage, ignoring the planned fall in inventory." },
      why: "Purchases = usage + closing - opening inventory = 18,000 + 2,000 - 3,000 = 17,000 kg; 17,000 x $6 = $102,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-05", o: "d2b", type: "num", marks: 2, diff: 2,
      stem: "Elstow Ltd plans to make 3,000 units, each needing 4 hours of productive work. Idle time is expected to be 4% of the hours paid, and the wage rate is $18 an hour. What is the labour cost budget? Give your answer to the nearest $.",
      answer: { value: 225000, dp: 0, unit: "$" },
      steps: [
        "Productive hours = 3,000 x 4 = 12,000 hours.",
        "These are 96% of hours paid: hours paid = 12,000 ÷ 0.96 = 12,500 hours.",
        "Labour cost = 12,500 x $18 = $225,000."
      ],
      why: "Idle time is a share of hours paid, so productive hours are grossed up by dividing by (1 - 0.04). Multiplying by 1.04 would give 12,480 hours and too low a cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-06", o: "d2b", type: "mc", marks: 2, diff: 3,
      stem: "Felbridge Ltd needs 9,500 good units next month to meet sales and its inventory plan. 5% of the units it makes fail inspection and are scrapped. How many units should it plan to make?",
      options: ["9,975 units", "9,025 units", "10,000 units", "9,500 units"],
      answer: 2,
      wrong: { 0: "Adding 5% of good output understates the rejects, which are 5% of all units made.", 1: "This deducts the rejects instead of making extra units to replace them.", 3: "This ignores the units that will be scrapped." },
      why: "Good units are 95% of units made, so units made = 9,500 ÷ 0.95 = 10,000; 500 of them (5%) fail.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-07", o: "d2b", type: "match", marks: 2, diff: 1,
      stem: "Match each figure to the budget in which it is first worked out.",
      rows: ["Kg of material to buy", "Receipts from customers", "Units to make", "Hours to pay for"],
      cols: ["Production budget", "Materials purchases budget", "Labour budget", "Cash budget"],
      answer: [1, 3, 0, 2],
      why: "Units to make come from the production budget; kg to buy from materials purchases; hours to pay from the labour budget; receipts from customers from the cash budget.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-08", o: "d2b", type: "num", marks: 2, diff: 2,
      stem: "Gorsey Ltd plans to make 8,000 units next year, each taking 0.5 machine hours. Variable production overhead is $3 a machine hour. Fixed production overhead is budgeted at $40,000; this total includes $6,000 of depreciation of factory machinery. What is the total production overhead cost budget for the year? Give your answer to the nearest $.",
      answer: { value: 52000, dp: 0, unit: "$" },
      steps: [
        "Machine hours = 8,000 x 0.5 = 4,000 hours.",
        "Variable overhead = 4,000 x $3 = $12,000.",
        "Fixed overhead = $40,000, depreciation included (it is a cost, though not a cash payment).",
        "Production overhead budget = $12,000 + $40,000 = $52,000."
      ],
      why: "The overhead budget includes every overhead cost, depreciation too. Depreciation is left out only of the cash budget.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-09", o: "d2b", type: "mc", marks: 2, diff: 2,
      stem: "Hexham Lamps sells one lamp for $50. The price will rise by 6% from 1 July. It expects to sell 10,000 lamps from January to June and 12,000 from July to December. What is its sales budget for the year?",
      options: ["$1,100,000", "$1,166,000", "$1,136,000", "$1,130,000"],
      answer: 2,
      wrong: { 0: "This leaves out the price rise.", 1: "This applies the new price of $53 to the whole year.", 3: "This applies the higher price to the first half instead of the second." },
      why: "January to June: 10,000 x $50 = $500,000. July to December: 12,000 x $53 = $636,000. Total $1,136,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-10", o: "d2b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following statements about the production budget are correct?",
      options: [
        "It is first prepared in units rather than in $",
        "A planned change in raw material inventory changes it",
        "If finished goods inventory is to rise, production will exceed sales",
        "It is prepared before the sales budget when sales demand limits activity",
        "It equals sales plus opening less closing finished goods inventory"
      ],
      answer: [0, 2],
      wrong: { 1: "Raw material inventory affects the purchases budget, not production.", 3: "When demand limits activity the sales budget comes first.", 4: "Closing inventory is added and opening deducted, not the other way round." },
      why: "Production = sales + closing - opening finished goods, in units. Building inventory up means making more than is sold.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-11", o: "d2b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about functional budgets true or false?",
      rows: [
        "The materials usage budget is worked out from the production budget.",
        "A planned rise in raw material inventory increases materials purchases.",
        "Idle time reduces the number of hours that must be paid for.",
        "Rejected units at inspection reduce the number of units that must be made."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Usage = production x material per unit, and building raw material inventory means buying more. Idle time and rejects both increase what must be paid for or made.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-12", o: "d2b", type: "num", marks: 2, diff: 3,
      stem: "Ilkley Ltd's budget for next month is shown below. Each unit uses 4 kg of material. What is the materials purchases budget in kg? Give your answer to the nearest kg.",
      table: { caption: "Ilkley Ltd: next month", head: ["Item", "Budget"], rows: [["Sales for the month (units)", "6,000"], ["Opening finished goods (units)", "800"], ["Closing finished goods (units)", "500"], ["Opening raw material (kg)", "5,000"], ["Closing raw material (kg)", "4,000"]] },
      answer: { value: 21800, dp: 0, unit: "kg" },
      steps: [
        "Production = 6,000 + 500 - 800 = 5,700 units.",
        "Usage = 5,700 x 4 kg = 22,800 kg.",
        "Purchases = 22,800 + 4,000 - 5,000 = 21,800 kg."
      ],
      why: "Work in order: finished goods inventory gives production, production gives usage, and raw material inventory turns usage into purchases.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-13", o: "d2b", type: "mc", marks: 2, diff: 2,
      stem: "Kerry, a production manager, sees that the labour budget shows more hours paid than the hours needed to make the budgeted output. Which of the following best explains this?",
      options: [
        "It allows for idle time, which is paid but unproductive",
        "It includes the overtime premium in the number of hours paid",
        "It counts hours for units that will be sold from inventory",
        "It converts labour cost into hours at a lower rate"
      ],
      answer: 0,
      wrong: { 1: "Overtime premium changes the cost per hour, not the number of hours.", 2: "Units sold from inventory need no labour this period, so they would reduce hours, not add to them.", 3: "Hours are worked out first and then priced, not the other way round." },
      why: "Idle time (waiting, breakdowns) is paid but unproductive, so hours paid = productive hours ÷ (1 - idle time %), more than the hours of actual work.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-14", o: "d2b", type: "mc", marks: 2, diff: 2,
      stem: "Jarrow Ltd will make 2,400 units of Arc and 1,600 units of Bolt next month, and pays $20 an hour. Using the data below, what is the direct labour cost budget?",
      table: { caption: "Jarrow Ltd: labour per unit", head: ["Product", "Hours per unit"], rows: [["Arc", 1.5], ["Bolt", 2.5]] },
      options: ["$168,000", "$160,000", "$72,000", "$152,000"],
      answer: 3,
      wrong: { 0: "This swaps the hours per unit between the two products.", 1: "This uses the simple average of 2 hours a unit, ignoring the different volumes.", 2: "This includes Arc only and leaves out Bolt." },
      why: "Hours = 2,400 x 1.5 + 1,600 x 2.5 = 3,600 + 4,000 = 7,600. At $20 an hour, cost = $152,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-15", o: "d2b", type: "mc", marks: 2, diff: 1,
      stem: "If finished goods inventory is planned to fall over the period, budgeted production will be ________ budgeted sales. Which words correctly complete this sentence?",
      options: ["more than", "less than", "equal to", "unrelated to"],
      answer: 1,
      wrong: { 0: "Production exceeds sales only when inventory is built up.", 2: "Production equals sales only when inventory is unchanged.", 3: "Production = sales + closing - opening inventory, so the two are directly linked." },
      why: "Part of the sales will be met from inventory already held, so fewer units need to be made than are sold.",
      rev: ["solve", "fact"]
    },

    // d2c: cash budgets
    {
      id: "d2c-01", o: "d2c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following would NOT appear in a cash budget?",
      options: [
        "Wages paid to production staff",
        "Depreciation of delivery vans",
        "A bank loan received",
        "Payment for a new machine"
      ],
      answer: 1,
      wrong: { 0: "Wages are paid in cash, so they are a payment in the cash budget.", 2: "A loan brings cash in, so it is a receipt.", 3: "Capital spending is a payment when it is paid." },
      why: "Depreciation spreads an asset's cost over its life in the statement of profit or loss; no cash moves when it is charged, so it has no place in a cash budget.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-02", o: "d2c", type: "num", marks: 2, diff: 2,
      stem: "Ashby Ltd's customers pay 30% of sales in the month of sale, 50% in the following month and 18% in the month after that; 2% are never received. Using the sales below, what are the budgeted receipts from customers in March? Give your answer to the nearest $.",
      table: { caption: "Ashby Ltd: sales", head: ["Month", "$"], rows: [["January", "40,000"], ["February", "50,000"], ["March", "45,000"]] },
      answer: { value: 45700, dp: 0, unit: "$" },
      steps: [
        "From March sales: 30% x $45,000 = $13,500.",
        "From February sales: 50% x $50,000 = $25,000.",
        "From January sales: 18% x $40,000 = $7,200.",
        "March receipts = $13,500 + $25,000 + $7,200 = $45,700. The 2% irrecoverable debts are never received."
      ],
      why: "Each month's receipts collect parts of several months' sales, following the collection pattern. Irrecoverable debts never become cash.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-03", o: "d2c", type: "mc", marks: 2, diff: 3,
      stem: "Burnley Ltd's credit customers pay 40% in the month of sale, taking a 2% discount for paying early, and 60% in the month after sale. Sales are $80,000 in May and $90,000 in June. What are the budgeted receipts from customers in June?",
      options: ["$84,000", "$82,320", "$83,280", "$85,360"],
      answer: 2,
      wrong: { 0: "This leaves out the 2% discount taken by early payers.", 1: "This takes the discount off all receipts, including those paid a month later.", 3: "This applies the June share to May sales and the May share to June sales." },
      why: "June sales paid in June: 40% x $90,000 x 98% = $35,280. May sales paid in June: 60% x $80,000 = $48,000. Total $83,280.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-04", o: "d2c", type: "num", marks: 2, diff: 2,
      stem: "Cottam Ltd pays 25% of each month's purchases in the month of purchase, taking a 4% discount, and the rest in the following month. Purchases are $20,000 in February and $24,000 in March. What are the payments to suppliers in March? Give your answer to the nearest $.",
      answer: { value: 20760, dp: 0, unit: "$" },
      steps: [
        "March purchases paid in March: 25% x $24,000 = $6,000, less 4% discount = $5,760.",
        "February purchases paid in March: 75% x $20,000 = $15,000.",
        "March payments = $5,760 + $15,000 = $20,760."
      ],
      why: "Payments follow the supplier terms; the discount reduces only the part paid early.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-05", o: "d2c", type: "mc", marks: 2, diff: 2,
      stem: "Dalby Ltd's budget for June is shown below. What is its budgeted cash position at the end of June?",
      table: { caption: "Dalby Ltd: June", head: ["Item", "$"], rows: [["Opening balance (overdraft)", "(3,000)"], ["Receipts from customers", "48,000"], ["Wages paid", "20,000"], ["Suppliers paid", "22,000"], ["Rent paid", "6,000"], ["Depreciation charged", "2,500"]] },
      options: ["An overdraft of $5,500", "A balance of $3,000", "Nil", "An overdraft of $3,000"],
      answer: 3,
      wrong: { 0: "This treats depreciation as a payment, but it moves no cash.", 1: "This treats the opening overdraft as money in the bank.", 2: "This leaves out the opening overdraft." },
      why: "Payments = $20,000 + $22,000 + $6,000 = $48,000, equal to receipts, so net cash flow is nil and the $3,000 overdraft is unchanged. Depreciation is left out.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-06", o: "d2c", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following would be included in a cash budget?",
      options: [
        "Proceeds from selling a machine",
        "An irrecoverable debt written off",
        "Repayment of a bank loan",
        "Depreciation of office equipment",
        "A provision for doubtful debts"
      ],
      answer: [0, 2],
      wrong: { 1: "Writing off a debt records cash that will never arrive; nothing is paid or received.", 3: "Depreciation is a non-cash expense.", 4: "A provision is a book entry; no cash moves." },
      why: "A cash budget includes every receipt and payment, capital items such as asset sales and loan repayments included. Book entries are left out.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-07", o: "d2c", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about cash budgets true or false?",
      rows: [
        "A cash budget warns management in advance of a need for finance.",
        "Each period's closing balance is the next period's opening balance.",
        "Sales on credit are shown in the month the sale is made.",
        "A cash budget shows the budgeted profit for each month."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "The cash budget is about timing: it shows shortfalls before they happen and carries each closing balance forward. Credit sales appear when received, and profit is a different measure.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-08", o: "d2c", type: "mc", marks: 2, diff: 1,
      stem: "Eskdale Ltd's cash budget shows a large surplus for the next three months, after which the cash will be needed to pay for a new building. What should it do with the surplus?",
      options: [
        "Buy shares in another company to hold for several years",
        "Repay its long-term loan in full",
        "Place it on a short-term deposit until it is needed",
        "Keep it in the current account, earning nothing"
      ],
      answer: 2,
      wrong: { 0: "Long-term investments may not be sold in time, or may fall in value, when the cash is needed.", 1: "The cash is needed in three months, so it cannot be used to repay long-term debt.", 3: "Idle cash earns no return when it could earn interest safely." },
      why: "A temporary surplus should earn a return without being tied up: a short-term deposit matches the three months before the cash is needed.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-09", o: "d2c", type: "num", marks: 2, diff: 1,
      stem: "Fulwood Ltd pays 75% of each month's wages in the month they are earned and 25% in the following month. Wages earned are $40,000 in June and $44,000 in July. What is the cash paid for wages in July? Give your answer to the nearest $.",
      answer: { value: 43000, dp: 0, unit: "$" },
      steps: [
        "July wages paid in July: 75% x $44,000 = $33,000.",
        "June wages paid in July: 25% x $40,000 = $10,000.",
        "July payment = $33,000 + $10,000 = $43,000."
      ],
      why: "The cash budget follows the payment pattern, so July's payment includes the part of June's wages paid a month late.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-10", o: "d2c", type: "mc", marks: 2, diff: 2,
      stem: "Priya is preparing Gisburn Ltd's monthly cash budget. The annual insurance premium of $12,000 for the calendar year is paid in full in January. What figure for insurance should appear in January's cash budget?",
      options: ["$3,000", "$1,000", "Nil", "$12,000"],
      answer: 3,
      wrong: { 0: "This spreads the cost by quarter; the premium is paid in one sum.", 1: "This is the monthly expense on the accruals basis, not the cash paid.", 2: "The premium is paid in January, so cash leaves then." },
      why: "A cash budget records cash when it is paid. The whole $12,000 leaves in January, even though the expense covers the year.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-11", o: "d2c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) A cash budget includes depreciation as a payment each month. (2) A business making a profit cannot run short of cash. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 3,
      wrong: { 0: "Depreciation moves no cash, so statement 1 is wrong.", 1: "Credit given, inventory and capital spending can drain cash while profit is earned, so statement 2 is wrong.", 2: "Both statements are wrong." },
      why: "Depreciation is a non-cash item, and profit is not cash: a profitable firm can still run short if customers pay slowly or it buys assets.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-12", o: "d2c", type: "num", marks: 2, diff: 2,
      stem: "Haworth Ltd sells only on credit. Customers pay 40% in the month after sale and 60% two months after sale. Using the sales below, what are the budgeted receipts in April? Give your answer to the nearest $.",
      table: { caption: "Haworth Ltd: sales", head: ["Month", "$"], rows: [["January", "30,000"], ["February", "36,000"], ["March", "42,000"], ["April", "40,000"]] },
      answer: { value: 38400, dp: 0, unit: "$" },
      steps: [
        "From March sales (one month earlier): 40% x $42,000 = $16,800.",
        "From February sales (two months earlier): 60% x $36,000 = $21,600.",
        "April receipts = $16,800 + $21,600 = $38,400. April's own sales are received in May and June."
      ],
      why: "With no cash sales, a month's receipts come only from the two previous months' sales, by the collection pattern.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-13", o: "d2c", type: "mc", marks: 2, diff: 1,
      stem: "Depreciation is left out of a cash budget because it is ________. Which words correctly complete this sentence?",
      options: [
        "an expense that involves no payment of cash",
        "too small to affect the cash balance",
        "shown in the capital expenditure budget instead",
        "charged only at the end of the year"
      ],
      answer: 0,
      wrong: { 1: "Size is irrelevant; depreciation can be large, but it still moves no cash.", 2: "The capital expenditure budget shows the asset purchase, not depreciation.", 3: "Timing is not the reason; it would be left out whenever it is charged." },
      why: "Cash leaves when the asset is paid for. Depreciation then spreads that cost in profit or loss, but nothing is paid when it is charged.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-14", o: "d2c", type: "match", marks: 2, diff: 2,
      stem: "Should each item be included in or excluded from a cash budget?",
      rows: [
        "Depreciation of the company's vans",
        "Cash paid for a new van",
        "A dividend paid to shareholders",
        "An increase in the provision for doubtful debts"
      ],
      cols: ["Include", "Exclude"],
      answer: [1, 0, 0, 1],
      why: "Capital spending and dividends are cash paid, so they are included. Depreciation and changes in provisions are book entries with no cash flow.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-15", o: "d2c", type: "mc", marks: 2, diff: 2,
      stem: "Ilford Ltd's cash budget shows an overdraft for two months in the autumn before the busy season's receipts. Which of the following would NOT help with this shortfall?",
      options: [
        "Arranging a short-term overdraft facility",
        "Asking customers to pay more promptly",
        "Increasing the depreciation charge",
        "Delaying the purchase of new equipment"
      ],
      answer: 2,
      wrong: { 0: "An overdraft covers a short-term gap in cash.", 1: "Faster collection brings cash in sooner.", 3: "Delaying capital spending keeps cash in the business for longer." },
      why: "Depreciation is a book entry, so changing it does not change the cash balance. The other actions bring cash in sooner or delay cash going out.",
      rev: ["solve", "fact"]
    },

    // d2d: master budget
    {
      id: "d2d-01", o: "d2d", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following does the master budget consist of?",
      options: [
        "The sales budget, the production budget and the cash budget",
        "Budgeted profit or loss, financial position and cash",
        "The budget manual, the committee's minutes and the cash budget",
        "The functional budgets of every department, in units"
      ],
      answer: 1,
      wrong: { 0: "These are some of the budgets it summarises, not the master budget.", 2: "These are budget procedures and records, not budgets.", 3: "The master budget summarises the functional budgets in money; it is not the list of them." },
      why: "The master budget sums up all the functional budgets in the budgeted statement of profit or loss and statement of financial position, together with the cash budget.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2d-02", o: "d2d", type: "num", marks: 2, diff: 3,
      stem: "Kendal Ltd budgets to sell 20,000 units at $30. Opening inventory is 2,000 units valued at $32,000. It will make 21,000 units at a production cost of $18 a unit, and closing inventory is valued at $18 a unit. What is the budgeted gross profit? Give your answer to the nearest $.",
      answer: { value: 244000, dp: 0, unit: "$" },
      steps: [
        "Sales = 20,000 x $30 = $600,000.",
        "Closing inventory = 2,000 + 21,000 - 20,000 = 3,000 units x $18 = $54,000.",
        "Cost of sales = $32,000 + (21,000 x $18 = $378,000) - $54,000 = $356,000.",
        "Gross profit = $600,000 - $356,000 = $244,000."
      ],
      why: "Cost of sales = opening inventory + production cost - closing inventory. The opening units carry their own lower value of $16 each.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2d-03", o: "d2d", type: "mc", marks: 2, diff: 2,
      stem: "Lanark Ltd's customers pay 50% of each month's sales one month after sale and 50% two months after sale. Sales are $50,000 in November and $60,000 in December. What is the budgeted figure for receivables at 31 December?",
      options: ["$60,000", "$85,000", "$55,000", "$110,000"],
      answer: 1,
      wrong: { 0: "This includes December's sales but leaves out the half of November's still unpaid.", 2: "This takes half of each month, but none of December's sales is paid by 31 December.", 3: "Half of November's sales is received in December." },
      why: "None of December's $60,000 is received by the year end, and half of November's ($25,000) is still owed: $85,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2d-04", o: "d2d", type: "num", marks: 2, diff: 2,
      stem: "Malton Ltd budgets sales of $400,000 and cost of sales of $240,000. Other expenses, excluding depreciation, are $90,000. A machine costing $60,000 bought at the start of the year will be depreciated over 5 years on the straight-line basis with no residual value. What is the budgeted net profit? Give your answer to the nearest $.",
      answer: { value: 58000, dp: 0, unit: "$" },
      steps: [
        "Depreciation = $60,000 ÷ 5 = $12,000.",
        "Gross profit = $400,000 - $240,000 = $160,000.",
        "Net profit = $160,000 - $90,000 - $12,000 = $58,000."
      ],
      why: "The budgeted statement of profit or loss charges depreciation, not the $60,000 paid for the machine, which goes in the cash budget and the statement of financial position.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2d-05", o: "d2d", type: "mc", marks: 2, diff: 1,
      stem: "Which figure in the budgeted statement of financial position comes directly from the cash budget?",
      options: ["Closing trade receivables", "Closing retained earnings", "Closing inventory", "Closing bank balance"],
      answer: 3,
      wrong: { 0: "Receivables come from sales less receipts, using the collection pattern.", 1: "Retained earnings come from the budgeted profit and dividends.", 2: "Inventory comes from the production and materials budgets." },
      why: "The cash budget ends with the closing balance for the year, which is the cash (or overdraft) in the budgeted statement of financial position.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2d-06", o: "d2d", type: "match", marks: 2, diff: 1,
      stem: "Where does each item appear in the master budget?",
      rows: ["Depreciation charge for the year", "Closing trade payables", "Closing cash balance", "Cost of sales"],
      cols: ["Statement of profit or loss", "Statement of financial position"],
      answer: [0, 1, 1, 0],
      why: "Expenses for the year (depreciation, cost of sales) go in profit or loss; balances at the year end (payables, cash) go in the statement of financial position.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2d-07", o: "d2d", type: "num", marks: 2, diff: 2,
      stem: "Newby Ltd pays 40% of each month's purchases one month after purchase and 60% two months after. Purchases are $30,000 in November and $36,000 in December. What are budgeted trade payables at 31 December? Give your answer to the nearest $.",
      answer: { value: 54000, dp: 0, unit: "$" },
      steps: [
        "December purchases: none paid by 31 December, so $36,000 owed.",
        "November purchases: 40% paid in December, 60% still owed = $18,000.",
        "Trade payables = $36,000 + $18,000 = $54,000."
      ],
      why: "Payables are purchases not yet paid at the year end, worked out from the payment pattern.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2d-08", o: "d2d", type: "mc", marks: 2, diff: 3,
      stem: "Oakham Ltd's master budget shows a profit of $50,000 for the year, but cash is budgeted to rise by only $20,000. Which of the following could explain the whole difference?",
      options: [
        "Depreciation of $30,000 is charged in the year",
        "Trade payables are budgeted to rise by $30,000",
        "Receivables are budgeted to rise by $30,000",
        "Inventory is budgeted to fall by $30,000"
      ],
      answer: 2,
      wrong: { 0: "Depreciation reduces profit but not cash, so cash would rise by more than profit.", 1: "Paying suppliers later keeps cash in, so cash would rise by more than profit.", 3: "Selling from inventory releases cash, so cash would rise by more than profit." },
      why: "If receivables rise, $30,000 of sales counted in profit has not yet been received, so cash rises by $30,000 less than profit.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2d-09", o: "d2d", type: "num", marks: 2, diff: 1,
      stem: "Pickering Ltd budgets to hold 4,000 kg of raw material at $5 a kg and 1,500 units of finished goods at a production cost of $22 a unit at the year end. What is the figure for inventory in the budgeted statement of financial position? Give your answer to the nearest $.",
      answer: { value: 53000, dp: 0, unit: "$" },
      steps: [
        "Raw material = 4,000 x $5 = $20,000.",
        "Finished goods = 1,500 x $22 = $33,000.",
        "Inventory = $20,000 + $33,000 = $53,000."
      ],
      why: "Closing inventory includes both raw materials and finished goods, each at its budgeted cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2d-10", o: "d2d", type: "mc", marks: 2, diff: 2,
      stem: "Redcar Ltd's retained earnings at the start of the year are $120,000. It budgets a profit of $45,000 for the year and will pay a dividend of $20,000. What are budgeted retained earnings at the end of the year?",
      options: ["$145,000", "$165,000", "$185,000", "$100,000"],
      answer: 0,
      wrong: { 1: "This leaves out the dividend.", 2: "This adds the dividend instead of deducting it.", 3: "This deducts the dividend but leaves out the year's profit." },
      why: "Closing retained earnings = opening + profit - dividends = $120,000 + $45,000 - $20,000 = $145,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2d-11", o: "d2d", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following appear in a budgeted statement of financial position?",
      options: [
        "Sales revenue for the year",
        "Closing inventory",
        "Wages expense for the year",
        "Accumulated depreciation",
        "Receipts from customers in the year"
      ],
      answer: [1, 3],
      wrong: { 0: "Sales revenue is in the statement of profit or loss.", 2: "Wages expense is in the statement of profit or loss.", 4: "Receipts are in the cash budget; only the closing cash balance reaches the statement of financial position." },
      why: "The statement of financial position shows balances at the year end: assets such as inventory, and non-current assets at cost less accumulated depreciation.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2d-12", o: "d2d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) The budgeted statement of financial position is prepared after the cash budget. (2) The budgeted statement of profit or loss includes depreciation. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: depreciation is an expense on the accruals basis.", 1: "Statement 1 is also correct: the closing cash balance comes from the cash budget.", 3: "Both statements are correct." },
      why: "The statement of financial position needs the closing cash from the cash budget, and the statement of profit or loss charges depreciation as an expense.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2d-13", o: "d2d", type: "mc", marks: 2, diff: 1,
      stem: "The master budget is ________ of the functional budgets and the cash budget. Which words correctly complete this sentence?",
      options: ["a summary", "a replacement", "an early draft", "an audit"],
      answer: 0,
      wrong: { 1: "The functional budgets remain in use by their managers.", 2: "It is the last budget prepared, not the first.", 3: "It is a plan, not a check of past records." },
      why: "The master budget brings all the other budgets together into budgeted financial statements, so it is prepared last.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2d-14", o: "d2d", type: "num", marks: 2, diff: 3,
      stem: "At the start of the year Sedbergh Ltd's machinery costs $200,000, with accumulated depreciation of $80,000. It will buy a machine for $50,000 on the first day of the year. Depreciation is 20% a year of the cost of all machinery held at the year end. What is the carrying amount of machinery in the budgeted statement of financial position at the year end? Give your answer to the nearest $.",
      answer: { value: 120000, dp: 0, unit: "$" },
      steps: [
        "Cost at the year end = $200,000 + $50,000 = $250,000.",
        "Depreciation for the year = 20% x $250,000 = $50,000.",
        "Accumulated depreciation = $80,000 + $50,000 = $130,000.",
        "Carrying amount = $250,000 - $130,000 = $120,000."
      ],
      why: "Non-current assets are shown at cost less accumulated depreciation; the new machine adds to cost and to the year's charge.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2d-15", o: "d2d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the master budget true or false?",
      rows: [
        "Cost of sales equals the cost of goods produced in the year.",
        "A dividend paid reduces budgeted retained earnings.",
        "Budgeted profit always equals the budgeted rise in cash.",
        "Closing receivables come from sales not yet received."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 1, 0],
      why: "Cost of sales adjusts production cost for opening and closing inventory. Dividends come out of retained earnings. Profit and cash differ through receivables, payables, inventory and capital items.",
      rev: ["solve", "fact"]
    },

    // d2e: what-if analysis and scenario planning
    {
      id: "d2e-01", o: "d2e", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following best describes what-if analysis in budgeting?",
      options: [
        "Comparing actual results with the budget after the period",
        "Changing inputs to a budget model to see their effect",
        "Asking managers what they would like their budgets to be",
        "Adding a fixed percentage to last year's figures"
      ],
      answer: 1,
      wrong: { 0: "That is variance analysis, carried out after the event.", 2: "That describes participative budgeting.", 3: "That describes incremental budgeting." },
      why: "What-if analysis asks what would happen to profit or cash if an input (price, volume, a cost, a payment date) were different, before the period begins.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2e-02", o: "d2e", type: "mc", marks: 2, diff: 2,
      stem: "What is the main difference between sensitivity analysis and scenario planning?",
      options: [
        "Sensitivity needs a spreadsheet model; scenario planning can be done without one",
        "Sensitivity gives probabilities; scenarios do not",
        "Sensitivity is used after the period; scenarios before it",
        "Sensitivity changes one variable at a time; scenarios change several"
      ],
      answer: 3,
      wrong: { 0: "Both can be done with or without a spreadsheet, though spreadsheets make both quicker.", 1: "Neither technique gives probabilities.", 2: "Both are planning tools used before the period." },
      why: "Sensitivity analysis isolates the effect of one input; scenario planning sets several inputs together to describe a possible future.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2e-03", o: "d2e", type: "num", marks: 2, diff: 2,
      stem: "Tadcaster Ltd budgets to sell 10,000 units at $40. Variable cost is $24 a unit and fixed costs are $100,000. What would the budgeted profit be if the selling price were 5% lower, with everything else unchanged? Give your answer to the nearest $.",
      answer: { value: 40000, dp: 0, unit: "$" },
      steps: [
        "New price = $40 x 0.95 = $38.",
        "New contribution per unit = $38 - $24 = $14.",
        "Total contribution = 10,000 x $14 = $140,000.",
        "Profit = $140,000 - $100,000 = $40,000."
      ],
      why: "A price cut with volume unchanged comes straight off contribution: 10,000 x $2 = $20,000 less than the budgeted profit of $60,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2e-04", o: "d2e", type: "mc", marks: 2, diff: 3,
      stem: "Ulverston Ltd's budget is shown below. By what percentage could sales volume fall before the budgeted profit was wiped out, with everything else unchanged?",
      table: { caption: "Ulverston Ltd: budget", head: ["Item", "$"], rows: [["Sales (5,000 units at $80)", "400,000"], ["Variable costs", "(240,000)"], ["Contribution", "160,000"], ["Fixed costs", "(100,000)"], ["Profit", "60,000"]] },
      options: ["15.0%", "37.5%", "62.5%", "60.0%"],
      answer: 1,
      wrong: { 0: "Profit ÷ revenue is the margin for selling price, not volume.", 2: "Fixed costs ÷ contribution is the share of contribution used to cover fixed costs, not the safety margin.", 3: "Profit ÷ fixed costs is the margin for fixed costs." },
      why: "A fall in volume reduces contribution, so the margin is profit ÷ total contribution = $60,000 ÷ $160,000 = 37.5%.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2e-05", o: "d2e", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are benefits of using a spreadsheet model for what-if analysis?",
      options: [
        "Many changes can be tested quickly once the model is built",
        "Errors in formulas are found automatically",
        "Results recalculate at once when an input changes",
        "The model removes the need for judgement about assumptions",
        "The model tells managers which scenario will happen"
      ],
      answer: [0, 2],
      wrong: { 1: "A spreadsheet will calculate a wrong formula without warning.", 3: "The model is only as good as the assumptions put into it.", 4: "A model shows the effect of a scenario, not its likelihood." },
      why: "Linked formulas mean every result updates when an input changes, so many what-if questions can be answered quickly.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2e-06", o: "d2e", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about what-if analysis true or false?",
      rows: [
        "Sensitivity analysis shows which variables the budgeted profit depends on most.",
        "Scenario planning often prepares a best, worst and most likely budget.",
        "Sensitivity analysis allows for the way variables move together.",
        "What-if analysis shows how likely each outcome is."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Sensitivity finds the key variables and scenario planning sets out a few possible futures. Sensitivity changes one variable at a time, so it ignores links, and neither gives probabilities.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2e-07", o: "d2e", type: "mc", marks: 2, diff: 1,
      stem: "Leona, the finance manager of Wrexley Hotels, prepares three budgets: one with high occupancy and room rates, one with low occupancy, discounted rates and higher energy prices, and one with the most likely figures. Which technique is she using?",
      options: ["Sensitivity analysis", "Rolling budgeting", "Scenario planning", "Variance analysis"],
      answer: 2,
      wrong: { 0: "Sensitivity analysis changes one variable at a time; Leona changes several together.", 1: "A rolling budget is extended period by period; it does not set out alternative futures.", 3: "Variance analysis compares actual results with the budget afterwards." },
      why: "Each of Leona's budgets changes several variables together to describe a possible future: best, worst and most likely scenarios.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2e-08", o: "d2e", type: "num", marks: 2, diff: 3,
      stem: "Vale Cycles budgets to sell 8,000 bikes at $60, with a variable cost of $36 a bike and fixed costs of $150,000. In a 'price push' scenario the price is cut by 5%, volume rises by 15% and the variable cost per bike rises by 2%; fixed costs are unchanged. What is the profit in this scenario? Give your answer to the nearest $.",
      answer: { value: 36576, dp: 0, unit: "$" },
      steps: [
        "Price = $60 x 0.95 = $57.00; variable cost = $36 x 1.02 = $36.72.",
        "Contribution per bike = $57.00 - $36.72 = $20.28.",
        "Volume = 8,000 x 1.15 = 9,200 bikes.",
        "Total contribution = 9,200 x $20.28 = $186,576.",
        "Profit = $186,576 - $150,000 = $36,576 (against $42,000 in the budget)."
      ],
      why: "Scenario planning changes several variables together; each is applied to the budget and profit is recalculated in full, not by adding separate effects.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2e-09", o: "d2e", type: "mc", marks: 2, diff: 3,
      stem: "Whitby Ltd's budget is shown below. By what percentage could the variable cost per unit rise before the budgeted profit was wiped out, with everything else unchanged?",
      table: { caption: "Whitby Ltd: budget", head: ["Item", "$"], rows: [["Sales (8,000 units at $50)", "400,000"], ["Variable costs", "(280,000)"], ["Contribution", "120,000"], ["Fixed costs", "(78,000)"], ["Profit", "42,000"]] },
      options: ["10.5%", "35.0%", "53.8%", "15.0%"],
      answer: 3,
      wrong: { 0: "Profit ÷ revenue is the margin for selling price.", 1: "Profit ÷ contribution is the margin for sales volume.", 2: "Profit ÷ fixed costs is the margin for fixed costs." },
      why: "A rise in variable cost comes off profit in full, so the margin is profit ÷ total variable cost = $42,000 ÷ $280,000 = 15.0%.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2e-10", o: "d2e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is a weakness of sensitivity analysis?",
      options: [
        "It changes one variable at a time, though several often move",
        "It can only be applied to costs, not to revenue",
        "It cannot be used once the budget has been approved",
        "It needs the probability of every outcome before it can be started"
      ],
      answer: 0,
      wrong: { 1: "It can be applied to price, volume or any cost.", 2: "It can be rerun whenever the inputs change.", 3: "It needs no probabilities, which is also why it gives none." },
      why: "In practice a fall in demand may come with price cuts and cost changes; changing one variable alone can miss that.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2e-11", o: "d2e", type: "mc", marks: 2, diff: 1,
      stem: "Changing one input in a budget model, with all other inputs held, to see its effect on profit is ________. Which words correctly complete this sentence?",
      options: ["scenario planning", "zero-based budgeting", "sensitivity analysis", "flexible budgeting"],
      answer: 2,
      wrong: { 0: "Scenario planning changes several inputs together.", 1: "Zero-based budgeting builds each budget from nothing, justifying every cost.", 3: "A flexible budget restates costs for the actual activity level." },
      why: "Sensitivity analysis isolates the effect of one variable by holding all the others at their budgeted values.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2e-12", o: "d2e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) Scenario planning removes the uncertainty from a budget. (2) What-if analysis helps management plan the finance it would need if results were worse than budgeted. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: scenarios show possible outcomes, but the future stays uncertain. Statement 2 is correct.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: seeing the cash effect of a bad outcome shows the finance needed." },
      why: "What-if analysis prepares management for outcomes it cannot control; it does not make the future certain.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2e-13", o: "d2e", type: "match", marks: 2, diff: 2,
      stem: "Match each task to the technique it describes.",
      rows: [
        "Find the profit if the selling price falls by 3%",
        "Budget for a recession with lower sales, higher costs and dearer borrowing",
        "Find the percentage fall in sales volume that would wipe out profit",
        "Prepare a best case, worst case and most likely budget"
      ],
      cols: ["Sensitivity analysis", "Scenario planning"],
      answer: [0, 1, 0, 1],
      why: "Testing one variable (price, or volume) is sensitivity analysis. Changing several variables together to describe a future is scenario planning.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2e-14", o: "d2e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a benefit of what-if analysis in budgeting?",
      options: [
        "It shows which variables most need careful forecasting",
        "It shows the finance needed if results turn out badly",
        "It makes managers aware of the risks in the budget",
        "It guarantees that the budget will be achieved"
      ],
      answer: 3,
      wrong: { 0: "Finding the variables profit is most sensitive to is a main use.", 1: "Testing poor outcomes shows the cash shortfall that might need financing.", 2: "Seeing the range of outcomes makes the risks visible." },
      why: "What-if analysis shows what could happen under different inputs; it cannot make any outcome certain.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2e-15", o: "d2e", type: "num", marks: 2, diff: 3,
      stem: "Yarm Ltd budgets that all customers pay one month after sale. In a what-if test, 60% pay one month after sale and 40% two months after sale. Using the sales below, by how much would March receipts fall in the test? Give the size of the fall to the nearest $.",
      table: { caption: "Yarm Ltd: sales", head: ["Month", "$"], rows: [["January", "40,000"], ["February", "45,000"], ["March", "50,000"]] },
      answer: { value: 2000, dp: 0, unit: "$" },
      steps: [
        "Budget: March receipts = February sales = $45,000.",
        "Test: 60% x $45,000 + 40% x $40,000 = $27,000 + $16,000 = $43,000.",
        "Fall = $45,000 - $43,000 = $2,000."
      ],
      why: "Slower payment shifts receipts into later months; with rising sales, the older (smaller) month's sales replace part of the newer month's, so receipts fall.",
      rev: ["solve", "fact"]
    },

    // d2f: the economy and sustainability
    {
      id: "d2f-01", o: "d2f", type: "mc", marks: 2, diff: 1,
      stem: "Inflation is expected to be high next year. How should this affect the budget?",
      options: [
        "Costs and prices should each be raised by their own expected rates",
        "Every figure should be raised by the same general inflation rate",
        "Only selling prices should be raised, as costs are agreed in advance",
        "No change is needed, as the budget is set in this year's prices"
      ],
      answer: 0,
      wrong: { 1: "Different costs and prices rise at different rates; one general rate may mislead.", 2: "Costs such as wages, materials and energy also rise with inflation.", 3: "A budget in today's prices would understate costs and cash needs." },
      why: "A realistic budget reflects the expected rise in each cost and price, from the date each rise takes effect.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2f-02", o: "d2f", type: "num", marks: 2, diff: 1,
      stem: "Zennor Ltd pays $8.00 a kg for a material this year. Prices are expected to rise by 5% next year, when it will use 20,000 kg. What is the budgeted cost of the material for next year? Give your answer to the nearest $.",
      answer: { value: 168000, dp: 0, unit: "$" },
      steps: [
        "Price next year = $8.00 x 1.05 = $8.40 a kg.",
        "Budgeted cost = 20,000 x $8.40 = $168,000."
      ],
      why: "The budget uses the price expected in the budget period, so this year's price is raised by the expected inflation rate.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2f-03", o: "d2f", type: "mr", marks: 2, diff: 2,
      stem: "Interest rates are expected to rise sharply. Which TWO effects should a furniture retailer that relies on an overdraft and sells mostly on finance expect in its budget?",
      options: [
        "Higher interest costs on its overdraft",
        "Lower depreciation on its shop fittings",
        "Lower sales volumes as customers' borrowing costs rise",
        "Higher selling prices because demand rises",
        "Cheaper imported furniture"
      ],
      answer: [0, 2],
      wrong: { 1: "Depreciation depends on the assets' cost and lives, not interest rates.", 3: "Dearer credit tends to reduce demand, not raise it.", 4: "Import prices depend on exchange rates and suppliers' prices; this effect is not direct." },
      why: "Dearer borrowing raises the retailer's own finance costs and makes buying on credit more expensive for its customers, cutting demand.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2f-04", o: "d2f", type: "mc", marks: 2, diff: 2,
      stem: "Abberley Ltd will import 4,000 components next year, each priced at €50. It budgets at an exchange rate of €1 = $1.25. What is the budgeted cost of the components in $?",
      options: ["$160,000", "$250,000", "$200,000", "$220,000"],
      answer: 1,
      wrong: { 0: "This divides by the rate; with €1 = $1.25, euros are converted to $ by multiplying.", 2: "This is the cost in euros, not converted to $.", 3: "This uses a rate of $1.10, not the budgeted rate." },
      why: "Cost in $ = 4,000 x €50 x 1.25 = $250,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2f-05", o: "d2f", type: "mr", marks: 2, diff: 1,
      stem: "A recession is forecast for next year. Which TWO changes should a manufacturer of household goods make to its budget?",
      options: [
        "Budget for lower sales volumes",
        "Budget for faster payment by customers",
        "Budget for higher irrecoverable debts",
        "Budget for stronger demand for luxury items",
        "Budget for wage rates rising faster than usual"
      ],
      answer: [0, 2],
      wrong: { 1: "In a recession customers tend to pay more slowly.", 3: "Demand for luxury items usually falls in a recession.", 4: "With rising unemployment, wage pressure usually eases." },
      why: "In a recession demand falls and more customers struggle to pay, so sales volumes fall and irrecoverable debts rise.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2f-06", o: "d2f", type: "match", marks: 2, diff: 1,
      stem: "Does each sustainability item mainly affect budgeted costs or budgeted revenue?",
      rows: [
        "A tax charged on each tonne of carbon emitted",
        "Higher prices that customers will pay for recycled packaging",
        "Fees for disposing of waste at licensed sites",
        "Income from selling scrap material to recyclers"
      ],
      cols: ["Costs", "Revenue"],
      answer: [0, 1, 0, 1],
      why: "Carbon taxes and waste fees are costs of the firm's environmental impact. Premium prices and scrap sales bring in revenue.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2f-07", o: "d2f", type: "num", marks: 2, diff: 2,
      stem: "Ottley Foods will use 120,000 kg of plastic packaging next year. A government levy of $0.25 a kg will be charged on packaging that is not made from recycled material. 40% of Ottley's packaging will be recycled material. What should Ottley budget for the levy? Give your answer to the nearest $.",
      answer: { value: 18000, dp: 0, unit: "$" },
      steps: [
        "Packaging not recycled = 60% x 120,000 kg = 72,000 kg.",
        "Levy = 72,000 x $0.25 = $18,000."
      ],
      why: "The levy is charged only on the non-recycled share, so the budget applies it to 60% of the packaging.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2f-08", o: "d2f", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the economy and budgets true or false?",
      rows: [
        "If the home currency weakens, the cost of imported materials rises.",
        "High unemployment tends to push budgeted wage rates up faster.",
        "Rising interest rates increase the cost of an overdraft.",
        "Inflation affects only selling prices, not costs."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "A weaker currency buys less foreign currency, raising import costs, and higher rates raise finance costs. High unemployment eases wage pressure, and inflation raises costs too.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2f-09", o: "d2f", type: "mc", marks: 2, diff: 1,
      stem: "When unemployment is high, budgeted wage rates are likely to ________. Which words correctly complete this sentence?",
      options: [
        "rise faster than usual",
        "rise more slowly than usual",
        "be fixed by law at their current level",
        "fall in line with sales"
      ],
      answer: 1,
      wrong: { 0: "Wages rise fastest when labour is scarce, not plentiful.", 2: "Unemployment does not freeze wages by law.", 3: "Wage rates are not tied to the firm's own sales." },
      why: "With many people looking for work, staff are easier to find and keep, so pressure for higher pay eases.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2f-10", o: "d2f", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) Spending on energy-efficient equipment can reduce budgeted costs in later years. (2) Sustainability affects only the costs in a budget, never its revenue. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: customers may pay more for sustainable products. Statement 1 is correct.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: lower energy use cuts future costs." },
      why: "Sustainability spending can save costs later and can support higher prices or new revenue, so it affects both sides of the budget.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2f-11", o: "d2f", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT an economic factor that affects the costs and revenue in a budget?",
      options: [
        "The rate of inflation",
        "The level of interest rates",
        "The company's choice of depreciation method",
        "The exchange rate with suppliers' countries"
      ],
      answer: 2,
      wrong: { 0: "Inflation changes costs and prices.", 1: "Interest rates change finance costs and demand.", 3: "Exchange rates change the cost of imports and the value of export sales." },
      why: "The depreciation method is an internal accounting choice; the others come from the economy outside the business.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2f-12", o: "d2f", type: "mc", marks: 2, diff: 2,
      stem: "Bodmin Ltd sells most of its output abroad, priced in its customers' currency, and reports in $. The $ is expected to strengthen against that currency. What is the most likely effect on Bodmin's budget?",
      options: [
        "Revenue in $ rises, as each foreign sale is worth more $",
        "Imported material costs rise",
        "Revenue in $ falls, as sales convert to fewer $",
        "No effect, as prices are set in the customers' currency"
      ],
      answer: 2,
      wrong: { 0: "A stronger $ means each unit of foreign currency buys fewer $.", 1: "A stronger $ makes imports cheaper, not dearer.", 3: "Setting prices in the customers' currency is exactly what exposes the $ revenue to the rate." },
      why: "With prices fixed in foreign currency, a stronger $ means the same foreign revenue converts into fewer $.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2f-13", o: "d2f", type: "num", marks: 2, diff: 2,
      stem: "Caistor Ltd pays $15.00 an hour now. Wage rates will rise by 4% at the start of next year and by a further 4% at the start of the year after. What hourly rate should it budget for the year after next? Give your answer to two decimal places.",
      answer: { value: 16.22, dp: 2, unit: "$" },
      steps: [
        "Next year: $15.00 x 1.04 = $15.60.",
        "Year after: $15.60 x 1.04 = $16.224.",
        "To two decimal places: $16.22."
      ],
      why: "Rises compound: the second 4% applies to the already raised rate, so the total rise is 8.16%, not 8%.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2f-14", o: "d2f", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following sustainability measures could improve a budget in the long run?",
      options: [
        "Cutting waste so that less material is bought",
        "Ignoring a planned carbon tax until it is charged",
        "Selling a range of products made from recycled materials at a premium price",
        "Choosing the cheapest supplier whatever its environmental record",
        "Leaving out the cost of meeting new environmental regulations"
      ],
      answer: [0, 2],
      wrong: { 1: "Ignoring a known tax makes the budget unrealistic; it does not improve it.", 3: "This may cut costs now but does nothing for sustainability and risks future costs.", 4: "Leaving out a known cost understates the budget." },
      why: "Less waste lowers material costs, and customers who value sustainability may pay more, so both improve the budget over time.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2f-15", o: "d2f", type: "mc", marks: 2, diff: 2,
      stem: "Dunbar Ltd's directors expect strong growth in the economy next year, with rising incomes and low unemployment. Which budget assumption is most consistent with this?",
      options: [
        "Lower sales volumes and lower wage rates",
        "Lower sales volumes and higher wage rates",
        "Higher sales volumes and lower wage rates",
        "Higher sales volumes and higher wage rates"
      ],
      answer: 3,
      wrong: { 0: "This fits a recession, not a period of growth.", 1: "Rising incomes support higher, not lower, sales volumes.", 2: "Low unemployment makes staff scarcer, pushing wage rates up." },
      why: "Growth lifts demand, so sales volumes rise, while a tight labour market pushes up wage rates.",
      rev: ["solve", "fact"]
    },

    // Added 2026-11-22: calculations and spreadsheet-format data, as the exam sets them
    {
      id: "d2a-16", o: "d2a", type: "mc", marks: 2, diff: 2,
      stem: "Tarrant Ltd makes one product. Its limits for next year are shown below. What is Tarrant's principal budget factor, and how many units at most can it sell?",
      table: { caption: "Tarrant Ltd: limits for next year", head: ["Resource", "Available", "Needed per unit"], rows: [["Sales demand", "9,000 units", "-"], ["Material", "30,000 kg", "4 kg"], ["Labour", "50,000 hours", "2 hours"], ["Machine time", "20,000 hours", "2 hours"]] },
      options: ["Material, 7,500 units", "Sales demand, 9,000 units", "Machine time, 10,000 units", "Material, 30,000 units"],
      answer: 0,
      wrong: { 1: "Demand is not the tightest limit: material allows only 30,000 ÷ 4 = 7,500 units.", 2: "This picks the limit nearest to demand; the principal budget factor is the one allowing the fewest units.", 3: "This reads the kilograms available as units, without dividing by the 4 kg each unit needs." },
      why: "Units allowed: demand 9,000; material 30,000 ÷ 4 = 7,500; labour 50,000 ÷ 2 = 25,000; machine time 20,000 ÷ 2 = 10,000. Material allows the fewest, so it is the principal budget factor and sales are limited to 7,500 units.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-16", o: "d2b", type: "num", marks: 2, diff: 2,
      stem: "Gorran Ltd's budgeted sales are shown below. It holds finished goods at the end of each month equal to 15% of the next month's budgeted sales, and its inventory at the start of May follows this policy. How many units should Gorran produce in May? Give your answer to the nearest unit.",
      table: { caption: "Gorran Ltd: budgeted sales", head: ["Month", "Sales (units)"], rows: [["April", "6,000"], ["May", "7,500"], ["June", "8,000"]] },
      answer: { value: 7575, dp: 0, unit: "units" },
      steps: [
        "Closing inventory for May = 15% x June sales 8,000 = 1,200 units.",
        "Opening inventory for May = closing inventory for April = 15% x May sales 7,500 = 1,125 units.",
        "Production = sales + closing inventory - opening inventory = 7,500 + 1,200 - 1,125 = 7,575 units."
      ],
      why: "The production budget starts from sales and adjusts for finished goods inventory: add the inventory wanted at the end, deduct what is already held at the start.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-17", o: "d2b", type: "num", marks: 2, diff: 3,
      stem: "Breckon Ltd plans to produce 4,000 units next month. Each unit contains 3 kg of material, and 4% of the material put into production is lost as waste. It holds 2,000 kg of material now and wants 1,500 kg at the end of the month. Material costs $4 per kg. What is the budgeted cost of material purchases for the month? Give your answer to the nearest $.",
      answer: { value: 48000, dp: 0, unit: "$" },
      steps: [
        "Material in the finished units = 4,000 x 3 kg = 12,000 kg.",
        "Only 96% of material put in ends up in units, so usage = 12,000 ÷ 0.96 = 12,500 kg.",
        "Purchases = usage + closing inventory - opening inventory = 12,500 + 1,500 - 2,000 = 12,000 kg.",
        "Cost = 12,000 kg x $4 = $48,000."
      ],
      why: "Waste is a share of the input, so usage is the output need divided by (1 - 4%), not multiplied by 1.04. Purchases then adjust usage for the change in material inventory.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-18", o: "d2b", type: "num", marks: 2, diff: 2,
      stem: "Part of Quarrington Ltd's production budget spreadsheet is shown below. What value does cell C5 show? Give your answer to the nearest unit.",
      table: { caption: "Quarrington Ltd: production budget", head: ["Row", "A", "B", "C", "D"], rows: [["1", "", "January", "February", "March"], ["2", "Sales (units)", 6000, 7000, 8000], ["3", "Closing inventory (units)", "=C2*$B$7", "=D2*$B$7", ""], ["4", "Opening inventory (units)", 1200, "=B3", "=C3"], ["5", "Production (units)", "=B2+B3-B4", "=C2+C3-C4", ""], ["6", "", "", "", ""], ["7", "Closing inventory as % of next month's sales", "20%", "", ""]] },
      answer: { value: 7200, dp: 0, unit: "units" },
      steps: [
        "C2 = 7,000.",
        "C3 = D2 x B7 = 8,000 x 20% = 1,600.",
        "C4 = B3 = C2 x B7 = 7,000 x 20% = 1,400.",
        "C5 = C2 + C3 - C4 = 7,000 + 1,600 - 1,400 = 7,200."
      ],
      why: "February's production is its sales plus its closing inventory (20% of March sales) less its opening inventory, which the sheet takes from January's closing inventory in B3.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-19", o: "d2b", type: "mc", marks: 2, diff: 2,
      stem: "Selby Ltd's materials budget spreadsheet is shown below. Which formula should be entered in cell B6 to give the kilograms of material to buy in June?",
      table: { caption: "Selby Ltd: materials budget", head: ["Row", "A", "B"], rows: [["1", "Item", "June"], ["2", "Production (units)", 2500], ["3", "Material per unit (kg)", 4], ["4", "Closing material inventory (kg)", 1800], ["5", "Opening material inventory (kg)", 2200], ["6", "Material purchases (kg)", ""]] },
      options: ["=B2*B3-B4+B5", "=(B2+B4-B5)*B3", "=B2+B3+B4-B5", "=B2*B3+B4-B5"],
      answer: 3,
      wrong: { 0: "This reverses the inventory adjustment: closing inventory is added to usage and opening inventory deducted.", 1: "This treats the material inventories, already in kg, as units of product and multiplies them by kg per unit again.", 2: "This adds units and kg per unit; usage is production multiplied by the kg each unit needs." },
      why: "Purchases = usage (production x kg per unit) + closing material inventory - opening material inventory, so B6 holds =B2*B3+B4-B5, giving 10,000 + 1,800 - 2,200 = 9,600 kg.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-16", o: "d2c", type: "num", marks: 2, diff: 3,
      stem: "Of Penrose Ltd's credit sales, 30% are paid in the month of sale, with a 2% discount for prompt payment; 60% are paid in the following month; 8% in the month after that; and 2% are never paid. Using the sales below, what are Penrose's budgeted cash receipts in March? Give your answer to the nearest $.",
      table: { caption: "Penrose Ltd: budgeted credit sales", head: ["Month", "Credit sales ($)"], rows: [["January", "30,000"], ["February", "40,000"], ["March", "50,000"]] },
      answer: { value: 41100, dp: 0, unit: "$" },
      steps: [
        "From March sales: $50,000 x 30% x 98% = $14,700.",
        "From February sales: $40,000 x 60% = $24,000.",
        "From January sales: $30,000 x 8% = $2,400.",
        "March receipts = $14,700 + $24,000 + $2,400 = $41,100."
      ],
      why: "Each month's receipts gather the share of several months' sales paid then. The discount cuts the cash from prompt payers, and irrecoverable debts bring in no cash at all.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-17", o: "d2c", type: "num", marks: 2, diff: 2,
      stem: "Part of Ambleside Ltd's cash budget spreadsheet is shown below. What value does cell C8 show? Give your answer to the nearest $.",
      table: { caption: "Ambleside Ltd: cash budget ($)", head: ["Row", "A", "B", "C"], rows: [["1", "", "January", "February"], ["2", "Receipts", 42000, 38000], ["3", "Payments to suppliers", 18000, 21000], ["4", "Wages", 15000, 15000], ["5", "Overheads", 6500, 7200], ["6", "Net cash flow", "=B2-SUM(B3:B5)", "=C2-SUM(C3:C5)"], ["7", "Opening balance", 3000, "=B8"], ["8", "Closing balance", "=B7+B6", "=C7+C6"]] },
      answer: { value: 300, dp: 0, unit: "$" },
      steps: [
        "B6 = 42,000 - (18,000 + 15,000 + 6,500) = 2,500; B8 = 3,000 + 2,500 = 5,500.",
        "C6 = 38,000 - (21,000 + 15,000 + 7,200) = 38,000 - 43,200 = -5,200.",
        "C7 = B8 = 5,500.",
        "C8 = 5,500 + (-5,200) = 300."
      ],
      why: "February opens with January's closing balance (C7 =B8), and its net outflow of $5,200 leaves a closing balance of $300.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-18", o: "d2c", type: "mc", marks: 2, diff: 3,
      stem: "Wenlock Ltd receives 40% of each month's credit sales in the month of sale and 60% in the following month. A formula is to be entered in cell C4 and copied into D4, so that each shows the cash received from credit sales that month. Which formula should be entered in C4?",
      table: { caption: "Wenlock Ltd: receipts working", head: ["Row", "A", "B", "C", "D"], rows: [["1", "", "January", "February", "March"], ["2", "Credit sales ($)", 20000, 24000, 30000], ["3", "", "", "", ""], ["4", "Cash received ($)", "", "", ""], ["5", "", "", "", ""], ["6", "Received in the month of sale", "40%", "", ""], ["7", "Received the month after sale", "60%", "", ""]] },
      options: ["=C2*B6+B2*B7", "=C2*$B$6+B2*$B$7", "=B2*$B$6+C2*$B$7", "=C2*$B$6+C2*$B$7"],
      answer: 1,
      wrong: { 0: "The value in C4 would be right, but copied into D4 the relative references become C6 and C7, which are empty.", 2: "This applies 40% to last month's sales and 60% to this month's, the reverse of the terms.", 3: "This ignores the one-month delay, as if all of this month's sales were received now." },
      why: "This month's sales (C2) times 40% plus last month's (B2) times 60%, with the rates held by absolute references so they stay fixed when copied: C4 shows $21,600 and D4 $26,400.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-19", o: "d2c", type: "num", marks: 2, diff: 2,
      stem: "Halsey Ltd pays for 25% of its purchases in the month of purchase, taking a 2% discount, and for the rest in the following month. Using the purchases below, what are its budgeted payments to suppliers in March? Give your answer to the nearest $.",
      table: { caption: "Halsey Ltd: budgeted purchases", head: ["Month", "Purchases ($)"], rows: [["January", "20,000"], ["February", "24,000"], ["March", "18,000"]] },
      answer: { value: 22410, dp: 0, unit: "$" },
      steps: [
        "For March purchases: $18,000 x 25% x 98% = $4,410.",
        "For February purchases: $24,000 x 75% = $18,000.",
        "March payments = $4,410 + $18,000 = $22,410."
      ],
      why: "March pays a quarter of its own purchases less the 2% discount, and the remaining three quarters of February's purchases in full. January's purchases were settled by the end of February.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2d-16", o: "d2d", type: "num", marks: 2, diff: 2,
      stem: "Lydford Ltd's budget for next year includes the figures below. What is its budgeted profit for the year? Give your answer to the nearest $.",
      table: { caption: "Lydford Ltd: budget extracts", head: ["Item", "$"], rows: [["Sales", "400,000"], ["Opening inventory", "30,000"], ["Purchases", "250,000"], ["Closing inventory", "40,000"], ["Wages", "50,000"], ["Depreciation", "12,000"], ["Rent", "28,000"], ["Repayment of a bank loan", "20,000"]] },
      answer: { value: 70000, dp: 0, unit: "$" },
      steps: [
        "Cost of sales = 30,000 + 250,000 - 40,000 = $240,000.",
        "Gross profit = 400,000 - 240,000 = $160,000.",
        "Expenses = wages 50,000 + depreciation 12,000 + rent 28,000 = $90,000; the loan repayment is not an expense.",
        "Profit = 160,000 - 90,000 = $70,000."
      ],
      why: "The budgeted statement of profit or loss charges depreciation, although it is not cash, and leaves out the loan repayment, which reduces a liability and appears only in the cash budget.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2d-17", o: "d2d", type: "num", marks: 2, diff: 3,
      stem: "Morvah Ltd's budget for the year includes the figures below. What are its budgeted trade receivables at the end of the year? Give your answer to the nearest $.",
      table: { caption: "Morvah Ltd: budget extracts", head: ["Item", "$"], rows: [["Trade receivables at the start of the year", "36,000"], ["Credit sales", "420,000"], ["Cash sales", "25,000"], ["Cash received from credit customers", "401,000"], ["Irrecoverable debts written off", "3,000"]] },
      answer: { value: 52000, dp: 0, unit: "$" },
      steps: [
        "Closing receivables = opening + credit sales - cash received - debts written off.",
        "= 36,000 + 420,000 - 401,000 - 3,000 = $52,000.",
        "Cash sales are paid at once and never become receivables."
      ],
      why: "Receivables rise with credit sales and fall when customers pay or a debt is written off. Cash sales do not pass through receivables.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2d-18", o: "d2d", type: "num", marks: 2, diff: 1,
      stem: "Part of Treen Ltd's budgeted statement of profit or loss spreadsheet is shown below. What value does cell B6 show? Give your answer to the nearest $.",
      table: { caption: "Treen Ltd: budgeted profit", head: ["Row", "A", "B"], rows: [["1", "", "Budget ($)"], ["2", "Sales", 250000], ["3", "Cost of sales", "=B2*$B$8"], ["4", "Gross profit", "=B2-B3"], ["5", "Expenses", 62000], ["6", "Profit", "=B4-B5"], ["7", "", ""], ["8", "Cost of sales as % of sales", "60%"]] },
      answer: { value: 38000, dp: 0, unit: "$" },
      steps: [
        "B3 = 250,000 x 60% = 150,000.",
        "B4 = 250,000 - 150,000 = 100,000.",
        "B6 = 100,000 - 62,000 = 38,000."
      ],
      why: "Each formula takes the cells it names: cost of sales from the rate in B8, gross profit from sales less cost of sales, and profit from gross profit less expenses.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2e-16", o: "d2e", type: "num", marks: 2, diff: 2,
      stem: "Kenwyn Ltd's budget is to sell 10,000 units at $20 each. Variable cost is $12 a unit and fixed costs are $50,000. In a what-if test, the price is cut by 5% and sales volume rises by 10%, with costs per unit and fixed costs unchanged. What is the budgeted profit in this test? Give your answer to the nearest $.",
      answer: { value: 27000, dp: 0, unit: "$" },
      steps: [
        "New price = $20 x 95% = $19; contribution per unit = $19 - $12 = $7.",
        "New volume = 10,000 x 110% = 11,000 units.",
        "Contribution = 11,000 x $7 = $77,000.",
        "Profit = $77,000 - $50,000 = $27,000 (the original budget was $30,000)."
      ],
      why: "A what-if test changes the inputs and works the budget through again. The price cut takes 5% off revenue per unit but nothing off variable cost, so contribution per unit falls from $8 to $7.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2e-17", o: "d2e", type: "num", marks: 2, diff: 2,
      stem: "Elstow Ltd's budget spreadsheet is shown below. For a what-if test, the manager changes cell B2 to 12,000 and cell B3 to 16. What value does cell B6 then show? Give your answer to the nearest $.",
      table: { caption: "Elstow Ltd: budget model", head: ["Row", "A", "B"], rows: [["1", "Selling price per unit ($)", 25], ["2", "Sales volume (units)", 10000], ["3", "Variable cost per unit ($)", 15], ["4", "Fixed costs ($)", 80000], ["5", "", ""], ["6", "Budgeted profit ($)", "=(B1-B3)*B2-B4"]] },
      answer: { value: 28000, dp: 0, unit: "$" },
      steps: [
        "After the change: B1 = 25, B2 = 12,000, B3 = 16, B4 = 80,000.",
        "B6 = (25 - 16) x 12,000 - 80,000.",
        "= 108,000 - 80,000 = 28,000."
      ],
      why: "A what-if test changes only the input cells; the formula in B6 then works out profit from the new inputs. The budget before the change showed $20,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2e-18", o: "d2e", type: "num", marks: 2, diff: 3,
      stem: "Carnmore Ltd has prepared three scenarios for next year, shown below. Fixed costs of $40,000 are committed and will be paid whichever scenario happens. In the high scenario only, an extra shift will add a further $15,000 of fixed costs. What is the expected budgeted profit? Give your answer to the nearest $.",
      table: { caption: "Carnmore Ltd: scenarios", head: ["Scenario", "Probability", "Contribution ($)"], rows: [["High", "0.3", "120,000"], ["Central", "0.5", "90,000"], ["Low", "0.2", "50,000"]] },
      answer: { value: 46500, dp: 0, unit: "$" },
      steps: [
        "Expected contribution = 0.3 x 120,000 + 0.5 x 90,000 + 0.2 x 50,000 = 36,000 + 45,000 + 10,000 = $91,000.",
        "Committed fixed costs arise in every scenario: deduct them in full, $40,000.",
        "The extra shift arises only in the high scenario: 0.3 x $15,000 = $4,500.",
        "Expected profit = 91,000 - 40,000 - 4,500 = $46,500."
      ],
      why: "A cost paid whichever scenario happens is deducted in full, not weighted by a probability; a cost that arises in one scenario only is weighted by that scenario's probability.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: [
    {
      id: "mtq-d2-01", area: "d", o: ["d2a", "d2b"],
      scenario: "Thornbury Ltd makes one product, the Kestrel, and can make more than it can sell. Its sales budget for the first three quarters of next year is shown below. Finished goods inventory at the end of each quarter is to equal 20% of the next quarter's budgeted sales; at the start of quarter 1 it will be 1,500 units. Each Kestrel uses 3 kg of material costing $4 a kg. Raw material inventory at the end of each quarter is to equal 25% of the next quarter's usage; at the start of quarter 1 it will be 6,000 kg. Each Kestrel needs 2 hours of productive labour. Idle time is 20% of hours paid, and the wage rate is $15 an hour.",
      table: { caption: "Thornbury Ltd: sales budget", head: ["Quarter", "Units"], rows: [["1", "8,000"], ["2", "10,000"], ["3", "9,000"]] },
      items: [
        {
          id: "mtq-d2-01-1", type: "num", marks: 2, diff: 1,
          stem: "What is the production budget for quarter 1? Give your answer in units.",
          answer: { value: 8500, dp: 0, unit: "units" },
          steps: [
            "Closing inventory = 20% x 10,000 (quarter 2 sales) = 2,000 units.",
            "Production = 8,000 + 2,000 - 1,500 = 8,500 units."
          ],
          why: "Production = sales + closing - opening finished goods inventory, with closing inventory set by the next quarter's sales.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d2-01-2", type: "num", marks: 2, diff: 2,
          stem: "What is the materials usage budget for quarter 2? Give your answer in kg.",
          answer: { value: 29400, dp: 0, unit: "kg" },
          steps: [
            "Opening inventory for quarter 2 = closing inventory for quarter 1 = 2,000 units.",
            "Closing inventory for quarter 2 = 20% x 9,000 = 1,800 units.",
            "Production in quarter 2 = 10,000 + 1,800 - 2,000 = 9,800 units.",
            "Usage = 9,800 x 3 kg = 29,400 kg."
          ],
          why: "Usage follows production, not sales. Quarter 2 production is lower than its sales because finished goods inventory falls.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d2-01-3", type: "mc", marks: 2, diff: 3,
          stem: "What is the materials purchases budget for quarter 1 in $?",
          options: ["$102,000", "$96,600", "$107,400", "$101,400"],
          answer: 2,
          wrong: { 0: "This prices quarter 1 usage (25,500 kg), ignoring the change in raw material inventory.", 1: "This deducts closing inventory and adds opening inventory, the wrong way round.", 3: "This bases usage on sales of 8,000 units instead of production of 8,500 units." },
          why: "Usage = 8,500 x 3 = 25,500 kg; closing inventory = 25% x 29,400 = 7,350 kg. Purchases = 25,500 + 7,350 - 6,000 = 26,850 kg x $4 = $107,400.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d2-01-4", type: "num", marks: 2, diff: 2,
          stem: "What is the labour cost budget for quarter 1? Give your answer to the nearest $.",
          answer: { value: 318750, dp: 0, unit: "$" },
          steps: [
            "Productive hours = 8,500 x 2 = 17,000 hours.",
            "Hours paid = 17,000 ÷ (1 - 0.20) = 21,250 hours.",
            "Labour cost = 21,250 x $15 = $318,750."
          ],
          why: "Idle time is a share of hours paid, so productive hours are divided by 0.80. Multiplying by 1.20 would give $306,000.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d2-01-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Thornbury's budgets true or false?",
          rows: [
            "Sales demand is Thornbury's principal budget factor.",
            "The raw material inventory policy changes the production budget.",
            "If idle time fell to 10% of hours paid, the labour cost budget would fall.",
            "Production in quarter 2 exceeds sales in quarter 2."
          ],
          cols: ["True", "False"],
          answer: [0, 1, 0, 1],
          why: "Thornbury can make more than it sells, so demand is the limit. Raw material inventory affects purchases only. Less idle time means fewer hours paid. Quarter 2 production (9,800) is below sales (10,000) as inventory falls.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    },
    {
      id: "mtq-d2-02", area: "d", o: ["d2c", "d2e"],
      scenario: "Hollin Ltd is preparing its cash budget for April. 10% of sales are for cash. Credit customers pay 60% of sales in the month after sale and 28% two months after sale; 2% of sales are never received. Purchases are paid one month after purchase. Wages of $12,000 a month are paid in the month. Overheads are $15,000 a month, including depreciation of $3,000, and are paid in the month. A new machine costing $25,000 will be paid for in April. The bank balance on 1 April is expected to be $4,000.",
      table: { caption: "Hollin Ltd: budget", head: ["Month", "Sales ($)", "Purchases ($)"], rows: [["January", "60,000", "28,000"], ["February", "70,000", "30,000"], ["March", "80,000", "34,000"], ["April", "90,000", "36,000"]] },
      items: [
        {
          id: "mtq-d2-02-1", type: "num", marks: 2, diff: 2,
          stem: "What are the budgeted receipts from sales in April? Give your answer to the nearest $.",
          answer: { value: 76600, dp: 0, unit: "$" },
          steps: [
            "Cash sales in April: 10% x $90,000 = $9,000.",
            "From March sales: 60% x $80,000 = $48,000.",
            "From February sales: 28% x $70,000 = $19,600.",
            "April receipts = $9,000 + $48,000 + $19,600 = $76,600."
          ],
          why: "Receipts combine cash sales of the month with credit sales of earlier months, by the collection pattern; irrecoverable debts are never received.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d2-02-2", type: "num", marks: 2, diff: 2,
          stem: "What are the budgeted payments in April? Give your answer to the nearest $.",
          answer: { value: 83000, dp: 0, unit: "$" },
          steps: [
            "Suppliers: March purchases paid in April = $34,000.",
            "Wages = $12,000.",
            "Overheads paid = $15,000 - $3,000 depreciation = $12,000.",
            "Machine = $25,000.",
            "Total payments = $34,000 + $12,000 + $12,000 + $25,000 = $83,000."
          ],
          why: "Payments include the capital purchase but leave out depreciation, and suppliers are paid for the previous month's purchases.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d2-02-3", type: "mc", marks: 2, diff: 2,
          stem: "What is Hollin's budgeted bank position at the end of April?",
          options: ["Overdrawn by $5,400", "Overdrawn by $2,400", "Overdrawn by $6,400", "In funds by $22,600"],
          answer: 1,
          wrong: { 0: "This treats the $3,000 of depreciation as a payment.", 2: "This is April's net cash flow, leaving out the opening balance.", 3: "This leaves out the payment for the new machine." },
          why: "Closing balance = $4,000 + $76,600 - $83,000 = -$2,400, an overdraft of $2,400.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d2-02-4", type: "mr", marks: 2, diff: 1,
          stem: "Which TWO of the following items in Hollin's budget are correctly left out of the cash budget?",
          options: [
            "The $3,000 of depreciation in overheads",
            "The $25,000 paid for the new machine",
            "The 2% of sales that are never received",
            "Purchases made in March",
            "Cash sales made in April"
          ],
          answer: [0, 2],
          wrong: { 1: "The machine is paid for in April, so it is a payment.", 3: "March purchases are paid in April, so they are a payment.", 4: "Cash sales are received in the month of sale." },
          why: "Depreciation moves no cash, and irrecoverable debts are never received, so neither is a cash flow.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d2-02-5", type: "match", marks: 2, diff: 2,
          stem: "Hollin's directors test their cash budget with what-if questions. Would each change, with everything else as budgeted, increase or decrease the bank balance at the end of April?",
          rows: [
            "The machine is paid for in May instead of April",
            "The customers due to pay for March sales in April pay in May instead",
            "March purchases are paid for in May instead of April",
            "Depreciation is charged at a higher rate"
          ],
          cols: ["Increase", "Decrease", "No effect"],
          answer: [0, 1, 0, 2],
          why: "Delaying the machine or supplier payment keeps cash in the bank at the end of April. Slower collection of March sales moves receipts out of April. Depreciation is not a cash flow.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ]
};
