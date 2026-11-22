// ACCA FA part G6: Incomplete records. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FA_DATA = window.ACCA_FA_DATA || {}).g6 = {
  lessons: {
    g6a: {
      cap: "Find missing figures",
      tldr: "With incomplete records, rebuild missing figures from the accounting equation and from control and expense accounts.",
      icon: "search",
      points: [
        { h: "Incomplete records", t: "Many small businesses, often **sole traders**, keep no full double entry. Missing figures are rebuilt from what exists: bank statements, invoices, lists of balances and inventory counts." },
        { h: "The equation", t: "**Assets = capital + liabilities**, so **net assets = capital**. Opening capital is found by listing the assets and liabilities at the start." },
        { h: "Profit from net assets", t: "Closing net assets = opening net assets **+ capital introduced + profit - drawings**. So profit = increase in net assets **+ drawings - capital introduced**." },
        { h: "Credit sales", t: "In the **receivables control account**, opening balance + credit sales = receipts + irrecoverable debts + returns + contras + closing balance. Credit sales are the **balancing figure**; cash sales never enter it." },
        { h: "Credit purchases", t: "In the **payables control account**, opening balance + credit purchases = payments + returns + discounts received + contras + closing balance. Cash purchases never enter it." },
        { h: "Expenses", t: "Expense = cash paid **+ closing accrual - opening accrual + opening prepayment - closing prepayment**. Rebuild the expense account and take the balancing figure to profit or loss." },
        { h: "Cost of sales", t: "Opening inventory **+ purchases - closing inventory**. Purchases come from the payables account; total sales are credit sales plus cash sales." },
        { h: "The method", t: "Draw the account, enter everything known on its proper side, and the **balancing figure** is the missing one. Check that it falls on the side you expect." }
      ],
      visual: {
        kind: "compare", title: "Receivables control: credit sales as the missing figure",
        cols: ["Debit", "Credit"],
        rows: [
          { h: "Opening", cells: ["Balance b/f", "-"] },
          { h: "Sales", cells: ["Credit sales: the balancing figure", "-"] },
          { h: "Receipts", cells: ["-", "Cash received from credit customers"] },
          { h: "Other", cells: ["-", "Irrecoverable debts, returns, contras"] },
          { h: "Closing", cells: ["-", "Balance c/f"] }
        ]
      },
      terms: [
        { t: "Incomplete records", d: "Accounting records that do not form a full double-entry system, so some figures must be worked out." },
        { t: "Net assets", d: "Total assets less total liabilities; equal to the owner's capital." },
        { t: "Balancing figure", d: "The amount needed to make the two sides of an account, or an equation, agree: the missing figure." },
        { t: "Capital introduced", d: "New money or assets the owner puts into the business; it raises net assets without being profit." },
        { t: "Drawings", d: "Cash or goods the owner takes out of the business for personal use; they lower net assets without being an expense." }
      ],
      example: {
        scenario: "Jess Aldridge, a sole trader, has net assets of $34,500 at 1 January and $41,200 at 31 December. In the year she paid in $5,000 from a personal savings account and took drawings of $18,000.",
        steps: [
          "Increase in net assets: $41,200 - $34,500 = $6,700.",
          "Add back drawings, which lowered net assets: $6,700 + $18,000 = $24,700.",
          "Deduct capital introduced, which raised net assets but is not profit: $24,700 - $5,000 = $19,700."
        ],
        answer: "Profit for the year is $19,700."
      },
      traps: [
        { wrong: "Profit equals the increase in net assets.", right: "Add back drawings and deduct capital introduced first." },
        { wrong: "Cash sales go in the receivables control account.", right: "Only credit sales create receivables; add cash sales separately." },
        { wrong: "An expense is the cash paid.", right: "Adjust for opening and closing accruals and prepayments." },
        { wrong: "Purchases are the cash paid to suppliers.", right: "Adjust for opening and closing payables through the control account." }
      ],
      check: {
        q: "A trader's net assets rose by $6,000 in the year. Drawings were $10,000 and no capital was introduced. What was the profit?",
        options: ["$16,000", "$4,000", "$6,000"],
        answer: 0,
        why: "Profit = increase in net assets + drawings - capital introduced = $6,000 + $10,000 - $0 = $16,000."
      }
    },
    g6b: {
      cap: "Margins and cash",
      tldr: "Mark-up is profit over cost and margin is profit over sales; cash and bank summaries find missing takings, drawings or cash lost.",
      icon: "coins",
      points: [
        { h: "Mark-up on cost", t: "Gross profit = **cost x mark-up**. With cost as 100, a 25% mark-up gives profit 25 and sales **125**, so cost = sales / 1.25." },
        { h: "Margin on sales", t: "Gross profit = **sales x margin**. With sales as 100, a 25% margin gives profit 25 and cost **75**, so cost of sales = sales x 0.75." },
        { h: "Converting", t: "Margin = mark-up / (100 + mark-up); mark-up = margin / (100 - margin). A 25% mark-up is a **20% margin**; a 25% margin is a **33.3% mark-up**." },
        { h: "Finding the gaps", t: "From sales and a margin or mark-up, find **cost of sales**; then opening inventory + purchases - cost of sales gives the **closing inventory** expected, or the missing purchases." },
        { h: "Lost inventory", t: "Expected closing inventory less the inventory **actually left** = inventory lost to **fire or theft**, at cost." },
        { h: "Cash summary", t: "Cash takings + opening float = cash paid out + cash banked + **cash drawings** + closing float. The one unknown, often drawings or takings, is the balancing figure." },
        { h: "Bank summary", t: "Opening balance + receipts - payments = closing balance (from the bank statement). It finds missing **bankings** or **payments**." },
        { h: "Cash lost", t: "If takings are known from till records, cash that cannot be explained by payments, bankings, drawings or the float has been **lost or stolen**." }
      ],
      visual: {
        kind: "compare", title: "Mark-up and margin at 25%",
        cols: ["Mark-up (on cost)", "Margin (on sales)"],
        rows: [
          { h: "Base", cells: ["Cost = 100", "Sales = 100"] },
          { h: "At 25%", cells: ["Profit 25, sales 125", "Profit 25, cost 75"] },
          { h: "Cost from sales", cells: ["Sales / 1.25", "Sales x 0.75"] },
          { h: "The other measure", cells: ["25 / 125 = 20% margin", "25 / 75 = 33.3% mark-up"] }
        ]
      },
      terms: [
        { t: "Mark-up", d: "Gross profit as a percentage of cost of sales." },
        { t: "Gross profit margin", d: "Gross profit as a percentage of sales." },
        { t: "Cash float", d: "Cash kept in the till to give change; a change in it is part of the cash summary." },
        { t: "Cash summary", d: "A record of cash in and out of the till, built to find a missing figure such as drawings." },
        { t: "Bank summary", d: "A record of receipts and payments through the bank account, built from bank statements to find a missing figure." }
      ],
      example: {
        scenario: "A fire on 30 June destroys most of Seren Mallory's shop inventory. Since 1 January she has made sales of $84,000 at a mark-up of 40% on cost. Opening inventory was $7,500, purchases were $58,300 and the inventory left undamaged cost $4,950.",
        steps: [
          "Cost of sales: $84,000 / 1.40 = $60,000; gross profit $24,000.",
          "Expected inventory: $7,500 + $58,300 - $60,000 = $5,800.",
          "Inventory lost: $5,800 - $4,950 = $850.",
          "Check the margin: $24,000 / $84,000 = 28.6%, lower than the 40% mark-up, as it should be."
        ],
        answer: "Inventory costing $850 was lost in the fire."
      },
      traps: [
        { wrong: "Apply a mark-up to sales.", right: "A mark-up is on cost: cost = sales / (1 + mark-up)." },
        { wrong: "A 25% mark-up is a 25% margin.", right: "The same profit over a bigger base: a 25% mark-up is a 20% margin." },
        { wrong: "Ignore the till float.", right: "An increase in the float is cash kept, not banked or drawn; include the change." },
        { wrong: "Count bankings of takings twice.", right: "Takings banked appear once: as cash out in the till summary and cash in at the bank." }
      ],
      check: {
        q: "Goods cost $80 and are sold at a mark-up of 25% on cost. What is the selling price?",
        options: ["$100", "$106.67", "$105"],
        answer: 0,
        why: "Selling price = cost x 1.25 = $80 x 1.25 = $100. $106.67 treats 25% as a margin on sales."
      }
    }
  },
  questions: [
    // g6a: the accounting equation and ledger accounts
    {
      id: "g6a-01", o: "g6a", type: "num", marks: 2, diff: 2,
      stem: "Owen Pryce, a sole trader, keeps incomplete records. The table gives what is known for the year to 31 March 20X7. What is his profit for the year? Give your answer to the nearest $.",
      table: { caption: "Owen Pryce: year to 31 March 20X7", head: ["Item", "$"], rows: [["Net assets at 1 April 20X6", "52,300"], ["Net assets at 31 March 20X7", "61,850"], ["Legacy paid into the business", "8,000"], ["Cash drawings", "24,000"], ["Goods taken for own use, at cost", "600"]] },
      answer: { value: 26150, dp: 0, unit: "$" },
      steps: [
        "Increase in net assets: $61,850 - $52,300 = $9,550.",
        "Drawings: $24,000 + $600 = $24,600; add back: $9,550 + $24,600 = $34,150.",
        "Deduct capital introduced (the legacy): $34,150 - $8,000 = $26,150."
      ],
      why: "Closing net assets = opening net assets + capital introduced + profit - drawings. Goods taken for own use are drawings too.",
      rev: ["solve", "fact"]
    },
    {
      id: "g6a-02", o: "g6a", type: "mc", marks: 2, diff: 2,
      stem: "Nadia Kerr's net assets were $40,000 at the start of the year and $45,700 at the end. In the year she introduced capital of $3,000 and made a profit of $22,500. What were her drawings?",
      options: ["$16,800", "$19,800", "$28,200", "$13,800"],
      answer: 1,
      wrong: { 0: "This leaves out the capital introduced of $3,000.", 2: "This adds the increase in net assets to profit, the wrong way round.", 3: "This deducts the capital introduced as if it were taken out." },
      why: "$40,000 + $3,000 + $22,500 - drawings = $45,700, so drawings = $65,500 - $45,700 = $19,800.",
      rev: ["solve", "fact"]
    },
    {
      id: "g6a-03", o: "g6a", type: "num", marks: 2, diff: 2,
      stem: "Bethan Lloyd runs a garden centre and keeps incomplete records. From the information in the table, what were her credit sales for the year? Give your answer to the nearest $.",
      table: { caption: "Bethan Lloyd: customers", head: ["Item", "$"], rows: [["Trade receivables at 1 January", "14,800"], ["Trade receivables at 31 December", "17,350"], ["Cash received from credit customers", "126,400"], ["Irrecoverable debts written off", "1,250"], ["Contra with a supplier's account", "600"]] },
      answer: { value: 130800, dp: 0, unit: "$" },
      steps: [
        "Credit side: receipts $126,400 + irrecoverable debts $1,250 + contra $600 + closing $17,350 = $145,600.",
        "Debit side: opening $14,800 + credit sales.",
        "Credit sales = $145,600 - $14,800 = $130,800."
      ],
      why: "Credit sales are the balancing figure in the receivables control account; receipts, write-offs, contras and the closing balance all go on the credit side.",
      rev: ["solve", "fact"]
    },
    {
      id: "g6a-04", o: "g6a", type: "mc", marks: 2, diff: 2,
      stem: "Kwame Asante's trade receivables were $8,200 at the start of the year and $9,950 at the end. He received $71,300 from credit customers and banked cash sales of $15,600. There were no other entries. What were his total sales for the year?",
      options: ["$73,050", "$85,150", "$86,900", "$88,650"],
      answer: 3,
      wrong: { 0: "These are credit sales only; the cash sales are left out.", 1: "The opening and closing receivables are swapped.", 2: "This takes receipts from customers as credit sales, ignoring the change in receivables." },
      why: "Credit sales: $9,950 + $71,300 - $8,200 = $73,050. Total sales: $73,050 + $15,600 = $88,650.",
      rev: ["solve", "fact"]
    },
    {
      id: "g6a-05", o: "g6a", type: "num", marks: 2, diff: 2,
      stem: "The table gives what Rosa Delgado knows about her suppliers for the year. What were her credit purchases? Give your answer to the nearest $.",
      table: { caption: "Rosa Delgado: suppliers", head: ["Item", "$"], rows: [["Trade payables at 1 July 20X5", "11,400"], ["Trade payables at 30 June 20X6", "13,250"], ["Paid to credit suppliers", "84,700"], ["Purchase returns", "1,900"], ["Discounts received", "650"]] },
      answer: { value: 89100, dp: 0, unit: "$" },
      steps: [
        "Debit side: payments $84,700 + returns $1,900 + discounts $650 + closing $13,250 = $100,500.",
        "Credit side: opening $11,400 + credit purchases.",
        "Credit purchases = $100,500 - $11,400 = $89,100."
      ],
      why: "Credit purchases are the balancing figure in the payables control account; payments, returns, discounts received and the closing balance are on the debit side.",
      rev: ["solve", "fact"]
    },
    {
      id: "g6a-06", o: "g6a", type: "mc", marks: 2, diff: 3,
      stem: "The table gives information about Tariq Malik's business. All purchases are on credit. What is his cost of sales for the year?",
      table: { caption: "Tariq Malik: year to 31 December", head: ["Item", "$"], rows: [["Inventory at 1 January", "6,300"], ["Inventory at 31 December", "7,850"], ["Trade payables at 1 January", "4,100"], ["Trade payables at 31 December", "5,600"], ["Paid to suppliers", "52,400"]] },
      options: ["$52,350", "$55,450", "$50,850", "$49,350"],
      answer: 0,
      wrong: { 1: "The opening and closing inventories are swapped.", 2: "This uses the cash paid as purchases, ignoring the rise in payables.", 3: "The opening and closing payables are swapped, giving purchases of $50,900." },
      why: "Purchases: $5,600 + $52,400 - $4,100 = $53,900. Cost of sales: $6,300 + $53,900 - $7,850 = $52,350.",
      rev: ["solve", "fact"]
    },
    {
      id: "g6a-07", o: "g6a", type: "num", marks: 2, diff: 1,
      stem: "Imogen Price paid electricity bills of $4,350 in the year. $410 was owed for electricity at the start of the year and $560 at the end. What is the electricity expense for the year? Give your answer to the nearest $.",
      answer: { value: 4500, dp: 0, unit: "$" },
      steps: [
        "Cash paid: $4,350.",
        "Less the opening accrual, which belongs to last year: $4,350 - $410 = $3,940.",
        "Add the closing accrual, used this year but not yet paid: $3,940 + $560 = $4,500."
      ],
      why: "Expense = cash paid - opening accrual + closing accrual: the charge matches the electricity used in the year, not the cash paid.",
      rev: ["solve", "fact"]
    },
    {
      id: "g6a-08", o: "g6a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the accounting equation in incomplete records true or false?",
      rows: [
        "With no drawings or capital introduced, profit equals the increase in net assets.",
        "Drawings increase the net assets of the business.",
        "Capital introduced is deducted from the increase in net assets to find profit.",
        "Closing capital equals closing net assets."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "Net assets equal capital, and change by capital introduced, profit and drawings. Drawings reduce net assets, so they are added back; capital introduced raises them without profit, so it is deducted.",
      rev: ["solve", "fact"]
    },
    {
      id: "g6a-09", o: "g6a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are entered on the credit side of a receivables control account rebuilt to find credit sales?",
      options: [
        "Cash sales",
        "Cash received from credit customers",
        "Trade receivables at the start of the year",
        "Irrecoverable debts written off",
        "Credit sales"
      ],
      answer: [1, 3],
      wrong: { 0: "Cash sales create no receivable, so they never enter the account.", 2: "The opening balance is a debit balance brought down.", 4: "Credit sales increase receivables, a debit entry." },
      why: "Receipts and irrecoverable debts reduce the amount customers owe, so they are credits; the opening balance and credit sales are debits.",
      rev: ["solve", "fact"]
    },
    {
      id: "g6a-10", o: "g6a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about rebuilding records. 1: Cash sales are entered in the receivables control account. 2: Goods the owner takes for personal use are added to drawings. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false: cash sales create no receivable.", 2: "Statement 1 is false, so both cannot be correct.", 3: "Statement 2 is true: goods taken are drawings, at cost." },
      why: "The receivables control account holds credit sales only. Goods taken by the owner reduce the business's assets for personal use, so they are drawings.",
      rev: ["solve", "fact"]
    },
    {
      id: "g6a-11", o: "g6a", type: "num", marks: 2, diff: 1,
      stem: "The table lists the assets and liabilities of Greta Holm's business at 1 January. What was her capital at that date? Give your answer to the nearest $.",
      table: { caption: "Greta Holm: 1 January", head: ["Item", "$"], rows: [["Equipment", "12,000"], ["Inventory", "4,500"], ["Trade receivables", "2,300"], ["Cash at bank", "1,800"], ["Trade payables", "3,100"], ["Bank loan", "5,000"]] },
      answer: { value: 12500, dp: 0, unit: "$" },
      steps: [
        "Assets: $12,000 + $4,500 + $2,300 + $1,800 = $20,600.",
        "Liabilities: $3,100 + $5,000 = $8,100.",
        "Capital = net assets = $20,600 - $8,100 = $12,500."
      ],
      why: "By the accounting equation, assets = capital + liabilities, so capital equals net assets.",
      rev: ["solve", "fact"]
    },
    {
      id: "g6a-12", o: "g6a", type: "mc", marks: 2, diff: 1,
      stem: "The increase in a sole trader's net assets over a year equals profit plus ________ less ________.\nWhich words correctly complete this sentence?",
      options: [
        "drawings; capital introduced",
        "liabilities; assets",
        "drawings; liabilities",
        "capital introduced; drawings"
      ],
      answer: 3,
      wrong: { 0: "The two are swapped: capital introduced raises net assets and drawings lower them.", 1: "Net assets are already assets less liabilities; they are not added again.", 2: "Drawings lower net assets, and liabilities are already in net assets." },
      why: "Closing net assets = opening net assets + capital introduced + profit - drawings, so the increase is profit + capital introduced - drawings.",
      rev: ["solve", "fact"]
    },
    {
      id: "g6a-13", o: "g6a", type: "mc", marks: 2, diff: 2,
      stem: "Callum Reid paid insurance of $5,280 in the year. At the start of the year $1,320 had been paid in advance, and at the end $1,440 had been paid in advance. What is the insurance expense for the year?",
      options: ["$5,400", "$5,280", "$5,160", "$8,040"],
      answer: 2,
      wrong: { 0: "The opening and closing prepayments are swapped.", 1: "This is the cash paid, ignoring both prepayments.", 3: "This adds both prepayments instead of adding the opening and deducting the closing." },
      why: "Expense = cash paid + opening prepayment - closing prepayment = $5,280 + $1,320 - $1,440 = $5,160.",
      rev: ["solve", "fact"]
    },
    {
      id: "g6a-14", o: "g6a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements about rebuilding a payables control account is FALSE?",
      options: [
        "Credit purchases are the balancing figure on the credit side",
        "Payments to credit suppliers are entered on the debit side",
        "Purchase returns reduce the balance owed to suppliers",
        "Cash purchases are entered on the credit side of the account"
      ],
      answer: 3,
      wrong: { 0: "This is true: purchases on credit increase payables, a credit.", 1: "This is true: payments reduce payables, a debit.", 2: "This is true: returns are debited, reducing the balance." },
      why: "Cash purchases are paid at once and create no payable, so they never enter the payables control account.",
      rev: ["solve", "fact"]
    },
    {
      id: "g6a-15", o: "g6a", type: "mc", marks: 2, diff: 2,
      stem: "Leah Moreno has rebuilt her payables control account for the year, shown in the table. What is the closing balance on the account?",
      table: { caption: "Leah Moreno: payables control account", head: ["Debit", "$", "Credit", "$"], rows: [["Bank", "41,300", "Balance b/f", "6,200"], ["Purchase returns", "900", "Purchases", "38,750"]] },
      options: ["$2,750 credit", "$2,750 debit", "$4,550 credit", "$3,650 credit"],
      answer: 0,
      wrong: { 1: "The side is wrong: credits exceed debits, so the account owes suppliers.", 2: "This treats the purchase returns as a credit instead of a debit.", 3: "This leaves out the purchase returns." },
      why: "Credits: $6,200 + $38,750 = $44,950. Debits: $41,300 + $900 = $42,200. The balance is $44,950 - $42,200 = $2,750 credit, the amount owed to suppliers.",
      rev: ["solve", "fact"]
    },
    // g6b: cash and bank summaries, margins and mark-ups
    {
      id: "g6b-01", o: "g6b", type: "num", marks: 2, diff: 1,
      stem: "Harriet Vane's sales for the year were $145,600, made at a gross profit margin of 35%. What was her cost of sales? Give your answer to the nearest $.",
      answer: { value: 94640, dp: 0, unit: "$" },
      steps: [
        "Margin is on sales, so cost of sales is 100% - 35% = 65% of sales.",
        "Cost of sales: $145,600 x 0.65 = $94,640."
      ],
      why: "A gross profit margin is profit as a percentage of sales, so cost of sales is sales x (1 - margin).",
      rev: ["solve", "fact"]
    },
    {
      id: "g6b-02", o: "g6b", type: "mc", marks: 2, diff: 2,
      stem: "A business prices its goods at a mark-up of 60% on cost. What is its gross profit margin?",
      options: ["60%", "62.5%", "37.5%", "40%"],
      answer: 2,
      wrong: { 0: "This assumes a mark-up and a margin are the same; they use different bases.", 1: "This is cost as a percentage of sales (100 / 160), not profit.", 3: "This takes 100% less the mark-up, which has no meaning here." },
      why: "With cost of 100, profit is 60 and sales 160. Margin = 60 / 160 = 37.5%.",
      rev: ["solve", "fact"]
    },
    {
      id: "g6b-03", o: "g6b", type: "num", marks: 2, diff: 3,
      stem: "A fire on 30 June destroyed most of the inventory of Felix Hartmann's hardware shop. He sells at a mark-up of 40% on cost. From the table, what was the cost of the inventory destroyed? Give your answer to the nearest $.",
      table: { caption: "Felix Hartmann: 1 January to 30 June", head: ["Item", "$"], rows: [["Inventory at 1 January, at cost", "21,400"], ["Purchases", "88,300"], ["Sales", "121,800"], ["Inventory not damaged, at cost", "3,450"]] },
      answer: { value: 19250, dp: 0, unit: "$" },
      steps: [
        "Cost of sales: $121,800 / 1.40 = $87,000.",
        "Expected inventory at 30 June: $21,400 + $88,300 - $87,000 = $22,700.",
        "Destroyed: $22,700 - $3,450 = $19,250."
      ],
      why: "A mark-up is on cost, so cost of sales = sales / (1 + mark-up). Expected closing inventory less what survived is the loss, at cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "g6b-04", o: "g6b", type: "mc", marks: 2, diff: 3,
      stem: "Inventory was stolen from Priti Shah's warehouse at the year end. From the table, and given a gross profit margin of 30%, what was the cost of the inventory stolen?",
      table: { caption: "Priti Shah: year to 31 December", head: ["Item", "$"], rows: [["Inventory at 1 January", "9,000"], ["Purchases", "40,500"], ["Sales", "60,000"], ["Inventory left after the theft, at cost", "2,100"]] },
      options: ["$1,246", "$7,500", "$29,400", "$5,400"],
      answer: 3,
      wrong: { 0: "This treats 30% as a mark-up on cost ($60,000 / 1.3).", 1: "This is the expected inventory, before deducting what was left.", 2: "This takes cost of sales as 30% of sales instead of 70%." },
      why: "Cost of sales: $60,000 x 0.70 = $42,000. Expected inventory: $9,000 + $40,500 - $42,000 = $7,500. Stolen: $7,500 - $2,100 = $5,400.",
      rev: ["solve", "fact"]
    },
    {
      id: "g6b-05", o: "g6b", type: "num", marks: 2, diff: 2,
      stem: "Martin Okafor's shop makes only cash sales. From the cash summary information in the table, how much cash did he take from the till for his own use in the year? Give your answer to the nearest $.",
      table: { caption: "Martin Okafor: till for the year", head: ["Item", "$"], rows: [["Till float at 1 January", "250"], ["Till float at 31 December", "400"], ["Cash takings", "96,500"], ["Wages paid from the till", "12,800"], ["Sundry expenses paid from the till", "1,350"], ["Cash banked", "68,900"]] },
      answer: { value: 13300, dp: 0, unit: "$" },
      steps: [
        "Cash available: opening float $250 + takings $96,500 = $96,750.",
        "Cash out other than drawings: $12,800 + $1,350 + $68,900 = $83,050.",
        "Drawings = $96,750 - $83,050 - closing float $400 = $13,300."
      ],
      why: "Opening float + takings = payments from the till + bankings + drawings + closing float; drawings are the balancing figure.",
      rev: ["solve", "fact"]
    },
    {
      id: "g6b-06", o: "g6b", type: "mc", marks: 2, diff: 2,
      stem: "Sofia Romano banked $54,200 of shop takings in the year. She paid wages of $6,300 and took drawings of $7,800 from the till. The till float was $300 at the start of the year and $200 at the end. What were her cash takings?",
      options: ["$68,200", "$68,300", "$68,400", "$60,400"],
      answer: 0,
      wrong: { 1: "This ignores the fall in the float.", 2: "The opening and closing floats are swapped.", 3: "This leaves out the drawings taken from the till." },
      why: "Takings = bankings + wages + drawings + closing float - opening float = $54,200 + $6,300 + $7,800 + $200 - $300 = $68,200.",
      rev: ["solve", "fact"]
    },
    {
      id: "g6b-07", o: "g6b", type: "num", marks: 2, diff: 2,
      stem: "Dmitri Volkov banks all his takings, but has lost his paying-in records. From the bank summary in the table, how much did he bank in the year? Give your answer to the nearest $.",
      table: { caption: "Dmitri Volkov: bank for the year", head: ["Item", "$"], rows: [["Balance at 1 January (in funds)", "2,180"], ["Balance at 31 December (in funds)", "3,720"], ["Paid to suppliers", "61,250"], ["Rent paid", "9,600"], ["Drawings by bank transfer", "6,000"]] },
      answer: { value: 78390, dp: 0, unit: "$" },
      steps: [
        "Payments: $61,250 + $9,600 + $6,000 = $76,850.",
        "Opening + bankings - payments = closing, so bankings = $3,720 + $76,850 - $2,180.",
        "Bankings = $78,390."
      ],
      why: "A bank summary balances: opening balance plus receipts less payments equals the closing balance, so the missing receipts are the balancing figure.",
      rev: ["solve", "fact"]
    },
    {
      id: "g6b-08", o: "g6b", type: "match", marks: 2, diff: 2,
      stem: "Match each mark-up on cost to the equivalent gross profit margin.",
      rows: ["Mark-up of 25%", "Mark-up of 50%", "Mark-up of 100%", "Mark-up of 33.3%"],
      cols: ["20%", "25%", "33.3%", "50%"],
      answer: [0, 2, 3, 1],
      why: "Margin = mark-up / (100 + mark-up): 25 / 125 = 20%; 50 / 150 = 33.3%; 100 / 200 = 50%; 33.3 / 133.3 = 25%.",
      rev: ["solve", "fact"]
    },
    {
      id: "g6b-09", o: "g6b", type: "mc", marks: 2, diff: 1,
      stem: "If goods are sold at a gross profit margin of 20%, their cost is ________ of the selling price.\nWhich words correctly complete this sentence?",
      options: ["120%", "80%", "83.3%", "20%"],
      answer: 1,
      wrong: { 0: "This adds the margin to the selling price; cost is less than the price.", 2: "This treats 20% as a mark-up on cost (100 / 120).", 3: "20% of the selling price is the gross profit, not the cost." },
      why: "A margin is profit over sales: with sales of 100, profit is 20 and cost 80, so cost is 80% of the selling price.",
      rev: ["solve", "fact"]
    },
    {
      id: "g6b-10", o: "g6b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about margins, mark-ups and cash summaries true or false?",
      rows: [
        "For a profitable business, the gross margin is lower than the equivalent mark-up.",
        "Selling price = cost x (1 + margin).",
        "If takings are fixed, a rise in the till float leaves less cash for banking or drawings.",
        "A 20% mark-up means gross profit is 20% of sales."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "The same profit over the larger sales base gives a lower margin. Selling price = cost x (1 + mark-up), not margin. Cash kept in a bigger float is not banked or drawn. A 20% mark-up is profit of 20% of cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "g6b-11", o: "g6b", type: "num", marks: 2, diff: 2,
      stem: "Lorna Fraser sells at a mark-up of 25% on cost. Her inventory was $12,600 at the start of the year and $14,300 at the end, and purchases were $74,900. What were her sales for the year? Give your answer to the nearest $.",
      answer: { value: 91500, dp: 0, unit: "$" },
      steps: [
        "Cost of sales: $12,600 + $74,900 - $14,300 = $73,200.",
        "Sales: $73,200 x 1.25 = $91,500."
      ],
      why: "A mark-up is on cost, so sales = cost of sales x (1 + mark-up).",
      rev: ["solve", "fact"]
    },
    {
      id: "g6b-12", o: "g6b", type: "mc", marks: 2, diff: 3,
      stem: "Till rolls show that Ahmed Rashid's cash takings for the year were $42,800. He paid wages of $3,900 from the till, banked $37,450 and took no drawings. The till float was $400 at the start of the year and $350 was counted at the end. He believes cash was stolen. How much?",
      options: ["$1,450", "$1,400", "$5,400", "$1,500"],
      answer: 3,
      wrong: { 0: "This ignores the opening and closing floats.", 1: "The opening and closing floats are swapped.", 2: "This leaves out the wages paid from the till." },
      why: "Cash to account for: $400 + $42,800 = $43,200. Explained: $3,900 + $37,450 + $350 = $41,700. Missing: $43,200 - $41,700 = $1,500.",
      rev: ["solve", "fact"]
    },
    {
      id: "g6b-13", o: "g6b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: A business with a mark-up of 50% on cost earns a gross profit margin of one third. 2: If the gross profit margin is 40%, cost of sales is 60% of sales. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also true: cost of sales = sales x (1 - 0.40).", 1: "Statement 1 is also true: 50 / 150 = one third.", 3: "Both statements are true." },
      why: "With cost of 100 and a 50% mark-up, profit is 50 on sales of 150, a margin of one third. With a 40% margin, cost is the other 60% of sales.",
      rev: ["solve", "fact"]
    },
    {
      id: "g6b-14", o: "g6b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following would NOT appear in the till (cash) summary of a shop that banks its takings?",
      options: [
        "Bank transfers to suppliers",
        "Wages paid in cash from the till",
        "Cash takings from sales",
        "Cash taken by the owner for own use"
      ],
      answer: 0,
      wrong: { 1: "Wages paid from the till are cash going out.", 2: "Takings are the main cash coming into the till.", 3: "Cash drawings from the till are cash going out." },
      why: "A till summary records only notes and coins. Bank transfers pass through the bank account, so they belong in the bank summary.",
      rev: ["solve", "fact"]
    },
    {
      id: "g6b-15", o: "g6b", type: "mr", marks: 2, diff: 2,
      stem: "A trader's sales were $50,000 and gross profit was $12,500. Which TWO of the following statements are correct?",
      options: [
        "Mark-up on cost is 25%",
        "Gross profit margin is 25%",
        "Cost of sales is $40,000",
        "Mark-up on cost is 33.3%",
        "Gross profit margin is 33.3%"
      ],
      answer: [1, 3],
      wrong: { 0: "25% is profit over sales, the margin; the mark-up is over cost.", 2: "Cost of sales is $50,000 - $12,500 = $37,500.", 4: "33.3% is profit over cost, the mark-up." },
      why: "Margin = $12,500 / $50,000 = 25%. Cost of sales = $37,500, so mark-up = $12,500 / $37,500 = 33.3%.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: [
    {
      id: "mtq-g6-01", area: "g", o: ["g6a", "g6b"],
      scenario: "Hollis Brant runs a delicatessen and keeps no double-entry records. For the year ended 30 September 20X8 she can give the balances below (in $'000) and her bank statements. She sells all goods at a mark-up of 25% on cost, some for cash and some on credit. During the year she paid $240,000 to suppliers from the bank, and she took goods costing $4,000 for her own use before the inventory count. A credit customer's debt of $2,000 was written off; there is no allowance for receivables. Takings banked were $85,000, and the bank paid rent of $12,000 and sundry expenses of $6,000. Every receipt from credit customers went into the bank. Cash sales were paid into the till; apart from the takings banked and a $1,000 rise in the till float, Hollis took the rest of the cash takings, $35,000, as drawings.",
      table: { caption: "Hollis Brant: balances ($'000)", head: ["Item", "1 October 20X7", "30 September 20X8"], rows: [
        ["Inventory", 32, 38],
        ["Trade receivables", 18, 24],
        ["Trade payables", 21, 27],
        ["Cash float in the till", 1, 2],
        ["Cash at bank", 9, 2],
        ["Shop equipment at carrying amount", 40, 36]
      ] },
      items: [
        {
          id: "mtq-g6-01-1", type: "fill", marks: 5, diff: 2, unit: "$'000",
          stem: "Complete the working for Hollis's purchases, cost of sales and sales for the year ended 30 September 20X8.",
          lines: [
            { t: "Purchases", head: true },
            { t: "Payments to suppliers", v: 240 },
            { t: "Trade payables at 30 September 20X8 ($27,000)", gap: { choose: ["Add", "Deduct"], answer: 0 } },
            { t: "Trade payables at 1 October 20X7 ($21,000)", gap: { choose: ["Add", "Deduct"], answer: 1 } },
            { t: "Purchases", gap: { value: 246, dp: 0 }, total: true },
            { t: "Cost of sales", head: true },
            { t: "Inventory at 1 October 20X7", v: 32 },
            { t: "Purchases, as found above" },
            { t: "Goods taken for own use ($4,000)", gap: { choose: ["Add", "Deduct"], answer: 1 } },
            { t: "Inventory at 30 September 20X8 ($38,000)", gap: { choose: ["Add", "Deduct"], answer: 1 } },
            { t: "Cost of sales", gap: { value: 236, dp: 0 }, total: true },
            { t: "Gross profit at a mark-up of 25%", gap: { value: 59, dp: 0 } },
            { t: "Sales", gap: { value: 295, dp: 0 }, total: true },
            { t: "Gross profit margin", gap: { choose: ["20%", "25%", "33.3%"], answer: 0 } }
          ],
          steps: [
            "All figures in $'000.",
            "Purchases = payments $240 + closing payables $27 - opening payables $21 = $246.",
            "Cost of sales = opening inventory $32 + purchases $246 - goods taken $4 - closing inventory $38 = $236.",
            "Gross profit = 25% x $236 = $59.",
            "Sales = $236 + $59 = $295 (check: $236 x 125% = $295).",
            "Margin = $59 / $295 = 20%: a 25% mark-up on cost is a margin of 25/125 of sales."
          ],
          why: "The payables control finds purchases: what was paid plus what is still owed at the end, less what was owed at the start. Goods the owner takes are drawings, so they leave cost of sales. A mark-up is on cost, a margin on sales.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-g6-01-2", type: "fill", marks: 5, diff: 2, unit: "$'000",
          stem: "Complete Hollis's bank summary to find the receipts from credit customers, then the working for her credit sales for the year.",
          lines: [
            { t: "Bank summary", head: true },
            { t: "Balance at 1 October 20X7", v: 9 },
            { t: "Receipts during the year", head: true },
            { t: "Takings banked", v: 85 },
            { t: "Receipts from credit customers", gap: { value: 166, dp: 0 } },
            { t: "Total receipts during the year, not counting the opening balance", gap: { value: 251, dp: 0 }, total: true },
            { t: "Payments during the year", head: true },
            { t: "Payments to suppliers", v: 240 },
            { t: "Rent", v: 12 },
            { t: "Sundry expenses", v: 6 },
            { t: "Total payments", gap: { value: 258, dp: 0 }, total: true },
            { t: "Balance at 30 September 20X8", v: 2, total: true },
            { t: "Credit sales", head: true },
            { t: "Receipts from credit customers", gap: { choose: ["Add", "Deduct"], answer: 0 } },
            { t: "Irrecoverable debt written off ($2,000)", gap: { choose: ["Add", "Deduct"], answer: 0 } },
            { t: "Trade receivables at 30 September 20X8 ($24,000)", gap: { choose: ["Add", "Deduct"], answer: 0 } },
            { t: "Trade receivables at 1 October 20X7 ($18,000)", gap: { choose: ["Add", "Deduct"], answer: 1 } },
            { t: "Credit sales", gap: { value: 174, dp: 0 }, total: true }
          ],
          steps: [
            "All figures in $'000.",
            "Total payments = $240 + $12 + $6 = $258.",
            "Closing balance = opening + receipts - payments, so receipts during the year = $2 + $258 - $9 = $251.",
            "Receipts from credit customers = $251 - $85 takings = $166.",
            "Receivables control: opening $18 + credit sales = receipts $166 + written off $2 + closing $24.",
            "Credit sales = $166 + $2 + $24 - $18 = $174."
          ],
          why: "The missing receipt is the figure that makes the bank summary reach its known closing balance. In the receivables control, credit sales are the balancing figure: what was collected, written off or still owed at the end, less what was owed at the start.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-g6-01-3", type: "mc", marks: 2, diff: 2,
          stem: "What was Hollis's capital at 1 October 20X7?",
          options: ["$121,000", "$39,000", "$78,000", "$79,000"],
          answer: 3,
          wrong: { 0: "This adds the trade payables of $21,000 as if they were an asset, instead of deducting them.", 1: "This leaves out the shop equipment of $40,000, a non-current asset.", 2: "This leaves out the cash float of $1,000 in the till." },
          why: "By the accounting equation, capital equals net assets: inventory $32,000 + receivables $18,000 + float $1,000 + bank $9,000 + equipment $40,000 - payables $21,000 = $79,000.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-g6-01-4", type: "match", marks: 3, diff: 1,
          stem: "Is each of these items recorded in Hollis's receivables control account?",
          rows: [
            "Credit sales",
            "Cash sales",
            "Cash received from credit customers",
            "The irrecoverable debt written off",
            "A change in an allowance for receivables",
            "Payments to suppliers"
          ],
          cols: ["Yes", "No"],
          answer: [0, 1, 0, 0, 1, 1],
          why: "The receivables control records what credit customers owe: credit sales in, and receipts and debts written off out. Cash sales never create a receivable, an allowance is kept in its own account, and payments to suppliers belong in the payables control.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
