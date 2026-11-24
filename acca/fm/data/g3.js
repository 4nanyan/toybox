// ACCA FM part G3: Hedging currency risk. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FM_DATA = window.ACCA_FM_DATA || {}).g3 = {
  lessons: {
    g3a: {
      cap: "Basic currency hedges",
      tldr: "Before any bank product: choose the invoice currency, net and match flows, time payments and match assets with liabilities.",
      icon: "shield",
      points: [
        { h: "Invoice currency", t: "Invoicing in the **home currency** passes transaction risk to the customer, but may cost sales if rivals invoice in the customer's currency. Either side bears the risk; it cannot vanish." },
        { h: "Bilateral and multilateral netting", t: "**Netting** sets off amounts owed between companies in a group so only the **net** balance is paid. With many subsidiaries, a central treasury nets all balances (multilateral netting), cutting conversion costs and amounts exposed." },
        { h: "Matching", t: "**Matching** uses receipts in a currency to pay amounts due in the **same currency** around the same date, often through a currency bank account. Only the unmatched net amount needs hedging." },
        { h: "Leading and lagging", t: "**Leading** is paying early; **lagging** is paying late. A firm that expects a currency to strengthen leads payments in it; one that expects it to weaken lags them. It is a bet on the rate, and leading costs interest." },
        { h: "The cost of leading", t: "Paying early means finding the cash now (borrowing or losing interest). Compare the **early-payment discount** and the expected rate with the cost of the money, and with the hedged cost of paying later." },
        { h: "Asset and liability management", t: "Financing foreign **assets** with **liabilities** in the same currency (a foreign loan for a foreign factory) means rate moves change both sides alike. It reduces translation risk and, as income repays the loan, economic risk." },
        { h: "Do nothing?", t: "Small or very short exposures, or ones that offset naturally, may be left unhedged. Over time gains and losses may cancel, but one large loss can still hurt." }
      ],
      visual: {
        kind: "flow", title: "Multilateral netting",
        steps: [
          { h: "Collect balances", t: "Each subsidiary reports what it owes and is owed" },
          { h: "One currency", t: "Convert balances at an agreed rate" },
          { h: "Net each one", t: "Receipts less payments per subsidiary" },
          { h: "Settle the nets", t: "Only net payers pay; only net receivers receive" }
        ]
      },
      terms: [
        { t: "Netting", d: "Setting off amounts that group companies owe each other so that only the net balances are paid." },
        { t: "Multilateral netting", d: "Netting the balances of several group companies at once, usually through a central treasury." },
        { t: "Matching", d: "Using receipts in a foreign currency to meet payments in the same currency due at about the same time." },
        { t: "Leading", d: "Making a payment earlier than it is due, usually because the currency is expected to strengthen." },
        { t: "Lagging", d: "Delaying a payment as long as allowed, usually because the currency is expected to weaken." }
      ],
      example: {
        scenario: "Four companies in the Orsino group owe each other the amounts below ($000): A owes B 300 and C 150; B owes C 200 and D 100; C owes D 400; D owes A 250.",
        steps: [
          "A: receives 250, pays 450, so pays a net 200.",
          "B: receives 300, pays 300, so nothing.",
          "C: receives 350, pays 400, so pays a net 50.",
          "D: receives 500, pays 250, so receives a net 250. Check: 200 + 50 = 250."
        ],
        answer: "Netting cuts six payments totalling $1,400,000 to two payments of $250,000 in all, saving dealing costs and exposure."
      },
      traps: [
        { wrong: "Invoicing in the home currency removes currency risk.", right: "It moves transaction risk to the customer; economic risk stays." },
        { wrong: "Lead payments in a currency expected to weaken.", right: "Lag them: a weaker currency is cheaper to buy later." },
        { wrong: "Leading is free.", right: "Paying early costs the interest on the money used." },
        { wrong: "Matching needs no other hedge.", right: "Only matched amounts are covered; the net balance remains exposed." }
      ],
      check: {
        q: "A company receives €400,000 and pays €250,000, both in three months. How much is exposed after matching?",
        options: ["€150,000 receivable", "€250,000 payable", "€650,000 in total"],
        answer: 0,
        why: "The payment is met from the receipt, leaving a net €150,000 to receive and hedge."
      }
    },
    g3b: {
      cap: "Forwards, money market",
      tldr: "A forward contract fixes today the rate for a future date; a money market hedge builds the same effect with a loan, a deposit and spot.",
      icon: "lock",
      points: [
        { h: "Forward contract", t: "A **forward exchange contract** is a binding deal with a bank to exchange a set amount of currency at a **rate fixed today** on a set future date. It removes transaction risk on that amount." },
        { h: "Two-way quotes", t: "Banks quote a spread, e.g. **€1.1950 - €1.2010 = $1**. The bank always gives the rate worse for the customer: converting € to $, divide by the **higher** figure; buying € with $, divide by the **lower**." },
        { h: "Money market hedge: receipt", t: "To fix a foreign **receipt**: **borrow** the foreign currency now (the amount that grows to the receipt), convert it at spot, and **deposit** the home currency. The receipt repays the loan." },
        { h: "Money market hedge: payment", t: "To fix a foreign **payment**: **deposit** now the foreign amount that grows to the payment, buying it at spot with home currency **borrowed** (or taken from cash). The deposit pays the supplier." },
        { h: "Period rates", t: "Annual interest rates are scaled to the period: **three months = annual ÷ 4**, six months = annual ÷ 2. Borrowing rates are above deposit rates: use the right one." },
        { h: "The result", t: "Both hedges give a **certain** home-currency amount. If IRP held exactly with no spreads, they would give the same result; in practice compare and pick the better." },
        { h: "Effective forward rate", t: "A money market hedge gives an implied rate: foreign amount ÷ home amount. Compare it directly with the forward rate quoted." }
      ],
      visual: {
        kind: "flow", title: "Money market hedge for a foreign receipt",
        steps: [
          { h: "Borrow foreign now", t: "Receipt ÷ (1 + foreign borrowing rate for the period)" },
          { h: "Convert at spot", t: "Use the spot rate worse for you" },
          { h: "Deposit home currency", t: "Earn the home deposit rate for the period" },
          { h: "Receipt repays loan", t: "Home deposit plus interest is the hedged amount" }
        ]
      },
      terms: [
        { t: "Forward exchange contract", d: "A binding agreement to exchange a set amount of one currency for another at a rate fixed today, on a set future date." },
        { t: "Money market hedge", d: "Fixing the home value of a future foreign cash flow by borrowing or depositing now and converting at today's spot rate." },
        { t: "Bid-offer spread", d: "The difference between the two rates a bank quotes, its margin for buying and selling a currency." }
      ],
      example: {
        scenario: "Pentravis Co, a dollar company, will receive €1,500,000 in six months. Spot is €1.2000 - €1.2040 = $1. It can borrow euros at 4% a year and deposit dollars at 3% a year.",
        steps: [
          "Six-month rates: borrow euros at 2%, deposit dollars at 1.5%.",
          "Borrow €1,500,000 ÷ 1.02 = €1,470,588 now; the receipt will repay it with interest.",
          "Convert at the higher spot figure: €1,470,588 ÷ 1.2040 = $1,221,419.",
          "Deposit for six months: $1,221,419 x 1.015 = $1,239,740."
        ],
        answer: "The money market hedge fixes the receipt at $1,239,740 in six months, an effective rate of about €1.2099 = $1."
      },
      traps: [
        { wrong: "Use annual interest rates for a six-month hedge.", right: "Halve them for six months; divide by 4 for three." },
        { wrong: "Borrow the full receipt in a money market hedge.", right: "Borrow its present value, so the receipt repays loan plus interest." },
        { wrong: "Divide by the lower rate when converting € to $.", right: "The bank gives fewer dollars: divide by the higher figure." },
        { wrong: "A forward lets you walk away if spot is better.", right: "It is binding: a forward has no upside." }
      ],
      check: {
        q: "A dollar company must pay €300,000 in three months. In a money market hedge, what does it do now?",
        options: ["Borrow euros and sell them for dollars", "Buy euros at spot and deposit them", "Sell euros forward"],
        answer: 1,
        why: "For a payment it deposits euros now so the deposit grows to the amount due, buying them at spot with dollars."
      }
    },
    g3c: {
      cap: "Choosing a hedge",
      tldr: "Compare hedges on the cash result, cost, certainty, flexibility and practicality, and against the risk of not hedging.",
      icon: "scale",
      points: [
        { h: "Compare the outcome", t: "Work out the **home-currency amount** each hedge fixes and pick the best: the most received, or the least paid. Ignore the spot rate on the day, which is unknown today." },
        { h: "Forward contracts", t: "Simple, tailored to the amount and date, and widely available. But **binding**: no gain if the rate moves favourably, and a problem if the foreign flow is late or never comes." },
        { h: "Money market hedges", t: "Useful where **no forward market** exists, or where its result is better. But they need borrowing capacity, use up credit lines, and are more work to set up." },
        { h: "Internal methods first", t: "Netting, matching and invoicing choices are **cheap**: they reduce the amount needing a bank hedge. Leading and lagging cost interest and are bets on the rate." },
        { h: "The risk of doing nothing", t: "Leaving a flow unhedged keeps both the **upside and the downside**. It suits small amounts or firms that can bear losses; a large exposure can wipe out a contract's margin." },
        { h: "Fit the attitude to risk", t: "A firm that wants **certainty** fixes the rate; one that wants to keep upside may prefer options (G3c), which cost a premium." }
      ],
      visual: {
        kind: "compare", title: "Traditional currency hedges compared",
        cols: ["Fixes the rate?", "Main cost", "Main drawback"],
        rows: [
          { h: "Home-currency invoice", cells: ["Yes, for the seller", "Possible lost sales", "Customer bears the risk"] },
          { h: "Netting and matching", cells: ["On matched amounts", "Admin and systems", "Only covers offsetting flows"] },
          { h: "Leading and lagging", cells: ["No", "Interest, lost goodwill", "A bet on the rate"] },
          { h: "Forward contract", cells: ["Yes", "Bank's spread", "Binding, no upside"] },
          { h: "Money market hedge", cells: ["Yes", "Interest spreads", "Needs borrowing capacity"] }
        ]
      },
      terms: [
        { t: "Hedging", d: "Taking action to reduce or remove the risk of loss from a future change in a price, such as an exchange rate." },
        { t: "Option date forward", d: "A forward contract that can be settled on any date within a set period, used when the exact date of a flow is not known." },
        { t: "Effective exchange rate", d: "The rate a hedge actually gives: the foreign amount divided by the home-currency amount it fixes." }
      ],
      example: {
        scenario: "Wrexova Co will receive €1,000,000 in three months. The three-month forward is €1.1900 - €1.1960 = $1. Spot is €1.1750 - €1.1800 = $1; it can borrow euros at 4.8% a year and deposit dollars at 2.4% a year.",
        steps: [
          "Forward: €1,000,000 ÷ 1.1960 = $836,120.",
          "Money market: borrow €1,000,000 ÷ 1.012 = €988,142 now.",
          "Convert: €988,142 ÷ 1.1800 = $837,409; deposit at 0.6% for three months = $842,433.",
          "Money market hedge gives $842,433 - $836,120 = $6,313 more."
        ],
        answer: "Wrexova should use the money market hedge, provided it has the borrowing capacity; both fix the outcome."
      },
      traps: [
        { wrong: "Compare a hedge with the spot rate on the day.", right: "That rate is unknown when deciding; compare the hedges with each other and with the risk of not hedging." },
        { wrong: "A forward always beats a money market hedge.", right: "Spreads and interest rates differ: work both out." },
        { wrong: "Doing nothing is free.", right: "It costs nothing up front but keeps the full risk of loss." },
        { wrong: "Hedging guarantees the best outcome.", right: "It gives certainty; the rate on the day may have been better." }
      ],
      check: {
        q: "A forward hedge fixes a receipt at $500,000 and a money market hedge at $504,000. Which is better for the receiver?",
        options: ["The forward contract", "The money market hedge", "Neither, as both fix the rate"],
        answer: 1,
        why: "Both give certainty, so the receiver picks the larger fixed amount: $504,000."
      }
    },
    g3d: {
      cap: "Currency derivatives",
      tldr: "Futures fix rates through an exchange, options keep the upside for a premium, and swaps cover long-term flows.",
      icon: "layers",
      points: [
        { h: "Currency futures", t: "**Futures** are standardised, exchange-traded contracts to buy or sell a set amount of currency at a set rate on a set date. They are closed out before delivery; the gain or loss offsets the movement in spot." },
        { h: "How futures work", t: "A clearing house stands between buyer and seller, so **counterparty risk is small**. An initial **margin** is paid, and gains and losses are settled daily (marked to market) through variation margin." },
        { h: "Futures drawbacks", t: "Contract sizes and dates are **fixed**, so the hedge rarely matches the exposure exactly, and **basis risk** means the hedge is imperfect. Margins tie up cash." },
        { h: "Currency options", t: "An **option** gives the right, **not the obligation**, to buy (call) or sell (put) currency at a set **strike** rate. The holder pays a **premium** up front and lets the option lapse if spot is better." },
        { h: "When options suit", t: "Options protect against loss but keep the **upside**, so they suit **uncertain** flows such as a tender that may not be won. Exchange-traded options are standard; over-the-counter ones are tailored but cost more." },
        { h: "Currency swaps", t: "In a **currency swap**, two parties exchange principal in two currencies, pay each other's interest, and swap the principal back at the end, usually at the original rate. They hedge **long-term** flows." },
        { h: "Using swaps", t: "A swap can give a firm a foreign currency loan to match a foreign investment, or access a market where it is unknown, often more cheaply than borrowing there directly." }
      ],
      visual: {
        kind: "compare", title: "Currency derivatives compared",
        cols: ["Traded", "Obligation?", "Best for"],
        rows: [
          { h: "Futures", cells: ["Exchange, standard sizes", "Yes", "Fixing short-term rates"] },
          { h: "Traded options", cells: ["Exchange, standard sizes", "Holder's choice", "Uncertain flows, keeping upside"] },
          { h: "OTC options", cells: ["Bank, tailored", "Holder's choice", "Exact amounts and dates"] },
          { h: "Currency swaps", cells: ["Bank or counterparty", "Yes", "Long-term flows and loans"] }
        ]
      },
      terms: [
        { t: "Currency future", d: "A standard exchange-traded contract to buy or sell a set amount of currency at a set rate on a set date." },
        { t: "Margin", d: "Cash a futures trader must lodge with the exchange: an initial amount, then daily payments to cover losses." },
        { t: "Currency option", d: "A right, but not an obligation, to buy or sell currency at a set rate on or before a set date, bought for a premium." },
        { t: "Option premium", d: "The price paid up front by the buyer of an option, which is not returned whether or not the option is used." },
        { t: "Currency swap", d: "An agreement to exchange principal and interest payments in two currencies over a period, and to swap the principal back at the end." },
        { t: "Over-the-counter", d: "Arranged directly with a bank and tailored to the customer, rather than traded in standard form on an exchange." }
      ],
      traps: [
        { wrong: "An option holder must exercise.", right: "The holder chooses, and lets it lapse if spot is better." },
        { wrong: "Futures match any amount exactly.", right: "Contract sizes are standard, so some of the exposure may be over- or under-hedged." },
        { wrong: "Futures carry high counterparty risk.", right: "The clearing house makes counterparty risk small; margins are the price." },
        { wrong: "A currency swap only exchanges interest.", right: "It also exchanges principal at the start and swaps it back at the end." }
      ],
      check: {
        q: "Which currency derivative gives protection against a loss while keeping the gain if the rate moves favourably?",
        options: ["A currency future", "A currency option", "A currency swap"],
        answer: 1,
        why: "An option is a right, not an obligation, so the holder lets it lapse when spot is better, at the cost of the premium."
      }
    }
  },
  questions: [
    // g3a: invoicing, netting and matching, leading and lagging, asset and liability management
    {
      id: "g3a-01", o: "g3a", type: "mc", marks: 2, diff: 1,
      stem: "Drevandale Co, a dollar company, agrees to sell goods to a customer abroad and to invoice in dollars. What is the effect on transaction risk?",
      options: [
        "The customer bears the transaction risk",
        "Drevandale bears all of the transaction risk",
        "The risk is shared equally",
        "The transaction risk is removed for both parties"
      ],
      answer: 0,
      wrong: { 1: "Drevandale receives a fixed number of dollars, so it bears no transaction risk.", 2: "Nothing in the deal shares the risk; it falls wholly on the one paying in a foreign currency.", 3: "The customer must still buy dollars at an unknown future rate." },
      why: "Invoicing in the seller's home currency passes transaction risk to the buyer, who must convert its own currency into dollars at the payment date.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3a-02", o: "g3a", type: "mc", marks: 2, diff: 1,
      stem: "The four companies of the Tressel group owe each other the amounts below. Under multilateral netting, what is company C's net settlement?",
      table: { caption: "Tressel group: balances owed ($000)", head: ["Payer", "Receiver", "Amount"], rows: [["A", "B", 280], ["A", "C", 120], ["B", "C", 190], ["B", "D", 110], ["C", "D", 420], ["D", "A", 230]] },
      options: ["C receives a net $110,000", "C pays a net $110,000", "C pays $420,000", "C receives a net $300,000"],
      answer: 1,
      wrong: { 0: "C's payments of $420,000 exceed its receipts of $310,000, so C pays the net amount, not receives it.", 2: "This is C's gross payment to D; netting sets C's receipts against it.", 3: "This is D's net receipt, not C's position." },
      why: "C receives 120 from A + 190 from B = $310,000 and pays $420,000 to D, so it pays a net $110,000. Netting sets each company's receipts against its payments.",
      rev: ['solve', 'fact']
    },
    {
      id: "g3a-03", o: "g3a", type: "mc", marks: 2, diff: 2,
      stem: "Hallovane Co, a dollar company, must pay a supplier in pesos in three months. The treasurer expects the peso to weaken sharply against the dollar. What should Hallovane do?",
      options: [
        "Lead the payment",
        "Lag the payment",
        "Invoice the supplier in pesos",
        "Buy pesos now and hold them"
      ],
      answer: 1,
      wrong: { 0: "Paying early would buy pesos before they become cheaper.", 2: "The supplier invoices Hallovane, not the other way round, and the invoice is already in pesos.", 3: "Buying now is the same as leading: it gives up the expected fall." },
      why: "If the peso is expected to weaken, each peso will cost fewer dollars later, so Hallovane delays (lags) the payment as long as the terms allow.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3a-04", o: "g3a", type: "match", marks: 2, diff: 2,
      stem: "Match each action to the basic method of managing currency risk it uses.",
      rows: [
        "Paying euro supplier invoices from a euro bank account that receives customers' euro payments",
        "Paying a supplier early because its currency is expected to strengthen",
        "Financing a foreign factory with a loan in the same currency",
        "Settling only the net balances owed between group companies"
      ],
      cols: ["Matching", "Leading and lagging", "Asset and liability management", "Netting"],
      answer: [0, 1, 2, 3],
      why: "Using currency receipts to pay currency debts is matching; paying early on a forecast is leading; matching foreign assets with foreign liabilities is asset and liability management; settling net balances is netting.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3a-05", o: "g3a", type: "num", marks: 2, diff: 2,
      stem: "Kestravo Co, a dollar company, will receive €800,000 from customers and pay €550,000 to suppliers, both in three months. It matches the two flows and hedges the rest with a three-month forward at €1.2500 = $1 (the rate that applies). How many dollars does the forward fix? Give your answer to the nearest $.",
      answer: { value: 200000, dp: 0, unit: "$" },
      steps: [
        "Net euro receipt after matching = €800,000 - €550,000 = €250,000.",
        "Dollars fixed = €250,000 ÷ 1.2500 = $200,000."
      ],
      why: "Matching uses the euro receipts to pay the euro debts, so only the net €250,000 needs a forward contract.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3a-06", o: "g3a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about netting. (1) Netting reduces the bank charges paid on converting currencies. (2) Netting removes the need to hedge any group-wide currency exposure. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: net balances can still be in foreign currencies and exposed.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: fewer and smaller payments mean fewer conversions." },
      why: "Netting cuts the number and size of payments, so less currency is bought and sold, but any net balance owed with outside parties or in a foreign currency remains exposed.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3a-07", o: "g3a", type: "num", marks: 2, diff: 3,
      stem: "Varnox Co, a dollar company, owes €200,000 in three months. If it pays now, the supplier gives a 1.5% discount. Spot is €1.1800 = $1, Varnox would borrow dollars at 6% a year simple interest (1.5% for the three months) to pay now, and the three-month forward rate is €1.1720 = $1. By how much is leading the payment cheaper than paying in three months with a forward, measured in dollars at the end of three months? Give your answer to the nearest $.",
      answer: { value: 1195, dp: 0, unit: "$" },
      steps: [
        "Pay now: €200,000 x 0.985 = €197,000 ÷ 1.1800 = $166,949.",
        "Cost at three months with interest = $166,949 x (1 + 0.06 ÷ 4) = $169,453.",
        "Pay later with a forward: €200,000 ÷ 1.1720 = $170,648.",
        "Saving from leading = $170,648 - $169,453 = $1,195."
      ],
      why: "Leading must be judged with the interest cost of paying early. Here the discount outweighs the interest, so leading is slightly cheaper.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3a-08", o: "g3a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are drawbacks of invoicing foreign customers in the home currency?",
      options: [
        "Customers may prefer rivals who invoice in their currency",
        "The seller bears the transaction risk",
        "The seller still has economic risk if its prices become uncompetitive",
        "The seller must arrange forward contracts",
        "The seller loses its bilateral netting"
      ],
      answer: [0, 2],
      wrong: { 1: "Invoicing in the home currency passes transaction risk to the customer.", 3: "With a home-currency invoice, the seller has no foreign flow to hedge.", 4: "Netting concerns balances within a group, not invoicing to outside customers." },
      why: "Home-currency invoicing pushes risk onto customers, which can lose sales, and a strong home currency still makes the goods dearer for them over time.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3a-09", o: "g3a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a benefit of multilateral netting run by a group treasury?",
      options: [
        "Fewer currency conversions and lower bank charges",
        "Less currency in transit between subsidiaries",
        "Better central control of group cash flows",
        "Removal of all exposure to outside suppliers"
      ],
      answer: 3,
      wrong: { 0: "Fewer, smaller payments mean less dealing cost, so this is a benefit.", 1: "Only net balances are paid, so less money moves.", 2: "A central treasury sees and controls the flows, so this is a benefit." },
      why: "Netting works on balances within the group. Amounts owed to outside suppliers in foreign currencies are untouched and still need managing.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3a-10", o: "g3a", type: "mc", marks: 2, diff: 3,
      stem: "Sorrel Brook, treasurer of Glenvaris Co, plans to lag a payment to a supplier in francs because she expects the franc to weaken. Which of the following is the main risk of this plan?",
      options: [
        "Lagging fixes the rate, so Glenvaris loses any gain",
        "Lagging is not allowed between unconnected companies",
        "The franc may strengthen, and late payment may harm the supplier relationship",
        "Lagging creates translation risk"
      ],
      answer: 2,
      wrong: { 0: "Lagging fixes nothing: it leaves the rate open.", 1: "Lagging within the credit terms is allowed with any supplier; beyond them it risks penalties.", 3: "Translation risk concerns group accounts, not the timing of a payment." },
      why: "Leading and lagging are bets on the rate: if the forecast is wrong the payment costs more. Paying late can also lose discounts and goodwill.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3a-11", o: "g3a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about basic currency risk management true or false?",
      rows: [
        "A company expecting a currency to strengthen should lead payments in it.",
        "Matching needs receipts and payments in the same currency at about the same time.",
        "Borrowing in a foreign currency to fund a foreign asset reduces translation risk.",
        "Leading a payment has no cost if the supplier offers no discount."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 0, 1],
      why: "Paying early beats a rise in the currency. Matching needs the same currency and similar timing. A foreign loan offsets a foreign asset when translated. Paying early always uses money that could earn or save interest.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3a-12", o: "g3a", type: "mc", marks: 2, diff: 2,
      stem: "Under bilateral netting, Ravolta Co owes its sister company Bonvessa Co $420,000 and Bonvessa owes Ravolta $260,000. What payment is made?",
      options: [
        "Ravolta pays Bonvessa $680,000",
        "Bonvessa pays Ravolta $160,000",
        "Ravolta pays Bonvessa $420,000 and Bonvessa pays Ravolta $260,000",
        "Ravolta pays Bonvessa $160,000"
      ],
      answer: 3,
      wrong: { 0: "This adds the debts instead of setting one off against the other.", 1: "Ravolta owes the larger amount, so Ravolta pays.", 2: "That is settling both gross amounts, which netting avoids." },
      why: "Bilateral netting sets off the two debts: $420,000 - $260,000 = $160,000, paid by Ravolta, which owes more.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3a-13", o: "g3a", type: "mc", marks: 2, diff: 1,
      stem: "Paying a foreign currency debt earlier than it is due, because the currency is expected to strengthen, is called ________. Which word correctly completes this sentence?",
      options: ["lagging", "netting", "matching", "leading"],
      answer: 3,
      wrong: { 0: "Lagging is paying late.", 1: "Netting sets debts off against each other.", 2: "Matching uses receipts in a currency to meet payments in it." },
      why: "Leading means paying early to avoid paying more if the currency strengthens.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3a-14", o: "g3a", type: "mr", marks: 2, diff: 3,
      stem: "Thorvale Co, a dollar company, is building a factory abroad, priced in dinars and expected to earn dinar revenues for 20 years. Which TWO actions use asset and liability management to reduce its currency risk?",
      options: [
        "Funding the factory with a long-term dinar loan",
        "Selling dinars forward for the next three months",
        "Paying the local contractor in dollars",
        "Repaying the dinar loan from the factory's dinar revenues",
        "Leading all dividend payments from the factory"
      ],
      answer: [0, 3],
      wrong: { 1: "A three-month forward covers short-term flows, not the long-term mismatch.", 2: "Paying in dollars changes who bears risk on one payment; the dinar asset remains.", 4: "Leading dividends is a timing bet, not matching assets with liabilities." },
      why: "A dinar loan matches the dinar asset, and repaying it from dinar income matches cash flows, so movements in the dinar affect both sides.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3a-15", o: "g3a", type: "mc", marks: 2, diff: 2,
      stem: "In a multilateral netting system, the six balances between four group companies total $1.4 million and the net balances to settle total $250,000. What is the main saving?",
      options: [
        "Dealing costs and currency exposure on $1.15 million of payments",
        "Interest on the subsidiaries' bank loans",
        "Translation losses on the subsidiaries' net assets at the year end",
        "The economic risk of the group"
      ],
      answer: 0,
      wrong: { 1: "External bank loans are not affected by intra-group netting.", 2: "Netting settles cash balances; it does not change how net assets are translated.", 3: "Long-term competitiveness is not changed by netting intra-group balances." },
      why: "Only $250,000 moves instead of $1.4 million, so the group avoids converting and exposing $1.15 million of payments.",
      rev: ["solve", "fact"]
    },
    // g3b: forward contracts and money market hedges
    {
      id: "g3b-01", o: "g3b", type: "num", marks: 2, diff: 1,
      stem: "Quendrava Co, a dollar company, will receive €2,400,000 in three months and hedges it with a forward contract. The three-month forward rate is €1.1950 - €1.2010 = $1. How many dollars will Quendrava receive? Give your answer to the nearest $.",
      answer: { value: 1998335, dp: 0, unit: "$" },
      steps: [
        "Converting euros into dollars, the bank gives the rate worse for Quendrava: €1.2010 per $1.",
        "Dollars = €2,400,000 ÷ 1.2010 = $1,998,335."
      ],
      why: "With a euros-per-dollar quote, the customer selling euros divides by the higher figure, so it receives fewer dollars.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3b-02", o: "g3b", type: "mc", marks: 2, diff: 1,
      stem: "Cardovan Co, a dollar company, must pay a supplier €900,000 in three months and takes out a forward contract. The three-month forward rate is €1.1620 - €1.1680 = $1. What will the payment cost?",
      options: ["$770,548", "$774,527", "$1,045,800", "$1,051,200"],
      answer: 1,
      wrong: { 0: "This divides by the higher figure, the rate for selling euros, not buying them.", 2: "This multiplies by the rate instead of dividing.", 3: "This multiplies by the higher figure instead of dividing." },
      why: "Buying euros, Cardovan gets fewer euros per $1, so it divides by the lower figure: €900,000 ÷ 1.1620 = $774,527.",
      rev: ['solve', 'fact']
    },
    {
      id: "g3b-03", o: "g3b", type: "mc", marks: 2, diff: 2,
      stem: "Ashvarra Co, a dollar company, will receive €2,000,000 in six months. Spot is €1.1500 - €1.1540 = $1. It can borrow euros at 5% a year and deposit dollars at 3.2% a year. What does a money market hedge fix the receipt at?",
      options: ["$1,723,860", "$1,717,885", "$1,703,392", "$1,733,102"],
      answer: 1,
      wrong: { 0: "This converts at €1.1500, the rate for buying euros, not selling them.", 2: "This uses the annual interest rates instead of six-month rates.", 3: "This converts the full receipt at spot, leaving out the loan and the deposit." },
      why: "Borrow €2,000,000 ÷ 1.025 = €1,951,220; convert at 1.1540 = $1,690,831; deposit at 1.6% = $1,717,885 (working from unrounded figures).",
      rev: ['solve', 'fact']
    },
    {
      id: "g3b-04", o: "g3b", type: "num", marks: 2, diff: 2,
      stem: "Orvenna Co, a dollar company, must pay €600,000 in three months and uses a money market hedge. Spot is €1.1800 - €1.1840 = $1. It can deposit euros at 2% a year and borrow dollars at 6% a year. What is the dollar cost of the payment in three months' time? Give your answer to the nearest $.",
      answer: { value: 513534, dp: 0, unit: "$" },
      steps: [
        "Three-month rates: euro deposit 0.5%, dollar borrowing 1.5%.",
        "Euros to deposit now = €600,000 ÷ 1.005 = €597,015.",
        "Buy them at the lower figure: €597,015 ÷ 1.1800 = $505,945.",
        "Repay the dollar loan in three months: $505,945 x 1.015 = $513,534."
      ],
      why: "For a payment, deposit the present value of the euros now, bought at spot with borrowed dollars; the loan plus interest is the hedged cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3b-05", o: "g3b", type: "num", marks: 2, diff: 1,
      stem: "Linvarra Co will receive €900,000 in three months and plans a money market hedge. It can borrow euros at 3.6% a year. How many euros should it borrow now? Give your answer to the nearest €.",
      answer: { value: 891972, dp: 0, unit: "€" },
      steps: [
        "Three-month borrowing rate = 3.6% ÷ 4 = 0.9%.",
        "Borrow €900,000 ÷ 1.009 = €891,972."
      ],
      why: "It borrows the present value of the receipt, so the €900,000 received repays the loan and its interest exactly.",
      rev: ['solve', 'fact']
    },
    {
      id: "g3b-06", o: "g3b", type: "mc", marks: 2, diff: 2,
      stem: "A dollar company will receive a foreign currency amount in three months. Which of the following describes a money market hedge?",
      options: [
        "Borrow the foreign currency now, convert it to dollars at spot and deposit the dollars",
        "Deposit the foreign currency now, buying it with borrowed dollars",
        "Agree with a bank today to sell the foreign currency in three months",
        "Buy the foreign currency forward and sell it at spot"
      ],
      answer: 0,
      wrong: { 1: "This is the money market hedge for a payment, not a receipt.", 2: "This is a forward contract.", 3: "This would add to the exposure, not hedge it." },
      why: "For a receipt the firm creates a matching foreign liability: it borrows foreign currency, which the receipt will repay, and converts it now at the known spot rate.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3b-07", o: "g3b", type: "match", marks: 2, diff: 2,
      stem: "A dollar company quotes rates as foreign currency per $1. For each transaction, which figure of a two-way quote does the bank apply?",
      rows: [
        "Selling euro receipts for dollars",
        "Buying euros to pay a supplier",
        "Converting a euro loan into dollars in a money market hedge",
        "Buying euros at spot to put on deposit"
      ],
      cols: ["The lower figure", "The higher figure"],
      answer: [1, 0, 1, 0],
      why: "The bank gives the customer the worse rate: fewer dollars when the customer sells euros (divide by the higher figure) and fewer euros per $1 when it buys them (the lower figure).",
      rev: ["solve", "fact"]
    },
    {
      id: "g3b-08", o: "g3b", type: "mc", marks: 2, diff: 3,
      stem: "Talvessa Co will receive €750,000 in six months. Spot is €1.2050 - €1.2090 = $1, and a money market hedge would fix the receipt at $618,000. What effective exchange rate does the hedge represent, to four decimal places?",
      options: ["€1.2090 = $1", "€1.2050 = $1", "€1.2136 = $1", "€0.8240 = $1"],
      answer: 2,
      wrong: { 0: "This is the spot rate used for conversion, before interest.", 1: "This is the other side of the spot quote.", 3: "This divides dollars by euros, giving dollars per euro in the wrong form." },
      why: "Effective rate = foreign amount ÷ dollar amount = €750,000 ÷ $618,000 = €1.2136 per $1.",
      rev: ['solve', 'fact']
    },
    {
      id: "g3b-09", o: "g3b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about forward exchange contracts. (1) A forward contract must be honoured even if spot on the day is more favourable. (2) A forward contract can be for any amount the bank agrees. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: forwards are tailored with the bank.", 1: "Statement 1 is also correct: a forward is binding.", 3: "Both statements are correct." },
      why: "A forward is a binding over-the-counter contract, so it is tailored to the amount and date but gives up any gain from a better spot rate.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3b-10", o: "g3b", type: "num", marks: 2, diff: 2,
      stem: "Rudmaine Co, a dollar company, will pay £500,000 in three months. The three-month forward rate is $1.3000 - $1.3040 = £1 (dollars per pound). What will the forward contract cost in dollars? Give your answer to the nearest $.",
      answer: { value: 652000, dp: 0, unit: "$" },
      steps: [
        "The quote is dollars per pound, so dollar cost = pounds x rate.",
        "Buying pounds, the bank charges more dollars per pound: $1.3040.",
        "Cost = £500,000 x 1.3040 = $652,000."
      ],
      why: "With a dollars-per-pound quote, a customer buying pounds pays the higher figure; one selling pounds would receive the lower.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3b-11", o: "g3b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO steps are part of a money market hedge of a foreign currency payment due in six months?",
      options: [
        "Deposit foreign currency now for six months",
        "Borrow foreign currency now for six months",
        "Buy foreign currency at today's spot rate",
        "Sell foreign currency at today's spot rate",
        "Agree a six-month forward contract"
      ],
      answer: [0, 2],
      wrong: { 1: "Borrowing foreign currency is the hedge for a receipt.", 3: "Selling foreign currency at spot is the step for a receipt.", 4: "A forward contract is a different hedge." },
      why: "To fix a payment, buy at spot the present value of the foreign amount and deposit it, so it grows to the amount due.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3b-12", o: "g3b", type: "mc", marks: 2, diff: 3,
      stem: "Quorvane Co plans a money market hedge for a payment of €400,000 in three months. Spot is €1.2500 - €1.2560 = $1; it can deposit euros at 3% a year and borrow dollars at 8% a year. A colleague gets a dollar cost of $326,400. What did the colleague do wrong?",
      options: [
        "Used the annual interest rates",
        "Converted at the wrong side of the spot quote",
        "Deposited the full €400,000 instead of its present value",
        "Left out the interest on the dollar loan"
      ],
      answer: 2,
      wrong: { 0: "Annual rates would give about $335,534.", 1: "The wrong side would give about $322,423.", 3: "Leaving out the dollar interest would give about $317,618." },
      why: "€400,000 ÷ 1.2500 x 1.02 = $326,400: the colleague bought the full €400,000 instead of €400,000 ÷ 1.0075, so the deposit would grow to more than needed. The correct cost is about $323,970.",
      rev: ['solve', 'fact']
    },
    {
      id: "g3b-13", o: "g3b", type: "mc", marks: 2, diff: 1,
      stem: "An agreement with a bank to exchange a set amount of currency at a rate fixed today, on a set future date, is a ________. Which words correctly complete this sentence?",
      options: ["currency option", "currency futures contract", "forward exchange contract", "currency swap"],
      answer: 2,
      wrong: { 0: "An option is a right, not an obligation.", 1: "A future is standardised and traded on an exchange, not agreed directly with a bank.", 3: "A swap exchanges principal and interest flows over a period." },
      why: "A forward exchange contract is a binding, tailored agreement with a bank that fixes the rate for a future date.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3b-14", o: "g3b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about money market hedges true or false?",
      rows: [
        "For a three-month hedge, annual interest rates are divided by four.",
        "A money market hedge of a receipt borrows the full amount to be received.",
        "A money market hedge gives a certain home-currency amount.",
        "A money market hedge needs no forward market in the currency."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "Period rates are used. The amount borrowed is the present value of the receipt. Because every rate is fixed today, the outcome is certain, and only spot and money markets are needed.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3b-15", o: "g3b", type: "num", marks: 2, diff: 3,
      stem: "Fenzara Co, a dollar company, will receive 4,000,000 pesos in three months. Spot is 8.0000 - 8.0400 pesos = $1. It can borrow pesos at 10% a year and deposit dollars at 4% a year. Using a money market hedge, how many dollars will it have in three months? Give your answer to the nearest $.",
      answer: { value: 490232, dp: 0, unit: "$" },
      steps: [
        "Three-month rates: borrow pesos 2.5%, deposit dollars 1%.",
        "Borrow 4,000,000 ÷ 1.025 = 3,902,439 pesos.",
        "Convert at the higher figure: 3,902,439 ÷ 8.0400 = $485,378.",
        "Deposit: $485,378 x 1.01 = $490,232."
      ],
      why: "Borrow the present value of the receipt in pesos, convert at the rate worse for Fenzara, and deposit the dollars for three months.",
      rev: ["solve", "fact"]
    },
    // g3c: comparing and evaluating traditional methods
    {
      id: "g3c-01", o: "g3c", type: "mc", marks: 2, diff: 2,
      stem: "Thorvina Co will receive €900,000 in three months. A forward contract would give $752,300 and a money market hedge $758,100. Which should Thorvina choose, and why?",
      options: [
        "The money market hedge, because it fixes the larger receipt",
        "The forward, because it is binding",
        "Neither, because spot may be better on the day",
        "The forward, because it needs no borrowing"
      ],
      answer: 0,
      wrong: { 1: "Both hedges are binding once set up; that does not favour the forward.", 2: "The spot rate on the day is unknown; the choice is between certain outcomes.", 3: "Needing no borrowing matters only if Thorvina lacks borrowing capacity, which is not stated." },
      why: "Both hedges remove the risk, so the receiver chooses the one that fixes more dollars: $5,800 more from the money market hedge.",
      rev: ['solve', 'fact']
    },
    {
      id: "g3c-02", o: "g3c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are disadvantages of a forward exchange contract?",
      options: [
        "It is binding, so no gain can be made if spot moves favourably",
        "It needs a margin to be paid to an exchange",
        "If the customer pays late or not at all, the contract must still be honoured",
        "It can only be arranged for standard amounts",
        "It leaves the rate uncertain until settlement"
      ],
      answer: [0, 2],
      wrong: { 1: "Margins apply to exchange-traded futures, not to forwards with a bank.", 3: "Forwards are tailored to any amount; standard sizes are a feature of futures.", 4: "A forward fixes the rate today." },
      why: "A forward fixes the rate both ways, giving up any upside, and it must be settled even if the underlying foreign cash flow is delayed or never arrives.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3c-03", o: "g3c", type: "mc", marks: 2, diff: 3,
      stem: "Larvenna Co must pay €400,000 in three months. A forward contract would cost $338,983 and a money market hedge $337,120. Larvenna has used all its bank borrowing facilities. What should it do?",
      options: [
        "Use the money market hedge, as it is cheaper",
        "Leave the payment unhedged",
        "Use the forward contract",
        "Lead the payment by borrowing dollars"
      ],
      answer: 2,
      wrong: { 0: "The money market hedge needs Larvenna to borrow dollars now, which it cannot.", 1: "Leaving it unhedged keeps the risk when a hedge is available.", 3: "Leading also needs money now, which Larvenna cannot borrow." },
      why: "The money market hedge is cheaper, but it needs a dollar loan to buy the euros now. With no borrowing capacity, the forward is the practical way to fix the cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3c-04", o: "g3c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) If interest rate parity held exactly and there were no bid-offer spreads, a forward contract and a money market hedge would give the same result. (2) A money market hedge is useful where no forward market exists in a currency. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: the money market hedge needs only spot and money markets.", 1: "Statement 1 is also correct: IRP is how forwards are priced from interest rates.", 3: "Both statements are correct." },
      why: "Forwards are priced from spot and interest rates, so with no spreads the two would match; in practice spreads and rates make one better.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3c-05", o: "g3c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is the LEAST appropriate reason for a company to leave a foreign currency exposure unhedged?",
      options: [
        "The amount is small compared with the company's profits",
        "The exposure is offset by a matching flow in the same currency",
        "Hedging costs more than the expected loss and the company can bear swings",
        "The treasurer believes she can forecast the rate better than the market"
      ],
      answer: 3,
      wrong: { 0: "Small exposures may not justify hedging costs, so this is a reasonable reason.", 1: "A naturally matched flow is already hedged.", 2: "A firm able to bear swings may sensibly save hedging costs." },
      why: "Not hedging on the strength of a forecast is speculation: forward rates already reflect market expectations, and a wrong forecast leaves the full loss.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3c-06", o: "g3c", type: "match", marks: 2, diff: 2,
      stem: "Match each situation to the traditional method that best suits it.",
      rows: [
        "A group whose subsidiaries trade a lot with each other",
        "A firm with euro receipts and euro payments due on similar dates",
        "A firm needing to fix a receipt in a currency with no forward market",
        "A firm needing to fix a large receipt with little admin, with a quote from its bank"
      ],
      cols: ["Netting", "Matching", "Money market hedge", "Forward contract"],
      answer: [0, 1, 2, 3],
      why: "Intra-group balances suit netting; offsetting flows in one currency suit matching; without a forward market, a money market hedge can fix the rate; a forward is the simplest bank hedge.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3c-07", o: "g3c", type: "mc", marks: 2, diff: 2,
      stem: "Imran Kell, finance director of Bryvanne Co, will receive a large foreign currency amount but does not know whether it will arrive in the second or third month from now. Which traditional hedge suits best?",
      options: [
        "A fixed-date forward contract for month two",
        "Lagging the receipt",
        "Invoicing in the foreign currency",
        "An option date forward contract covering months two and three"
      ],
      answer: 3,
      wrong: { 0: "If the money arrives in month three, Bryvanne would have to deliver currency it does not yet have.", 1: "Lagging is a choice about paying; Bryvanne is the one being paid.", 2: "Invoicing in the foreign currency is what creates the exposure." },
      why: "An option date forward fixes the rate but lets Bryvanne settle on any date within the agreed window, matching the uncertain timing.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3c-08", o: "g3c", type: "num", marks: 2, diff: 3,
      stem: "Mardessa Co will receive €1,600,000 in three months. The three-month forward rate is €1.1820 - €1.1880 = $1. A money market hedge would fix the receipt at $1,352,500. By how much does the money market hedge beat the forward? Give your answer to the nearest $.",
      answer: { value: 5699, dp: 0, unit: "$" },
      steps: [
        "Forward: €1,600,000 ÷ 1.1880 = $1,346,801 (unrounded, $1,346,801.35).",
        "Difference = $1,352,500 - $1,346,801 = $5,699."
      ],
      why: "Compare the certain outcomes of the two hedges; the forward for a receipt uses the higher figure of the quote.",
      rev: ['solve', 'fact']
    },
    {
      id: "g3c-09", o: "g3c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a drawback of leading and lagging as a way of managing currency risk?",
      options: [
        "Leading uses cash early, costing interest",
        "Lagging may lose early-payment discounts and goodwill",
        "It relies on forecasting the exchange rate correctly",
        "It needs a forward market in the currency"
      ],
      answer: 3,
      wrong: { 0: "Paying early has an interest cost, so this is a drawback.", 1: "Paying late can cost discounts and harm relationships, so this is a drawback.", 2: "Leading and lagging are bets on the rate, so this is a drawback." },
      why: "Leading and lagging only change when a payment is made; they need no forward market. Their drawbacks are cost, goodwill and reliance on a forecast.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3c-10", o: "g3c", type: "mc", marks: 2, diff: 3,
      stem: "Halverro Co, a dollar company, has euro receipts of €2 million and euro payments of €1.5 million, both due in six months. Which approach is most cost-effective?",
      options: [
        "Hedge the receipts and payments separately with two forwards",
        "Match the flows and hedge the net €0.5 million receipt",
        "Leave both unhedged, as they cancel exactly",
        "Lead the payments and lag the receipts"
      ],
      answer: 1,
      wrong: { 0: "Two forwards pay the bank's spread twice on amounts that offset.", 2: "They do not cancel exactly: €0.5 million remains exposed.", 3: "Timing changes are bets on the rate and do not address the net exposure." },
      why: "Internal methods come first: matching covers €1.5 million at no bank cost, leaving only the net €0.5 million for a forward or money market hedge.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3c-11", o: "g3c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about choosing a currency hedge true or false?",
      rows: [
        "A forward contract keeps the gain if the rate moves favourably.",
        "A money market hedge uses up some of the firm's borrowing capacity.",
        "The better hedge for a receipt is the one that fixes the most home currency.",
        "Invoicing in the home currency may lose customers to foreign rivals."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 0],
      why: "A forward is binding, so it has no upside. A money market hedge needs a loan. The better hedge for a receipt fixes more home currency. Customers may prefer suppliers who bear the risk.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3c-12", o: "g3c", type: "mc", marks: 2, diff: 1,
      stem: "A traditional hedge such as a forward contract mainly aims to ________. Which words correctly complete this sentence?",
      options: [
        "fix the home-currency value of a future flow",
        "make a profit from currency movements",
        "remove the company's long-term economic risk",
        "avoid paying any bank charges"
      ],
      answer: 0,
      wrong: { 1: "Hedging reduces risk; profiting from movements is speculation.", 2: "A forward covers one short-term flow, not long-term economic risk.", 3: "Forwards carry a cost in the bank's spread." },
      why: "The purpose of hedging transaction risk is certainty: the home-currency amount is fixed today, whatever happens to spot.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3c-13", o: "g3c", type: "mc", marks: 2, diff: 3,
      stem: "Junivera Co has won a contract to supply goods to a foreign buyer, invoiced in the buyer's currency. The treasurer, Aiko Lindvall, notes that a forward contract fixes the receipt at $410,000, while the current spot rate would give $425,000. Which response is correct?",
      options: [
        "The forward wastes $15,000 against today's spot and should be rejected",
        "Both hedges are worse than spot, so Junivera should wait",
        "Junivera should take $425,000 now by selling the currency at today's spot rate",
        "Today's spot cannot be had for a future receipt; the forward fixes $410,000"
      ],
      answer: 3,
      wrong: { 0: "Today's spot is not available for a receipt in the future, so there is no $15,000 to waste.", 1: "Only one hedge is described, and waiting leaves the full risk.", 2: "Junivera does not have the currency yet, so it cannot sell it at spot today without borrowing (a money market hedge)." },
      why: "The relevant choice is between a fixed future amount and the unknown future spot. The forward differs from spot because of interest rates, not because it loses money.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3c-14", o: "g3c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO factors favour a money market hedge over a forward contract?",
      options: [
        "The money market hedge fixes a better outcome",
        "The company is close to its borrowing limits",
        "No forward market exists for the currency",
        "The company wants to keep the upside",
        "The amount is very small"
      ],
      answer: [0, 2],
      wrong: { 1: "A money market hedge needs borrowing, so tight limits favour the forward.", 3: "Neither hedge keeps the upside; an option would.", 4: "For a small amount, the extra work of a money market hedge is less worthwhile." },
      why: "A money market hedge is chosen when it gives the better fixed result, or when a forward is not available.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3c-15", o: "g3c", type: "mc", marks: 2, diff: 2,
      stem: "Bascorra Co must pay €750,000 in six months. A forward contract would cost $631,579 and a money market hedge $635,240. Which hedge should Bascorra choose, and by how much does it save?",
      options: [
        "Money market hedge, saving $3,661",
        "Forward contract, saving $3,661",
        "Money market hedge, saving $7,322",
        "Forward contract, saving $1,831"
      ],
      answer: 1,
      wrong: { 0: "For a payment the lower cost is better, and that is the forward.", 2: "This doubles the difference and picks the dearer hedge.", 3: "This halves the difference, as if it were a six-month rate." },
      why: "For a payment, the better hedge fixes the lower cost: $635,240 - $631,579 = $3,661 saved with the forward.",
      rev: ["solve", "fact"]
    },
    // g3d: currency derivatives (no calculations)
    {
      id: "g3d-01", o: "g3d", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following gives its holder the right, but not the obligation, to exchange currency at a set rate?",
      options: ["A currency future", "A forward contract", "A currency swap", "A currency option"],
      answer: 3,
      wrong: { 0: "A future is binding unless closed out with an opposite contract.", 1: "A forward is a binding agreement.", 2: "A swap commits both parties to the exchanges." },
      why: "An option is a right, bought for a premium, which the holder exercises only if it is better than spot.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3d-02", o: "g3d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are features of currency futures?",
      options: [
        "Standard contract sizes and settlement dates",
        "Tailored to the exact amount needed",
        "Traded on an exchange, with a clearing house",
        "No cash paid until the settlement date",
        "The holder may let them lapse"
      ],
      answer: [0, 2],
      wrong: { 1: "Futures come in standard sizes; tailoring is a feature of forwards and OTC options.", 3: "An initial margin is paid, and gains and losses are settled daily.", 4: "Futures are binding; lapsing is a feature of options." },
      why: "Futures are standardised exchange-traded contracts; the clearing house stands between the parties and collects margins.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3d-03", o: "g3d", type: "mc", marks: 2, diff: 2,
      stem: "Cleo Varga, treasurer of Mistrova Co, has bid for a foreign contract. If the bid succeeds, Mistrova will receive a large foreign currency sum in four months; if it fails, it will receive nothing. Which hedge suits this best?",
      options: [
        "A currency option",
        "A forward contract",
        "Currency futures",
        "A money market hedge"
      ],
      answer: 0,
      wrong: { 1: "If the bid fails, Mistrova would have to deliver currency it does not have.", 2: "Futures are also binding, so a failed bid leaves an open position.", 3: "Borrowing now against a receipt that may never come could leave a foreign loan unpaid." },
      why: "An option can be left to lapse if the bid fails, so Mistrova is never forced to deliver currency it does not receive; the cost is the premium.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3d-04", o: "g3d", type: "match", marks: 2, diff: 2,
      stem: "Match each feature to the currency derivative it describes.",
      rows: [
        "Exchange principal at the start and swap it back at the end",
        "Pay a premium for the right to buy or sell at a strike rate",
        "Daily settlement of gains and losses through variation margin",
        "Closed out before delivery, with the gain offsetting the spot loss"
      ],
      cols: ["Currency futures", "Currency options", "Currency swaps"],
      answer: [2, 1, 0, 0],
      why: "Swaps exchange and re-exchange principal; options cost a premium for a right; futures are marked to market daily and usually closed out.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3d-05", o: "g3d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about currency futures. (1) The standard contract size may mean an exposure cannot be hedged exactly. (2) Basis risk means a futures hedge may not be perfect. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: futures prices and spot do not move exactly together.", 1: "Statement 1 is also correct: contracts come in fixed sizes.", 3: "Both statements are correct." },
      why: "Futures are imperfect hedges: fixed sizes leave part of the exposure over- or under-hedged, and basis risk means the gain on the future may not match the loss on spot.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3d-06", o: "g3d", type: "mc", marks: 2, diff: 1,
      stem: "The holder of a currency option pays the seller an amount up front, which is not returned whether or not the option is used. This amount is called the ________. Which word correctly completes this sentence?",
      options: ["margin", "exercise price", "basis", "premium"],
      answer: 3,
      wrong: { 0: "Margin is the deposit lodged for futures.", 1: "The exercise price (strike) is the exchange rate in the option.", 2: "Basis is the gap between futures and spot prices." },
      why: "The premium is the price of the option: the cost of protection while keeping the upside.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3d-07", o: "g3d", type: "mc", marks: 2, diff: 3,
      stem: "Haldrex Co, a dollar company, is buying a subsidiary abroad and wants to fund it with a ten-year loan in the subsidiary's currency, where Haldrex is little known and would pay a high rate. Which derivative is most likely to help?",
      options: ["A currency swap", "Currency futures", "Traded currency options", "A three-month forward contract"],
      answer: 0,
      wrong: { 1: "Futures are short-term and cannot provide long-term finance.", 2: "Traded options are short-term and give no access to finance.", 3: "A three-month forward is far too short to cover a ten-year loan." },
      why: "A currency swap lets Haldrex borrow dollars where it is known, swap them for the foreign currency, and pay foreign interest, matching the foreign asset over ten years.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3d-08", o: "g3d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about currency options true or false?",
      rows: [
        "An option holder must exercise it at expiry.",
        "Over-the-counter options can be tailored to the exact amount and date.",
        "Options suit flows that may not happen.",
        "Traded options are usually cheaper than over-the-counter options."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 0],
      why: "The holder chooses whether to exercise and lets it lapse if spot is better. OTC options are tailored. Options suit uncertain flows. Standard traded options are cheaper than tailored ones.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3d-09", o: "g3d", type: "mc", marks: 2, diff: 2,
      stem: "Why is counterparty risk low on exchange-traded currency futures?",
      options: [
        "The clearing house guarantees each contract",
        "The contracts are for small amounts",
        "No money changes hands until settlement",
        "Futures can always be closed out at no cost"
      ],
      answer: 0,
      wrong: { 1: "Contract size does not remove the risk of default.", 2: "Margin is paid at the start and daily, which is how the risk is controlled.", 3: "Closing out a future crystallises a gain or loss and has dealing costs." },
      why: "The clearing house is the other party to every trade and protects itself with margins, so the risk of a counterparty failing is small.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3d-10", o: "g3d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO are disadvantages of hedging with currency options rather than forward contracts?",
      options: [
        "A premium must be paid up front",
        "The upside from a favourable movement is lost",
        "Traded options come only in standard sizes and dates",
        "They are binding whatever happens",
        "They give no protection against an adverse movement"
      ],
      answer: [0, 2],
      wrong: { 1: "Options keep the upside; that is their advantage over forwards.", 3: "Options are not binding on the holder.", 4: "Options do protect against adverse movements, through the strike rate." },
      why: "Options cost a premium, paid whatever happens, and traded options come in fixed sizes and dates (tailored OTC options cost more).",
      rev: ["solve", "fact"]
    },
    {
      id: "g3d-11", o: "g3d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT usually part of a currency swap?",
      options: [
        "An exchange of principal at the start",
        "Payments of interest in each other's currency",
        "A re-exchange of principal at the end",
        "A premium paid to keep the right to walk away"
      ],
      answer: 3,
      wrong: { 0: "Principal is usually exchanged at the start.", 1: "Each party pays interest on the currency it received.", 2: "Principal is swapped back at the end, usually at the original rate." },
      why: "A swap is binding on both parties. Paying a premium for the right to walk away describes an option.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3d-12", o: "g3d", type: "mc", marks: 2, diff: 2,
      stem: "A dollar company holds currency futures to hedge a foreign currency payment. The foreign currency strengthens before the payment date. What happens?",
      options: [
        "The payment costs more dollars and the futures make a loss",
        "The payment costs fewer dollars and the futures make a gain",
        "The payment costs more dollars, but the futures make a gain that offsets most of it",
        "The futures lapse, as with an option"
      ],
      answer: 2,
      wrong: { 0: "The futures are set up to gain when the payment costs more.", 1: "A stronger foreign currency makes the payment dearer, not cheaper.", 3: "Futures are binding and do not lapse." },
      why: "A hedge is set so that the futures gain when spot moves against the company; basis risk and contract sizes mean the offset is usually close but not exact.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3d-13", o: "g3d", type: "mc", marks: 2, diff: 1,
      stem: "A contract arranged directly with a bank and tailored to the customer's needs, rather than traded in standard form on an exchange, is described as ________. Which words correctly complete this sentence?",
      options: ["over-the-counter", "marked to market", "exchange-traded", "closed out"],
      answer: 0,
      wrong: { 1: "Marked to market means gains and losses are settled daily, as with futures.", 2: "Exchange-traded contracts are standardised.", 3: "Closing out ends a futures position with an opposite trade." },
      why: "Over-the-counter contracts, such as forwards and tailored options, are made directly with a bank.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3d-14", o: "g3d", type: "mc", marks: 2, diff: 3,
      stem: "Quill Bakshi, treasurer of Saltovar Co, wants to hedge a definite foreign currency receipt in three months. She wants to protect against a fall in the currency but also benefit if it rises, and is willing to pay for this. Which hedge fits?",
      options: [
        "Currency futures",
        "A forward contract",
        "A currency option",
        "A money market hedge"
      ],
      answer: 2,
      wrong: { 0: "Futures fix the rate, so a rise would be offset by a loss on the futures.", 1: "A forward fixes the rate and gives up the upside.", 3: "A money market hedge fixes the outcome and gives up the upside." },
      why: "Only an option sets a worst-case rate while keeping the benefit of a favourable move, in return for the premium.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3d-15", o: "g3d", type: "match", marks: 2, diff: 2,
      stem: "For each derivative, does the hedger have to complete the deal whatever the spot rate turns out to be?",
      rows: ["Currency futures (unless closed out)", "A currency option held", "A currency swap", "An over-the-counter currency option held"],
      cols: ["Yes, binding", "No, the holder chooses"],
      answer: [0, 1, 0, 1],
      why: "Futures and swaps bind both parties. An option's holder, whether traded or OTC, chooses whether to exercise.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3a-16", o: "g3a", type: "mc", marks: 2, diff: 1,
      stem: "Pembury Co, a US company, expects to receive €4.0m from a French customer in three months and to pay €2.5m to an Italian supplier on the same day. It has a euro bank account. The treasurer, Ewan, wants to use as few external hedging instruments as possible. What is the simplest internal step, and how much euro exposure is left to hedge?",
      options: [
        "Match the payment against the receipt; €1.5m is left",
        "Match the payment against the receipt; €6.5m is left",
        "Lead the payment to the supplier; €4.0m is left",
        "Lag the receipt from the customer; €2.5m is left"
      ],
      answer: 0,
      wrong: { 1: "Matching offsets the two flows: the payment is deducted from the receipt, not added to it.", 2: "Leading changes when the €2.5m is paid, not whether the €4.0m receipt is exposed; matching on the same day leaves only the net.", 3: "Delaying the receipt does not remove any exposure; it only moves the date of it." },
      why: "Matching uses the €4.0m received to make the €2.5m payment through the euro account, so only the net €1.5m receipt is exposed and needs an external hedge such as a forward contract.",
      rev: ['solve', 'fact']
    },
    {
      id: "g3b-16", o: "g3b", type: "mc", marks: 2, diff: 2,
      stem: "Tarvin Co, a US company, must pay a Swiss supplier CHF 1,800,000 in three months. Its bank quotes these rates, in Swiss francs per $1: spot 0.8820 - 0.8860; three-month forward 0.8780 - 0.8830. If Tarvin hedges the payment with a forward contract, what will it cost in dollars?",
      options: ["$2,038,505", "$2,040,816", "$2,050,114", "$1,589,400"],
      answer: 2,
      wrong: { 0: "This uses the higher forward rate, which gives Tarvin more francs per $1; the bank sells francs at the rate that favours the bank.", 1: "This uses the spot rate; the forward contract fixes the three-month rate.", 3: "This multiplies by a francs-per-$1 rate; divide to turn francs into dollars." },
      why: "Tarvin sells dollars to buy francs. With rates in francs per $1, the bank gives the lower number of francs for each dollar: 0.8780. Cost = CHF 1,800,000 ÷ 0.8780 = $2,050,114.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-g3-01", area: "g", o: ["g3a", "g3b", "g3c", "g3d"],
      scenario: "Larkvane Co, a dollar company, expects to receive €3,000,000 from a customer and to pay €1,000,000 to a supplier, both in six months. The treasurer, Maren Ilunga, plans to match the two flows and hedge the net receipt. She has gathered the rates below and is also considering whether currency derivatives would suit future exposures.",
      table: { caption: "Larkvane Co: market rates", head: ["Item", "Rate"], rows: [["Spot", "€1.1600 - €1.1640 = $1"], ["Six-month forward", "€1.1500 - €1.1550 = $1"], ["Euro interest (a year)", "Borrow 3.0%, deposit 1.8%"], ["Dollar interest (a year)", "Borrow 5.0%, deposit 3.6%"]] },
      items: [
        {
          id: "mtq-g3-01-1", type: "num", marks: 2, diff: 1,
          stem: "If Maren hedges the net receipt with a forward contract, how many dollars will Larkvane receive? Give your answer to the nearest $.",
          answer: { value: 1731602, dp: 0, unit: "$" },
          steps: [
            "Net receipt after matching = €3,000,000 - €1,000,000 = €2,000,000.",
            "Selling euros, use the higher figure: €2,000,000 ÷ 1.1550 = $1,731,602."
          ],
          why: "Matching leaves €2,000,000 to hedge; the bank gives the rate worse for Larkvane.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-g3-01-2", type: "num", marks: 2, diff: 2,
          stem: "If Maren hedges the net receipt with a money market hedge, how many dollars will Larkvane have in six months? Give your answer to the nearest $.",
          answer: { value: 1723292, dp: 0, unit: "$" },
          steps: [
            "Six-month rates: borrow euros 1.5%, deposit dollars 1.8%.",
            "Borrow €2,000,000 ÷ 1.015 = €1,970,443.",
            "Convert at the higher spot figure: €1,970,443 ÷ 1.1640 = $1,692,821.",
            "Deposit: $1,692,821 x 1.018 = $1,723,292."
          ],
          why: "For a receipt: borrow the present value in euros, convert at spot, and deposit the dollars for six months.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-g3-01-3", type: "mc", marks: 2, diff: 2,
          stem: "For another euro receipt due in six months, Maren finds that a forward contract would fix $1,412,600 and a money market hedge $1,405,300. Which hedge should Larkvane choose for it, on the figures alone?",
          options: [
            "The money market hedge, by $7,300",
            "The forward contract, by $7,300",
            "The forward contract, by $14,600",
            "Either, as both fix the rate"
          ],
          answer: 1,
          wrong: { 0: "The money market hedge fixes fewer dollars, so it is the worse choice for a receipt.", 2: "This doubles the difference between the two outcomes.", 3: "Both are certain, so the one fixing more dollars is better." },
          why: "Both hedges give a certain amount, so for a receipt the better one fixes more dollars: the forward, by $1,412,600 - $1,405,300 = $7,300.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-g3-01-4", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO statements about matching the two euro flows are correct?",
          options: [
            "It avoids paying the bank's spread on €1,000,000 of each flow",
            "It removes all of Larkvane's currency risk",
            "It works because the flows are in the same currency at the same time",
            "It is a form of leading and lagging",
            "It changes the currency of the customer's invoice"
          ],
          answer: [0, 2],
          wrong: { 1: "The net €2,000,000 is still exposed and needs a hedge.", 3: "Leading and lagging change when payments are made; matching offsets flows.", 4: "The customer still pays in euros." },
          why: "The euro receipt pays the euro debt, so only the net amount is converted and hedged, saving spread on the matched part.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-g3-01-5", type: "match", marks: 2, diff: 2,
          stem: "Maren is considering derivatives for future exposures. Match each need to the derivative that suits it best.",
          rows: [
            "A receipt that depends on winning a tender",
            "A ten-year euro loan to fund a European warehouse",
            "A fixed rate on a definite receipt, traded on an exchange"
          ],
          cols: ["Currency futures", "Currency options", "Currency swaps"],
          answer: [1, 2, 0],
          why: "An option can lapse if the tender is lost; a swap covers long-term principal and interest flows; futures fix the rate on a definite flow through an exchange.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-g3-02", area: "g", o: ["g2b", "g3a", "g3b", "g3c"],
      scenario: "Brindlecombe Co is a US company that sells machine parts across Europe. In six months it expects to receive €2.5m from a German customer for a large order. The treasurer, Kofi, must decide how to hedge this receipt and has gathered the rates below. The board has also asked how the euro might move over the six months if purchasing power parity holds; for that forecast Kofi will take half of each annual inflation rate, as he does with interest rates for a six-month period. The finance director, Clara, prefers a money market hedge because she believes it is always cheaper than a forward contract. Kofi thinks the board should also ask whether Brindlecombe needed the exposure at all, as many of its rivals invoice their European customers in dollars. Brindlecombe has spare borrowing capacity in both currencies, and its bank will lend and take deposits at the rates shown. Ignore the bank's spread on the spot and forward rates.",
      table: {
        caption: "Rates available to Brindlecombe Co",
        head: ["Rate", "Figure"],
        rows: [
          ["Spot rate", "€0.9200 = $1"],
          ["Six-month forward rate", "€0.9095 = $1"],
          ["Euro interest rates a year: borrowing / deposit", "3.0% / 2.0%"],
          ["Dollar interest rates a year: borrowing / deposit", "5.0% / 4.0%"],
          ["Expected inflation a year: eurozone / US", "2.0% / 4.0%"]
        ]
      },
      items: [
        {
          id: "mtq-g3-02-1", type: "num", marks: 2, diff: 2,
          stem: "Using purchasing power parity, what is the expected spot rate in six months? Give your answer in € per $1 to four decimal places.",
          answer: { value: 0.911, dp: 4, unit: "€ per $1" },
          steps: [
            "Six-month inflation: euro 2.0% ÷ 2 = 1.0% (counter currency); dollar 4.0% ÷ 2 = 2.0% (base).",
            "S = 0.9200 x 1.01 ÷ 1.02 = 0.910980.",
            "S = €0.9110 = $1."
          ],
          why: "PPP: S1 = S0 x (1 + hc) ÷ (1 + hb), with each annual rate halved for six months. The dollar has the higher inflation, so it weakens: fewer euros per $1.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-g3-02-2", type: "num", marks: 2, diff: 1,
          stem: "If Kofi hedges the receipt with a forward contract, how many dollars will Brindlecombe receive? Give your answer to the nearest $.",
          answer: { value: 2748763, dp: 0, unit: "$" },
          steps: ["Dollars = €2,500,000 ÷ 0.9095 = $2,748,763.06.", "Receipt = $2,748,763."],
          why: "The forward contract fixes the rate today. With the rate in euros per $1, divide the euros by it to find the dollars.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-g3-02-3", type: "num", marks: 2, diff: 3,
          stem: "If Kofi uses a money market hedge instead, how many dollars will Brindlecombe have in six months? Give your answer to the nearest $.",
          answer: { value: 2730777, dp: 0, unit: "$" },
          steps: [
            "Borrow euros now at 3.0% ÷ 2 = 1.5% for six months, so that the €2.5m receipt repays the loan: €2,500,000 ÷ 1.015 = €2,463,054.19.",
            "Convert at spot: €2,463,054.19 ÷ 0.9200 = $2,677,232.81.",
            "Deposit the dollars at 4.0% ÷ 2 = 2.0%: $2,677,232.81 x 1.02 = $2,730,777.47, or $2,730,777."
          ],
          why: "A money market hedge for a receipt borrows the foreign currency now (the receipt repays the loan), converts at spot and deposits the home currency until the receipt date, using six-month rates.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-g3-02-4", type: "mc", marks: 2, diff: 2,
          stem: "Kofi notes that Brindlecombe could have invoiced the German customer in dollars. Which of the following is correct about that choice?",
          options: [
            "It removes Brindlecombe's transaction risk but passes it to the customer",
            "It removes the currency risk for both Brindlecombe and the customer",
            "It leaves Brindlecombe's risk unchanged, as the customer is still in Germany",
            "It turns Brindlecombe's transaction risk into translation risk"
          ],
          answer: 0,
          wrong: { 1: "The risk does not disappear: the customer must now find dollars and bears the exchange rate movement.", 2: "What matters is the currency of the invoice; a dollar invoice means Brindlecombe receives a known dollar sum.", 3: "Translation risk concerns retranslating foreign assets and liabilities in the accounts; a dollar invoice creates none." },
          why: "Invoicing in the home currency fixes the dollar receipt, so Brindlecombe has no transaction risk; the customer bears it instead, which may cost sales or a lower price.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-g3-02-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Brindlecombe's hedging choices true or false?",
          rows: [
            "The forward rate shows the euro at a forward premium against the dollar.",
            "A money market hedge for this receipt borrows euros now and repays the loan with the €2.5m received.",
            "A forward contract lets Brindlecombe gain if the euro strengthens before the receipt.",
            "Clara is right that a money market hedge is always cheaper than a forward contract."
          ],
          cols: ["True", "False"],
          answer: [0, 0, 1, 1],
          why: "Fewer euros per $1 forward (0.9095) than spot (0.9200) means the euro is stronger forward: a premium. The money market hedge borrows the currency to be received. A forward fixes the rate both ways. Which hedge is better depends on the rates; neither always wins.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
