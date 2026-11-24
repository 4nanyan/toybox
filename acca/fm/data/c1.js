// ACCA FM part C1: What working capital is. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FM_DATA = window.ACCA_FM_DATA || {}).c1 = {
  lessons: {
    c1a: {
      cap: "Working capital",
      tldr: "Working capital is current assets less current liabilities: the inventory, receivables and cash a business runs on, less what it owes soon.",
      icon: "cycle",
      points: [
        { h: "The definition", t: "**Net working capital = current assets - current liabilities.** Gross working capital means the current assets alone. In FM, 'working capital' normally means the net figure." },
        { h: "Current assets", t: "**Inventory** (raw materials, work in progress, finished goods), **trade receivables**, prepayments, **cash** and short-term investments: assets expected to turn into cash within a year." },
        { h: "Current liabilities", t: "**Trade payables**, accruals, the **bank overdraft**, tax due and any loan instalments due within a year: amounts the business must pay soon." },
        { h: "Always moving", t: "Working capital circulates: cash buys materials, materials become goods, goods are sold on credit, receivables pay cash, and the cash pays suppliers. The figures change every day." },
        { h: "Depends on the business", t: "A manufacturer holds three kinds of inventory and gives credit; a retailer sells for cash and may have **net current liabilities**; a service firm has little inventory but unbilled work and receivables." },
        { h: "Not long-term items", t: "Non-current assets (machines, buildings) and long-term loans are **not** working capital, though a loan instalment due within twelve months is a current liability." }
      ],
      visual: {
        kind: "cycle", title: "The working capital cycle of a manufacturer",
        steps: [
          { h: "Cash", t: "Pays suppliers and staff" },
          { h: "Raw materials", t: "Bought, often on credit" },
          { h: "Work in progress", t: "Materials being made into goods" },
          { h: "Finished goods", t: "Held until sold" },
          { h: "Receivables", t: "Customers owe for goods sold on credit" }
        ]
      },
      terms: [
        { t: "Net working capital", d: "Current assets less current liabilities." },
        { t: "Gross working capital", d: "The total of a business's current assets, before current liabilities are taken off." },
        { t: "Current assets", d: "Assets expected to be turned into cash within a year: inventory, receivables, cash and short-term investments." },
        { t: "Current liabilities", d: "Amounts due for payment within a year, such as trade payables, accruals and a bank overdraft." }
      ],
      example: {
        scenario: "Brelloxa Co holds inventory of $310,000, trade receivables of $260,000 and cash of $40,000. It owes trade payables of $220,000 and has an overdraft of $90,000. A bank loan of $500,000 is repayable in four years.",
        steps: [
          "Current assets = $310,000 + $260,000 + $40,000 = $610,000 (gross working capital).",
          "Current liabilities = $220,000 + $90,000 = $310,000. The loan is due in four years, so it is not current.",
          "Net working capital = $610,000 - $310,000 = $300,000."
        ],
        answer: "Brelloxa's net working capital is $300,000; the four-year loan is long-term finance, not part of it."
      },
      traps: [
        { wrong: "The overdraft is long-term finance because it is renewed every year.", right: "It is repayable on demand, so it is a current liability." },
        { wrong: "Working capital includes machinery used every day.", right: "Machinery is a non-current asset; working capital is current assets less current liabilities." },
        { wrong: "Net current liabilities always mean a business is failing.", right: "Supermarkets often run with them, because they sell for cash and pay suppliers later." }
      ],
      check: {
        q: "Which of these is a current liability?",
        options: ["Trade receivables", "Bank overdraft", "Finished goods"],
        answer: 1,
        why: "An overdraft is repayable on demand, so it is a current liability; the other two are current assets."
      }
    },
    c1b: {
      cap: "Liquidity or profit",
      tldr: "Working capital management aims at liquidity and profitability together; more current assets buy safety but cost return.",
      icon: "scale",
      points: [
        { h: "Two aims", t: "Working capital management has two aims: **liquidity** (enough cash to pay bills when due) and **profitability** (not tying up more money than the business needs)." },
        { h: "Why they conflict", t: "Holding more inventory, giving more credit and keeping more cash make the business safer, but money tied up in current assets earns little and must be financed, which **cuts return**." },
        { h: "Too much: over-capitalisation", t: "**Over-capitalisation** means excessive inventory, receivables and cash. Liquidity ratios look strong, but return on capital employed is low and finance is wasted." },
        { h: "Too little: overtrading", t: "**Overtrading** means trading beyond the long-term capital available: fast sales growth funded by the overdraft and suppliers. Profits may rise while the business runs out of cash." },
        { h: "Signs of overtrading", t: "A rapid rise in revenue, **falling current and quick ratios**, a growing overdraft, longer payables days and rising inventory and receivables against a thin capital base." },
        { h: "Costs both ways", t: "Too little working capital brings **shortage costs** (lost sales, lost discounts, emergency borrowing); too much brings **carrying costs** (interest, storage, bad debts). The aim is the balance." },
        { h: "Profit is not cash", t: "A profitable business can fail if cash comes in too late to meet its debts. Liquidity is the condition for survival; profitability is the condition for value." }
      ],
      visual: {
        kind: "scale", title: "How much working capital?",
        left: { h: "Too little", t: "Overtrading: cash shortages, missed payments" },
        right: { h: "Too much", t: "Over-capitalisation: idle funds, low return" },
        marks: [{ at: 15, h: "Risky" }, { at: 50, h: "Balance" }, { at: 85, h: "Wasteful" }]
      },
      terms: [
        { t: "Liquidity", d: "The ability to pay debts as they fall due, from cash or assets quickly turned into cash." },
        { t: "Over-capitalisation", d: "Holding more working capital than the business needs, so funds lie idle and return on capital falls." },
        { t: "Overtrading", d: "Expanding sales faster than the business's long-term capital can support, so it runs short of cash." },
        { t: "Shortage costs", d: "The costs of holding too little working capital, such as lost sales, lost discounts and emergency borrowing." }
      ],
      example: {
        scenario: "Pellazio Co keeps a cash balance of $800,000 earning 1% a year, while it pays 7% on an overdraft of $600,000 that it could repay. Its finance director wants to use $600,000 of the cash to repay the overdraft.",
        steps: [
          "Interest lost on the cash used = $600,000 x 1% = $6,000 a year.",
          "Interest saved on the overdraft = $600,000 x 7% = $42,000 a year.",
          "Profit rises by $42,000 - $6,000 = $36,000 a year.",
          "Cash left = $200,000; liquidity falls, so the overdraft facility should stay available for emergencies."
        ],
        answer: "Repaying the overdraft adds $36,000 a year to profit, at the cost of a thinner cash cushion."
      },
      traps: [
        { wrong: "The higher the current ratio, the better managed the business.", right: "A very high ratio may mean over-capitalisation and idle funds." },
        { wrong: "Overtrading means the business is unprofitable.", right: "Overtrading businesses are often profitable; their problem is cash, not profit." },
        { wrong: "Liquidity and profitability always move together.", right: "They usually pull against each other: safety costs return." }
      ],
      check: {
        q: "A business holds far more inventory and cash than it needs. What is this called?",
        options: ["Overtrading", "Over-capitalisation", "Window dressing"],
        answer: 1,
        why: "Excess working capital that earns little is over-capitalisation; overtrading is the opposite problem."
      }
    },
    c1c: {
      cap: "Why it matters",
      tldr: "Working capital ties up large sums, changes daily and decides survival, so managing it is a core part of the financial manager's job.",
      icon: "target",
      points: [
        { h: "Large sums", t: "In many businesses current assets are a **large share of total assets**. Small changes in days of credit or inventory release or absorb a lot of cash." },
        { h: "Survival", t: "Businesses fail when they cannot pay debts as they fall due. Working capital management is the **first line of defence** against insolvency." },
        { h: "Part of the three decisions", t: "How much inventory and credit to carry is an **investment** decision; how to fund it is a **financing** decision; cash freed or absorbed affects what can be paid as **dividends**." },
        { h: "Shareholder wealth", t: "Cash tied up has a cost of finance. Releasing it lowers interest or funds positive-NPV projects, so good working capital management **adds value**." },
        { h: "Day to day", t: "Unlike most investment decisions, working capital decisions are **frequent**, short-term and quickly reversed, so they need constant attention and clear policies." },
        { h: "Links outside", t: "Credit terms affect customers, payment terms affect suppliers, and the overdraft affects the bank. Poor management damages these **relationships**." }
      ],
      visual: {
        kind: "compare", title: "Working capital in the three financial decisions",
        cols: ["Decision", "Working capital question"],
        rows: [
          { h: "Investment", cells: ["How much to invest", "Inventory, credit and cash levels"] },
          { h: "Financing", cells: ["How to fund it", "Overdraft, trade credit or long-term funds"] },
          { h: "Dividend", cells: ["What can be paid out", "Cash released or absorbed by working capital"] }
        ]
      },
      terms: [
        { t: "Working capital management", d: "Planning and controlling inventory, receivables, cash and payables so the business stays liquid without tying up more money than it needs." },
        { t: "Insolvency", d: "Being unable to pay debts as they fall due." }
      ],
      example: {
        scenario: "Thornavex Co has annual revenue of $14.6m, all on credit. Its customers take 50 days to pay on average. A new credit controller expects to bring this down to 40 days. Thornavex's overdraft costs 9% a year.",
        steps: [
          "Receivables now = $14.6m x 50 ÷ 365 = $2,000,000.",
          "Receivables at 40 days = $14.6m x 40 ÷ 365 = $1,600,000.",
          "Cash released = $400,000, which repays overdraft.",
          "Interest saved = $400,000 x 9% = $36,000 a year."
        ],
        answer: "Ten days' faster collection frees $400,000 of cash and saves $36,000 of interest a year: working capital decisions move real money."
      },
      traps: [
        { wrong: "Working capital is an accounting matter, not a financial management one.", right: "It involves investment and financing decisions and affects shareholder wealth." },
        { wrong: "Only fast-growing businesses need to manage working capital.", right: "Every business needs enough liquidity; growth only makes it more urgent." },
        { wrong: "A profitable business cannot run out of cash.", right: "Profit is earned before the cash arrives; slow collection can still leave it unable to pay." }
      ],
      check: {
        q: "Deciding how much inventory to hold is mainly which kind of financial decision?",
        options: ["An investment decision", "A dividend decision", "A financing decision"],
        answer: 0,
        why: "Money put into inventory is an investment in current assets; how it is funded is the financing decision."
      }
    }
  },
  questions: [
    // c1a: what working capital is
    {
      id: "c1a-01", o: "c1a", type: "mc", marks: 2, diff: 1,
      stem: "In financial management, net working capital is normally defined as ________. Which words correctly complete this sentence?",
      options: [
        "current assets less current liabilities",
        "total assets less total liabilities",
        "current assets less trade payables only",
        "inventory plus receivables less cash"
      ],
      answer: 0,
      wrong: { 1: "Total assets less total liabilities is net assets, or equity.", 2: "All current liabilities come off, including the overdraft and accruals, not trade payables alone.", 3: "Cash is a current asset and is added, and liabilities are left out entirely here." },
      why: "Net working capital is current assets (inventory, receivables, cash) less current liabilities (payables, overdraft, accruals and other amounts due within a year).",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-02", o: "c1a", type: "num", marks: 2, diff: 1,
      stem: "The figures below come from the statement of financial position of Quilvaro Co. What is Quilvaro's net working capital? Give your answer to the nearest $.",
      table: { caption: "Quilvaro Co: extracts", head: ["Item", "$"], rows: [["Inventory", "185,000"], ["Trade receivables", "142,000"], ["Cash at bank", "23,000"], ["Trade payables", "116,000"], ["Accruals", "14,000"], ["Bank loan repayable in 20X9 (five years away)", "250,000"]] },
      answer: { value: 220000, dp: 0, unit: "$" },
      steps: [
        "Current assets = $185,000 + $142,000 + $23,000 = $350,000.",
        "Current liabilities = $116,000 + $14,000 = $130,000. The loan is due in five years, so it is not current.",
        "Net working capital = $350,000 - $130,000 = $220,000."
      ],
      why: "Net working capital is current assets less current liabilities. A loan due in five years is a non-current liability, so it is left out.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-03", o: "c1a", type: "match", marks: 2, diff: 1,
      stem: "Classify each item in the statement of financial position of a manufacturer.",
      rows: ["Work in progress", "Bank overdraft", "Delivery vans", "Prepaid insurance"],
      cols: ["Current asset", "Current liability", "Not working capital"],
      answer: [0, 1, 2, 0],
      why: "Work in progress is inventory and prepayments are current assets; an overdraft is repayable on demand, so current; vans are non-current assets, outside working capital.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-04", o: "c1a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are part of a company's working capital?",
      options: [
        "Trade receivables",
        "A factory building",
        "Accrued wages",
        "A five-year bank loan",
        "Ordinary share capital"
      ],
      answer: [0, 2],
      wrong: { 1: "A building is a non-current asset.", 3: "A loan due in five years is a non-current liability.", 4: "Share capital is equity, a long-term source of finance." },
      why: "Working capital is current assets (such as receivables) less current liabilities (such as accrued wages, due within weeks).",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-05", o: "c1a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) Gross working capital is the total of a company's current assets. (2) A loan instalment due within the next twelve months is part of current liabilities. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: the part of a loan due within a year is current.", 1: "Statement 1 is also correct: gross working capital means current assets before liabilities.", 3: "Both statements are correct." },
      why: "Gross working capital is current assets; net working capital takes off current liabilities, which include any loan repayment due within twelve months.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-06", o: "c1a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a current asset?",
      options: [
        "Raw materials awaiting use",
        "A three-month bank deposit",
        "Goods sold but not yet paid for",
        "An eight-year patent"
      ],
      answer: 3,
      wrong: { 0: "Raw materials are inventory, a current asset.", 1: "A short-term deposit is a short-term investment, a current asset.", 2: "Amounts owed by customers are trade receivables, a current asset." },
      why: "A patent with eight years to run is an intangible non-current asset. Current assets are turned into cash within a year.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-07", o: "c1a", type: "mc", marks: 2, diff: 2,
      stem: "Amara runs Quentrabis Co, a consultancy that bills clients when each project ends, usually three months after it starts, and gives them 30 days to pay. It holds almost no inventory. Which current asset is likely to be Quentrabis's largest?",
      options: [
        "Raw materials held for projects",
        "Finished goods awaiting delivery",
        "Unbilled work and receivables",
        "Short-term investments"
      ],
      answer: 2,
      wrong: { 0: "A consultancy buys few materials to hold.", 1: "It sells services, so it has no finished goods to store.", 3: "Nothing suggests it holds spare funds to invest; its money is tied up in work done." },
      why: "A service business invests in staff time before it can bill: work in progress (unbilled time) and then receivables are its main working capital.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-08", o: "c1a", type: "mc", marks: 2, diff: 1,
      stem: "In which order does cash normally move through the working capital cycle of a manufacturer that buys and sells on credit?",
      options: [
        "Cash, receivables, finished goods, raw materials, work in progress",
        "Cash, raw materials, work in progress, finished goods, receivables",
        "Cash, work in progress, raw materials, receivables, finished goods",
        "Cash, finished goods, raw materials, work in progress, receivables"
      ],
      answer: 1,
      wrong: { 0: "This runs the cycle backwards: receivables come last, just before cash returns.", 2: "Materials are bought before they become work in progress, and goods are finished before they are sold.", 3: "Goods cannot be finished before materials are bought and worked on." },
      why: "Cash buys materials, which are made into goods (work in progress, then finished goods), which are sold on credit (receivables), which turn back into cash.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-09", o: "c1a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about working capital true or false?",
      rows: [
        "A bank overdraft is part of current liabilities.",
        "Net working capital can be negative.",
        "Working capital is mainly financed by share capital.",
        "Prepayments are part of current assets."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "An overdraft is repayable on demand; current liabilities can exceed current assets (many retailers); prepayments are current assets. Working capital is financed by a mix of short-term and long-term funds, not mainly share capital.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-10", o: "c1a", type: "mc", marks: 2, diff: 2,
      stem: "Sorvelli Co runs a chain of food supermarkets. Customers pay at the till, goods sell within days, and suppliers are paid after 45 days. Which best describes Sorvelli's working capital?",
      options: [
        "Large receivables, financed by a bank overdraft",
        "Net current liabilities, financed by suppliers",
        "Large inventory of work in progress",
        "Net current assets, financed by equity"
      ],
      answer: 1,
      wrong: { 0: "Customers pay at the till, so receivables are small.", 2: "A retailer buys finished goods; it has no work in progress.", 3: "With fast-selling stock and 45 days' credit, payables are likely to exceed inventory and cash." },
      why: "Selling for cash and paying suppliers later means trade payables exceed inventory and receivables: suppliers finance the business and net working capital is negative.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-11", o: "c1a", type: "num", marks: 2, diff: 2,
      stem: "Hathrino Co's net working capital is $180,000. Its current assets are inventory of $95,000, trade receivables of $160,000 and cash. Its current liabilities are trade payables of $110,000 and an overdraft of $20,000. How much cash does Hathrino hold? Give your answer to the nearest $.",
      answer: { value: 55000, dp: 0, unit: "$" },
      steps: [
        "Current liabilities = $110,000 + $20,000 = $130,000.",
        "Current assets = net working capital + current liabilities = $180,000 + $130,000 = $310,000.",
        "Cash = $310,000 - $95,000 - $160,000 = $55,000."
      ],
      why: "Net working capital = current assets - current liabilities, so current assets are $310,000, of which $55,000 must be cash.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-12", o: "c1a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following changes would increase a company's net working capital?",
      options: [
        "Paying a supplier from the bank account",
        "Buying inventory on credit",
        "Collecting cash from a customer",
        "Raising a five-year bank loan"
      ],
      answer: 3,
      wrong: { 0: "Cash and payables both fall by the same amount, so net working capital is unchanged.", 1: "Inventory and payables both rise by the same amount, so net working capital is unchanged.", 2: "Cash rises and receivables fall by the same amount, so net working capital is unchanged." },
      why: "A long-term loan raises cash, a current asset, with no new current liability, so net working capital rises. Swaps within current items leave it unchanged.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-13", o: "c1a", type: "mc", marks: 2, diff: 3,
      stem: "Consider these two statements. (1) A manufacturer's inventory may include raw materials, work in progress and finished goods. (2) Because cash is a current asset, an overdraft is deducted from non-current assets. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: an overdraft is a current liability, deducted from current assets.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: a manufacturer holds all three kinds of inventory." },
      why: "A manufacturer holds inventory at every stage of production. An overdraft is repayable on demand and is a current liability.",
      rev: ['solve', 'fact']
    },
    // c1b: liquidity against profitability
    {
      id: "c1b-01", o: "c1b", type: "mc", marks: 2, diff: 1,
      stem: "What are the two main objectives of working capital management?",
      options: [
        "Growth and market share",
        "Low risk and low tax",
        "Low gearing and high dividends",
        "Liquidity and profitability"
      ],
      answer: 3,
      wrong: { 0: "Growth and market share are marketing and corporate aims, not working capital aims.", 1: "Tax planning is not an objective of working capital management.", 2: "Gearing and dividends belong to financing and dividend policy." },
      why: "Working capital management keeps the business able to pay its debts (liquidity) without tying up more funds than needed (profitability).",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-02", o: "c1b", type: "mc", marks: 2, diff: 2,
      stem: "Kenji, finance director of Kelvasto Co, proposes to double the company's buffer inventory so it never runs out of parts. What is the most likely effect?",
      options: [
        "Liquidity falls and profitability rises",
        "Both liquidity and profitability rise",
        "Liquidity rises and profitability falls",
        "Both liquidity and profitability fall"
      ],
      answer: 2,
      wrong: { 0: "More current assets usually raise liquidity, and the extra stock costs money to finance and store.", 1: "The extra inventory must be financed and stored, which lowers return; the two aims conflict here.", 3: "More current assets give a stronger current ratio, so liquidity does not fall." },
      why: "More inventory strengthens the current ratio and protects production, but the extra money tied up must be financed and stored, so return on capital falls.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-03", o: "c1b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following would improve a company's liquidity but are likely to reduce its profitability?",
      options: [
        "Keeping a larger cash balance in a current account",
        "Moving to just-in-time deliveries of materials",
        "Selling surplus finished goods for cash at their normal price",
        "Using surplus cash to buy back shares",
        "Raising a long-term loan to repay the overdraft"
      ],
      answer: [0, 4],
      wrong: { 1: "Just-in-time cuts inventory, which lowers holding costs but also lowers current assets and the current ratio.", 2: "Turning slow stock into cash improves liquidity, but a sale at the normal price adds to profit rather than reducing it.", 3: "A buy-back pays cash out of the business, so liquidity falls." },
      why: "Idle cash is safe but earns little. Long-term loans are usually dearer than an overdraft, but they remove the risk of the bank calling in the overdraft and raise net working capital.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-04", o: "c1b", type: "match", marks: 2, diff: 2,
      stem: "For each action, show whether it is more likely to raise or to lower profitability, all else equal.",
      rows: [
        "Holding a large cash balance that earns no interest",
        "Cutting excess finished goods inventory",
        "Taking an early settlement discount worth more than the overdraft rate",
        "Letting slow payers run up overdue balances"
      ],
      cols: ["Raise profitability", "Lower profitability"],
      answer: [1, 0, 0, 1],
      why: "Idle cash and overdue receivables tie up funds and raise finance costs (and bad debts). Cutting excess stock frees cash; a discount worth more than the overdraft rate costs less than it saves.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-05", o: "c1b", type: "mc", marks: 2, diff: 1,
      stem: "A company with excessive inventory, receivables and cash, giving a high current ratio but a low return on capital employed, is said to be ________. Which word correctly completes this sentence?",
      options: ["overtrading", "over-capitalised", "technically insolvent", "overgeared"],
      answer: 1,
      wrong: { 0: "Overtrading is the opposite: too little working capital for the level of sales.", 2: "A company with a high current ratio can pay its debts, so it is not insolvent.", 3: "Gearing concerns debt against equity, not the level of current assets." },
      why: "Over-capitalisation means more working capital than the business needs: liquidity looks strong, but idle funds cut return on capital.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-06", o: "c1b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are signs that a company may be overtrading?",
      options: [
        "A rapid rise in revenue with little new long-term capital",
        "A current ratio rising steadily above 3:1",
        "A large cash balance held on deposit",
        "A growing overdraft and longer payables days",
        "A falling ratio of revenue to non-current assets"
      ],
      answer: [0, 3],
      wrong: { 1: "A rising current ratio suggests too much working capital, not too little.", 2: "Surplus cash on deposit points to over-capitalisation.", 4: "Revenue falling against non-current assets suggests slack, not stretched, trading." },
      why: "Overtrading means sales outgrow the capital base: growth is funded by the overdraft and by taking longer to pay suppliers.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-07", o: "c1b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) An overtrading company is often profitable but short of cash. (2) An over-capitalised company is likely to have a low current ratio. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: excessive current assets give a high current ratio.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: overtrading is a cash problem, not a profit problem." },
      why: "Overtrading companies sell profitably but outrun their cash. Over-capitalised companies hold too many current assets, so their liquidity ratios look high.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-08", o: "c1b", type: "num", marks: 2, diff: 2,
      stem: "Lindovar Co holds $750,000 in a current account earning 0.5% a year. It also has a bank overdraft of $500,000 costing 8% a year. If it uses $500,000 of the cash to repay the overdraft, by how much will its annual profit before tax rise? Give your answer to the nearest $.",
      answer: { value: 37500, dp: 0, unit: "$" },
      steps: [
        "Interest saved on the overdraft = $500,000 x 8% = $40,000.",
        "Interest lost on the cash = $500,000 x 0.5% = $2,500.",
        "Rise in profit = $40,000 - $2,500 = $37,500."
      ],
      why: "Holding idle cash while paying overdraft interest is costly over-capitalisation: using the cash saves the gap between the two rates on $500,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-09", o: "c1b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a cost of holding too little working capital?",
      options: [
        "Sales lost when goods are out of stock",
        "Discounts lost by paying suppliers late",
        "Interest on emergency borrowing",
        "Storage costs of large inventories"
      ],
      answer: 3,
      wrong: { 0: "Stock-outs are a shortage cost of holding too little inventory.", 1: "Lost discounts are a shortage cost of having too little cash.", 2: "Emergency borrowing is a shortage cost of too little liquidity." },
      why: "Storage costs come from holding too much inventory: they are a carrying cost. The other three are shortage costs of too little working capital.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-10", o: "c1b", type: "mc", marks: 2, diff: 2,
      stem: "Brivenko Co made a record profit last year but has just failed to pay its main supplier on time. Which is the most likely explanation?",
      options: [
        "Its profit was overstated by depreciation",
        "Its gearing is too low to borrow",
        "Its customers had not yet paid",
        "Its current ratio is too high"
      ],
      answer: 2,
      wrong: { 0: "Depreciation is not a cash flow; it does not drain cash.", 1: "Low gearing makes borrowing easier, not harder.", 3: "A high current ratio means plenty of current assets, which usually helps payment." },
      why: "Profit is recognised when goods are sold, but cash arrives later. If receivables and inventory absorb the cash, a profitable company can still be unable to pay.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-11", o: "c1b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about liquidity and profitability true or false?",
      rows: [
        "Holding more current assets usually lowers liquidity risk.",
        "A higher current ratio always means better working capital management.",
        "Short-term finance is usually cheaper than long-term finance but riskier.",
        "Liquidity can matter more than profit to a company's survival."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "More current assets give a bigger cushion; a very high current ratio may signal idle funds. Short-term rates are usually lower but must be renewed. A company that cannot pay fails, however profitable.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-12", o: "c1b", type: "num", marks: 2, diff: 3,
      stem: "Morvanta Co earns operating profit of $1,350,000 on capital employed of $9,000,000. It plans to cut its inventory by $500,000 without affecting profit, using the cash to repay part of its long-term loans, so capital employed falls by the same amount. What will its return on capital employed be? Give your answer as a percentage to one decimal place.",
      answer: { value: 15.9, dp: 1, unit: "%" },
      steps: [
        "New capital employed = $9,000,000 - $500,000 = $8,500,000.",
        "ROCE = $1,350,000 ÷ $8,500,000 x 100 = 15.88%, so 15.9% (up from 15.0%)."
      ],
      why: "Cutting excess working capital lowers capital employed while profit stays the same, so return on capital rises: the profitability side of the trade-off.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-13", o: "c1b", type: "mc", marks: 2, diff: 3,
      stem: "Priya, treasurer of Aldovane Co, notes that revenue has doubled in two years, the overdraft is at its limit, suppliers are paid after 75 days instead of 40, and no new equity or loans have been raised. What should she advise first?",
      options: [
        "Raise long-term finance for the larger business",
        "Increase dividends to reward the growth",
        "Lengthen credit to customers to grow sales faster",
        "Raise the inventory levels to avoid stock-outs"
      ],
      answer: 0,
      wrong: { 1: "Paying out more cash would worsen the cash shortage.", 2: "Longer customer credit ties up more cash and deepens the overtrading.", 3: "More inventory absorbs cash the company does not have." },
      why: "These are signs of overtrading: growth funded by the overdraft and suppliers. The cure is more long-term capital, or slower growth and tighter working capital.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-14", o: "c1b", type: "mc", marks: 2, diff: 2,
      stem: "The level of working capital that best balances liquidity and profitability is found where ________. Which words correctly complete this sentence?",
      options: [
        "the current ratio is held at exactly 2:1 all year",
        "receivables days equal payables days",
        "total carrying and shortage costs are lowest",
        "current assets are as low as possible"
      ],
      answer: 2,
      wrong: { 0: "No single ratio suits every business; 2:1 is only a rough guide.", 1: "Matching receivables and payables days has no special link to the best level.", 3: "Too few current assets raise shortage costs, such as lost sales and emergency borrowing." },
      why: "More working capital raises carrying costs (finance, storage) but cuts shortage costs (stock-outs, lost discounts); the best level minimises the two together.",
      rev: ['solve', 'fact']
    },
    // c1c: why working capital management matters
    {
      id: "c1c-01", o: "c1c", type: "mc", marks: 2, diff: 1,
      stem: "Why is working capital management central to financial management?",
      options: [
        "Because it decides the company's share price directly",
        "Because a business that cannot pay its debts on time may fail",
        "Because current assets are always larger than non-current assets",
        "Because accounting standards require it"
      ],
      answer: 1,
      wrong: { 0: "Many things drive the share price; working capital is one influence, not the decider.", 2: "Many businesses hold more non-current than current assets.", 3: "Accounting standards set how items are reported, not how they are managed." },
      why: "Liquidity is the condition for survival, and working capital decisions also tie up large sums whose financing affects return.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-02", o: "c1c", type: "match", marks: 2, diff: 2,
      stem: "Match each working capital matter to the financial management decision it mainly belongs to.",
      rows: [
        "How much inventory to carry",
        "Whether to fund receivables with an overdraft or a loan",
        "Whether cash released from receivables can be paid out to shareholders",
        "What credit period to offer customers"
      ],
      cols: ["Investment decision", "Financing decision", "Dividend decision"],
      answer: [0, 1, 2, 0],
      why: "Levels of inventory and credit are investments in current assets; how they are funded is financing; whether freed cash is paid out is a dividend question.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-03", o: "c1c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following explain why working capital needs regular management attention?",
      options: [
        "Its balances change every day as goods are bought and sold",
        "It is financed only by shareholders",
        "It can absorb large amounts of cash when sales grow",
        "It is reported only once a year",
        "Its decisions cannot be reversed once made"
      ],
      answer: [0, 2],
      wrong: { 1: "Working capital is financed by a mix of trade credit, overdrafts and long-term funds.", 3: "Annual reporting is no reason for daily attention; the balances move constantly.", 4: "Working capital decisions are usually quick to reverse, unlike most capital investments." },
      why: "Inventory, receivables and payables move constantly, and growth needs more of them, so cash can drain fast without close control.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-04", o: "c1c", type: "num", marks: 2, diff: 2,
      stem: "Selbrina Co has annual credit sales of $9,125,000 and collects its receivables in 55 days on average. If it collects in 45 days instead and uses the cash released to reduce its overdraft, which costs 6% a year, how much interest will it save each year? Use a 365-day year and give your answer to the nearest $.",
      answer: { value: 15000, dp: 0, unit: "$" },
      steps: [
        "Receivables at 55 days = $9,125,000 x 55 ÷ 365 = $1,375,000.",
        "Receivables at 45 days = $9,125,000 x 45 ÷ 365 = $1,125,000.",
        "Cash released = $250,000; interest saved = $250,000 x 6% = $15,000."
      ],
      why: "Each day of credit ties up a day's sales ($25,000 here); ten days fewer releases $250,000, and the saving is the finance cost on it.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-05", o: "c1c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) Releasing cash tied up in working capital can increase shareholder wealth. (2) Working capital decisions are usually made less often than decisions to buy non-current assets. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: working capital decisions are made constantly, far more often than capital investments.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: freed cash cuts finance costs or funds valuable projects." },
      why: "Cash released lowers interest or funds positive-NPV projects, adding value. Working capital decisions are frequent, day-to-day decisions.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-06", o: "c1c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a reason why poor working capital management harms a business?",
      options: [
        "Late payment damages relations with suppliers",
        "Excess inventory raises finance and storage costs",
        "Slow collection raises the risk of bad debts",
        "Depreciation charges on machinery rise"
      ],
      answer: 3,
      wrong: { 0: "Paying late can cost supplier goodwill and credit.", 1: "Excess stock is costly to finance and keep.", 2: "Older debts are less likely to be paid." },
      why: "Depreciation of machinery depends on non-current assets, not on how inventory, receivables, payables and cash are managed.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-07", o: "c1c", type: "mc", marks: 2, diff: 2,
      stem: "Mateus joins Crestavio Co, a builders' merchant, as financial controller. Inventory and receivables together are 60% of total assets, and the overdraft funds most of them. Which should he treat as his most pressing working capital concern?",
      options: [
        "The depreciation policy for the company's warehouses",
        "The dividend paid to shareholders last year",
        "The tax treatment of the company's fleet of delivery vehicles",
        "Inventory and credit levels and their overdraft funding"
      ],
      answer: 3,
      wrong: { 0: "Depreciation of buildings is not working capital and moves no cash.", 1: "Last year's dividend has been paid; it is not a working capital matter now.", 2: "Vehicle tax treatment is a tax question, not working capital." },
      why: "With most assets in inventory and receivables funded by a repayable-on-demand overdraft, their size and funding drive both return and the risk of a cash crisis.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-08", o: "c1c", type: "mc", marks: 2, diff: 1,
      stem: "Most business failures are caused not by losses but by ________. Which words correctly complete this sentence?",
      options: [
        "high share prices",
        "running out of cash",
        "too much long-term finance",
        "paying too little tax"
      ],
      answer: 1,
      wrong: { 0: "A high share price makes raising funds easier, not harder.", 2: "Long-term finance supports liquidity; too much is wasteful but rarely fatal.", 3: "Paying too little tax is a legal risk, not a common cause of failure." },
      why: "Businesses fail when they cannot pay creditors on time. Managing working capital keeps cash flowing in time to meet those debts.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-09", o: "c1c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about working capital management true or false?",
      rows: [
        "Its decisions are usually easier to reverse than investment in machinery.",
        "It affects relationships with customers, suppliers and the bank.",
        "It matters only to companies that are growing fast.",
        "Good management of it can lower a company's finance costs."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "Credit terms and stock levels can be changed quickly; they touch customers, suppliers and lenders; less money tied up means less to finance. Every business needs liquidity, not only growing ones.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-10", o: "c1c", type: "num", marks: 2, diff: 3,
      stem: "Farvenni Co's cost of sales is $5,840,000 a year and it holds inventory for 60 days. A new ordering system will cut this to 48 days with no effect on sales. Holding costs other than finance are 4% of the value of inventory a year, and finance costs 9% a year. How much will Farvenni save each year? Use a 365-day year and give your answer to the nearest $.",
      answer: { value: 24960, dp: 0, unit: "$" },
      steps: [
        "Inventory at 60 days = $5,840,000 x 60 ÷ 365 = $960,000.",
        "Inventory at 48 days = $5,840,000 x 48 ÷ 365 = $768,000.",
        "Reduction = $192,000.",
        "Saving = $192,000 x (4% + 9%) = $24,960."
      ],
      why: "Inventory days are measured on cost of sales. Cutting 12 days frees $192,000, saving both the finance cost and the other holding costs on it.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-11", o: "c1c", type: "mc", marks: 2, diff: 3,
      stem: "Davrello Co could use $400,000 of cash released from its receivables either to repay an overdraft costing 7% or to fund a project with a positive net present value at the company's cost of capital. In terms of the primary financial objective, which statement is correct?",
      options: [
        "Repaying the overdraft is always better, because it lowers the company's risk",
        "Working capital decisions have no effect on shareholder wealth",
        "The cash should be held as a buffer and not used",
        "Either use can add to shareholder wealth: saving 7% interest and earning a positive NPV both create value"
      ],
      answer: 3,
      wrong: { 0: "Lower risk is a benefit, but a positive-NPV project may add more value.", 1: "Cash released lowers costs or funds projects, which changes shareholder wealth.", 2: "Idle cash earns little; holding all of it is over-capitalisation." },
      why: "Good working capital management frees cash, and either saving interest or investing at a positive NPV raises the value of the company to its shareholders.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-12", o: "c1c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following best describes the role of working capital management in a company's financial management?",
      options: [
        "A one-off decision made when the company is set up",
        "An accounting task of recording current assets accurately",
        "A continuous task supporting liquidity and value",
        "A task for the sales team alone, since it concerns customers"
      ],
      answer: 2,
      wrong: { 0: "Working capital changes every day and needs continuous management.", 1: "Recording is accounting; management decides levels and funding.", 3: "It concerns suppliers, inventory, cash and the bank as well as customers, and is a finance matter." },
      why: "Working capital management is the day-to-day financial management of current assets and liabilities, keeping the business liquid while limiting the cost of funds tied up.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-14", o: "c1a", type: "match", marks: 2, diff: 1,
      stem: "The accountant of Pellworth Co is preparing a working capital report from the statement of financial position. The items below appear in it. Classify each one for her report.",
      rows: [
        "A bank overdraft repayable on demand",
        "Amounts owed by customers on 30-day terms",
        "A bank loan repayable in five years' time",
        "Finished goods held in the warehouse"
      ],
      cols: ["Current asset", "Current liability", "Not working capital"],
      answer: [1, 0, 2, 0],
      why: "Working capital is current assets (inventory, receivables, cash) less current liabilities (payables, overdraft). A loan due in five years is a non-current liability, part of long-term finance, not working capital.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-15", o: "c1b", type: "mr", marks: 2, diff: 2,
      stem: "Selkirk Co's sales director wants to hold twice as much finished inventory, so that no order is ever lost for lack of stock, and to give customers 60 days' credit instead of 30. The finance director warns that the company already relies on its overdraft for much of the year. Which TWO of the following are likely results of the sales director's proposals?",
      options: [
        "More cash is tied up in inventory and receivables",
        "The company becomes more liquid and needs less of its overdraft",
        "Costs of holding stock and financing receivables rise",
        "The risk of bad debts and obsolete stock falls"
      ],
      answer: [0, 2],
      wrong: { 1: "More inventory and receivables absorb cash, so the overdraft is likely to grow, not shrink.", 3: "Longer credit and more stock tend to raise bad debts and the risk of obsolete or damaged goods." },
      why: "Higher inventory and longer credit may win sales, but they tie up cash and add holding, financing and bad debt costs. This is the conflict between liquidity and profitability that working capital management must balance.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-c1-01", area: "c", o: ["c1a", "c1b", "c1c"],
      scenario: "Harvessa Co makes office furniture. Its finance director, Leila, is reviewing working capital ahead of a meeting with the bank. Extracts from the latest statement of financial position are shown below. Leila notes that the company keeps a large cash balance earning almost no interest, while customers are allowed 60 days' credit although the industry norm is 40 days. The managing director wants to keep the cash 'for safety' and argues that 'a high current ratio shows we are well run'.",
      table: { caption: "Harvessa Co: extracts at the year end", head: ["Item", "$'000"], rows: [["Raw materials", "420"], ["Finished goods", "510"], ["Trade receivables", "1,240"], ["Cash", "830"], ["Trade payables", "560"], ["Accruals", "90"], ["Loan repayable in six years", "1,500"]] },
      items: [
        {
          id: "mtq-c1-01-1", type: "num", marks: 2, diff: 1,
          stem: "What is Harvessa's net working capital? Give your answer in $'000, to the nearest $'000.",
          answer: { value: 2350, dp: 0, unit: "$'000" },
          steps: [
            "Current assets = 420 + 510 + 1,240 + 830 = $3,000k.",
            "Current liabilities = 560 + 90 = $650k; the loan is due in six years and is not current.",
            "Net working capital = 3,000 - 650 = $2,350k."
          ],
          why: "Net working capital is current assets less current liabilities; a loan due in six years is a non-current liability.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c1-01-2", type: "mc", marks: 2, diff: 1,
          stem: "What is Harvessa's current ratio, to two decimal places?",
          options: ["4.62:1", "1.40:1", "3.18:1", "5.36:1"],
          answer: 0,
          wrong: { 1: "This counts the six-year loan as a current liability: 3,000 ÷ 2,150.", 2: "This is the quick ratio: it leaves out the inventory, 2,070 ÷ 650.", 3: "This leaves out the accruals: 3,000 ÷ 560." },
          why: "Current ratio = current assets ÷ current liabilities = 3,000 ÷ 650 = 4.62:1.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c1-01-3", type: "mc", marks: 2, diff: 2,
          stem: "Which term best describes Harvessa's working capital position?",
          options: ["Overtrading", "Over-capitalisation", "Net current liabilities", "Insolvency"],
          answer: 1,
          wrong: { 0: "Overtrading means too little working capital; Harvessa has a large surplus.", 2: "Current assets far exceed current liabilities.", 3: "Harvessa can easily pay its current liabilities." },
          why: "A large idle cash balance and credit well above the industry norm mean more working capital than the business needs: over-capitalisation, with a low return on the funds tied up.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c1-01-4", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO actions would most improve Harvessa's profitability without putting its liquidity at serious risk?",
          options: [
            "Reducing customer credit towards the industry norm of 40 days",
            "Placing surplus cash on short-term deposit or repaying debt",
            "Raising a further long-term loan to increase cash",
            "Doubling finished goods inventory",
            "Paying suppliers on delivery without any discount"
          ],
          answer: [0, 1],
          wrong: { 2: "More borrowing adds interest cost to an already idle cash pile.", 3: "More inventory ties up even more funds.", 4: "Paying early without a discount drains cash and earns nothing." },
          why: "Shorter credit frees cash tied up in receivables, and putting idle cash to work earns interest or saves it; both raise return while current assets stay ample.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c1-01-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about the managing director's views true or false?",
          rows: [
            "A high current ratio always shows good working capital management.",
            "Cash held for safety has an opportunity cost.",
            "Liquidity and profitability tend to pull against each other.",
            "Cutting receivables days would release cash."
          ],
          cols: ["True", "False"],
          answer: [1, 0, 0, 0],
          why: "A very high current ratio can mean idle funds. Cash held could earn more or repay debt; safety costs return; shorter credit turns receivables into cash.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
