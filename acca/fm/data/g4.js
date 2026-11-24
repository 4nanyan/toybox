// ACCA FM part G4: Hedging interest rate risk. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FM_DATA = window.ACCA_FM_DATA || {}).g4 = {
  lessons: {
    g4a: {
      cap: "FRAs and matching",
      tldr: "Matching, smoothing and asset and liability management reduce interest rate risk; a forward rate agreement fixes a future borrowing rate.",
      icon: "lock",
      points: [
        { h: "Matching", t: "**Matching** pairs assets and liabilities that pay and earn the **same kind of rate**: floating-rate deposits against floating-rate loans, so a change in rates moves income and cost together. Banks use it most." },
        { h: "Smoothing", t: "**Smoothing** keeps a **balance of fixed and floating** borrowing, so a rise in rates hits only part of the debt and a fall still brings some benefit. It limits, rather than removes, the risk." },
        { h: "Asset and liability management", t: "Match the **maturity** of finance to the assets it funds: long-term assets with long-term debt, so the firm is not forced to refinance at a bad time. It also covers matching re-pricing dates." },
        { h: "Forward rate agreement", t: "An **FRA** fixes the interest rate on a **notional** amount for a future period. A **3-9 FRA** starts in 3 months and ends in 9: a six-month period. The loan itself is arranged separately." },
        { h: "How it settles", t: "If the reference rate is **above** the FRA rate, the bank pays the borrower the difference x amount x period; if **below**, the borrower pays the bank. The borrower's net rate is fixed at the FRA rate." },
        { h: "The margin stays", t: "The FRA hedges the **reference rate** only. A borrower paying reference + 1.5% has an effective rate of **FRA rate + 1.5%**, whatever happens to rates." },
        { h: "Two-way quotes", t: "Banks quote two FRA rates, e.g. **5.10% - 4.80%**. A **borrower** fixes at the **higher** rate; a **depositor** fixes at the **lower** rate. The bank keeps the difference." },
        { h: "Pros and cons", t: "FRAs are tailored, cost no premium and are simple, but **binding**: the borrower gains nothing if rates fall. They suit periods up to about two years." }
      ],
      visual: {
        kind: "compare", title: "A borrower's FRA at 5%, margin 1%",
        cols: ["Reference rate 6%", "Reference rate 4%"],
        rows: [
          { h: "Pay on the loan", cells: ["7% (6% + 1%)", "5% (4% + 1%)"] },
          { h: "FRA settlement", cells: ["Bank pays borrower 1%", "Borrower pays bank 1%"] },
          { h: "Net cost", cells: ["6%", "6%"] }
        ]
      },
      terms: [
        { t: "Forward rate agreement", d: "An agreement with a bank that fixes the interest rate on a set notional amount for a set future period, settled by paying the difference." },
        { t: "Smoothing", d: "Keeping a balance between fixed-rate and floating-rate borrowing to limit the effect of a change in interest rates." },
        { t: "Matching", d: "Pairing assets and liabilities that earn and pay the same kind of interest rate, so a change in rates affects both alike." },
        { t: "Notional amount", d: "The amount on which payments in a derivative are worked out, which is not itself lent or borrowed." }
      ],
      example: {
        scenario: "Delvarra Co will borrow $8 million in four months for six months, at the reference rate plus 1.2%. It buys a 4-10 FRA at 4.60%. When the loan starts, the reference rate is 5.50%.",
        steps: [
          "Interest on the loan = (5.50% + 1.2%) x $8m x 6/12 = $268,000.",
          "FRA: the bank pays (5.50% - 4.60%) x $8m x 6/12 = $36,000.",
          "Net cost = $268,000 - $36,000 = $232,000.",
          "Effective rate = $232,000 ÷ $8m x 12/6 = 5.80%, which is 4.60% + 1.2%."
        ],
        answer: "Delvarra's cost is fixed at 5.80%: it would be the same if the reference rate had fallen, as it would then pay the bank."
      },
      traps: [
        { wrong: "The FRA rate is the whole borrowing cost.", right: "Add the borrower's margin over the reference rate." },
        { wrong: "A borrower gains if rates fall after buying an FRA.", right: "It pays the bank the difference, so its rate stays fixed." },
        { wrong: "A 3-9 FRA lasts nine months.", right: "It covers the six months from month 3 to month 9." },
        { wrong: "The bank lends the money under an FRA.", right: "The FRA only settles a difference on a notional amount; the loan is separate." }
      ],
      check: {
        q: "A company will borrow in 2 months for 6 months. Which FRA does it need?",
        options: ["A 2-6 FRA", "A 2-8 FRA", "A 6-8 FRA"],
        answer: 1,
        why: "The FRA starts when the loan starts (month 2) and ends when it ends (month 8)."
      }
    },
    g4b: {
      cap: "Rate derivatives",
      tldr: "Interest rate futures and swaps fix rates; options, caps, floors and collars set limits while keeping some upside for a premium.",
      icon: "layers",
      points: [
        { h: "Interest rate futures", t: "**Short-term interest rate futures** are standard exchange-traded contracts on a notional deposit. Their price is **100 - the annual interest rate**, so when rates rise, futures prices **fall**." },
        { h: "Hedging with futures", t: "A borrower fearing a **rise** **sells** futures now and buys them back later: if rates rise, prices fall and the futures **gain**, offsetting the higher interest. A depositor fearing a fall **buys** futures." },
        { h: "Futures limits", t: "Standard sizes and dates mean an **imperfect match**; **basis risk** means futures prices and the cash rate do not move exactly together. Margins are paid and settled daily." },
        { h: "Interest rate options", t: "An **interest rate option** gives the right, not the obligation, to borrow or lend at a set rate. The holder pays a **premium** and lets it lapse if the market rate is better." },
        { h: "Caps, floors and collars", t: "A **cap** sets a **maximum** rate for a borrower; a **floor** sets a **minimum** rate for a lender. A **collar** buys a cap and sells a floor: the floor premium cuts the cost, but gains below the floor are lost." },
        { h: "Interest rate swaps", t: "In a **plain vanilla swap**, two parties swap interest payments on a notional principal: one pays **fixed**, the other **floating**. No principal changes hands. Swaps convert existing debt for years." },
        { h: "Why swap?", t: "A firm with floating debt that fears rises can swap to **fixed**; one with fixed debt expecting falls can swap to **floating**. Swaps may also cut costs where firms have different relative borrowing advantages." },
        { h: "Swap risks", t: "Swaps are usually arranged through a **bank**, which takes a fee and reduces **counterparty risk**. A swap fixes the rate, so the upside is given up." }
      ],
      visual: {
        kind: "compare", title: "Interest rate derivatives compared",
        cols: ["Fixes or limits", "Up-front cost", "Upside kept?"],
        rows: [
          { h: "Futures", cells: ["Fixes, through an exchange", "Margin", "No"] },
          { h: "Options and caps", cells: ["Sets a worst rate", "Premium", "Yes"] },
          { h: "Collar", cells: ["Sets a band of rates", "Lower net premium", "Only down to the floor"] },
          { h: "Swap", cells: ["Fixes or floats for years", "Bank fee", "No"] }
        ]
      },
      terms: [
        { t: "Interest rate future", d: "A standard exchange-traded contract on a notional deposit, priced at 100 minus the annual interest rate." },
        { t: "Interest rate cap", d: "An option that sets a maximum interest rate on borrowing, paid for with a premium." },
        { t: "Interest rate floor", d: "An option that sets a minimum interest rate on a deposit or loan asset." },
        { t: "Collar", d: "A combination of buying a cap and selling a floor, which keeps the interest rate within a band at a lower premium." },
        { t: "Interest rate swap", d: "An agreement between two parties to exchange interest payments on a notional principal, usually fixed for floating." }
      ],
      traps: [
        { wrong: "A borrower buys futures to hedge a rise in rates.", right: "Rising rates lower futures prices, so the borrower sells futures now." },
        { wrong: "A collar costs more than a cap.", right: "Selling the floor earns a premium that reduces the net cost." },
        { wrong: "A swap exchanges the loan principal.", right: "An interest rate swap exchanges interest on a notional principal only." },
        { wrong: "A cap fixes the rate.", right: "It sets a maximum; below it, the borrower pays the lower market rate." }
      ],
      check: {
        q: "A company with floating-rate debt wants a maximum rate but to benefit if rates fall. What should it buy?",
        options: ["An interest rate floor", "An interest rate cap", "An interest rate swap"],
        answer: 1,
        why: "A cap limits the rate paid, and below the cap the company pays the lower market rate; it costs a premium."
      }
    }
  },
  questions: [
    // g4a: matching, smoothing, asset and liability management, forward rate agreements
    {
      id: "g4a-01", o: "g4a", type: "num", marks: 2, diff: 1,
      stem: "Prestova Co will borrow $6 million in three months for nine months and has bought a 3-12 FRA at 3.80%. When the loan starts, the reference rate is 4.40%. How much will the bank pay Prestova under the FRA? Ignore the timing of the settlement. Give your answer to the nearest $.",
      answer: { value: 27000, dp: 0, unit: "$" },
      steps: [
        "Difference = 4.40% - 3.80% = 0.60%.",
        "Settlement = 0.60% x $6,000,000 x 9/12 = $27,000, paid by the bank."
      ],
      why: "With the reference rate above the FRA rate, the bank pays the difference on the notional amount for the nine-month period.",
      rev: ['solve', 'fact']
    },
    {
      id: "g4a-02", o: "g4a", type: "mc", marks: 2, diff: 2,
      stem: "Kirvane Co will borrow at the reference rate plus 0.9% and has bought an FRA at 5.25%. When the loan starts, the reference rate is 4.70%. What is Kirvane's effective annual borrowing rate?",
      options: ["5.60%", "6.15%", "5.25%", "4.70%"],
      answer: 1,
      wrong: { 0: "This is the loan rate before the FRA settlement is set off.", 2: "This is the FRA rate alone, leaving out the 0.9% margin.", 3: "This is the reference rate, which the FRA hedges away." },
      why: "The FRA fixes the reference rate at 5.25%: Kirvane pays the bank the 0.55% shortfall. The margin of 0.9% stays, so the effective rate is 6.15%.",
      rev: ['solve', 'fact']
    },
    {
      id: "g4a-03", o: "g4a", type: "num", marks: 2, diff: 2,
      stem: "Hexovar Co will borrow $10 million in two months for three months and has bought a 2-5 FRA at 4.20%. When the loan starts, the reference rate is 3.65%. How much must Hexovar pay the bank under the FRA? Ignore the timing of the settlement. Give your answer to the nearest $.",
      answer: { value: 13750, dp: 0, unit: "$" },
      steps: [
        "Difference = 4.20% - 3.65% = 0.55%.",
        "Settlement = 0.55% x $10,000,000 x 3/12 = $13,750, paid by Hexovar."
      ],
      why: "With the reference rate below the FRA rate, the borrower pays the bank, giving up the benefit of the fall: its rate stays fixed.",
      rev: ['solve', 'fact']
    },
    {
      id: "g4a-04", o: "g4a", type: "mc", marks: 2, diff: 1,
      stem: "Carrovan Co will borrow in three months' time for nine months. Which forward rate agreement does it need?",
      options: ["A 3-9 FRA", "A 9-12 FRA", "A 3-12 FRA", "A 0-9 FRA"],
      answer: 2,
      wrong: { 0: "A 3-9 FRA covers only the six months from month 3 to month 9.", 1: "A 9-12 FRA starts in nine months and lasts three.", 3: "A 0-9 FRA would start now, before the loan." },
      why: "The FRA runs from the start of the loan (month 3) to its end (month 3 + 9 = month 12).",
      rev: ["solve", "fact"]
    },
    {
      id: "g4a-05", o: "g4a", type: "mc", marks: 2, diff: 2,
      stem: "A bank quotes a 3-9 FRA at 5.75% - 5.45%. At what rate can a company that plans to borrow fix the reference rate?",
      options: ["5.45%", "5.60%", "5.75%", "0.30%"],
      answer: 2,
      wrong: { 0: "5.45% is the rate for a company fixing a deposit.", 1: "5.60% is the midpoint; the bank does not deal at it.", 3: "0.30% is the bank's spread, not a rate it deals at." },
      why: "The bank gives each customer the rate worse for them: a borrower fixes at the higher rate, a depositor at the lower.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4a-06", o: "g4a", type: "num", marks: 2, diff: 3,
      stem: "Seldrova Co will deposit $5 million in two months for three months and fixes the rate with a 2-5 FRA at 3.20%. When the deposit starts, the reference rate is 2.60%, and the deposit earns the reference rate. What is Seldrova's total income for the three months, including the FRA settlement? Ignore the timing of the settlement. Give your answer to the nearest $.",
      answer: { value: 40000, dp: 0, unit: "$" },
      steps: [
        "Deposit interest = 2.60% x $5,000,000 x 3/12 = $32,500.",
        "FRA: rate below 3.20%, so the bank pays (3.20% - 2.60%) x $5,000,000 x 3/12 = $7,500.",
        "Total = $32,500 + $7,500 = $40,000, which is 3.20% for three months."
      ],
      why: "For a depositor the FRA pays out when rates fall, so the income is fixed at the FRA rate.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4a-07", o: "g4a", type: "match", marks: 2, diff: 2,
      stem: "Match each action to the method of managing interest rate risk it uses.",
      rows: [
        "Keeping 60% of borrowing at fixed rates and 40% at floating rates",
        "Funding floating-rate loans to customers with floating-rate deposits",
        "Financing a new 15-year factory with 15-year debt",
        "Fixing the rate on a loan to start in six months with a bank agreement"
      ],
      cols: ["Smoothing", "Matching", "Asset and liability management", "Forward rate agreement"],
      answer: [0, 1, 2, 3],
      why: "A mix of fixed and floating is smoothing; floating against floating is matching; matching the life of finance to the asset is asset and liability management; fixing a future rate with a bank is an FRA.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4a-08", o: "g4a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are features of a forward rate agreement?",
      options: [
        "It is tailored to the amount and period with a bank",
        "It requires an up-front premium",
        "It is binding on both parties",
        "It is traded on an exchange with daily margin",
        "The bank lends the notional amount"
      ],
      answer: [0, 2],
      wrong: { 1: "Premiums are paid for options; an FRA has no up-front cost.", 3: "Exchange trading and margins are features of futures.", 4: "The FRA settles a difference only; the loan is arranged separately." },
      why: "An FRA is an over-the-counter agreement, set to the customer's amount and dates, and both sides must settle the difference.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4a-09", o: "g4a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about forward rate agreements true or false?",
      rows: [
        "A borrower with an FRA pays the bank if the reference rate falls below the FRA rate.",
        "An FRA hedges the borrower's margin over the reference rate.",
        "A 6-9 FRA covers a three-month period.",
        "An FRA lets a borrower benefit from a fall in rates."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Below the FRA rate, the borrower pays the difference. The margin is not hedged. A 6-9 FRA runs from month 6 to month 9. The FRA fixes the rate, so a fall brings no benefit.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4a-10", o: "g4a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) Smoothing removes a company's exposure to interest rate changes. (2) Matching is most used by banks, which have large floating-rate assets and liabilities. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: smoothing only limits the exposure, as part of the debt is still floating.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: banks match floating loans with floating deposits." },
      why: "Smoothing balances fixed and floating debt to limit, not remove, the risk. Matching needs assets and liabilities on similar rates, which banks have.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4a-11", o: "g4a", type: "mc", marks: 2, diff: 3,
      stem: "Thea Rook, finance director of Caldrova Co, is financing a new plant that will earn cash for twelve years. She plans to use a series of one-year loans, as short-term rates are low. What is the main risk of this plan?",
      options: [
        "Translation risk on the plant's value",
        "Basis risk between two foreign currencies",
        "Refinancing at higher rates, or not at all, each year",
        "The plant's cash flows ending before the loans"
      ],
      answer: 2,
      wrong: { 0: "Translation risk concerns foreign subsidiaries' figures, not domestic loans.", 1: "Basis risk between currencies is not involved in domestic borrowing.", 3: "The loans are shorter than the plant's life, so the cash flows outlast them." },
      why: "Funding a long-term asset with short-term debt breaks asset and liability management: each renewal is at the rate of the day, and finance might not be available.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4a-12", o: "g4a", type: "num", marks: 2, diff: 2,
      stem: "Briscarra Co will borrow $12 million in three months for three months at the reference rate plus 0.8%. It buys a 3-6 FRA at 3.90%. What will its total interest cost be for the three months, after the FRA settlement? Ignore the timing of the settlement. Give your answer to the nearest $.",
      answer: { value: 141000, dp: 0, unit: "$" },
      steps: [
        "Effective rate = FRA rate + margin = 3.90% + 0.8% = 4.70%.",
        "Cost = 4.70% x $12,000,000 x 3/12 = $141,000."
      ],
      why: "Whatever the reference rate turns out to be, the FRA settlement brings the net cost to the FRA rate plus the margin.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4a-13", o: "g4a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a way of managing interest rate risk without derivatives?",
      options: [
        "Keeping a mix of fixed and floating borrowing",
        "Funding floating-rate assets with floating-rate liabilities",
        "Matching the term of debt with the life of the asset",
        "Buying an interest rate cap"
      ],
      answer: 3,
      wrong: { 0: "This is smoothing, which uses no derivative.", 1: "This is matching, which uses no derivative.", 2: "This is asset and liability management." },
      why: "A cap is an interest rate option, a derivative. Smoothing, matching and asset and liability management are basic methods that use only how the firm borrows and invests.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4a-14", o: "g4a", type: "mc", marks: 2, diff: 3,
      stem: "Wenvarra Co bought an FRA to fix the rate on a loan starting next month. Rates have since fallen sharply. Wenvarra's treasurer, Piotr Lusk, says the FRA was a mistake because the company now pays the bank. Which response is correct?",
      options: [
        "He is right: the FRA has increased Wenvarra's total interest cost above the FRA rate",
        "He is wrong: the payment to the bank is offset by lower interest on the loan",
        "He is wrong: the bank will refund the payment at the end",
        "He is right: an FRA should be cancelled when rates fall"
      ],
      answer: 1,
      wrong: { 0: "The total cost is fixed at the FRA rate plus margin; it is not above it.", 2: "The settlement is final; nothing is refunded.", 3: "An FRA is binding and is meant to fix the rate whichever way rates move." },
      why: "The FRA did its job: the lower loan interest plus the payment to the bank give the rate Wenvarra chose to fix. The cost of certainty is the lost upside.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4a-15", o: "g4a", type: "mc", marks: 2, diff: 1,
      stem: "Keeping a balance between fixed-rate and floating-rate borrowing, so that a change in rates affects only part of the debt, is called ________. Which word correctly completes this sentence?",
      options: ["matching", "netting", "smoothing", "lagging"],
      answer: 2,
      wrong: { 0: "Matching pairs assets and liabilities on the same kind of rate.", 1: "Netting sets off amounts owed between group companies.", 3: "Lagging is delaying a currency payment." },
      why: "Smoothing spreads borrowing between fixed and floating rates, limiting the effect of any change.",
      rev: ["solve", "fact"]
    },
    // g4b: interest rate derivatives (no calculations)
    {
      id: "g4b-01", o: "g4b", type: "mc", marks: 2, diff: 2,
      stem: "Corbevan Co will borrow in three months and fears interest rates will rise. How should it hedge with short-term interest rate futures?",
      options: [
        "Sell futures now and buy them back when the loan starts",
        "Buy futures now and sell them when the loan starts",
        "Buy futures when the loan starts",
        "Sell futures when the loan ends"
      ],
      answer: 0,
      wrong: { 1: "Buying futures gains when prices rise, which happens when rates fall: the hedge for a depositor.", 2: "Buying after the event gives no protection for the period before.", 3: "Selling at the end gives no protection against the rise before the loan starts." },
      why: "Futures prices are 100 minus the rate, so a rise in rates lowers the price. Selling now and buying back later at a lower price gives a gain that offsets the higher interest.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4b-02", o: "g4b", type: "match", marks: 2, diff: 2,
      stem: "Match each description to the interest rate derivative.",
      rows: [
        "Sets a maximum rate on borrowing for a premium",
        "Sets a minimum rate on a deposit for a premium",
        "Buys a maximum and sells a minimum, keeping the rate in a band",
        "Exchanges fixed-rate for floating-rate interest on a notional principal"
      ],
      cols: ["Cap", "Floor", "Collar", "Swap"],
      answer: [0, 1, 2, 3],
      why: "A cap limits the rate a borrower pays; a floor protects a lender's income; a collar combines a bought cap with a sold floor; a swap exchanges interest payments.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4b-03", o: "g4b", type: "mc", marks: 2, diff: 2,
      stem: "Isla Thorsdottir, treasurer of Dunvessa Co, wants a maximum rate on the company's floating-rate borrowing but finds the premium on a cap too high. She is willing to give up some of the benefit if rates fall a long way. What should she use?",
      options: ["A floor", "A swap to fixed", "An FRA", "A collar"],
      answer: 3,
      wrong: { 0: "A floor protects a lender against falls; on its own it gives a borrower no maximum.", 1: "A swap fixes the rate completely, giving up all the benefit of falls.", 2: "An FRA fixes the rate for one period, giving up all the benefit of falls." },
      why: "A collar buys a cap and sells a floor; the floor premium cuts the cost, and the company gives up gains below the floor.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4b-04", o: "g4b", type: "mc", marks: 2, diff: 1,
      stem: "The price of a short-term interest rate future is quoted as ________. Which words correctly complete this sentence?",
      options: [
        "the annual interest rate",
        "100 minus the annual interest rate",
        "100 plus the annual interest rate",
        "the interest rate for three months"
      ],
      answer: 1,
      wrong: { 0: "Futures are priced so that the price moves the opposite way to the rate.", 2: "Adding the rate would make the price rise with rates.", 3: "The price is based on the annual rate, not a period rate." },
      why: "Pricing at 100 minus the rate means futures prices fall when interest rates rise, as bond prices do.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4b-05", o: "g4b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about a plain vanilla interest rate swap are correct?",
      options: [
        "One party pays a fixed rate and the other a floating rate",
        "The two parties exchange the principal at the start",
        "It can turn floating-rate debt into fixed-rate debt",
        "It is traded on an exchange in standard sizes",
        "The holder can let it lapse if rates move favourably"
      ],
      answer: [0, 2],
      wrong: { 1: "Only interest is exchanged; the principal is notional.", 3: "Swaps are over-the-counter, usually arranged through a bank.", 4: "A swap is binding on both parties; lapsing is a feature of options." },
      why: "A plain vanilla swap exchanges fixed and floating interest on a notional principal, so a firm with floating debt can in effect pay fixed.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4b-06", o: "g4b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) A collar usually costs less than a cap at the same maximum rate. (2) A cap fixes the borrower's interest rate. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: a cap sets a maximum, and below it the borrower pays the lower market rate.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: the premium from selling the floor offsets part of the cap's premium." },
      why: "A collar offsets the cap premium with the floor premium received. A cap limits the rate rather than fixing it.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4b-07", o: "g4b", type: "mc", marks: 2, diff: 3,
      stem: "Morvessa Co has a ten-year floating-rate loan. Its directors now expect rates to rise steadily for several years and want certainty of interest cost. Which derivative is most suitable?",
      options: [
        "A three-month interest rate future",
        "An interest rate floor",
        "A pay-fixed interest rate swap",
        "A 3-6 forward rate agreement"
      ],
      answer: 2,
      wrong: { 0: "Futures are short-term and would need repeated rolling over.", 1: "A floor protects lenders against falls, not borrowers against rises.", 3: "An FRA covers only one short future period." },
      why: "A swap in which Morvessa pays fixed and receives floating converts its loan to a fixed rate for many years, giving the certainty the directors want.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4b-08", o: "g4b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about interest rate derivatives true or false?",
      rows: [
        "A depositor fearing a fall in rates buys interest rate futures.",
        "An interest rate option holder must exercise it at expiry.",
        "Basis risk can make a futures hedge imperfect.",
        "Over-the-counter options can be tailored to the loan's amount and dates."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "If rates fall, futures prices rise, so bought futures gain. An option holder chooses whether to exercise. Futures and cash rates do not move exactly together. OTC options are tailored.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4b-09", o: "g4b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is the main advantage of an interest rate option over a forward rate agreement for a borrower?",
      options: [
        "It has no up-front cost",
        "It is traded on an exchange",
        "It fixes the rate exactly",
        "It protects against rises while keeping the benefit of falls"
      ],
      answer: 3,
      wrong: { 0: "An option costs a premium; it is the FRA that has no up-front cost.", 1: "Many options are over-the-counter, and being traded is not the main advantage.", 2: "It is the FRA that fixes the rate exactly." },
      why: "An option sets a worst-case rate; if market rates fall, the borrower lets it lapse and pays less. The price of this flexibility is the premium.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4b-10", o: "g4b", type: "mc", marks: 2, diff: 3,
      stem: "Aldervane Co has fixed-rate debt at 7% and expects interest rates to fall. Its treasurer, Mira Quispe, wants to benefit from the expected fall without repaying the debt. What should she do?",
      options: [
        "Enter a swap to receive fixed and pay floating",
        "Buy an interest rate cap",
        "Sell interest rate futures",
        "Enter a swap to pay fixed and receive floating"
      ],
      answer: 0,
      wrong: { 1: "A cap protects floating-rate borrowers against rises; Aldervane's rate is fixed.", 2: "Selling futures gains when rates rise, the opposite of what she expects.", 3: "Paying fixed would leave Aldervane with a fixed cost, gaining nothing from falls." },
      why: "Receiving fixed covers the 7% on the debt, leaving Aldervane paying floating, which falls if rates fall.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4b-11", o: "g4b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are drawbacks of hedging a loan with interest rate futures?",
      options: [
        "Standard contract sizes may not match the loan",
        "They carry high counterparty risk",
        "Margin payments tie up cash",
        "They require a large premium",
        "They cannot hedge a rise in rates"
      ],
      answer: [0, 2],
      wrong: { 1: "The clearing house keeps counterparty risk small.", 3: "Premiums are paid on options; futures need margin instead.", 4: "Selling futures hedges a rise in rates." },
      why: "Futures come in fixed sizes and dates, so the hedge rarely matches exactly, and initial and variation margin must be paid as the position moves.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4b-12", o: "g4b", type: "mc", marks: 2, diff: 1,
      stem: "An agreement to exchange fixed-rate interest payments for floating-rate payments on a notional principal is called ________. Which words correctly complete this sentence?",
      options: ["an interest rate swap", "a forward rate agreement", "an interest rate collar", "a currency swap"],
      answer: 0,
      wrong: { 1: "An FRA fixes the rate for one future period, settled as one payment.", 2: "A collar is a cap bought with a floor sold.", 3: "A currency swap exchanges flows in two currencies." },
      why: "An interest rate swap exchanges interest payments, usually fixed for floating, on a notional principal that is never exchanged.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4b-13", o: "g4b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a reason for a company to use an interest rate swap?",
      options: [
        "To change floating-rate debt into fixed-rate debt",
        "To take advantage of a lower relative borrowing cost in one market",
        "To change fixed-rate debt into floating-rate debt",
        "To raise new capital without borrowing"
      ],
      answer: 3,
      wrong: { 0: "Swapping to fixed protects against rises, so this is a reason.", 1: "Firms with different relative advantages can both cut costs by swapping.", 2: "Swapping to floating lets a firm benefit from falls." },
      why: "A swap only exchanges interest payments on a notional amount; it raises no new money.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4b-14", o: "g4b", type: "mc", marks: 2, diff: 2,
      stem: "Tyrquessa Co has a large floating-rate deposit and fears that interest rates will fall, but wants to keep the benefit if they rise. Which derivative should it buy?",
      options: ["An interest rate cap", "An interest rate floor", "Interest rate futures to sell", "A pay-floating swap"],
      answer: 1,
      wrong: { 0: "A cap protects borrowers against rises.", 2: "Selling futures gains when rates rise, so it does not protect a depositor against a fall.", 3: "A pay-floating swap suits fixed-rate borrowers expecting falls, not depositors." },
      why: "A floor guarantees a minimum rate on the deposit; if rates rise, Tyrquessa simply earns the higher market rate. It costs a premium.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4b-15", o: "g4b", type: "match", marks: 2, diff: 3,
      stem: "For each hedger, does the derivative fix the rate or set a limit while keeping some upside?",
      rows: [
        "A borrower who sells interest rate futures",
        "A borrower who buys a cap",
        "A borrower who swaps floating for fixed",
        "A borrower who buys a collar"
      ],
      cols: ["Fixes the rate", "Sets a limit, keeps some upside"],
      answer: [0, 1, 0, 1],
      why: "Futures and swaps lock in a rate, apart from basis risk on futures. A cap sets a maximum and a collar a band, so falls in rates still help, down to the floor for a collar.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4a-16", o: "g4a", type: "mc", marks: 2, diff: 1,
      stem: "Ashby Co has $40m of loans, all at floating rates, and its finance director, Grace, is worried that interest rates will rise over the next two years. Ashby also holds $15m of floating-rate deposits. Grace proposes to replace half of the floating-rate loans with fixed-rate loans as they fall due, so that Ashby has a mix of fixed and floating debt. What is Grace's proposal an example of?",
      options: ["Matching", "Smoothing", "A forward rate agreement", "Netting"],
      answer: 1,
      wrong: { 0: "Matching pairs assets and liabilities on the same kind of rate, such as the $15m of deposits against $15m of floating loans; Grace is changing the mix of debt.", 2: "A forward rate agreement fixes the rate on a notional future loan for one period; it does not change the loans themselves.", 3: "Netting offsets amounts owed between companies in a group, usually in currencies." },
      why: "Smoothing keeps a balance of fixed- and floating-rate borrowing, so a rise in rates affects only part of the debt. It needs no derivative and can be arranged as loans are renewed.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-g4-01", area: "g", o: ["g4a", "g4b"],
      scenario: "Gorvessa Co will need to borrow $15 million in six months' time for six months, at the reference rate plus 1.5%. The finance director, Ximena Rowe, fears that rates will rise before then. Her bank has quoted the FRA rates below. She is also reviewing how the company's long-term debt is managed: about 80% is at floating rates.",
      table: { caption: "Gorvessa Co: FRA quotes", head: ["FRA", "Rates"], rows: [["6-9", "4.95% - 4.65%"], ["6-12", "5.10% - 4.80%"], ["9-12", "5.25% - 4.95%"]] },
      items: [
        {
          id: "mtq-g4-01-1", type: "mc", marks: 2, diff: 1,
          stem: "Gorvessa also expects to place $4 million of surplus cash on deposit from month 6 to month 9. Which FRA and rate would fix the rate on this deposit?",
          options: ["6-9 at 4.65%", "6-9 at 4.95%", "6-12 at 4.80%", "9-12 at 4.95%"],
          answer: 0,
          wrong: { 1: "4.95% is the rate for a borrower; a depositor fixes at the lower rate.", 2: "A 6-12 FRA covers six months, but the deposit lasts three.", 3: "A 9-12 FRA starts in month 9, after the deposit has begun." },
          why: "The deposit runs from month 6 to month 9, so a 6-9 FRA, and a depositor fixes at the lower rate of the quote.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-g4-01-2", type: "mc", marks: 2, diff: 2,
          stem: "Ximena fixes the loan's reference rate with a 6-12 FRA at 5.10%. When the loan starts, the reference rate is 4.20%. What is the FRA settlement? Ignore the timing of the settlement.",
          options: ["Gorvessa pays the bank $67,500", "The bank pays Gorvessa $67,500", "Gorvessa pays the bank $135,000", "Gorvessa pays the bank $33,750"],
          answer: 0,
          wrong: { 1: "The reference rate is below the FRA rate, so the borrower pays the bank, not the other way round.", 2: "This uses the full year instead of the six-month period of the loan.", 3: "This uses three months instead of the six-month period of the loan." },
          why: "Difference = 5.10% - 4.20% = 0.90%; 0.90% x $15,000,000 x 6/12 = $67,500. Below the FRA rate, the borrower pays the bank the difference.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-g4-01-3", type: "num", marks: 2, diff: 2,
          stem: "Ximena fixes the loan's reference rate with a 6-12 FRA at 5.10%. With the FRA in place, what is Gorvessa's total interest cost for the six months, whatever the reference rate turns out to be? Give your answer to the nearest $.",
          answer: { value: 495000, dp: 0, unit: "$" },
          steps: [
            "Effective rate = 5.10% + 1.5% = 6.60%.",
            "Cost = 6.60% x $15,000,000 x 6/12 = $495,000."
          ],
          why: "The FRA fixes the reference rate at 5.10%; adding the 1.5% margin gives the fixed effective rate.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-g4-01-4", type: "mr", marks: 2, diff: 2,
          stem: "Ximena wants a maximum rate on the new loan but to benefit if rates fall. Which TWO would achieve this?",
          options: [
            "A cap bought from the bank",
            "Selling interest rate futures",
            "A collar, buying a cap and selling a floor",
            "The FRA she has taken",
            "A floor bought from the bank"
          ],
          answer: [0, 2],
          wrong: { 1: "Futures lock in the rate, so a fall brings little benefit.", 3: "An FRA fixes the rate both ways.", 4: "A floor protects a lender against falls, giving a borrower no maximum." },
          why: "A cap sets a maximum and lets the borrower pay less if rates fall; a collar does the same down to the floor rate, at a lower premium.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-g4-01-5", type: "mc", marks: 2, diff: 3,
          stem: "Ximena wants to reduce the risk on the long-term debt, 80% of which is floating, while keeping some benefit if rates fall. Which approach is most suitable?",
          options: [
            "Swap part of the floating debt to fixed, moving towards a fixed and floating balance",
            "Swap all the floating debt to fixed",
            "Take a series of FRAs on all the debt for ten years",
            "Swap the existing fixed debt to floating"
          ],
          answer: 0,
          wrong: { 1: "Swapping all of it fixes every rate, giving up all benefit of falls.", 2: "FRAs cover single short periods and are not practical for ten years of debt.", 3: "This would make the debt even more floating, adding to the risk." },
          why: "Swapping part of the debt to fixed is smoothing: a rise in rates affects only the remaining floating part, and a fall still helps that part.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
