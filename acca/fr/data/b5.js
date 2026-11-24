// ACCA FR part B5: Financial instruments (IAS 32, IFRS 9, IFRS 7). Original content (see acca/tools/FORMAT.md).
(window.ACCA_FR_DATA = window.ACCA_FR_DATA || {}).b5 = {
  lessons: {
    b5a: {
      cap: "What they are",
      tldr: "A financial instrument is a contract that is a financial asset for one party and a financial liability or equity for the other.",
      icon: "handshake",
      points: [
        { h: "Why a standard", t: "Instruments can be complex, their values can swing, and some once stayed **off the statement of financial position**. Users need them recognised, measured and explained consistently." },
        { h: "Three standards", t: "**IAS 32** presentation (liability or equity), **IFRS 9** recognition and measurement, **IFRS 7** disclosure of the risks." },
        { h: "Financial instrument", t: "A **contract** that gives rise to a financial asset of one entity and a financial liability or equity instrument of another." },
        { h: "Financial asset", t: "**Cash**; an equity instrument of another entity (shares held); a **contractual right** to receive cash or another financial asset, such as a trade receivable or a loan made." },
        { h: "Financial liability", t: "A **contractual obligation** to deliver cash or another financial asset, such as a trade payable, a bank loan or loan notes issued." },
        { h: "Equity instrument", t: "A contract showing a **residual interest** in the assets of an entity after deducting all its liabilities: an ordinary share." },
        { h: "Not financial", t: "Prepayments and deferred income (settled in goods or services), inventory, PPE, and obligations set by **law, not contract**, such as income tax, are not financial instruments." },
        { h: "When recognised", t: "When the entity **becomes a party** to the contract's terms, not when cash moves." }
      ],
      visual: {
        kind: "compare", title: "Financial or not?",
        cols: ["Financial", "Not financial"],
        rows: [
          { h: "Assets", cells: ["Cash, receivables, loans made, shares held", "Inventory, PPE, prepayments"] },
          { h: "Liabilities", cells: ["Payables, bank loans, loan notes", "Income tax, deferred income, warranties"] },
          { h: "Why", cells: ["Settled in cash by contract", "Settled in goods, services or by law"] }
        ]
      },
      terms: [
        { t: "Financial instrument", d: "A contract that gives rise to a financial asset of one entity and a financial liability or equity instrument of another." },
        { t: "Financial asset", d: "Cash, an equity instrument of another entity, or a contractual right to receive cash or another financial asset." },
        { t: "Financial liability", d: "A contractual obligation to deliver cash or another financial asset to another entity." },
        { t: "Equity instrument", d: "A contract that shows a residual interest in an entity's assets after deducting all its liabilities." }
      ],
      example: {
        scenario: "At its year end Pemberly Co has: trade receivables $40,000, insurance paid in advance $6,000, a bank loan $100,000, income tax payable $12,000 and 5,000 shares held in another company worth $15,000.",
        steps: [
          "Trade receivables: a contractual right to cash, a financial asset.",
          "Prepaid insurance: to be received as a service, not cash, so not financial.",
          "Bank loan: a contractual obligation to pay cash, a financial liability.",
          "Income tax: owed by law, not by contract, so not financial.",
          "Shares in another company: an equity instrument of another entity, a financial asset."
        ],
        answer: "Financial assets $55,000; financial liabilities $100,000; the prepayment and the tax are outside the financial instrument standards."
      },
      traps: [
        { wrong: "Tax payable is a financial liability.", right: "It arises from law, not a contract, so it is not a financial instrument." },
        { wrong: "A prepayment is a financial asset.", right: "It is settled by receiving goods or services, not cash." },
        { wrong: "An instrument is recognised when cash is paid.", right: "It is recognised when the entity becomes a party to the contract." },
        { wrong: "Ordinary shares issued are a liability.", right: "They are equity: a residual interest, with no obligation to pay." }
      ],
      check: {
        q: "Which of the following is a financial asset?",
        options: ["Inventory of finished goods", "A trade receivable", "Rent paid in advance"],
        answer: 1,
        why: "A trade receivable is a contractual right to receive cash. Inventory and prepayments are settled in goods or services."
      }
    },
    b5b: {
      cap: "Debt or equity",
      tldr: "An instrument that obliges the issuer to pay cash is a liability, whatever its name; equity carries no such obligation.",
      icon: "scale",
      points: [
        { h: "Substance over form", t: "IAS 32 classifies by **substance**: a contractual obligation to deliver cash or another financial asset makes an instrument a **liability**, even if it is called a share." },
        { h: "Equity", t: "With no obligation to pay, the holder has a **residual interest**: ordinary shares, and irredeemable preference shares whose dividends are at the directors' discretion." },
        { h: "Redeemable preference shares", t: "Redeemable on a fixed date, or at the holder's option: the issuer **must pay**, so they are a **financial liability**." },
        { h: "Their dividends", t: "Payments on an instrument classed as a liability are **finance costs**, in the financing category of profit or loss (IFRS 18), not dividends in equity." },
        { h: "Equity dividends", t: "Dividends on equity shares go through the **statement of changes in equity**, as a reduction of retained earnings, never through profit or loss." },
        { h: "Both at once", t: "A **compound instrument**, such as a convertible loan note, has a liability part and an equity part, shown separately." },
        { h: "Why it matters", t: "Classing an instrument as debt raises **gearing** and finance costs; classing it as equity flatters both. The standard stops companies choosing." }
      ],
      visual: {
        kind: "compare", title: "Where each instrument goes",
        cols: ["Classification", "Payments go to"],
        rows: [
          { h: "Ordinary shares", cells: ["Equity", "Dividends, changes in equity"] },
          { h: "Redeemable preference shares", cells: ["Liability", "Finance costs, profit or loss"] },
          { h: "Irredeemable, discretionary dividend", cells: ["Equity", "Dividends, changes in equity"] },
          { h: "Loan notes", cells: ["Liability", "Finance costs, profit or loss"] },
          { h: "Convertible loan notes", cells: ["Liability and equity parts", "Finance costs on the liability"] }
        ]
      },
      terms: [
        { t: "Redeemable preference shares", d: "Preference shares that the issuer must buy back for cash on a set date or when the holder asks; a financial liability." },
        { t: "Compound instrument", d: "A financial instrument with both a liability component and an equity component, such as a convertible bond." },
        { t: "Substance over form", d: "Accounting for a transaction by its economic reality rather than its legal name or form." },
        { t: "Gearing", d: "The proportion of a company's long-term finance that comes from debt rather than equity." }
      ],
      example: {
        scenario: "Wexley Co has: $1m ordinary shares; $400,000 6% preference shares redeemable at par in 20X9; $200,000 8% irredeemable preference shares whose dividend is paid only if the directors declare it. All dividends were paid in the year.",
        steps: [
          "Ordinary shares: no obligation to pay, so equity.",
          "Redeemable preference shares: Wexley must repay $400,000, so a non-current liability.",
          "Their dividend of 6% x $400,000 = $24,000 is a finance cost in profit or loss.",
          "Irredeemable preference shares with discretionary dividends: no obligation, so equity.",
          "Their dividend of 8% x $200,000 = $16,000 is deducted in the statement of changes in equity."
        ],
        answer: "Equity holds $1.2m of shares; $400,000 is a liability with a $24,000 finance cost; only $16,000 of preference dividends is shown in equity."
      },
      traps: [
        { wrong: "Anything called a share is equity.", right: "An obligation to pay cash makes it a liability, whatever the name." },
        { wrong: "Dividends on redeemable preference shares are deducted in equity.", right: "They are finance costs in profit or loss." },
        { wrong: "A convertible is either debt or equity.", right: "It is split into a liability part and an equity part." },
        { wrong: "Ordinary dividends are an expense.", right: "They are a distribution to owners, shown in changes in equity." }
      ],
      check: {
        q: "How are preference shares that must be redeemed for cash in five years classified?",
        options: ["Equity", "Financial liability", "Part equity, part liability"],
        answer: 1,
        why: "The issuer has a contractual obligation to pay cash, so they are a financial liability."
      }
    },
    b5c: {
      cap: "Shares and loans",
      tldr: "Shares go to share capital at nominal value and premium above it; loans start at net proceeds and grow at the effective rate.",
      icon: "coins",
      points: [
        { h: "Issuing shares", t: "Dr Cash; Cr **share capital** with the nominal value; Cr **share premium** with the excess. Issue costs are **deducted from equity**, usually share premium, not expensed." },
        { h: "A loan at the start", t: "A financial liability at amortised cost is first measured at **fair value less transaction costs**: in practice the **net proceeds**." },
        { h: "Effective interest rate", t: "The rate that discounts all the future payments (interest and repayment) exactly to the net proceeds. It spreads **issue costs, discounts and premiums** over the life of the loan." },
        { h: "Each year", t: "Opening balance **+ finance cost** (opening x effective rate) **- cash paid** (the coupon) = closing balance." },
        { h: "Profit or loss", t: "The **finance cost**, in the financing category (IFRS 18), is the effective rate times the opening balance, not the coupon paid." },
        { h: "Total cost", t: "Over the life of the loan, the finance costs add up to **all payments less the net proceeds**." },
        { h: "Redeemable preference shares", t: "Treated just like a loan: net proceeds, then the **effective rate**, with dividends as the cash paid and any premium on redemption spread over the term." }
      ],
      visual: {
        kind: "compare", title: "The amortised cost table",
        cols: ["Opening", "Finance cost", "Paid", "Closing"],
        rows: [
          { h: "Year 1", cells: ["Net proceeds", "Opening x effective rate", "Coupon", "Opening + cost - paid"] },
          { h: "Year 2", cells: ["Year 1 closing", "Opening x effective rate", "Coupon", "Opening + cost - paid"] },
          { h: "Final year", cells: ["Last closing", "Opening x effective rate", "Coupon and repayment", "Nil"] }
        ]
      },
      terms: [
        { t: "Amortised cost", d: "The amount first recognised, plus interest at the effective rate, less cash paid or received; used for most loans." },
        { t: "Effective interest rate", d: "The rate that exactly discounts the expected future cash payments or receipts of an instrument to its initial carrying amount." },
        { t: "Transaction costs", d: "Extra costs directly due to issuing or buying a financial instrument, such as arrangement and legal fees." },
        { t: "Share premium", d: "The amount received for shares above their nominal value." },
        { t: "Coupon", d: "The interest rate stated on a loan note and paid on its nominal value." }
      ],
      example: {
        scenario: "On 1 January 20X1 Bramley Co issues $1,000,000 of 4% loan notes at a discount, receiving net proceeds of $930,698 after issue costs. Interest is paid each 31 December and the notes are redeemed at par after four years. The effective interest rate is 6%.",
        steps: [
          "Opening balance = the net proceeds = $930,698.",
          "Finance cost for 20X1 = $930,698 x 6% = $55,842, charged to profit or loss.",
          "Cash paid = $1,000,000 x 4% = $40,000.",
          "Closing balance = $930,698 + $55,842 - $40,000 = $946,540.",
          "Over four years the finance costs total 4 x $40,000 + $1,000,000 - $930,698 = $229,302."
        ],
        answer: "The liability starts at $930,698, the 20X1 finance cost is $55,842 and the loan stands at $946,540 at 31 December 20X1."
      },
      traps: [
        { wrong: "The finance cost is the coupon paid.", right: "It is the effective rate on the opening balance; the coupon is only the cash." },
        { wrong: "Loan issue costs are expensed at once.", right: "They are deducted from the liability and spread through the effective rate." },
        { wrong: "Share issue costs go to profit or loss.", right: "They are deducted from equity, usually share premium." },
        { wrong: "A loan stays at its face value.", right: "It starts at net proceeds and moves to the redemption amount over its life." }
      ],
      check: {
        q: "A loan with net proceeds of $500,000 and an effective rate of 8% pays a 6% coupon on $520,000. What is the year 1 finance cost?",
        options: ["$31,200", "$40,000", "$41,600"],
        answer: 1,
        why: "Finance cost = opening balance x effective rate = $500,000 x 8% = $40,000."
      }
    },
    b5d: {
      cap: "Convertible debt",
      tldr: "Split a convertible: the liability is the present value of its payments at the rate for plain debt; equity is the rest of the proceeds.",
      icon: "arrows",
      points: [
        { h: "A compound instrument", t: "A convertible loan note is a liability (the issuer must pay interest and repay) **plus** an option for the holder to take shares instead: an **equity** part." },
        { h: "Liability first", t: "Discount the interest and the repayment at the **market rate for similar debt without the conversion right**. The total is the liability component." },
        { h: "Equity is the residual", t: "**Equity component = proceeds - liability component**. It is shown in equity and is **never remeasured**." },
        { h: "Interest", t: "The finance cost each year is the **market rate** times the liability's opening balance. It is higher than the coupon, so the liability grows towards the redemption amount." },
        { h: "Why issue one", t: "Holders accept a **lower coupon** for the chance to become shareholders; the true cost of the debt shows in profit or loss." },
        { h: "At the end", t: "On **conversion** the liability and equity component become share capital and premium, with no gain or loss; on **redemption** the liability is paid in cash." }
      ],
      visual: {
        kind: "flow", title: "Splitting a convertible",
        steps: [
          { h: "Cash flows", t: "Coupons each year and repayment at the end" },
          { h: "Discount", t: "At the rate for debt with no conversion right" },
          { h: "Liability", t: "The present value of those flows" },
          { h: "Equity", t: "Proceeds less the liability" },
          { h: "Each year", t: "Finance cost at the market rate; less coupon paid" }
        ]
      },
      terms: [
        { t: "Convertible loan note", d: "A loan that the holder may choose to turn into a fixed number of the issuer's shares instead of being repaid." },
        { t: "Liability component", d: "The present value of a compound instrument's interest and capital payments, at the rate for similar debt without the conversion right." },
        { t: "Equity component", d: "The proceeds of a compound instrument less its liability component; the value of the holder's option to convert." }
      ],
      example: {
        scenario: "On 1 January 20X1 Caxton Co issues $5,000,000 of 4% convertible loan notes at par, redeemable at par on 31 December 20X3 or convertible into shares. Similar debt without conversion rights pays 7%. Discount factors at 7%: year 1 0.935, year 2 0.873, year 3 0.816.",
        steps: [
          "Interest each year = $5,000,000 x 4% = $200,000.",
          "PV of interest = $200,000 x (0.935 + 0.873 + 0.816) = $200,000 x 2.624 = $524,800.",
          "PV of repayment = $5,000,000 x 0.816 = $4,080,000.",
          "Liability component = $524,800 + $4,080,000 = $4,604,800.",
          "Equity component = $5,000,000 - $4,604,800 = $395,200.",
          "20X1 finance cost = $4,604,800 x 7% = $322,336; closing liability = $4,604,800 + $322,336 - $200,000 = $4,727,136."
        ],
        answer: "Caxton shows a liability of $4,604,800 and equity of $395,200 at issue; the 20X1 finance cost is $322,336, not the $200,000 paid."
      },
      traps: [
        { wrong: "Discount at the coupon rate.", right: "Use the market rate for similar debt without the conversion right." },
        { wrong: "Discount only the repayment.", right: "The interest payments are part of the liability too." },
        { wrong: "The finance cost is the coupon paid.", right: "It is the market rate on the liability's opening balance." },
        { wrong: "The equity part is remeasured each year.", right: "It stays at its amount at issue." }
      ],
      check: {
        q: "A convertible raises $1,000,000; its liability component is $910,000. What is the equity component?",
        options: ["$90,000", "$910,000", "Nil"],
        answer: 0,
        why: "Equity is the residual: $1,000,000 - $910,000 = $90,000."
      }
    },
    b5e: {
      cap: "Measuring assets",
      tldr: "Financial assets go to amortised cost, fair value through OCI or fair value through profit or loss, by business model and cash flows.",
      icon: "chart",
      points: [
        { h: "Amortised cost", t: "A **debt** asset held to **collect** its contractual cash flows, which are solely payments of principal and interest. Interest income at the effective rate in profit or loss." },
        { h: "FVOCI: debt", t: "A debt asset held both to collect and to **sell**. Interest at the effective rate in profit or loss; other fair value changes in **OCI**, reclassified to profit or loss on sale." },
        { h: "FVOCI: equity election", t: "Shares **not held for trading** may be put, irrevocably on first recognition, at fair value through OCI. Gains and losses stay in OCI, **never** reclassified; dividends in profit or loss." },
        { h: "FVTPL: the default", t: "Everything else, including shares held for **trading** and shares with no election: remeasured to fair value with all changes in **profit or loss**." },
        { h: "First measurement", t: "At **fair value**. Transaction costs are **added** for amortised cost and FVOCI assets, but **expensed** for FVTPL assets." },
        { h: "Amortised cost table", t: "Opening + interest income at the effective rate - cash received = closing." },
        { h: "Where it shows", t: "For a company that is not a bank or investor by trade, interest, dividends and value changes in profit or loss fall in the **investing category** under IFRS 18." }
      ],
      visual: {
        kind: "compare", title: "The three measurement bases",
        cols: ["Amortised cost", "FVOCI", "FVTPL"],
        rows: [
          { h: "For", cells: ["Debt held to collect", "Debt to collect and sell; elected shares", "Trading shares and all others"] },
          { h: "Costs of buying", cells: ["Added to the asset", "Added to the asset", "Expensed"] },
          { h: "Value changes", cells: ["Not recognised", "Other comprehensive income", "Profit or loss"] },
          { h: "Income", cells: ["Interest at effective rate", "Interest or dividends in P/L", "In profit or loss"] }
        ]
      },
      terms: [
        { t: "Business model", d: "How an entity manages its financial assets to produce cash flows: by collecting them, by selling the assets, or both." },
        { t: "Fair value through profit or loss", d: "Measuring an asset at fair value at each reporting date with every change shown in profit or loss." },
        { t: "Fair value through other comprehensive income", d: "Measuring an asset at fair value with changes shown in other comprehensive income instead of profit or loss." },
        { t: "Held for trading", d: "Bought mainly to sell in the near term for a short-term profit." },
        { t: "Solely payments of principal and interest", d: "Contractual cash flows that only repay the amount lent and pay interest on it, as a plain loan does." }
      ],
      example: {
        scenario: "On 1 October Holcombe Co buys 20,000 shares in a listed company at $3.50 each, paying a broker's fee of $700. At its year end, 31 December, the shares trade at $3.90.",
        steps: [
          "Held for trading, so FVTPL: first recognised at $70,000; the $700 fee is an expense.",
          "Year end: 20,000 x $3.90 = $78,000; a gain of $8,000 in profit or loss.",
          "If instead the shares were a long-term holding with the OCI election: first recognised at $70,700.",
          "Year end $78,000: a gain of $7,300 in OCI, never reclassified to profit or loss."
        ],
        answer: "Trading: a net $7,300 in profit or loss. Elected FVOCI: the same $78,000 asset, with $7,300 in OCI instead."
      },
      traps: [
        { wrong: "Shares held for trading may be put in FVOCI.", right: "The election is only for shares not held for trading." },
        { wrong: "Transaction costs are always added to the asset.", right: "For FVTPL assets they are expensed." },
        { wrong: "Elected FVOCI gains go to profit or loss on sale.", right: "They are never reclassified; they may be moved within equity." },
        { wrong: "Dividends on elected shares go to OCI.", right: "Dividends go to profit or loss." }
      ],
      check: {
        q: "What is the default measurement category for a financial asset under IFRS 9?",
        options: ["Amortised cost", "Fair value through OCI", "Fair value through profit or loss"],
        answer: 2,
        why: "An asset that does not qualify for amortised cost or FVOCI, and has no election, is measured at fair value through profit or loss."
      }
    },
    b5f: {
      cap: "Factoring debts",
      tldr: "Receivables sold to a factor leave the books only if the risks and rewards pass to it; otherwise the cash received is a loan.",
      icon: "money",
      points: [
        { h: "What factoring is", t: "Selling trade receivables to a **factor** for cash now, less a fee. The question is whether the receivables have really been **sold**." },
        { h: "The test", t: "Have the **risks and rewards** of the receivables passed to the factor? The key risks are **credit risk** (bad debts) and **slow payment**." },
        { h: "Without recourse", t: "The factor bears the bad debts: the risks have passed. **Derecognise** the receivables; the difference from the cash is an expense." },
        { h: "With recourse", t: "The seller must refund debts that are not paid: it keeps the risks. The receivables **stay** in its statements and the cash is a **loan** (a financial liability)." },
        { h: "Charges", t: "Under a with-recourse deal the factor's interest and fees are **finance costs** over the time the advance is outstanding." },
        { h: "Why it matters", t: "Treating a disguised loan as a sale hides **debt** and flatters gearing and liquidity: substance over form." }
      ],
      visual: {
        kind: "compare", title: "Sold or borrowed?",
        cols: ["Without recourse", "With recourse"],
        rows: [
          { h: "Who bears bad debts", cells: ["The factor", "The seller"] },
          { h: "Receivables", cells: ["Removed", "Stay in the statements"] },
          { h: "Cash received", cells: ["Proceeds of a sale", "A loan from the factor"] },
          { h: "Factor's charge", cells: ["Expense on derecognition", "Finance cost over time"] }
        ]
      },
      terms: [
        { t: "Factoring", d: "Selling trade receivables to a finance company for cash before customers pay." },
        { t: "Recourse", d: "The factor's right to claim back from the seller any debts that customers fail to pay." },
        { t: "Derecognition", d: "Removing an asset or liability from the statement of financial position." },
        { t: "Credit risk", d: "The risk that a customer or borrower does not pay what it owes." }
      ],
      example: {
        scenario: "On 31 December Tamworth Co transfers receivables of $200,000 to a factor, which pays $160,000 at once. Case A: the factor bears all bad debts and keeps everything it collects. Case B: Tamworth must repay the factor for any debt unpaid after 90 days.",
        steps: [
          "Case A: credit risk has passed, so the receivables are derecognised.",
          "Case A journal: Dr Cash $160,000, Dr Profit or loss $40,000, Cr Receivables $200,000.",
          "Case B: Tamworth still bears the bad debts, so the receivables stay at $200,000.",
          "Case B journal: Dr Cash $160,000, Cr Loan from factor $160,000."
        ],
        answer: "Without recourse, the receivables go and an expense of $40,000 is recognised; with recourse, receivables of $200,000 and a loan of $160,000 are both shown."
      },
      traps: [
        { wrong: "A legal sale always removes the receivables.", right: "The test is whether risks and rewards passed, not the legal form." },
        { wrong: "Cash from a with-recourse factor is revenue.", right: "It is a loan; the receivables stay." },
        { wrong: "Factoring with recourse lowers liabilities.", right: "It adds a liability: the advance from the factor." },
        { wrong: "Telling customers to pay the factor proves a sale.", right: "Who collects does not matter; who bears the bad debts does." }
      ],
      check: {
        q: "Receivables are factored with recourse. What happens to them?",
        options: ["They are removed", "They stay as receivables", "They become inventory"],
        answer: 1,
        why: "With recourse the seller keeps the credit risk, so the receivables stay and the cash received is a loan."
      }
    }
  },
  questions: [
    {
      id: "b5a-01", o: "b5a", type: "mc", marks: 2, diff: 1,
      stem: "How does IAS 32 define a financial instrument?",
      options: ["Any asset or liability that the holder could sell or settle for cash at short notice", "A contract that creates a financial asset and a matching liability or equity", "Any share or loan traded on a stock exchange", "An asset measured at fair value"],
      answer: 1,
      wrong: { 0: "Inventory and buildings can be sold for cash but are not financial instruments.", 2: "Instruments need not be traded; a trade receivable is one.", 3: "Many instruments are at amortised cost, and fair value is used for non-financial assets too." },
      why: "A financial instrument is a contract that creates a financial asset for one party and a financial liability or equity instrument for the other.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5a-02", o: "b5a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are financial assets of Corley Co?",
      options: ["Trade receivables from customers", "Rent Corley paid in advance", "Raw materials inventory", "Shares Corley holds in a listed company", "Corley's delivery vans"],
      answer: [0, 3],
      wrong: { 1: "A prepayment will be received as a service, not as cash.", 2: "Inventory is a physical asset, not a contractual right to cash.", 4: "Vans are property, plant and equipment, not a contract." },
      why: "A trade receivable is a contractual right to receive cash, and shares in another entity are an equity instrument of that entity; both are financial assets.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5a-03", o: "b5a", type: "match", marks: 2, diff: 2,
      stem: "Is each of these items in Ferby Co's statement of financial position a financial liability?",
      rows: ["Trade payables", "Income tax payable", "Deposits received from customers for goods to be delivered", "A five-year bank loan"],
      cols: ["Yes", "No"],
      answer: [0, 1, 1, 0],
      why: "Payables and the bank loan are contractual obligations to pay cash. Income tax arises from law, not contract, and customer deposits are settled by delivering goods.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5a-04", o: "b5a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following best explains why financial instruments need their own accounting standards?",
      options: ["They are always the largest items in a company's statements", "Their risks can be large and hidden unless reported consistently", "They are never recorded at cost", "Tax law requires a separate standard"],
      answer: 1,
      wrong: { 0: "Size varies; many companies hold few instruments.", 2: "Many financial instruments are held at amortised cost.", 3: "Accounting standards are not set by tax law." },
      why: "Instruments such as derivatives can carry large risks for little or no initial cost. Rules on recognition, measurement, presentation and disclosure stop such risks being kept out of view.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5a-05", o: "b5a", type: "match", marks: 2, diff: 2,
      stem: "Which standard deals mainly with each of these matters?",
      rows: ["Whether an instrument is a liability or equity", "How a financial asset is measured after it is first recognised", "What must be disclosed about the risks arising from instruments"],
      cols: ["IAS 32", "IFRS 9", "IFRS 7"],
      answer: [0, 1, 2],
      why: "IAS 32 covers presentation, including the liability or equity split; IFRS 9 covers recognition and measurement; IFRS 7 covers disclosures.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5a-06", o: "b5a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a financial liability?",
      options: ["Loan notes issued by the company", "A bank overdraft", "Amounts owed to suppliers for goods bought on credit", "An obligation to repair goods sold under warranty"],
      answer: 3,
      wrong: { 0: "Loan notes are a contractual obligation to pay cash.", 1: "An overdraft is a contractual obligation to repay the bank.", 2: "Trade payables are a contractual obligation to pay cash." },
      why: "A warranty is settled by providing repairs or replacement goods, not by delivering cash or another financial asset, so it is a provision, not a financial liability.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5a-07", o: "b5a", type: "mc", marks: 2, diff: 1,
      stem: "Consider these statements. 1. Cash is a financial asset. 2. Insurance paid in advance is a financial asset. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 1 is correct and statement 2 is not.", 2: "A prepayment brings a service, not cash, so statement 2 is wrong.", 3: "Statement 1 is correct: cash is named as a financial asset." },
      why: "Cash is a financial asset. A prepayment gives a right to receive a service, not cash or another financial asset.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5a-08", o: "b5a", type: "mc", marks: 2, diff: 2,
      stem: "When should a financial asset or financial liability first be recognised?",
      options: ["When cash first changes hands", "When the instrument is first traded on a recognised market", "At the next reporting date", "When the entity becomes a party to the contract's terms"],
      answer: 3,
      wrong: { 0: "A trade receivable exists before any cash is received.", 1: "Many instruments are never traded.", 2: "Recognition is not deferred to the reporting date." },
      why: "IFRS 9 recognises an instrument when the entity becomes a party to its contractual provisions.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5a-09", o: "b5a", type: "mc", marks: 2, diff: 1,
      stem: "An equity instrument is any contract that evidences a ________ interest in the assets of an entity after deducting all of its liabilities. Which word correctly completes this sentence?",
      options: ["controlling", "residual", "secured", "preferred"],
      answer: 1,
      wrong: { 0: "Equity need not give control; a single ordinary share is equity.", 2: "Security relates to lenders, who hold liabilities.", 3: "Preference shares may be liabilities; equity is defined by being residual." },
      why: "Equity is what is left for the owners after all liabilities: a residual interest.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5a-10", o: "b5a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are NOT financial instruments?",
      options: ["A loan made to a supplier", "An obligation to pay income tax", "Ordinary shares held in another company", "Inventory of raw materials", "A bank overdraft"],
      answer: [1, 3],
      wrong: { 0: "A loan made is a contractual right to receive cash: a financial asset.", 2: "Shares held are an equity instrument of another entity: a financial asset.", 4: "An overdraft is a contractual obligation to pay cash: a financial liability." },
      why: "Income tax is imposed by law, not by contract, and inventory is a physical asset; neither is a financial instrument.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5a-11", o: "b5a", type: "mc", marks: 2, diff: 2,
      stem: "Harrowby Co lends $50,000 to Linmouth Co, its main supplier, repayable in two years with interest at 4%. How do the two companies classify the loan?",
      options: ["Harrowby: financial asset; Linmouth: financial liability", "Harrowby: financial asset; Linmouth: equity", "Harrowby: prepayment; Linmouth: deferred income", "Both companies: no financial instrument, as no goods are traded"],
      answer: 0,
      wrong: { 1: "Linmouth must repay the cash, so it has a liability, not equity.", 2: "The loan is repaid in cash, not in goods or services.", 3: "A loan is a contract to pay cash, whether or not goods are traded." },
      why: "Harrowby has a contractual right to receive cash and Linmouth a contractual obligation to pay it, so the one contract is a financial asset and a financial liability.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5a-12", o: "b5a", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about financial instruments true or false?",
      rows: ["A contractual right to receive cash is a financial asset", "A liability set by law rather than by contract is a financial liability", "Ordinary shares a company has issued are its equity instruments", "Property, plant and equipment is a financial asset"],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Financial assets and liabilities arise from contracts to receive or pay cash. A legal obligation such as tax is not one. Issued ordinary shares are equity. PPE is a physical asset.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5b-01", o: "b5b", type: "mc", marks: 2, diff: 1,
      stem: "Selsey Co issues preference shares that it must redeem for cash at par in 20X9. How are they classified?",
      options: ["Equity", "Non-current financial liability", "Part equity and part liability", "Current asset"],
      answer: 1,
      wrong: { 0: "The obligation to redeem for cash makes them a liability, whatever their name.", 2: "There is no conversion option, so there is no equity component.", 3: "The issuer owes the money; it is not an asset of the issuer." },
      why: "IAS 32 looks at substance: a contractual obligation to pay cash in 20X9 makes the shares a financial liability, non-current until within a year of redemption.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5b-02", o: "b5b", type: "match", marks: 2, diff: 2,
      stem: "How should Danvers Co classify each instrument it has issued?",
      rows: ["Ordinary shares", "Preference shares redeemable at the holder's option", "Irredeemable preference shares, dividends paid only if declared", "Loan notes convertible into ordinary shares"],
      cols: ["Equity", "Liability", "Liability and equity"],
      answer: [0, 1, 0, 2],
      why: "Ordinary and discretionary irredeemable shares carry no obligation to pay: equity. A holder's right to redeem creates an obligation: liability. A convertible has both parts.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5b-03", o: "b5b", type: "mc", marks: 2, diff: 1,
      stem: "Where are the dividends on preference shares classified as a liability presented?",
      options: ["As a deduction in the statement of changes in equity", "Added to the liability's carrying amount only", "In other comprehensive income", "As a finance cost in profit or loss"],
      answer: 3,
      wrong: { 0: "Only distributions on equity go through changes in equity.", 1: "The payment reduces the liability; the cost is charged to profit or loss.", 2: "Finance costs on liabilities are in profit or loss, not OCI." },
      why: "Payments on an instrument classed as a liability are a cost of borrowing, so they are finance costs in profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5b-04", o: "b5b", type: "num", marks: 2, diff: 2,
      stem: "Wenham Co has $2,000,000 of 6% preference shares, redeemable at par, which were issued at par with no issue costs. In the year it paid their dividend and an ordinary dividend of $300,000. What finance cost arises from these payments in profit or loss? Give your answer to the nearest $.",
      answer: { value: 120000, dp: 0, unit: "$" },
      steps: [
        "The redeemable preference shares are a liability, so their dividend is a finance cost: 6% x $2,000,000 = $120,000.",
        "Issued at par and redeemable at par with no costs, the effective rate equals the 6% dividend rate.",
        "The ordinary dividend of $300,000 is a distribution of equity, not a finance cost."
      ],
      why: "Dividends on redeemable preference shares are finance costs; ordinary dividends go through the statement of changes in equity.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5b-05", o: "b5b", type: "mc", marks: 2, diff: 2,
      stem: "What decides whether IAS 32 classes an instrument as a financial liability rather than equity?",
      options: ["Whether it is legally called a share", "Whether the issuer must deliver cash or another financial asset", "Whether it carries voting rights at general meetings of the company", "Whether its holders are paid every year"],
      answer: 1,
      wrong: { 0: "Legal form does not decide it; redeemable shares are liabilities.", 2: "Votes do not decide it; non-voting shares can be equity.", 3: "Ordinary shareholders are often paid every year, yet their shares are equity because payment is not obligatory." },
      why: "IAS 32 classifies by substance: an obligation the issuer cannot avoid to deliver cash or another financial asset makes the instrument a liability.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5b-06", o: "b5b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO features would make a preference share a financial liability of its issuer?",
      options: ["The issuer must redeem it for cash on a fixed date", "The dividend is paid only when the directors decide", "It carries no votes", "The holder can demand that it is bought back for cash", "It is described as a share in the company's constitution"],
      answer: [0, 3],
      wrong: { 1: "Discretionary dividends create no obligation, which points to equity.", 2: "Voting rights do not decide the classification.", 4: "The legal description does not override the substance." },
      why: "Both a fixed redemption date and a holder's right to redemption leave the issuer unable to avoid paying cash, which is the mark of a liability.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5b-07", o: "b5b", type: "mc", marks: 2, diff: 2,
      stem: "Hartwell Co issues 7% irredeemable preference shares. A dividend is paid only if the directors declare one, and missed dividends do not accumulate. In the year the directors declare and pay the dividend. How are the shares and the dividend shown?",
      options: ["Liability; finance cost in profit or loss", "Equity; finance cost in profit or loss", "Liability; deduction in changes in equity", "Equity; deduction in changes in equity"],
      answer: 3,
      wrong: { 0: "Hartwell need never repay the shares or pay a dividend, so there is no liability.", 1: "A dividend on equity is a distribution, not a finance cost.", 2: "With no obligation to pay, the shares are not a liability." },
      why: "With no obligation to redeem and dividends at the directors' discretion, the shares are equity, and their dividends are distributions shown in the statement of changes in equity.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5b-08", o: "b5b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1. An instrument is equity if its legal form is a share. 2. An instrument that obliges the issuer to pay cash is a financial liability, even if it is called a share. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: legal form does not decide the classification.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: substance decides." },
      why: "IAS 32 classifies by the substance of the contract, not its legal form; an obligation to pay cash makes a liability.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5b-09", o: "b5b", type: "num", marks: 2, diff: 2,
      stem: "Kimber Co's balances at its year end are shown. What is Kimber's total equity? Give your answer in $'000.",
      table: { caption: "Kimber Co: extracts at the year end", head: ["Item", "$'000"], rows: [["Ordinary shares of $1", "500"], ["Share premium", "100"], ["5% preference shares, redeemable in 20X8", "200"], ["Retained earnings", "340"]] },
      answer: { value: 940, dp: 0, unit: "$'000" },
      steps: [
        "The redeemable preference shares are a financial liability, so they are left out of equity.",
        "Equity = 500 + 100 + 340 = 940."
      ],
      why: "Redeemable preference shares oblige Kimber to pay cash, so they are a liability; equity is the ordinary shares, share premium and retained earnings.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5b-10", o: "b5b", type: "mc", marks: 2, diff: 1,
      stem: "Where are preference shares redeemable in five years' time shown in the statement of financial position?",
      options: ["Non-current liabilities", "Share capital", "Current liabilities", "Other components of equity"],
      answer: 0,
      wrong: { 1: "They are a liability, so they are not part of share capital in equity.", 2: "They are not due within twelve months.", 3: "Equity holds no part of them, as there is no conversion option." },
      why: "They are a financial liability due in more than a year, so they are a non-current liability.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5b-11", o: "b5b", type: "match", marks: 2, diff: 2,
      stem: "Where is each of these payments by Lorton Co presented?",
      rows: ["Interest on its loan notes", "Dividend on its redeemable preference shares", "Dividend on its ordinary shares", "Dividend on its irredeemable preference shares, paid at the directors' discretion"],
      cols: ["Finance cost in profit or loss", "Statement of changes in equity"],
      answer: [0, 0, 1, 1],
      why: "Payments on liabilities (loan notes and redeemable preference shares) are finance costs. Payments on equity (ordinary and discretionary irredeemable shares) are distributions in changes in equity.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5b-12", o: "b5b", type: "mc", marks: 2, diff: 2,
      stem: "Morcott Co has wrongly shown its redeemable preference shares as equity. What is the effect of correcting this?",
      options: ["Gearing falls and profit before tax rises", "Gearing rises and profit before tax falls", "Gearing rises and profit before tax is unchanged", "Gearing and profit before tax are both unchanged"],
      answer: 1,
      wrong: { 0: "Moving an item from equity to debt raises gearing, and the dividends become a charge.", 2: "The preference dividends become finance costs, so profit before tax falls.", 3: "Both the debt and the finance cost increase." },
      why: "As a liability the shares add to debt, raising gearing, and their dividends become finance costs in profit or loss, lowering profit before tax.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5b-13", o: "b5b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT an equity instrument of the company that issued it?",
      options: ["Ordinary shares", "Irredeemable preference shares whose dividends are at the directors' discretion", "Preference shares the holder may require the company to redeem", "The equity component of a convertible loan note"],
      answer: 2,
      wrong: { 0: "Ordinary shares are a residual interest: equity.", 1: "There is no obligation to pay, so they are equity.", 3: "The conversion option is the equity part of a compound instrument." },
      why: "If the holder can demand redemption, the issuer cannot avoid paying cash, so the shares are a financial liability.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5c-01", o: "b5c", type: "num", marks: 2, diff: 2,
      stem: "Ambrose Co issues 400,000 ordinary shares of $0.50 each at $1.80 per share for cash. Issue costs are $15,000. By how much does share premium increase? Give your answer to the nearest $.",
      answer: { value: 505000, dp: 0, unit: "$" },
      steps: [
        "Proceeds = 400,000 x $1.80 = $720,000.",
        "Share capital = 400,000 x $0.50 = $200,000.",
        "Premium before costs = $720,000 - $200,000 = $520,000.",
        "Issue costs are deducted from share premium: $520,000 - $15,000 = $505,000."
      ],
      why: "Share capital takes the nominal value and share premium the excess. Costs of issuing equity are deducted from equity, here share premium, not charged to profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5c-02", o: "b5c", type: "mc", marks: 2, diff: 1,
      stem: "Cleaver Co issues 100,000 ordinary shares of $1 each at $2.50 per share for cash. What is the journal?",
      options: ["Dr Cash $250,000, Cr Share capital $250,000", "Dr Cash $250,000, Cr Share capital $100,000, Cr Profit or loss $150,000", "Dr Cash $250,000, Cr Share capital $150,000, Cr Share premium $100,000", "Dr Cash $250,000, Cr Share capital $100,000, Cr Share premium $150,000"],
      answer: 3,
      wrong: { 0: "Share capital takes only the nominal value; the excess is share premium.", 1: "Amounts received from owners for shares are equity, never income.", 2: "This swaps the nominal value and the premium." },
      why: "Share capital = 100,000 x $1 = $100,000; share premium = 100,000 x $1.50 = $150,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5c-03", o: "b5c", type: "num", marks: 2, diff: 2,
      stem: "On 1 January 20X1 Digby Co issues $1,000,000 of 5% loan notes at par, with issue costs of $42,124. Interest is paid each 31 December and the notes are redeemable at par after five years. The effective interest rate is 6%. What is the finance cost for 20X1? Give your answer to the nearest $.",
      answer: { value: 57473, dp: 0, unit: "$" },
      steps: [
        "Opening carrying amount = $1,000,000 - $42,124 = $957,876.",
        "Finance cost = $957,876 x 6% = $57,472.56, that is $57,473."
      ],
      why: "A loan at amortised cost is first measured at net proceeds, and the finance cost is the effective rate on the opening carrying amount, not the 5% coupon.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5c-04", o: "b5c", type: "mc", marks: 2, diff: 2,
      stem: "On 1 January 20X2 Elstow Co issues loan notes with a nominal value of $500,000 for net proceeds of $465,349. They carry a 4% coupon paid each 31 December and are redeemed at par after four years. The effective interest rate is 6%. What is the carrying amount of the loan notes at 31 December 20X2?",
      options: ["$473,270", "$493,270", "$465,349", "$475,349"],
      answer: 0,
      wrong: { 1: "This adds the finance cost but does not deduct the $20,000 coupon paid.", 2: "This charges interest at the coupon rate, so the balance does not move towards $500,000.", 3: "This charges 6% on the nominal $500,000 instead of on the $465,349 carrying amount." },
      why: "Finance cost = $465,349 x 6% = $27,921; coupon paid = $500,000 x 4% = $20,000. Closing = $465,349 + $27,921 - $20,000 = $473,270.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5c-05", o: "b5c", type: "mc", marks: 2, diff: 1,
      stem: "At what amount is a financial liability carried at amortised cost first measured?",
      options: ["Its nominal value", "Its redemption amount", "Fair value less transaction costs", "Fair value plus transaction costs"],
      answer: 2,
      wrong: { 0: "The nominal value ignores any discount and issue costs.", 1: "The redemption amount is what the liability grows to, not where it starts.", 3: "Transaction costs reduce the net amount the issuer receives, so they are deducted for a liability." },
      why: "IFRS 9 first measures such a liability at fair value less directly attributable transaction costs: in practice the net proceeds.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5c-06", o: "b5c", type: "num", marks: 2, diff: 3,
      stem: "On 1 January 20X3 Felling Co issues 200,000 $1 preference shares at par, with issue costs of $5,920. They pay a 5% dividend each 31 December and must be redeemed at $1.05 per share after four years. The effective interest rate is 7%. What finance cost is charged in profit or loss for 20X3? Give your answer to the nearest $.",
      answer: { value: 13586, dp: 0, unit: "$" },
      steps: [
        "The shares must be redeemed for cash, so they are a liability at amortised cost.",
        "Opening carrying amount = $200,000 - $5,920 = $194,080.",
        "Finance cost = $194,080 x 7% = $13,585.60, that is $13,586 (the dividend paid is $10,000)."
      ],
      why: "Redeemable preference shares are treated as a loan: the effective rate on net proceeds spreads the dividends, the issue costs and the premium on redemption over the term.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5c-07", o: "b5c", type: "mc", marks: 2, diff: 1,
      stem: "How are the costs of issuing new ordinary shares treated?",
      options: ["As an expense in profit or loss", "Added to the cost of the company's assets", "Deducted from equity, usually from share premium", "Spread evenly over five years in profit or loss as an expense"],
      answer: 2,
      wrong: { 0: "They are a cost of an equity transaction, not of earning profit.", 1: "They create no asset.", 3: "Equity instruments have no term over which to spread costs." },
      why: "Costs of an equity transaction are deducted from equity, usually from the share premium the issue created.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5c-08", o: "b5c", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about loans at amortised cost true or false?",
      rows: ["The finance cost each year is the effective rate times the opening carrying amount", "Issue costs of a loan are expensed when the loan is raised", "The carrying amount at maturity equals the amount to be repaid", "The finance cost each year equals the coupon paid"],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Issue costs are deducted from the liability and spread through the effective rate, so the finance cost differs from the coupon and the balance builds to the redemption amount by maturity.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5c-09", o: "b5c", type: "num", marks: 2, diff: 2,
      stem: "On 1 January 20X4 Garside Co receives $640,000 for a zero-coupon loan. It will repay $740,880 on 31 December 20X6, and the effective interest rate is 5%. What is the finance cost for 20X5? Give your answer to the nearest $.",
      answer: { value: 33600, dp: 0, unit: "$" },
      steps: [
        "20X4: finance cost = $640,000 x 5% = $32,000; nothing is paid; closing = $672,000.",
        "20X5: finance cost = $672,000 x 5% = $33,600."
      ],
      why: "With no coupon, the whole finance cost is added to the liability, which grows each year at the effective rate towards the $740,880 repayment.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5c-10", o: "b5c", type: "mc", marks: 2, diff: 2,
      stem: "Hexham Co raises an $800,000 loan at par with issue costs of $20,000. It pays a 6% coupon each year and repays $800,000 after four years. What is the total finance cost charged in profit or loss over the life of the loan?",
      options: ["$192,000", "$212,000", "$172,000", "$232,000"],
      answer: 1,
      wrong: { 0: "This counts only the coupons; the issue costs are also spread through the effective rate.", 2: "This deducts the issue costs instead of adding them.", 3: "This adds the issue costs twice." },
      why: "Total finance cost = all payments less net proceeds = (4 x $48,000 + $800,000) - $780,000 = $212,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5c-11", o: "b5c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about a loan at amortised cost. 1. The finance cost is the effective rate applied to the opening carrying amount. 2. The finance cost is the cash interest paid in the year. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 confuses the coupon paid with the finance cost.", 2: "They differ whenever there are issue costs, a discount or a premium.", 3: "Statement 1 is how IFRS 9 measures the finance cost." },
      why: "The effective rate on the opening balance gives the finance cost; the cash paid reduces the liability.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5c-12", o: "b5c", type: "num", marks: 2, diff: 3,
      stem: "On 1 January 20X4 Ingleby Co issues $3,000,000 of 6% loan notes at par, with issue costs of $101,616. Interest is paid each 31 December and the notes are redeemable at par after four years. The effective interest rate is 7%. What is the carrying amount of the loan notes at 31 December 20X4? Give your answer to the nearest $.",
      answer: { value: 2921271, dp: 0, unit: "$" },
      steps: [
        "Opening = $3,000,000 - $101,616 = $2,898,384.",
        "Finance cost = $2,898,384 x 7% = $202,886.88.",
        "Coupon paid = $3,000,000 x 6% = $180,000.",
        "Closing = $2,898,384 + $202,886.88 - $180,000 = $2,921,270.88, that is $2,921,271."
      ],
      why: "Amortised cost: opening balance, plus the finance cost at the effective rate, less the cash paid.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5c-13", o: "b5c", type: "mc", marks: 2, diff: 2,
      stem: "Jessop Co issues 500,000 $1 preference shares at par with no issue costs. They pay a 4% dividend each year and must be redeemed at $1.10 per share after four years. What is the total finance cost over the four years?",
      options: ["$80,000", "$50,000", "$130,000", "$88,000"],
      answer: 2,
      wrong: { 0: "This counts only the dividends and leaves out the $50,000 premium on redemption.", 1: "This counts only the premium on redemption.", 3: "This takes 4% of the redemption amount of $550,000 over four years and leaves out the premium." },
      why: "Total finance cost = dividends (4 x $20,000 = $80,000) + premium on redemption ($550,000 - $500,000 = $50,000) = $130,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5c-14", o: "b5c", type: "mc", marks: 2, diff: 2,
      stem: "Kendal Co has 2,000,000 $1 ordinary shares. It makes a 1 for 4 rights issue at $1.50 per share, which is fully taken up. By how much does share premium increase?",
      options: ["$750,000", "$500,000", "$1,000,000", "$250,000"],
      answer: 3,
      wrong: { 0: "This is the whole cash received, including the nominal value.", 1: "This is the nominal value of the new shares, which goes to share capital.", 2: "This applies the $0.50 premium to all 2,000,000 existing shares instead of the 500,000 new ones." },
      why: "New shares = 2,000,000 / 4 = 500,000. Premium = 500,000 x ($1.50 - $1.00) = $250,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5c-15", o: "b5c", type: "mr", marks: 2, diff: 2,
      stem: "Lomax Co raises a bank loan. Which TWO of the following are transaction costs deducted from the loan when it is first recognised?",
      options: ["The bank's arrangement fee", "Interest for the first year", "Legal fees for drawing up the loan agreement", "The cost of the finance team's time in a normal month", "The coupon paid at the year end"],
      answer: [0, 2],
      wrong: { 1: "Interest is a finance cost over the life of the loan, not a cost of raising it.", 3: "General running costs are not directly due to this loan.", 4: "The coupon is a payment on the loan, part of the amortised cost table." },
      why: "Transaction costs are the extra costs directly due to raising the loan, such as arrangement and legal fees; they reduce the initial carrying amount.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5d-01", o: "b5d", type: "mc", marks: 2, diff: 1,
      stem: "How is the equity component of a convertible loan note measured when it is issued?",
      options: ["At the nominal value of all the shares the notes may later convert into", "As the proceeds less the present value of the liability's cash flows", "At the present value of the coupons only", "It is not measured until conversion"],
      answer: 1,
      wrong: { 0: "The shares may never be issued; the option is valued as a residual.", 2: "The coupons are part of the liability component.", 3: "IAS 32 splits the instrument at issue." },
      why: "The liability is measured first, as the present value of its cash flows at the rate for similar non-convertible debt; equity is the residual.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5d-02", o: "b5d", type: "num", marks: 2, diff: 2,
      stem: "On 1 January 20X2 Morland Co issues $2,000,000 of 5% convertible loan notes at par. Interest is paid each 31 December, and the notes are redeemable at par on 31 December 20X4 or convertible into shares. Similar debt without the conversion right pays 8%. What is the liability component at issue? Give your answer to the nearest $.",
      table: { caption: "Discount factors at 8%", head: ["Year", "Factor"], rows: [["1", "0.926"], ["2", "0.857"], ["3", "0.794"]] },
      answer: { value: 1845700, dp: 0, unit: "$" },
      steps: [
        "Interest each year = $2,000,000 x 5% = $100,000.",
        "PV of interest = $100,000 x (0.926 + 0.857 + 0.794) = $100,000 x 2.577 = $257,700.",
        "PV of repayment = $2,000,000 x 0.794 = $1,588,000.",
        "Liability component = $257,700 + $1,588,000 = $1,845,700."
      ],
      why: "The liability is the present value of all its cash flows, interest and repayment, at the market rate for debt without the conversion right.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5d-03", o: "b5d", type: "mc", marks: 2, diff: 2,
      stem: "Nayland Co issues $4,000,000 of 6% convertible loan notes at par, redeemable at par after four years. Similar non-convertible debt pays 9%; the discount factors at 9% for years 1 to 4 are 0.917, 0.842, 0.772 and 0.708. What is the equity component?",
      options: ["$1,168,000", "$390,640", "$3,609,360", "Nil, as the notes are wholly debt"],
      answer: 1,
      wrong: { 0: "This discounts only the repayment and leaves out the interest payments.", 2: "This is the liability component, not the equity component.", 3: "The conversion option is equity and must be split out." },
      why: "Liability = $240,000 x 3.239 + $4,000,000 x 0.708 = $777,360 + $2,832,000 = $3,609,360. Equity = $4,000,000 - $3,609,360 = $390,640.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5d-04", o: "b5d", type: "num", marks: 2, diff: 2,
      stem: "On 1 January 20X1 Ockley Co issued 3% convertible loan notes with a nominal value of $4,000,000 at par, with interest paid each 31 December and redemption at par on 31 December 20X4. The liability component was measured at $3,458,046, using the 7% rate for similar non-convertible debt. What is the finance cost for 20X1? Give your answer to the nearest $.",
      answer: { value: 242063, dp: 0, unit: "$" },
      steps: [
        "Finance cost = opening liability x market rate = $3,458,046 x 7% = $242,063.22, that is $242,063.",
        "The coupon paid is only $4,000,000 x 3% = $120,000; the difference adds to the liability."
      ],
      why: "The liability component is at amortised cost, with the finance cost at the market rate used to measure it, not the coupon.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5d-05", o: "b5d", type: "mc", marks: 2, diff: 2,
      stem: "Pagham Co's convertible loan notes have a nominal value of $2,000,000 and a 5% coupon paid each year end. At issue on 1 January the liability component was $1,850,000, at an effective rate of 8%. What is the liability at the end of the first year?",
      options: ["$1,948,000", "$1,850,000", "$1,898,000", "$1,910,000"],
      answer: 2,
      wrong: { 0: "This adds the finance cost but does not deduct the $100,000 coupon paid.", 1: "This leaves the liability at its starting amount, as if interest were charged only at the coupon rate.", 3: "This charges 8% on the nominal $2,000,000 instead of on the liability of $1,850,000." },
      why: "Finance cost = $1,850,000 x 8% = $148,000; coupon paid $100,000. Closing liability = $1,850,000 + $148,000 - $100,000 = $1,898,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5d-06", o: "b5d", type: "mc", marks: 2, diff: 1,
      stem: "What happens to the equity component of a convertible loan note after it is first recognised?",
      options: ["It is remeasured to fair value each year", "It is amortised to profit or loss over the term", "It stays in equity at its original amount", "It is added to the liability each year"],
      answer: 2,
      wrong: { 0: "Equity instruments of the issuer are not remeasured.", 1: "The equity component is not an expense; the finance cost is charged on the liability.", 3: "The liability grows by the finance cost less the coupon, not by the equity component." },
      why: "Once measured at issue, the equity component is not remeasured; on conversion it moves within equity.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5d-07", o: "b5d", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about convertible loan notes true or false?",
      rows: ["The liability component is discounted at the coupon rate", "The finance cost in profit or loss is higher than the coupon paid", "On conversion, a gain or loss is recognised in profit or loss", "The equity component is the proceeds less the liability component"],
      cols: ["True", "False"],
      answer: [1, 0, 1, 0],
      why: "The liability is discounted at the rate for non-convertible debt, which is higher than the coupon, so the finance cost exceeds the cash paid. Conversion is a move within equity, with no gain or loss. Equity is the residual.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5d-08", o: "b5d", type: "num", marks: 2, diff: 2,
      stem: "Quorn Co issues $1,200,000 of 3% convertible loan notes at par, redeemable at par after two years. Interest is paid each year end. Similar non-convertible debt pays 6%; the discount factors at 6% are 0.943 for year 1 and 0.890 for year 2. What is the equity component? Give your answer to the nearest $.",
      answer: { value: 66012, dp: 0, unit: "$" },
      steps: [
        "Interest each year = $1,200,000 x 3% = $36,000.",
        "PV of interest = $36,000 x (0.943 + 0.890) = $36,000 x 1.833 = $65,988.",
        "PV of repayment = $1,200,000 x 0.890 = $1,068,000.",
        "Liability = $65,988 + $1,068,000 = $1,133,988.",
        "Equity = $1,200,000 - $1,133,988 = $66,012."
      ],
      why: "The equity component is the residual after measuring the liability at the present value of its cash flows at the rate for non-convertible debt.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5d-09", o: "b5d", type: "mc", marks: 2, diff: 1,
      stem: "Which rate is used to discount the cash flows of a convertible loan note to find its liability component?",
      options: ["The coupon rate on the convertible", "The issuer's expected dividend yield", "The rate on similar debt with no conversion right", "The central bank's base rate on the date of issue"],
      answer: 2,
      wrong: { 0: "The coupon is low because of the conversion right; using it would leave no equity part.", 1: "Dividends relate to equity, not to the cost of the debt.", 3: "The base rate ignores the issuer's own credit risk." },
      why: "The liability is valued as if it were plain debt, so the market rate for similar debt without the conversion option is used.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5d-10", o: "b5d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about a convertible loan note in the issuer's statements are correct?",
      options: ["The coupon paid is the finance cost in profit or loss", "The liability grows each year towards the redemption amount", "The equity component is shown within equity", "The whole proceeds are shown as a liability", "The equity component is recycled to profit or loss on redemption"],
      answer: [1, 2],
      wrong: { 0: "The finance cost is the market rate on the liability, higher than the coupon.", 3: "IAS 32 requires the proceeds to be split between liability and equity.", 4: "Equity components are never recycled to profit or loss." },
      why: "With a finance cost above the coupon, the liability builds up to the amount repayable. The conversion option is presented in equity.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5d-11", o: "b5d", type: "num", marks: 2, diff: 3,
      stem: "On 1 January 20X5 Rawdon Co issues $3,000,000 of 5% convertible loan notes at par, redeemable at par after three years, with interest paid each 31 December. The liability component at issue is $2,768,061, at an effective rate of 8%. What is the finance cost for 20X6? Give your answer to the nearest $.",
      answer: { value: 227160, dp: 0, unit: "$" },
      steps: [
        "20X5 finance cost = $2,768,061 x 8% = $221,445 (to the nearest $).",
        "Closing 20X5 = $2,768,061 + $221,445 - $150,000 = $2,839,506.",
        "20X6 finance cost = $2,839,506 x 8% = $227,160.48, that is $227,160."
      ],
      why: "Each year's finance cost is the effective rate on the opening liability, which has grown by the excess of last year's finance cost over the coupon.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5d-12", o: "b5d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about convertible loan notes. 1. The finance cost in profit or loss equals the coupon paid. 2. The equity component is presented within equity. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: the finance cost is at the market rate, above the coupon.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: the conversion option is equity." },
      why: "The liability bears interest at the rate for non-convertible debt, higher than the coupon, and the option is shown in equity.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5d-13", o: "b5d", type: "mc", marks: 2, diff: 2,
      stem: "At maturity, the holders of Selby Co's convertible loan notes choose to convert them into ordinary shares. How does Selby account for the conversion?",
      options: ["Both parts move to share capital and premium; no gain or loss", "The liability is paid in cash and the shares are issued at market value", "A gain equal to the equity component is recognised in profit or loss", "The equity component is cancelled and the liability is moved to share capital"],
      answer: 0,
      wrong: { 1: "No cash is paid on conversion; the shares replace the debt.", 2: "Conversion is an exchange with owners, with no gain or loss.", 3: "The equity component also becomes part of the new shares' capital and premium." },
      why: "On conversion the carrying amount of the liability, together with the equity component, becomes the consideration for the shares: share capital at nominal value and the rest share premium.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5d-14", o: "b5d", type: "num", marks: 2, diff: 2,
      stem: "Tadley Co issues $6,000,000 of 4% convertible loan notes at par, redeemable at par after three years. The liability component at issue is $5,681,520. If the notes are redeemed for cash, what is the total finance cost charged in profit or loss over the three years? Give your answer to the nearest $.",
      answer: { value: 1038480, dp: 0, unit: "$" },
      steps: [
        "Total cash paid = 3 x ($6,000,000 x 4% = $240,000) + $6,000,000 = $6,720,000.",
        "Total finance cost = $6,720,000 - $5,681,520 = $1,038,480."
      ],
      why: "Over its life the liability builds from its amount at issue to the cash paid out, so the finance costs total all payments less the liability component at issue.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5e-01", o: "b5e", type: "mc", marks: 2, diff: 1,
      stem: "Under IFRS 9, how are financial assets measured if they do not qualify for any other category and no election is made?",
      options: ["At fair value through profit or loss", "At amortised cost", "At fair value through other comprehensive income", "At cost less impairment"],
      answer: 0,
      wrong: { 1: "Amortised cost needs a hold-to-collect business model and plain principal and interest cash flows.", 2: "FVOCI needs those cash flows and a collect-and-sell model, or an election for shares.", 3: "IFRS 9 has no cost category for financial assets." },
      why: "FVTPL is the residual category: any asset not at amortised cost or FVOCI is measured at fair value with changes in profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5e-02", o: "b5e", type: "match", marks: 2, diff: 2,
      stem: "Allerton Co holds four financial assets. How should each be measured?",
      rows: ["A bond held to collect its interest and principal until maturity", "Shares bought to sell within weeks for a profit", "Shares held long term, with the irrevocable OCI election made on purchase", "A bond held both to collect its cash flows and to sell when prices suit"],
      cols: ["Amortised cost", "FVOCI", "FVTPL"],
      answer: [0, 2, 1, 1],
      why: "Hold-to-collect debt with plain cash flows is at amortised cost. Trading shares are FVTPL. Long-term shares may be elected into FVOCI. Debt held to collect and sell is FVOCI.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5e-03", o: "b5e", type: "num", marks: 2, diff: 2,
      stem: "On 1 October Bexwell Co buys 15,000 shares in a listed company at $4.20 each, to sell in the short term, paying a broker's fee of $500. At its year end, 31 December, the shares trade at $4.55. What is the net amount credited to profit or loss for the year from this investment? Give your answer to the nearest $.",
      answer: { value: 4750, dp: 0, unit: "$" },
      steps: [
        "Held for trading, so FVTPL: first recognised at fair value, 15,000 x $4.20 = $63,000.",
        "The broker's fee of $500 is an expense.",
        "Year-end value = 15,000 x $4.55 = $68,250: a gain of $5,250.",
        "Net credit to profit or loss = $5,250 - $500 = $4,750."
      ],
      why: "For FVTPL assets transaction costs are expensed and every change in fair value goes to profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5e-04", o: "b5e", type: "num", marks: 2, diff: 2,
      stem: "Cardow Co buys 50,000 shares in Delby Co for $2.40 each, plus transaction costs of $1,800, as a long-term holding. It makes the irrevocable election to measure them at fair value through OCI. At the year end the shares trade at $2.70. What gain is recognised in other comprehensive income? Give your answer to the nearest $.",
      answer: { value: 13200, dp: 0, unit: "$" },
      steps: [
        "First recognised at fair value plus transaction costs = 50,000 x $2.40 + $1,800 = $121,800.",
        "Year-end fair value = 50,000 x $2.70 = $135,000.",
        "Gain in OCI = $135,000 - $121,800 = $13,200."
      ],
      why: "For assets at FVOCI transaction costs are added to the initial amount, and fair value changes go to other comprehensive income.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5e-05", o: "b5e", type: "mc", marks: 2, diff: 2,
      stem: "Edgton Co sells shares that it had elected to measure at fair value through OCI. What happens to the gains built up in OCI?",
      options: ["They are reclassified to profit or loss on the sale", "They stay in equity and may be transferred to retained earnings", "They are reversed against the cost of the shares", "They are released to profit or loss evenly over the next five years"],
      answer: 1,
      wrong: { 0: "For elected equity investments, IFRS 9 forbids reclassifying to profit or loss.", 2: "The shares have been sold; there is nothing left to set the gains against.", 3: "No release to profit or loss is allowed at any time." },
      why: "Gains and losses on shares elected into FVOCI are never recycled; the cumulative amount may be moved within equity to retained earnings.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5e-06", o: "b5e", type: "mc", marks: 2, diff: 2,
      stem: "On 1 January Fawley Co buys a bond with a nominal value of $50,000 for $47,327, including transaction costs. It carries a 4% coupon, paid each 31 December, and is redeemable at par in three years. Fawley holds it to collect its cash flows, and the effective interest rate is 6%. What interest income is recognised in the first year?",
      options: ["$2,840", "$2,000", "$3,000", "$2,891"],
      answer: 0,
      wrong: { 1: "This is only the coupon received; the discount is also earned through the effective rate.", 2: "This takes 6% of the nominal value instead of the carrying amount.", 3: "This spreads the discount of $2,673 evenly over three years instead of using the effective rate." },
      why: "At amortised cost, interest income = carrying amount x effective rate = $47,327 x 6% = $2,839.62, about $2,840.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5e-07", o: "b5e", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following must be true for a financial asset to be measured at amortised cost?",
      options: ["Held to collect cash flows that are solely principal and interest", "It is quoted on a stock exchange and the entity plans to hold it for a year", "It is an equity investment held for the long term", "It was bought at a discount to its nominal value"],
      answer: 0,
      wrong: { 1: "Being quoted and held for a year is not a test in IFRS 9.", 2: "Equity investments have no principal and interest cash flows, so they cannot be at amortised cost.", 3: "The price paid does not decide the category." },
      why: "IFRS 9 requires both a business model of holding the asset to collect its cash flows and cash flows that are solely payments of principal and interest.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5e-08", o: "b5e", type: "num", marks: 2, diff: 3,
      stem: "On 1 January 20X6 Gresley Co buys a bond with a nominal value of $200,000 for $189,107, including costs. It pays a 3% coupon each 31 December and is redeemable at par in three years. Gresley holds it to collect its cash flows; the effective interest rate is 5%. What is the carrying amount of the bond at 31 December 20X6? Give your answer to the nearest $.",
      answer: { value: 192562, dp: 0, unit: "$" },
      steps: [
        "Interest income = $189,107 x 5% = $9,455.35.",
        "Coupon received = $200,000 x 3% = $6,000.",
        "Closing = $189,107 + $9,455.35 - $6,000 = $192,562.35, that is $192,562."
      ],
      why: "At amortised cost the asset grows by interest at the effective rate and falls by the cash received, moving towards the $200,000 to be repaid.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5e-09", o: "b5e", type: "mc", marks: 2, diff: 1,
      stem: "How are the transaction costs of buying shares measured at fair value through profit or loss treated?",
      options: ["Added to the cost of the shares", "Recognised in other comprehensive income", "Deducted from share premium", "Expensed in profit or loss"],
      answer: 3,
      wrong: { 0: "Costs are added only for assets at amortised cost or FVOCI.", 1: "OCI does not hold transaction costs.", 2: "Share premium arises when a company issues its own shares, not when it buys others' shares." },
      why: "An FVTPL asset is first recognised at fair value; its transaction costs are an expense at once.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5e-10", o: "b5e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about measuring financial assets under IFRS 9 are correct?",
      options: ["Dividends on shares elected into FVOCI are recognised in profit or loss", "Shares held for trading may be elected into FVOCI", "Debt held to collect and to sell is measured at FVOCI if its cash flows are solely principal and interest", "Gains on shares at FVTPL are recognised in OCI", "The FVOCI election for shares can be reversed in any later year"],
      answer: [0, 2],
      wrong: { 1: "The election is only for equity investments not held for trading.", 3: "All gains and losses on FVTPL assets go to profit or loss.", 4: "The election is irrevocable once made on first recognition." },
      why: "Dividends are income in profit or loss even when value changes go to OCI, and a collect-and-sell model for plain debt gives FVOCI.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5e-11", o: "b5e", type: "mc", marks: 2, diff: 2,
      stem: "Halston Co receives a dividend of $4,500 on shares it has elected to measure at fair value through OCI. Where is the dividend recognised?",
      options: ["In other comprehensive income", "In profit or loss", "As a reduction in the cost of the shares", "Directly in retained earnings"],
      answer: 1,
      wrong: { 0: "Only changes in fair value go to OCI under the election.", 2: "A normal dividend is a return on the investment, not a recovery of its cost.", 3: "Income is recognised in profit or loss before reaching retained earnings." },
      why: "Under the FVOCI election, dividends that are a return on the investment are still recognised in profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5e-12", o: "b5e", type: "num", marks: 2, diff: 2,
      stem: "On 1 January Ixworth Co buys a bond at its nominal value of $100,000. It pays a 5% coupon each 31 December, which is also its effective rate. Ixworth holds it both to collect its cash flows and to sell, so it is measured at fair value through OCI. At 31 December, after the coupon is received, the bond's fair value is $97,600. What loss is recognised in other comprehensive income? Give your answer to the nearest $.",
      answer: { value: 2400, dp: 0, unit: "$" },
      steps: [
        "Interest income = $100,000 x 5% = $5,000, in profit or loss; the coupon received is also $5,000.",
        "Amortised cost at 31 December = $100,000 + $5,000 - $5,000 = $100,000.",
        "Loss in OCI = $100,000 - $97,600 = $2,400."
      ],
      why: "Debt at FVOCI earns interest at the effective rate in profit or loss; the difference between amortised cost and fair value goes to OCI.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5e-13", o: "b5e", type: "mc", marks: 2, diff: 2,
      stem: "Jolliffe Co buys shares to sell within a few weeks for a quick profit. Its directors would like the fair value changes to go to OCI. What does IFRS 9 allow?",
      options: ["The OCI election, if made on the day of purchase", "Amortised cost, as the holding is short", "Measurement at cost until the shares are sold", "Only fair value through profit or loss"],
      answer: 3,
      wrong: { 0: "The election is only for equity investments not held for trading.", 1: "Shares have no principal and interest cash flows, so amortised cost is not available.", 2: "IFRS 9 has no cost category for shares." },
      why: "Shares held for trading must be measured at fair value through profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5e-14", o: "b5e", type: "match", marks: 2, diff: 2,
      stem: "Where is each of these items recognised?",
      rows: ["A fall in the fair value of shares held for trading", "A rise in the fair value of shares under the FVOCI election", "Interest at the effective rate on a bond at amortised cost", "Transaction costs of buying shares held for trading"],
      cols: ["Profit or loss", "Other comprehensive income"],
      answer: [0, 1, 0, 0],
      why: "Trading shares are FVTPL, so both value changes and buying costs go to profit or loss. Elected shares take value changes to OCI. Interest income is in profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5e-15", o: "b5e", type: "mc", marks: 2, diff: 2,
      stem: "Kenward Co bought 10,000 shares for trading at $4.00 each. At its last year end they were measured at $4.50 each. This year it sells them for $4.80 each. What gain on these shares is recognised in profit or loss this year?",
      options: ["$8,000", "$5,000", "$3,000", "Nil"],
      answer: 2,
      wrong: { 0: "This measures from the original cost, but $5,000 of gain was already recognised last year.", 1: "This is last year's gain, not this year's.", 3: "The rise since the last year end is a gain in profit or loss this year." },
      why: "FVTPL gains are recognised as they arise: this year's gain is 10,000 x ($4.80 - $4.50) = $3,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5f-01", o: "b5f", type: "mc", marks: 2, diff: 1,
      stem: "What decides whether factored receivables are removed from the seller's statement of financial position?",
      options: ["Whether customers are told to pay the factor directly", "Whether the risks and rewards have passed to the factor", "Whether the factor pays at least 80% of the debts in cash", "Whether the contract is legally described as a sale"],
      answer: 1,
      wrong: { 0: "Who collects the cash does not decide who bears the risks.", 2: "The size of the advance does not decide who bears the bad debts.", 3: "Legal form does not override the substance of the deal." },
      why: "Receivables are derecognised only when substantially all the risks and rewards, mainly the credit risk, pass to the factor.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5f-02", o: "b5f", type: "match", marks: 2, diff: 2,
      stem: "Should the receivables be removed from the seller's statements in each of these factoring deals?",
      rows: ["The factor pays 90% and bears all bad debts", "The factor can return any debt unpaid after 120 days", "The seller must refund the factor for every bad debt", "The factor buys outright for a fixed price with no claim back"],
      cols: ["Yes", "No"],
      answer: [0, 1, 1, 0],
      why: "Where the factor bears the credit risk the receivables are sold and removed. Where the seller must take back unpaid debts or refund bad debts, it keeps the risk and the receivables stay.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5f-03", o: "b5f", type: "mc", marks: 2, diff: 2,
      stem: "Larwood Co sells receivables of $200,000 to a factor without recourse for $188,000 in cash. What is the journal?",
      options: ["Dr Cash $188,000, Cr Loan $188,000", "Dr Cash $188,000, Dr Expense $12,000, Cr Receivables $200,000", "Dr Cash $188,000, Cr Receivables $188,000", "Dr Cash $188,000, Cr Revenue $188,000"],
      answer: 1,
      wrong: { 0: "Without recourse the risks have passed, so this is a sale, not a loan.", 2: "This leaves $12,000 of receivables that Larwood no longer owns.", 3: "Revenue was recognised when the goods were sold; selling the debt is not a second sale." },
      why: "The receivables are derecognised in full; the $12,000 Larwood gives up is an expense.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5f-04", o: "b5f", type: "mc", marks: 2, diff: 2,
      stem: "Moxley Co factors receivables of $150,000. The factor advances 80% at once and can recover from Moxley any debt not paid within 90 days. What is the journal for the advance?",
      options: ["Dr Cash $120,000, Cr Receivables $120,000", "Dr Cash $120,000, Dr Expense $30,000, Cr Receivables $150,000", "Dr Cash $120,000, Cr Revenue $120,000", "Dr Cash $120,000, Cr Loan from factor $120,000"],
      answer: 3,
      wrong: { 0: "With recourse Moxley keeps the risks, so the receivables are not reduced.", 1: "This treats the deal as a sale; Moxley still bears the bad debts.", 2: "The advance is borrowing, not income." },
      why: "Moxley keeps the credit risk, so the receivables stay and the cash advanced is a financial liability.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5f-05", o: "b5f", type: "num", marks: 2, diff: 2,
      stem: "On 30 June Norbury Co factors $150,000 of receivables with recourse. The factor advances 85% of their value at once. Ignoring the factor's charges, what liability to the factor does Norbury show at 30 June? Give your answer to the nearest $.",
      answer: { value: 127500, dp: 0, unit: "$" },
      steps: [
        "With recourse, Norbury keeps the receivables and treats the advance as a loan.",
        "Liability = 85% x $150,000 = $127,500."
      ],
      why: "Because Norbury still bears the credit risk, the cash received is borrowing, shown as a financial liability.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5f-06", o: "b5f", type: "mc", marks: 2, diff: 2,
      stem: "Ottery Co's contract is legally a sale of its receivables, but Ottery must repay the factor for any customer that does not pay. Which principle decides how Ottery accounts for it?",
      options: ["Prudence", "The going concern basis", "Substance over form", "Materiality"],
      answer: 2,
      wrong: { 0: "Prudence is about caution in estimates, not about who bears the risks of a contract.", 1: "Going concern is about whether the business will continue.", 3: "Materiality is about the size of an item, not its nature." },
      why: "In substance Ottery has borrowed against its receivables, as it keeps the risk of bad debts, so it shows a loan rather than a sale.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5f-07", o: "b5f", type: "num", marks: 2, diff: 1,
      stem: "Pilton Co sells receivables of $320,000 to a factor without recourse for 94% of their value. What expense does Pilton recognise? Give your answer to the nearest $.",
      answer: { value: 19200, dp: 0, unit: "$" },
      steps: [
        "Cash received = 94% x $320,000 = $300,800.",
        "Expense = $320,000 - $300,800 = $19,200."
      ],
      why: "Without recourse the receivables are derecognised; the difference between their carrying amount and the cash received is an expense.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5f-08", o: "b5f", type: "mc", marks: 2, diff: 1,
      stem: "Consider these statements. 1. Receivables factored without recourse are removed from the seller's statement of financial position. 2. Cash received from factoring with recourse is recognised as revenue. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: the cash is a loan, not revenue.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: the risks have passed." },
      why: "Without recourse the risks pass and the receivables are derecognised; with recourse the cash is borrowing.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5f-09", o: "b5f", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO terms in a factoring contract show that the seller has kept the risks of the receivables?",
      options: ["The factor can return any debt unpaid after 90 days", "The factor bears all losses from bad debts", "The seller pays the factor interest on the advance until customers pay", "The factor's fee is fixed when the debts are sold", "Customers are told to pay the factor directly"],
      answer: [0, 2],
      wrong: { 1: "If the factor bears the bad debts, credit risk has passed to it.", 3: "A fixed fee leaves the factor bearing the timing and credit risks.", 4: "Who collects does not decide who bears the risk." },
      why: "A right to return unpaid debts leaves credit risk with the seller, and paying interest until customers pay leaves it with the slow-payment risk.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5f-10", o: "b5f", type: "mc", marks: 2, diff: 2,
      stem: "Quinton Co factors receivables with recourse but wrongly treats them as sold. What is the effect of correcting this?",
      options: ["Receivables and liabilities both rise, and gearing rises", "Receivables fall and gearing falls", "Revenue rises and liabilities fall", "Nothing changes, as cash is the same"],
      answer: 0,
      wrong: { 1: "Correcting puts the receivables back, so they rise.", 2: "Factoring does not change revenue, and a loan is added.", 3: "Cash is the same, but the receivables and the loan both return to the statements." },
      why: "The receivables are reinstated and the cash received becomes a loan from the factor, adding to debt and so to gearing.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5f-11", o: "b5f", type: "num", marks: 2, diff: 2,
      stem: "Rendell Co factors receivables with recourse and receives an advance of $120,000. The factor charges interest of 1% a month on the advance until customers pay, which takes three months. What finance cost does Rendell recognise? Give your answer to the nearest $.",
      answer: { value: 3600, dp: 0, unit: "$" },
      steps: [
        "Interest = $120,000 x 1% x 3 months = $3,600.",
        "With recourse the advance is a loan, so the interest is a finance cost."
      ],
      why: "Under a with-recourse deal the factor's charges for the time the money is outstanding are finance costs on the loan.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5f-12", o: "b5f", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about factoring true or false?",
      rows: ["Factoring with recourse adds a liability to the seller's statement of financial position", "Factoring without recourse is accounted for as a loan", "The legal form of the contract decides the accounting", "Under a with-recourse deal the receivables stay as assets"],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "With recourse the seller keeps the receivables and records the advance as a liability. Without recourse the receivables are sold. Substance, not legal form, decides.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5f-13", o: "b5f", type: "mc", marks: 2, diff: 2,
      stem: "Ashbourne Co transfers receivables of $500,000 to a factor, which pays 90% at once and the rest, less its fee, when customers pay. The factor has no right to recover any losses from Ashbourne. How should Ashbourne treat the receivables?",
      options: ["Keep them and show a loan of $450,000", "Keep them and disclose the deal only", "Remove them and show a loan of $50,000", "Remove them, as the risks have passed"],
      answer: 3,
      wrong: { 0: "The factor bears the bad debts, so this is not a loan.", 1: "The risks have passed, so the receivables cannot stay.", 2: "No liability arises: Ashbourne need repay nothing." },
      why: "With no recourse, credit risk has passed to the factor, so the receivables are derecognised; the amount still to come from the factor is a receivable from the factor.",
      rev: ['solve', 'fact']
    },
    // Added 2026-11-24: cases in the specimen's style, TWO of 4, and a grid whose rows share one answer
    {
      id: "b5a-13", o: "b5a", type: "mr", marks: 2, diff: 2,
      stem: "Norbury Co is preparing its statement of financial position at 31 March 20X7. Its accountant, Sam Okoye, has listed the liabilities and must decide which of them are financial liabilities under IAS 32, that is, contractual obligations to deliver cash or another financial asset. Which TWO of the following items in Norbury's list are financial liabilities?",
      options: [
        "Amounts owed to suppliers for goods bought on credit",
        "Income tax payable to the tax authority for the year",
        "A five-year bank loan taken out in 20X5",
        "Payments received in advance for services to be given next year"
      ],
      answer: [0, 2],
      wrong: { 1: "Tax arises from law, not from a contract, so it is not a financial liability.", 3: "Norbury must deliver services, not cash, so deferred income is not a financial liability." },
      why: "Trade payables and a bank loan are contractual obligations to pay cash. Tax is a statutory obligation and deferred income is settled by giving services, so neither is a financial liability.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5c-16", o: "b5c", type: "num", marks: 2, diff: 2,
      stem: "On 1 January 20X5 Oakley Co issued loan notes with a nominal value of $5,000,000 at par, paying issue costs of $150,000. The notes carry a coupon of 4%, paid on 31 December each year, and are redeemable at a premium on 31 December 20X9. The effective interest rate, taking the issue costs and the premium into account, is 7%. Oakley measures the notes at amortised cost. What is the carrying amount of the loan notes at 31 December 20X5? Give your answer to the nearest $.",
      answer: { value: 4989500, dp: 0, unit: "$" },
      steps: [
        "Initial carrying amount = $5,000,000 - $150,000 = $4,850,000.",
        "Finance cost at 7% = $4,850,000 x 7% = $339,500.",
        "Coupon paid = $5,000,000 x 4% = $200,000.",
        "Carrying amount = $4,850,000 + $339,500 - $200,000 = $4,989,500."
      ],
      why: "A financial liability at amortised cost starts at the net proceeds; each year the effective interest is added as a finance cost and the cash paid is deducted.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5d-15", o: "b5d", type: "mc", marks: 2, diff: 2,
      stem: "On 1 January 20X6 Pryor Co issued $1,000,000 of 4% convertible bonds at par. Interest is paid each 31 December and the bonds are redeemable at par on 31 December 20X8 or convertible into ordinary shares. Similar bonds without the conversion right would pay 9%; discount factors at 9% are 0.917, 0.842 and 0.772 for years 1 to 3. What is the equity component of the bonds on issue?",
      options: ["$873,240", "$228,000", "$101,240", "$126,760"],
      answer: 3,
      wrong: { 0: "This is the liability component, the present value of the cash flows, not the equity left over.", 1: "This discounts only the redemption amount and forgets the interest payments in the liability.", 2: "This is the present value of the interest alone." },
      why: "Liability = $40,000 x (0.917 + 0.842 + 0.772) + $1,000,000 x 0.772 = $101,240 + $772,000 = $873,240. Equity = $1,000,000 - $873,240 = $126,760.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5e-16", o: "b5e", type: "num", marks: 2, diff: 2,
      stem: "On 1 October 20X6 Quarry Co bought 50,000 shares in a listed company at $4.00 each, paying transaction costs of $3,000. It holds them for trading and measures them at fair value through profit or loss. On 31 December 20X6, Quarry's year end, the shares were quoted at $4.30. No dividends were received. By how much do the shares increase Quarry's profit before tax for 20X6? Give your answer to the nearest $.",
      answer: { value: 12000, dp: 0, unit: "$" },
      steps: [
        "Initial measurement at fair value = 50,000 x $4.00 = $200,000; the $3,000 costs are expensed.",
        "Fair value at 31 December = 50,000 x $4.30 = $215,000: gain $15,000.",
        "Net effect on profit = $15,000 - $3,000 = $12,000."
      ],
      why: "For a financial asset at fair value through profit or loss, transaction costs are an expense, not part of its cost, and fair value changes go to profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5e-17", o: "b5e", type: "match", marks: 2, diff: 2,
      stem: "Is each of these financial assets of Tanfield Co measured at amortised cost under IFRS 9?",
      rows: [
        "Equity shares held for trading",
        "Equity shares for which the irrevocable election to use other comprehensive income was made",
        "A bond held in a business model whose aim is both to collect its cash flows and to sell it",
        "A derivative bought to speculate on interest rates"
      ],
      cols: ["Yes", "No"],
      answer: [1, 1, 1, 1],
      why: "None is at amortised cost, which needs a debt instrument held only to collect contractual cash flows of principal and interest. Trading shares and derivatives are at FVTPL; the elected shares and the collect-and-sell bond are at FVOCI.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-b5-01", area: "b", o: ["b5a", "b5b", "b5c"],
      scenario: "Talbridge Co prepares its statements to 31 December 20X7. On 1 January 20X7 it issued 1,000,000 ordinary shares of $0.50 each at $2.20 per share, with issue costs of $30,000. On the same day it issued 500,000 $1 preference shares at par, paying a 6% dividend each year end and redeemable at par in 20Y1. It also issued loan notes with a nominal value of $2,000,000 for net proceeds of $1,946,540. They pay a 5% coupon each 31 December and are redeemable at par on 31 December 20X9; the effective interest rate is 6%. All interest and dividends due in 20X7 were paid on time.",
      items: [
        {
          id: "mtq-b5-01-1", type: "match", marks: 2, diff: 1,
          stem: "How should each of these items in Talbridge's statement of financial position be classified?",
          rows: ["Trade receivables", "Income tax payable", "Rent paid in advance", "Trade payables"],
          cols: ["Financial asset", "Financial liability", "Neither"],
          answer: [0, 2, 2, 1],
          why: "Receivables are a contractual right to cash and payables a contractual obligation to pay it. Income tax is imposed by law, and prepaid rent brings a service, so neither is financial.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b5-01-2", type: "mc", marks: 2, diff: 2,
          stem: "How are the preference shares and their 20X7 dividend presented?",
          options: ["Equity; dividend in the statement of changes in equity", "Non-current liability; dividend as a finance cost", "Equity; dividend as a finance cost", "Non-current liability; dividend in the statement of changes in equity"],
          answer: 1,
          wrong: { 0: "Talbridge must redeem the shares for cash, so they are not equity.", 2: "The shares are a liability, and a dividend on equity would not be a finance cost.", 3: "Payments on a liability are finance costs, not distributions." },
          why: "Redemption for cash in 20Y1 is an obligation Talbridge cannot avoid, so the shares are a financial liability and their dividend of $30,000 is a finance cost.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b5-01-3", type: "num", marks: 2, diff: 2,
          stem: "By how much does Talbridge's share premium increase as a result of the ordinary share issue? Give your answer to the nearest $.",
          answer: { value: 1670000, dp: 0, unit: "$" },
          steps: [
            "Proceeds = 1,000,000 x $2.20 = $2,200,000.",
            "Share capital = 1,000,000 x $0.50 = $500,000.",
            "Premium = $2,200,000 - $500,000 - issue costs $30,000 = $1,670,000."
          ],
          why: "The excess over nominal value is share premium, and the costs of issuing equity are deducted from it.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b5-01-4", type: "num", marks: 2, diff: 2,
          stem: "What is the total finance cost on the loan notes charged in profit or loss over their three-year life? Give your answer to the nearest $.",
          answer: { value: 353460, dp: 0, unit: "$" },
          steps: [
            "Total cash paid = 3 x ($2,000,000 x 5% = $100,000) + $2,000,000 = $2,300,000.",
            "Net proceeds received = $1,946,540.",
            "Total finance cost = $2,300,000 - $1,946,540 = $353,460."
          ],
          why: "Over the life of a loan at amortised cost the finance costs add up to all the payments less the net proceeds; the discount and costs are spread through the effective rate.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b5-01-5", type: "mc", marks: 2, diff: 2,
          stem: "What is the carrying amount of the loan notes at 31 December 20X7?",
          options: ["$2,000,000", "$1,946,540", "$2,063,332", "$1,963,332"],
          answer: 3,
          wrong: { 0: "This is the nominal value; the notes reach it only at redemption.", 1: "This leaves the notes at their net proceeds, ignoring the finance cost and the coupon.", 2: "This adds the finance cost but does not deduct the $100,000 coupon paid." },
          why: "Opening $1,946,540 + finance cost at 6% $116,792 - coupon $100,000 = $1,963,332.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-b5-02", area: "b", o: ["b5d", "b5e", "b5f"],
      scenario: "Quenby Co prepares its statements to 31 December 20X5. On 1 January 20X5 it issued $8,000,000 of 5% convertible loan notes at par. Interest is paid each 31 December, and the notes are redeemable at par on 31 December 20X8 or convertible into ordinary shares. Similar debt without conversion rights pays 8%; discount factors at 8% are 0.926, 0.857, 0.794 and 0.735 for years 1 to 4. On 1 March 20X5 Quenby bought 100,000 shares in Ruston Co at $3.20 each, plus transaction costs of $4,000, as a long-term holding, and made the irrevocable election to measure them at fair value through OCI. Ruston paid a dividend in the year, and its shares trade at $3.65 at the year end. On 31 December 20X5 Quenby passed receivables of $600,000 to a factor, which paid 80% at once; Quenby must refund the factor for any debt not collected within 120 days.",
      items: [
        {
          id: "mtq-b5-02-1", type: "num", marks: 2, diff: 2,
          stem: "What is the equity component of the convertible loan notes at issue? Give your answer to the nearest $.",
          answer: { value: 795200, dp: 0, unit: "$" },
          steps: [
            "Interest each year = $8,000,000 x 5% = $400,000.",
            "PV of interest = $400,000 x (0.926 + 0.857 + 0.794 + 0.735) = $400,000 x 3.312 = $1,324,800.",
            "PV of repayment = $8,000,000 x 0.735 = $5,880,000.",
            "Liability component = $1,324,800 + $5,880,000 = $7,204,800.",
            "Equity component = $8,000,000 - $7,204,800 = $795,200."
          ],
          why: "The liability is the present value of the cash flows at the rate for non-convertible debt; the equity component is the rest of the proceeds.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b5-02-2", type: "mc", marks: 2, diff: 2,
          stem: "What is the carrying amount of the liability component of the convertible loan notes at 31 December 20X5?",
          options: ["$7,781,184", "$7,444,800", "$7,381,184", "$7,165,040"],
          answer: 2,
          wrong: { 0: "This adds the finance cost but does not deduct the $400,000 coupon paid.", 1: "This charges 8% on the nominal $8,000,000 instead of on the liability component.", 3: "This charges interest at the 5% coupon rate instead of the 8% rate for similar non-convertible debt." },
          why: "Liability at issue = $400,000 x 3.312 + $8,000,000 x 0.735 = $7,204,800. Finance cost = $7,204,800 x 8% = $576,384; less the coupon of $400,000, the closing liability is $7,381,184.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b5-02-3", type: "num", marks: 2, diff: 2,
          stem: "What gain on the Ruston Co shares is recognised in other comprehensive income for 20X5? Give your answer to the nearest $.",
          answer: { value: 41000, dp: 0, unit: "$" },
          steps: [
            "First recognised at fair value plus costs = 100,000 x $3.20 + $4,000 = $324,000.",
            "Year-end fair value = 100,000 x $3.65 = $365,000.",
            "Gain in OCI = $365,000 - $324,000 = $41,000."
          ],
          why: "Shares under the FVOCI election are first measured including transaction costs, and later changes in fair value go to OCI.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b5-02-4", type: "match", marks: 2, diff: 2,
          stem: "Where is each of these items recognised in Quenby's statements for 20X5?",
          rows: ["The dividend received from Ruston Co", "The rise in the fair value of the Ruston shares", "The finance cost on the convertible loan notes", "The equity component of the convertible loan notes"],
          cols: ["Profit or loss", "Other comprehensive income", "Directly in equity"],
          answer: [0, 1, 0, 2],
          why: "Dividends are income in profit or loss even under the OCI election; value changes on elected shares go to OCI. Finance costs are in profit or loss. The equity component is credited straight to equity at issue.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b5-02-5", type: "mc", marks: 2, diff: 2,
          stem: "What is the journal for the cash received from the factor on 31 December 20X5?",
          options: ["Dr Cash $480,000, Dr Expense $120,000, Cr Receivables $600,000", "Dr Cash $480,000, Cr Loan from factor $480,000", "Dr Cash $480,000, Cr Receivables $480,000", "Dr Cash $480,000, Cr Revenue $480,000"],
          answer: 1,
          wrong: { 0: "This treats the deal as a sale; Quenby keeps the credit risk.", 2: "The receivables stay in full, as Quenby still bears the bad debts.", 3: "The advance is borrowing, not income." },
          why: "Quenby must refund uncollected debts, so it keeps the risks: the receivables of $600,000 stay and the advance of 80% x $600,000 = $480,000 is a loan.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
