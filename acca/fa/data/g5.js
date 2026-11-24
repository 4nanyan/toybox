// ACCA FA part G5: Statement of cash flows (IAS 7, a single company). Original content (see acca/tools/FORMAT.md).
(window.ACCA_FA_DATA = window.ACCA_FA_DATA || {}).g5 = {
  lessons: {
    g5a: {
      cap: "Profit is not cash",
      tldr: "Profit follows the accruals basis; cash follows money in and out. A profitable business can still run out of cash and fail.",
      icon: "money",
      points: [
        { h: "Two different measures", t: "Profit is income earned less expenses incurred under the **accruals** basis. Cash flow is money actually received less money actually paid in the period." },
        { h: "Timing differences", t: "Credit sales count as income before the customer pays; credit purchases and accrued expenses count as costs before they are paid. **Working capital** movements open a gap between profit and cash." },
        { h: "Non-cash expenses", t: "**Depreciation**, amortisation and losses on disposal reduce profit but move no cash in the year. The cash left when the asset was bought." },
        { h: "Cash with no profit effect", t: "Buying non-current assets, raising or repaying loans, issuing shares and paying dividends move cash but are not income or expenses." },
        { h: "Why cash must be managed", t: "Debts, wages and tax are paid in cash. A business that cannot pay them as they fall due can be forced to close, however **profitable** it is." },
        { h: "Overtrading", t: "Growing sales faster than the cash to fund them: inventory and receivables swell, payables and the overdraft stretch, and the business runs out of cash while reporting profits." },
        { h: "Too much cash", t: "Idle cash also has a cost: it earns little and could repay debt, buy productive assets or be returned to the owners." }
      ],
      visual: {
        kind: "compare", title: "Profit or cash?",
        cols: ["Reduces profit", "Reduces cash"],
        rows: [
          { h: "Depreciation charge", cells: ["Yes", "No"] },
          { h: "Credit purchase of inventory, sold", cells: ["Yes, as cost of sales", "Only when the supplier is paid"] },
          { h: "Buying a machine for cash", cells: ["No, only its depreciation", "Yes, in full"] },
          { h: "Repaying a loan", cells: ["No", "Yes"] },
          { h: "Accrued expense at year end", cells: ["Yes", "Not until paid"] }
        ]
      },
      terms: [
        { t: "Accruals basis", d: "Income and expenses are recognised when they are earned or incurred, not when cash moves." },
        { t: "Cash flow", d: "An inflow or outflow of cash and cash equivalents." },
        { t: "Liquidity", d: "The ability to pay debts as they fall due from cash and assets that soon become cash." },
        { t: "Overtrading", d: "Expanding activity faster than the working capital and long-term finance available to support it." },
        { t: "Working capital", d: "Current assets less current liabilities: mainly inventory, receivables, cash and payables." }
      ],
      example: {
        scenario: "Fernhill Ltd made a profit of $30,000. Depreciation was $6,000; receivables rose by $9,000; inventory rose by $4,000; it bought equipment for $25,000 cash. Nothing else affected cash.",
        steps: [
          "Start from profit: $30,000.",
          "Add depreciation, which used no cash: $30,000 + $6,000 = $36,000.",
          "Deduct the rise in receivables (sales not yet paid for): $36,000 - $9,000 = $27,000.",
          "Deduct the rise in inventory (cash tied up in stock): $27,000 - $4,000 = $23,000.",
          "Deduct the equipment bought, which is not an expense: $23,000 - $25,000 = -$2,000."
        ],
        answer: "Fernhill reports a profit of $30,000, yet its cash fell by $2,000 in the same year."
      },
      traps: [
        { wrong: "A profit means cash went up.", right: "Working capital, capital spending and financing can make cash fall while profit is earned." },
        { wrong: "Depreciation uses cash each year.", right: "It is a book charge; the cash left when the asset was bought." },
        { wrong: "Fast growth always helps cash.", right: "Growth ties cash up in inventory and receivables first; overtrading can sink a profitable business." },
        { wrong: "The more cash held, the better.", right: "Idle cash earns little; a business needs enough, not as much as possible." }
      ],
      check: {
        q: "Which item reduces profit but does not reduce cash in the year?",
        options: ["Repaying a bank loan", "A depreciation charge", "Buying a van for cash"],
        answer: 1,
        why: "Depreciation is a non-cash expense. Loan repayments and asset purchases move cash but are not expenses."
      }
    },
    g5b: {
      cap: "Uses and limits",
      tldr: "It shows where cash came from and went, is hard to bend and easy to compare, but it is historic and shows no profit.",
      icon: "search",
      points: [
        { h: "What it shows", t: "How the company **generated and used** cash in the period, split into operating, investing and financing activities, and how cash and cash equivalents changed." },
        { h: "Hard to bend", t: "Cash is a matter of fact. It involves fewer **judgements** than profit (no depreciation method or allowance estimate), so it is harder to manipulate." },
        { h: "Easy to compare", t: "Cash flows do not depend on accounting policies, so companies with different **depreciation** or inventory methods can be compared more fairly." },
        { h: "Quality of profit", t: "Comparing operating cash flow with profit shows whether profit is turning into cash. Profit with persistently negative operating cash is a **warning sign**." },
        { h: "Liquidity and solvency", t: "Users see whether operations fund interest, tax, dividends and new assets, or whether the company relies on **borrowing** and selling assets." },
        { h: "Historic", t: "It reports **past** cash flows. Users want future cash flows, and one year's pattern may not repeat." },
        { h: "Not profit", t: "It does not show **profitability**. A cash inflow from selling assets or borrowing can flatter the picture while the business loses money." },
        { h: "Timing and gaps", t: "Year-end timing can be managed, such as delaying supplier payments. **Non-cash** transactions, such as assets bought for shares, are left out and only disclosed in notes." }
      ],
      visual: {
        kind: "compare", title: "What the statement does and does not tell",
        cols: ["Tells users", "Does not tell"],
        rows: [
          { h: "Performance", cells: ["Cash generated by operations", "The profit for the period"] },
          { h: "Reliability", cells: ["Facts, little judgement", "Whether timing was managed"] },
          { h: "Time", cells: ["What happened last period", "What will happen next"] },
          { h: "Coverage", cells: ["Every cash inflow and outflow", "Non-cash transactions"] },
          { h: "Comparison", cells: ["Free of accounting policy choices", "Asset values or debts at year end"] }
        ]
      },
      terms: [
        { t: "Statement of cash flows", d: "The statement under IAS 7 showing a company's cash inflows and outflows for the period by activity." },
        { t: "Quality of profit", d: "How far reported profit is backed by cash generated from operations." },
        { t: "Window dressing", d: "Arranging transactions around the year end to make the statements look better than normal." },
        { t: "Non-cash transaction", d: "An investing or financing transaction that uses no cash, such as buying an asset by issuing shares." },
        { t: "Solvency", d: "The ability to meet all debts, including long-term ones, as they fall due." }
      ],
      example: {
        scenario: "Harbrook Ltd and Linnet Ltd each report a profit of $80,000. Harbrook's net cash from operating activities is $95,000; Linnet's is -$12,000, and Linnet's cash rose only because it took a new bank loan of $60,000.",
        steps: [
          "Profit is equal, so the statement of profit or loss alone cannot separate them.",
          "Harbrook turned its profit into more than its profit in cash: its profit is of good quality.",
          "Linnet's operations used cash: its profit is tied up in inventory or receivables.",
          "Linnet's cash rise came from financing, which must be repaid with interest."
        ],
        answer: "The statement of cash flows shows Harbrook in a much stronger cash position, which equal profits hide."
      },
      traps: [
        { wrong: "A rise in cash means the company is doing well.", right: "Check the source: borrowing or selling assets also raises cash." },
        { wrong: "Cash flows depend on the depreciation method.", right: "Depreciation moves no cash, so the method changes profit, not cash flows." },
        { wrong: "Every transaction appears in the statement.", right: "Non-cash investing and financing transactions are left out and disclosed in notes." },
        { wrong: "Cash flows cannot be influenced at all.", right: "Timing around the year end, such as late supplier payments, can flatter them." }
      ],
      check: {
        q: "Which is a limitation of a statement of cash flows?",
        options: ["It reports past rather than future cash flows", "It depends on the depreciation method used", "It leaves out the dividends paid"],
        answer: 0,
        why: "The statement is historic. Depreciation does not affect cash, and dividends paid are a cash flow it shows."
      }
    },
    g5c: {
      cap: "Where it goes",
      tldr: "IAS 7 sorts cash flows into operating, investing and financing; non-cash items are left out; cash includes cash equivalents.",
      icon: "layers",
      points: [
        { h: "Operating activities", t: "The main revenue-producing activities: receipts from **customers**, payments to suppliers and employees, and normally **tax paid**." },
        { h: "Investing activities", t: "Buying and selling long-term assets and investments: **purchase of non-current assets**, proceeds from their sale, buying shares in other entities." },
        { h: "Financing activities", t: "Changes in the company's own **equity and borrowings**: issuing shares, raising and repaying loans, and usually dividends paid." },
        { h: "Choices IAS 7 allows", t: "Interest paid: operating or financing. Interest and dividends received: operating or investing. Dividends paid: financing or operating. The choice is kept consistent." },
        { h: "Cash equivalents", t: "Short-term, highly liquid investments readily convertible to a known amount of cash with insignificant risk, usually maturing within **three months** of acquisition. An overdraft repayable on demand counts as part of cash." },
        { h: "Not cash flows", t: "Depreciation, revaluations, **bonus issues**, assets bought on credit or for shares, and moves between cash and cash equivalents are not cash flows." }
      ],
      visual: {
        kind: "compare", title: "The three sections",
        cols: ["Operating", "Investing", "Financing"],
        rows: [
          { h: "Inflows", cells: ["Receipts from customers", "Proceeds from selling assets", "Shares issued, loans raised"] },
          { h: "Outflows", cells: ["Suppliers, employees, tax", "Non-current assets bought", "Loans repaid, dividends paid"] },
          { h: "Allowed choice", cells: ["Interest and dividends, paid or received", "Interest or dividends received", "Interest paid, dividends paid"] }
        ]
      },
      terms: [
        { t: "Operating activities", d: "The principal revenue-producing activities and other activities that are not investing or financing." },
        { t: "Investing activities", d: "The acquisition and disposal of long-term assets and of investments not included in cash equivalents." },
        { t: "Financing activities", d: "Activities that change the size and make-up of the company's equity and borrowings." },
        { t: "Cash equivalents", d: "Short-term, highly liquid investments readily convertible to known amounts of cash with insignificant risk of change in value." },
        { t: "Bonus issue", d: "New shares given free to shareholders from reserves; no cash changes hands." }
      ],
      example: {
        scenario: "In the year Ormsby Ltd: sold a lorry with a carrying amount of $7,000 for $5,800 cash; made a bonus issue of $10,000; repaid $15,000 of a bank loan; paid tax of $4,200.",
        steps: [
          "Lorry: the $5,800 received is an investing inflow.",
          "The $1,200 loss on the sale is a non-cash expense, added back in operating activities under the indirect method.",
          "Bonus issue: no cash moves, so nothing appears in the statement.",
          "Loan repayment: a financing outflow of $15,000.",
          "Tax paid: an operating outflow of $4,200."
        ],
        answer: "Investing +$5,800, financing -$15,000, operating -$4,200 (plus the $1,200 add-back); the bonus issue is left out."
      },
      traps: [
        { wrong: "The carrying amount of an asset sold is the investing inflow.", right: "The inflow is the cash received; the gain or loss is adjusted in operating activities." },
        { wrong: "A bonus issue is a financing inflow.", right: "No cash is received, so it is not in the statement." },
        { wrong: "A one-year deposit is a cash equivalent.", right: "Cash equivalents usually mature within three months of acquisition." },
        { wrong: "A bank overdraft is always a financing item.", right: "An overdraft repayable on demand and used in cash management is part of cash and cash equivalents." }
      ],
      check: {
        q: "In which section is the cash paid to buy a new delivery van shown?",
        options: ["Operating activities", "Investing activities", "Financing activities"],
        answer: 1,
        why: "Buying a non-current asset is an investing activity."
      }
    },
    g5d: {
      cap: "Indirect method",
      tldr: "Start from profit before tax, add back non-cash items and finance cost, adjust working capital, then deduct tax and operating interest paid.",
      icon: "arrows",
      points: [
        { h: "Start from profit", t: "The indirect method starts with **profit before tax** and adjusts it to the cash that operations generated." },
        { h: "Non-cash items", t: "**Add back** depreciation, amortisation and losses on disposal; **deduct** gains on disposal. The disposal proceeds go in investing activities." },
        { h: "Finance cost", t: "Add back the finance cost (interest expense) included in profit, so that the **interest paid** can be shown as its own line: in operating activities in the layout used here (IAS 7 also allows financing)." },
        { h: "Inventory and receivables", t: "An **increase** ties up cash: deduct it. A **decrease** releases cash: add it." },
        { h: "Payables", t: "An **increase** in trade payables means costs not yet paid: add it. A **decrease** means more was paid than charged: deduct it." },
        { h: "Cash generated from operations", t: "The subtotal after these adjustments. Then deduct **income tax paid** and, when it is classified as operating (as in this layout), **interest paid** to reach net cash from operating activities." },
        { h: "Tax and interest paid", t: "Paid = opening liability + charge in profit or loss - closing liability. The same working finds interest paid from interest payable." }
      ],
      visual: {
        kind: "flow", title: "From profit to operating cash",
        steps: [
          { h: "Profit before tax", t: "From the statement of profit or loss" },
          { h: "Non-cash items", t: "+ depreciation, + loss, - gain, + finance cost" },
          { h: "Working capital", t: "- rise in inventory and receivables, + rise in payables" },
          { h: "Cash from operations", t: "Cash generated from operations" },
          { h: "Interest and tax", t: "- interest paid (if operating), - tax paid" },
          { h: "Net operating cash", t: "Net cash from operating activities" }
        ]
      },
      terms: [
        { t: "Indirect method", d: "Finding operating cash flow by adjusting profit for non-cash items and working capital changes." },
        { t: "Cash generated from operations", d: "Operating cash flow before interest paid and income tax paid." },
        { t: "Net cash from operating activities", d: "Cash generated from operations less income tax paid and, when classified as operating, interest paid." },
        { t: "Gain on disposal", d: "Proceeds above the carrying amount of an asset sold; a non-cash part of profit deducted under the indirect method." }
      ],
      example: {
        scenario: "Pellow Ltd: profit before tax $50,000 after depreciation of $8,000, a loss on disposal of $1,000 and a finance cost of $2,000 (all paid; interest paid is classified as operating). Inventory rose by $3,000, receivables fell by $1,500 and payables rose by $2,500. Tax paid was $7,000.",
        steps: [
          "Profit before tax: $50,000.",
          "Add depreciation $8,000, loss on disposal $1,000 and finance cost $2,000: $61,000.",
          "Deduct the rise in inventory $3,000: $58,000.",
          "Add the fall in receivables $1,500: $59,500.",
          "Add the rise in payables $2,500: cash generated from operations $62,000.",
          "Deduct interest paid $2,000 and tax paid $7,000: $62,000 - $9,000 = $53,000."
        ],
        answer: "Cash generated from operations is $62,000; net cash from operating activities is $53,000."
      },
      traps: [
        { wrong: "Add an increase in receivables.", right: "More receivables means cash not yet collected: deduct the increase." },
        { wrong: "Add a gain on disposal.", right: "A gain is in profit but is not operating cash: deduct it; the proceeds go in investing." },
        { wrong: "Deduct an increase in payables.", right: "Unpaid costs kept cash in the business: add the increase." },
        { wrong: "The tax charge is the tax paid.", right: "Adjust the charge for the opening and closing tax liabilities." }
      ],
      check: {
        q: "Under the indirect method, how is a fall in inventory over the year treated?",
        options: ["Added to profit", "Deducted from profit", "Shown in investing activities"],
        answer: 0,
        why: "Less inventory means cash was released from stock, so the fall is added."
      }
    },
    g5e: {
      cap: "Direct method",
      tldr: "List the actual operating receipts and payments: from customers, to suppliers, to employees and for other costs, each found from a working.",
      icon: "coins",
      points: [
        { h: "Gross receipts and payments", t: "The direct method shows the main classes of operating **receipts and payments**. IAS 7 encourages it; the result equals the indirect method's." },
        { h: "From customers", t: "Cash received = opening receivables + **credit sales** - closing receivables (less any irrecoverable debts written off), plus any cash sales." },
        { h: "Purchases first", t: "Purchases = cost of sales + **closing** inventory - **opening** inventory, when cost of sales holds only goods." },
        { h: "To suppliers", t: "Cash paid = opening payables + **purchases** - closing payables." },
        { h: "Employees and other costs", t: "Expense in profit or loss, adjusted for accruals (opening + expense - closing) and prepayments (expense + closing - opening). Leave out depreciation." },
        { h: "Same subtotal", t: "Receipts less payments gives **cash generated from operations**; tax paid and, when classified as operating, interest paid are deducted as under the indirect method." }
      ],
      visual: {
        kind: "compare", title: "The direct method workings",
        cols: ["Start", "Adjust with", "Gives"],
        rows: [
          { h: "Customers", cells: ["Sales", "Opening less closing receivables", "Cash received"] },
          { h: "Inventory", cells: ["Cost of sales", "Closing less opening inventory", "Purchases"] },
          { h: "Suppliers", cells: ["Purchases", "Opening less closing payables", "Cash paid"] },
          { h: "Employees", cells: ["Wages expense", "Opening less closing accruals", "Cash paid"] }
        ]
      },
      terms: [
        { t: "Direct method", d: "Presenting operating cash flows as the major classes of gross cash receipts and gross cash payments." },
        { t: "Cash receipts from customers", d: "Money collected from customers in the period, for this period's sales or earlier ones." },
        { t: "Cash paid to suppliers", d: "Money paid to suppliers of goods and services in the period." },
        { t: "Accrual", d: "An expense incurred but not yet paid at the year end." }
      ],
      example: {
        scenario: "Quenby Ltd: sales $120,000 (all on credit), receivables $15,000 to $18,000; cost of sales $70,000, inventory $9,000 to $11,000, payables $8,000 to $7,000; wages $25,000 with accrued wages $1,000 to $1,500; other expenses paid $6,000.",
        steps: [
          "Receipts: $15,000 + $120,000 - $18,000 = $117,000.",
          "Purchases: $70,000 + $11,000 - $9,000 = $72,000.",
          "Paid to suppliers: $8,000 + $72,000 - $7,000 = $73,000.",
          "Paid to employees: $1,000 + $25,000 - $1,500 = $24,500.",
          "Cash generated from operations: $117,000 - $73,000 - $24,500 - $6,000 = $13,500."
        ],
        answer: "Quenby's cash generated from operations is $13,500 by the direct method."
      },
      traps: [
        { wrong: "Cash paid to suppliers is cost of sales less payables movement.", right: "Turn cost of sales into purchases first, using the inventory movement." },
        { wrong: "The direct method shows depreciation.", right: "It lists only cash receipts and payments; depreciation never appears." },
        { wrong: "Direct and indirect give different totals.", right: "Only the presentation differs; net cash from operating activities is the same." },
        { wrong: "Irrecoverable debts were received.", right: "A debt written off leaves receivables with no cash, so it is deducted in the receipts working." }
      ],
      check: {
        q: "Credit sales are $50,000; receivables rise from $6,000 to $9,000. How much cash was received from customers?",
        options: ["$47,000", "$53,000", "$50,000"],
        answer: 0,
        why: "$6,000 + $50,000 - $9,000 = $47,000: more is owed at the end, so less was collected than sold."
      }
    },
    g5f: {
      cap: "Investing, financing",
      tldr: "Work out each investing and financing flow from the movement in the balance, adding back what moved it without cash.",
      icon: "building",
      points: [
        { h: "Assets bought", t: "Purchases = closing carrying amount - opening carrying amount + **depreciation** + carrying amount of **disposals** - any **revaluation** in the year." },
        { h: "Working at cost", t: "With figures at cost: purchases = closing cost - opening cost + **cost** of assets disposed of." },
        { h: "Disposal proceeds", t: "Proceeds = carrying amount disposed of + gain, or - loss. Only the proceeds go in investing; the gain or loss is adjusted in operating." },
        { h: "Shares issued", t: "Cash raised = increase in **share capital** + increase in **share premium**. A bonus issue from reserves raises nothing, so leave it out." },
        { h: "Loans", t: "Cash raised or repaid = the movement in loans, unless both happened: then opening + raised - repaid = closing." },
        { h: "Dividends paid", t: "From retained earnings: opening + profit for the year - **closing** = dividends paid, when nothing else moved the balance." }
      ],
      visual: {
        kind: "flow", title: "Finding the purchase of non-current assets",
        steps: [
          { h: "Opening balance", t: "Carrying amount at the start" },
          { h: "Plus revaluation", t: "Increase taken to revaluation surplus" },
          { h: "Less depreciation", t: "Charge for the year" },
          { h: "Less disposals", t: "Carrying amount of assets sold" },
          { h: "Plus purchases", t: "The missing figure" },
          { h: "Closing balance", t: "Carrying amount at the end" }
        ]
      },
      terms: [
        { t: "Carrying amount", d: "Cost or valuation less accumulated depreciation." },
        { t: "Proceeds of disposal", d: "The cash received for an asset sold." },
        { t: "Share premium", d: "The amount received for shares above their nominal value." },
        { t: "Revaluation surplus", d: "The reserve holding increases in the value of revalued assets; a revaluation moves no cash." }
      ],
      example: {
        scenario: "Tolland Ltd: PPE carrying amount $100,000 to $130,000; depreciation $15,000; an asset with carrying amount $4,000 sold for $5,500. Share capital $50,000 to $60,000; share premium $5,000 to $12,000; loans $40,000 to $30,000; retained earnings $30,000 to $38,000 after a profit of $20,000.",
        steps: [
          "Purchases of PPE: $130,000 - $100,000 + $15,000 + $4,000 = $49,000.",
          "Proceeds of disposal: $5,500 (the $1,500 gain is deducted in operating).",
          "Net cash used in investing: $5,500 - $49,000 = -$43,500.",
          "Shares issued: $10,000 + $7,000 = $17,000.",
          "Loan repaid: $40,000 - $30,000 = $10,000.",
          "Dividends paid: $30,000 + $20,000 - $38,000 = $12,000.",
          "Net cash from financing: $17,000 - $10,000 - $12,000 = -$5,000."
        ],
        answer: "Investing: net outflow $43,500. Financing: net outflow $5,000."
      },
      traps: [
        { wrong: "Purchases = closing less opening carrying amount.", right: "Add back depreciation and disposals, and remove any revaluation." },
        { wrong: "Count only the share capital increase.", right: "Share premium is part of the cash raised too." },
        { wrong: "A bonus issue raised cash.", right: "It moves reserves into share capital; leave it out." },
        { wrong: "Dividends paid = the change in retained earnings.", right: "Profit added the rest; dividends are opening + profit - closing." }
      ],
      check: {
        q: "Share capital rises by $20,000 and share premium by $8,000 after a cash issue. How much cash was raised?",
        options: ["$20,000", "$28,000", "$8,000"],
        answer: 1,
        why: "The cash raised is the nominal value plus the premium: $20,000 + $8,000 = $28,000."
      }
    },
    g5g: {
      cap: "The full statement",
      tldr: "Operating, investing and financing totals add up to the change in cash, which takes opening cash and cash equivalents to closing.",
      icon: "book",
      points: [
        { h: "Fixed order", t: "Net cash from **operating** activities, then **investing** activities, then **financing** activities, each with its own subtotal." },
        { h: "Net change", t: "The three subtotals add up to the **net increase or decrease** in cash and cash equivalents for the period." },
        { h: "It must reconcile", t: "Opening cash and cash equivalents + net change = **closing** cash and cash equivalents, as shown in the two statements of financial position." },
        { h: "Overdrafts count", t: "An overdraft repayable on demand is part of cash and cash equivalents, so it is a **negative** opening or closing figure." },
        { h: "Method", t: "Work from the statement of profit or loss and two statements of financial position: one working per line, then fill in the layout." },
        { h: "Left out", t: "Non-cash items (bonus issues, revaluations, depreciation as a flow) never appear as cash flows; depreciation appears only as an indirect-method adjustment." }
      ],
      visual: {
        kind: "flow", title: "The statement of cash flows",
        steps: [
          { h: "Operating", t: "Net cash from operating activities" },
          { h: "Investing", t: "Net cash used in investing activities" },
          { h: "Financing", t: "Net cash from or used in financing" },
          { h: "Net change", t: "Sum of the three sections" },
          { h: "Opening cash", t: "Cash and cash equivalents at the start" },
          { h: "Closing cash", t: "Must agree with the year-end figure" }
        ]
      },
      terms: [
        { t: "Net increase in cash", d: "The total of the operating, investing and financing sections for the period." },
        { t: "Cash and cash equivalents", d: "Cash on hand, demand deposits and cash equivalents, less overdrafts repayable on demand." },
        { t: "Reconciliation", d: "Showing that opening cash plus the net change equals closing cash." }
      ],
      example: {
        scenario: "Wyvern Ltd: net cash from operating activities $21,000; net cash used in investing activities $43,500; net cash used in financing activities $5,000. Cash at the start of the year was $32,000.",
        steps: [
          "Net change: $21,000 - $43,500 - $5,000 = -$27,500.",
          "A negative total is a net decrease in cash and cash equivalents of $27,500.",
          "Closing cash: $32,000 - $27,500 = $4,500.",
          "Check: the closing statement of financial position should show cash of $4,500."
        ],
        answer: "Cash and cash equivalents fell by $27,500, to $4,500 at the year end."
      },
      traps: [
        { wrong: "The three sections add up to closing cash.", right: "They add up to the change; add opening cash to reach closing cash." },
        { wrong: "An opening overdraft is a positive opening balance.", right: "It is negative cash, so a move to a positive balance is a larger increase." },
        { wrong: "Investing comes before operating.", right: "IAS 7's order is operating, investing, financing." }
      ],
      check: {
        q: "The three sections total a net increase of $6,000; opening cash is $10,000. What is closing cash?",
        options: ["$4,000", "$6,000", "$16,000"],
        answer: 2,
        why: "Opening cash plus the net increase: $10,000 + $6,000 = $16,000."
      }
    }
  },
  questions: [
    // g5a: why profit and cash differ, and why cash must be controlled
    {
      id: "g5a-01", o: "g5a", type: "mc", marks: 2, diff: 1,
      stem: "Brackenwood Ltd made a good profit for the year, yet its bank balance fell sharply. Which of the following is the most likely explanation?",
      options: [
        "Its depreciation charge for the year was unusually high",
        "Its trade receivables fell during the year",
        "It bought new machinery for cash during the year",
        "Its trade payables rose during the year"
      ],
      answer: 2,
      wrong: { 0: "Depreciation reduces profit but uses no cash, so it cannot explain a fall in cash.", 1: "Falling receivables mean customers paid more than they bought: cash rises.", 3: "Rising payables mean costs were not yet paid: cash is kept, not lost." },
      why: "Machinery bought for cash is a large outflow that is not an expense; only its depreciation reaches profit. So profit can be high while cash falls.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5a-02", o: "g5a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following would make a company's cash increase in the year by less than its profit?",
      options: [
        "A depreciation charge on its buildings",
        "An increase in its trade receivables",
        "An increase in its trade payables",
        "The repayment of part of a bank loan",
        "An issue of new shares for cash"
      ],
      answer: [1, 3],
      wrong: { 0: "Depreciation reduces profit without reducing cash, so cash rises by more than profit.", 2: "Unpaid costs reduce profit but keep cash in the business.", 4: "A share issue brings in cash with no effect on profit." },
      why: "Higher receivables mean sales in profit not yet collected, and a loan repayment is a cash outflow that is not an expense. Both leave cash behind profit.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5a-03", o: "g5a", type: "match", marks: 2, diff: 2,
      stem: "For each event, state whether it affects profit only, cash only, or both, in the year it happens.",
      rows: [
        "A depreciation charge on delivery vans",
        "Repaying $10,000 of a bank loan",
        "A cash sale of goods at a profit",
        "A credit sale not paid for by the year end"
      ],
      cols: ["Profit only", "Cash only", "Both"],
      answer: [0, 1, 2, 0],
      why: "Depreciation and a credit sale change profit before any cash moves. A loan repayment moves cash but is not an expense. A cash sale earns profit and brings in cash at once.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5a-04", o: "g5a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following best describes overtrading?",
      options: [
        "Trading at a loss to win market share",
        "Expanding sales faster than the finance available to support them",
        "Holding more cash than the business needs",
        "Selling more goods than the market can absorb"
      ],
      answer: 1,
      wrong: { 0: "Overtrading is about funding growth, not pricing at a loss.", 2: "Surplus cash is the opposite problem.", 3: "This describes oversupply in a market, not a cash problem in one business." },
      why: "An overtrading business grows faster than its working capital and long-term finance allow; inventory and receivables absorb cash until it cannot pay its debts.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5a-05", o: "g5a", type: "mc", marks: 2, diff: 2,
      stem: "Dara Fenwick runs Fenwick Lighting Ltd. Sales doubled this year and the company reported its highest profit. Inventory and receivables both rose steeply, suppliers are chasing late payments and the overdraft is at its limit. What is the company's problem?",
      options: [
        "It is overtrading: growth has used up its cash",
        "It is unprofitable: costs exceed sales",
        "It is overcapitalised: it holds too much cash",
        "It is under-depreciating its non-current assets"
      ],
      answer: 0,
      wrong: { 1: "The company reports a record profit, so profitability is not the problem.", 2: "The overdraft is at its limit; the company has too little cash, not too much.", 3: "Depreciation moves no cash, so it cannot cause a cash shortage." },
      why: "Fast growth tied cash up in inventory and receivables faster than it came in: the classic signs of overtrading in a profitable company.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5a-06", o: "g5a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following statements is correct?",
      options: [
        "A business cannot fail while it is reporting a profit",
        "A profitable business always has a positive cash balance",
        "A business can fail through lack of cash even when it is profitable",
        "Cash flow problems arise only in loss-making businesses"
      ],
      answer: 2,
      wrong: { 0: "A profitable business that cannot pay its debts on time can be forced to close.", 1: "Profit and cash differ; capital spending or rising receivables can leave a profitable business overdrawn.", 3: "Overtrading shows that growing, profitable businesses also run short of cash." },
      why: "Debts are paid in cash, not profit. If cash runs out, creditors can force a business to close whatever its profit.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5a-07", o: "g5a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: Under the accruals basis, profit includes credit sales made in the year even if the customers have not yet paid. 2: A depreciation charge reduces the cash balance in the year it is charged. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: depreciation is a non-cash charge.", 2: "Statement 2 is false: depreciation uses no cash in the year.", 3: "Statement 1 is true: income is recognised when earned, not when paid." },
      why: "Profit recognises income when it is earned, so credit sales count before cash arrives. Depreciation spreads an asset's cost and moves no cash.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5a-08", o: "g5a", type: "mc", marks: 2, diff: 1,
      stem: "Profit is measured on the ________ basis, so it includes income earned in the period whether or not the cash has been received. Which word correctly completes this sentence?",
      options: ["cash", "prudence", "going concern", "accruals"],
      answer: 3,
      wrong: { 0: "The cash basis records income only when money is received.", 1: "Prudence is about caution in estimates, not the timing of income.", 2: "Going concern assumes the business will continue; it does not set when income is recognised." },
      why: "The accruals basis matches income and expenses to the period in which they are earned or incurred, which is why profit and cash differ.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5a-09", o: "g5a", type: "mr", marks: 2, diff: 2,
      stem: "Gilchrist Fabrics Ltd needs to improve its cash position over the next few months. Which TWO actions would help?",
      options: [
        "Changing from reducing balance to straight-line depreciation",
        "Chasing customers to pay their invoices sooner",
        "Revaluing its warehouse upwards",
        "Postponing a planned purchase of new equipment",
        "Making a bonus issue of shares"
      ],
      answer: [1, 3],
      wrong: { 0: "A change in depreciation method changes profit, not cash.", 2: "A revaluation raises the asset's carrying amount; no cash is received.", 4: "A bonus issue moves reserves into share capital; no cash is raised." },
      why: "Collecting receivables sooner brings cash in earlier, and delaying capital spending keeps cash in the business. The other actions are non-cash entries.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5a-10", o: "g5a", type: "match", marks: 2, diff: 2,
      stem: "Does each of these events reduce the company's cash in the year it happens?",
      rows: [
        "Buying a machine and paying for it by bank transfer",
        "Charging depreciation on the machine",
        "Paying a dividend to shareholders",
        "Increasing the allowance for receivables"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 1],
      why: "Paying for a machine and paying a dividend are cash outflows. Depreciation and a higher allowance for receivables are book entries that reduce profit but move no cash.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5a-11", o: "g5a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following increases a company's cash but has no effect on its profit?",
      options: [
        "A sale of goods on credit",
        "A new bank loan received",
        "A depreciation charge",
        "An expense accrued at the year end"
      ],
      answer: 1,
      wrong: { 0: "A credit sale raises profit, but no cash arrives until the customer pays.", 2: "Depreciation reduces profit and moves no cash.", 3: "An accrual reduces profit before any cash is paid." },
      why: "Borrowing brings cash in and creates a liability; it is not income, so profit is unchanged.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5a-12", o: "g5a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following reduces a company's profit for the year but does not reduce its cash in that year?",
      options: [
        "Rent paid in advance for next year",
        "Repaying part of a bank loan",
        "Electricity used in the year, unpaid at the year end",
        "Inventory bought for cash and unsold at the year end"
      ],
      answer: 2,
      wrong: { 0: "Rent paid in advance reduces cash now, but it is a prepayment: an expense of next year, not this one.", 1: "A loan repayment reduces cash but is not an expense.", 3: "Unsold inventory is an asset, not yet cost of sales; cash has gone but profit is unchanged." },
      why: "The unpaid electricity is accrued: it is an expense of the year, so profit falls, but no cash is paid until next year.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5a-13", o: "g5a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is FALSE?",
      options: [
        "Large idle cash balances have a cost because they earn little",
        "A company with a profit for the year must hold more cash at the end of the year than at the start",
        "Selling on credit raises profit before the related cash is received",
        "Repaying a loan reduces cash without reducing profit"
      ],
      answer: 1,
      wrong: { 0: "True: cash held idle could repay debt or be invested more usefully.", 2: "True: income is recognised when earned, before the customer pays.", 3: "True: the repayment of a loan's principal is not an expense." },
      why: "Profit and cash differ: asset purchases, loan repayments, dividends and working capital growth can make cash fall in a profitable year.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5a-14", o: "g5a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about profit and cash true or false?",
      rows: [
        "Buying inventory on credit reduces profit as soon as it is bought.",
        "Issuing shares for cash increases cash but not profit.",
        "A loss on disposal of a non-current asset is a cash outflow.",
        "A business needs enough cash to pay its debts as they fall due."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 1, 0],
      why: "Inventory becomes an expense only when sold. A share issue raises cash with no income. A loss on disposal is a book difference between proceeds and carrying amount. Liquidity means paying debts on time.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5a-15", o: "g5a", type: "mc", marks: 2, diff: 2,
      stem: "Imran Shah, finance director of Tarnside Ltd, tells the board: 'Our profit is up, so we can afford to pay a bigger dividend in cash.' Why should the board be cautious?",
      options: [
        "Dividends paid in cash reduce profit for the year",
        "A higher profit always means lower cash",
        "Dividends can only be paid out of share capital",
        "Profit may be tied up in receivables and inventory, not cash"
      ],
      answer: 3,
      wrong: { 0: "A dividend is a distribution of profit to owners, not an expense; it does not reduce profit.", 1: "Higher profit does not always mean lower cash; the two simply differ.", 2: "Dividends are paid out of retained earnings, not share capital." },
      why: "Profit is an accruals measure. If it has gone into receivables, inventory or assets, the cash to pay a dividend may not be there.",
      rev: ['solve', 'fact']
    },
    // g5b: what a statement of cash flows does and does not tell users
    {
      id: "g5b-01", o: "g5b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is an advantage of a statement of cash flows over a statement of profit or loss?",
      options: [
        "It shows the profit margin on sales",
        "It includes the value of non-current assets",
        "Cash flows involve fewer judgements, so they are harder to manipulate",
        "It forecasts the company's cash flows for next year"
      ],
      answer: 2,
      wrong: { 0: "Margins come from the statement of profit or loss.", 1: "Asset values are in the statement of financial position.", 3: "The statement reports past cash flows, not forecasts." },
      why: "Cash received and paid is a matter of fact, with no depreciation methods or estimates, so it is harder to manipulate than profit.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5b-02", o: "g5b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are limitations of a statement of cash flows?",
      options: [
        "It is based on past cash flows, which may not repeat",
        "Its figures depend on the depreciation method chosen",
        "It does not show whether the company is profitable",
        "It leaves out dividends paid to shareholders",
        "It cannot show a bank overdraft"
      ],
      answer: [0, 2],
      wrong: { 1: "Depreciation moves no cash, so the method does not affect cash flows.", 3: "Dividends paid are a cash flow and are shown.", 4: "An overdraft repayable on demand is included in cash and cash equivalents." },
      why: "The statement is historic and measures cash, not profit: it cannot tell users whether the business earns more than it spends on an accruals basis.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5b-03", o: "g5b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the statement of cash flows true or false?",
      rows: [
        "It helps users judge whether profit is turning into cash.",
        "It shows the carrying amount of property, plant and equipment.",
        "Two companies with different depreciation policies can be compared on cash flows more fairly than on profit.",
        "It shows investing and financing transactions that involved no cash."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Comparing operating cash with profit shows the quality of profit, and cash flows ignore policy choices. Carrying amounts are in the statement of financial position; non-cash transactions are left out and disclosed in notes.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5b-04", o: "g5b", type: "mc", marks: 2, diff: 2,
      stem: "Norland Ltd uses straight-line depreciation and Westray Ltd uses the reducing balance method. An analyst wants to compare how well each turns its trading into cash. Why is the statement of cash flows useful here?",
      options: [
        "It shows both companies' profit before depreciation",
        "It restates both companies on the same depreciation method",
        "It shows which depreciation method gives the fairer profit",
        "Cash flows are not affected by the depreciation method chosen"
      ],
      answer: 3,
      wrong: { 0: "The statement shows cash flows, not a profit measure.", 1: "No restatement is made; cash is simply unaffected by the method.", 2: "The statement says nothing about which method is fairer." },
      why: "Depreciation is a non-cash charge, so different methods change profit but leave cash flows unchanged, making cash flows easier to compare.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5b-05", o: "g5b", type: "mc", marks: 2, diff: 2,
      stem: "Kerrow Ltd has reported a profit in each of the last three years, but its net cash from operating activities has been negative in each year. What does this most suggest?",
      options: [
        "Its profit is not being turned into cash",
        "Its depreciation charge is too high",
        "It has repaid too much of its borrowing",
        "Its investing activities have been too large"
      ],
      answer: 0,
      wrong: { 1: "Depreciation is added back under the indirect method; it does not make operating cash negative.", 2: "Loan repayments are financing, not operating, cash flows.", 3: "Investing cash flows are a separate section and do not affect operating cash." },
      why: "Persistent profit with negative operating cash means profit is tied up in receivables or inventory: a sign of poor quality profit and a cash risk.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5b-06", o: "g5b", type: "mc", marks: 2, diff: 2,
      stem: "Just before its year end, Calloway Ltd delayed paying several large supplier invoices until the following month. Which limitation of the statement of cash flows does this show?",
      options: [
        "It leaves out non-cash transactions",
        "It does not measure profit",
        "Cash flows can be flattered by timing around the year end",
        "It depends on accounting policy choices"
      ],
      answer: 2,
      wrong: { 0: "The supplier payments are cash transactions, simply delayed.", 1: "True of the statement, but not what delaying payments shows.", 3: "Delaying payment is a timing choice, not an accounting policy." },
      why: "Delaying payments raises year-end cash and operating cash flow for the period: window dressing that makes the position look better than normal.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5b-07", o: "g5b", type: "mc", marks: 2, diff: 1,
      stem: "Which question is best answered by a company's statement of cash flows?",
      options: [
        "What profit margin did the company earn on its sales?",
        "Did operations generate enough cash to pay its dividends?",
        "What was the company's total equity at the year end?",
        "How much did the company owe its suppliers at the year end?"
      ],
      answer: 1,
      wrong: { 0: "Margins come from the statement of profit or loss.", 2: "Equity at a date is in the statement of financial position.", 3: "Year-end payables are in the statement of financial position." },
      why: "The statement shows net cash from operating activities beside dividends paid, so users can see whether operations covered them.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5b-08", o: "g5b", type: "mc", marks: 2, diff: 1,
      stem: "Consider these two statements. 1: A statement of cash flows shows how a company raised and used cash in the period. 2: A statement of cash flows shows whether the company made a profit in the period. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: profit is shown in the statement of profit or loss.", 2: "Statement 2 is false: cash flows do not measure profit.", 3: "Statement 1 is true: that is the statement's purpose." },
      why: "The statement explains the sources and uses of cash. Profit is an accruals measure and is not shown by it.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5b-09", o: "g5b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following can a user learn from a company's statement of cash flows?",
      options: [
        "The fair value of the company's land and buildings",
        "Whether spending on new assets was paid for from operating cash or new finance",
        "The gross profit margin on sales",
        "The amount of cash paid out in dividends",
        "The amount owed to suppliers at the year end"
      ],
      answer: [1, 3],
      wrong: { 0: "Asset values are not cash flows.", 2: "Margins are worked out from the statement of profit or loss.", 4: "Year-end balances owed are in the statement of financial position." },
      why: "The statement sets investing outflows beside operating and financing inflows, and shows dividends paid as a cash flow.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5b-10", o: "g5b", type: "mc", marks: 2, diff: 2,
      stem: "Selkirk Ltd acquired a building by issuing shares to the seller; no cash changed hands. How is this reported under IAS 7?",
      options: [
        "As an investing outflow and a financing inflow of the same amount",
        "As a financing inflow only",
        "As an investing outflow only",
        "Left out of the statement and disclosed elsewhere in the financial statements"
      ],
      answer: 3,
      wrong: { 0: "Grossing up would show cash flows that never happened.", 1: "No cash was received from the share issue.", 2: "No cash was paid for the building." },
      why: "IAS 7 excludes investing and financing transactions that use no cash; they are disclosed elsewhere so users still learn of them.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5b-11", o: "g5b", type: "mc", marks: 2, diff: 2,
      stem: "Lowther Ltd's cash and cash equivalents rose by $40,000 in the year. Which conclusion is justified by this figure alone?",
      options: [
        "The company is more profitable than last year",
        "Its operations generated at least $40,000",
        "None about performance: the source of the cash must be examined",
        "It has repaid some of its borrowings"
      ],
      answer: 2,
      wrong: { 0: "Cash is not profit; the rise could come from borrowing or selling assets.", 1: "Operating cash could be negative if the rise came from investing or financing.", 3: "Repaying borrowings would reduce cash, not explain a rise." },
      why: "A rise in cash can come from operations, asset sales or new finance. Only the three sections show which, and so what the rise means.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5b-12", o: "g5b", type: "match", marks: 2, diff: 1,
      stem: "Match each question to the statement that best answers it.",
      rows: [
        "How much cash did operations bring in this year?",
        "What did the company owe at the year end?",
        "What profit did the company earn this year?"
      ],
      cols: ["Statement of profit or loss", "Statement of financial position", "Statement of cash flows"],
      answer: [2, 1, 0],
      why: "Cash movements are in the statement of cash flows, balances at a date in the statement of financial position, and profit in the statement of profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5b-13", o: "g5b", type: "mc", marks: 2, diff: 2,
      stem: "Why does IAS 7 require cash flows to be split into operating, investing and financing activities?",
      options: [
        "To show users where cash came from and how it was used",
        "To work out the tax payable on each activity",
        "To show the profit earned by each activity",
        "To value the company's assets and liabilities"
      ],
      answer: 0,
      wrong: { 1: "Tax is not worked out from the statement of cash flows.", 2: "The statement shows cash, not profit, for each activity.", 3: "Valuation is not the purpose of the statement of cash flows." },
      why: "The split shows whether cash comes from trading, from selling assets or from owners and lenders, which helps users judge the company's cash health.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5b-14", o: "g5b", type: "mc", marks: 2, diff: 2,
      stem: "Rowan Pike, an analyst, compares Ashby Ltd and Brindle Ltd. Both report a profit of $200,000. Ashby's net cash from operating activities is $260,000; Brindle's is $90,000. Which conclusion is the most reasonable?",
      options: [
        "Brindle is more profitable than Ashby",
        "Ashby has borrowed more than Brindle",
        "Brindle will be unable to pay its debts next year",
        "Ashby turns more of its profit into cash than Brindle"
      ],
      answer: 3,
      wrong: { 0: "Their profits are equal.", 1: "Borrowing is a financing flow and is not part of operating cash.", 2: "One year's figures cannot show that Brindle will fail; its operating cash is still positive." },
      why: "With equal profits, the higher operating cash flow shows Ashby's profit is better backed by cash: its quality of profit is higher.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5b-15", o: "g5b", type: "mc", marks: 2, diff: 1,
      stem: "A statement of cash flows covers ________, while a statement of financial position shows the position at ________. Which words correctly complete this sentence?",
      options: [
        "a period of time; a single date",
        "a single date; a period of time",
        "a single date; a single date",
        "a period of time; a period of time"
      ],
      answer: 0,
      wrong: { 1: "Reversed: cash flows are measured over a period; financial position at a date.", 2: "Cash flows are measured over a period, not at a date.", 3: "The statement of financial position is a snapshot at one date." },
      why: "Like the statement of profit or loss, the statement of cash flows reports a period; the statement of financial position is at the reporting date.",
      rev: ['solve', 'fact']
    },
    // g5c: how transactions affect cash flow and where they go
    {
      id: "g5c-01", o: "g5c", type: "match", marks: 2, diff: 1,
      stem: "In which section of the statement of cash flows does each item appear?",
      rows: [
        "Cash paid to suppliers of goods",
        "Purchase of shares in another company",
        "Redemption of the company's loan notes",
        "Cash received from customers"
      ],
      cols: ["Operating", "Investing", "Financing"],
      answer: [0, 1, 2, 0],
      why: "Trading receipts and payments are operating; buying investments in other entities is investing; repaying the company's own borrowing is financing.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5c-02", o: "g5c", type: "mc", marks: 2, diff: 1,
      stem: "Dunmore Ltd made a 1 for 4 bonus issue of shares, funded from retained earnings. How does this appear in its statement of cash flows?",
      options: [
        "As a financing inflow",
        "It does not appear",
        "As an operating outflow",
        "As a financing outflow"
      ],
      answer: 1,
      wrong: { 0: "No cash is received for bonus shares.", 2: "A bonus issue is not a trading transaction and moves no cash.", 3: "Nothing is paid to shareholders; reserves move into share capital." },
      why: "A bonus issue transfers reserves into share capital. No cash changes hands, so it is not in the statement of cash flows.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5c-03", o: "g5c", type: "mc", marks: 2, diff: 1,
      stem: "Halsey Ltd revalued its land upwards by $60,000 in the year. What is the effect on its statement of cash flows?",
      options: [
        "An investing inflow of $60,000",
        "A financing inflow of $60,000",
        "An operating inflow of $60,000",
        "No effect"
      ],
      answer: 3,
      wrong: { 0: "The land was not sold; no cash was received.", 1: "No shares were issued and no loans raised.", 2: "A revaluation is not a trading receipt." },
      why: "A revaluation increases the land and the revaluation surplus; no cash moves, so it is left out (and removed in the purchases working).",
      rev: ['solve', 'fact']
    },
    {
      id: "g5c-04", o: "g5c", type: "mc", marks: 2, diff: 2,
      stem: "Moffat Ltd made a credit sale of $4,500 in March; the customer paid in the following year. How does the sale affect this year's statement of cash flows under the indirect method?",
      options: [
        "It is in profit, and the rise in receivables is deducted, so its net effect is nil",
        "It is shown as a cash receipt of $4,500 in operating activities",
        "It is added to profit as a non-cash item",
        "It is shown as an investing inflow when the customer pays"
      ],
      answer: 0,
      wrong: { 1: "No cash was received in the year.", 2: "The sale is already in profit; adding it again would double count.", 3: "Receipts from customers are operating, not investing." },
      why: "The sale raises profit by $4,500 and receivables by $4,500. Deducting the increase in receivables removes it, as no cash was received.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5c-05", o: "g5c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is most likely to be a cash equivalent under IAS 7?",
      options: [
        "Shares held in a listed company",
        "A one-year fixed-term bank deposit",
        "A deposit maturing two months after it was made",
        "Inventory of finished goods"
      ],
      answer: 2,
      wrong: { 0: "Share prices can change significantly, so the risk is not insignificant.", 1: "One year is too long; cash equivalents usually mature within three months of acquisition.", 3: "Inventory is not an investment readily convertible into a known amount of cash." },
      why: "Cash equivalents are short-term, highly liquid and subject to an insignificant risk of change in value; a short deposit maturing within three months qualifies.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5c-06", o: "g5c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are NOT part of cash and cash equivalents?",
      options: [
        "A bank overdraft repayable on demand, used in cash management",
        "Cash held in the office safe",
        "A bank loan repayable over five years",
        "A one-month bank deposit",
        "Trade receivables due within 30 days"
      ],
      answer: [2, 4],
      wrong: { 0: "An overdraft repayable on demand and used in cash management is included, as a negative.", 1: "Cash on hand is cash.", 3: "A one-month deposit is a cash equivalent." },
      why: "A long-term loan is financing, and receivables are amounts owed by customers, not investments held for cash management; neither is cash or a cash equivalent.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5c-07", o: "g5c", type: "match", marks: 2, diff: 2,
      stem: "What is the effect of each transaction on the company's cash in the year?",
      rows: [
        "Issuing shares for cash",
        "Charging depreciation",
        "Repaying a bank loan",
        "Receiving payment from a credit customer"
      ],
      cols: ["Increase", "Decrease", "No effect"],
      answer: [0, 2, 1, 0],
      why: "Shares issued and customer receipts bring cash in; a loan repayment sends it out. Depreciation is a book charge that moves no cash.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5c-08", o: "g5c", type: "mc", marks: 2, diff: 2,
      stem: "Pryor Ltd sold a machine with a carrying amount of $6,000 for $4,500 cash. How is the sale shown in its statement of cash flows, using the indirect method?",
      options: [
        "Investing inflow $6,000; loss of $1,500 deducted in operating",
        "Investing inflow $4,500; loss of $1,500 added back in operating",
        "Investing inflow $4,500; loss of $1,500 deducted in operating",
        "Operating inflow $4,500; no other adjustment"
      ],
      answer: 1,
      wrong: { 0: "The cash received was $4,500, not the carrying amount, and a loss is added back.", 2: "The loss was charged in profit but used no cash, so it is added back, not deducted.", 3: "Proceeds from selling a non-current asset are investing, and the loss in profit still needs adjusting." },
      why: "The $4,500 received is an investing inflow. The $1,500 loss reduced profit without using cash, so it is added back in operating activities.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5c-09", o: "g5c", type: "mc", marks: 2, diff: 2,
      stem: "Near its year end, Tavener Ltd bought equipment for $18,000 on credit; the supplier is paid next year. How does this appear in this year's statement of cash flows?",
      options: [
        "As an investing outflow of $18,000",
        "As an operating outflow of $18,000",
        "As a financing inflow of $18,000",
        "Not as a cash flow this year"
      ],
      answer: 3,
      wrong: { 0: "No cash was paid in the year; the outflow will appear when the supplier is paid.", 1: "Equipment is a non-current asset, and nothing was paid.", 2: "The supplier's credit is not a loan raised in cash." },
      why: "Buying an asset on credit uses no cash in the year. The working for purchases of non-current assets must exclude the unpaid amount.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5c-10", o: "g5c", type: "mc", marks: 2, diff: 2,
      stem: "Ellerby Ltd sold a van that had cost $15,000 and had accumulated depreciation of $10,000. It received $3,800 in cash. What is shown in investing activities?",
      options: ["Inflow $5,000", "Inflow $1,200", "Inflow $3,800", "Inflow $15,000"],
      answer: 2,
      wrong: { 0: "$5,000 is the carrying amount, not the cash received.", 1: "$1,200 is the loss on disposal, adjusted in operating activities.", 3: "$15,000 is the original cost." },
      why: "Investing activities show the cash actually received, $3,800. The loss of $5,000 - $3,800 = $1,200 is added back in operating activities.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5c-11", o: "g5c", type: "mc", marks: 2, diff: 2,
      stem: "Under IAS 7, in which section or sections may interest paid be shown?",
      options: [
        "Operating activities only",
        "Operating or financing activities",
        "Financing activities only",
        "Investing or financing activities"
      ],
      answer: 1,
      wrong: { 0: "IAS 7 also allows financing, as interest is a cost of obtaining finance.", 2: "IAS 7 also allows operating, as interest enters profit.", 3: "Interest paid is never an investing flow." },
      why: "IAS 7 allows interest paid in operating activities (it is in profit) or in financing (it is a cost of finance), applied consistently.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5c-12", o: "g5c", type: "mc", marks: 2, diff: 2,
      stem: "Under IAS 7, in which section or sections may dividends received from an investment be shown?",
      options: [
        "Operating or investing activities",
        "Financing activities only",
        "Investing activities only",
        "Operating or financing activities"
      ],
      answer: 0,
      wrong: { 1: "Dividends received are a return on investments, not on the company's own financing.", 2: "IAS 7 also allows operating, as the dividend is part of profit.", 3: "The financing choice applies to dividends paid, not received." },
      why: "IAS 7 allows dividends received in operating activities (they are in profit) or in investing (a return on investments).",
      rev: ['solve', 'fact']
    },
    {
      id: "g5c-13", o: "g5c", type: "mc", marks: 2, diff: 1,
      stem: "Where is income tax paid normally shown in a company's statement of cash flows?",
      options: [
        "Investing activities",
        "Financing activities",
        "Operating activities",
        "It is not shown, as it is an appropriation of profit"
      ],
      answer: 2,
      wrong: { 0: "Tax is not linked to buying or selling long-term assets, unless specifically identified with them.", 1: "Tax is not a flow with owners or lenders.", 3: "Tax paid is a real cash outflow and must be shown." },
      why: "IAS 7 classifies taxes paid as operating cash flows unless they can be specifically identified with investing or financing activities.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5c-14", o: "g5c", type: "mc", marks: 2, diff: 2,
      stem: "Hartwell Ltd has a bank overdraft that is repayable on demand and swings between overdrawn and in credit through the year. How is it treated in the statement of cash flows?",
      options: [
        "As a financing inflow when it increases",
        "As part of cash and cash equivalents",
        "As an operating outflow when it increases",
        "As an investing item"
      ],
      answer: 1,
      wrong: { 0: "An overdraft used in day-to-day cash management is not treated as borrowing under IAS 7.", 2: "Changes in the overdraft are not trading cash flows.", 3: "An overdraft is not an investment." },
      why: "An overdraft repayable on demand that forms part of cash management is included, as a negative, in cash and cash equivalents.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5c-15", o: "g5c", type: "match", marks: 2, diff: 3,
      stem: "Does each event appear as a cash flow in the company's statement of cash flows?",
      rows: [
        "Proceeds from an issue of shares for cash",
        "A transfer from the current account into a one-month deposit",
        "Conversion of loan notes into ordinary shares",
        "Wages paid to employees"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 1, 0],
      why: "A share issue and wages move cash. Moving money into a cash equivalent changes nothing in total cash and cash equivalents, and converting loan notes into shares uses no cash.",
      rev: ['solve', 'fact']
    },
    // g5d: operating cash flows by the indirect method
    {
      id: "g5d-01", o: "g5d", type: "num", marks: 2, diff: 2,
      stem: "The table gives extracts from Calderbank Ltd's financial statements for the year. What is its cash generated from operations? Give your answer to the nearest $.",
      table: { caption: "Calderbank Ltd", head: ["Item", "Start of year $", "End of year $"], rows: [["Profit before tax for the year", "", "84,000"], ["Depreciation charge for the year", "", "21,500"], ["Loss on disposal of equipment", "", "3,200"], ["Finance cost for the year", "", "4,000"], ["Inventory", "31,000", "36,400"], ["Trade receivables", "27,500", "24,100"], ["Trade payables", "18,900", "22,650"]] },
      answer: { value: 114450, dp: 0, unit: "$" },
      steps: [
        "Profit before tax $84,000 + depreciation $21,500 + loss on disposal $3,200 + finance cost $4,000 = $112,700.",
        "Inventory rose by $36,400 - $31,000 = $5,400: deduct, giving $107,300.",
        "Receivables fell by $27,500 - $24,100 = $3,400: add, giving $110,700.",
        "Payables rose by $22,650 - $18,900 = $3,750: add, giving $114,450."
      ],
      why: "The indirect method adds back non-cash charges and the finance cost to profit before tax, deducts increases in inventory and receivables and adds the increase in payables.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5d-02", o: "g5d", type: "mc", marks: 2, diff: 2,
      stem: "The table gives extracts from Wexcombe Ltd's financial statements. There is no finance cost. What is its cash generated from operations?",
      table: { caption: "Wexcombe Ltd", head: ["Item", "Start of year $", "End of year $"], rows: [["Profit before tax for the year", "", "52,000"], ["Depreciation charge for the year", "", "9,800"], ["Gain on disposal of a vehicle", "", "1,500"], ["Inventory", "12,300", "16,500"], ["Trade receivables", "15,100", "17,800"], ["Trade payables", "9,400", "7,500"]] },
      options: ["$54,500", "$69,100", "$51,500", "$41,700"],
      answer: 2,
      wrong: { 0: "This adds the gain on disposal instead of deducting it.", 1: "This reverses every working capital adjustment: increases in inventory and receivables are deducted, and a fall in payables is deducted.", 3: "This leaves out the depreciation add-back." },
      why: "$52,000 + $9,800 - $1,500 - $4,200 (inventory up) - $2,700 (receivables up) - $1,900 (payables down) = $51,500.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5d-03", o: "g5d", type: "mc", marks: 2, diff: 1,
      stem: "Under the indirect method, why is a decrease in trade payables deducted from profit?",
      options: [
        "Suppliers were paid more than the costs charged in the year",
        "Fewer goods were bought on credit, so profit fell",
        "Payables are a non-cash expense",
        "The decrease is a financing outflow"
      ],
      answer: 0,
      wrong: { 1: "The adjustment is about cash paid, not the level of purchases or profit.", 2: "Payables are a liability, not an expense.", 3: "Trade payables relate to operating activities, not financing." },
      why: "If payables fell, the company paid off more than it charged as costs, so cash paid exceeds the costs in profit: the decrease is deducted.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5d-04", o: "g5d", type: "match", marks: 2, diff: 1,
      stem: "Under the indirect method, is each item added to or deducted from profit before tax?",
      rows: [
        "Depreciation charge for the year",
        "Gain on disposal of a machine",
        "Increase in inventory",
        "Decrease in trade receivables"
      ],
      cols: ["Added", "Deducted"],
      answer: [0, 1, 1, 0],
      why: "Depreciation is a non-cash charge (add); a gain is non-cash income (deduct). More inventory ties up cash (deduct); fewer receivables means cash collected (add).",
      rev: ['solve', 'fact']
    },
    {
      id: "g5d-05", o: "g5d", type: "num", marks: 2, diff: 3,
      stem: "The table gives extracts from Strathmore Ltd's financial statements. Interest paid in the year equalled the finance cost and is classified as an operating cash flow; there is no interest payable at either date. What is its net cash from operating activities? Give your answer to the nearest $.",
      table: { caption: "Strathmore Ltd", head: ["Item", "Start of year $", "End of year $"], rows: [["Profit before tax for the year", "", "61,000"], ["Finance cost for the year", "", "3,500"], ["Depreciation charge for the year", "", "14,200"], ["Income tax charge for the year", "", "13,400"], ["Inventory", "24,600", "22,000"], ["Trade receivables", "19,800", "25,100"], ["Trade payables", "13,400", "15,100"], ["Income tax liability", "11,800", "12,900"]] },
      answer: { value: 61900, dp: 0, unit: "$" },
      steps: [
        "Profit before tax $61,000 + finance cost $3,500 + depreciation $14,200 = $78,700.",
        "Inventory fell by $2,600: add, $81,300. Receivables rose by $5,300: deduct, $76,000. Payables rose by $1,700: add, $77,700 (cash generated from operations).",
        "Interest paid: $3,500.",
        "Tax paid: $11,800 + $13,400 - $12,900 = $12,300.",
        "Net cash from operating activities: $77,700 - $3,500 - $12,300 = $61,900."
      ],
      why: "Cash generated from operations less interest paid and income tax paid gives net cash from operating activities.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5d-06", o: "g5d", type: "mc", marks: 2, diff: 2,
      stem: "The table shows extracts for Penhallow Ltd. How much income tax did it pay in the year?",
      table: { caption: "Penhallow Ltd", head: ["Item", "$"], rows: [["Income tax liability at the start of the year", "8,400"], ["Income tax charge in profit or loss", "10,600"], ["Income tax liability at the end of the year", "9,100"]] },
      options: ["$10,600", "$9,900", "$11,300", "$8,400"],
      answer: 1,
      wrong: { 0: "This takes the charge as paid, ignoring the change in the liability.", 2: "This reverses the liability movement: the liability rose, so less than the charge was paid.", 3: "This assumes only last year's liability was paid, ignoring this year's charge and closing liability." },
      why: "Tax paid = opening liability + charge - closing liability = $8,400 + $10,600 - $9,100 = $9,900.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5d-07", o: "g5d", type: "num", marks: 2, diff: 2,
      stem: "The table shows extracts for Glenrothes Ltd. How much interest did it pay in the year? Give your answer to the nearest $.",
      table: { caption: "Glenrothes Ltd", head: ["Item", "$"], rows: [["Interest payable at the start of the year", "1,250"], ["Finance cost (interest) in profit or loss", "4,600"], ["Interest payable at the end of the year", "900"]] },
      answer: { value: 4950, dp: 0, unit: "$" },
      steps: [
        "Interest paid = opening payable + charge - closing payable.",
        "$1,250 + $4,600 = $5,850.",
        "$5,850 - $900 = $4,950."
      ],
      why: "The interest payable fell, so more was paid than the charge for the year: the opening amount owed was cleared as well.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5d-08", o: "g5d", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are added to profit before tax under the indirect method?",
      options: [
        "An increase in trade receivables",
        "Depreciation for the year",
        "A gain on disposal of equipment",
        "A loss on disposal of a vehicle",
        "A decrease in trade payables"
      ],
      answer: [1, 3],
      wrong: { 0: "An increase in receivables is cash not yet collected: deduct it.", 2: "A gain is non-cash income in profit: deduct it.", 4: "A fall in payables means extra cash was paid out: deduct it." },
      why: "Depreciation and a loss on disposal reduced profit without using cash in the year, so both are added back.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5d-09", o: "g5d", type: "mc", marks: 2, diff: 1,
      stem: "Under the indirect method, an increase in trade payables is ________ profit, because ________. Which words correctly complete this sentence?",
      options: [
        "deducted from; more cash was paid to suppliers",
        "added to; more cash was paid to suppliers",
        "deducted from; costs were charged but not yet paid",
        "added to; costs were charged but not yet paid"
      ],
      answer: 3,
      wrong: { 0: "Rising payables mean less, not more, was paid, so the increase is added.", 1: "The direction is right but the reason is wrong: less cash was paid than charged.", 2: "The reason is right, but costs not yet paid kept cash in the business, so the increase is added." },
      why: "More payables means some costs in profit were not yet paid in cash. Adding the increase removes them from the cash figure.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5d-10", o: "g5d", type: "mc", marks: 2, diff: 1,
      stem: "Why is depreciation added back to profit under the indirect method?",
      options: [
        "It is a cash inflow from using the assets",
        "It reduced profit but involved no cash outflow in the year",
        "It is a financing activity",
        "It is the cash set aside to replace the assets"
      ],
      answer: 1,
      wrong: { 0: "Depreciation brings in no cash.", 2: "Depreciation is not a flow with owners or lenders.", 3: "Depreciation does not set any cash aside." },
      why: "Depreciation spreads an asset's cost as an expense; the cash left when the asset was bought, shown in investing activities then.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5d-11", o: "g5d", type: "num", marks: 2, diff: 3,
      stem: "Ravensworth Ltd's cash generated from operations was $46,800. It had no finance cost and no disposals. The table gives the adjustments made. What was its profit before tax? Give your answer to the nearest $.",
      table: { caption: "Ravensworth Ltd", head: ["Item", "$"], rows: [["Depreciation charge for the year", "7,500"], ["Increase in inventory", "3,100"], ["Decrease in trade receivables", "2,200"], ["Increase in trade payables", "900"]] },
      answer: { value: 39300, dp: 0, unit: "$" },
      steps: [
        "Cash generated = profit + depreciation - inventory increase + receivables decrease + payables increase.",
        "Net adjustments: $7,500 - $3,100 + $2,200 + $900 = $7,500.",
        "Profit before tax = $46,800 - $7,500 = $39,300."
      ],
      why: "Working the indirect method backwards: remove each adjustment from cash generated from operations to find the profit it started from.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5d-12", o: "g5d", type: "mc", marks: 2, diff: 2,
      stem: "Which statement about the indirect method of preparing operating cash flows is correct?",
      options: [
        "It lists cash received from customers and paid to suppliers",
        "It gives a different net cash from operating activities from the direct method",
        "It adjusts profit before tax for non-cash items and working capital changes",
        "It includes the proceeds from selling non-current assets"
      ],
      answer: 2,
      wrong: { 0: "Listing receipts and payments is the direct method.", 1: "Both methods give the same net cash from operating activities.", 3: "Disposal proceeds go in investing activities; only the gain or loss is adjusted in operating." },
      why: "The indirect method reconciles profit before tax to operating cash by removing non-cash items and adjusting for inventory, receivables and payables.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5d-13", o: "g5d", type: "mc", marks: 2, diff: 2,
      stem: "The table shows Harrowgate Ltd's working capital balances. What is the total adjustment to profit for the change in working capital under the indirect method?",
      table: { caption: "Harrowgate Ltd", head: ["Item", "Start of year $", "End of year $"], rows: [["Inventory", "22,000", "19,500"], ["Trade receivables", "30,400", "35,100"], ["Trade payables", "17,600", "16,300"]] },
      options: ["Deduct $3,500", "Add $3,500", "Deduct $8,500", "Deduct $900"],
      answer: 0,
      wrong: { 1: "The total has the right size but the wrong direction: the net effect uses cash.", 2: "This deducts every movement; the fall in inventory released cash and is added.", 3: "This adds the fall in payables; paying suppliers down uses cash, so it is deducted." },
      why: "Inventory fell $2,500 (add); receivables rose $4,700 (deduct); payables fell $1,300 (deduct). Net: $2,500 - $4,700 - $1,300 = -$3,500, a deduction.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5d-14", o: "g5d", type: "num", marks: 2, diff: 3,
      stem: "The table gives extracts from Ottery Ltd's financial statements. What is its cash generated from operations? Give your answer to the nearest $.",
      table: { caption: "Ottery Ltd", head: ["Item", "Start of year $", "End of year $"], rows: [["Profit before tax for the year", "", "95,000"], ["Depreciation charge for the year", "", "18,000"], ["Loss on disposal of plant", "", "2,400"], ["Finance cost for the year", "", "2,000"], ["Inventory", "40,200", "43,900"], ["Trade receivables", "36,700", "33,800"], ["Trade payables", "25,300", "21,900"]] },
      answer: { value: 113200, dp: 0, unit: "$" },
      steps: [
        "$95,000 + $18,000 + $2,400 + $2,000 = $117,400.",
        "Inventory rose by $3,700: deduct, $113,700.",
        "Receivables fell by $2,900: add, $116,600.",
        "Payables fell by $3,400: deduct, $113,200."
      ],
      why: "Add back depreciation, the loss and the finance cost; deduct the rise in inventory and the fall in payables; add the fall in receivables.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5d-15", o: "g5d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the indirect method true or false?",
      rows: [
        "An increase in inventory is deducted from profit.",
        "A gain on disposal of a non-current asset is added to profit.",
        "When interest paid is classified as an operating cash flow, it is deducted after cash generated from operations.",
        "The income tax charge in profit or loss is always the tax paid."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "More inventory ties up cash, and tax paid and interest paid classified as operating come after cash generated from operations (IAS 7 also allows interest paid in financing). A gain is deducted, and tax paid is the charge adjusted for the opening and closing liabilities.",
      rev: ['solve', 'fact']
    },
    // g5e: operating cash flows by the direct method
    {
      id: "g5e-01", o: "g5e", type: "num", marks: 2, diff: 1,
      stem: "The table shows extracts for Lindale Ltd, whose sales are all on credit. How much cash did it receive from customers in the year? Give your answer to the nearest $.",
      table: { caption: "Lindale Ltd", head: ["Item", "$"], rows: [["Sales for the year", "240,000"], ["Trade receivables at the start of the year", "31,500"], ["Trade receivables at the end of the year", "28,700"]] },
      answer: { value: 242800, dp: 0, unit: "$" },
      steps: [
        "Cash received = opening receivables + credit sales - closing receivables.",
        "$31,500 + $240,000 = $271,500.",
        "$271,500 - $28,700 = $242,800."
      ],
      why: "Receivables fell, so customers paid more than this year's sales: they also cleared part of the opening balance.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5e-02", o: "g5e", type: "mc", marks: 2, diff: 3,
      stem: "The table shows extracts for Bramcote Ltd. All purchases are on credit, and cost of sales consists only of goods bought for resale. How much cash did it pay to suppliers in the year?",
      table: { caption: "Bramcote Ltd", head: ["Item", "Start of year $", "End of year $"], rows: [["Cost of sales for the year", "", "154,000"], ["Inventory", "12,000", "16,000"], ["Trade payables", "19,400", "22,100"]] },
      options: ["$160,700", "$151,300", "$147,300", "$155,300"],
      answer: 3,
      wrong: { 0: "This reverses the payables movement: payables rose, so less than purchases was paid.", 1: "This uses cost of sales as purchases, leaving out the rise in inventory.", 2: "This reverses the inventory movement: more inventory means more was bought." },
      why: "Purchases = $154,000 + $16,000 - $12,000 = $158,000. Paid = $19,400 + $158,000 - $22,100 = $155,300.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5e-03", o: "g5e", type: "num", marks: 2, diff: 1,
      stem: "The table shows extracts for Sandridge Ltd. How much cash did it pay to employees in the year? Give your answer to the nearest $.",
      table: { caption: "Sandridge Ltd", head: ["Item", "$"], rows: [["Wages and salaries expense for the year", "64,000"], ["Accrued wages at the start of the year", "2,300"], ["Accrued wages at the end of the year", "1,800"]] },
      answer: { value: 64500, dp: 0, unit: "$" },
      steps: [
        "Cash paid = opening accrual + expense - closing accrual.",
        "$2,300 + $64,000 = $66,300.",
        "$66,300 - $1,800 = $64,500."
      ],
      why: "The accrual fell, so the company paid this year's wages and part of the amount owed at the start.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5e-04", o: "g5e", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following lines appear in the operating activities section under the direct method?",
      options: [
        "Depreciation charge",
        "Cash receipts from customers",
        "Increase in inventory",
        "Cash paid to suppliers and employees",
        "Gain on disposal of equipment"
      ],
      answer: [1, 3],
      wrong: { 0: "Depreciation is an adjustment in the indirect method; it is not a cash flow.", 2: "Working capital movements are adjustments in the indirect method.", 4: "A gain is a non-cash item adjusted only under the indirect method." },
      why: "The direct method shows gross cash receipts and payments, such as cash from customers and cash paid to suppliers and employees.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5e-05", o: "g5e", type: "num", marks: 2, diff: 2,
      stem: "The table shows extracts for Moorcroft Ltd. How much cash did it receive from customers in the year, including cash sales? Give your answer to the nearest $.",
      table: { caption: "Moorcroft Ltd", head: ["Item", "$"], rows: [["Credit sales for the year", "180,000"], ["Cash sales for the year", "25,000"], ["Trade receivables at the start of the year", "22,600"], ["Trade receivables at the end of the year", "26,400"]] },
      answer: { value: 201200, dp: 0, unit: "$" },
      steps: [
        "From credit customers: $22,600 + $180,000 - $26,400 = $176,200.",
        "Cash sales are received at once: $25,000.",
        "Total: $176,200 + $25,000 = $201,200."
      ],
      why: "Only credit sales pass through receivables; cash sales are added in full.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5e-06", o: "g5e", type: "mc", marks: 2, diff: 1,
      stem: "Kilbride Ltd prepares its operating cash flows by the direct method; Ashgrove Ltd, with identical transactions, uses the indirect method. How do their figures for net cash from operating activities compare?",
      options: [
        "Kilbride's is higher, as it leaves out depreciation",
        "Ashgrove's is higher, as it adds back depreciation",
        "They are the same",
        "They differ by the change in working capital"
      ],
      answer: 2,
      wrong: { 0: "Depreciation is not a cash flow under either method, so it does not change the total.", 1: "Adding back depreciation only undoes its deduction in profit.", 3: "The indirect method adjusts for working capital; the direct method already uses actual cash." },
      why: "The two methods present operating cash flows differently but measure the same cash, so net cash from operating activities is the same.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5e-07", o: "g5e", type: "num", marks: 2, diff: 3,
      stem: "The table shows extracts for Thornbury Ltd. The expense figure excludes depreciation and wages. How much cash did it pay for these other operating expenses in the year? Give your answer to the nearest $.",
      table: { caption: "Thornbury Ltd", head: ["Item", "Start of year $", "End of year $"], rows: [["Other operating expenses for the year", "", "38,500"], ["Prepayments", "1,200", "1,900"], ["Accruals", "2,100", "1,600"]] },
      answer: { value: 39700, dp: 0, unit: "$" },
      steps: [
        "Prepayments rose by $700: extra cash was paid in advance, so add $700.",
        "Accruals fell by $500: extra cash cleared amounts owed, so add $500.",
        "Cash paid: $38,500 + $700 + $500 = $39,700."
      ],
      why: "Cash paid = expense + closing prepayments - opening prepayments + opening accruals - closing accruals.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5e-08", o: "g5e", type: "mc", marks: 2, diff: 3,
      stem: "The table shows extracts for Penrose Ltd, whose sales are all on credit. During the year it wrote off irrecoverable debts against receivables. How much cash did it receive from customers?",
      table: { caption: "Penrose Ltd", head: ["Item", "$"], rows: [["Sales for the year", "96,000"], ["Trade receivables at the start of the year", "14,000"], ["Irrecoverable debts written off in the year", "1,100"], ["Trade receivables at the end of the year", "15,500"]] },
      options: ["$94,500", "$93,400", "$96,400", "$96,000"],
      answer: 1,
      wrong: { 0: "This treats the debts written off as if they were collected.", 2: "This reverses the receivables movement: receivables rose, so less than sales was collected.", 3: "This takes sales as cash, ignoring the receivables and the write-off." },
      why: "Received = $14,000 + $96,000 - $1,100 - $15,500 = $93,400. Debts written off leave receivables without any cash coming in.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5e-09", o: "g5e", type: "match", marks: 2, diff: 1,
      stem: "Is each line found in the direct method or the indirect method of presenting operating cash flows?",
      rows: [
        "Cash paid to employees",
        "Depreciation added back",
        "Increase in trade receivables deducted",
        "Cash receipts from customers"
      ],
      cols: ["Direct method", "Indirect method"],
      answer: [0, 1, 1, 0],
      why: "The direct method lists gross receipts and payments. The indirect method starts from profit and adjusts for non-cash items and working capital.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5e-10", o: "g5e", type: "num", marks: 2, diff: 1,
      stem: "The table shows the operating figures for Dunholme Ltd, prepared by the direct method. What is its cash generated from operations? Give your answer to the nearest $.",
      table: { caption: "Dunholme Ltd", head: ["Item", "$"], rows: [["Cash receipts from customers", "412,000"], ["Cash paid to suppliers", "236,500"], ["Cash paid to employees", "98,200"], ["Cash paid for other operating expenses", "31,700"], ["Depreciation charge for the year", "12,000"]] },
      answer: { value: 45600, dp: 0, unit: "$" },
      steps: [
        "Depreciation is not a cash flow, so it is left out.",
        "Payments: $236,500 + $98,200 + $31,700 = $366,400.",
        "Cash generated from operations: $412,000 - $366,400 = $45,600."
      ],
      why: "Under the direct method, cash generated from operations is receipts from customers less cash paid to suppliers, employees and for other expenses.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5e-11", o: "g5e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is an advantage of the direct method over the indirect method?",
      options: [
        "It needs no information about receivables or payables",
        "It shows the actual operating receipts and payments, which helps users estimate future cash flows",
        "It explains the difference between profit and operating cash",
        "It gives a higher figure for net cash from operating activities"
      ],
      answer: 1,
      wrong: { 0: "The receipts and payments workings need the opening and closing receivables and payables.", 2: "Reconciling profit to operating cash is what the indirect method does.", 3: "Both methods give the same figure." },
      why: "Showing gross receipts and payments gives users information the indirect method does not, which is why IAS 7 encourages the direct method.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5e-12", o: "g5e", type: "num", marks: 2, diff: 3,
      stem: "The table shows extracts for Fairlie Ltd. All purchases are on credit, and cost of sales consists only of goods bought for resale. How much cash did it pay to suppliers in the year? Give your answer to the nearest $.",
      table: { caption: "Fairlie Ltd", head: ["Item", "Start of year $", "End of year $"], rows: [["Cost of sales for the year", "", "210,000"], ["Inventory", "26,000", "21,500"], ["Trade payables", "30,800", "34,300"]] },
      answer: { value: 202000, dp: 0, unit: "$" },
      steps: [
        "Purchases = cost of sales + closing inventory - opening inventory = $210,000 + $21,500 - $26,000 = $205,500.",
        "Cash paid = opening payables + purchases - closing payables.",
        "$30,800 + $205,500 - $34,300 = $202,000."
      ],
      why: "Inventory fell, so less was bought than sold; payables rose, so less was paid than bought. Both make cash paid lower than cost of sales.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5e-13", o: "g5e", type: "mc", marks: 2, diff: 1,
      stem: "Consider these two statements. 1: The direct method shows the depreciation charge for the year. 2: IAS 7 allows a company to present operating cash flows by either the direct or the indirect method. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false: the direct method lists cash flows only.", 2: "Statement 1 is false: depreciation is not a cash flow.", 3: "Statement 2 is true: both methods are allowed, the direct one encouraged." },
      why: "IAS 7 permits both methods. The direct method shows gross receipts and payments, so depreciation never appears in it.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5e-14", o: "g5e", type: "mc", marks: 2, diff: 2,
      stem: "A credit sale of $3,000 was made in the last week of the year, and the customer paid after the year end. How does it affect this year's cash receipts from customers under the direct method?",
      options: [
        "They include $3,000",
        "They include the profit on the sale only",
        "They include $3,000 less the cost of the goods",
        "They are not affected"
      ],
      answer: 3,
      wrong: { 0: "No cash was received this year; the $3,000 sits in closing receivables.", 1: "Receipts are cash collected, not profit.", 2: "The direct method shows gross receipts, never a profit figure." },
      why: "Cash receipts count money collected in the year. The sale raises closing receivables, which the working deducts, so it adds nothing to receipts.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5e-15", o: "g5e", type: "num", marks: 2, diff: 2,
      stem: "The table shows extracts for Glenmoor Ltd, whose wages are charged partly to cost of sales and partly to administrative expenses. How much cash did it pay to employees in the year? Give your answer to the nearest $.",
      table: { caption: "Glenmoor Ltd", head: ["Item", "$"], rows: [["Wages in cost of sales", "42,000"], ["Wages in administrative expenses", "27,500"], ["Accrued wages at the start of the year", "1,900"], ["Accrued wages at the end of the year", "2,600"]] },
      answer: { value: 68800, dp: 0, unit: "$" },
      steps: [
        "Total wages expense: $42,000 + $27,500 = $69,500.",
        "Cash paid = opening accrual + expense - closing accrual.",
        "$1,900 + $69,500 - $2,600 = $68,800."
      ],
      why: "All wages paid are cash paid to employees, wherever they are charged. The accrual rose, so less than the expense was paid.",
      rev: ['solve', 'fact']
    },
    // g5f: investing and financing cash flows
    {
      id: "g5f-01", o: "g5f", type: "num", marks: 2, diff: 2,
      stem: "The table gives extracts for Aldwick Ltd. There were no revaluations. How much cash did it spend on property, plant and equipment in the year? Give your answer to the nearest $.",
      table: { caption: "Aldwick Ltd", head: ["Item", "Start of year $", "End of year $"], rows: [["Property, plant and equipment (carrying amount)", "220,000", "264,500"], ["Depreciation charge for the year", "", "31,000"], ["Carrying amount of equipment sold in the year", "", "14,000"]] },
      answer: { value: 89500, dp: 0, unit: "$" },
      steps: [
        "Opening $220,000 - depreciation $31,000 - disposals $14,000 + purchases = closing $264,500.",
        "Purchases = $264,500 - $220,000 + $31,000 + $14,000.",
        "Purchases = $89,500."
      ],
      why: "The carrying amount fell by depreciation and disposals and rose by purchases; the missing figure is the cash spent (all purchases being paid in cash).",
      rev: ['solve', 'fact']
    },
    {
      id: "g5f-02", o: "g5f", type: "mc", marks: 2, diff: 1,
      stem: "Cresswell Ltd sold a machine with a carrying amount of $8,600 and recorded a loss on disposal of $1,900. What is shown as proceeds in investing activities?",
      options: ["$10,500", "$8,600", "$1,900", "$6,700"],
      answer: 3,
      wrong: { 0: "This adds the loss; a loss means proceeds were below the carrying amount.", 1: "This is the carrying amount, not the cash received.", 2: "This is the loss, which is added back in operating activities." },
      why: "Proceeds = carrying amount - loss = $8,600 - $1,900 = $6,700.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5f-03", o: "g5f", type: "num", marks: 2, diff: 3,
      stem: "The table gives extracts for Burnside Ltd. During the year it revalued its land upwards, and the whole revaluation surplus arose in the year. There were no disposals. How much did it pay for new property, plant and equipment? Give your answer to the nearest $.",
      table: { caption: "Burnside Ltd", head: ["Item", "Start of year $", "End of year $"], rows: [["Property, plant and equipment (carrying amount)", "410,000", "486,000"], ["Revaluation surplus", "0", "40,000"], ["Depreciation charge for the year", "", "37,500"]] },
      answer: { value: 73500, dp: 0, unit: "$" },
      steps: [
        "Opening $410,000 + revaluation $40,000 - depreciation $37,500 + purchases = closing $486,000.",
        "Purchases = $486,000 - $410,000 - $40,000 + $37,500.",
        "Purchases = $73,500."
      ],
      why: "The revaluation raised the carrying amount without any cash, so it is removed; depreciation reduced it, so it is added back.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5f-04", o: "g5f", type: "mc", marks: 2, diff: 1,
      stem: "The table shows extracts for Inchmore Ltd, which issued shares for cash in the year. How much cash did the issue raise?",
      table: { caption: "Inchmore Ltd", head: ["Item", "Start of year $", "End of year $"], rows: [["Share capital", "100,000", "150,000"], ["Share premium", "20,000", "45,000"]] },
      options: ["$50,000", "$75,000", "$25,000", "$195,000"],
      answer: 1,
      wrong: { 0: "This counts only the share capital and leaves out the premium.", 2: "This counts only the premium.", 3: "This is the closing total, not the increase." },
      why: "Cash raised = increase in share capital $50,000 + increase in share premium $25,000 = $75,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5f-05", o: "g5f", type: "mc", marks: 2, diff: 3,
      stem: "The table shows extracts for Tannoch Ltd. During the year it made a bonus issue of $20,000 from share premium, and later issued shares for cash. How much cash did the share issue raise?",
      table: { caption: "Tannoch Ltd", head: ["Item", "Start of year $", "End of year $"], rows: [["Share capital", "200,000", "260,000"], ["Share premium", "50,000", "58,000"]] },
      options: ["$48,000", "$60,000", "$68,000", "$88,000"],
      answer: 2,
      wrong: { 0: "The bonus issue moved $20,000 within equity; it nets out of the total, so deducting it again understates the cash.", 1: "This counts only the share capital increase, and ignores the bonus element and the premium.", 3: "This adds the bonus issue, which raised no cash." },
      why: "Share capital rose $60,000, of which $20,000 was bonus: $40,000 from cash. Premium: $50,000 - $20,000 + X = $58,000, so X = $28,000. Cash = $68,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5f-06", o: "g5f", type: "num", marks: 2, diff: 2,
      stem: "The table shows extracts for Marlowe Ltd. Retained earnings changed only through the profit for the year and dividends paid. How much did it pay in dividends? Give your answer to the nearest $.",
      table: { caption: "Marlowe Ltd", head: ["Item", "$"], rows: [["Retained earnings at the start of the year", "84,000"], ["Profit for the year", "41,000"], ["Retained earnings at the end of the year", "97,500"]] },
      answer: { value: 27500, dp: 0, unit: "$" },
      steps: [
        "Opening $84,000 + profit $41,000 = $125,000.",
        "Dividends = $125,000 - closing $97,500.",
        "Dividends paid = $27,500."
      ],
      why: "Retained earnings rise by profit and fall by dividends, so dividends are the part of opening plus profit not left at the end.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5f-07", o: "g5f", type: "match", marks: 2, diff: 1,
      stem: "Is each cash flow an investing or a financing activity?",
      rows: [
        "Repayment of a bank loan",
        "Purchase of land for a new factory",
        "Proceeds from the sale of old equipment",
        "Proceeds from an issue of shares"
      ],
      cols: ["Investing", "Financing"],
      answer: [1, 0, 0, 1],
      why: "Buying and selling long-term assets is investing. Raising and repaying the company's own capital and borrowings is financing.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5f-08", o: "g5f", type: "num", marks: 2, diff: 2,
      stem: "The table shows extracts for Kelso Ltd. During the year it took out a new loan of $20,000 and repaid part of its existing loans. How much did it repay? Give your answer to the nearest $.",
      table: { caption: "Kelso Ltd", head: ["Item", "$"], rows: [["Loans at the start of the year", "60,000"], ["New loan raised in the year", "20,000"], ["Loans at the end of the year", "45,000"]] },
      answer: { value: 35000, dp: 0, unit: "$" },
      steps: [
        "Opening $60,000 + raised $20,000 - repaid = closing $45,000.",
        "Repaid = $60,000 + $20,000 - $45,000.",
        "Repaid = $35,000."
      ],
      why: "Both the new loan ($20,000 inflow) and the repayment ($35,000 outflow) are shown in financing activities; the net movement alone would hide them.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5f-09", o: "g5f", type: "mc", marks: 2, diff: 2,
      stem: "The table lists some of Hawick Ltd's cash flows for the year. What is its net cash flow from investing activities?",
      table: { caption: "Hawick Ltd: cash flows for the year", head: ["Item", "$"], rows: [["Purchase of property, plant and equipment", "52,000"], ["Proceeds from sale of equipment", "7,300"], ["Purchase of shares in another company", "4,500"], ["Proceeds from issue of own shares", "30,000"]] },
      options: ["$49,200 outflow", "$63,800 outflow", "$19,200 outflow", "$49,200 inflow"],
      answer: 0,
      wrong: { 1: "This treats the sale proceeds as an outflow.", 2: "This includes the issue of the company's own shares, a financing flow.", 3: "The amounts are right but the direction is wrong: more was spent than received." },
      why: "-$52,000 + $7,300 - $4,500 = -$49,200. The issue of the company's own shares is financing.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5f-10", o: "g5f", type: "num", marks: 2, diff: 3,
      stem: "The table gives extracts for Lochend Ltd. It sold one machine in the year, making a gain on disposal of $1,600, and paid cash for all additions. How much cash did it receive for the machine? Give your answer to the nearest $.",
      table: { caption: "Lochend Ltd", head: ["Item", "Start of year $", "End of year $"], rows: [["Property, plant and equipment (carrying amount)", "150,000", "162,000"], ["Additions in the year", "", "45,000"], ["Depreciation charge for the year", "", "24,000"]] },
      answer: { value: 10600, dp: 0, unit: "$" },
      steps: [
        "Opening $150,000 + additions $45,000 - depreciation $24,000 - disposal = closing $162,000.",
        "Carrying amount of the disposal = $150,000 + $45,000 - $24,000 - $162,000 = $9,000.",
        "Proceeds = carrying amount + gain = $9,000 + $1,600 = $10,600."
      ],
      why: "The missing carrying amount comes from the movement in property, plant and equipment; a gain means the cash received exceeded it.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5f-11", o: "g5f", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a financing cash flow?",
      options: [
        "Proceeds from an issue of loan notes",
        "Repayment of a bank loan",
        "Proceeds from the sale of a warehouse",
        "Proceeds from an issue of ordinary shares"
      ],
      answer: 2,
      wrong: { 0: "Issuing loan notes raises borrowing: financing.", 1: "Repaying borrowing is financing.", 3: "Issuing shares raises equity: financing." },
      why: "Selling a non-current asset such as a warehouse is an investing activity.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5f-12", o: "g5f", type: "mc", marks: 2, diff: 2,
      stem: "The table shows extracts for Ferrybank Ltd. Retained earnings changed only through the profit for the year and dividends paid. How much did it pay in dividends?",
      table: { caption: "Ferrybank Ltd", head: ["Item", "$"], rows: [["Retained earnings at the start of the year", "120,000"], ["Profit for the year", "52,000"], ["Retained earnings at the end of the year", "138,000"]] },
      options: ["$18,000", "$52,000", "$70,000", "$34,000"],
      answer: 3,
      wrong: { 0: "This is the increase in retained earnings, not the dividend.", 1: "This is the profit for the year, not the part paid out.", 2: "This adds the increase in retained earnings to profit instead of deducting it." },
      why: "Dividends = opening + profit - closing = $120,000 + $52,000 - $138,000 = $34,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5f-13", o: "g5f", type: "num", marks: 2, diff: 2,
      stem: "The table shows Rosemount Ltd's property, plant and equipment at cost. It sold equipment that had cost $28,000 and paid cash for all additions. How much did it spend on additions? Give your answer to the nearest $.",
      table: { caption: "Rosemount Ltd", head: ["Item", "Start of year $", "End of year $"], rows: [["Property, plant and equipment at cost", "380,000", "445,000"], ["Accumulated depreciation", "142,000", "171,000"]] },
      answer: { value: 93000, dp: 0, unit: "$" },
      steps: [
        "At cost: opening $380,000 + additions - cost of disposals $28,000 = closing $445,000.",
        "Additions = $445,000 - $380,000 + $28,000.",
        "Additions = $93,000. Accumulated depreciation is not needed at cost."
      ],
      why: "Working at cost, additions are the closing cost less opening cost, plus the cost of assets disposed of.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5f-14", o: "g5f", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are investing activities in a company's statement of cash flows?",
      options: [
        "Cash paid to buy a delivery van",
        "Cash received from issuing new shares",
        "Cash received from selling shares held in another company",
        "Cash paid to repay a bank loan",
        "Cash paid to suppliers of inventory"
      ],
      answer: [0, 2],
      wrong: { 1: "Issuing the company's own shares is financing.", 3: "Repaying the company's borrowing is financing.", 4: "Paying suppliers of inventory is operating." },
      why: "Investing activities buy and sell long-term assets and investments in other entities, such as a van or shares in another company.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5f-15", o: "g5f", type: "num", marks: 2, diff: 3,
      stem: "The table gives extracts for Corrie Ltd. There was no bonus issue and no new loan in the year, and dividends paid were $12,500, classified as a financing cash flow. What is its net cash inflow from financing activities? Give your answer to the nearest $.",
      table: { caption: "Corrie Ltd", head: ["Item", "Start of year $", "End of year $"], rows: [["Share capital", "100,000", "120,000"], ["Share premium", "10,000", "30,000"], ["Loans", "50,000", "35,000"]] },
      answer: { value: 12500, dp: 0, unit: "$" },
      steps: [
        "Shares issued: $20,000 + $20,000 = $40,000 inflow.",
        "Loan repaid: $50,000 - $35,000 = $15,000 outflow.",
        "Dividends paid: $12,500 outflow.",
        "Net: $40,000 - $15,000 - $12,500 = $12,500 inflow."
      ],
      why: "Financing activities net the cash raised from shares against loan repayments and dividends paid.",
      rev: ['solve', 'fact']
    },
    // g5g: preparing the statement of cash flows
    {
      id: "g5g-01", o: "g5g", type: "num", marks: 2, diff: 1,
      stem: "The table shows the section totals of Arnside Ltd's statement of cash flows. What is its cash and cash equivalents at the end of the year? Give your answer to the nearest $.",
      table: { caption: "Arnside Ltd", head: ["Item", "$"], rows: [["Net cash from operating activities", "48,000"], ["Net cash used in investing activities", "(62,500)"], ["Net cash from financing activities", "21,000"], ["Cash and cash equivalents at the start of the year", "3,200"]] },
      answer: { value: 9700, dp: 0, unit: "$" },
      steps: [
        "Net change: $48,000 - $62,500 + $21,000 = $6,500 increase.",
        "Closing: $3,200 + $6,500 = $9,700."
      ],
      why: "The three sections add up to the net change in cash and cash equivalents, which is added to the opening balance.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5g-02", o: "g5g", type: "mc", marks: 2, diff: 1,
      stem: "In what order do the main sections of a statement of cash flows appear under IAS 7?",
      options: [
        "Investing, operating, financing",
        "Financing, investing, operating",
        "Operating, financing, investing",
        "Operating, investing, financing"
      ],
      answer: 3,
      wrong: { 0: "Operating activities come first.", 1: "This is the reverse of IAS 7's order.", 2: "Investing comes before financing." },
      why: "IAS 7 presents operating, then investing, then financing activities, followed by the net change in cash and cash equivalents.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5g-03", o: "g5g", type: "mc", marks: 2, diff: 2,
      stem: "Kinross Ltd had a bank overdraft of $4,100, repayable on demand, at the start of the year, and cash at bank of $2,600 at the end. It has no other cash or cash equivalents. What is shown as the net change in cash and cash equivalents?",
      options: ["Increase of $1,500", "Increase of $6,700", "Decrease of $6,700", "Increase of $2,600"],
      answer: 1,
      wrong: { 0: "This treats the opening overdraft as positive cash.", 2: "The position improved, from overdrawn to in credit, so this is an increase.", 3: "This is the closing balance, not the change." },
      why: "Cash and cash equivalents moved from -$4,100 to +$2,600: an increase of $2,600 + $4,100 = $6,700.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5g-04", o: "g5g", type: "num", marks: 2, diff: 3,
      stem: "The table gives extracts from Lowfield Ltd's financial statements. Interest paid equalled the finance cost and is classified as an operating cash flow. What is its net cash from operating activities? Give your answer to the nearest $.",
      table: { caption: "Lowfield Ltd", head: ["Item", "Start of year $", "End of year $"], rows: [["Profit before tax for the year", "", "72,000"], ["Finance cost for the year", "", "2,500"], ["Depreciation charge for the year", "", "16,400"], ["Loss on disposal of a vehicle", "", "1,100"], ["Income tax charge for the year", "", "12,600"], ["Inventory", "18,000", "21,400"], ["Trade receivables", "24,500", "22,900"], ["Trade payables", "15,200", "16,800"], ["Income tax liability", "9,800", "11,200"]] },
      answer: { value: 78100, dp: 0, unit: "$" },
      steps: [
        "$72,000 + $2,500 + $16,400 + $1,100 = $92,000.",
        "Inventory up $3,400 (deduct), receivables down $1,600 (add), payables up $1,600 (add): $91,800 cash generated from operations.",
        "Interest paid $2,500.",
        "Tax paid: $9,800 + $12,600 - $11,200 = $11,200.",
        "Net cash from operating activities: $91,800 - $2,500 - $11,200 = $78,100."
      ],
      why: "Cash generated from operations by the indirect method, less interest paid and income tax paid, gives net cash from operating activities.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5g-05", o: "g5g", type: "mc", marks: 2, diff: 2,
      stem: "The table shows Dunbeath Ltd's statement of cash flows totals. What are its cash and cash equivalents at the end of the year?",
      table: { caption: "Dunbeath Ltd", head: ["Item", "$"], rows: [["Cash and cash equivalents at the start of the year (cash at bank)", "5,400"], ["Net cash from operating activities", "31,000"], ["Net cash used in investing activities", "(47,800)"], ["Net cash from financing activities", "6,000"]] },
      options: ["$5,400 cash", "$5,400 overdraft", "$16,200 overdraft", "$10,800 overdraft"],
      answer: 1,
      wrong: { 0: "The size is right but the net decrease exceeds the opening cash, so the company is overdrawn.", 2: "This adds the decrease to the opening cash as if both were negative.", 3: "This is the net decrease for the year, not the closing balance." },
      why: "Net change: $31,000 - $47,800 + $6,000 = -$10,800. Closing: $5,400 - $10,800 = -$5,400, an overdraft of $5,400.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5g-06", o: "g5g", type: "match", marks: 2, diff: 1,
      stem: "In which section of the statement of cash flows does each line appear?",
      rows: [
        "Income tax paid",
        "Purchase of property, plant and equipment",
        "Repayment of a long-term loan",
        "Proceeds from the sale of machinery"
      ],
      cols: ["Operating", "Investing", "Financing"],
      answer: [0, 1, 2, 1],
      why: "Tax paid is normally operating; buying and selling non-current assets is investing; repaying the company's borrowing is financing.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5g-07", o: "g5g", type: "mr", marks: 2, diff: 2,
      stem: "When preparing Sorley Ltd's statement of cash flows, which TWO of these events in the year are left out of the cash flows altogether?",
      options: [
        "A bonus issue of shares from retained earnings",
        "Dividends paid to shareholders",
        "An upward revaluation of a building",
        "Proceeds from an issue of shares",
        "Cash paid for new machinery"
      ],
      answer: [0, 2],
      wrong: { 1: "Dividends paid are a cash outflow, usually in financing.", 3: "Shares issued for cash are a financing inflow.", 4: "Machinery bought for cash is an investing outflow." },
      why: "A bonus issue and a revaluation are entries within the statement of financial position; no cash moves, so neither is a cash flow.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5g-08", o: "g5g", type: "num", marks: 2, diff: 3,
      stem: "The table gives extracts for Netherby Ltd. It sold one asset in the year with a carrying amount of $5,000 for $6,200 cash, and paid cash for all additions. There were no other investing cash flows. What is its net cash outflow from investing activities? Give your answer to the nearest $.",
      table: { caption: "Netherby Ltd", head: ["Item", "Start of year $", "End of year $"], rows: [["Property, plant and equipment (carrying amount)", "180,000", "214,000"], ["Depreciation charge for the year", "", "26,000"]] },
      answer: { value: 58800, dp: 0, unit: "$" },
      steps: [
        "Purchases: $214,000 - $180,000 + $26,000 + $5,000 = $65,000.",
        "Proceeds of the disposal: $6,200.",
        "Net outflow: $65,000 - $6,200 = $58,800."
      ],
      why: "Investing activities show the cash paid for new assets less the cash received for those sold; the $1,200 gain is adjusted in operating activities.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5g-09", o: "g5g", type: "mc", marks: 2, diff: 1,
      stem: "When a statement of cash flows has been prepared, which check confirms that it is complete?",
      options: [
        "Net cash from operating activities equals profit before tax",
        "Net change in cash equals the change in retained earnings",
        "Opening plus net change equals closing cash and cash equivalents",
        "Investing outflows equal financing inflows"
      ],
      answer: 2,
      wrong: { 0: "Operating cash and profit normally differ; that is why the indirect method adjusts profit.", 1: "Retained earnings change through profit and dividends, not through cash.", 3: "There is no reason for investing and financing flows to be equal." },
      why: "The net change in cash and cash equivalents must reconcile the opening and closing balances in the two statements of financial position.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5g-10", o: "g5g", type: "num", marks: 2, diff: 2,
      stem: "The table gives figures for Yarrow Ltd. What was its net cash from operating activities? Give your answer to the nearest $.",
      table: { caption: "Yarrow Ltd", head: ["Item", "$"], rows: [["Cash and cash equivalents at the start of the year", "8,500"], ["Cash and cash equivalents at the end of the year", "4,300"], ["Net cash used in investing activities", "(37,000)"], ["Net cash from financing activities", "12,000"]] },
      answer: { value: 20800, dp: 0, unit: "$" },
      steps: [
        "Net change: $4,300 - $8,500 = -$4,200.",
        "Operating - $37,000 + $12,000 = -$4,200.",
        "Operating = -$4,200 + $37,000 - $12,000 = $20,800."
      ],
      why: "The three sections must add up to the change in cash and cash equivalents, so the missing section is the balancing figure.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5g-11", o: "g5g", type: "mc", marks: 2, diff: 2,
      stem: "Larkhall Ltd sold a vehicle at a loss. Using the indirect method, how is the disposal shown in its statement of cash flows?",
      options: [
        "Loss deducted in operating; proceeds in investing",
        "Loss added back in operating; proceeds in investing",
        "Loss added back in operating; proceeds in financing",
        "Loss shown in investing; proceeds in operating"
      ],
      answer: 1,
      wrong: { 0: "The loss reduced profit without using cash, so it is added back, not deducted.", 2: "Proceeds from selling a non-current asset are investing, not financing.", 3: "The loss is a non-cash item in profit, and the proceeds are an investing inflow." },
      why: "The loss is a non-cash expense, added back to profit; the cash received is an investing inflow.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5g-12", o: "g5g", type: "num", marks: 2, diff: 3,
      stem: "The table gives extracts for Garvald Ltd. Shares were issued for cash, no new loans were raised, the profit for the year was $29,000, and retained earnings changed only through profit and dividends paid, which are classified as a financing cash flow. What is its net cash inflow from financing activities? Give your answer to the nearest $.",
      table: { caption: "Garvald Ltd", head: ["Item", "Start of year $", "End of year $"], rows: [["Share capital", "150,000", "175,000"], ["Share premium", "30,000", "42,000"], ["Loans", "80,000", "65,000"], ["Retained earnings", "60,000", "71,000"]] },
      answer: { value: 4000, dp: 0, unit: "$" },
      steps: [
        "Shares issued: $25,000 + $12,000 = $37,000 inflow.",
        "Loans repaid: $80,000 - $65,000 = $15,000 outflow.",
        "Dividends paid: $60,000 + $29,000 - $71,000 = $18,000 outflow.",
        "Net: $37,000 - $15,000 - $18,000 = $4,000 inflow."
      ],
      why: "Each financing line comes from its own equity or loan balance; dividends come from the retained earnings working.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5g-13", o: "g5g", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about preparing a statement of cash flows true or false?",
      rows: [
        "Under the indirect method, operating activities start from profit before tax.",
        "An overdraft repayable on demand is included in cash and cash equivalents.",
        "A bonus issue of shares is shown as a financing inflow.",
        "Depreciation is shown as an investing outflow."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "The indirect method starts from profit before tax, and an overdraft repayable on demand is part of cash. A bonus issue moves no cash, and depreciation is only an add-back in operating activities.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5g-14", o: "g5g", type: "mc", marks: 2, diff: 1,
      stem: "Opening cash and cash equivalents plus ________ equals closing cash and cash equivalents. Which words correctly complete this sentence?",
      options: [
        "the profit for the year",
        "cash generated from operations",
        "net cash from operating activities",
        "the net increase or decrease in cash and cash equivalents"
      ],
      answer: 3,
      wrong: { 0: "Profit is an accruals measure, not a cash movement.", 1: "This is only part of operating activities; investing and financing are left out.", 2: "Investing and financing cash flows also change cash." },
      why: "The total of the operating, investing and financing sections is the net change, which links the opening and closing balances.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5g-15", o: "g5g", type: "mc", marks: 2, diff: 2,
      stem: "The table lists all of Penwith Ltd's cash flows for the year, as amounts paid or received. What is the net change in its cash and cash equivalents?",
      table: { caption: "Penwith Ltd: cash flows for the year", head: ["Item", "$"], rows: [["Cash generated from operations", "64,300"], ["Interest paid", "2,800"], ["Income tax paid", "9,600"], ["Purchase of property, plant and equipment", "41,000"], ["Proceeds from sale of equipment", "3,500"], ["Proceeds from issue of shares", "10,000"], ["Dividends paid", "15,000"]] },
      options: ["$2,400 increase", "$9,400 increase", "$39,400 increase", "$21,800 increase"],
      answer: 1,
      wrong: { 0: "This treats the sale proceeds as an outflow.", 2: "This adds the dividends paid instead of deducting them.", 3: "This leaves out interest paid and income tax paid." },
      why: "$64,300 - $2,800 - $9,600 - $41,000 + $3,500 + $10,000 - $15,000 = $9,400 increase.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5d-16", o: "g5d", type: "mc", marks: 2, diff: 3,
      stem: "Quenby Ltd's statement of financial position shows current tax payable of $48,500 at the start of the year and $53,200 at the end. The tax charge in profit or loss is $61,400, made up of the estimate for the current year of $58,900 and an under-provision for the previous year of $2,500. What is the income tax paid shown in the statement of cash flows?",
      options: ["$56,700", "$54,200", "$66,100", "$59,200"],
      answer: 0,
      wrong: { 1: "This uses only the current year's estimate and leaves out the under-provision, which was settled in cash this year.", 2: "This swaps the opening and closing balances: the closing liability is still unpaid.", 3: "This adds the under-provision again on top of a charge that already includes it." },
      steps: [
        "Opening liability, settled in the year: $48,500.",
        "Add the whole charge in profit or loss, which already includes the under-provision: $58,900 + $2,500 = $61,400.",
        "Total owed during the year: $48,500 + $61,400 = $109,900.",
        "Deduct the closing liability, still unpaid: $109,900 - $53,200 = $56,700.",
        "Check: $48,500 + $61,400 - $53,200 = $56,700 paid."
      ],
      why: "Tax paid = opening liability + total charge for the year - closing liability. An under-provision is part of the charge and was paid in cash this year, so it is not added a second time.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5d-17", o: "g5d", type: "num", marks: 2, diff: 3,
      stem: "Rowsley Ltd's profit before tax is $186,000, after depreciation of $42,000, a gain on disposal of equipment of $7,500, finance costs of $9,800 and interest income of $1,200. In the year inventories rose by $13,400, trade receivables fell by $6,100, trade payables fell by $4,700 and accrued expenses (none of them interest) rose by $1,900. What is cash generated from operations? Give your answer to the nearest $.",
      answer: { value: 219000, dp: 0, unit: "$" },
      steps: [
        "Start from profit before tax: $186,000.",
        "Add back depreciation and finance costs, deduct the gain and the interest income: $186,000 + $42,000 - $7,500 + $9,800 - $1,200 = $229,100.",
        "Deduct the rise in inventories: $229,100 - $13,400 = $215,700.",
        "Add the fall in trade receivables: $215,700 + $6,100 = $221,800.",
        "Deduct the fall in trade payables: $221,800 - $4,700 = $217,100.",
        "Add the rise in accrued expenses: $217,100 + $1,900 = $219,000."
      ],
      why: "Non-cash items and the items reported elsewhere (the gain, interest) are reversed; then more inventory and fewer payables use cash, while fewer receivables and more accruals free it.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5d-18", o: "g5d", type: "mc", marks: 2, diff: 3,
      stem: "Thornby Ltd's profit for the year after tax is $84,000, after a tax charge of $21,000, finance costs of $6,000 and depreciation of $15,000. Inventories fell by $4,000, receivables rose by $9,000 and payables rose by $3,000. Interest payable rose from $1,500 to $2,500 and tax payable rose from $18,000 to $23,000. Thornby shows interest paid under operating activities. What is its net cash from operating activities?",
      options: ["$82,000", "$102,000", "$98,000", "$103,000"],
      answer: 3,
      wrong: { 0: "This starts from profit after tax but still deducts the tax paid, so tax is taken off twice.", 1: "This deducts the finance cost of $6,000 instead of the interest paid of $5,000.", 2: "This deducts the tax charge of $21,000 instead of the tax paid of $16,000." },
      steps: [
        "Profit before tax = $84,000 + $21,000 = $105,000.",
        "Add depreciation and finance costs: $105,000 + $15,000 + $6,000 = $126,000.",
        "Working capital: $126,000 + $4,000 - $9,000 + $3,000 = $124,000 cash generated from operations.",
        "Interest paid = $1,500 + $6,000 - $2,500 = $5,000.",
        "Tax paid = $18,000 + $21,000 - $23,000 = $16,000.",
        "Net cash from operating activities = $124,000 - $5,000 - $16,000 = $103,000."
      ],
      why: "The indirect method starts from profit before tax, so the tax charge is added back to profit after tax. Interest and tax are then deducted as amounts paid, worked out through their opening and closing liabilities.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5e-16", o: "g5e", type: "mc", marks: 2, diff: 3,
      stem: "Ullesthorpe Ltd's cost of sales for the year is $412,000, including $15,000 of depreciation on production machinery. Inventory rose from $38,000 to $47,000, and trade payables (all for goods bought) fell from $51,000 to $44,500. Under the direct method, what is the cash paid to suppliers of goods?",
      options: ["$427,500", "$394,500", "$412,500", "$399,500"],
      answer: 2,
      wrong: { 0: "This leaves the depreciation in cost of sales; depreciation is not paid to anyone.", 1: "This deducts the rise in inventory instead of adding it.", 3: "This adds the change in payables the wrong way round, as if they had risen." },
      steps: [
        "Cash-based cost of sales = $412,000 - $15,000 depreciation = $397,000.",
        "Purchases = cost of sales + closing inventory - opening inventory = $397,000 + $47,000 - $38,000 = $406,000.",
        "Owed to suppliers during the year = opening payables + purchases = $51,000 + $406,000 = $457,000.",
        "Cash paid = $457,000 - closing payables $44,500 = $412,500.",
        "Check: $406,000 + fall in payables $6,500 = $412,500."
      ],
      why: "Purchases come from cost of sales adjusted for the change in inventory, after removing the non-cash depreciation. A fall in payables means more was paid than bought.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5f-16", o: "g5f", type: "num", marks: 2, diff: 3,
      stem: "Vexford Ltd's property, plant and equipment had a carrying amount of $412,000 at the start of the year and $538,000 at the end. During the year land was revalued upwards by $45,000, depreciation was $63,000, and a machine was sold for $21,000 at a loss of $6,000. What were Vexford's purchases of property, plant and equipment, the cash outflow in investing activities? Give your answer to the nearest $.",
      answer: { value: 171000, dp: 0, unit: "$" },
      steps: [
        "Carrying amount of the machine sold = proceeds + loss = $21,000 + $6,000 = $27,000.",
        "Opening carrying amount plus revaluation: $412,000 + $45,000 = $457,000.",
        "Less depreciation: $457,000 - $63,000 = $394,000.",
        "Less the disposal: $394,000 - $27,000 = $367,000 before purchases.",
        "Purchases = closing $538,000 - $367,000 = $171,000.",
        "Check: $412,000 + $45,000 - $63,000 - $27,000 + $171,000 = $538,000."
      ],
      why: "Work the carrying amount from opening to closing: the revaluation adds value without cash, depreciation and the disposal remove it, and purchases are the balancing figure.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5f-17", o: "g5f", type: "mc", marks: 2, diff: 3,
      stem: "Westcote Ltd's plant cost $820,000 at the start of the year and $905,000 at the end; accumulated depreciation was $310,000 and $342,000. Plant that had cost $96,000 was sold for $30,000, giving a gain on disposal of $4,000. What is the depreciation charge for the year, added back in operating activities?",
      options: ["$102,000", "$32,000", "$58,000", "$98,000"],
      answer: 0,
      wrong: { 1: "This is only the change in accumulated depreciation; the depreciation removed on the disposal is left out.", 2: "This adds back the carrying amount of the plant sold ($26,000) instead of its accumulated depreciation.", 3: "This treats the proceeds of $30,000 as the carrying amount, leaving out the gain." },
      steps: [
        "Carrying amount of the plant sold = proceeds - gain = $30,000 - $4,000 = $26,000.",
        "Accumulated depreciation on the plant sold = cost - carrying amount = $96,000 - $26,000 = $70,000.",
        "Opening accumulated depreciation less that removed: $310,000 - $70,000 = $240,000.",
        "Charge for the year = closing $342,000 - $240,000 = $102,000.",
        "Check: $310,000 + $102,000 - $70,000 = $342,000.",
        "(Purchases, by the cost account: $905,000 - $820,000 + $96,000 = $181,000.)"
      ],
      why: "The accumulated depreciation account rises by the year's charge and falls by the depreciation on assets sold, so the charge is the balancing figure once the disposal is removed.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5f-18", o: "g5f", type: "num", marks: 2, diff: 3,
      stem: "Yarrow Ltd's retained earnings rose from $640,000 to $702,000 in the year. Profit for the year was $215,000, and a bonus issue of $50,000 was made out of retained earnings. Dividends payable (a current liability) were $20,000 at the start of the year and $30,000 at the end. What were the dividends paid in cash? Give your answer to the nearest $.",
      answer: { value: 93000, dp: 0, unit: "$" },
      steps: [
        "Opening retained earnings plus profit: $640,000 + $215,000 = $855,000.",
        "Less the bonus issue, which moves no cash: $855,000 - $50,000 = $805,000.",
        "Dividends declared = $805,000 - closing $702,000 = $103,000.",
        "Owed to shareholders in the year = opening payable $20,000 + declared $103,000 = $123,000.",
        "Paid = $123,000 - closing payable $30,000 = $93,000.",
        "Check: $640,000 + $215,000 - $50,000 - $103,000 = $702,000."
      ],
      why: "Retained earnings give the dividends declared once the non-cash bonus issue is taken out; the change in dividends payable then turns declared into paid.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5f-19", o: "g5f", type: "mc", marks: 2, diff: 3,
      stem: "Zennor Ltd's share capital ($0.50 shares) rose from $400,000 to $650,000 and its share premium from $180,000 to $270,000. During the year it made a 1 for 4 bonus issue out of share premium, then issued shares for cash. What cash did the share issue raise?",
      options: ["$440,000", "$340,000", "$250,000", "$240,000"],
      answer: 1,
      wrong: { 0: "This treats the $100,000 bonus issue as if it had raised cash too.", 2: "This takes only the rise in share capital and leaves out the premium.", 3: "This deducts the bonus issue from the total rise, though it moved no cash in or out of equity." },
      steps: [
        "Bonus issue = $400,000 / 4 = $100,000, out of share premium.",
        "After the bonus: share capital $500,000 and share premium $180,000 - $100,000 = $80,000.",
        "Cash issue at nominal value = $650,000 - $500,000 = $150,000.",
        "Premium on the cash issue = $270,000 - $80,000 = $190,000.",
        "Cash raised = $150,000 + $190,000 = $340,000.",
        "Check: total rise ($650,000 + $270,000) - ($400,000 + $180,000) = $340,000."
      ],
      why: "A bonus issue only moves amounts within equity, so the cash raised is the rise in share capital and share premium together.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5f-20", o: "g5f", type: "num", marks: 2, diff: 3,
      stem: "Abberley Ltd's bank loans were $340,000 at the start of the year ($300,000 non-current, $40,000 due within a year) and $480,000 at the end ($420,000 non-current, $60,000 current). During the year it took a new loan of $200,000, and the lender converted $30,000 of loans into ordinary shares. What loan repayments were made in cash? Give your answer to the nearest $.",
      answer: { value: 30000, dp: 0, unit: "$" },
      steps: [
        "Total opening loans = $300,000 + $40,000 = $340,000.",
        "Total closing loans = $420,000 + $60,000 = $480,000.",
        "Add the new loan: $340,000 + $200,000 = $540,000.",
        "Less the conversion into shares, which moved no cash: $540,000 - $30,000 = $510,000.",
        "Repaid in cash = $510,000 - $480,000 = $30,000.",
        "Check: $340,000 + $200,000 - $30,000 - $30,000 = $480,000."
      ],
      why: "Both the current and non-current parts of the loans are counted. A conversion into shares reduces loans without cash, so it is not a repayment in financing activities.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5g-16", o: "g5g", type: "mc", marks: 2, diff: 3,
      stem: "At the start of the year Bilsdale Ltd had cash at bank of $23,500 and nothing else. At the end it had cash at bank of $4,200, an overdraft on another account of $15,800 (repayable on demand and used in day-to-day cash management), a deposit of $10,000 placed for two months and a deposit of $25,000 placed for 18 months. What is the change in cash and cash equivalents for the year?",
      options: ["$9,300 decrease", "$35,100 decrease", "$100 decrease", "$25,100 decrease"],
      answer: 3,
      wrong: { 0: "This leaves out the overdraft, which is part of cash and cash equivalents.", 1: "This leaves out the two-month deposit, a cash equivalent.", 2: "This includes the 18-month deposit, which is an investment, not a cash equivalent." },
      steps: [
        "Opening cash and cash equivalents = $23,500.",
        "The two-month deposit is a cash equivalent (three months or less); the 18-month deposit is not.",
        "The overdraft repayable on demand is deducted within cash and cash equivalents.",
        "Closing = $4,200 + $10,000 - $15,800 = -$1,600.",
        "Change = -$1,600 - $23,500 = $25,100 decrease."
      ],
      why: "IAS 7 counts short-term deposits of three months or less as cash equivalents and deducts an overdraft repayable on demand that is part of cash management. Longer deposits are investments.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5g-17", o: "g5g", type: "num", marks: 2, diff: 3,
      stem: "Cotgrave Ltd's property, plant and equipment rose from a carrying amount of $250,000 to $318,000. In the year it revalued a building upwards by $20,000, charged depreciation of $41,000, and sold a van with a carrying amount of $12,000 at a gain of $3,000. Interest income was $2,400 and interest receivable rose from $300 to $500; Cotgrave shows interest received under investing activities. What is the net cash used in investing activities? Give the outflow as a positive number to the nearest $.",
      answer: { value: 83800, dp: 0, unit: "$" },
      steps: [
        "Purchases = $318,000 - $250,000 - $20,000 + $41,000 + $12,000 = $101,000.",
        "Proceeds from the van = $12,000 + $3,000 = $15,000.",
        "Interest received = $300 + $2,400 - $500 = $2,200.",
        "Net = -$101,000 + $15,000 + $2,200 = -$83,800.",
        "So $83,800 is used in investing activities."
      ],
      why: "Purchases balance the carrying amount after revaluation, depreciation and the disposal; proceeds are the carrying amount plus the gain; interest received comes from the income adjusted for the receivable.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5g-18", o: "g5g", type: "mc", marks: 2, diff: 3,
      stem: "Dunholme Ltd's share capital and share premium together rose from $300,000 to $420,000 and its long-term loan fell from $200,000 to $150,000. Retained earnings rose from $90,000 to $113,000 after a profit for the year of $58,000. The finance cost was $14,000 and interest payable rose from $2,000 to $3,500. Dunholme shows interest paid and dividends paid under financing activities. What is the net cash from financing activities?",
      options: ["$22,500 inflow", "$21,000 inflow", "$35,000 inflow", "$92,500 inflow"],
      answer: 0,
      wrong: { 1: "This deducts the finance cost of $14,000 instead of the interest paid.", 2: "This leaves interest paid out, as if it were classified in operating activities.", 3: "This adds the dividends paid instead of deducting them." },
      steps: [
        "Shares issued = $420,000 - $300,000 = $120,000 inflow.",
        "Loan repaid = $200,000 - $150,000 = $50,000 outflow.",
        "Dividends paid = $90,000 + $58,000 - $113,000 = $35,000 outflow.",
        "Interest paid = $2,000 + $14,000 - $3,500 = $12,500 outflow.",
        "Net = $120,000 - $50,000 - $35,000 - $12,500 = $22,500 inflow."
      ],
      why: "IAS 7 lets interest paid and dividends paid be shown under financing; each line is the cash amount worked from its own balances.",
      rev: ['solve', 'fact']
    },
    {
      id: "g5c-16", o: "g5c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are cash flows from financing activities in a statement of cash flows?",
      options: [
        "Proceeds from issuing ordinary shares",
        "Payments to buy plant and machinery",
        "Repayment of a long-term bank loan",
        "Proceeds from selling an old delivery van"
      ],
      answer: [0,2],
      wrong: { 1: "Buying plant is an investing activity.", 3: "Selling a non-current asset is an investing activity." },
      why: "Financing activities change the size and make-up of equity and borrowings: issuing shares and repaying loans. Buying and selling non-current assets are investing activities.",
      rev: ["solve", "fact"]
    },
    {
      id: "g5c-17", o: "g5c", type: "match", marks: 2, diff: 2,
      stem: "Is each of these cash flows shown under investing activities in Tywyn Ltd's statement of cash flows?",
      rows: [
        "Purchase of new machinery",
        "Proceeds from the sale of an old vehicle",
        "Purchase of shares in another company",
        "Payment to buy a patent"
      ],
      cols: ["Yes","No"],
      answer: [0,0,0,0],
      why: "All four are investing activities: they buy or sell long-term assets, tangible or intangible, and investments in other entities.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: [
    {
      id: "mtq-g5-01", area: "g", o: ["g5c", "g5d", "g5f", "g5g"],
      scenario: "Ashcombe Ltd is preparing its statement of cash flows for the year ended 31 December 20X8 by the indirect method. Its statements of financial position are below. Statement of profit or loss for 20X8, in $'000: revenue 6,200; cost of sales (3,900); operating expenses (1,280), which include depreciation of 520 and a loss on disposal of 40; finance costs (70); profit before tax 950; income tax (250); profit for the year 700. Notes: (1) plant with a carrying amount of 220 was sold during the year; there were no revaluations; (2) all shares issued in the year were issued for cash; (3) dividends were paid in cash, and nothing else passed through retained earnings; (4) Ashcombe shows interest paid under operating activities and dividends paid under financing activities, choices IAS 7 allows.",
      table: {
        caption: "Ashcombe Ltd: statements of financial position at 31 December",
        head: ["Item", "20X8 $'000", "20X7 $'000"],
        rows: [
          ["Property, plant and equipment (carrying amount)", "4,560", "4,120"],
          ["Inventories", "640", "710"],
          ["Trade receivables", "815", "690"],
          ["Cash and cash equivalents", "295", "360"],
          ["Ordinary share capital ($1 shares)", "1,500", "1,200"],
          ["Share premium", "450", "300"],
          ["Retained earnings", "2,360", "2,050"],
          ["Bank loan (non-current)", "1,200", "1,400"],
          ["Trade payables", "560", "610"],
          ["Interest payable", "30", "20"],
          ["Income tax payable", "210", "300"]
        ]
      },
      items: [
        {
          id: "mtq-g5-01-1", type: "fill", marks: 5, diff: 2, unit: "$'000",
          stem: "Complete Ashcombe's net cash from operating activities for 20X8. For the working capital lines, show a deduction as a negative figure.",
          lines: [
            { t: "Profit before tax", v: 950 },
            { t: "Adjustments for:", head: true },
            { t: "Depreciation", gap: { value: 520, dp: 0 } },
            { t: "Loss on disposal of property, plant and equipment (40)", gap: { choose: ["Add", "Deduct"], answer: 0 } },
            { t: "Finance costs", gap: { value: 70, dp: 0 } },
            { t: "(Increase)/decrease in inventories", gap: { value: 70, dp: 0, signed: true } },
            { t: "(Increase)/decrease in trade receivables", gap: { value: -125, dp: 0, signed: true } },
            { t: "Increase/(decrease) in trade payables", gap: { value: -50, dp: 0, signed: true } },
            { t: "Cash generated from operations", gap: { value: 1475, dp: 0 }, total: true },
            { t: "Interest paid (deducted)", gap: { value: 60, dp: 0 } },
            { t: "Income tax paid (deducted)", gap: { value: 340, dp: 0 } },
            { t: "Net cash from operating activities", gap: { value: 1075, dp: 0 }, total: true }
          ],
          steps: [
            "Add back depreciation 520, the loss on disposal 40 (a non-cash expense) and finance costs 70 (interest is shown as paid instead).",
            "Inventories fell from 710 to 640: +70. Receivables rose from 690 to 815: -125. Payables fell from 610 to 560: -50.",
            "Cash generated from operations = 950 + 520 + 40 + 70 + 70 - 125 - 50 = 1,475.",
            "Interest paid = opening payable 20 + charge 70 - closing payable 30 = 60.",
            "Income tax paid = opening payable 300 + charge 250 - closing payable 210 = 340.",
            "Net cash from operating activities = 1,475 - 60 - 340 = 1,075."
          ],
          why: "The indirect method starts from profit before tax, reverses the non-cash items and the finance cost, adjusts for working capital, then deducts interest and tax as amounts paid, worked from their liabilities.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-g5-01-2", type: "fill", marks: 4, diff: 2, unit: "$'000",
          stem: "Complete Ashcombe's investing and financing sections for 20X8. Enter every figure as a positive number; the labels say which way each goes.",
          lines: [
            { t: "Cash flows from investing activities", head: true },
            { t: "Purchase of property, plant and equipment (outflow)", gap: { value: 1180, dp: 0 } },
            { t: "Proceeds from sale of property, plant and equipment (inflow)", gap: { value: 180, dp: 0 } },
            { t: "Net cash used in investing activities", gap: { value: 1000, dp: 0 }, total: true },
            { t: "Cash flows from financing activities", head: true },
            { t: "Proceeds from issue of shares (inflow)", gap: { value: 450, dp: 0 } },
            { t: "Repayment of bank loan (outflow)", gap: { value: 200, dp: 0 } },
            { t: "Dividends paid (outflow)", gap: { value: 390, dp: 0 } },
            { t: "Net cash used in financing activities", gap: { value: 140, dp: 0 }, total: true }
          ],
          steps: [
            "Proceeds = carrying amount sold 220 - loss 40 = 180.",
            "Purchases = closing 4,560 - opening 4,120 + depreciation 520 + disposal 220 = 1,180.",
            "Net investing = 1,180 - 180 = 1,000 used.",
            "Shares = (1,500 + 450) - (1,200 + 300) = 450. Loan repaid = 1,400 - 1,200 = 200.",
            "Dividends = 2,050 + 700 - 2,360 = 390.",
            "Net financing = 450 - 200 - 390 = -140, so 140 used."
          ],
          why: "Purchases balance the carrying amount after depreciation and the disposal; the share issue is the rise in share capital and premium together; dividends balance retained earnings.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-g5-01-3", type: "match", marks: 4, diff: 2,
          stem: "Are the following statements about Ashcombe's statement of cash flows correct?",
          rows: [
            "Depreciation is added back because it reduced profit without any cash leaving the business.",
            "Plant bought on credit and still unpaid at the year end would be shown as an investing outflow in 20X8.",
            "Interest paid must always be shown under operating activities.",
            "Had Ashcombe shown dividends paid under operating activities, as IAS 7 also allows, its net cash from operating activities would have been lower.",
            "The direct method would give a different figure for cash generated from operations from the indirect method.",
            "The tax charge of $250,000 is added back to profit before tax in working out cash generated from operations.",
            "A bonus issue, had Ashcombe made one, would be shown as a financing inflow.",
            "A bank overdraft repayable on demand that formed part of Ashcombe's cash management would be deducted within cash and cash equivalents."
          ],
          cols: ["Yes", "No"],
          answer: [0, 1, 1, 0, 1, 1, 1, 0],
          why: "Depreciation is non-cash, and an unpaid purchase is no cash flow yet. IAS 7 allows interest paid in operating or financing, and dividends paid in financing or operating (lowering that total). Both methods reach the same cash generated from operations. Tax paid is deducted, not the charge added back. A bonus issue moves no cash; such an overdraft is a cash equivalent.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-g5-01-4", type: "mc", marks: 2, diff: 2,
          stem: "Early in 20X9 Ashcombe sells a warehouse with a carrying amount of $420,000 for $500,000 in cash. How will the sale appear in its statement of cash flows for 20X9, prepared by the indirect method?",
          options: ["Gain of $80,000 deducted in operating activities; proceeds of $500,000 an investing inflow", "Gain of $80,000 added back in operating activities; proceeds of $500,000 an investing inflow", "Gain of $80,000 an investing inflow; nothing in operating activities", "Gain of $80,000 deducted in operating activities; $420,000 an investing inflow"],
          answer: 0,
          wrong: { 1: "The gain raised profit without any extra cash in operations, so it is deducted, not added.", 2: "The investing inflow is the whole cash received, and the gain must still be taken out of profit in operating activities.", 3: "The investing inflow is the cash actually received, $500,000, not the carrying amount." },
          steps: [
            "Gain = proceeds 500,000 - carrying amount 420,000 = $80,000, included in profit before tax.",
            "The gain is not an operating cash flow, so it is deducted in working out cash generated from operations.",
            "The whole cash received, $500,000, is shown as proceeds from sale under investing activities."
          ],
          why: "Under the indirect method a gain on disposal is reversed out of profit, and the full proceeds go in investing activities, so the sale is counted once, as cash received.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-g5-02", area: "g", o: ["g5c", "g5d", "g5f", "g5g"],
      scenario: "Brackley Ltd's statements of financial position at 31 March are below. Statement of profit or loss for the year ended 31 March 20X9, in $'000: revenue 8,400; cost of sales (5,460); operating expenses (1,640), including depreciation of 610; gain on disposal of property, plant and equipment 50; finance costs (90); profit before tax 1,260; income tax (330); profit for the year 930. Notes: (1) land was revalued upwards by 400 during the year; (2) equipment with a carrying amount of 260 was sold; (3) early in the year Brackley made a bonus issue of 250 out of share premium, and later issued further shares for cash; (4) new loan notes were issued for cash and none were repaid; (5) dividends of 420 were paid; (6) Brackley shows interest paid under operating activities and dividends paid under financing activities.",
      table: {
        caption: "Brackley Ltd: statements of financial position at 31 March",
        head: ["Item", "20X9 $'000", "20X8 $'000"],
        rows: [
          ["Property, plant and equipment (carrying amount)", "6,450", "5,200"],
          ["Inventories", "1,150", "980"],
          ["Trade receivables", "1,020", "1,090"],
          ["Cash and cash equivalents", "775", "145"],
          ["Ordinary share capital ($0.50 shares)", "2,000", "1,500"],
          ["Share premium", "550", "400"],
          ["Revaluation surplus", "700", "300"],
          ["Retained earnings", "4,010", "3,500"],
          ["Loan notes (non-current)", "900", "600"],
          ["Trade payables", "870", "790"],
          ["Interest payable", "25", "35"],
          ["Income tax payable", "340", "290"]
        ]
      },
      items: [
        {
          id: "mtq-g5-02-1", type: "fill", marks: 11, diff: 3, unit: "$'000",
          stem: "Complete Brackley's statement of cash flows for the year ended 31 March 20X9. For the working capital lines and the net change in cash, show a decrease or deduction as a negative figure; enter the other cash flows as positive numbers.",
          lines: [
            { t: "Cash flows from operating activities", head: true },
            { t: "Profit before tax", v: 1260 },
            { t: "Depreciation", gap: { value: 610, dp: 0 } },
            { t: "Gain on disposal of property, plant and equipment (50)", gap: { choose: ["Add", "Deduct"], answer: 1 } },
            { t: "Finance costs", gap: { value: 90, dp: 0 } },
            { t: "(Increase)/decrease in inventories", gap: { value: -170, dp: 0, signed: true } },
            { t: "(Increase)/decrease in trade receivables", gap: { value: 70, dp: 0, signed: true } },
            { t: "Increase/(decrease) in trade payables", gap: { value: 80, dp: 0, signed: true } },
            { t: "Cash generated from operations", gap: { value: 1890, dp: 0 }, total: true },
            { t: "Interest paid", gap: { value: 100, dp: 0 } },
            { t: "Income tax paid", gap: { value: 280, dp: 0 } },
            { t: "Net cash from operating activities", gap: { value: 1510, dp: 0 }, total: true },
            { t: "Cash flows from investing activities", head: true },
            { t: "Purchase of property, plant and equipment (outflow)", gap: { value: 1720, dp: 0 } },
            { t: "Proceeds from sale of property, plant and equipment (inflow)", gap: { value: 310, dp: 0 } },
            { t: "Net cash used in investing activities", gap: { value: 1410, dp: 0 }, total: true },
            { t: "Cash flows from financing activities", head: true },
            { t: "Proceeds from issue of shares", gap: { value: 650, dp: 0 } },
            { t: "Proceeds from issue of loan notes", gap: { value: 300, dp: 0 } },
            { t: "Dividends paid (outflow, note 5)", v: 420 },
            { t: "Net cash from financing activities", gap: { value: 530, dp: 0 }, total: true },
            { t: "Net increase/(decrease) in cash and cash equivalents", gap: { value: 630, dp: 0, signed: true }, total: true },
            { t: "Cash and cash equivalents at 1 April 20X8", v: 145 },
            { t: "Cash and cash equivalents at 31 March 20X9", v: 775, total: true }
          ],
          steps: [
            "Operating: 1,260 + 610 - 50 + 90 = 1,910; inventories -170 (980 to 1,150); receivables +70 (1,090 to 1,020); payables +80 (790 to 870); cash generated = 1,890.",
            "Interest paid = 35 + 90 - 25 = 100. Tax paid = 290 + 330 - 340 = 280. Net operating = 1,890 - 100 - 280 = 1,510.",
            "Proceeds = carrying amount 260 + gain 50 = 310.",
            "Purchases = 6,450 - 5,200 - revaluation 400 + depreciation 610 + disposal 260 = 1,720. Net investing = 1,720 - 310 = 1,410 used.",
            "Shares: the bonus issue moves 250 from premium to capital, so cash raised = (2,000 + 550) - (1,500 + 400) = 650.",
            "Loan notes issued = 900 - 600 = 300. Dividends paid 420 are given (check: 3,500 + 930 - 4,010 = 420). Net financing = 650 + 300 - 420 = 530.",
            "Net change = 1,510 - 1,410 + 530 = 630 increase; check: 775 - 145 = 630."
          ],
          why: "The gain is deducted because the whole proceeds go in investing. The revaluation and the bonus issue move no cash, so they come out of the PPE and share workings. The net change ties the opening and closing cash.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-g5-02-2", type: "match", marks: 4, diff: 2,
          stem: "Are the following statements about Brackley's statement of cash flows for the year ended 31 March 20X9 correct?",
          rows: [
            "The bonus issue is shown as a financing inflow of $250,000.",
            "The revaluation of $400,000 is added back in operating activities.",
            "The gain on disposal is deducted because the whole proceeds are shown in investing activities.",
            "IAS 7 would also allow dividends paid to be shown under operating activities.",
            "IAS 7 would also allow interest paid to be shown under financing activities.",
            "The rise in trade payables is deducted in working out cash generated from operations.",
            "The loan notes issued are shown under investing activities, as they paid for new property, plant and equipment.",
            "Had Brackley's trade receivables risen instead of fallen, cash generated from operations would have been higher."
          ],
          cols: ["Yes", "No"],
          answer: [1, 1, 0, 0, 0, 1, 1, 1],
          why: "Bonus issues and revaluations move no cash, and the revaluation never passed through profit. IAS 7 lets dividends paid be operating or financing and interest paid operating or financing. More payables keep cash in the business, while more receivables tie it up. Issuing loan notes is financing, whatever the money is spent on.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-g5-03", area: "g", o: ["g5c", "g5d", "g5f"],
      scenario: "Carrick Ltd's statements of financial position at 30 June are below. Statement of profit or loss for the year ended 30 June 20X9, in $'000: revenue 9,000; cost of sales (5,900); operating expenses (2,070), including depreciation and the loss on disposal; investment income (interest) 40; finance costs (120); profit before tax 950; income tax (230); profit for the year 720. Notes: (1) property, plant and equipment at cost was 7,400 at 1 July 20X8 and 8,300 at 30 June 20X9; accumulated depreciation was 2,600 and 2,750; (2) plant that had cost 900, with accumulated depreciation of 620, was sold for 230; (3) shares were issued for cash, loan notes were repaid at par and dividends were paid; nothing else passed through retained earnings; (4) Carrick shows interest received under investing activities and interest paid under operating activities, choices IAS 7 allows.",
      table: {
        caption: "Carrick Ltd: statements of financial position at 30 June",
        head: ["Item", "20X9 $'000", "20X8 $'000"],
        rows: [
          ["Property, plant and equipment (carrying amount)", "5,550", "4,800"],
          ["Inventories", "1,300", "1,450"],
          ["Trade receivables", "1,180", "1,060"],
          ["Interest receivable", "15", "10"],
          ["Cash and cash equivalents", "95", "240"],
          ["Ordinary share capital", "2,400", "2,000"],
          ["Share premium", "900", "700"],
          ["Retained earnings", "3,020", "2,600"],
          ["Loan notes (non-current)", "600", "1,000"],
          ["Trade payables", "940", "1,010"],
          ["Interest payable", "30", "40"],
          ["Income tax payable", "250", "210"]
        ]
      },
      items: [
        {
          id: "mtq-g5-03-1", type: "fill", marks: 6, diff: 3, unit: "$'000",
          stem: "Complete Carrick's net cash from operating activities for the year ended 30 June 20X9. For the working capital lines, show a deduction as a negative figure.",
          lines: [
            { t: "Profit before tax", v: 950 },
            { t: "Adjustments for:", head: true },
            { t: "Depreciation", gap: { value: 770, dp: 0 } },
            { t: "Loss on disposal of plant", gap: { value: 50, dp: 0 } },
            { t: "Investment income (40)", gap: { choose: ["Add", "Deduct"], answer: 1 } },
            { t: "Finance costs", gap: { value: 120, dp: 0 } },
            { t: "(Increase)/decrease in inventories", gap: { value: 150, dp: 0, signed: true } },
            { t: "(Increase)/decrease in trade receivables", gap: { value: -120, dp: 0, signed: true } },
            { t: "Increase/(decrease) in trade payables", gap: { value: -70, dp: 0, signed: true } },
            { t: "Cash generated from operations", gap: { value: 1810, dp: 0 }, total: true },
            { t: "Interest paid (deducted)", gap: { value: 130, dp: 0 } },
            { t: "Income tax paid (deducted)", gap: { value: 190, dp: 0 } },
            { t: "Net cash from operating activities", gap: { value: 1490, dp: 0 }, total: true }
          ],
          steps: [
            "Depreciation = closing accumulated depreciation 2,750 - opening 2,600 + depreciation on the plant sold 620 = 770.",
            "Loss on disposal = carrying amount (900 - 620 = 280) - proceeds 230 = 50.",
            "Investment income of 40 is deducted (the cash received goes in investing); finance costs of 120 are added back.",
            "Working capital: inventories 1,450 to 1,300 = +150; receivables 1,060 to 1,180 = -120; payables 1,010 to 940 = -70.",
            "Cash generated = 950 + 770 + 50 - 40 + 120 + 150 - 120 - 70 = 1,810.",
            "Interest paid = 40 + 120 - 30 = 130; tax paid = 210 + 230 - 250 = 190; net = 1,810 - 130 - 190 = 1,490."
          ],
          why: "The depreciation charge balances the accumulated depreciation account once the disposal is removed. Investment income is taken out of profit because Carrick shows the interest received under investing.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-g5-03-2", type: "fill", marks: 4, diff: 2, unit: "$'000",
          stem: "Complete Carrick's investing and financing sections for the year ended 30 June 20X9. Enter every figure as a positive number; the labels say which way each goes.",
          lines: [
            { t: "Cash flows from investing activities", head: true },
            { t: "Purchase of property, plant and equipment (outflow)", gap: { value: 1800, dp: 0 } },
            { t: "Proceeds from sale of plant (inflow)", gap: { value: 230, dp: 0 } },
            { t: "Interest received (inflow)", gap: { value: 35, dp: 0 } },
            { t: "Net cash used in investing activities", gap: { value: 1535, dp: 0 }, total: true },
            { t: "Cash flows from financing activities", head: true },
            { t: "Proceeds from issue of shares (inflow)", gap: { value: 600, dp: 0 } },
            { t: "Repayment of loan notes (outflow)", gap: { value: 400, dp: 0 } },
            { t: "Dividends paid (outflow)", gap: { value: 300, dp: 0 } },
            { t: "Net cash used in financing activities", gap: { value: 100, dp: 0 }, total: true }
          ],
          steps: [
            "Purchases = closing cost 8,300 - opening cost 7,400 + cost of the plant sold 900 = 1,800.",
            "Interest received = opening receivable 10 + income 40 - closing receivable 15 = 35.",
            "Net investing = 1,800 - 230 - 35 = 1,535 used.",
            "Shares = (2,400 + 900) - (2,000 + 700) = 600. Loan notes repaid = 1,000 - 600 = 400.",
            "Dividends = 2,600 + 720 - 3,020 = 300.",
            "Net financing = 600 - 400 - 300 = -100, so 100 used."
          ],
          why: "With cost and accumulated depreciation given, purchases balance the cost account. Interest received is the income adjusted for the receivable; dividends balance retained earnings.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-g5-03-3", type: "mc", marks: 2, diff: 3,
          stem: "Suppose Carrick had sold the plant for $310,000 instead of $230,000, with everything else unchanged except the result on the sale. What would its profit before tax have been, and how would the sale be adjusted for in operating activities?",
          options: ["Profit before tax $1,030,000; a gain of $30,000 deducted", "Profit before tax $1,030,000; a loss of $50,000 added back", "Profit before tax $950,000; a gain of $30,000 deducted", "Profit before tax $980,000; a gain of $30,000 deducted"],
          answer: 0,
          wrong: { 1: "At $310,000 the plant is sold for more than its carrying amount, so there is a gain, not a loss.", 2: "A better price changes the result on disposal, and so profit; it is not only an investing cash flow.", 3: "This adds the gain of $30,000 but forgets that the old loss no longer reduces profit." },
          steps: [
            "Carrying amount of the plant sold = cost 900 - accumulated depreciation 620 = 280.",
            "Sale for 310 gives a gain of 310 - 280 = 30.",
            "Profit rises by the whole extra 80 of proceeds (from a loss to a gain): 950 + 80 = 1,030.",
            "In operating activities the gain of 30 is deducted; the 310 received is an investing inflow."
          ],
          why: "The result on disposal is the price less the carrying amount, so each extra dollar of proceeds is an extra dollar of profit. The indirect method then deducts a gain (or adds back a loss), so only investing activities hold the cash from the sale.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-g5-03-4", type: "match", marks: 3, diff: 2,
          stem: "Which of the following transactions, had Carrick made them in the year, would change its cash and cash equivalents?",
          rows: [
            "Charging depreciation on its plant",
            "Buying inventory on credit, still unpaid at the year end",
            "Receiving cash from a trade receivable",
            "Paying a dividend declared in the year",
            "Making a bonus issue of shares",
            "Revaluing a building upwards"
          ],
          cols: ["Yes", "No"],
          answer: [1, 1, 0, 0, 1, 1],
          why: "Only transactions that move money in or out of the bank change cash: collecting from a customer and paying a dividend do. Depreciation, a bonus issue and a revaluation are entries with no cash, and a credit purchase moves no cash until it is paid.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-g5-04", area: "g", o: ["g5a", "g5d", "g5f", "g5g"],
      scenario: "Dunmore Ltd's statements of financial position at 31 December are below. Statement of profit or loss for 20X9, in $'000: revenue 5,600; cost of sales (3,920); operating expenses (1,410), including depreciation of 380; gain on disposal of property, plant and equipment 25; finance costs (85); profit before tax 210; income tax (60); profit for the year 150. Notes: (1) equipment with a carrying amount of 145 was sold during the year; there were no revaluations; (2) all interest was paid in the year, so accruals hold no interest; (3) a new bank loan was taken out and none was repaid; dividends were paid in cash; (4) the bank overdraft is repayable on demand and forms part of Dunmore's cash management; (5) Dunmore shows interest paid under operating activities and dividends paid under financing activities.",
      table: {
        caption: "Dunmore Ltd: statements of financial position at 31 December",
        head: ["Item", "20X9 $'000", "20X8 $'000"],
        rows: [
          ["Property, plant and equipment (carrying amount)", "3,890", "3,100"],
          ["Inventories", "1,240", "900"],
          ["Trade receivables", "870", "760"],
          ["Prepayments", "45", "60"],
          ["Cash at bank", "0", "95"],
          ["Ordinary share capital", "1,500", "1,500"],
          ["Retained earnings", "2,330", "2,300"],
          ["Bank loan (non-current)", "1,100", "400"],
          ["Trade payables", "690", "540"],
          ["Accruals", "70", "85"],
          ["Income tax payable", "55", "90"],
          ["Bank overdraft", "300", "0"]
        ]
      },
      items: [
        {
          id: "mtq-g5-04-1", type: "fill", marks: 10, diff: 3, unit: "$'000",
          stem: "Complete Dunmore's statement of cash flows for 20X9. For the working capital lines, the net change and the closing balance, show a decrease, deduction or negative balance as a negative figure; enter the other cash flows as positive numbers.",
          lines: [
            { t: "Cash flows from operating activities", head: true },
            { t: "Profit before tax", v: 210 },
            { t: "Depreciation", gap: { value: 380, dp: 0 } },
            { t: "Gain on disposal of property, plant and equipment (25)", gap: { choose: ["Add", "Deduct"], answer: 1 } },
            { t: "Finance costs", gap: { value: 85, dp: 0 } },
            { t: "(Increase)/decrease in inventories", gap: { value: -340, dp: 0, signed: true } },
            { t: "(Increase)/decrease in trade receivables", gap: { value: -110, dp: 0, signed: true } },
            { t: "(Increase)/decrease in prepayments", gap: { value: 15, dp: 0, signed: true } },
            { t: "Increase/(decrease) in trade payables", gap: { value: 150, dp: 0, signed: true } },
            { t: "Increase/(decrease) in accruals", gap: { value: -15, dp: 0, signed: true } },
            { t: "Cash generated from operations", gap: { value: 350, dp: 0 }, total: true },
            { t: "Interest paid", gap: { value: 85, dp: 0 } },
            { t: "Income tax paid", gap: { value: 95, dp: 0 } },
            { t: "Net cash from operating activities", gap: { value: 170, dp: 0 }, total: true },
            { t: "Cash flows from investing activities", head: true },
            { t: "Purchase of property, plant and equipment (outflow)", gap: { value: 1315, dp: 0 } },
            { t: "Proceeds from sale of property, plant and equipment (inflow)", gap: { value: 170, dp: 0 } },
            { t: "Net cash used in investing activities", gap: { value: 1145, dp: 0 }, total: true },
            { t: "Cash flows from financing activities", head: true },
            { t: "New bank loan", gap: { value: 700, dp: 0 } },
            { t: "Dividends paid (outflow)", gap: { value: 120, dp: 0 } },
            { t: "Net cash from financing activities", gap: { value: 580, dp: 0 }, total: true },
            { t: "Net increase/(decrease) in cash and cash equivalents", gap: { value: -395, dp: 0, signed: true }, total: true },
            { t: "Cash and cash equivalents at 1 January 20X9", v: 95 },
            { t: "Cash and cash equivalents at 31 December 20X9", gap: { value: -300, dp: 0, signed: true }, total: true }
          ],
          steps: [
            "Operating: 210 + 380 - 25 + 85 = 650; inventories 900 to 1,240 = -340; receivables 760 to 870 = -110; prepayments 60 to 45 = +15; payables 540 to 690 = +150; accruals 85 to 70 = -15; cash generated = 350.",
            "Interest paid = the charge, 85 (none accrued). Tax paid = 90 + 60 - 55 = 95. Net operating = 350 - 85 - 95 = 170.",
            "Proceeds = carrying amount 145 + gain 25 = 170. Purchases = 3,890 - 3,100 + 380 + 145 = 1,315. Net investing = 1,145 used.",
            "New loan = 1,100 - 400 = 700. Dividends = 2,300 + 150 - 2,330 = 120. Net financing = 580.",
            "Net change = 170 - 1,145 + 580 = -395.",
            "Closing cash and cash equivalents = 95 - 395 = -300, the overdraft; check: cash 0 less overdraft 300."
          ],
          why: "Prepayments behave like receivables and accruals like payables. An overdraft repayable on demand and used in cash management is part of cash and cash equivalents, so the year ends with a negative balance of 300.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-g5-04-2", type: "mc", marks: 2, diff: 2,
          stem: "Suppose the $300,000 Dunmore owed the bank at 31 December 20X9 had instead been a short-term bank loan, taken out in 20X9, repayable in six months and not part of its cash management. How would its statement of cash flows for 20X9 have differed?",
          options: ["Closing cash and cash equivalents nil, and a financing inflow of $300,000 from the loan", "No difference: the loan would still be deducted within cash and cash equivalents", "Closing cash and cash equivalents nil, and an operating inflow of $300,000 from the loan", "Closing cash and cash equivalents nil, with nothing shown for the loan"],
          answer: 0,
          wrong: { 1: "Only an overdraft repayable on demand and used in cash management is part of cash and cash equivalents; a loan of this kind is not.", 2: "Borrowing is a financing activity, not an operating one.", 3: "The loan brought in cash, so its proceeds must be shown as a cash flow." },
          steps: [
            "A loan repayable in six months and not used in cash management is not part of cash and cash equivalents.",
            "Closing cash and cash equivalents would be the cash at bank alone: nil.",
            "The $300,000 borrowed is shown as proceeds from a loan under financing activities."
          ],
          why: "IAS 7 includes in cash and cash equivalents only an overdraft repayable on demand that forms part of the entity's cash management. Other bank borrowing is a financing cash flow when it is taken out.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-g5-04-3", type: "match", marks: 3, diff: 2,
          stem: "Are the following statements about Dunmore's cash flows for 20X9 correct?",
          rows: [
            "The rise in inventories used cash in the year.",
            "The gain on disposal of $25,000 is a cash inflow from investing activities.",
            "Cash generated from operations would have been higher had accruals risen instead of fallen.",
            "IAS 7 would also allow dividends paid to be shown under operating activities.",
            "The depreciation of $380,000 is a cash outflow in the year.",
            "Taking out the new bank loan increased cash but did not change profit for the year."
          ],
          cols: ["Yes", "No"],
          answer: [0, 1, 0, 0, 1, 0],
          why: "More inventory ties up cash, and higher accruals would keep cash longer. The investing inflow is the proceeds of 170, not the gain. IAS 7 lets dividends paid be operating or financing. Depreciation moves no cash. Borrowing brings in cash but is not income, so profit is unchanged.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-g5-05", area: "g", o: ["g5a", "g5c", "g5d", "g5f", "g5g"],
      scenario: "Elstow Ltd's statements of financial position at 30 September are below. Statement of profit or loss for the year ended 30 September 20X9, in $'000: revenue 7,200; cost of sales (4,680); operating expenses (1,760), including depreciation of 540 and a loss on disposal of 35; investment income (dividends received) 30; finance costs (110); profit before tax 680; income tax (170); profit for the year 510. Notes: (1) a building was revalued upwards by 250 during the year; (2) plant was sold for 180; (3) shares were issued for cash and loan notes were repaid at par; (4) dividends were paid in cash and nothing else passed through retained earnings; (5) no dividends were receivable at either year end; (6) Elstow shows interest paid under financing activities and dividends received under investing activities, choices IAS 7 allows.",
      table: {
        caption: "Elstow Ltd: statements of financial position at 30 September",
        head: ["Item", "20X9 $'000", "20X8 $'000"],
        rows: [
          ["Property, plant and equipment (carrying amount)", "7,135", "6,300"],
          ["Inventories", "980", "1,040"],
          ["Trade receivables", "1,110", "960"],
          ["Cash and cash equivalents", "145", "310"],
          ["Ordinary share capital", "2,800", "2,500"],
          ["Share premium", "650", "500"],
          ["Revaluation surplus", "250", "0"],
          ["Retained earnings", "3,950", "3,700"],
          ["Loan notes (non-current)", "700", "1,000"],
          ["Trade payables", "820", "730"],
          ["Interest payable", "20", "30"],
          ["Income tax payable", "180", "150"]
        ]
      },
      items: [
        {
          id: "mtq-g5-05-1", type: "fill", marks: 5, diff: 2, unit: "$'000",
          stem: "Complete Elstow's net cash from operating activities for the year ended 30 September 20X9, using its classifications. For the working capital lines, show a deduction as a negative figure.",
          lines: [
            { t: "Profit before tax", v: 680 },
            { t: "Depreciation", gap: { value: 540, dp: 0 } },
            { t: "Loss on disposal of plant (35)", gap: { choose: ["Add", "Deduct"], answer: 0 } },
            { t: "Investment income (30)", gap: { choose: ["Add", "Deduct"], answer: 1 } },
            { t: "Finance costs", gap: { value: 110, dp: 0 } },
            { t: "(Increase)/decrease in inventories", gap: { value: 60, dp: 0, signed: true } },
            { t: "(Increase)/decrease in trade receivables", gap: { value: -150, dp: 0, signed: true } },
            { t: "Increase/(decrease) in trade payables", gap: { value: 90, dp: 0, signed: true } },
            { t: "Cash generated from operations", gap: { value: 1335, dp: 0 }, total: true },
            { t: "Income tax paid (deducted)", gap: { value: 140, dp: 0 } },
            { t: "Net cash from operating activities", gap: { value: 1195, dp: 0 }, total: true }
          ],
          steps: [
            "Add back depreciation 540 and the loss 35; deduct the dividend income 30 (received cash goes in investing); add back finance costs 110 (interest paid goes in financing).",
            "Working capital: inventories 1,040 to 980 = +60; receivables 960 to 1,110 = -150; payables 730 to 820 = +90.",
            "Cash generated = 680 + 540 + 35 - 30 + 110 + 60 - 150 + 90 = 1,335.",
            "Tax paid = 150 + 170 - 180 = 140.",
            "Interest paid is not deducted here, as Elstow classifies it under financing.",
            "Net cash from operating activities = 1,335 - 140 = 1,195."
          ],
          why: "Under Elstow's classifications only income tax paid is deducted after cash generated from operations; interest paid is in financing and dividends received in investing, so both are taken out of profit.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-g5-05-2", type: "fill", marks: 5, diff: 3, unit: "$'000",
          stem: "Complete the investing and financing sections of Elstow's statement of cash flows, choosing each section's heading. Enter every figure as a positive number; the labels say which way each goes.",
          lines: [
            { t: "Heading of the next section", gap: { choose: ["Operating activities", "Investing activities", "Financing activities"], answer: 1 } },
            { t: "Purchase of property, plant and equipment (outflow)", gap: { value: 1340, dp: 0 } },
            { t: "Proceeds from sale of plant (inflow)", v: 180 },
            { t: "Dividends received (inflow)", gap: { value: 30, dp: 0 } },
            { t: "Net cash used in this section", gap: { value: 1130, dp: 0 }, total: true },
            { t: "Heading of the next section", gap: { choose: ["Operating activities", "Investing activities", "Financing activities"], answer: 2 } },
            { t: "Proceeds from issue of shares (inflow)", gap: { value: 450, dp: 0 } },
            { t: "Repayment of loan notes (outflow)", gap: { value: 300, dp: 0 } },
            { t: "Interest paid (outflow)", gap: { value: 120, dp: 0 } },
            { t: "Dividends paid (outflow)", gap: { value: 260, dp: 0 } },
            { t: "Net cash used in this section", gap: { value: 230, dp: 0 }, total: true }
          ],
          steps: [
            "Carrying amount of the plant sold = proceeds 180 + loss 35 = 215.",
            "Purchases = closing 7,135 - opening 6,300 - revaluation 250 + depreciation 540 + disposal 215 = 1,340.",
            "Investing: 1,340 - 180 - 30 = 1,130 used (dividends received 30, none receivable).",
            "Shares = (2,800 + 650) - (2,500 + 500) = 450. Loan notes repaid = 1,000 - 700 = 300.",
            "Interest paid = 30 + 110 - 20 = 120. Dividends paid = 3,700 + 510 - 3,950 = 260.",
            "Financing: 450 - 300 - 120 - 260 = -230, so 230 used."
          ],
          why: "The revaluation adds to the carrying amount without cash, so it comes out before purchases are found. Interest paid sits in financing beside dividends paid, as Elstow has chosen.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-g5-05-3", type: "match", marks: 3, diff: 2,
          stem: "Are the following statements about the classifications in Elstow's statement of cash flows correct under IAS 7?",
          rows: [
            "Elstow could instead show interest paid under operating activities.",
            "Elstow could instead show dividends received under operating activities.",
            "The revaluation of $250,000 is shown as an investing inflow.",
            "Elstow could instead show dividends paid under investing activities.",
            "Income tax paid is shown under operating activities unless it can be specifically identified with investing or financing activities.",
            "Elstow could instead show the repayment of loan notes under operating activities."
          ],
          cols: ["Yes", "No"],
          answer: [0, 0, 1, 1, 0, 1],
          why: "IAS 7 allows interest paid to be operating or financing, dividends received operating or investing, and dividends paid financing or operating, never investing. Tax goes in operating unless specifically identified elsewhere. A revaluation is not a cash flow; loan repayments are financing.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-g5-05-4", type: "mc", marks: 2, diff: 2,
          stem: "Elstow made a profit for the year of $510,000, yet its cash and cash equivalents fell by $165,000. Which of the following did NOT help to make the change in cash lower than profit?",
          options: ["The rise in trade receivables", "The repayment of loan notes", "The upward revaluation of the building", "The purchases of property, plant and equipment"],
          answer: 2,
          wrong: { 0: "More receivables mean sales counted in profit but not yet received in cash, so it did help.", 1: "Repaying a loan uses cash but is not an expense, so it did help.", 3: "Buying non-current assets uses cash now while only depreciation reaches profit, so it did help." },
          steps: [
            "Look for items that reduce cash more than profit, or raise profit more than cash.",
            "Receivables, loan repayments and asset purchases all take cash without an equal charge against profit.",
            "The revaluation went to the revaluation surplus: it changed neither profit nor cash."
          ],
          why: "Profit and cash differ because of timing (working capital), capital spending, financing flows and non-cash items in profit. A revaluation surplus is outside profit and moves no cash, so it explains none of the gap.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
