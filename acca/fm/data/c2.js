// ACCA FM part C2: Inventory, receivables, payables and cash. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FM_DATA = window.ACCA_FM_DATA || {}).c2 = {
  lessons: {
    c2a: {
      cap: "Cash operating cycle",
      tldr: "The cash operating cycle is the days cash is tied up: inventory days plus receivables days less payables days.",
      icon: "cycle",
      points: [
        { h: "What it measures", t: "The **cash operating cycle** (working capital cycle) is the time between paying suppliers for goods and receiving cash from customers for them." },
        { h: "The formula", t: "**Cycle = inventory days + receivables days - payables days.** For a manufacturer, inventory days are raw materials + work in progress + finished goods." },
        { h: "Each part", t: "Raw materials: inventory ÷ **purchases** x 365. Work in progress and finished goods: inventory ÷ **cost of sales** x 365. Receivables: ÷ **credit sales**. Payables: ÷ **purchases** (or cost of sales if purchases are not given)." },
        { h: "Payables help", t: "Trade credit from suppliers is a free source of finance: every extra day of payables **shortens** the cycle and the cash the business must find." },
        { h: "Receivables hurt", t: "Every day of credit given to customers **lengthens** the cycle: the business has paid for the goods but not yet been paid for them." },
        { h: "Longer cycle, more finance", t: "A longer cycle ties up more cash, which must be financed, usually by overdraft. A shorter cycle frees cash, but cutting it too far may lose sales or supplier goodwill." },
        { h: "Negative cycles", t: "A business that sells for cash quickly and pays suppliers later, such as a supermarket, can have a **negative** cycle: suppliers finance its inventory." }
      ],
      visual: {
        kind: "flow", title: "The cash operating cycle",
        steps: [
          { h: "Buy on credit", t: "Materials arrive; payment is due later" },
          { h: "Pay supplier", t: "Cash goes out after the payables days" },
          { h: "Hold and make", t: "Inventory days: materials, work in progress, goods" },
          { h: "Sell on credit", t: "Receivables days until the customer pays" },
          { h: "Cash in", t: "The gap from paying to receiving is the cycle" }
        ]
      },
      terms: [
        { t: "Cash operating cycle", d: "The time between paying for goods or materials and receiving cash from selling them: inventory days plus receivables days less payables days." },
        { t: "Inventory days", d: "How long inventory is held on average: inventory divided by cost of sales (or purchases for raw materials), times 365." },
        { t: "Receivables days", d: "How long customers take to pay on average: trade receivables divided by credit sales, times 365." },
        { t: "Payables days", d: "How long the business takes to pay suppliers on average: trade payables divided by credit purchases, times 365." }
      ],
      example: {
        scenario: "Vendarix Plastics Co buys raw materials of $730,000 a year and has cost of sales of $1,460,000 and credit sales of $2,190,000. At the year end it holds raw materials of $60,000, work in progress of $40,000 and finished goods of $120,000, is owed $300,000 by customers and owes suppliers $90,000.",
        steps: [
          "Raw materials: $60,000 ÷ $730,000 x 365 = 30 days.",
          "Work in progress: $40,000 ÷ $1,460,000 x 365 = 10 days.",
          "Finished goods: $120,000 ÷ $1,460,000 x 365 = 30 days.",
          "Receivables: $300,000 ÷ $2,190,000 x 365 = 50 days.",
          "Payables: $90,000 ÷ $730,000 x 365 = 45 days.",
          "Cycle = 30 + 10 + 30 + 50 - 45 = 75 days."
        ],
        answer: "Cash is tied up for 75 days between paying suppliers and being paid by customers."
      },
      traps: [
        { wrong: "Add payables days to the cycle.", right: "Payables days are deducted: supplier credit shortens the time the business funds itself." },
        { wrong: "Measure receivables days against cost of sales.", right: "Receivables are at selling price, so divide by credit sales." },
        { wrong: "A shorter cycle is always better.", right: "Cutting credit or stock too far can lose customers, sales or supplier goodwill." },
        { wrong: "A negative cycle means the business is failing.", right: "It means suppliers finance the inventory; supermarkets often run this way." }
      ],
      check: {
        q: "Inventory days are 40, receivables days 35 and payables days 30. What is the cash operating cycle?",
        options: ["45 days", "105 days", "75 days"],
        answer: 0,
        why: "Cycle = 40 + 35 - 30 = 45 days: payables days are deducted."
      }
    },
    c2b: {
      cap: "Working capital ratios",
      tldr: "Liquidity ratios test whether current assets cover current liabilities; activity ratios show how fast inventory and receivables turn.",
      icon: "chart",
      points: [
        { h: "Current ratio", t: "**Current ratio = current assets ÷ current liabilities.** It shows how far short-term assets cover short-term debts. What is normal depends on the industry." },
        { h: "Quick ratio", t: "**Quick ratio (acid test) = (current assets - inventory) ÷ current liabilities.** Inventory is left out because it may be slow to turn into cash." },
        { h: "Inventory turnover", t: "**Inventory turnover = cost of sales ÷ average inventory** (times a year). Inventory days = inventory ÷ cost of sales x 365. Faster turnover means less cash tied up." },
        { h: "Receivables collection period", t: "**Trade receivables ÷ credit sales x 365.** Compare it with the credit terms offered: a period above the terms suggests weak credit control." },
        { h: "Payables payment period", t: "**Trade payables ÷ credit purchases x 365** (cost of sales if purchases are not known). A long period conserves cash but may harm supplier relations." },
        { h: "Sales to net working capital", t: "**Revenue ÷ (current assets - current liabilities).** It shows how much revenue each $1 of working capital supports. A sharp rise may be a sign of overtrading." },
        { h: "Reading the ratios", t: "Compare with past years, budgets and the industry. A very high ratio may mean idle funds; a very low one may mean liquidity risk. One-off year-end figures can mislead." }
      ],
      visual: {
        kind: "compare", title: "The working capital ratios",
        cols: ["Formula", "Warning sign"],
        rows: [
          { h: "Current ratio", cells: ["Current assets ÷ current liabilities", "Very low: liquidity risk"] },
          { h: "Quick ratio", cells: ["(CA - inventory) ÷ CL", "Falling below industry norm"] },
          { h: "Inventory days", cells: ["Inventory ÷ cost of sales x 365", "Rising: slow or obsolete stock"] },
          { h: "Receivables days", cells: ["Receivables ÷ credit sales x 365", "Above credit terms: weak collection"] },
          { h: "Payables days", cells: ["Payables ÷ credit purchases x 365", "Rising fast: cash strain"] },
          { h: "Sales to NWC", cells: ["Revenue ÷ net working capital", "Sharp rise: possible overtrading"] }
        ]
      },
      terms: [
        { t: "Current ratio", d: "Current assets divided by current liabilities: a measure of short-term liquidity." },
        { t: "Quick ratio", d: "Current assets less inventory, divided by current liabilities; also called the acid test ratio." },
        { t: "Inventory turnover", d: "Cost of sales divided by average inventory: how many times inventory is sold and replaced in a year." },
        { t: "Sales revenue to net working capital", d: "Revenue divided by net working capital: how much revenue each $1 of working capital supports." }
      ],
      example: {
        scenario: "Caldrevo Co has revenue of $2,920,000 (all on credit), cost of sales of $1,825,000 and purchases of $1,825,000. It holds inventory of $250,000, receivables of $400,000 and cash of $50,000, and owes payables of $200,000 and an overdraft of $150,000.",
        steps: [
          "Current ratio = ($250,000 + $400,000 + $50,000) ÷ ($200,000 + $150,000) = $700,000 ÷ $350,000 = 2.0:1.",
          "Quick ratio = $450,000 ÷ $350,000 = 1.29:1.",
          "Inventory days = $250,000 ÷ $1,825,000 x 365 = 50 days.",
          "Receivables days = $400,000 ÷ $2,920,000 x 365 = 50 days.",
          "Payables days = $200,000 ÷ $1,825,000 x 365 = 40 days.",
          "Sales to net working capital = $2,920,000 ÷ $350,000 = 8.3 times."
        ],
        answer: "Caldrevo's current assets cover its current liabilities twice, and its cash operating cycle is 50 + 50 - 40 = 60 days."
      },
      traps: [
        { wrong: "A current ratio of 2:1 is right for every business.", right: "Norms differ by industry: a supermarket may run safely below 1:1." },
        { wrong: "The quick ratio leaves out receivables.", right: "It leaves out inventory only; receivables and cash stay in." },
        { wrong: "Use total revenue for receivables days when some sales are for cash.", right: "Use credit sales only, or the period is understated." },
        { wrong: "Inventory turnover is revenue ÷ inventory.", right: "Use cost of sales, because inventory is held at cost." }
      ],
      check: {
        q: "Which ratio leaves out inventory?",
        options: ["The current ratio", "The quick ratio", "Inventory turnover"],
        answer: 1,
        why: "The quick ratio is (current assets - inventory) ÷ current liabilities."
      }
    },
    c2c: {
      cap: "Managing inventory",
      tldr: "The EOQ balances ordering and holding costs; bulk discounts and just-in-time change the best order size and level of stock.",
      icon: "layers",
      points: [
        { h: "Costs of inventory", t: "**Holding costs** (finance, storage, insurance, obsolescence) rise with stock levels; **ordering costs** (admin, delivery) rise with the number of orders; **stock-out costs** come from running short." },
        { h: "The EOQ", t: "**EOQ = √(2 x Co x D ÷ Ch)**, where Co is the cost per order, D annual demand and Ch the holding cost per unit per year. At the EOQ annual ordering and holding costs are **equal**." },
        { h: "Total annual cost", t: "**Total cost = purchase cost + (D ÷ Q) x Co + (Q ÷ 2) x Ch.** Average inventory is half the order size (plus any buffer)." },
        { h: "Bulk discounts", t: "Work out total cost (with purchase cost) at the EOQ and at each discount threshold. Choose the lowest. If Ch is a % of price, it **falls** with the discount." },
        { h: "Reorder level", t: "**Reorder level = demand in the lead time + buffer inventory** (or maximum usage x maximum lead time). Buffer stock guards against stock-outs but adds holding cost." },
        { h: "EOQ assumptions", t: "Demand, lead time, costs and prices are known and constant, and there are no stock-outs. In practice these vary, so EOQ is a guide, not an exact answer." },
        { h: "Just-in-time", t: "**JIT** gets materials only as needed, cutting holding costs towards nothing. It needs reliable suppliers, steady demand, high quality and close relationships; a supply failure stops production." },
        { h: "Other controls", t: "**ABC analysis** puts tight control on the few high-value items; perpetual inventory records and regular counts cut losses and obsolete stock." }
      ],
      visual: {
        kind: "chart", type: "line", title: "Ordering and holding costs against order size",
        x: "Order quantity (units)", y: "Annual cost ($)",
        series: [
          { label: "Holding cost", points: [[400, 600], [800, 1200], [1200, 1800], [1600, 2400], [2000, 3000], [2400, 3600]] },
          { label: "Ordering cost", points: [[400, 5400], [800, 2700], [1200, 1800], [1600, 1350], [2000, 1080], [2400, 900]] },
          { label: "Total", points: [[400, 6000], [800, 3900], [1200, 3600], [1600, 3750], [2000, 4080], [2400, 4500]] }
        ],
        note: "Demand 24,000 units, $90 an order, $3 a unit a year to hold: total cost is lowest at the EOQ of 1,200, where the two costs are equal."
      },
      terms: [
        { t: "Economic order quantity", d: "The order size that minimises the total of annual ordering and holding costs." },
        { t: "Holding cost", d: "The cost of keeping inventory, such as finance, storage, insurance and obsolescence, usually per unit per year." },
        { t: "Ordering cost", d: "The cost of placing and receiving an order, such as admin and delivery, which rises with the number of orders." },
        { t: "Buffer inventory", d: "Extra stock held to guard against running out when demand or lead time is higher than expected." },
        { t: "Just-in-time", d: "A system that gets materials and makes goods only when they are needed, holding as little inventory as possible." }
      ],
      example: {
        scenario: "Brakento Co uses 24,000 units a year of a part costing $20. Each order costs $90 and holding a unit for a year costs $3. The supplier offers a 2% discount on orders of 3,000 units or more.",
        steps: [
          "EOQ = √(2 x 90 x 24,000 ÷ 3) = √1,440,000 = 1,200 units.",
          "At 1,200: purchases $480,000 + ordering 20 x $90 = $1,800 + holding 600 x $3 = $1,800; total $483,600.",
          "At 3,000: purchases $480,000 x 0.98 = $470,400 + ordering 8 x $90 = $720 + holding 1,500 x $3 = $4,500; total $475,620.",
          "Ordering 3,000 saves $483,600 - $475,620 = $7,980 a year."
        ],
        answer: "Brakento should take the discount and order 3,000 units at a time, saving $7,980 a year."
      },
      traps: [
        { wrong: "Holding cost is charged on the whole order quantity.", right: "It is charged on average inventory, Q ÷ 2 (plus buffer stock)." },
        { wrong: "Compare only ordering and holding costs for a discount.", right: "Include the purchase cost: the discount saving is usually the biggest figure." },
        { wrong: "If demand doubles, the EOQ doubles.", right: "EOQ rises with the square root of demand: doubling demand raises it by about 41%." },
        { wrong: "JIT suits any business.", right: "It needs reliable suppliers and steady demand; otherwise stock-outs stop production." }
      ],
      check: {
        q: "At the economic order quantity, how do annual ordering costs compare with annual holding costs?",
        options: ["They are equal", "Ordering costs are double", "Holding costs are double"],
        answer: 0,
        why: "Total cost is lowest where the falling ordering cost line crosses the rising holding cost line, so the two are equal."
      }
    },
    c2d: {
      cap: "Managing receivables",
      tldr: "Receivables are managed by checking credit, setting terms, collecting firmly, and judging discounts and factoring by costs against benefits.",
      icon: "handshake",
      points: [
        { h: "Credit policy", t: "A policy sets **who gets credit, how much and for how long**. Looser credit wins sales but ties up cash and raises bad debts; the gain in contribution must beat those costs." },
        { h: "Checking creditworthiness", t: "Use **bank and trade references**, credit rating agencies, the customer's published accounts and your own payment history with them. Set a **credit limit** and review it." },
        { h: "Collecting", t: "Send invoices promptly, issue statements and reminders, use an **aged receivables analysis** to chase overdue debts, and stop supplies or go to law as a last resort." },
        { h: "Early settlement discounts", t: "Annual cost of a discount = **(1 + d ÷ (100 - d))^(365 ÷ t) - 1**, where d is the % discount and t the days saved. Offer it only if it costs less than the finance saved." },
        { h: "Evaluating a discount", t: "Benefit: lower receivables x finance rate, plus any fall in bad debts. Cost: the discount x the sales that take it up. Receivables = sales x days ÷ 365." },
        { h: "Factoring", t: "A factor runs the sales ledger, collects debts and may **advance** about 80% of invoices. **Without recourse**, the factor bears bad debts. Judge it by its fees and interest against savings." },
        { h: "Invoice discounting", t: "A lender advances cash against invoices, but the company **keeps collecting** its own debts, so customers need not know. It is finance only, not ledger management." },
        { h: "Foreign receivables", t: "Longer and riskier: use **export credit insurance**, documentary credits (letters of credit), **bills of exchange**, **forfaiting** for medium-term debts, and export factoring." }
      ],
      visual: {
        kind: "compare", title: "Factoring and invoice discounting",
        cols: ["Factoring", "Invoice discounting"],
        rows: [
          { h: "Who collects", cells: ["The factor", "The company"] },
          { h: "Customers know", cells: ["Usually yes", "Usually no"] },
          { h: "Cash advance", cells: ["Often about 80% of invoices", "A share of selected invoices"] },
          { h: "Bad debts", cells: ["Factor bears them if without recourse", "The company bears them"] },
          { h: "Admin saved", cells: ["Sales ledger work", "None"] }
        ]
      },
      terms: [
        { t: "Early settlement discount", d: "A reduction in the amount due offered to customers who pay before the end of the normal credit period." },
        { t: "Factoring", d: "Handing the sales ledger to a factor, who collects the debts and may advance cash against them, for a fee." },
        { t: "Non-recourse factoring", d: "Factoring in which the factor bears the loss if a customer does not pay." },
        { t: "Invoice discounting", d: "Borrowing against the value of invoices while the company still collects the debts itself." },
        { t: "Aged receivables analysis", d: "A list of amounts owed by customers grouped by how long they have been outstanding." },
        { t: "Forfaiting", d: "Selling medium-term export receivables, usually guaranteed by a bank, at a discount and without recourse." }
      ],
      example: {
        scenario: "Halvanti Fabrics Co has credit sales of $4,380,000 a year and customers pay in 60 days. It plans a 1.5% discount for payment within 15 days and expects 40% of customers (by value) to take it; the rest will still pay in 60 days. The overdraft costs 9% a year.",
        steps: [
          "Receivables now = $4,380,000 x 60 ÷ 365 = $720,000.",
          "New average days = 40% x 15 + 60% x 60 = 42 days; receivables = $4,380,000 x 42 ÷ 365 = $504,000.",
          "Finance saved = ($720,000 - $504,000) x 9% = $19,440.",
          "Discount cost = $4,380,000 x 40% x 1.5% = $26,280.",
          "Net cost = $26,280 - $19,440 = $6,840 a year."
        ],
        answer: "The discount costs $6,840 a year more than it saves, so Halvanti should not offer it unless it also cuts bad debts or admin."
      },
      traps: [
        { wrong: "Apply the discount to all sales.", right: "Only the customers who take it get it: use the take-up rate." },
        { wrong: "The cost of a discount is just its percentage.", right: "It is earned over the days saved, so annualise it: 2% for 30 days is about 28% a year." },
        { wrong: "Factoring always removes bad debts.", right: "Only non-recourse factoring does; with recourse the company still bears them." },
        { wrong: "Invoice discounting means the factor collects the debts.", right: "The company keeps collecting; only the finance is provided." },
        { wrong: "Charge the discount, or the factor's fee, on receivables.", right: "Both are a % of sales: the discount on the credit sales of the customers who take it, the fee on all credit sales factored." },
        { wrong: "Finance all factored receivables at the factor's rate.", right: "Only the advance (say 80%) costs the factor's rate; the rest is still financed by the overdraft. And read 'falls to 40 days' apart from 'falls by 40 days'." }
      ],
      check: {
        q: "With non-recourse factoring, who bears the loss if a customer never pays?",
        options: ["The company", "The customer's bank", "The factor"],
        answer: 2,
        why: "Without recourse, the factor takes the credit risk; with recourse, it passes the loss back to the company."
      }
    },
    c2e: {
      cap: "Managing payables",
      tldr: "Trade credit is a cheap source of finance until a discount is forgone; take discounts that cost more to refuse than the overdraft rate.",
      icon: "money",
      points: [
        { h: "Trade credit", t: "Paying suppliers on credit is a **source of short-term finance**: it needs no security and has no interest, as long as payment is within the terms." },
        { h: "Cost of a forgone discount", t: "Refusing an early settlement discount costs **(1 + d ÷ (100 - d))^(365 ÷ t) - 1** a year, where t is the extra days of credit gained. If that beats the overdraft rate, **take the discount**." },
        { h: "Evaluating a discount", t: "Benefit: the discount on the purchases paid early. Cost: interest on the extra cash needed, which is the fall in payables x the overdraft rate." },
        { h: "Stretching payables", t: "Paying late saves cash but risks **lost goodwill**, a worse credit rating, stopped supplies, late payment interest and higher future prices. Some suppliers are small firms that rely on prompt payment." },
        { h: "Bulk purchase discounts", t: "Buying more at once may earn a discount and cut ordering costs, but raises **holding costs** and the risk of obsolescence. Compare total annual costs." },
        { h: "Foreign payables", t: "Paying in a foreign currency brings **exchange rate risk**. It can be hedged (forward contracts, money market hedges), matched with foreign receipts, or paid early (leading) if the currency is expected to strengthen." }
      ],
      visual: {
        kind: "flow", title: "Should we take the supplier's discount?",
        steps: [
          { h: "Find d and t", t: "Discount % and days of credit given up" },
          { h: "Annualise", t: "(1 + d ÷ (100 - d))^(365 ÷ t) - 1" },
          { h: "Compare", t: "With the cost of the overdraft or loan" },
          { h: "Decide", t: "Take it if refusing costs more than borrowing" }
        ]
      },
      terms: [
        { t: "Trade credit", d: "Time allowed by a supplier to pay for goods or services already received." },
        { t: "Cost of a forgone discount", d: "The annual rate a business effectively pays by refusing a supplier's discount in return for more days of credit." },
        { t: "Leading and lagging", d: "Paying foreign debts early (leading) or late (lagging) to benefit from an expected exchange rate movement." }
      ],
      example: {
        scenario: "Pentrova Hardware Co buys goods of $1,825,000 a year and pays at 45 days. A supplier offers 2% off for payment within 15 days. The overdraft costs 8% a year. Payables are measured on the amounts actually paid.",
        steps: [
          "Annual cost of refusing = (1 + 2 ÷ 98)^(365 ÷ 30) - 1 = 27.9%, far above 8%.",
          "Discount gained = $1,825,000 x 2% = $36,500.",
          "Payables now = $1,825,000 x 45 ÷ 365 = $225,000; after = $1,788,500 x 15 ÷ 365 = $73,500.",
          "Extra overdraft interest = ($225,000 - $73,500) x 8% = $12,120.",
          "Net benefit = $36,500 - $12,120 = $24,380 a year."
        ],
        answer: "Pentrova should take the discount: refusing it costs 27.9% a year, and taking it saves $24,380 a year net."
      },
      traps: [
        { wrong: "Trade credit is always free.", right: "It costs the discount given up when a supplier offers one for early payment." },
        { wrong: "Paying as late as possible is always best.", right: "It can cost goodwill, supplies and credit rating, and break the agreed terms." },
        { wrong: "Use the full credit period as t in the formula.", right: "t is the days gained by not taking the discount: the full period less the discount period." }
      ],
      check: {
        q: "Refusing a supplier's discount costs 15% a year and the overdraft costs 9%. What should the business do?",
        options: ["Take the discount", "Refuse the discount", "Pay later than the terms"],
        answer: 0,
        why: "Borrowing at 9% to pay early is cheaper than effectively paying 15% for the extra credit."
      }
    },
    c2f: {
      cap: "Managing cash",
      tldr: "Cash is held for transactions, safety and opportunities; forecasts, treasury, Baumol and Miller-Orr help hold the right amount.",
      icon: "coins",
      points: [
        { h: "Why hold cash", t: "Keynes' motives: **transactions** (to pay day-to-day bills), **precautionary** (a buffer for the unexpected) and **speculative** (to seize opportunities). Too much cash earns little; too little risks default." },
        { h: "Cash flow forecasts", t: "A **cash budget** lists receipts and payments by month, giving each month's closing balance. It shows when to arrange borrowing or invest surpluses. Non-cash items such as depreciation are left out." },
        { h: "Centralised treasury", t: "One treasury for a group can **net** surpluses against deficits, borrow and invest in larger amounts at better rates, hold one precautionary buffer and use expert staff. Local managers lose some control." },
        { h: "Baumol model", t: "Treats cash like inventory: the best amount to raise each time is **√(2 x cost per transaction x annual cash needed ÷ interest rate)**. It assumes steady, known cash use." },
        { h: "Miller-Orr model", t: "For **uncertain** cash flows: set a lower limit; **spread = 3 x (¾ x transaction cost x variance of daily cash flows ÷ daily interest rate)^⅓**; upper limit = lower + spread; return point = lower + spread ÷ 3." },
        { h: "Using Miller-Orr", t: "When cash reaches the **upper limit**, buy securities to bring it back to the return point; at the **lower limit**, sell securities to restore it. More volatile flows give a wider spread." },
        { h: "Short-term investment", t: "Surplus cash goes into **bank deposits**, certificates of deposit, treasury bills or commercial paper. Choose by **liquidity, safety and return**, matching the maturity to when cash is needed." }
      ],
      visual: {
        kind: "chart", type: "line", title: "Miller-Orr limits over a month",
        x: "Day", y: "Cash balance ($'000)",
        series: [
          { label: "Cash balance", points: [[1, 17], [4, 22], [7, 27], [9, 31.6], [10, 17.2], [13, 13], [16, 10], [17, 17.2], [20, 21], [24, 25], [28, 19]] },
          { label: "Upper limit", points: [[1, 31.6], [28, 31.6]] },
          { label: "Return point", points: [[1, 17.2], [28, 17.2]] },
          { label: "Lower limit", points: [[1, 10], [28, 10]] }
        ],
        note: "At the upper limit, securities are bought to return cash to the return point; at the lower limit, securities are sold."
      },
      terms: [
        { t: "Transactions motive", d: "Holding cash to pay the normal bills of running the business." },
        { t: "Precautionary motive", d: "Holding cash as a buffer against unexpected payments or late receipts." },
        { t: "Speculative motive", d: "Holding cash to take advantage of opportunities, such as a fall in the price of an asset." },
        { t: "Cash budget", d: "A forecast of cash receipts and payments, period by period, showing the expected cash balance." },
        { t: "Miller-Orr model", d: "A cash management model that sets upper and lower limits and a return point for a cash balance that moves unpredictably." },
        { t: "Centralised treasury", d: "One department that manages the cash, borrowing and investing of every company in a group." }
      ],
      example: {
        scenario: "Thurvexa Logistics Co must keep at least $10,000 in its bank account. The variance of its daily net cash flows is $4,000,000 (a standard deviation of $2,000), each purchase or sale of securities costs $25, and interest is 0.02% a day.",
        steps: [
          "Spread = 3 x (0.75 x 25 x 4,000,000 ÷ 0.0002)^⅓.",
          "0.75 x 25 x 4,000,000 = 75,000,000; ÷ 0.0002 = 375,000,000,000.",
          "Cube root = 7,211; spread = 3 x 7,211 = $21,634.",
          "Upper limit = $10,000 + $21,634 = $31,634.",
          "Return point = $10,000 + $21,634 ÷ 3 = $17,211."
        ],
        answer: "Thurvexa buys securities when cash reaches $31,634, bringing it back to $17,211, and sells them if cash falls to $10,000."
      },
      traps: [
        { wrong: "Use the standard deviation in the Miller-Orr formula.", right: "The formula uses the variance, the standard deviation squared." },
        { wrong: "Use an annual interest rate with daily cash flows.", right: "Match the periods: daily variance needs a daily interest rate." },
        { wrong: "The return point is halfway between the limits.", right: "It is one third of the spread above the lower limit." },
        { wrong: "Put depreciation in the cash budget.", right: "Depreciation is not a cash flow; only actual receipts and payments go in." }
      ],
      check: {
        q: "In the Miller-Orr model, what happens when cash reaches the upper limit?",
        options: ["Securities are sold", "Nothing until the next month", "Securities are bought"],
        answer: 2,
        why: "Surplus cash is invested by buying securities, which brings the balance back down to the return point."
      }
    }
  },
  questions: [
    // c2a: the cash operating cycle
    {
      id: "c2a-01", o: "c2a", type: "mc", marks: 2, diff: 1,
      stem: "What does the cash operating cycle measure?",
      options: [
        "The time from paying suppliers to being paid",
        "The time taken to make one batch of goods",
        "The average age of the company's non-current assets",
        "The time between ordering goods and their delivery"
      ],
      answer: 0,
      wrong: { 1: "Production time is only one part of the cycle (work in progress days).", 2: "Non-current assets are not part of working capital.", 3: "The time from order to delivery is the lead time, used for reorder levels." },
      why: "The cycle is inventory days plus receivables days less payables days: the period for which the business must finance its own working capital.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-02", o: "c2a", type: "num", marks: 2, diff: 1,
      stem: "Glenzari Co, a wholesaler, holds inventory for 48 days on average, collects from customers in 55 days and pays suppliers after 37 days. What is its cash operating cycle? Give your answer in days, to the nearest day.",
      answer: { value: 66, dp: 0, unit: "days" },
      steps: [
        "Cycle = inventory days + receivables days - payables days.",
        "= 48 + 55 - 37 = 66 days."
      ],
      why: "Supplier credit is deducted because the business does not pay out cash until the payables days have passed.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-03", o: "c2a", type: "mc", marks: 2, diff: 2,
      stem: "Hollivar Co is a manufacturer. Using the figures below and a 365-day year, what is its cash operating cycle?",
      table: { caption: "Hollivar Co: figures for the year", head: ["Item", "$"], rows: [["Raw material purchases (all on credit)", "438,000"], ["Cost of sales", "876,000"], ["Revenue (all on credit)", "1,460,000"], ["Raw materials inventory", "54,000"], ["Work in progress", "48,000"], ["Finished goods", "72,000"], ["Trade receivables", "200,000"], ["Trade payables", "48,000"]] },
      options: ["85 days", "185 days", "138 days", "105 days"],
      answer: 3,
      wrong: { 0: "This leaves out work in progress (20 days).", 1: "This adds payables days (40) instead of deducting them.", 2: "This measures receivables against cost of sales instead of revenue, giving 83 days instead of 50." },
      why: "Raw materials 54 ÷ 438 x 365 = 45; WIP 48 ÷ 876 x 365 = 20; finished goods 72 ÷ 876 x 365 = 30; receivables 200 ÷ 1,460 x 365 = 50; payables 48 ÷ 438 x 365 = 40. Cycle = 45 + 20 + 30 + 50 - 40 = 105 days.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-04", o: "c2a", type: "num", marks: 2, diff: 2,
      stem: "Mardevo Co, a distributor, has the figures below. Using a 365-day year and measuring payables against cost of sales, what is its cash operating cycle? Give your answer in days, to the nearest day.",
      table: { caption: "Mardevo Co: figures for the year", head: ["Item", "$"], rows: [["Revenue (all on credit)", "876,000"], ["Cost of sales", "657,000"], ["Inventory", "90,000"], ["Trade receivables", "120,000"], ["Trade payables", "81,000"]] },
      answer: { value: 55, dp: 0, unit: "days" },
      steps: [
        "Inventory days = $90,000 ÷ $657,000 x 365 = 50 days.",
        "Receivables days = $120,000 ÷ $876,000 x 365 = 50 days.",
        "Payables days = $81,000 ÷ $657,000 x 365 = 45 days.",
        "Cycle = 50 + 50 - 45 = 55 days."
      ],
      why: "Inventory and payables are at cost, so both are measured against cost of sales; receivables are at selling price, so against revenue.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-05", o: "c2a", type: "mc", marks: 2, diff: 2,
      stem: "Treshavo Co's cash operating cycle is 70 days. Next year it expects receivables days to fall by 5, payables days to rise by 10 and inventory days to rise by 3. What will its cycle be?",
      options: ["78 days", "58 days", "55 days", "88 days"],
      answer: 1,
      wrong: { 0: "This treats longer payables days as lengthening the cycle.", 2: "This leaves out the rise in inventory days.", 3: "This adds every change, whatever its direction." },
      why: "Cycle = 70 - 5 (faster collection) - 10 (longer supplier credit) + 3 (slower inventory) = 58 days.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-06", o: "c2a", type: "match", marks: 2, diff: 2,
      stem: "For each action, show whether it would lengthen or shorten the cash operating cycle, all else equal.",
      rows: [
        "Allowing customers 60 days' credit instead of 30",
        "Agreeing 45 days' credit with suppliers instead of 30",
        "Moving to just-in-time deliveries of materials",
        "Holding more finished goods to cut delivery times"
      ],
      cols: ["Lengthen", "Shorten"],
      answer: [0, 1, 1, 0],
      why: "More credit to customers and more inventory add days; more supplier credit and less inventory (JIT) take days off.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-07", o: "c2a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following would shorten a company's cash operating cycle?",
      options: [
        "Collecting debts from customers more quickly",
        "Paying suppliers sooner to keep their goodwill",
        "Building up raw materials before a price rise",
        "Cutting the time goods spend in production",
        "Offering longer credit to win new customers"
      ],
      answer: [0, 3],
      wrong: { 1: "Paying sooner cuts payables days, which lengthens the cycle.", 2: "More raw materials inventory adds days.", 4: "Longer credit adds receivables days." },
      why: "Fewer receivables days and fewer work in progress days both take days off the cycle.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-08", o: "c2a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) A business can have a negative cash operating cycle. (2) A longer cash operating cycle always means lower profit. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: a longer cycle raises finance costs, but longer credit or more stock may raise sales and profit.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: if payables days exceed inventory and receivables days, the cycle is negative." },
      why: "A cash retailer paying suppliers late can have a negative cycle. A longer cycle costs more to finance, but its effect on profit depends on the sales it supports.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-09", o: "c2a", type: "mc", marks: 2, diff: 2,
      stem: "Larchesto Co runs discount food stores. It holds goods for 12 days, sells only for cash and pays suppliers after 40 days. What does this tell you?",
      options: [
        "It must borrow to finance 52 days of trade",
        "It is overtrading and short of cash",
        "It should pay suppliers sooner to shorten its cycle",
        "Its cycle is -28 days, so suppliers fund its stock"
      ],
      answer: 3,
      wrong: { 0: "Payables days are deducted, not added: 12 + 0 - 40 = -28 days.", 1: "Nothing here shows overtrading; supplier credit is normal for a cash retailer.", 2: "Paying sooner would lengthen, not shorten, the cycle." },
      why: "Cycle = 12 inventory days + 0 receivables days - 40 payables days = -28 days: Larchesto receives cash from customers 28 days before it pays suppliers.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-10", o: "c2a", type: "mc", marks: 2, diff: 1,
      stem: "Trade payables are a source of short-term finance that ________ the cash operating cycle. Which word correctly completes this sentence?",
      options: ["lengthens", "shortens", "doubles", "does not affect"],
      answer: 1,
      wrong: { 0: "Supplier credit delays cash going out, so it reduces the days to be financed.", 2: "Payables days are deducted from the cycle, not multiplied.", 3: "Payables days are one of the parts of the cycle." },
      why: "Each day of credit from suppliers is a day the business does not have to fund its own inventory and receivables.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-11", o: "c2a", type: "mc", marks: 2, diff: 2,
      stem: "Nettravo Co's cash operating cycle is 70 days. Its inventory days are 60 and its payables days are 45. What are its receivables days?",
      options: ["85 days", "55 days", "25 days", "175 days"],
      answer: 1,
      wrong: { 0: "This reverses the signs of inventory and payables days: 70 + 60 - 45.", 2: "This leaves out inventory days: 70 - 45.", 3: "This adds all three figures together." },
      why: "Cycle = inventory + receivables - payables, so receivables = 70 - 60 + 45 = 55 days.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-12", o: "c2a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT used to work out a manufacturer's cash operating cycle?",
      options: [
        "Raw materials holding period",
        "Work in progress period",
        "Receivables collection period",
        "Non-current asset turnover"
      ],
      answer: 3,
      wrong: { 0: "Raw materials days are part of inventory days.", 1: "Work in progress days are part of inventory days.", 2: "Receivables days are added to inventory days." },
      why: "The cycle uses raw materials, work in progress and finished goods days, plus receivables days, less payables days. Non-current assets are not working capital.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-13", o: "c2a", type: "mc", marks: 2, diff: 2,
      stem: "When calculating a manufacturer's raw materials holding period, raw materials inventory should be divided by ________ and multiplied by 365. Which words correctly complete this sentence?",
      options: ["revenue", "cost of sales", "raw material purchases", "trade payables"],
      answer: 2,
      wrong: { 0: "Revenue is at selling price; raw materials are at cost.", 1: "Cost of sales is used for work in progress and finished goods, which include labour and overheads.", 3: "Payables are divided by purchases, not the other way round." },
      why: "Raw materials are measured against the materials bought (or used); finished goods and work in progress against cost of sales.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-14", o: "c2a", type: "num", marks: 2, diff: 3,
      stem: "Rainzova Co's cost of sales is $1,095,000 and its credit sales are $1,642,500 a year. It holds inventory of $135,000, is owed $225,000 by customers and owes suppliers $105,000. Payables are measured against cost of sales. If it cuts receivables days by 10 days, what will its cash operating cycle be? Use a 365-day year and give your answer in days, to the nearest day.",
      answer: { value: 50, dp: 0, unit: "days" },
      steps: [
        "Inventory days = $135,000 ÷ $1,095,000 x 365 = 45 days.",
        "Receivables days = $225,000 ÷ $1,642,500 x 365 = 50 days.",
        "Payables days = $105,000 ÷ $1,095,000 x 365 = 35 days.",
        "Cycle now = 45 + 50 - 35 = 60 days; after cutting receivables by 10 days = 50 days."
      ],
      why: "Work each part with its own base (cost of sales for inventory and payables, credit sales for receivables), then take ten days off the receivables period.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-15", o: "c2a", type: "mc", marks: 2, diff: 3,
      stem: "Ingrid, finance director of Coldrivo Co, plans to cut the cash operating cycle by taking 30 extra days to pay its suppliers, most of whom are small firms. Which is the main risk of her plan?",
      options: [
        "Its inventory days will rise as a result",
        "Its receivables days will rise",
        "Suppliers may stop supplying it",
        "Its cycle will become longer"
      ],
      answer: 2,
      wrong: { 0: "Paying later has no direct effect on how long inventory is held.", 1: "Paying suppliers later does not change how fast customers pay.", 3: "Longer payables days shorten the cycle, which is why she proposes it." },
      why: "Stretching payables shortens the cycle but can cost supplier goodwill, prompt deliveries, discounts and credit rating, especially with small suppliers who depend on being paid.",
      rev: ['solve', 'fact']
    },
    // c2b: working capital ratios
    {
      id: "c2b-01", o: "c2b", type: "num", marks: 2, diff: 1,
      stem: "Using the figures below, what is Jorvessa Co's current ratio? Give your answer to two decimal places.",
      table: { caption: "Jorvessa Co: extracts", head: ["Item", "$"], rows: [["Inventory", "312,000"], ["Trade receivables", "405,000"], ["Cash", "18,000"], ["Trade payables", "286,000"], ["Bank overdraft", "104,000"], ["Tax payable", "30,000"]] },
      answer: { value: 1.75, dp: 2, unit: ":1" },
      steps: [
        "Current assets = $312,000 + $405,000 + $18,000 = $735,000.",
        "Current liabilities = $286,000 + $104,000 + $30,000 = $420,000.",
        "Current ratio = $735,000 ÷ $420,000 = 1.75:1."
      ],
      why: "The current ratio compares all current assets with all current liabilities, including the overdraft and tax due.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-02", o: "c2b", type: "mc", marks: 2, diff: 2,
      stem: "Using the figures below, what is Wexolva Co's quick ratio, to two decimal places?",
      table: { caption: "Wexolva Co: extracts", head: ["Item", "$"], rows: [["Inventory", "260,000"], ["Trade receivables", "330,000"], ["Cash", "45,000"], ["Trade payables", "240,000"], ["Bank overdraft", "110,000"]] },
      options: ["1.81:1", "1.56:1", "0.94:1", "1.07:1"],
      answer: 3,
      wrong: { 0: "This is the current ratio: it keeps inventory in.", 1: "This leaves the overdraft out of current liabilities.", 2: "This leaves out cash as well as inventory." },
      why: "Quick ratio = (current assets - inventory) ÷ current liabilities = ($330,000 + $45,000) ÷ ($240,000 + $110,000) = 1.07:1.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-03", o: "c2b", type: "num", marks: 2, diff: 2,
      stem: "Ambrexa Traders Co has revenue of $5,475,000, of which 80% is on credit. Its trade receivables are $648,000. What is its receivables collection period? Use a 365-day year and give your answer in days, to one decimal place.",
      answer: { value: 54, dp: 1, unit: "days" },
      steps: [
        "Credit sales = $5,475,000 x 80% = $4,380,000.",
        "Collection period = $648,000 ÷ $4,380,000 x 365 = 54.0 days."
      ],
      why: "Only credit sales create receivables, so the period is measured against credit sales; using total revenue would understate it (43.2 days).",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-04", o: "c2b", type: "mc", marks: 2, diff: 2,
      stem: "Corvanti Co has revenue of $2,190,000, cost of sales of $1,642,500 and credit purchases of $1,460,000. Its trade payables are $180,000. What is its payables payment period, using a 365-day year?",
      options: ["40 days", "45 days", "30 days", "8.1 days"],
      answer: 1,
      wrong: { 0: "This uses cost of sales; purchases are given, and they are what payables arise from.", 2: "This uses revenue, which is at selling price, not the cost of goods bought.", 3: "This divides purchases by payables, giving a turnover in times, not a period in days." },
      why: "Payables payment period = payables ÷ credit purchases x 365 = $180,000 ÷ $1,460,000 x 365 = 45 days.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-05", o: "c2b", type: "num", marks: 2, diff: 2,
      stem: "Selwavo Co's cost of sales for the year was $2,880,000. Inventory was $340,000 at the start of the year and $380,000 at the end. What was its inventory turnover, based on average inventory? Give your answer in times a year, to one decimal place.",
      answer: { value: 8, dp: 1, unit: "times" },
      steps: [
        "Average inventory = ($340,000 + $380,000) ÷ 2 = $360,000.",
        "Inventory turnover = $2,880,000 ÷ $360,000 = 8.0 times."
      ],
      why: "Inventory turnover = cost of sales ÷ average inventory. Cost of sales is used because inventory is held at cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-06", o: "c2b", type: "num", marks: 2, diff: 2,
      stem: "Hemvoria Co has revenue of $4,500,000, current assets of $1,150,000 and current liabilities of $790,000. What is its ratio of sales revenue to net working capital? Give your answer in times, to one decimal place.",
      answer: { value: 12.5, dp: 1, unit: "times" },
      steps: [
        "Net working capital = $1,150,000 - $790,000 = $360,000.",
        "Sales to net working capital = $4,500,000 ÷ $360,000 = 12.5 times."
      ],
      why: "The ratio shows how much revenue each $1 of net working capital supports; a sharp rise can be a sign of overtrading.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-07", o: "c2b", type: "mc", marks: 2, diff: 2,
      stem: "Ottravia Co's current ratio is 2.0:1, with current assets of $600,000 and current liabilities of $300,000. If it pays $100,000 of trade payables from its bank balance, what happens to its current ratio?",
      options: [
        "It falls to 1.67:1",
        "It stays at 2.0:1",
        "It rises to 3.0:1",
        "It rises to 2.5:1"
      ],
      answer: 3,
      wrong: { 0: "This cuts current assets but forgets that current liabilities fall too.", 1: "Equal falls in both totals change a ratio that is not 1:1.", 2: "This cuts current liabilities but forgets that cash falls too." },
      why: "Current assets fall to $500,000 and current liabilities to $200,000, so the ratio rises to 2.5:1. When the ratio is above 1, paying liabilities raises it.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-08", o: "c2b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about working capital ratios true or false?",
      rows: [
        "The quick ratio leaves inventory out of current assets.",
        "A current ratio below 1:1 always means a company is about to fail.",
        "Inventory turnover is measured with cost of sales.",
        "A receivables period well above the credit terms suggests weak credit control."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "Inventory is left out of the quick ratio because it is the least liquid current asset. Many cash retailers operate safely below 1:1. Inventory is at cost, so cost of sales is the base. Customers paying well after the terms point to poor collection.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-09", o: "c2b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) A very high current ratio may mean that funds are tied up in idle current assets. (2) A rising ratio of sales revenue to net working capital may be a sign of overtrading. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: each $1 of working capital is being stretched over more sales.", 1: "Statement 1 is also correct: excess current assets earn little.", 3: "Both statements are correct." },
      why: "Excess current assets raise liquidity ratios but cut return; sales racing ahead of working capital is a classic sign of overtrading.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-10", o: "c2b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a reason why working capital ratios should be read with care?",
      options: [
        "Year-end balances may not be typical of the year",
        "Norms differ widely between industries",
        "Revenue may include cash sales as well as credit sales",
        "The ratios can be compared with those of earlier years"
      ],
      answer: 3,
      wrong: { 0: "Seasonal or window-dressed year-end balances can distort the ratios.", 1: "A ratio that is weak in one industry can be normal in another.", 2: "Mixing cash sales into revenue understates receivables days." },
      why: "Comparing with earlier years is a way of using the ratios well, not a reason for care. The other three can make the ratios misleading.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-11", o: "c2b", type: "mc", marks: 2, diff: 3,
      stem: "Over two years Ostrevin Co's receivables collection period has risen from 42 to 61 days, while its credit terms stayed at 30 days and revenue was flat. Which is the most likely explanation?",
      options: [
        "Credit control has weakened or customers are in difficulty",
        "Customers are paying faster than the terms",
        "Cash sales have risen as a share of revenue",
        "Inventory is being sold more quickly"
      ],
      answer: 0,
      wrong: { 1: "The period is twice the terms and rising, so customers are paying slower.", 2: "More cash sales would cut, not raise, receivables against revenue.", 3: "Inventory turnover does not change how long customers take to pay." },
      why: "A collection period far above the terms and rising with flat sales means debts are being collected more slowly: weaker chasing, looser credit checks, or customers struggling to pay.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-12", o: "c2b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following would raise a company's quick ratio, if its quick ratio is currently below 1:1?",
      options: [
        "Buying inventory for cash",
        "Raising a long-term loan into the bank account",
        "Paying trade payables from cash",
        "Selling surplus inventory for cash at cost",
        "Using cash to buy a delivery van"
      ],
      answer: [1, 3],
      wrong: { 0: "Cash, a quick asset, turns into inventory, which the ratio leaves out.", 2: "With the ratio below 1, equal falls in quick assets and liabilities lower it further.", 4: "Cash leaves current assets for a non-current asset, so the ratio falls." },
      why: "A long-term loan adds cash with no new current liability. Selling inventory turns a non-quick asset into cash. Both add to quick assets without adding to current liabilities.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-13", o: "c2b", type: "mc", marks: 2, diff: 1,
      stem: "The receivables collection period is calculated as trade receivables divided by ________, multiplied by 365. Which words correctly complete this sentence?",
      options: ["cost of sales", "credit sales", "credit purchases", "trade payables"],
      answer: 1,
      wrong: { 0: "Receivables are at selling price, so they are compared with sales, not cost.", 2: "Purchases are the base for the payables period.", 3: "Payables play no part in the collection period." },
      why: "Receivables arise from credit sales, so the period is measured against them.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-14", o: "c2b", type: "mc", marks: 2, diff: 3,
      stem: "Arjun compares Fenvara Co's ratios with the industry: current ratio 0.8:1 (industry 0.7:1), inventory days 9 (industry 11), receivables days 2 (industry 3) and payables days 38 (industry 35). Fenvara is a grocery chain. What should Arjun conclude?",
      options: [
        "Fenvara is in serious liquidity trouble",
        "Fenvara is over-capitalised",
        "Its ratios are in line with its industry",
        "Fenvara should give customers longer credit"
      ],
      answer: 2,
      wrong: { 0: "A current ratio below 1 is normal for grocers, and Fenvara's is above the industry's.", 1: "Its current assets are low, not excessive.", 3: "Grocers sell for cash; longer credit would only tie up cash." },
      why: "Every ratio is close to or slightly better than the industry norm. Low current ratios are normal for cash retailers with fast-moving stock and supplier credit.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-15", o: "c2b", type: "match", marks: 2, diff: 2,
      stem: "Match each ratio with the figure it is divided by.",
      rows: ["Quick ratio", "Inventory days", "Receivables collection period", "Sales to net working capital"],
      cols: ["Current liabilities", "Cost of sales", "Credit sales", "Net working capital"],
      answer: [0, 1, 2, 3],
      why: "Quick assets ÷ current liabilities; inventory ÷ cost of sales x 365; receivables ÷ credit sales x 365; revenue ÷ net working capital.",
      rev: ['solve', 'fact']
    },
    // c2c: managing inventory
    {
      id: "c2c-01", o: "c2c", type: "num", marks: 2, diff: 1,
      stem: "Fernolla Co uses 40,000 units of a component a year. Each order costs $50 to place and holding one unit for a year costs $1.60. What is the economic order quantity? Give your answer to the nearest unit.",
      answer: { value: 1581, dp: 0, unit: "units" },
      steps: [
        "EOQ = √(2 x Co x D ÷ Ch) = √(2 x 50 x 40,000 ÷ 1.60).",
        "= √2,500,000 = 1,581.1, so 1,581 units."
      ],
      why: "The EOQ formula on the formulae sheet balances ordering costs, which fall as orders get bigger, against holding costs, which rise.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-02", o: "c2c", type: "num", marks: 2, diff: 2,
      stem: "Dunvaro Co needs 50,000 units a year. Each order costs $100 and holding a unit for a year costs $2.50. What is the total of its annual ordering and holding costs if it orders the economic order quantity each time? Give your answer to the nearest $.",
      answer: { value: 5000, dp: 0, unit: "$" },
      steps: [
        "EOQ = √(2 x 100 x 50,000 ÷ 2.50) = √4,000,000 = 2,000 units.",
        "Ordering cost = 50,000 ÷ 2,000 x $100 = 25 x $100 = $2,500.",
        "Holding cost = 2,000 ÷ 2 x $2.50 = $2,500.",
        "Total = $2,500 + $2,500 = $5,000."
      ],
      why: "At the EOQ the annual ordering and holding costs are equal; holding cost is charged on average inventory, half the order size.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-03", o: "c2c", type: "num", marks: 2, diff: 3,
      stem: "Pitchavo Co uses 45,000 units a year of a part priced at $6. Each order costs $50 and holding a unit for a year costs $2.00, whatever price is paid. Its economic order quantity is 1,500 units. The supplier offers a 2% discount on every unit if each order is for 4,500 units or more. By how much would Pitchavo's total annual inventory cost fall if it ordered 4,500 units at a time instead of the EOQ? Give your answer to the nearest $.",
      answer: { value: 3400, dp: 0, unit: "$" },
      steps: [
        "At 1,500: purchases 45,000 x $6 = $270,000; ordering 30 x $50 = $1,500; holding 750 x $2.00 = $1,500; total $273,000.",
        "At 4,500: purchases $270,000 x 0.98 = $264,600; ordering 10 x $50 = $500; holding 2,250 x $2.00 = $4,500; total $269,600.",
        "Fall in cost = $273,000 - $269,600 = $3,400."
      ],
      why: "With a bulk discount, compare total cost including purchases at the EOQ and at the discount threshold: the $5,400 discount outweighs the $2,000 net rise in ordering and holding costs.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-04", o: "c2c", type: "num", marks: 2, diff: 1,
      stem: "Wrenzolo Co uses 150 units of a material a day. The supplier delivers 6 days after an order is placed, and Wrenzolo keeps a buffer inventory of 300 units. At what level of inventory should it place an order? Give your answer to the nearest unit.",
      answer: { value: 1200, dp: 0, unit: "units" },
      steps: [
        "Usage in the lead time = 150 x 6 = 900 units.",
        "Reorder level = 900 + 300 buffer = 1,200 units."
      ],
      why: "Ordering when stock reaches lead-time demand plus the buffer means the delivery arrives just as the buffer would start to be used.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-05", o: "c2c", type: "mc", marks: 2, diff: 2,
      stem: "If the cost of holding a unit of inventory for a year rises while demand and ordering costs stay the same, what happens to the economic order quantity?",
      options: [
        "It rises, because each order must last longer",
        "It is unchanged, because demand has not changed",
        "It rises in proportion to the holding cost",
        "It falls, so that average inventory is lower"
      ],
      answer: 3,
      wrong: { 0: "Dearer holding makes it worth ordering less at a time, not more.", 1: "Holding cost is in the formula, so the EOQ changes.", 2: "Holding cost is in the denominator, under a square root: the EOQ falls." },
      why: "EOQ = √(2CoD ÷ Ch). A higher Ch lowers the EOQ: smaller, more frequent orders keep average inventory, and so holding cost, down.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-06", o: "c2c", type: "mc", marks: 2, diff: 2,
      stem: "Annual demand for a product rises to four times its old level, with ordering and holding costs per unit unchanged. What happens to the economic order quantity?",
      options: [
        "It doubles",
        "It rises four times",
        "It rises sixteen times",
        "It halves"
      ],
      answer: 0,
      wrong: { 1: "The EOQ moves with the square root of demand, not in proportion to it.", 2: "This squares the change instead of taking its square root.", 3: "Higher demand raises the EOQ; it does not lower it." },
      why: "EOQ = √(2CoD ÷ Ch); multiplying D by 4 multiplies the EOQ by √4 = 2.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-07", o: "c2c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are assumptions of the basic economic order quantity model?",
      options: [
        "Demand is known and constant through the year",
        "Holding costs fall as more units are held",
        "Orders arrive in several part-deliveries",
        "Buffer inventory is always needed",
        "The purchase price per unit does not depend on order size"
      ],
      answer: [0, 4],
      wrong: { 1: "Holding cost per unit is assumed constant.", 2: "Each order is assumed to arrive in full, at once.", 3: "The basic model assumes no stock-outs and so needs no buffer." },
      why: "The EOQ assumes steady, known demand and constant costs and prices, with no bulk discounts; when discounts exist, total costs must be compared separately.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-08", o: "c2c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about just-in-time (JIT) inventory management true or false?",
      rows: [
        "JIT needs suppliers who deliver reliably and on time.",
        "JIT increases the amount of buffer inventory held.",
        "JIT works best when demand is steady and predictable.",
        "Under JIT, a supply failure can quickly stop production."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "JIT aims to hold almost no inventory, so it depends on reliable suppliers and steady demand; with no buffer, a late delivery halts production.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-09", o: "c2c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) At the economic order quantity, annual ordering cost equals annual holding cost. (2) Holding buffer inventory changes the economic order quantity. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: buffer stock adds holding cost but is not in the EOQ formula.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: total cost is lowest where the two costs meet." },
      why: "The EOQ depends on Co, D and Ch only. Buffer inventory raises average inventory and holding cost, but the best order size is unchanged.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-10", o: "c2c", type: "mc", marks: 2, diff: 3,
      stem: "Folake runs production at Asquelin Co, which makes garden furniture. Demand is highly seasonal, and its main timber supplier, overseas, often delivers late. The board wants to move to just-in-time purchasing to cut holding costs. What should Folake advise?",
      options: [
        "Adopt JIT at once, since holding costs will fall",
        "Adopt JIT and hold no buffer, to save the most",
        "Use JIT only for the timber from the overseas supplier",
        "Keep buffer stocks until supply is reliable"
      ],
      answer: 3,
      wrong: { 0: "Lower holding costs would be outweighed by stock-outs and lost sales.", 1: "No buffer with late deliveries would stop production.", 2: "The unreliable overseas timber is the item least suited to JIT." },
      why: "JIT needs reliable, nearby suppliers and steady demand. With seasonal demand and late deliveries, removing stock would bring costly stock-outs.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-11", o: "c2c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a cost of holding inventory?",
      options: [
        "Interest on the money tied up in stock",
        "Insurance of the warehouse contents",
        "The cost of processing a purchase order",
        "Losses when goods become obsolete"
      ],
      answer: 2,
      wrong: { 0: "Finance on stock is a holding cost.", 1: "Insurance rises with the stock held, so it is a holding cost.", 3: "Obsolescence is a risk of holding stock, so it is a holding cost." },
      why: "Processing an order is an ordering cost: it depends on the number of orders, not the amount of stock held.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-12", o: "c2c", type: "mc", marks: 2, diff: 3,
      stem: "Bradovia Co buys 10,000 units a year at $25 each. Each order costs $32 and holding cost is 16% of the purchase price per unit a year, so its EOQ is 400 units. The supplier offers 1% off every unit on orders of 1,000 or more. What is the effect on Bradovia's total annual inventory cost of ordering 1,000 units at a time instead of 400?",
      options: [
        "A fall of $2,500",
        "A rise of $700",
        "A fall of $1,800",
        "A fall of $1,780"
      ],
      answer: 2,
      wrong: { 0: "This counts only the purchase saving and ignores the change in ordering and holding costs.", 1: "This ignores the purchase saving and compares only ordering and holding costs.", 3: "This keeps the holding cost at $4 a unit; at 16% of the discounted price it falls to $3.96." },
      why: "At 400: $250,000 + 25 x $32 + 200 x $4 = $251,600. At 1,000: $247,500 + 10 x $32 + 500 x $3.96 = $249,800. Total cost falls by $1,800.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-13", o: "c2c", type: "mc", marks: 2, diff: 1,
      stem: "At the economic order quantity, annual holding cost is ________ annual ordering cost. Which words correctly complete this sentence?",
      options: ["half of", "equal to", "double", "the square of"],
      answer: 1,
      wrong: { 0: "Half the order size is average inventory, not the ratio of the two costs.", 2: "If holding cost were double, a smaller order would cost less in total.", 3: "The square appears inside the EOQ formula, not between the costs." },
      why: "Total ordering and holding cost is lowest where the falling ordering cost equals the rising holding cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-14", o: "c2c", type: "num", marks: 2, diff: 2,
      stem: "Kilvexa Co buys 18,000 units a year of an item priced at $15. Each order costs $100. Holding a unit for a year costs $0.50 for storage plus finance at 10% a year on its purchase price. What is the economic order quantity? Give your answer to the nearest unit.",
      answer: { value: 1342, dp: 0, unit: "units" },
      steps: [
        "Holding cost per unit = $0.50 + 10% x $15 = $2.00.",
        "EOQ = √(2 x 100 x 18,000 ÷ 2) = √1,800,000 = 1,341.6, so 1,342 units."
      ],
      why: "Holding cost includes the finance cost of the money tied up in each unit, not just storage.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-15", o: "c2c", type: "mc", marks: 2, diff: 2,
      stem: "Under ABC analysis of inventory, which items receive the closest control?",
      options: [
        "The most numerous items, whatever their value",
        "The items with the lowest unit price",
        "The few items that make up most of the value",
        "The items ordered most recently"
      ],
      answer: 2,
      wrong: { 0: "Numerous low-value items are category C and need only light control.", 1: "Low-price items are usually in category C.", 3: "How recently an item was ordered has no part in ABC analysis." },
      why: "ABC analysis ranks items by annual usage value: the A items, few in number but most of the value, get tight control, frequent review and careful ordering.",
      rev: ['solve', 'fact']
    },
    // c2d: managing receivables
    {
      id: "c2d-01", o: "c2d", type: "num", marks: 2, diff: 2,
      stem: "Halsorra Co allows customers 40 days to pay but offers a 2% discount for payment within 10 days. What is the annual cost of the discount to Halsorra, on a compound basis? Use a 365-day year and give your answer as a percentage to one decimal place.",
      answer: { value: 27.9, dp: 1, unit: "%" },
      steps: [
        "Days saved t = 40 - 10 = 30.",
        "Cost = (1 + 2 ÷ 98)^(365 ÷ 30) - 1.",
        "= 1.020408^12.1667 - 1 = 0.2786, so 27.9%."
      ],
      why: "The customer pays $98 instead of $100, 30 days early: $2 on $98 for 30 days, compounded over the year.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-02", o: "c2d", type: "mc", marks: 2, diff: 2,
      stem: "Rovelza Co's customers normally pay in 40 days. It is considering a 1.5% discount for payment within 10 days. What is the annual cost of the discount, on a compound basis, using a 365-day year?",
      options: ["18.5%", "20.2%", "14.8%", "19.9%"],
      answer: 1,
      wrong: { 0: "This is the simple-interest cost, 1.5 ÷ 98.5 x 365 ÷ 30, without compounding.", 2: "This uses the full 40 days instead of the 30 days saved.", 3: "This compounds 1.5% without dividing by the $98.50 actually paid: 1.015^(365 ÷ 30) - 1." },
      why: "Cost = (1 + 1.5 ÷ 98.5)^(365 ÷ 30) - 1 = 20.2% a year.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-03", o: "c2d", type: "num", marks: 2, diff: 2,
      stem: "Qorvandel Co has annual credit sales of $7,300,000. Its customers take 60 days to pay. Tighter credit control would cut this to 45 days with no loss of sales. Receivables are financed by an overdraft at 8% a year. How much finance cost would Qorvandel save each year? Use a 365-day year and give your answer to the nearest $.",
      answer: { value: 24000, dp: 0, unit: "$" },
      steps: [
        "Receivables at 60 days = $7,300,000 x 60 ÷ 365 = $1,200,000.",
        "Receivables at 45 days = $7,300,000 x 45 ÷ 365 = $900,000.",
        "Saving = $300,000 x 8% = $24,000."
      ],
      why: "Receivables = credit sales x days ÷ 365; the saving is the finance cost on the fall in receivables.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-04", o: "c2d", type: "mc", marks: 2, diff: 3,
      stem: "Tilvarno Co has credit sales of $5,840,000 a year and customers pay in 60 days. It plans a 2% discount for payment within 10 days and expects customers with half of its sales to take it; the rest will still pay in 60 days. The overdraft costs 10% a year. What is the net annual effect of the discount?",
      options: [
        "A net benefit of $40,000",
        "A net cost of $76,800",
        "A net cost of $58,400",
        "A net cost of $18,400"
      ],
      answer: 3,
      wrong: { 0: "This counts the finance saving but leaves out the cost of the discount.", 1: "This charges the discount on all sales, not only the half that take it.", 2: "This counts the discount cost but leaves out the finance saving." },
      why: "Receivables fall from $960,000 (60 days) to $5,840,000 x (0.5 x 10 + 0.5 x 60) ÷ 365 = $560,000, saving $400,000 x 10% = $40,000. The discount costs $5,840,000 x 50% x 2% = $58,400. Net cost $18,400.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-05", o: "c2d", type: "num", marks: 2, diff: 3,
      stem: "Stonavex Co has credit sales of $6,570,000 a year and customers take 75 days to pay. A factor offers a non-recourse service for a fee of 1.75% of credit sales. It would cut the collection period to 45 days, save $40,000 a year of administration and remove bad debts, now 0.8% of credit sales. Receivables are financed at 8% a year. What is the net annual benefit of factoring? Use a 365-day year and give your answer to the nearest $.",
      answer: { value: 20785, dp: 0, unit: "$" },
      steps: [
        "Receivables fall from $6,570,000 x 75 ÷ 365 = $1,350,000 to $6,570,000 x 45 ÷ 365 = $810,000.",
        "Finance saved = $540,000 x 8% = $43,200.",
        "Bad debts saved = 0.8% x $6,570,000 = $52,560; admin saved = $40,000.",
        "Fee = 1.75% x $6,570,000 = $114,975.",
        "Net benefit = $43,200 + $52,560 + $40,000 - $114,975 = $20,785."
      ],
      why: "Factoring is judged by its fees against everything it saves: finance on lower receivables, administration and, without recourse, bad debts.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-06", o: "c2d", type: "mc", marks: 2, diff: 1,
      stem: "What is the main difference between factoring with recourse and factoring without recourse?",
      options: [
        "Without recourse, the factor bears the loss on bad debts",
        "Only factoring with recourse includes a cash advance",
        "With recourse, customers pay the company directly",
        "Without recourse, the company keeps its sales ledger"
      ],
      answer: 0,
      wrong: { 1: "Either kind may include a cash advance against invoices.", 2: "In both kinds the factor usually collects from customers.", 3: "In both kinds the factor usually runs the sales ledger." },
      why: "With recourse, unpaid debts are passed back to the company; without recourse, the factor takes the credit risk and charges more for it.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-07", o: "c2d", type: "mc", marks: 2, diff: 2,
      stem: "Petra, finance director of Cromvella Co, wants cash in advance on her invoices but does not want customers to know that a finance company is involved. Which service suits her best?",
      options: [
        "Non-recourse factoring",
        "Factoring with recourse",
        "Export credit insurance",
        "Invoice discounting"
      ],
      answer: 3,
      wrong: { 0: "A factor normally collects from customers, so they know of it.", 1: "With or without recourse, a factor usually collects the debts itself.", 2: "Credit insurance covers losses but gives no cash in advance." },
      why: "Invoice discounting advances cash against invoices while the company keeps collecting its own debts, so the arrangement can stay confidential.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-08", o: "c2d", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are useful sources of information about a new customer's creditworthiness?",
      options: [
        "References from the customer's bank and other suppliers",
        "The customer's own forecast of next year's sales",
        "A report from a credit rating agency",
        "The customer's promise to pay on time",
        "The size of the customer's first order"
      ],
      answer: [0, 2],
      wrong: { 1: "The customer's own forecast is unchecked and may be hopeful.", 3: "A promise gives no independent evidence.", 4: "A large first order says nothing about the ability to pay; it may even signal risk." },
      why: "Independent sources such as bank and trade references and credit agency reports show how the customer has paid others.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-09", o: "c2d", type: "match", marks: 2, diff: 2,
      stem: "Match each way of managing foreign receivables with what it does.",
      rows: ["Documentary credit (letter of credit)", "Forfaiting", "Export credit insurance", "Bill of exchange"],
      cols: ["Bank undertakes to pay on receipt of documents", "Medium-term receivables sold without recourse", "Covers losses if the buyer does not pay", "Buyer's signed promise to pay on a set date"],
      answer: [0, 1, 2, 3],
      why: "A letter of credit gives a bank's promise to pay against shipping documents; forfaiting sells bank-guaranteed medium-term debts; insurance covers non-payment; a bill of exchange is a negotiable promise to pay.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-10", o: "c2d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) An early settlement discount is worth offering only if its annual cost is below the cost of financing receivables. (2) An aged receivables analysis shows how long each balance has been outstanding. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: the analysis groups balances by age.", 1: "Statement 1 is also correct: the discount must cost less than the finance it saves.", 3: "Both statements are correct." },
      why: "A discount is a form of finance; it pays only if it is cheaper than the overdraft it replaces (or brings other savings). The aged analysis directs collection effort to the oldest debts.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-11", o: "c2d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a benefit a company may gain from factoring its receivables?",
      options: [
        "Cash received earlier through an advance",
        "Savings in sales ledger administration",
        "Protection from bad debts if it is without recourse",
        "Closer personal contact with its customers"
      ],
      answer: 3,
      wrong: { 0: "Factors commonly advance about 80% of invoices.", 1: "The factor takes over the sales ledger work.", 2: "Without recourse the factor bears the credit risk." },
      why: "Factoring puts a third party between the company and its customers, which can weaken, not strengthen, the relationship; some customers see it as a sign of cash trouble.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-12", o: "c2d", type: "num", marks: 2, diff: 3,
      stem: "Ellavont Co could win extra annual sales of $500,000 by offering credit to a riskier group of customers. Contribution is 30% of sales. These customers would take 73 days to pay, and 6% of their sales would become bad debts. Ellavont finances receivables at 10% a year on their invoice value. What is the net annual benefit of extending credit to them? Use a 365-day year and give your answer to the nearest $.",
      answer: { value: 110000, dp: 0, unit: "$" },
      steps: [
        "Extra contribution = $500,000 x 30% = $150,000.",
        "Bad debts = $500,000 x 6% = $30,000.",
        "Extra receivables = $500,000 x 73 ÷ 365 = $100,000; finance cost = $100,000 x 10% = $10,000.",
        "Net benefit = $150,000 - $30,000 - $10,000 = $110,000."
      ],
      why: "Looser credit is worth it if the contribution on extra sales beats the bad debts and the cost of financing the extra receivables.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-13", o: "c2d", type: "mc", marks: 2, diff: 2,
      stem: "Tomasz is credit controller at Dorvanex Co. Several large customers are now 90 days overdue on 30-day terms. Which step should normally come first?",
      options: [
        "Sell the debts to a debt collection agency",
        "Start legal action against each customer",
        "Chase them and stop further credit",
        "Write the balances off as bad debts"
      ],
      answer: 2,
      wrong: { 0: "Selling debts is a late step, after the company's own efforts fail.", 1: "Legal action is a last resort: costly and damaging to the relationship.", 3: "Writing off gives up on debts that may still be collected." },
      why: "Collection steps escalate: reminders, telephone calls and a stop on further supplies come before agencies and legal action.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-14", o: "c2d", type: "mc", marks: 2, diff: 1,
      stem: "Selling medium-term export receivables, usually guaranteed by a bank, at a discount and without recourse is called ________. Which word correctly completes this sentence?",
      options: ["forfaiting", "invoice discounting", "netting", "countertrade"],
      answer: 0,
      wrong: { 1: "Invoice discounting is borrowing against invoices with recourse, the company still collecting.", 2: "Netting offsets amounts owed between companies in a group.", 3: "Countertrade is paying for goods with other goods." },
      why: "Forfaiting gives an exporter cash now for bills or notes due over several years, passing the risk of non-payment to the forfaiter.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-15", o: "c2d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about managing receivables true or false?",
      rows: [
        "Credit limits should be reviewed as a customer's circumstances change.",
        "An early settlement discount is offered to every customer at the same cost, whether or not they take it.",
        "Looser credit terms can increase sales.",
        "Foreign receivables usually carry less risk than home ones."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Limits should follow a customer's payment record and finances. A discount costs only on the sales that take it. Longer credit attracts customers. Foreign debts carry extra risks: distance, law, currency and slower payment.",
      rev: ['solve', 'fact']
    },
    // c2e: managing payables
    {
      id: "c2e-01", o: "c2e", type: "num", marks: 2, diff: 2,
      stem: "A supplier to Marvenzo Co allows 60 days' credit but offers a 1.5% discount for payment within 10 days. What is the annual cost to Marvenzo of not taking the discount, on a compound basis? Use a 365-day year and give your answer as a percentage to one decimal place.",
      answer: { value: 11.7, dp: 1, unit: "%" },
      steps: [
        "Extra days of credit gained by refusing = 60 - 10 = 50.",
        "Cost = (1 + 1.5 ÷ 98.5)^(365 ÷ 50) - 1.",
        "= 1.015228^7.3 - 1 = 0.1166, so 11.7%."
      ],
      why: "Refusing the discount means paying $100 instead of $98.50 in return for 50 more days of credit: an implied interest rate of 11.7% a year.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-02", o: "c2e", type: "mc", marks: 2, diff: 2,
      stem: "A supplier offers Lymbrava Co a 2.5% discount for payment within 20 days instead of the usual 60 days. Lymbrava's overdraft costs 12% a year and has room to spare. What should Lymbrava do?",
      options: [
        "Refuse the discount: the overdraft costs 12%",
        "Take the discount: refusing costs about 26% a year",
        "Refuse the discount: the saving is only 2.5%",
        "Take the discount only if it can pay from cash"
      ],
      answer: 1,
      wrong: { 0: "Borrowing at 12% to pay early is cheaper than the 26% a year implied by refusing.", 2: "2.5% for 40 days is far more than 2.5% a year once annualised.", 3: "Borrowing on the overdraft to pay early still pays, since 12% is below 26%." },
      why: "Cost of refusing = (1 + 2.5 ÷ 97.5)^(365 ÷ 40) - 1 = 26.0%. That is more than the 12% overdraft, so Lymbrava should borrow and take the discount.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-03", o: "c2e", type: "num", marks: 2, diff: 3,
      stem: "Sudrovia Co buys goods of $2,920,000 a year and pays at 50 days. Its supplier offers 1.5% off for payment within 20 days. Taking the discount would be financed by the overdraft at 7% a year. Measure payables at the amount owed: now 50 days of the $2,920,000 paid at full price, and if the discount is taken 20 days of the discounted payments. Using a 365-day year, what is the net annual benefit of taking the discount? Give your answer to the nearest $.",
      answer: { value: 26832, dp: 0, unit: "$" },
      steps: [
        "Discount = $2,920,000 x 1.5% = $43,800.",
        "Payables now = $2,920,000 x 50 ÷ 365 = $400,000.",
        "Payables after = $2,876,200 x 20 ÷ 365 = $157,600.",
        "Extra overdraft interest = ($400,000 - $157,600) x 7% = $16,968.",
        "Net benefit = $43,800 - $16,968 = $26,832."
      ],
      why: "The benefit of an early payment discount is the discount itself; the cost is interest on the extra cash needed to pay sooner.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-04", o: "c2e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are risks of taking longer to pay suppliers than the agreed terms?",
      options: [
        "Suppliers may refuse further credit or delivery",
        "Inventory days will rise",
        "The company's credit rating may suffer",
        "Receivables days will rise",
        "The cash operating cycle will lengthen"
      ],
      answer: [0, 2],
      wrong: { 1: "Paying late does not change how long inventory is held.", 3: "Paying suppliers late does not affect customers' payments.", 4: "Longer payables days shorten the cycle." },
      why: "Late payment saves cash but damages trust: suppliers may stop supplies or credit, and credit agencies record the slow payment, making future credit harder to get.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-05", o: "c2e", type: "mc", marks: 2, diff: 1,
      stem: "Trade credit taken within the agreed terms is a cheap source of finance because ________. Which words correctly complete this sentence?",
      options: [
        "it carries no interest and needs no security",
        "suppliers always offer discounts",
        "it lengthens the cash operating cycle",
        "it is repayable only after a year"
      ],
      answer: 0,
      wrong: { 1: "Many suppliers offer no discount; when they do, refusing it has a cost.", 2: "Trade credit shortens the cycle.", 3: "Trade payables are usually due within one or two months." },
      why: "Within its terms, trade credit costs nothing directly and needs no security; it becomes costly only when a discount is given up or terms are broken.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-06", o: "c2e", type: "num", marks: 2, diff: 3,
      stem: "Hexavant Co buys 60,000 units a year at $10 each, ordering 5,000 units every month. The supplier offers 1% off every unit for orders of 15,000 units. Each order costs $200 and holding a unit for a year costs $0.80. By how much would Hexavant's total annual cost of buying and holding the units fall if it ordered 15,000 units at a time? Give your answer to the nearest $.",
      answer: { value: 3600, dp: 0, unit: "$" },
      steps: [
        "Now: purchases $600,000 + ordering 12 x $200 = $2,400 + holding 2,500 x $0.80 = $2,000; total $604,400.",
        "With the discount: purchases $594,000 + ordering 4 x $200 = $800 + holding 7,500 x $0.80 = $6,000; total $600,800.",
        "Fall in cost = $604,400 - $600,800 = $3,600."
      ],
      why: "A bulk purchase discount saves on price and ordering but raises holding cost; here the $6,000 discount and $1,600 ordering saving beat the $4,000 extra holding cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-07", o: "c2e", type: "match", marks: 2, diff: 2,
      stem: "Kuvalith Co must pay a supplier in a foreign currency in three months. Match each action with what it does.",
      rows: [
        "Agreeing now a rate at which to buy the currency in three months",
        "Paying the supplier now, before the currency rises",
        "Using the company's own receipts in that currency to pay",
        "Asking the supplier to invoice in Kuvalith's own currency"
      ],
      cols: ["Forward contract", "Leading", "Matching", "Invoicing in home currency"],
      answer: [0, 1, 2, 3],
      why: "A forward contract fixes the rate; leading pays early; matching uses receipts and payments in the same currency to offset; home-currency invoicing passes the currency risk to the supplier.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-08", o: "c2e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) Refusing an early settlement discount offered by a supplier has an implied interest cost. (2) If that implied cost is below the overdraft rate, the business should take the discount. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: if refusing costs less than the overdraft, it is cheaper to keep the credit.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: refusing the discount means paying more for more days of credit." },
      why: "Take the discount when refusing it costs more than borrowing; when refusing costs less, keep the supplier credit.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-09", o: "c2e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a sound part of managing trade payables?",
      options: [
        "Paying on the last day allowed by the terms",
        "Comparing the cost of discounts with the overdraft rate",
        "Keeping good relations with key suppliers",
        "Paying every supplier late, whatever the terms"
      ],
      answer: 3,
      wrong: { 0: "Using the full credit period agreed is sensible cash management.", 1: "This decides whether a discount is worth taking.", 2: "Good relations secure supplies, credit and fair prices." },
      why: "Paying beyond the agreed terms breaks the contract and risks lost supplies, credit and reputation; good practice uses the credit allowed, not more.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-10", o: "c2e", type: "num", marks: 2, diff: 2,
      stem: "Burtanova Co buys goods on credit of $2,190,000 a year and pays at 30 days. A new supplier agreement would let it pay at 45 days with no change in price. How much cash would this release? Use a 365-day year and give your answer to the nearest $.",
      answer: { value: 90000, dp: 0, unit: "$" },
      steps: [
        "Payables at 30 days = $2,190,000 x 30 ÷ 365 = $180,000.",
        "Payables at 45 days = $2,190,000 x 45 ÷ 365 = $270,000.",
        "Cash released = $270,000 - $180,000 = $90,000."
      ],
      why: "Each extra day of supplier credit keeps one day's purchases ($6,000 here) in the business.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-11", o: "c2e", type: "mc", marks: 2, diff: 3,
      stem: "Yuki, treasurer of Chedrava Co, must pay a foreign supplier in its currency in 90 days. She expects that currency to strengthen sharply against her own. With no hedge in place, what is the best timing of the payment?",
      options: [
        "Pay as late as the terms allow, to lag",
        "Pay now, to lead",
        "Pay half now and half at 90 days",
        "Delay beyond 90 days to wait for a fall"
      ],
      answer: 1,
      wrong: { 0: "Lagging pays when the currency is dearer, costing more in home currency.", 2: "Splitting only halves the loss she expects.", 3: "Paying beyond the terms breaks the agreement and the currency is expected to rise, not fall." },
      why: "If the foreign currency is expected to rise, paying early (leading) buys it at today's cheaper rate. The cost is the interest on paying 90 days sooner.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-12", o: "c2e", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about managing payables true or false?",
      rows: [
        "Trade credit is a source of short-term finance.",
        "A bulk purchase discount should be judged against the extra holding cost it brings.",
        "Paying a small supplier late carries no risk to the buyer.",
        "The implied cost of a forgone discount rises if the discount period is extended closer to the full credit period."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "Credit from suppliers finances inventory. Bulk buying raises stock and holding cost. Small suppliers may fail or stop supplying if paid late. The fewer days gained by refusing, the higher the annual cost of the discount given up.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-13", o: "c2e", type: "mc", marks: 2, diff: 2,
      stem: "Grantova Co pays its suppliers in 30 days. A supplier offers 1% off for payment within 10 days. Grantova's overdraft costs 9% a year. Which statement is correct?",
      options: [
        "Refusing costs about 1% a year, so keep the 30 days' credit",
        "Refusing costs about 20% a year, so take the discount",
        "Refusing costs about 20% a year, so keep the 30 days' credit",
        "Refusing costs about 13% a year, so take the discount"
      ],
      answer: 1,
      wrong: { 0: "1% for 20 days is far more than 1% a year once annualised.", 2: "The cost is right, but borrowing at 9% to pay early is cheaper than effectively paying 20% for the credit.", 3: "This uses the full 30 days instead of the 20 days of credit gained by refusing." },
      why: "Cost of refusing = (1 + 1 ÷ 99)^(365 ÷ 20) - 1 = 20.1% a year, well above the 9% overdraft, so Grantova should borrow and take the discount.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-14", o: "c2e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is a reason a company might choose NOT to take a supplier's early settlement discount, even though refusing it costs more than its overdraft rate?",
      options: [
        "Its overdraft is at its limit",
        "The discount would reduce its cost of sales",
        "Taking the discount would improve supplier goodwill",
        "Its cash operating cycle would become shorter"
      ],
      answer: 0,
      wrong: { 1: "A lower cost of sales is a reason to take the discount.", 2: "Better goodwill is a further reason to take it.", 3: "Paying sooner lengthens, not shortens, the cycle; and the cycle is not a reason to refuse." },
      why: "The discount is worth taking only if the company can find the cash. With no spare borrowing, liquidity comes first, even though the credit is dear.",
      rev: ['solve', 'fact']
    },
    // c2f: managing cash
    {
      id: "c2f-01", o: "c2f", type: "num", marks: 2, diff: 2,
      stem: "Dorsentia Co wants to manage its cash with the Miller-Orr model. Each purchase or sale of securities costs $50, the variance of its daily net cash flows is $9,000,000 and interest is 0.03% a day. What is the spread between the upper and lower limits? Give your answer to the nearest $.",
      answer: { value: 31201, dp: 0, unit: "$" },
      steps: [
        "Spread = 3 x (¾ x transaction cost x variance ÷ interest rate)^⅓.",
        "¾ x 50 x 9,000,000 = 337,500,000; ÷ 0.0003 = 1,125,000,000,000.",
        "Cube root = 10,400.4; spread = 3 x 10,400.4 = $31,201."
      ],
      why: "The Miller-Orr spread widens with the cost of each transaction and the volatility of cash flows, and narrows as the interest rate rises.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2f-02", o: "c2f", type: "mc", marks: 2, diff: 3,
      stem: "Hamblexo Co sets a minimum cash balance of $8,000. Each securities transaction costs $30, the standard deviation of daily net cash flows is $4,000 and interest is 0.025% a day. Using the Miller-Orr model, what is the return point?",
      options: ["$24,939", "$19,292", "$41,877", "$11,292"],
      answer: 1,
      wrong: { 0: "This puts the return point halfway up the spread instead of a third of the way.", 2: "This is the upper limit, $8,000 + the spread of $33,877.", 3: "This is a third of the spread without adding the lower limit." },
      why: "Variance = 4,000² = 16,000,000. Spread = 3 x (0.75 x 30 x 16,000,000 ÷ 0.00025)^⅓ = $33,877. Return point = $8,000 + $33,877 ÷ 3 = $19,292.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2f-03", o: "c2f", type: "num", marks: 2, diff: 2,
      stem: "Quarvelli Co needs $4,000,000 of cash a year, used evenly, and raises it by selling short-term investments. Each sale costs $50 and the investments earn 5% a year. Using the Baumol model, how much cash should it raise each time? Give your answer to the nearest $.",
      answer: { value: 89443, dp: 0, unit: "$" },
      steps: [
        "Amount = √(2 x cost per sale x annual cash needed ÷ interest rate).",
        "= √(2 x 50 x 4,000,000 ÷ 0.05) = √8,000,000,000 = $89,442.7, so $89,443."
      ],
      why: "The Baumol model uses the EOQ formula with cash as the item held: the cost per transaction replaces the order cost and interest forgone replaces the holding cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2f-04", o: "c2f", type: "num", marks: 2, diff: 2,
      stem: "Kemsora Co's sales were $100,000 in January, $120,000 in February and $150,000 in March. 20% of each month's sales are for cash. Of each month's total sales, a further 50% is received in the following month and 28% two months after the sale; the remaining 2% become bad debts. What are Kemsora's cash receipts from sales in March? Give your answer to the nearest $.",
      answer: { value: 118000, dp: 0, unit: "$" },
      steps: [
        "From March sales (cash) = 20% x $150,000 = $30,000.",
        "From February sales = 50% x $120,000 = $60,000.",
        "From January sales = 28% x $100,000 = $28,000.",
        "Total = $30,000 + $60,000 + $28,000 = $118,000."
      ],
      why: "A cash budget records receipts when the cash arrives, not when the sale is made; bad debts never arrive.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2f-05", o: "c2f", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following would NOT appear in a cash budget?",
      options: [
        "Payment of a dividend",
        "Receipt of a new bank loan",
        "Depreciation of machinery",
        "Payment for a new machine"
      ],
      answer: 2,
      wrong: { 0: "A dividend is paid in cash, so it appears.", 1: "A loan brings cash in, so it appears.", 3: "Buying a machine pays cash out, so it appears." },
      why: "Depreciation spreads the cost of an asset over its life; no cash moves, so it is left out of a cash budget.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2f-06", o: "c2f", type: "match", marks: 2, diff: 1,
      stem: "Match each reason for holding cash with Keynes' motive it illustrates.",
      rows: [
        "Paying wages and suppliers each month",
        "Keeping a buffer in case a large customer pays late",
        "Holding funds to buy a rival's shares if their price falls"
      ],
      cols: ["Transactions", "Precautionary", "Speculative"],
      answer: [0, 1, 2],
      why: "The transactions motive covers normal payments, the precautionary motive covers the unexpected, and the speculative motive covers opportunities.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2f-07", o: "c2f", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are advantages of a centralised treasury department for a group of companies?",
      options: [
        "Surpluses in some companies can be netted against deficits in others",
        "Each subsidiary keeps full control of its own cash",
        "Local managers can respond faster to local banking needs",
        "Larger sums can be borrowed and invested at better rates",
        "Each subsidiary must hold its own precautionary balance"
      ],
      answer: [0, 3],
      wrong: { 1: "Centralising takes control of cash away from subsidiaries.", 2: "Faster local response is an advantage of a decentralised treasury.", 4: "One central buffer replaces many local ones; that is a saving of centralising." },
      why: "Pooling cash cuts borrowing costs and idle balances, and dealing in larger amounts gets better rates from banks.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2f-08", o: "c2f", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about the Miller-Orr model. (1) A higher variance of daily cash flows widens the spread between the limits. (2) A higher interest rate widens the spread between the limits. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: the interest rate divides in the formula, so a higher rate narrows the spread.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: more volatile cash flows need wider limits." },
      why: "Spread = 3 x (¾ x transaction cost x variance ÷ interest rate)^⅓. Volatility widens it; dearer idle cash (a higher rate) narrows it.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2f-09", o: "c2f", type: "mc", marks: 2, diff: 2,
      stem: "Nadia, treasurer of Zemplitra Co, has $2m of surplus cash that must be available to pay a tax bill in exactly three months. Which investment is most suitable?",
      options: [
        "A three-month bank deposit or treasury bill",
        "Shares in a listed company",
        "A ten-year corporate bond",
        "A bank deposit needing a year's notice"
      ],
      answer: 0,
      wrong: { 1: "Share prices can fall sharply in three months; the capital is at risk.", 2: "A ten-year bond would have to be sold early at an uncertain price.", 3: "The cash would be locked up when the tax falls due." },
      why: "Short-term surplus cash should go where it is safe and liquid, with a maturity matched to when it is needed.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2f-10", o: "c2f", type: "mc", marks: 2, diff: 3,
      stem: "Greyvanti Co starts April with $20,000 in the bank. In April it expects receipts of $118,000 and the following outgoings: purchases paid $70,000, wages $40,000, depreciation $8,000 and other overheads paid $22,000. What is the expected bank balance at the end of April?",
      options: ["$(2,000)", "$14,000", "$6,000", "$(14,000)"],
      answer: 2,
      wrong: { 0: "This treats depreciation as a cash payment.", 1: "This adds depreciation back as if it were cash coming in.", 3: "This leaves out the opening balance." },
      why: "Cash payments = $70,000 + $40,000 + $22,000 = $132,000. Closing balance = $20,000 + $118,000 - $132,000 = $6,000. Depreciation is not a cash flow.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2f-11", o: "c2f", type: "num", marks: 2, diff: 2,
      stem: "Under the Miller-Orr model, Ruthvanto Co has a lower limit of $5,000 and a spread of $18,000. Its cash balance has just reached the upper limit. How much should it spend on buying securities? Give your answer to the nearest $.",
      answer: { value: 12000, dp: 0, unit: "$" },
      steps: [
        "Upper limit = $5,000 + $18,000 = $23,000.",
        "Return point = $5,000 + $18,000 ÷ 3 = $11,000.",
        "Securities bought = $23,000 - $11,000 = $12,000."
      ],
      why: "At the upper limit, enough securities are bought to bring cash back to the return point: two thirds of the spread.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2f-12", o: "c2f", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about cash management models true or false?",
      rows: [
        "The Baumol model assumes cash is used at a steady, known rate.",
        "The Miller-Orr model suits cash flows that are uncertain.",
        "The Miller-Orr lower limit is worked out by the model itself.",
        "Both models balance the cost of transactions against interest forgone."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "Baumol assumes steady use; Miller-Orr allows random flows. Management sets the Miller-Orr lower limit (for example a minimum the bank requires). Both trade transaction costs against the interest lost on idle cash.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2f-13", o: "c2f", type: "mc", marks: 2, diff: 1,
      stem: "In the Miller-Orr model, the return point is set ________ above the lower limit. Which words correctly complete this sentence?",
      options: ["half the spread", "one third of the spread", "the whole spread", "two thirds of the spread"],
      answer: 1,
      wrong: { 0: "The return point is not midway; it sits nearer the lower limit.", 2: "The whole spread above the lower limit is the upper limit.", 3: "Two thirds of the spread is the amount bought at the upper limit, not where the return point sits." },
      why: "Return point = lower limit + spread ÷ 3. Setting it low keeps less idle cash, since buying securities costs the same as selling them.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2f-14", o: "c2f", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT an advantage of preparing a monthly cash budget?",
      options: [
        "It shows in advance when borrowing will be needed",
        "It shows when surplus cash can be invested",
        "It records the profit earned each month",
        "It supports a request to the bank for an overdraft"
      ],
      answer: 2,
      wrong: { 0: "Forecast shortfalls show when to arrange finance.", 1: "Forecast surpluses show when to invest.", 3: "Banks expect a cash forecast with a request for finance." },
      why: "A cash budget forecasts receipts and payments, not profit; profit includes non-cash items and is shown in the budgeted statement of profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2f-15", o: "c2f", type: "mc", marks: 2, diff: 3,
      stem: "Diego, finance manager of Pyrvento Co, finds that the company keeps $3m in a current account paying no interest 'just in case', while its daily cash flows vary only a little. What should he recommend?",
      options: [
        "Keep the cash, since a larger buffer is always safer",
        "Invest the surplus short term, keeping a small buffer",
        "Invest the whole $3m in long-dated bonds",
        "Use the cash to pay suppliers before their terms are up"
      ],
      answer: 1,
      wrong: { 0: "Idle cash has an opportunity cost; stable flows need only a small buffer.", 2: "Long-dated bonds are not liquid enough for a working balance.", 3: "Paying early without a discount gives up free credit and earns nothing." },
      why: "With stable cash flows the precautionary need is small. Surplus cash should earn a return in safe, liquid short-term investments, keeping a modest buffer.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-16", o: "c2b", type: "mc", marks: 2, diff: 2,
      stem: "Extracts from Dunholt Co's latest accounts show revenue of $14,600,000, all on credit, and cost of sales of $9,125,000. At the year end it held inventory of $1,500,000, trade receivables of $2,200,000 and trade payables of $1,000,000. Purchases are taken to equal cost of sales, and a year has 365 days. What is Dunholt's cash operating cycle?",
      options: ["155 days", "75 days", "52.5 days", "90 days"],
      answer: 1,
      wrong: { 0: "This adds the payables period; payables shorten the cycle, so they are deducted.", 2: "This works inventory days on revenue (37.5 days) instead of cost of sales.", 3: "This works payables days on revenue (25 days) instead of cost of sales (purchases)." },
      why: "Inventory days = 1,500 ÷ 9,125 x 365 = 60; receivables days = 2,200 ÷ 14,600 x 365 = 55; payables days = 1,000 ÷ 9,125 x 365 = 40. Cycle = 60 + 55 - 40 = 75 days.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-16", o: "c2d", type: "mc", marks: 2, diff: 3,
      stem: "Halvard Co's credit sales are $24,000,000 a year, and customers take 60 days to pay. It plans to offer a 1.5% discount for payment within 15 days. It expects customers making 40% of sales to take the discount; the rest will still pay in 60 days. Receivables are financed by an overdraft at 6% a year, and a year has 365 days. What is the net effect of the discount on Halvard's annual profit before tax?",
      options: [
        "A net cost of $288,986",
        "A net benefit of $11,836",
        "A net benefit of $71,014",
        "A net cost of $72,986"
      ],
      answer: 3,
      wrong: { 0: "This charges the discount on all credit sales; only the 40% of sales that take it up get it.", 1: "This charges the 1.5% on the receivables balance; the discount is a cost on the credit sales of the customers who take it.", 2: "This counts the finance saved but leaves out the cost of the discount." },
      why: "Receivables now $24m x 60 ÷ 365 = $3,945,205; after: $9.6m x 15 ÷ 365 + $14.4m x 60 ÷ 365 = $2,761,644. Finance saved = $1,183,562 x 6% = $71,014. Discount = 1.5% x $9.6m = $144,000. Net cost = $72,986.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-17", o: "c2d", type: "mc", marks: 2, diff: 3,
      stem: "Osmar Co's credit sales are $18,250,000 a year, and customers now take 60 days to pay. A factor offers to manage its receivables, which it says will cause the collection period to fall to 40 days. The factor would advance 80% of receivables at 7% a year and charge a fee of 1% of credit sales. The remaining receivables would be financed by Osmar's overdraft at 5% a year. A year has 365 days. What would be the total annual cost of financing receivables plus the factor's fee?",
      options: [
        "$152,000",
        "$314,500",
        "$322,500",
        "$248,500"
      ],
      answer: 1,
      wrong: { 0: "This charges the 1% fee on receivables ($2,000,000) instead of on credit sales.", 2: "This finances all receivables at the factor's 7%; only the 80% advance costs 7%, the rest is on the 5% overdraft.", 3: "This reads 'fall to 40 days' as 'fall by 40 days' (to 20 days), giving receivables of $1,000,000 instead of $2,000,000." },
      why: "Receivables = $18,250,000 x 40 ÷ 365 = $2,000,000. Advance $1,600,000 x 7% = $112,000; rest $400,000 x 5% = $20,000. Fee = 1% x $18,250,000 = $182,500. Total = $314,500.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-18", o: "c2d", type: "match", marks: 2, diff: 2,
      stem: "Bryn, the credit controller of Lomax Co, is preparing a paper on factoring and early settlement discounts for the board. A colleague has drafted the statements below. Is each statement true or false?",
      rows: [
        "Factoring with recourse passes the risk of bad debts to the factor",
        "The cost of a discount is charged on the receivables balance",
        "Invoice discounting means the lender collects the debts from customers",
        "A 2% discount for paying 30 days early costs about 2% a year"
      ],
      cols: ["True", "False"],
      answer: [1, 1, 1, 1],
      why: "All four are false. With recourse, Lomax keeps the bad debts; only non-recourse factoring passes them on. A discount costs its rate on the sales of the customers who take it. Under invoice discounting Lomax still collects. 2% for 30 days is about 28% a year.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2f-16", o: "c2f", type: "mr", marks: 2, diff: 2,
      stem: "Kavanagh Group has five subsidiaries, each managing its own bank accounts. At present two of them are overdrawn, paying 9% a year, while the other three hold deposits earning 2%. Each keeps its own cash buffer for emergencies. The group finance director proposes a single central treasury department. Which TWO of the following are benefits of centralising the treasury?",
      options: [
        "Surpluses can be netted against overdrafts, cutting interest costs",
        "Larger deals can win better rates and lower bank charges",
        "Local managers gain more control over their own cash",
        "Each subsidiary can hold a larger precautionary buffer"
      ],
      answer: [0, 1],
      wrong: { 2: "Centralising takes control of cash away from local managers; that is a drawback, not a benefit.", 3: "The group needs one buffer instead of five, so in total less precautionary cash is held." },
      why: "A central treasury pools balances, so one subsidiary's surplus funds another's deficit instead of borrowing at 9% while lending at 2%. It deals in larger sums at better rates, holds one precautionary buffer and uses expert staff.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2f-17", o: "c2f", type: "mc", marks: 2, diff: 2,
      stem: "Vesna Co spends $3,600,000 of cash evenly through the year. It keeps surplus funds in short-term securities that yield 4% a year, and each sale of securities to raise cash costs $80. The treasurer uses the Baumol model to decide how much cash to raise each time securities are sold. What is the optimal amount to raise each time?",
      options: ["$84,853", "$34,641", "$120,000", "$12,000"],
      answer: 2,
      wrong: { 0: "This leaves out the 2 in the formula.", 1: "This uses the monthly need of $300,000 with an annual interest rate.", 3: "This enters the interest rate as 4 instead of 0.04." },
      why: "Baumol: Q = √(2 x cost per transaction x annual cash needed ÷ interest rate) = √(2 x $80 x $3,600,000 ÷ 0.04) = √14,400,000,000 = $120,000. Vesna would sell securities 30 times a year.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2f-18", o: "c2f", type: "mc", marks: 2, diff: 2,
      stem: "Ottoline runs the treasury of Calder Co, a utility whose customers pay by direct debit on fixed dates and whose costs are paid on a regular schedule. Its daily cash flows are steady and can be forecast closely for the year. She wants a model to decide how much cash to transfer from investments each time the bank balance runs low. Which model suits Calder best, and why?",
      options: [
        "The Miller-Orr model, because cash flows are steady",
        "The Baumol model, because cash use is steady and known",
        "The Miller-Orr model, as it needs no estimate of variance",
        "The Baumol model, because it allows for random inflows"
      ],
      answer: 1,
      wrong: { 0: "Miller-Orr is designed for cash flows that vary unpredictably, not steady ones.", 2: "Miller-Orr needs the variance of daily cash flows to set the spread.", 3: "Baumol assumes steady, known use of cash; it does not allow for random inflows." },
      why: "The Baumol model treats cash like inventory used at a steady, known rate, which fits Calder. The Miller-Orr model sets limits and a return point for cash flows that fluctuate at random, using their variance.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2f-19", o: "c2f", type: "match", marks: 2, diff: 2,
      stem: "Arlo is training a junior treasury analyst at Peverell Co, which uses the Miller-Orr model to manage its bank balance. The analyst has written the notes below. Is each note true or false?",
      rows: [
        "The spread is wider when each sale or purchase of securities costs more",
        "The return point is halfway between the lower and upper limits",
        "When cash reaches the lower limit, the company buys securities",
        "More volatile cash flows give a narrower spread"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 1, 1],
      why: "Only the first is true: transaction cost is in the numerator of the spread formula, so a higher cost widens it. The return point is the lower limit plus one third of the spread; at the lower limit securities are sold to restore cash; and more volatile flows widen the spread.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-c2-01", area: "c", o: ["c2a", "c2b", "c2c"],
      scenario: "Ravenqual Co distributes kitchen equipment to restaurants. Its finance director has prepared the figures below for a review of working capital. All sales are on credit, and payables are measured against cost of sales. Ravenqual's best-selling line, a commercial blender, has annual demand of 52,000 units; each order costs $160 to place and holding one blender for a year costs $2.60. At present Ravenqual orders 6,000 blenders at a time. The board is considering four changes: giving its largest customers 70 days' credit, agreeing 50 days' credit with suppliers, ordering blenders in the economic order quantity, and holding a larger buffer inventory. The sales director has also proposed tightening credit control so that customers pay 10 days sooner than they do now.",
      table: { caption: "Ravenqual Co: figures for the year", head: ["Item", "$'000"], rows: [["Revenue", "7,300"], ["Cost of sales", "5,110"], ["Inventory", "700"], ["Trade receivables", "1,000"], ["Cash", "40"], ["Trade payables", "560"], ["Bank overdraft", "400"]] },
      items: [
        {
          id: "mtq-c2-01-1", type: "num", marks: 2, diff: 1,
          stem: "What is Ravenqual's cash operating cycle? Use a 365-day year and give your answer in days, to the nearest day.",
          answer: { value: 60, dp: 0, unit: "days" },
          steps: [
            "Inventory days = 700 ÷ 5,110 x 365 = 50 days.",
            "Receivables days = 1,000 ÷ 7,300 x 365 = 50 days.",
            "Payables days = 560 ÷ 5,110 x 365 = 40 days.",
            "Cycle = 50 + 50 - 40 = 60 days."
          ],
          why: "Inventory and payables are measured against cost of sales and receivables against revenue; payables days are deducted.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c2-01-2", type: "mc", marks: 2, diff: 1,
          stem: "What is Ravenqual's quick ratio, to two decimal places?",
          options: ["1.81:1", "1.86:1", "1.08:1", "1.04:1"],
          answer: 2,
          wrong: { 0: "This is the current ratio: it keeps inventory in.", 1: "This leaves the overdraft out of current liabilities.", 3: "This leaves out cash as well as inventory." },
          why: "Quick ratio = (1,000 + 40) ÷ (560 + 400) = 1,040 ÷ 960 = 1.08:1.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c2-01-3", type: "num", marks: 2, diff: 2,
          stem: "What is the economic order quantity for blenders? Give your answer to the nearest unit.",
          answer: { value: 2530, dp: 0, unit: "units" },
          steps: [
            "EOQ = √(2 x Co x D ÷ Ch) = √(2 x 160 x 52,000 ÷ 2.60).",
            "= √6,400,000 = 2,529.8, so 2,530 units."
          ],
          why: "The EOQ balances the cost of placing orders against the cost of holding stock; it is well below the 6,000 units Ravenqual now orders.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c2-01-4", type: "match", marks: 2, diff: 2,
          stem: "For each change the board is considering, show whether it would lengthen or shorten Ravenqual's cash operating cycle, all else equal.",
          rows: [
            "Giving its largest customers 70 days' credit",
            "Agreeing 50 days' credit with suppliers",
            "Ordering blenders in the economic order quantity",
            "Holding a larger buffer inventory"
          ],
          cols: ["Lengthen", "Shorten"],
          answer: [0, 1, 1, 0],
          why: "Longer customer credit and more buffer stock add days. Longer supplier credit takes days off. Ordering about 2,530 instead of 6,000 more than halves average inventory, cutting inventory days.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c2-01-5", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO of the following would follow from the sales director's proposal, if customers paid 10 days sooner and sales were unchanged?",
          options: [
            "Receivables would fall by about $200,000",
            "Inventory days would fall by 10 days",
            "The cash operating cycle would shorten by 10 days",
            "Payables days would rise by 10 days",
            "Revenue would be certain to rise"
          ],
          answer: [0, 2],
          wrong: { 1: "Collecting faster does not change how long inventory is held.", 3: "Supplier terms are not affected by customer terms.", 4: "Tighter credit may lose some customers; it does not raise revenue." },
          why: "Ten fewer days of credit on sales of $7.3m frees $7,300,000 x 10 ÷ 365 = $200,000, and the cycle loses the same 10 days.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-c2-02", area: "c", o: ["c2d", "c2e", "c2f"],
      scenario: "Calvetro Co makes packaging. Its customers take 55 days to pay, and it is thinking of offering a 2% discount for payment within 10 days. Separately, its main supplier has offered a 1.5% discount for payment within 10 days instead of the usual 45 days. Calvetro's overdraft costs 9% a year and has room to spare. Its treasurer, Daniel, wants to manage the bank balance with the Miller-Orr model. The bank requires a minimum balance of $25,000, each purchase or sale of short-term securities costs $70, the standard deviation of daily net cash flows is $3,500 and short-term interest is 0.03% a day.",
      items: [
        {
          id: "mtq-c2-02-1", type: "num", marks: 2, diff: 2,
          stem: "What would be the annual cost to Calvetro of offering its customers the 2% discount, on a compound basis? Use a 365-day year and give your answer as a percentage to one decimal place.",
          answer: { value: 17.8, dp: 1, unit: "%" },
          steps: [
            "Days saved = 55 - 10 = 45.",
            "Cost = (1 + 2 ÷ 98)^(365 ÷ 45) - 1 = 1.020408^8.1111 - 1 = 0.1781, so 17.8%."
          ],
          why: "Customers taking the discount pay 98 instead of 100, 45 days early; compounded over the year that is about twice the 9% overdraft rate.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c2-02-2", type: "mc", marks: 2, diff: 2,
          stem: "What should Calvetro do about its supplier's offer?",
          options: [
            "Refuse it, because 1.5% is less than the 9% overdraft rate",
            "Refuse it, because paying early lengthens the cash operating cycle",
            "Take it only if it can pay from cash it already holds",
            "Take it: refusing costs about 17% a year"
          ],
          answer: 3,
          wrong: { 0: "1.5% is earned for 35 days; annualised it is about 17%, not 1.5%.", 1: "The cycle lengthens a little, but the cost of refusing is far above the cost of borrowing.", 2: "The overdraft has room, and borrowing at 9% to earn about 17% pays." },
          why: "Cost of refusing = (1 + 1.5 ÷ 98.5)^(365 ÷ 35) - 1 = 17.1% a year, against 9% for the overdraft, so Calvetro should borrow and take the discount.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c2-02-3", type: "num", marks: 2, diff: 3,
          stem: "Using the Miller-Orr model, what is the return point for Calvetro's cash balance? Give your answer to the nearest $.",
          answer: { value: 37894, dp: 0, unit: "$" },
          steps: [
            "Variance = 3,500² = 12,250,000.",
            "Spread = 3 x (0.75 x 70 x 12,250,000 ÷ 0.0003)^⅓ = 3 x (2,143,750,000,000)^⅓ = 3 x 12,894.1 = $38,682.",
            "Return point = $25,000 + $38,682 ÷ 3 = $25,000 + $12,894 = $37,894."
          ],
          why: "The model uses the variance (standard deviation squared) and a daily interest rate to match daily cash flows; the return point is a third of the spread above the lower limit.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c2-02-4", type: "mc", marks: 2, diff: 2,
          stem: "Calvetro's bank balance has just risen to the Miller-Orr upper limit. What should Daniel do?",
          options: [
            "Sell securities, bringing the balance down to the return point",
            "Buy securities, bringing the balance down to the return point",
            "Buy securities, bringing the balance down to the lower limit",
            "Buy securities, bringing the balance halfway between the limits"
          ],
          answer: 1,
          wrong: { 0: "Selling securities brings cash in, which would raise the balance further.", 2: "Going down to the lower limit would leave no room before securities must be sold again, raising transaction costs.", 3: "The model returns cash to the return point, a third of the spread above the lower limit, not halfway." },
          why: "At the upper limit, surplus cash (two thirds of the spread) is used to buy securities, bringing the balance back to the return point.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c2-02-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Calvetro's plans true or false?",
          rows: [
            "Offering customers a discount for early payment raises the finance cost of receivables.",
            "The Miller-Orr lower limit of $25,000 is worked out by the model itself.",
            "A higher daily interest rate would narrow the Miller-Orr spread.",
            "Taking the supplier's discount would shorten Calvetro's payables days."
          ],
          cols: ["True", "False"],
          answer: [1, 1, 0, 0],
          why: "Faster collection lowers receivables and their finance cost; the discount is the cost. The lower limit is set by management, here the bank's minimum. The rate divides in the formula. Paying in 10 days instead of 45 shortens payables days.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-c2-03", area: "c", o: ["c2a", "c2b", "c3a", "c3b", "c1b"],
      scenario: "Gorran Co is a wholesaler of kitchen equipment. All its sales are on credit. To win business from two national chains, it offered longer credit in 20X6 and began holding larger stocks so that every order could be met from the warehouse. Revenue grew by 20%. The finance director, Kerensa, notes that the company moved from a cash surplus to an overdraft during the year, while its five-year bank loan of $6.0m stayed the same. The bank has asked for an explanation before it renews the overdraft facility of $2.5m next month. Purchases may be taken to equal cost of sales, and a year has 365 days. Extracts from Gorran's financial statements are below ($m).",
      table: { caption: "Gorran Co: extracts ($m)", head: ["Item", "20X6", "20X5"], rows: [["Revenue", 43.8, 36.5], ["Cost of sales", 32.85, 25.55], ["Inventory", 6.3, 4.2], ["Trade receivables", 7.2, 5.0], ["Cash", 0, 0.8], ["Trade payables", 3.6, 3.5], ["Bank overdraft", 2.1, 0], ["Five-year bank loan", 6.0, 6.0]] },
      items: [
        {
          id: "mtq-c2-03-1", type: "num", marks: 2, diff: 2,
          stem: "What was Gorran's cash operating cycle in 20X6, using year-end figures? Give your answer in days to the nearest whole day.",
          answer: { value: 90, dp: 0, unit: "days" },
          steps: [
            "Inventory days = 6.3 ÷ 32.85 x 365 = 70 days.",
            "Receivables days = 7.2 ÷ 43.8 x 365 = 60 days.",
            "Payables days = 3.6 ÷ 32.85 x 365 = 40 days.",
            "Cycle = 70 + 60 - 40 = 90 days (20X5: 60 + 50 - 50 = 60 days)."
          ],
          why: "The cash operating cycle is the time between paying suppliers and collecting from customers: inventory days plus receivables days less payables days.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c2-03-2", type: "mc", marks: 2, diff: 2,
          stem: "What was Gorran's quick (acid test) ratio at the end of 20X6?",
          options: ["2.37", "2.00", "1.26", "3.75"],
          answer: 2,
          wrong: { 0: "This is the current ratio, which includes inventory.", 1: "This leaves the overdraft out of current liabilities; an overdraft repayable on demand is a current liability.", 3: "This is the current ratio with the overdraft left out." },
          why: "Quick ratio = (current assets - inventory) ÷ current liabilities = 7.2 ÷ (3.6 + 2.1) = 1.26, down from (5.0 + 0.8) ÷ 3.5 = 1.66 in 20X5.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c2-03-3", type: "mc", marks: 2, diff: 2,
          stem: "By how much did Gorran's investment in inventory and receivables, less trade payables, rise during 20X6?",
          options: ["$3.5m", "$2.9m", "$1.3m", "$4.2m"],
          answer: 3,
          wrong: { 0: "This is the rise in total current assets, which includes the fall in cash.", 1: "This is the swing in cash, from $0.8m in hand to a $2.1m overdraft: the result of the rise, not its size.", 2: "This is the change in net current assets with the overdraft counted, which nets off the finance used." },
          why: "Inventory + receivables - payables: 20X6 6.3 + 7.2 - 3.6 = $9.9m; 20X5 4.2 + 5.0 - 3.5 = $5.7m. The rise of $4.2m had to be financed, mostly by using up cash and the overdraft.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c2-03-4", type: "mr", marks: 2, diff: 2,
          stem: "Which THREE of the following are signs in Gorran's figures that it may be overtrading?",
          options: [
            "Revenue grew fast while the cash balance turned into an overdraft",
            "Receivables days lengthened from 50 to 60 days",
            "The five-year loan stayed at $6.0m",
            "Inventory rose much faster than cost of sales",
            "Cost of sales grew more slowly than revenue",
            "The quick ratio rose during the year"
          ],
          answer: [0, 1, 3],
          wrong: { 2: "An unchanged long-term loan is not itself a sign: the point is that growth was funded short-term.", 4: "Cost of sales grew faster than revenue, by 28.6% against 20%.", 5: "The quick ratio fell, from 1.66 to 1.26." },
          why: "Overtrading is fast growth without enough long-term finance: sales rise, inventory and receivables grow faster still, and the gap is filled with short-term borrowing, so liquidity falls.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c2-03-5", type: "match", marks: 2, diff: 2,
          stem: "Kerensa is preparing her reply to the bank. Is each statement about Gorran's working capital funding true or false?",
          rows: [
            "Funding a lasting rise in working capital with an overdraft is an aggressive policy",
            "An overdraft is risky because the bank can ask for repayment at short notice",
            "A matching policy would fund permanent current assets with short-term finance",
            "Long-term finance usually costs more than an overdraft but is less risky"
          ],
          cols: ["True", "False"],
          answer: [0, 0, 1, 0],
          why: "The higher inventory and receivables are permanent, so funding them with an overdraft is aggressive: cheaper, but repayable on demand. Matching funds permanent assets long-term and fluctuating ones short-term.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: [
    {
      id: "cr-c2-01", area: "c", o: ["c2d"],
      scenario: "Wendrovax Co sells building materials to trade customers, mostly small building firms, on 30-day terms. Its credit sales are $18,250,000 a year and are expected to stay at that level. Customers take 70 days to pay on average, and bad debts are 1.5% of credit sales. The credit control team costs $180,000 a year and has struggled since two experienced staff left: invoices are often sent a week or more after delivery, reminders are irregular, and new customers are given credit on the strength of a telephone call. Receivables are financed by an overdraft costing 7% a year. The finance director is considering two proposals. Proposal A is an early settlement discount of 1.5% for payment within 20 days. She expects customers with 40% of sales by value to take it; the rest would still pay in 70 days. Because the discount would encourage prompt payment, bad debts are expected to fall to 1.2% of credit sales. Proposal B is to factor all receivables without recourse. The factor would run the sales ledger and expects to cut the collection period to 40 days. Its fee would be 2.0% of credit sales. It would advance 80% of the receivables outstanding at an interest rate of 9% a year; the other 20% would be financed by the overdraft. The factor would bear all bad debts, and Wendrovax would save $130,000 a year of credit control costs. Wendrovax's managing director worries that customers, many of whom have bought from the company for years, would dislike dealing with a factor, and that some may see it as a sign that Wendrovax is short of cash. Use a 365-day year.",
      table: { caption: "Wendrovax Co: receivables data", head: ["Item", "Now", "Proposal A", "Proposal B"], rows: [["Credit sales a year", "$18,250,000", "$18,250,000", "$18,250,000"], ["Collection period", "70 days", "20 days for 40% of sales, 70 days for the rest", "40 days"], ["Bad debts (% of credit sales)", "1.5%", "1.2%", "Borne by the factor"], ["Cost of the scheme", "None", "1.5% discount on sales paid early", "Fee of 2.0% of credit sales"], ["Finance", "Overdraft at 7%", "Overdraft at 7%", "80% advance at 9%, rest overdraft at 7%"]] },
      items: [
        {
          id: "cr-c2-01-1", type: "fill", marks: 4, diff: 2, unit: "$",
          stem: "Complete the evaluation of Proposal A, the early settlement discount.",
          lines: [
            { t: "Receivables now (70 days)", v: 3500000 },
            { t: "Receivables under Proposal A", gap: { value: 2500000, dp: 0 } },
            { t: "Fall in overdraft interest", gap: { value: 70000, dp: 0 } },
            { t: "Fall in bad debts", gap: { value: 54750, dp: 0 } },
            { t: "Cost of the discount", gap: { value: 109500, dp: 0 } },
            { t: "Net benefit of Proposal A", gap: { value: 15250, dp: 0 }, total: true }
          ],
          steps: [
            "Average collection period = 40% x 20 + 60% x 70 = 50 days; receivables = $18,250,000 x 50 ÷ 365 = $2,500,000.",
            "Fall in receivables = $3,500,000 - $2,500,000 = $1,000,000; interest saved = $1,000,000 x 7% = $70,000.",
            "Bad debts fall by (1.5% - 1.2%) x $18,250,000 = $54,750.",
            "Discount cost = $18,250,000 x 40% x 1.5% = $109,500.",
            "Net benefit = $70,000 + $54,750 - $109,500 = $15,250."
          ],
          why: "A discount is judged by the finance and bad debt savings it brings against the discount given to the customers who take it.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-c2-01-2", type: "fill", marks: 6, diff: 3, unit: "$",
          stem: "Complete the evaluation of Proposal B, non-recourse factoring.",
          lines: [
            { t: "Overdraft interest on receivables now", gap: { value: 245000, dp: 0 } },
            { t: "Receivables under factoring (40 days)", gap: { value: 2000000, dp: 0 } },
            { t: "Interest on the factor's advance", gap: { value: 144000, dp: 0 } },
            { t: "Overdraft interest on the rest of the receivables", gap: { value: 28000, dp: 0 } },
            { t: "Fall in finance cost", gap: { value: 73000, dp: 0 } },
            { t: "Bad debts saved", gap: { value: 273750, dp: 0 } },
            { t: "Credit control costs saved", v: 130000 },
            { t: "Factor's fee", gap: { value: 365000, dp: 0 } },
            { t: "Net benefit of Proposal B", gap: { value: 111750, dp: 0 }, total: true }
          ],
          steps: [
            "Interest now = $18,250,000 x 70 ÷ 365 x 7% = $3,500,000 x 7% = $245,000.",
            "Receivables = $18,250,000 x 40 ÷ 365 = $2,000,000.",
            "Advance = 80% x $2,000,000 = $1,600,000; interest = $1,600,000 x 9% = $144,000.",
            "Rest = $400,000 x 7% = $28,000.",
            "Finance cost falls from $245,000 to $172,000, by $73,000.",
            "Bad debts saved = 1.5% x $18,250,000 = $273,750.",
            "Fee = 2.0% x $18,250,000 = $365,000.",
            "Net benefit = $73,000 + $273,750 + $130,000 - $365,000 = $111,750."
          ],
          why: "Factoring is judged on all its effects: cheaper or dearer finance on a smaller receivables balance, the bad debts the factor takes over, the administration saved, against the fee.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-c2-01-3", type: "write", marks: 6, diff: 2,
          stem: "Discuss the factors, other than the figures, that Wendrovax should consider before deciding to factor its receivables.",
          guide: [
            { p: "Customer relations: customers who have dealt with Wendrovax for years would now deal with the factor, whose collection methods may be firmer and could damage goodwill.", m: 1 },
            { p: "Reputation: some customers and suppliers may read factoring as a sign that Wendrovax is short of cash, which could weaken its standing or credit.", m: 1 },
            { p: "Loss of control: Wendrovax would no longer decide how and when to chase debts or grant credit, and the factor may refuse to take on some customers.", m: 1 },
            { p: "Non-recourse is valuable here because bad debts are high (1.5%) among small building firms, but the factor prices that risk into its fee; with recourse would be cheaper but leave the risk.", m: 1 },
            { p: "The figures rest on estimates (sales steady at $18.25m, 40 days, the $130,000 saving, which needs staff to leave); if the factor collects more slowly or the saving is smaller, the benefit shrinks; the contract's length and notice terms matter.", m: 1 },
            { p: "The factor's advance costs 9%, more than the 7% overdraft, and its fee of $365,000 is the largest cost, so the benefit depends on the bad debts and admin it removes, not on cheaper finance.", m: 1 },
            { p: "Dependence: once the sales ledger staff are released it is hard and costly to bring credit control back in-house.", m: 1 },
            { p: "Alternatives: invoice discounting would give finance while keeping customer contact, or Wendrovax could fix its own credit control (prompt invoicing, credit checks) at lower cost.", m: 1 },
            { p: "Cash flow: the advance gives immediate cash and finance that grows with sales, easing pressure on the overdraft.", m: 1 },
            { p: "A reasoned conclusion, for example that factoring looks worthwhile if customer relations can be protected, perhaps after trying better internal control first.", m: 1 }
          ],
          model: "Beyond the figures, Wendrovax must weigh how factoring would affect its customers. Many have bought from it for years, and they would now deal with the factor, whose collection methods may be firmer and less flexible than Wendrovax's own. If small builders feel pressed, some may move to rivals. There is also a reputational risk: customers, and perhaps suppliers, may take factoring as a sign that Wendrovax is short of cash, which could weaken its standing and its own credit terms. Factoring also means a loss of control. The factor, not Wendrovax, would decide how hard and how fast to chase debts, and it may decline to take on customers it judges too risky. Because the factoring is without recourse, the factor carries the credit risk, which is valuable when bad debts are as high as 1.5% among small building firms, but it is paying for that risk through its fee. The benefit rests on estimates: if sales change, the factor collects in more than 40 days or the admin saving of $130,000 is not achieved because staff cannot be released, the gain shrinks, so the contract's length and notice terms matter. The factor's advance at 9% is also dearer than the 7% overdraft, and its fee of $365,000 is the largest single cost, so the case rests on the bad debts and administration it removes rather than on cheaper finance. Once the credit control staff have gone, it would be hard and costly to bring the work back in-house. In favour, factoring gives cash at once and finance that grows with sales. Wendrovax should also consider the alternatives: invoice discounting would provide finance while it keeps contact with customers, and its present problems, late invoicing and weak credit checks, could be fixed internally at lower cost. On balance, factoring looks worthwhile if customer relations can be protected, but Wendrovax may prefer to improve its own credit control first.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-c2-01-4", type: "write", marks: 4, diff: 2,
          stem: "Explain how Wendrovax could improve its own management of receivables without factoring or offering discounts.",
          guide: [
            { p: "Check creditworthiness before granting credit: bank and trade references, credit agency reports and accounts, instead of a telephone call.", m: 1 },
            { p: "Set a credit limit for each customer and review it regularly against payment record.", m: 1 },
            { p: "Invoice promptly on delivery, since invoices sent a week late add a week to the collection period.", m: 1 },
            { p: "Use an aged receivables analysis to chase overdue debts in a set routine: statements, reminders, telephone calls.", m: 1 },
            { p: "Stop further supplies to customers who exceed terms or limits, and use a collection agency or legal action as a last resort.", m: 1 },
            { p: "Replace the experienced staff or train the team, and set targets (for example a collection period nearer the 30-day terms).", m: 1 },
            { p: "Consider credit insurance to cover the risk of bad debts among small building firms.", m: 1 },
            { p: "Make paying easy and late payment costly: electronic invoicing, direct debit or online payment, and interest on overdue balances where the terms allow it.", m: 1 },
            { p: "Shows the gain: each 10 days cut from the 70-day period releases $500,000 (18,250,000 x 10 ÷ 365) and saves $35,000 of overdraft interest a year.", m: 1 }
          ],
          model: "Wendrovax's customers take 70 days against 30-day terms, so its own credit control is weak and can be improved in several ways. First, it should check creditworthiness before giving credit, using bank and trade references, credit agency reports and published accounts rather than a telephone call, and set a credit limit for each customer that is reviewed against how they pay. Second, invoices should go out on the day of delivery: sending them a week late adds a week to the time customers take. Third, the team should work from an aged receivables analysis, sending statements and reminders and making telephone calls on a fixed timetable, so the oldest and largest debts are chased first. Customers who go over their terms or limits should have further supplies stopped, with a collection agency or legal action as a last resort. Paying should be made easy, through electronic invoices and direct debit, and late payment can carry interest where the terms allow. Finally, the team needs enough trained staff to do this, with a target collection period nearer the 30-day terms, and Wendrovax could buy credit insurance to limit its losses from small builders who fail. The prize is large: each 10 days taken off the collection period releases $500,000 and saves $35,000 a year of overdraft interest.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "cr-c2-02", area: "c", o: ["c2c", "c2f"],
      scenario: "Yzmorant Co distributes water filter cartridges to shops. It sells 100,000 cartridges a year, evenly through the year, and buys them from a single manufacturer at $12 each. Each order costs $150 to place and receive, and holding a cartridge in the warehouse for a year costs $1.20, whatever price is paid. The manufacturer has offered a discount on every cartridge in an order: 1% for orders of 10,000 or more and 1.5% for orders of 20,000 or more. Yzmorant's warehouse can hold up to 25,000 cartridges, and the manufacturer changes its filter design every two or three years, after which older cartridges are hard to sell. Yzmorant currently orders 4,000 cartridges at a time, a habit inherited from a previous warehouse manager, and the board is keen to cut costs after a difficult year. Shops order at short notice and expect delivery within two days, so running out of stock would lose sales to rival distributors. The operations director, Amina, has suggested moving instead to just-in-time deliveries; the manufacturer is 400 km away and has delivered late several times this year. Yzmorant's cash flows are irregular because shops pay at different times. The treasurer, Martin, wants to manage the bank balance with the Miller-Orr model. Yzmorant's bank requires a minimum balance of $30,000. Each purchase or sale of short-term securities costs $45, the standard deviation of daily net cash flows is $2,500, and short-term securities earn 0.025% a day. Over the past year the balance has ranged from just above the bank's minimum to more than $150,000. At present Martin keeps any surplus in the company's current account, which pays no interest, and moves money only when the balance looks too high or too low.",
      table: { caption: "Yzmorant Co: data", head: ["Item", "Figure"], rows: [["Annual demand", "100,000 cartridges"], ["Price per cartridge", "$12"], ["Cost per order", "$150"], ["Holding cost per cartridge a year", "$1.20"], ["Discount for orders of 10,000 or more", "1%"], ["Discount for orders of 20,000 or more", "1.5%"], ["Minimum bank balance", "$30,000"], ["Cost per securities transaction", "$45"], ["Standard deviation of daily net cash flows", "$2,500"], ["Interest on short-term securities", "0.025% a day"]] },
      items: [
        {
          id: "cr-c2-02-1", type: "fill", marks: 6, diff: 2, unit: "$",
          stem: "Complete the following to find Yzmorant's best order quantity. Total annual cost means purchases plus ordering and holding costs.",
          lines: [
            { t: "Economic order quantity (cartridges)", gap: { value: 5000, dp: 0 } },
            { t: "Total annual cost ordering the economic order quantity", gap: { value: 1206000, dp: 0 } },
            { t: "Total annual cost ordering 10,000 at a time", gap: { value: 1195500, dp: 0 } },
            { t: "Total annual cost ordering 20,000 at a time", gap: { value: 1194750, dp: 0 } },
            { t: "Order quantity with the lowest total annual cost", gap: { choose: ["The economic order quantity", "10,000 cartridges", "20,000 cartridges"], answer: 2 } }
          ],
          steps: [
            "EOQ = √(2 x 150 x 100,000 ÷ 1.20) = √25,000,000 = 5,000.",
            "At 5,000: purchases $1,200,000 + ordering 20 x $150 = $3,000 + holding 2,500 x $1.20 = $3,000; total $1,206,000.",
            "At 10,000: purchases $1,188,000 + ordering 10 x $150 = $1,500 + holding 5,000 x $1.20 = $6,000; total $1,195,500.",
            "At 20,000: purchases $1,182,000 + ordering 5 x $150 = $750 + holding 10,000 x $1.20 = $12,000; total $1,194,750.",
            "Ordering 20,000 at a time is cheapest, by $750 a year against 10,000."
          ],
          why: "With quantity discounts, total cost including purchases is compared at the EOQ and at each discount threshold; the purchase saving usually decides it.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-c2-02-2", type: "fill", marks: 4, diff: 2, unit: "$",
          stem: "Using the Miller-Orr model, complete the following for Yzmorant's bank balance.",
          lines: [
            { t: "Variance of daily net cash flows", gap: { value: 6250000, dp: 0 } },
            { t: "Spread between the upper and lower limits", gap: { value: 28348, dp: 0 } },
            { t: "Upper limit", gap: { value: 58348, dp: 0 } },
            { t: "Return point", gap: { value: 39449, dp: 0 } }
          ],
          steps: [
            "Variance = 2,500² = 6,250,000.",
            "Spread = 3 x (0.75 x 45 x 6,250,000 ÷ 0.00025)^⅓ = 3 x (843,750,000,000)^⅓ = 3 x 9,449.4 = $28,348.",
            "Upper limit = $30,000 + $28,348 = $58,348.",
            "Return point = $30,000 + $28,348 ÷ 3 = $39,449."
          ],
          why: "The Miller-Orr spread uses the variance of daily flows and a daily interest rate; the return point sits a third of the spread above the lower limit set by the bank.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-c2-02-3", type: "write", marks: 5, diff: 2,
          stem: "Discuss the matters Yzmorant should consider before ordering in larger quantities to earn the discount, and whether Amina's just-in-time proposal would suit it.",
          guide: [
            { p: "The EOQ model assumes constant demand, prices and costs and immediate delivery; Yzmorant's figures are estimates, so the cheapest quantity is only a guide.", m: 1 },
            { p: "The gain from the largest order over the 1% discount is small compared with total cost, so small errors in the holding cost could reverse the choice.", m: 1 },
            { p: "Larger orders raise average inventory and the risk of obsolescence: a design change every two or three years could leave unsold cartridges, a cost not in the $1.20 holding cost.", m: 1 },
            { p: "Storage: 20,000 cartridges fit the 25,000 capacity, but leave little room for buffer stock or growth.", m: 1 },
            { p: "More cash is tied up in inventory, which must be financed and puts pressure on liquidity.", m: 1 },
            { p: "JIT needs reliable, nearby suppliers and steady demand; a supplier 400 km away with late deliveries makes stock-outs likely, so JIT does not suit Yzmorant now.", m: 1 },
            { p: "JIT would also forgo the bulk discounts; it might be reconsidered if a closer or more reliable supplier were found.", m: 1 },
            { p: "Late deliveries and short-notice orders call for buffer inventory whatever order size is chosen, which adds holding cost and takes warehouse space.", m: 1 },
            { p: "A reasoned recommendation, for example 10,000 for lower risk at a small extra cost, or 20,000 only while the current design is expected to last, keeping a buffer.", m: 1 }
          ],
          model: "The calculation suggests ordering 20,000 cartridges at a time, but the EOQ model behind it assumes demand, prices and costs are known and constant, so the answer is a guide. The gain from moving to 20,000 rather than 10,000 is small beside total costs of about $1.2m, and a modest error in the holding cost of $1.20 could reverse the ranking. Larger orders raise average inventory, and with a design change every two or three years Yzmorant risks being left with cartridges it cannot sell; that obsolescence cost is not in the holding cost. Orders of 20,000 fit the warehouse's 25,000 capacity, but leave little room for buffer stock or growth, and more cash is tied up in inventory, which must be financed. Because the manufacturer delivers late and shops order at short notice, buffer inventory is needed whatever the order size, adding to holding cost and warehouse space. Yzmorant might therefore choose 10,000, accepting a slightly higher cost for lower risk, or order 20,000 only while the current design is expected to last. Amina's just-in-time proposal does not suit Yzmorant at present. JIT depends on reliable, nearby suppliers and steady demand; a single manufacturer 400 km away that has delivered late several times would cause stock-outs and lost sales. JIT would also give up the bulk discounts. It could be reconsidered if Yzmorant found a closer, more reliable supplier.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-c2-02-4", type: "write", marks: 5, diff: 2,
          stem: "Explain how Martin would use the Miller-Orr model to manage Yzmorant's bank balance, and discuss the model's limitations and how the surplus cash could be invested.",
          guide: [
            { p: "When the balance rises to the upper limit, Martin buys securities to bring it back down to the return point.", m: 1 },
            { p: "When the balance falls to the lower limit set by the bank, he sells securities to bring it back up to the return point.", m: 1 },
            { p: "Between the limits no action is taken, which keeps transaction costs down while idle cash earns interest instead of lying in a current account paying none.", m: 1 },
            { p: "Limitation: it assumes cash flows are random and normally distributed, with a known and stable variance; seasonal or predictable flows are better handled with a cash budget.", m: 1 },
            { p: "Limitation: transaction costs and interest rates may change, and the lower limit is set by management or the bank, not the model.", m: 1 },
            { p: "Surplus cash should go into safe, liquid short-term investments such as bank deposits, certificates of deposit or treasury bills, matched to when it may be needed.", m: 1 },
            { p: "Avoid shares or long-dated bonds, whose value may fall when the cash is needed; choose by liquidity, safety and return, with issuers of good credit standing.", m: 1 }
          ],
          model: "Under the Miller-Orr model Martin sets the lower limit at the $30,000 the bank requires and calculates the spread from the cost of each transaction, the variance of daily cash flows and the daily interest rate. He lets the balance move freely between the limits. When it reaches the upper limit, he buys short-term securities to bring it back to the return point, a third of the spread above the lower limit; when it falls to the lower limit, he sells securities to restore the return point. This replaces his present judgement with a rule, keeps the number of transactions down and means surplus cash earns interest instead of sitting in a current account paying nothing. The model has limits. It assumes daily cash flows are random, with a stable and known variance; if Yzmorant's flows are seasonal or partly predictable, a cash budget would plan them better. The transaction cost and interest rate may change, and the lower limit comes from the bank, not from the model. The surplus should be invested where it is safe and can be turned into cash quickly, such as short-term bank deposits, certificates of deposit or treasury bills, with maturities matched to when Yzmorant may need the cash. Shares or long-dated bonds would be unsuitable, as their value could fall just when the cash is needed.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "cr-c2-03", area: "c", o: ["c2a", "c2b", "c2e", "c2f"],
      scenario: "Pembury Group has four trading subsidiaries, each with its own finance team and bank accounts. The largest, Ferrow Co, distributes plumbing supplies. Its latest annual figures are: revenue $29,200,000 (all on credit), cost of sales $18,250,000, and at the year end inventory of $3,000,000, trade receivables of $4,000,000 and trade payables of $2,250,000. Purchases may be taken to equal cost of sales, and a year has 365 days. Ferrow's main supplier, from which it buys $7,300,000 a year, has offered a discount of 1.5% for payment within 10 days; Ferrow now pays this supplier in 45 days. Ferrow's overdraft costs 8% a year. Across the group, Ferrow and one other subsidiary are usually overdrawn, while the other two hold cash on deposit earning 2% a year. Each subsidiary keeps its own cash buffer, borrows from its own bank and deals separately in foreign currency for its imports. The group finance director, Marisol, proposes a central treasury department at head office to manage the cash, borrowing, investment and currency dealing of all four subsidiaries. The subsidiary managing directors are worried that they will lose control of their own cash.",
      items: [
        {
          id: "cr-c2-03-1", type: "fill", marks: 4, diff: 1, unit: "days",
          stem: "Complete the cash operating cycle of Ferrow Co, using the year-end figures, to the nearest day.",
          lines: [
            { t: "Inventory holding period", gap: { value: 60, dp: 0 } },
            { t: "Receivables collection period", gap: { value: 50, dp: 0 } },
            { t: "Payables payment period", gap: { value: 45, dp: 0 } },
            { t: "Cash operating cycle", gap: { value: 65, dp: 0 }, total: true }
          ],
          steps: [
            "Inventory: $3,000,000 ÷ $18,250,000 x 365 = 60 days.",
            "Receivables: $4,000,000 ÷ $29,200,000 x 365 = 50 days.",
            "Payables: $2,250,000 ÷ $18,250,000 x 365 = 45 days.",
            "Cycle = 60 + 50 - 45 = 65 days."
          ],
          why: "The cash operating cycle is the time from paying for goods to receiving cash from customers: inventory days plus receivables days less payables days. Inventory and payables are measured on cost of sales, receivables on credit sales.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-c2-03-2", type: "fill", marks: 6, diff: 2, unit: "$",
          stem: "Evaluate the supplier's early settlement discount for Ferrow Co. Base the change in payables on purchases before the discount, and give amounts to the nearest $.",
          lines: [
            { t: "Annual saving from the discount", gap: { value: 109500, dp: 0 } },
            { t: "Fall in trade payables", gap: { value: 700000, dp: 0 } },
            { t: "Extra overdraft interest a year", gap: { value: 56000, dp: 0 } },
            { t: "Net annual benefit of taking the discount", gap: { value: 53500, dp: 0 }, total: true },
            { t: "Annual percentage cost of not taking the discount (compound, %, one decimal place)", gap: { value: 17.1, dp: 1 } }
          ],
          steps: [
            "Saving = 1.5% x $7,300,000 = $109,500.",
            "Payables now $7,300,000 x 45 ÷ 365 = $900,000; paying in 10 days, $7,300,000 x 10 ÷ 365 = $200,000; fall = $700,000.",
            "The $700,000 is financed by the overdraft: $700,000 x 8% = $56,000 a year.",
            "Net benefit = $109,500 - $56,000 = $53,500.",
            "Cost of not taking it = (1 + 1.5 ÷ 98.5)^(365 ÷ 35) - 1 = 17.1% a year, well above the 8% overdraft rate."
          ],
          why: "Taking a discount means paying sooner, which must be financed. It is worth taking when the discount saved exceeds the extra finance cost, or, the same test, when the annual cost of forgoing it exceeds the cost of borrowing.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-c2-03-3", type: "write", marks: 4, diff: 2,
          stem: "Explain why the length of Ferrow Co's cash operating cycle matters, and how Ferrow could shorten it.",
          guide: [
            { p: "The 65-day cycle is the time for which Ferrow must finance its own inventory and receivables; a longer cycle needs more working capital, here funded by an overdraft at 8%.", m: 1 },
            { p: "Each day of cycle ties up about $50,000 at cost (cost of sales $18,250,000 ÷ 365), costing about $4,000 a year in overdraft interest.", m: 1 },
            { p: "Inventory: hold less through better forecasting, an EOQ or just-in-time ordering, and clear slow-moving lines; but avoid stock-outs that lose sales.", m: 1 },
            { p: "Receivables: credit checks, prompt invoicing, chasing overdue accounts, or early settlement discounts or factoring for customers.", m: 1 },
            { p: "Payables: taking longer to pay lengthens the payables period and shortens the cycle, but here taking the supplier's discount (paying in 10 days) is worth more, so not every supplier should be stretched.", m: 1 },
            { p: "Shortening the cycle too far risks harming customer and supplier relations and liquidity balance; the aim is the best trade-off between liquidity and profitability.", m: 1 }
          ],
          model: "Ferrow's cash operating cycle of 65 days is the time between paying suppliers and collecting cash from customers, so it measures how long Ferrow must fund its own inventory and receivables. At cost, each day of the cycle ties up about $50,000 ($18,250,000 ÷ 365), which costs about $4,000 a year in overdraft interest at 8%, so a shorter cycle releases cash and cuts finance costs. Ferrow could hold less inventory, using better forecasting, economic order quantities or just-in-time deliveries and clearing slow-moving lines, as long as it does not run out of popular items. It could collect from customers faster by checking credit, invoicing promptly and chasing overdue accounts. Paying suppliers later would also shorten the cycle, but the main supplier's discount is worth taking even though Ferrow then pays in 10 days, so delaying should be confined to suppliers that offer no discount, and done without damaging relationships.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-c2-03-4", type: "write", marks: 6, diff: 2,
          stem: "Discuss the benefits and the drawbacks for Pembury Group of setting up the central treasury department that Marisol proposes.",
          guide: [
            { p: "Netting: the two subsidiaries with deposits earning 2% could fund the two that are overdrawn at about 8%, cutting the group's net interest cost.", m: 1 },
            { p: "Better terms: borrowing and investing larger amounts centrally can win lower rates, higher deposit rates and lower bank charges than four separate deals.", m: 1 },
            { p: "One precautionary buffer for the group in place of four, so less idle cash is held in total.", m: 1 },
            { p: "Currency: the subsidiaries' foreign currency needs for imports can be netted and hedged together, cutting dealing costs.", m: 1 },
            { p: "Expertise: a specialist team can be afforded centrally and gives a group-wide view of cash and risk.", m: 1 },
            { p: "Drawback: subsidiary managers lose control of their cash, which may weaken their motivation and their accountability for results.", m: 1 },
            { p: "Drawback: head office may be slower to respond to local needs or less aware of local banking and conditions.", m: 1 },
            { p: "Drawback: costs of setting up the department, systems and transfers between subsidiaries; and the benefit is limited if the subsidiaries' cash needs move together.", m: 1 },
            { p: "A reasoned conclusion: with two subsidiaries overdrawn while two hold cash, the case is strong; local managers could keep day-to-day budgets and be charged or credited interest at a fair internal rate.", m: 1 }
          ],
          model: "A central treasury would bring Pembury several benefits. The clearest is netting: at present two subsidiaries hold deposits earning 2% while two, including Ferrow, borrow on overdraft at around 8%. Pooling the balances would let one subsidiary's surplus fund another's deficit, saving the gap between the two rates on the amount netted. Dealing centrally in larger amounts should also win better borrowing and deposit rates and lower bank charges than four separate relationships. The group would need only one precautionary cash buffer instead of four, so less cash would sit idle. The subsidiaries' foreign currency purchases for imports could be netted and hedged together, cutting dealing costs, and the group could afford a specialist treasury team with a view of the whole group's cash and risks. There are drawbacks. The subsidiary managing directors would lose control of their cash, as they fear, which could weaken their motivation and blur responsibility for results. Head office may be slower to respond to a local need and know less about local conditions. Setting up the department and its systems has a cost, and if the subsidiaries' cash needs rise and fall together the savings from netting will be smaller. On balance the case for central treasury is strong, given that half the group is borrowing while the other half is lending. To meet the managers' concerns, they could keep control of day-to-day budgets, with interest charged or credited at a fair internal rate so that their results still reflect how well they manage working capital.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
