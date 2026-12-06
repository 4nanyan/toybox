// ACCA BT part C2: Accounting and finance functions. Original content (see acca/tools/FORMAT.md).
(window.ACCA_BT_DATA = window.ACCA_BT_DATA || {}).c2 = {
  lessons: {
    c2a: {
      cap: "What finance adds",
      tldr: "Accounting proposes financial policies, writes procedures, guards money and assets, and measures performance across the organisation.",
      icon: "target",
      points: [
        { h: "Where it sits", t: "The accounting function is usually led by a **finance director** (or chief financial officer) on the board, with a **financial controller** running the accounts and a **treasurer** running cash and funding.", e: "Think of a large supermarket chain. Its money matters are run by a team. At the top is the **finance director**, sometimes called the chief financial officer, who sits on the **board**, the group of directors who run the company.\nUnder the finance director are two key people. The **financial controller** runs the accounts: recording sales and costs and preparing reports. The **treasurer** runs the cash and **funding**, which means making sure there is money in the bank and arranging loans or new shares when more money is needed." },
        { h: "Policies", t: "Finance proposes, and the board approves, financial **policies**: credit terms for customers, limits on who may approve spending, how assets are valued and depreciated, and which accounting standards are followed.", e: "A **policy** is a general rule. In a clothing company, finance suggests policies and the **board** (the directors) approves them.\nExamples: customers may pay up to 30 days after delivery (**credit terms**); a shop manager may approve spending up to $1,000, but anything bigger needs a director; a delivery van is assumed to lose value over five years (how assets are **depreciated**, spread as a cost over their life); and the accounts follow a named set of official rules (**accounting standards**).\nSo finance proposes the rules about money, and the board agrees them." },
        { h: "Procedures", t: "**Procedures** put policies into practice step by step: how orders are approved, invoices checked, payments made, cash banked and expenses claimed, with **internal controls** built into each step.", e: "A policy says what should happen; a **procedure** says how, step by step.\nFor example, an office's policy is that every purchase must be approved. The procedure: a staff member fills in a request form; the manager signs it; the buyer places the order; when the invoice (the supplier's bill) arrives, a clerk checks it against the order and the goods; only then is it paid.\nEach step contains a check, such as a signature or a comparison. These checks are **internal controls**: built-in steps that stop mistakes and fraud." },
        { h: "Compliance", t: "It keeps the organisation within the law: proper **accounting records**, correct **tax** returns paid on time, and **financial statements** that follow the required standards and are filed when due.", e: "A family business must obey the law on money. It must keep **accounting records**: proper notes of what it sells, buys, owes and owns. It must work out its **tax**, send in the tax forms (**returns**) and pay on time, or face fines. And each year it must prepare **financial statements**, the summary reports of profit and of what it owns and owes, in the format the official rules require, and send them to the authorities by the deadline.\nKeeping the business within these rules is called **compliance**, and it is a core job of the accounting function." },
        { h: "Performance", t: "It **measures and reports performance**: budgets, variance reports, key performance indicators and cost analysis show managers whether targets are met and where action is needed.", e: "A chain of five cafés sets each café a monthly plan, a **budget**: sales of $20,000 and costs of $15,000. Each month accounting compares the real figures with the plan. The differences are **variances**: if café 3 spent $2,000 more than planned, the report shows it.\nAccounting also tracks **key performance indicators** (KPIs), a few important measures such as sales per customer or waste per day, and analyses costs.\nThese reports **measure performance**: managers see which targets are met and where they need to act." },
        { h: "Decisions", t: "It supplies information for **planning and decisions** (pricing, investment, make or buy, closing a product line), often as a **business partner** working alongside managers in other functions.", e: "A toy company is deciding: what price for a new game? Should it buy a new machine? Make its own boxes or buy them? Close a toy that sells badly?\nEach choice needs figures: costs, likely sales, likely cash in and out. The accounting function supplies them, so managers can **plan** and **decide** well.\nToday accountants often sit with the other teams instead of staying in a back office. They join marketing or production meetings and help as a **business partner**, a working colleague who brings the money view." },
        { h: "Links to other functions", t: "**Purchasing** (approved suppliers, paying them), **sales** (credit checks, invoicing, collecting debts), **human resources (HR)** (payroll), **production** (costing, inventory) and **information technology (IT)** (financial systems) all rely on accounting rules and data.", e: "In a shoe company every team uses accounting rules and data. **Purchasing** may only buy from approved suppliers, and accounting pays them. **Sales** asks accounting to check whether a new shop will pay (a credit check), to send the bill (**invoicing**) and to collect what is owed. **Human resources** (HR), the staff team, sends pay details for **payroll**. **Production** needs the cost of each shoe and the value of its stock (**inventory**). **Information technology** (IT), the computer team, runs the financial systems.\nSo accounting is linked to almost every function." },
        { h: "Safeguarding assets", t: "Controls such as **segregation of duties**, authorisation limits, reconciliations and physical security protect cash, inventory and other assets against loss, error and fraud.", e: "A shop wants to protect its cash and stock. It uses **controls**, checks built into daily work.\n**Segregation of duties** means splitting a task between people: one person takes cash, another counts and banks it, so one person alone cannot steal it unseen. **Authorisation limits** mean a staff member may approve only up to, say, $500. **Reconciliations** compare two records, such as the shop's cash book and the bank statement, to find differences. **Physical security**: locks, safes and cameras.\nTogether they protect **assets** (things the business owns) against loss, error and fraud." }
      ],
      visual: {
        kind: "forces", title: "Accounting supports every function",
        centre: { h: "Accounting function", t: "Policies, procedures, controls and performance information" },
        around: [
          { h: "Purchasing", t: "Approved suppliers, order limits, checking and paying invoices" },
          { h: "Sales", t: "Credit checks, invoicing and collecting what customers owe" },
          { h: "Human resources", t: "Payroll, pay budgets and staff cost reports" },
          { h: "Production", t: "Product costs, inventory records and cost control" }
        ]
      },
      terms: [
        { t: "Finance director", d: "The board member responsible for the organisation's accounting, finance and treasury work." },
        { t: "Financial controller", d: "The manager who runs the financial and management accounting work under the finance director." },
        { t: "Financial policy", d: "A rule or principle, approved by the board, that guides financial decisions, such as the credit terms offered." },
        { t: "Procedure", d: "A set of steps that says how a task is to be carried out so that a policy is followed." },
        { t: "Internal control", d: "A check built into a process to prevent or detect errors and fraud and to protect assets." },
        { t: "Business partnering", d: "Accountants working closely with managers in other functions to help them plan and decide." }
      ],
      example: {
        scenario: "Rowan Garden Supplies finds that customers are taking longer and longer to pay, and some never pay at all.",
        steps: [
          "Policy: finance proposes, and the board approves, 30-day credit terms and a credit limit for every account.",
          "Procedure: a credit check before a customer's first order, reminders at 7 and 21 days, and no new orders once an account is over its limit.",
          "Link to sales: sales staff see each customer's limit before accepting an order.",
          "Performance: an aged list of what customers owe goes to the sales director each month, with the number of days customers take to pay."
        ],
        answer: "The accounting function contributes the policy, the procedure and the performance report, while the sales team applies them day to day."
      },
      traps: [
        { wrong: "Accounting just keeps the books.", right: "It also sets policies and procedures, builds controls, measures performance and informs decisions." },
        { wrong: "Finance decides financial policy alone.", right: "Finance proposes and monitors policies; the board approves them and other functions apply them." },
        { wrong: "A policy and a procedure are the same thing.", right: "A policy says **what** the rule is; a procedure says **how**, step by step, it is followed." },
        { wrong: "Accounting information is only for shareholders.", right: "Managers in every function use it to plan, control and decide." }
      ],
      check: {
        q: "Which of these is a procedure rather than a policy?",
        options: ["The company follows international accounting standards", "Each expense claim is checked against receipts before payment", "Customers are allowed 30 days to pay"],
        answer: 1,
        why: "Checking claims against receipts is a step in how a task is done, so it is a procedure. The other two are rules the organisation has chosen: policies."
      }
    },
    c2b: {
      cap: "Recording to reporting",
      tldr: "Financial accounting records, codes and processes every transaction, then summarises them in financial statements for external users.",
      icon: "book",
      points: [
        { h: "Purpose", t: "**Financial accounting** records the organisation's transactions and reports its performance and position, mainly to **external users**: shareholders, lenders, tax authorities, suppliers and the public.", e: "A bookshop sells books, buys stock and pays rent. **Financial accounting** records every one of these events, called **transactions**, and then reports two things: how well the shop did over the year (its **performance**, such as profit) and what it owns and owes at the year end (its **position**).\nThese reports are mainly for people outside the business, the **external users**: the owners who hold shares (**shareholders**), the bank that lent money (**lenders**), the **tax authorities**, suppliers and the public." },
        { h: "Source documents", t: "Every transaction starts with evidence: **sales and purchase invoices**, **credit notes**, receipts, payroll records and bank statements. No document, no entry.", e: "Before a café records anything, it needs proof, called a **source document**. When it sells to an office on credit, it sends a **sales invoice** (a bill). When it buys milk, it gets a **purchase invoice**. If some milk was sour and sent back, the supplier sends a **credit note**, a document that reduces what is owed. Other proof includes receipts, payroll records (who was paid what) and bank statements.\nThe rule is simple: **no document, no entry**. Nothing goes into the books without evidence that it happened." },
        { h: "Books of prime entry", t: "Transactions are first listed in **books of prime entry**: the sales and purchase **day books**, the **cash book** (all bank receipts and payments), the petty cash book and the **journal** (for anything else, such as corrections).", e: "A shop has hundreds of transactions a month. First it lists them in simple lists called **books of prime entry** (prime means first).\nThe **sales day book** lists every sales invoice; the **purchase day book** lists every purchase invoice. The **cash book** lists all money in and out of the bank. The **petty cash book** lists small cash spending, such as $5 for milk for the office. The **journal** is for anything else, such as correcting a mistake.\nLater, the totals of these lists are moved into the main accounts." },
        { h: "Coding", t: "Each item gets a **code** for the account it belongs to, and often for the cost centre too. Codes from a **chart of accounts** make entry faster and more consistent and let totals be analysed.", e: "An office pays a $200 electricity bill. Where should it go? A clerk gives it a **code**, a short number for the account it belongs to: for example 7200 for electricity. It may also get a code for the department that used it, called the **cost centre**.\nAll the codes are listed in a **chart of accounts**, a master list of every account. Using it, everyone records the same thing the same way, entry is faster, and the computer can add up totals, such as all electricity spending this year, by account or department." },
        { h: "Processing", t: "Totals are posted by **double entry** (a debit and an equal credit) to the **general (nominal) ledger**. Each customer's and supplier's balance is kept in the **receivables and payables ledgers**.", e: "A shop buys $100 of stock on credit. Two things change: it has $100 more stock, and it owes the supplier $100. **Double entry** records both: one side is called a **debit**, the other an equal **credit** (here the stock account gets the debit and the supplier's account the credit), so the books always balance.\nThe totals go into the main set of accounts, the **general ledger** (also called the **nominal ledger**). Alongside it, the shop keeps a separate account for each customer and each supplier, showing what each one owes or is owed: the **receivables ledger** (customers) and the **payables ledger** (suppliers)." },
        { h: "Checks", t: "**Control accounts**, **bank reconciliations** and the **trial balance** (a list of every ledger balance, debits equal to credits) catch many errors, but not all: an item left out completely still balances.", e: "Every month a firm checks its records. A **control account** gives the total owed by all customers; it should equal the sum of the separate customer accounts. A **bank reconciliation** compares the firm's cash book with the bank statement and explains any gap. The **trial balance** lists every ledger account, and the debits must equal the credits.\nThese checks catch many errors, but not all. If a $50 invoice is left out completely, neither the debit nor the credit is recorded, so the totals still agree and the trial balance still balances." },
        { h: "Financial statements", t: "The ledgers produce the **statement of profit or loss** (performance over a period), the **statement of financial position** (assets, liabilities and equity at a date) and the **statement of cash flows**.", e: "At the year end a furniture shop turns its records into three reports.\nThe **statement of profit or loss** shows performance over the year: sales $500,000, less costs $450,000, gives a profit of $50,000. The **statement of financial position** is a picture on one date: what the shop owns (**assets**, such as stock and vans), what it owes (**liabilities**, such as loans) and the owners' share (**equity**).\nThe **statement of cash flows** shows the cash that came in and went out during the year." },
        { h: "Rules", t: "Companies must by law keep proper records and prepare **annual financial statements** that follow **accounting standards**, usually audited. They mostly report the **past**, in set formats.", e: "By law a company must keep proper records and each year prepare **annual financial statements**, its yearly reports on profit and position. These must follow **accounting standards**, the official rules on how to measure and show figures, so that readers can compare one company with another. Usually an independent accountant checks them first (an **audit**).\nThese reports mostly show the **past**: what happened last year. And they must use set formats. A manager planning next month learns little from them; that is why managers also need other reports." }
      ],
      visual: {
        kind: "flow", title: "From transaction to financial statements",
        steps: [
          { h: "Source documents", t: "Invoices, credit notes, receipts and bank statements" },
          { h: "Books of prime entry", t: "Day books, cash book, petty cash book and journal" },
          { h: "Coding", t: "Each item tagged with its account and cost centre" },
          { h: "Ledgers", t: "Double entry in the general ledger; customer and supplier balances" },
          { h: "Trial balance", t: "Every balance listed; debits should equal credits" },
          { h: "Financial statements", t: "Profit or loss, financial position and cash flows" }
        ]
      },
      terms: [
        { t: "Source document", d: "The evidence of a transaction, such as an invoice or receipt, from which it is recorded." },
        { t: "Book of prime entry", d: "A book or file in which transactions are first listed before being posted to the ledgers." },
        { t: "Chart of accounts", d: "The list of all the organisation's accounts, each with its code." },
        { t: "Double entry", d: "Recording each transaction as a debit in one account and an equal credit in another." },
        { t: "General ledger", d: "The main ledger, holding an account for each type of income, expense, asset, liability and equity." },
        { t: "Receivables ledger", d: "The ledger with a separate account for each credit customer, showing what each owes." },
        { t: "Trial balance", d: "A list of all ledger balances at a date, used to check that total debits equal total credits." }
      ],
      example: {
        scenario: "Tallis Print Ltd sells brochures for $2,400 on credit to Bramwell Hotel.",
        steps: [
          "Source document: Tallis raises a sales invoice and sends a copy to the hotel.",
          "Book of prime entry: the invoice is listed in the sales day book.",
          "Coding: it is coded to the sales account and to Bramwell's customer account.",
          "Processing: debit receivables $2,400, credit sales $2,400; Bramwell's account in the receivables ledger shows $2,400 owed.",
          "Reporting: the sale appears as revenue in the statement of profit or loss; anything unpaid at the year end is a receivable in the statement of financial position."
        ],
        answer: "One transaction flows from document to day book to ledger to the financial statements, and the coding lets Tallis analyse sales by customer."
      },
      traps: [
        { wrong: "A balanced trial balance proves the books are right.", right: "Errors such as an item left out completely, or posted to the wrong account of the same type, still balance." },
        { wrong: "Financial statements are mainly for managers.", right: "They are mainly for external users; managers use management accounts." },
        { wrong: "The cash book records only notes and coins.", right: "It records all receipts and payments through the bank as well." },
        { wrong: "The receivables ledger lists suppliers.", right: "It holds customers' accounts; suppliers' accounts are in the payables ledger." }
      ],
      check: {
        q: "Which statement shows a company's assets and liabilities at a point in time?",
        options: ["Statement of profit or loss", "Statement of financial position", "Statement of cash flows"],
        answer: 1,
        why: "The statement of financial position lists assets, liabilities and equity at one date. Profit or loss and cash flows cover a period."
      }
    },
    c2c: {
      cap: "Numbers for managers",
      tldr: "Management accounting costs products and activities, informs decisions, and plans and controls through budgets and variance reports.",
      icon: "chart",
      points: [
        { h: "Purpose", t: "**Management accounting** gives **managers inside** the organisation information to plan, control and decide. No law requires it, so its format, detail and timing suit its users.", e: "The manager of a hotel needs to know which rooms make money, what to charge next summer and whether last month went to plan. **Management accounting** gives this kind of information to **managers inside** the organisation, so they can **plan**, **control** (keep things on track) and **decide**.\nNo law requires it. So the hotel can choose the layout, how much detail to show and how often to produce it: a weekly page for the reception manager, a monthly report for the owner. Its format, detail and timing suit its users." },
        { h: "Costing", t: "It finds the **cost** of products, services, jobs and departments: **direct** costs traced to each item (materials, production labour) and **indirect** costs (overheads) shared out; **fixed** and **variable** costs.", e: "A furniture maker wants to know what one table costs. Some costs can be traced straight to the table: $80 of wood and $40 of a carpenter's time. These are **direct** costs. Others, such as factory rent and the supervisor's pay, belong to all products. These are **indirect** costs, or **overheads**, and a share of them is added to each table, say $30.\nCosts are also split another way: **variable** costs rise with the number of tables made (wood), while **fixed** costs stay the same (rent). Finding these figures is called **costing**." },
        { h: "Information for decisions", t: "For one-off choices (make or buy, a special order, dropping a product, a price) it shows the **relevant** costs and revenues: future cash flows that differ between the options. **Sunk** costs are ignored.", e: "A bakery is offered a one-off order: 100 cakes for a wedding at $8 each. Should it accept? Management accounting looks only at **relevant** costs: future cash that differs between yes and no. Extra ingredients cost $5 a cake, so yes brings $3 more per cake.\nThe oven bought last year for $5,000 does not matter. That money is already spent and cannot be got back whatever the bakery decides. It is a **sunk** cost, and sunk costs are ignored.\nThe same idea works for make or buy, dropping a product or setting a price." },
        { h: "Budgets", t: "A **budget** is a plan in money for a future period. Budgeting makes managers **plan**, **coordinates** departments, **communicates** targets, **authorises** spending and sets a yardstick for control.", e: "A family plans next year's money: $40,000 income, $15,000 rent, $8,000 food. That plan in money for a future period is a **budget**.\nIn a business, a budget does several jobs. It makes managers **plan** ahead. It **coordinates** departments, so production makes what sales expects to sell. It **communicates** targets, so staff know what is expected. It **authorises** spending: a manager with a $10,000 budget may spend up to that. And it gives a yardstick, a standard to measure against, for **control** later." },
        { h: "Budgetary control", t: "Actual results are compared with budget; the differences are **variances**: **favourable** (better than plan) or **adverse** (worse). Managers investigate significant ones and act. This loop is **feedback** control.", e: "A shop budgeted $5,000 for wages in March but spent $5,600. The $600 difference is a **variance**. Because it is worse than plan, it is **adverse**. If sales had been $1,000 above plan, that would be a **favourable** variance, better than plan.\nManagers look into the large (**significant**) variances, find the cause, such as extra staff hired for a busy week, and act. Then next month's results are compared again.\nThis loop of plan, measure, compare and correct is called **feedback** control: results feed back to the plan." },
        { h: "Flexed budgets", t: "A **flexed budget** restates the budget at the **actual level of activity**, so managers are not blamed or praised for cost changes that only follow higher or lower volume.", e: "A factory's budget expected 1,000 chairs, with materials of $10 each: $10,000. In fact it made 1,200 chairs and spent $11,800 on materials. Was that overspending?\nA **flexed budget** redoes the budget at the **actual level of activity**: 1,200 chairs at $10 should cost $12,000. Compared with that, the factory spent $200 less, which is good.\nSo flexing stops managers being blamed for costs that only rose because they made more, or praised for costs that only fell because they made less." },
        { h: "Responsibility centres", t: "Reports follow who controls what: a **cost centre** manager answers for costs, a **profit centre** manager for costs and revenues, an **investment centre** manager for profit and the capital used.", e: "A hotel group sets up its reports by who controls what. The laundry manager controls only costs, such as soap and wages, so the laundry is a **cost centre**: she answers for costs.\nThe manager of one hotel controls both costs and room sales, so the hotel is a **profit centre**: he answers for profit. The regional director can also decide to buy or build hotels, using the company's money (**capital**). Her region is an **investment centre**: she answers for profit compared with the capital used.\nThese are all **responsibility centres**." },
        { h: "Versus financial accounting", t: "Financial accounting: **external** users, required by law, **past** results, set formats, usually yearly. Management accounting: **internal** users, optional, **future** as well as past, any format, as often as needed.", e: "Compare two reports on a car dealer. The annual accounts go to shareholders, banks and tax authorities: **external** users. The law requires them. They show the **past** year in set formats, usually once a year. That is **financial accounting**.\nThe weekly sales report and next year's budget go to the dealer's own managers: **internal** users. Nobody is forced to make them. They look at the **future** as well as the past, can be in any format and can come as often as needed. That is **management accounting**." }
      ],
      visual: {
        kind: "compare", title: "Financial and management accounting",
        cols: ["Financial accounting", "Management accounting"],
        rows: [
          { h: "Users", cells: ["Shareholders, lenders, tax authority, public", "Managers inside the organisation"] },
          { h: "Required?", cells: ["Yes, by law for companies", "No, produced by choice"] },
          { h: "Time", cells: ["Mainly past results", "Past results, plans and forecasts"] },
          { h: "Format", cells: ["Set by law and standards", "Whatever suits the users"] },
          { h: "How often", cells: ["Usually yearly, sometimes half-yearly", "As often as managers need"] }
        ]
      },
      terms: [
        { t: "Direct cost", d: "A cost that can be traced in full to one product, service or job." },
        { t: "Overhead", d: "An indirect cost that cannot be traced to a single product, so it is shared out." },
        { t: "Variable cost", d: "A cost that rises and falls in total with the level of activity." },
        { t: "Fixed cost", d: "A cost that stays the same in total over a range of activity in a period." },
        { t: "Relevant cost", d: "A future cash cost that changes as a result of the decision being made." },
        { t: "Variance", d: "The difference between an actual result and the budgeted or standard result." },
        { t: "Flexed budget", d: "A budget redrawn at the actual level of activity, used to compare costs fairly." },
        { t: "Cost centre", d: "A part of the organisation whose manager is responsible for its costs only." }
      ],
      example: {
        scenario: "Pennant Bakery budgeted to bake 10,000 loaves with flour costing $0.20 a loaf, $2,000 in total. It actually baked 12,000 loaves and spent $2,300 on flour.",
        steps: [
          "Against the original budget: $2,300 actual less $2,000 budget = $300 adverse.",
          "But more loaves were baked, so flex the budget: 12,000 x $0.20 = $2,400.",
          "Against the flexed budget: $2,400 less $2,300 = $100 favourable.",
          "The manager investigates: flour was bought in bulk at a lower price."
        ],
        answer: "The flexed budget shows that flour cost less per loaf than planned; the apparent overspend came only from baking more loaves."
      },
      traps: [
        { wrong: "An adverse variance means the manager failed.", right: "It must be investigated: volume, prices outside the manager's control or a poor budget may explain it." },
        { wrong: "Management accounts must follow accounting standards.", right: "They are internal and optional, so they take whatever form suits managers." },
        { wrong: "Money already spent is relevant to a decision.", right: "Sunk costs cannot change, so they are ignored." },
        { wrong: "Management accounting looks only at the past.", right: "Budgets, forecasts and decision information look ahead." }
      ],
      check: {
        q: "Who are the main users of management accounting information?",
        options: ["The tax authority", "The company's shareholders", "The organisation's managers"],
        answer: 2,
        why: "Management accounting is produced inside the organisation to help its managers plan, control and decide."
      }
    },
    c2d: {
      cap: "Cash, funds and risk",
      tldr: "Treasury manages cash, working capital, funding and financial risk; the tax function computes, pays and plans the organisation's taxes.",
      icon: "coins",
      points: [
        { h: "Treasury's job", t: "**Treasury management** plans and controls **cash and funding**: enough cash to pay debts when due (**liquidity**), surpluses invested, shortfalls covered by borrowing, and relations with banks and investors.", e: "A family must always have enough money in the bank to pay the rent and bills when they are due. If there is spare money, it is put somewhere to earn interest. If money is short, they borrow for a while.\nA company's **treasury management** does the same on a larger scale. It plans and controls **cash and funding**. Having enough cash to pay debts when due is called **liquidity**. Treasury invests any surplus, covers any shortfall by borrowing, and keeps good relations with banks and investors." },
        { h: "Raising finance", t: "Long-term finance comes from **equity** (new shares, retained profits) or **debt** (bank loans, bonds, leases); short-term needs from an **overdraft** or short loans. Debt carries interest and must be repaid; equity need not.", e: "A bakery wants a new shop costing $200,000. For long-term money it has two kinds of source. **Equity**: the owners put in more, or sell **shares** (parts of ownership) to new owners, or use past profits kept in the business (**retained profits**). **Debt**: a bank loan, **bonds** (loans from investors) or a **lease** (paying to use an asset over time).\nFor short-term needs, such as a gap before customers pay, it may use an **overdraft**, borrowing on its bank account.\nDebt carries interest and must be repaid; equity need not." },
        { h: "Working capital", t: "**Working capital** is current assets less current liabilities. Managing it means holding just enough **inventory**, collecting from **customers** promptly and paying **suppliers** on agreed terms, so cash is not tied up.", e: "A shop has stock worth $30,000, customers owing it $10,000 and cash of $5,000. These are **current assets**: things that turn into cash within about a year. It owes suppliers $20,000, a **current liability**, payable within a year. **Working capital** is current assets less current liabilities: $45,000 − $20,000 = $25,000.\nManaging it well means holding just enough **inventory** (stock), getting **customers** to pay on time and paying **suppliers** on the agreed date, not too early. Then less cash is **tied up**." },
        { h: "Liquidity or profit", t: "Too little working capital risks running out of cash; too much ties up money that earns little. **Overtrading** is growth without enough finance: a profitable business runs out of cash.", e: "A shop with too little working capital may not be able to pay a supplier tomorrow, even if it is profitable. A shop with too much has piles of unsold stock and cash sitting idle, earning almost nothing.\nA special danger is **overtrading**: growing too fast without enough money. Imagine a café that opens three new branches quickly. It must buy stock and pay staff before customers pay. Sales and profits rise, but the bank account empties, and it cannot pay its bills. A profitable business runs out of cash." },
        { h: "Financial risk", t: "Treasury manages **currency risk** (exchange rates move), **interest rate risk** (borrowing costs move), **credit risk** (customers fail to pay) and **liquidity risk**, for example by **hedging** with forward contracts or fixed-rate loans.", e: "A clothes importer faces several money risks. If the exchange rate moves, the shirts bought abroad cost more in its own money: **currency risk**. If interest rates rise, its loan costs more: **interest rate risk**. If a customer never pays: **credit risk**. If it cannot pay a bill on time: **liquidity risk**.\nTreasury reduces these risks. One way is **hedging**, taking a step that offsets the risk: for example, a **forward contract**, agreeing today a fixed exchange rate for a payment in three months, or a **fixed-rate loan**, where interest cannot rise." },
        { h: "Tax", t: "The tax function computes and pays **tax on profits**, pays over **sales taxes** and **taxes deducted from employees' pay**, files returns on time and plans lawfully to reduce tax (**avoidance**), never **evasion**, which is illegal.", e: "A company pays several taxes. It pays **tax on its profits**. It collects **sales tax** from customers on what it sells and passes it to the government. It takes **tax out of employees' pay** and pays that over too. The tax function works out these amounts, files the forms (**returns**) on time and pays.\nIt may also plan legally to pay less tax, for example by claiming every allowed deduction. This is **tax avoidance**, and it is legal. Hiding income or lying to pay less is **tax evasion**, which is illegal." },
        { h: "Central or local treasury", t: "A group may run one **central treasury**: it nets surpluses against deficits across subsidiaries, borrows in bulk at better rates and builds expertise. Local treasuries know local markets and react faster.", e: "A group owns three companies. One has $1 million spare cash; another needs to borrow $1 million. If each acts alone, one leaves cash idle and the other pays interest to a bank.\nA **central treasury** runs cash for the whole group. It nets one against the other (**netting**), so the surplus covers the deficit. It borrows in bulk at better rates and builds deep expertise in one team.\n**Local treasuries**, one in each company, have their own strength: they know local banks and markets and can react faster." },
        { h: "Separate roles", t: "In larger organisations the **treasurer** (cash, funding, risk) and the **financial controller** (records, reporting, management accounts) are separate roles, both reporting to the finance director.", e: "In a small firm, one accountant may do everything. In a large company the work is split.\nThe **treasurer** looks after cash, raising money (**funding**) and money risks, such as exchange rates. The **financial controller** looks after the records, the yearly reports and the internal reports for managers (**management accounts**).\nThese are different skills, so in larger organisations they are separate jobs. Both people report to the **finance director**, the head of finance on the board." }
      ],
      visual: {
        kind: "cycle", title: "The working capital cycle",
        steps: [
          { h: "Cash", t: "Pays suppliers and staff" },
          { h: "Inventory", t: "Materials bought or goods made, held until sold" },
          { h: "Receivables", t: "Goods sold on credit; customers owe the money" },
          { h: "Cash collected", t: "Customers pay and the cycle starts again" }
        ]
      },
      terms: [
        { t: "Treasury management", d: "Planning and controlling an organisation's cash, funding and financial risks." },
        { t: "Liquidity", d: "The ability to pay debts as they fall due." },
        { t: "Working capital", d: "Current assets (inventory, receivables, cash) less current liabilities (payables, overdraft)." },
        { t: "Overtrading", d: "Growing sales faster than the finance available, so that the business runs short of cash." },
        { t: "Hedging", d: "Taking an action, such as a forward contract, that reduces the effect of a future price or rate change." },
        { t: "Tax avoidance", d: "Arranging affairs within the law to reduce tax." },
        { t: "Tax evasion", d: "Illegally paying less tax than is due, for example by hiding income." }
      ],
      example: {
        scenario: "Corbel Tiles plc exports to Europe, invoices its customers in euros and lets them pay after 90 days. Its sales are low each winter.",
        steps: [
          "Currency risk: the euro may fall before customers pay, so treasury agrees forward contracts that fix the exchange rate.",
          "Credit risk: credit checks and limits for each new overseas customer.",
          "Liquidity: a cash budget shows a winter shortfall, so treasury arranges an overdraft facility in advance.",
          "Tax: the tax team estimates the year's profits and plans the tax payments into the cash budget."
        ],
        answer: "Treasury and tax work together so that Corbel can trade abroad without being caught short of cash or exposed to sudden rate changes."
      },
      traps: [
        { wrong: "A profitable business always has enough cash.", right: "Profit is not cash; an overtrading business can be profitable and still fail." },
        { wrong: "Tax avoidance is illegal.", right: "Avoidance uses the law to reduce tax; evasion breaks it." },
        { wrong: "More working capital is always safer.", right: "Idle cash, inventory and receivables cost money and earn little." },
        { wrong: "Hedging guarantees a gain.", right: "It reduces uncertainty, and may give up gains if rates move the other way." }
      ],
      check: {
        q: "Which of these is a source of short-term finance?",
        options: ["A bank overdraft", "A ten-year bank loan", "An issue of new shares"],
        answer: 0,
        why: "An overdraft is repayable on demand and used for short-term needs. Long loans and new shares are long-term finance."
      }
    },
    c2e: {
      cap: "Two kinds of audit",
      tldr: "External audit gives shareholders an independent opinion on the financial statements; internal audit reviews controls and risks.",
      icon: "search",
      points: [
        { h: "External audit", t: "An **independent** examination of the **financial statements** that ends in an **opinion** on whether they give a **true and fair view** under the reporting framework. Most companies above a small size must have one by law.", e: "A company's directors prepare its yearly reports, the **financial statements**. Shareholders cannot check them themselves, so an **independent** accountant from outside the company examines them. This is the **external audit**.\nIt ends with an **opinion**: does the report give a **true and fair view**? This means a fair picture, without serious error, under the official rules. It is like an independent inspector checking a used car before you buy it.\nThe law requires most companies above a small size to have one." },
        { h: "Who appoints, who hears", t: "External auditors are appointed by the **shareholders**, usually on the board's or audit committee's recommendation, and **report to the shareholders**. They must be suitably qualified and **independent** of the company.", e: "Who hires the external auditor? Not the managers being checked, but the owners: the **shareholders** vote to appoint the auditor, usually after the board or its **audit committee** (a group of directors who oversee reporting and control) recommends a firm.\nThe auditor then **reports to the shareholders**, not to the managers. This matters, because the audit exists to protect the owners.\nThe auditor must be properly qualified, and **independent**: with no ties to the company that could bias the work." },
        { h: "External scope", t: "Set by **law** and **auditing standards**, not by management. Auditors seek **reasonable assurance**, not certainty. Preventing and detecting fraud is **management's** responsibility, not the auditor's main aim.", e: "What an external audit covers is set by **law** and by **auditing standards** (official rules on how to audit), not by the managers. The managers cannot say, 'Do not look at the stock.'\nAuditors check samples, not every single transaction, so they give **reasonable assurance**: a high, but not total, level of confidence. It is not certainty.\nFinding fraud is not the auditor's main aim. Preventing and detecting fraud is **management's** job, through its own controls. The auditor checks whether the reports are fair." },
        { h: "Internal audit", t: "An **independent review** function inside the organisation that examines and improves its **internal controls**, **risk management** and **governance**, and its **value for money**. Usually not required by law.", e: "A large hotel chain has its own team of checkers who work inside the company. This is **internal audit**: an **independent review** function inside the organisation.\nIt looks at whether the checks in daily work (**internal controls**) work, how the company handles risks (**risk management**) and how it is directed and controlled (**governance**). It also checks **value for money**: whether money is spent well.\nIts aim is to find weak spots and help fix them. Unlike external audit, the law usually does not require it." },
        { h: "Who appoints, who hears", t: "Internal auditors are appointed by **management** or the board and may be employees or an **outsourced** firm. To stay independent they should **report to the audit committee**, not to the managers they review.", e: "Internal auditors are hired by **management** or the **board** (the directors). They can be the company's own employees, or an outside firm paid to do the work (**outsourced**).\nBut there is a danger. If an internal auditor reports to the sales manager whose department they are checking, they may hold back bad news. So, to stay independent, they should **report to the audit committee**, a group of directors (usually not the managers) who oversee control, instead of to the managers they review." },
        { h: "Internal scope", t: "Set by **management and the audit committee**: financial, **operational**, **compliance** and **information technology (IT)** audits and **value for money** reviews (economy, efficiency, effectiveness). It covers all activities, not only the accounts.", e: "What internal audit looks at is decided by **management and the audit committee**, not by law. It is wide. **Financial** audits check money records. **Operational** audits check how work is done, such as in a warehouse. **Compliance** audits check that laws and rules are followed. **Information technology** (IT) audits check computer systems.\n**Value for money** reviews ask three questions: **economy** (did we pay a low price?), **efficiency** (did we get much out for what we put in?) and **effectiveness** (did we reach the goal?). It covers all activities, not only the accounts." },
        { h: "Independence", t: "External auditors must have no financial interest in, job with or close personal tie to the client. Internal auditors need **no operational duties** in the areas audited and a **direct line to the audit committee**.", e: "An auditor who owns shares in the client, works for it, or is a close friend of its finance director may be tempted to go easy. So external auditors must have **no financial interest** in the client, no job with it and no close personal tie to it.\nInternal auditors work for the company, so the rules differ. They must have **no operational duties** in the areas they audit: a person who runs the payroll should not audit the payroll. And they need a **direct line to the audit committee**, so they can report problems without passing through the managers involved." },
        { h: "Working together", t: "External auditors may **use** internal audit work as evidence, but they stay **solely responsible** for their opinion. Internal audit never replaces the statutory external audit.", e: "Internal audit may already have tested, for example, the controls over the shop tills. The external auditors may **use** this work as evidence, after checking it is good enough, which saves time and repeat work.\nBut the external auditors stay **solely responsible**, fully and alone, for their opinion. They cannot say, 'Internal audit checked it, so blame them.'\nAnd internal audit never replaces the **statutory** external audit, the one required by law. Where the law requires an external audit, a company with internal audit must still have it." }
      ],
      visual: {
        kind: "compare", title: "External and internal audit",
        cols: ["External audit", "Internal audit"],
        rows: [
          { h: "Purpose", cells: ["Opinion on the financial statements", "Review controls, risks and operations"] },
          { h: "Appointed by", cells: ["Shareholders", "Management or the board"] },
          { h: "Reports to", cells: ["Shareholders", "Audit committee, ideally"] },
          { h: "Scope set by", cells: ["Law and auditing standards", "Management and the audit committee"] },
          { h: "Required by law?", cells: ["Yes, for most companies", "Usually not"] },
          { h: "Staff", cells: ["Independent outside firm", "Employees or an outsourced firm"] }
        ]
      },
      terms: [
        { t: "External audit", d: "An independent examination of the financial statements leading to an opinion for the shareholders." },
        { t: "True and fair view", d: "The financial statements are free of material error (an error large enough to change a reader's view) and fairly present the company's results and position." },
        { t: "Reasonable assurance", d: "A high, but not absolute, level of confidence that the financial statements are free of material error (an error large enough to change a reader's view)." },
        { t: "Internal audit", d: "A review function within the organisation that examines and improves controls, risk management and governance." },
        { t: "Audit committee", d: "A board committee of independent non-executive directors (board members who do not manage the business day to day) that oversees financial reporting, internal audit and external audit." },
        { t: "Value for money audit", d: "A review of whether resources are used with economy, efficiency and effectiveness." },
        { t: "Compliance audit", d: "A check that the organisation follows laws, regulations and its own policies." }
      ],
      example: {
        scenario: "Fenwick Leisure plc's internal audit team, led by Grace, reports to the finance director, who also runs payroll. Grace finds weak payroll controls; the finance director asks her to leave them out of her report.",
        steps: [
          "Problem: Grace reports to the manager whose area she has audited, so her independence is weakened.",
          "Fix: internal audit should report directly to the audit committee and have no operational duties.",
          "External audit: the firm appointed by the shareholders forms its own opinion on the financial statements.",
          "The external auditors may use internal audit's payroll work, but only if they judge it reliable."
        ],
        answer: "Fenwick should move internal audit's reporting line to the audit committee so that findings like Grace's reach the board."
      },
      traps: [
        { wrong: "External auditors work for the directors.", right: "They are appointed by, and report to, the shareholders." },
        { wrong: "A clean audit report guarantees there is no fraud.", right: "An audit gives reasonable, not absolute, assurance; preventing fraud is management's job." },
        { wrong: "Internal auditors cannot be employees.", right: "They usually are; independence comes from reporting lines and having no operational duties." },
        { wrong: "Internal audit checks only the accounts.", right: "It also reviews operations, compliance, information technology (IT) and value for money." }
      ],
      check: {
        q: "To whom do the external auditors of a company report their opinion?",
        options: ["The finance director", "The internal auditors", "The shareholders"],
        answer: 2,
        why: "External auditors are appointed by the shareholders and report to them on whether the financial statements give a true and fair view."
      }
    }
  },
  questions: [
    // c2a: what the accounting function contributes to policies, procedures and performance
    {
      id: "c2a-01", o: "c2a", type: "mc", marks: 1, diff: 1,
      stem: "A written set of steps saying how supplier invoices are checked, approved and paid is a financial ________.\nWhich word correctly completes this sentence?",
      options: ["policy", "procedure", "standard"],
      answer: 1,
      wrong: { 0: "A policy is the rule or principle (for example, pay suppliers within 30 days); the steps that carry it out are a procedure.", 2: "Standards, such as accounting standards, are set outside the organisation and govern reporting, not internal steps." },
      why: "A procedure sets out how a task is done, step by step, so that the organisation's policies are followed and controls are applied at each stage.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-02", o: "c2a", type: "mc", marks: 1, diff: 1,
      stem: "In most companies, the accounting function is led at board level by the ________.\nWhich words correctly complete this sentence?",
      options: ["finance director", "financial controller", "head of internal audit"],
      answer: 0,
      wrong: { 1: "The financial controller runs the accounts under the finance director and is not usually a board member.", 2: "Internal audit reviews the function independently; it does not lead it." },
      why: "The finance director (or chief financial officer) is the board member responsible for accounting, finance and treasury; the financial controller and treasurer report to that person.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-03", o: "c2a", type: "mr", marks: 1, diff: 1,
      stem: "Which TWO of the following show the accounting function supporting the sales function?",
      options: ["Running credit checks on new customers", "Raising invoices and chasing overdue debts", "Interviewing candidates for sales jobs"],
      answer: [0, 1],
      wrong: { 2: "Recruiting staff is the work of human resources, with the sales manager, not of accounting." },
      why: "Accounting supports sales by checking that new customers can pay, setting credit limits, invoicing and collecting what customers owe.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-04", o: "c2a", type: "mc", marks: 1, diff: 1,
      stem: "The accounting function's role is limited to recording transactions that have already happened.\nIs this statement true or false?",
      options: ["True", "False"],
      answer: 1,
      wrong: { 0: "Recording is only one part: accounting also sets policies and procedures, builds controls, plans, measures performance and informs decisions." },
      why: "Besides recording, the accounting function proposes financial policies, writes procedures with controls, produces budgets and performance reports and gives information for decisions.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-05", o: "c2a", type: "match", marks: 1, diff: 1,
      stem: "Match each task of the accounting function to the function it mainly supports.",
      rows: ["Paying staff using records of hours and pay rates", "Costing each batch the factory makes", "Working out the profit earned by each advertising campaign"],
      cols: ["Human resources", "Production", "Marketing"],
      answer: [0, 1, 2],
      why: "Payroll uses the staff and pay records kept by human resources (HR); costing batches helps production control its costs; analysing campaign profit helps marketing judge its spending.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-06", o: "c2a", type: "mc", marks: 1, diff: 2,
      stem: "Comparing actual results with targets and reporting the differences to managers is the accounting function's contribution to ________.\nWhich word correctly completes this sentence?",
      options: ["recruitment", "compliance", "performance"],
      answer: 2,
      wrong: { 0: "Recruitment is the work of human resources.", 1: "Compliance means meeting legal and regulatory duties, such as keeping records and filing tax returns." },
      why: "Budgets, variance reports and key performance indicators measure performance against targets so that managers can see where to act.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-07", o: "c2a", type: "mc", marks: 2, diff: 2,
      stem: "Mira, finance director of Holloway Foods, finds that departments buy from any supplier they choose without approval, and that some invoices have been paid twice. Which response by the accounting function best deals with both problems?",
      options: [
        "Ask the external auditors to look for duplicate payments at each year end",
        "Move all the purchasing staff into the finance department",
        "Pay every supplier only once a quarter to cut the number of payments",
        "Set approval limits and match each invoice to an order before paying"
      ],
      answer: 3,
      wrong: { 0: "A year-end check finds problems after the money has gone and is not a control inside the purchasing process.", 1: "Moving staff changes the structure but adds no approval or checking step.", 2: "Paying less often harms supplier relations and still does not stop an invoice being paid twice." },
      why: "Authorisation limits stop unapproved buying, and matching each invoice to an approved order before payment stops duplicates. Accounting contributes by setting policy and building controls into the procedure.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-08", o: "c2a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the accounting function true or false?",
      rows: [
        "It helps the organisation meet its duties under tax and company law",
        "It decides alone which financial policies the organisation adopts",
        "It provides information for decisions such as setting prices",
        "It protects assets through controls such as bank reconciliations"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "Accounting keeps records, files returns and prepares compliant statements, informs decisions and protects assets with controls. It proposes and monitors financial policies, but the board approves them.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-09", o: "c2a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are controls the accounting function would introduce to safeguard cash?",
      options: [
        "Regular bank reconciliations",
        "Separating the recording of cash from its handling",
        "A target for sales growth",
        "A marketing budget for each region",
        "A higher bonus for sales staff"
      ],
      answer: [0, 1],
      wrong: { 2: "A sales target measures performance; it does not protect cash.", 3: "A marketing budget plans spending but does not protect the cash held.", 4: "Bonuses motivate staff; they are not a control over cash." },
      why: "Bank reconciliations detect missing or wrongly recorded cash, and segregation of duties means one person cannot both take cash and hide it in the records.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-10", o: "c2a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct?\n(1) A financial policy sets out the rules and principles the organisation follows.\n(2) A financial procedure sets out, step by step, how a task is carried out.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: that is what a procedure is.", 1: "Statement 1 is also correct: that is what a policy is.", 3: "Both statements correctly describe policies and procedures." },
      why: "Policies state what the organisation intends and the rules it follows, such as credit terms. Procedures state how those rules are carried out in practice, with controls at each step.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-11", o: "c2a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT usually a contribution of the accounting function to performance?",
      options: [
        "Preparing variance reports against the budget",
        "Agreeing key performance indicators with managers",
        "Designing the company's advertising campaigns",
        "Analysing the profitability of each product"
      ],
      answer: 2,
      wrong: { 0: "Variance reports are a main way accounting measures performance.", 1: "Accountants help choose and report key performance indicators.", 3: "Product profitability analysis tells managers where performance is strong or weak." },
      why: "Accounting measures and reports performance through budgets, variances, key performance indicators (KPIs) and profitability analysis. Designing advertising is marketing's work, though accounting may report on what campaigns cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-12", o: "c2a", type: "mc", marks: 1, diff: 2,
      stem: "Tom, an accountant at Wexford Tools, joins the sales director's planning meetings to advise on prices and margins. This way of working is called ________.\nWhich words correctly complete this sentence?",
      options: ["business partnering", "segregation of duties", "financial reporting"],
      answer: 0,
      wrong: { 1: "Segregation of duties splits tasks between people as a control; it is not about advising managers.", 2: "Financial reporting produces statements for external users, not advice in planning meetings." },
      why: "Business partnering means accountants work alongside managers in other functions, bringing financial information into their plans and decisions.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-13", o: "c2a", type: "mc", marks: 2, diff: 3,
      stem: "The accounting team at Brightwater Clinics finds that one clinic's cost per patient is far above that of the others. Which action makes the most useful contribution to performance?",
      options: [
        "Explain the gap to the clinic manager and agree actions",
        "Record the costs accurately in the annual accounts",
        "Cut the clinic's budget without discussing it",
        "Check with the tax authority that the costs are allowable"
      ],
      answer: 0,
      wrong: { 1: "Accurate recording is needed, but on its own it does nothing to improve the clinic's performance.", 2: "Cutting the budget without finding the cause may harm patient care and does not fix the problem.", 3: "Tax treatment does not explain or reduce the clinic's high costs." },
      why: "Performance improves when accounting turns figures into information managers can act on: finding the cause of the gap with the manager and agreeing actions.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-14", o: "c2a", type: "match", marks: 2, diff: 2,
      stem: "Match each policy or procedure to the area of the business it mainly controls.",
      rows: ["Approving overtime before it is worked", "Credit limits for new customers", "Rules for counting inventory at the year end", "Authorisation limits for purchase orders"],
      cols: ["Sales", "Purchasing", "Payroll", "Inventory"],
      answer: [2, 0, 3, 1],
      why: "Overtime approval controls payroll costs; credit limits control sales on credit; count rules make inventory records reliable; order limits control what is bought and who may commit the business to spend.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-15", o: "c2a", type: "mr", marks: 1, diff: 2,
      stem: "Which TWO of the following are legal duties that the accounting function helps the organisation to meet?",
      options: ["Keeping proper accounting records", "Filing tax returns on time", "Reaching the year's sales target"],
      answer: [0, 1],
      wrong: { 2: "A sales target is a performance aim set by management, not a legal duty." },
      why: "Law requires businesses to keep adequate records and to file tax returns on time. The accounting function keeps the records and prepares the returns.",
      rev: ['solve', 'fact']
    },

    // c2b: financial accounting: recording, coding, processing and financial statements
    {
      id: "c2b-01", o: "c2b", type: "mc", marks: 1, diff: 1,
      stem: "Transactions are first recorded in ________ before being posted to the ledgers.\nWhich words correctly complete this sentence?",
      options: ["books of prime entry", "the trial balance", "the financial statements"],
      answer: 0,
      wrong: { 1: "The trial balance lists ledger balances after posting, so it comes later.", 2: "Financial statements are prepared from the ledgers at the end of the process." },
      why: "Day books, the cash book, the petty cash book and the journal are the books of prime entry: the first record of each transaction, from which totals are posted to the ledgers.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-02", o: "c2b", type: "mc", marks: 1, diff: 1,
      stem: "Which document does a seller issue to reduce the amount a customer owes after goods are returned?",
      options: ["A purchase order", "A delivery note", "A credit note"],
      answer: 2,
      wrong: { 0: "A purchase order is issued by a buyer to order goods.", 1: "A delivery note goes with goods sent and records what was delivered, not a reduction in the debt." },
      why: "A credit note cancels all or part of an invoice, for example for returned or faulty goods, so the customer owes less.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-03", o: "c2b", type: "match", marks: 2, diff: 2,
      stem: "Match each transaction to the book of prime entry in which it is first recorded.",
      rows: ["Money received from a customer by bank transfer", "Correction of an error in a ledger account", "A sale of goods on credit", "A purchase of goods on credit"],
      cols: ["Sales day book", "Purchase day book", "Cash book", "Journal"],
      answer: [2, 3, 0, 1],
      why: "Bank receipts and payments go in the cash book; credit sales in the sales day book; credit purchases in the purchase day book; anything else, such as corrections, in the journal.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-04", o: "c2b", type: "mr", marks: 1, diff: 2,
      stem: "Which TWO of the following are benefits of coding transactions?",
      options: ["Items are classified consistently", "Totals can be analysed by account or cost centre", "Errors on source documents are corrected"],
      answer: [0, 1],
      wrong: { 2: "Coding does not correct a wrong document; a wrong code adds an error of its own." },
      why: "Codes from a chart of accounts make sure the same kind of item always goes to the same place and let totals be analysed quickly by account, department or product.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-05", o: "c2b", type: "mc", marks: 1, diff: 2,
      stem: "A trial balance whose debit and credit totals agree proves that the ledgers contain no errors.\nIs this statement true or false?",
      options: ["True", "False"],
      answer: 1,
      wrong: { 0: "Some errors leave the totals equal, such as a transaction left out completely or posted to the wrong account of the same type." },
      why: "A trial balance only checks that debits equal credits. Errors of omission, commission, principle and compensating errors do not stop it balancing.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-06", o: "c2b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following errors would make the debit and credit totals of a trial balance disagree?",
      options: [
        "A sales invoice left out of the books completely",
        "A purchase posted to the wrong supplier's account",
        "Both sides of an entry recorded at the same wrong amount",
        "A debit entry posted with no matching credit entry"
      ],
      answer: 3,
      wrong: { 0: "If nothing is recorded, neither debit nor credit is posted, so the totals still agree.", 1: "The debit and credit are both posted, just to the wrong personal account, so the totals agree.", 2: "Debit and credit are equal, though wrong, so the totals still agree." },
      why: "The trial balance fails to balance only when debits and credits posted differ, as with a one-sided entry. Errors that affect both sides equally are not revealed.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-07", o: "c2b", type: "mc", marks: 1, diff: 1,
      stem: "The statement that shows a company's assets, liabilities and equity at the end of its financial year is the ________.\nWhich words correctly complete this sentence?",
      options: ["statement of profit or loss", "statement of cash flows", "statement of financial position"],
      answer: 2,
      wrong: { 0: "The statement of profit or loss shows income and expenses for the year, not assets and liabilities.", 1: "The statement of cash flows shows cash in and out over the year." },
      why: "The statement of financial position is a snapshot at one date of what the company owns (assets), owes (liabilities) and the owners' interest (equity).",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-08", o: "c2b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about financial accounting true or false?",
      rows: [
        "Its main users are outside the organisation",
        "Companies are required by law to produce it",
        "It is presented in whatever format managers prefer",
        "It mainly reports what has already happened"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "Financial accounts are prepared for external users, are required by law for companies, follow formats set by law and accounting standards, and mainly report past results.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-09", o: "c2b", type: "mc", marks: 2, diff: 2,
      stem: "Lena, an accounts clerk at Pargeter Ltd, receives an invoice for office paper ordered by the sales office. She enters account code 5100 (stationery) and cost centre code 30 (sales office). What is the main purpose of entering both codes?",
      options: [
        "To show what was bought and which department incurred the cost",
        "To tell the supplier how soon Pargeter will pay the invoice",
        "To prove that the paper ordered was actually delivered",
        "To work out the sales tax charged on the invoice"
      ],
      answer: 0,
      wrong: { 1: "Codes are for Pargeter's own records; payment timing follows its terms with the supplier.", 2: "Delivery is proved by matching the invoice to a goods received note, not by coding.", 3: "Sales tax is shown on the invoice; codes classify the cost." },
      why: "The account code classifies the type of expense; the cost centre code records which department incurred it. Together they let costs be analysed by type and by department.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-10", o: "c2b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are prepared by the financial accounting function mainly for external users?",
      options: [
        "Statement of profit or loss",
        "Monthly variance report for each department",
        "Statement of cash flows",
        "Cost per unit of each product",
        "Cash budget for next quarter"
      ],
      answer: [0, 2],
      wrong: { 1: "Variance reports are management accounting information for internal managers.", 3: "Unit costs are produced by management accounting for pricing and control.", 4: "A cash budget is an internal planning document." },
      why: "The statement of profit or loss and the statement of cash flows are part of the annual financial statements prepared for shareholders and other external users.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-11", o: "c2b", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following statements is/are correct?\n(1) The payables ledger holds a separate account for each credit customer.\n(2) A bank reconciliation compares the cash book balance with the bank statement and explains the differences.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false and statement 2 is correct, so the answer is the reverse.", 2: "Statement 1 is false: the payables ledger holds suppliers' accounts; customers are in the receivables ledger.", 3: "Statement 2 is correct: that is what a bank reconciliation does." },
      why: "Customers' balances are kept in the receivables ledger and suppliers' in the payables ledger. A bank reconciliation explains differences between the cash book and the bank statement, such as uncleared cheques.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-12", o: "c2b", type: "mc", marks: 1, diff: 1,
      stem: "Ravi records every receipt and payment that passes through Kestrel Ltd's bank account. Which book of prime entry is he keeping?",
      options: ["The cash book", "The journal", "The sales day book"],
      answer: 0,
      wrong: { 1: "The journal records items that fit no other book, such as corrections.", 2: "The sales day book lists credit sales invoices, not money received." },
      why: "The cash book records all receipts into and payments out of the bank account, as well as cash.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-13", o: "c2b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following best describes double-entry bookkeeping?",
      options: [
        "Each transaction is recorded as a debit and an equal credit",
        "Each transaction is recorded twice in the same account",
        "Each transaction is recorded by two different members of staff",
        "Each transaction is recorded in a day book and on the bank statement"
      ],
      answer: 0,
      wrong: { 1: "The two entries go to different accounts, one debit and one credit.", 2: "Double entry is about accounts, not people; using two people is segregation of duties.", 3: "The bank statement is prepared by the bank, not part of the business's own double entry." },
      why: "Every transaction has two sides, so it is entered as a debit in one account and an equal credit in another. This keeps total debits equal to total credits.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-14", o: "c2b", type: "mc", marks: 1, diff: 2,
      stem: "A statement of profit or loss reports a company's ________ for a period.\nWhich words correctly complete this sentence?",
      options: ["cash balance", "financial position", "financial performance"],
      answer: 2,
      wrong: { 0: "The cash balance appears in the statement of financial position; cash movements are in the statement of cash flows.", 1: "Financial position, at a date, is shown by the statement of financial position." },
      why: "The statement of profit or loss sets income against expenses for the period to show the profit or loss made: the company's financial performance.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-15", o: "c2b", type: "mr", marks: 1, diff: 1,
      stem: "Which TWO of the following are source documents?",
      options: ["A sales invoice", "A trial balance", "A credit note from a supplier"],
      answer: [0, 2],
      wrong: { 1: "A trial balance is drawn up from the ledgers; it is not evidence of a transaction." },
      why: "Source documents are the evidence of transactions from which they are recorded, such as invoices, credit notes and receipts.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-16", o: "c2b", type: "match", marks: 1, diff: 2,
      stem: "Match each ledger to what it holds.",
      rows: ["Receivables ledger", "General (nominal) ledger"],
      cols: ["An account for each credit customer", "An account for each type of income, expense, asset and liability", "An account for each credit supplier"],
      answer: [0, 1],
      why: "The receivables ledger keeps each credit customer's balance; the general ledger holds the accounts from which the trial balance and financial statements are drawn. Suppliers are in the payables ledger.",
      rev: ['solve', 'fact']
    },

    // c2c: management accounting: costing, information for decisions, budgets and budgetary control
    {
      id: "c2c-01", o: "c2c", type: "mc", marks: 1, diff: 1,
      stem: "Management accounting information is produced mainly for ________.\nWhich words correctly complete this sentence?",
      options: ["the organisation's managers", "shareholders and lenders", "the tax authority"],
      answer: 0,
      wrong: { 1: "Shareholders and lenders rely mainly on the published financial statements.", 2: "The tax authority receives tax returns based on the financial accounts." },
      why: "Management accounting serves internal users: it helps managers plan, control and make decisions.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-02", o: "c2c", type: "match", marks: 2, diff: 2,
      stem: "Kerrow Furniture makes wooden tables. Classify each of its costs as direct or indirect.",
      rows: ["Timber used in each table", "Wages of the factory cleaner", "Wages of the joiners who make the tables", "Rent of the factory"],
      cols: ["Direct cost", "Indirect cost"],
      answer: [0, 1, 0, 1],
      why: "Timber and joiners' wages can be traced to each table, so they are direct. Cleaning and rent benefit all production and cannot be traced to one table, so they are overheads.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-03", o: "c2c", type: "mc", marks: 1, diff: 1,
      stem: "Companies are required by law to prepare management accounts in a standard format.\nIs this statement true or false?",
      options: ["True", "False"],
      answer: 1,
      wrong: { 0: "No law requires management accounts; they are prepared by choice in whatever form suits managers." },
      why: "Management accounting is internal and optional, so its content, format and frequency are chosen to meet managers' needs, unlike the statutory financial statements.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-04", o: "c2c", type: "mc", marks: 2, diff: 2,
      stem: "Ashby Laundry budgeted to wash 2,000 loads, with detergent costing $1 per load. It actually washed 2,500 loads and spent $2,300 on detergent. Comparing actual cost with a budget flexed to the actual activity, what is the detergent variance?",
      options: ["$300 adverse", "$500 favourable", "$200 adverse", "$200 favourable"],
      answer: 3,
      wrong: { 0: "This compares actual cost with the original budget of $2,000, ignoring the extra loads.", 1: "$500 is the change in budgeted cost caused by the extra 500 loads, not a variance against actual.", 2: "The size is right but actual cost is below the flexed budget, so the variance is favourable." },
      why: "Flexed budget: 2,500 loads x $1 = $2,500. Actual cost $2,300 is $200 less, so the variance is $200 favourable.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-05", o: "c2c", type: "mr", marks: 1, diff: 2,
      stem: "Hedda prepares the annual budget for Ostley Ltd. Which TWO of the following does the budget help Ostley to do?",
      options: ["Coordinating the plans of different departments", "Communicating targets to managers", "Meeting a legal duty to publish forecasts"],
      answer: [0, 1],
      wrong: { 2: "There is no general legal duty to publish budgets; they are internal plans." },
      why: "Budgets make managers plan ahead, coordinate departments, communicate targets, authorise spending and provide a yardstick for control and motivation.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-06", o: "c2c", type: "mc", marks: 1, diff: 1,
      stem: "A variance is ________ when the actual result is worse than the budget.\nWhich word correctly completes this sentence?",
      options: ["adverse", "favourable", "flexed"],
      answer: 0,
      wrong: { 1: "A favourable variance is one where the actual result is better than budget.", 2: "Flexing restates a budget at actual activity; it does not describe a variance." },
      why: "Adverse variances (costs above budget, or revenue below it) reduce profit compared with the plan; favourable ones increase it.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-07", o: "c2c", type: "match", marks: 2, diff: 2,
      stem: "Match each manager to the type of responsibility centre they run.",
      rows: [
        "Head of payroll, judged on the department's running costs",
        "Manager of a hotel, judged on its profit",
        "Head of a division, judged on profit against the capital invested",
        "Manager of a shop, judged on its sales less its costs"
      ],
      cols: ["Cost centre", "Profit centre", "Investment centre"],
      answer: [0, 1, 2, 1],
      why: "A cost centre manager controls costs only; a profit centre manager controls costs and revenues; an investment centre manager also controls the capital invested, so is judged on return on that capital.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-08", o: "c2c", type: "mc", marks: 2, diff: 3,
      stem: "Joanna, management accountant at Pellow Engineering, is deciding whether to accept a one-off order. It would use a machine bought two years ago for $40,000, materials that must be bought for $3,000, and spare labour time that is paid for anyway. Which cost is relevant to the decision?",
      options: [
        "The $40,000 paid for the machine",
        "Depreciation of the machine",
        "The $3,000 of materials to be bought",
        "The wages of the spare labour"
      ],
      answer: 2,
      wrong: { 0: "The machine has already been paid for: a sunk cost that the decision cannot change.", 1: "Depreciation spreads a past cost; it is not a future cash flow caused by the order.", 3: "The labour is paid whether or not the order is taken, so its cost does not change." },
      why: "Relevant costs are future cash flows that change because of the decision. Only the $3,000 of new materials will be spent because the order is accepted.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-09", o: "c2c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are features of management accounting rather than financial accounting?",
      options: [
        "It may include forecasts and plans",
        "It must follow accounting standards",
        "It is produced as often as managers need it",
        "It is mainly for shareholders",
        "It must be audited"
      ],
      answer: [0, 2],
      wrong: { 1: "Accounting standards govern financial statements; management accounts can use any basis.", 3: "Shareholders are the main users of financial accounts.", 4: "The statutory audit covers financial statements, not internal management reports." },
      why: "Management accounting looks ahead as well as back and is produced when managers need it (weekly, monthly or for one decision). Standards, audit and shareholders belong to financial accounting.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-10", o: "c2c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct?\n(1) Budgetary control compares actual results with the budget so that significant variances can be investigated.\n(2) Every adverse variance shows that the manager responsible has performed badly.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 1 is correct and statement 2 is not, so the answer is the reverse.", 2: "Statement 2 is false: an adverse variance may come from causes outside the manager's control or from a poor budget.", 3: "Statement 1 is correct: it describes budgetary control." },
      why: "Budgetary control is a feedback loop: compare, investigate, act. A variance is a signal to investigate, not proof of poor performance; prices, volume or an unrealistic budget may explain it.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-11", o: "c2c", type: "mc", marks: 1, diff: 1,
      stem: "For a taxi firm, which of the following costs is most likely to be variable?",
      options: ["Insurance of the cars", "Fuel", "Rent of the office"],
      answer: 1,
      wrong: { 0: "Insurance is paid for a period whatever the distance driven, so it is fixed.", 2: "Office rent stays the same however many journeys are made, so it is fixed." },
      why: "Fuel used rises and falls with the number of miles driven, so total fuel cost varies with activity.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-12", o: "c2c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following decisions is a management accountant LEAST likely to support with relevant cost information?",
      options: [
        "Whether to make a component or buy it in",
        "Whether to accept a special order at a low price",
        "Which candidate to hire as receptionist",
        "Whether to close a loss-making product line"
      ],
      answer: 2,
      wrong: { 0: "Make-or-buy is a classic relevant cost decision.", 1: "Special orders are judged by comparing extra revenue with the extra costs.", 3: "Closing a product line needs the costs and revenues that would actually be lost or saved." },
      why: "Relevant costing compares the future cash flows of financial choices. Choosing between candidates turns on skills and fit, judged by the recruiting manager and human resources (HR).",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-13", o: "c2c", type: "mc", marks: 1, diff: 2,
      stem: "Money already spent that no decision can change, such as last year's market research, is a ________ cost.\nWhich word correctly completes this sentence?",
      options: ["relevant", "sunk", "variable"],
      answer: 1,
      wrong: { 0: "Relevant costs are future costs that change with the decision, the opposite of this.", 2: "A variable cost changes with activity; this cost has already been paid." },
      why: "Sunk costs are past costs. Because they will not change whatever is decided, they are ignored when making decisions.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-14", o: "c2c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about budgets and budgetary control true or false?",
      rows: [
        "A flexed budget restates the budget at the actual level of activity",
        "Budgetary control is a form of feedback control",
        "A budget is a plan expressed in money for a future period",
        "Once approved, a budget can never be revised"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 0, 1],
      why: "Flexing adjusts a budget to actual activity; comparing results with plan and acting on the difference is feedback control; a budget is a money plan for a future period. Budgets can be revised when conditions change, for example as rolling budgets.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-15", o: "c2c", type: "mc", marks: 1, diff: 1,
      stem: "Owen leads the costing team at Linmoor Dairies, working out how much each litre of yoghurt costs to make. Which part of the accounting function is Owen in?",
      options: ["Treasury", "Financial accounting", "Management accounting"],
      answer: 2,
      wrong: { 0: "Treasury manages cash, funding and financial risk.", 1: "Financial accounting records transactions and prepares statements for external users." },
      why: "Costing products and services is a core management accounting task: it supports pricing, control and decisions.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-16", o: "c2c", type: "mr", marks: 1, diff: 2,
      stem: "Which TWO of the following costs of a bakery are fixed over a year, whatever the number of loaves baked?",
      options: ["Rent of the bakery", "Flour", "Salary of the bakery manager"],
      answer: [0, 2],
      wrong: { 1: "Flour used rises with the number of loaves, so it is a variable cost." },
      why: "Rent and a manager's salary stay the same in total over a range of output, so they are fixed; materials such as flour vary with output.",
      rev: ['solve', 'fact']
    },

    // c2d: finance and treasury: tax, finance, working capital, treasury and risk
    {
      id: "c2d-01", o: "c2d", type: "mc", marks: 1, diff: 1,
      stem: "Making sure the organisation has enough cash to pay its debts as they fall due is managing its ________.\nWhich word correctly completes this sentence?",
      options: ["liquidity", "profitability", "gearing"],
      answer: 0,
      wrong: { 1: "Profitability is how much profit is earned; a profitable business can still lack cash.", 2: "Gearing is the mix of debt and equity in the organisation's finance." },
      why: "Liquidity is the ability to meet debts when due. Treasury manages it through cash budgets, borrowing facilities and control of working capital.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-02", o: "c2d", type: "mr", marks: 1, diff: 1,
      stem: "Which TWO of the following are sources of long-term finance?",
      options: ["Issuing new shares", "A five-year bank loan", "Paying suppliers late"],
      answer: [0, 1],
      wrong: { 2: "Delaying payments gives only short-term cash and harms supplier relations; it is not long-term finance." },
      why: "Long-term finance funds growth and non-current assets: equity (new shares, retained profits) and long-term debt such as loans and bonds.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-03", o: "c2d", type: "mc", marks: 1, diff: 2,
      stem: "Arranging a company's affairs within the law so that it pays less tax is tax evasion.\nIs this statement true or false?",
      options: ["True", "False"],
      answer: 1,
      wrong: { 0: "Reducing tax within the law is avoidance; evasion is illegal, such as hiding income." },
      why: "Tax avoidance uses the law to reduce tax and is legal. Tax evasion is paying less than is due by illegal means, such as concealing income or inventing expenses.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-04", o: "c2d", type: "match", marks: 2, diff: 2,
      stem: "Match each event to the financial risk it shows.",
      rows: [
        "A customer goes into liquidation owing money",
        "The euro falls before a customer pays a euro invoice",
        "The bank raises the rate on a variable-rate loan",
        "Suppliers cannot be paid because cash is tied up in inventory"
      ],
      cols: ["Currency risk", "Interest rate risk", "Credit risk", "Liquidity risk"],
      answer: [2, 0, 1, 3],
      why: "Non-payment by a customer is credit risk; a fall in the currency of an invoice is currency risk; a higher rate on floating-rate debt is interest rate risk; being unable to pay debts when due is liquidity risk.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-05", o: "c2d", type: "mc", marks: 2, diff: 2,
      stem: "Selwyn Toys Ltd sells to a German retailer that will pay 200,000 euros in three months. Hari, the treasurer, fears the euro will weaken in that time. Which action would best reduce this risk?",
      options: [
        "Take out a variable-rate loan in the home currency",
        "Give the retailer a longer period of credit",
        "Hold more inventory in the German warehouse",
        "Agree a forward contract to sell the euros at a fixed rate"
      ],
      answer: 3,
      wrong: { 0: "A variable-rate loan adds interest rate risk and does nothing about the euro receipt.", 1: "Longer credit leaves the euros exposed for even longer.", 2: "More inventory ties up cash and does not affect the value of the euro receipt." },
      why: "A forward contract fixes today the rate at which the euros will be exchanged in three months, so a fall in the euro no longer reduces what Selwyn receives. This is hedging.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-06", o: "c2d", type: "mc", marks: 1, diff: 2,
      stem: "Growing sales faster than the finance available, so that a profitable business runs short of cash, is called ________.\nWhich word correctly completes this sentence?",
      options: ["overcapitalisation", "hedging", "overtrading"],
      answer: 2,
      wrong: { 0: "Overcapitalisation is the opposite: too much working capital, tied up and earning little.", 1: "Hedging reduces exposure to changes in rates or prices." },
      why: "Overtrading happens when growth needs more inventory and receivables than the business can finance, so cash runs out even though sales and profits are rising.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-07", o: "c2d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are advantages of a group running one central treasury rather than a treasury in each subsidiary?",
      options: [
        "Surplus cash in one subsidiary can cover a shortfall in another",
        "Larger loans can be arranged at better rates",
        "Local managers can react faster to local conditions",
        "Each subsidiary keeps full control of its own cash",
        "Treasury staff know each local bank more closely"
      ],
      answer: [0, 1],
      wrong: { 2: "Faster local response is an advantage of decentralised treasuries.", 3: "Under a central treasury subsidiaries give up control of their cash.", 4: "Close knowledge of local banks is an advantage of local treasuries." },
      why: "A central treasury pools cash so that surpluses offset deficits, avoiding needless overdraft interest, and borrows in larger amounts at better rates. It also concentrates expertise.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-08", o: "c2d", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following statements is/are correct?\n(1) Collecting money from customers sooner shortens the working capital cycle.\n(2) Taking longer to pay suppliers, within the agreed terms, shortens the working capital cycle.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: paying later keeps cash in the business longer.", 1: "Statement 1 is also correct: cash comes back from customers sooner.", 3: "Both actions reduce the time cash is tied up." },
      why: "The cycle is the time between paying for inputs and receiving cash from customers: inventory days plus receivable days less payable days. Faster collection and slower payment, within terms, both shorten it.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-09", o: "c2d", type: "match", marks: 2, diff: 2,
      stem: "Is each of the following tasks normally part of the treasury function?",
      rows: [
        "Investing a short-term cash surplus",
        "Negotiating an overdraft facility with the bank",
        "Posting sales invoices to the receivables ledger",
        "Hedging the risk of a rise in interest rates"
      ],
      cols: ["Yes", "No"],
      answer: [0, 0, 1, 0],
      why: "Treasury manages cash, borrowing and financial risk: investing surpluses, arranging facilities and hedging. Posting invoices is recording work done by financial accounting.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-10", o: "c2d", type: "mc", marks: 1, diff: 1,
      stem: "Femi deliberately leaves some cash sales out of his shop's tax return so that he pays less tax. This is:",
      options: ["tax planning", "tax avoidance", "tax evasion"],
      answer: 2,
      wrong: { 0: "Tax planning arranges affairs lawfully to reduce tax.", 1: "Avoidance reduces tax within the law; hiding income breaks it." },
      why: "Concealing income from the tax authority to pay less tax than is due is illegal: tax evasion.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-11", o: "c2d", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following best explains why a business should NOT simply hold as much working capital as possible?",
      options: [
        "Holding inventory is forbidden by accounting standards",
        "Banks will not lend to businesses that hold working capital",
        "Money tied up in inventory and receivables earns little return",
        "Customers avoid suppliers that hold a lot of working capital"
      ],
      answer: 2,
      wrong: { 0: "Accounting standards say how inventory is valued; they do not forbid holding it.", 1: "Banks look for adequate working capital as a sign of liquidity.", 3: "Customers are not put off by a supplier's working capital; ample inventory may even help delivery." },
      why: "Working capital management balances liquidity against profitability. Too little risks running out of cash; too much ties up funds in idle cash, inventory and receivables that could earn a better return.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-12", o: "c2d", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is a task of the tax function?",
      options: ["Setting prices for new products", "Preparing and filing tax returns on time", "Choosing which suppliers to buy from"],
      answer: 1,
      wrong: { 0: "Pricing is decided by marketing and management, using cost information.", 2: "Choosing suppliers is the purchasing function's work." },
      why: "The tax function computes tax due, prepares and files returns on time, pays tax by the due dates and plans lawfully to reduce the tax burden.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-13", o: "c2d", type: "mr", marks: 1, diff: 2,
      stem: "Which TWO of the following would reduce a company's credit risk?",
      options: ["Checking a new customer's credit rating before trading", "Setting a credit limit for each customer", "Offering every customer a longer credit period"],
      answer: [0, 1],
      wrong: { 2: "Longer credit leaves more money owed for longer, which increases credit risk." },
      why: "Credit risk is the risk that customers do not pay. Credit checks keep out risky customers and limits cap how much any one customer can owe.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-14", o: "c2d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is a feature of raising finance by a bank loan rather than by issuing new shares?",
      options: [
        "The lender becomes a part-owner with voting rights",
        "The money raised never has to be repaid",
        "Payments to the provider are made only when directors choose",
        "Interest is due whether or not a profit is made"
      ],
      answer: 3,
      wrong: { 0: "Shareholders become part-owners with votes; a lender does not.", 1: "Share capital is not normally repaid; a loan must be.", 2: "Dividends on shares are at the directors' choice; loan interest is a contractual obligation." },
      why: "Debt is a contract: interest and repayments must be paid on the agreed dates whatever the company's results. Equity gives ownership and votes, and dividends are not compulsory.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-15", o: "c2d", type: "mc", marks: 1, diff: 2,
      stem: "A profitable company can still fail if it runs out of cash.\nIs this statement true or false?",
      options: ["True", "False"],
      answer: 0,
      wrong: { 1: "Profit is not cash: if cash is tied up in inventory and receivables, a profitable company may be unable to pay its debts." },
      why: "Businesses fail when they cannot pay debts as they fall due. Profit can be high while cash is low, for example when overtrading.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-16", o: "c2d", type: "mc", marks: 2, diff: 3,
      stem: "Akua is treasurer of Calder Group, which has a $5m loan at a variable rate of interest. She expects interest rates to rise. Which action would reduce the group's interest rate risk?",
      options: [
        "Borrow more on the variable-rate overdraft instead",
        "Pay suppliers sooner than the agreed terms",
        "Switch the loan to a fixed rate of interest",
        "Invoice overseas customers in their own currency"
      ],
      answer: 2,
      wrong: { 0: "An overdraft is also at a variable rate, so the exposure stays or grows.", 1: "Paying suppliers early uses cash and does nothing about the loan's rate.", 3: "Invoicing in foreign currencies adds currency risk and does not affect the loan." },
      why: "Fixing the rate means a rise in market rates no longer increases the group's interest cost, removing the uncertainty. This is a common way to hedge interest rate risk.",
      rev: ['solve', 'fact']
    },

    // c2e: internal and external audit
    {
      id: "c2e-01", o: "c2e", type: "mc", marks: 1, diff: 1,
      stem: "The external auditor's report gives an opinion on whether the financial statements give a ________ view.\nWhich words correctly complete this sentence?",
      options: ["true and fair", "complete and certain", "prudent and cautious"],
      answer: 0,
      wrong: { 1: "Auditors give reasonable assurance, not certainty, and do not claim the statements are complete in every detail.", 2: "Prudence is one consideration in preparing accounts, not the test the audit opinion applies." },
      why: "The external audit opinion says whether the financial statements give a true and fair view (present fairly), in all material respects, under the reporting framework.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-02", o: "c2e", type: "mc", marks: 1, diff: 1,
      stem: "Who appoints a company's external auditors?",
      options: ["The finance director", "The internal audit team", "The shareholders"],
      answer: 2,
      wrong: { 0: "The directors, through the audit committee, may recommend auditors, but the appointment is made by the shareholders.", 1: "Internal audit is part of the organisation and has no role in appointing the external auditors." },
      why: "External auditors are appointed by the shareholders, usually at the general meeting on the board's recommendation, and report back to them.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-03", o: "c2e", type: "match", marks: 2, diff: 2,
      stem: "Match each feature to the type of audit it describes.",
      rows: [
        "Required by law for companies above a size limit",
        "Reviews value for money in operations",
        "Reports its opinion to the shareholders",
        "Scope set by management and the audit committee"
      ],
      cols: ["External audit", "Internal audit"],
      answer: [0, 1, 0, 1],
      why: "External audit is statutory, reports to shareholders and has its scope fixed by law and standards. Internal audit is a management tool whose scope, including value for money work, is set by management and the audit committee.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-04", o: "c2e", type: "mr", marks: 1, diff: 2,
      stem: "Which TWO of the following help to keep an internal audit function independent?",
      options: ["Reporting directly to the audit committee", "Having no operational duties in the areas audited", "Reporting to the managers of the areas audited"],
      answer: [0, 1],
      wrong: { 2: "Reporting to the managers being audited lets them influence or suppress findings, weakening independence." },
      why: "Independence comes from a reporting line that bypasses the managers reviewed (the audit committee) and from not auditing work the auditors themselves did or run.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-05", o: "c2e", type: "mc", marks: 1, diff: 2,
      stem: "External auditors give absolute assurance that the financial statements contain no errors or fraud.\nIs this statement true or false?",
      options: ["True", "False"],
      answer: 1,
      wrong: { 0: "Auditors test samples and use judgement, so they give reasonable, not absolute, assurance." },
      why: "An audit gives reasonable assurance that the statements are free of material misstatement. Preventing and detecting fraud is the responsibility of management.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-06", o: "c2e", type: "mc", marks: 2, diff: 2,
      stem: "Dominic heads internal audit at Tarrant Hotels. He reports to the finance director, who also manages the payroll department. Dominic's team is about to audit payroll. What is the main problem with this arrangement?",
      options: [
        "He reports to the manager whose area he audits",
        "Internal audit should never review payroll",
        "Internal audit must be done by an outside firm",
        "The external auditor must approve the audit plan"
      ],
      answer: 0,
      wrong: { 1: "Payroll is a common area for internal audit to review, as it is open to error and fraud.", 2: "Internal audit may be in-house or outsourced; employees can be independent if reporting lines are right.", 3: "External auditors do not approve internal audit plans; the audit committee oversees them." },
      why: "Because the finance director runs payroll and receives Dominic's report, she could influence his findings. Internal audit should report to the audit committee to stay independent.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-07", o: "c2e", type: "mc", marks: 1, diff: 2,
      stem: "An internal audit that checks whether the organisation follows laws, regulations and its own policies is a ________ audit.\nWhich words correctly complete this sentence?",
      options: ["value for money", "compliance", "financial statements"],
      answer: 1,
      wrong: { 0: "A value for money audit looks at economy, efficiency and effectiveness, not at rule-keeping.", 2: "Auditing the financial statements is the external auditor's statutory work." },
      why: "A compliance audit tests whether laws, regulations, contracts and internal policies and procedures are being followed.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-08", o: "c2e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are responsibilities of a company's external auditor?",
      options: [
        "Giving an opinion on the financial statements",
        "Preparing the financial statements",
        "Designing the company's internal controls",
        "Reporting to the shareholders",
        "Preventing fraud in the company"
      ],
      answer: [0, 3],
      wrong: { 1: "The directors are responsible for preparing the financial statements.", 2: "Management designs and runs internal controls; the auditor assesses them.", 4: "Preventing fraud is management's responsibility." },
      why: "The external auditor examines the financial statements prepared by the directors and reports an opinion on them to the shareholders who appointed it.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-09", o: "c2e", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about internal audit true or false?",
      rows: [
        "Internal auditors may be employees of the organisation",
        "Internal audit work can be outsourced to an outside firm",
        "Internal audit reviews only the accounting records",
        "External auditors may use internal audit work as evidence"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "Internal auditors may be employees or an outsourced firm. Their work covers operations, compliance, information technology (IT) and value for money, not only the accounts. External auditors may rely on it if they judge it reliable.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-10", o: "c2e", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following statements is/are correct?\n(1) Preventing and detecting fraud is the main responsibility of the external auditors.\n(2) The scope of an external audit is set by the company's directors.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 3,
      wrong: { 0: "Statement 1 is false: preventing and detecting fraud is management's responsibility.", 1: "Statement 2 is false: law and auditing standards set the scope, and directors cannot limit it.", 2: "Both statements are false." },
      why: "Management must prevent and detect fraud; auditors plan to detect material misstatement but that is not their main aim. The scope of a statutory audit is fixed by law and auditing standards, not by the directors being audited.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-11", o: "c2e", type: "mc", marks: 1, diff: 1,
      stem: "A value for money audit looks at economy, efficiency and ________.\nWhich word correctly completes this sentence?",
      options: ["equity", "expansion", "effectiveness"],
      answer: 2,
      wrong: { 0: "Equity, or fairness, is sometimes added in the public sector but is not one of the three Es.", 1: "Growth is not a test of value for money." },
      why: "The three Es: economy (spending less on inputs), efficiency (more output per input) and effectiveness (achieving the intended objectives).",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-12", o: "c2e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following would most threaten the independence of a company's external auditor?",
      options: [
        "The audit firm is appointed by the shareholders",
        "The audit team reviews and relies on some internal audit work",
        "The audit fee is agreed with the audit committee in advance",
        "The audit partner's spouse is the company's finance director"
      ],
      answer: 3,
      wrong: { 0: "Appointment by shareholders supports independence from the directors.", 1: "Using internal audit work, with care, is normal and does not create a personal tie.", 2: "Agreeing the fee in advance with an independent committee is normal practice." },
      why: "A close family tie to a director who prepares the statements creates a familiarity and self-interest threat, so the partner could not be seen to judge them objectively.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-13", o: "c2e", type: "mr", marks: 1, diff: 1,
      stem: "Which TWO of the following are types of work an internal audit team may carry out?",
      options: ["Operational audits", "Audits of information technology systems", "Giving the statutory external audit opinion"],
      answer: [0, 1],
      wrong: { 2: "The statutory opinion on the financial statements can only be given by the independent external auditor." },
      why: "Internal audit covers financial, operational, compliance, information technology (IT) and value for money work, as set by management and the audit committee.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-14", o: "c2e", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following statements about internal and external audit is FALSE?",
      options: [
        "Both should be independent of the areas they examine",
        "External audit is required by law for companies above a size limit",
        "Internal audit is required by law for every company",
        "External auditors may make use of internal audit work"
      ],
      answer: 2,
      wrong: { 0: "This is true: independence matters for both.", 1: "This is true: companies above a size limit need a statutory audit; the smallest are often exempt.", 3: "This is true: external auditors may use internal audit work they judge reliable." },
      why: "Internal audit is usually set up by management by choice. Governance codes may expect large listed companies to consider one, but there is no general legal duty for every company.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-15", o: "c2e", type: "mc", marks: 1, diff: 2,
      stem: "Priya chairs the audit committee of Morwen plc. To protect its independence, Morwen's head of internal audit should report to ________.\nWhich words correctly complete this sentence?",
      options: ["Priya's audit committee", "the finance director", "the external auditors"],
      answer: 0,
      wrong: { 1: "The finance director runs areas internal audit reviews, so reporting to that person weakens independence.", 2: "The external auditors are outsiders reporting to the shareholders; internal audit serves the organisation." },
      why: "An audit committee of independent non-executive directors gives internal audit a reporting line that bypasses the managers whose work it reviews.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-16", o: "c2a", type: "match", marks: 2, diff: 2,
      stem: "Orla Hotels runs six hotels. Its finance team of eight reports to the finance director, who wants to show the board that the team adds more than bookkeeping. Last month the team completed the four tasks below.\nMatch each task to the contribution of the accounting function it best shows.",
      rows: [
        "Introduced a rule that two people count each bar's takings",
        "Filed the sales tax return before its due date",
        "Reported each hotel's occupancy and costs against budget",
        "Costed outsourcing the laundry for the operations director"
      ],
      cols: ["Compliance", "Performance", "Decisions", "Safeguarding assets"],
      answer: [3, 0, 1, 2],
      why: "Two people counting cash protects an asset. A tax return filed on time keeps the group within the law. Results against budget measure performance. Costing an outsourcing option is information for a decision.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-17", o: "c2b", type: "mc", marks: 2, diff: 2,
      stem: "Corin, a bookkeeper at Lyle Garden Supplies, finds that a supplier's invoice for $640 of fertiliser was posted to the office stationery account last month. The supplier's balance is correct and no cash is involved. To correct the error she must move the amount from one ledger account to another.\nIn which book of prime entry should Corin record the correction?",
      options: ["Purchase day book", "Cash book", "Sales day book", "Journal"],
      answer: 3,
      wrong: { 0: "The invoice is already in the purchase day book; entering it again would double the purchase.", 1: "The cash book records bank receipts and payments, and no cash moves here.", 2: "The sales day book lists sales invoices to customers." },
      why: "The journal records anything that does not belong in the other books of prime entry, such as corrections moving an amount between ledger accounts.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-17", o: "c2c", type: "mc", marks: 2, diff: 3,
      stem: "The budget for the packing department at Hartwell Teas assumed 10,000 cartons at a variable cost of $2 a carton plus fixed costs of $8,000, a total of $28,000. In fact the department packed 12,000 cartons at a total cost of $31,500. Its manager, Ines, has been told she overspent by $3,500.\nWhat is the total cost variance when actual cost is compared with a flexed budget?",
      options: ["$3,500 adverse", "$2,100 favourable", "$500 adverse", "$500 favourable"],
      answer: 3,
      steps: [
        "Flexed budget: 12,000 x $2 = $24,000 variable + $8,000 fixed = $32,000.",
        "Actual cost $31,500 is $500 below the flexed budget.",
        "Cost below budget is favourable: $500 favourable."
      ],
      wrong: { 0: "This compares actual cost with the fixed budget for 10,000 cartons, ignoring the higher volume.", 1: "This flexes the fixed costs too ($28,000 x 1.2 = $33,600); fixed costs do not change with volume.", 2: "The size is right but cost below the flexed budget is favourable, not adverse." },
      why: "A flexed budget restates the budget at actual activity: variable costs for 12,000 cartons plus the same fixed costs, $32,000. Actual cost is $500 lower, a favourable variance.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-17", o: "c2d", type: "mc", marks: 2, diff: 2,
      stem: "Tamsin, treasurer of Brookvale Instruments, has agreed that the company will pay a German supplier €400,000 in four months for a new machine. Brookvale reports in dollars, and its budget for the machine used today's exchange rate. Tamsin fears that the dollar will weaken against the euro before payment is due.\nWhich risk does Tamsin face, and how could she manage it?",
      options: [
        "Interest rate risk, by fixing a loan rate",
        "Currency risk, by a forward contract now",
        "Credit risk, by checking the supplier",
        "Liquidity risk, by a larger overdraft"
      ],
      answer: 1,
      wrong: { 0: "No borrowing cost is at stake; the problem is the exchange rate.", 2: "Credit risk is a customer failing to pay; Brookvale is the payer here.", 3: "The risk is the dollar cost rising, not a lack of cash to pay; more overdraft does not fix the rate." },
      why: "A payment in a foreign currency at a future date carries currency risk. A forward contract fixes the exchange rate now, hedging the cost in dollars.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-18", o: "c2d", type: "mc", marks: 2, diff: 2,
      stem: "Juniper Print won three large contracts this year and its sales doubled. Profit rose too, but customers take 75 days to pay while suppliers insist on payment within 30, and the stock of paper has tripled. The bank has refused to raise the overdraft, and last week the staff were paid two days late.\nWhich term best describes Juniper's position?",
      options: ["Excess working capital", "Overtrading", "Falling profitability", "Tax evasion"],
      answer: 1,
      wrong: { 0: "Its receivables and inventory are high, but it has too little finance for them, not a surplus.", 2: "Profit has risen; the problem is cash.", 3: "Nothing suggests Juniper is hiding income from the tax authorities." },
      why: "Overtrading is growth without enough finance: receivables and inventory rise faster than the cash to fund them, so a profitable business cannot pay its debts on time.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-16", o: "c2e", type: "mr", marks: 2, diff: 3,
      stem: "Ravi has just moved from accounts payable into the internal audit team at Pelham Foods. He still processes some of the purchase invoices he handled in his old job, and the team reports its findings to the finance director, who manages the payables department. The audit committee asks how the team's independence could be improved.\nWhich TWO changes would best improve it?",
      options: [
        "Reporting to the payables supervisor",
        "Ravi stops processing purchase invoices",
        "Ravi audits payables first, as he knows it",
        "Reporting directly to the audit committee",
        "Handing the work to the external auditor"
      ],
      answer: [1, 3],
      wrong: { 0: "Reporting to a manager in the area reviewed weakens independence further.", 2: "Auditing his own recent work is a self-review threat.", 4: "The external auditor reports to the shareholders on the accounts; it does not replace internal audit." },
      why: "Internal auditors need no operational duties in the areas they audit and a direct line to the audit committee, not to the managers whose work they review.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-17", o: "c2e", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about audit true or false?",
      rows: [
        "External auditors are employees of the company they audit",
        "Internal auditors report only to the company's shareholders",
        "The main aim of an external audit is to find every fraud in the company"
      ],
      cols: ["True", "False"],
      answer: [1, 1, 1],
      why: "All three are false. External auditors are independent of the company; internal auditors report to management and the audit committee; and an external audit gives an opinion on whether the financial statements are true and fair, not a search for every fraud.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-19", o: "c2d", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are usually tasks of the treasury function?",
      options: [
        "Preparing the monthly payroll",
        "Managing cash and short-term investments",
        "Hedging foreign exchange risk",
        "Setting the selling prices of products"
      ],
      answer: [1, 2],
      wrong: { 0: "Payroll is a financial accounting and processing task.", 3: "Pricing is a marketing decision, informed by management accounting." },
      why: "The treasury function manages the organisation's cash, liquidity, funding and financial risks such as currency and interest rate risk.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-c2-01", area: "c", o: ["c2b", "c2c"],
      scenario: "Harbury Crafts Ltd makes and sells handmade furniture. Its finance team has four members. Bea records sales and purchase invoices and keeps the ledgers. Carl prepares the annual financial statements for the shareholders and the tax authority. Dina works out the cost of each piece of furniture and prepares the monthly budget report for the directors. Eli is advising the directors on whether to buy in table legs from a supplier instead of making them. Last month Dina's report showed that timber cost $4,000 more than budgeted; output was 20% higher than planned.",
      items: [
        {
          id: "mtq-c2-01-1", type: "match", marks: 2, diff: 2,
          stem: "Match each team member's work to the branch of accounting it belongs to.",
          rows: ["Bea's work", "Carl's work", "Dina's work", "Eli's work"],
          cols: ["Financial accounting", "Management accounting"],
          answer: [0, 0, 1, 1],
          why: "Recording transactions and preparing statements for external users is financial accounting. Costing, budget reports and decision advice for the directors are management accounting.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c2-01-2", type: "mr", marks: 2, diff: 3,
          stem: "Which TWO of the following statements are correct?",
          options: [
            "Dina's budget report must follow accounting standards",
            "The timber variance should be compared with a budget flexed to actual output",
            "The $4,000 variance proves that timber was wasted",
            "Eli should ignore costs that will be the same whichever option is chosen",
            "Carl's statements are prepared mainly for the directors' monthly decisions",
            "Eli's advice is financial accounting because it concerns purchases"
          ],
          answer: [1, 3],
          wrong: { 0: "Management reports are internal and need not follow accounting standards.", 2: "Output was 20% higher than planned, so more timber was expected; the variance must be flexed and investigated.", 4: "Financial statements are mainly for external users such as shareholders.", 5: "Information for a make-or-buy decision is management accounting, whatever it is about." },
          why: "With output 20% above plan, timber should be compared with a flexed budget before judging it. In a make-or-buy decision only relevant costs, those that differ between the options, matter.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-c2-02", area: "c", o: ["c2d", "c2e"],
      scenario: "Vellum Group plc has six subsidiaries in four countries. Each subsidiary runs its own bank accounts: last year two of them paid overdraft interest while three held large idle cash balances. The group sells abroad and is paid in several currencies. Vellum's internal audit team of five reports to the finance director and spends most of its time checking the accounting records. An external audit firm, appointed at the annual general meeting, audits the group's financial statements each year. The audit committee, made up of independent non-executive directors, has asked for proposals to improve treasury and internal audit.",
      items: [
        {
          id: "mtq-c2-02-1", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO of the following are benefits Vellum could expect from setting up a central treasury?",
          options: [
            "Idle cash in some subsidiaries could replace overdrafts in others",
            "Each subsidiary's managers would gain more control over their cash",
            "The group could borrow larger amounts on better terms",
            "Foreign currency risk would disappear altogether",
            "Each subsidiary's ties with its local bank would become closer"
          ],
          answer: [0, 2],
          wrong: { 1: "A central treasury takes control of cash away from subsidiaries.", 3: "Central treasury can manage and net currency exposures, but the risk remains while the group trades in other currencies.", 4: "Local banking ties tend to weaken when treasury is centralised." },
          why: "Pooling cash lets surpluses offset deficits, cutting overdraft interest, and a group borrowing in bulk can obtain better rates. Both are standard advantages of centralised treasury.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c2-02-2", type: "match", marks: 2, diff: 2,
          stem: "Is each of the following proposals for Vellum's audit arrangements appropriate?",
          rows: [
            "Internal audit should report to the audit committee instead of the finance director",
            "Internal audit should extend its work to operations, compliance and value for money",
            "In future the finance director should appoint the external auditors",
            "Internal audit should take over the external audit to save fees"
          ],
          cols: ["Yes", "No"],
          answer: [0, 0, 1, 1],
          why: "Reporting to the audit committee protects internal audit's independence, and its scope should cover operations as well as records. External auditors are appointed by the shareholders, and the statutory audit must be done by an independent outside firm.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
