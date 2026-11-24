// ACCA FR part B6: Leases (IFRS 16, the lessee). Original content (see acca/tools/FORMAT.md).
(window.ACCA_FR_DATA = window.ACCA_FR_DATA || {}).b6 = {
  lessons: {
    b6a: {
      cap: "Lessee accounting",
      tldr: "A lessee shows a right-of-use asset and a lease liability at the present value of the payments, then depreciates one and unwinds the other.",
      icon: "layers",
      points: [
        { h: "What is a lease", t: "A contract that gives the right to **control the use** of an **identified asset** (the supplier has no real right to swap it) for a **period**, which may be an amount of use, for consideration." },
        { h: "One model for lessees", t: "Under IFRS 16 a lessee brings almost every lease into the statement of financial position: a **right-of-use asset** and a **lease liability**." },
        { h: "The lease liability", t: "The **present value** of the lease payments not yet paid at the commencement date: fixed payments less incentives receivable, index-linked payments, residual value guarantees expected to be paid, and a purchase option reasonably certain to be used." },
        { h: "The discount rate", t: "The **rate implicit in the lease**; if that cannot be readily determined, the lessee's **incremental borrowing rate**." },
        { h: "The right-of-use asset", t: "The lease liability **plus** payments made at or before commencement, initial direct costs and estimated dismantling costs, **less** lease incentives received." },
        { h: "Unwinding the liability", t: "Each year: opening balance **plus interest** at the discount rate **less payments**. Interest is a finance cost, in the **financing** category of profit or loss. With payments in advance, the payment comes off before interest is charged." },
        { h: "Depreciating the asset", t: "Over the **shorter** of the lease term and the useful life, unless ownership passes or a purchase option is reasonably certain: then over the useful life." },
        { h: "Current and non-current", t: "The liability is split. The **non-current** part is what will still be owed in a year's time; the rest is current." }
      ],
      visual: {
        kind: "flow", title: "From commencement to year end",
        steps: [
          { h: "Present value", t: "Discount the payments not yet paid" },
          { h: "Lease liability", t: "Credit the present value" },
          { h: "Right-of-use asset", t: "Liability plus advance payments, direct and dismantling costs, less incentives" },
          { h: "Each year", t: "Liability: plus interest, less payments; asset: less depreciation" },
          { h: "Year end", t: "Split the liability into current and non-current" }
        ]
      },
      terms: [
        { t: "Lease", d: "A contract that gives the right to use an identified asset for a period in exchange for payment." },
        { t: "Right-of-use asset", d: "The lessee's asset representing its right to use the leased asset over the lease term." },
        { t: "Lease liability", d: "The lessee's obligation to make the lease payments, measured at their present value." },
        { t: "Lease term", d: "The non-cancellable period of a lease plus any extension option the lessee is reasonably certain to use." },
        { t: "Rate implicit in the lease", d: "The interest rate that makes the present value of the lease payments and the unguaranteed residual value equal the asset's fair value plus the lessor's direct costs." },
        { t: "Incremental borrowing rate", d: "The rate the lessee would pay to borrow, over a similar term and with similar security, the funds to obtain a similar asset." },
        { t: "Initial direct costs", d: "Costs of obtaining a lease that would not have arisen without it, such as legal fees and commissions." }
      ],
      example: {
        scenario: "On 1 January 20X1 Corbel Co leases a machine for 5 years at $20,000 a year, paid on 31 December. The rate implicit in the lease is 8% (5-year annuity factor 3.993). Corbel paid legal fees of $2,140 to arrange the lease. The machine's useful life is 6 years.",
        steps: [
          "Lease liability = $20,000 x 3.993 = $79,860.",
          "Right-of-use asset = $79,860 + legal fees $2,140 = $82,000.",
          "Depreciation over the shorter of lease term (5) and useful life (6) = $82,000 / 5 = $16,400.",
          "Finance cost 20X1 = $79,860 x 8% = $6,389 (to the nearest $).",
          "Liability at 31 December 20X1 = $79,860 + $6,389 - $20,000 = $66,249.",
          "Liability a year later = $66,249 + $5,300 - $20,000 = $51,549: the non-current part.",
          "Current part = $66,249 - $51,549 = $14,700."
        ],
        answer: "Profit or loss: depreciation $16,400 and finance cost $6,389. Statement of financial position: asset $65,600, liability $51,549 non-current and $14,700 current."
      },
      traps: [
        { wrong: "The lease payments are the expense.", right: "The expense is depreciation plus interest; the payment reduces the liability." },
        { wrong: "The asset is depreciated over its useful life.", right: "Over the shorter of lease term and useful life, unless ownership passes or a purchase option is reasonably certain." },
        { wrong: "The whole liability is non-current.", right: "The part that will be paid off in the next year is current." },
        { wrong: "Initial direct costs go into the liability.", right: "They are added to the right-of-use asset, not to the liability." }
      ],
      check: {
        q: "At what amount is a lease liability first measured?",
        options: ["The total of the payments, undiscounted", "The present value of the payments not yet paid", "The fair value of the leased asset"],
        answer: 1,
        why: "IFRS 16 measures the liability at the present value of the lease payments not paid at the commencement date."
      }
    },
    b6b: {
      cap: "Exempt leases",
      tldr: "A lessee may expense short leases (12 months or less, no purchase option) and leases of low-value assets instead.",
      icon: "shield",
      points: [
        { h: "Why exemptions exist", t: "Recognising tiny or brief leases costs more effort than the information is worth, so IFRS 16 lets a lessee **choose** simpler treatment." },
        { h: "Short-term leases", t: "A lease term of **12 months or less** at the commencement date, with **no purchase option**. The choice is made by **class** of underlying asset." },
        { h: "Low-value assets", t: "Judged on the value of the asset **when new**, whatever its age and whether or not it is material to the lessee. The choice is made **lease by lease**." },
        { h: "Typical low-value assets", t: "Laptops, tablets, mobile phones, small office furniture. **Cars**, vans and buildings are never low value." },
        { h: "The accounting", t: "No right-of-use asset, no lease liability. The payments are an **expense** on a **straight-line** basis over the lease term (or another systematic basis if it better shows the pattern of benefit)." },
        { h: "Uneven payments", t: "A rent-free period or a payment up front does not change the expense: spread the **total** evenly and record an accrual or prepayment for the difference." }
      ],
      visual: {
        kind: "compare", title: "Full model or exemption?",
        cols: ["Full IFRS 16 model", "Exemption chosen"],
        rows: [
          { h: "Asset recognised", cells: ["Right-of-use asset", "None"] },
          { h: "Liability recognised", cells: ["Present value of payments", "Only accruals"] },
          { h: "Profit or loss", cells: ["Depreciation plus interest", "Lease expense, straight-line"] },
          { h: "Who qualifies", cells: ["Every lease", "12 months or less, or low value"] },
          { h: "How chosen", cells: ["Not a choice", "Short-term by class; low value by lease"] }
        ]
      },
      terms: [
        { t: "Short-term lease", d: "A lease that, at its commencement date, has a lease term of 12 months or less and no purchase option." },
        { t: "Low-value asset", d: "An underlying asset whose value when new is low, such as a laptop, judged without regard to the lessee's size." },
        { t: "Straight-line basis", d: "Spreading a total amount evenly over the periods it relates to." }
      ],
      example: {
        scenario: "On 1 October 20X4 Pratley Co leases a crane for 12 months, with no option to buy it. It pays nothing for the first 3 months, then $4,000 a month for 9 months. Pratley uses the short-term lease exemption. Its year ends on 31 December 20X4.",
        steps: [
          "The lease is 12 months with no purchase option, so it is short-term.",
          "Total payments = 9 x $4,000 = $36,000.",
          "Straight-line expense = $36,000 / 12 = $3,000 a month.",
          "Expense for October to December 20X4 = 3 x $3,000 = $9,000.",
          "Nothing has been paid, so an accrual of $9,000 is shown."
        ],
        answer: "Lease expense $9,000 in profit or loss and an accrual of $9,000; no right-of-use asset or lease liability."
      },
      traps: [
        { wrong: "Low value depends on the lessee's size.", right: "It depends on the asset's value when new, not on materiality to the lessee." },
        { wrong: "A 12-month lease with an option to buy is short-term.", right: "Any purchase option rules the exemption out." },
        { wrong: "With a rent-free period the first months cost nothing.", right: "The total is spread straight-line, rent-free months included." },
        { wrong: "The exemptions must be used.", right: "They are a choice: by class for short-term leases, lease by lease for low value." }
      ],
      check: {
        q: "Which lease can use the short-term lease exemption?",
        options: ["A 10-month lease with no purchase option", "A 10-month lease with an option to buy", "A 3-year lease with 10 months left"],
        answer: 0,
        why: "Short-term means 12 months or less at commencement and no purchase option; the remaining period at a year end does not count."
      }
    },
    b6c: {
      cap: "Sale and leaseback",
      tldr: "If it is a sale, part of the old carrying amount becomes a right-of-use asset and only the gain on rights sold is taken.",
      icon: "cycle",
      points: [
        { h: "Is it a sale?", t: "Apply **IFRS 15**: has control of the asset passed to the buyer? A right to buy the asset back usually means it has **not**." },
        { h: "Not a sale", t: "The seller **keeps** the asset in its books and goes on depreciating it. The cash received is a **financial liability** under IFRS 9: in substance a secured loan." },
        { h: "A sale at fair value", t: "Remove the asset, record the cash, and recognise a **lease liability** at the present value of the leaseback payments." },
        { h: "The right-of-use asset", t: "The share of the old **carrying amount** that relates to the right kept: carrying amount x (present value of payments / fair value)." },
        { h: "The gain", t: "Only on the rights **passed** to the buyer: total gain x ((fair value - present value of payments) / fair value). The rest of the gain is held back in the asset." },
        { h: "After the sale", t: "Depreciate the right-of-use asset and unwind the lease liability as for any other lease." }
      ],
      visual: {
        kind: "flow", title: "Sale and leaseback at fair value",
        steps: [
          { h: "Test the sale", t: "Has control passed under IFRS 15?" },
          { h: "If not", t: "Keep the asset; proceeds are a financial liability" },
          { h: "If so", t: "Derecognise the asset; debit cash at fair value" },
          { h: "Lease", t: "Liability at present value of the payments" },
          { h: "Asset and gain", t: "Right-of-use asset at the retained share; gain on the share sold" }
        ]
      },
      terms: [
        { t: "Sale and leaseback", d: "A transaction in which an entity sells an asset and leases it back from the buyer." },
        { t: "Seller-lessee", d: "The entity that sells the asset and then leases it back." },
        { t: "Control", d: "The ability to direct the use of an asset and obtain substantially all its remaining benefits." },
        { t: "Derecognise", d: "Remove an asset or liability from the statement of financial position." }
      ],
      example: {
        scenario: "On 1 January 20X3 Delmore Co sells its head office to a bank for its fair value of $6,000,000 and leases it back for 10 years. The office's carrying amount is $4,200,000. The present value of the lease payments is $2,400,000. Control has passed to the bank.",
        steps: [
          "It is a sale at fair value, so the office is derecognised and cash of $6,000,000 debited.",
          "Lease liability = present value of payments = $2,400,000.",
          "Right-of-use asset = $4,200,000 x 2,400,000 / 6,000,000 = $1,680,000.",
          "Total gain = $6,000,000 - $4,200,000 = $1,800,000.",
          "Gain recognised = $1,800,000 x (6,000,000 - 2,400,000) / 6,000,000 = $1,080,000.",
          "Check: debits $6,000,000 + $1,680,000 = credits $4,200,000 + $2,400,000 + $1,080,000 = $7,680,000."
        ],
        answer: "Delmore shows a right-of-use asset of $1,680,000, a lease liability of $2,400,000 and a gain of $1,080,000 in profit or loss."
      },
      traps: [
        { wrong: "The whole gain is recognised.", right: "Only the gain on the rights passed to the buyer; the rest is kept in the right-of-use asset." },
        { wrong: "The right-of-use asset is the lease liability.", right: "It is a share of the old carrying amount, so it differs from the liability." },
        { wrong: "Every sale and leaseback is a sale.", right: "If control does not pass, the seller keeps the asset and records a financial liability." }
      ],
      check: {
        q: "In a sale and leaseback that is not a sale, how are the proceeds treated?",
        options: ["As a gain in profit or loss", "As a financial liability", "As a lease incentive"],
        answer: 1,
        why: "If control has not passed, the asset stays in the seller's books and the cash received is a financial liability, like a secured loan."
      }
    }
  },
  questions: [
    {
      id: "b6a-01", o: "b6a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are included when a lessee measures its lease liability at the commencement date?",
      options: [
        "Fixed payments, less any lease incentives receivable",
        "Legal fees paid by the lessee to arrange the lease",
        "The price of a purchase option the lessee is reasonably certain to exercise",
        "A payment made to the lessor before the commencement date",
        "The estimated cost of removing the asset at the end of the lease"
      ],
      answer: [0, 2],
      wrong: { 1: "Initial direct costs are added to the right-of-use asset, not the liability.", 3: "A payment already made is not owed; it is added to the right-of-use asset.", 4: "Dismantling costs are a provision under IAS 37 added to the right-of-use asset, not part of the lease liability." },
      why: "The lease liability is the present value of payments still to be made: fixed payments less incentives receivable, index-linked payments, expected residual value guarantee payments and a purchase option reasonably certain to be exercised.",
      rev: ["solve", "fact"]
    },
    {
      id: "b6a-02", o: "b6a", type: "num", marks: 2, diff: 1,
      stem: "On 1 January 20X6 Halden Co leases a machine for four years at $50,000 a year, paid on 31 December each year. The rate implicit in the lease is 10%; the four-year annuity factor at 10% is 3.170. What is the lease liability at 1 January 20X6? Give your answer to the nearest $.",
      answer: { value: 158500, dp: 0, unit: "$" },
      steps: [
        "The payments are in arrears, so all four are still to be paid at commencement.",
        "Lease liability = $50,000 x 3.170 = $158,500."
      ],
      why: "The liability is the present value of the payments not yet made, discounted at the rate implicit in the lease.",
      rev: ["solve", "fact"]
    },
    {
      id: "b6a-03", o: "b6a", type: "mc", marks: 2, diff: 2,
      stem: "Lorne Co has just begun a lease of a printing press. What is the cost of the right-of-use asset?",
      table: { caption: "Lorne Co: the lease at commencement", head: ["Item", "$"], rows: [["Present value of the payments not yet paid", 240000], ["First payment, made on the commencement date", 60000], ["Legal fees paid to arrange the lease", 4000], ["Cash incentive received from the lessor", 10000]] },
      options: ["$290,000", "$314,000", "$234,000", "$294,000"],
      answer: 3,
      wrong: { 0: "This leaves out the legal fees, which are initial direct costs added to the asset.", 1: "This adds the incentive received instead of deducting it.", 2: "This leaves out the payment made on the commencement date, which is part of the asset's cost." },
      why: "Right-of-use asset = lease liability $240,000 + payment at commencement $60,000 + initial direct costs $4,000 - incentive received $10,000 = $294,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "b6a-04", o: "b6a", type: "num", marks: 2, diff: 2,
      stem: "Tamsin Co's lease liability was $212,000 at 1 January 20X5. The interest rate implicit in the lease is 9% and a payment of $60,000 is made on 31 December each year. What is the lease liability at 31 December 20X5? Give your answer to the nearest $.",
      answer: { value: 171080, dp: 0, unit: "$" },
      steps: [
        "Interest for 20X5 = $212,000 x 9% = $19,080.",
        "Liability before the payment = $212,000 + $19,080 = $231,080.",
        "Liability at 31 December 20X5 = $231,080 - $60,000 = $171,080."
      ],
      why: "With payments in arrears, interest is charged on the full opening balance and the year's payment then reduces the liability.",
      rev: ["solve", "fact"]
    },
    {
      id: "b6a-05", o: "b6a", type: "mc", marks: 2, diff: 3,
      stem: "Brisco Co leases a vehicle fleet for five years from 1 January 20X3, paying $40,000 on 1 January each year. The first payment was made on 1 January 20X3. The present value of the four remaining payments, at the 7% rate implicit in the lease, is $135,480. What is the lease liability at 31 December 20X3 (to the nearest $)?",
      options: ["$104,964", "$135,480", "$147,764", "$144,964"],
      answer: 3,
      wrong: { 0: "This deducts the payment due on 1 January 20X4, which has not yet been made at the year end.", 1: "This leaves out the interest of $9,484 for 20X3.", 2: "This puts the first payment, already made, into the liability and then deducts a payment at the year end, as if payments were in arrears." },
      why: "The first payment was made at commencement, so the liability starts at $135,480. Interest for 20X3 = $135,480 x 7% = $9,484, giving $144,964; the next payment falls on 1 January 20X4.",
      rev: ["solve", "fact"]
    },
    {
      id: "b6a-06", o: "b6a", type: "mc", marks: 2, diff: 2,
      stem: "Fenner Co's right-of-use asset for a lease of a warehouse cost $180,000. The lease has a non-cancellable period of 4 years and an option to extend for 2 more years, which Fenner is reasonably certain to exercise, then a further 2-year option it is not reasonably certain to exercise. The warehouse's useful life is 10 years and ownership does not pass. What is the annual depreciation?",
      options: ["$30,000", "$45,000", "$22,500", "$18,000"],
      answer: 0,
      wrong: { 1: "This uses only the non-cancellable 4 years; an extension the lessee is reasonably certain to exercise is part of the lease term.", 2: "This includes the second option, which Fenner is not reasonably certain to exercise.", 3: "The useful life is used only when ownership passes or a purchase option is reasonably certain." },
      why: "The lease term is 4 + 2 = 6 years, shorter than the useful life, so depreciation = $180,000 / 6 = $30,000 a year.",
      rev: ["solve", "fact"]
    },
    {
      id: "b6a-07", o: "b6a", type: "match", marks: 2, diff: 2,
      stem: "Is each of these costs included in the cost of the lessee's right-of-use asset at the commencement date?",
      rows: [
        "Legal fees paid to negotiate the lease",
        "The estimated cost of removing the asset at the end of the lease, for which a provision is made",
        "Training for the staff who will operate the asset",
        "The maintenance expected over the lease term"
      ],
      cols: ["Yes", "No"],
      answer: [0, 0, 1, 1],
      why: "Initial direct costs and the present value of dismantling costs provided for under IAS 37 are part of the asset's cost. Training and maintenance are running costs, expensed as they arise.",
      rev: ["solve", "fact"]
    },
    {
      id: "b6a-08", o: "b6a", type: "mc", marks: 2, diff: 1,
      stem: "A lessee cannot readily determine the interest rate implicit in a lease. Which rate does IFRS 16 require it to use to discount the lease payments?",
      options: ["The lessor's cost of capital", "The lessee's incremental borrowing rate", "The risk-free government bond rate", "The lessee's return on capital employed"],
      answer: 1,
      wrong: { 0: "The lessee does not know, and IFRS 16 does not use, the lessor's cost of capital.", 2: "A risk-free rate ignores the lessee's own credit risk; IFRS 16 uses the rate the lessee would pay to borrow.", 3: "Return on capital employed is a performance ratio, not a borrowing rate." },
      why: "IFRS 16 uses the rate implicit in the lease and, if that cannot be readily determined, the rate the lessee would pay to borrow over a similar term with similar security.",
      rev: ["solve", "fact"]
    },
    {
      id: "b6a-09", o: "b6a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about a lessee's accounting. 1: The right-of-use asset is first measured at the total of the undiscounted lease payments. 2: Interest on the lease liability is charged at a constant rate on the balance outstanding. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false: the asset starts from the lease liability, a present value.", 2: "Statement 1 is false: the payments are discounted.", 3: "Statement 2 is true: the effective interest method charges a constant rate on the balance." },
      why: "The asset is based on the liability, which is the present value of the payments. The liability then carries interest at a constant periodic rate on the balance outstanding.",
      rev: ["solve", "fact"]
    },
    {
      id: "b6a-10", o: "b6a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about a lease accounted for under the full IFRS 16 model are correct?",
      options: [
        "The finance cost each year is the rate applied to the liability outstanding during that year",
        "If ownership does not pass, the asset is depreciated over the shorter of the lease term and its useful life",
        "The whole lease liability is shown as non-current",
        "The lease payments are charged to profit or loss as an operating expense",
        "The right-of-use asset must be remeasured to fair value at every year end"
      ],
      answer: [0, 1],
      wrong: { 2: "The part of the liability that will be paid off in the next 12 months is current.", 3: "Payments reduce the liability; profit or loss bears depreciation and interest.", 4: "The asset is normally carried at cost less depreciation; there is no rule to remeasure it to fair value each year." },
      why: "The liability is unwound at a constant rate on the balance outstanding, and the asset is depreciated over the shorter of lease term and useful life when ownership does not pass.",
      rev: ["solve", "fact"]
    },
    {
      id: "b6a-11", o: "b6a", type: "mc", marks: 2, diff: 2,
      stem: "On 1 January 20X8 Ganton Co leases equipment for 5 years at $28,800 a year in arrears. The lease liability at commencement is $115,000 at a rate of 8%, and Ganton paid initial direct costs of $5,000. The equipment's useful life is 7 years and ownership does not pass. What is the total charge to profit or loss for 20X8?",
      options: ["$33,200", "$28,800", "$26,343", "$33,600"],
      answer: 0,
      wrong: { 1: "This expenses the lease payment; under IFRS 16 the charge is depreciation plus interest.", 2: "This depreciates the asset over its 7-year useful life instead of the 5-year lease term.", 3: "This charges interest on the right-of-use asset ($120,000) instead of on the liability ($115,000)." },
      why: "Asset = $115,000 + $5,000 = $120,000, depreciated over 5 years = $24,000. Interest = $115,000 x 8% = $9,200. Total = $33,200.",
      rev: ["solve", "fact"]
    },
    {
      id: "b6a-12", o: "b6a", type: "match", marks: 2, diff: 2,
      stem: "How does each of these amounts affect the lessee's statement of profit or loss for the year?",
      rows: [
        "Interest on the lease liability",
        "Depreciation of the right-of-use asset",
        "The part of the lease payment that reduces the liability",
        "Unwinding of the discount on the provision for removing the leased asset"
      ],
      cols: ["Financing category", "Operating category", "Not in profit or loss"],
      answer: [0, 1, 2, 0],
      why: "Under IFRS 18, interest on the lease liability and the unwinding of a discounted provision are financing expenses. Depreciation is an operating expense. The capital part of a payment only reduces the liability in the statement of financial position.",
      rev: ["solve", "fact"]
    },
    {
      id: "b6a-13", o: "b6a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT included in the lease payments used to measure a lease liability?",
      options: [
        "Payments that rise each year with a consumer price index",
        "Fixed annual payments over the lease term",
        "Payments of 2% of the sales made in the leased shop",
        "An amount the lessee expects to pay under a residual value guarantee"
      ],
      answer: 2,
      wrong: { 0: "Payments linked to an index or rate are included, measured at the index at commencement.", 1: "Fixed payments are the core of the lease liability.", 3: "The amount expected to be payable under a residual value guarantee is included." },
      why: "Variable payments that depend on the lessee's future sales or use are not lease payments: they are expensed when they arise. Only index- or rate-linked variable payments are included.",
      rev: ["solve", "fact"]
    },
    {
      id: "b6a-14", o: "b6a", type: "mc", marks: 2, diff: 3,
      stem: "Pendle Co's lease liability at 31 December 20X1 is $124,350. Interest is charged at 10% a year and the remaining payments are $50,000 on each 31 December. What amount of the liability is shown as current at 31 December 20X1 (to the nearest $)?",
      options: ["$50,000", "$86,785", "$124,350", "$37,565"],
      answer: 3,
      wrong: { 0: "The next payment includes $12,435 of interest for 20X2, which is not yet a liability at 31 December 20X1.", 1: "This is the non-current part: what will still be owed after the 20X2 payment.", 2: "This is the whole liability, current and non-current together." },
      why: "Liability at 31 December 20X2 = $124,350 x 1.10 - $50,000 = $86,785, the non-current part. Current = $124,350 - $86,785 = $37,565.",
      rev: ["solve", "fact"]
    },
    {
      id: "b6a-15", o: "b6a", type: "mc", marks: 2, diff: 2,
      stem: "Kirkby Co leases a lorry and guarantees the lessor that the lorry will be worth $30,000 at the end of the lease. Kirkby expects it to be worth $22,000. What amount, before discounting, does Kirkby include in its lease payments for the guarantee?",
      options: ["$8,000", "$30,000", "$22,000", "Nothing until the lease ends"],
      answer: 0,
      wrong: { 1: "Only the amount Kirkby expects to pay under the guarantee is included, not the whole guaranteed value.", 2: "This is the value Kirkby expects the lessor to recover by selling the lorry, not an amount Kirkby pays.", 3: "IFRS 16 includes the amount expected to be payable from the start; it does not wait for the end of the lease." },
      why: "Lease payments include amounts the lessee expects to pay under a residual value guarantee: the $30,000 guaranteed less the $22,000 expected value = $8,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "b6b-01", o: "b6b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is a short-term lease as IFRS 16 defines it?",
      options: [
        "A lease with 12 months or less remaining at the reporting date",
        "A lease of 12 months or less at commencement that contains no purchase option",
        "Any lease of 12 months or less at commencement",
        "A lease the lessee can cancel at any time by paying a penalty"
      ],
      answer: 1,
      wrong: { 0: "The test is applied at the commencement date, not to the time left at the reporting date.", 2: "A lease with a purchase option is never short-term, whatever its length.", 3: "A cancellation right does not by itself make the lease term 12 months or less." },
      why: "A short-term lease has a lease term of 12 months or less at the commencement date and contains no purchase option.",
      rev: ["solve", "fact"]
    },
    {
      id: "b6b-02", o: "b6b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following leased assets would normally qualify as low-value assets under IFRS 16?",
      options: ["A laptop for an employee", "A delivery van", "A floor of an office building", "A desk telephone", "A forklift truck"],
      answer: [0, 3],
      wrong: { 1: "A vehicle is not low value when new; IFRS 16 rules cars and vans out.", 2: "A floor of a building is a high-value asset.", 4: "A forklift truck costs far more than a typical low-value asset when new." },
      why: "Low value is judged on the asset's value when new: small items such as laptops, tablets, phones and small office furniture qualify; vehicles and property do not.",
      rev: ["solve", "fact"]
    },
    {
      id: "b6b-03", o: "b6b", type: "num", marks: 2, diff: 2,
      stem: "On 1 October 20X4 Morwen Co leases scaffolding for 12 months with no purchase option. The first 3 months are rent-free; then $4,800 is paid at the end of each month for 9 months. Morwen uses the short-term lease exemption. What is the lease expense for the year ended 31 December 20X4? Give your answer to the nearest $.",
      answer: { value: 10800, dp: 0, unit: "$" },
      steps: [
        "Total payments = 9 x $4,800 = $43,200.",
        "Straight-line expense = $43,200 / 12 = $3,600 a month.",
        "October to December = 3 x $3,600 = $10,800 (accrued, as nothing has been paid)."
      ],
      why: "Under the exemption the total payments are expensed on a straight-line basis over the lease term, rent-free months included.",
      rev: ["solve", "fact"]
    },
    {
      id: "b6b-04", o: "b6b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about the exemptions in IFRS 16. 1: The short-term lease exemption is chosen for a whole class of underlying asset. 2: The low-value asset exemption is chosen lease by lease. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also true: low-value leases are chosen one at a time.", 1: "Statement 1 is also true: short-term leases are chosen by class of asset.", 3: "Both statements describe how IFRS 16 sets the two choices." },
      why: "IFRS 16 makes the short-term election by class of underlying asset and the low-value election on a lease-by-lease basis.",
      rev: ["solve", "fact"]
    },
    {
      id: "b6b-05", o: "b6b", type: "mc", marks: 2, diff: 2,
      stem: "Sefton Co leases a machine for 12 months. At the end, Sefton may buy the machine for $5,000. How must Sefton account for the lease?",
      options: [
        "As a short-term lease, expensing the payments straight-line",
        "As a short-term lease, but adding the option price to the expense",
        "Recognising a right-of-use asset and a lease liability",
        "As an operating lease, disclosing the option in a note"
      ],
      answer: 2,
      wrong: { 0: "A lease with a purchase option cannot be short-term, however short it is.", 1: "The exemption is not available at all when there is a purchase option.", 3: "IFRS 16 has no operating lease model for lessees." },
      why: "The purchase option rules out the short-term exemption, and a machine is not a low-value asset, so the full model applies.",
      rev: ["solve", "fact"]
    },
    {
      id: "b6b-06", o: "b6b", type: "match", marks: 2, diff: 2,
      stem: "Could the lessee use the short-term lease exemption for each of these leases?",
      rows: [
        "An 8-month lease of a crane with no purchase option",
        "A 6-month lease of a machine with an option to buy it at the end",
        "A 2-year lease of a van, of which 10 months remain at the reporting date",
        "A 12-month lease of storage space with no options"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 1, 0],
      why: "The test is made at commencement: 12 months or less and no purchase option. The van lease was 2 years at commencement; the machine lease has a purchase option.",
      rev: ["solve", "fact"]
    },
    {
      id: "b6b-07", o: "b6b", type: "mc", marks: 2, diff: 2,
      stem: "When deciding whether a leased asset is of low value, a lessee considers ________. Which words correctly complete this sentence?",
      options: [
        "the asset's value when new",
        "the asset's value at the commencement date",
        "the materiality of the lease to the lessee",
        "the total payments under the lease"
      ],
      answer: 0,
      wrong: { 1: "An old asset of a type that is costly when new, such as a used car, does not qualify.", 2: "The test is absolute: it does not depend on the lessee's size or materiality.", 3: "IFRS 16 looks at the underlying asset, not the total paid under the lease." },
      why: "The low-value test looks at the underlying asset as if it were new, regardless of its age and of the lessee's size.",
      rev: ["solve", "fact"]
    },
    {
      id: "b6b-08", o: "b6b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements about leases for which an IFRS 16 exemption is used is FALSE?",
      options: [
        "No right-of-use asset is recognised",
        "The payments are expensed, usually on a straight-line basis",
        "Accruals or prepayments arise if payments are uneven",
        "A lease liability is recognised at the present value of the payments"
      ],
      answer: 3,
      wrong: { 0: "True: the exemption keeps the lease off the statement of financial position.", 1: "True: straight-line is the normal basis, unless another systematic basis better shows the benefit.", 2: "True: spreading the total evenly gives an accrual or prepayment when cash is paid unevenly." },
      why: "Under the exemptions neither a right-of-use asset nor a lease liability is recognised; only accruals or prepayments arise.",
      rev: ["solve", "fact"]
    },
    {
      id: "b6b-09", o: "b6b", type: "mc", marks: 2, diff: 3,
      stem: "On 1 November 20X4 Quarry Co leases a generator for 9 months, with no purchase option, and uses the short-term exemption. It pays $9,000 on 1 November 20X4 and $18,000 when the lease ends on 31 July 20X5. What does Quarry show in its statement of financial position at 31 December 20X4?",
      options: ["A prepayment of $3,000", "An accrual of $3,000", "A prepayment of $9,000", "A lease liability of $18,000"],
      answer: 0,
      wrong: { 1: "Quarry has paid more than the expense so far, so the difference is an asset, not an accrual.", 2: "This treats the $9,000 paid as wholly relating to later months; $6,000 is the expense for November and December.", 3: "Under the exemption no lease liability is recognised; the later payment is not yet owed." },
      why: "Expense = $27,000 / 9 x 2 months = $6,000. Paid $9,000, so $3,000 is a prepayment.",
      rev: ["solve", "fact"]
    },
    {
      id: "b6b-10", o: "b6b", type: "mc", marks: 2, diff: 2,
      stem: "On 1 July 20X5 Ivel Co leases four tablets for 3 years and uses the low-value exemption. It pays $1,200 per tablet on 1 July each year. What is the lease expense for the year ended 31 December 20X5?",
      options: ["$4,800", "$1,200", "$14,400", "$2,400"],
      answer: 3,
      wrong: { 0: "This is the cash paid on 1 July, half of which covers the first half of 20X6.", 1: "This is six months' cost of one tablet, not four.", 2: "This is the total paid over the 3 years, which is spread over the lease term." },
      why: "Annual cost = 4 x $1,200 = $4,800; six months of 20X5 = $2,400. The other $2,400 paid is a prepayment.",
      rev: ["solve", "fact"]
    },
    {
      id: "b6b-11", o: "b6b", type: "mc", marks: 2, diff: 1,
      stem: "Why does IFRS 16 offer exemptions for short-term leases and leases of low-value assets?",
      options: [
        "These leases are not leases as IFRS 16 defines them",
        "Recognising them would cost more than the benefit to users",
        "Lessors do not recognise these leases either",
        "They have no effect on the lessee's profit"
      ],
      answer: 1,
      wrong: { 0: "They are leases; IFRS 16 simply allows simpler accounting for them.", 2: "The exemptions are for lessees and do not depend on what lessors do.", 3: "The payments are still an expense in profit or loss." },
      why: "The exemptions are a cost-benefit relief: the information from capitalising tiny or short leases would not justify the effort.",
      rev: ["solve", "fact"]
    },
    {
      id: "b6b-12", o: "b6b", type: "mr", marks: 2, diff: 1,
      stem: "A lessee uses the short-term lease exemption for a lease. Which TWO of the following follow?",
      options: [
        "No right-of-use asset is recognised",
        "Lease payments are expensed, normally on a straight-line basis",
        "Interest is charged on the lease liability",
        "The asset is depreciated over its useful life",
        "The present value of the payments is shown as a liability"
      ],
      answer: [0, 1],
      wrong: { 2: "No lease liability is recognised, so there is no interest on it.", 3: "No asset is recognised, so nothing is depreciated.", 4: "The exemption means no lease liability is recognised." },
      why: "Under the exemption the lease stays off the statement of financial position and the payments are an expense spread over the lease term.",
      rev: ["solve", "fact"]
    },
    {
      id: "b6b-13", o: "b6b", type: "mc", marks: 2, diff: 2,
      stem: "Harrow Co, a very large group, leases a car for 3 years for a sales manager. The car cost $40,000 new, which is immaterial to Harrow. Can Harrow use an IFRS 16 exemption?",
      options: [
        "Yes, the low-value exemption, as the car is immaterial to the group",
        "Yes, the short-term exemption, as the lease is under 5 years",
        "No, because a car is not a low-value asset and the lease is over 12 months",
        "No, because exemptions are available only to small entities"
      ],
      answer: 2,
      wrong: { 0: "Low value is judged on the asset, not on materiality to the lessee; a car does not qualify.", 1: "Short-term means 12 months or less, not 5 years.", 3: "Any lessee may use the exemptions; size is not a condition." },
      why: "The lease is 3 years, so not short-term, and a car is not of low value when new, so Harrow must use the full model.",
      rev: ["solve", "fact"]
    },
    {
      id: "b6b-14", o: "b6b", type: "match", marks: 2, diff: 2,
      stem: "Each lessee below uses every exemption IFRS 16 allows. How is each lease shown?",
      rows: [
        "A 5-year lease of a factory",
        "A 6-month lease of scaffolding with no purchase option",
        "A 3-year lease of small office chairs",
        "A 3-year lease of a company car"
      ],
      cols: ["Right-of-use asset and lease liability", "Expense in profit or loss only"],
      answer: [0, 1, 1, 0],
      why: "The scaffolding lease is short-term and office chairs are low-value assets, so both are expensed. The factory and the car qualify for neither exemption.",
      rev: ["solve", "fact"]
    },
    {
      id: "b6b-15", o: "b6b", type: "mc", marks: 2, diff: 1,
      stem: "A lessee using the short-term lease exemption recognises the lease payments as an expense on a ________ basis over the lease term, unless another systematic basis better reflects the pattern of benefit. Which word correctly completes this sentence?",
      options: ["cash", "reducing balance", "straight-line", "sum of the digits"],
      answer: 2,
      wrong: { 0: "Expensing as cash is paid ignores the accruals basis.", 1: "Reducing balance is a depreciation method, not the default for lease expenses.", 3: "Sum of the digits allocates interest; it is not the IFRS 16 basis for exempt leases." },
      why: "IFRS 16 requires exempt lease payments to be expensed on a straight-line basis, or another systematic basis if it is more representative.",
      rev: ["solve", "fact"]
    },
    {
      id: "b6c-01", o: "b6c", type: "mc", marks: 2, diff: 1,
      stem: "In a sale and leaseback, which standard does the seller-lessee use to decide whether the transfer of the asset is a sale?",
      options: ["IFRS 15 Revenue from Contracts with Customers", "IAS 16 Property, Plant and Equipment", "IFRS 9 Financial Instruments", "IAS 37 Provisions, Contingent Liabilities and Contingent Assets"],
      answer: 0,
      wrong: { 1: "IAS 16 covers the asset itself, not whether control has passed in a sale.", 2: "IFRS 9 deals with the proceeds only if the transfer is not a sale.", 3: "IAS 37 deals with provisions, not the sale of assets." },
      why: "IFRS 16 sends the seller-lessee to the IFRS 15 rules on when a performance obligation is satisfied: whether control of the asset has passed to the buyer.",
      rev: ["solve", "fact"]
    },
    {
      id: "b6c-02", o: "b6c", type: "num", marks: 2, diff: 2,
      stem: "Arlow Co sells a warehouse to Bexton Co for its fair value of $4,000,000 and leases it back for 8 years. The warehouse's carrying amount was $2,800,000 and the present value of the lease payments is $1,600,000. Control has passed to Bexton. What gain does Arlow recognise in profit or loss? Give your answer in $'000.",
      answer: { value: 720, dp: 0, unit: "$'000" },
      steps: [
        "Total gain = $4,000,000 - $2,800,000 = $1,200,000.",
        "Share of rights passed to Bexton = (4,000,000 - 1,600,000) / 4,000,000 = 60%.",
        "Gain recognised = $1,200,000 x 60% = $720,000, that is $720k."
      ],
      why: "In a sale and leaseback at fair value, the seller-lessee recognises only the gain on the rights transferred to the buyer-lessor.",
      rev: ["solve", "fact"]
    },
    {
      id: "b6c-03", o: "b6c", type: "mc", marks: 2, diff: 2,
      stem: "Corran Co sells a building with a carrying amount of $1,000,000 for its fair value of $1,600,000 and leases it back. The present value of the lease payments is $400,000, and the transfer is a sale. At what amount is the right-of-use asset first recognised?",
      options: ["$250,000", "$400,000", "$750,000", "$1,000,000"],
      answer: 0,
      wrong: { 1: "This is the lease liability; the asset is a share of the old carrying amount.", 2: "This is the share of the carrying amount that relates to the rights sold, not those kept.", 3: "The building is derecognised; only the share relating to the right of use is kept." },
      why: "Right-of-use asset = carrying amount x present value of payments / fair value = $1,000,000 x 400,000 / 1,600,000 = $250,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "b6c-04", o: "b6c", type: "mc", marks: 2, diff: 2,
      stem: "Using the facts of a sale and leaseback by Dunmore Co (table), what gain does Dunmore recognise in profit or loss?",
      table: { caption: "Dunmore Co: sale and leaseback of a building (a sale under IFRS 15)", head: ["Item", "$'000"], rows: [["Carrying amount of the building", 1500], ["Sale proceeds, equal to fair value", 2400], ["Present value of the leaseback payments", 960]] },
      options: ["$900,000", "$1,440,000", "$360,000", "$540,000"],
      answer: 3,
      wrong: { 0: "This is the whole gain; the part relating to the right kept is not recognised.", 1: "This is fair value less the lease liability, not a gain.", 2: "This is the gain on the rights kept (40%), the part that is held back." },
      why: "Total gain = $2,400,000 - $1,500,000 = $900,000. Rights transferred = (2,400 - 960) / 2,400 = 60%. Gain recognised = $900,000 x 60% = $540,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6c-05", o: "b6c", type: "mc", marks: 2, diff: 2,
      stem: "Eldon Co sells its factory to a finance company and leases it back for 5 years. Eldon has a right to buy the factory back at the end of the lease at a price above its expected market value, which it is likely to use. How should Eldon account for the cash received?",
      options: [
        "Derecognise the factory and recognise the whole gain",
        "Keep the factory in its books and recognise a financial liability",
        "Derecognise the factory and recognise a right-of-use asset",
        "Keep the factory and recognise the cash as deferred income"
      ],
      answer: 1,
      wrong: { 0: "A repurchase right means control has not passed, so there is no sale and no gain.", 2: "Without a sale there is nothing to derecognise and no separate leaseback.", 3: "The cash must be repaid in substance, so it is a liability under IFRS 9, not income." },
      why: "The repurchase right stops control passing, so under IFRS 15 there is no sale: Eldon keeps the factory and treats the proceeds as a financial liability, a secured loan.",
      rev: ["solve", "fact"]
    },
    {
      id: "b6c-06", o: "b6c", type: "match", marks: 2, diff: 2,
      stem: "A seller-lessee records a sale and leaseback that qualifies as a sale at fair value, at a gain. Is each account debited or credited?",
      rows: ["Cash", "Right-of-use asset", "Property, plant and equipment (the asset sold)", "Lease liability"],
      cols: ["Debit", "Credit"],
      answer: [0, 0, 1, 1],
      why: "Debit cash received and the right-of-use asset; credit the asset sold at its carrying amount, the lease liability and the gain on the rights transferred.",
      rev: ["solve", "fact"]
    },
    {
      id: "b6c-07", o: "b6c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about a sale and leaseback at fair value that is a sale. 1: The seller-lessee recognises the whole difference between fair value and carrying amount as a gain. 2: The right-of-use asset is measured at the share of the old carrying amount that relates to the right of use kept. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false: only the gain on the rights transferred is recognised.", 2: "Statement 1 is false: part of the gain is held back in the right-of-use asset.", 3: "Statement 2 is true: this is how IFRS 16 measures the asset." },
      why: "IFRS 16 measures the right-of-use asset at the proportion of the previous carrying amount relating to the right kept, and recognises only the gain on the rights transferred.",
      rev: ["solve", "fact"]
    },
    {
      id: "b6c-08", o: "b6c", type: "mr", marks: 2, diff: 2,
      stem: "A sale and leaseback does NOT meet the IFRS 15 test for a sale. Which TWO of the following does the seller-lessee do?",
      options: [
        "Continue to recognise the asset",
        "Recognise a financial liability equal to the proceeds",
        "Recognise a right-of-use asset",
        "Recognise a gain on the rights transferred",
        "Derecognise the asset at its carrying amount"
      ],
      answer: [0, 1],
      wrong: { 2: "With no sale, there is no separate leaseback, so no right-of-use asset arises.", 3: "No sale means no gain.", 4: "Control has not passed, so the asset is not removed." },
      why: "If the transfer is not a sale, the asset stays in the seller's books and the proceeds are a financial liability under IFRS 9.",
      rev: ["solve", "fact"]
    },
    {
      id: "b6c-09", o: "b6c", type: "num", marks: 2, diff: 3,
      stem: "On 1 January 20X4 Fawley Co sells a building to a pension fund for its fair value of $5,000,000 and leases it back for 10 years. The building's carrying amount was $3,600,000 and its remaining useful life is 25 years. The present value of the lease payments is $2,000,000. The transfer is a sale. What is the depreciation of the right-of-use asset for 20X4? Give your answer in $'000.",
      answer: { value: 144, dp: 0, unit: "$'000" },
      steps: [
        "Right-of-use asset = $3,600,000 x 2,000,000 / 5,000,000 = $1,440,000.",
        "Depreciate over the shorter of the lease term (10 years) and useful life (25 years): 10 years.",
        "Depreciation = $1,440,000 / 10 = $144,000, that is $144k."
      ],
      why: "The right-of-use asset is the retained share of the old carrying amount, then depreciated like any right-of-use asset over the shorter of lease term and useful life.",
      rev: ["solve", "fact"]
    },
    {
      id: "b6c-10", o: "b6c", type: "mc", marks: 2, diff: 1,
      stem: "In a sale and leaseback that is a sale at fair value, the seller-lessee first measures the lease liability at ________. Which words correctly complete this sentence?",
      options: [
        "the present value of the leaseback payments",
        "the fair value of the asset sold",
        "the carrying amount of the asset sold",
        "the total of the leaseback payments"
      ],
      answer: 0,
      wrong: { 1: "The fair value is the cash received for the asset, not the obligation under the leaseback.", 2: "The carrying amount is what is derecognised, not the liability.", 3: "The liability is discounted, as for any lease." },
      why: "The leaseback is accounted for as a lease: the liability is the present value of the lease payments.",
      rev: ["solve", "fact"]
    },
    {
      id: "b6c-11", o: "b6c", type: "mc", marks: 2, diff: 2,
      stem: "After a sale and leaseback on 1 January 20X4, Gorran Co's lease liability is $2,000,000. Interest is 6% a year and payments of $250,000 are made each 31 December. What is the lease liability at 31 December 20X4?",
      options: ["$1,750,000", "$1,855,000", "$2,120,000", "$1,870,000"],
      answer: 3,
      wrong: { 0: "This leaves out the interest of $120,000.", 1: "This deducts the payment before charging interest, as if it were paid in advance.", 2: "This leaves out the payment made on 31 December." },
      why: "Liability = $2,000,000 + interest $120,000 - payment $250,000 = $1,870,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "b6c-12", o: "b6c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements about sale and leaseback is FALSE?",
      options: [
        "A right to buy the asset back usually means control has not passed",
        "If the transfer is a sale, the asset sold is derecognised",
        "If the transfer is not a sale, the seller recognises a right-of-use asset",
        "The gain recognised relates only to the rights transferred to the buyer"
      ],
      answer: 2,
      wrong: { 0: "True: a repurchase right usually keeps control with the seller.", 1: "True: the seller removes the asset and records a right-of-use asset for the part it keeps.", 3: "True: the gain on the rights kept is held back in the right-of-use asset." },
      why: "If the transfer is not a sale, the seller keeps the original asset and records a financial liability; no right-of-use asset arises.",
      rev: ["solve", "fact"]
    },
    {
      id: "b6c-13", o: "b6c", type: "match", marks: 2, diff: 3,
      stem: "Halsey Co sold a hotel with a carrying amount of $9m for its fair value of $12m and leased it back. The present value of the lease payments is $4m; the transfer is a sale. Are these statements true or false?",
      rows: [
        "The lease liability is $4m",
        "The right-of-use asset is $3m",
        "The gain recognised is $3m",
        "The hotel is derecognised at $9m"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "Liability = $4m. Right-of-use asset = $9m x 4/12 = $3m. Gain = ($12m - $9m) x 8/12 = $2m, not $3m. The hotel's $9m carrying amount is removed.",
      rev: ["solve", "fact"]
    },
    {
      id: "b6c-14", o: "b6c", type: "mc", marks: 2, diff: 2,
      stem: "Ingham Co receives $5m for a property in a sale and leaseback that is not a sale under IFRS 15. What is the effect on Ingham's profit or loss on the date of the transfer?",
      options: [
        "A gain equal to the proceeds less the carrying amount",
        "A gain on the rights transferred only",
        "No gain or loss",
        "Finance income on the proceeds received"
      ],
      answer: 2,
      wrong: { 0: "There is no sale, so no gain arises.", 1: "Only a sale gives rise to a gain on the rights transferred.", 3: "The proceeds are a liability; finance costs, not income, arise on it later." },
      why: "Without a sale nothing is derecognised: Ingham records cash and a financial liability, so there is no effect on profit on the day. Interest is charged on the liability afterwards.",
      rev: ["solve", "fact"]
    },
    {
      id: "b6c-15", o: "b6c", type: "mc", marks: 2, diff: 2,
      stem: "Why does IFRS 16 limit the gain on a sale and leaseback to the rights transferred to the buyer?",
      options: [
        "Because the lease payments are not yet paid",
        "Because the seller has kept part of the asset through the right of use",
        "Because the sale price may not equal fair value",
        "Because the buyer may sell the asset on"
      ],
      answer: 1,
      wrong: { 0: "The lease payments are a liability; they do not explain why part of the gain is held back.", 2: "The rule applies even when the sale is at fair value.", 3: "What the buyer does later does not affect the seller's gain." },
      why: "The seller-lessee keeps the use of the asset for the lease term, so it has sold only part of the asset: only the gain on that part is earned.",
      rev: ["solve", "fact"]
    },
    // Added 2026-11-24: the definition of a lease (examiner's report, Sep/Dec 2025), and calculation cases
    {
      id: "b6a-16", o: "b6a", type: "mc", marks: 2, diff: 2,
      stem: "Ravel Co signs a three-year contract with Selby Logistics for the use of a delivery van. Selby may swap the van for any other van in its fleet of 200 at any time, without Ravel's consent, and swapping vans lets Selby plan servicing more cheaply. When it is not on Ravel's rounds, the van is parked at Selby's depot. Does the contract contain a lease under IFRS 16?",
      options: [
        "Yes, because Ravel uses a van for more than 12 months",
        "Yes, because Ravel decides where the van is driven on its rounds",
        "No, because three years is shorter than the van's useful life",
        "No, because Selby has a substantive right to substitute the van"
      ],
      answer: 3,
      wrong: { 0: "The length of the contract matters only once there is an identified asset; here there is none.", 2: "A lease need not cover an asset's whole life.", 1: "Directing the use matters only for an identified asset; Selby's practical, beneficial right to swap vans means there is none." },
      why: "A lease needs an identified asset. A supplier's right to substitute the asset throughout the period is substantive when it is practically able to swap it and benefits from doing so; then the contract is for a service, not a lease.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6a-17", o: "b6a", type: "mr", marks: 2, diff: 3,
      stem: "Tolmer Co has signed four contracts with suppliers, each for a fixed fee and none of which lets the supplier swap the asset. Under IFRS 16 a contract contains a lease if it gives the right to control the use of an identified asset for a period of time in exchange for consideration. Which TWO of Tolmer's contracts contain a lease?",
      options: [
        "Six years' exclusive use of a wind turbine identified by its serial number, with Tolmer deciding when it runs and taking all its power",
        "Five years' use of three named floors of an office block, with Tolmer deciding how they are fitted out and used",
        "The right to 15% of the capacity of a gas pipeline, which is not physically separate from the rest of the pipeline",
        "1,000 hours of computing time on whichever of the supplier's servers the supplier chooses to use"
      ],
      answer: [0, 1],
      wrong: { 2: "A part of an asset's capacity that is not physically distinct is not an identified asset unless it is substantially all of the capacity.", 3: "The supplier chooses the servers, so no asset is identified." },
      why: "The turbine and the floors are identified, physically distinct assets, and Tolmer gets substantially all their benefits and directs their use. A small share of a pipeline's capacity and unspecified servers are not identified assets.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6a-18", o: "b6a", type: "num", marks: 2, diff: 3,
      stem: "On 1 January 20X7 Upton Co leased packing equipment for five years. It pays $25,000 a year in advance on 1 January, the first payment being made on 1 January 20X7. The rate implicit in the lease is 7%, and the 4-year annuity factor at 7% is 3.387. Upton's year ends on 31 December. What is the total lease liability in Upton's statement of financial position at 31 December 20X7? Give your answer to the nearest $.",
      answer: { value: 90602, dp: 0, unit: "$" },
      steps: [
        "The first payment is made at commencement, so the liability is the present value of the other four: $25,000 x 3.387 = $84,675.",
        "Interest for 20X7 = $84,675 x 7% = $5,927.25.",
        "No payment falls between 1 January and 31 December 20X7 (the next is on 1 January 20X8).",
        "Liability at 31 December 20X7 = $84,675 + $5,927 = $90,602."
      ],
      why: "With payments in advance the payment at commencement comes off before interest runs; the liability then grows by interest until the next payment.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6c-16", o: "b6c", type: "num", marks: 2, diff: 3,
      stem: "On 1 January 20X7 Vardy Co sold its head office, carrying amount $2,400,000, to a pension fund for its fair value of $4,000,000 and leased it back for 10 years. The transfer meets the IFRS 15 rules for a sale. The present value of the lease payments, at the rate implicit in the lease, is $1,500,000. At what amount does Vardy first measure the right-of-use asset for the head office? Give your answer to the nearest $.",
      answer: { value: 900000, dp: 0, unit: "$" },
      steps: [
        "Proportion of the asset kept through the leaseback = $1,500,000 / $4,000,000 = 37.5%.",
        "Right-of-use asset = previous carrying amount x that proportion = $2,400,000 x 37.5% = $900,000.",
        "(The gain recognised is on the rights transferred only: $1,600,000 x 62.5% = $1,000,000.)"
      ],
      why: "In a sale and leaseback at fair value the seller-lessee measures the right-of-use asset at the part of the old carrying amount that relates to the right of use it keeps.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-b6-01", area: "b", o: ["b6a", "b6b", "b6c"],
      scenario: "Ashcombe Co prepares financial statements to 31 December. On 1 January 20X7 it leased a packing machine for 5 years at $30,000 a year, paid on 31 December. The rate implicit in the lease is 8% (5-year annuity factor 3.993) and Ashcombe paid legal fees of $2,210 to arrange it. The machine's useful life is 7 years and ownership does not pass. Ashcombe also leases other assets (task 4). On 1 January 20X7 Ashcombe sold its warehouse, carrying amount $1,800,000, for its fair value of $3,000,000 and leased it back for 12 years; the present value of the leaseback payments is $900,000 and control of the warehouse passed to the buyer.",
      items: [
        {
          id: "mtq-b6-01-1", type: "mc", marks: 2, diff: 1,
          stem: "What is the cost of the right-of-use asset for the packing machine at 1 January 20X7?",
          options: ["$119,790", "$122,000", "$150,000", "$117,580"],
          answer: 1,
          wrong: { 0: "This is the lease liability only; the legal fees are added to the asset.", 2: "This is the total of the payments, undiscounted, which IFRS 16 does not use.", 3: "This deducts the legal fees instead of adding them." },
          why: "Lease liability = $30,000 x 3.993 = $119,790. Asset = $119,790 + legal fees $2,210 = $122,000.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b6-01-2", type: "num", marks: 2, diff: 2,
          stem: "What is the finance cost on the packing machine lease for the year ended 31 December 20X7? Give your answer to the nearest $.",
          answer: { value: 9583, dp: 0, unit: "$" },
          steps: [
            "Lease liability at 1 January 20X7 = $30,000 x 3.993 = $119,790.",
            "Payments are in arrears, so interest runs on the full opening balance.",
            "Finance cost = $119,790 x 8% = $9,583.20, that is $9,583."
          ],
          why: "Interest is the rate implicit in the lease applied to the liability outstanding; the legal fees are not part of the liability.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b6-01-3", type: "mc", marks: 2, diff: 3,
          stem: "After the payment on 31 December 20X7, the lease liability for the packing machine is $99,373. What part of it is non-current at 31 December 20X7 (to the nearest $)?",
          options: ["$107,323", "$69,373", "$77,323", "$22,050"],
          answer: 2,
          wrong: { 0: "This adds the interest for 20X8 but does not deduct the payment due on 31 December 20X8.", 1: "This deducts the whole of the next payment, including interest for 20X8 that is not yet owed.", 3: "This is the current part of the liability." },
          why: "A year later the liability = $99,373 x 1.08 - $30,000 = $77,323: what is still owed after the next payment is non-current. The current part is $99,373 - $77,323 = $22,050.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b6-01-4", type: "match", marks: 2, diff: 2,
          stem: "Ashcombe uses every exemption IFRS 16 allows. Can it leave each of these other leases off its statement of financial position?",
          rows: [
            "A 9-month lease of a crane, with no purchase option",
            "A 3-year lease of 20 tablet computers for its sales staff",
            "A 4-year lease of a delivery van",
            "An 11-month lease of a forklift truck, with an option to buy it"
          ],
          cols: ["Yes", "No"],
          answer: [0, 0, 1, 1],
          why: "The crane lease is short-term and tablets are low-value assets. A van is never low value and its lease is over 12 months; a purchase option rules out the short-term exemption for the forklift.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b6-01-5", type: "mc", marks: 2, diff: 2,
          stem: "What gain does Ashcombe recognise in profit or loss on the sale and leaseback of the warehouse?",
          options: ["$1,200,000", "$360,000", "$540,000", "$840,000"],
          answer: 3,
          wrong: { 0: "This is the whole gain; the part relating to the right of use kept is not recognised.", 1: "This is the gain on the rights kept (30%), which is held back.", 2: "This is the right-of-use asset ($1,800,000 x 900/3,000), not the gain." },
          why: "Total gain = $3,000,000 - $1,800,000 = $1,200,000. Rights transferred = (3,000 - 900) / 3,000 = 70%. Gain recognised = $840,000.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-b6-02", area: "b", o: ["b6a", "b6b", "b6c"],
      scenario: "Ivelet Co prepares its financial statements to 31 December 20X7. On 1 January 20X7 it signed the six contracts in the table, each for fixed payments. Where a contract names an asset, the supplier has no right to substitute another. Ivelet uses every exemption that IFRS 16 allows. The packing robot (contract 1) costs $60,000 a year, paid on 31 December; the rate implicit in the lease is 6% and the 4-year annuity factor at 6% is 3.465. Ivelet paid initial direct costs of $4,100 to arrange the robot's lease, and the lessor paid Ivelet a lease incentive of $5,000 at commencement. The robot's useful life is 6 years and ownership does not pass to Ivelet. Also on 1 January 20X7, Ivelet sold its head office, carrying amount $5,000,000, to a bank for its fair value of $8,000,000 and leased it back for 15 years. The transfer meets the IFRS 15 requirements for a sale, and the present value of the leaseback payments is $3,200,000.",
      table: { caption: "Ivelet Co: contracts signed on 1 January 20X7", head: ["Contract", "Terms"], rows: [
        ["1 Robot", "A packing robot identified by serial number, for 4 years; Ivelet decides when and how it runs"],
        ["2 Storage", "Space for up to 500 pallets anywhere in the supplier's warehouse, chosen and moved by the supplier, for 3 years"],
        ["3 Laptops", "20 laptops, each costing $900 new, for 2 years"],
        ["4 Crane", "A named crane for 9 months, with no option to extend or buy it"],
        ["5 Tanker", "Exclusive use of a named road tanker for 2 years; Ivelet decides its routes and loads"],
        ["6 Shipping", "Carriage of Ivelet's goods in containers on whichever ships the carrier chooses"]
      ] },
      items: [
        {
          id: "mtq-b6-02-1", type: "match", marks: 2, diff: 2,
          stem: "Does each of these contracts contain a lease under IFRS 16?",
          rows: ["Contract 1 (robot)", "Contract 2 (storage)", "Contract 5 (tanker)", "Contract 6 (shipping)"],
          cols: ["Yes", "No"],
          answer: [0, 1, 0, 1],
          why: "The robot and the tanker are identified assets whose use Ivelet directs and whose benefits it takes. In the storage and shipping contracts the supplier chooses the space or ships, so no asset is identified: they are services.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b6-02-2", type: "mc", marks: 2, diff: 2,
          stem: "What is the cost of the right-of-use asset for the robot at 1 January 20X7?",
          options: ["$207,900", "$217,000", "$207,000", "$212,000"],
          answer: 2,
          wrong: { 0: "This is the lease liability alone, leaving out the initial direct costs and the incentive.", 1: "This adds the incentive received instead of deducting it.", 3: "This adds the initial direct costs but does not deduct the incentive received." },
          why: "Lease liability = $60,000 x 3.465 = $207,900. Right-of-use asset = $207,900 + initial direct costs $4,100 - incentive received $5,000 = $207,000.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b6-02-3", type: "num", marks: 2, diff: 2,
          stem: "What is the lease liability for the robot at 31 December 20X7, after the payment that day? Give your answer to the nearest $.",
          answer: { value: 160374, dp: 0, unit: "$" },
          steps: [
            "Liability at 1 January 20X7 = $60,000 x 3.465 = $207,900.",
            "Interest at 6% = $12,474: $220,374.",
            "Less payment on 31 December: $220,374 - $60,000 = $160,374."
          ],
          why: "With payments in arrears, interest is added on the opening balance and the year's payment then reduces the liability.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b6-02-4", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO of these contracts may Ivelet leave out of its statement of financial position by using the exemptions in IFRS 16?",
          options: ["Contract 1 (robot)", "Contract 3 (laptops)", "Contract 4 (crane)", "Contract 5 (tanker)"],
          answer: [1, 2],
          wrong: { 0: "A four-year lease of a robot is neither short-term nor of a low-value asset.", 3: "A two-year lease of a road tanker is neither short-term nor of a low-value asset." },
          why: "A lease of 12 months or less with no purchase option (the crane) is short-term, and laptops costing $900 new are low-value assets; Ivelet may expense their payments over the lease.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b6-02-5", type: "num", marks: 2, diff: 3,
          stem: "What gain does Ivelet recognise in profit or loss on the sale and leaseback of its head office? Give your answer to the nearest $.",
          answer: { value: 1800000, dp: 0, unit: "$" },
          steps: [
            "Total gain = $8,000,000 - $5,000,000 = $3,000,000.",
            "Share of the asset transferred to the bank = ($8,000,000 - $3,200,000) / $8,000,000 = 60%.",
            "Gain recognised = $3,000,000 x 60% = $1,800,000."
          ],
          why: "In a sale and leaseback at fair value the seller-lessee recognises only the gain on the rights transferred to the buyer; the part relating to the right of use kept is not recognised.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: []
};
