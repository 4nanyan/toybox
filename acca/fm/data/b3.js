// ACCA FM part B3: Money markets. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FM_DATA = window.ACCA_FM_DATA || {}).b3 = {
  lessons: {
    b3a: {
      cap: "What money markets do",
      tldr: "Money markets let firms and governments park or borrow cash for up to a year, finance trade, and fix future exchange and interest rates.",
      icon: "money",
      points: [
        { h: "Short-term liquidity", t: "Money markets let anyone with **surplus cash** lend it for a short period and earn interest, and anyone with a **short-term shortfall** borrow. Most deals run from overnight to a year." },
        { h: "The private sector", t: "Companies place surplus cash in **deposits**, **certificates of deposit** or **Treasury bills**. Large, highly rated companies borrow by issuing **commercial paper**; others use short-term bank loans." },
        { h: "The public sector", t: "Governments cover gaps between spending and tax receipts by issuing **Treasury bills**. Central banks deal in the money markets to steer short-term interest rates." },
        { h: "Financing trade", t: "Exporters can turn a promise to pay into cash: a **bill of exchange** accepted by a bank (a **banker's acceptance**) can be sold at a discount in the money market before it is due." },
        { h: "Managing currency risk", t: "**Forward contracts** fix today the rate for a future currency deal; **currency futures** and **options** do similar jobs. Borrowing or depositing the currency now fixes the value of a future payment or receipt: a **money market hedge**." },
        { h: "Managing interest rate risk", t: "**Forward rate agreements** (FRAs) fix the rate on a future loan; **futures**, **options** (such as a **cap**) and **swaps** also protect. An FRA is named by its start and end month: **3 v 9** covers months 3 to 9." },
        { h: "Rates for part of a year", t: "Rates are quoted **per year** as **simple interest**. FM questions usually give months: 6% for three months is 6% x 3/12 = 1.5%. Given days, this course uses days ÷ 365, as the sterling market does; some use 360." },
        { h: "Choosing where to put cash", t: "Treasurers balance **liquidity** (can it be turned into cash quickly?), **safety** (default risk) and **return**, in that order for cash needed soon." }
      ],
      visual: {
        kind: "compare", title: "What the money markets are used for",
        cols: ["Need", "Typical instrument"],
        rows: [
          { h: "Invest a cash surplus", cells: ["Earn interest, keep cash available", "Deposit, CD, Treasury bill"] },
          { h: "Cover a cash shortfall", cells: ["Borrow for weeks or months", "Commercial paper, short-term loan"] },
          { h: "Fund the government", cells: ["Bridge gaps in tax receipts", "Treasury bills"] },
          { h: "Finance trade", cells: ["Turn a credit sale into cash", "Banker's acceptance, bill of exchange"] },
          { h: "Fix a future rate", cells: ["Remove currency or interest uncertainty", "Forward, FRA, future, option, swap"] }
        ]
      },
      terms: [
        { t: "Liquidity", d: "How quickly and cheaply an asset can be turned into cash without losing value." },
        { t: "Bill of exchange", d: "A written order to pay a set sum on a set date, used to settle trade debts and sold at a discount." },
        { t: "Banker's acceptance", d: "A bill of exchange that a bank has accepted, promising to pay it, so it can be sold easily in the money market." },
        { t: "Forward contract", d: "A binding agreement, made now, to buy or sell an amount of currency at a fixed rate on a future date." },
        { t: "Forward rate agreement", d: "An agreement that fixes the interest rate on a notional loan or deposit for a future period, settled by a cash payment." }
      ],
      example: {
        scenario: "Heskarrow Co has $2,400,000 of cash it will not need for 91 days. Its bank offers a money market deposit at 4.2% a year, simple interest on a 365-day year.",
        steps: [
          "Interest = principal x rate x days ÷ 365.",
          "= $2,400,000 x 0.042 x 91 ÷ 365.",
          "= $25,130.96, which is $25,131 to the nearest $.",
          "Heskarrow gets back $2,425,131 on day 91, when it needs the cash."
        ],
        answer: "The deposit earns $25,131 while keeping the money safe and available on the day Heskarrow needs it."
      },
      traps: [
        { wrong: "Money markets are only for banks.", right: "Companies and governments use them too, through banks and dealers." },
        { wrong: "A seasonal shortfall should be met with long-term bonds.", right: "Short-term needs are met in the money market; long-term funds would sit idle." },
        { wrong: "Highest return first for cash needed soon.", right: "Liquidity and safety come before return." },
        { wrong: "A forward contract can be walked away from.", right: "It is binding; an option gives a right without an obligation." }
      ],
      check: {
        q: "A government needs cash for three months before tax receipts arrive. What does it usually issue?",
        options: ["Treasury bills", "Ordinary shares", "Long-term bonds"],
        answer: 0,
        why: "Treasury bills are short-term government borrowing in the money market."
      }
    },
    b3b: {
      cap: "Banks in money markets",
      tldr: "Banks lend to each other, issue CDs and accept bills; the central bank steers short-term rates and is lender of last resort.",
      icon: "building",
      points: [
        { h: "The interbank market", t: "Banks with spare reserves lend to banks that are short, often **overnight**. Rates in this market are the base for many other short-term rates." },
        { h: "Banks as borrowers", t: "Banks raise short-term funds by issuing **certificates of deposit** and through **repurchase agreements** (repos): selling securities with an agreement to buy them back later at a higher price." },
        { h: "Banks as dealers", t: "Banks **make markets**, quoting prices to buy and sell money market instruments, and **arrange** issues of commercial paper for companies, earning fees." },
        { h: "Banks and trade", t: "By **accepting** a bill of exchange a bank promises to pay it, so the bill becomes a banker's acceptance that can be sold at a discount." },
        { h: "The central bank", t: "The **central bank** sets its **policy rate**, uses **open market operations** (buying and selling short-term securities, often through repos) to steer interbank rates, and acts as **lender of last resort**." },
        { h: "Other institutions", t: "**Money market funds** pool investors' cash in short-term instruments. Insurers, pension funds and large companies' treasury departments invest their short-term liquidity in the market." }
      ],
      visual: {
        kind: "chain", title: "Who does what in the money markets",
        primary: [
          { h: "Central bank", t: "Sets the policy rate; lender of last resort" },
          { h: "Commercial banks", t: "Interbank lending, CDs, repos, acceptances" },
          { h: "Dealers", t: "Quote buy and sell prices, arrange issues" },
          { h: "End users", t: "Companies and governments borrowing or investing cash" }
        ],
        support: [
          { h: "Money market funds", t: "Pool investors' cash in short-term instruments" },
          { h: "Insurers and pension funds", t: "Invest their short-term liquidity" }
        ],
        end: "Liquidity"
      },
      terms: [
        { t: "Interbank market", d: "The market in which banks lend to and borrow from each other for short periods." },
        { t: "Repurchase agreement", d: "A sale of securities with an agreement to buy them back later at a set higher price: in effect a short-term secured loan." },
        { t: "Lender of last resort", d: "The central bank's role of lending to banks that cannot borrow enough elsewhere, to keep the system stable." },
        { t: "Open market operations", d: "The central bank's buying and selling of securities to change the money available to banks and steer short-term rates." },
        { t: "Money market fund", d: "A fund that pools investors' money and invests it in short-term, low-risk money market instruments." }
      ],
      example: {
        scenario: "Dunmorrow Bank is short of reserves at the end of the day. It sells government securities to another bank for $9,950,000 and agrees to buy them back in 14 days for $9,966,000.",
        steps: [
          "This is a repo: in effect Dunmorrow borrows $9,950,000 for 14 days, secured on the securities.",
          "Interest cost = $9,966,000 - $9,950,000 = $16,000; rate for 14 days = $16,000 ÷ $9,950,000 = 0.1608%.",
          "Effective annual rate, compounding on a 365-day year = (1.001608)^(365 ÷ 14) - 1 = 4.28%. (Simply x 365 ÷ 14 gives 4.19%, which ignores compounding.)",
          "If no bank would lend, the central bank, as lender of last resort, could supply the funds."
        ],
        answer: "Dunmorrow borrows for two weeks at an effective 4.28% a year, using its securities as security for the loan."
      },
      traps: [
        { wrong: "Commercial banks set the policy rate.", right: "The central bank sets it; interbank rates follow it." },
        { wrong: "A repo is an outright sale.", right: "It is a sale with a binding buy-back, so in effect a secured loan." },
        { wrong: "Money market funds are banks.", right: "They are investment funds; their units can fall in value and are not deposits." },
        { wrong: "Only banks deal in money markets.", right: "Companies, governments, funds and insurers all take part." },
        { wrong: "Annualise a repo's return by x 365 ÷ days.", right: "Compound it: (1 + period rate)^(365 ÷ days) - 1, or 360 ÷ days if the question uses a 360-day year." }
      ],
      check: {
        q: "Which body acts as lender of last resort to the banks?",
        options: ["The central bank", "The stock exchange", "A money market fund"],
        answer: 0,
        why: "The central bank lends to banks that cannot raise funds elsewhere, to keep the system stable."
      }
    },
    b3c: {
      cap: "The instruments",
      tldr: "Deposits and CDs pay interest on top of the principal; bills and commercial paper are sold below face value; derivatives fix future rates.",
      icon: "coins",
      points: [
        { h: "Interest-bearing", t: "**Money market deposits** and **certificates of deposit** (CDs) repay the principal **plus interest** at maturity. A CD is **negotiable**: the holder can sell it before maturity. A fixed-term deposit cannot be sold." },
        { h: "Discount instruments", t: "**Treasury bills**, **commercial paper** and **banker's acceptances** pay no interest. They are bought for **less than face value** and repay face value at maturity; the difference is the investor's return." },
        { h: "Commercial paper", t: "**Commercial paper** is short-term, **unsecured** debt of large companies, so only issuers with strong credit ratings can use it. It is usually cheaper than a bank loan." },
        { h: "Working the numbers", t: "Period return = (face value - price) ÷ price. **Annual yield = (1 + period return)^(365 ÷ days) - 1**: compound it, using 360 if the question says so. A quoted simple rate gives price = face value ÷ (1 + rate x days ÷ 365)." },
        { h: "Which basis", t: "These yields are measured on the **price paid**, the amount invested. Some markets quote a **discount rate** on face value instead, which gives a slightly different price, so a question always states its basis." },
        { h: "Derivatives", t: "A **derivative** takes its value from something else, such as an interest or exchange rate. **Forwards** and FRAs are tailor-made; **futures** are standardised and exchange-traded with margin; **options** give a right, not an obligation; **swaps** exchange payment streams." },
        { h: "Using derivatives", t: "Derivatives are used to **hedge** (reduce risk on an existing exposure) or to speculate. A company uses them in the money markets mainly to fix future borrowing costs or exchange rates." }
      ],
      visual: {
        kind: "compare", title: "The three families of money market instrument",
        cols: ["How the holder earns", "Examples"],
        rows: [
          { h: "Interest-bearing", cells: ["Principal plus interest at maturity", "Money market deposits, certificates of deposit"] },
          { h: "Discount", cells: ["Buys below face value, receives face value", "Treasury bills, commercial paper, banker's acceptances"] },
          { h: "Derivatives", cells: ["Value moves with an underlying rate", "Forwards, FRAs, futures, options, swaps"] }
        ]
      },
      terms: [
        { t: "Certificate of deposit", d: "A negotiable certificate from a bank for a fixed-term deposit that pays interest, which the holder can sell before maturity." },
        { t: "Treasury bill", d: "A short-term government security, sold at a discount and repaid at face value on maturity." },
        { t: "Commercial paper", d: "Short-term unsecured debt issued at a discount by large, highly rated companies." },
        { t: "Discount instrument", d: "A security that pays no interest but is bought below face value and repaid at face value." },
        { t: "Derivative", d: "A contract whose value depends on an underlying item such as an interest rate, exchange rate or share price." },
        { t: "Interest rate swap", d: "An agreement to exchange interest payments, such as fixed for floating, on a notional principal." }
      ],
      example: {
        scenario: "Moorvantle Co buys a 91-day Treasury bill with a face value of $1,000,000 for $990,200 and holds it to maturity. It wants the effective annual yield, compounding on a 365-day year.",
        steps: [
          "Return in dollars = face value - price = $1,000,000 - $990,200 = $9,800.",
          "Return for 91 days = $9,800 ÷ $990,200 = 0.9897%. Divide by the price paid, not the face value: the investment is $990,200.",
          "Annual yield = (1.009897)^(365 ÷ 91) - 1 = 4.03%.",
          "Multiplying 0.9897% by 365 ÷ 91 gives 3.97%: a simple rate, which ignores interest earned on interest and understates the yield."
        ],
        answer: "The bill yields an effective 4.03% a year, earned entirely from buying below face value."
      },
      traps: [
        { wrong: "A Treasury bill pays a coupon.", right: "It pays no interest; the return is the discount to face value." },
        { wrong: "Divide the discount by face value to get the yield.", right: "Divide by the price paid: that is what was invested." },
        { wrong: "Commercial paper is secured on the issuer's assets.", right: "It is unsecured, which is why only strong issuers can use it." },
        { wrong: "Futures are tailor-made contracts.", right: "Futures are standardised and exchange-traded; forwards are tailor-made." },
        { wrong: "Annual yield = period return x 365 ÷ days.", right: "That is a simple rate. Asked for the annual yield or return, compound: (1 + period return)^(365 ÷ days) - 1, with 360 if stated." }
      ],
      check: {
        q: "Which of these is a discount instrument?",
        options: ["A Treasury bill", "A certificate of deposit", "A money market deposit"],
        answer: 0,
        why: "A Treasury bill is bought below face value and repaid at face value; the other two pay interest."
      }
    }
  },
  questions: [
    // b3a: what the money markets do for the private and public sectors
    {
      id: "b3a-01", o: "b3a", type: "mc", marks: 2, diff: 1,
      stem: "Cranmossett Co will have $6m of surplus cash for three months before it pays for a new warehouse. Which use of the cash is most suitable?",
      options: [
        "Buying ordinary shares in a listed company",
        "A three-month certificate of deposit with a bank",
        "Lending it to a customer for two years",
        "Buying a corporate bond that matures in eight years"
      ],
      answer: 1,
      wrong: { 0: "Share prices can fall sharply in three months, putting the warehouse payment at risk.", 2: "A two-year loan would not be repaid in time to pay for the warehouse.", 3: "An eight-year bond would have to be sold in three months at whatever price the market gave." },
      why: "A three-month CD matches the period the cash is free, earns interest, carries little risk and can be sold if the cash is needed early.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3a-02", o: "b3a", type: "mc", marks: 2, diff: 2,
      stem: "Ulmaventi Co, a large company with a strong credit rating, needs $50m for about two months. Which money market source is it most likely to use?",
      options: [
        "Treasury bills",
        "A placing of new shares",
        "A ten-year bank loan",
        "Commercial paper"
      ],
      answer: 3,
      wrong: { 0: "Treasury bills are issued by governments, not companies.", 1: "New shares are permanent capital, not a two-month source.", 2: "A ten-year loan is long-term and would outlast the need by years." },
      why: "Large, highly rated companies borrow short-term by issuing commercial paper, which investors buy at a discount. It is usually cheaper than a bank loan.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3a-03", o: "b3a", type: "mc", marks: 2, diff: 1,
      stem: "The government of Corrindale expects a shortfall of cash for three months until its main tax receipts arrive. How is it most likely to cover the gap in the money market?",
      options: [
        "By issuing Treasury bills",
        "By issuing commercial paper",
        "By issuing 30-year bonds",
        "By issuing certificates of deposit"
      ],
      answer: 0,
      wrong: { 1: "Commercial paper is issued by companies.", 2: "Thirty-year bonds are long-term capital market borrowing.", 3: "Certificates of deposit are issued by banks." },
      why: "Treasury bills are the government's short-term borrowing instrument, sold at a discount in the money market, typically for three months.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3a-04", o: "b3a", type: "mc", marks: 2, diff: 2,
      stem: "Talvern Ridge Co has sold goods abroad on 90-days' credit. The customer's bank has accepted a bill of exchange for the amount. How can Talvern Ridge use the money market to obtain cash now?",
      options: [
        "Issue commercial paper backed by the bill",
        "Exchange the bill for Treasury bills at face value",
        "Sell the accepted bill at a discount",
        "Deposit the bill with the central bank for interest"
      ],
      answer: 2,
      wrong: { 0: "Commercial paper is unsecured and not issued against a single bill.", 1: "No one would give Treasury bills at full face value for a bill not yet due.", 3: "Companies do not deposit bills with the central bank." },
      why: "An accepted bill is a banker's acceptance: a bank's promise to pay, so it can be sold in the money market at a discount, giving the exporter cash before the due date.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3a-05", o: "b3a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following can a company use to manage the risk of a rise in interest rates on borrowing it will need in six months?",
      options: [
        "A forward rate agreement",
        "Commercial paper issued today",
        "A Treasury bill",
        "Interest rate futures",
        "A certificate of deposit"
      ],
      answer: [0, 3],
      wrong: { 1: "Issuing paper today borrows now, not in six months, and does not fix a future rate.", 2: "A Treasury bill is a way to invest cash, not a hedge on future borrowing.", 4: "A CD is a deposit that earns interest; it does not fix a future borrowing rate." },
      why: "An FRA fixes the rate for a future period, and interest rate futures gain in value when rates rise, offsetting the higher interest cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3a-06", o: "b3a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following can a company use to manage the risk of a change in exchange rates on a foreign payment it must make in three months?",
      options: [
        "A certificate of deposit",
        "A forward exchange contract",
        "A Treasury bill",
        "A repurchase agreement",
        "A currency futures contract"
      ],
      answer: [1, 4],
      wrong: { 0: "A CD earns interest on a deposit; it does not fix an exchange rate.", 2: "A Treasury bill is a short-term government security.", 3: "A repo is short-term secured borrowing, not a currency hedge." },
      why: "A forward contract fixes the rate for the future payment, and currency futures gain or lose to offset the movement in the exchange rate.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3a-07", o: "b3a", type: "num", marks: 2, diff: 1,
      stem: "Quessaril Co places $3,600,000 on a 61-day money market deposit at 3.9% a year, simple interest on a 365-day year. How much interest will it earn? Give your answer to the nearest $.",
      answer: { value: 23464, dp: 0, unit: "$" },
      steps: [
        "Interest = principal x rate x days ÷ 365.",
        "= $3,600,000 x 0.039 x 61 ÷ 365 = $23,464.11.",
        "To the nearest $: $23,464."
      ],
      why: "Money market deposits pay simple interest for the days the money is held. The annual rate is scaled by 61 ÷ 365 of a year.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-08", o: "b3a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the money markets true or false?",
      rows: [
        "Banks lend surplus funds to each other overnight in the money markets.",
        "A company with a seasonal cash shortfall would normally issue long-term bonds to cover it.",
        "The money markets help governments manage their short-term cash needs.",
        "Commercial paper is usually secured on the issuer's assets."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "The interbank market is part of the money market. Seasonal needs are short-term, met with short-term funds. Governments issue Treasury bills. Commercial paper is unsecured, so only strong issuers use it.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3a-09", o: "b3a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) Money market instruments can generally be turned into cash quickly. (2) Money market investments carry no risk at all. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: commercial paper can default and prices of bills move with rates.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: short maturities and active trading make them liquid." },
      why: "Short maturities and active secondary markets make money market instruments liquid. They are low risk, not risk-free: issuers can default and prices move a little with interest rates.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3a-10", o: "b3a", type: "mc", marks: 2, diff: 1,
      stem: "By letting firms and public bodies lend and borrow for short periods, the money markets provide the economy with short-term ________. Which word correctly completes this sentence?",
      options: ["equity", "liquidity", "solvency", "capital"],
      answer: 1,
      wrong: { 0: "Equity is ownership capital, raised in the stock market.", 2: "Solvency is having more assets than liabilities over the long run, not short-term cash.", 3: "Long-term capital is raised in the capital markets." },
      why: "Money markets move cash from those with a temporary surplus to those with a temporary need, so both can manage their day-to-day cash: short-term liquidity.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3a-11", o: "b3a", type: "num", marks: 2, diff: 3,
      stem: "Druvessin Co will borrow $8,000,000 for six months, starting in three months. It enters a forward rate agreement fixing the rate at 5.0% a year. When the loan starts, the market rate is 5.8% a year. Ignoring discounting of the settlement, how much will Druvessin receive under the FRA? Give your answer to the nearest $.",
      answer: { value: 32000, dp: 0, unit: "$" },
      steps: [
        "Difference in rates = 5.8% - 5.0% = 0.8% a year.",
        "For six months = 0.8% x 6 ÷ 12 = 0.4%.",
        "Settlement = $8,000,000 x 0.4% = $32,000, paid to Druvessin."
      ],
      why: "An FRA pays the borrower the difference when market rates exceed the agreed rate. Druvessin pays 5.8% on its loan but receives 0.8% back, so its net cost is the fixed 5.0%.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3a-12", o: "b3a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a way in which a company can use the money markets to manage interest rate or currency risk?",
      options: [
        "Buying an interest rate cap on a floating-rate loan",
        "Entering an interest rate swap with a bank",
        "Borrowing a foreign currency now to match a receipt due in that currency in three months",
        "Issuing ordinary shares to the public"
      ],
      answer: 3,
      wrong: { 0: "A cap is an interest rate option that limits the cost if rates rise: a money market tool for interest rate risk.", 1: "A swap can turn floating-rate interest into fixed, or the reverse: a tool for interest rate risk.", 2: "Short-term borrowing in the currency, repaid from the receipt, fixes its home-currency value now: a money market hedge of currency risk." },
      why: "Issuing shares raises permanent capital in the stock market. It does not fix or limit a future interest rate or exchange rate, so it is not a money market tool for managing these risks.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-13", o: "b3a", type: "mc", marks: 2, diff: 2,
      stem: "Dalia, treasurer of Xandrevo Co, expects to receive 2m Fennish francs from a customer in three months. She wants to know now exactly how many dollars she will get. What should she do?",
      options: [
        "Agree a forward contract to buy more francs in three months",
        "Agree a forward contract to sell francs in three months",
        "Buy a three-month Treasury bill",
        "Place the expected receipt on deposit now"
      ],
      answer: 1,
      wrong: { 0: "Buying francs forward would add to her franc exposure, not remove it.", 2: "A Treasury bill invests cash; it does not fix an exchange rate.", 3: "The francs have not yet been received, so they cannot be deposited now." },
      why: "She will have francs to sell. A forward contract to sell them at a rate fixed today tells her exactly how many dollars she will receive.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3a-14", o: "b3a", type: "num", marks: 2, diff: 1,
      stem: "Jorvallix Co expects to receive 750,000 Ardish crowns (AC) in three months and takes out a forward contract to sell them at AC1.25 = $1. How many dollars will it receive? Give your answer to the nearest $.",
      answer: { value: 600000, dp: 0, unit: "$" },
      steps: [
        "Dollars = AC750,000 ÷ 1.25.",
        "= $600,000."
      ],
      why: "A forward contract fixes the rate today, so the dollar receipt is known now whatever the spot rate in three months.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3a-15", o: "b3a", type: "mc", marks: 2, diff: 2,
      stem: "Why might a company's treasurer move surplus cash from a current account into the money markets?",
      options: [
        "To earn interest while keeping the cash easy to reach",
        "To make the cash form part of the company's share capital",
        "To lock the cash away for at least five years",
        "To take a stake in another company"
      ],
      answer: 0,
      wrong: { 1: "Investing cash does not change share capital.", 2: "Money markets deal in periods of up to a year, not five years.", 3: "Buying shares in another company is an equity investment, not a money market one." },
      why: "Money market deposits and bills pay more than a current account while still maturing soon or being easy to sell, balancing return with liquidity.",
      rev: ["solve", "fact"]
    },
    // b3b: the part banks and other institutions play
    {
      id: "b3b-01", o: "b3b", type: "mc", marks: 2, diff: 1,
      stem: "Halbervane Bank cannot borrow enough from other banks during a sudden loss of confidence. Which institution is most likely to lend to it as lender of last resort?",
      options: [
        "A money market fund",
        "The central bank",
        "The stock exchange",
        "The government's tax authority"
      ],
      answer: 1,
      wrong: { 0: "A money market fund invests investors' cash; it would avoid a bank in difficulty.", 2: "A stock exchange is a market, not a lender.", 3: "The tax authority collects taxes; it does not lend to banks." },
      why: "The central bank lends to banks that cannot raise funds elsewhere, usually against good security, to stop a liquidity problem spreading through the banking system.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3b-02", o: "b3b", type: "mc", marks: 2, diff: 1,
      stem: "What happens in the interbank market?",
      options: [
        "Banks issue shares to each other",
        "Banks with spare reserves lend them to banks that are short",
        "Banks sell customers' loans to the central bank",
        "Banks agree together the interest rates on customers' mortgages"
      ],
      answer: 1,
      wrong: { 0: "Banks raise equity in the stock market, not from each other.", 2: "Sales of loans are securitisation, not interbank lending.", 3: "Mortgage rates are set by each bank; agreeing them together would breach competition law." },
      why: "The interbank market lets banks lend short-term, often overnight, to each other, so that each can meet its reserve and payment needs.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3b-03", o: "b3b", type: "mc", marks: 2, diff: 2,
      stem: "The central bank of Brennagh buys short-term government securities from the banks. What is the most likely effect?",
      options: [
        "Banks have fewer reserves and short-term rates rise",
        "The government's budget deficit falls",
        "The banks' shares are delisted",
        "Banks have more reserves and short-term rates fall"
      ],
      answer: 3,
      wrong: { 0: "This is the effect of the central bank selling securities, not buying them.", 1: "Buying existing securities does not change the government's spending or taxes.", 2: "Open market operations do not affect banks' stock market listings." },
      why: "In an open market purchase the central bank pays the banks for securities, adding to their reserves. With more cash to lend, interbank rates fall.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3b-04", o: "b3b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are roles that commercial banks play in the money markets?",
      options: [
        "Issuing certificates of deposit to raise short-term funds",
        "Setting the policy interest rate",
        "Issuing Treasury bills",
        "Lending to other banks in the interbank market",
        "Acting as lender of last resort"
      ],
      answer: [0, 3],
      wrong: { 1: "The policy rate is set by the central bank.", 2: "Treasury bills are issued by the government.", 4: "Lender of last resort is the central bank's role." },
      why: "Commercial banks raise funds by issuing CDs and lend and borrow among themselves in the interbank market. Setting rates and supporting banks in a crisis fall to the central bank.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3b-05", o: "b3b", type: "match", marks: 2, diff: 2,
      stem: "Match each institution to its main role in the money markets.",
      rows: [
        "Central bank",
        "Commercial bank",
        "Money market fund",
        "Government debt office"
      ],
      cols: ["Pools investors' cash in short-term instruments", "Issues Treasury bills", "Steers short-term interest rates", "Takes deposits and issues CDs"],
      answer: [2, 3, 0, 1],
      why: "The central bank sets its policy rate and steers market rates; commercial banks take deposits and issue CDs; money market funds invest pooled cash; the government's debt office issues Treasury bills.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3b-06", o: "b3b", type: "mc", marks: 2, diff: 2,
      stem: "Banks often act as market makers in money market instruments. What does this mean?",
      options: [
        "They quote buying and selling prices, keeping the market liquid",
        "They decide which companies may issue commercial paper",
        "They guarantee every instrument they trade against default by the issuer",
        "They set the maximum rate other banks may charge"
      ],
      answer: 0,
      wrong: { 1: "Market access depends on investors and credit ratings, not on market makers' permission.", 2: "Market makers trade instruments; they do not guarantee them.", 3: "Market makers set their own prices; they do not cap others' rates." },
      why: "A market maker stands ready to buy and sell at quoted prices, so holders can always trade, which keeps the market liquid. The gap between its buying and selling prices is its reward.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3b-07", o: "b3b", type: "mc", marks: 2, diff: 1,
      stem: "Banks that lend to each other for short periods, often overnight, do so in the ________ market. Which word correctly completes this sentence?",
      options: ["capital", "equity", "bond", "interbank"],
      answer: 3,
      wrong: { 0: "The capital market deals in long-term finance.", 1: "The equity market deals in shares.", 2: "The bond market deals in long-term debt securities." },
      why: "The interbank market is the part of the money market where banks lend surplus reserves to one another for short periods.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3b-08", o: "b3b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about banks in the money markets true or false?",
      rows: [
        "A rise in the central bank's policy rate tends to raise interbank rates.",
        "Banks borrow in the money markets to cover short-term shortfalls in their reserves.",
        "Money market funds are banks whose deposits are repayable on demand at face value.",
        "Banks earn fees by arranging commercial paper issues for companies."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "Interbank rates follow the policy rate. Banks short of reserves borrow in the market. Money market funds are investment funds, not banks, and their value can fall. Banks arrange and deal in commercial paper for fees.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3b-09", o: "b3b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) By accepting a bill of exchange, a bank turns it into an instrument that can easily be sold in the money market. (2) Banks hold Treasury bills as a liquid reserve that they can sell, or use as security in repos. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: Treasury bills are a core part of banks' liquid assets.", 1: "Statement 1 is also correct: a bank's acceptance makes the bill a low-risk, marketable instrument.", 3: "Both statements are correct." },
      why: "A banker's acceptance carries the bank's promise to pay, so buyers will take it at a small discount. Treasury bills are safe and liquid, so banks hold them and use them as collateral.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3b-10", o: "b3b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a role of the central bank in the money markets?",
      options: [
        "Acting as lender of last resort to banks",
        "Buying and selling short-term securities to steer rates",
        "Setting its policy interest rate",
        "Issuing commercial paper on behalf of companies"
      ],
      answer: 3,
      wrong: { 0: "Lending to banks in difficulty is a central bank role.", 1: "Open market operations are a central bank role.", 2: "Setting the policy rate is a central bank role." },
      why: "Commercial paper is issued by companies themselves, usually through commercial banks or dealers. The central bank works with the banking system as a whole.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3b-11", o: "b3b", type: "mc", marks: 2, diff: 2,
      stem: "Near the end of the day, Ellarvine Bank finds it has paid out more than expected and is below its required reserves. What is it most likely to do?",
      options: [
        "Issue new shares on the stock market before the end of that evening",
        "Sell its branch buildings",
        "Borrow overnight in the interbank market or through a repo",
        "Call in all its loans to companies"
      ],
      answer: 2,
      wrong: { 0: "A share issue takes weeks and is not a way to cover an overnight shortfall.", 1: "Selling buildings takes months and is far out of proportion to a day's shortfall.", 3: "Calling in loans would damage customers and could not be done in hours." },
      why: "Short-term reserve shortfalls are met in the money market: overnight interbank borrowing, or a repo with another bank or the central bank using securities as security.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3b-12", o: "b3b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following best describes a repurchase agreement (repo)?",
      options: [
        "A promise by a company to buy back its shares",
        "Selling securities and agreeing to buy them back at a higher price",
        "An option to buy securities at a fixed price",
        "A loan that is repaid in equal monthly instalments over several years"
      ],
      answer: 1,
      wrong: { 0: "A company buying back its own shares is a share buyback, not a repo.", 2: "An option gives a right, not a binding agreement to buy back.", 3: "Repos are short-term and repaid in one sum at the buy-back." },
      why: "In a repo the seller gets cash now and must buy the securities back at a set higher price. In effect it is a short-term loan secured on the securities, the price difference being the interest.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3b-13", o: "b3b", type: "num", marks: 2, diff: 2,
      stem: "Fairlowe Bank sells government securities for $7,480,000 and agrees to buy them back in 21 days for $7,498,000. What is the effective annual interest rate implied by this repo, compounding on a 365-day year? Give your answer as a percentage to two decimal places.",
      answer: { value: 4.27, dp: 2, unit: "%" },
      steps: [
        "Interest = $7,498,000 - $7,480,000 = $18,000.",
        "Rate for 21 days = $18,000 ÷ $7,480,000 = 0.24064%.",
        "Effective annual rate = (1.0024064)^(365 ÷ 21) - 1 = 4.266%, which is 4.27%. (A simple x 365 ÷ 21 would give 4.18%.)"
      ],
      why: "A repo is a secured loan: the amount received is the principal and the higher buy-back price includes the interest. The 21-day rate is compounded over the year: (1 + r)^(365 ÷ days) - 1.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-14", o: "b3b", type: "mc", marks: 2, diff: 2,
      stem: "Tavita manages the cash of Ashwendle Insurance, which must keep part of its funds ready to pay claims. Where is he most likely to invest that part?",
      options: [
        "In money market instruments such as Treasury bills and CDs",
        "In shares of small unlisted companies",
        "In commercial property let to tenants on leases of 20 years",
        "In 25-year corporate bonds"
      ],
      answer: 0,
      wrong: { 1: "Unlisted shares are risky and hard to sell quickly.", 2: "Property takes months to sell and its value can fall.", 3: "Long bonds can lose value when rates rise, just when cash may be needed." },
      why: "Insurers, pension funds and other institutions keep their short-term liquidity in the money markets, where instruments are safe and can be turned into cash quickly.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3b-15", o: "b3b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following describe money market funds?",
      options: [
        "They pool many investors' cash to buy short-term instruments",
        "They are banks and take deposits guaranteed at face value",
        "They set the interbank interest rate each day",
        "They give smaller investors access to wholesale money market rates",
        "They invest mainly in shares of growth companies"
      ],
      answer: [0, 3],
      wrong: { 1: "Money market funds are investment funds; their units are not bank deposits and can fall in value.", 2: "Interbank rates are set by banks' dealings, steered by the central bank.", 4: "They invest in short-term, low-risk instruments, not growth shares." },
      why: "By pooling cash, money market funds can buy wholesale instruments such as CDs and commercial paper, giving investors who could not buy them directly a share of their return.",
      rev: ["solve", "fact"]
    },
    // b3c: the main money market instruments
    {
      id: "b3c-01", o: "b3c", type: "match", marks: 2, diff: 2,
      stem: "Classify each of the following money market instruments.",
      rows: [
        "Certificate of deposit",
        "Treasury bill",
        "Commercial paper",
        "Interest rate future"
      ],
      cols: ["Interest-bearing", "Discount", "Derivative"],
      answer: [0, 1, 1, 2],
      why: "A CD pays interest on top of the principal. Treasury bills and commercial paper are bought below face value and repaid at face value. An interest rate future takes its value from interest rates.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3c-02", o: "b3c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following best describes a certificate of deposit?",
      options: [
        "A short-term government security sold at a discount",
        "Unsecured short-term debt issued by a large company",
        "A negotiable certificate for a fixed-term bank deposit that pays interest",
        "A contract fixing the rate on a future loan"
      ],
      answer: 2,
      wrong: { 0: "A government security sold at a discount is a Treasury bill.", 1: "Unsecured short-term company debt is commercial paper.", 3: "A contract fixing a future rate is a forward rate agreement." },
      why: "A CD is issued by a bank for a deposit of a fixed term. It pays interest at maturity and, being negotiable, can be sold before then in the secondary market.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3c-03", o: "b3c", type: "num", marks: 2, diff: 2,
      stem: "Velquarin Co buys a 182-day Treasury bill with a face value of $500,000 for $489,700 and holds it to maturity. What is its effective annual yield on the price paid, compounding on a 365-day year? Give your answer as a percentage to two decimal places.",
      answer: { value: 4.26, dp: 2, unit: "%" },
      steps: [
        "Return = $500,000 - $489,700 = $10,300.",
        "Return for 182 days = $10,300 ÷ $489,700 = 2.1033%.",
        "Annual yield = (1.021033)^(365 ÷ 182) - 1 = 4.263%, which is 4.26%."
      ],
      why: "A discount instrument pays no interest; the return is the difference between price and face value, measured against the price paid and compounded over the year: (1 + r)^(365 ÷ days) - 1.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-04", o: "b3c", type: "num", marks: 2, diff: 2,
      stem: "Nimbrasso Co plans to issue 180-day commercial paper with a face value of $5,000,000. Investors require a simple annual yield of 4.6% on a 365-day year. How much will Nimbrasso receive for the paper? Give your answer to the nearest $.",
      answer: { value: 4889091, dp: 0, unit: "$" },
      steps: [
        "Price = face value ÷ (1 + yield x days ÷ 365).",
        "= $5,000,000 ÷ (1 + 0.046 x 180 ÷ 365) = $5,000,000 ÷ 1.022685.",
        "= $4,889,091 to the nearest $."
      ],
      why: "Commercial paper is a discount instrument: the issuer receives the present value of the face value at the investors' yield, and repays the full face value in 180 days.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3c-05", o: "b3c", type: "num", marks: 2, diff: 1,
      stem: "Thursvane Co deposits $3,000,000 with a bank in return for a 120-day certificate of deposit paying 3.8% a year, simple interest on a 365-day year. How much will the CD pay at maturity? Give your answer to the nearest $.",
      answer: { value: 3037479, dp: 0, unit: "$" },
      steps: [
        "Interest = $3,000,000 x 0.038 x 120 ÷ 365 = $37,479.45.",
        "Maturity value = $3,000,000 + $37,479.45 = $3,037,479.45.",
        "To the nearest $: $3,037,479."
      ],
      why: "A CD is interest-bearing: at maturity it repays the principal plus simple interest for the days held.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3c-06", o: "b3c", type: "mc", marks: 2, diff: 2,
      stem: "Investors in 90-day commercial paper want to earn 5% a year on the amount they pay, as simple interest on a 365-day year. What will they pay for paper with a face value of $2,000,000?",
      options: ["$1,975,342", "$2,024,658", "$1,904,762", "$1,975,643"],
      answer: 3,
      wrong: { 0: "This deducts 5% a year from face value, $2,000,000 x (1 - 0.05 x 90 ÷ 365): a discount rate on face value, not a yield on the amount paid.", 1: "This adds 90 days' interest to face value instead of discounting.", 2: "This discounts for a full year instead of 90 days." },
      why: "Price = $2,000,000 ÷ (1 + 0.05 x 90 ÷ 365) = $2,000,000 ÷ 1.012329 = $1,975,643. The investor then earns 5% a year on what it pays.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3c-07", o: "b3c", type: "mc", marks: 2, diff: 2,
      stem: "Why is commercial paper normally open only to large companies with strong credit ratings?",
      options: [
        "It must be approved by the central bank",
        "It is unsecured, so investors rely on the issuer's credit",
        "It can only be issued for periods of more than five years",
        "It is guaranteed by the government"
      ],
      answer: 1,
      wrong: { 0: "Issues do not need central bank approval.", 2: "Commercial paper is short-term, usually under a year.", 3: "Commercial paper has no government guarantee; that is why the issuer's rating matters." },
      why: "With no security behind it, investors buy commercial paper only from issuers they trust to repay, so a strong credit rating is needed to issue it at a good price.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3c-08", o: "b3c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are features of derivatives?",
      options: [
        "Their value depends on an underlying item such as an interest rate",
        "They are all traded on organised exchanges",
        "They can be used to hedge risk or to speculate",
        "The buyer must pay the full value of the underlying item at the start",
        "They exist only for currencies"
      ],
      answer: [0, 2],
      wrong: { 1: "Forwards, FRAs and most swaps are tailor-made and traded over the counter.", 3: "Derivatives usually need little or no payment at the start, such as a margin or an option premium.", 4: "There are derivatives on interest rates, shares, commodities and more." },
      why: "A derivative is a contract whose value comes from something else. A company uses it to offset an existing risk (hedging); others use it to bet on movements (speculation).",
      rev: ["solve", "fact"]
    },
    {
      id: "b3c-09", o: "b3c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following correctly contrasts futures with forward contracts?",
      options: [
        "Futures are tailor-made; forwards are standardised",
        "Futures give a right but not an obligation; forwards are binding",
        "Futures are standardised and exchange-traded; forwards are tailor-made",
        "Futures fix only interest rates; forwards fix only exchange rates"
      ],
      answer: 2,
      wrong: { 0: "This reverses the two.", 1: "A right without an obligation describes an option; futures are binding.", 3: "Both futures and forwards exist for interest rates and for currencies." },
      why: "Futures come in standard sizes and dates, trade on an exchange and need margin. Forwards are agreed privately to suit the user's exact amount and date.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3c-10", o: "b3c", type: "mc", marks: 2, diff: 1,
      stem: "An option gives its holder the ________ to buy or sell at a set price on or before a set date. Which words correctly complete this sentence?",
      options: [
        "obligation, but not the right",
        "right and the obligation",
        "duty, unless the price falls",
        "right, but not the obligation"
      ],
      answer: 3,
      wrong: { 0: "The holder is never obliged; the writer of the option is.", 1: "Being both entitled and bound describes a forward or future.", 2: "The holder has no duty to exercise in any case." },
      why: "An option holder can exercise it if that helps and let it lapse if not. That flexibility costs a premium, paid at the start.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3c-11", o: "b3c", type: "num", marks: 2, diff: 3,
      stem: "Ivelton Co bought a 180-day certificate of deposit of $1,000,000 paying 4% a year, simple interest on a 365-day year. After 60 days it sells the CD to an investor who requires a simple annual yield of 4.5% for the remaining 120 days. What price does Ivelton receive? Give your answer to the nearest $.",
      answer: { value: 1004860, dp: 0, unit: "$" },
      steps: [
        "Maturity value = $1,000,000 x (1 + 0.04 x 180 ÷ 365) = $1,019,726.03.",
        "Discount factor for 120 days at 4.5% = 1 + 0.045 x 120 ÷ 365 = 1.0147945.",
        "Price = $1,019,726.03 ÷ 1.0147945 = $1,004,859.61, which is $1,004,860."
      ],
      why: "A CD is negotiable: the buyer pays the present value of what it will receive at maturity, discounted at the yield it requires for the days left.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3c-12", o: "b3c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following best describes an interest rate swap?",
      options: [
        "Exchanging fixed for floating interest on a notional sum",
        "An agreement to exchange one currency for another at today's rate",
        "A right to borrow at a set rate in the future",
        "A sale of bonds with an agreement to buy them back"
      ],
      answer: 0,
      wrong: { 1: "Exchanging currencies at today's rate is a spot deal.", 2: "A right to borrow at a set rate is an interest rate option.", 3: "A sale and buy-back is a repo." },
      why: "In a swap two parties exchange streams of interest on a notional principal that is never itself exchanged. A company can turn floating-rate debt into fixed, or the reverse.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3c-13", o: "b3c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about money market instruments true or false?",
      rows: [
        "A Treasury bill pays a coupon every quarter.",
        "The holder of a discount instrument earns the difference between the price paid and face value.",
        "A certificate of deposit can be sold before maturity.",
        "A fixed-term money market deposit can normally be sold to another investor."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Treasury bills pay no interest; their return is the discount. CDs are negotiable, so they can be sold. A fixed-term deposit is a contract with the bank and cannot be traded.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3c-14", o: "b3c", type: "mc", marks: 2, diff: 2,
      stem: "Brevaloq Co buys 180-day commercial paper with a face value of $5,000,000 for $4,850,000. What is the effective annual yield on the price paid, compounding on a 365-day year?",
      options: ["3.09%", "6.18%", "6.27%", "6.37%"],
      answer: 3,
      wrong: { 0: "This is the return for 180 days, not annualised.", 1: "This compounds the discount divided by face value instead of by the price paid.", 2: "This annualises simply, x 365 ÷ 180, ignoring compounding." },
      why: "Return = $150,000; for 180 days $150,000 ÷ $4,850,000 = 3.093%. Yield = (1.03093)^(365 ÷ 180) - 1 = 6.37%, measured against the amount invested and compounded.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-15", o: "b3c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) Interest-bearing instruments repay the principal plus interest at maturity. (2) Commercial paper is normally issued for terms of two to five years. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: commercial paper is short-term, usually issued for less than a year.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: that is how deposits and CDs pay." },
      why: "Money market deposits and CDs pay principal plus interest. Commercial paper is a money market instrument, so its terms run from days to under a year; debt of two to five years belongs to the capital market.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-16", o: "b3c", type: "num", marks: 2, diff: 2,
      stem: "Calvorn Co needs to raise exactly $2,000,000 of cash now by issuing 120-day commercial paper. Investors want a yield of 4.8% a year on the amount they pay, as simple interest on a 365-day year. What face value of paper must Calvorn issue? Give your answer to the nearest $.",
      answer: { value: 2031562, dp: 0, unit: "$" },
      steps: [
        "Face value = cash raised x (1 + yield x days ÷ 365).",
        "= $2,000,000 x (1 + 0.048 x 120 ÷ 365) = $2,000,000 x 1.0157808.",
        "= $2,031,561.64, which is $2,031,562."
      ],
      why: "Commercial paper is a discount instrument: the face value repaid at maturity is the cash received plus the investors' return on it for 120 days.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-16", o: "b3a", type: "mr", marks: 2, diff: 2,
      stem: "A new treasury assistant at Orlesk Co has listed the services she thinks the money markets provide, ahead of a meeting with the company's bank. Her manager points out that two items on the list belong elsewhere: to the capital markets, or to banks acting as intermediaries for households. Which TWO of the following are NOT functions of the money markets?",
      options: [
        "Giving companies and governments short-term liquidity",
        "Raising long-term equity finance for a new factory",
        "Financing trade through bills of exchange and acceptances",
        "Providing 25-year loans to households to buy homes",
        "Helping to manage interest rate and currency risk"
      ],
      answer: [1, 3],
      wrong: { 0: "Short-term borrowing and lending, overnight to a year, is the money markets' main function.", 2: "Bills of exchange and banker's acceptances are money market instruments for financing trade.", 4: "Forwards, FRAs and other derivatives used in the money markets help manage these risks." },
      why: "Money markets deal in funds for up to about a year: liquidity, trade finance and hedging. Long-term equity is raised in the capital markets, and 25-year home loans are long-term lending by banks as intermediaries, not money market dealing.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-17", o: "b3c", type: "mc", marks: 2, diff: 3,
      stem: "Trevisk Co's treasurer buys a 90-day bill with a face value of $2,000,000 for $1,981,000 and will hold it to maturity. The market in which the bill is traded uses a 360-day year. What is the bill's effective annual yield on the price paid, compounding over a 360-day year?",
      options: ["3.84%", "3.85%", "3.95%", "3.89%"],
      answer: 3,
      wrong: { 0: "This annualises simply, 0.9591% x 360 ÷ 90, ignoring compounding.", 1: "This compounds the discount divided by face value instead of by the price paid.", 2: "This compounds over a 365-day year, 365 ÷ 90 periods, but the market uses 360." },
      why: "Return for 90 days = $19,000 ÷ $1,981,000 = 0.9591%. With a 360-day year there are 360 ÷ 90 = 4 periods: (1.009591)^4 - 1 = 3.89%.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-b3-01", area: "b", o: ["b3a", "b3b", "b3c"],
      scenario: "Caldmere Co has $4,000,000 of cash that it will not need for 91 days, when it must pay a large tax bill. Its treasurer, Odile, has three choices, shown below. The certificate of deposit rate and the commercial paper yield are quoted as simple annual rates on a 365-day year. Odile also expects Caldmere to borrow $6,000,000 for six months starting in four months, and is worried that interest rates will rise before then.",
      table: { caption: "Caldmere Co: 91-day investments on offer", head: ["Instrument", "Terms"], rows: [["Certificate of deposit from Okavell Bank", "3.9% a year interest"], ["Government Treasury bill", "Price $990,500 per $1,000,000 face value"], ["Commercial paper of Ressford Co (A-rated)", "Yield 4.1% a year"]] },
      items: [
        {
          id: "mtq-b3-01-1", type: "num", marks: 2, diff: 1,
          stem: "How much interest would Caldmere earn if it put the whole $4,000,000 in the certificate of deposit? Give your answer to the nearest $.",
          answer: { value: 38893, dp: 0, unit: "$" },
          steps: [
            "Interest = $4,000,000 x 0.039 x 91 ÷ 365.",
            "= $38,893.15, which is $38,893."
          ],
          why: "A CD pays simple interest for the days held: the annual rate scaled by 91 ÷ 365.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b3-01-2", type: "num", marks: 2, diff: 2,
          stem: "What is the effective annual yield on the Treasury bill, compounding on a 365-day year? Give your answer as a percentage to two decimal places.",
          answer: { value: 3.90, dp: 2, unit: "%" },
          steps: [
            "Return per $1,000,000 = $1,000,000 - $990,500 = $9,500; for 91 days $9,500 ÷ $990,500 = 0.9591%.",
            "Yield = (1.009591)^(365 ÷ 91) - 1 = 3.903%, which is 3.90%."
          ],
          why: "A Treasury bill is a discount instrument: the 91-day return is the discount divided by the price paid, compounded over the year: (1 + r)^(365 ÷ days) - 1.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b3-01-3", type: "mc", marks: 2, diff: 2,
          stem: "Ressford's paper is priced so that investors earn 4.1% a year on the amount they pay. What would Caldmere pay for Ressford's commercial paper with a face value of $4,000,000?",
          options: ["$3,959,112", "$3,842,459", "$3,959,526", "$4,040,888"],
          answer: 2,
          wrong: { 0: "This deducts 91 days at 4.1% from face value: a discount rate on face value, not a yield on the amount paid.", 1: "This discounts for a full year instead of 91 days.", 3: "This adds 91 days' yield to face value instead of discounting." },
          why: "Price = $4,000,000 ÷ (1 + 0.041 x 91 ÷ 365) = $4,000,000 ÷ 1.010222 = $3,959,526.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b3-01-4", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO of the following explain why Ressford's commercial paper offers a higher yield than the Treasury bill?",
          options: [
            "It is unsecured company debt, so it carries more default risk",
            "It pays interest, while the Treasury bill does not",
            "It is harder to sell before maturity than a Treasury bill",
            "It has a longer time to maturity",
            "It is guaranteed by Okavell Bank"
          ],
          answer: [0, 2],
          wrong: { 1: "Both are discount instruments; neither pays interest.", 3: "Both run for 91 days.", 4: "Nothing says the paper is guaranteed; a guarantee would lower its yield." },
          why: "Investors want more return for the risk that a company, even an A-rated one, defaults, and for the poorer liquidity of company paper compared with government bills.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b3-01-5", type: "mc", marks: 2, diff: 2,
          stem: "Odile decides to fix the rate on the $6,000,000 borrowing with a forward rate agreement. Which FRA covers the borrowing?",
          options: [
            "A 4 v 6 FRA",
            "A 0 v 6 FRA",
            "A 6 v 10 FRA",
            "A 4 v 10 FRA"
          ],
          answer: 3,
          wrong: { 0: "This treats the second number as the length of the loan; it covers months 4 to 6, only two months.", 1: "This covers the next six months from today, but the borrowing does not start for four months.", 2: "This covers months 6 to 10, starting two months too late and running for only four months." },
          why: "An FRA is named by the months from today to the start and to the end of the period. The loan starts in four months and runs six months, ending in month 10: a 4 v 10 FRA.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-b3-02", area: "b", o: ["b3a", "b3b", "b3c", "b2b"],
      scenario: "Saltmarsh Co, a builders' merchant, has sold a warehouse and will hold $5,000,000 of cash for 90 days until it pays for a new site. Its treasurer, Agnieszka, wants the cash to be safe and available on day 90, and the board has asked her to compare the investments below by their effective annual yield, compounding the return for the period over the year. The certificate of deposit rate and the commercial paper yield are quoted as simple annual rates on a 365-day year. Brennock Bank has also offered a repurchase agreement: Saltmarsh would buy government securities from the bank for $4,980,000, and the bank would buy them back in 30 days for $4,996,000. Repo deals in this market use a 360-day year. Agnieszka has also been asked to explain to the board how the bank, the central bank and the money markets work together, as two directors have not dealt with them before.",
      table: { caption: "Saltmarsh Co: 90-day investments on offer", head: ["Instrument", "Terms"], rows: [["Government Treasury bill", "Price $4,950,000 for $5,000,000 face value"], ["Certificate of deposit, Brennock Bank", "4.4% a year interest"], ["Commercial paper, Ylva Co (A-rated)", "Yield 4.5% a year on the amount paid"]] },
      items: [
        {
          id: "mtq-b3-02-1", type: "num", marks: 2, diff: 2,
          stem: "What is the effective annual yield of the Treasury bill, compounding on a 365-day year? Give your answer as a percentage to two decimal places.",
          answer: { value: 4.16, dp: 2, unit: "%" },
          steps: [
            "Return = $5,000,000 - $4,950,000 = $50,000; for 90 days $50,000 ÷ $4,950,000 = 1.0101%.",
            "Effective annual yield = (1.010101)^(365 ÷ 90) - 1 = 4.160%, which is 4.16%."
          ],
          why: "A Treasury bill pays no interest: the return is the discount on the price paid. Compounding it over 365 ÷ 90 periods gives the effective annual yield; a simple x 365 ÷ 90 would give 4.10%.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b3-02-2", type: "mc", marks: 2, diff: 1,
          stem: "How much interest would Saltmarsh receive at maturity if it placed the whole $5,000,000 in the certificate of deposit?",
          options: ["$55,000", "$54,247", "$220,000", "$53,370"],
          answer: 1,
          wrong: { 0: "This uses 90 ÷ 360 (or three months); the rate is quoted on a 365-day year.", 2: "This is a full year's interest, not 90 days'.", 3: "This compounds the quoted rate, (1.044)^(90 ÷ 365); a quoted simple rate is applied simply." },
          why: "A CD pays simple interest at its quoted rate for the days held: $5,000,000 x 0.044 x 90 ÷ 365 = $54,247.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b3-02-3", type: "mr", marks: 2, diff: 2,
          stem: "Which THREE of the following explain why Ylva Co's commercial paper offers a higher yield than the Treasury bill?",
          options: [
            "It is unsecured debt of a company, which could default",
            "It pays a coupon every month, while the bill does not",
            "Its market is less liquid than the market in government bills",
            "It runs for longer than the Treasury bill",
            "Investors need a premium over the near risk-free government rate",
            "It is guaranteed by Brennock Bank"
          ],
          answer: [0, 2, 4],
          wrong: { 1: "Commercial paper is a discount instrument; it pays no coupon.", 3: "Both are 90-day instruments.", 5: "Nothing says the paper is guaranteed; a bank guarantee would lower the yield, not raise it." },
          why: "Investors demand more for the default risk of an unsecured company and for poorer liquidity than government bills, which are close to risk-free. Even an A-rated issuer pays a premium.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b3-02-4", type: "match", marks: 2, diff: 2,
          stem: "For Agnieszka's note to the board, who carries out each of these roles in the money markets?",
          rows: [
            "Setting the policy interest rate",
            "Issuing certificates of deposit to raise funds",
            "Lending to banks that cannot borrow enough elsewhere",
            "Pooling many depositors' funds and lending them on"
          ],
          cols: ["Central bank", "Commercial banks"],
          answer: [0, 1, 0, 1],
          why: "The central bank sets the policy rate and is lender of last resort. Commercial banks raise funds with CDs and act as intermediaries, pooling deposits into loans.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b3-02-5", type: "num", marks: 2, diff: 3,
          stem: "What is the effective annual return to Saltmarsh on Brennock's repurchase agreement, compounding on the market's 360-day year? Give your answer as a percentage to two decimal places.",
          answer: { value: 3.92, dp: 2, unit: "%" },
          steps: [
            "Return = $4,996,000 - $4,980,000 = $16,000; for 30 days $16,000 ÷ $4,980,000 = 0.32129%.",
            "Periods in a 360-day year = 360 ÷ 30 = 12.",
            "Effective annual return = (1.0032129)^12 - 1 = 3.924%, which is 3.92%."
          ],
          why: "In a repo the buyer of the securities is in effect lending cash, secured on them. The return for 30 days is compounded over the year the market uses: 360 days here, as the case states.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
