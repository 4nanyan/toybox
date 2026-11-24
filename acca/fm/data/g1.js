// ACCA FM part G1: Currency and interest rate risk. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FM_DATA = window.ACCA_FM_DATA || {}).g1 = {
  lessons: {
    g1a: {
      cap: "Currency risk",
      tldr: "Currency risk comes in three kinds: transaction (cash flows now), translation (accounts) and economic (long-term value).",
      icon: "globe",
      points: [
        { h: "Transaction risk", t: "**Transaction risk** is the risk that the exchange rate moves between agreeing a deal in a foreign currency and settling it, so the home-currency cash received or paid changes. It is short-term and hits cash." },
        { h: "Who has it", t: "Any business that **buys or sells in a foreign currency** on credit, borrows or lends abroad, or pays foreign dividends or interest. An exporter invoicing in euros loses if the euro weakens before payment arrives." },
        { h: "Translation risk", t: "**Translation risk** is the risk that the home-currency value of a foreign subsidiary's assets, liabilities and profits changes when they are translated for the **group accounts**. It is an accounting effect: no cash moves." },
        { h: "Why translation matters", t: "Reported gearing, net assets and earnings can swing, which may worry investors or break **loan covenants**. It is usually managed by **matching**: funding foreign assets with borrowings in the same currency." },
        { h: "Economic risk", t: "**Economic risk** is the risk that exchange rate movements change the **present value of future cash flows** and the firm's competitive position over the long term. It is the widest and hardest to hedge." },
        { h: "Even domestic firms", t: "A firm that only sells at home still has economic risk if **foreign rivals** become cheaper when its own currency strengthens, or if its suppliers price in a foreign currency." },
        { h: "Managing economic risk", t: "Economic risk is reduced by **diversifying**: production, supply and sales in several countries and currencies, so that a move in one rate is offset elsewhere. Short-term hedges do not remove it." }
      ],
      visual: {
        kind: "compare", title: "The three kinds of currency risk",
        cols: ["What changes", "Time scale", "Cash affected?"],
        rows: [
          { h: "Transaction", cells: ["Home value of a known foreign cash flow", "Short term", "Yes"] },
          { h: "Translation", cells: ["Reported value of foreign assets and profits", "Each reporting date", "No, accounts only"] },
          { h: "Economic", cells: ["Value of all future cash flows", "Long term", "Yes, through competitiveness"] }
        ]
      },
      terms: [
        { t: "Transaction risk", d: "The risk that a change in the exchange rate alters the home-currency value of a foreign currency payment or receipt already agreed." },
        { t: "Translation risk", d: "The risk that changes in exchange rates alter the reported home-currency values of a foreign subsidiary's assets, liabilities and profits in group accounts." },
        { t: "Economic risk", d: "The risk that exchange rate movements reduce the present value of a business's future cash flows by changing its competitive position." }
      ],
      example: {
        scenario: "Corvane Co, based in a dollar country, sells machines to a customer abroad for €500,000, payable in three months. The spot rate today is €1.25 = $1. By the payment date the euro has weakened to €1.30 = $1.",
        steps: [
          "Value of the receipt at today's rate = €500,000 ÷ 1.25 = $400,000.",
          "Value at the payment date = €500,000 ÷ 1.30 = $384,615.",
          "Loss from the move = $400,000 - $384,615 = $15,385.",
          "This is transaction risk: a known foreign currency cash flow lost home-currency value between the sale and the payment."
        ],
        answer: "Corvane receives $15,385 less than it expected when it agreed the sale, because the euro weakened before payment."
      },
      traps: [
        { wrong: "Translation losses are cash losses.", right: "Translation affects reported figures only; no cash changes hands when the accounts are translated." },
        { wrong: "A firm with no foreign sales has no currency risk.", right: "It can still face economic risk from foreign competitors and suppliers." },
        { wrong: "A forward contract removes economic risk.", right: "Forwards fix the rate on known short-term cash flows (transaction risk); economic risk is long-term and needs diversification." },
        { wrong: "Invoicing in the home currency removes all currency risk.", right: "It moves transaction risk to the customer, but the firm keeps economic risk if customers buy less." }
      ],
      check: {
        q: "Which kind of currency risk affects the reported value of a foreign subsidiary's net assets in group accounts?",
        options: ["Transaction risk", "Translation risk", "Economic risk"],
        answer: 1,
        why: "Translation risk arises when a foreign subsidiary's figures are translated into the group's currency for consolidation."
      }
    },
    g1b: {
      cap: "Interest rate risk",
      tldr: "Interest rate risk is the risk that rate changes raise costs or cut income; gap exposure and basis risk show where it comes from.",
      icon: "chart",
      points: [
        { h: "What it is", t: "**Interest rate risk** is the risk that changes in interest rates harm a business: higher costs on **floating-rate** borrowing, or paying an above-market **fixed** rate when rates fall." },
        { h: "Fixed or floating", t: "Floating-rate debt makes interest **cash flows** uncertain. Fixed-rate debt makes the cash flows certain but carries an **opportunity cost** if rates fall, and its fair value changes." },
        { h: "Gap exposure", t: "**Gap exposure** arises when the amounts of interest-sensitive **assets and liabilities** whose rates are reset (or that mature) in the same period differ. Gap analysis groups them by re-pricing date." },
        { h: "Negative and positive gaps", t: "A **negative gap** (more rate-sensitive liabilities than assets in a period) loses when rates **rise**. A **positive gap** (more rate-sensitive assets) loses when rates **fall**." },
        { h: "Basis risk", t: "**Basis risk** arises when assets and liabilities of similar size are both floating but linked to **different reference rates**, which may not move together, so the match is imperfect." },
        { h: "Basis risk in hedges", t: "Basis risk also arises in hedging with **futures**: the futures price and the interest rate being hedged do not move exactly in line before the contract ends, so the hedge is not perfect." },
        { h: "Who is exposed", t: "Exposure is greater with **high gearing**, a high share of floating-rate debt, short-term debt to be refinanced, and thin interest cover. Volatile rates make all of these worse." }
      ],
      visual: {
        kind: "compare", title: "Gap exposure",
        cols: ["Position in a period", "Loses when rates", "Gains when rates"],
        rows: [
          { h: "Negative gap", cells: ["Rate-sensitive liabilities exceed assets", "Rise", "Fall"] },
          { h: "Positive gap", cells: ["Rate-sensitive assets exceed liabilities", "Fall", "Rise"] },
          { h: "Zero gap", cells: ["Equal amounts re-priced together", "Little effect", "Little effect"] }
        ]
      },
      terms: [
        { t: "Interest rate risk", d: "The risk that changes in interest rates increase a business's costs, reduce its income or change the value of its assets and debts." },
        { t: "Gap exposure", d: "The interest rate risk that arises when interest-sensitive assets and liabilities that re-price in the same period are of different amounts." },
        { t: "Negative gap", d: "A period in which interest-sensitive liabilities exceed interest-sensitive assets, so a rise in rates reduces net interest." },
        { t: "Basis risk", d: "The risk that two floating rates, or a hedge and the rate it hedges, do not move exactly in line." }
      ],
      example: {
        scenario: "Brennock Co holds $6 million of deposits and owes $14 million of loans, all at floating rates reset in the next three months. Rates are expected to rise by 0.5% a year.",
        steps: [
          "Gap = rate-sensitive assets - rate-sensitive liabilities = $6m - $14m = -$8m, a negative gap.",
          "A 0.5% rise adds 0.5% x $14m = $70,000 a year to interest paid.",
          "It adds 0.5% x $6m = $30,000 a year to interest received.",
          "Net effect = $8m x 0.5% = $40,000 a year less net interest."
        ],
        answer: "With a negative gap of $8 million, a 0.5% rise in rates cuts Brennock's net interest by about $40,000 a year."
      },
      traps: [
        { wrong: "Fixed-rate debt has no interest rate risk.", right: "Its cash flows are certain, but the firm loses out if market rates fall below its fixed rate." },
        { wrong: "A negative gap gains when rates rise.", right: "More liabilities than assets re-price, so costs rise faster than income: it loses." },
        { wrong: "Two floating rates always move together.", right: "If they follow different reference rates, the spread between them can change: basis risk." },
        { wrong: "Gap exposure compares total assets with total liabilities.", right: "It compares only interest-sensitive items, grouped by when they re-price." }
      ],
      check: {
        q: "A company has more floating-rate liabilities than floating-rate assets re-pricing next quarter. What harms it?",
        options: ["A rise in interest rates", "A fall in interest rates", "No change in interest rates"],
        answer: 0,
        why: "This is a negative gap: a rise in rates raises interest paid by more than interest received."
      }
    }
  },
  questions: [
    // g1a: transaction, translation and economic risk
    {
      id: "g1a-01", o: "g1a", type: "mc", marks: 2, diff: 1,
      stem: "Halvery Co, based in a dollar country, has agreed to buy components from a supplier abroad for ¥40 million, payable in 60 days. Which kind of currency risk does this create?",
      options: ["Translation risk", "Economic risk", "Transaction risk", "Basis risk"],
      answer: 2,
      wrong: { 0: "Translation risk concerns restating a foreign subsidiary's figures in group accounts, not a payment due.", 1: "Economic risk is the long-term effect on the value of all future cash flows, not one known payment.", 3: "Basis risk is about two rates that do not move together, not a single foreign payment." },
      why: "A known foreign currency payment due at a future date has an uncertain home-currency cost until it is settled: this is transaction risk.",
      rev: ["solve", "fact"]
    },
    {
      id: "g1a-02", o: "g1a", type: "match", marks: 2, diff: 2,
      stem: "Match each situation to the kind of currency risk it shows.",
      rows: [
        "A dollar-based group restates the net assets of its euro subsidiary at the year-end rate",
        "A local furniture maker loses sales as imported furniture becomes cheaper",
        "An exporter awaits payment of an invoice for 300,000 Swiss francs",
        "A subsidiary's profits for the year fall when translated at a lower average rate"
      ],
      cols: ["Transaction risk", "Translation risk", "Economic risk"],
      answer: [1, 2, 0, 1],
      why: "Restating a subsidiary's net assets or profits for group accounts is translation risk. Losing competitiveness to imports is economic risk. A foreign currency invoice awaiting payment is transaction risk.",
      rev: ["solve", "fact"]
    },
    {
      id: "g1a-03", o: "g1a", type: "num", marks: 2, diff: 1,
      stem: "Ilsavrent Co agreed a sale for €720,000 when the spot rate was €1.2000 = $1. When the customer paid, the spot rate was €1.2500 = $1. By how much did the dollar value of the receipt fall? Give your answer to the nearest $.",
      answer: { value: 24000, dp: 0, unit: "$" },
      steps: [
        "Value when agreed = €720,000 ÷ 1.2000 = $600,000.",
        "Value when paid = €720,000 ÷ 1.2500 = $576,000.",
        "Fall = $600,000 - $576,000 = $24,000."
      ],
      why: "More euros are needed to buy $1 at the later date, so the euro weakened and the fixed euro receipt is worth fewer dollars: a transaction loss.",
      rev: ["solve", "fact"]
    },
    {
      id: "g1a-04", o: "g1a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about translation risk. (1) A translation loss reduces the group's cash. (2) Translation risk can be reduced by financing a foreign subsidiary with borrowings in its own currency. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: translation affects only the reported figures, not cash.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: foreign-currency borrowings offset the foreign assets when both are translated." },
      why: "Translation is an accounting effect with no cash flow. Matching foreign assets with liabilities in the same currency means a fall in the value of one is offset by a fall in the other.",
      rev: ["solve", "fact"]
    },
    {
      id: "g1a-05", o: "g1a", type: "mc", marks: 2, diff: 2,
      stem: "Oriel Kasimir runs Fendrova Co, which makes bicycles and sells them only in its home country, paying its costs in the home currency. The home currency has strengthened sharply against the currency of a large overseas bicycle maker. Which risk does Fendrova face?",
      options: ["Transaction risk on its sales", "Translation risk on its assets", "No currency risk, as it trades only at home", "Economic risk from the cheaper imports"],
      answer: 3,
      wrong: { 0: "Fendrova invoices and is paid in its home currency, so it has no foreign currency transactions.", 1: "Fendrova has no foreign subsidiary whose figures are translated.", 2: "A firm trading only at home can still lose competitiveness to foreign rivals." },
      why: "A stronger home currency makes the foreign rival's bicycles cheaper at home, threatening Fendrova's sales and future cash flows: economic risk.",
      rev: ["solve", "fact"]
    },
    {
      id: "g1a-06", o: "g1a", type: "mc", marks: 2, diff: 1,
      stem: "The risk that exchange rate movements reduce the present value of a company's future cash flows over the long term is called ________. Which words correctly complete this sentence?",
      options: ["economic risk", "transaction risk", "translation risk", "settlement risk"],
      answer: 0,
      wrong: { 1: "Transaction risk concerns individual known cash flows in the short term.", 2: "Translation risk concerns reported figures in group accounts, not cash flows.", 3: "Settlement risk is the risk that a counterparty fails to pay at settlement." },
      why: "Economic risk is the long-term effect of exchange rate changes on the value of a business's future cash flows and its competitive position.",
      rev: ["solve", "fact"]
    },
    {
      id: "g1a-07", o: "g1a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following create transaction risk for a company based in a dollar country?",
      options: [
        "A loan of ¥500 million with interest paid in yen",
        "Consolidating a subsidiary whose accounts are kept in euros",
        "A rival in another country cutting its prices",
        "An order for goods priced in Swiss francs, payable in 90 days",
        "Selling to a foreign customer with the invoice in dollars"
      ],
      answer: [0, 3],
      wrong: { 1: "Consolidating a subsidiary's accounts creates translation risk, not transaction risk.", 2: "A rival's price cut affects competitiveness; it is not a foreign currency cash flow.", 4: "An invoice in dollars leaves the transaction risk with the customer." },
      why: "Transaction risk arises on known future cash flows in a foreign currency: interest and repayments on a yen loan, and a payment due in Swiss francs.",
      rev: ["solve", "fact"]
    },
    {
      id: "g1a-08", o: "g1a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is the MOST effective way for a company to manage its economic risk?",
      options: [
        "Taking out forward contracts on every invoice",
        "Spreading production and sales across several currencies",
        "Invoicing every customer in its home currency",
        "Borrowing in the currency of its foreign subsidiary"
      ],
      answer: 1,
      wrong: { 0: "Forward contracts fix the rate on known short-term flows; they do not protect long-term competitiveness.", 2: "Home-currency invoicing moves transaction risk to customers, but sales still fall if the currency makes the goods dear.", 3: "Borrowing in the subsidiary's currency mainly reduces translation risk." },
      why: "Economic risk is long-term and broad. Diversifying where the company makes, buys and sells means a movement in one exchange rate is offset elsewhere.",
      rev: ["solve", "fact"]
    },
    {
      id: "g1a-09", o: "g1a", type: "num", marks: 2, diff: 2,
      stem: "Wenvoric Co, a dollar-based company, owes a supplier £250,000, payable in two months. The spot rate today is $1.3400 = £1. If the spot rate on the payment date is $1.3800 = £1, how much more will the payment cost than at today's rate? Give your answer to the nearest $.",
      answer: { value: 10000, dp: 0, unit: "$" },
      steps: [
        "Cost at today's rate = £250,000 x 1.3400 = $335,000.",
        "Cost at the payment date = £250,000 x 1.3800 = $345,000.",
        "Extra cost = $345,000 - $335,000 = $10,000."
      ],
      why: "With the rate quoted in dollars per pound, more dollars per pound means the pound has strengthened, so a pound payment costs more dollars.",
      rev: ["solve", "fact"]
    },
    {
      id: "g1a-10", o: "g1a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about currency risk true or false?",
      rows: [
        "Transaction risk can arise on interest paid on a foreign currency loan.",
        "Economic risk affects only companies that export.",
        "Translation losses are recorded even though no cash leaves the group.",
        "Economic risk can be removed in full with forward contracts."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Foreign currency interest is a known future cash flow, so it carries transaction risk. Translation is an accounting effect. Economic risk reaches domestic firms too and is long-term, so short-term hedges cannot remove it.",
      rev: ["solve", "fact"]
    },
    {
      id: "g1a-11", o: "g1a", type: "mc", marks: 2, diff: 3,
      stem: "Lyndra Co's foreign subsidiary has net assets of 80 million pesos, financed entirely by equity from the parent. The finance director is worried that a fall in the peso will reduce the group's reported net assets and push gearing above a loan covenant limit. What should she recommend?",
      options: [
        "Sell pesos forward each month for the next year",
        "Ask the subsidiary to invoice its customers in dollars",
        "Lead the subsidiary's dividend payments to the parent",
        "Refinance part of the subsidiary with a loan in pesos"
      ],
      answer: 3,
      wrong: { 0: "Monthly forward sales fix rates on cash flows; they do not offset the translated value of the net assets.", 1: "Invoicing in dollars changes the subsidiary's transaction risk, not the translation of its net assets.", 2: "Leading a dividend speeds one cash flow; most of the net assets are still exposed." },
      why: "Translation risk is reduced by matching: a peso loan is a peso liability, so a fall in the peso cuts the translated loan as well as the translated assets.",
      rev: ["solve", "fact"]
    },
    {
      id: "g1a-12", o: "g1a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements about transaction risk is NOT correct?",
      options: [
        "It can lead to gains as well as losses",
        "It arises from cash flows already agreed in a foreign currency",
        "It exists only while a foreign currency amount is outstanding",
        "It arises only when a company invoices in its home currency"
      ],
      answer: 3,
      wrong: { 0: "A favourable movement in the rate gives a gain, so this is correct.", 1: "This is the definition of transaction risk, so it is correct.", 2: "Once the amount is settled the rate no longer matters to that transaction, so this is correct." },
      why: "Transaction risk arises when a company invoices or is invoiced in a foreign currency. Invoicing in the home currency passes the risk to the other party.",
      rev: ["solve", "fact"]
    },
    {
      id: "g1a-13", o: "g1a", type: "mc", marks: 2, diff: 3,
      stem: "Varnoche Co, a dollar-based exporter, invoices customers abroad in euros. Over the past two years the dollar has strengthened steadily against the euro, and Varnoche has hedged every invoice with forward contracts. Profits have still fallen. What is the most likely reason?",
      options: [
        "Forward contracts do not fix the rate on invoiced amounts",
        "Its forward contracts have created translation losses",
        "Economic risk: euro prices are fixed, so each new contract earns fewer dollars",
        "Transaction risk on its home-currency costs has risen"
      ],
      answer: 2,
      wrong: { 0: "Forward contracts do fix the rate on the invoices they cover.", 1: "Forward contracts on invoices do not create translation losses; translation concerns subsidiaries' accounts.", 3: "Costs paid in the home currency carry no transaction risk." },
      why: "Hedging fixes the rate on each invoice, but every new forward is taken at the rate of its day. A steady move erodes the dollar value of euro sales over time: economic risk.",
      rev: ["solve", "fact"]
    },
    {
      id: "g1a-14", o: "g1a", type: "mc", marks: 2, diff: 1,
      stem: "Which kind of currency risk is described as an accounting exposure that affects reported figures but not cash flows?",
      options: ["Economic risk", "Transaction risk", "Credit risk", "Translation risk"],
      answer: 3,
      wrong: { 0: "Economic risk affects future cash flows through competitiveness.", 1: "Transaction risk changes the cash received or paid on a foreign currency deal.", 2: "Credit risk is the risk of a customer or counterparty not paying, not a currency risk." },
      why: "Translation risk arises when foreign figures are restated in the group's currency for reporting; no cash flow changes as a result.",
      rev: ["solve", "fact"]
    },
    {
      id: "g1a-15", o: "g1a", type: "mr", marks: 2, diff: 2,
      stem: "Petrova Hale is finance director of Jessamy Co, which sells in several countries. Which TWO actions would reduce Jessamy's economic risk?",
      options: [
        "Buying materials from suppliers in its main export markets",
        "Hedging next month's receipts with forward contracts",
        "Opening a factory in the country of its largest market",
        "Translating subsidiaries' profits at the closing rate",
        "Asking customers to pay invoices sooner"
      ],
      answer: [0, 2],
      wrong: { 1: "Forward contracts cover short-term transaction risk only.", 3: "The translation rate used is an accounting choice and does not change economic exposure.", 4: "Faster payment shortens transaction exposure but leaves long-term competitiveness exposed." },
      why: "Matching costs and revenues in the same currencies over the long term, through local sourcing and local production, means a rate move changes both sides and the net effect is reduced.",
      rev: ["solve", "fact"]
    },
    // g1b: interest rate risk, gap exposure and basis risk
    {
      id: "g1b-01", o: "g1b", type: "mc", marks: 2, diff: 1,
      stem: "Ostrevan Co has a large bank loan at a floating rate. Which of the following is its main interest rate risk?",
      options: [
        "Interest rates rise, increasing its interest payments",
        "Interest rates fall, so it pays more than the market rate",
        "The bank refuses to change the rate on the loan",
        "The exchange rate moves before the interest is paid"
      ],
      answer: 0,
      wrong: { 1: "Paying above the market when rates fall is the risk of fixed-rate debt.", 2: "A floating rate is reset by the loan terms; the risk is the level it is reset to.", 3: "An exchange rate move is currency risk, not interest rate risk." },
      why: "Floating-rate interest follows market rates, so a rise in rates raises the interest cash paid.",
      rev: ["solve", "fact"]
    },
    {
      id: "g1b-02", o: "g1b", type: "mc", marks: 2, diff: 2,
      stem: "A company has more interest-sensitive liabilities than interest-sensitive assets re-pricing in the next six months. This is a ________ gap, and the company loses if interest rates ________. Which words correctly complete this sentence?",
      options: ["positive; rise", "negative; fall", "negative; rise", "positive; fall"],
      answer: 2,
      wrong: { 0: "More liabilities than assets is a negative gap, not positive.", 1: "It is a negative gap, but a fall in rates reduces its costs more than its income, so it gains.", 3: "A positive gap has more assets than liabilities re-pricing." },
      why: "A negative gap means costs re-price on a larger amount than income, so a rise in rates reduces net interest.",
      rev: ["solve", "fact"]
    },
    {
      id: "g1b-03", o: "g1b", type: "num", marks: 2, diff: 2,
      stem: "Zelvantor Co has the interest-sensitive items below, all re-pricing in the next three months. If interest rates rise by 0.75% a year, by how much will its net interest fall over a year? Give your answer to the nearest $.",
      table: { caption: "Zelvantor Co: items re-pricing in the next three months", head: ["Item", "$m"], rows: [["Floating-rate deposits", "12"], ["Floating-rate bank loans", "30"], ["Short-term loans to be rolled over", "6"]] },
      answer: { value: 180000, dp: 0, unit: "$" },
      steps: [
        "Interest-sensitive liabilities = $30m + $6m = $36m.",
        "Gap = $12m - $36m = -$24m (negative).",
        "Fall in net interest = $24m x 0.75% = $180,000 a year."
      ],
      why: "Loans rolled over in the period re-price too. A negative gap of $24 million loses 0.75% on that amount when rates rise.",
      rev: ["solve", "fact"]
    },
    {
      id: "g1b-04", o: "g1b", type: "mc", marks: 2, diff: 2,
      stem: "Delphine Arrow, treasurer of Pellivar Co, notes that the company's floating-rate deposits earn interest linked to the central bank's base rate, while its floating-rate loans of the same size are linked to an interbank rate. What risk does this create?",
      options: ["Gap exposure", "Basis risk", "Translation risk", "Economic risk"],
      answer: 1,
      wrong: { 0: "The amounts are equal and re-price together, so there is no gap; the problem is the two reference rates.", 2: "Translation risk concerns restating foreign figures, not interest rates.", 3: "Economic risk concerns exchange rates and competitiveness." },
      why: "Basis risk arises when assets and liabilities are linked to different floating rates, which may not move together, so the match is imperfect.",
      rev: ["solve", "fact"]
    },
    {
      id: "g1b-05", o: "g1b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about interest rate risk true or false?",
      rows: [
        "A company with only fixed-rate debt still faces interest rate risk: if market rates fall, it bears an opportunity cost and the fair value of its debt changes.",
        "A positive gap loses when interest rates rise.",
        "Gap analysis groups items by the date their interest rate is reset.",
        "Basis risk can arise when a hedge and the rate it covers move differently."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "Fixed-rate debt loses out when rates fall. A positive gap has more assets re-pricing, so it gains when rates rise. Gap analysis groups by re-pricing date. Basis risk also arises in futures hedging.",
      rev: ["solve", "fact"]
    },
    {
      id: "g1b-06", o: "g1b", type: "mc", marks: 2, diff: 2,
      stem: "Drussel Co borrowed at a fixed rate of 6% for ten years. Market rates for similar loans have since fallen to 4%. Which of the following is correct?",
      options: [
        "Drussel's interest payments have fallen to 4%",
        "Drussel has no interest rate risk, as its rate is fixed",
        "Drussel is paying more than it would on new debt",
        "Drussel's interest cover has fallen because of the change"
      ],
      answer: 2,
      wrong: { 0: "A fixed rate does not change with market rates.", 1: "Fixed-rate debt carries the risk that rates fall below the fixed rate.", 3: "Its interest cost is unchanged, so interest cover has not changed because of rates." },
      why: "Fixed-rate debt gives certain cash flows but an opportunity cost when market rates fall: Drussel pays 6% when new debt costs 4%.",
      rev: ["solve", "fact"]
    },
    {
      id: "g1b-07", o: "g1b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following would increase a company's exposure to rising interest rates?",
      options: [
        "Replacing floating-rate loans with fixed-rate loans",
        "A larger share of its debt due for refinancing next year",
        "Holding more floating-rate deposits",
        "A switch from long-term fixed-rate debt to an overdraft",
        "Repaying part of its borrowing from cash"
      ],
      answer: [1, 3],
      wrong: { 0: "Fixing the rate protects against rises.", 2: "Floating-rate deposits earn more when rates rise, which offsets rising costs.", 4: "Less debt means less exposure to rising rates." },
      why: "Debt refinanced soon will be priced at the new, higher rates, and an overdraft is a floating-rate debt, so both increase exposure to rising rates.",
      rev: ["solve", "fact"]
    },
    {
      id: "g1b-08", o: "g1b", type: "num", marks: 2, diff: 2,
      stem: "Quorrin Co has $20 million of floating-rate loans and $8 million of floating-rate deposits, all re-pricing each quarter. If rates fall by 0.4% a year, by how much will its annual net interest cost change? Give your answer as a positive number to the nearest $.",
      answer: { value: 48000, dp: 0, unit: "$" },
      steps: [
        "Gap = $8m - $20m = -$12m (negative).",
        "A fall in rates cuts interest paid by more than interest received.",
        "Change = $12m x 0.4% = $48,000 a year (a saving)."
      ],
      why: "With a negative gap, a fall in rates reduces the net interest cost by the gap times the change in rate.",
      rev: ["solve", "fact"]
    },
    {
      id: "g1b-09", o: "g1b", type: "mc", marks: 2, diff: 3,
      stem: "Mavrent Co hedges a future floating-rate loan with interest rate futures. When the loan starts, the futures price has not moved exactly in line with the loan's interest rate, so the hedge gain does not fully cover the extra interest. What is this called?",
      options: ["Gap exposure", "Counterparty risk", "Basis risk", "Refinancing risk"],
      answer: 2,
      wrong: { 0: "Gap exposure concerns unequal amounts of assets and liabilities re-pricing in a period.", 1: "Counterparty risk is the risk of the other party defaulting; exchange-traded futures have a clearing house.", 3: "Refinancing risk is the risk of being unable to renew debt, or only at a much higher rate." },
      why: "Basis risk arises in futures hedging because the futures price and the cash market rate do not move exactly together before the contract ends.",
      rev: ["solve", "fact"]
    },
    {
      id: "g1b-10", o: "g1b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following best describes gap exposure?",
      options: [
        "The difference between fixed and floating rates on a company's debt",
        "Unequal amounts of interest-sensitive assets and liabilities re-pricing in a period",
        "The gap between the bid and offer prices of a currency",
        "The difference between the spot rate and the forward rate"
      ],
      answer: 1,
      wrong: { 0: "The fixed-floating difference is a spread, not a gap position.", 2: "A bid-offer spread is the bank's margin on dealing, not interest rate risk.", 3: "The spot-forward difference is a forward premium or discount." },
      why: "Gap exposure measures the mismatch between interest-sensitive assets and liabilities that re-price, or mature, at the same time.",
      rev: ["solve", "fact"]
    },
    {
      id: "g1b-11", o: "g1b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) Floating-rate borrowing makes a company's interest cash flows uncertain. (2) Fixed-rate borrowing protects a company against a fall in interest rates. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: fixed-rate debt protects against a rise, and loses out on a fall.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: floating interest follows market rates." },
      why: "Floating interest moves with market rates, so cash flows are uncertain. Fixed-rate debt protects against rises; when rates fall the borrower still pays the higher fixed rate.",
      rev: ["solve", "fact"]
    },
    {
      id: "g1b-12", o: "g1b", type: "mc", marks: 2, diff: 3,
      stem: "Hestrova Co's net assets are financed 70% by debt, mostly an overdraft and three-month loans that are rolled over. Its interest cover is 1.8 times. Which conclusion is the MOST justified?",
      options: [
        "Its exposure to rising rates is high",
        "Its exposure is low, because short-term debt is cheap",
        "Its exposure is only a translation matter",
        "Its exposure is low, because the gap is positive"
      ],
      answer: 0,
      wrong: { 1: "Cheap short-term debt is re-priced often, so rising rates feed through at once.", 2: "Translation concerns exchange rates and foreign subsidiaries, not interest costs.", 3: "Floating debt with few matching assets gives a negative gap, not a positive one." },
      why: "High gearing, mostly floating or short-term debt and thin interest cover all mean a rise in rates quickly raises costs and could leave interest hard to pay.",
      rev: ["solve", "fact"]
    },
    {
      id: "g1b-13", o: "g1b", type: "match", marks: 2, diff: 2,
      stem: "Match each position to the change in interest rates that would harm it.",
      rows: [
        "A company with fixed-rate debt and no floating items",
        "A bank with more floating-rate loans to customers than floating-rate deposits",
        "A company with a negative gap for the coming quarter",
        "An investor holding floating-rate notes"
      ],
      cols: ["A rise in rates", "A fall in rates"],
      answer: [1, 1, 0, 1],
      why: "Fixed-rate debt loses out when rates fall. A bank's loans are its assets, so more floating loans than deposits is a positive gap, harmed by a fall. A negative gap is harmed by a rise. Floating-rate notes pay less when rates fall.",
      rev: ["solve", "fact"]
    },
    {
      id: "g1b-14", o: "g1b", type: "mc", marks: 2, diff: 2,
      stem: "Fenzaro Co has more floating-rate liabilities than floating-rate assets re-pricing each quarter. Which of the following would NOT reduce its gap exposure?",
      options: [
        "Matching floating-rate loans with floating-rate deposits of the same size",
        "Arranging for assets and liabilities to re-price on the same dates",
        "Increasing floating-rate borrowing to buy fixed-rate investments",
        "Converting part of a floating-rate loan to a fixed rate"
      ],
      answer: 2,
      wrong: { 0: "Equal floating assets and liabilities narrow the gap.", 1: "Re-pricing on the same dates is what removes the gap.", 3: "Fixing part of the loan reduces the floating liabilities that create a negative gap." },
      why: "Borrowing more at floating rates to hold fixed-rate assets adds interest-sensitive liabilities without matching assets, widening a negative gap.",
      rev: ["solve", "fact"]
    },
    {
      id: "g1b-15", o: "g1b", type: "mr", marks: 2, diff: 3,
      stem: "Imogen Vale is preparing a gap analysis for Quarmiden Co, whose interest-sensitive items re-price as shown below. Which TWO statements are correct?",
      table: { caption: "Quarmiden Co: items re-pricing ($m)", head: ["Re-pricing in", "Rate-sensitive assets", "Rate-sensitive liabilities"], rows: [["Month 1", "10", "4"], ["Months 2-3", "3", "12"]] },
      options: [
        "In month 1, Quarmiden gains if interest rates rise",
        "In months 2-3, Quarmiden has a positive gap",
        "Over the three months as a whole, rate-sensitive liabilities exceed rate-sensitive assets by $3m",
        "Quarmiden's exposure can be judged from the three-month totals alone",
        "Quarmiden faces basis risk because the amounts in each period differ"
      ],
      answer: [0, 2],
      wrong: { 1: "In months 2-3 liabilities of $12m exceed assets of $3m: a negative gap of $9m.", 3: "The totals hide a positive gap in month 1 and a larger negative gap later; the timing of re-pricing matters.", 4: "Unequal amounts re-pricing are gap exposure; basis risk concerns different reference rates." },
      why: "Month 1 has a positive gap of $6m, so a rise in rates adds more to income than to cost. Across the three months, liabilities of $16m exceed assets of $13m by $3m. Gap analysis groups items by re-pricing period.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1a-16", o: "g1a", type: "match", marks: 2, diff: 2,
      stem: "Carrow Co, based in the US, has identified three currency issues. (1) A German customer will pay it €3m in 60 days. (2) Its Brazilian subsidiary's net assets are retranslated into dollars at each year end for the group accounts. (3) A Japanese rival's costs will fall if the yen weakens, letting it cut its prices in Carrow's home market, although Carrow itself has no yen dealings. Match each issue to the currency risk it shows.",
      rows: ["Issue 1: the €3m receipt", "Issue 2: the Brazilian subsidiary", "Issue 3: the Japanese rival"],
      cols: ["Transaction risk", "Translation risk", "Economic risk"],
      answer: [0, 1, 2],
      why: "Transaction risk: a known future cash flow in a foreign currency. Translation risk: the reported value of foreign net assets changes on retranslation, with no cash flow. Economic risk: long-term competitiveness changes with exchange rates, even without foreign dealings.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-g1-01", area: "g", o: ["g1a", "g1b"],
      scenario: "Vexmorin Co is based in a dollar country. It makes garden tools at home and sells about 40% of them in Europe, invoiced in euros on 60-day credit; its main rival makes similar tools in Europe. It owns a sales subsidiary in Europe whose net assets of €15 million are financed by equity from the parent. Vexmorin's own borrowings, shown below, are all in dollars. Its board has asked the treasurer, Anton Mendaro, to report on the company's currency and interest rate risks.",
      table: { caption: "Vexmorin Co: interest-sensitive items re-pricing in the next three months", head: ["Item", "$m"], rows: [["Floating-rate bank loan (interbank rate plus 2%)", "22"], ["Overdraft (base rate plus 3%)", "4"], ["Floating-rate deposits (base rate)", "9"]] },
      items: [
        {
          id: "mtq-g1-01-1", type: "match", marks: 2, diff: 2,
          stem: "Match each of Vexmorin's exposures to the kind of currency risk it creates.",
          rows: [
            "Euro invoices awaiting payment from European customers",
            "Reporting the European subsidiary's net assets in the group accounts",
            "The European rival's prices becoming cheaper in dollars"
          ],
          cols: ["Transaction risk", "Translation risk", "Economic risk"],
          answer: [0, 1, 2],
          why: "Invoices awaiting payment are known foreign cash flows (transaction). Restating the subsidiary's net assets is translation. A rival's changing competitiveness is economic risk.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-g1-01-2", type: "num", marks: 2, diff: 2,
          stem: "What is Vexmorin's interest rate gap for the next three months? Give your answer in $ million as a positive number, to the nearest whole number.",
          answer: { value: 17, dp: 0, unit: "$m" },
          steps: [
            "Interest-sensitive liabilities = $22m + $4m = $26m.",
            "Interest-sensitive assets = $9m.",
            "Gap = $9m - $26m = -$17m: a negative gap of $17 million."
          ],
          why: "The overdraft re-prices with the base rate, so it is interest-sensitive. The gap is assets less liabilities re-pricing in the period.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-g1-01-3", type: "mc", marks: 2, diff: 2,
          stem: "Which change in interest rates would harm Vexmorin, and why?",
          options: [
            "A fall, because its deposits would earn less",
            "A rise, because more liabilities than assets re-price",
            "A rise, because its deposits would earn more",
            "A fall, because its gap is positive"
          ],
          answer: 1,
          wrong: { 0: "Deposits would earn less, but loan costs would fall by more, so a fall helps.", 2: "Deposits earning more is a benefit; the net effect of a rise is a loss.", 3: "The gap is negative, not positive." },
          why: "With a negative gap, a rise in rates adds more to interest paid than to interest received.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-g1-01-4", type: "mr", marks: 2, diff: 3,
          stem: "Anton is considering ways to narrow Vexmorin's interest rate gap for the next three months. Which TWO actions would narrow it?",
          options: [
            "Fixing the rate on $10m of the bank loan",
            "Using $4m of the deposits to repay the overdraft",
            "Replacing the overdraft with a three-year fixed-rate term loan",
            "Moving the deposits into a three-year fixed-rate bond",
            "Invoicing European customers in dollars"
          ],
          answer: [0, 2],
          wrong: { 1: "Rate-sensitive assets and liabilities both fall by $4m, so the gap is unchanged.", 3: "This removes rate-sensitive assets, widening the gap.", 4: "Invoicing in dollars manages currency risk, not the interest rate gap." },
          why: "Vexmorin has more rate-sensitive liabilities than assets. Moving part of the borrowing to fixed rates takes it out of the items that re-price, so the gap narrows.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-g1-01-5", type: "mc", marks: 2, diff: 2,
          stem: "Which action would best reduce Vexmorin's translation risk on its European subsidiary?",
          options: [
            "Invoicing European customers in dollars",
            "Buying forward the euros due from customers",
            "Financing part of the subsidiary with a euro loan",
            "Fixing the rate on the dollar bank loan"
          ],
          answer: 2,
          wrong: { 0: "Invoicing in dollars moves transaction risk to customers; the subsidiary's net assets are still in euros.", 1: "Vexmorin receives euros, so it would sell them forward, and that covers transaction risk only.", 3: "Fixing the dollar loan rate manages interest rate risk, not currency risk." },
          why: "A euro loan is a euro liability that offsets the subsidiary's euro assets when both are translated: matching.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
