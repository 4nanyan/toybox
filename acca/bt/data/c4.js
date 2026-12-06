// ACCA BT part C4: Financial information. Original content (see acca/tools/FORMAT.md).
(window.ACCA_BT_DATA = window.ACCA_BT_DATA || {}).c4 = {
  lessons: {
    c4a: {
      cap: "Reports and readers",
      tldr: "Each main statement answers a different question for its readers: profit, position, cash, and wider value and impact.",
      icon: "book",
      points: [
        { h: "Why statements exist", t: "Financial statements give **outside users** information to make **economic decisions** (buy, lend, supply, invest) and show how well management has looked after the resources entrusted to it (**stewardship**).", e: "A woman thinks of buying shares in a shoe company. A bank thinks of lending it money. A supplier wonders whether to sell to it on credit. None of them works inside, so they rely on its **financial statements**, the yearly reports of profit, position and cash. These help them make **economic decisions**: buy, lend, supply or invest.\nThe reports also show how well the managers have looked after the money and property that the owners trusted them with. This duty of care is called **stewardship**." },
        { h: "Statement of profit or loss", t: "Shows **performance over a period**: **revenue** less **expenses** gives **profit or loss**. Investors use it to judge profitability, growth and the scope for dividends; tax authorities start from it.", e: "A bookshop sold books for $200,000 in the year. That is its **revenue**, the income from sales. Its rent, wages and stock cost $170,000. These are **expenses**. Revenue less expenses gives a **profit** of $30,000; if expenses were bigger, it would be a **loss**.\nThe **statement of profit or loss** shows this **performance over a period**, usually a year. Investors use it to see whether the business is profitable and growing, and whether it can pay **dividends** (shares of profit to owners). Tax authorities start from it to work out tax." },
        { h: "Statement of financial position", t: "A snapshot **at one date**: **assets**, **liabilities** and **equity**. Lenders and suppliers use it to judge **liquidity** (short-term debts covered?) and **solvency** (can debts be met in the long run?).", e: "On 31 December a café owns an oven, furniture, stock and cash worth $80,000: its **assets**. It owes a bank loan and supplier bills of $50,000: its **liabilities**. The rest, $30,000, belongs to the owners: **equity**.\nThe **statement of financial position** is a snapshot of this **at one date**. A bank or supplier reads it to judge **liquidity**: can the café pay the bills due soon? And **solvency**: can it pay all its debts, including loans, in the long run?" },
        { h: "Statement of cash flows", t: "Shows **cash in and out over a period**, grouped into **operating**, **investing** and **financing** activities. It reveals whether the business generates cash, because **profit is not cash**.", e: "The **statement of cash flows** shows all cash in and out during the year, in three groups. **Operating**: cash from daily trade, such as money from customers and wages paid. **Investing**: buying or selling long-term assets, such as a delivery van. **Financing**: money from or to owners and lenders, such as a new loan or a loan repaid.\nWhy is it needed? Because **profit is not cash**. A business can show a profit and still have an empty bank account. This statement shows whether the business really produces cash." },
        { h: "Profit is not cash", t: "Profit counts sales when made and costs when incurred; cash moves when paid. A profitable firm can run short of cash (slow-paying customers, buying equipment); depreciation lowers profit but **uses no cash**.", e: "A furniture shop sells a sofa for $1,000 in December, but the customer pays in February. December's profit includes the sale, yet no cash has arrived. Profit counts sales when made and costs when **incurred** (owed); cash moves only when paid.\nSo a profitable firm can run short of cash: customers pay slowly, or it spends $20,000 on new equipment.\n**Depreciation**, spreading a machine's cost over its useful life, works the other way. It lowers profit each year but **uses no cash**: the cash was paid when the machine was bought." },
        { h: "Sustainability reports", t: "Report **environmental, social and governance** performance: emissions, waste, water, staff safety, community impact. Read by **investors**, **employees**, **customers**, **pressure groups** and the **community**, beyond numbers in money.", e: "A clothing company might publish a report beyond its money figures. It says how much pollution it produced (**emissions**), how much waste and water it used, how safe its workers are, and how it affects nearby towns. This is a **sustainability report**, covering **environmental, social and governance** performance: nature, people, and how the company is run.\nIts readers go beyond shareholders: **investors**, **employees**, **customers**, **pressure groups** (groups campaigning on a cause, such as clean rivers) and the local **community**." },
        { h: "Integrated reports", t: "Explain how strategy, governance, performance and prospects **create value over the short, medium and long term**, using six **capitals**: financial, manufactured, intellectual, human, social and relationship, and natural. Aimed mainly at **providers of financial capital**.", e: "An **integrated report** tells one joined-up story: the company's plan (**strategy**), how it is run (**governance**), its results and its future, and how all this **creates value** over the short, medium and long term.\nIt describes six kinds of resource, called **capitals**: money (**financial**); buildings and machines (**manufactured**); know-how and brands (**intellectual**); staff skills (**human**); trust with customers and communities (**social and relationship**); and land, water and air (**natural**).\nIt is written mainly for **providers of financial capital**: shareholders and lenders." },
        { h: "Limits to remember", t: "Published statements are mostly **historical**, summarised and prepared once a year or half-year. They need reading together: no single statement gives the whole picture.", e: "Published accounts have limits. They are mostly **historical**: they describe last year, while a lender cares about next year. They are **summarised**: a whole year of thousands of sales becomes one line. And they come only once a year or every half-year, so they can be months old when read.\nEach statement also shows only one side. A company may show a big profit but little cash, or many assets but large debts. So the statements need to be read together: no single statement gives the whole picture." }
      ],
      visual: {
        kind: "compare", title: "What each report answers",
        cols: ["Question it answers", "Main readers"],
        rows: [
          { h: "Profit or loss", cells: ["How well did we perform this period?", "Investors, tax authorities, employees"] },
          { h: "Financial position", cells: ["What do we own and owe today?", "Lenders, suppliers, investors"] },
          { h: "Cash flows", cells: ["Where did cash come from and go?", "Lenders, investors, management"] },
          { h: "Sustainability report", cells: ["What is our environmental and social impact?", "Investors, staff, community, pressure groups"] },
          { h: "Integrated report", cells: ["How do we create value over time?", "Mainly providers of financial capital"] }
        ]
      },
      terms: [
        { t: "Statement of profit or loss", d: "The statement showing revenue, expenses and the resulting profit or loss for a period." },
        { t: "Statement of financial position", d: "The statement listing assets, liabilities and equity at a particular date." },
        { t: "Statement of cash flows", d: "The statement showing cash received and paid in a period, split into operating, investing and financing activities." },
        { t: "Liquidity", d: "The ability to meet debts as they fall due in the short term." },
        { t: "Solvency", d: "The ability to meet all debts in the longer term, because assets exceed liabilities." },
        { t: "Stewardship", d: "Management's accountability to owners for the resources entrusted to it." },
        { t: "Integrated report", d: "A concise report on how an organisation's strategy, governance and performance create value over time from several capitals." },
        { t: "Sustainability report", d: "A report on an organisation's environmental, social and governance performance and impacts." }
      ],
      example: {
        scenario: "Brackwater Tiles plc published its annual report. Its profit rose by 20%, but its cash balance fell sharply. A bank is considering a new loan, and a local river trust is worried about factory waste.",
        steps: [
          "Statement of profit or loss: shareholders see profit grew by 20%.",
          "Statement of cash flows: the fall in cash came from buying a new kiln (investing) and slow-paying customers (operating).",
          "Statement of financial position: the bank checks loans already owed against assets, to judge solvency and liquidity.",
          "Sustainability report: the river trust looks for figures on waste water and pollution incidents.",
          "Integrated report: investors see how the new kiln, staff skills and natural resources fit the long-term strategy."
        ],
        answer: "Each reader turns to the report that answers its own question; together they give a fuller picture than profit alone."
      },
      traps: [
        { wrong: "Profit and cash are the same.", right: "Profit follows when sales and costs arise; cash follows when money moves. They often differ." },
        { wrong: "The statement of financial position covers a year.", right: "It is a snapshot at one date; profit or loss and cash flows cover a period." },
        { wrong: "Only shareholders use financial statements.", right: "Lenders, suppliers, employees, customers, government and the public use them too." },
        { wrong: "Depreciation uses cash.", right: "It spreads an asset's cost over its life and reduces profit, but no cash leaves." },
        { wrong: "An integrated report is just the financial statements stapled together.", right: "It explains value creation over time from six capitals, not only financial capital." }
      ],
      check: {
        q: "A supplier wants to see what a customer owed to its creditors at the year end. Which statement shows this?",
        options: ["Statement of profit or loss", "Statement of financial position", "Statement of cash flows"],
        answer: 1,
        why: "Amounts owed are liabilities, which are listed in the statement of financial position at the reporting date."
      }
    },
    c4b: {
      cap: "Plan, compare, act",
      tldr: "Cost schedules build up costs, budgets set the plan, and variance reports compare actual with plan so managers can act.",
      icon: "target",
      points: [
        { h: "Cost schedules", t: "A **cost schedule** builds up the cost of a product, job or service: **direct materials**, **direct labour** and **direct expenses** (together **prime cost**), then a share of **overheads**. Used for **pricing**, **valuing inventory** and **controlling costs**.", e: "A carpenter wants to know what one bookcase costs. He lists it in a **cost schedule**: wood $50 (**direct materials**), 4 hours at $15, which is $60 (**direct labour**), and a $5 design fee per bookcase (**direct expenses**). Together they make the **prime cost**: $115. Then he adds a share of **overheads**, shared costs such as workshop rent, say $25. Total: $140.\nHe uses this to set a price (**pricing**), to put a value on unsold bookcases (**valuing inventory**) and to keep costs in check (**controlling costs**)." },
        { h: "What a budget is", t: "A **budget** is a plan for a future period, expressed in **numbers** (usually money). Departmental budgets feed a **master budget**; the **principal budget factor**, often sales demand, limits activity and is budgeted first.", e: "A family writes: next year, income $40,000, rent $12,000, food $6,000. That is a **budget**: a plan for a future period, in **numbers**, usually money.\nIn a firm, each department writes its own budget: sales, production, wages. They all feed into one overall plan, the **master budget**.\nOne factor usually limits everything. For a toy shop it is often how many toys customers will buy: no point making more. This limit is the **principal budget factor**, and it is budgeted first." },
        { h: "Budgets for planning", t: "Before the period: **plan** what to achieve, **coordinate** departments, **communicate** targets, **authorise** spending and give managers **responsibility** for a budget.", e: "Before the year starts, budgets help in five ways. A school canteen's budget makes the manager **plan** what to achieve, such as 500 meals a day. It **coordinates** departments, so the kitchen buys enough food for the meals the cashiers expect to sell. It **communicates** targets to staff. It **authorises** spending: the cook may spend up to $3,000 a month on food. And it gives each manager **responsibility** for a part of the budget, so it is clear who answers for what." },
        { h: "Budgets for control", t: "During and after the period: compare **actual results with the budget**, find differences, and act. Targets can also **motivate**, if they are fair and accepted.", e: "During and after the year the budget is used for **control**. A shop's budget said wages $4,000 a month; in fact they were $4,500. Managers compare **actual results with the budget**, find the $500 difference, discover the cause, such as staff off sick and covered by overtime, and act.\nTargets can also **motivate**: they give staff something to aim for. But only if staff think the targets are fair and have accepted them. An impossible target makes people give up." },
        { h: "Variances", t: "A **variance** is the difference between actual and budget. **Favourable**: costs below budget or revenue above it. **Adverse**: costs above budget or revenue below it.", e: "A **variance** is the difference between actual and budget.\nA café budgeted $2,000 for milk and spent $1,800: costs below budget, a **favourable** variance of $200. It budgeted sales of $10,000 and sold $11,000: revenue above budget, also **favourable**, $1,000. If it had spent $2,300 on milk, costs above budget, that would be an **adverse** variance of $300. If sales had been only $9,000, revenue below budget, also **adverse**, $1,000.\nFavourable is better than plan; adverse is worse." },
        { h: "Variance reports", t: "Show budget, actual and variance for each item, so managers can **manage by exception**: spend time on the significant differences, not on every line. This is **feedback control**.", e: "A **variance report** lists each item with three columns: budget, actual and the variance. A hotel's report may have 50 lines. Most differences are tiny, say $20 on paper towels. One is big: laundry costs $3,000 over budget.\nThe manager spends her time on the big one, not on every line. This is **management by exception**: attend to the significant differences only.\nComparing results with the plan and then acting to correct them is **feedback control**." },
        { h: "Which to investigate", t: "Look into variances that are **large**, **adverse for several periods**, **controllable** by a manager, and worth more than the **cost of investigating**. A **flexed budget** (adjusted to actual output) gives fairer comparisons.", e: "Not every variance deserves a look. Investigate one when it is **large**; when it has been **adverse** (worse than plan) for several months in a row; when it is **controllable**, meaning a manager can actually change it; and when the possible saving is worth more than the **cost of investigating**. Spending $500 to explain a $50 variance makes no sense.\nA **flexed budget**, the budget redone for the actual output, gives a fairer comparison. If a bakery made 20% more bread, it should be allowed 20% more flour." },
        { h: "Favourable is not always good", t: "Variances can be **linked**: cheap material (favourable price) may cause extra waste (adverse usage). A favourable variance may also mean the budget was too easy or quality fell.", e: "A furniture maker buys cheaper wood and saves $1,000: a favourable **price** variance. But the cheap wood splits, so more is wasted, costing $1,500 extra: an adverse **usage** variance. The two are **linked**, and overall the choice lost money.\nA favourable variance may also mean the budget was too easy to beat, or that quality fell: a cleaner who skips half the rooms saves time, but the hotel suffers.\nSo a favourable variance is not always good news." }
      ],
      visual: {
        kind: "cycle", title: "Budgetary control",
        steps: [
          { h: "Set the budget", t: "Plan targets and costs for the period" },
          { h: "Record actual", t: "Capture what really happened" },
          { h: "Compare", t: "Variance report: actual against budget" },
          { h: "Investigate", t: "Significant, controllable or recurring variances" },
          { h: "Act", t: "Correct operations or revise future plans" }
        ]
      },
      terms: [
        { t: "Cost schedule", d: "A statement building up the cost of a product, job or service from its elements of cost." },
        { t: "Prime cost", d: "The total of direct materials, direct labour and direct expenses." },
        { t: "Budget", d: "A quantified plan for a future period, used to plan and control activities." },
        { t: "Principal budget factor", d: "The factor that limits the organisation's activity, such as sales demand, and so is budgeted for first." },
        { t: "Variance", d: "The difference between an actual result and the budgeted or standard result." },
        { t: "Favourable variance", d: "A variance that increases profit: cost below budget or revenue above budget." },
        { t: "Adverse variance", d: "A variance that reduces profit: cost above budget or revenue below budget." },
        { t: "Flexed budget", d: "A budget adjusted to the actual level of activity, so it can be compared fairly with actual results." },
        { t: "Management by exception", d: "Concentrating management attention on significant differences from plan." }
      ],
      example: {
        scenario: "Pell Garden Furniture budgets to make 500 benches in March, with materials of $20 per bench. It actually makes 600 benches, and materials cost $11,400.",
        steps: [
          "Fixed budget for materials: 500 × $20 = $10,000. Against $11,400 this looks $1,400 adverse.",
          "But output was higher, so flex the budget: 600 × $20 = $12,000.",
          "Compare: $12,000 flexed against $11,400 actual gives $600 favourable.",
          "Ask why: a better price from the supplier, or less waste? Check quality has not fallen."
        ],
        answer: "Flexing shows materials were controlled well; the fixed budget comparison would have blamed the production manager unfairly."
      },
      traps: [
        { wrong: "Favourable means no action needed.", right: "It may hide lower quality, linked adverse variances or a budget set too easily." },
        { wrong: "Investigate every variance.", right: "Manage by exception: look at significant, recurring and controllable ones worth the cost." },
        { wrong: "Adverse revenue means revenue above budget.", right: "Adverse revenue means revenue below budget; adverse cost means cost above budget." },
        { wrong: "Budgets are only for planning.", right: "They are used for both planning and control." },
        { wrong: "Compare actual with the original budget whatever the output.", right: "When activity differs, compare with a flexed budget." }
      ],
      check: {
        q: "Rent was budgeted at $3,000 for the month and $3,000 was paid. What is the rent variance?",
        options: ["Adverse", "Favourable", "Nil"],
        answer: 2,
        why: "Actual equals budget, so there is no variance."
      }
    }
  },

  questions: [
    // c4a: what the main financial statements and wider reports are used for
    {
      id: "c4a-01", o: "c4a", type: "mc", marks: 1, diff: 1,
      stem: "The statement of ________ lists an entity's assets, liabilities and equity at a particular date.\nWhich words correctly complete this sentence?",
      options: ["financial position", "profit or loss", "cash flows"],
      answer: 0,
      wrong: { 1: "The statement of profit or loss reports revenue and expenses over a period.", 2: "The statement of cash flows reports cash received and paid over a period." },
      why: "The statement of financial position is a snapshot at the reporting date of what the entity owns (assets), owes (liabilities) and the owners' interest (equity).",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-02", o: "c4a", type: "mc", marks: 1, diff: 1,
      stem: "Revenue and expenses for a period, and the profit that results, are reported in the statement of ________.\nWhich words correctly complete this sentence?",
      options: ["financial position", "cash flows", "profit or loss"],
      answer: 2,
      wrong: { 0: "The statement of financial position lists assets, liabilities and equity at one date.", 1: "The statement of cash flows shows movements of cash, not revenue and expenses." },
      why: "The statement of profit or loss measures performance over a period: revenue less expenses gives the profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-03", o: "c4a", type: "mc", marks: 1, diff: 1,
      stem: "Which statement shows most directly whether a company's operations generated cash during the year?",
      options: ["Statement of profit or loss", "Statement of financial position", "Statement of cash flows"],
      answer: 2,
      wrong: { 0: "Profit is not cash: it counts sales and costs when they arise, not when money is paid.", 1: "It shows the cash balance at one date, not the cash generated during the year." },
      why: "The statement of cash flows reports cash in and out over the period, and its operating section shows the cash the business's trading generated.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-04", o: "c4a", type: "mc", marks: 2, diff: 2,
      stem: "Nadia Okoro holds shares in Fenmoor Engineering plc. She wants to know whether the company earned more this year than last year, after all its costs, to judge whether dividends can keep rising. Which statement should she look at first?",
      options: ["Statement of profit or loss", "Statement of financial position", "Statement of cash flows", "Sustainability report"],
      answer: 0,
      wrong: { 1: "It shows assets and liabilities at one date, not the profit earned during the year.", 2: "It shows cash movements, which differ from profit earned after all costs.", 3: "It covers environmental and social performance, not profit for the year." },
      why: "Profit after all costs for a period is reported in the statement of profit or loss, and comparing it with the prior year shows growth in the earnings from which dividends are paid.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-05", o: "c4a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the main financial statements true or false?",
      rows: [
        "The statement of financial position shows performance over a period",
        "The statement of cash flows groups cash into operating, investing and financing activities",
        "A company can report a profit and still run short of cash",
        "The statement of profit or loss lists the company's assets and liabilities"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "The statement of financial position is a snapshot at one date; performance over a period is in the statement of profit or loss, which does not list assets and liabilities. Cash flows fall into three activities, and profit differs from cash.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-06", o: "c4a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are main purposes of published financial statements?",
      options: [
        "To set spending limits for each department next year",
        "To help users make economic decisions about the entity",
        "To record every transaction the entity made in the year",
        "To show how management has looked after the owners' resources",
        "To guarantee that the entity will survive the next year"
      ],
      answer: [1, 3],
      wrong: { 0: "Setting spending limits is the job of internal budgets, not published statements.", 2: "Statements summarise transactions; the detailed records are kept in the accounting system.", 4: "Statements report the past and give no guarantee about the future." },
      why: "Financial statements give investors, lenders and others information for decisions such as buying shares or lending, and they show management's stewardship of the resources entrusted to it.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-07", o: "c4a", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following best describes an integrated report?",
      options: [
        "A report combining profit and cash flows in one statement",
        "A report on how the organisation creates value over time",
        "A report covering only the organisation's environmental impact"
      ],
      answer: 1,
      wrong: { 0: "An integrated report is not a merged financial statement; it covers far more than financial capital.", 2: "Environmental impact is one part (natural capital), but the report covers all six capitals." },
      why: "Integrated reporting explains how an organisation's strategy, governance, performance and prospects create value over the short, medium and long term, drawing on several capitals.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-08", o: "c4a", type: "mr", marks: 1, diff: 2,
      stem: "Which TWO of the following are capitals in the integrated reporting framework?",
      options: ["Human capital", "Working capital", "Natural capital"],
      answer: [0, 2],
      wrong: { 1: "Working capital (current assets less current liabilities) is an accounting measure, not one of the six capitals." },
      why: "The six capitals are financial, manufactured, intellectual, human, social and relationship, and natural. Human capital is people's skills and experience; natural capital is the environmental resources used.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-09", o: "c4a", type: "match", marks: 2, diff: 1,
      stem: "Match each user of a company's reports to the information it is most likely to want.",
      rows: ["Employees", "A bank considering a loan", "An environmental pressure group", "The tax authority"],
      cols: ["Ability to pay interest and repay", "Job security and pay prospects", "Taxable profit", "Pollution and emissions"],
      answer: [1, 0, 3, 2],
      why: "Employees look for stability and the ability to pay wages; a lender for the ability to service and repay debt; a pressure group for the environmental impact on its cause; the tax authority for the profit on which tax is assessed.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-10", o: "c4a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct?\n(1) A sustainability report covers social and environmental performance as well as economic matters.\n(2) Sustainability reports are intended only for the company's shareholders.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: employees, customers, communities and pressure groups read sustainability reports too, and statement 1 is correct.", 2: "Statement 2 is wrong: the readers go well beyond shareholders.", 3: "Statement 1 is correct: sustainability reports cover environmental and social matters." },
      why: "Sustainability reports set out environmental, social and governance performance for a wide range of stakeholders, not only shareholders.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-11", o: "c4a", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is NOT shown in the statement of financial position?",
      options: ["Inventory held at the year end", "Loans owed at the year end", "Revenue for the year"],
      answer: 2,
      wrong: { 0: "Inventory is a current asset, listed in the statement of financial position.", 1: "Loans are liabilities, listed in the statement of financial position." },
      why: "Revenue is earned over a period and appears in the statement of profit or loss; the statement of financial position shows assets, liabilities and equity at one date.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-12", o: "c4a", type: "mc", marks: 2, diff: 3,
      stem: "Halden Packaging Ltd made a profit of $200,000 this year, yet its bank balance fell. The finance director, Mara Quist, says this can happen. Which of the following could explain it?",
      options: [
        "It charged depreciation, which took cash out of the bank",
        "Its customers paid their invoices sooner than last year",
        "It paid cash for machinery that is depreciated over years",
        "Its profit is measured after deducting the dividends it paid"
      ],
      answer: 2,
      wrong: { 0: "Depreciation reduces profit but uses no cash.", 1: "Faster payment by customers would raise the bank balance, not lower it.", 3: "Dividends are paid out of profit; they are not deducted as an expense in arriving at profit." },
      why: "Buying machinery is an investing cash outflow paid at once, while its cost reaches profit only gradually through depreciation. Profit and cash therefore differ, which the statement of cash flows reveals.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-13", o: "c4a", type: "mc", marks: 1, diff: 1,
      stem: "Published financial statements are mainly ________: they report what has already happened.\nWhich word correctly completes this sentence?",
      options: ["forecast", "historical", "prospective"],
      answer: 1,
      wrong: { 0: "Forecasts look forward; published statements report past results.", 2: "Prospective information looks ahead; published statements look back." },
      why: "Financial statements report past transactions and the position at a past date, which limits their use for predicting the future.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-14", o: "c4a", type: "mc", marks: 1, diff: 2,
      stem: "An integrated report is aimed mainly at ________.\nWhich words correctly complete this sentence?",
      options: ["the company's internal auditors", "the tax authority", "providers of financial capital"],
      answer: 2,
      wrong: { 0: "Internal auditors work inside the organisation and do not need a published report to learn how it works.", 1: "Tax is assessed on taxable profit; an integrated report is not written for the tax authority." },
      why: "Integrated reports are written mainly for providers of financial capital, such as investors and lenders, though they also help other stakeholders understand how value is created.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-15", o: "c4a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following would an environmental pressure group most expect to find in a company's sustainability report?",
      options: ["Dividend per share", "Carbon emissions for the year", "Directors' share options", "Waste sent to landfill"],
      answer: [1, 3],
      wrong: { 0: "Dividends interest shareholders and appear with the financial information.", 2: "Directors' share options are governance and pay matters for shareholders, not environmental performance." },
      why: "Sustainability reports set out environmental measures such as emissions, waste and water use, which are what an environmental group looks for.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-16", o: "c4a", type: "match", marks: 1, diff: 1,
      stem: "Match each statement to what it reports.",
      rows: ["Statement of profit or loss", "Statement of financial position", "Statement of cash flows"],
      cols: ["Position at one date", "Performance over a period", "Cash in and out over a period"],
      answer: [1, 0, 2],
      why: "Profit or loss measures performance over a period; financial position is a snapshot at the reporting date; cash flows show the money received and paid during the period.",
      rev: ['solve', 'fact']
    },

    // c4b: cost schedules, budgets and variance reports
    {
      id: "c4b-01", o: "c4b", type: "mc", marks: 1, diff: 1,
      stem: "When actual costs are higher than budgeted costs, the variance is ________.\nWhich word correctly completes this sentence?",
      options: ["adverse", "favourable", "flexed"],
      answer: 0,
      wrong: { 1: "Favourable means a cost below budget, which raises profit.", 2: "A flexed budget is a budget adjusted to actual activity, not a kind of variance." },
      why: "Spending more than budget reduces profit, so the variance is adverse.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4b-02", o: "c4b", type: "mc", marks: 1, diff: 1,
      stem: "When actual sales revenue is higher than budgeted sales revenue, the variance is ________.\nWhich word correctly completes this sentence?",
      options: ["adverse", "controllable", "favourable"],
      answer: 2,
      wrong: { 0: "Adverse revenue means revenue below budget.", 1: "Controllability is about who can influence a variance, not its direction." },
      why: "Revenue above budget increases profit, so the variance is favourable. For costs the direction reverses: a cost above budget is adverse.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4b-03", o: "c4b", type: "mc", marks: 1, diff: 1,
      stem: "Repairs were budgeted at $12,000 for the quarter. Actual repairs cost $10,500. What is the variance?",
      options: ["$1,500 adverse", "$1,500 favourable", "$10,500 favourable"],
      answer: 1,
      wrong: { 0: "Spending less than budget is favourable, not adverse.", 2: "The variance is the difference between budget and actual, not the actual cost." },
      why: "$12,000 budget less $10,500 actual is $1,500. Spending less than planned raises profit, so the variance is favourable.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4b-04", o: "c4b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are purposes of a budget?",
      options: [
        "Reporting last year's results to shareholders",
        "Coordinating the plans of different departments",
        "Valuing inventory in the published accounts",
        "Providing a yardstick against which to control performance",
        "Removing the need for managers to make decisions"
      ],
      answer: [1, 3],
      wrong: { 0: "Reporting past results to shareholders is the job of the financial statements.", 2: "Inventory in published accounts is valued at cost or lower, using cost records, not the budget.", 4: "Budgets guide decisions; managers must still decide and act." },
      why: "A budget plans the future: it coordinates departments so their plans fit together, and it sets targets against which actual results are compared for control.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4b-05", o: "c4b", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about variances and variance reports true or false?",
      rows: [
        "A favourable variance is always good news for the business",
        "Management by exception concentrates attention on significant variances",
        "A variance report compares actual results with the budget",
        "Every variance, however small, should be investigated"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Variance reports set actual against budget so managers can manage by exception, looking into significant variances only. A favourable variance can hide poorer quality or a linked adverse variance, and tiny variances are not worth the cost of investigating.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4b-06", o: "c4b", type: "mc", marks: 2, diff: 3,
      stem: "Rhian Cole, production manager at Cobbet Joinery Ltd, receives a variance report. The buyer switched to a cheaper timber, giving a favourable materials price variance. In the same month there was much more waste, giving an adverse materials usage variance. What should Rhian conclude?",
      options: [
        "The buyer did well, so only the waste needs investigating",
        "The waste must have been caused by the labour force",
        "The two variances cancel out, so nothing needs to be done",
        "The cheaper timber may have caused the extra waste"
      ],
      answer: 3,
      wrong: { 0: "A favourable variance can cause an adverse one elsewhere, so the buyer's choice needs looking at too.", 1: "Nothing in the report points to labour; the change of timber is a likelier cause.", 2: "The two need not be equal, and the cause should be understood before deciding." },
      why: "Variances can be interdependent: poorer, cheaper material may be harder to work and lead to more waste. The two variances should be investigated together.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4b-07", o: "c4b", type: "mc", marks: 1, diff: 1,
      stem: "What is a cost schedule mainly used for?",
      options: [
        "Setting out the duties of the directors",
        "Reporting cash flows to the company's lenders",
        "Building up the cost of a product or service"
      ],
      answer: 2,
      wrong: { 0: "Directors' duties come from law and governance codes, not from cost schedules.", 1: "Cash flows are reported in the statement of cash flows." },
      why: "A cost schedule lists the elements of cost of a product, job or service, giving a cost that helps with pricing, inventory valuation and cost control.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4b-08", o: "c4b", type: "mc", marks: 1, diff: 1,
      stem: "Direct materials, direct labour and direct expenses together make up ________ cost.\nWhich word correctly completes this sentence?",
      options: ["overhead", "prime", "period"],
      answer: 1,
      wrong: { 0: "Overheads are indirect costs, added to prime cost to give full cost.", 2: "Period costs are charged against the period, not built from the direct costs of a unit." },
      why: "Prime cost is the total of all direct costs. Adding a share of overheads gives the full production cost in a cost schedule.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4b-09", o: "c4b", type: "mr", marks: 1, diff: 2,
      stem: "Which TWO of the following suggest that a variance is worth investigating?",
      options: [
        "It is large compared with the budgeted figure",
        "It has been adverse for several months in a row",
        "Investigating it would cost more than it could save"
      ],
      answer: [0, 1],
      wrong: { 2: "If investigation costs more than the possible saving, it is not worth doing." },
      why: "Significant size and a recurring trend both point to a real problem rather than chance, so they justify investigation, provided the expected benefit exceeds the cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4b-10", o: "c4b", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following statements is/are correct?\n(1) A flexed budget adjusts the budget to the actual level of activity before it is compared with actual results.\n(2) Comparing actual costs with a fixed budget for a different level of activity can give misleading variances.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: a fixed budget at a different output distorts cost variances.", 1: "Statement 1 is also correct: that is what flexing means.", 3: "Both statements are correct." },
      why: "If output is higher than planned, variable costs should be higher too. Flexing the budget to actual output compares like with like, so the variances reflect control rather than volume.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4b-11", o: "c4b", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is LEAST likely to be a purpose of a variance report?",
      options: [
        "Showing where actual results differ from plan",
        "Preparing the statutory financial statements",
        "Prompting managers to take corrective action"
      ],
      answer: 1,
      wrong: { 0: "This is the main thing a variance report shows.", 2: "Variance reports exist so managers can act on differences." },
      why: "A variance report is an internal control tool comparing actual with budget. Statutory financial statements are published accounts for outside users, prepared under accounting rules.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4b-12", o: "c4b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is an example of using a budget for control rather than planning?",
      options: [
        "Agreeing next year's sales target before the year starts",
        "Making sure the production plan fits the sales forecast",
        "Telling each department the resources it will have next year",
        "Acting on overspends shown by monthly budget reports"
      ],
      answer: 3,
      wrong: { 0: "Setting targets in advance is planning.", 1: "Fitting plans together is coordination, part of planning.", 2: "Communicating resources in advance is part of planning." },
      why: "Control means comparing actual results with the budget during or after the period and acting on significant differences. Setting, coordinating and communicating targets beforehand is planning.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4b-13", o: "c4b", type: "match", marks: 2, diff: 2,
      stem: "For each activity, say whether it uses the budget mainly for planning or for control.",
      rows: [
        "Reviewing this month's variance report",
        "Setting next year's sales target",
        "Cutting overtime after an adverse labour variance",
        "Agreeing the purchases budget with the production budget"
      ],
      cols: ["Planning", "Control"],
      answer: [1, 0, 1, 0],
      why: "Planning sets and coordinates targets before the period. Control compares actual with budget and takes action on the differences.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4b-14", o: "c4b", type: "mc", marks: 2, diff: 3,
      stem: "Imogen Hart runs a bakery. Her budget was for 1,000 cakes with materials of $5,000 ($5 per cake). She actually baked 1,200 cakes and materials cost $5,700. Using a flexed budget, what is the materials variance?",
      options: ["$700 adverse", "$300 adverse", "$700 favourable", "$300 favourable"],
      answer: 3,
      wrong: { 0: "This compares actual with the fixed budget for 1,000 cakes, which ignores the higher output.", 1: "Actual cost ($5,700) is below the flexed budget ($6,000), so the variance is favourable.", 2: "Actual cost is above the fixed budget, so this figure has the wrong direction and basis." },
      why: "Flexed budget: 1,200 × $5 = $6,000. Actual $5,700 is $300 less, so the variance is $300 favourable.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4b-15", o: "c4b", type: "mc", marks: 1, diff: 2,
      stem: "The factor that limits an organisation's activity, and so is budgeted for first, is the ________.\nWhich words correctly complete this sentence?",
      options: ["principal budget factor", "master budget", "variance report"],
      answer: 0,
      wrong: { 1: "The master budget is the summary prepared last, from all the other budgets.", 2: "A variance report compares actual with budget after the event." },
      why: "The principal budget factor, often sales demand, limits what can be achieved, so its budget is prepared first and the others are built around it.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4b-16", o: "c4b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are reasons to investigate a significant favourable variance?",
      options: [
        "It may come from lower quality that causes problems elsewhere",
        "Favourable variances must always be reported to shareholders",
        "Favourable variances always show that fraud has taken place",
        "The budget may have been set too easily"
      ],
      answer: [0, 3],
      wrong: { 1: "Variance reports are internal; shareholders receive the financial statements.", 2: "Fraud is one possible cause, but a favourable variance does not prove it." },
      why: "A favourable variance may be linked to an adverse one (cheaper, poorer inputs) or reveal a slack budget, which would weaken planning and control in future.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4b-17", o: "c4b", type: "mc", marks: 1, diff: 1,
      stem: "A budget is prepared before the period it covers. Is this statement true or false?",
      options: ["True", "False"],
      answer: 0,
      wrong: { 1: "A budget is a plan, so it is set in advance; results during the period are then compared with it." },
      why: "A budget is a quantified plan for a future period, so it must be prepared before the period begins in order to guide and control it.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-17", o: "c4a", type: "mc", marks: 2, diff: 2,
      stem: "Kestrel Bank is deciding whether to lend $2 million over eight years to Dalby Haulage. The loan officer, Mira, wants to know whether Dalby will be able to meet its debts in the long run and which assets it owns that could secure the loan.\nWhich of Dalby's financial statements will be most useful to Mira for these two questions?",
      options: [
        "Statement of cash flows",
        "Statement of financial position",
        "Statement of profit or loss and other comprehensive income",
        "Sustainability report"
      ],
      answer: 1,
      wrong: { 0: "The cash flow statement shows cash moving over a period, not the assets held and debts owed.", 2: "Profit or loss shows performance over a period; it lists no assets or liabilities.", 3: "A sustainability report covers environmental and social performance, not security for a loan." },
      why: "The statement of financial position lists assets, liabilities and equity at a date, so a lender can judge solvency and see which assets could secure a loan.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4b-18", o: "c4b", type: "mc", marks: 2, diff: 3,
      stem: "Lena, operations manager at Calder Laundries, reviews the monthly variance report. Electricity is $300 over a $20,000 budget, the first overspend this year. Detergent is $900 over budget, as it has been for four months running. Rent is $1,200 over budget because the landlord applied the agreed yearly increase early, which Lena cannot influence.\nWhich variance should Lena investigate first?",
      options: [
        "Electricity, as it is the newest",
        "Rent, as it is the largest",
        "Detergent, as it keeps recurring",
        "None, as each is small"
      ],
      answer: 2,
      wrong: { 0: "A small first-time variance is the least significant of the three.", 1: "The rent variance is explained and beyond Lena's control, so investigating it gains nothing.", 3: "A variance adverse for four months running is significant whatever its size." },
      why: "Managers investigate variances that are significant, recur over several periods and are controllable. The detergent overspend is all three; the rent is explained and uncontrollable.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-c4-01", area: "c", o: ["c4a"],
      scenario: "Corvane Foods plc has just published its annual report. It contains the statement of profit or loss, the statement of financial position and the statement of cash flows, together with a sustainability report. This year the company built a new factory, paid for partly with a bank loan. Its main bank is reviewing the loan, a shareholder wants to know how the year went, and a residents' group near the new factory is worried about water use. The board is also considering publishing an integrated report next year.",
      items: [
        {
          id: "mtq-c4-01-1", type: "match", marks: 2, diff: 2,
          stem: "Match each question to the part of Corvane's annual report that answers it most directly.",
          rows: [
            "How much cash did operations generate, and how was the new factory paid for?",
            "Did revenue grow, and how much profit was made this year?",
            "How did the company's water use and carbon emissions change?",
            "What did the company own and owe at the year end?"
          ],
          cols: ["Statement of profit or loss", "Statement of financial position", "Statement of cash flows", "Sustainability report"],
          answer: [2, 0, 3, 1],
          why: "Cash flows show operating cash and how investment was financed; profit or loss shows revenue and profit for the year; the sustainability report covers environmental measures; financial position lists assets and liabilities at the year end.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c4-01-2", type: "mr", marks: 2, diff: 3,
          stem: "Which TWO of the following statements about Corvane's reports are correct?",
          options: [
            "An integrated report would explain how Corvane creates value over the short, medium and long term",
            "The statement of cash flows shows the profit on which Corvane's tax is charged",
            "An integrated report would deal only with Corvane's financial capital",
            "The statement of financial position helps the bank judge Corvane's ability to meet its debts",
            "Publishing a sustainability report removes the need for financial statements"
          ],
          answer: [0, 3],
          wrong: { 1: "Taxable profit starts from the statement of profit or loss, not cash flows.", 2: "Integrated reports cover six capitals, including human and natural capital.", 4: "Sustainability reports add non-financial information; they do not replace the financial statements." },
          why: "Integrated reporting explains value creation over time from several capitals. The statement of financial position sets assets against liabilities, which a lender uses to judge liquidity and solvency.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-c4-02", area: "c", o: ["c4b"],
      scenario: "Josef Brandt manages Ellery Print Ltd. The budget for May was to print 2,000 brochures, and exactly 2,000 were printed. The variance report for May shows: sales revenue budget $30,000, actual $31,500; materials budget $8,000, actual $8,600; labour budget $6,000, actual $5,400; fixed overheads budget $4,000, actual $4,000. During May, Josef replaced two experienced printers with less experienced staff on lower pay.",
      items: [
        {
          id: "mtq-c4-02-1", type: "match", marks: 2, diff: 1,
          stem: "For each line of Ellery Print's variance report, say whether the variance is favourable, adverse or nil.",
          rows: ["Sales revenue", "Materials", "Labour", "Fixed overheads"],
          cols: ["Favourable", "Adverse", "Nil"],
          answer: [0, 1, 0, 2],
          why: "Revenue above budget is favourable. Materials cost above budget is adverse. Labour cost below budget is favourable. Overheads equal budget, so there is no variance.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c4-02-2", type: "mr", marks: 2, diff: 3,
          stem: "Which TWO of the following statements are correct?",
          options: [
            "The labour variance needs no thought because it is favourable",
            "The materials and labour variances may be linked and are worth looking at together",
            "The sales variance shows that the sales team missed its target",
            "Comparing May's actual results with the budget is an example of feedback control",
            "The budget should be changed to match actual results so that no variances appear",
            "Variance reports are used for planning only, not for control"
          ],
          answer: [1, 3],
          wrong: { 0: "Cheaper, less experienced staff may have caused the extra materials cost, so the favourable variance needs a look.", 2: "Revenue was above budget, so the team beat its target.", 4: "Rewriting the budget to match actual removes its use as a yardstick for control.", 5: "Variance reports are the main tool of budgetary control." },
          why: "Less experienced printers may waste more paper and ink, so the favourable labour and adverse materials variances may share a cause. Comparing actual output with plan and acting on the difference is feedback control.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
