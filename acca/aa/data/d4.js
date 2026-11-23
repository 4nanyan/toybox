// ACCA AA part D4: Auditing the figures in the accounts. Original content (see acca/tools/FORMAT.md).
(window.ACCA_AA_DATA = window.ACCA_AA_DATA || {}).d4 = {
  lessons: {
    d4a: {
      cap: "Receivables and sales",
      tldr: "Confirm balances, test cut-off and after-date cash, judge the allowance, and test revenue both ways: occurrence and completeness.",
      icon: "money",
      points: [
        { h: "Key assertions", t: "Receivables are an asset, so the main risks are **existence** and **valuation** (overstatement). For revenue, **occurrence** and **cut-off**; **completeness** matters where sales could be left out." },
        { h: "Confirmation", t: "A **receivables circularisation**: with the client's permission, the auditor sends requests to a sample of customers and **controls the sending and replies**. Replies come straight back to the auditor: strong external evidence of **existence**." },
        { h: "Positive or negative", t: "A **positive** request asks for a reply in every case. A **negative** one asks for a reply only on disagreement: weaker, used only for many small, similar balances with **low risk** and good controls." },
        { h: "No reply or a difference", t: "For **non-replies**, use alternative work: **after-date cash** receipts, sales invoices, dispatch notes and orders. For **differences**, investigate: cash or goods in transit (timing), disputes, or errors." },
        { h: "Valuation", t: "Review the **aged receivables** listing for old balances; test **after-date receipts**; discuss doubtful balances and read correspondence; recalculate the **allowance** and judge it against past write-offs; check credit notes after the year end." },
        { h: "Revenue", t: "**Occurrence**: vouch sales in the ledger back to orders and dispatch notes. **Completeness**: trace dispatch notes forward to invoices and the ledger. **Analytical review**: compare monthly sales, margins and prices with budget and last year." },
        { h: "Cut-off", t: "Take dispatch notes from **just before and just after** the year end and check each sale is recorded in the right period. Credit notes issued after the year end may show sales **recorded too early**." },
        { h: "Prepayments", t: "Recalculate each prepayment from the **invoice** and the period it covers; compare with last year and expectations; check the expense in profit or loss is reduced by the right amount." }
      ],
      visual: {
        kind: "flow", title: "Direction of testing revenue",
        steps: [
          { h: "Customer order", t: "The sale starts here" },
          { h: "Dispatch note", t: "Goods leave: the point of sale for most sellers" },
          { h: "Sales invoice", t: "Billed to the customer" },
          { h: "Sales ledger", t: "Recorded as revenue and a receivable" },
          { h: "Two directions", t: "Forwards tests completeness; backwards from the ledger tests occurrence" }
        ]
      },
      terms: [
        { t: "Receivables circularisation", d: "Sending confirmation requests to customers so they confirm their balances directly to the auditor." },
        { t: "Positive confirmation", d: "A request asking the customer to reply in every case, either agreeing the balance or giving the correct one." },
        { t: "Negative confirmation", d: "A request asking the customer to reply only if they disagree with the balance shown." },
        { t: "After-date cash testing", d: "Checking cash received from customers after the year end against the balances they owed at the year end." },
        { t: "Aged receivables analysis", d: "A listing of customer balances split by how long each amount has been owed." },
        { t: "Allowance for receivables", d: "An amount set against receivables for balances that may not be collected." }
      ],
      example: {
        scenario: "Of 50 positive confirmations sent for Aldwyke Co, 41 agreed, 6 did not reply and 3 showed lower balances. One customer, owing $18,000, disputes a faulty delivery.",
        steps: [
          "Agreed replies: strong evidence that 41 balances exist.",
          "Non-replies: test cash received after the year end; for unpaid amounts, inspect invoices, dispatch notes signed by the customer and orders.",
          "Lower balances: check whether cash or returned goods were in transit at the year end; if so, the difference is timing.",
          "Disputed $18,000: read the correspondence and credit notes after the year end; if a credit is likely, the balance is overstated and an allowance or adjustment is needed."
        ],
        answer: "Confirmations support existence, but each non-reply and difference must be followed up, and the dispute points to a possible valuation adjustment."
      },
      traps: [
        { wrong: "A confirmation proves the balance will be paid.", right: "It shows the customer accepts the debt (existence), not that it will be paid; after-date cash tests valuation." },
        { wrong: "The client can post the confirmation requests.", right: "The auditor keeps control of sending and receiving so replies cannot be altered." },
        { wrong: "Tracing from the ledger to dispatch notes tests completeness.", right: "That tests occurrence; completeness starts from the dispatch notes." },
        { wrong: "Negative requests are as strong as positive ones.", right: "Silence may just mean the request was ignored; negative requests are weaker." }
      ],
      check: {
        q: "Which procedure gives the best evidence that a year-end receivable will be collected?",
        options: ["Cash received from the customer after the year end", "A confirmation from the customer", "The sales invoice"],
        answer: 0,
        why: "Payment after the year end shows the balance was recoverable. A confirmation supports existence, and an invoice shows a sale was billed."
      }
    },
    d4b: {
      cap: "The inventory count",
      tldr: "The auditor attends the count to check it is well run, test counts both ways, note damaged goods and record cut-off details.",
      icon: "factory",
      points: [
        { h: "Why attend", t: "When inventory is **material**, the auditor attends the count, if practicable, to get evidence of its **existence and condition**: observing the count, inspecting the goods and making **test counts**." },
        { h: "Before the count", t: "Read the client's **count instructions**, review last year's papers, learn the sites and kinds of inventory, find out about goods held for others, and plan staff and any experts needed." },
        { h: "Good instructions", t: "Count teams of **two**, at least one independent of the stores; the area **tagged or marked** when counted; **pre-numbered** count sheets in ink; no movements during the count; **damaged** and third-party goods marked; sheets collected and checked." },
        { h: "Test counts", t: "From the **count sheets to the floor** tests **existence**; from the **floor to the count sheets** tests **completeness**. Differences are investigated with the client and recounted." },
        { h: "Condition and others", t: "Note **damaged, old or slow-moving** items for the valuation work. Check goods held **for third parties** are kept apart and left out of the count." },
        { h: "Cut-off", t: "Record the **last goods received note** and **last dispatch note** numbers before the count. At the final audit, check goods in and out before the count are in the records and those after are not." },
        { h: "After the count", t: "Trace the test counts to the **final inventory listing**; check copies of the sheets agree with the final ones (none added or removed); follow up differences and cut-off." },
        { h: "Continuous counting", t: "Under **perpetual inventory**, the client counts lines through the year. The auditor attends **one or more** counts, checks **every line is counted** at least once a year, and that **differences** are investigated and the records corrected." }
      ],
      visual: {
        kind: "compare", title: "Test counts in two directions",
        cols: ["From", "To", "Tests"],
        rows: [
          { h: "Sheet to floor", cells: ["Count sheets", "Goods in the warehouse", "Existence"] },
          { h: "Floor to sheet", cells: ["Goods in the warehouse", "Count sheets", "Completeness"] }
        ]
      },
      terms: [
        { t: "Inventory count", d: "The client's physical counting of all inventory held, usually at or near the year end." },
        { t: "Test count", d: "An auditor's own count of selected inventory lines, compared with the client's count records." },
        { t: "Perpetual inventory", d: "A system that keeps running records of inventory and counts lines in turn through the year." },
        { t: "Cut-off", d: "Recording transactions in the period in which they actually happen, especially around the year end." },
        { t: "Goods received note", d: "A document prepared when goods arrive, showing what was received and when." },
        { t: "Goods dispatched note", d: "A document prepared when goods leave, showing what was sent and when." }
      ],
      example: {
        scenario: "At Brenvale Co's count, the auditor sees one team of one storekeeper counting alone, a pallet marked 'held for Coldry Ltd' within the counted area, and dust-covered boxes of an old product line.",
        steps: [
          "A storekeeper counting alone breaks the two-person, independent team rule: the auditor raises it with the count supervisor and increases test counts in that area.",
          "The third-party pallet must be kept out of Brenvale's inventory: the auditor notes it and later checks it is not on the final listing.",
          "The old product line is noted for the valuation work: is its net realisable value below cost?",
          "The auditor records the last dispatch and receipt note numbers for cut-off testing."
        ],
        answer: "The count visit gives evidence of existence, completeness and condition, and gathers the details the final audit needs for cut-off and valuation."
      },
      traps: [
        { wrong: "The auditor counts all the inventory.", right: "The client counts; the auditor observes and makes test counts." },
        { wrong: "Sheet-to-floor counts test completeness.", right: "They test existence; floor-to-sheet tests completeness." },
        { wrong: "Under perpetual inventory there is no need to attend.", right: "The auditor attends at least one count during the year and tests the system." },
        { wrong: "Cut-off can be tested without notes from the count.", right: "Recording the last note numbers at the count is what makes cut-off testing possible." }
      ],
      check: {
        q: "The auditor picks a box from a shelf and checks it is on the count sheets. What does this test?",
        options: ["Existence", "Completeness", "Valuation"],
        answer: 1,
        why: "Starting from the physical goods and checking they are recorded tests that nothing has been left out: completeness."
      }
    },
    d4c: {
      cap: "Valuing inventory",
      tldr: "Inventory is valued at the lower of cost and net realisable value; inventory held by others is confirmed with the holder or inspected.",
      icon: "coins",
      points: [
        { h: "The rule", t: "IAS 2: inventory is measured at the **lower of cost and net realisable value** (NRV), item by item or for groups of similar items. NRV is the expected **selling price less costs to complete and sell**." },
        { h: "Testing cost", t: "Raw materials: agree cost to recent **purchase invoices**. Work in progress and finished goods: agree labour to **payroll**, materials to invoices, and check **overheads** are production ones based on **normal capacity**." },
        { h: "What cost leaves out", t: "**Selling costs**, **storage** (unless needed in production), **abnormal waste** and **general admin** overheads are not part of cost. Check none is in the costing." },
        { h: "Testing NRV", t: "Compare cost with **sales prices after the year end** less costs to sell; review **aged inventory** and slow-moving reports; follow up damaged and old items noted at the count; discuss obsolete lines with management." },
        { h: "Work in progress", t: "Estimating how complete WIP is takes judgement: compare with production records, observe at the count, or use an **expert** for specialist work such as long contracts." },
        { h: "Held by others", t: "Inventory in a **third party's** warehouse is material? Get an **external confirmation** from the holder, and/or **inspect** it there, or attend its count, review the holder's controls, or inspect documents such as warehouse receipts." },
        { h: "Other evidence", t: "Agree the **final listing** to the count records and ledger; cast it and recalculate quantity x price; perform **analytical review** of inventory days and gross margin to spot over- or undervaluation." }
      ],
      visual: {
        kind: "compare", title: "Lower of cost and NRV",
        cols: ["Cost", "NRV"],
        rows: [
          { h: "Made of", cells: ["Purchase, conversion and other costs to bring here", "Selling price less costs to finish and sell"] },
          { h: "Evidence", cells: ["Invoices, payroll, overhead workings", "After-date sales invoices, price lists"] },
          { h: "Red flags", cells: ["Selling or admin costs included", "Old, damaged or slow-moving lines"] }
        ]
      },
      terms: [
        { t: "Net realisable value", d: "The estimated selling price of inventory in the ordinary course of business, less the estimated costs to complete and sell it." },
        { t: "Cost of inventory", d: "All costs of buying and making inventory and bringing it to its present location and condition." },
        { t: "Normal capacity", d: "The production expected on average over several periods in normal conditions, used to absorb fixed production overheads." },
        { t: "Slow-moving inventory", d: "Inventory that is selling more slowly than expected, which may need writing down below cost." },
        { t: "External confirmation", d: "Audit evidence obtained as a direct written reply to the auditor from a third party." }
      ],
      example: {
        scenario: "Corvalla Co holds 600 units of a fabric line costing $40 a unit. After the year end the line sold at $45 a unit, with a sales commission of $8 a unit. The line has not been written down.",
        steps: [
          "Cost per unit: agree $40 to recent purchase invoices: $24,000 in total.",
          "NRV per unit: $45 selling price less $8 commission = $37, from after-date sales invoices and the commission terms.",
          "NRV of $37 is below cost of $40, so value at $37: 600 x $37 = $22,200.",
          "Overstatement: $24,000 − $22,200 = $1,800, recorded as a misstatement and checked for similar lines."
        ],
        answer: "The line is overstated by $1,800; the auditor asks for it to be written down and extends testing to other lines selling near cost."
      },
      traps: [
        { wrong: "NRV is the selling price.", right: "NRV is the selling price less the costs to complete and sell." },
        { wrong: "All overheads go into inventory cost.", right: "Only production overheads, at normal capacity; selling and admin costs are excluded." },
        { wrong: "Inventory held by others is not the auditor's concern.", right: "If material, the auditor confirms it with the holder or inspects it." },
        { wrong: "The lower of cost and NRV is judged on total inventory.", right: "It is applied item by item or to groups of similar items." }
      ],
      check: {
        q: "Which evidence best supports the net realisable value of finished goods?",
        options: ["Purchase invoices for materials", "Sales invoices after the year end", "The count sheets"],
        answer: 1,
        why: "NRV depends on the selling price actually achieved, which after-date sales invoices show. Purchase invoices support cost; count sheets support quantity."
      }
    },
    d4d: {
      cap: "Payables and costs",
      tldr: "Payables are tested for understatement: supplier statements, a search for unrecorded liabilities, then accruals, purchases and payroll.",
      icon: "layers",
      points: [
        { h: "Key assertion", t: "Liabilities are more likely **understated**, so **completeness** is the main risk. Tests start from sources **outside the ledger**: supplier statements, after-date payments, goods received notes." },
        { h: "Supplier statements", t: "**Reconcile** supplier statements to the payables ledger for a sample of suppliers, including **small and nil balances** and major suppliers. Differences: goods or cash in transit, or missing invoices." },
        { h: "Confirmations", t: "Where statements are not available or risk is high, send **confirmation requests** to suppliers. Choose by **volume of trade**, not by year-end balance, so that understated balances are not missed." },
        { h: "Unrecorded liabilities", t: "**Search for unrecorded liabilities**: review **payments after the year end** and invoices received after it, and check goods received before the year end not yet invoiced are **accrued**." },
        { h: "Cut-off", t: "Take **goods received notes** from just before and after the year end: goods in before it must be in purchases and payables (or accruals); those after must not." },
        { h: "Accruals", t: "Recalculate accruals using **after-date invoices** or contracts; compare with last year and expected expenses; check for missing accruals such as utilities, interest and audit fees." },
        { h: "Purchases and expenses", t: "**Analytical review** of costs month by month and against last year and budget; vouch a sample of purchases to **invoices and goods received notes**; check expenses are not capital items." },
        { h: "Payroll", t: "**Proof in total**: headcount x average pay compared with the wages cost; agree pay to the payroll and **contracts**; recalculate tax deductions; agree payroll tax owed to **after-date payment**; check joiners and leavers." }
      ],
      visual: {
        kind: "compare", title: "Sources for testing completeness of payables",
        cols: ["Starts from", "Finds"],
        rows: [
          { h: "Supplier statements", cells: ["The supplier's own record", "Missing invoices, goods in transit"] },
          { h: "After-date payments", cells: ["Cash paid after the year end", "Liabilities owed at the year end"] },
          { h: "Goods received notes", cells: ["Goods in before the year end", "Purchases not invoiced or accrued"] },
          { h: "Confirmations", cells: ["Suppliers chosen by trade volume", "Balances left out or understated"] }
        ]
      },
      terms: [
        { t: "Supplier statement reconciliation", d: "Agreeing the balance on a supplier's statement to the client's payables ledger and explaining the differences." },
        { t: "Search for unrecorded liabilities", d: "Procedures after the year end, such as reviewing payments and invoices, to find liabilities left out at the year end." },
        { t: "Accrual", d: "An expense incurred in the period that has not yet been invoiced or paid, recorded as a liability." },
        { t: "Proof in total", d: "An analytical procedure that builds an expected total, such as wages from headcount and pay rates, and compares it with the recorded figure." }
      ],
      example: {
        scenario: "Dunmarra Co's ledger shows $42,000 owed to Fenlow Ltd at the year end. Fenlow's statement shows $57,500.",
        steps: [
          "Difference: $15,500 to explain.",
          "Goods received notes show $12,000 of goods arrived on the last day of the year; the invoice was posted after the year end: an unrecorded liability.",
          "A $3,500 payment was sent on the last day and reached Fenlow after the year end: cash in transit, a timing difference.",
          "The $12,000 should have been accrued or recorded in payables at the year end."
        ],
        answer: "Payables are understated by $12,000, a misstatement to record; the cash in transit is a valid reconciling item."
      },
      traps: [
        { wrong: "Choose suppliers with the largest balances to confirm.", right: "An understated payable shows a small balance; choose by trade volume, including nil balances." },
        { wrong: "Vouching ledger balances to invoices tests completeness.", right: "Starting from the ledger cannot find items left out of it." },
        { wrong: "Supplier statements are weaker than the client's ledger.", right: "They come from a third party, so they are more reliable, though not sent direct to the auditor." },
        { wrong: "Payroll needs only a test of the bank payment.", right: "Agree pay to contracts and payroll, recalculate deductions and check tax owed is paid." }
      ],
      check: {
        q: "Which procedure is most likely to find an unrecorded payable?",
        options: ["Reviewing payments made after the year end", "Agreeing ledger balances to invoices", "Casting the payables listing"],
        answer: 0,
        why: "Payments after the year end can reveal amounts that were owed at the year end but never recorded. Starting from the ledger cannot find what is missing from it."
      }
    },
    d4e: {
      cap: "Bank and cash",
      tldr: "A bank confirmation letter, sent and received by the auditor, and a tested bank reconciliation are the core evidence; cash is counted.",
      icon: "shield",
      points: [
        { h: "Bank confirmation", t: "The auditor sends a **bank confirmation letter** with the client's written authority, and the bank replies **directly to the auditor**. It covers balances, **loans**, interest, **security** given, guarantees and other facilities." },
        { h: "Using the reply", t: "Agree every account in the reply to the client's records; look for **accounts not recorded**, charges over assets for disclosure, and loans to test with non-current liabilities." },
        { h: "The reconciliation", t: "Obtain the client's **bank reconciliation**; cast it; agree the bank balance to the **confirmation** and statement, and the cash book balance to the ledger." },
        { h: "Reconciling items", t: "**Unpresented cheques**: trace to **after-date bank statements** and check dates show they were sent before the year end. **Outstanding lodgements**: should clear within a few days; check paying-in slips." },
        { h: "Warning signs", t: "Lodgements that clear late, or cheques held back to improve the balance (**window dressing**), old reconciling items and round-sum transfers all need explanation." },
        { h: "Cash in hand", t: "Where material or risky, **count cash** at the year end with the custodian present, agree to the **petty cash book**, and check vouchers for spending. Unannounced counts help where fraud is a risk." },
        { h: "Presentation", t: "Check overdrafts are shown as **liabilities** and not netted against positive balances unless a right of set-off exists; check **restricted cash** and disclosures of security." }
      ],
      visual: {
        kind: "flow", title: "Testing a bank reconciliation",
        steps: [
          { h: "Bank balance", t: "Agree to the bank confirmation and statement" },
          { h: "Unpresented cheques", t: "Clear on after-date statements; dated before the year end" },
          { h: "Outstanding lodgements", t: "Clear within days; check paying-in slips" },
          { h: "Cash book balance", t: "Agree to the general ledger and the financial statements" }
        ]
      },
      terms: [
        { t: "Bank confirmation letter", d: "A request, authorised by the client, for the bank to confirm balances and other arrangements directly to the auditor." },
        { t: "Bank reconciliation", d: "A statement explaining the difference between the balance in the client's cash book and the balance on the bank statement." },
        { t: "Unpresented cheque", d: "A cheque recorded in the cash book that the bank had not yet paid at the reconciliation date." },
        { t: "Outstanding lodgement", d: "Money paid in and recorded in the cash book that the bank had not yet credited at the reconciliation date." },
        { t: "Window dressing", d: "Making the year-end position look better than it is, for example by holding back payments until after the year end." }
      ],
      example: {
        scenario: "Elstanton Co's reconciliation at 31 December shows unpresented cheques of $84,000. Most cleared in early January, but $60,000 of them cleared only on 25 February.",
        steps: [
          "Normal: cheques sent before the year end usually clear within one or two weeks.",
          "Unusual: $60,000 clearing in late February suggests the cheques were written but not sent until much later.",
          "Effect: if held back, cash and payables are both understated by $60,000 at the year end.",
          "Procedure: inspect the remittance advices and supplier statements to see when the suppliers received payment."
        ],
        answer: "Late-clearing cheques point to window dressing; if confirmed, the cheques should be added back to cash and payables."
      },
      traps: [
        { wrong: "The client can send the bank letter.", right: "The client authorises it, but the auditor sends it and receives the reply." },
        { wrong: "The bank letter covers only balances.", right: "It also confirms loans, security, guarantees and other facilities." },
        { wrong: "An outstanding lodgement that clears weeks later is fine.", right: "It should clear in days; a long delay suggests the money was not banked by the year end." },
        { wrong: "Overdrafts can always be netted against cash.", right: "Only where a legal right of set-off exists and is intended to be used." }
      ],
      check: {
        q: "Where should the bank send its reply to the confirmation letter?",
        options: ["To the client's finance director", "Directly to the auditor", "To the audit committee"],
        answer: 1,
        why: "A reply sent straight to the auditor cannot be altered by the client, which makes it reliable external evidence."
      }
    },
    d4f: {
      cap: "Non-current assets",
      tldr: "Test that assets exist and are owned, additions and disposals are right, depreciation is reasonable and intangibles meet IAS 38.",
      icon: "building",
      points: [
        { h: "Start with the register", t: "Obtain the **non-current asset register**, cast it and agree its total to the **general ledger** and financial statements. It is the population for most tests." },
        { h: "Existence and completeness", t: "**Existence**: pick assets from the register and **inspect** them. **Completeness**: pick assets seen on site and trace them to the register." },
        { h: "Rights", t: "**Ownership**: inspect **title deeds**, vehicle registration documents and purchase invoices in the client's name. Check for assets held under leases and any **charges** in the bank letter." },
        { h: "Additions", t: "Vouch to **invoices** for cost; check they are **capital, not repairs**; check authorisation in **board minutes**; check depreciation starts from the right date." },
        { h: "Disposals", t: "Agree **proceeds** to the sale agreement and bank; check the asset is **removed** from the register; **recalculate** the gain or loss: proceeds less carrying amount." },
        { h: "Depreciation", t: "Review **useful lives and methods** for reasonableness: frequent gains or losses on disposal suggest wrong lives; recalculate a sample; compare the charge with last year as an analytical review." },
        { h: "Revaluation and impairment", t: "Revalued assets: inspect the **valuer's report** and assess the valuer's **competence and objectivity** (a management's expert); check all assets of the class are revalued. Look for **impairment** signs: damage, idle assets, falling demand." },
        { h: "Intangibles", t: "**Development costs**: check the IAS 38 criteria (technical feasibility, intention and ability to use or sell, probable future benefits, resources, reliable cost) are met; agree costs to time sheets and invoices; check **amortisation** starts on use." }
      ],
      visual: {
        kind: "compare", title: "Assertions and procedures for non-current assets",
        cols: ["Procedure", "Evidence"],
        rows: [
          { h: "Existence", cells: ["Register to the asset", "Physical inspection"] },
          { h: "Completeness", cells: ["Asset on site to the register", "Entry in the register"] },
          { h: "Rights and obligations", cells: ["Inspect documents of title", "Title deeds, registration documents, invoices"] },
          { h: "Accuracy and valuation", cells: ["Recalculate, review lives", "Invoices, valuer's report"] },
          { h: "Classification", cells: ["Review additions and repairs", "Invoices, board minutes"] }
        ]
      },
      terms: [
        { t: "Non-current asset register", d: "A detailed record of each non-current asset held, with its cost, depreciation, location and other details." },
        { t: "Carrying amount", d: "An asset's cost or valuation less accumulated depreciation and impairment." },
        { t: "Capital expenditure", d: "Spending that buys or improves a non-current asset and is recorded as an asset, not an expense." },
        { t: "Development costs", d: "Costs of applying research to plan or design new products, recorded as an asset only when IAS 38's criteria are met." },
        { t: "Impairment", d: "A fall in an asset's recoverable amount below its carrying amount." },
        { t: "Management's expert", d: "A person with expertise outside accounting or auditing whose work the client uses to prepare its financial statements." }
      ],
      example: {
        scenario: "Faldrin Co shows a $90,000 loss on scrapping a machine bought four years ago for $300,000 and depreciated over 10 years straight line, with no residual value. Three similar machines were scrapped this year, all at large losses.",
        steps: [
          "Recalculate: carrying amount = $300,000 − (4 x $30,000) = $180,000; the loss implies proceeds of $90,000; agree them to the sale documents.",
          "Pattern: large losses on several disposals suggest the 10-year life is too long.",
          "Procedure: discuss the useful life with the production director, compare with how long machines really last, and recalculate depreciation on the remaining machines with a shorter life.",
          "Consider whether the remaining similar machines are impaired."
        ],
        answer: "The disposals suggest depreciation has been too low; the auditor tests whether the useful lives, and so the carrying amounts, of similar machines are overstated."
      },
      traps: [
        { wrong: "Inspecting an asset proves the client owns it.", right: "Inspection shows existence; title deeds and invoices show ownership." },
        { wrong: "Register-to-asset tests completeness.", right: "It tests existence; asset-to-register tests completeness." },
        { wrong: "A valuer's report can be accepted as it is.", right: "The auditor assesses the valuer's competence, objectivity and assumptions." },
        { wrong: "All development spending is an asset.", right: "Only once every IAS 38 criterion is met; before that it is an expense." }
      ],
      check: {
        q: "Which document best shows that the client owns a building?",
        options: ["The asset register", "The title deeds", "A physical inspection"],
        answer: 1,
        why: "Title deeds show legal ownership. The register is the client's own record, and an inspection proves only that the building exists."
      }
    },
    d4g: {
      cap: "Loans and provisions",
      tldr: "Agree loans to agreements and the bank and test covenants; test provisions against IAS 37 with legal letters, minutes and later events.",
      icon: "warning",
      points: [
        { h: "Loans", t: "Agree balances to the **loan agreement** and **bank confirmation**; agree new loans to cash received and repayments to the cash book; **recalculate interest** and check accrued interest." },
        { h: "Terms and covenants", t: "Read the agreement for **covenants** (such as a maximum gearing) and check compliance: a breach may make the loan repayable on demand, a **going concern** issue. Check the split between **current and non-current**." },
        { h: "Disclosure", t: "Check the financial statements disclose interest rates, repayment dates, **security** given (match to the bank letter) and the maturity of borrowings." },
        { h: "The IAS 37 test", t: "Recognise a **provision** when there is a **present obligation** from a **past event**, an outflow is **probable**, and a **reliable estimate** can be made. A **contingent liability** (possible, not probable) is disclosed unless **remote**." },
        { h: "Finding them", t: "Review **board minutes**, **legal fees** in expenses and correspondence; ask management; review **after-date payments and events**; for warranties, compare claims with past rates." },
        { h: "Legal matters", t: "With the client's permission, write to the **client's lawyers** to confirm the status of claims, likely outcomes and costs. If management refuses, it is a **limitation on scope**." },
        { h: "Measuring them", t: "Recalculate the estimate; assess the **assumptions** against past experience and after-date settlements; check the **best estimate** and any discounting; obtain a **written representation** on completeness of claims." }
      ],
      visual: {
        kind: "flow", title: "IAS 37: provision or disclosure?",
        steps: [
          { h: "Present obligation?", t: "From a past event, legal or constructive" },
          { h: "Outflow probable?", t: "More likely than not: provide, if reliable estimate" },
          { h: "Only possible?", t: "Contingent liability: disclose in a note" },
          { h: "Remote?", t: "No provision and no disclosure" }
        ]
      },
      terms: [
        { t: "Provision", d: "A liability of uncertain timing or amount, recognised when an obligation, a probable outflow and a reliable estimate exist." },
        { t: "Contingent liability", d: "A possible obligation, or one whose outflow is not probable or cannot be measured reliably, disclosed rather than recognised." },
        { t: "Loan covenant", d: "A condition in a loan agreement, such as a ratio the borrower must keep, whose breach can let the lender demand repayment." },
        { t: "Legal letter", d: "A request, sent with the client's permission, asking the client's lawyers to confirm the status of claims against the client." },
        { t: "Constructive obligation", d: "An obligation created by an entity's own past practice or public statements, which others can reasonably expect it to meet." }
      ],
      example: {
        scenario: "A former customer is suing Galbreth Co for $400,000 over a fire caused by a faulty heater it sold. The finance director has made no provision, saying the case will be settled.",
        steps: [
          "Obligation and past event: the sale of the heater and the fire.",
          "Evidence: with permission, ask the client's lawyers for their view of the likely outcome and amount; read board minutes and correspondence.",
          "After the year end: check for any settlement offer or payment, which gives evidence of the amount at the year end.",
          "If an outflow is probable, a provision at the best estimate is needed; if only possible, disclosure as a contingent liability."
        ],
        answer: "'It will be settled' suggests a payment is probable, so a provision is likely needed; the lawyers' reply and any settlement decide the amount."
      },
      traps: [
        { wrong: "A possible loss is always provided for.", right: "Only probable outflows are provided; possible ones are disclosed; remote ones are ignored." },
        { wrong: "The auditor writes to the client's lawyers without asking.", right: "The client's permission is needed; a refusal limits the scope of the audit." },
        { wrong: "All of a loan is non-current if its term is long.", right: "Amounts due within 12 months are current, and a covenant breach may make all of it current." },
        { wrong: "A written representation is enough evidence for a provision.", right: "It supports completeness of claims but cannot replace evidence of the amount." }
      ],
      check: {
        q: "A claim against a client is possible but not probable. How should it be treated?",
        options: ["Provided for", "Disclosed as a contingent liability", "Ignored"],
        answer: 1,
        why: "Under IAS 37 a possible outflow is not recognised; it is disclosed as a contingent liability unless the possibility of an outflow is remote."
      }
    },
    d4h: {
      cap: "Equity and directors",
      tldr: "Agree share capital and reserves to records, minutes and cash; check dividends are lawful; test that directors' pay is fully disclosed.",
      icon: "people",
      points: [
        { h: "Share capital", t: "Agree share capital to the **register of members** and the company's constitution; agree any **new issue** to **board minutes**, the cash received and the filing with the registry; check the split between **nominal value and share premium**." },
        { h: "Reserves", t: "Agree opening reserves to last year's financial statements; agree the **movements** (profit, dividends, revaluations) to supporting workings; check each reserve is used only as the law allows." },
        { h: "Dividends", t: "Agree dividends paid to **board minutes** and the **bank**; check they were paid from **distributable profits**, as the law requires; check dividends declared after the year end are disclosed, not accrued." },
        { h: "Directors' pay", t: "Agree salaries, bonuses and benefits to **payroll records**, **service contracts** and **board minutes**; recalculate bonuses against the agreed targets; agree to the disclosure note." },
        { h: "Completeness", t: "Directors' pay is a **sensitive** disclosure: materiality is low. Review minutes and expense claims for hidden benefits, compare with last year, and obtain a **written representation** that the disclosure is complete." },
        { h: "Related matters", t: "Loans or other dealings with directors are **related party** transactions to disclose; read minutes and the register of interests, and ask directors to confirm their interests." }
      ],
      visual: {
        kind: "compare", title: "Evidence for equity and directors' pay",
        cols: ["Main evidence", "Key check"],
        rows: [
          { h: "Share capital", cells: ["Register of members, minutes, filings", "New issues agreed to cash"] },
          { h: "Share premium", cells: ["Issue price and nominal value", "Split recorded correctly"] },
          { h: "Dividends", cells: ["Board minutes, bank statements", "Paid from distributable profits"] },
          { h: "Directors' pay", cells: ["Payroll, contracts, minutes", "Disclosure complete; representation obtained"] }
        ]
      },
      terms: [
        { t: "Register of members", d: "The company's statutory record of its shareholders and the shares each holds." },
        { t: "Share premium", d: "The amount received for shares above their nominal value." },
        { t: "Distributable profits", d: "Accumulated realised profits less accumulated realised losses, from which dividends may lawfully be paid." },
        { t: "Directors' remuneration", d: "All pay, bonuses, benefits and pension contributions given to directors for their services." }
      ],
      example: {
        scenario: "During the year Hollandby Co issued 200,000 $1 shares at $3.50 each. Share capital rose by $700,000 and share premium was unchanged.",
        steps: [
          "Agree the issue to the board minutes and the cash received: 200,000 x $3.50 = $700,000.",
          "Split: nominal value 200,000 x $1 = $200,000 to share capital; premium 200,000 x $2.50 = $500,000 to share premium.",
          "Misstatement: share capital is overstated by $500,000 and share premium understated by the same amount.",
          "Agree the new shares to the register of members and the filing with the registry."
        ],
        answer: "Total equity is right, but $500,000 must move from share capital to share premium: a classification misstatement."
      },
      traps: [
        { wrong: "Share capital is the cash received from an issue.", right: "Share capital is the nominal value; anything above it is share premium." },
        { wrong: "A dividend declared after the year end is a year-end liability.", right: "It is disclosed, not accrued, as no obligation existed at the year end." },
        { wrong: "Directors' pay is tested only against overall materiality.", right: "It is sensitive, so even small errors in its disclosure can be material by nature." },
        { wrong: "Dividends can be paid from any reserve.", right: "Only from distributable profits, as the law sets out." }
      ],
      check: {
        q: "Which record best supports the number of shares in issue?",
        options: ["The register of members", "The cash book", "The sales ledger"],
        answer: 0,
        why: "The register of members is the statutory record of who holds the company's shares and how many."
      }
    }
  },
  questions: [], mtq: [], cr: [] };
