// ACCA AA part D4: Auditing the figures in the accounts. Original content (see acca/tools/FORMAT.md).
(window.ACCA_AA_DATA = window.ACCA_AA_DATA || {}).d4 = {
  lessons: {
    d4a: {
      cap: "Receivables and sales",
      tldr: "Confirm balances, test cut-off and after-date cash, judge the allowance, and test revenue both ways: occurrence and completeness.",
      icon: "money",
      points: [
        { h: "Key assertions", t: "Receivables are an asset, so the main risks are **existence** and **valuation** (overstatement). For revenue, **occurrence** and **cut-off**; **completeness** matters where sales could be left out." },
        { h: "Confirmation", t: "A **receivables circularisation**: with the client's permission the auditor sends requests to sampled customers and **controls sending and replies**: external evidence of **existence**. **Positive** requests beat **negative** ones, which suit only many small, low-risk balances." },
        { h: "Other receivables", t: "**Trade discount or rebate due**: recalculate from the supplier agreement and qualifying purchases; agree to the supplier's statement, credit note or after-date receipt. **Insurance claim**: read insurer's letters accepting it; agree cash received after the year end." },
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
        scenario: "Of 50 positive confirmations sent for Aldrevin Co, 41 agreed, 6 did not reply and 3 showed lower balances. One customer, owing $18,000, disputes a faulty delivery.",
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
        { wrong: "Negative requests are as strong as positive ones.", right: "Silence may just mean the request was ignored; negative requests are weaker." },
        { wrong: "Ask the client's lawyers, or the insurer, to confirm an insurance claim receivable.", right: "Lawyers do not decide what an insurer pays, and insurers rarely confirm an open claim: use the claim correspondence and cash received after the year end." }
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
        scenario: "At Brenquist Co's count, the auditor sees one team of one storekeeper counting alone, a pallet marked 'held for Coldrane Ltd' within the counted area, and dust-covered boxes of an old product line.",
        steps: [
          "A storekeeper counting alone breaks the two-person, independent team rule: the auditor raises it with the count supervisor and increases test counts in that area.",
          "The third-party pallet must be kept out of Brenquist's inventory: the auditor notes it and later checks it is not on the final listing.",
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
        { h: "Close to cost", t: "**Standard cost** or the **retail method** may be used only if the result **approximates cost**. Check standards are reviewed and updated, compare them with recent invoices and payroll, and investigate large **variances**; for the retail method, test the margin used." },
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
        scenario: "Dunmarra Co's ledger shows $42,000 owed to Fenquay Ltd at the year end. Fenquay's statement shows $57,500.",
        steps: [
          "Difference: $15,500 to explain.",
          "Goods received notes show $12,000 of goods arrived on the last day of the year; the invoice was posted after the year end: an unrecorded liability.",
          "A $3,500 payment was sent on the last day and reached Fenquay after the year end: cash in transit, a timing difference.",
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
        scenario: "Elstavri Co's reconciliation at 31 December shows unpresented cheques of $84,000. Most cleared in early January, but $60,000 of them cleared only on 25 February.",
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
        { h: "Register, existence, completeness", t: "Cast the **non-current asset register** and agree it to the **general ledger**: it is the population. **Existence**: pick assets from the register and **inspect** them. **Completeness**: trace assets seen on site to the register." },
        { h: "Part exchange", t: "An asset bought by **trading in** an old one costs the **fair value** of all given: cash plus the trade-in. Agree both to the supplier's invoice and bank; remove the old asset, using the allowance as **disposal proceeds**." },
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
        { wrong: "All development spending is an asset.", right: "Only once every IAS 38 criterion is met; before that it is an expense." },
        { wrong: "Depreciation on an addition starts the month after purchase.", right: "Follow the policy: with a full month in the month of purchase, a machine bought on 20 April with a 31 December year end is charged for 9 months." },
        { wrong: "A part-exchanged asset is recorded at the cash paid.", right: "Its cost is the fair value of the consideration: the cash plus the fair value of the asset traded in." }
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
        scenario: "During the year Hollvenda Co issued 200,000 $1 shares at $3.50 each. Share capital rose by $700,000 and share premium was unchanged.",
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
  questions: [
    {
      id: "d4a-01", o: "d4a", type: "mc", marks: 2, diff: 1,
      stem: "Which assertion about trade receivables does a positive confirmation from a customer mainly support?",
      options: ["Valuation", "Existence", "Completeness", "Presentation"],
      answer: 1,
      wrong: { 0: "A customer may accept a debt it cannot pay; valuation needs after-date cash and the allowance review.", 2: "Confirmations are sent for recorded balances, so they cannot find balances left out.", 3: "Presentation is about how the balance is shown, which a customer cannot confirm." },
      why: "A customer agreeing the balance directly to the auditor is strong external evidence that the debt exists and is owed to the client. It says little about whether the customer will pay.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4a-02", o: "d4a", type: "mc", marks: 2, diff: 2,
      stem: "In which situation would negative confirmation requests alone be most appropriate for receivables?",
      options: [
        "A few large balances with a history of disputes",
        "Many small, similar balances at low risk",
        "Balances with customers who rarely answer letters",
        "A new client whose credit control has not been tested"
      ],
      answer: 1,
      wrong: { 0: "Large, disputed balances need positive replies; silence would give no comfort.", 2: "If customers ignore requests, silence means nothing, so negative requests are useless.", 3: "Untested controls mean the risk is not known to be low, so stronger evidence is needed." },
      why: "Negative requests ask for a reply only on disagreement, so silence is weak evidence. They suit a large population of small, similar balances where the risk is low, controls work and few exceptions are expected.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4a-03", o: "d4a", type: "mr", marks: 2, diff: 2,
      stem: "Three customers of Ashvorne Co did not reply to positive confirmation requests. Which TWO procedures are suitable alternatives?",
      options: [
        "Agree cash received after the year end to the balances",
        "Ask the client's sales staff to telephone the customers",
        "Inspect sales invoices and dispatch notes signed by the customers",
        "Accept the balances as no disagreement was received",
        "Send negative requests instead"
      ],
      answer: [0, 2],
      wrong: { 1: "Calls by the client's staff are not independent evidence obtained by the auditor.", 3: "Silence on a positive request gives no evidence; a reply was required.", 4: "A negative request would be weaker still; the non-reply already shows customers may not answer." },
      why: "For non-replies the auditor seeks other evidence of existence: payments received after the year end, and the documents behind the balance, such as invoices, signed dispatch notes and orders.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4a-04", o: "d4a", type: "match", marks: 2, diff: 2,
      stem: "Match each procedure on Bellmonte Co's receivables to the assertion it mainly tests.",
      rows: [
        "Reviewing the aged listing and the allowance for old balances",
        "Agreeing a sample of dispatch notes either side of the year end to the correct period",
        "Sending positive confirmations to a sample of customers"
      ],
      cols: ["Existence", "Valuation", "Cut-off"],
      answer: [1, 2, 0],
      why: "The aged listing and allowance concern whether balances will be collected (valuation). Dispatch notes around the year end test that sales are in the right period (cut-off). Customer confirmations support existence.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4a-05", o: "d4a", type: "mc", marks: 2, diff: 2,
      stem: "Corbrevin Co's ledger shows $24,000 owed by a customer at 31 December. The customer's reply confirms $18,000 and says $6,000 was paid on 30 December. What should the auditor do?",
      options: [
        "Record a misstatement of $6,000 immediately",
        "Ask the customer to sign a new confirmation for $24,000",
        "Check the $6,000 to the bank statements early in January",
        "Accept the $24,000 as the client's records are complete"
      ],
      answer: 2,
      wrong: { 0: "The difference may be cash in transit, which is not a misstatement of the receivable.", 1: "The auditor investigates the difference; pressing the customer to agree the ledger is not evidence.", 3: "A difference reported by a third party must be explained, not ignored." },
      why: "Differences in replies are investigated. Cash sent just before the year end and received after it is a timing difference; seeing it clear the bank early in January supports the client's balance.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4a-06", o: "d4a", type: "mc", marks: 2, diff: 3,
      stem: "The finance director of Danquill Co refuses to let the auditor send a confirmation request to its largest customer, saying they are in delicate talks. What should the auditor do first?",
      options: [
        "Issue a disclaimer of opinion",
        "Send the request anyway without telling the client",
        "Drop the balance from the sample and choose another",
        "Ask why and seek other evidence"
      ],
      answer: 3,
      wrong: { 0: "An opinion is considered only after the reasons and alternative evidence are assessed.", 1: "Confirmation requests are sent with the client's permission.", 2: "Swapping the balance hides the problem and leaves a large balance untested." },
      why: "If management refuses a confirmation, the auditor asks why, seeks evidence that the reason is valid, considers the effect on fraud risk and does alternative procedures. An unreasonable refusal is reported to those charged with governance and may affect the opinion.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4a-07", o: "d4a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about receivables confirmations.\n1. The auditor should control the sending of requests and receive the replies directly.\n2. A positive reply agreeing the balance proves the debt will be collected.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: agreeing a debt is not paying it.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: control of the process keeps the evidence reliable." },
      why: "The auditor keeps control of the requests and replies so that the client cannot intercept or alter them. A reply confirms existence, but the customer may still be unable to pay, so valuation needs other work.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4a-08", o: "d4a", type: "mc", marks: 2, diff: 2,
      stem: "Which procedure tests the completeness of Elmquist Co's revenue?",
      options: [
        "Select sales from the ledger and agree them to dispatch notes",
        "Select dispatch notes and trace them to invoices and the ledger",
        "Send confirmations to customers with large balances",
        "Review receivables over 90 days old"
      ],
      answer: 1,
      wrong: { 0: "Starting from the ledger tests occurrence: that recorded sales happened.", 2: "Confirmations of recorded balances test existence.", 3: "Old balances concern valuation." },
      why: "To find sales left out of the records, the auditor starts from evidence that a sale happened, the dispatch notes, and traces forward to the invoice and the ledger.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4a-09", o: "d4a", type: "mc", marks: 2, diff: 2,
      stem: "Fernaxi Co's aged receivables show $85,000 owed for over 150 days by a customer that went into administration after the year end. No allowance has been made. Which procedure is most relevant?",
      options: [
        "Confirm the balance with the customer",
        "Agree the original invoices to dispatch notes",
        "Read the administrator's letters on payout",
        "Test the cut-off of sales to the customer"
      ],
      answer: 2,
      wrong: { 0: "The customer may confirm it owes the debt; the question is whether it can pay.", 1: "This supports occurrence of the sales, not recoverability.", 3: "Cut-off is not the issue for a balance 150 days old." },
      why: "The risk is valuation: the balance is likely irrecoverable. The administrator's correspondence shows how much, if anything, will be paid, and so the allowance or write-off needed. Administration after the year end usually gives evidence of conditions at the year end.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4a-10", o: "d4a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about testing sales cut-off at Gaitrova Co true or false?",
      rows: [
        "Dispatch notes from just before and after the year end are selected",
        "Goods dispatched after the year end should not be in this year's revenue",
        "Credit notes issued after the year end may show sales recorded too early",
        "Cut-off testing is only needed for purchases, not sales"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 0, 1],
      why: "Sales cut-off checks that goods sent before the year end are in revenue and those sent after are not; credit notes soon after the year end may reverse sales recorded early. Cut-off applies to sales and purchases alike.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4a-11", o: "d4a", type: "mc", marks: 2, diff: 1,
      stem: "Harvelle Co paid $36,000 on 1 October 20X5 for insurance for the 12 months to 30 September 20X6. Its year ends on 31 December 20X5. What prepayment should the auditor expect?",
      options: ["$9,000", "$36,000", "$27,000", "$3,000"],
      answer: 2,
      wrong: { 0: "$9,000 is the three months used in 20X5, the expense, not the prepayment.", 1: "Only the part for 20X6 is prepaid; three months have been used.", 3: "$3,000 is one month's cost." },
      why: "$36,000 ÷ 12 = $3,000 a month. Three months (October to December) are used in 20X5; the remaining nine months, $27,000, relate to 20X6 and are a prepayment.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4a-12", o: "d4a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO procedures give evidence on the valuation of Ivenquor Co's receivables?",
      options: [
        "Testing cash received from customers after the year end",
        "Tracing dispatch notes to sales invoices",
        "Reviewing the allowance against past write-offs and old balances",
        "Agreeing the receivables total to the general ledger",
        "Testing the authorisation of new customer accounts"
      ],
      answer: [0, 2],
      wrong: { 1: "Tracing dispatch notes tests completeness of sales.", 3: "Agreeing totals tests that the listing is complete and accurate, not recoverability.", 4: "This is a test of controls over the sales system." },
      why: "Valuation asks whether the balances will be collected. Payment after the year end shows a balance was recoverable, and reviewing the allowance against history and old balances tests the amount set aside.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4a-13", o: "d4a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a test of the existence of trade receivables?",
      options: [
        "Positive confirmation of a sample of balances",
        "Agreeing balances to after-date cash receipts",
        "Recalculating the allowance for receivables",
        "Vouching balances to signed dispatch notes"
      ],
      answer: 2,
      wrong: { 0: "A customer's agreement supports existence.", 1: "Payment of a balance shows it existed.", 3: "A dispatch note signed by the customer shows a real sale created the debt." },
      why: "Recalculating the allowance tests the valuation of receivables. The other procedures give evidence that the debts are real and owed by the customers.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4a-14", o: "d4a", type: "mc", marks: 2, diff: 3,
      stem: "In January Jasperine Co issued credit notes of $140,000 cancelling invoices dated 29 to 31 December, for goods that had never left the warehouse. What is the most likely misstatement at the year end?",
      options: [
        "Revenue and receivables understated",
        "Inventory overstated and payables understated",
        "Revenue understated and inventory overstated",
        "Revenue and receivables overstated"
      ],
      answer: 3,
      wrong: { 0: "Invoicing goods not sent adds to revenue; it does not reduce it.", 1: "Payables are not affected by sales invoices.", 2: "If anything inventory may be understated if the goods were removed from the records." },
      why: "Invoices raised for goods not dispatched record sales that had not happened by the year end, so revenue and receivables are overstated. Credit notes soon after the year end are a classic sign of early or false sales.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4a-15", o: "d4a", type: "mc", marks: 2, diff: 2,
      stem: "Kilvaro Co's receivables collection period rose from 42 to 71 days while sales were steady. What does this most suggest for the audit?",
      options: [
        "A higher risk of overstated receivables",
        "A higher risk that revenue is understated",
        "Lower risk, as customers are buying more on credit",
        "Payables are probably understated"
      ],
      answer: 0,
      wrong: { 1: "Slower collection does not suggest sales are missing.", 2: "Steady sales with slower payment is a warning sign, not a comfort.", 3: "Receivables days say nothing directly about payables." },
      why: "Customers taking much longer to pay suggests some balances may not be recoverable, so valuation risk rises. The auditor reviews the aged listing, after-date cash and the allowance.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4b-01", o: "d4b", type: "mc", marks: 2, diff: 1,
      stem: "When must the auditor attend the client's inventory count, if practicable?",
      options: [
        "Whenever inventory is material",
        "Only when the client asks",
        "Only for a new client",
        "Only when perpetual records are kept"
      ],
      answer: 0,
      wrong: { 1: "Attendance depends on materiality, not on the client's request.", 2: "Attendance is needed every year inventory is material, not only in the first.", 3: "Under perpetual records the auditor still attends one or more counts." },
      why: "If inventory is material, the auditor attends the physical count, unless impracticable, to evaluate management's instructions, observe the count, inspect the inventory and perform test counts.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4b-02", o: "d4b", type: "match", marks: 2, diff: 1,
      stem: "For each test count at Lanthrex Co, which assertion does it mainly test?",
      rows: [
        "Choosing lines from the count sheets and finding them on the shelves",
        "Choosing items on the shelves and finding them on the count sheets"
      ],
      cols: ["Existence", "Completeness"],
      answer: [0, 1],
      why: "Starting from the records and finding the goods shows what is recorded exists. Starting from the goods and finding them in the records shows nothing has been left out.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4b-03", o: "d4b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO are features of good inventory count instructions?",
      options: [
        "Counters work in pairs, at least one independent of the stores",
        "Count sheets are filled in pencil so errors can be erased",
        "Goods continue to move in and out during the count",
        "Pre-numbered count sheets are issued and all are returned",
        "The storekeeper counts alone, as he knows the stock best"
      ],
      answer: [0, 3],
      wrong: { 1: "Sheets should be in ink, so that changes are visible.", 2: "Movements during the count should stop, or be strictly controlled, to avoid double counting.", 4: "A custodian counting alone could hide losses; counts need independent staff." },
      why: "Independent pairs reduce the risk of error or concealment, and pre-numbered sheets, all accounted for, ensure no counted area is lost or added later.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4b-04", o: "d4b", type: "mc", marks: 2, diff: 2,
      stem: "Moravex Co counts its inventory on the last day of its year. During the count, the auditor sees a lorry being loaded with goods from an area already counted, for a customer order that will be invoiced as this year's sale. What is the main risk?",
      options: [
        "Inventory may be overstated, as dispatched goods were counted",
        "Inventory may be understated, as goods were counted twice",
        "Revenue may be overstated for the next year",
        "There is no risk, as the goods were already counted"
      ],
      answer: 0,
      wrong: { 1: "Goods leaving after being counted are counted once, then gone: overstatement, not double counting.", 2: "The risk is about this year's inventory and cut-off, not next year's revenue.", 3: "That is the problem: goods counted but no longer held." },
      why: "Goods counted and then dispatched would be included in inventory and probably invoiced as sales, so inventory is overstated or the sale double-counted. Movements during the count should stop or be controlled.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4b-05", o: "d4b", type: "mc", marks: 2, diff: 2,
      stem: "Why does the auditor record the last goods received and dispatch note numbers at Norvadi Co's year-end count?",
      options: [
        "To test the authorisation of purchases",
        "To value slow-moving inventory",
        "To check later that goods are in the right period",
        "To confirm inventory held by third parties"
      ],
      answer: 2,
      wrong: { 0: "Authorisation is tested in the purchases system, not by note numbers.", 1: "Valuation uses costs and selling prices, not note numbers.", 3: "Third-party inventory is confirmed with the holder." },
      why: "The last note numbers mark the boundary of the count. At the final audit, the auditor checks that goods in and out before it are recorded in this period's purchases and sales, and those after it are not.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4b-06", o: "d4b", type: "mc", marks: 2, diff: 2,
      stem: "Oxvelin Co uses perpetual inventory records with counts of different lines through the year, and no year-end count. What should the auditor do?",
      options: [
        "Insist on a full count at the year end",
        "Attend some counts and test the records",
        "Rely on the records without attending any count",
        "Confirm inventory with suppliers"
      ],
      answer: 1,
      wrong: { 0: "A full count is not needed if the continuous counting system is reliable.", 2: "The auditor still needs evidence that the counts are reliable, usually by attending.", 3: "Suppliers cannot confirm inventory the client holds." },
      why: "Under continuous counting, the auditor attends some of the counts, checks every line is counted at least once a year, and checks that differences are investigated and the records corrected, so the year-end records can be relied on.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4b-07", o: "d4b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about continuous inventory counting.\n1. Every line should be counted at least once during the year.\n2. Large differences between counts and records suggest the records may be unreliable.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: frequent large differences undermine the records.", 1: "Statement 1 is also correct: lines never counted cannot be relied on.", 3: "Both statements are correct." },
      why: "A continuous counting system works only if all lines are counted over the year and the records are accurate. Large or frequent differences mean the year-end records may be wrong, and a full count may be needed.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4b-08", o: "d4b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT usually done by the auditor before attending Pilvaren Co's count?",
      options: [
        "Reviewing the client's count instructions",
        "Reviewing last year's count working papers",
        "Finding out which sites hold material inventory",
        "Testing the final listing to count sheets"
      ],
      answer: 3,
      wrong: { 0: "Instructions are reviewed in advance so weaknesses can be raised before the count.", 1: "Last year's problems help plan this year's attendance.", 2: "Knowing the sites lets the auditor decide where to attend." },
      why: "The final inventory listing does not exist until after the count; tracing test counts to it is final audit work. Planning covers instructions, past problems and sites.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4b-09", o: "d4b", type: "match", marks: 2, diff: 2,
      stem: "At Quenvaro Co's count the auditor notes the following. Should each be followed up as a possible problem?",
      rows: [
        "Count sheets are pre-numbered and issued from a control list",
        "A section of damaged cartons is counted with good stock and not marked",
        "Goods held for a customer are kept apart and labelled",
        "Some count sheets have figures changed in pencil"
      ],
      cols: ["Yes", "No"],
      answer: [1, 0, 1, 0],
      why: "Controlled pre-numbered sheets and separated third-party goods are good practice. Unmarked damaged goods may need writing down, and pencil changes could hide errors or manipulation, so both are followed up.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4b-10", o: "d4b", type: "mc", marks: 2, diff: 3,
      stem: "The last goods received note at Ravelquin Co's year-end count was GRN 4517. At the final audit, the auditor finds that the invoice for GRN 4520, for goods received on 2 January, was recorded in December purchases and payables. The goods were not counted. What is the effect?",
      options: [
        "Inventory is understated and payables are correct",
        "Purchases and payables are overstated",
        "Inventory and payables are both overstated",
        "There is no effect, as the goods arrived soon after"
      ],
      answer: 1,
      wrong: { 0: "The goods were not the client's at the year end, so leaving them out of the count is right.", 2: "Inventory is correct, as the goods were not counted.", 3: "Recording a purchase in the wrong period is a cut-off error, however soon after." },
      why: "Goods received after the count were rightly left out of inventory, but their invoice was recorded before the year end. Purchases and payables are overstated, so cost of sales is overstated and profit understated.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4b-11", o: "d4b", type: "mc", marks: 2, diff: 1,
      stem: "During Saltrevi Co's count, the auditor finds water-damaged boxes of finished goods. What should the auditor do?",
      options: [
        "Count the boxes again",
        "Remove them from the warehouse",
        "Note them, so their value can be tested later",
        "Ignore them, as valuation is not a count matter"
      ],
      answer: 2,
      wrong: { 0: "A recount checks quantity, not the condition of the goods.", 1: "The auditor does not handle or move the client's goods.", 3: "The count is where the condition of inventory is seen, so it matters for valuation." },
      why: "The auditor notes damaged, obsolete or slow-moving items at the count and, at the final audit, checks they have been valued at the lower of cost and net realisable value.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4b-12", o: "d4b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO procedures does the auditor perform at the final audit as follow-up to Thornvek Co's count?",
      options: [
        "Trace the auditor's test counts to the final inventory listing",
        "Observe the counting teams",
        "Check the count sheet copies taken match the final sheets",
        "Review the count instructions for weaknesses",
        "Tag the areas counted"
      ],
      answer: [0, 2],
      wrong: { 1: "Observing teams happens during the count.", 3: "Instructions are reviewed before the count.", 4: "Tagging is done by the client's counters during the count." },
      why: "After the count, the auditor checks that the quantities seen are carried into the final listing, and that the sheets copied at the count agree with the final ones, so none has been added, removed or altered.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4b-13", o: "d4b", type: "mc", marks: 2, diff: 2,
      stem: "Ulvanor Co counted its inventory on 15 December; its year ends on 31 December. What extra work is needed?",
      options: [
        "None, as the count was close to the year end",
        "A second full count at 31 December",
        "Confirming the inventory with customers",
        "Testing the movements between 15 and 31 December"
      ],
      answer: 3,
      wrong: { 0: "Two weeks of purchases and sales may change the balance materially.", 1: "A second count is not needed if the roll-forward can be tested.", 2: "Customers cannot confirm the client's own inventory." },
      why: "When the count is not at the year end, the auditor tests that changes between the count date and the year end, such as goods received and dispatched, are properly recorded, to roll the count forward.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4b-14", o: "d4b", type: "mc", marks: 2, diff: 3,
      stem: "Illness in the audit team, which could not have been foreseen, meant no one attended Varneck Co's year-end count. Inventory is material. What should the auditor do?",
      options: [
        "Issue a qualified opinion straight away",
        "Count on a later date and test movements",
        "Rely on the client's count sheets alone",
        "Obtain a written representation on inventory instead"
      ],
      answer: 1,
      wrong: { 0: "The auditor first tries other procedures; a modification follows only if they fail.", 2: "Count sheets alone do not give evidence that the count was carried out properly.", 3: "A representation cannot replace evidence of existence and condition." },
      why: "If attendance is prevented by unforeseen circumstances, the auditor makes or observes some physical counts on an alternative date and performs audit procedures on the transactions in between.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4b-15", o: "d4b", type: "mc", marks: 2, diff: 1,
      stem: "At Wexlorin Co's count, the auditor finds pallets belonging to a supplier, held on consignment, mixed with Wexlorin's own goods. What is the risk?",
      options: [
        "Inventory may be understated",
        "Payables may be overstated",
        "Revenue may be understated",
        "Inventory may be overstated"
      ],
      answer: 3,
      wrong: { 0: "Including goods that are not the client's makes inventory too high, not too low.", 1: "Counting the goods does not create a payable unless one is recorded too.", 2: "The goods have not been sold, so revenue is not affected." },
      why: "Goods held for others are not the client's assets. If counted with its own goods they overstate inventory, so they should be kept apart and left off the count sheets (rights and obligations).",
      rev: ["solve", "fact"]
    },
    {
      id: "d4c-01", o: "d4c", type: "num", marks: 2, diff: 2,
      stem: "Abrevan Co holds 1,200 units of a product that cost $25 a unit. After the year end the units sell for $30 each, and selling costs are $7 a unit. At what amount should the inventory be stated, to the nearest $?",
      answer: { value: 27600, dp: 0, unit: "$" },
      steps: ["NRV per unit = $30 − $7 = $23", "NRV of $23 is below cost of $25, so use NRV", "1,200 x $23 = $27,600"],
      why: "Under IAS 2 inventory is stated at the lower of cost and net realisable value. NRV is the selling price less the costs to sell, here $23, which is below cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4c-02", o: "d4c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following may be included in the cost of Bricosta Co's finished goods inventory?",
      options: [
        "Costs of the sales team's commission",
        "Factory overheads based on normal production capacity",
        "General head office administration costs",
        "Abnormal wastage from a machine breakdown"
      ],
      answer: 1,
      wrong: { 0: "Selling costs are excluded from inventory cost.", 2: "General administration overheads do not bring inventory to its location and condition.", 3: "Abnormal waste is expensed as it happens." },
      why: "Cost includes purchase and conversion costs, including a share of fixed production overheads absorbed on normal capacity. Selling, general administration and abnormal waste costs are excluded.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4c-03", o: "d4c", type: "mr", marks: 2, diff: 2,
      stem: "The auditor is reviewing Calvenor Co's costing of finished goods. Which TWO items, if included, are misstatements?",
      options: [
        "Direct labour of the production staff",
        "Storage costs of finished goods awaiting sale",
        "Depreciation of factory machinery",
        "Delivery costs of sending goods to customers",
        "Raw materials used in production"
      ],
      answer: [1, 3],
      wrong: { 0: "Production labour is a conversion cost and belongs in cost.", 2: "Factory depreciation is a production overhead and belongs in cost.", 4: "Materials used are a purchase cost and belong in cost." },
      why: "Storing finished goods and delivering them to customers happen after production and are not needed to bring goods to their present location and condition, so they are excluded from cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4c-04", o: "d4c", type: "mc", marks: 2, diff: 1,
      stem: "Which evidence best supports the net realisable value of Delquara Co's finished goods?",
      options: [
        "Purchase invoices for the raw materials",
        "The standard cost cards",
        "Sales invoices issued after the year end",
        "The count sheets from the year-end count"
      ],
      answer: 2,
      wrong: { 0: "Purchase invoices support cost, not selling price.", 1: "Cost cards support cost, not what the goods will sell for.", 3: "Count sheets support quantity and condition, not price." },
      why: "NRV is based on the selling price, less costs to sell. Prices actually charged after the year end are the best evidence of what the goods were worth at the year end.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4c-05", o: "d4c", type: "mc", marks: 2, diff: 2,
      stem: "Material inventory of Estravin Co is held in a warehouse run by an independent logistics company. What should the auditor obtain?",
      options: [
        "A written representation from Estravin's directors only",
        "A copy of the warehouse company's invoice for storage",
        "Estravin's own records of goods sent to the warehouse only",
        "Confirmation from the holder, or inspection"
      ],
      answer: 3,
      wrong: { 0: "A representation cannot replace evidence of existence of material inventory.", 1: "A storage invoice shows a service was billed, not the quantities held.", 2: "The client's own records do not show what is held now." },
      why: "For material inventory held by a third party, the auditor requests confirmation of the quantities and condition from the holder, inspects the goods there, or both.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4c-06", o: "d4c", type: "match", marks: 2, diff: 2,
      stem: "For each procedure on Falquor Co's inventory, does it mainly test cost or net realisable value?",
      rows: [
        "Agreeing material prices to recent supplier invoices",
        "Comparing carrying amounts with prices achieved after the year end",
        "Agreeing labour rates in the costing to the payroll",
        "Reviewing the aged inventory report for slow-moving lines"
      ],
      cols: ["Cost", "Net realisable value"],
      answer: [0, 1, 0, 1],
      why: "Supplier invoices and payroll support the costs built into inventory. After-date selling prices and slow-moving reports show whether goods can be sold for more than cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4c-07", o: "d4c", type: "mc", marks: 2, diff: 3,
      stem: "A strike cut Gorvelin Co's production to 60% of normal capacity. Its costing spreads all fixed production overheads over the units actually made. What is the risk?",
      options: [
        "Inventory is understated, as fewer units were made",
        "There is no risk, as overheads must be absorbed in full",
        "Inventory is overstated by excess overhead",
        "Cost of sales is overstated, as overheads were expensed"
      ],
      answer: 2,
      wrong: { 0: "Fewer units means more overhead per unit, raising, not lowering, unit cost.", 1: "IAS 2 absorbs fixed overheads on normal capacity; unabsorbed overheads are expensed.", 3: "The overheads were put into inventory, not expensed, so cost of sales is understated." },
      why: "Fixed production overheads are absorbed on normal capacity. Spreading them over abnormally low output loads each unit with too much overhead, overstating inventory; the excess should be expensed.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4c-08", o: "d4c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about the valuation of inventory.\n1. The lower of cost and net realisable value is applied item by item, or to groups of similar items.\n2. Net realisable value is the expected selling price, ignoring costs to sell.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: costs to complete and sell are deducted.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: IAS 2 does not allow comparing totals." },
      why: "IAS 2 compares cost and NRV for each item or group of similar items, so a loss on one line cannot be hidden by a gain on another. NRV is the selling price less the costs to complete and sell.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4c-09", o: "d4c", type: "mc", marks: 2, diff: 2,
      stem: "Hestavar Co builds specialist machines and has large, part-finished work in progress whose stage of completion the audit team cannot judge. What should the auditor consider?",
      options: [
        "Using an auditor's expert to assess the stage of completion",
        "Accepting the production director's estimate without question",
        "Leaving work in progress out of the audit",
        "Valuing the work in progress at selling price"
      ],
      answer: 0,
      wrong: { 1: "Management's estimate must be tested, not simply accepted.", 2: "Material work in progress cannot be left out of the audit.", 3: "Work in progress is valued at the lower of cost and NRV, not selling price." },
      why: "Where specialist knowledge outside accounting is needed to judge the stage of completion, the auditor may use an expert, after assessing the expert's competence and objectivity.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4c-10", o: "d4c", type: "mc", marks: 2, diff: 3,
      stem: "Illoran Co's inventory holding period rose from 48 to 80 days and its gross margin rose from 30% to 36%, in a market where prices are falling. What risk does this most suggest?",
      options: [
        "Inventory is understated",
        "Revenue is understated",
        "Purchases are overstated",
        "Inventory is overstated"
      ],
      answer: 3,
      wrong: { 0: "Rising inventory days and margin point to too much inventory, not too little.", 1: "Nothing here suggests missing sales.", 2: "Overstated purchases would lower the margin, not raise it." },
      why: "Overstated closing inventory lowers cost of sales, raising the margin, and raises inventory days. With prices falling, slow-moving lines may also be below cost, so valuation and existence need more testing.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4c-11", o: "d4c", type: "mc", marks: 2, diff: 2,
      stem: "Jandrevi Co holds three product lines: A (cost $10,000, NRV $12,000), B (cost $8,000, NRV $6,500) and C (cost $5,000, NRV $5,000). At what total should inventory be stated?",
      options: ["$23,000", "$23,500", "$21,500", "$25,000"],
      answer: 2,
      wrong: { 0: "This compares total cost with total NRV, which IAS 2 does not allow.", 1: "This is total NRV, which would value line A above cost.", 3: "This adds line A's NRV to costs for the others, which is not the lower of the two for A or B." },
      why: "Take the lower of cost and NRV line by line: A $10,000 (cost), B $6,500 (NRV), C $5,000. Total $21,500.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4c-12", o: "d4c", type: "mr", marks: 2, diff: 3,
      stem: "The auditor of Korvassa Co doubts the reliability of a third-party warehouse holding a material part of its inventory. Besides a confirmation, which TWO procedures could give further evidence?",
      options: [
        "Attending the warehouse company's count of Korvassa's goods",
        "Asking Korvassa's sales staff about the goods",
        "Obtaining a report by the warehouse company's auditor on its controls",
        "Reviewing Korvassa's sales invoices for other products",
        "Increasing the confirmation's materiality threshold"
      ],
      answer: [0, 2],
      wrong: { 1: "Sales staff cannot give reliable evidence of goods held elsewhere.", 3: "Sales of other products say nothing about the goods held at the warehouse.", 4: "Changing a threshold adds no evidence." },
      why: "Where the holder's reliability is in doubt, the auditor can attend or arrange a count at the warehouse, or obtain another auditor's report on the holder's controls over goods held for others, or inspect documents such as warehouse receipts.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4c-13", o: "d4c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about auditing Lumquire Co's inventory valuation true or false?",
      rows: [
        "Damaged goods noted at the count should be checked for write-down",
        "Selling prices before the year end are the only evidence of NRV",
        "The final inventory listing should be cast and agreed to the ledger",
        "Overheads must be absorbed on actual output however low it is"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Damaged goods may be worth less than cost, and the listing must be accurate and complete. Prices after the year end are often the best NRV evidence, and overheads are absorbed on normal capacity.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4c-14", o: "d4c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a sign that some of Mervanta Co's inventory may be obsolete?",
      options: [
        "A line has had no sales for eight months",
        "A new model has replaced a product line",
        "Selling prices after the year end are well above cost",
        "Goods were found dusty and damaged at the count"
      ],
      answer: 2,
      wrong: { 0: "No movement for months suggests the goods may not sell.", 1: "A replaced model often sells only at a discount.", 3: "Damage and dust suggest old or unsaleable goods." },
      why: "Prices well above cost show the goods can be sold at a profit, so NRV exceeds cost. Slow movement, replacement by a new model and damage all suggest NRV may be below cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4c-15", o: "d4c", type: "mc", marks: 2, diff: 2,
      stem: "The auditor traces test counts made at Nolquist Co's count to the final inventory listing, and casts the listing. What do these procedures mainly support?",
      options: [
        "That the listing is accurate and complete",
        "That inventory is valued at the lower of cost and NRV",
        "That inventory held by others is excluded",
        "That sales cut-off is correct"
      ],
      answer: 0,
      wrong: { 1: "Valuation needs testing of costs and selling prices.", 2: "Third-party goods are dealt with at the count and through confirmations.", 3: "Cut-off uses the note numbers recorded at the count." },
      why: "Agreeing test counts to the final listing shows counted quantities were carried through, and casting it checks the arithmetic, so the listing is accurate and complete before it is valued.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4d-01", o: "d4d", type: "mc", marks: 2, diff: 1,
      stem: "Which assertion is usually the main risk for trade payables?",
      options: ["Existence", "Completeness", "Occurrence", "Rights and obligations"],
      answer: 1,
      wrong: { 0: "Overstating a liability is less common; most incentives push towards understatement.", 2: "Occurrence is an assertion about transactions, not balances.", 3: "Whether the liability belongs to the client is rarely the main risk." },
      why: "Managers wanting to show better results or a stronger position are more likely to leave liabilities out than to overstate them, so completeness is the main risk for payables.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4d-02", o: "d4d", type: "mc", marks: 2, diff: 2,
      stem: "The auditor of Ostravel Co will send confirmation requests to suppliers. How should the suppliers be chosen?",
      options: [
        "The largest year-end balances only",
        "By volume of trade in the year, including nil balances",
        "Those the finance director suggests",
        "Only suppliers who send monthly statements"
      ],
      answer: 1,
      wrong: { 0: "A heavily understated supplier would show a small balance and be missed.", 2: "Letting the client choose would bias the sample.", 3: "Those with statements can already be reconciled; others may need confirming most." },
      why: "Because the risk is understatement, suppliers are chosen by how much is bought from them, including those showing small or nil balances. A large supplier with a nil balance is a warning sign.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4d-03", o: "d4d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO procedures form part of a search for unrecorded liabilities at Pelquorin Co?",
      options: [
        "Reviewing payments made after the year end",
        "Agreeing payables ledger balances to purchase invoices",
        "Checking goods received before the year end are recorded or accrued",
        "Casting the payables listing",
        "Testing the authorisation of purchase orders"
      ],
      answer: [0, 2],
      wrong: { 1: "Starting from the ledger cannot find liabilities missing from it.", 3: "Casting checks arithmetic, not missing items.", 4: "This is a test of controls, not a search for missing liabilities." },
      why: "Liabilities left out of the ledger are found from other sources: cash paid after the year end, and goods received before it that have not been invoiced or accrued.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4d-04", o: "d4d", type: "mc", marks: 2, diff: 2,
      stem: "Qualvera Co's ledger shows $31,000 owed to a supplier; the supplier's statement shows $48,000. Goods worth $13,000 delivered on 30 December were invoiced in January and not accrued; a $4,000 payment sent on 31 December reached the supplier in January. By how much are payables misstated?",
      options: ["Understated by $17,000", "Understated by $4,000", "Overstated by $13,000", "Understated by $13,000"],
      answer: 3,
      wrong: { 0: "The $4,000 payment in transit is a timing difference, already rightly deducted in the ledger.", 1: "The cash in transit is not a misstatement; the goods received are.", 2: "Goods received but not recorded make payables too low, not too high." },
      why: "The $17,000 difference is $13,000 of goods received before the year end but not recorded, a real liability, and $4,000 of cash in transit, which is a timing difference. Payables are understated by $13,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4d-05", o: "d4d", type: "mc", marks: 2, diff: 2,
      stem: "Rendquist Co's year ends on 31 December. In February it received an electricity bill of $9,000 for November, December and January. What accrual should the auditor expect at the year end?",
      options: ["$9,000", "$3,000", "$6,000", "Nil"],
      answer: 2,
      wrong: { 0: "January's electricity belongs to next year.", 1: "This covers only one month; two months were used before the year end.", 3: "Electricity used before the year end is a liability even if not yet billed." },
      why: "$9,000 ÷ 3 = $3,000 a month. November and December were used before the year end, so $6,000 should be accrued; January's share is next year's expense.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4d-06", o: "d4d", type: "match", marks: 2, diff: 2,
      stem: "Match each procedure on Sorvanti Co's purchases and payables to the assertion it mainly tests.",
      rows: [
        "Agreeing goods received notes either side of the year end to the right period",
        "Vouching a sample of recorded purchases to invoices and goods received notes",
        "Reviewing payments after the year end for amounts owed at it"
      ],
      cols: ["Completeness", "Occurrence", "Cut-off"],
      answer: [2, 1, 0],
      why: "Goods received notes around the year end test cut-off. Vouching recorded purchases back to documents tests occurrence. Payments after the year end can reveal liabilities left out: completeness.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4d-07", o: "d4d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. Supplier statements are evidence from a third party.\n2. Supplier statements held by the client are more reliable than confirmations sent directly to the auditor.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: evidence sent straight to the auditor is more reliable.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: the supplier prepares the statement." },
      why: "Supplier statements are prepared by a third party, so they are better evidence than the client's own records. But they pass through the client's hands, so a confirmation sent directly to the auditor is more reliable still.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4d-08", o: "d4d", type: "num", marks: 2, diff: 2,
      stem: "Tavrello Co had an average of 120 production staff during the year, on an average annual salary of $28,000. Using a proof in total, what wages cost would the auditor expect, to the nearest $?",
      answer: { value: 3360000, dp: 0, unit: "$" },
      steps: ["Expected wages = average headcount x average salary", "120 x $28,000 = $3,360,000"],
      why: "A proof in total builds an expectation from reliable data, here headcount and pay rates agreed to records, and compares it with the recorded cost. Large differences are investigated.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4d-09", o: "d4d", type: "mr", marks: 2, diff: 2,
      stem: "The auditor of Umbrevin Co is concerned that its payroll may include employees who do not exist. Which TWO procedures would address this?",
      options: [
        "Agreeing a sample of payroll names to personnel records and contracts",
        "Recalculating the tax deducted from each employee's pay",
        "Checking the payroll for duplicate bank account details",
        "Agreeing the total wages cost to the general ledger",
        "Comparing the wages cost with last year"
      ],
      answer: [0, 2],
      wrong: { 1: "Recalculating tax tests the accuracy of pay, not whether the employee exists.", 3: "Agreeing totals checks posting, not whether each person is real.", 4: "A small fictitious payroll could hide within normal year-on-year changes." },
      why: "Fictitious employees will not have proper personnel files and contracts, and a fraudster often pays several fictitious names into the same account, so duplicate bank details are a warning sign.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4d-10", o: "d4d", type: "mc", marks: 2, diff: 2,
      stem: "A goods received note at Velquora Co dated 29 December shows materials received, and the materials were included in the year-end inventory count. The supplier's invoice was posted on 8 January and no accrual was made. What is the effect at the year end?",
      options: [
        "Payables and purchases are understated",
        "Payables and purchases are overstated",
        "Inventory is understated",
        "There is no effect, as the invoice was posted"
      ],
      answer: 0,
      wrong: { 1: "Leaving a liability out understates it.", 2: "The materials were counted, so inventory is right; the missing item is the liability.", 3: "Posting in January puts it in the wrong period." },
      why: "The materials were received before the year end, so the liability existed then. Without an accrual, payables and purchases (and so cost of sales) are understated and profit overstated.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4d-11", o: "d4d", type: "mc", marks: 2, diff: 1,
      stem: "How should the auditor test Wendravi Co's year-end liability for payroll taxes owed to the tax authority?",
      options: [
        "Agree it to the payment made after the year end",
        "Agree it to the payroll for the first month of next year",
        "Ask the payroll manager to confirm it",
        "Compare it with the liability at the start of the year"
      ],
      answer: 0,
      wrong: { 1: "Next year's payroll creates next year's tax, not the year-end liability.", 2: "An oral confirmation from staff is weak evidence.", 3: "A comparison may support it but is weaker than the actual payment." },
      why: "Payroll taxes for the last month are normally paid shortly after the year end. Agreeing the liability to that payment, and to the payroll records, is strong evidence of its amount.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4d-12", o: "d4d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following does NOT test the completeness of Xandrell Co's trade payables?",
      options: [
        "Reconciling supplier statements to ledger balances",
        "Reviewing invoices received after the year end",
        "Agreeing ledger balances to the invoices posted to them",
        "Tracing goods received notes to the ledger"
      ],
      answer: 2,
      wrong: { 0: "Statements can show invoices missing from the ledger.", 1: "Later invoices may relate to goods or services received before the year end.", 3: "Starting from goods received checks that each is recorded." },
      why: "Agreeing recorded balances to their invoices starts from the ledger, so it can confirm what is there but cannot find what has been left out. The others start from sources outside the ledger.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4d-13", o: "d4d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about auditing Yorvessa Co's accruals true or false?",
      rows: [
        "Accruals can be recalculated from invoices received after the year end",
        "A missing accrual for audit fees overstates profit",
        "Accruals only need testing if they were large last year",
        "Comparing accruals with last year can show ones left out"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "After-date invoices show the true cost; a missing accrual understates expenses and overstates profit; comparison with last year can reveal omissions. An accrual missing this year may be one that existed last year or a new one.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4d-14", o: "d4d", type: "mc", marks: 2, diff: 3,
      stem: "Zelquin Co's repairs expense fell by 40% this year, although its buildings are ageing. Property additions include $210,000 described as 'roof and window works'. What is the main risk?",
      options: [
        "Property is understated",
        "Repairs expense is overstated",
        "Payables are overstated",
        "Repairs have been capitalised"
      ],
      answer: 3,
      wrong: { 0: "Capitalising repairs would raise property, not lower it.", 1: "The fall in the expense suggests it is understated.", 2: "Where the cost is recorded does not change the payable." },
      why: "Work that maintains rather than improves an asset is an expense. Recording it as an addition overstates property and understates expenses, so profit is overstated. The auditor inspects the invoices and the nature of the work.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4d-15", o: "d4d", type: "mc", marks: 2, diff: 2,
      stem: "Arvelquin Co's payables ledger includes debit balances totalling $65,000, which is material. What should the auditor check?",
      options: [
        "That they are netted against other payables",
        "That they are written off to profit or loss",
        "Why they arose, and that they are shown as receivables",
        "Nothing, as debit balances reduce the liability"
      ],
      answer: 2,
      wrong: { 0: "Netting would understate both assets and liabilities.", 1: "They may be recoverable; the cause must be found first.", 3: "Netting hides the true liabilities and assets." },
      why: "A debit balance on a supplier account means the supplier owes the client, perhaps from overpayment or returns. If material it is investigated and classified as a receivable, not netted off payables.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4e-01", o: "d4e", type: "mc", marks: 2, diff: 1,
      stem: "How should a bank confirmation letter for Belvarra Co be sent and returned?",
      options: [
        "Sent by the client, returned to the client",
        "Sent by the auditor with consent, returned to the auditor",
        "Sent by the auditor without telling the client, returned to the auditor",
        "Sent by the client, returned to the auditor"
      ],
      answer: 1,
      wrong: { 0: "If the client controls the request and reply, the evidence could be altered.", 2: "The bank needs the client's written authority to disclose information.", 3: "The auditor should control the sending as well as the reply." },
      why: "The client authorises the bank to disclose the information, but the auditor sends the request and the bank replies directly to the auditor, so the reply is reliable external evidence.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4e-02", o: "d4e", type: "mr", marks: 2, diff: 2,
      stem: "Besides account balances, which TWO matters would a bank confirmation for Cendravel Co normally cover?",
      options: [
        "Loans and overdraft facilities",
        "The client's sales forecasts",
        "Security given over the client's assets",
        "The client's credit rating with suppliers",
        "The value of the client's inventory"
      ],
      answer: [0, 2],
      wrong: { 1: "Forecasts are the client's, not the bank's records.", 3: "The bank does not hold suppliers' views of the client.", 4: "The bank does not know the value of the client's inventory." },
      why: "The bank confirms what it records: balances, loans and facilities, interest, security and charges, guarantees and other arrangements. These support liabilities and disclosures as well as cash.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4e-03", o: "d4e", type: "mc", marks: 2, diff: 2,
      stem: "How should the auditor test unpresented cheques on Dravelin Co's year-end bank reconciliation?",
      options: [
        "Agree them to the cash book only",
        "Ask the payees to confirm them",
        "Add them to the bank balance without testing",
        "Trace them to after-date bank statements"
      ],
      answer: 3,
      wrong: { 0: "The cash book is the client's own record; it does not show the cheques were real or sent.", 1: "Confirming each payee is impractical and unnecessary.", 2: "Reconciling items must be tested, as they could hide errors or fraud." },
      why: "Unpresented cheques should clear the bank soon after the year end. Tracing them to after-date statements, and checking they were dated and sent before the year end, shows they were real payments of that period.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4e-04", o: "d4e", type: "mc", marks: 2, diff: 2,
      stem: "An outstanding lodgement of $46,000 on Elquora Co's year-end reconciliation was credited by the bank 22 days after the year end. What does this suggest?",
      options: [
        "Cash may be overstated at the year end",
        "Cash is understated by $46,000",
        "Nothing, as the money was eventually banked",
        "The bank made an error"
      ],
      answer: 0,
      wrong: { 1: "Recording money not yet banked overstates, not understates, cash.", 2: "Lodgements normally clear in a few days; a long delay needs explaining.", 3: "Without evidence, a bank error is unlikely." },
      why: "A lodgement made before the year end should be credited within a few days. A long delay suggests the receipt was recorded before it was banked, perhaps to improve the year-end cash position.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4e-05", o: "d4e", type: "num", marks: 2, diff: 2,
      stem: "Fendrova Co's bank statement shows $45,000 in credit at the year end. Unpresented cheques total $12,500 and outstanding lodgements $8,000. What balance should the cash book show, to the nearest $?",
      answer: { value: 40500, dp: 0, unit: "$" },
      steps: ["Start from the bank statement balance: $45,000", "Deduct unpresented cheques (already in the cash book, not yet in the bank): $45,000 − $12,500 = $32,500", "Add outstanding lodgements (in the cash book, not yet in the bank): $32,500 + $8,000 = $40,500"],
      why: "The cash book records cheques and lodgements when made, the bank when cleared. Bank balance less unpresented cheques plus outstanding lodgements gives the cash book balance.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4e-06", o: "d4e", type: "match", marks: 2, diff: 2,
      stem: "Match each procedure on Garvessa Co's bank and cash to what it mainly gives evidence of.",
      rows: [
        "Agreeing the reconciliation's bank balance to the bank confirmation",
        "Counting petty cash with the custodian present",
        "Reviewing the confirmation for charges over assets"
      ],
      cols: ["Existence of the bank balance", "Existence of cash in hand", "Disclosure of security"],
      answer: [0, 1, 2],
      why: "The confirmation is direct evidence that the bank balance exists. A count shows cash in hand. Charges in the confirmation must be disclosed in the notes.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4e-07", o: "d4e", type: "mc", marks: 2, diff: 1,
      stem: "The auditor counts Holvanni Co's petty cash at the year end. Who should be present?",
      options: [
        "Only the auditor",
        "The client's custodian of the petty cash",
        "The client's bank manager",
        "Another audit firm"
      ],
      answer: 1,
      wrong: { 0: "Counting alone could lead to a dispute if a shortage is found.", 2: "The bank has nothing to do with cash held at the client's premises.", 3: "No other firm is needed." },
      why: "Counting with the custodian present, and having the count sheet signed, means any shortage is accepted at once and the auditor cannot later be accused of taking cash.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4e-08", o: "d4e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. An overdraft may always be netted against positive balances at other banks.\n2. A bank confirmation may reveal accounts missing from the client's records.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: netting needs a legal right of set-off and an intention to use it.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: the bank lists all accounts it holds for the client." },
      why: "Overdrafts are liabilities, netted only where a legal right of set-off exists and is intended to be used. The bank confirms every account it holds for the client, so unrecorded accounts come to light.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4e-09", o: "d4e", type: "mc", marks: 2, diff: 3,
      stem: "Cheques of $120,000 to suppliers were entered in Ishvane Co's cash book on 30 December but did not clear the bank until mid-February. The supplier statements show the payments as received in February. What is the likely effect?",
      options: [
        "Cash and payables are both overstated",
        "Cash is overstated and payables correct",
        "Cash and payables are both understated",
        "No effect, as the cheques were written before the year end"
      ],
      answer: 2,
      wrong: { 0: "Recording payments early reduces cash and payables; it does not raise them.", 1: "Both balances were reduced by the early entry.", 3: "Writing a cheque is not paying it if it was held back." },
      why: "Writing up payments before they are sent reduces both cash and payables, which can flatter ratios such as payables days. If the cheques were held until February, both should be added back at the year end.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4e-10", o: "d4e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a procedure on Jorvessa Co's year-end bank reconciliation?",
      options: [
        "Casting the reconciliation",
        "Agreeing the cash book balance to the general ledger",
        "Tracing outstanding lodgements to after-date statements",
        "Agreeing sales invoices to dispatch notes"
      ],
      answer: 3,
      wrong: { 0: "Casting checks the reconciliation adds up.", 1: "The cash book balance must match the figure in the ledger and financial statements.", 2: "Lodgements should clear soon after the year end." },
      why: "Matching sales invoices to dispatch notes tests revenue, not the bank reconciliation. The reconciliation is cast, its balances agreed to the bank and ledger, and its reconciling items traced to after-date statements.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4e-11", o: "d4e", type: "mr", marks: 2, diff: 2,
      stem: "Kavrilo Co, a retailer, holds material cash in its shop tills at the year end. Which TWO procedures should the auditor perform?",
      options: [
        "Count the cash at the year end with the custodians present",
        "Ask the shop manager to confirm the totals by email",
        "Agree the counts to the till records and cash book",
        "Rely on the bank confirmation for cash in the tills",
        "Ignore cash in hand, as it is always small"
      ],
      answer: [0, 2],
      wrong: { 1: "A manager's email is weak, internal evidence.", 3: "The bank does not know about cash held in the shops.", 4: "Here the cash is material, so it must be tested." },
      why: "Cash in hand is tested by counting it, with the custodian present, at or near the year end, and agreeing the count to the till and cash book records.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4e-12", o: "d4e", type: "mc", marks: 2, diff: 2,
      stem: "The bank's reply for Lorvenne Co shows a fixed charge over its head office as security for a loan. The draft financial statements do not mention it. What should the auditor ask for?",
      options: [
        "A disclosure of the security given",
        "A provision for the charge",
        "Removal of the head office from assets",
        "A reduction in the loan balance"
      ],
      answer: 0,
      wrong: { 1: "A charge is security for a loan, not a liability to provide for.", 2: "The client still owns the building; it is only pledged.", 3: "The charge does not change the amount borrowed." },
      why: "Assets pledged as security for liabilities must be disclosed. The bank confirmation is a key source for such charges, which the auditor checks against the notes.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4e-13", o: "d4e", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about auditing Mirvola Co's bank and cash true or false?",
      rows: [
        "Old reconciling items need investigation",
        "The bank confirmation covers loans as well as balances",
        "Unpresented cheques should normally clear within a few weeks",
        "The client's bank statements make a confirmation unnecessary"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 0, 1],
      why: "Old items may hide errors or fraud; the bank confirms loans, facilities and security; genuine cheques usually clear soon. Statements held by the client are weaker than a reply sent straight to the auditor, and do not show facilities or security.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4e-14", o: "d4e", type: "mc", marks: 2, diff: 2,
      stem: "Four weeks before signing, Nesquora Co's bank has not replied to the confirmation request. What should the auditor do?",
      options: [
        "Use the client's bank statements instead and close the work",
        "Follow up with the bank, as the reply is key evidence",
        "Ask the client to telephone the bank",
        "Issue a qualified opinion"
      ],
      answer: 1,
      wrong: { 0: "Statements do not cover facilities, security and other matters the reply confirms.", 2: "The auditor should deal with the bank directly.", 3: "A modification is considered only if the evidence cannot be obtained." },
      why: "The bank confirmation is strong, wide-ranging evidence. The auditor chases the bank directly; only if the reply cannot be obtained are alternative procedures and the effect on the opinion considered.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4e-15", o: "d4e", type: "mc", marks: 2, diff: 3,
      stem: "On 31 December Orquell Co moved $200,000 from one bank account to another. The receipt was recorded on 31 December but the payment out on 2 January. What is the effect at the year end?",
      options: [
        "Cash is understated by $200,000",
        "There is no effect, as it is a transfer",
        "Payables are overstated by $200,000",
        "Cash is overstated by $200,000"
      ],
      answer: 3,
      wrong: { 0: "Recording the receipt but not the payment counts the money twice.", 1: "A transfer has no net effect only if both sides are recorded in the same period.", 2: "No supplier is involved, so payables are not affected." },
      why: "Recording the money arriving in one account before it leaves the other counts the $200,000 in both, overstating cash. The auditor checks both sides of transfers near the year end fall in the same period.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4f-01", o: "d4f", type: "match", marks: 2, diff: 1,
      stem: "For each procedure on Pavrelle Co's machinery, which assertion does it mainly test?",
      rows: [
        "Selecting machines from the register and finding them in the factory",
        "Selecting machines in the factory and finding them in the register"
      ],
      cols: ["Existence", "Completeness"],
      answer: [0, 1],
      why: "Register to asset shows recorded assets exist. Asset to register shows assets held are all recorded.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4f-02", o: "d4f", type: "mc", marks: 2, diff: 1,
      stem: "Which procedure best tests that Quorvelle Co owns the land shown in its financial statements?",
      options: [
        "Visiting the land",
        "Inspecting the title deeds",
        "Agreeing the land to the asset register",
        "Recalculating its depreciation"
      ],
      answer: 1,
      wrong: { 0: "A visit shows the land exists, not who owns it.", 2: "The register is the client's own record.", 3: "Land is not usually depreciated, and this tests valuation." },
      why: "Title deeds, or a land registry search, show legal ownership: the rights and obligations assertion. Inspection gives evidence of existence only.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4f-03", o: "d4f", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO procedures should the auditor perform on Ruvenna Co's additions to plant?",
      options: [
        "Vouch the cost to supplier invoices",
        "Agree the plant to the register of members",
        "Check that the items are capital and not repairs",
        "Confirm the plant with the client's customers",
        "Compare the additions with sales"
      ],
      answer: [0, 2],
      wrong: { 1: "The register of members records shareholders, not assets.", 3: "Customers know nothing of the client's plant.", 4: "Sales and additions have no direct link that would test cost." },
      why: "Additions are vouched to invoices to support their cost and ownership, and reviewed to check they improve or add assets rather than maintain them, so expenses are not capitalised.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4f-04", o: "d4f", type: "num", marks: 2, diff: 2,
      stem: "Selvaro Co sold a machine that cost $80,000 and had accumulated depreciation of $50,000, for $26,000. What loss on disposal should the auditor expect, to the nearest $?",
      answer: { value: 4000, dp: 0, unit: "$" },
      steps: ["Carrying amount = $80,000 − $50,000 = $30,000", "Loss = carrying amount − proceeds = $30,000 − $26,000 = $4,000"],
      why: "The gain or loss on disposal is the proceeds less the carrying amount. The auditor recalculates it, agrees the proceeds to the sale documents and checks the machine is removed from the register.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4f-05", o: "d4f", type: "mc", marks: 2, diff: 2,
      stem: "Tolquarra Co has capitalised $55,000 of routine repainting of its offices. What is the effect?",
      options: [
        "Assets and expenses are both overstated",
        "Assets are understated and profit overstated",
        "Assets are overstated and profit overstated",
        "Assets are overstated and profit understated"
      ],
      answer: 2,
      wrong: { 0: "Capitalising moves the cost out of expenses, so expenses are understated.", 1: "Adding the cost to assets raises them.", 3: "Removing the cost from expenses raises profit." },
      why: "Routine repainting maintains the asset and should be expensed. Capitalising it overstates property and understates expenses, so profit is overstated (offset slightly by any extra depreciation).",
      rev: ["solve", "fact"]
    },
    {
      id: "d4f-06", o: "d4f", type: "mc", marks: 2, diff: 3,
      stem: "Umvarra Co makes a large gain every time it sells one of its delivery vans. What does this most suggest?",
      options: [
        "The vans' useful lives are too long",
        "The vans' useful lives are too short",
        "The vans are impaired",
        "The disposal proceeds are understated"
      ],
      answer: 1,
      wrong: { 0: "Lives that are too long leave carrying amounts too high, causing losses.", 2: "Impaired assets would sell below carrying amount, giving losses.", 3: "Understated proceeds would reduce gains, not create them." },
      why: "Regular gains mean the vans are sold for more than their carrying amount, so they were depreciated too fast: the useful lives are too short, and depreciation is overstated.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4f-07", o: "d4f", type: "mc", marks: 2, diff: 2,
      stem: "Varnequo Co's properties were revalued by a surveyor it engaged. What must the auditor do before using the valuation as evidence?",
      options: [
        "Repeat the valuation using the audit team",
        "Accept it, as surveyors are qualified",
        "Ask the directors to confirm the values in writing only",
        "Assess the surveyor's competence and objectivity"
      ],
      answer: 3,
      wrong: { 0: "The audit team lacks the expertise; that is why a valuer is used.", 1: "Qualifications alone do not show the work is reliable or the valuer objective.", 2: "A representation does not test the valuation." },
      why: "The surveyor is a management's expert. The auditor assesses their competence, capabilities and objectivity, understands their work, and evaluates the assumptions and data used before relying on it.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4f-08", o: "d4f", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about Wolvanne Co's revalued property.\n1. If one property is revalued, all properties in that class must be revalued.\n2. A revalued building is no longer depreciated.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: buildings are depreciated on the revalued amount.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: IAS 16 revalues a whole class." },
      why: "IAS 16 requires the whole class to be revalued so values are not picked selectively. A revalued building still has a limited life, so it is depreciated on its revalued amount.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4f-09", o: "d4f", type: "mc", marks: 2, diff: 2,
      stem: "Xelvara Co has capitalised $400,000 of costs of developing a new product. Which procedure best tests whether the project meets the criteria for capitalisation?",
      options: [
        "Agreeing the costs to the asset register",
        "Reviewing feasibility studies and market evidence",
        "Confirming the costs with the staff who worked on the project",
        "Recalculating amortisation since the year began"
      ],
      answer: 1,
      wrong: { 0: "The register only records what the client decided to capitalise.", 2: "Staff can confirm time spent, not whether the criteria are met.", 3: "Amortisation starts only when the product is available for use, and does not test the criteria." },
      why: "IAS 38 requires technical feasibility, intention and ability to complete and use or sell, probable future economic benefits, adequate resources and reliable measurement. Budgets, feasibility studies and market evidence address these.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4f-10", o: "d4f", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO would indicate that Yelvarin Co's machinery may be impaired?",
      options: [
        "A machine has stood idle for several months after a product was withdrawn",
        "Machinery has been fully insured",
        "Demand for the products the machines make has fallen sharply",
        "Depreciation has been recalculated correctly",
        "A machine was serviced on schedule"
      ],
      answer: [0, 2],
      wrong: { 1: "Insurance does not affect whether an asset can recover its carrying amount.", 3: "Correct depreciation does not show the carrying amount is recoverable.", 4: "Regular servicing, if anything, suggests the machine is in use and cared for." },
      why: "Idle assets and falling demand for their output are signs that the cash an asset will generate may be below its carrying amount, so the auditor checks for an impairment review.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4f-11", o: "d4f", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following does NOT test the existence of Zorvenna Co's property, plant and equipment?",
      options: [
        "Inspecting assets selected from the register",
        "Tracing assets seen on site to the register",
        "Checking a vehicle's registration and seeing it in the yard",
        "Reviewing board minutes for authorised disposals and checking they are removed"
      ],
      answer: 1,
      wrong: { 0: "Register to asset is the classic test of existence.", 2: "Seeing the vehicle shows it exists.", 3: "Checking disposals are removed shows the register holds no assets that have gone." },
      why: "Tracing from the asset on site to the register tests completeness: that assets held are recorded. Existence starts from the register, or checks that disposed assets have been removed.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4f-12", o: "d4f", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about auditing Avronel Co's non-current assets true or false?",
      rows: [
        "The asset register total should be agreed to the general ledger",
        "Physical inspection shows that the client owns an asset",
        "Depreciation charges can be tested by analytical review",
        "Research costs may be capitalised if a project looks promising"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "The register is agreed to the ledger, and depreciation can be compared with expectations. Inspection shows existence, not ownership. Research costs are always expensed under IAS 38; only development may be capitalised.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4f-13", o: "d4f", type: "mc", marks: 2, diff: 2,
      stem: "Brelvaro Co bought a machine for $240,000 on 1 April. Its year ends on 31 December, and machines are depreciated straight line over 8 years with no residual value, charged by month. What depreciation should the auditor expect for the year?",
      options: ["$30,000", "$22,500", "$7,500", "$20,000"],
      answer: 1,
      wrong: { 0: "This is a full year's charge; the machine was owned for nine months.", 2: "This is three months' charge, for the months before the purchase.", 3: "This uses eight months, not the nine from April to December." },
      why: "Annual charge = $240,000 ÷ 8 = $30,000. Charged by month for April to December, nine months: $30,000 x 9 ÷ 12 = $22,500.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4f-14", o: "d4f", type: "mc", marks: 2, diff: 2,
      stem: "At Corvenu Co's factory the auditor cannot find four machines listed on the asset register. The production manager says they were scrapped last year. What is the risk and response?",
      options: [
        "Completeness; trace other assets from the factory to the register",
        "Existence; check whether the machines were scrapped and should be removed",
        "Classification; reclassify the machines as inventory",
        "Cut-off; check this year's additions"
      ],
      answer: 1,
      wrong: { 0: "Assets recorded but not found are an existence problem, not completeness.", 2: "Scrapped machines are not inventory.", 3: "The issue is old assets still recorded, not additions." },
      why: "Recorded assets that cannot be found may not exist, overstating assets. The auditor seeks evidence of the scrapping, checks they are removed with a loss on disposal, and considers whether other disposals have been missed.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4f-15", o: "d4f", type: "mc", marks: 2, diff: 2,
      stem: "Delvorra Co has capitalised $90,000 spent on a scientific study to find out whether a new material could be made. No product has yet been designed. What should the auditor conclude?",
      options: [
        "The cost is research and should be expensed",
        "The cost is development and may stay capitalised",
        "The cost should be amortised over five years",
        "The cost is inventory"
      ],
      answer: 0,
      wrong: { 1: "Development applies findings to plan or design a product; none exists yet.", 2: "Research is never capitalised, so there is nothing to amortise.", 3: "A study is not goods held for sale or use in production." },
      why: "Original investigation to gain new knowledge is research, which IAS 38 requires to be expensed. Only development costs meeting all the criteria are capitalised.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4g-01", o: "d4g", type: "mc", marks: 2, diff: 1,
      stem: "Under IAS 37, which of the following is needed before a provision is recognised?",
      options: [
        "A possible obligation and a remote outflow",
        "Present obligation, probable outflow, estimate",
        "A future obligation and a board decision",
        "A legal claim of any size against the entity"
      ],
      answer: 1,
      wrong: { 0: "A possible obligation is at most a contingent liability, and a remote one is ignored.", 2: "An obligation must exist now, from a past event; a board decision alone does not create one.", 3: "A claim leads to a provision only if an outflow is probable and can be estimated." },
      why: "A provision is recognised when a past event creates a present obligation, an outflow of resources is probable, and the amount can be estimated reliably.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4g-02", o: "d4g", type: "match", marks: 2, diff: 2,
      stem: "For each matter at Elvanto Co at the year end, what treatment do IAS 37's rules point to?",
      rows: [
        "A customer's claim the lawyers think the company will probably lose, estimated at $90,000",
        "A claim the lawyers think the company will probably win, though it could lose",
        "A claim the lawyers describe as having almost no chance of success"
      ],
      cols: ["Provision", "Disclose as contingent liability", "No provision or disclosure"],
      answer: [0, 1, 2],
      why: "A probable outflow that can be estimated is provided for. A possible outflow is disclosed as a contingent liability. A remote one needs neither.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4g-03", o: "d4g", type: "mr", marks: 2, diff: 2,
      stem: "A former employee is suing Fovrenta Co for unfair dismissal. Which TWO procedures give the best evidence of the likely outcome?",
      options: [
        "Writing, with the client's permission, to its lawyers for their assessment",
        "Asking the former employee for their view of the case",
        "Reviewing correspondence with the claimant and any settlement offers",
        "Recalculating the employee's final salary",
        "Comparing legal fees with last year"
      ],
      answer: [0, 2],
      wrong: { 1: "The claimant is not independent and the auditor should not contact them.", 3: "Final salary does not show the outcome of the claim.", 4: "Fee trends can reveal claims but not their likely outcome." },
      why: "The client's lawyers can assess the probable outcome and cost; correspondence and offers show how the claim stands and what it may cost to settle. Together they decide between provision and disclosure.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4g-04", o: "d4g", type: "mc", marks: 2, diff: 2,
      stem: "The directors of Gelvarro Co refuse to let the auditor contact its lawyers about a material claim. What does this create?",
      options: [
        "A material misstatement",
        "A going concern uncertainty",
        "A key audit matter only",
        "A limitation on the scope of the audit"
      ],
      answer: 3,
      wrong: { 0: "A refusal does not by itself mean the figures are wrong.", 1: "A claim may threaten going concern, but the refusal itself limits evidence.", 2: "This is a problem of evidence, not just a matter to highlight." },
      why: "If management prevents the auditor seeking evidence from the lawyers on a material claim and no alternative evidence is available, the auditor cannot obtain sufficient appropriate evidence, which may lead to a modified opinion.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4g-05", o: "d4g", type: "mc", marks: 2, diff: 3,
      stem: "Halvorin Co's loan agreement requires gearing below 50%. At the year end gearing was 58%, and the bank has not yet said whether it will waive the breach. What should the auditor consider?",
      options: [
        "Only whether interest has been paid on time",
        "Nothing, as the bank has taken no action",
        "Its classification and going concern",
        "Reclassifying the loan as equity"
      ],
      answer: 2,
      wrong: { 0: "Interest payment does not cure the covenant breach.", 1: "A breach may let the bank demand repayment at any time.", 3: "A loan is a liability whatever its covenants." },
      why: "A covenant breach at the year end may make the loan repayable on demand, so it may need to be shown as current unless a waiver was agreed by the year end. If the bank called it in, the company's ability to continue could be in doubt.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4g-06", o: "d4g", type: "mc", marks: 2, diff: 1,
      stem: "Ivoreth Co's loan of $500,000 is repayable in five equal annual instalments, the first due eight months after the year end. How much should be shown as a current liability?",
      options: ["$500,000", "Nil", "$400,000", "$100,000"],
      answer: 3,
      wrong: { 0: "Only the instalment due within 12 months is current.", 1: "One instalment falls due within 12 months.", 2: "$400,000 is the non-current part." },
      why: "Each instalment is $500,000 ÷ 5 = $100,000. The one due within 12 months of the year end is current; the remaining $400,000 is non-current.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4g-07", o: "d4g", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about auditing Jelvanne Co's bank loan.\n1. Interest charged should be recalculated using the rate in the loan agreement.\n2. The bank confirmation helps confirm the balance owed at the year end.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: the bank confirms the loan balance.", 1: "Statement 1 is also correct: recalculating interest tests the finance cost.", 3: "Both statements are correct." },
      why: "Interest is recalculated from the agreed rate and balance outstanding, and the bank's direct confirmation gives reliable evidence of the amount owed.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4g-08", o: "d4g", type: "mc", marks: 2, diff: 2,
      stem: "Kelvanto Co sells appliances with a two-year warranty and has a warranty provision of $180,000. Which procedure best tests the amount?",
      options: [
        "Compare it with actual claims made",
        "Agree the provision to last year's figure",
        "Confirm the provision with customers",
        "Obtain the sales director's verbal assurance"
      ],
      answer: 0,
      wrong: { 1: "Last year's figure may be wrong or out of date as sales change.", 2: "Customers do not know the client's expected warranty costs.", 3: "Verbal assurance from management is weak evidence for an estimate." },
      why: "A warranty provision is an estimate. Comparing the assumed claim rates with actual past claims, and with claims made after the year end, tests whether the estimate is reasonable.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4g-09", o: "d4g", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a useful source for finding claims that Lorvaine Co has not provided for?",
      options: [
        "Board minutes",
        "Legal fees in the expense accounts",
        "Correspondence with lawyers",
        "The non-current asset register"
      ],
      answer: 3,
      wrong: { 0: "Minutes often record discussion of claims and disputes.", 1: "Legal fees suggest lawyers are working on matters that may be claims.", 2: "Correspondence with lawyers may reveal claims not recorded." },
      why: "The asset register lists the client's assets and does not reveal claims. Minutes, legal fees and legal correspondence are where unrecorded claims are most often found.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4g-10", o: "d4g", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about Morvella Co's contingent liabilities true or false?",
      rows: [
        "A contingent liability is recognised in the statement of financial position",
        "A contingent liability is disclosed unless an outflow is remote",
        "A guarantee of another company's loan may be a contingent liability",
        "Contingent liabilities need no audit work"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Contingent liabilities are disclosed in the notes, not recognised, unless the chance of an outflow is remote. A guarantee is a typical example. The auditor must check that disclosures are complete and accurate.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4g-11", o: "d4g", type: "mc", marks: 2, diff: 3,
      stem: "Navrelle Co's year ends on 31 March. On 20 April the board decided to close a factory and announced it to staff. The draft financial statements include a restructuring provision at 31 March. What should the auditor conclude?",
      options: [
        "The provision is right, as the decision came before the report",
        "No provision at 31 March; disclose if material",
        "The provision should be doubled to be prudent",
        "The closure is a contingent asset"
      ],
      answer: 1,
      wrong: { 0: "No obligation existed at 31 March; the decision and announcement came after it.", 2: "Prudence does not create provisions without an obligation.", 3: "A closure cost is not an asset of any kind." },
      why: "At the year end there was no decision or announcement, so no present obligation. A provision cannot be recognised at 31 March; a material closure decided after the year end is a non-adjusting event to disclose.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4g-12", o: "d4g", type: "mc", marks: 2, diff: 3,
      stem: "Orvalla Co, a retailer, has long refunded unwanted goods within 60 days, though the law does not require it, and the policy is printed on its receipts. No refund provision has been made. What should the auditor conclude?",
      options: [
        "No provision is needed, as there is no legal obligation",
        "The refunds should be disclosed only",
        "A provision may be needed for refunds",
        "The refunds are a contingent asset"
      ],
      answer: 2,
      wrong: { 0: "An obligation can be constructive as well as legal.", 1: "Refunds are probable and can be estimated from experience, so a provision is needed, not only disclosure.", 3: "Refunds are outflows, not assets." },
      why: "A published, long-standing practice creates a valid expectation that refunds will be paid: a constructive obligation. If refunds are probable and can be estimated from past rates, a provision is needed.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4g-13", o: "d4g", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO procedures should the auditor perform on a new loan taken out by Pelvarra Co during the year?",
      options: [
        "Agree the amount received to the bank statement",
        "Confirm the loan with Pelvarra's customers",
        "Read the loan agreement for repayment terms and covenants",
        "Agree the loan to the register of members",
        "Count the cash received"
      ],
      answer: [0, 2],
      wrong: { 1: "Customers have no knowledge of the client's borrowing.", 3: "The register of members records shareholders, not lenders.", 4: "Loan money goes to the bank; there is no cash to count." },
      why: "The cash received is agreed to the bank statement, and the agreement is read for the amount, interest, repayment dates, security and covenants, which affect classification, disclosure and going concern.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4g-14", o: "d4g", type: "mc", marks: 2, diff: 2,
      stem: "Quelvaro Co has a loan of $600,000 at 5% a year, with interest paid each 30 June. Its year ends on 31 December. What accrued interest should the auditor expect at the year end?",
      options: ["$30,000", "$5,000", "$15,000", "$2,500"],
      answer: 2,
      wrong: { 0: "This is a full year's interest; only six months have passed since the last payment.", 1: "This is two months' interest.", 3: "This is one month's interest." },
      why: "Annual interest = $600,000 x 5% = $30,000. Interest for July to December, six months, is unpaid at the year end: $30,000 x 6 ÷ 12 = $15,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4g-15", o: "d4g", type: "mc", marks: 2, diff: 2,
      stem: "What part does a written representation play in auditing Rovanthe Co's provisions and claims?",
      options: [
        "It replaces the need to contact the lawyers",
        "It proves the amount of each provision",
        "It is used only when the client has no claims",
        "It supports completeness of claims"
      ],
      answer: 3,
      wrong: { 0: "Representations do not replace evidence from the lawyers.", 1: "Amounts need evidence such as lawyers' views and settlements.", 2: "It is obtained whether or not claims exist." },
      why: "Management confirms in writing that all known actual or possible claims have been disclosed to the auditor and treated properly. It supports completeness but does not replace other evidence.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4h-01", o: "d4h", type: "mc", marks: 2, diff: 2,
      stem: "Selquaro Co issued 100,000 shares with a nominal value of $0.50 each for $2.00 each. How should the issue be recorded?",
      options: [
        "Share capital $200,000",
        "Share capital $50,000; share premium $150,000",
        "Share capital $150,000; share premium $50,000",
        "Share capital $100,000; share premium $100,000"
      ],
      answer: 1,
      wrong: { 0: "Share capital records only the nominal value; the excess is premium.", 2: "This swaps the two amounts.", 3: "This treats the nominal value as $1.00." },
      why: "Share capital = 100,000 x $0.50 = $50,000; share premium = 100,000 x $1.50 = $150,000. Together they equal the $200,000 received.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4h-02", o: "d4h", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO procedures should the auditor perform on a share issue by Tolvaine Co during the year?",
      options: [
        "Agree the issue to board minutes and the cash received",
        "Confirm the issue with Tolvaine's suppliers",
        "Agree the new shares to the register of members",
        "Recalculate depreciation on the shares",
        "Agree the issue to the payroll"
      ],
      answer: [0, 2],
      wrong: { 1: "Suppliers have no part in a share issue.", 3: "Shares in issue are equity, not assets to depreciate.", 4: "Payroll records pay, not shares." },
      why: "The issue should be authorised (minutes), the money received (bank), and the shareholders recorded in the statutory register, with the split between nominal value and premium checked.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4h-03", o: "d4h", type: "mc", marks: 2, diff: 2,
      stem: "From which of the following may Umbrello Co lawfully pay a dividend?",
      options: [
        "Share premium",
        "Any reserve in the statement of financial position",
        "The revaluation surplus",
        "Distributable profits"
      ],
      answer: 3,
      wrong: { 0: "Share premium is a capital reserve and cannot be distributed as a dividend.", 1: "Only distributable reserves may be used.", 2: "A revaluation surplus is unrealised and not distributable." },
      why: "Dividends may be paid only from distributable profits: accumulated realised profits less accumulated realised losses. The auditor checks this before agreeing that dividends paid are lawful.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4h-04", o: "d4h", type: "mc", marks: 2, diff: 2,
      stem: "Varquell Co's directors declared a final dividend for the year two weeks after the year end. How should it be treated?",
      options: [
        "Accrued as a liability at the year end",
        "Deducted from share capital",
        "Disclosed in the notes, not recognised",
        "Recorded as an expense"
      ],
      answer: 2,
      wrong: { 0: "No obligation existed at the year end, so it is not a liability then.", 1: "Dividends come from retained earnings, not share capital.", 3: "Dividends are distributions to owners, never expenses." },
      why: "A dividend declared after the year end is a non-adjusting event: there was no obligation at the year end, so it is not recognised, but it is disclosed in the notes.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4h-05", o: "d4h", type: "mc", marks: 2, diff: 2,
      stem: "Why is a small error in Wenvaro Co's disclosure of directors' pay likely to be material?",
      options: [
        "Directors' pay is always above overall materiality",
        "It is material by nature, as readers take a close interest in it",
        "It is a significant risk in every audit",
        "It affects the going concern assessment"
      ],
      answer: 1,
      wrong: { 0: "Directors' pay is often below overall materiality in amount.", 2: "It is sensitive, but it is not automatically a significant risk.", 3: "Pay disclosure does not usually affect going concern." },
      why: "Some items are material by their nature rather than size. Directors' pay is of particular interest to shareholders, and the law requires it to be disclosed, so even small errors can matter.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4h-06", o: "d4h", type: "match", marks: 2, diff: 2,
      stem: "Match each procedure at Xorvanne Co to the item it mainly tests.",
      rows: [
        "Agreeing the number of shares to the register of members",
        "Agreeing the amounts paid to board minutes and checking distributable profits",
        "Agreeing bonuses to service contracts and recalculating them against targets"
      ],
      cols: ["Share capital", "Dividends", "Directors' pay"],
      answer: [0, 1, 2],
      why: "The register of members supports share capital; dividends are agreed to their authorisation and checked as lawful; bonuses are agreed to the contracts that set them.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4h-07", o: "d4h", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about auditing Yolvara Co's reserves.\n1. Opening reserves should be agreed to last year's audited financial statements.\n2. A revaluation surplus may be used to pay a cash dividend.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: a revaluation surplus is unrealised and not distributable.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: opening balances come from last year's audited figures." },
      why: "Opening reserves are agreed to the prior year's audited statements, and movements are tested. A revaluation surplus is an unrealised gain, not available to pay dividends.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4h-08", o: "d4h", type: "mr", marks: 2, diff: 2,
      stem: "The finance director of Zalvorne Co received a bonus of $85,000. Which TWO procedures test it?",
      options: [
        "Agree the bonus terms to the service contract and board minutes",
        "Compare the bonus with the sales director's bonus",
        "Recalculate the bonus using the agreed targets and actual results",
        "Ask the finance director to confirm the amount verbally",
        "Agree the bonus to the register of members"
      ],
      answer: [0, 2],
      wrong: { 1: "Another director's bonus may follow different terms.", 3: "Verbal confirmation from the person paid is weak evidence.", 4: "The register of members records shareholdings, not pay." },
      why: "The bonus should be authorised and set by contract or board decision, and its amount recalculated from the agreed targets and audited results, then agreed to the payroll and the disclosure.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4h-09", o: "d4h", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT appropriate evidence of the share capital of Alvenquo Co?",
      options: [
        "The register of members",
        "Board minutes approving share issues",
        "The filing of new shares with the companies registry",
        "The sales ledger"
      ],
      answer: 3,
      wrong: { 0: "The register records shareholders and their shares.", 1: "Minutes show issues were authorised.", 2: "Filings with the registry are independent records of share capital." },
      why: "The sales ledger records customer balances and has nothing to do with share capital. The register, minutes and registry filings all support the shares in issue.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4h-10", o: "d4h", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about Brovanta Co's equity true or false?",
      rows: [
        "A bonus issue of shares brings in no cash",
        "Share premium may be used to pay a cash dividend",
        "Movements in reserves should be agreed to supporting workings",
        "A share issue needs no authorisation"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "A bonus issue moves reserves into share capital without cash. Share premium is not distributable. Reserve movements are tested, and share issues must be authorised by the directors or shareholders.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4h-11", o: "d4h", type: "mc", marks: 2, diff: 3,
      stem: "Reading Celvorin Co's expense claims, the auditor finds the company pays the rent on a flat used privately by the managing director. It is not in the directors' pay disclosure. What is the issue?",
      options: [
        "The disclosure is incomplete, as benefits count as pay",
        "There is no issue, as rent is not pay",
        "The rent should be capitalised",
        "The rent is a contingent liability"
      ],
      answer: 0,
      wrong: { 1: "Benefits in kind are part of directors' remuneration.", 2: "Rent of a flat for private use is not an asset of the company.", 3: "The rent is being paid; it is not a possible future liability." },
      why: "Directors' remuneration includes benefits in kind as well as salary. Leaving out the flat makes the disclosure incomplete, and as directors' pay is material by nature, it should be corrected.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4h-12", o: "d4h", type: "mc", marks: 2, diff: 2,
      stem: "The board minutes of Dolvarre Co show a $60,000 loan to a director at no interest. What should the auditor check?",
      options: [
        "That the loan is treated as directors' salary",
        "Its disclosure and that it is lawful",
        "That the loan is written off",
        "That the loan is shown in share capital"
      ],
      answer: 1,
      wrong: { 0: "A loan is not salary, though any interest forgone may be a benefit.", 2: "Nothing shows the loan is irrecoverable.", 3: "A loan to a director is an asset, not share capital." },
      why: "A loan to a director is a related party transaction to disclose, and company law may restrict such loans. The auditor checks its authorisation, terms, disclosure and compliance with the law.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4h-13", o: "d4h", type: "mc", marks: 2, diff: 1,
      stem: "Evorlin Co has 2,000,000 shares in issue and the board approved a dividend of $0.06 a share, paid before the year end. What amount should the auditor agree to the bank statement?",
      options: ["$12,000", "$120,000", "$1,200,000", "$60,000"],
      answer: 1,
      wrong: { 0: "This moves the decimal point one place.", 2: "This uses $0.60 a share.", 3: "This uses 1,000,000 shares." },
      why: "Dividend = 2,000,000 x $0.06 = $120,000, which should be agreed to the board minutes and the payment on the bank statement.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4h-14", o: "d4h", type: "mc", marks: 2, diff: 2,
      stem: "Felvaro Co made a 1-for-4 bonus issue during the year. Which evidence is most relevant to the audit of the issue?",
      options: [
        "Cash received on the bank statement",
        "Purchase invoices",
        "Approval and the transfer from reserves",
        "Customer confirmations"
      ],
      answer: 2,
      wrong: { 0: "A bonus issue brings in no cash.", 1: "Purchase invoices have no link to a share issue.", 3: "Customers have no part in the issue." },
      why: "In a bonus issue, shares are issued free to existing shareholders by moving an amount from reserves to share capital. The auditor checks the approval, the number of shares and the reserve transfer.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4h-15", o: "d4h", type: "mc", marks: 2, diff: 2,
      stem: "Why does the auditor of Gorvanta Co ask for a written representation about directors' pay?",
      options: [
        "To replace testing of the payroll",
        "To confirm the directors agree with their pay levels",
        "To meet a legal duty to publish it",
        "To support completeness of the disclosure"
      ],
      answer: 3,
      wrong: { 0: "A representation supports but never replaces audit procedures.", 1: "Whether directors like their pay is not an audit matter.", 2: "Publishing the disclosure is the company's duty, not the purpose of a representation." },
      why: "Some benefits may sit outside the payroll and be known only to the directors. A written representation that the disclosure is complete supports the auditor's other work on this sensitive area.",
      rev: ["solve", "fact"]
    },
    // added 2026-11-24: trade discounts and rebates, insurance claims, inventory close to cost, part exchange, depreciation by months
    {
      id: "d4a-16", o: "d4a", type: "mc", marks: 2, diff: 2,
      stem: "Nevanto Co earns a 3% discount on all its purchases in the year from its main supplier once those purchases exceed $2m. At the year end Nevanto recorded a receivable of $78,000 for the discount, on purchases from the supplier of $2.6m. Which procedure gives the best evidence of the amount of the receivable?",
      options: ["Recalculate 3% of purchases from the supplier, agreeing the rate and threshold to the signed agreement", "Ask the purchasing director to confirm in writing that the full discount is due", "Agree the $78,000 to the other receivables listing, the general ledger and the trial balance", "Trace a sample of the supplier's invoices for the final month of the year to the purchase ledger listing"],
      answer: 0,
      wrong: { 1: "A representation from management is internal evidence and does not test the figure; better evidence is available.", 2: "Agreeing to the client's own listing shows the amount is recorded, not that it is right.", 3: "That tests whether purchases are recorded (completeness), not the discount owed." },
      why: "The discount is a calculation under a contract: recalculating 3% x $2.6m = $78,000 from purchase records, with the rate and the $2m threshold agreed to the signed agreement, tests accuracy and that the condition was met.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-17", o: "d4a", type: "mr", marks: 2, diff: 2,
      stem: "Pelgrave Co has recorded a $45,000 volume rebate receivable from a supplier at its 31 March year end. Which TWO procedures give evidence that the rebate exists and will be received?",
      options: ["Agree the rebate to a credit note or cash received from the supplier after the year end", "Obtain a confirmation of the rebate from the supplier, or agree it to the supplier's statement", "Inspect the board minutes that approved recording the rebate", "Review the purchase ledger for invoices posted after the year end", "Recalculate the rebate from the purchases in Pelgrave's own ledger"],
      answer: [0, 1],
      wrong: { 2: "Board approval shows the client authorised the entry (a control), not that the supplier owes the rebate.", 3: "That searches for unrecorded liabilities, testing completeness of payables.", 4: "Recalculation tests the amount from the client's records; it does not show the supplier accepts it owes the rebate." },
      why: "Existence and recoverability need evidence from the supplier: its confirmation or statement, or the credit note or cash received after the year end, which settles the rebate.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-18", o: "d4a", type: "mc", marks: 2, diff: 2,
      stem: "In May a fire destroyed inventory at Rossmere Co's warehouse. The insurer has accepted Rossmere's claim, and at the 30 June year end Rossmere recorded a receivable of $120,000. Which procedure gives the most reliable evidence that the receivable will be recovered?",
      options: ["Ask Rossmere's lawyers to confirm the amount of the insurance claim", "Obtain a written representation from the directors that the claim will be paid", "Agree the claim to the cost of the destroyed inventory shown in Rossmere's inventory records", "Agree the amount to the insurer's acceptance and to cash received after the year end"],
      answer: 3,
      wrong: { 0: "The lawyers are not party to an insurance claim; they cannot confirm what the insurer will pay.", 1: "A representation is internal evidence and cannot replace the evidence available from the insurer.", 2: "The cost shows the loss suffered, not what the insurer will pay: the policy may have an excess or a limit." },
      why: "Correspondence from the insurer is third-party evidence of the amount accepted, and cash received after the year end shows the receivable was recovered.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-19", o: "d4a", type: "match", marks: 2, diff: 2,
      stem: "Ottley Co has recorded a receivable for an insurance claim after storm damage. Are the following statements about auditing it true or false?",
      rows: ["The insurer's letter accepting the claim is strong evidence, as it comes from a third party", "A confirmation from Ottley's lawyers is the main evidence of the amount", "The receivable may be recognised only when receipt is virtually certain", "A written representation from the directors is enough evidence of the amount"],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Insurer correspondence and cash received after the year end are the key evidence. Lawyers play no part in an insurance claim, IAS 37 allows a reimbursement only when virtually certain, and a representation cannot replace available external evidence.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-16", o: "d4c", type: "mc", marks: 2, diff: 2,
      stem: "Tarrow Co values its finished goods at standard cost. Which procedure best tests whether the standard costs approximate actual cost?",
      options: ["Compare standard material and labour costs with recent invoices and payroll rates, and review the variances", "Compare each standard cost with the selling prices achieved for the product after the year end", "Agree each standard cost used in the valuation to the standard cost master file", "Obtain a written representation from the directors that the standards are current"],
      answer: 0,
      wrong: { 1: "Selling prices after the year end test net realisable value, not cost.", 2: "Agreeing to the client's own master file shows the file was used, not that the standards match actual cost.", 3: "Evidence of actual cost is available, so a representation is not appropriate evidence." },
      why: "IAS 2 allows standard cost only if the result approximates cost. Comparing the standards with actual invoices and payroll, and looking at the size of variances, shows whether they are up to date.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-17", o: "d4c", type: "mc", marks: 2, diff: 1,
      stem: "Under IAS 2, a retailer may measure its inventory using the retail method (selling price less a gross margin) only if the result ________.\nWhich words correctly complete this sentence?",
      options: ["is lower than last year's valuation", "approximates the selling price", "has been agreed with the main suppliers", "approximates cost"],
      answer: 3,
      wrong: { 0: "Comparing with last year is an analytical procedure, not the condition for using the method.", 1: "The method starts from selling price; the result must approximate cost, not selling price.", 2: "Suppliers have no part in the retailer's valuation method." },
      why: "IAS 2 allows the retail method and standard cost as practical measures if the result approximates cost. The auditor tests that the margin used is realistic, allowing for marked-down lines.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-18", o: "d4c", type: "mc", marks: 2, diff: 3,
      stem: "Ulverby Co values its inventory at standard cost.\n1. Large adverse purchase price variances at the year end suggest the standard costs are lower than actual cost.\n2. Because inventory is held at standard cost, the auditor does not need to compare it with net realisable value.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: the lower of cost and NRV still applies whatever cost method is used.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: an adverse price variance means actual cost exceeded standard." },
      why: "An adverse price variance arises when actual cost is above standard, so the standards understate cost and need updating. Standard cost is only a way of measuring cost; NRV must still be tested.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-16", o: "d4f", type: "num", marks: 2, diff: 2,
      stem: "Gorran Co bought a new van with a list price of $48,000. The dealer took Gorran's old van in part exchange, with an allowance of $9,000 (equal to its fair value), and Gorran paid $39,000 in cash. The old van cost $30,000 and its accumulated depreciation at the date of exchange was $24,000. What gain on disposal of the old van should the auditor expect, in $?",
      answer: { value: 3000, dp: 0, unit: "$" },
      steps: [
        "Carrying amount of the old van = 30,000 − 24,000 = $6,000.",
        "Disposal proceeds = the part-exchange allowance = $9,000.",
        "Gain = 9,000 − 6,000 = $3,000.",
        "Check: the new van's cost = cash 39,000 + allowance 9,000 = $48,000, its list price."
      ],
      why: "In a part exchange the allowance for the old asset is its disposal proceeds; the gain is proceeds less carrying amount.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-17", o: "d4f", type: "mc", marks: 2, diff: 2,
      stem: "Hensley Co traded in an old forklift truck, with a fair value of $5,000, and paid $27,000 in cash for a new one. It recorded the new forklift at $27,000. What is the misstatement?",
      options: ["The new forklift's cost is overstated by $5,000", "There is none, as cost is the cash paid", "The new forklift's cost is understated by $5,000", "The new forklift's cost is understated by $32,000"],
      answer: 2,
      wrong: { 0: "The direction is reversed: the trade-in is part of what was paid, so cost is more than the cash.", 1: "IAS 16 measures cost as the fair value of everything given, including the asset traded in.", 3: "$32,000 is the correct cost, not the misstatement: the gap is 32,000 − 27,000." },
      why: "Cost under IAS 16 is the fair value of the consideration: $27,000 cash + $5,000 trade-in = $32,000. Recording $27,000 understates cost by $5,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-18", o: "d4f", type: "mr", marks: 2, diff: 2,
      stem: "Inchley Co bought a new machine, part exchanging its old one. Which TWO procedures should the auditor perform?",
      options: ["Agree the full price and the part-exchange allowance to the supplier's invoice, and the cash paid to the bank statement", "Check the old machine is removed from the register and recalculate its gain or loss, using the allowance as proceeds", "Inspect the old machine at Inchley's premises to confirm it still exists", "Agree the new machine's cost in the register to the cash paid on the bank statement", "Ask Inchley's bank to confirm the value of the new machine"],
      answer: [0, 1],
      wrong: { 2: "The old machine has gone to the supplier; finding it on site would show the disposal is wrong, not test it.", 3: "Cost includes the allowance as well as the cash, so agreeing to the cash alone supports a wrong figure.", 4: "The bank has no knowledge of the machine's value." },
      why: "The invoice shows the full price and the allowance, and the bank the cash, so cost (cash plus the trade-in at fair value) is tested. The old asset's removal and gain or loss complete the exchange.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-19", o: "d4f", type: "num", marks: 2, diff: 2,
      stem: "Kelsall Co's year ends on 31 December 20X6. It bought a machine for $180,000 on 18 March 20X6. Machines are depreciated straight line over six years, with no residual value, and a full month's charge in the month of purchase. What depreciation charge on the machine for 20X6 should the auditor expect, in $?",
      answer: { value: 25000, dp: 0, unit: "$" },
      steps: [
        "Annual charge = 180,000 ÷ 6 = $30,000; monthly = $2,500.",
        "Months charged: March to December = 10 (March counts in full).",
        "Charge = 10 x 2,500 = $25,000.",
        "Check: 180,000 x 10/72 = $25,000."
      ],
      why: "The policy charges a full month in the month of purchase, so March to December gives ten months of a six-year life.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-20", o: "d4f", type: "mc", marks: 2, diff: 2,
      stem: "Lanark Co's year ends on 31 March 20X6. On 10 September 20X5 it bought equipment for $96,000, depreciated straight line over four years with no residual value. A full month's depreciation is charged in the month of purchase. What charge for the year should the auditor expect?",
      options: ["$8,000", "$12,000", "$14,000", "$24,000"],
      answer: 2,
      wrong: { 0: "This counts only to December (four months), as if the year ended on 31 December.", 1: "This starts in October, missing the full month for September.", 3: "This charges a full year, though the equipment was held for only seven months." },
      why: "Annual charge 96,000 ÷ 4 = $24,000, or $2,000 a month. September to March is seven months, counting September in full: 7 x 2,000 = $14,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4g-16", o: "d4g", type: "mc", marks: 2, diff: 3,
      stem: "A flood damaged Saltash Co's premises in November, and Saltash claimed $300,000 from its insurer. At the 31 December year end, and still at the end of the audit, the insurer has not said whether it will pay. Saltash has recognised a $300,000 receivable. What should the auditor conclude?",
      options: ["It is acceptable, as the claim has been submitted", "It should not be recognised until recovery is virtually certain", "It is acceptable if Saltash's lawyers confirm it", "It should be halved to reflect the uncertainty"],
      answer: 1,
      wrong: { 0: "Submitting a claim gives no certainty that the insurer will pay.", 2: "Lawyers cannot commit the insurer; only its acceptance or payment shows recovery.", 3: "IAS 37 has no partial recognition for an uncertain inflow; it is recognised only when virtually certain." },
      why: "Under IAS 37 a reimbursement or contingent asset is recognised only when virtually certain. Until the insurer accepts, the receivable is a misstatement; if an inflow is probable, it is disclosed instead.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-d4-01", area: "d", o: ["d4b", "d4c"],
      scenario: "Halquara Co, a builders' merchant, counts its inventory at its main yard on 31 March 20X6, its year end. The audit senior, Imelda Rask, is attending. The count instructions say each area is counted by the warehouse staff who usually work there, in pairs. All goods movements stop during the count. The last goods received note before the count is GRN 7712. Imelda notices pallets of timber labelled 'Sold to Stavrin Builders, awaiting collection'. She also learns that 3,000 boxes of a discontinued floor tile, costing $14 a box, are expected to sell after the year end for $15 a box, less a 10% commission to the agent who will sell them. Halquara also holds material inventory, worth about $600,000, at a depot run by an independent haulier.",
      items: [
        {
          id: "mtq-d4-01-1", type: "mc", marks: 2, diff: 2,
          stem: "What is the main weakness in Halquara's count instructions?",
          options: [
            "Goods movements stop during the count",
            "Counters work in pairs",
            "Staff count the areas they usually work in",
            "The count is held at the year end"
          ],
          answer: 2,
          wrong: { 0: "Stopping movements is good practice; it avoids double counting.", 1: "Counting in pairs is good practice.", 3: "A year-end count avoids the need to roll the figures forward." },
          why: "At least one counter in each pair should be independent of the area. Staff counting their own areas could hide losses or errors in their own records.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d4-01-2", type: "match", marks: 2, diff: 2,
          stem: "Does each of Imelda's test counts mainly test existence or completeness?",
          rows: [
            "Choosing items from the count sheets and finding them in the yard",
            "Choosing pallets in the yard and finding them on the count sheets",
            "Checking that goods in a back store, away from the main yard, appear on the sheets",
            "Recounting lines with the highest value on the sheets"
          ],
          cols: ["Existence", "Completeness"],
          answer: [0, 1, 1, 0],
          why: "Starting from the count sheets and finding the goods tests existence, whatever the lines' value. Starting from the goods, in the yard or in a back store that could be missed, and finding them on the sheets tests completeness.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d4-01-3", type: "mc", marks: 2, diff: 2,
          stem: "By how much should the discontinued tiles be written down?",
          options: ["Nil", "$1,500", "$3,000", "$4,500"],
          answer: 1,
          wrong: { 0: "NRV of $13.50 a box is below cost of $14, so a write-down is needed.", 2: "This takes NRV as $13 a box, deducting $2 rather than 10% of $15 ($1.50).", 3: "This is the whole commission, 3,000 x $1.50, not the shortfall of NRV below cost." },
          why: "NRV = $15 − 10% x $15 = $13.50 a box, below cost of $14. Write-down = 3,000 x ($14 − $13.50) = $1,500; the tiles are stated at $40,500.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d4-01-4", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO procedures give evidence of the inventory held at the haulier's depot?",
          options: [
            "Obtaining a confirmation of quantities direct from the haulier",
            "Reviewing Halquara's sales invoices to the haulier",
            "Attending the depot to inspect or count the goods",
            "Obtaining a written representation that the goods exist",
            "Agreeing the goods to Halquara's purchase orders"
          ],
          answer: [0, 2],
          wrong: { 1: "Halquara does not sell the goods to the haulier; it only stores them there.", 3: "A representation cannot replace evidence of existence of material inventory.", 4: "Orders show goods were bought, not that they are held now." },
          why: "For material inventory held by a third party, the auditor obtains a confirmation direct from the holder and/or inspects the goods there.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d4-01-5", type: "mc", marks: 2, diff: 3,
          stem: "At the final audit, Imelda finds goods on GRN 7714 included in the count and in March purchases. What does this suggest?",
          options: [
            "Inventory and purchases are understated",
            "Later goods were counted and recorded early",
            "Revenue is overstated",
            "Cut-off is correct, as the goods arrived soon after"
          ],
          answer: 1,
          wrong: { 0: "Including goods received after the year end makes both figures too high, not too low.", 2: "A goods received note concerns purchases, not sales.", 3: "Goods received after the cut-off point belong to the next period, however soon after." },
          why: "GRN 7714 follows the last pre-count note, 7712, so the goods arrived after the count. Recording them in March purchases and inventory is a cut-off error that overstates both, though profit is unaffected if both are misstated equally.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-d4-02", area: "d", o: ["d4a", "d4d", "d4e"],
      scenario: "Jasvennor Co distributes cleaning products. Its year ends on 31 December 20X6. The audit manager, Feodor Lanik, reviews the following. (1) A customer's reply to a positive confirmation agrees $36,000 of the $45,000 balance and says $9,000 was paid by bank transfer on 31 December. (2) Eleven customers did not reply. (3) A key supplier's statement shows $82,000 owed; Jasvennor's ledger shows $61,000. Goods worth $21,000 delivered on 28 December are recorded on a goods received note but the invoice was posted on 9 January and nothing was accrued. (4) The bank reconciliation lists unpresented cheques of $95,000; of these, $70,000 cleared the bank only in the third week of February. (5) A warranty and returns provision is based on 2% of sales, the same rate as five years ago.",
      items: [
        {
          id: "mtq-d4-02-1", type: "mc", marks: 2, diff: 2,
          stem: "What should Feodor do about the $9,000 difference in note (1)?",
          options: [
            "Record it as a misstatement",
            "Check the receipt to the bank statement in early January",
            "Ask the customer to confirm $45,000",
            "Remove the customer from the sample"
          ],
          answer: 1,
          wrong: { 0: "A payment in transit is a timing difference, not a misstatement of the receivable.", 2: "The customer has explained the difference; pressing for agreement is not evidence.", 3: "Removing a balance with a difference hides evidence." },
          why: "Cash sent on the last day may reach the client's bank after the year end. Seeing the $9,000 credited early in January shows the difference is timing, and the ledger balance was right.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d4-02-2", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO procedures are suitable for the eleven customers who did not reply?",
          options: [
            "Agree the balances to cash received after the year end",
            "Treat the balances as agreed",
            "Vouch unpaid amounts to invoices, orders and signed dispatch notes",
            "Reduce the balances by 10% to be prudent",
            "Ask Jasvennor's sales team to confirm them"
          ],
          answer: [0, 2],
          wrong: { 1: "No reply to a positive request gives no evidence.", 3: "An arbitrary reduction is not an audit procedure.", 4: "Evidence from the client's own staff is not independent." },
          why: "Alternative procedures for non-replies give evidence that each balance exists: payment after the year end, or the documents behind an unpaid balance.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d4-02-3", type: "mc", marks: 2, diff: 2,
          stem: "What is the misstatement in trade payables from note (3)?",
          options: [
            "Overstated by $21,000",
            "No misstatement, as the invoice was later posted",
            "Understated by $61,000",
            "Understated by $21,000"
          ],
          answer: 3,
          wrong: { 0: "Leaving a liability out understates payables.", 1: "Posting in January puts the liability in the wrong period.", 2: "The $61,000 recorded is correct as far as it goes; only $21,000 is missing." },
          why: "Goods received on 28 December created a liability at the year end. Without an invoice or accrual, payables, and purchases, are understated by $21,000, which explains the difference with the supplier's statement.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d4-02-4", type: "mc", marks: 2, diff: 3,
          stem: "What does note (4) most suggest?",
          options: [
            "Cheques were held back after being recorded",
            "The bank was slow, so no action is needed",
            "Cash is overstated by $70,000",
            "Payables are overstated by $95,000"
          ],
          answer: 0,
          wrong: { 1: "Cheques normally clear within days or a couple of weeks; seven weeks needs explaining.", 2: "Recording payments early reduces the cash figure; it does not overstate it.", 3: "Recording payments reduces payables, so if anything they are understated." },
          why: "Cheques clearing seven weeks late were probably sent after the year end. Entering them in December reduced cash and payables, flattering payables days. The auditor checks when suppliers received them and adds back those not sent.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d4-02-5", type: "match", marks: 2, diff: 2,
          stem: "Would each procedure help test the warranty and returns provision in note (5)?",
          rows: [
            "Comparing the 2% rate with actual claims and returns in recent years",
            "Reviewing claims and returns made after the year end",
            "Agreeing the provision to last year's audited figure",
            "Confirming the provision with Jasvennor's customers"
          ],
          cols: ["Yes", "No"],
          answer: [0, 0, 1, 1],
          why: "An estimate is tested against what actually happens: past claim rates and claims after the year end. Last year's figure may be out of date, and customers cannot know the client's expected costs.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    },
    {
      id: "mtq-d4-03", area: "d", o: ["d4f"],
      scenario: "You are the audit senior on Trevose Fabrications Co, a maker of steel shelving, for the year ended 31 December 20X6. You are auditing plant and machinery, which has a carrying amount of $1.9m. Materiality is $45,000. You have found:\n(1) Plant is depreciated straight line over five years with no residual value. A full month's depreciation is charged in the month of purchase and none in the month of disposal.\n(2) On 14 August 20X6 Trevose bought a new laser cutter (P-219) from Hallam Tools at a list price of $210,000. Hallam took the old laser cutter (P-104) in part exchange, with an allowance of $30,000, equal to its fair value, and Trevose paid $180,000 in cash. The register records P-219 at $180,000, the cash paid.\n(3) P-104 is still in the register, and a full year's depreciation has been charged on it for 20X6.\n(4) On your tour of the factory you could not find the hydraulic press (P-188). The production manager says it broke down in June and was sold for scrap; nothing has been recorded.\n\nAn extract from the asset register is below.",
      table: {
        caption: "Trevose Fabrications Co: asset register extract, plant and machinery, 31 December 20X6",
        head: ["Code", "Description", "Date bought", "Cost ($)", "20X6 depreciation charged ($)"],
        rows: [
          ["P-104", "Laser cutter (old)", "1 January 20X3", "150,000", "30,000"],
          ["P-176", "CNC lathe", "1 January 20X4", "120,000", "24,000"],
          ["P-188", "Hydraulic press", "1 July 20X2", "60,000", "12,000"],
          ["P-219", "Laser cutter (new)", "14 August 20X6", "180,000", "12,000"],
          ["P-221", "Spray booth", "3 November 20X6", "48,000", "1,600"]
        ]
      },
      items: [
        {
          id: "mtq-d4-03-1", type: "num", marks: 2, diff: 2,
          stem: "Calculate the depreciation charge for 20X6 that the auditor should expect on the new laser cutter (P-219), measured at its correct cost. Give your answer in $.",
          answer: { value: 17500, dp: 0, unit: "$" },
          steps: [
            "Correct cost = cash 180,000 + part-exchange allowance 30,000 = $210,000.",
            "Annual charge = 210,000 ÷ 5 = $42,000; monthly = $3,500.",
            "Months: August (in full) to December = 5; charge = 5 x 3,500 = $17,500."
          ],
          why: "Cost is the fair value of all the consideration, cash plus the old asset, and the policy charges a full month in August. Trevose charged $12,000: four months on $180,000.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d4-03-2", type: "mc", marks: 2, diff: 3,
          stem: "What gain or loss on the disposal of the old laser cutter (P-104) should the auditor expect?",
          options: ["Loss of $10,000", "Loss of $12,500", "Loss of $30,000", "Gain of $30,000"],
          answer: 1,
          wrong: { 0: "This charges depreciation for August as well, but the policy makes no charge in the month of disposal.", 2: "This leaves out the seven months' depreciation for 20X6 up to the disposal.", 3: "This treats the whole allowance as a gain, ignoring the carrying amount." },
          why: "Depreciation is $30,000 a year ($2,500 a month): 3 years to 31 December 20X5 = $90,000, plus January to July 20X6 = $17,500. Carrying amount 150,000 − 107,500 = $42,500; proceeds $30,000 give a loss of $12,500.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d4-03-3", type: "mc", marks: 2, diff: 2,
          stem: "Consider these statements about the part exchange.\n1. P-219 should be recorded at a cost of $210,000.\n2. P-104 should stay in the register until it is fully depreciated.\n3. Agreeing the allowance to Hallam's invoice and the $180,000 to the bank statement tests the cost of P-219.\nWhich of the statements are correct?",
          options: ["1 only", "3 only", "1 and 3 only", "1, 2 and 3"],
          answer: 2,
          wrong: { 0: "Statement 3 is also correct: the invoice and bank statement are the evidence of both parts of the cost.", 1: "Statement 1 is also correct: cost includes the fair value of the asset given up.", 3: "Statement 2 is wrong: P-104 left the business in August and must be removed then." },
          why: "IAS 16 measures P-219 at the fair value of the consideration, $180,000 + $30,000. P-104 was disposed of in August, so it is removed and a loss recognised; the invoice and bank statement support the cost.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d4-03-4", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO procedures should the auditor perform on the hydraulic press (P-188) in fact (4)?",
          options: ["Inspect the scrap dealer's paperwork and agree any proceeds to the cash book and bank statement", "Trace P-188 from the factory floor to the register to test completeness", "Once the disposal is recorded, check P-188 is removed from the register and recalculate the loss on disposal", "Obtain a written representation from the directors that P-188 still exists"],
          answer: [0, 2],
          wrong: { 1: "The press is not on the floor, and floor-to-register tests completeness, not whether a listed asset still exists.", 3: "The tour and the manager's account point the other way; a representation cannot outweigh that evidence." },
          why: "The press appears to have been disposed of in June: the auditor obtains evidence of the disposal and proceeds, and checks it is removed, with depreciation stopped and the loss recognised, so that PPE is not overstated.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d4-03-5", type: "mc", marks: 2, diff: 1,
          stem: "Selecting P-188 from the asset register and looking for it in the factory tests the ________ of plant and machinery.\nWhich word(s) correctly complete this sentence?",
          options: ["completeness", "rights and obligations", "classification", "existence"],
          answer: 3,
          wrong: { 0: "Completeness is tested the other way, from the asset on site to the register.", 1: "Rights are tested by documents of title, such as purchase invoices.", 2: "Classification is about capital and revenue items and the right category." },
          why: "Testing from the register to the physical asset shows whether recorded assets really exist; failing to find P-188 is evidence that PPE is overstated.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-d4-04", area: "d", o: ["d4a"],
      scenario: "You are auditing receivables at Elverton Supplies Co, a wholesaler of catering packaging, for the year ended 30 September 20X6. Elverton sells on 30-day credit terms to about 600 cafés, hotels and event caterers. Trade receivables are $3.84m and materiality is $95,000. You sent positive confirmation requests to 40 customers; those with exceptions are shown in the table below. You have also noted:\n(1) Elverton buys most of its stock from Corlan Packaging. Their agreement gives Elverton a rebate of 2% on purchases above the first $4m in each year to 30 September, paid by credit note in December. Purchases from Corlan in the year were $5.2m, and Elverton has recorded a rebate receivable of $104,000.\n(2) In August a burst pipe damaged inventory costing $160,000. Elverton has claimed $160,000 from its insurer and recognised a receivable for that amount.\n(3) The insurance policy carries an excess of $10,000 on each claim.\n(4) The insurer's loss adjuster inspected the damage in September; the insurer has not yet replied.",
      table: {
        caption: "Elverton Supplies Co: receivables confirmations with exceptions, 30 September 20X6",
        head: ["Customer", "Ledger balance ($)", "Reply ($)", "Customer's comment"],
        rows: [
          ["Brightwater Cafés", "48,900", "40,100", "$8,800 paid on 29 September"],
          ["Dunmore Leisure", "35,200", "No reply", "–"],
          ["Fenwick Events", "27,600", "15,600", "$12,000 of goods returned damaged in September"],
          ["Garth Hospitality", "19,300", "No reply", "–"]
        ]
      },
      items: [
        {
          id: "mtq-d4-04-1", type: "match", marks: 2, diff: 2,
          stem: "What does each difference most likely represent, before further work is done?",
          rows: ["Brightwater Cafés: $8,800", "Fenwick Events: $12,000"],
          cols: ["A timing difference", "A possible overstatement of receivables"],
          answer: [0, 1],
          why: "Cash sent on 29 September may reach Elverton after the year end: agree it to the October bank statement. Goods returned in September with no credit note recorded suggest the balance and revenue are overstated: inspect the returns note and credit notes.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d4-04-2", type: "mc", marks: 2, diff: 1,
          stem: "For Dunmore Leisure and Garth Hospitality, which did not reply, the auditor should ________.\nWhich words correctly complete this sentence?",
          options: ["test after-date cash, then invoices and dispatch notes", "send negative requests and treat silence as agreement", "propose writing both balances off as misstated", "ask the sales director to confirm both balances"],
          answer: 0,
          wrong: { 1: "Silence after a positive request gives no evidence; switching to negative requests does not help.", 2: "No reply is not evidence of misstatement; alternative procedures come first.", 3: "The sales director is not independent of the balances; this gives weak internal evidence." },
          why: "ISA 505 requires alternative procedures for non-replies: cash received after the year end for the balance, and for unpaid items the invoices, customer orders and dispatch notes signed by the customer.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d4-04-3", type: "mc", marks: 2, diff: 2,
          stem: "By how much is the rebate receivable from Corlan Packaging overstated?",
          options: ["$0", "$24,000", "$80,000", "$104,000"],
          answer: 2,
          wrong: { 0: "This takes 2% of all purchases, but the rebate applies only above the first $4m.", 1: "$24,000 is the rebate due, not the overstatement.", 3: "This treats the whole receivable as wrong, though $24,000 is due." },
          why: "Rebate due = 2% x (5.2m − 4.0m) = $24,000. Elverton recorded 2% x $5.2m = $104,000, so the receivable is overstated by $80,000. The auditor agrees the terms to the agreement and the amount to the December credit note.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d4-04-4", type: "mc", marks: 2, diff: 3,
          stem: "Consider these statements about the insurance claim receivable.\n1. It should be recognised only if recovery is virtually certain.\n2. Even if the insurer accepts the claim in full, the receivable cannot exceed $150,000.\n3. A written representation from the directors would be sufficient evidence of the amount.\nWhich of the statements are correct?",
          options: ["1 only", "1 and 2 only", "2 and 3 only", "1, 2 and 3"],
          answer: 1,
          wrong: { 0: "Statement 2 is also correct: the $10,000 excess is never recovered.", 2: "Statement 3 is wrong, and statement 1 is correct.", 3: "Statement 3 is wrong: evidence from the insurer is available, so a representation is not sufficient." },
          why: "IAS 37 recognises a reimbursement only when virtually certain, and the excess caps recovery at $160,000 − $10,000 = $150,000. The insurer's acceptance and later payment are the evidence; a representation cannot replace them.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d4-04-5", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO procedures give the best evidence on the insurance claim receivable?",
          options: ["Read correspondence with the insurer and the loss adjuster's report for acceptance and the amount", "Send a confirmation request to Elverton's lawyers about the claim", "Agree the $160,000 to the cost of the damaged inventory in the inventory records", "Agree any amount received from the insurer after the year end to the bank statement"],
          answer: [0, 3],
          wrong: { 1: "Lawyers are not involved in an insurance claim and cannot say what the insurer will pay.", 2: "The cost shows the loss, not the amount the insurer will pay, which is reduced by the excess." },
          why: "Third-party evidence from the insurer, its letters and its adjuster's report, shows whether and how much it will pay, and cash received after the year end proves recovery.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-d4-05", area: "d", o: ["d4b", "d4c"],
      scenario: "You are planning the audit of Morland Hardware Co, a distributor of hand tools with three warehouses, for the year ended 31 May 20X7. Inventory at standard cost is $6.4m and materiality is $300,000. Morland sells to hardware shops and builders' merchants and holds about 4,000 product lines. It does not count its inventory at the year end, as closing all three warehouses for a count would stop deliveries. Instead:\n(1) It keeps perpetual inventory records, and the inventory controller sets a schedule so that every line is counted at least twice a year and high-value lines every month.\n(2) Counts are made by pairs of warehouse staff; one of each pair works in the warehouse being counted. Differences of more than 5% of a line's book quantity are investigated by the inventory controller, who adjusts the records.\n(3) At the interim audit in February you found that net adjustments reducing the records in the year to date were $210,000, against $40,000 in the whole of last year.\n(4) Inventory is valued at standard costs last updated in June 20X5. Supplier prices have since risen, and the costing system shows large adverse purchase price variances; the purchasing manager estimates that actual costs are now about 6% above standard on every line.",
      items: [
        {
          id: "mtq-d4-05-1", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO conditions must be met for the auditor to rely on Morland's continuous counts instead of a full count at the year end?",
          options: ["Every line is counted at least once in the year, under an adequate schedule", "Each count is attended by a member of the external audit team", "Count differences are investigated and the records corrected promptly", "Counts are made by staff who work in the warehouse being counted"],
          answer: [0, 2],
          wrong: { 1: "The auditor attends some counts to test them, not every one.", 3: "Counters from the same warehouse are not independent; this is a weakness, not a condition." },
          why: "Continuous counting replaces a year-end count only if the perpetual records are reliable: all lines counted over the year, and differences investigated and corrected, so that book quantities at the year end can be trusted.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d4-05-2", type: "mc", marks: 2, diff: 2,
          stem: "Consider these procedures for the interim audit.\n1. Attend one of the scheduled counts, observe it and make test counts from records to floor and from floor to records.\n2. Inspect a sample of count records for the inventory controller's approval of the adjustments made.\n3. Rely on the counts without further work at the year end, as they were tested at the interim audit.\nWhich of the procedures are appropriate?",
          options: ["1 and 2 only", "1 and 3 only", "2 and 3 only", "1, 2 and 3"],
          answer: 0,
          wrong: { 1: "Procedure 3 is wrong: the period from February to the year end still needs work, such as comparing records with counts and testing cut-off.", 2: "Procedure 3 is wrong, and procedure 1 is appropriate.", 3: "Procedure 3 is wrong, so all three cannot be appropriate." },
          why: "Attending counts and inspecting evidence that adjustments were approved test whether the system works. Controls tested at the interim need roll-forward work to the year end, so procedure 3 is not enough.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d4-05-3", type: "mc", marks: 2, diff: 2,
          stem: "What does the rise in adjustments in fact (3) most suggest for the audit?",
          options: ["Inventory at the year end is overstated by $210,000", "The standard costs need to be updated", "The perpetual records may be unreliable, so more test counts or a full year-end count may be needed", "Control risk over the recording of receipts and dispatches has fallen"],
          answer: 2,
          wrong: { 0: "The adjustments have already reduced the records; they do not measure the year-end error.", 1: "Adjustments to quantities say nothing about the cost per unit.", 3: "Large and rising differences point to weaker, not stronger, recording." },
          why: "Large and growing count differences suggest receipts and dispatches are not recorded accurately, so year-end book quantities may be wrong. The auditor may extend test counts or ask for a full count at the year end.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d4-05-4", type: "num", marks: 2, diff: 2,
          stem: "Using the purchasing manager's estimate in fact (4), and assuming net realisable value is above actual cost on every line, by how much is inventory at standard cost understated against actual cost? Give your answer in $.",
          answer: { value: 384000, dp: 0, unit: "$" },
          steps: [
            "Actual cost is 6% above standard on every line.",
            "Understatement = 6,400,000 x 6% = $384,000.",
            "Check: 6,400,000 x 1.06 = 6,784,000; 6,784,000 − 6,400,000 = $384,000."
          ],
          why: "With NRV above actual cost, inventory should be at actual cost. Standards 6% below actual understate inventory by $384,000, above materiality of $300,000, so the standards do not approximate cost.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d4-05-5", type: "mc", marks: 2, diff: 2,
          stem: "The adverse purchase price variances suggest that the standard costs are ________ than actual cost, so inventory at standard cost may be ________.\nWhich words correctly complete this sentence?",
          options: ["higher ... overstated", "lower ... overstated", "higher ... understated", "lower ... understated"],
          answer: 3,
          wrong: { 0: "An adverse price variance means actual cost exceeded standard, so standards are lower, not higher.", 1: "If standards are below actual cost, inventory at standard is understated, not overstated.", 2: "Higher standards would give favourable, not adverse, price variances." },
          why: "An adverse purchase price variance arises when actual price exceeds standard. Standards below actual cost understate inventory and overstate cost of sales, so IAS 2's 'approximates cost' condition may fail.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: [
    {
      id: "cr-d4-01", area: "d", o: ["d4a", "d4b", "d4c"],
      scenario: "You are an audit senior at Tessaly & Ord, auditing Marquenne Co for the year ended 30 September 20X6. Marquenne makes commercial kitchen equipment (ovens, fryers and refrigerated counters) and sells it on credit to restaurants, hotels and catering firms. The audit is at the planning stage and the year-end inventory count will take place on 30 September.\n\nInventory. Marquenne will count all inventory at its factory on 30 September. The count instructions say that production staff will count in pairs, each pair counting the area it normally works in, using count sheets printed with the quantities shown by the inventory system, which counters tick or correct. Production will stop for the day, but dispatches to customers will continue until midday. Finished goods worth about $900,000 are held at a warehouse run by Quillard Logistics, an independent company. Work in progress consists of part-assembled units; its stage of completion is estimated by the production manager at the count. Finished goods and work in progress are valued at standard cost, including production overheads; the standard costs were last updated two years ago, since when material and labour costs have risen. In August Marquenne launched its Series 5 oven, which replaces the Series 4. Series 4 ovens in inventory cost $620,000, and the sales director expects to sell them at about 30% below the usual list price.\n\nReceivables and revenue. Trade receivables have risen sharply. Halvren Hotels owes $540,000, of which $410,000 has been outstanding for more than 120 days; Halvren is refusing to pay until faults in two refrigerated counters are repaired. No allowance has been made against this balance, and the general allowance has been reduced. This year the sales team was paid a bonus on goods dispatched by the year end, and the finance director has told you that 'September was our best month ever'. Extracts from the draft financial statements and other information are below.",
      table: {
        caption: "Marquenne Co: extracts, years ended 30 September",
        head: ["Item", "20X6 (draft)", "20X5 (actual)"],
        rows: [
          ["Revenue ($'000)", "31,200", "28,500"],
          ["Gross profit margin", "34%", "31%"],
          ["Inventory ($'000)", "5,800", "4,100"],
          ["of which held at Quillard Logistics ($'000)", "900", "–"],
          ["Trade receivables, gross ($'000)", "4,600", "3,300"],
          ["Allowance for receivables ($'000)", "(60)", "(95)"],
          ["Inventory holding period", "103 days", "76 days"],
          ["Receivables collection period", "54 days", "42 days"]
        ]
      },
      items: [
        {
          id: "cr-d4-01-1", type: "write", marks: 6, diff: 2,
          stem: "Describe the procedures the auditor should perform during Marquenne Co's inventory count on 30 September 20X6.",
          guide: [
            { p: "Observe the counters to check they follow the instructions, for example that each area is counted once and marked or tagged as counted.", m: 1 },
            { p: "Because counters are not independent and sheets show system quantities, raise this with management before the count and increase the number of test counts, especially in areas counted by their own staff.", m: 1 },
            { p: "Select items from the count sheets and find them on the factory floor, counting them, to test existence.", m: 1 },
            { p: "Select items on the floor and trace them to the count sheets, to test completeness.", m: 1 },
            { p: "Investigate any differences between test counts and the client's counts with the count supervisor and have the area recounted.", m: 1 },
            { p: "Observe how dispatches continuing until midday are controlled: check goods dispatched before the count are excluded and not double counted, and keep them separate.", m: 1 },
            { p: "Record the last goods dispatched note and goods received note numbers for later cut-off testing, especially important given the dispatch bonus.", m: 1 },
            { p: "Look for damaged, obsolete or slow-moving items, such as Series 4 ovens, and record their quantity and condition for the valuation work.", m: 1 },
            { p: "Observe how the production manager estimates the stage of completion of work in progress, and note details of a sample of units to compare with the final costing.", m: 1 },
            { p: "Check the control over count sheets: pre-numbered, all issued and returned, and take copies of a sample of completed sheets to agree to the final inventory listing.", m: 1 },
            { p: "Check that any goods held for third parties are separated and not counted.", m: 1 }
          ],
          model: "Before the count starts, the auditor should discuss with management the weaknesses in the instructions: counters are not independent of the areas they count, and sheets printed with system quantities invite counters to tick them without counting. Because these weaknesses may remain, the auditor should increase the number of test counts, particularly in areas counted by their own staff.\n\nDuring the count, the auditor should observe the counters to check they follow the instructions, that each area is counted once and is marked as counted, and that recounts take place where needed. The auditor should perform test counts in both directions: selecting items from the count sheets and finding and counting them on the floor, to test existence, and selecting items on the floor and tracing them to the count sheets, to test completeness. Any differences should be discussed with the count supervisor and the items recounted.\n\nAs dispatches continue until midday, the auditor should observe how goods leaving the factory are controlled, so that goods dispatched are not also counted. The auditor should record the numbers of the last goods dispatched note and goods received note before the count, for cut-off testing at the final audit; this matters given the sales bonus based on dispatches.\n\nThe auditor should note any damaged or slow-moving items, especially the Series 4 ovens, recording quantities and condition for the valuation work, and observe how the production manager judges the stage of completion of work in progress, noting details of a sample of units. Finally, the auditor should check that all pre-numbered count sheets are returned and take copies of a sample of completed sheets to agree to the final inventory listing.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-d4-01-2", type: "write", marks: 6, diff: 2,
          stem: "Describe substantive procedures the auditor should perform to obtain sufficient and appropriate evidence over the valuation of Marquenne Co's inventory, including the Series 4 ovens and the work in progress.",
          guide: [
            { p: "For a sample of raw materials, agree the cost used to recent supplier invoices to check it is current cost.", m: 1 },
            { p: "Obtain the standard cost cards for a sample of finished goods and compare the material and labour elements with current invoices and payroll rates; ask management to update standards that are out of date.", m: 1 },
            { p: "Review how production overheads are absorbed: check they are based on normal capacity and exclude selling, distribution and general administration costs and abnormal wastage.", m: 1 },
            { p: "For a sample of finished goods, compare cost with selling prices on sales invoices after the year end, less costs to sell, to check net realisable value is above cost.", m: 1 },
            { p: "Series 4 ovens: at a gross margin near the company's 34%, cost is about 66% of list price, so selling at about 70% of list leaves little or nothing once selling costs are deducted: NRV is probably below the $620,000 cost.", m: 1 },
            { p: "Series 4 ovens: obtain after-date sales invoices to see the prices actually achieved, deduct costs to sell, and recalculate the write-down needed.", m: 1 },
            { p: "Discuss with the sales director the plans for selling the remaining Series 4 ovens, and review any price lists or promotions issued after the year end.", m: 1 },
            { p: "Review the aged inventory report and the slow-moving and damaged items noted at the count, and check they have been written down where NRV is below cost.", m: 1 },
            { p: "Work in progress: compare the stages of completion noted at the count with those used in the valuation, and recalculate the cost for a sample of units.", m: 1 },
            { p: "Consider whether an expert is needed to assess the stage of completion of complex work in progress.", m: 1 },
            { p: "For the goods at Quillard Logistics, obtain a confirmation of quantities and condition and check they are valued on the same basis.", m: 1 },
            { p: "Trace the test counts and count sheet copies to the final inventory listing, cast it and agree it to the general ledger.", m: 1 },
            { p: "Investigate why inventory days rose from 76 to 103 days and gross margin from 31% to 34%, which may indicate overvaluation.", m: 1 }
          ],
          model: "For a sample of raw materials, the auditor should agree the cost in the valuation to recent supplier invoices. As the standard costs are two years old, the auditor should obtain the cost cards for a sample of finished goods and work in progress, and compare the material and labour elements with current purchase invoices and payroll rates. Material differences should be raised with management and the standards updated.\n\nThe auditor should review the overhead absorption, checking that only production overheads are included, based on normal capacity, and that selling, distribution and general administration costs and any abnormal wastage are excluded.\n\nTo test net realisable value, the auditor should compare the cost of a sample of finished goods with selling prices on invoices issued after the year end, less selling costs. The Series 4 ovens are a particular risk: if they earn close to the company's 34% gross margin, cost is about 66% of list price, so a price about 30% below list leaves little or no margin once selling costs are deducted, and NRV is probably below the $620,000 cost. The auditor should inspect after-date invoices to see the prices actually achieved, deduct the costs to sell, and recalculate the write-down needed. The auditor should also discuss with the sales director how the remaining ovens will be sold. The aged inventory report and the damaged or slow-moving items noted at the count should be reviewed to check they are written down where needed.\n\nFor work in progress, the auditor should compare the stages of completion used in the valuation with those observed at the count, and recalculate the cost of a sample of units; an expert may be needed if the units are complex. Finally, the rise in inventory days from 76 to 103 and in gross margin from 31% to 34% should be investigated, as both could indicate that inventory is overvalued.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-d4-01-3", type: "write", marks: 8, diff: 2,
          stem: "Describe substantive procedures the auditor should perform on Marquenne Co's trade receivables and revenue, including the Halvren Hotels balance and sales cut-off.",
          guide: [
            { p: "Obtain the aged receivables listing, cast it and agree its total to the general ledger and draft financial statements.", m: 1 },
            { p: "Send positive confirmation requests, with the client's permission, to a sample of customers, including Halvren, with replies sent directly to the auditor.", m: 1 },
            { p: "For non-replies, perform alternative procedures: agree to cash received after the year end, or to invoices, orders and signed dispatch notes.", m: 1 },
            { p: "Investigate differences in replies, such as cash or goods in transit or disputes, and record misstatements.", m: 1 },
            { p: "Halvren: review correspondence about the faulty counters and the cost of repairs, and discuss with the credit controller whether the balance will be paid.", m: 1 },
            { p: "Halvren: check for any payment received after the year end, and for credit notes issued after it, to assess whether an allowance or write-down is needed.", m: 1 },
            { p: "Review the reduction in the general allowance from $95,000 (2.9% of gross receivables) to $60,000 (1.3%) while receivables rose by 39%: discuss the basis with management and compare it with past write-offs and the ageing of balances.", m: 1 },
            { p: "Test after-date cash receipts for a sample of year-end balances, especially older ones, to assess recoverability.", m: 1 },
            { p: "Sales cut-off: select dispatch notes from the days before and after the year end and check each sale is recorded in the correct period.", m: 1 },
            { p: "Review credit notes and returns after the year end for sales recorded in September that were reversed, given the dispatch bonus.", m: 1 },
            { p: "For large September sales, agree invoices to customer orders and signed delivery notes, and review the sales team's bonus workings, to check goods were not sent early or without an order to earn the bonus.", m: 1 },
            { p: "Compare monthly revenue, especially September, with prior months, the prior year and budget, and investigate unusual increases.", m: 1 },
            { p: "Completeness of revenue: select a sample of dispatch notes during the year and trace them to sales invoices and the sales ledger.", m: 1 },
            { p: "Occurrence: select a sample of sales from the ledger and vouch them to customer orders and signed dispatch notes.", m: 1 }
          ],
          model: "The auditor should obtain the aged receivables listing, cast it and agree its total to the general ledger. With the client's permission, the auditor should send positive confirmation requests to a sample of customers, including Halvren Hotels, controlling the sending and asking for replies to be returned directly to the auditor. Differences in replies should be investigated, for example cash or goods in transit, and non-replies followed up by agreeing the balance to cash received after the year end or to invoices, customer orders and signed dispatch notes.\n\nFor Halvren, the auditor should read correspondence about the faulty counters and discuss with the credit controller whether the $540,000 will be paid in full, checking for any payment or credit notes after the year end. If Halvren is unlikely to pay the full amount, an allowance is needed. The auditor should also review the reduction in the general allowance from $95,000 (2.9% of gross receivables) to $60,000 (1.3%), although receivables rose by 39%, discussing the basis with management and comparing it with past write-offs and the age of the balances, as receivables days have risen from 42 to 54. After-date cash receipts should be tested for a sample of balances, particularly the older ones.\n\nBecause sales staff earned a bonus on dispatches by the year end, cut-off is a key risk. The auditor should select dispatch notes from the last few days of September and the first days of October, and check each sale is recorded in the correct period. Credit notes issued after the year end should be reviewed for September sales that were reversed, and large September sales agreed to customer orders and signed delivery notes, to check goods were not sent early to earn the bonus. Monthly revenue should be compared with prior months, last year and budget, and the unusually strong September investigated.\n\nFinally, for completeness the auditor should trace a sample of dispatch notes to invoices and the sales ledger, and for occurrence vouch a sample of recorded sales back to orders and signed dispatch notes.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    },
    {
      id: "cr-d4-02", area: "d", o: ["d4f", "d4g"],
      scenario: "You are the audit senior of Ravelby Hart & Co, auditing Orvellan Co, a road haulage company, for the year ended 31 December 20X6. Orvellan carries goods for retailers and manufacturers from two depots. The final audit is about to begin, and materiality has been set at $90,000. Profit fell this year because fuel prices rose and a large customer moved its contract to a competitor.\n\nProperty, plant and equipment. On 1 July 20X6 Orvellan completed a new depot at a cost of $4.2m. The amount capitalised includes $180,000 of wages of Orvellan's own maintenance staff who worked on the building, and $70,000 of interest on the bank loan used to finance it. Orvellan runs a fleet of 140 lorries, depreciated straight line over eight years with no residual value. During the year it bought 25 new lorries for $3.0m and sold 18 old ones for $410,000, making a gain on disposal, as it has in each of the last four years.\n\nBank loan. On 1 March 20X6 Orvellan took out a bank loan of $3.5m at 6% a year to pay for the depot. The loan is repayable in seven equal annual instalments, the first on 1 March 20X7. The loan agreement requires interest cover of at least four times, tested on the annual financial statements, and is secured on the depot.\n\nLegal claim. In November 20X6 one of Orvellan's lorries crashed into a furniture shop, damaging the building and its stock. The shop owner has written to Orvellan claiming $650,000. The directors have made no provision, saying that the insurer will pay. The insurance policy carries an excess of $50,000 a claim, and the insurer has not yet confirmed that it accepts the claim. The finance director describes the matter as 'routine' and has not mentioned it in the notes.\n\nExtracts from the draft financial statements are below.",
      table: {
        caption: "Orvellan Co: draft extracts, years ended 31 December ($'000)",
        head: ["Item", "20X6 (draft)", "20X5 (actual)"],
        rows: [
          ["Property, plant and equipment", "18,600", "12,900"],
          ["Depreciation charge", "1,640", "1,710"],
          ["Gain on disposal of lorries", "155", "120"],
          ["Operating profit", "1,380", "1,950"],
          ["Finance costs", "(260)", "(70)"],
          ["Bank loan", "3,500", "–"],
          ["Provisions", "–", "–"]
        ]
      },
      items: [
        {
          id: "cr-d4-02-1", type: "write", marks: 7, diff: 2,
          stem: "Describe substantive procedures the auditor should perform on Orvellan Co's property, plant and equipment, covering the new depot, the lorries bought and sold, and depreciation.",
          guide: [
            { p: "Obtain the non-current asset register, cast it and agree its total to the general ledger and draft financial statements.", m: 1 },
            { p: "Depot: agree the main costs to builders' invoices and the contract, and inspect the completion certificate to confirm it was ready for use on 1 July.", m: 1 },
            { p: "Depot staff costs: agree the $180,000 to payroll records and timesheets, and check the time was directly spent building the depot and not on normal maintenance.", m: 1 },
            { p: "Depot interest: recalculate the $70,000, check it relates only to the construction period, and check it meets the rules for capitalising borrowing costs.", m: 1 },
            { p: "Inspect the title deeds or land registry records to confirm Orvellan owns the depot, and visit it to confirm it exists.", m: 1 },
            { p: "New lorries: vouch a sample to purchase invoices, and inspect registration documents in Orvellan's name.", m: 1 },
            { p: "Physically inspect a sample of lorries on the register, and trace a sample of lorries seen at the depot to the register.", m: 1 },
            { p: "Disposals: agree proceeds to sale agreements and the bank statement, check the lorries are removed from the register, and recalculate the gain.", m: 1 },
            { p: "Recalculate depreciation for a sample of lorries and the depot, checking the depot is depreciated from 1 July.", m: 1 },
            { p: "Repeated gains on disposal suggest the eight-year life is too short: discuss with management and compare with how long lorries are actually kept.", m: 1 },
            { p: "Analytical review: the 25 new lorries alone add about $375,000 a year ($3.0m ÷ 8) and the depot is depreciated from 1 July, yet the charge fell from $1.71m to $1.64m; investigate whether depreciation is understated.", m: 1 },
            { p: "Impairment: the loss of a large customer and the fall in profit are indicators; ask whether lorries are idle and review management's impairment assessment.", m: 1 }
          ],
          model: "The auditor should obtain the non-current asset register, cast it and agree its total to the general ledger and the draft financial statements.\n\nFor the depot, the auditor should agree the main costs to the building contract and the builders' invoices, and inspect the completion certificate to confirm it was ready for use on 1 July. The $180,000 of staff costs should be agreed to payroll records and timesheets, checking the hours were spent directly on building the depot rather than on routine maintenance, which must be expensed. The $70,000 of interest should be recalculated (6% on $3.5m for March to June) on the loan balance for the construction period only, checking that capitalisation stopped when the depot was ready for use. The title deeds should be inspected to confirm Orvellan owns the depot, and the auditor should visit it to confirm it exists.\n\nFor the 25 new lorries, the auditor should vouch a sample to purchase invoices and inspect their registration documents. A sample of lorries should be selected from the register and inspected, and a sample seen at the depot traced to the register. For the disposals, sale proceeds should be agreed to the sale agreements and the bank, the lorries checked as removed from the register, and the gain recalculated.\n\nThe auditor should recalculate depreciation for a sample of lorries, and for the depot from 1 July. Orvellan makes a gain on disposal every year, which suggests that eight years is shorter than the lorries' real useful life, so the auditor should discuss this with management and compare it with how long lorries are actually kept. The depreciation charge fell from $1.71m to $1.64m although the 25 new lorries alone should add about $375,000 a year ($3.0m ÷ 8) and the depot is depreciated from 1 July, so the auditor should investigate whether the charge is understated. Finally, the loss of a large customer and the fall in profit are indicators of impairment, so the auditor should ask whether any lorries are idle and review management's impairment assessment.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-d4-02-2", type: "write", marks: 5, diff: 2,
          stem: "Describe substantive procedures the auditor should perform on Orvellan Co's bank loan, including the interest cover covenant.",
          guide: [
            { p: "Agree the $3.5m received to the bank statement on 1 March and the loan balance at the year end to the bank confirmation letter.", m: 1 },
            { p: "Read the loan agreement to confirm the amount, interest rate, repayment terms, security and covenants.", m: 1 },
            { p: "Recalculate interest for March to December (about $175,000) and check it is split between the depot cost and finance costs correctly, with any accrual recorded.", m: 1 },
            { p: "Reconcile finance costs: only about $105,000 of the $260,000 is this loan's interest after $70,000 is capitalised, leaving about $155,000 against $70,000 last year; investigate the unexplained increase of about $85,000.", m: 1 },
            { p: "Check the split: the $500,000 due on 1 March 20X7 is current and $3.0m non-current.", m: 1 },
            { p: "Recalculate interest cover from the draft figures (about 5.3 times on $1,380,000 ÷ $260,000) as the agreement defines it: including the $70,000 capitalised interest gives about 4.2 times.", m: 1 },
            { p: "Consider audit adjustments: a provision for the full $650,000 claim would cut cover to about 2.8 times ($730,000 ÷ $260,000), a breach of the four-times covenant.", m: 1 },
            { p: "If the covenant is breached or close, consider the effect on classification and on going concern, and review correspondence with the bank.", m: 1 },
            { p: "Check that the security over the depot, interest rate and repayment terms are disclosed, agreeing the charge to the bank confirmation.", m: 1 }
          ],
          model: "The auditor should agree the $3.5m received to the bank statement on 1 March 20X6 and the balance at the year end to the bank confirmation letter. The loan agreement should be read to confirm the amount, the 6% interest rate, the repayment terms, the security over the depot and the interest cover covenant.\n\nInterest for March to December should be recalculated, about $175,000, and the auditor should check how it has been split between the cost of the depot and finance costs, and that any unpaid interest is accrued. As only about $105,000 of this interest is expensed, the rest of the $260,000 finance costs, about $155,000 against $70,000 last year, should be reconciled and the unexplained increase of about $85,000 investigated. The auditor should check the classification: one instalment of $500,000 falls due on 1 March 20X7 and should be current, with $3.0m non-current.\n\nThe auditor should recalculate interest cover from the draft figures, operating profit of $1,380,000 over finance costs of $260,000, about 5.3 times, checking how the agreement defines it: if capitalised interest counts, cover is about 4.2 times. This is above four times, but audit adjustments could cause a breach: a provision for the full $650,000 claim would reduce cover to about 2.8 times. If so, the loan might become repayable on demand, affecting its classification and possibly going concern, and the auditor would review correspondence with the bank. Finally, the auditor should check the disclosures of the security, interest rate and repayment terms, agreeing the charge over the depot to the bank confirmation.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-d4-02-3", type: "write", marks: 5, diff: 2,
          stem: "Describe substantive procedures the auditor should perform to decide whether Orvellan Co needs a provision for, or disclosure of, the shop owner's claim.",
          guide: [
            { p: "Read the claim letter and correspondence with the shop owner and the insurer to understand the claim and its status.", m: 1 },
            { p: "With management's permission, write to Orvellan's lawyers asking for their view of the likely outcome and the amount payable.", m: 1 },
            { p: "Read the insurance policy to check the cover, the $50,000 excess and any exclusions, such as driver or vehicle conditions.", m: 1 },
            { p: "Obtain correspondence with the insurer to see whether it has accepted the claim; until it does, the full amount may be payable.", m: 1 },
            { p: "Review board minutes for discussion of the accident and the claim.", m: 1 },
            { p: "Review the police or accident report and the driver's account to assess whether Orvellan is likely to be found liable.", m: 1 },
            { p: "Review payments and correspondence after the year end for any settlement, which gives evidence of the amount.", m: 1 },
            { p: "Consider the IAS 37 treatment: if Orvellan is probably liable, at least the $50,000 excess should be provided, and any reimbursement recognised only if virtually certain and shown separately.", m: 1 },
            { p: "If the insurer does not accept the claim, a provision of up to $650,000, over seven times materiality, may be needed, with its effect on the interest cover covenant.", m: 1 },
            { p: "Check that the notes disclose the claim as a contingent liability where an outflow beyond the provision is possible.", m: 1 }
          ],
          model: "The auditor should read the shop owner's claim and all correspondence with the shop owner and the insurer, to understand the claim and how far it has progressed. With management's permission, the auditor should write to Orvellan's lawyers, asking for their view of the likely outcome and the amount likely to be paid. Board minutes should be reviewed for discussion of the accident and the claim, and the police or accident report and the driver's account read to judge whether Orvellan is likely to be found liable.\n\nThe auditor should read the insurance policy to check that the accident is covered, the size of the excess and any exclusions, for example conditions about drivers or vehicle maintenance, and should review correspondence with the insurer to see whether it has accepted the claim. Payments and letters after the year end should be reviewed for any settlement.\n\nUsing this evidence, the auditor should assess the IAS 37 treatment. The accident before the year end is a past event creating a present obligation, and some payment appears probable. If Orvellan is probably liable, at least the $50,000 excess should be provided. The insurer's payment can be recognised only when it is virtually certain, and then as a separate asset, not netted against the provision. If the insurer does not accept the claim, a provision of up to $650,000, over seven times materiality, or disclosure of a contingent liability, may be needed, and its effect on the interest cover covenant must be considered.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-d4-02-4", type: "write", marks: 3, diff: 1,
          stem: "Explain why the auditor should obtain a written representation from Orvellan Co's directors about the claim, and describe the matters it should cover.",
          guide: [
            { p: "The claim's outcome depends on management's knowledge and judgement, and on matters such as talks with the insurer, so the auditor seeks written confirmation of them.", m: 1 },
            { p: "It supports, but does not replace, the evidence from the lawyers and the insurer.", m: 1 },
            { p: "It should confirm that all known actual and possible claims, including this one, have been disclosed to the auditor.", m: 1 },
            { p: "It should confirm that the claim has been accounted for and disclosed in line with IAS 37.", m: 1 },
            { p: "It should record the directors' assessment of the likely outcome and their basis for expecting the insurer to pay, as no provision has been made.", m: 1 },
            { p: "It should confirm that the directors know of no other accidents, claims or settlements after the year end.", m: 1 }
          ],
          model: "The outcome of the claim depends partly on matters known only to management, such as its talks with the insurer and with the shop owner, and on management's judgement about the likely outcome. The auditor should therefore obtain written confirmation of these matters. The representation supports, but does not replace, the evidence obtained from the lawyers and the insurer. It should confirm that the directors have disclosed to the auditor all known actual and possible claims, including the shop owner's, that the claim has been accounted for and disclosed in line with IAS 37, and that they know of no other accidents, claims or settlements since the year end.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    },
    {
      id: "cr-d4-03", area: "d", o: ["d4d", "d4e"],
      scenario: "You are an audit senior at Coralind Voss, auditing Pelmaris Co for the year ended 30 June 20X6. This is the second year your firm has audited Pelmaris; last year the audit found several purchase invoices recorded in the wrong period, and the finance team has since lost two experienced staff. Materiality has been set at $400,000. Pelmaris is a wholesaler of office supplies, buying from about 600 suppliers and employing 410 staff in its warehouses, drivers' teams and head office. Your firm's data analytics software can import the client's full ledgers and payroll files.\n\nPayables and accruals. In March 20X6 Pelmaris moved to a new accounting system, and its purchase ledger balances were transferred from the old system. The finance team reports that some supplier statements no longer agree with the ledger, but has not had time to reconcile them. Purchases rose by about 6% in the year, yet trade payables and accruals both fell, as the table shows. The finance director says this is because 'we paid our suppliers faster this year'. Accruals include amounts for electricity, fuel and the year-end audit fee.\n\nBank and cash. Pelmaris has three bank accounts with one bank and an overdraft facility. The year-end bank reconciliation for the main account shows unpresented cheques of $420,000, many dated 29 and 30 June, and an outstanding lodgement of $160,000. Small amounts of cash are held at each of the four warehouses for drivers' expenses.\n\nPayroll. Staff are paid monthly by bank transfer through an in-house payroll system. All staff received a pay rise of 3% from 1 January 20X6. Warehouse staff worked large amounts of overtime during the busy period. Payroll taxes deducted in June are paid to the tax authority in July.\n\nExtracts from the draft financial statements are below.",
      table: {
        caption: "Pelmaris Co: draft extracts, years ended 30 June ($'000)",
        head: ["Item", "20X6 (draft)", "20X5 (actual)"],
        rows: [
          ["Revenue", "48,300", "45,900"],
          ["Purchases", "36,100", "34,050"],
          ["Trade payables", "2,900", "3,600"],
          ["Accruals", "310", "480"],
          ["Wages and salaries", "11,450", "10,900"],
          ["Payroll taxes payable", "420", "395"],
          ["Cash at bank", "640", "1,120"],
          ["Bank overdraft", "(380)", "–"]
        ]
      },
      items: [
        {
          id: "cr-d4-03-1", type: "write", marks: 7, diff: 2,
          stem: "Describe substantive procedures the auditor should perform on Pelmaris Co's trade payables and accruals.",
          guide: [
            { p: "Obtain the payables listing, cast it and agree the total to the general ledger and the draft financial statements.", m: 1 },
            { p: "Agree the balances transferred to the new system in March, for a sample of suppliers, to the old system's closing ledger to check the transfer was complete and accurate.", m: 1 },
            { p: "Reconcile supplier statements to ledger balances for a sample of suppliers chosen by volume of trade, including small and nil balances, and investigate differences.", m: 1 },
            { p: "Where statements are not available or differences are unexplained, send confirmation requests directly to suppliers.", m: 1 },
            { p: "Review payments made after the year end and trace those relating to goods or services received before it to payables or accruals.", m: 1 },
            { p: "Review invoices received after the year end for amounts relating to the year.", m: 1 },
            { p: "Cut-off: select goods received notes from before and after the year end and check they are recorded in the correct period.", m: 1 },
            { p: "Test the claim that suppliers were paid faster: payables fell by about 19% while purchases rose by 6%, and payables days fell from about 39 to 29; review the payment pattern and after-date payments.", m: 1 },
            { p: "Recalculate accruals for electricity and fuel from after-date invoices or meter readings, and the audit fee from the engagement letter.", m: 1 },
            { p: "Accruals fell by about 35%, from $480,000 to $310,000, while activity rose: compare them with last year line by line and investigate any missing or much smaller accruals.", m: 1 },
            { p: "Review the ledger for debit balances and check they are investigated and reclassified as receivables if material.", m: 1 }
          ],
          model: "The auditor should obtain the payables listing, cast it and agree it to the general ledger. Because the ledger was moved to a new system in March, the auditor should agree a sample of the balances transferred to the old system's closing ledger, to check that the transfer was complete and accurate.\n\nThe main risk is understatement. The auditor should reconcile supplier statements to the ledger for a sample of suppliers chosen by volume of trade, including small and nil balances, and investigate all differences; where statements are missing or differences cannot be explained, confirmations should be sent directly to the suppliers. The auditor should review payments and invoices after the year end and trace those relating to goods or services received before 30 June to payables or accruals. For cut-off, goods received notes from the last days of June and the first days of July should be checked to the correct period.\n\nThe finance director's explanation should be tested: payables fell by about 19% while purchases rose by 6%, and payables days have fallen from about 39 to 29 days, so the auditor should review the payment pattern in the last months of the year and after-date payments, to see whether suppliers really were paid faster.\n\nFor accruals, electricity and fuel should be recalculated from invoices received after the year end or from meter readings, and the audit fee agreed to the engagement letter. Accruals fell by about 35%, from $480,000 to $310,000, although activity rose, so they should be compared with last year line by line and any that are missing or much smaller investigated. Finally, the auditor should review the ledger for debit balances, which should be reclassified as receivables if material.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-d4-03-2", type: "write", marks: 5, diff: 2,
          stem: "Describe substantive procedures the auditor should perform on Pelmaris Co's bank balances, overdraft and cash.",
          guide: [
            { p: "Send a bank confirmation letter, with the client's authority, covering all three accounts and the overdraft facility, with the reply sent directly to the auditor.", m: 1 },
            { p: "Obtain the bank reconciliation for each account, cast it, and agree the bank balance to the bank confirmation and statement and the cash book balance to the ledger.", m: 1 },
            { p: "Trace the unpresented cheques to after-date bank statements; given the cheques dated 29 and 30 June, check they cleared promptly and were not held back.", m: 1 },
            { p: "Where cheques cleared late, inspect supplier statements or remittances to see when they were received, and add back any not sent by the year end.", m: 1 },
            { p: "Trace the $160,000 outstanding lodgement to the bank statement early in July and to the paying-in slip dated before the year end.", m: 1 },
            { p: "Investigate any old or unusual reconciling items and check the other two accounts' reconciliations in the same way.", m: 1 },
            { p: "Check the overdraft is shown as a current liability, not netted against the other accounts unless a right of set-off exists, and that any security is disclosed.", m: 1 },
            { p: "If warehouse cash is material, count it with the custodians present and agree it to the petty cash records.", m: 1 }
          ],
          model: "The auditor should send a bank confirmation letter, with Pelmaris's written authority, covering all three accounts and the overdraft facility, and ask the bank to reply directly to the auditor. For each account, the auditor should obtain the year-end reconciliation, cast it, agree the bank balance to the confirmation and the bank statement, and agree the cash book balance to the general ledger.\n\nThe unpresented cheques of $420,000 should be traced to the bank statements after the year end. Many are dated 29 and 30 June, which may mean cheques were written but held back to reduce payables, so the auditor should check they cleared within a normal time; for any that cleared late, the auditor should inspect supplier statements or remittances to see when they were received, and ask for any not sent by the year end to be added back to cash and payables. The outstanding lodgement of $160,000 should be traced to the bank statement early in July and to the paying-in slip dated before the year end.\n\nThe auditor should check that the overdraft is shown as a current liability and not netted against the other accounts unless a legal right of set-off exists, and that any security given to the bank is disclosed. If the warehouse cash is material, it should be counted with the custodians present and agreed to the petty cash records.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-d4-03-3", type: "write", marks: 4, diff: 2,
          stem: "Describe substantive procedures the auditor should perform on Pelmaris Co's wages and salaries cost.",
          guide: [
            { p: "Perform a proof in total: monthly headcount x pay rates, allowing for the 3% rise from 1 January, and compare with the recorded cost, investigating differences.", m: 1 },
            { p: "A simple expectation, $10.9m x (1 + 3% x 6/12) = about $11.06m, is about $387,000 below the $11.45m recorded, close to materiality: explain the gap, for example by overtime and headcount changes.", m: 1 },
            { p: "For a sample of names on the payroll, agree them to personnel records and check leavers were removed on leaving, to test that employees exist.", m: 1 },
            { p: "Agree the total from the payroll records to the general ledger and the draft financial statements.", m: 1 },
            { p: "For a sample of employees, agree gross pay to contracts and personnel records, including the 3% rise, and recalculate deductions.", m: 1 },
            { p: "Agree a sample of overtime payments to approved timesheets or clock records.", m: 1 },
            { p: "Agree the payroll taxes payable of $420,000 to the June payroll and to the payment to the tax authority in July.", m: 1 },
            { p: "Agree the net pay for a sample of months to the bank transfers.", m: 1 }
          ],
          model: "The auditor should perform a proof in total, multiplying the average headcount each month by pay rates, allowing for the 3% rise from 1 January, and compare the expectation with the recorded cost of $11.45m. Even a simple expectation, last year's $10.9m raised by 3% for half the year, gives about $11.06m, about $387,000 below the recorded cost and close to materiality, so the difference must be explained, for example by the overtime or changes in headcount. The total cost should be agreed from the payroll records to the general ledger. For a sample of employees, gross pay should be agreed to contracts and personnel records, checking the 3% rise has been applied, and deductions recalculated; overtime for a sample should be agreed to authorised timesheets. Finally, payroll taxes payable of $420,000 should be agreed to the June payroll and to the payment made to the tax authority in July.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-d4-03-4", type: "write", marks: 4, diff: 2,
          stem: "Explain how the auditor could use data analytics in auditing Pelmaris Co's payables and payroll.",
          guide: [
            { p: "Import the full purchase ledger and the old system's closing balances and compare them, so the March transfer is tested for every supplier, not a sample.", m: 1 },
            { p: "Match goods received notes to invoices across the whole year and list goods received before the year end with no invoice or accrual: possible unrecorded liabilities.", m: 1 },
            { p: "Analyse payments after the year end by the date of the goods or service, to find liabilities belonging to the year.", m: 1 },
            { p: "Recalculate payables days and payment patterns by month and supplier, to test the claim of faster payment.", m: 1 },
            { p: "Payroll: search for duplicate bank accounts, names or tax numbers, and staff paid after their leaving date, which may show fictitious employees.", m: 1 },
            { p: "Payroll: recalculate every employee's pay for the 3% rise and flag unusually high overtime for testing.", m: 1 },
            { p: "Before relying on the results, reconcile the imported files to the ledgers and consider the controls over the new system, so the data is complete and reliable.", m: 1 }
          ],
          model: "Data analytics would let the auditor test whole populations rather than samples. For payables, the auditor could import the full purchase ledger and the old system's closing balances and compare them, testing the March transfer for every supplier. The software could match goods received notes to invoices for the whole year and list goods received before the year end that have no invoice or accrual, which may be unrecorded liabilities, and analyse all payments after the year end by the date of the goods or service. It could also recalculate payables days by month and supplier to test whether suppliers really were paid faster. For payroll, the auditor could search the payroll file for duplicate bank accounts, names or tax numbers and for people paid after leaving, which may show fictitious employees, and recalculate every employee's pay for the 3% rise, flagging unusual overtime for further testing. Before relying on the results, the auditor should reconcile the imported files to the ledgers and consider the controls over the new system, so that the data analysed is complete and reliable.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    },
    {
      id: "cr-d4-04", area: "d", o: ["d4b", "d4c", "d4d", "d4h"],
      scenario: "You are an audit senior at Brennock & Hale and are auditing Calderbrook Engineering Co, a maker of industrial pumps, for the year ended 30 June 20X7. The interim audit is taking place in April 20X7 and the final audit will start in August. Draft profit before tax is $3.4m (20X6: $2.9m) and materiality is $170,000.\n\nInventory. Calderbrook does not count its inventory at the year end. It keeps perpetual inventory records and a team of two counters from the finance department, who do not work in the stores, counts lines on a rolling schedule: every line at least once a year and high-value parts every month. Differences are investigated by the stores manager, and adjustments to the records are approved by the financial controller. Finished pumps are valued at standard cost. The standards were set in July 20X6 and are meant to be reviewed every six months; production overheads are absorbed on normal capacity.\n\nPurchases and expenses. Purchases of materials and other expenses for the year are $14.6m (20X6: $12.9m). Goods received at the stores are recorded on pre-numbered goods received notes (GRNs), and purchase ledger clerks match each invoice to its order and GRN before it is posted. Calderbrook changed its main steel supplier in January 20X7.\n\nDirectors' bonuses. Each of the four executive directors is entitled under his or her service contract to an annual bonus of 5% of profit before tax and before the bonuses, above $2m. The remuneration committee approved the scheme in July 20X6. Bonuses of $350,000 have been accrued and will be paid in September 20X7. Directors' remuneration must be disclosed in the financial statements.",
      items: [
        {
          id: "cr-d4-04-1", type: "write", marks: 5, diff: 2,
          stem: "Describe the audit procedures, both tests of controls and substantive procedures, that the auditor should perform at the interim audit on Calderbrook's continuous inventory counts, to decide whether the year-end inventory quantities can be relied on.",
          guide: [
            { p: "Obtain the counting schedule and check that every line is planned to be counted at least once in the year and high-value parts monthly; inspect count records to confirm the counts took place as scheduled.", m: 1 },
            { p: "Attend one or more rolling counts and observe that the counters follow the instructions and are independent of the stores.", m: 1 },
            { p: "During the count, select items from the records and count them on the floor (existence), and select items on the floor and trace them to the records (completeness).", m: 1 },
            { p: "Inspect a sample of count differences for evidence that the stores manager investigated them and that the financial controller approved each adjustment (test of control).", m: 1 },
            { p: "Review the adjustments made in the year to date for size and pattern: large or frequent adjustments suggest the perpetual records are unreliable.", m: 1 },
            { p: "Agree a sample of approved adjustments to the perpetual records to check they were posted promptly and correctly.", m: 1 },
            { p: "Plan year-end work: compare book quantities with recent counts, test cut-off of receipts and dispatches around 30 June, and consider asking for a full count if the records prove unreliable.", m: 1 }
          ],
          model: "I would obtain the counting schedule and check that it plans every line to be counted at least once in the year, with high-value parts each month, and inspect the count records to confirm counts have happened as planned. I would attend one of the rolling counts, observe that the finance department counters follow the instructions, and make test counts both from the records to the floor, for existence, and from the floor to the records, for completeness. I would inspect a sample of count differences for evidence that the stores manager investigated them and that the financial controller approved each adjustment, and agree the adjustments to the perpetual records to check they were posted promptly. I would also review the adjustments made so far in the year: large or frequent ones would suggest the records are unreliable. Finally, I would plan work for the year end, comparing book quantities with recent counts and testing cut-off around 30 June, and consider asking for a full count if the records cannot be relied on.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-d4-04-2", type: "write", marks: 4, diff: 2,
          stem: "Describe substantive procedures the auditor should perform on the valuation of Calderbrook's finished pumps, which are held at standard cost.",
          guide: [
            { p: "Obtain the standard cost cards for a sample of pumps and agree the material costs to recent supplier invoices, including the new steel supplier's prices.", m: 1 },
            { p: "Agree labour hours and rates in the standards to production records and current payroll rates.", m: 1 },
            { p: "Check that overheads absorbed are production overheads only, at normal capacity, with no selling, admin or abnormal costs.", m: 1 },
            { p: "Review the year-end variances: large variances show the standards no longer approximate actual cost (IAS 2), so ask for them to be updated.", m: 1 },
            { p: "Inspect evidence that the six-monthly reviews of the standards took place, for example the January 20X7 review and its approval.", m: 1 },
            { p: "Compare the standard cost of a sample of pumps with selling prices after the year end, less costs to sell, to test that NRV is above cost.", m: 1 }
          ],
          model: "I would obtain the standard cost cards for a sample of finished pumps and agree the material elements to recent supplier invoices, including the new steel supplier's prices, and the labour hours and rates to production records and current payroll. I would check that the overheads absorbed are production overheads only, based on normal capacity, with no selling, administration or abnormal costs. IAS 2 allows standard cost only if it approximates actual cost, so I would review the variances at the year end and inspect evidence that the six-monthly review in January 20X7 took place: large variances would mean the standards need updating. Finally, I would compare the standard cost of a sample of pumps with selling prices achieved after the year end, less costs to sell, to check that net realisable value is above cost.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-d4-04-3", type: "write", marks: 6, diff: 2,
          stem: "Describe substantive procedures the auditor should perform to obtain sufficient and appropriate evidence over the completeness and accuracy of Calderbrook's purchases and other expenses.",
          guide: [
            { p: "Analytical review: compare purchases and each category of expense by month with last year and budget; investigate the 13% rise from $12.9m to $14.6m with management and agree explanations to evidence.", m: 1 },
            { p: "Compare the gross margin and expense ratios with last year; a change could show purchases left out or recorded twice.", m: 1 },
            { p: "Completeness: select a sample of GRNs from the year and trace them to the supplier invoice and to the purchases listing (purchase day book), not the payables ledger, which no longer shows paid invoices.", m: 1 },
            { p: "Accuracy and occurrence: select a sample of entries in the purchases listing and agree them to the invoice, the order and the GRN, checking quantity, price and the expense code.", m: 1 },
            { p: "Cut-off: select GRNs for goods received just before and after 30 June and check the purchase is recorded in the right period.", m: 1 },
            { p: "Review payments and invoices received after the year end for goods and services that relate to the year, checking an accrual is recorded.", m: 1 },
            { p: "Cast the purchases listing and agree its total to the general ledger and the draft financial statements.", m: 1 },
            { p: "Agree the new steel supplier's statement at 30 June to the ledger and investigate differences, which could show unrecorded purchases.", m: 1 },
            { p: "For regular expenses such as rent, perform a proof in total from the agreement and recalculate accruals and prepayments at the year end.", m: 1 }
          ],
          model: "I would start with analytical review, comparing purchases and each type of expense by month with last year and budget, and discussing the 13% rise from $12.9m to $14.6m with management, agreeing their explanations to evidence such as price increases from the new steel supplier. To test completeness, I would select a sample of goods received notes from across the year and trace each to the supplier's invoice and into the purchases listing; I would use the purchases listing rather than the payables ledger, because paid invoices no longer appear on the ledger at the year end. To test accuracy and occurrence, I would select entries from the purchases listing and agree them to the invoice, order and goods received note, checking the quantity, price and expense code. I would test cut-off by selecting goods received notes either side of 30 June and checking each purchase is recorded in the right year, and I would review invoices and payments after the year end for costs of the year that need accruing. I would reconcile the new steel supplier's statement to the ledger. Finally, I would cast the purchases listing and agree it to the general ledger, and for regular costs such as rent perform a proof in total and recalculate the accruals and prepayments.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-d4-04-4", type: "write", marks: 5, diff: 2,
          stem: "Describe the audit procedures the auditor should perform on the directors' bonuses of $350,000.",
          guide: [
            { p: "Obtain each director's service contract and agree the bonus terms: 5% of profit before tax and before bonuses, above $2m.", m: 1 },
            { p: "Recalculate each bonus: profit before bonuses = $3.4m + $0.35m = $3.75m; 5% x ($3.75m − $2.0m) = $87,500 each, $350,000 for four directors.", m: 1 },
            { p: "Agree the profit used to the final audited profit before tax and before bonuses; recalculate if audit adjustments change it.", m: 1 },
            { p: "Inspect the remuneration committee minutes for approval of the scheme and of the year's bonuses.", m: 1 },
            { p: "Agree the accrual of $350,000 to the ledger and check it is in current liabilities at 30 June 20X7.", m: 1 },
            { p: "If paid before the report is signed, agree the September payments to the payroll records and bank statement.", m: 1 },
            { p: "Agree the remuneration disclosure for each director to payroll records and the bonus workings, and check it meets the law and IFRS.", m: 1 },
            { p: "Obtain a written representation that directors' remuneration and related party transactions disclosed are complete.", m: 1 }
          ],
          model: "I would obtain each director's service contract and agree the bonus terms: 5% of profit before tax and before the bonuses, above $2m. I would add the accrued bonuses back to draft profit, giving $3.75m before bonuses, and recalculate each bonus as 5% of $1.75m, which is $87,500 for each director and $350,000 for the four, and agree the profit used to the final audited profit before bonuses, recalculating the accrual if audit adjustments change profit. I would inspect the remuneration committee minutes to confirm the scheme and this year's bonuses were approved. I would agree the $350,000 accrual to the ledger and check it is shown in current liabilities at 30 June 20X7, and if the bonuses are paid in September before the report is signed, agree the payments to the payroll records and bank statement. I would agree the disclosure of each director's remuneration to the payroll records and the bonus workings, checking it meets the legal and IFRS requirements, and obtain a written representation that the remuneration and related party disclosures are complete.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "cr-d4-05", area: "d", o: ["d4a", "d4f", "d2e"],
      scenario: "You are an audit senior at Ashdown Pell and are auditing Lowther Garden Centres Co, which runs eight garden centres, for the year ended 31 December 20X6. Draft profit before tax is $2.8m, total assets $19.5m and materiality is $140,000.\n\nTrade discount receivable. Lowther buys most of its plants from Ashgrove Nurseries. Their agreement gives Lowther a discount of 4% on all purchases in a calendar year once purchases in that year exceed $3m, settled by a credit note issued in March of the following year. Purchases from Ashgrove in 20X6 were $3.6m, and Lowther has recorded a receivable of $144,000 within other receivables.\n\nInsurance claim. In October a storm destroyed a glasshouse at the Kendal centre, with a carrying amount of $95,000, and plants costing $60,000. Lowther claimed $175,000 from its insurer for the cost of rebuilding and the plants, and has recognised a receivable of $175,000. In December the insurer wrote accepting the claim in principle, but the amount is still being agreed with its loss adjuster.\n\nDelivery vans. In August 20X6 Lowther replaced its six delivery vans. The dealer gave a part-exchange allowance for each old van and Lowther paid the balance in cash. The new vans are recorded at the cash paid and the old vans have been removed from the register. Vans are depreciated straight line over four years, with a full month's charge in the month of purchase and none in the month of disposal.\n\nThe audit junior has drafted some procedures, set out in requirement (d).",
      items: [
        {
          id: "cr-d4-05-1", type: "write", marks: 5, diff: 2,
          stem: "Describe substantive procedures the auditor should perform on the trade discount receivable from Ashgrove Nurseries.",
          guide: [
            { p: "Obtain the signed agreement with Ashgrove and agree the 4% rate, the $3m threshold and that the discount applies to all purchases in the calendar year.", m: 1 },
            { p: "Agree purchases from Ashgrove of $3.6m to the purchase ledger and to Ashgrove's statement, confirming the threshold was passed.", m: 1 },
            { p: "Recalculate the discount: 4% x $3.6m = $144,000, and agree it to the amount recorded.", m: 1 },
            { p: "Obtain a confirmation from Ashgrove of the discount due, or agree it to the supplier's statement.", m: 1 },
            { p: "Inspect the credit note issued by Ashgrove in March 20X7, if received before the report is signed, and agree its amount.", m: 1 },
            { p: "Consider recoverability: check Ashgrove's ability to issue the credit, for example any dispute or financial difficulty in correspondence.", m: 1 },
            { p: "Check the discount is deducted from the cost of purchases, and that the part relating to plants still in inventory reduces inventory cost (IAS 2).", m: 1 }
          ],
          model: "I would obtain the signed agreement with Ashgrove and agree the 4% rate, the $3m threshold and the fact that the discount then applies to all purchases in the calendar year. I would agree the purchases of $3.6m to the purchase ledger and to Ashgrove's statement to confirm the threshold was passed, and recalculate the discount as 4% of $3.6m, which is $144,000, agreeing it to the receivable. I would ask Ashgrove to confirm the discount due, or agree it to its statement, and if the credit note issued in March 20X7 has been received before the report is signed, I would inspect it and agree the amount. I would read correspondence with Ashgrove for any dispute that could affect recovery. Finally, I would check the discount has been deducted from the cost of purchases, with the part relating to plants still held at the year end deducted from the cost of inventory, as IAS 2 requires.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-d4-05-2", type: "write", marks: 4, diff: 2,
          stem: "Describe substantive procedures the auditor should perform on the insurance claim receivable.",
          guide: [
            { p: "Read the insurer's letter of December accepting the claim in principle, and any later correspondence, for the amount it is prepared to pay.", m: 1 },
            { p: "Inspect the insurance policy to check the storm damage is covered and note any excess or limit that reduces the amount receivable.", m: 1 },
            { p: "Agree the claim to supporting evidence: rebuilding quotes or invoices, and the cost of the plants to inventory records.", m: 1 },
            { p: "Read the loss adjuster's report, if available, and compare its figure with the $175,000 recognised.", m: 1 },
            { p: "Agree any cash received from the insurer after the year end to the bank statement.", m: 1 },
            { p: "As the amount is not agreed, check only the amount that is virtually certain is recognised (IAS 37); discuss the excess over that with management as a possible misstatement.", m: 1 },
            { p: "Check the glasshouse has been removed from PPE (or impaired) and the plants written off separately, not netted against the receivable.", m: 1 }
          ],
          model: "I would read the insurer's letter of December accepting the claim in principle, and any later correspondence or the loss adjuster's report, to see what amount the insurer is prepared to pay. I would inspect the policy to check that storm damage is covered and whether an excess or limit reduces the amount receivable. I would agree the claim to rebuilding quotes or invoices and to the cost of the plants in the inventory records. Because the amount is not yet agreed, IAS 37 allows only the amount that is virtually certain to be recognised, so I would discuss with management any part of the $175,000 the insurer has not accepted, as a possible misstatement. I would agree any cash received after the year end to the bank statement, and check that the glasshouse has been removed from property, plant and equipment and the plants written off, rather than netted against the receivable.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-d4-05-3", type: "write", marks: 6, diff: 2,
          stem: "Describe substantive procedures the auditor should perform on the new delivery vans and the disposal of the old vans, including their depreciation.",
          guide: [
            { p: "Obtain the dealer's invoices for the new vans and agree the full price and the part-exchange allowance for each old van.", m: 1 },
            { p: "Agree the cash paid to the cash book and bank statement.", m: 1 },
            { p: "The new vans should be recorded at the fair value of the consideration (cash plus the allowance), so recording them at the cash paid understates PPE: quantify and record the misstatement.", m: 1 },
            { p: "Check the allowances are close to the old vans' fair value, for example against trade price guides, as the allowance is their disposal proceeds.", m: 1 },
            { p: "Recalculate the gain or loss on each old van: allowance less carrying amount, with depreciation charged up to July but not in August.", m: 1 },
            { p: "Inspect the vehicle registration documents for the new vans in Lowther's name (rights) and physically inspect a sample (existence).", m: 1 },
            { p: "Recalculate depreciation on the new vans: correct cost over four years, five months from August to December.", m: 1 },
            { p: "Check the old vans are removed from the register with their accumulated depreciation, and that no depreciation is charged on them after July.", m: 1 }
          ],
          model: "I would obtain the dealer's invoices for the new vans and agree the full price and the part-exchange allowance given for each old van, and agree the cash paid to the cash book and bank statement. Under IAS 16 the new vans should be recorded at the fair value of the consideration, the cash plus the allowance, so recording them at the cash paid understates their cost; I would quantify this and record it as a misstatement. As each allowance is also the old van's disposal proceeds, I would check it is close to fair value using trade price guides. I would check the old vans were removed from the register with their accumulated depreciation, depreciated up to July but not in August, and recalculate the gain or loss on each as the allowance less the carrying amount. For the new vans, I would inspect the registration documents in Lowther's name to confirm ownership, physically inspect a sample, and recalculate depreciation on the correct cost over four years for the five months from August to December.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-d4-05-4", type: "write", marks: 5, diff: 3,
          stem: "The audit junior has proposed: (i) obtaining a written representation from the directors that the $144,000 discount is due; (ii) inspecting the board minutes approving the van purchases, as evidence of their cost; and (iii) asking Lowther's lawyers to confirm the insurance claim. For each, explain whether it gives sufficient appropriate evidence and, where it does not, state a better procedure.",
          guide: [
            { p: "(i) A written representation is internal evidence, suited only to matters of judgement or where no other evidence exists; it is not sufficient for the discount.", m: 1 },
            { p: "(i) Better: recalculate from the agreement and purchases, and obtain Ashgrove's confirmation or the March credit note.", m: 1 },
            { p: "(ii) Board approval shows the purchase was authorised: it is a test of control, not substantive evidence of the vans' cost.", m: 1 },
            { p: "(ii) Better: vouch the cost to the dealer's invoices (price and allowance) and the cash to the bank statement.", m: 1 },
            { p: "(iii) Lawyers play no part in an insurance claim and cannot say what the insurer will pay.", m: 1 },
            { p: "(iii) Better: read the insurer's correspondence and loss adjuster's report, and agree cash received after the year end.", m: 1 }
          ],
          model: "A written representation that the discount is due is internal evidence from the directors. Representations are appropriate only where judgement or intent is involved or no other evidence exists, and here the agreement, Ashgrove's records and the March credit note are available, so it is not sufficient. The auditor should instead recalculate the discount from the agreement and purchases and obtain Ashgrove's confirmation or the credit note. Inspecting board minutes that approve the van purchases shows the purchases were authorised, which is a test of control; it does not prove what the vans cost. The cost should be vouched to the dealer's invoices, showing the price and allowances, and the cash agreed to the bank statement. Asking Lowther's lawyers about the insurance claim is not useful, as lawyers are not party to it and cannot say what the insurer will pay. The auditor should read the insurer's correspondence and the loss adjuster's report and agree any cash received after the year end.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
